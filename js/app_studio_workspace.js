// Local authoring recovery only. Never stores auth tokens or upload authority.
(function(root){
  'use strict';
  const DB='mora-studio-workspaces-v1',STORE='workspaces',LIMIT=64*1024*1024;
  function scope(project,owner){
    if(typeof project!=='string'||!project||typeof owner!=='string'||!owner)throw Error('WORKSPACE_SCOPE_REQUIRED');
    return JSON.stringify([project,owner]);
  }
  function validate(data){
    const fields=['formatVersion','selection','chunks','crops','chunkAnalysis','chunkDraft','analysisDraft','fullJsonText','mergedPack','tab','pdfName','currentPage','zoomLevel'];
    if(!data||data.formatVersion!==1||!data.selection||!Array.isArray(data.chunks)||data.chunks.length>100||
      !Array.isArray(data.crops)||data.crops.length>200||!Array.isArray(data.chunkAnalysis)||
      Object.keys(data).some(k=>!fields.includes(k)))throw Error('WORKSPACE_INVALID');
    const selectionFields=['semesterId','departmentId','streamId','moduleKey','bucket','entryId'];
    if(Object.keys(data.selection).some(k=>!selectionFields.includes(k)))throw Error('WORKSPACE_INVALID');
    for(const key of selectionFields)
      if(typeof data.selection[key]!=='string'||data.selection[key].length>200)throw Error('WORKSPACE_INVALID');
    if(!['pastUnit','pastPaper'].includes(data.selection.bucket))throw Error('WORKSPACE_INVALID');
    if(typeof data.pdfName!=='string'||data.pdfName.length>500||!Number.isSafeInteger(data.currentPage)||data.currentPage<1||
      !Number.isFinite(data.zoomLevel)||data.zoomLevel<.2||data.zoomLevel>3)throw Error('WORKSPACE_INVALID');
    if(data.chunkAnalysis.length>100||data.chunkAnalysis.some(c=>!c||!Number.isSafeInteger(c.chunk)||c.chunk<1||
      typeof c.questions!=='string'||c.questions.length>120||['questionTypes','blockTypes','answerModes'].some(k=>
      !Array.isArray(c[k])||!c[k].length||c[k].length>30||c[k].some(v=>typeof v!=='string'||v.length>80))))throw Error('WORKSPACE_INVALID');
    for(const key of ['chunkDraft','analysisDraft','fullJsonText'])
      if(typeof data[key]!=='string'||new Blob([data[key]]).size>2097152)throw Error('WORKSPACE_TEXT_LIMIT');
    if(data.chunks.some(c=>typeof c.rawText!=='string'||new Blob([c.rawText]).size>2097152||
      Object.keys(c).some(k=>!['rawText','index'].includes(k))))throw Error('WORKSPACE_TEXT_LIMIT');
    const ids=new Set();let bytes=new Blob([JSON.stringify({...data,crops:[]})]).size;
    for(const c of data.crops){
      if(typeof c.assetId!=='string'||ids.has(c.assetId)||!(c.blob instanceof Blob)||c.blob.type!=='image/png'||
        c.blob.size>2097152||!Number.isSafeInteger(c.width)||!Number.isSafeInteger(c.height)||
        c.width<1||c.height<1||c.width>4096||c.height>4096||c.width*c.height>16000000||
        Object.keys(c).some(k=>!['assetId','blob','width','height'].includes(k)))throw Error('WORKSPACE_CROP_LIMIT');
      ids.add(c.assetId);bytes+=c.blob.size;
    }
    if(bytes>LIMIT)throw Error('WORKSPACE_SIZE_LIMIT');
    return structuredClone(data);
  }
  function createStore(indexedDB=root.indexedDB){
    let opened=null;
    function open(){
      if(!indexedDB)return Promise.reject(Error('WORKSPACE_STORAGE_UNAVAILABLE'));
      if(opened)return opened;
      opened=new Promise((resolve,reject)=>{
        const request=indexedDB.open(DB,1);
        request.onupgradeneeded=()=>{const db=request.result;
          const store=db.createObjectStore(STORE,{keyPath:'key'});store.createIndex('scope','scope');};
        request.onerror=()=>{opened=null;reject(Error('WORKSPACE_STORAGE_UNAVAILABLE'));};
        request.onblocked=()=>{opened=null;reject(Error('WORKSPACE_STORAGE_BLOCKED'));};
        request.onsuccess=()=>{const db=request.result;db.onversionchange=()=>{db.close();opened=null;};resolve(db);};
      });return opened;
    }
    async function transact(mode,run){
      const db=await open();
      return new Promise((resolve,reject)=>{
        let value,error;const tx=db.transaction(STORE,mode);
        const abort=reason=>{error=Error(reason);tx.abort();};
        tx.oncomplete=()=>resolve(value);
        tx.onabort=tx.onerror=()=>reject(error||Error(tx.error?.name==='QuotaExceededError'?'WORKSPACE_QUOTA':'WORKSPACE_WRITE_FAILED'));
        try{run(tx.objectStore(STORE),v=>{value=v;},abort);}catch(e){error=e;tx.abort();}
      });
    }
    function key(project,owner,id){if(typeof id!=='string'||!/^[a-f0-9-]{36}$/i.test(id))throw Error('WORKSPACE_INVALID_ID');return scope(project,owner)+'|'+id;}
    return Object.freeze({
      async list(project,owner){const bound=scope(project,owner);
        return transact('readonly',(store,done)=>{const r=store.index('scope').getAll(bound);r.onsuccess=()=>done(r.result
          .map(({id,revision,updatedAt,label})=>({id,revision,updatedAt,label})).sort((a,b)=>b.updatedAt-a.updatedAt));});},
      async read(project,owner,id){const bound=key(project,owner,id);
        return transact('readonly',(store,done,abort)=>{const r=store.get(bound);r.onsuccess=()=>{
          try{done(r.result?{...r.result,data:validate(r.result.data)}:null);}catch(_){abort('WORKSPACE_INVALID');}
        };});},
      async save(project,owner,id,revision,data,label){
        if(!Number.isSafeInteger(revision)||revision<0)throw Error('WORKSPACE_INVALID_REVISION');
        const bound=key(project,owner,id),payload=validate(data);
        return transact('readwrite',(store,done,abort)=>{const r=store.get(bound);r.onsuccess=()=>{
          if((r.result?.revision||0)!==revision){abort('WORKSPACE_CONFLICT');return;}
          const row={key:bound,scope:scope(project,owner),id,revision:revision+1,updatedAt:Date.now(),
            label:String(label||'Untitled Studio workspace').slice(0,160),data:payload};
          store.put(row);done({id,revision:row.revision,updatedAt:row.updatedAt,label:row.label});
        };});
      },
      async remove(project,owner,id,revision){const bound=key(project,owner,id);
        return transact('readwrite',(store,done,abort)=>{const r=store.get(bound);r.onsuccess=()=>{
          if(!r.result){done();return;}
          if(r.result.revision!==revision){abort('WORKSPACE_CONFLICT');return;}
          store.delete(bound);done();
        };});
      }
    });
  }
  root.MoraStudioWorkspace=Object.freeze({createStore,validate,limit:LIMIT});
})(typeof window!=='undefined'?window:globalThis);
