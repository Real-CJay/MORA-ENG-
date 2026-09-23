// Content Studio — browser-based PDF ingestion, prompt generation,
// JSON assembly, image cropping and publishing pipeline.
// Adheres strictly to Schema V2 and private/public release boundaries.
(function () {
  'use strict';
  let active = null;

  const allowed = () => typeof isAdmin === 'function' && isAdmin() && !!getUserId();
  const generation = () => typeof authGeneration === 'number' ? authGeneration : 0;
  const current = s => active === s && s.host.isConnected && allowed() &&
    s.owner === getUserId() && s.generation === generation();

  // ── Helpers ──────────────────────────────────────────────────────────
  const el = (tag, text) => {
    const e = document.createElement(tag);
    if (text !== undefined) e.textContent = text;
    return e;
  };
  function btn(text, action, opts) {
    const b = el('button', text);
    b.type = 'button';
    if (opts?.disabled) b.disabled = true;
    if (opts?.style) b.setAttribute('style', opts.style);
    if (opts?.id) b.id = opts.id;
    b.addEventListener('click', action);
    return b;
  }

  // ── Edge Function Helpers ───────────────────────────────────────────
  function assertCurrent(s) { if (!current(s) || s.controller?.signal.aborted) throw new DOMException('Action cancelled', 'AbortError'); }
  async function hash(fileOrBlob) { return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', await fileOrBlob.arrayBuffer())), x => x.toString(16).padStart(2, '0')).join(''); }
  async function rpc(s, action, payload, binary) {
    assertCurrent(s);
    if (!navigator.onLine) throw new Error('Offline. Reconnect and try again.');
    const { data, error } = await window._sb.auth.getSession();
    assertCurrent(s);
    if (error || !data.session?.access_token || data.session.user.id !== s.owner) throw new Error('Sign in again to continue.');
    const response = await fetch(window.SUPABASE_URL + '/functions/v1/content-upload', {
      method: 'POST', signal: s.controller.signal,
      headers: { Authorization: 'Bearer ' + data.session.access_token, apikey: window.SUPABASE_ANON, 'Content-Type': 'application/json' },
      body: JSON.stringify({ action, payload })
    });
    assertCurrent(s);
    if (!response.ok) { const result = await response.json().catch(() => ({})); const e = new Error(result.error || 'Service unavailable.'); e.code = result.error; throw e; }
    return binary ? await response.blob() : await response.json();
  }

  // ── PDF.js Loader ───────────────────────────────────────────────────
  let pdfjsLoaded = false;
  async function loadPdfJs() {
    if (pdfjsLoaded) return;
    return new Promise((resolve, reject) => {
      const script = el('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
      script.onload = () => {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
        pdfjsLoaded = true;
        resolve();
      };
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }

  // ── Tab 1: Setup & Chunking ─────────────────────────────────────────
  function updateSetup(s){
    if(s.catalog){
      for(const [key,rows] of [['semesterId','semesters'],['departmentId','departments'],['streamId','streams'],['moduleKey','modules'],['entryId','entries']]){
        if(key==='semesterId'&&s.selection[key]==='all')continue;
        const choices=window.MoraCurriculumContent.options(s.catalog,s.selection);
        if(s.selection[key]&&!choices[rows].some(r=>r.id===s.selection[key]))s.selection[key]='';
      }
    }
    const resolved=s.catalog&&window.MoraCurriculumContent.resolve(s.catalog,s.selection);
    s.setup=resolved||{moduleKey:'',bucket:s.selection.bucket,unitOrPaper:'',year:'',idPrefix:''};
  }
  async function loadCatalog(s){
    if(!current(s)||s.loading)return;
    if(navigator.onLine===false){s.message='Connect to load the admin catalog, then Retry.';draw(s);return;}
    s.loading=true;s.message='Loading curriculum…';draw(s);let timer;
    try{
      const data=await Promise.race([window.MoraCurriculum.adminSnapshot(),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('TIMEOUT')),10000);})]);
      if(!current(s))return;
      s.catalog=window.MoraCurriculumContent.validate(data,true);updateSetup(s);
      s.message='Choose a unit or past paper. Draft entries are available to admins only.';
    }catch(e){if(current(s)){s.catalog=null;updateSetup(s);s.message=e.message==='CONTENT_METADATA_REQUIRED'?'The units/papers database update is required. Apply the reviewed migration before using these selectors.':'Could not load curriculum. Check connectivity and choose Retry.';}}
    finally{clearTimeout(timer);if(current(s)){s.loading=false;draw(s);}}
  }

  function getChunkingPrompt(setup) {
    if (!setup.idPrefix) return 'Select a module and unit or past paper to generate the prompt.';

    return `Mora Quiz - Phase 1: Chunking Analysis

I am preparing a question bank for the module "${setup.moduleKey}".
The destination bucket is "${setup.bucket}".
The content is from ${setup.bucket === 'pastPaper' ? 'Past Paper' : 'Unit'} ${setup.unitOrPaper}.
${setup.bucket === 'pastPaper' ? 'This paper may contain questions from several units. Do not assign every question to one unit.' : 'Keep the numeric unit key '+setup.unitOrPaper+' in the question metadata.'}
The base ID prefix for all questions will be "${setup.idPrefix}_".

We will process this document in chunks to ensure high accuracy. Do NOT generate the actual questions yet.

TASK:
1. I will provide the source document (e.g. PDF or text).
2. Read the entire document and divide the questions into logical "chunks" (e.g., "Chunk 1: Q1-Q10", "Chunk 2: Q11-Q20"). Keep chunks to roughly 10-15 questions maximum.
3. For each chunk, output a JSON array describing what it contains. For example:
[
  { "chunk": 1, "questions": "1-10", "questionTypes": ["mcq", "algorithm_trace"], "blockTypes": ["text", "code", "image"], "answerModes": ["single"] }
]

IMPORTANT RULE:
Do NOT generate the question JSONs yet. Only output the chunk analysis array. In Phase 2, I will give you explicit instructions to generate JSON ONLY for specific chunks I supply. Do not generate all chunks at once when we begin Phase 2.`;
  }

  function drawSetupTab(s) {
    const container = el('div');
    container.style.cssText = 'max-width: 800px;';

    const header = el('h3', '1. Module Setup & Chunking');
    header.style.marginBottom = '1rem';
    container.append(header);

    // Form
    const formGrid = el('div');
    formGrid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:1rem;background:var(--surface,#1a1d27);padding:1rem;border:1px solid #2e3348;border-radius:8px;margin-bottom:2rem;';

    container.append(btn(s.loading?'Loading…':'Retry / refresh curriculum',()=>loadCatalog(s),{disabled:s.loading||navigator.onLine===false}));
    if(!s.catalog){container.append(el('p','The catalog must load before selecting a destination.'));return container;}
    const choices=window.MoraCurriculumContent.options(s.catalog,s.selection);
    const fields=[
      {id:'semesterId',label:'Semester',rows:choices.semesters},
      {id:'departmentId',label:'Department',rows:choices.departments,blank:'Common / directly under semester'},
      {id:'streamId',label:'Stream',rows:choices.streams,blank:'Common / directly under department',disabled:!s.selection.departmentId},
      {id:'moduleKey',label:'Module',rows:choices.modules},
      {id:'bucket',label:'Content type',rows:[{id:'pastUnit',label:'Unit questions'},{id:'pastPaper',label:'Past paper'}]},
      {id:'entryId',label:s.selection.bucket==='pastPaper'?'Past paper':'Unit',rows:choices.entries}
    ];

    fields.forEach(f => {
      const wrap = el('div');
      const lbl = el('label', f.label);
      lbl.style.cssText = 'display: block; margin-bottom: 0.25rem; font-size: 0.85rem; color: var(--text-muted);';
      wrap.append(lbl);

      const input=el('select');input.name=f.id;input.id='studio-'+f.id;lbl.htmlFor=input.id;
      if(f.id!=='bucket'){const blank=el('option',f.blank||'Choose…');blank.value='';input.append(blank);}
      for(const row of f.rows){const option=el('option',row.label+(row.status?' ['+row.status+']':''));option.value=row.id;input.append(option);}
      input.disabled=s.loading||!!f.disabled;

      input.style.cssText = 'width: 100%; padding: 0.5rem; background: #0f111a; border: 1px solid #2e3348; border-radius: 4px; color: #fff;';
      input.value = s.selection[f.id];

      input.addEventListener('change', (e) => {
        s.selection[f.id]=e.target.value;
        const reset={semesterId:['departmentId','streamId','moduleKey','entryId'],departmentId:['streamId','moduleKey','entryId'],streamId:['moduleKey','entryId'],moduleKey:['entryId'],bucket:['entryId']};
        for(const key of reset[f.id]||[])s.selection[key]='';
        updateSetup(s);draw(s);s.host.querySelector('#studio-'+f.id)?.focus();
      });

      wrap.append(input);
      formGrid.append(wrap);
    });

    const prefixWrap = el('div');
    prefixWrap.style.cssText = 'grid-column: 1 / -1; padding-top: 1rem; border-top: 1px solid #2e3348; display: flex; align-items: center; gap: 1rem;';
    prefixWrap.append(el('strong', 'Generated ID Prefix:'));
    const prefixCode = el('code', s.setup.idPrefix || '(complete setup above)');
    prefixCode.style.cssText = 'color: #818cf8; font-size: 1.1rem;';
    prefixWrap.append(prefixCode);
    formGrid.append(prefixWrap);

    container.append(formGrid);
    if(!choices.modules.length)container.append(el('p','No modules in this location. Manage module appearances in Curriculum.'));
    if(s.selection.moduleKey&&!choices.entries.length)container.append(el('p','No available entries. In Curriculum, open this semester and module appearance to create a unit or past paper.'));
    container.append(el('p','Folder names can change; content keys and generated prefixes stay stable. Creating metadata does not upload or publicly release questions.'));

    // Chunking Prompt section
    container.append(el('h3', '2. Chunking Prompt'));
    const pDesc = el('p', 'Copy this prompt and paste it into Claude along with your source PDF/text. Claude will analyze the document and return a chunk plan.');
    pDesc.style.cssText = 'font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1rem;';
    container.append(pDesc);

    const promptText = getChunkingPrompt(s.setup);
    const pre = el('pre', promptText);
    pre.style.cssText = 'background: #0f111a; border: 1px solid #2e3348; padding: 1rem; border-radius: 8px; overflow-x: auto; font-size: 0.85rem; white-space: pre-wrap;';
    container.append(pre);

    const copyBtn = btn('Copy Prompt to Clipboard', async () => {
      try {
        await navigator.clipboard.writeText(promptText);
        copyBtn.textContent = 'Copied!';
        setTimeout(() => { if (copyBtn) copyBtn.textContent = 'Copy Prompt to Clipboard'; }, 2000);
      } catch (e) {
        alert('Failed to copy: ' + e.message);
      }
    }, { style: 'margin-top: 1rem; padding: 0.5rem 1rem; background: #818cf8; color: #fff; border: none; border-radius: 4px; cursor: pointer; font-weight: bold;' });

    if (!s.setup.idPrefix||s.loading) copyBtn.disabled = true;
    container.append(copyBtn);

    return container;
  }

  // ── V2 Schema Constants (mirrored from tools/claude_prompt_generator.py) ──
  const V2_QUESTION_TYPES = ['mcq','multi_select','numeric','short_answer','structured','written','code_output','matching','image_based'];
  const V2_BLOCK_TYPES = ['text','math','image','code','table'];
  const V2_ANSWER_MODES = ['single','multiple','numeric','text','self_mark','manual'];
  const V2_BUCKETS = ['pastUnit','pastPaper','targetHard','targetNormal'];

  function getMasterPrompt(setup, catalog) {
    const idPrefix = setup.idPrefix || 'MODULE';
    const moduleKey = setup.moduleKey || 'module';
    const bucket = setup.bucket || 'pastUnit';
    
    let yearRule = '- year: string';
    let unitRule = '- unit: string or number';
    let contextExtra = '';

    if (bucket === 'pastPaper' && setup.unitOrPaper) {
      yearRule = `- year: MUST BE "${setup.unitOrPaper}" for all questions in this paper.`;
      
      let unitsText = '';
      if (catalog && setup.placementId) {
        const moduleUnits = catalog.units.filter(u => u.status !== 'archived' && u.placement_id === setup.placementId);
        if (moduleUnits.length > 0) {
          unitsText = moduleUnits.map(u => `${u.unit_key} (${u.label})`).join(', ');
        }
      }
      unitRule = `- unit: MUST BE ASSIGNED based on the topic. Valid units for this module are: ${unitsText || 'unknown'}. Use the numeric unit_key only.`;
      contextExtra = `\n  - year: ${setup.unitOrPaper}\n  - valid units: ${unitsText || 'unknown'}`;
    } else if (bucket === 'pastUnit' && setup.unitOrPaper) {
      yearRule = `- year: string (leave blank or null if unknown)`;
      unitRule = `- unit: MUST BE ${setup.unitOrPaper} for all questions in this unit.`;
      contextExtra = `\n  - unit: ${setup.unitOrPaper}`;
    }

    return `Mora Quiz — Schema V2 Master Prompt

ROLE: You are generating Mora Quiz schemaVersion 2 JSON question packs.
Return valid JSON only. No markdown fences. No commentary before or after the JSON.

MODULE CONTEXT:
- module/dataKey: "${moduleKey}"
- destination bucket: "${bucket}"
- ID prefix for all questions: "${idPrefix}_"${contextExtra}

REQUIRED TOP-LEVEL JSON STRUCTURE:
{"schemaVersion":2,"subject":"${moduleKey}","bucket":"${bucket}","stimuli":{},"images":{},"questions":[]}

SCHEMA RULES:
- schemaVersion must be the number 2 exactly.
- bucket must be exactly "${bucket}".
- questions must be an array of question objects (see below).

QUESTION OBJECT — REQUIRED FIELDS:
- id: string — globally unique, must start with "${idPrefix}_" (e.g., "${idPrefix}_Q001")
- type: string — one of: ${V2_QUESTION_TYPES.join(', ')}
- body: array of blocks — the question text/content
- answer: object — see answer modes below
- explanation: array of blocks — the model answer/explanation
- status: "published" or "draft"

QUESTION OBJECT — METADATA FIELDS:
- subject: string (include when practical, defaults to pack-level subject)
${unitRule}
${yearRule}
- topic: string
- stimulusId: string (reference to a shared stimulus)
- options: array (required for mcq and multi_select)
- source: object with pdf, page, qno fields
- images: array of assetId strings

BLOCK TYPES (used in body, explanation, option bodies):
- Text: {"type":"text","value":"Prose text. Inline math: \\\\( x^2 \\\\) or $x^2$"}
- Math: {"type":"math","latex":"\\\\frac{a}{b}","display":true}  — for standalone formulas
- Code: {"type":"code","language":"python","value":"print(42)"}  — preserve indentation
- Table: {"type":"table","header":true,"rows":[["Col1","Col2"],["val1","val2"]]}  — all cells are strings
- Image: {"type":"image","assetId":"my_figure"}  — asset must exist in pack-level images registry
- NEVER convert flowcharts, circuit diagrams, or complex figures into text or pseudocode. You MUST use an Image block.
- There is NO html block type. Never output type "html" or raw HTML.

OPTIONS (required for mcq and multi_select):
[
  {"label":"a","body":[{"type":"text","value":"Option text"}]},
  {"label":"b","body":[{"type":"text","value":"Another option"}]}
]

ANSWER MODES:
- single (for mcq): {"mode":"single","value":"b"}  — value is one option label
- multiple (for multi_select): {"mode":"multiple","value":["a","c"],"matchMode":"all"}
- numeric: {"mode":"numeric","value":3.14,"tolerance":0,"toleranceType":"relative"}
  - Exact answers: tolerance 0. Nonzero tolerance only when explicitly approximate.
  - Arrays with 2+ values require matchMode ("any" or "all")
- text (for short_answer): {"mode":"text","value":["EU","European Union"],"matchMode":"any"}
- self_mark: {"mode":"self_mark","value":null}  — value must be null exactly
- manual: {"mode":"manual","value":null}  — value must be null exactly

CRITICAL RULES:
1. I will NOT give you all chunks at once. I will supply chunks one at a time (or a few at a time).
2. Generate JSON ONLY for the specific chunk(s) I explicitly supply. Do NOT generate questions for chunks I have not given you.
3. Do NOT generate all questions from the document at once. Wait for me to supply each chunk.
4. Every question ID must be globally unique and start with "${idPrefix}_".
5. Preserve source meaning, numbers, units, symbols, code indentation, option order exactly.
6. If an answer is uncertain, set status to "draft" and add source.note explaining the uncertainty.
7. True/false questions → model as mcq with labels a and b, answer mode single.
8. Matching → use as question type only. Do NOT create answer mode "matching".
9. Explanations must be block arrays, not plain strings.

VALIDATION CHECKLIST (check before outputting):
✓ Top-level JSON parses with no comments and no trailing commas
✓ schemaVersion is the number 2
✓ No markdown fences or extra text surround the JSON
✓ No html blocks anywhere
✓ Every question has id, type, body, answer, explanation, and status
✓ MCQ/multi_select options have labels and block-array bodies
✓ single/multiple answer labels match option labels
✓ numeric/text arrays with 2+ values include matchMode
✓ manual/self_mark values are null
✓ Image assetIds used by blocks exist in pack-level images registry`;
  }

  function getChunkInstruction(setup, chunk) {
    const idPrefix = setup.idPrefix || 'MODULE';
    const startQ = chunk.questions?.split?.('-')?.[0] || '?';
    const endQ = chunk.questions?.split?.('-')?.[1] || '?';
    return `CHUNK ${chunk.chunk}: Generate JSON for questions ${chunk.questions} only.
Question types present: ${(chunk.questionTypes || []).join(', ') || 'mcq'}
Block types needed: ${(chunk.blockTypes || []).join(', ') || 'text'}
Answer modes: ${(chunk.answerModes || []).join(', ') || 'single'}
Suggested IDs: ${idPrefix}_Q${String(startQ).padStart(3,'0')} through ${idPrefix}_Q${String(endQ).padStart(3,'0')}

Generate the complete pack JSON for ONLY these questions. Follow the master prompt rules exactly.`;
  }

  // ── Tab 2: Master Prompts ───────────────────────────────────────────
  function drawPromptsTab(s) {
    const container = el('div');
    container.style.cssText = 'max-width: 900px;';
    container.append(el('h3', '2. Master Prompt & Chunk Instructions'));

    if (!s.setup.moduleKey) {
      const warn = el('p', '⚠ Complete Tab 1 (Setup) first to generate prompts.');
      warn.style.cssText = 'color: #f87171; font-weight: bold;';
      container.append(warn);
      return container;
    }

    // ── Section A: Chunk Analysis Import ──
    const importSection = el('div');
    importSection.style.cssText = 'margin-bottom: 2rem;';
    importSection.append(el('h4', 'Import Chunk Analysis'));
    const importDesc = el('p', 'Paste the chunk analysis JSON array that Claude returned from Tab 1\'s chunking prompt.');
    importDesc.style.cssText = 'font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.5rem;';
    importSection.append(importDesc);

    const textarea = el('textarea');
    textarea.style.cssText = 'width: 100%; min-height: 120px; background: #0f111a; border: 1px solid #2e3348; border-radius: 8px; padding: 0.75rem; color: #fff; font-family: monospace; font-size: 0.85rem;';
    textarea.placeholder = '[{"chunk":1,"questions":"1-10","questionTypes":["mcq"],"blockTypes":["text","code"],"answerModes":["single"]}]';
    if (s.chunkAnalysis && s.chunkAnalysis.length > 0) {
      textarea.value = JSON.stringify(s.chunkAnalysis, null, 2);
    }
    importSection.append(textarea);

    const importBtn = btn('Import Chunks', () => {
      try {
        const parsed = JSON.parse(stripMarkdownJson(textarea.value));
        if (!Array.isArray(parsed) || parsed.length === 0) throw new Error('Must be a non-empty JSON array.');
        for (const c of parsed) {
          if (typeof c.chunk !== 'number' || !c.questions) throw new Error('Each chunk needs "chunk" (number) and "questions" fields.');
        }
        s.chunkAnalysis = parsed;
        s.message = `Imported ${parsed.length} chunk(s) successfully.`;
        draw(s);
      } catch (e) {
        s.message = 'Import failed: ' + e.message;
        draw(s);
      }
    }, { style: 'margin-top: 0.5rem; padding: 0.5rem 1rem; background: #818cf8; color: #fff; border: none; border-radius: 4px; cursor: pointer; font-weight: bold;' });
    importSection.append(importBtn);
    container.append(importSection);

    // ── Section B: Master Prompt ──
    const masterSection = el('div');
    masterSection.style.cssText = 'margin-bottom: 2rem; border-top: 1px solid #2e3348; padding-top: 1.5rem;';
    masterSection.append(el('h4', 'Master Prompt (copy once to Claude)'));
    const masterDesc = el('p', 'This is the one-time master prompt. Copy it and paste it into your Claude conversation before sending any chunks.');
    masterDesc.style.cssText = 'font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.5rem;';
    masterSection.append(masterDesc);

    const masterText = getMasterPrompt(s.setup, s.catalog);
    const masterPre = el('pre', masterText);
    masterPre.style.cssText = 'background: #0f111a; border: 1px solid #2e3348; padding: 1rem; border-radius: 8px; overflow-x: auto; font-size: 0.8rem; white-space: pre-wrap; max-height: 400px; overflow-y: auto;';
    masterSection.append(masterPre);

    const copyMasterBtn = btn('Copy Master Prompt', async () => {
      try {
        await navigator.clipboard.writeText(masterText);
        copyMasterBtn.textContent = 'Copied!';
        setTimeout(() => { copyMasterBtn.textContent = 'Copy Master Prompt'; }, 2000);
      } catch (e) { alert('Failed to copy: ' + e.message); }
    }, { style: 'padding: 0.5rem 1rem; background: #818cf8; color: #fff; border: none; border-radius: 4px; cursor: pointer; font-weight: bold;' });
    masterSection.append(copyMasterBtn);
    container.append(masterSection);

    // ── Section C: Per-Chunk Instructions ──
    if (s.chunkAnalysis && s.chunkAnalysis.length > 0) {
      const chunksSection = el('div');
      chunksSection.style.cssText = 'border-top: 1px solid #2e3348; padding-top: 1.5rem;';
      chunksSection.append(el('h4', `Chunk Instructions (${s.chunkAnalysis.length} chunks)`));
      const chunksDesc = el('p', 'Copy each chunk instruction one at a time (or a few at a time) and paste it into Claude after the master prompt.');
      chunksDesc.style.cssText = 'font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1rem;';
      chunksSection.append(chunksDesc);

      s.chunkAnalysis.forEach(chunk => {
        const card = el('div');
        card.style.cssText = 'background: #1a1d27; border: 1px solid #2e3348; border-radius: 8px; padding: 1rem; margin-bottom: 1rem;';

        const title = el('strong', `Chunk ${chunk.chunk}: Questions ${chunk.questions}`);
        title.style.cssText = 'color: #818cf8;';
        card.append(title);

        const meta = el('div');
        meta.style.cssText = 'font-size: 0.78rem; color: var(--text-muted); margin: 0.5rem 0;';
        meta.textContent = `Types: ${(chunk.questionTypes||[]).join(', ')} | Blocks: ${(chunk.blockTypes||[]).join(', ')} | Answers: ${(chunk.answerModes||[]).join(', ')}`;
        card.append(meta);

        const instructionText = getChunkInstruction(s.setup, chunk);
        const pre = el('pre', instructionText);
        pre.style.cssText = 'background: #0f111a; border: 1px solid #2e3348; padding: 0.75rem; border-radius: 4px; font-size: 0.8rem; white-space: pre-wrap; margin: 0.5rem 0;';
        card.append(pre);

        const copyBtn = btn('Copy', async () => {
          try {
            await navigator.clipboard.writeText(instructionText);
            copyBtn.textContent = 'Copied!';
            setTimeout(() => { copyBtn.textContent = 'Copy'; }, 2000);
          } catch (e) { alert('Failed: ' + e.message); }
        }, { style: 'padding: 0.25rem 0.75rem; background: #818cf8; color: #fff; border: none; border-radius: 4px; cursor: pointer; font-size: 0.8rem;' });
        card.append(copyBtn);
        chunksSection.append(card);
      });
      container.append(chunksSection);
    }

    return container;
  }

  function stripMarkdownJson(text) {
    let t = text.trim();
    if (t.startsWith('```')) {
      t = t.replace(/^```[a-z]*\s*/i, '');
      if (t.endsWith('```')) t = t.replace(/\s*```$/, '');
    }
    return t;
  }

  // ── V2 Validator (browser-side) ────────────────────────────────────────────────────────────
  function validateV2Pack(jsonText) {
    const errors = [];
    const warnings = [];
    let pack;
    try { pack = JSON.parse(stripMarkdownJson(jsonText)); } catch (e) { return { errors: ['JSON parse error: ' + e.message], warnings: [], pack: null, questions: [] }; }

    if (!pack || typeof pack !== 'object') return { errors: ['Root must be a JSON object.'], warnings: [], pack: null, questions: [] };
    if (pack.schemaVersion !== 2) errors.push('schemaVersion must be the number 2, got: ' + JSON.stringify(pack.schemaVersion));
    if (!V2_BUCKETS.includes(pack.bucket)) errors.push('bucket must be one of: ' + V2_BUCKETS.join(', ') + ', got: ' + JSON.stringify(pack.bucket));
    if (!pack.subject || typeof pack.subject !== 'string') warnings.push('Pack-level subject is missing or not a string.');
    if (!Array.isArray(pack.questions) || pack.questions.length === 0) {
      errors.push('questions must be a non-empty array.');
      return { errors, warnings, pack, questions: [] };
    }

    const ids = new Set();
    const imageRegistry = pack.images && typeof pack.images === 'object' ? Object.keys(pack.images) : [];
    const stimuliRegistry = pack.stimuli && typeof pack.stimuli === 'object' ? Object.keys(pack.stimuli) : [];

    for (let i = 0; i < pack.questions.length; i++) {
      const q = pack.questions[i];
      const prefix = `Q[${i}] (${q.id || 'no id'})`;

      // ID
      if (!q.id || typeof q.id !== 'string') { errors.push(`${prefix}: missing or invalid id.`); }
      else if (ids.has(q.id)) { errors.push(`${prefix}: duplicate id "${q.id}".`); }
      else { ids.add(q.id); }

      // Type
      if (!V2_QUESTION_TYPES.includes(q.type)) errors.push(`${prefix}: invalid type "${q.type}". Must be one of: ${V2_QUESTION_TYPES.join(', ')}`);

      // Body
      if (!Array.isArray(q.body) || q.body.length === 0) {
        if (!q.stimulusId) errors.push(`${prefix}: body must be a non-empty block array (or supply a stimulusId).`);
      } else {
        for (let j = 0; j < q.body.length; j++) {
          const b = q.body[j];
          if (!b || !V2_BLOCK_TYPES.includes(b.type)) errors.push(`${prefix}: body[${j}] has invalid block type "${b?.type}". Must be: ${V2_BLOCK_TYPES.join(', ')}`);
          if (b?.type === 'html') errors.push(`${prefix}: body[${j}] uses forbidden "html" block type.`);
          if (b?.type === 'image' && b.assetId && !imageRegistry.includes(b.assetId)) warnings.push(`${prefix}: body[${j}] references image "${b.assetId}" not in pack images registry.`);
        }
      }

      // Stimulus
      if (q.stimulusId && !stimuliRegistry.includes(q.stimulusId)) warnings.push(`${prefix}: stimulusId "${q.stimulusId}" not found in pack stimuli.`);

      // Options (required for mcq/multi_select)
      if (['mcq', 'multi_select'].includes(q.type)) {
        if (!Array.isArray(q.options) || q.options.length < 2) {
          errors.push(`${prefix}: mcq/multi_select requires at least 2 options.`);
        } else {
          const labels = new Set();
          for (let j = 0; j < q.options.length; j++) {
            const opt = q.options[j];
            if (!opt.label || typeof opt.label !== 'string') errors.push(`${prefix}: options[${j}] missing label.`);
            else if (labels.has(opt.label)) errors.push(`${prefix}: duplicate option label "${opt.label}".`);
            else labels.add(opt.label);
            if (!Array.isArray(opt.body) || opt.body.length === 0) errors.push(`${prefix}: options[${j}] body must be a non-empty block array.`);
          }
        }
      }

      // Answer
      if (!q.answer || typeof q.answer !== 'object') {
        errors.push(`${prefix}: missing answer object.`);
      } else {
        if (!V2_ANSWER_MODES.includes(q.answer.mode)) {
          errors.push(`${prefix}: invalid answer mode "${q.answer.mode}". Must be: ${V2_ANSWER_MODES.join(', ')}`);
        } else {
          const mode = q.answer.mode;
          if (mode === 'single') {
            if (typeof q.answer.value !== 'string') errors.push(`${prefix}: single answer value must be a string.`);
            else if (q.options && !q.options.some(o => o.label === q.answer.value)) errors.push(`${prefix}: answer value "${q.answer.value}" not in option labels.`);
          }
          if (mode === 'multiple') {
            if (!Array.isArray(q.answer.value)) errors.push(`${prefix}: multiple answer value must be an array.`);
            else {
              for (const v of q.answer.value) {
                if (q.options && !q.options.some(o => o.label === v)) errors.push(`${prefix}: answer value "${v}" not in option labels.`);
              }
            }
          }
          if (mode === 'numeric') {
            if (q.answer.value === null || q.answer.value === undefined) errors.push(`${prefix}: numeric answer must have a value.`);
            if (Array.isArray(q.answer.value) && q.answer.value.length >= 2 && !q.answer.matchMode) errors.push(`${prefix}: numeric array with 2+ values requires matchMode.`);
          }
          if (mode === 'text') {
            if (Array.isArray(q.answer.value) && q.answer.value.length >= 2 && !q.answer.matchMode) errors.push(`${prefix}: text array with 2+ values requires matchMode.`);
          }
          if (['self_mark', 'manual'].includes(mode)) {
            if (q.answer.value !== null) errors.push(`${prefix}: ${mode} answer value must be null.`);
          }
        }
      }

      // Explanation
      if (!Array.isArray(q.explanation) || q.explanation.length === 0) {
        warnings.push(`${prefix}: explanation is missing or empty.`);
      } else {
        for (let j = 0; j < q.explanation.length; j++) {
          const b = q.explanation[j];
          if (!b || !V2_BLOCK_TYPES.includes(b.type)) errors.push(`${prefix}: explanation[${j}] invalid block type "${b?.type}".`);
          if (b?.type === 'html') errors.push(`${prefix}: explanation[${j}] uses forbidden "html" block type.`);
        }
      }

      // Status
      if (q.status && !['published', 'draft'].includes(q.status)) warnings.push(`${prefix}: status should be "published" or "draft".`);
      if (!q.status) warnings.push(`${prefix}: status missing.`);

      // Metadata warnings
      if (!q.unit && q.unit !== 0) warnings.push(`${prefix}: unit missing.`);
      if (!q.year) warnings.push(`${prefix}: year missing.`);
    }

    return { errors, warnings, pack, questions: pack.questions };
  }

  function generateCorrectionPrompt(errors) {
    return `The following validation errors were found in your JSON output. Please fix them and return the corrected JSON only (no commentary):

${errors.map((e, i) => `${i + 1}. ${e}`).join('\n')}

Return the corrected complete JSON pack. Follow the master prompt rules exactly.`;
  }

  // ── Tab 3: Validate & Merge ─────────────────────────────────────────
  function drawValidateTab(s) {
    const container = el('div');
    container.style.cssText = 'max-width: 900px;';
    container.append(el('h3', '3. Validate & Merge'));

    // Chunk JSON input
    const inputSection = el('div');
    inputSection.style.cssText = 'margin-bottom: 2rem;';
    inputSection.append(el('h4', 'Paste Chunk JSON'));
    const inputDesc = el('p', 'Paste the JSON output from Claude for one chunk. Each chunk is validated independently, then merged.');
    inputDesc.style.cssText = 'font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.5rem;';
    inputSection.append(inputDesc);

    const textarea = el('textarea');
    textarea.style.cssText = 'width: 100%; min-height: 200px; background: #0f111a; border: 1px solid #2e3348; border-radius: 8px; padding: 0.75rem; color: #fff; font-family: monospace; font-size: 0.82rem;';
    textarea.placeholder = '{"schemaVersion":2,"subject":"cs","bucket":"pastUnit","stimuli":{},"images":{},"questions":[...]}';
    inputSection.append(textarea);

    const validateBtn = btn('Validate & Add Chunk', () => {
      const text = textarea.value.trim();
      if (!text) { s.message = 'Paste a JSON pack first.'; draw(s); return; }
      const result = validateV2Pack(text);
      const chunkEntry = {
        index: s.validatedChunks.length + 1,
        result,
        rawText: text,
        valid: result.errors.length === 0,
        addedAt: new Date().toLocaleTimeString()
      };
      s.validatedChunks.push(chunkEntry);

      if (chunkEntry.valid) {
        s.message = `Chunk ${chunkEntry.index}: ✓ Valid (${result.questions.length} questions, ${result.warnings.length} warning(s))`;
      } else {
        s.message = `Chunk ${chunkEntry.index}: ✗ ${result.errors.length} error(s) found. See details below.`;
      }
      draw(s);
    }, { style: 'margin-top: 0.5rem; padding: 0.5rem 1rem; background: #818cf8; color: #fff; border: none; border-radius: 4px; cursor: pointer; font-weight: bold;' });
    inputSection.append(validateBtn);
    container.append(inputSection);

    // Validated chunks list
    if (s.validatedChunks.length > 0) {
      const listSection = el('div');
      listSection.style.cssText = 'border-top: 1px solid #2e3348; padding-top: 1.5rem; margin-bottom: 2rem;';

      const validCount = s.validatedChunks.filter(c => c.valid).length;
      const totalQ = s.validatedChunks.filter(c => c.valid).reduce((n, c) => n + c.result.questions.length, 0);
      listSection.append(el('h4', `Chunks (${validCount}/${s.validatedChunks.length} valid, ${totalQ} questions)`));

      s.validatedChunks.forEach((chunk, idx) => {
        const card = el('div');
        card.style.cssText = `background: #1a1d27; border: 1px solid ${chunk.valid ? '#22c55e' : '#f87171'}; border-radius: 8px; padding: 1rem; margin-bottom: 1rem;`;

        const header = el('div');
        header.style.cssText = 'display: flex; justify-content: space-between; align-items: center;';
        const title = el('strong', `Chunk ${chunk.index}: ${chunk.valid ? '✓ Valid' : '✗ Errors'} (${chunk.result.questions.length} Q)`);
        title.style.color = chunk.valid ? '#22c55e' : '#f87171';
        header.append(title);
        header.append(btn('Remove', () => {
          s.validatedChunks.splice(idx, 1);
          draw(s);
        }, { style: 'font-size: 0.72rem; color: #f87171; background: transparent; border: 1px solid #f87171; border-radius: 4px; padding: 2px 8px; cursor: pointer;' }));
        card.append(header);

        // Errors
        if (chunk.result.errors.length > 0) {
          const errList = el('div');
          errList.style.cssText = 'margin-top: 0.5rem; font-size: 0.8rem;';
          errList.append(el('strong', 'Errors:'));
          const ul = el('ul');
          ul.style.cssText = 'margin: 0.25rem 0; padding-left: 1.5rem; color: #f87171;';
          chunk.result.errors.forEach(e => { const li = el('li', e); ul.append(li); });
          errList.append(ul);

          // Correction prompt
          const correctionText = generateCorrectionPrompt(chunk.result.errors);
          const copyCorr = btn('Copy Correction Prompt', async () => {
            try {
              await navigator.clipboard.writeText(correctionText);
              copyCorr.textContent = 'Copied!';
              setTimeout(() => { copyCorr.textContent = 'Copy Correction Prompt'; }, 2000);
            } catch (e) { alert('Failed: ' + e.message); }
          }, { style: 'margin-top: 0.5rem; padding: 0.25rem 0.75rem; background: #f87171; color: #fff; border: none; border-radius: 4px; cursor: pointer; font-size: 0.8rem;' });
          errList.append(copyCorr);
          card.append(errList);
        }

        // Warnings
        if (chunk.result.warnings.length > 0) {
          const warnList = el('div');
          warnList.style.cssText = 'margin-top: 0.5rem; font-size: 0.8rem;';
          warnList.append(el('strong', `Warnings (${chunk.result.warnings.length}):`));
          const ul = el('ul');
          ul.style.cssText = 'margin: 0.25rem 0; padding-left: 1.5rem; color: #eab308;';
          chunk.result.warnings.slice(0, 10).forEach(w => { ul.append(el('li', w)); });
          if (chunk.result.warnings.length > 10) ul.append(el('li', `… and ${chunk.result.warnings.length - 10} more`));
          warnList.append(ul);
          card.append(warnList);
        }

        card.append(el('div', `Added: ${chunk.addedAt}`));
        listSection.append(card);
      });

      container.append(listSection);

      // Merge section
      if (validCount >= 1) {
        const mergeSection = el('div');
        mergeSection.style.cssText = 'border-top: 1px solid #2e3348; padding-top: 1.5rem;';
        mergeSection.append(el('h4', 'Merge Valid Chunks'));
        const mergeDesc = el('p', `Merge all ${validCount} valid chunk(s) into a single pack (${totalQ} questions total). Invalid chunks are excluded.`);
        mergeDesc.style.cssText = 'font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.5rem;';
        mergeSection.append(mergeDesc);

        const mergeBtn = btn('Merge & Save to Studio', () => {
          const validChunks = s.validatedChunks.filter(c => c.valid);
          const first = validChunks[0].result.pack;
          const merged = {
            schemaVersion: 2,
            subject: first.subject || s.setup.moduleKey,
            bucket: first.bucket || s.setup.bucket,
            stimuli: {},
            images: {},
            questions: []
          };

          const allIds = new Set();
          const idConflicts = [];
          for (const chunk of validChunks) {
            const p = chunk.result.pack;
            // Merge stimuli
            if (p.stimuli) Object.assign(merged.stimuli, p.stimuli);
            // Merge images
            if (p.images) Object.assign(merged.images, p.images);
            // Merge questions (checking for ID conflicts)
            for (const q of p.questions) {
              if (allIds.has(q.id)) { idConflicts.push(q.id); }
              else { allIds.add(q.id); merged.questions.push(q); }
            }
          }

          if (idConflicts.length > 0) {
            s.message = `Merge failed: duplicate IDs across chunks: ${idConflicts.join(', ')}`;
            draw(s);
            return;
          }

          s.mergedPack = merged;
          s.message = `Merged ${validChunks.length} chunk(s) → ${merged.questions.length} questions. Ready for Tab 4 (Cropping).`;
          draw(s);
        }, { style: 'padding: 0.5rem 1rem; background: #22c55e; color: #fff; border: none; border-radius: 4px; cursor: pointer; font-weight: bold;' });
        mergeSection.append(mergeBtn);

        // Export merged JSON
        if (s.mergedPack) {
          const exportSection = el('div');
          exportSection.style.cssText = 'margin-top: 1rem; padding: 1rem; background: #1a1d27; border: 1px solid #22c55e; border-radius: 8px;';
          exportSection.append(el('strong', `✓ Merged Pack: ${s.mergedPack.questions.length} questions`));
          const exportBtn = btn('Copy Merged JSON', async () => {
            try {
              await navigator.clipboard.writeText(JSON.stringify(s.mergedPack, null, 2));
              exportBtn.textContent = 'Copied!';
              setTimeout(() => { exportBtn.textContent = 'Copy Merged JSON'; }, 2000);
            } catch (e) { alert('Failed: ' + e.message); }
          }, { style: 'margin-top: 0.5rem; padding: 0.25rem 0.75rem; background: #818cf8; color: #fff; border: none; border-radius: 4px; cursor: pointer; font-size: 0.8rem;' });
          exportSection.append(exportBtn);

          const downloadBtn = btn('Download merged.json', () => {
            const blob = new Blob([JSON.stringify(s.mergedPack, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = el('a');
            a.href = url; a.download = (s.setup.idPrefix || 'merged') + '_pack.json';
            a.click();
            URL.revokeObjectURL(url);
          }, { style: 'margin-top: 0.5rem; margin-left: 0.5rem; padding: 0.25rem 0.75rem; background: #818cf8; color: #fff; border: none; border-radius: 4px; cursor: pointer; font-size: 0.8rem;' });
          exportSection.append(downloadBtn);
          mergeSection.append(exportSection);
        }

        container.append(mergeSection);
      }
    }

    return container;
  }

  function getRequiredAssets(s) {
    if (!s.mergedPack) return [];
    const assets = [];
    
    const scan = (blocks, questionId, context) => {
      (blocks||[]).forEach((b) => {
        if (b.type === 'image' && b.assetId) {
          assets.push({ assetId: b.assetId, questionId, context });
        }
      });
    };

    if (s.mergedPack.stimuli) {
      for (const [stimId, stim] of Object.entries(s.mergedPack.stimuli)) {
        scan(stim.body, `Stimulus: ${stimId}`, 'Shared Stimulus');
      }
    }

    s.mergedPack.questions.forEach(q => {
      scan(q.body, q.id, 'Question body');
      scan(q.explanation, q.id, 'Explanation');
      (q.options||[]).forEach(opt => scan(opt.body, q.id, `Option ${opt.label}`));
    });

    const uniqueAssets = [];
    const seen = new Set();
    for (const a of assets) {
      if (!seen.has(a.assetId)) {
        seen.add(a.assetId);
        uniqueAssets.push(a);
      }
    }
    return uniqueAssets;
  }

  // ── Tab 4: Crop ───────────────────────────────────────
  function drawCropTab(s) {
    const container = el('div');
    container.append(el('h3', '4. Guided Cropping'));
    
    if (!s.mergedPack) {
      container.append(el('p', 'Merge JSON chunks in Tab 3 first.'));
      return container;
    }

    const required = getRequiredAssets(s);
    if (required.length === 0) {
      container.append(el('p', 'No image blocks found in the merged pack. You can skip to Tab 5.'));
      return container;
    }

    const info = el('p', `Found ${required.length} required image(s) in the merged pack.`);
    info.style.marginBottom = '1rem';
    container.append(info);

    const split = el('div');
    split.style.cssText = 'display:flex;gap:2rem;align-items:flex-start;';

    const left = el('div');
    left.style.cssText = 'flex: 1; background: #1a1d27; border: 1px solid #2e3348; border-radius: 8px; padding: 1rem;';
    
    const fileRow = el('div');
    fileRow.style.cssText = 'display:flex;gap:1rem;margin-bottom:1rem;align-items:center;';
    const fileInput = el('input');
    fileInput.type = 'file';
    fileInput.accept = 'application/pdf';
    fileRow.append(fileInput);
    
    const pageControls = el('div');
    pageControls.style.cssText = 'display:flex;gap:0.5rem;align-items:center;';
    pageControls.style.display = 'none';
      const zoomControls = el('div');
      zoomControls.style.cssText = 'display:flex;gap:0.5rem;align-items:center;margin-left:auto;';
      const zoomOutBtn = btn('Zoom Out (-)', null, {style:'padding:0.25rem 0.5rem;'});
      const zoomLabel = el('span', '100%');
      const zoomInBtn = btn('Zoom In (+)', null, {style:'padding:0.25rem 0.5rem;'});
      zoomControls.append(zoomOutBtn, zoomLabel, zoomInBtn);
      fileRow.append(zoomControls);

    const prevBtn = btn('◀', null, {style:'padding:0.25rem 0.5rem;'});
    const nextBtn = btn('▶', null, {style:'padding:0.25rem 0.5rem;'});
    const pageLabel = el('span', 'Page ? / ?');
    pageControls.append(prevBtn, pageLabel, nextBtn);
    fileRow.append(pageControls);
    left.append(fileRow);

    const canvasWrap = el('div');
    canvasWrap.style.cssText = 'position:relative; overflow:auto; background:#000; border:1px solid #444; max-height:70vh;';
    const canvas = el('canvas');
    canvas.style.cssText = 'display:block; cursor:crosshair;';
    const overlay = el('div');
    overlay.style.cssText = 'position:absolute; border:2px dashed #818cf8; background:rgba(129,140,248,0.2); pointer-events:none; display:none;';
    canvasWrap.append(canvas, overlay);
    left.append(canvasWrap);
    
    const cropControls = el('div');
    cropControls.style.cssText = 'margin-top:1rem; display:flex; gap:1rem; align-items:center;';
    cropControls.style.display = 'none';
    const assignSelect = el('select');
    assignSelect.style.cssText = 'padding:0.5rem; background:#0f111a; color:#fff; border:1px solid #2e3348; border-radius:4px;';
    required.forEach(r => {
      const opt = el('option', `${r.questionId} (${r.context})`);
      opt.value = r.assetId;
      assignSelect.append(opt);
    });
    const saveCropBtn = btn('Save Crop', null, {style:'padding:0.5rem 1rem;background:#4ade80;color:#0d2b1a;border:none;border-radius:4px;font-weight:bold;cursor:pointer;'});
    cropControls.append(el('span','Assign to:'), assignSelect, saveCropBtn);
    left.append(cropControls);

    split.append(left);

    const right = el('div');
    right.style.cssText = 'width: 320px; display:flex; flex-direction:column; gap:1rem;';
    
    const renderChecklist = () => {
      right.replaceChildren();
      right.append(el('h4', 'Required Images'));
      let allDone = true;
      required.forEach(r => {
        const item = el('div');
        item.style.cssText = 'background:#1a1d27; border:1px solid #2e3348; border-radius:8px; padding:0.75rem;';
        const title = el('div', `${r.questionId}`);
        title.style.fontWeight = 'bold';
        const ctx = el('div', r.context);
        ctx.style.cssText = 'font-size:0.8rem; color:var(--text-muted); margin-bottom:0.5rem;';
        item.append(title, ctx);
        
        const existing = s.crops.find(c => c.assetId === r.assetId);

        if (existing) {
          const img = el('img');
          img.src = existing.url;
          img.style.cssText = 'max-width:100%; max-height:100px; border:1px solid #444; border-radius:4px; cursor:zoom-in;';
          img.title = 'Click to enlarge';
          img.addEventListener('click', () => {
            const overlay = el('div');
            overlay.style.cssText = 'position:fixed; top:0; left:0; width:100vw; height:100vh; background:rgba(0,0,0,0.8); z-index:9999; display:flex; flex-direction:column; align-items:center; justify-content:center; padding:2rem; box-sizing:border-box;';
            const closeBtn = document.createElement('button');
            closeBtn.textContent = 'Close (Esc)';
            closeBtn.style.cssText = 'position:absolute; top:20px; right:20px; padding:0.5rem 1rem; font-size:1rem; cursor:pointer; z-index:10000; background:#333; color:#fff; border:none; border-radius:4px;';
            closeBtn.onclick = () => overlay.remove();
            const wrap = el('div');
            wrap.style.cssText = 'overflow:auto; max-width:100%; max-height:100%; position:relative;';
            const largeImg = el('img');
            largeImg.src = existing.url;
            largeImg.style.cssText = 'display:block; margin:auto; max-width:100%; max-height:100vh; object-fit:contain; transition: transform 0.2s; cursor:zoom-in;';
            let zoomed = false;
            largeImg.addEventListener('click', (e) => {
              e.stopPropagation();
              zoomed = !zoomed;
              if (zoomed) {
                largeImg.style.maxHeight = 'none';
                largeImg.style.maxWidth = 'none';
                largeImg.style.cursor = 'zoom-out';
              } else {
                largeImg.style.maxHeight = '100vh';
                largeImg.style.maxWidth = '100%';
                largeImg.style.cursor = 'zoom-in';
              }
            });
            wrap.append(largeImg);
            overlay.append(closeBtn, wrap);
            overlay.addEventListener('click', () => overlay.remove());
            const handleEsc = (e) => { if (e.key === 'Escape') { overlay.remove(); document.removeEventListener('keydown', handleEsc); } };
            document.addEventListener('keydown', handleEsc);
            document.body.append(overlay);
          });
          item.append(img);
          const remove = btn('Remove', () => {

            URL.revokeObjectURL(existing.url);
            s.crops = s.crops.filter(c => c.assetId !== r.assetId);
            renderChecklist();
          }, {style:'display:block; margin-top:0.5rem; font-size:0.75rem; color:#f87171; background:transparent; border:none; cursor:pointer;'});
          item.append(remove);
        } else {
          allDone = false;
          const badge = el('span', 'Pending');
          badge.style.cssText = 'font-size:0.75rem; padding:0.2rem 0.5rem; background:#444; border-radius:4px;';
          item.append(badge);
        }
        right.append(item);
      });
      if (allDone) {
        const doneMsg = el('div', 'All images cropped! Proceed to Tab 5.');
        doneMsg.style.cssText = 'padding:1rem; background:rgba(74,222,128,0.1); border:1px solid #4ade80; color:#4ade80; border-radius:8px; text-align:center;';
        right.prepend(doneMsg);
      }
    };
    renderChecklist();
    split.append(right);
    container.append(split);


    let renderTask = null;
    s.zoomLevel = s.zoomLevel || 1.0;
    
    const applyZoom = () => {
      zoomLabel.textContent = Math.round(s.zoomLevel * 100) + '%';
      if (s.pdfBaseWidth) {
        canvas.style.width = (s.pdfBaseWidth * s.zoomLevel) + 'px';
        canvas.style.height = 'auto';
      }
    };
    
    zoomOutBtn.addEventListener('click', () => { s.zoomLevel = Math.max(0.2, s.zoomLevel - 0.2); applyZoom(); });
    zoomInBtn.addEventListener('click', () => { s.zoomLevel = Math.min(3.0, s.zoomLevel + 0.2); applyZoom(); });
    
    const renderPage = async () => {
      if (!s.pdfDoc) return;
      pageLabel.textContent = `Page ${s.currentPage} / ${s.pdfNumPages}`;
      pageControls.style.display = 'flex';
      
      const page = await s.pdfDoc.getPage(s.currentPage);
      s.pdfBaseWidth = page.getViewport({ scale: 1.0 }).width;
      
      const viewport = page.getViewport({ scale: 2.0 });
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      const ctx = canvas.getContext('2d');
      applyZoom();
      
      if (renderTask) renderTask.cancel();
      renderTask = page.render({ canvasContext: ctx, viewport });
      await renderTask.promise;
    };


    fileInput.addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      s.busy = true; fileInput.disabled = true;
      try {
        await loadPdfJs();
        const arrayBuffer = await file.arrayBuffer();
        if (s.pdfDoc) s.pdfDoc.destroy();
        s.pdfDoc = await window.pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        s.pdfNumPages = s.pdfDoc.numPages;
        s.currentPage = 1;
        await renderPage();
      } catch (err) {
        alert('Failed to load PDF: ' + err.message);
      } finally {
        s.busy = false; fileInput.disabled = false;
      }
    });

    prevBtn.addEventListener('click', () => { if(s.currentPage > 1) { s.currentPage--; renderPage(); } });
    nextBtn.addEventListener('click', () => { if(s.currentPage < s.pdfNumPages) { s.currentPage++; renderPage(); } });

    let isDrawing = false, startX, startY, currentX, currentY;
    canvas.addEventListener('mousedown', e => {
      if (!s.pdfDoc) return;
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      startX = (e.clientX - rect.left) * scaleX;
      startY = (e.clientY - rect.top) * scaleY;
      isDrawing = true;
      overlay.style.display = 'block';
      overlay.style.left = (startX / scaleX) + 'px';
      overlay.style.top = (startY / scaleY) + 'px';
      overlay.style.width = '0px';
      overlay.style.height = '0px';
      cropControls.style.display = 'none';
    });
    
    canvas.addEventListener('mousemove', e => {
      if (!isDrawing) return;
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      currentX = (e.clientX - rect.left) * scaleX;
      currentY = (e.clientY - rect.top) * scaleY;
      
      const x = Math.min(startX, currentX) / scaleX;
      const y = Math.min(startY, currentY) / scaleY;
      const w = Math.abs(currentX - startX) / scaleX;
      const h = Math.abs(currentY - startY) / scaleY;
      
      overlay.style.left = x + 'px';
      overlay.style.top = y + 'px';
      overlay.style.width = w + 'px';
      overlay.style.height = h + 'px';
    });
    
    canvas.addEventListener('mouseup', () => {
      if (!isDrawing) return;
      isDrawing = false;
      if (Math.abs(currentX - startX) > 20 && Math.abs(currentY - startY) > 20) {
        cropControls.style.display = 'flex';
      } else {
        overlay.style.display = 'none';
      }
    });

    saveCropBtn.addEventListener('click', () => {
      const x = Math.min(startX, currentX);
      const y = Math.min(startY, currentY);
      const w = Math.abs(currentX - startX);
      const h = Math.abs(currentY - startY);
      
      const cropCanvas = document.createElement('canvas');
      cropCanvas.width = w; cropCanvas.height = h;
      cropCanvas.getContext('2d').drawImage(canvas, x, y, w, h, 0, 0, w, h);
      
      cropCanvas.toBlob(blob => {
        const assetId = assignSelect.value;
        const url = URL.createObjectURL(blob);
        s.crops = s.crops.filter(c => c.assetId !== assetId);
        s.crops.push({ assetId, blob, url });
        overlay.style.display = 'none';
        cropControls.style.display = 'none';
        
        const missing = required.find(r => !s.crops.some(c => c.assetId === r.assetId));
        if (missing) assignSelect.value = missing.assetId;
        
        renderChecklist();
      }, 'image/png');
    });

    // Re-render current page if re-opened tab
    if (s.pdfDoc) renderPage();

    return container;
  }

  // ── Tab 5: Private Testing ────────────────────────────
  async function uploadDraft(s) {
    if (s.busy || !s.mergedPack || !s.setup.moduleKey) return;
    s.busy = true; s.controller = new AbortController(); s.message = ''; draw(s);
    try {
      const required = getRequiredAssets(s);
      const missing = required.filter(r => !s.crops.some(c => c.assetId === r.assetId));
      if (missing.length > 0) throw new Error(`Missing ${missing.length} cropped image(s). Return to Tab 4.`);

      // 1. Prepare Manifest
const manifest = {
        contentVersion: 1,
        moduleKey: s.setup.moduleKey,
        units: [],
        papers: [],
        packs: [],
        assets: [],
        questionImages: {}
      };

      const usedUnits = new Set();
      const usedYears = new Set();
      s.mergedPack.questions.forEach(q => {
        if (Number.isInteger(q.unit)) usedUnits.add(q.unit);
        else if (typeof q.unit === 'string' && !isNaN(parseInt(q.unit))) { q.unit = parseInt(q.unit); usedUnits.add(q.unit); }
        if (typeof q.year === 'string' && q.year) usedYears.add(q.year);
      });
      
      for (const u of usedUnits) manifest.units.push({ id: u, label: String(u) });
      for (const y of usedYears) manifest.papers.push({ year: y, label: y });

      if (s.setup.bucket === 'pastPaper' && s.setup.year && !usedYears.has(s.setup.year)) {
         manifest.papers.push({ year: s.setup.year, label: s.setup.year });
      } else if (s.setup.bucket === 'pastUnit' && s.setup.unitOrPaper && !usedUnits.has(Number(s.setup.unitOrPaper))) {
         manifest.units.push({ id: Number(s.setup.unitOrPaper), label: String(s.setup.unitOrPaper) });
      }

      const packBytes = new TextEncoder().encode(JSON.stringify(s.mergedPack));
      const packSha = await hash(new Blob([packBytes]));
      const packId = `${s.setup.idPrefix}_pack`;
      manifest.packs.push({
        packId, bucket: s.setup.bucket, questionCount: s.mergedPack.questions.length,
        bytes: packBytes.length, sha256: packSha
      });

      const uploads = [];
      uploads.push({ name: packId + '.json', blob: new Blob([packBytes], {type: 'application/json'}), kind: 'pack', mime: 'application/json' });

const getImageDims = (blob) => new Promise(res => {
        const url = URL.createObjectURL(blob);
        const img = new Image();
        img.onload = () => { URL.revokeObjectURL(url); res({w: img.naturalWidth, h: img.naturalHeight}); };
        img.src = url;
      });

      for (const crop of s.crops) {
        const bytes = await crop.blob.arrayBuffer();
        const sha = await hash(crop.blob);
        const dims = await getImageDims(crop.blob);
        manifest.assets.push({ assetId: crop.assetId, sha256: sha, bytes: bytes.byteLength, mime: 'image/png', width: dims.w, height: dims.h });
        uploads.push({ name: `${crop.assetId}.png`, blob: crop.blob, kind: 'image', mime: 'image/png' });
      }

      const operationId = crypto.randomUUID();
      const draft = await rpc(s, 'begin', { operationId, moduleKey: s.setup.moduleKey });
      manifest.versionId = draft.draftId;
      s.draftId = draft.draftId;

      const manifestBytes = new TextEncoder().encode(JSON.stringify(manifest));
      uploads.push({ name: 'manifest.json', blob: new Blob([manifestBytes], {type: 'application/json'}), kind: 'manifest', mime: 'application/json' });

      s.message = 'Uploading files...'; draw(s);
      for (const u of uploads) {
        assertCurrent(s);
        const sha = await hash(u.blob);
        const opId = crypto.randomUUID();
        const slot = await rpc(s, 'reserve', { draftId: s.draftId, operationId: opId, filename: u.name, kind: u.kind, mime: u.mime, bytes: u.blob.size, sha256: sha });
        if (slot.state !== 'stored_unvalidated') {
          const res = await fetch(slot.putUrl, { method: 'PUT', body: u.blob, headers: slot.putHeaders, signal: s.controller.signal });
          if (!res.ok) throw new Error(`Failed to upload ${u.name}`);
          await rpc(s, 'complete', { uploadId: slot.uploadId });
        }
      }

      s.message = 'Validating on server...'; draw(s);
      const val = await rpc(s, 'validate', { draftId: s.draftId });
      if (val.state !== 'validated') {
        throw new Error('Server Validation Failed: ' + (val.diagnostics?.errors || []).join(', '));
      }
      s.validatedDraft = true;
      s.message = 'Draft uploaded and validated successfully!';
    } catch (e) {
      if (current(s)) s.message = e.message;
    } finally {
      if (current(s)) { s.busy = false; draw(s); }
    }
  }

  function drawTestTab(s) {
    const container = el('div');
    container.append(el('h3', '5. Private Testing'));
    const desc = el('p', 'Save private drafts to R2 and test them locally. (Stage 5)');
    desc.style.cssText = 'font-size:0.82rem;color:var(--text-muted); margin-bottom:1rem;';
    container.append(desc);

    if (!s.mergedPack) {
      container.append(el('p', 'Nothing to upload. Complete previous steps first.'));
      return container;
    }

    if (s.validatedDraft) {
      const ok = el('div', 'âœ… Draft is securely stored and validated in R2.');
      ok.style.cssText = 'padding:1rem; background:rgba(74,222,128,0.1); border:1px solid #4ade80; color:#4ade80; border-radius:8px; margin-bottom:1rem;';
      container.append(ok);
      const previewBtn = btn('Preview Locally (Coming Soon)', () => alert('Preview harness will be added in Stage 12.4'), {style:'padding:0.5rem 1rem;background:#38bdf8;color:#0c1f2e;border:none;border-radius:4px;font-weight:bold;cursor:pointer;'});
      container.append(previewBtn);
    } else {
      const upBtn = btn(s.busy ? 'Uploading...' : 'Upload Private Draft', () => uploadDraft(s), {style:'padding:0.5rem 1rem;background:#818cf8;color:#fff;border:none;border-radius:4px;font-weight:bold;cursor:pointer;', disabled: s.busy});
      container.append(upBtn);
    }

    return container;
  }

  // ── Tab 6: Public Release ─────────────────────────────
  async function publishDraft(s) {
    if (s.busy || !s.validatedDraft || !s.draftId) return;
    if (!confirm('Are you sure you want to publish this draft? It will become immutable and visible in production.')) return;
    s.busy = true; s.controller = new AbortController(); s.message = ''; draw(s);
    try {
      const stat = await rpc(s, 'publishStatus', { moduleKey: s.setup.moduleKey });
      await rpc(s, 'publish', { draftId: s.draftId, operationId: crypto.randomUUID(), expectedRevision: stat.revision });
      s.published = true;
      s.message = 'Successfully published!';
    } catch (e) {
      if (current(s)) s.message = e.message;
    } finally {
      if (current(s)) { s.busy = false; draw(s); }
    }
  }

  function drawReleaseTab(s) {
    const container = el('div');
    container.append(el('h3', '6. Explicit Public Release'));
    
    if (!s.validatedDraft) {
      container.append(el('p', 'You must upload and validate a draft in Tab 5 before publishing.'));
      return container;
    }

    if (s.published) {
      const ok = el('div', 'âœ… This pack is now live in production.');
      ok.style.cssText = 'padding:1rem; background:rgba(74,222,128,0.1); border:1px solid #4ade80; color:#4ade80; border-radius:8px; margin-bottom:1rem;';
      container.append(ok);
      return container;
    }

    const desc = el('p', 'Verify compatibility and publish an immutable version publicly. (Stage 6)');
    desc.style.cssText = 'font-size:0.82rem;color:var(--text-muted); margin-bottom:1rem;';
    container.append(desc);

    const pubBtn = btn(s.busy ? 'Publishing...' : 'Publish to Production', () => publishDraft(s), {style:'padding:0.5rem 1rem;background:#f87171;color:#fff;border:none;border-radius:4px;font-weight:bold;cursor:pointer;', disabled: s.busy});
    container.append(pubBtn);

    return container;
  }

  // ── Main Draw ───────────────────────────────────────────────────────
  function drawTabMenu(s) {
    const nav = el('div');
    nav.style = 'display:flex;gap:8px;margin-bottom:1.5rem;border-bottom:1px solid #2e3348;padding-bottom:12px;overflow-x:auto;';
    const tabs = [
      { id: 'setup', label: '1. Setup' },
      { id: 'prompts', label: '2. Master Prompts' },
      { id: 'validate', label: '3. Validate & Merge' },
      { id: 'crop', label: '4. Guided Cropping' },
      { id: 'test', label: '5. Private Testing' },
      { id: 'release', label: '6. Public Release' }
    ];
    tabs.forEach(t => {
      const isSelected = s.tab === t.id;
      const b = btn(t.label, () => { s.tab = t.id; draw(s); }, {
        style: `padding:8px 16px;border-radius:6px;border:none;cursor:pointer;font-weight:600;background:${isSelected ? '#818cf8' : 'transparent'};color:${isSelected ? '#fff' : 'var(--text)'};white-space:nowrap;`
      });
      nav.append(b);
    });
    return nav;
  }

  function draw(s) {
    if (!current(s)) return;
    s.host.replaceChildren();
    const section = el('section');
    section.id = 'mora-content-studio';
    section.append(el('h2', 'Content Studio (Schema V2)'));

    if (s.message) {
      const msg = el('p', s.message);
      msg.setAttribute('role', 'status');
      msg.style.color = s.message.includes('fail') || s.message.includes('error') ? '#f87171' : 'var(--text-muted)';
      section.append(msg);
    }

    section.append(drawTabMenu(s));

    let content;
    if (s.tab === 'setup') content = drawSetupTab(s);
    else if (s.tab === 'prompts') content = drawPromptsTab(s);
    else if (s.tab === 'validate') content = drawValidateTab(s);
    else if (s.tab === 'crop') content = drawCropTab(s);
    else if (s.tab === 'test') content = drawTestTab(s);
    else if (s.tab === 'release') content = drawReleaseTab(s);

    section.append(content);
    s.host.append(section);
  }

  // ── Lifecycle ───────────────────────────────────────────────────────
  function releaseResources(s) {
    if (!s) return;
    for (const crop of s.crops) URL.revokeObjectURL(crop.url);
    s.crops = [];
    if (s.pdfDoc) { try { s.pdfDoc.destroy(); } catch (_) {} }
    s.pdfDoc = null;
  }

  function close() {
    window.removeEventListener('beforeunload', beforeUnload);
    if (active) {
      releaseResources(active);
      active.host.replaceChildren();
      active = null;
    }
  }

  function canLeave() {
    if (!active) return true;
    if (active.busy) return window.confirm('A task is still running. Leave anyway?');
    const hasWork = (active.crops && active.crops.length > 0) ||
      (active.validatedChunks && active.validatedChunks.length > 0) ||
      active.mergedPack;
    if (hasWork) return window.confirm('You have unsaved studio work (chunks, images, or merged data). Leave anyway?');
    return true;
  }

  function beforeUnload(e) {
    if (active && (active.busy || (active.crops && active.crops.length > 0) ||
      (active.validatedChunks && active.validatedChunks.length > 0) || active.mergedPack)) {
      e.preventDefault();
      e.returnValue = '';
    }
  }

  window.MoraContentStudio = {
    open({ host }) {
      close();
      if (!allowed()) return;

      active = {
        host, owner: getUserId(), generation: generation(),
        busy: false, message: '', tab: 'setup',
        pdfDoc: null, pdfName: '', pdfNumPages: 0, currentPage: 0,
        crops: [],
        catalog:null,loading:false,
        selection:{semesterId:'',departmentId:'',streamId:'',moduleKey:'',bucket:'pastUnit',entryId:''},
        setup:{moduleKey:'',bucket:'pastUnit',unitOrPaper:'',year:'',idPrefix:''},
        chunkAnalysis: [],
        validatedChunks: [],
        mergedPack: null
      };

      window.addEventListener('beforeunload', beforeUnload);
      draw(active);loadCatalog(active);
    },
    close() {
      window.removeEventListener('beforeunload', beforeUnload);
      close();
    },
    canLeave
  };

  window.addEventListener('mora-auth-ready', () => { if (active && !current(active)) close(); });
  window.addEventListener('online',()=>{if(active)draw(active);});
  window.addEventListener('offline',()=>{if(active)draw(active);});
})();


