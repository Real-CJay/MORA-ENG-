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

  function getMasterPrompt(setup) {
    const idPrefix = setup.idPrefix || 'MODULE';
    const moduleKey = setup.moduleKey || 'module';
    const bucket = setup.bucket || 'pastUnit';
    return `Mora Quiz — Schema V2 Master Prompt

ROLE: You are generating Mora Quiz schemaVersion 2 JSON question packs.
Return valid JSON only. No markdown fences. No commentary before or after the JSON.

MODULE CONTEXT:
- module/dataKey: "${moduleKey}"
- destination bucket: "${bucket}"
- ID prefix for all questions: "${idPrefix}_"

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

QUESTION OBJECT — OPTIONAL FIELDS:
- subject: string (include when practical, defaults to pack-level subject)
- unit: string or number
- topic: string
- year: string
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
        const parsed = JSON.parse(textarea.value.trim());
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

    const masterText = getMasterPrompt(s.setup);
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

  // ── V2 Validator (browser-side) ───────────────────────────────────────
  function validateV2Pack(jsonText) {
    const errors = [];
    const warnings = [];
    let pack;
    try { pack = JSON.parse(jsonText); } catch (e) { return { errors: ['JSON parse error: ' + e.message], warnings: [], pack: null, questions: [] }; }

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

  // ── Tab 4: Crop (placeholder) ───────────────────────────────────────
  function drawCropTab(s) {
    const container = el('div');
    container.append(el('h3', 'Guided PDF Cropping'));
    const desc = el('p', 'Load local PDF and extract images mapped to the merged JSON. (Stage 4)');
    desc.style.cssText = 'font-size:0.82rem;color:var(--text-muted);';
    container.append(desc);
    return container;
  }

  // ── Tab 5: Private Testing (placeholder) ────────────────────────────
  function drawTestTab(s) {
    const container = el('div');
    container.append(el('h3', 'Private Upload & Testing'));
    const desc = el('p', 'Save private drafts to R2 and test them locally. (Stage 5)');
    desc.style.cssText = 'font-size:0.82rem;color:var(--text-muted);';
    container.append(desc);
    return container;
  }

  // ── Tab 6: Public Release (placeholder) ─────────────────────────────
  function drawReleaseTab(s) {
    const container = el('div');
    container.append(el('h3', 'Explicit Public Release'));
    const desc = el('p', 'Verify compatibility and publish an immutable version publicly. (Stage 6)');
    desc.style.cssText = 'font-size:0.82rem;color:var(--text-muted);';
    container.append(desc);

    // Fallback link to legacy uploader
    const fallback = el('div');
    fallback.style = 'margin-top:2rem;padding:1rem;background:#1a1d27;border:1px solid #2e3348;border-radius:8px;';
    fallback.append(el('p', 'Need the legacy manifest uploader? Switch using the button below.'));
    fallback.append(btn('Open Legacy Uploader', () => {
      if (!window.MoraContentUploadAdmin) { alert('Legacy uploader not available.'); return; }
      close();
      window.MoraContentUploadAdmin.open({ host: s.host });
    }));
    container.append(fallback);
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
