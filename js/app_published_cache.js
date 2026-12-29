// Stage 12.4.b: verified, version-pinned offline copies for published free content.
// The caller supplies the restricted delivery transport; this module never accepts R2 keys.
(function (root) {
  'use strict';
  // v2 keys include the backend origin. Old unscoped cache rows are never read.
  const DB_NAME='mora-published-content-v2';
  function projectOf(scope){
    try{
      const url=new URL(scope?.project);
      if(url.protocol!=='https:' && url.hostname!=='localhost' && url.hostname!=='127.0.0.1')throw Error();
      return url.origin;
    }catch(_){throw Error('INVALID_CONTENT_PROJECT');}
  }
  const keyOf=scope=>[projectOf(scope),scope?.placementId,scope?.moduleKey,scope?.bucket,scope?.entryId].join('|');
  const copy=value=>new Uint8Array(value instanceof Uint8Array?value:new Uint8Array(value));
  async function boundedStorage(operation){
    let timer;try{return await Promise.race([operation,new Promise((_,reject)=>{
      timer=setTimeout(()=>reject(Error('OFFLINE_STORAGE_TIMEOUT')),10000);
    })]);}finally{clearTimeout(timer);}
  }
  function openDb(){
    return new Promise((resolve,reject)=>{
      if(!root.indexedDB)return reject(Error('OFFLINE_STORAGE_UNAVAILABLE'));
      const request=root.indexedDB.open(DB_NAME,1);
      request.onupgradeneeded=()=>{
        request.result.createObjectStore('active',{keyPath:'key'});
        request.result.createObjectStore('versions',{keyPath:'key'});
      };
      let expired=false;
      const timer=setTimeout(()=>{expired=true;reject(Error('OFFLINE_STORAGE_TIMEOUT'));},10000);
      request.onsuccess=()=>{clearTimeout(timer);if(expired){request.result.close();return;}resolve(request.result);};
      request.onerror=()=>{clearTimeout(timer);reject(request.error||Error('OFFLINE_STORAGE_UNAVAILABLE'));};
      request.onblocked=()=>{expired=true;clearTimeout(timer);reject(Error('OFFLINE_STORAGE_BLOCKED'));};
    });
  }
  function read(db,store,key){
    return boundedStorage(new Promise((resolve,reject)=>{
      const tx=db.transaction(store,'readonly'),request=tx.objectStore(store).get(key);
      request.onsuccess=()=>resolve(request.result);
      request.onerror=()=>reject(request.error||Error('OFFLINE_READ_FAILED'));
      tx.onabort=()=>reject(Error('OFFLINE_READ_FAILED'));
    }));
  }
  function commit(db,key,version){
    return new Promise((resolve,reject)=>{
      const tx=db.transaction(['active','versions'],'readwrite');
      const active=tx.objectStore('active'),stored=tx.objectStore('versions');
      const previous=active.get(key);
      let stale=false;
      previous.onsuccess=()=>{
        if(previous.result && (previous.result.head.revision>version.head.revision ||
          (previous.result.head.revision===version.head.revision && previous.result.head.versionId!==version.head.versionId))){
          stale=true;tx.abort();return;
        }
        stored.put({...version,key:`${key}|${version.head.versionId}`});
        active.put({key,head:version.head});
      };
      tx.oncomplete=()=>resolve();
      tx.onabort=()=>reject(Error(stale?'OFFLINE_VERSION_STALE':'OFFLINE_WRITE_FAILED'));
      tx.onerror=()=>reject(tx.error||Error('OFFLINE_WRITE_FAILED'));
    });
  }
  async function download(scope,transport,verifyRuntime){
    if(typeof transport!=='function')throw Error('CONTENT_TRANSPORT_REQUIRED');
    if(typeof verifyRuntime!=='function')throw Error('OFFLINE_RUNTIME_CHECK_REQUIRED');
    const captured={head:null,manifest:null,packs:Object.create(null),assets:Object.create(null)};
    const verified=await root.MoraPublishedContent.loadEntry(scope,async(action,request)=>{
      const result=await transport(action,request);
      if(action==='head')return captured.head=structuredClone(result);
      if(action==='manifest')return captured.manifest=copy(result);
      if(action==='pack')return captured.packs[request.packId]=copy(result);
      if(action==='asset')return captured.assets[request.assetId]=copy(result);
      throw Error('INVALID_CONTENT_ACTION');
    });
    try{
      const required=new Set();
      for(const question of verified.questions)for(const assetId of verified.questionAssets(question))required.add(assetId);
      for(const assetId of required)await verified.image(assetId);
      if((await verifyRuntime())?.ok!==true)throw Error('OFFLINE_RUNTIME_UNAVAILABLE');
      const db=await openDb();
      try{await commit(db,keyOf(scope),captured);}finally{db.close();}
      return Object.freeze({versionId:verified.versionId,revision:verified.revision,assets:required.size});
    }finally{verified.release();}
  }
  async function openCached(scope){
    const db=await openDb();
    try{
      const key=keyOf(scope),active=await read(db,'active',key);
      if(!active)throw Error('OFFLINE_CONTENT_UNAVAILABLE');
      const version=await read(db,'versions',`${key}|${active.head.versionId}`);
      if(!version)throw Error('OFFLINE_CONTENT_INCOMPLETE');
      return await root.MoraPublishedContent.loadEntry(scope,async(action,request)=>{
        if(action==='head')return version.head;
        if(request.versionId!==version.head.versionId)throw Error('OFFLINE_VERSION_MISMATCH');
        if(action==='manifest')return version.manifest;
        if(action==='pack')return version.packs[request.packId];
        if(action==='asset')return version.assets[request.assetId];
        throw Error('INVALID_CONTENT_ACTION');
      });
    }finally{db.close();}
  }
  async function listReady(scope){
    const prefix=[projectOf(scope),scope?.placementId,scope?.moduleKey].join('|')+'|';
    const db=await openDb();
    try{
      const rows=await boundedStorage(new Promise((resolve,reject)=>{
        const tx=db.transaction('active','readonly'),request=tx.objectStore('active').getAll();
        request.onsuccess=()=>resolve(request.result);
        request.onerror=()=>reject(request.error||Error('OFFLINE_READ_FAILED'));
        tx.onabort=()=>reject(Error('OFFLINE_READ_FAILED'));
      }));
      if(rows.length>10000)throw Error('OFFLINE_CATALOG_TOO_LARGE');
      return rows.filter(row=>row.key.startsWith(prefix)).slice(0,100).map(row=>{
        const parts=row.key.slice(prefix.length).split('|');
        return {bucket:parts[0],entryId:parts[1],versionId:row.head.versionId,revision:row.head.revision};
      });
    }finally{db.close();}
  }
  async function remove(scope){
    const key=keyOf(scope);
    const db=await openDb();
    try{
      await boundedStorage(new Promise((resolve,reject)=>{
        const tx=db.transaction(['active','versions'],'readwrite');
        const active=tx.objectStore('active'),stored=tx.objectStore('versions');
        active.delete(key);
        const range=typeof root.IDBKeyRange!=='undefined'
          ? root.IDBKeyRange.bound(key+'|',key+'|\uffff')
          : null;
        if(range&&typeof stored.delete==='function'){
          stored.delete(range);
        }else{
          const req=stored.getAllKeys();
          req.onsuccess=()=>{
            for(const k of req.result||[])if(typeof k==='string'&&k.startsWith(key+'|'))stored.delete(k);
          };
        }
        tx.oncomplete=()=>resolve();
        tx.onabort=()=>reject(Error('OFFLINE_DELETE_FAILED'));
        tx.onerror=()=>reject(tx.error||Error('OFFLINE_DELETE_FAILED'));
      }));
      return true;
    }finally{db.close();}
  }
  root.MoraPublishedCache=Object.freeze({download,openCached,listReady,remove});
})(typeof window!=='undefined'?window:globalThis);
