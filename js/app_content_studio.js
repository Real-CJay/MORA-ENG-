// Content Studio — browser-based PDF ingestion, prompt generation,
// JSON assembly, image cropping and publishing pipeline.
// Adheres strictly to Schema V2 and private/public release boundaries.
(function () {
  'use strict';
  let active = null;
  const steps = [
    ['setup', 'Setup'], ['prompts', 'Master Prompts'], ['validate', 'Validate & Merge'],
    ['crop', 'Guided Cropping'], ['test', 'Private Testing'], ['release', 'Public Release']
  ];
  const chooseDestinationNotice = 'Choose a unit or past paper. Draft entries are available to admins only.';

  const allowed = () => typeof isAdmin === 'function' && isAdmin() && !!getUserId() && (!window.MoraAdminSecurity || window.MoraAdminSecurity.canAccess());
  const generation = () => typeof authGeneration === 'number' ? authGeneration : 0;
  const current = s => active === s && s.host.isConnected && allowed() &&
    s.owner === getUserId() && s.generation === generation();

  // Separate authoring recovery; existing quiz progress/upload receipts are untouched.
  const workspaceStore=window.MoraStudioWorkspace?.createStore();
  const workspaceProject=()=>typeof SUPABASE_URL==='string'?SUPABASE_URL:location.origin;
  const cropIds=new WeakMap();
  const hasWorkspaceWork=s=>!!(s.selection.moduleKey||s.fullJsonText||s.chunkDraft||s.analysisDraft||s.chunkAnalysis.length||s.validatedChunks.length||s.mergedPack||s.crops.length);
  function workspaceData(s){
    return {formatVersion:1,selection:{...s.selection},chunkAnalysis:s.chunkAnalysis,analysisDraft:s.analysisDraft||'',
      chunks:s.validatedChunks.map(c=>({rawText:c.rawText,index:c.index})),chunkDraft:s.chunkDraft||'',
      fullJsonText:s.fullJsonText||'',mergedPack:s.mergedPack,tab:s.tab,pdfName:s.pdfName||'',
      currentPage:s.currentPage||1,zoomLevel:s.zoomLevel||1,
      crops:s.crops.map(({assetId,blob,width,height})=>({assetId,blob,width,height}))};
  }
  function workspaceFingerprint(data){
    return JSON.stringify({...data,crops:data.crops.map(c=>{
      if(!cropIds.has(c.blob))cropIds.set(c.blob,crypto.randomUUID());
      return {assetId:c.assetId,width:c.width,height:c.height,blob:cropIds.get(c.blob)};
    })});
  }
  function workspaceStatus(s){
    if(s.workspaceStatusNode?.isConnected)s.workspaceStatusNode.textContent=s.workspaceMessage||'Local recovery not saved yet.';
    for(const button of s.workspaceControls||[])button.disabled=!!(working(s)||s.workspaceSaving||
      (button.textContent==='Save now'&&s.workspaceConflict)||(button.textContent==='Restore'&&!s.catalog));
  }
  function scheduleWorkspace(s){
    if(!current(s)||!workspaceStore||s.restoring||s.workspaceConflict)return;
    if(!hasWorkspaceWork(s))return;
    clearTimeout(s.workspaceTimer);
    s.workspaceMessage='Changes pending local save…';workspaceStatus(s);
    s.workspaceTimer=setTimeout(()=>saveWorkspace(s),500);
  }
  async function saveWorkspace(s){
    if(!current(s)||!workspaceStore||s.restoring||s.workspaceConflict)return;
    clearTimeout(s.workspaceTimer);
    if(s.workspaceSaving){s.workspaceAgain=true;return;}
    const data=workspaceData(s),fingerprint=workspaceFingerprint(data),id=s.workspaceId,revision=s.workspaceRevision;
    if(fingerprint===s.workspaceSaved){s.workspaceMessage='Saved locally on this device.';workspaceStatus(s);return;}
    if(!hasWorkspaceWork(s))return;
    s.workspaceSaving=true;s.workspaceMessage='Saving locally…';workspaceStatus(s);
    try{
      const row=await workspaceStore.save(s.workspaceProject,s.owner,id,revision,data,
        (s.catalog?.modules.find(m=>m.id===s.selection.moduleKey)?.label||'Studio')+' / '+(s.setup.unitOrPaper||'Setup'));
      if(!current(s))return;
      s.workspaces=[row,...s.workspaces.filter(r=>r.id!==row.id)];
      if(s.workspaceId!==id)return;
      s.workspaceRevision=row.revision;s.workspaceSaved=fingerprint;
      s.workspaceMessage='Saved locally on this device.';
    }catch(e){if(current(s)){
      s.workspaceConflict=e.message==='WORKSPACE_CONFLICT';
      s.workspaceMessage=s.workspaceConflict?'Another window changed this workspace. Restore its latest copy or Save as new workspace; autosave is paused.':
        'Local save failed (storage unavailable, full, or workspace limits exceeded). Your previous saved copy was kept. Keep this page open and retry or export merged JSON.';
    }}finally{if(current(s)){
      s.workspaceSaving=false;workspaceStatus(s);
      if(s.workspaceAgain){s.workspaceAgain=false;scheduleWorkspace(s);}
    }}
  }
  function forkWorkspace(s){
    if(!s.selection.entryId&&!s.mergedPack&&!s.validatedChunks.length&&!s.fullJsonText&&!s.chunkDraft)return;
    saveWorkspace(s);
    s.workspaceId=crypto.randomUUID();s.workspaceRevision=0;s.workspaceSaved='';s.workspaceConflict=false;
  }
  async function listWorkspaces(s){
    if(!workspaceStore){s.workspaceMessage='Local recovery storage is unavailable.';workspaceStatus(s);return;}
    try{const rows=await workspaceStore.list(s.workspaceProject,s.owner);if(!current(s))return;s.workspaces=rows;}
    catch(_){if(current(s))s.workspaceMessage='Could not read local recovery storage. Existing saved work was not removed.';}
    if(current(s))draw(s);
  }
  async function restoreWorkspace(s,id){
    if(!current(s)||working(s)||s.loading||s.workspaceSaving||!s.catalog)return;
    if(!window.confirm('Replace the current Studio workspace with this local copy? Nothing will be uploaded or published.'))return;
    clearTimeout(s.workspaceTimer);invalidateUpload(s);
    s.restoring=true;draw(s);
    try{
      const row=await workspaceStore.read(s.workspaceProject,s.owner,id);assertCurrent(s);
      if(!row)throw Error('WORKSPACE_NOT_FOUND');
      const d=row.data,selection={...d.selection};
      for(const c of d.chunkAnalysis)for(const [field,allowed] of [['questionTypes',V2_QUESTION_TYPES],['blockTypes',V2_BLOCK_TYPES],['answerModes',V2_ANSWER_MODES]])
        if(c[field].some(value=>!allowed.includes(value)))throw Error('WORKSPACE_INVALID');
      const resolved=window.MoraCurriculumContent.resolve(s.catalog,selection);
      if(!resolved&&(selection.entryId||d.mergedPack))throw Error('WORKSPACE_DESTINATION_UNAVAILABLE');
      const setup=resolved||{moduleKey:'',bucket:selection.bucket,unitOrPaper:'',year:'',idPrefix:''};
      const chunks=d.chunks.map((c,i)=>{
        const result=validateV2Pack(c.rawText);
        if(result.pack){const error=resolved?validateChunkDestination(result.pack,setup,s.catalog):'Complete Setup before validating recovered chunks.';if(error)result.errors.push(error);}
        return {rawText:c.rawText,index:i+1,result,valid:!result.errors.length,addedAt:'Recovered locally'};
      });
      let pack=null;
      if(d.mergedPack){const result=validateV2Pack(JSON.stringify(d.mergedPack));
        if(result.errors.length)throw Error('WORKSPACE_REVALIDATION_REQUIRED');
        const error=validateChunkDestination(result.pack,setup,s.catalog);if(error)throw Error('WORKSPACE_DESTINATION_MISMATCH');
        pack=result.pack;
      }
      const required=pack?new Set(window.MoraContentSchema.requiredAssets(pack)):new Set();
      // Only validated authoring state is restored. Upload tickets/receipts and runtime objects are not.
      invalidateUpload(s);releaseResources(s);
      s.selection=selection;s.setup=setup;s.validatedChunks=chunks;s.chunkDraft=d.chunkDraft;s.fullJsonText=d.fullJsonText;
      updateSetup(s);
      s.chunkAnalysis=d.chunkAnalysis;s.analysisDraft=d.analysisDraft;s.mergedPack=pack;s.replacingChunk=null;s.entryEditor=null;
      s.crops=d.crops.filter(c=>required.has(c.assetId)).map(c=>({...c,url:URL.createObjectURL(c.blob)}));
      s.pdfName=d.pdfName;s.currentPage=d.currentPage;s.zoomLevel=d.zoomLevel;
      s.workspaceId=id;s.workspaceRevision=row.revision;s.workspaceConflict=false;
      s.tab=pack?'crop':'setup';s.workspaceSaved=workspaceFingerprint(workspaceData(s));
      s.workspaceMessage='Recovered locally. Reselect the PDF if more cropping is needed. Upload/publication still require explicit actions.';
      s.message='Local copy rechecked against the current curriculum. No upload or publication was resumed.';
    }catch(_){if(current(s))s.message='Could not restore this workspace. Refresh Curriculum and retry; the current work and saved copy were not deleted.';}
    finally{if(current(s)){s.restoring=false;draw(s);}}
  }
  function drawWorkspace(s){
    const panel=el('div');panel.className='studio-recovery';
    s.workspaceControls=[];
    const action=(...args)=>{const button=btn(...args);button.className='btn-home';s.workspaceControls.push(button);return button;};
    const box=el('details');box.open=!!s.workspaceDrawerOpen;box.addEventListener('toggle',()=>{s.workspaceDrawerOpen=box.open;});
    box.append(el('summary','Local workspace recovery'));
    const status=el('p',s.workspaceMessage||'Local recovery saves to this browser/device only.');status.setAttribute('role','status');
    s.workspaceStatusNode=status;panel.append(el('h4','Local draft'),status,box);
    box.append(el('p','Not cloud backup or encrypted storage. Other users of this browser profile may access device data. PDFs and unsaved Curriculum edits are not saved. Limits: 64 MiB per workspace; crops must meet upload limits.'));
    box.append(action('Save now',()=>saveWorkspace(s),{disabled:working(s)||s.restoring||s.workspaceSaving||s.workspaceConflict}));
    box.append(action('Save as new workspace',()=>{
      if(working(s)||s.restoring||s.workspaceSaving)return;
      s.workspaceId=crypto.randomUUID();s.workspaceRevision=0;s.workspaceSaved='';s.workspaceConflict=false;saveWorkspace(s);
    },{disabled:working(s)||s.restoring||s.workspaceSaving}));
    box.append(action('Refresh saved workspaces',()=>listWorkspaces(s),{disabled:s.restoring||s.workspaceSaving}));
    for(const row of s.workspaces){
      const item=el('div');item.append(el('span',row.label+' · '+new Date(row.updatedAt).toLocaleString()));
      item.append(action('Restore',()=>restoreWorkspace(s,row.id),{disabled:working(s)||s.restoring||s.workspaceSaving||!s.catalog}));
      item.append(action('Delete local copy',async()=>{
        if(!current(s)||working(s)||s.restoring||s.workspaceSaving||!window.confirm('Delete only this saved local workspace? Cloud drafts, published papers and quiz progress are unaffected.'))return;
        if(row.id===s.workspaceId){clearTimeout(s.workspaceTimer);s.workspaceConflict=true;}
        try{await workspaceStore.remove(s.workspaceProject,s.owner,row.id,row.revision);if(!current(s))return;
          s.workspaces=s.workspaces.filter(r=>r.id!==row.id);
          if(row.id===s.workspaceId){clearTimeout(s.workspaceTimer);s.workspaceId=crypto.randomUUID();s.workspaceRevision=0;s.workspaceSaved='';s.workspaceConflict=true;
            s.workspaceMessage='Local copy deleted. Autosave paused; Save as new workspace to retain the current in-memory work.';}
        }catch(_){if(current(s))s.workspaceMessage='Delete failed or the saved copy changed. Refresh the list before retrying.';}
        if(current(s))draw(s);
      },{disabled:working(s)||s.restoring||s.workspaceSaving}));box.append(item);
    }
    return panel;
  }

  // ── Helpers ──────────────────────────────────────────────────────────
  const el = (tag, text) => {
    const e = document.createElement(tag);
    if(['input','select','textarea'].includes(tag))e.className=(e.className||'')+' studio-ui-control';
    if(tag==='pre')e.className=(e.className||'')+' studio-ui-source';
    if (text !== undefined) e.textContent = text;
    return e;
  };
  function btn(text, action, opts) {
    const b = el('button', text);
    let cls = (b.className || '') + ' studio-ui-button';
    if (opts?.primary || opts?.style?.includes('#818cf8')) cls += ' studio-ui-primary';
    if (opts?.variant === 'emerald') cls += ' studio-ui-emerald';
    if (opts?.variant === 'danger') cls += ' studio-ui-danger';
    b.className = cls.trim();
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
  const working = s => s.busy || s.restoring || (s.uploadHost && window.MoraContentUploadAdmin.isBusy()) || (s.mode === 'batch' && window.MoraContentBatchImport?.isBusy?.());
  function invalidateUpload(s) {
    if(s.uploadHost)window.MoraContentUploadAdmin.close();
    s.uploadHost=null;s.uploadPackage=null;s.uploadOpened=false;
  }
  function invalidateContent(s) {
    invalidateUpload(s);s.mergedPack=null;
    for(const crop of s.crops||[])URL.revokeObjectURL(crop.url);
    s.crops=[];
  }

  // ── PDF.js Loader ───────────────────────────────────────────────────
  let pdfjsLoaded = false;
  let pdfjsLoading=null;
  async function loadPdfJs() {
    if (pdfjsLoaded) return;
    if(pdfjsLoading)return pdfjsLoading;
    pdfjsLoading = new Promise((resolve, reject) => {
      const script = el('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
      script.integrity='sha384-/1qUCSGwTur9vjf/z9lmu/eCUYbpOTgSjmpbMQZ1/CtX2v/WcAIKqRv+U1DUCG6e';
      script.crossOrigin='anonymous';
      script.onload = async () => {
        try{
          // Worker() has no SRI option. Fetch verified bytes first, including on
          // a first visit before a service worker controls this page.
          const response=await fetch('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js',{
            integrity:'sha384-SnzOobpRMLXZ52iJvZm/C0fYw0OQemTXzTjIsdsfMcrCtCEe9qgzxTd3RSklO5x2',
            mode:'cors',credentials:'omit',signal:AbortSignal.timeout(15000)});
          if(!response.ok)throw Error('PDF_ENGINE_UNAVAILABLE');
          const bytes=await response.arrayBuffer();
          window.pdfjsLib.GlobalWorkerOptions.workerSrc=URL.createObjectURL(new Blob([bytes],{type:'application/javascript'}));
          pdfjsLoaded = true;resolve();
        }catch{reject(Error('PDF_ENGINE_UNAVAILABLE'));}
      };
      script.onerror = ()=>reject(Error('PDF_ENGINE_UNAVAILABLE'));
      document.head.appendChild(script);
    }).catch(error=>{pdfjsLoading=null;throw error;});
    return pdfjsLoading;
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
    if(!current(s)||s.loading||working(s))return;
    if(navigator.onLine===false){s.message='Connect to load the admin catalog, then Retry.';draw(s);return;}
    s.loading=true;s.message='Loading curriculum…';draw(s);let timer;
    try{
      const data=await Promise.race([window.MoraCurriculum.adminSnapshot(),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('TIMEOUT')),10000);})]);
      if(!current(s))return;
      s.catalog=window.MoraCurriculumContent.validate(data,true);updateSetup(s);
      if(s.entryEditor?.needsReview)reconcileEntryEditor(s);
      else s.message=chooseDestinationNotice;
    }catch(e){if(current(s)){s.catalog=null;updateSetup(s);s.message=e.message==='CONTENT_METADATA_REQUIRED'?'The units/papers database update is required. Apply the reviewed migration before using these selectors.':'Could not load curriculum. Check connectivity and choose Retry.';}}
    finally{clearTimeout(timer);if(current(s)){s.loading=false;draw(s);}}
  }

  function boundedCatalog(promise){
    let timer;
    return Promise.race([promise,new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('TIMEOUT')),10000);})]).finally(()=>clearTimeout(timer));
  }
  function entryEditorDirty(s){
    const e=s.entryEditor;
    return !!e&&!e.needsReview&&(e.create||e.label!==e.originalLabel||e.key!==e.originalKey);
  }
  function writablePlacement(s,choices){
    const p=choices.placement;
    if(!p||p.status==='archived')return false;
    const chain=[['semesters',p.semester_id],['departments',p.department_id],['streams',p.stream_id],['modules',p.module_id]];
    return chain.every(([type,id])=>!id||s.catalog[type].some(row=>row.id===id&&row.status!=='archived'));
  }
  function nextUnitNumber(s,placementId){
    return 1+Math.max(0,...s.catalog.units.filter(u=>u.placement_id===placementId).map(u=>u.unit_key));
  }
  function publicationFolders(s,choices){
    const p=choices.placement;if(!p)return [];
    const rows=[],add=(entity,id)=>{const row=s.catalog[entity]?.find(r=>r.id===id);if(row&&!rows.some(r=>r.entity===entity&&r.row.id===id))rows.push({entity,row});};
    add('semesters',p.semester_id);
    const department=s.catalog.departments.find(r=>r.id===p.department_id);
    if(department){add('department_identities',department.identity_id);add('departments',department.id);}
    const stream=s.catalog.streams.find(r=>r.id===p.stream_id);
    if(stream){add('stream_identities',stream.identity_id);add('streams',stream.id);}
    add('modules',p.module_id);add('placements',p.id);
    const used=s.mergedPack?new Set(s.mergedPack.questions.flatMap(q=>window.MoraContentSchema.unitKeys(q))):null;
    if(s.selection.bucket==='pastPaper'){
      for(const u of s.catalog.units.filter(r=>r.placement_id===p.id&&(!used||used.has(r.unit_key))))add('units',u.id);
      add('papers',s.selection.entryId);
    }else{
      add('units',s.selection.entryId);
      if(used)for(const u of s.catalog.units.filter(r=>r.placement_id===p.id&&used.has(r.unit_key)))add('units',u.id);
    }
    return rows;
  }
  async function publishFolders(s,folders){
    if(working(s)||navigator.onLine===false||!current(s)||entryEditorDirty(s))return;
    const pending=folders.filter(r=>r.row.status==='draft');
    if(!pending.length||folders.some(r=>r.row.status==='archived'))return;
    if(!window.confirm('Publish these curriculum folders: '+pending.map(r=>r.row.label||r.row.id).join(', ')+
      '? They become visible to students. Private uploaded questions still require the separate Publish publicly action.'))return;
    s.busy=true;s.message='Publishing curriculum folders…';draw(s);
    try{
      for(const item of pending){
        if(!current(s))return;
        await boundedCatalog(window.MoraCurriculum.write(item.entity,'update',item.row.id,{status:'published'},s.catalog.revision));
        if(!current(s))return;
        const snapshot=await boundedCatalog(window.MoraCurriculum.adminSnapshot());
        if(!current(s))return;
        s.catalog=window.MoraCurriculumContent.validate(snapshot,true);
        if(s.catalog[item.entity].find(r=>r.id===item.row.id)?.status!=='published')throw Error('UNCONFIRMED_CATALOG_WRITE');
      }
      updateSetup(s);s.message='Curriculum folders published. Existing units and papers were reused. Your uploaded questions remain private until Publish publicly.';
    }catch(error){
      if(!current(s))return;
      try{const snapshot=await boundedCatalog(window.MoraCurriculum.adminSnapshot());if(!current(s))return;s.catalog=window.MoraCurriculumContent.validate(snapshot,true);updateSetup(s);}catch(_){if(current(s))s.catalog=null;}
      if(current(s))s.message='Publishing stopped. Some folders may already be published. Refresh and review their current status before retrying; nothing was recreated.';
    }finally{if(current(s)){s.busy=false;draw(s);}}
  }
  function openEntryEditor(s,entity,row,placement){
    if(working(s)||!placement||navigator.onLine===false)return;
    if(entryEditorDirty(s)&&!window.confirm('Discard unsaved unit or paper edits?'))return;
    if((s.mergedPack||s.validatedChunks.length||s.crops.length)&&!window.confirm('Selecting a new destination after saving clears assembled chunks and crops. Continue?'))return;
    const keyName=entity==='units'?'unit_key':'paper_key';
    const key=row?.[keyName]??'';
    s.entryEditor={entity,id:row?.id||(entity==='units'?'unit_':'paper_')+crypto.randomUUID(),placementId:placement.id,
      create:!row,key,originalKey:key,label:row?.label||'',originalLabel:row?.label||'',status:row?.status||'draft',needsReview:false,attempt:null};
    s.message='';draw(s);
  }
  function selectSavedEntry(s,e){
    if(s.selection.bucket!==(e.entity==='units'?'pastUnit':'pastPaper')||s.selection.entryId!==e.id){
      forkWorkspace(s);
      invalidateContent(s);releaseResources(s);s.validatedChunks=[];
    }
    s.selection.bucket=e.entity==='units'?'pastUnit':'pastPaper';s.selection.entryId=e.id;
    updateSetup(s);s.entryEditor=null;
  }
  function reconcileEntryEditor(s){
    const e=s.entryEditor;if(!e)return;
    const row=s.catalog[e.entity].find(r=>r.id===e.id);
    if(row&&e.attempt&&row.label===e.attempt.label&&(!e.create||row[e.entity==='units'?'unit_key':'paper_key']===e.attempt.key)){
      selectSavedEntry(s,e);s.message='Saved and confirmed in the current curriculum. The new entry is a private draft.';return;
    }
    e.needsReview=false;
    if(row){e.create=false;e.status=row.status;e.originalLabel=row.label;e.originalKey=row[e.entity==='units'?'unit_key':'paper_key'];}
    s.message='Catalog refreshed. Review the current entry and your retained name before saving again.';
  }
  async function saveEntryEditor(s){
    const e=s.entryEditor;
    if(!e||working(s)||navigator.onLine===false||!current(s)||e.needsReview)return;
    const label=e.label.trim(),key=e.create&&e.entity==='units'&&e.key===''?nextUnitNumber(s,e.placementId):e.key,keyName=e.entity==='units'?'unit_key':'paper_key';
    if(!label||[...label].length>120){s.message='Enter a name of 1–120 characters.';draw(s);return;}
    if(e.create){
      if(e.entity==='units'?(!Number.isInteger(key)||key<1||key>2147483647):(typeof key!=='string'||!key.trim()||key!==key.trim()||[...key].length>120)){
        s.message='Enter a positive whole unit number or a paper key of 1–120 characters.';draw(s);return;
      }
      if(s.catalog[e.entity].some(row=>row.placement_id===e.placementId&&row[keyName]===key)){
        s.message='That unit number or paper key already exists here. Choose another.';draw(s);return;
      }
    }else if(label===e.originalLabel){s.message='Change the name before saving.';draw(s);return;}
    if(!e.create&&e.status==='published'&&!window.confirm('This name change becomes public immediately after saving. Continue?'))return;
    const patch=e.create?{placement_id:e.placementId,[keyName]:key,label,sort_order:0,status:'draft'}:{label};
    e.attempt={label,key};s.busy=true;s.message='Saving curriculum…';draw(s);
    let confirmed=false,conflict=false;
    try{await boundedCatalog(window.MoraCurriculum.write(e.entity,e.create?'create':'update',e.id,patch,s.catalog.revision));confirmed=true;}
    catch(error){conflict=String(error.message).includes('CATALOG_CONFLICT');}
    if(!current(s)||s.entryEditor!==e)return;
    e.needsReview=true;
    try{
      s.catalog=window.MoraCurriculumContent.validate(await boundedCatalog(window.MoraCurriculum.adminSnapshot()),true);
      if(!current(s)||s.entryEditor!==e)return;
      updateSetup(s);reconcileEntryEditor(s);
      if(s.entryEditor)s.message=confirmed?'Save returned, but the entry was not confirmed in the refreshed catalog. Review before retrying.':conflict?'Another edit changed the curriculum. Review the current values before saving again.':'Save result was uncertain. Review the refreshed catalog before retrying with the same ID.';
    }catch(_){if(current(s)&&s.entryEditor===e)s.message=confirmed?'Saved, but the catalog could not refresh. Retry / refresh before continuing.':conflict?'Curriculum changed. Retry / refresh and review before saving.':'Save result is uncertain. Retry / refresh to reconcile before saving again.';}
    finally{if(current(s)&&(s.entryEditor===e||!s.entryEditor)){s.busy=false;draw(s);}}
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
  { "chunk": 1, "questions": "1-10", "questionTypes": ["mcq", "code_output"], "blockTypes": ["text", "code", "image"], "answerModes": ["single", "text"] }
]

Use only these exact question types: mcq, multi_select, numeric, short_answer, structured, written, code_output, matching, image_based.
Use only these block types: text, math, image, code, table.
Use only these answer modes: single, multiple, numeric, text, matching, self_mark, manual.
Do not invent other type or mode labels.

IMPORTANT RULE:
Do NOT generate the question JSONs yet. Only output the chunk analysis array. In Phase 2, I will give you explicit instructions to generate JSON ONLY for specific chunks I supply. Do not generate all chunks at once when we begin Phase 2.`;
  }

  function drawSetupTab(s) {
    const container = el('div');
    container.className = 'studio-setup-flow';

    const setupCard = el('section');
    setupCard.className = 'studio-panel studio-setup-card';
    const cardHead = el('div');
    cardHead.className = 'studio-card-head';
    cardHead.append(
      el('h3', '1. Module Setup & Chunking'),
      btn(s.loading ? 'Loading…' : 'Retry / refresh curriculum', () => loadCatalog(s), { disabled: s.loading || navigator.onLine === false })
    );
    setupCard.append(cardHead);

    // Form
    const formGrid = el('div');
    formGrid.className = (formGrid.className || '') + ' studio-ui-surface studio-setup-grid';

    if (!s.catalog) {
      setupCard.append(el('p', 'The catalog must load before selecting a destination.'));
      container.append(setupCard);
      return container;
    }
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
      wrap.className = 'studio-field';
      const lbl = el('label', f.label);
      wrap.append(lbl);

      const input=el('select');input.name=f.id;input.id='studio-'+f.id;lbl.htmlFor=input.id;
      if(f.id!=='bucket'){const blank=el('option',f.blank||'Choose…');blank.value='';input.append(blank);}
      for(const row of f.rows){const option=el('option',row.label+(row.status?' ['+row.status+']':''));option.value=row.id;input.append(option);}
      input.disabled=s.loading||working(s)||!!f.disabled;

      input.className = (input.className || '') + ' studio-ui-surface studio-control';
      input.value = s.selection[f.id];

      input.addEventListener('change', (e) => {
        if(working(s))return;
        if(entryEditorDirty(s)&&!window.confirm('Discard unsaved unit or paper edits?')){e.target.value=s.selection[f.id];return;}
        if((s.mergedPack||s.validatedChunks.length||s.crops.length||s.fullJsonText) && !window.confirm('Changing destination clears pasted JSON, assembled chunks and crops. Uploaded drafts remain private. Continue?')){e.target.value=s.selection[f.id];return;}
        s.entryEditor=null;
        forkWorkspace(s);
        invalidateContent(s);releaseResources(s);s.validatedChunks=[];
        s.fullJsonText='';s.fullJsonErrors=[];
        s.selection[f.id]=e.target.value;
        const reset={semesterId:['departmentId','streamId','moduleKey','entryId'],departmentId:['streamId','moduleKey','entryId'],streamId:['moduleKey','entryId'],moduleKey:['entryId'],bucket:['entryId']};
        for(const key of reset[f.id]||[])s.selection[key]='';
        updateSetup(s);draw(s);s.host.querySelector('#studio-'+f.id)?.focus();
      });

      wrap.append(input);
      formGrid.append(wrap);
    });

    const prefixWrap = el('div');
    prefixWrap.className = 'studio-prefix-bar';
    prefixWrap.append(el('strong', 'Generated ID Prefix:'));
    const prefixCode = el('code', s.setup.idPrefix || '(complete setup above)');
    prefixCode.className = 'studio-prefix-code';
    prefixWrap.append(prefixCode);

    setupCard.append(formGrid, prefixWrap);
    if (choices.placement) {
      const manager = el('section');
      manager.className = 'studio-inset-card';
      manager.append(el('h4', 'Units & past papers'));
      manager.append(el('p', 'Entries created here are saved directly to Curriculum. You do not need to create them again there. Unit numbers and paper keys stay fixed after creation.'));
      const canEdit = writablePlacement(s, choices) && navigator.onLine !== false;
      const mgrActions = el('div');
      mgrActions.className = 'studio-actions-row';
      for (const [entity, label] of [['units', 'New unit'], ['papers', 'New past paper']]) {
        const add = btn(label, () => openEntryEditor(s, entity, null, choices.placement));
        add.disabled = !canEdit || working(s);
        mgrActions.append(add);
      }
      const selected = choices.entries.find(row => row.id === s.selection.entryId), entity = s.selection.bucket === 'pastPaper' ? 'papers' : 'units';
      const rename = btn('Rename selected', () => openEntryEditor(s, entity, selected, choices.placement));
      rename.disabled = !canEdit || working(s) || !selected || selected.status === 'archived';
      mgrActions.append(rename);
      manager.append(mgrActions);
      const readiness = el('details');
      readiness.className = 'studio-readiness';
      readiness.open = true;
      readiness.append(el('summary', 'Publication readiness'));
      const folders = publicationFolders(s, choices), list = el('ul');
      for (const item of folders) list.append(el('li', (item.entity === 'placements' ? 'Module appearance' : item.row.label || item.row.id) + ' — ' + item.row.status));
      readiness.append(list);
      if (s.selection.bucket === 'pastPaper' && !s.mergedPack) readiness.append(el('p', 'Before importing JSON, this lists all unit folders at this location. After import, it lists only units used by the paper.'));
      const publish = btn('Publish folders shown above', () => publishFolders(s, folders));
      publish.disabled = !canEdit || working(s) || entryEditorDirty(s) || !selected || !folders.some(r => r.row.status === 'draft') || folders.some(r => r.row.status === 'archived');
      readiness.append(publish, el('p', 'Folder publication does not release private questions. Use Public Release after validating and previewing your upload.'));
      manager.append(readiness);
      if (!canEdit) manager.append(el('p', 'Connect to save changes. Archived curriculum locations are read-only.'));
      if (s.entryEditor) {
        const e = s.entryEditor, form = el('form');
        form.className = 'studio-entry-form';
        form.append(el('h4', (e.create ? 'Create draft ' : 'Rename ') + (e.entity === 'units' ? 'unit' : 'past paper')));
        const keyName = e.entity === 'units' ? 'Unit number' : 'Paper key (year and optional batch/session)';
        if (e.create) {
          const label = el('label', keyName), input = el('input');
          input.name = e.entity === 'units' ? 'unit_key' : 'paper_key';
          input.type = e.entity === 'units' ? 'number' : 'text';
          if (e.entity === 'units') {
            input.min = '1'; input.step = '1';
            input.placeholder = 'Automatic: ' + nextUnitNumber(s, e.placementId);
          } else input.maxLength = 120;
          input.value = e.key;
          input.disabled = working(s) || e.needsReview || !canEdit;
          input.className = (input.className || '') + ' studio-ui-surface studio-control';
          input.addEventListener('input', () => { e.key = e.entity === 'units' ? (input.value === '' ? '' : Number(input.value)) : input.value; });
          label.append(input); form.append(label);
          if (e.entity === 'units') form.append(el('p', 'Leave blank to assign the next number automatically.'));
        } else form.append(el('p', keyName + ': ' + e.key + ' (fixed; only the name can change)'));
        const nameLabel = el('label', 'Display name'), name = el('input');
        name.name = 'entry_label'; name.maxLength = 120; name.value = e.label;
        name.className = (name.className || '') + ' studio-ui-surface studio-control';
        name.disabled = working(s) || e.needsReview || !canEdit;
        name.addEventListener('input', () => { e.label = name.value; });
        nameLabel.append(name); form.append(nameLabel);
        if (!e.create && e.originalLabel !== e.label) form.append(el('p', 'Current saved name: ' + e.originalLabel));
        const actions = el('div'), save = btn(e.needsReview ? 'Refresh before retry' : 'Save ' + (e.create ? 'draft' : 'name'), () => saveEntryEditor(s), { primary: true });
        actions.className = 'studio-actions-row';
        save.disabled = working(s) || e.needsReview || !canEdit;
        actions.append(save);
        const cancel = btn('Cancel', () => { if (entryEditorDirty(s) && !window.confirm('Discard unsaved unit or paper edits?')) return; s.entryEditor = null; draw(s); });
        actions.append(cancel);
        form.addEventListener('submit', event => { event.preventDefault(); saveEntryEditor(s); });
        form.append(actions); manager.append(form);
      }
      setupCard.append(manager);
    }
    if (!choices.modules.length) setupCard.append(el('p', 'No modules in this location. Manage module appearances in Curriculum.'));
    if (s.selection.moduleKey && !choices.entries.length) setupCard.append(el('p', 'No entries yet. Use New unit or New past paper above.'));
    setupCard.append(el('p', 'Folder names can change; content keys and generated prefixes stay stable. Creating metadata does not upload or publicly release questions.'));

    const direct = el('section');
    direct.className = 'studio-inset-card';
    direct.append(el('h3', 'Already have a complete V2 JSON?'));
    direct.append(el('p', 'Select the destination above, load or paste the full V2 JSON pack, then validate and go straight to Guided Cropping. This does not upload or publish it.'));
    const fullJson = el('textarea');
    fullJson.name = 'full_json'; fullJson.value = s.fullJsonText;
    fullJson.placeholder = '{"schemaVersion":2,"subject":"...","bucket":"pastUnit","stimuli":{},"images":{},"questions":[...]}';
    fullJson.className = (fullJson.className || '') + ' studio-ui-surface studio-json-textarea';
    fullJson.addEventListener('input', () => { s.fullJsonText = fullJson.value; s.fullJsonErrors = []; scheduleWorkspace(s); });
    direct.append(fullJson);
    window.MoraMathAuthoring?.mount({ host: direct, textarea: fullJson, current: () => current(s) });
    const jsonFileInput = el('input');
    jsonFileInput.type = 'file';
    jsonFileInput.accept = '.json,application/json';
    jsonFileInput.setAttribute('aria-label', 'Load V2 JSON file');
    jsonFileInput.style.display = 'none';
    jsonFileInput.addEventListener('change', async () => {
      const file = jsonFileInput.files?.[0];
      jsonFileInput.value = '';
      if (!file || working(s)) return;
      if (file.size > 4194304) {
        s.fullJsonErrors = ['JSON file exceeds 4 MiB limit.'];
        s.message = 'Could not load JSON file.';
        draw(s);
        return;
      }
      try {
        const text = await file.text();
        if (!current(s)) return;
        s.fullJsonText = text;
        fullJson.value = text;
        s.fullJsonErrors = [];
        s.message = `Loaded ${file.name} (${Math.max(1, Math.round(file.size / 1024))} KB). Click "Validate full JSON & open cropping" to import.`;
        scheduleWorkspace(s);
        draw(s);
      } catch (e) {
        if (!current(s)) return;
        s.fullJsonErrors = [e.message || 'Could not read JSON file.'];
        s.message = 'Could not load JSON file.';
        draw(s);
      }
    });
    const loadJsonBtn = btn('Load .json file', () => {
      if (working(s)) return;
      jsonFileInput.click();
    });
    loadJsonBtn.disabled = working(s);
    const importFull = btn('Validate full JSON & open cropping', () => {
      if (working(s) || !s.catalog || !s.setup.entryId) return;
      const result = validateV2Pack(s.fullJsonText);
      if (result.pack) { const destinationError = validateChunkDestination(result.pack, s.setup, s.catalog); if (destinationError) result.errors.push(destinationError); }
      if (result.errors.length) { s.fullJsonErrors = result.errors; s.message = 'Full JSON was not imported. Fix the errors below and try again.'; draw(s); return; }
      if ((s.mergedPack || s.validatedChunks.length || s.crops.length) && !window.confirm('Replace assembled chunks and crops with this full JSON? Uploaded drafts remain private.')) return;
      invalidateContent(s); releaseResources(s); s.validatedChunks = [];
      s.mergedPack = result.pack; s.fullJsonText = ''; s.fullJsonErrors = []; s.tab = 'crop';
      s.message = `Validated ${result.questions.length} questions. Continue with Guided Cropping; nothing was uploaded.`; draw(s);
    }, { primary: true });
    importFull.disabled = working(s) || !s.setup.entryId;
    const directActions = el('div');
    directActions.className = 'studio-action-row';
    directActions.style.display = 'flex';
    directActions.style.flexWrap = 'wrap';
    directActions.style.gap = '8px';
    directActions.style.alignItems = 'center';
    directActions.style.marginTop = '8px';
    directActions.append(jsonFileInput, loadJsonBtn, importFull);
    direct.append(directActions);
    if (s.fullJsonErrors.length) {
      const errors = el('ul');
      errors.className = 'studio-error-list';
      for (const error of s.fullJsonErrors) errors.append(el('li', error));
      direct.append(errors);
    }
    setupCard.append(direct);
    container.append(setupCard);

    // Chunking Prompt section
    const promptCard = el('section');
    promptCard.className = 'studio-panel';
    promptCard.append(el('h3', '2. Chunking Prompt'));
    const pDesc = el('p', 'Copy this prompt and paste it into Claude along with your source PDF/text. Claude will analyze the document and return a chunk plan.');
    pDesc.className = 'studio-subcopy';
    promptCard.append(pDesc);

    const promptText = getChunkingPrompt(s.setup);
    const pre = el('pre', promptText);
    pre.className = (pre.className || '') + ' studio-ui-surface studio-prompt-pre';
    promptCard.append(pre);

    const copyBtn = btn('Copy Prompt to Clipboard', async () => {
      try {
        await navigator.clipboard.writeText(promptText);
        copyBtn.textContent = 'Copied!';
        setTimeout(() => { if (copyBtn) copyBtn.textContent = 'Copy Prompt to Clipboard'; }, 2000);
      } catch (e) {
        alert('Failed to copy: ' + e.message);
      }
    }, { primary: true });

    if (!s.setup.idPrefix || s.loading) copyBtn.disabled = true;
    promptCard.append(copyBtn);
    container.append(promptCard);

    return container;
  }

  // ── V2 Schema Constants (mirrored from tools/claude_prompt_generator.py) ──
  const V2_QUESTION_TYPES = ['mcq','multi_select','numeric','short_answer','structured','written','code_output','matching','image_based'];
  const V2_BLOCK_TYPES = ['text','math','image','code','table'];
  const V2_ANSWER_MODES = ['single','multiple','numeric','text','matching','self_mark','manual'];
  const V2_BUCKETS = ['pastUnit','pastPaper','targetHard','targetNormal'];

  function registeredUnits(setup, catalog) {
    return (catalog?.units || []).filter(u => u.placement_id === setup.placementId && u.status !== 'archived');
  }

  function getMasterPrompt(setup, catalog) {
    const idPrefix = setup.idPrefix || 'MODULE';
    const moduleKey = setup.moduleKey || 'module';
    const bucket = setup.bucket || 'pastUnit';
    
    let yearRule = '- year: string';
    let unitRule = '- unit: positive integer from the selected placement catalog; never a string';
    const membershipRule = '- Optional unitKeys: 1-100 distinct registered integer unit keys for this same placement, including primary unit. Use only for explicitly assigned multiple topics; keep one question ID/object.';
    const tutorRule = window.MoraContentSchema.tutorCategoryRule;
    const hintRule = window.MoraContentSchema.hintRule;
    let contextExtra = '';

    if (bucket === 'pastPaper' && setup.unitOrPaper) {
      yearRule = `- year: MUST BE "${setup.unitOrPaper}" for all questions in this paper.`;
      const unitsText = registeredUnits(setup, catalog).map(u => `${u.unit_key} (${u.label})`).join(', ');
      if (!unitsText) return 'No units are registered for this semester and module appearance. Create the relevant units in Curriculum, refresh Setup, then generate the master prompt. Do not assign a made-up unit.';
      unitRule = `- unit: REQUIRED on EVERY question. Use a positive integer unit_key from this placement only: ${unitsText}. Match each question to its actual topic. Never use a string, "unknown", null, or a unit from another semester. If the source does not establish the unit, ask me to classify the question before producing JSON.`;
      contextExtra = `\n  - year: ${setup.unitOrPaper}\n  - allowed numeric unit keys for this placement: ${unitsText}`;
    } else if (bucket === 'pastUnit' && setup.unitOrPaper) {
      const years=(catalog?.papers||[]).filter(p=>p.placement_id===setup.placementId&&p.status!=='archived').map(p=>p.paper_key);
      yearRule = `- year: optional; OMIT this field if unknown. If included, use exactly one registered paper key: ${JSON.stringify(years)}. Never use blank or null.`;
      unitRule = `- unit: REQUIRED on EVERY question and MUST BE the number ${setup.unitOrPaper} (not a string).`;
      contextExtra = `\n  - unit: ${setup.unitOrPaper}`;
    }

    return `Mora Quiz — Schema V2 Master Prompt

${tutorRule}
${hintRule}
Keep each correct response within 100 entries, 10,000 characters per field and 16,384 UTF-8 bytes for its JSON value. For matchMode all, the complete set must fit.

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
- unit: positive integer — ${bucket === 'pastUnit' ? `exactly ${setup.unitOrPaper}` : 'one of the allowed numeric unit keys listed above'}
- body: array of blocks — nonempty question text/content, or an empty array only when a valid shared stimulusId supplies the content
- answer: object — see answer modes below

ALSO INCLUDE ON EVERY GENERATED QUESTION:
- explanation: array of blocks (empty array if no supported explanation is available)
- hints: exactly two short strings, ordered from a small nudge to a more useful next step; neither reveals the answer
- status: "published" or "draft"; use draft when source evidence or an answer is uncertain

QUESTION OBJECT — METADATA FIELDS:
- subject: optional string; if included it must exactly equal the pack-level subject "${moduleKey}"
${unitRule}
${membershipRule}
${yearRule}
- topic: concise 2-5 word string (renders directly as the module-tinted pill next to Q#)
- stimulusId: string (reference to a shared stimulus)
- options: array (required for mcq and multi_select)
- source: object with pdf, page, qno and order fields. qno preserves the printed question label; order is a unique positive integer giving its exact position in the complete paper.
- images: array of assetId strings

BLOCK TYPES (used in body, explanation, option bodies):
- Text: {"type":"text","value":"Prose text with $x^2$ inline."}
  - Ordinary I./II./III. question statements: one line per statement without "::" (renders in statement box).
  - Numbered theorem/definition reference sheets inside a stimulus: one entry per line using "1. Short Title :: Statement text with optional $$...$$ display math" (renders as airy definition cards).
- Math: {"type":"math","latex":"x^2","display":true}  — for standalone formulas; never wrap $$ inside latex; escape backslashes properly in JSON LaTeX (e.g., \\frac{a}{b})
- Code: {"type":"code","language":"python","value":"print(42)"}  — preserve indentation; for 2-3 side-by-side algorithms, precede each code block with a short label text block ("I", "II", "III")
- Table: {"type":"table","header":true,"rows":[["Col1","Col2"],["val1","val2"]]}  — all cells are strings; inline $...$ math is allowed
- Image: {"type":"image","assetId":"my_figure"}  — asset must exist in pack-level images registry
- Image registry entry example: "my_figure":{"src":"my_figure.png","alt":"Neutral figure description","sourcePage":1}. This is a crop reference, never a remote URL. Keep alt neutral so it does not spoil the answer.
- Shared stimulus example: "shared_figure":{"images":["my_figure"]}; a question may then use "stimulusId":"shared_figure". Every referenced assetId must exist in images.
- NEVER convert flowcharts, circuit diagrams, or complex figures into text or pseudocode. You MUST use an Image block.
- Do NOT emit interactive playground blocks for standard v1 uploads (playgrounds are gated off in v1); use image blocks for all diagrams.
- There is NO html block type. Never output type "html" or raw HTML.

LIVE STUDIO LAYOUT RULES:
- Split layout: for a standalone question (no stimulusId) with one primary image, code, or table block, place it first or last in body so the player shows it on the left beside the question and options on the right.
- Visual diagram MCQ options: when choices are diagrams, curves, or waveforms, each option's body must contain ONLY {"type":"image","assetId":"..."}. NEVER add descriptive text subtext or shape hints unless literally printed beside the option on the source paper.

OPTIONS (required for mcq and multi_select):
[
  {"label":"a","body":[{"type":"text","value":"Option text"}]},
  {"label":"b","body":[{"type":"text","value":"Another option"}]}
]

ANSWER MODES:
- single (for mcq): {"mode":"single","value":"b"}  — value is one option label
- multiple (for multi_select): {"mode":"multiple","value":["a","c"]}  — exact option-label set; do not add matchMode to mode multiple
- numeric exact: {"mode":"numeric","value":3.14,"tolerance":0}
  - Exact answers: tolerance 0. Nonzero tolerance only when explicitly approximate.
  - For approximate values only, use toleranceType "absolute" or "relative" as justified by the source.
  - Arrays with 2+ values require matchMode ("any" or "all")
- text (for short_answer): {"mode":"text","value":["EU","European Union"],"matchMode":"any"}
- matching (for pair selectors): {"mode":"matching","value":[{"leftId":"left_a","rightId":"right_2"},{"leftId":"left_b","rightId":"right_1"}]}
  - Include "matching":{"left":[{"id":"left_a","body":[{"type":"text","value":"A"}]}],"right":[{"id":"right_1","body":[{"type":"text","value":"One"}]}]} on the question. Use stable, unique item IDs and a complete pair for each left item. Do not infer pairs from prose. By default each right item may be selected once; add "allowReuse":true only if the source explicitly permits reuse.
- self_mark: {"mode":"self_mark","value":null}  — value must be null exactly
- manual: {"mode":"manual","value":null}  — value must be null exactly

TYPE/ANSWER PAIRING:
- mcq uses single with a matching option label; multi_select uses multiple; numeric uses numeric; short_answer uses text.
- For code_output, choose single when the source provides labeled options. Use text only for one-line exact output (case-sensitive after outer whitespace is trimmed); use self_mark/manual for multiline or ambiguous output. Keep the source's question type; do not relabel it to fix metadata.
- For structured, written, or image_based, choose the answer mode that matches the actual response and marking evidence. Matching uses pair selectors and answer mode matching; if the source does not establish exact pairs, use manual/self_mark instead of guessing.

CRITICAL RULES:
1. I will NOT give you all chunks at once. I will supply chunks one at a time (or a few at a time).
2. Generate JSON ONLY for the specific chunk(s) I explicitly supply. Do NOT generate questions for chunks I have not given you.
3. Do NOT generate all questions from the document at once. Wait for me to supply each chunk.
4. Every question ID must be globally unique and start with "${idPrefix}_".
4a. Every question needs source.order as its unique positive integer position in the complete paper and source.qno as printed. Preserve source order when chunks arrive out of order.
5. Preserve source meaning, numbers, units, symbols, code indentation, option order exactly.
6. If an answer is uncertain, set status to "draft" and add source.note explaining the uncertainty.
7. True/false questions → model as mcq with labels a and b, answer mode single.
8. Matching → provide stable left/right IDs with block-array labels and exact answer pairs. Never generate typed-pair text answers for new matching questions.
9. Explanations must be block arrays, not plain strings.
10. Every question needs its own numeric unit even when all questions share one past paper. The paper year is a separate string; it is not a unit number.
11. If a unit cannot be established from the source and the allowed unit list, stop and ask me to map the affected question IDs. Do not generate placeholder metadata.

VALIDATION CHECKLIST (check before outputting):
✓ Top-level JSON parses with no comments and no trailing commas
✓ schemaVersion is the number 2
✓ No markdown fences or extra text surround the JSON
✓ No html blocks anywhere
✓ Every question has id, type, numeric unit, body, answer, explanation, and status
✓ Every newly generated question has exactly two nonempty hints, each at most 500 characters
✓ Every question has a numeric unit from the selected semester/module placement; no "unknown" placeholder
✓ MCQ/multi_select options have labels and block-array bodies; visual diagram options contain only the image block with zero leaked subtext
✓ single/multiple answer labels match option labels (no matchMode on multiple)
✓ numeric/text arrays with 2+ values include matchMode
✓ manual/self_mark values are null
✓ Image assetIds used by blocks exist in pack-level images registry, and standalone math blocks do not wrap $$ inside latex`;
  }

  function getChunkInstruction(setup, chunk, catalog) {
    const idPrefix = setup.idPrefix || 'MODULE';
    const startQ = chunk.questions?.split?.('-')?.[0] || '?';
    const endQ = chunk.questions?.split?.('-')?.[1] || '?';
    const unitLine = setup.bucket === 'pastPaper'
      ? `Every question needs a numeric unit selected from this placement: ${registeredUnits(setup,catalog).map(u=>u.unit_key).join(', ')}. If a question cannot be classified, ask me for its unit; do not guess.`
      : `Every question needs "unit": ${Number(setup.unitOrPaper)} as a number.`;
    return `CHUNK ${chunk.chunk}: Generate JSON for questions ${chunk.questions} only.
Question types present: ${(chunk.questionTypes || []).join(', ') || 'mcq'}
Block types needed: ${(chunk.blockTypes || []).join(', ') || 'text'}
Answer modes: ${(chunk.answerModes || []).join(', ') || 'single'}
Suggested IDs: ${idPrefix}_Q${String(startQ).padStart(3,'0')} through ${idPrefix}_Q${String(endQ).padStart(3,'0')}
Pack subject: "${setup.moduleKey}". Bucket: "${setup.bucket}". ${setup.bucket==='pastPaper'?`Every question has "year":"${setup.unitOrPaper}".`:''}
Set source.order to each question's unique position in the COMPLETE paper, never its position within this chunk. Preserve the printed label in source.qno.
${unitLine}

Generate the complete pack JSON for ONLY these questions. Follow the master prompt rules exactly.`;
  }

  // ── Tab 2: Master Prompts ───────────────────────────────────────────
  function drawPromptsTab(s) {
    const container = el('div');
    container.className = 'studio-prompts-flow';

    if (!s.setup.moduleKey) {
      const card = el('section');
      card.className = 'studio-panel';
      card.append(el('h3', '2. Master Prompt & Chunk Instructions'));
      const warn = el('p', 'Complete Tab 1 (Setup) first to generate prompts.');
      warn.className = 'studio-error-ink studio-subcopy';
      card.append(warn);
      container.append(card);
      return container;
    }

    // ── Section A: Chunk Analysis Import ──
    const importSection = el('section');
    importSection.className = 'studio-panel';
    importSection.append(el('h3', '2. Master Prompt & Chunk Instructions'));
    importSection.append(el('h4', 'Import Chunk Analysis'));
    const importDesc = el('p', 'Paste the chunk analysis JSON array that Claude returned from Tab 1\'s chunking prompt.');
    importDesc.className = 'studio-subcopy';
    importSection.append(importDesc);

    const textarea = el('textarea');
    textarea.className = (textarea.className || '') + ' studio-ui-surface studio-json-textarea';
    textarea.placeholder = '[{"chunk":1,"questions":"1-10","questionTypes":["mcq"],"blockTypes":["text","code"],"answerModes":["single"]}]';
    textarea.value = s.analysisDraft || ((s.chunkAnalysis?.length) ? JSON.stringify(s.chunkAnalysis, null, 2) : '');
    textarea.addEventListener('input', () => { s.analysisDraft = textarea.value; scheduleWorkspace(s); });
    importSection.append(textarea);

    const importBtn = btn('Import Chunks', () => {
      try {
        const parsed = JSON.parse(stripMarkdownJson(textarea.value));
        if (!Array.isArray(parsed) || parsed.length === 0) throw new Error('Must be a non-empty JSON array.');
        for (const c of parsed) {
          if (typeof c.chunk !== 'number' || !c.questions) throw new Error('Each chunk needs "chunk" (number) and "questions" fields.');
          for(const [field,allowed] of [['questionTypes',V2_QUESTION_TYPES],['blockTypes',V2_BLOCK_TYPES],['answerModes',V2_ANSWER_MODES]]){
            if(!Array.isArray(c[field])||!c[field].length||c[field].some(value=>!allowed.includes(value)))throw new Error(`Chunk ${c.chunk}: ${field} must list only supported values: ${allowed.join(', ')}.`);
          }
        }
        s.chunkAnalysis = parsed;
        s.analysisDraft = textarea.value;
        s.message = `Imported ${parsed.length} chunk(s) successfully.`;
        draw(s);
      } catch (e) {
        s.message = 'Import failed: ' + e.message;
        draw(s);
      }
    }, { primary: true });
    importSection.append(importBtn);
    container.append(importSection);

    // ── Section B: Master Prompt ──
    const masterSection = el('section');
    masterSection.className = 'studio-panel';
    masterSection.append(el('h4', 'Master Prompt (copy once to Claude)'));
    const masterDesc = el('p', 'This is the one-time master prompt. Copy it and paste it into your Claude conversation before sending any chunks.');
    masterDesc.className = 'studio-subcopy';
    masterSection.append(masterDesc);

    const masterText = getMasterPrompt(s.setup, s.catalog);
    const missingUnits = s.setup.bucket === 'pastPaper' && registeredUnits(s.setup, s.catalog).length === 0;
    const masterPre = el('pre', masterText);
    masterPre.className = (masterPre.className || '') + ' studio-ui-surface studio-prompt-pre studio-prompt-scroll';
    masterSection.append(masterPre);

    const copyMasterBtn = btn('Copy Master Prompt', async () => {
      try {
        await navigator.clipboard.writeText(masterText);
        copyMasterBtn.textContent = 'Copied!';
        setTimeout(() => { copyMasterBtn.textContent = 'Copy Master Prompt'; }, 2000);
      } catch (e) { alert('Failed to copy: ' + e.message); }
    }, { primary: true });
    copyMasterBtn.disabled = missingUnits;
    masterSection.append(copyMasterBtn);
    container.append(masterSection);

    // ── Section C: Per-Chunk Instructions ──
    if (s.chunkAnalysis && s.chunkAnalysis.length > 0) {
      const chunksSection = el('section');
      chunksSection.className = 'studio-panel';
      chunksSection.append(el('h4', `Chunk Instructions (${s.chunkAnalysis.length} chunks)`));
      const chunksDesc = el('p', 'Copy each chunk instruction one at a time (or a few at a time) and paste it into Claude after the master prompt.');
      chunksDesc.className = 'studio-subcopy';
      chunksSection.append(chunksDesc);

      s.chunkAnalysis.forEach(chunk => {
        const card = el('div');
        card.className = (card.className || '') + ' studio-ui-surface studio-inset-card';

        const title = el('strong', `Chunk ${chunk.chunk}: Questions ${chunk.questions}`);
        title.className = 'studio-chunk-title';
        card.append(title);

        const meta = el('div');
        meta.className = 'studio-chunk-meta';
        meta.textContent = `Types: ${(chunk.questionTypes || []).join(', ')} | Blocks: ${(chunk.blockTypes || []).join(', ')} | Answers: ${(chunk.answerModes || []).join(', ')}`;
        card.append(meta);

        const instructionText = getChunkInstruction(s.setup, chunk, s.catalog);
        const pre = el('pre', instructionText);
        pre.className = (pre.className || '') + ' studio-ui-surface studio-prompt-pre';
        card.append(pre);

        const copyBtn = btn('Copy', async () => {
          try {
            await navigator.clipboard.writeText(instructionText);
            copyBtn.textContent = 'Copied!';
            setTimeout(() => { copyBtn.textContent = 'Copy'; }, 2000);
          } catch (e) { alert('Failed: ' + e.message); }
        }, { primary: true });
        copyBtn.disabled = missingUnits;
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
    try {
      if(new TextEncoder().encode(jsonText).length>2097152)throw Error('PACK_TOO_LARGE');
      const pack=window.MoraContentSchema.orderPack(window.MoraContentSchema.parse(stripMarkdownJson(jsonText)));
      return {errors:[],warnings:[],pack,questions:pack.questions};
    } catch(e) {return {errors:[e.message],warnings:[],pack:null,questions:[]};}
  }

  function validateChunkDestination(pack, setup, catalog) {
    if(pack.subject!==setup.moduleKey||pack.bucket!==setup.bucket)return 'CHUNK_DESTINATION_MISMATCH';
    const units=registeredUnits(setup,catalog).map(u=>u.unit_key);
    if(!units.length)return 'NO_REGISTERED_UNITS';
    if(pack.questions.some(q=>window.MoraContentSchema.unitKeys(q).some(key=>!units.includes(key))))return 'INVALID_UNIT: use registered numeric units for this semester and module appearance.';
    if(setup.bucket==='pastUnit'&&pack.questions.some(q=>q.unit!==Number(setup.unitOrPaper)))return 'CHUNK_DESTINATION_MISMATCH: question unit differs from the selected unit.';
    if(setup.bucket==='pastPaper'&&pack.questions.some(q=>q.year!==setup.unitOrPaper))return 'CHUNK_DESTINATION_MISMATCH: question year differs from the selected paper.';
    return null;
  }

  function generateCorrectionPrompt(chunk, setup, catalog) {
    const errors=chunk.result.errors;
    const units=registeredUnits(setup,catalog);
    const unitRule=setup.bucket==='pastUnit'
      ? `Every question MUST have "unit": ${Number(setup.unitOrPaper)} (a number, not a string).`
      : `Every question MUST have a numeric "unit" chosen from this semester/module placement: ${units.map(u=>`${u.unit_key} (${u.label})`).join(', ') || 'NONE REGISTERED'}. Classify by the actual question topic.`;
    let missing=[];
    try {
      const pack=window.MoraContentSchema.parse(stripMarkdownJson(chunk.rawText));
      missing=(pack.questions||[]).filter(q=>q&&typeof q==='object'&&!Object.hasOwn(q,'unit')).map(q=>q.id).filter(Boolean);
    } catch (_) { /* The error list still explains malformed JSON. */ }
    return `Correct only the schema and destination errors below in the COMPLETE JSON pack you just produced. Preserve existing question IDs, question types, wording, options, answer modes and values, explanations, hints, source metadata, stimuli and image references. Do not regenerate or add questions.

Destination: subject "${setup.moduleKey}", bucket "${setup.bucket}", ID prefix "${setup.idPrefix}_"${setup.bucket==='pastPaper' ? `, paper year "${setup.unitOrPaper}"` : ''}.
${unitRule}
The required fields on EVERY question are id, type, unit, body and answer. The optional question-level subject, if present, must equal the pack subject. Never put "unknown", null, or a string in unit. Never guess a unit from a question ID or paper year.
${window.MoraContentSchema.tutorCategoryRule} Preserve an existing valid tutorCategory unless the source warrants a correction.
${window.MoraContentSchema.hintRule} Correct malformed hints without changing the question or giving away its answer. Older questions with no hints need no backfill.
Every question also needs source.order: its unique positive integer position in the COMPLETE paper, not its chunk index. Preserve the printed question label in source.qno and preserve all existing question IDs. If a source-order conflict cannot be resolved from the supplied paper, ask me to correct it instead of guessing or renumbering IDs.
${missing.length?`These question IDs are missing unit: ${missing.join(', ')}.\n`:''}If the source does not establish which registered unit a question belongs to, ask me to classify those IDs; do not invent metadata or return a misleading corrected pack.

Validation errors:

${errors.map((e, i) => `${i + 1}. ${e}`).join('\n')}

If all units can be assigned from the source, return corrected complete JSON only, with no commentary or markdown fences.`;
  }

  // ── Tab 3: Validate & Merge ─────────────────────────────────────────
  function drawValidateTab(s) {
    const container = el('div');
    container.className = 'studio-validation';

    // Chunk JSON input
    const inputSection = el('div');
    inputSection.className = 'studio-panel studio-editor-panel';
    const label = el('label', 'Schema V2 JSON');
    label.htmlFor = 'studio-chunk-json';
    inputSection.append(label, el('p', 'Paste or edit one chunk below. Validate each chunk before merging.'));
    const layoutHelp = el('details');
    layoutHelp.className = 'studio-layout-help';
    layoutHelp.append(
      el('summary', 'Formatting questions for the V2 player'),
      el('p', 'Keep short symbols inline with $…$. Put a long equation in its own math block. Use the same block format inside answer options and explanations.'),
      el('code', JSON.stringify({type:'math',latex:String.raw`\int_0^1 x\,dx`,display:true})),
      el('p', 'Start numbered statements on separate lines in a text block. Use code blocks for source code and image blocks linked to cropped figures. Check the layout in Private Testing.')
    );
    inputSection.append(layoutHelp);

    const textarea = el('textarea');
    textarea.id = 'studio-chunk-json';
    textarea.wrap = 'off';
    textarea.spellcheck = false;
    textarea.placeholder = '{"schemaVersion":2,"subject":"cs","bucket":"pastUnit","stimuli":{},"images":{},"questions":[...]}';
    textarea.value=s.chunkDraft||'';
    const editor = el('div');
    editor.className = 'studio-json-editor';
    const gutter = el('div');
    gutter.className = 'studio-json-gutter';
    gutter.setAttribute('aria-hidden', 'true');
    const numbers = el('span');
    gutter.append(numbers);
    const lineHeight = 20;
    let lineCount = 1;
    function drawNumbers() {
      const scroll = textarea.scrollTop || 0;
      const first = Math.floor(scroll / lineHeight);
      numbers.textContent = Array.from({length:Math.max(0,Math.min(24,lineCount-first))},(_,i)=>first+i+1).join('\n');
      numbers.style.transform = `translateY(${-scroll % lineHeight}px)`;
    }
    function updateNumbers() {
      lineCount = 1;
      const value = textarea.value;
      for (let i = value.indexOf('\n'); i !== -1; i = value.indexOf('\n', i + 1)) lineCount++;
      drawNumbers();
    }
    textarea.addEventListener('input',()=>{
      s.chunkDraft=textarea.value;
      updateNumbers();
      updateValidationStatus(s);
      scheduleWorkspace(s);
    });
    textarea.addEventListener('scroll', drawNumbers);
    updateNumbers();
    editor.append(gutter,textarea);
    inputSection.append(editor);
    window.MoraMathAuthoring?.mount({host:inputSection,textarea,current:()=>current(s)});

    const validateBtn = btn(s.replacingChunk===null?'Validate & Add Chunk':'Validate & Replace Selected Chunk', () => {
      if(working(s))return;
      const text = textarea.value.trim();
      if (!text) { s.message = 'Paste a JSON pack first.'; draw(s); return; }
      const result = validateV2Pack(text);
      if(result.pack){const destinationError=validateChunkDestination(result.pack,s.setup,s.catalog);if(destinationError)result.errors.push(destinationError);}
      const replacing=s.replacingChunk;
      if(replacing!==null&&!window.confirm('Replace the selected chunk with this corrected JSON? The previous version will no longer be merged.'))return;
      invalidateContent(s);
      const chunkEntry = {
        index: replacing===null?s.validatedChunks.length+1:s.validatedChunks[replacing].index,
        result,
        rawText: text,
        valid: result.errors.length === 0,
        addedAt: new Date().toLocaleTimeString()
      };
      if(replacing===null)s.validatedChunks.push(chunkEntry);
      else s.validatedChunks[replacing]=chunkEntry;
      s.replacingChunk=null;s.chunkDraft='';

      if (chunkEntry.valid) {
        s.message = `Chunk ${chunkEntry.index}: ✓ Valid (${result.questions.length} questions, ${result.warnings.length} warning(s))`;
      } else {
        s.message = `Chunk ${chunkEntry.index}: ✗ ${result.errors.length} error(s) found. See details below.`;
      }
      draw(s);
    }, { primary: true });
    const actions = el('div');
    actions.className = 'studio-editor-actions';
    actions.append(validateBtn);
    inputSection.append(actions);
    container.append(inputSection);

    // Validated chunks list
    if (s.validatedChunks.length > 0) {
      const listSection = el('div');
      listSection.className = 'studio-panel studio-chunks';

      const validCount = s.validatedChunks.filter(c => c.valid).length;
      const totalQ = s.validatedChunks.filter(c => c.valid).reduce((n, c) => n + c.result.questions.length, 0);
      listSection.append(el('h4', `Chunks (${validCount}/${s.validatedChunks.length} valid, ${totalQ} questions)`));

      s.validatedChunks.forEach((chunk, idx) => {
        const card = el('div');
        card.className = 'studio-chunk';

        const header = el('div');
        header.className = 'studio-chunk-heading';
        const range=chunk.valid?` · source ${window.MoraContentSchema.questionOrder(chunk.result.pack.questions[0])}–${window.MoraContentSchema.questionOrder(chunk.result.pack.questions.at(-1))}`:'';
        const title = el('strong', `Upload ${chunk.index}${range}: ${chunk.valid ? '✓ Valid' : '✗ Errors'} (${chunk.result.questions.length} Q)`);
        title.className = chunk.valid ? 'studio-good-ink' : 'studio-error-ink';
        header.append(title);
        header.append(btn('Edit / replace',()=>{if(working(s))return;s.replacingChunk=idx;s.chunkDraft=chunk.rawText;draw(s);}));
        header.append(btn('Remove', () => {
          if(working(s))return;invalidateContent(s);
          s.validatedChunks.splice(idx, 1);
          s.replacingChunk=null;s.chunkDraft='';
          draw(s);
        }, { variant: 'danger' }));
        card.append(header);

        // Errors
        if (chunk.result.errors.length > 0) {
          const errList = el('div');
          errList.className = 'studio-chunk-issues';
          errList.append(el('strong', 'Errors:'));
          const ul = el('ul');
          ul.className = 'studio-error-list';
          chunk.result.errors.forEach(e => { const li = el('li', e); ul.append(li); });
          errList.append(ul);

          // Correction prompt
          const correctionText = generateCorrectionPrompt(chunk,s.setup,s.catalog);
          const copyCorr = btn('Copy Correction Prompt', async () => {
            try {
              await navigator.clipboard.writeText(correctionText);
              copyCorr.textContent = 'Copied!';
              setTimeout(() => { copyCorr.textContent = 'Copy Correction Prompt'; }, 2000);
            } catch (e) { alert('Failed: ' + e.message); }
          }, { variant: 'danger' });
          copyCorr.disabled = s.setup.bucket === 'pastPaper' && registeredUnits(s.setup,s.catalog).length === 0;
          if(copyCorr.disabled)errList.append(el('p','Create units for this semester and module in Setup before requesting a corrected pack.'));
          errList.append(copyCorr);
          card.append(errList);
        }

        // Warnings
        if (chunk.result.warnings.length > 0) {
          const warnList = el('div');
          warnList.className = 'studio-chunk-issues';
          warnList.append(el('strong', `Warnings (${chunk.result.warnings.length}):`));
          const ul = el('ul');
          ul.className = 'studio-warning-list';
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
      if (validCount < s.validatedChunks.length) {
        container.append(el('p','Resolve or remove every invalid chunk before merging; invalid questions will not be silently omitted.'));
      }
      if (validCount >= 1 && validCount === s.validatedChunks.length) {
        const mergeSection = el('div');
        mergeSection.className = 'studio-panel';
        mergeSection.append(el('h4', 'Merge Valid Chunks'));
        const mergeDesc = el('p', `Merge all ${validCount} valid chunk(s) into one source-ordered pack (${totalQ} questions total).`);
        mergeDesc.className = 'studio-subcopy';
        mergeSection.append(mergeDesc);

        const mergeBtn = btn('Merge & Save to Studio', () => {
          const validChunks = s.validatedChunks.filter(c => c.valid);
          if(working(s))return;
          let merged;
          try { merged=window.MoraContentSchema.merge(validChunks.map(c=>c.result.pack)); }
          catch(e){s.message='Merge failed: '+e.message;draw(s);return;}
          invalidateUpload(s);
          s.mergedPack = merged;
          s.message = `Merged ${validChunks.length} chunk(s) → ${merged.questions.length} questions. Ready for Tab 4 (Cropping).`;
          draw(s);
        }, { variant: 'emerald' });
        mergeSection.append(mergeBtn);

        // Export merged JSON
        if (s.mergedPack) {
          const exportSection = el('div');
          exportSection.className = (exportSection.className || '') + ' studio-ui-surface studio-merged-banner';
          exportSection.append(el('strong', `✓ Merged Pack: ${s.mergedPack.questions.length} questions`));
          const exportActions = el('div');
          exportActions.className = 'studio-actions-row';
          const exportBtn = btn('Copy Merged JSON', async () => {
            try {
              await navigator.clipboard.writeText(JSON.stringify(s.mergedPack, null, 2));
              exportBtn.textContent = 'Copied!';
              setTimeout(() => { exportBtn.textContent = 'Copy Merged JSON'; }, 2000);
            } catch (e) { alert('Failed: ' + e.message); }
          }, { primary: true });
          exportActions.append(exportBtn);

          const downloadBtn = btn('Download merged.json', () => {
            const blob = new Blob([JSON.stringify(s.mergedPack, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = el('a');
            a.href = url; a.download = (s.setup.idPrefix || 'merged') + '_pack.json';
            a.click();
            URL.revokeObjectURL(url);
          });
          exportActions.append(downloadBtn);
          exportSection.append(exportActions);
          mergeSection.append(exportSection);
        }

        container.append(mergeSection);
      }
    }

    return container;
  }

  function drawTutorCategories(s) {
    const tutorEditor=el('details');
    tutorEditor.append(el('summary','Tutor categories'));
    tutorEditor.addEventListener('toggle',()=>{
      if(!tutorEditor.open||tutorEditor.children.length>1)return;
      const schema=window.MoraContentSchema;
      const pack=s.mergedPack;
      const items=el('div');items.className='mora-tutor-categories';
      for(const question of pack.questions){
        const label=el('label',question.id);
        const select=el('select');
        const image=schema.tutorDiagramIds(question,pack.stimuli?.[question.stimulusId]).length>0;
        const derived=schema.deriveTutorCategory(question,pack.bucket,image);
        for(const [value,title] of [['',`Automatic (${derived})`],...schema.tutorCategories.map(key=>[key,key])]){
          const option=el('option',title);option.value=value;select.append(option);
        }
        select.value=question.tutorCategory||'';
        select.addEventListener('change',()=>{
          if(s.mergedPack!==pack||working(s)){select.value=question.tutorCategory||'';return;}
          if(select.value)question.tutorCategory=select.value;
          else delete question.tutorCategory;
          invalidateUpload(s);scheduleWorkspace(s);
        });
        label.append(select);items.append(label);
      }
      tutorEditor.append(items);
    });
    return tutorEditor;
  }

  function drawQuestionHints(s) {
    const editor=el('details');
    editor.append(el('summary','Question hints'));
    editor.addEventListener('toggle',()=>{
      if(!editor.open||editor.children.length>1)return;
      const pack=s.mergedPack,items=el('div');
      items.className='mora-question-hints';
      items.append(el('p','Review two progressive hints per question. Older questions may remain without hints. Save both together before upload.'));
      for(const question of pack.questions){
        const card=el('div');card.className='mora-question-hint-card';
        card.append(el('strong',question.id));
        const fields=[0,1].map(index=>{
          const label=el('label',`Hint ${index+1}`),field=el('textarea');
          field.rows=3;field.maxLength=window.MoraContentSchema.hintLimit;
          field.value=question.hints?.[index]||'';
          label.append(field);card.append(label);return field;
        });
        const status=el('span');status.setAttribute('role','status');
        const actions=el('div');actions.className='mora-question-hint-actions';
        actions.append(btn('Save hints',()=>{
          if(s.mergedPack!==pack||working(s))return;
          const hints=fields.map(field=>field.value.trim());
          if(hints.some(value=>!value||value.length>window.MoraContentSchema.hintLimit)){
            status.textContent='Both hints are required, up to 500 characters each.';return;
          }
          question.hints=hints;invalidateUpload(s);scheduleWorkspace(s);
          status.textContent='Hints saved.';
        }));
        actions.append(btn('Remove hints',()=>{
          if(s.mergedPack!==pack||working(s))return;
          delete question.hints;fields.forEach(field=>{field.value='';});
          invalidateUpload(s);scheduleWorkspace(s);status.textContent='Hints removed.';
        }));
        card.append(actions,status);items.append(card);
      }
      editor.append(items);
    });
    return editor;
  }

  function getRequiredAssets(s) {
    return s.mergedPack ? window.MoraContentSchema.requiredAssets(s.mergedPack).map(assetId=>({assetId,questionId:'Pack',context:'Required image'})) : [];
  }

  // ── Tab 4: Crop ───────────────────────────────────────
  function drawCropTab(s) {
    const container = el('section');
    container.className = 'studio-panel';
    container.append(el('h3', '4. Guided Cropping'));
    if (s.pdfName && !s.pdfDoc) container.append(el('p', 'Recovered crops are retained. Reselect the source PDF (' + s.pdfName + ') to continue cropping.'));

    if (!s.mergedPack) {
      container.append(el('p', 'Import a complete V2 JSON in Setup or merge chunks in Tab 3 first.'));
      return container;
    }

    const required = getRequiredAssets(s);
    if (required.length === 0) {
      container.append(el('p', 'No image blocks found in the merged pack. You can skip to Tab 5.'));
      return container;
    }

    const info = el('p', `Found ${required.length} required image(s) in the merged pack.`);
    info.className = 'studio-subcopy';
    container.append(info);

    const split = el('div');
    split.className = 'studio-crop-layout';

    const left = el('div');
    left.className = 'studio-crop-editor studio-ui-surface studio-inset-card';

    const fileRow = el('div');
    fileRow.className = 'studio-crop-toolbar';
    const fileInput = el('input');
    fileInput.type = 'file';
    fileInput.accept = 'application/pdf';
    fileRow.append(fileInput);

    const pageControls = el('div');
    pageControls.className = 'studio-crop-pages';
    pageControls.style.display = 'none';
    const zoomControls = el('div');
    zoomControls.className = 'studio-crop-zoom';
    const zoomOutBtn = btn('Zoom Out (-)', null);
    const zoomLabel = el('span', '100%');
    const zoomInBtn = btn('Zoom In (+)', null);
    zoomControls.append(zoomOutBtn, zoomLabel, zoomInBtn);
    fileRow.append(zoomControls);

    const prevBtn = btn('◀', null);
    const nextBtn = btn('▶', null);
    const pageLabel = el('span', 'Page ? / ?');
    pageControls.append(prevBtn, pageLabel, nextBtn);
    fileRow.append(pageControls);
    left.append(fileRow);

    const canvasWrap = el('div');
    canvasWrap.className = 'studio-crop-canvas';
    const canvas = el('canvas');
    canvas.style.cssText = 'display:block; cursor:crosshair; touch-action:none; user-select:none;';
    canvas.setAttribute('aria-label', 'PDF crop area — drag with a finger, pen or mouse to select an image');
    const overlay = el('div');
    overlay.style.cssText = 'position:absolute; border:2px dashed #2ac852; background:rgba(42,200,82,0.18); pointer-events:none; display:none;';
    canvasWrap.append(canvas, overlay);
    left.append(canvasWrap);

    const cropControls = el('div');
    cropControls.className = 'studio-crop-assignment';
    cropControls.style.display = 'none';
    const assignSelect = el('select');
    assignSelect.setAttribute('aria-label', 'Image to assign this crop to');
    assignSelect.className = (assignSelect.className || '') + ' studio-ui-surface studio-control';
    required.forEach(r => {
      const opt = el('option', `${r.assetId} (${r.context})`);
      opt.value = r.assetId;
      assignSelect.append(opt);
    });
    const saveCropBtn = btn('Save Crop', null, { variant: 'emerald' });
    cropControls.append(el('span', 'Assign to:'), assignSelect, saveCropBtn);
    left.append(cropControls);

    split.append(left);

    const right = el('div');
    right.className = 'studio-crop-checklist';

    const directImportBar = el('div');
    directImportBar.className = 'studio-crop-direct-import';
    directImportBar.style.cssText = 'display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin:0 0 12px;';
    const imgFileInput = el('input');
    imgFileInput.type = 'file';
    imgFileInput.multiple = true;
    imgFileInput.accept = 'image/png,image/jpeg,image/webp,image/svg+xml,.svg';
    imgFileInput.setAttribute('aria-label', 'Import pre-made image files');
    imgFileInput.style.display = 'none';
    const importStatus = el('span', '');
    importStatus.className = 'studio-subcopy';
    importStatus.style.cssText = 'font-size:12px; color:#52525b;';
    const importImagesBtn = btn('Import image files (.png, .svg)', () => imgFileInput.click());

    const readPngBounds = async blob => {
      try {
        const buf = await blob.arrayBuffer();
        const bytes = new Uint8Array(buf);
        if (bytes.length >= 24 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) {
          const dv = new DataView(buf);
          const width = dv.getUint32(16, false);
          const height = dv.getUint32(20, false);
          if (width > 0 && height > 0) return { blob, width, height };
        }
      } catch (_) {}
      return null;
    };

    const prepareSvgBlob = async file => {
      const raw = await file.text();
      const openMatch = /<svg\b([^>]*)>/i.exec(raw);
      if (!openMatch) throw new Error('Invalid SVG file.');
      const attrs = openMatch[1];
      let width = 0, height = 0;
      const vbMatch = /\bviewBox\s*=\s*["']([^"']+)["']/i.exec(attrs);
      if (vbMatch) {
        const parts = vbMatch[1].trim().split(/[\s,]+/).map(Number);
        if (parts.length === 4 && parts[2] > 0 && parts[3] > 0) {
          width = Math.round(parts[2]);
          height = Math.round(parts[3]);
        }
      }
      if (!width || !height) {
        const wMatch = /\bwidth\s*=\s*["']\s*([0-9.]+)(?:px)?\s*["']/i.exec(attrs);
        const hMatch = /\bheight\s*=\s*["']\s*([0-9.]+)(?:px)?\s*["']/i.exec(attrs);
        if (wMatch && hMatch) {
          width = Math.round(Number(wMatch[1]));
          height = Math.round(Number(hMatch[1]));
        }
      }
      if (!width || !height) { width = 640; height = 360; }
      let normalizedAttrs = attrs;
      if (!/\bxmlns\s*=/i.test(normalizedAttrs)) normalizedAttrs += ' xmlns="http://www.w3.org/2000/svg"';
      normalizedAttrs = normalizedAttrs
        .replace(/\s+width\s*=\s*["'][^"']*["']/gi, '')
        .replace(/\s+height\s*=\s*["'][^"']*["']/gi, '');
      const cleanSvg = raw.slice(0, openMatch.index) + `<svg${normalizedAttrs} width="${width}" height="${height}">` + raw.slice(openMatch.index + openMatch[0].length);
      return { blob: new Blob([cleanSvg], { type: 'image/svg+xml;charset=utf-8' }), width, height };
    };

    const normalizeUploadedImage = async file => {
      const isPng = file.type === 'image/png' || /\.png$/i.test(file.name || '');
      const isSvg = file.type === 'image/svg+xml' || /\.svg$/i.test(file.name || '');
      if (isPng) {
        const direct = await readPngBounds(file);
        if (direct && direct.width <= 4096 && direct.height <= 4096 && direct.blob.size <= 2097152) return direct;
      }
      if (typeof Image !== 'function') throw new Error('Image decoding is unavailable in this browser.');
      const svgPrepared = isSvg ? await prepareSvgBlob(file) : null;
      const sourceBlob = svgPrepared ? svgPrepared.blob : file;
      const tempUrl = URL.createObjectURL(sourceBlob);
      try {
        const img = await new Promise((resolve, reject) => {
          const node = new Image();
          node.onload = () => resolve(node);
          node.onerror = () => reject(new Error('Could not decode ' + (file.name || 'image')));
          node.src = tempUrl;
        });
        const baseW = (svgPrepared && svgPrepared.width) || img.naturalWidth || img.width;
        const baseH = (svgPrepared && svgPrepared.height) || img.naturalHeight || img.height;
        if (!baseW || !baseH) throw new Error('Image dimensions could not be determined.');
        let outW = baseW, outH = baseH, pad = 0;
        if (isSvg) {
          const maxDim = Math.max(baseW, baseH, 1);
          const scale = maxDim > 3200 ? (3200 / maxDim) : Math.min(2, Math.max(1, Math.floor(3200 / maxDim)));
          pad = Math.round(12 * scale);
          outW = Math.min(4096, Math.round(baseW * scale) + pad * 2);
          outH = Math.min(4096, Math.round(baseH * scale) + pad * 2);
        }
        if (outW > 4096 || outH > 4096 || outW * outH > 16000000) throw new Error('Image dimensions exceed 4096px limit.');
        const c = document.createElement('canvas');
        c.width = outW; c.height = outH;
        const ctx = c.getContext('2d');
        if (isSvg && typeof ctx.fillRect === 'function') {
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, outW, outH);
        }
        ctx.drawImage(img, pad, pad, outW - pad * 2, outH - pad * 2);
        const pngBlob = await new Promise((resolve, reject) => c.toBlob(b => b ? resolve(b) : reject(new Error('PNG conversion failed')), 'image/png'));
        if (pngBlob.size > 2097152) throw new Error('Converted PNG exceeds 2 MiB limit.');
        return { blob: pngBlob, width: outW, height: outH };
      } finally {
        URL.revokeObjectURL(tempUrl);
      }
    };

    imgFileInput.addEventListener('change', async e => {
      const files = Array.from(e.target.files || []);
      e.target.value = '';
      if (!files.length || working(s) || !current(s)) return;
      const sourcePack = s.mergedPack;
      const byLowerId = new Map(required.map(r => [r.assetId.toLowerCase(), r.assetId]));
      let matched = 0;
      const unmatched = [];
      for (const file of files) {
        const stem = String(file.name || '').replace(/\.[^.]+$/, '').trim().toLowerCase();
        let targetId = byLowerId.get(stem) || '';
        if (!targetId && files.length === 1 && assignSelect.value) targetId = assignSelect.value;
        if (!targetId) { unmatched.push(file.name || 'unnamed'); continue; }
        try {
          const normalized = await normalizeUploadedImage(file);
          if (!current(s) || s.mergedPack !== sourcePack) return;
          invalidateUpload(s);
          const url = URL.createObjectURL(normalized.blob);
          for (const crop of s.crops) if (crop.assetId === targetId) URL.revokeObjectURL(crop.url);
          s.crops = s.crops.filter(c => c.assetId !== targetId);
          s.crops.push({ assetId: targetId, blob: normalized.blob, url, width: normalized.width, height: normalized.height });
          matched++;
        } catch (err) {
          unmatched.push(`${file.name || targetId} (${err.message})`);
        }
      }
      const missing = required.find(r => !s.crops.some(c => c.assetId === r.assetId));
      if (missing) assignSelect.value = missing.assetId;
      importStatus.textContent = unmatched.length
        ? `Matched ${matched} image(s). Skipped: ${unmatched.slice(0, 4).join(', ')}${unmatched.length > 4 ? '…' : ''}`
        : `Matched ${matched} image(s).`;
      renderChecklist();
      scheduleWorkspace(s);
    });
    directImportBar.append(importImagesBtn, imgFileInput, importStatus);

    const renderChecklist = () => {
      right.replaceChildren();
      right.append(el('h4', 'Required Images'), directImportBar);
      let allDone = true;
      required.forEach(r => {
        const item = el('div');
        item.className = (item.className || '') + ' studio-ui-surface studio-inset-card';
        const title = el('div', r.assetId);
        title.className = 'studio-crop-asset-title';
        const ctx = el('div', r.context);
        ctx.className = 'studio-crop-asset-ctx';
        item.append(title, ctx);

        const existing = s.crops.find(c => c.assetId === r.assetId);

        if (existing) {
          const img = el('img');
          img.src = existing.url;
          img.className = 'studio-crop-thumb';
          img.title = 'Click to enlarge';
          img.addEventListener('click', () => {
            if(!current(s))return;s.closeLightbox?.();
            const overlay = el('div');
            overlay.style.cssText = 'position:fixed; top:0; left:0; width:100vw; height:100vh; background:rgba(0,0,0,0.8); z-index:9999; display:flex; flex-direction:column; align-items:center; justify-content:center; padding:2rem; box-sizing:border-box;';
            const closeBtn = document.createElement('button');
            closeBtn.textContent = 'Close (Esc)';
            closeBtn.style.cssText = 'position:absolute; top:20px; right:20px; padding:0.5rem 1rem; font-size:1rem; cursor:pointer; z-index:10000; background:#140404; color:#fff; border:none; border-radius:999px;';
            const closeLightbox=()=>{overlay.remove();document.removeEventListener('keydown',handleEsc);s.closeLightbox=null;};
            const handleEsc=e=>{if(e.key==='Escape')closeLightbox();};
            s.closeLightbox=closeLightbox;closeBtn.onclick=closeLightbox;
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
            overlay.addEventListener('click', closeLightbox);
            document.addEventListener('keydown', handleEsc);
            document.body.append(overlay);
          });
          item.append(img);
          const remove = btn('Remove', () => {
            if (working(s)) return; invalidateUpload(s);

            URL.revokeObjectURL(existing.url);
            s.crops = s.crops.filter(c => c.assetId !== r.assetId);
            renderChecklist();
            scheduleWorkspace(s);
          }, { variant: 'danger' });
          item.append(remove);
        } else {
          allDone = false;
          const badge = el('span', 'Pending');
          badge.className = 'mora-admin-status is-pending studio-crop-badge';
          item.append(badge);
        }
        right.append(item);
      });
      if (allDone) {
        const doneMsg = el('div', 'All images cropped! Proceed to Tab 5.');
        doneMsg.className = 'studio-merged-banner studio-crop-done';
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
    
    zoomOutBtn.addEventListener('click', () => { s.zoomLevel = Math.max(0.2, s.zoomLevel - 0.2); applyZoom();scheduleWorkspace(s); });
    zoomInBtn.addEventListener('click', () => { s.zoomLevel = Math.min(3.0, s.zoomLevel + 0.2); applyZoom();scheduleWorkspace(s); });
    
    const renderPage = async () => {
      if (!s.pdfDoc) return;
      const doc=s.pdfDoc,revision=(s.pdfRenderRevision||0)+1;s.pdfRenderRevision=revision;
      if(renderTask)renderTask.cancel();
      try {
      pageLabel.textContent = `Page ${s.currentPage} / ${s.pdfNumPages}`;
      pageControls.style.display = 'flex';
      
      const page = await s.pdfDoc.getPage(s.currentPage);
      if(!current(s)||s.pdfDoc!==doc||s.pdfRenderRevision!==revision||!canvas.isConnected)return;
      s.pdfBaseWidth = page.getViewport({ scale: 1.0 }).width;
      
      const viewport = page.getViewport({ scale: 2.0 });
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      const ctx = canvas.getContext('2d');
      applyZoom();
      
      if (renderTask) renderTask.cancel();
      renderTask = page.render({ canvasContext: ctx, viewport });
      await renderTask.promise;
      } catch(error) {
        if(current(s)&&s.pdfRenderRevision===revision&&error.name!=='RenderingCancelledException')pageLabel.textContent='Page unavailable. Select the page again to retry.';
      }
    };


    fileInput.addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      if(s.pdfName&&file.name!==s.pdfName&&s.crops.length&&!window.confirm('This PDF has a different filename. Existing crops remain from '+s.pdfName+'. Continue only if this is the intended source?'))return;
      s.busy = true; fileInput.disabled = true;
      try {
        await loadPdfJs();
        const arrayBuffer = await file.arrayBuffer();
        if(!current(s))return;
        if (s.pdfDoc) s.pdfDoc.destroy();
        const pdfDoc = await window.pdfjsLib.getDocument({ data: arrayBuffer, isEvalSupported:false }).promise;
        if(!current(s)){await pdfDoc.destroy();return;}s.pdfDoc=pdfDoc;
        s.pdfNumPages = s.pdfDoc.numPages;
        s.pdfName=file.name;s.currentPage=Math.min(s.currentPage||1,s.pdfNumPages);scheduleWorkspace(s);
        await renderPage();
      } catch (err) {
        if(current(s))alert('Failed to load PDF: ' + err.message);
      } finally {
        s.busy = false; fileInput.disabled = false;
      }
    });

    prevBtn.addEventListener('click', () => { if(s.currentPage > 1) { s.currentPage--; renderPage();scheduleWorkspace(s); } });
    nextBtn.addEventListener('click', () => { if(s.currentPage < s.pdfNumPages) { s.currentPage++; renderPage();scheduleWorkspace(s); } });

    let isDrawing = false, activePointer = null, startX, startY, currentX, currentY;
    const cropPoint = e => {
      const rect = canvas.getBoundingClientRect();
      if(!rect.width||!rect.height)return null;
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      return {x:Math.max(0,Math.min(canvas.width,(e.clientX-rect.left)*scaleX)),
        y:Math.max(0,Math.min(canvas.height,(e.clientY-rect.top)*scaleY)),scaleX,scaleY};
    };
    const updateSelection = e => {
      const point=cropPoint(e);if(!point)return;
      currentX=point.x;currentY=point.y;
      overlay.style.left = Math.min(startX,currentX)/point.scaleX+'px';
      overlay.style.top = Math.min(startY,currentY)/point.scaleY+'px';
      overlay.style.width = Math.abs(currentX-startX)/point.scaleX+'px';
      overlay.style.height = Math.abs(currentY-startY)/point.scaleY+'px';
    };
    const endSelection = (e,cancelled=false) => {
      if(!isDrawing||e.pointerId!==activePointer)return;
      if(!cancelled)updateSelection(e);
      isDrawing=false;const pointer=activePointer;activePointer=null;
      if(canvas.hasPointerCapture(pointer))canvas.releasePointerCapture(pointer);
      const valid=!cancelled&&Math.abs(currentX-startX)>20&&Math.abs(currentY-startY)>20;
      cropControls.style.display=valid?'flex':'none';
      if(!valid)overlay.style.display='none';
    };
    canvas.addEventListener('pointerdown', e => {
      if (!s.pdfDoc||!current(s)||working(s)||isDrawing||e.isPrimary===false||e.button!==0) return;
      const point=cropPoint(e);if(!point)return;
      e.preventDefault();
      startX=currentX=point.x;startY=currentY=point.y;
      activePointer=e.pointerId;
      isDrawing = true;
      canvas.setPointerCapture(activePointer);
      overlay.style.display = 'block';
      overlay.style.left = (startX / point.scaleX) + 'px';
      overlay.style.top = (startY / point.scaleY) + 'px';
      overlay.style.width = '0px';
      overlay.style.height = '0px';
      cropControls.style.display = 'none';
    });
    
    canvas.addEventListener('pointermove', e => {
      if (!isDrawing||e.pointerId!==activePointer) return;
      e.preventDefault();updateSelection(e);
    });
    
    canvas.addEventListener('pointerup', e => endSelection(e));
    canvas.addEventListener('pointercancel', e => endSelection(e,true));
    canvas.addEventListener('lostpointercapture', e => endSelection(e,true));

    saveCropBtn.addEventListener('click', () => {
      if(working(s)||!current(s))return;
      const assetId=assignSelect.value,sourcePack=s.mergedPack;
      const x = Math.min(startX, currentX);
      const y = Math.min(startY, currentY);
      const w = Math.abs(currentX - startX);
      const h = Math.abs(currentY - startY);
      
      const cropCanvas = document.createElement('canvas');
      cropCanvas.width = w; cropCanvas.height = h;
      cropCanvas.getContext('2d').drawImage(canvas, x, y, w, h, 0, 0, w, h);
      
      cropCanvas.toBlob(blob => {
        if(!current(s)||working(s)||s.mergedPack!==sourcePack||!blob)return;invalidateUpload(s);
        const url = URL.createObjectURL(blob);
        for(const crop of s.crops)if(crop.assetId===assetId)URL.revokeObjectURL(crop.url);
        s.crops = s.crops.filter(c => c.assetId !== assetId);
        s.crops.push({ assetId, blob, url, width:cropCanvas.width, height:cropCanvas.height });
        overlay.style.display = 'none';
        cropControls.style.display = 'none';
        
        const missing = required.find(r => !s.crops.some(c => c.assetId === r.assetId));
        if (missing) assignSelect.value = missing.assetId;
        
        renderChecklist();
        scheduleWorkspace(s);
      }, 'image/png');
    });

    // Re-render current page if re-opened tab
    if (s.pdfDoc) renderPage();

    return container;
  }

  // ── Tab 5: Private Testing ────────────────────────────
  async function uploadDraft(s) {
    if(working(s)||!s.mergedPack||!s.setup.entryId)return;
    s.busy=true;s.controller=new AbortController();s.message='Preparing private candidate…';draw(s);
    try {
      // Snapshot without mutating the authoring data or coercing invalid unit strings.
      const pack=JSON.parse(JSON.stringify(s.mergedPack)), setup={...s.setup};
      const required=getRequiredAssets(s);
      if(required.some(r=>!s.crops.some(c=>c.assetId===r.assetId)))throw Error('Missing cropped images. Return to Tab 4.');
      const units=s.catalog.units.filter(u=>u.placement_id===setup.placementId&&u.status!=='archived');
      const papers=s.catalog.papers.filter(p=>p.placement_id===setup.placementId&&p.status!=='archived');
      for(const q of pack.questions){
        if(window.MoraContentSchema.unitKeys(q).some(key=>!units.some(u=>u.unit_key===key)))throw Error('INVALID_UNIT: select registered units, without converting strings.');
        if(q.year!==undefined&&!papers.some(p=>p.paper_key===q.year))throw Error('INVALID_PAPER');
        if(setup.bucket==='pastPaper'?q.year!==setup.year:q.unit!==Number(setup.unitOrPaper))throw Error('CHUNK_DESTINATION_MISMATCH');
      }
      const manifest={contentVersion:1,versionId:null,moduleKey:setup.moduleKey,placementId:setup.placementId,entryId:setup.entryId,bucket:setup.bucket,
        units:units.filter(u=>pack.questions.some(q=>window.MoraContentSchema.unitKeys(q).includes(u.unit_key))).map(u=>({id:u.unit_key,label:u.label})),
        papers:papers.filter(p=>pack.questions.some(q=>q.year===p.paper_key)).map(p=>({year:p.paper_key,label:p.label})),
        packs:[],assets:[],questionImages:{}};
      const companions=[];
      // Bound each pack by both question count and encoded bytes.
      let chunk=[];
      async function addPack(){
        if(!chunk.length)return;
        const candidate={...pack,questions:chunk};
        const delivered=window.MoraContentSchema.deliveryPack(candidate);
        if(Object.keys(delivered.questionUnits).length){
          if(!manifest.questionUnits)manifest.questionUnits=Object.create(null);
          Object.assign(manifest.questionUnits,delivered.questionUnits);
        }
        if(Object.keys(delivered.questionTutorCategories).length){
          if(!manifest.questionTutorCategories)manifest.questionTutorCategories=Object.create(null);
          Object.assign(manifest.questionTutorCategories,delivered.questionTutorCategories);
        }
        if(Object.keys(delivered.questionHints).length){
          if(!manifest.questionHints)manifest.questionHints=Object.create(null);
          Object.assign(manifest.questionHints,delivered.questionHints);
        }
        const file=new File([JSON.stringify(delivered.pack)],'pack_'+(manifest.packs.length+1)+'.json',{type:'application/json'});
        if(file.size>2097152||manifest.packs.length>=20)throw Error('PACK_OR_VERSION_LIMIT');
        manifest.packs.push({packId:file.name.slice(0,-5),bucket:setup.bucket,questionCount:chunk.length,bytes:file.size,sha256:await hash(file)});
        assertCurrent(s);companions.push(file);chunk=[];
      }
      for(const q of pack.questions){
        const proposed=[...chunk,q];
        if(chunk.length && (proposed.length>500 || new Blob([JSON.stringify({...pack,questions:proposed})]).size>2097152))await addPack();
        chunk.push(q);
      }
      await addPack();
      for(const {assetId} of required){
        const crop=s.crops.find(c=>c.assetId===assetId);
        if(!crop.blob||crop.blob.size>2097152||!crop.width||!crop.height||crop.width>4096||crop.height>4096||crop.width*crop.height>16000000)throw Error('IMAGE_LIMIT: crop again within 2 MiB / 4096 pixels.');
        const sha256=await hash(crop.blob);assertCurrent(s);
        manifest.assets.push({assetId,sha256,bytes:crop.blob.size,mime:'image/png',width:crop.width,height:crop.height});
        companions.push(new File([crop.blob],assetId+'.png',{type:'image/png'}));
      }
      const manifestFile=new File([JSON.stringify(manifest)],'manifest.json',{type:'application/json'});
      if(manifestFile.size>262144)throw Error('Manifest exceeds 256 KiB. Shorten hints or split this upload.');
      invalidateUpload(s);s.uploadPackage={manifest:manifestFile,companions};s.uploadHost=el('div');s.message='';
    }catch(e){if(current(s))s.message=e.message;}
    finally{if(current(s)){s.busy=false;draw(s);}}
  }
  function drawTestTab(s) {
    const container = el('section');
    container.className = 'studio-panel';
    container.append(el('h3', '5. Private Testing'));
    if (s.uploadHost) container.append(s.uploadHost);
    else {
      container.append(el('p', 'Upload the V2 draft and load its verified copy to check the question layout, hints and explanations. Preview answers are never saved.'));
      if (s.mergedPack) container.append(drawTutorCategories(s), drawQuestionHints(s));
      container.append(btn('Upload Private Draft', () => uploadDraft(s), { primary: true, disabled: working(s) || !s.mergedPack || !s.setup.entryId || navigator.onLine === false }));
    }
    return container;
  }
  function drawReleaseTab(s) {
    const container = el('section');
    container.className = 'studio-panel';
    container.append(el('h3', '6. Public Release'));
    if (s.catalog && s.selection.entryId) {
      const choices = window.MoraCurriculumContent.options(s.catalog, s.selection);
      const folders = choices.placement ? publicationFolders(s, choices) : [];
      const draftFolders = folders.filter(r => r.row.status === 'draft');
      const hasArchived = folders.some(r => r.row.status === 'archived');
      if (hasArchived) {
        const notice = el('section');
        notice.className = 'studio-inset-card';
        notice.append(
          el('h4', 'Destination folder is archived'),
          el('p', 'An archived curriculum folder in this destination chain blocks public release. Choose an active destination in Setup.')
        );
        container.append(notice);
      } else if (draftFolders.length > 0) {
        const card = el('section');
        card.className = 'studio-inset-card';
        card.append(
          el('h4', 'Publish destination folders first'),
          el('p', `These curriculum folders are still draft: ${draftFolders.map(r => r.row.label || r.row.id).join(', ')}. Publish them here first, then click Publish publicly below.`),
          btn(`Publish draft folders (${draftFolders.length})`, () => publishFolders(s, folders), {
            primary: true,
            disabled: working(s) || entryEditorDirty(s) || navigator.onLine === false
          })
        );
        container.append(card);
      }
    }
    if (s.uploadHost) container.append(s.uploadHost);
    else {
      container.append(el('p', 'Upload and test a private draft in Tab 5, or find an existing private draft here. Publication requires a separate confirmed action.'));
      container.append(btn('Find existing private drafts', () => {
        s.uploadPackage = null; s.uploadHost = el('div'); s.uploadOpened = false; draw(s);
      }, { primary: true, disabled: working(s) || navigator.onLine === false }));
    }
    return container;
  }

  // ── Main Draw ───────────────────────────────────────────────────────
  function updateValidationStatus(s) {
    const node = s.validationStatusNode;
    if (!node) return;
    const chunks = s.validatedChunks;
    const invalid = chunks.some(chunk => !chunk.valid);
    const ready = !invalid && !s.chunkDraft.trim() && (s.mergedPack || chunks.length);
    node.className = 'studio-validation-status '+(invalid?'studio-status-error':ready?'studio-status-good':'studio-status-pending');
    node.textContent = invalid ? 'Resolve validation errors' : ready ?
      (s.mergedPack ? '✓ Merged pack ready' : '✓ Checks passed') : 'Check required';
  }

  function studioDestination(s) {
    if (!s.catalog || !s.setup.entryId) return [];
    const choices = window.MoraCurriculumContent.options(s.catalog, s.selection);
    const label = (list,id) => list.find(row=>row.id===id)?.label;
    return [label(choices.semesters,s.selection.semesterId),label(choices.modules,s.selection.moduleKey),
      label(choices.entries,s.setup.entryId)||s.setup.unitOrPaper].filter(Boolean);
  }

  function drawStageDetails(s,destination) {
    const details = el('aside');
    details.className = 'studio-details';
    if (s.tab === 'validate') {
      const summary = el('section');
      summary.className = 'studio-panel';
      s.validationStatusNode = el('p');
      s.validationStatusNode.setAttribute('role','status');
      updateValidationStatus(s);
      const valid = s.validatedChunks.filter(chunk=>chunk.valid);
      const total = valid.reduce((count,chunk)=>count+chunk.result.questions.length,0);
      summary.append(el('h4','Validation summary'),s.validationStatusNode,
        el('p',`${valid.length} of ${s.validatedChunks.length} chunks valid · ${total} questions`));
      const target = el('section');
      target.className = 'studio-panel';
      target.append(el('h4','Merge destination'),el('p',destination.length?destination.join(' · '):'Choose a unit or past paper in Setup.'));
      details.append(summary,target);
    } else s.validationStatusNode = null;
    details.append(drawWorkspace(s));
    return details;
  }

  function drawTabMenu(s) {
    const nav = el('nav');
    nav.className = 'studio-workflow';
    nav.setAttribute('aria-label', 'Paper workflow');
    const list = el('ol');
    const activeIndex = steps.findIndex(([stepId]) => stepId === s.tab);
    steps.forEach(([id, label], i) => {
      const name = `${i + 1}. ${label}`;
      const stepState = i === activeIndex ? 'active' : i < activeIndex ? 'completed' : 'upcoming';
      const b = btn(name, () => {
        if (working(s) || s.tab === id) return;
        const intro = s.host.querySelector('.studio-intro');
        const pastIntro = window.scrollY > 0 &&
          intro.getBoundingClientRect().bottom <= parseFloat(getComputedStyle(nav).top);
        s.tab = id;
        draw(s);
        if (pastIntro) s.host.querySelector('.studio-intro').scrollIntoView({ block: 'start', behavior: 'instant' });
        s.host.querySelector('#studio-step-' + id)?.focus({ preventScroll: true });
      }, { disabled: working(s), id: 'studio-step-' + id });
      b.className = 'studio-step';
      b.setAttribute('aria-label', name);
      b.setAttribute('data-step-state', stepState);
      if (s.tab === id) b.setAttribute('aria-current', 'step');
      const number = el('span');
      number.className = 'studio-step-number' + (stepState === 'completed' ? ' is-done' : '');
      number.setAttribute('aria-hidden', 'true');
      if (stepState === 'completed') {
        if (typeof document.createElementNS === 'function') {
          const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
          svg.setAttribute('viewBox', '0 0 24 24');
          svg.setAttribute('width', '12');
          svg.setAttribute('height', '12');
          svg.setAttribute('fill', 'none');
          svg.setAttribute('stroke', 'currentColor');
          svg.setAttribute('stroke-width', '3');
          svg.setAttribute('stroke-linecap', 'round');
          svg.setAttribute('stroke-linejoin', 'round');
          const line = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
          line.setAttribute('points', '20 6 9 17 4 12');
          svg.appendChild(line);
          number.appendChild(svg);
        } else {
          number.textContent = '✓';
        }
      } else {
        number.textContent = String(i + 1);
      }
      b.replaceChildren(number, el('span', label));
      const item = el('li');
      item.append(b);
      list.append(item);
    });
    nav.append(el('h3', 'Paper workflow'), list);
    return nav;
  }

  function draw(s) {
    if (!current(s)) return;
    s.host.replaceChildren();
    const section = el('section');
    section.id = 'mora-content-studio';
    const intro = el('header');
    intro.className = 'studio-intro';
    const introTop = el('div');
    introTop.className = 'studio-intro-row';
    const introCopy = el('div');
    introCopy.append(el('h2','Content Studio'),el('p',s.mode==='batch'
      ? 'Batch import validated V2 paper folders by subject or year.'
      : 'Prepare a paper for private testing and release.'));
    introTop.append(introCopy);
    if (window.MoraContentBatchImport) {
      const modeSwitch = el('div');
      modeSwitch.className = 'studio-mode-switch';
      modeSwitch.setAttribute('role', 'tablist');
      modeSwitch.setAttribute('aria-label', 'Content Studio mode');
      for (const [modeId, modeLabel] of [['single', 'Single Paper'], ['batch', 'Batch Import']]) {
        const mb = el('button', modeLabel);
        mb.type = 'button';
        mb.setAttribute('role', 'tab');
        mb.setAttribute('aria-selected', String(s.mode === modeId));
        mb.className = 'studio-mode-tab' + (s.mode === modeId ? ' is-active' : '');
        mb.disabled = working(s);
        mb.addEventListener('click', () => {
          if (s.mode === modeId || working(s)) return;
          if (s.mode === 'batch') window.MoraContentBatchImport.close();
          s.mode = modeId;
          draw(s);
        });
        modeSwitch.append(mb);
      }
      introTop.append(modeSwitch);
    }
    intro.append(introTop);
    section.append(intro);
    if (s.mode === 'batch' && window.MoraContentBatchImport) {
      const batchHost = el('div');
      batchHost.className = 'studio-batch-host';
      section.append(batchHost);
      s.host.append(section);
      window.MoraContentBatchImport.open({
        host: batchHost,
        catalog: s.catalog,
        onCatalogUpdated: next => { s.catalog = next; updateSetup(s); }
      });
      return;
    }
    const layout = el('div');
    layout.className = 'studio-layout';
    const stage = el('div');
    stage.className = 'studio-stage';
    const destination = studioDestination(s);
    if (s.tab === 'validate') {
      const heading = el('header');
      heading.className = 'studio-stage-heading';
      heading.append(el('h3','Validate & Merge'),el('p',destination.join(' · ')||'Validate chunks and assemble a paper.'));
      stage.append(heading);
    }

    if (s.message && (s.tab==='setup' || s.message!==chooseDestinationNotice)) {
      const msg = el('p', s.message);
      msg.setAttribute('role', 'status');
      msg.className = 'studio-message';
      stage.append(msg);
    }

    let content;
    if (s.tab === 'setup') content = drawSetupTab(s);
    else if (s.tab === 'prompts') content = drawPromptsTab(s);
    else if (s.tab === 'validate') content = drawValidateTab(s);
    else if (s.tab === 'crop') content = drawCropTab(s);
    else if (s.tab === 'test') content = drawTestTab(s);
    else if (s.tab === 'release') content = drawReleaseTab(s);

    content.inert=!!s.restoring;
    const stageGrid = el('div');
    stageGrid.className = 'studio-stage-grid'+(s.tab==='validate'?' studio-stage-with-summary':'');
    stageGrid.append(content,drawStageDetails(s,destination));
    stage.append(stageGrid);
    layout.append(drawTabMenu(s),stage);
    section.append(layout);
    s.host.append(section);
    workspaceStatus(s);
    scheduleWorkspace(s);
    if(s.uploadHost&&['test','release'].includes(s.tab)){
      if(!s.uploadOpened){s.uploadOpened=true;
        if(s.uploadPackage)window.MoraContentUploadAdmin.openPackage({host:s.uploadHost,...s.uploadPackage,view:s.tab});
        else window.MoraContentUploadAdmin.open({host:s.uploadHost,view:s.tab,recoveryOnly:true});}
      else window.MoraContentUploadAdmin.setView(s.tab);
    }
  }

  // ── Lifecycle ───────────────────────────────────────────────────────
  function releaseResources(s) {
    if (!s) return;
    s.closeLightbox?.();
    for (const crop of s.crops) URL.revokeObjectURL(crop.url);
    s.crops = [];
    if (s.pdfDoc) { try { s.pdfDoc.destroy(); } catch (_) {} }
    s.pdfDoc = null;
  }

  function close() {
    window.removeEventListener('beforeunload', beforeUnload);
    window.MoraContentBatchImport?.close?.();
    if (active) {
      clearTimeout(active.workspaceTimer);saveWorkspace(active);
      active.controller?.abort();invalidateUpload(active);releaseResources(active);
      active.host.replaceChildren();
      active = null;
    }
  }

  function canLeave() {
    if (!active) return true;
    if (active.mode === 'batch' && window.MoraContentBatchImport?.isBusy?.()) return window.MoraContentBatchImport.canLeave();
    if (working(active)) return window.confirm('A task is still running. Leave anyway?');
    if(entryEditorDirty(active)&&!window.confirm('Discard unsaved unit or paper edits?'))return false;
    const hasWork = hasWorkspaceWork(active);
    if (hasWork) return window.confirm(active.workspaceSaved===workspaceFingerprint(workspaceData(active))?
      'Studio work is saved locally on this device. Leave Studio?':'Some Studio work is not confirmed saved locally. Leave anyway?');
    return true;
  }

  function beforeUnload(e) {
    if (active && (working(active)||entryEditorDirty(active)||
      (hasWorkspaceWork(active)&&active.workspaceSaved!==workspaceFingerprint(workspaceData(active))))) {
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
        mode: 'single',
        busy: false, message: '', tab: 'setup',
        pdfDoc: null, pdfName: '', pdfNumPages: 0, currentPage: 0,
        crops: [],
        catalog:null,loading:false,
        entryEditor:null,
        selection:{semesterId:'',departmentId:'',streamId:'',moduleKey:'',bucket:'pastUnit',entryId:''},
        setup:{moduleKey:'',bucket:'pastUnit',unitOrPaper:'',year:'',idPrefix:''},
        chunkAnalysis: [],
        validatedChunks: [],
        replacingChunk:null,chunkDraft:'',
        mergedPack: null,
        fullJsonText:'',fullJsonErrors:[]
      };
      Object.assign(active,{workspaceId:crypto.randomUUID(),workspaceProject:workspaceProject(),workspaceRevision:0,
        workspaceSaved:'',workspaceMessage:'Local recovery saves to this browser/device only.',workspaces:[],analysisDraft:''});

      window.addEventListener('beforeunload', beforeUnload);
      draw(active);loadCatalog(active);listWorkspaces(active);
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
