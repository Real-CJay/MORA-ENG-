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
      {id:'semesterId',label:'Semester',rows:[{id:'all',label:'All modules (including unplaced)'},...choices.semesters]},
      {id:'departmentId',label:'Department',rows:choices.departments,blank:'Common / directly under semester',disabled:s.selection.semesterId==='all'},
      {id:'streamId',label:'Stream',rows:choices.streams,blank:'Common / directly under department',disabled:!s.selection.departmentId||s.selection.semesterId==='all'},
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
    if(!choices.modules.length)container.append(el('p','No modules in this location. Try All modules or manage appearances in Curriculum.'));
    if(s.selection.moduleKey&&!choices.entries.length)container.append(el('p','No available entries. In Curriculum → All modules, open this module and create a unit or past paper.'));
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

  // ── Tab 2: Master Prompts (placeholder) ─────────────────────────────
  function drawPromptsTab(s) {
    const container = el('div');
    container.append(el('h3', 'Master Prompts & Chunk Instructions'));
    const desc = el('p', 'Paste the chunk analysis JSON here to generate specific V2 extraction prompts. (Stage 2)');
    desc.style.cssText = 'font-size:0.82rem;color:var(--text-muted);';
    container.append(desc);
    return container;
  }

  // ── Tab 3: Validate (placeholder) ───────────────────────────────────
  function drawValidateTab(s) {
    const container = el('div');
    container.append(el('h3', 'Validation & Merge'));
    const desc = el('p', 'Validate chunk JSONs against Schema V2 and merge them securely. (Stage 3)');
    desc.style.cssText = 'font-size:0.82rem;color:var(--text-muted);';
    container.append(desc);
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
    if (active.crops && active.crops.length > 0) return window.confirm('You have unsaved cropped images. Leave anyway?');
    return true;
  }

  function beforeUnload(e) {
    if (active && (active.busy || (active.crops && active.crops.length > 0))) {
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
        setup:{moduleKey:'',bucket:'pastUnit',unitOrPaper:'',year:'',idPrefix:''}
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
