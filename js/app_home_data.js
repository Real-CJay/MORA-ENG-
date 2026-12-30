// Read-only Home adapter over existing verified delivery/history services. No writes or route state.
(function(){
 'use strict';
 const inFlightModules=new Map();
 async function readModule(module, current, partial){
  if(!current())return null;
  const key=module.key;
  if(typeof ensureSubjectData==='function'&&typeof SUBJECTS!=='undefined'&&Object.hasOwn(SUBJECTS,key))await ensureSubjectData(key);
  if(!current())return null;
  const subject=typeof SUBJECTS!=='undefined'&&Object.hasOwn(SUBJECTS,key)?SUBJECTS[key]:null;
  const learning=await dbLoadLearningSnapshot().catch(()=>null);
  if(!current())return null;
  const hasLegacy=Boolean(subject&&['pastUnit','pastPaper','allTarget','targetNormal','targetHard'].some(b=>Array.isArray(subject[b])&&subject[b].length>0));
  if(hasLegacy)partial({...MoraHomeModel.detail({key,subject,learning,publishedComplete:false,historyComplete:false}),inventoryLoaded:true});
  const entries=[], units=[], papers=[], seen=new Set();let publishedComplete=true;
  for(const location of module.locations.filter(l=>l.available)){
   const placement=window.MoraCurriculum.getPlacement(location.semesterId,location.departmentId||null,location.streamId||null,key);
   if(!placement?.placementId||seen.has(placement.placementId))continue;
   seen.add(placement.placementId);
   const authored=window.MoraCurriculum.getModuleEntries(key,placement.placementId);
   if(!authored)throw Error('Published inventory is unavailable. Retry.');
   units.push(...authored.units);papers.push(...authored.papers);
   if(!authored.units.length&&!authored.papers.length)continue;
   const buckets=window.MoraPublishedMenu.buckets;
   let groups;
   try{groups=typeof publishedContentTransport.listPlacement==='function'
    ?await publishedContentTransport.listPlacement(placement.placementId,buckets)
    :await Promise.all(buckets.map(bucket=>publishedContentTransport('list',{placementId:placement.placementId,bucket})));}
   catch(error){
    const localBlocked=typeof window!=='undefined'&&window.location?.protocol==='http:'&&(window.location.hostname==='127.0.0.1'||window.location.hostname==='localhost')&&typeof SUPABASE_URL==='string'&&/^https:\/\//.test(SUPABASE_URL)&&/[?&]remoteContent=0(?:&|$)/.test(window.location.search||'');
    if(localBlocked&&subject){
     groups=buckets.map(bucket=>({moduleKey:key,placementId:placement.placementId,entries:[]}));
    }else{
     const saved=await window.MoraPublishedCache?.listReady({project:SUPABASE_URL,moduleKey:key,placementId:placement.placementId});
     if(!saved?.length)throw error;publishedComplete=false;
     groups=buckets.map(bucket=>({moduleKey:key,placementId:placement.placementId,entries:saved.filter(e=>e.bucket===bucket).map(e=>({...e,cachedCopy:true}))}));
    }
   }
   if(!current())return null;
   const jobs=[];
   for(let i=0;i<groups.length;i++){
    const list=groups[i],bucket=buckets[i],allowed=new Set((bucket==='pastPaper'?authored.papers:authored.units).map(x=>x.id));
    if(list?.moduleKey!==key||list.placementId!==placement.placementId||!Array.isArray(list.entries)||list.entries.length>100)throw Error('Invalid published inventory');
    for(const item of list.entries){if(item.bucket!==bucket||!allowed.has(item.entryId)||typeof item.versionId!=='string')throw Error('Invalid published inventory');
     jobs.push({...item,placementId:placement.placementId});}
   }
   if(entries.length+jobs.length>100)throw Error('Published inventory exceeds the supported limit');
   let index=0;
   await Promise.all(Array.from({length:Math.min(3,jobs.length)},async()=>{while(index<jobs.length&&current()){
    const item=jobs[index++];
    const scope={project:typeof SUPABASE_URL==='undefined'?undefined:SUPABASE_URL,moduleKey:key,placementId:item.placementId,bucket:item.bucket,entryId:item.entryId};
    if(!item.cachedCopy&&typeof window.MoraPublishedMenu?.loadVersionSummary==='function'){
     const summary=await window.MoraPublishedMenu.loadVersionSummary(scope,item.versionId,publishedContentTransport);
     if(current())entries.push({...item,id:item.entryId,questionCount:summary.questionCount,questionIndex:summary.questionIndex});
    }else{
     let verified;
     try{
      verified=item.cachedCopy?await window.MoraPublishedCache.openCached(scope):await window.MoraPublishedContent.loadVersion(scope,item.versionId,publishedContentTransport);
      if(current())entries.push({...item,id:item.entryId,...window.MoraPublishedMenu.summarize(verified)});
     }finally{verified?.release();}
    }
   }}));
  }
  if(!current())return null;
  // Stable source ownership must match the existing bucket/curriculum ordering, not response arrival.
  const authoredById=new Map([...units,...papers].map(row=>[row.id,row]));
  entries.sort((a,b)=>MoraPublishedMenu.buckets.indexOf(a.bucket)-MoraPublishedMenu.buckets.indexOf(b.bucket)||
   (authoredById.get(a.id)?.sort_order||0)-(authoredById.get(b.id)?.sort_order||0)||
   String(authoredById.get(a.id)?.paper_key||authoredById.get(a.id)?.unit_key||a.id).localeCompare(
    String(authoredById.get(b.id)?.paper_key||authoredById.get(b.id)?.unit_key||b.id),undefined,{numeric:true}));
  const history=entries.length?await dbLoadV2History(key).catch(()=>({answers:[],incomplete:true})):{answers:[]};
  if(!current())return null;
  return {...MoraHomeModel.detail({key,subject,learning,entries,answers:history.answers,authored:{units,papers},publishedComplete,
   historyComplete:learning?.homePerformance?.complete===true&&!learning.homePerformance?.pendingModules?.includes(key)&&!history.incomplete&&(history.complete===true||history.answers.length<5000)}),
   detailReady:true,inventoryLoaded:true,historyUnavailable:!learning||!!history.incomplete||!publishedComplete};
 }
 function inFlightKey(module){
  const owner=typeof getUserId==='function'?(getUserId()||'guest'):'anon';
  const gen=typeof authGeneration==='number'?authGeneration:0;
  const rev=window.MoraCurriculum?.getStatus?.()?.revision??'';
  const locs=(module?.locations||[]).filter(l=>l.available).map(l=>[l.semesterId||'',l.departmentId||'',l.streamId||''].join('/')).sort().join(',');
  return [owner,gen,rev,module?.key||'',locs].join('|');
 }
 async function load(module,current=()=>true,partial=()=>{}){
  if(!current())return null;
  const key=inFlightKey(module);
  let active=true,timer;
  const caller={isActive:()=>active&&current(),partial};
  let shared=inFlightModules.get(key);
  if(!shared){
   const callers=new Set([caller]);
   const sharedCurrent=()=>[...callers].some(c=>c.isActive());
   const sharedPartial=value=>{for(const c of callers)if(c.isActive())c.partial(value);};
   const promise=readModule(module,sharedCurrent,sharedPartial).finally(()=>{
    if(inFlightModules.get(key)===shared)inFlightModules.delete(key);
   });
   shared={callers,promise};
   inFlightModules.set(key,shared);
  }else{
   shared.callers.add(caller);
  }
  try{
   const result=await Promise.race([shared.promise,
    new Promise((_,reject)=>{timer=setTimeout(()=>{active=false;reject(Error('Module inventory timed out. Retry.'));},20000);})]);
   return caller.isActive()?result:null;
  }finally{
   active=false;
   shared.callers.delete(caller);
   clearTimeout(timer);
  }
 }
 window.MoraHomeData={load};
})();
