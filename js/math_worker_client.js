// Bounded worker pool. Never fall back to synchronous KaTeX on the UI thread.
(function(root){
 'use strict';
 const protocol=root.MoraMathProtocol,L=protocol.limits;
 const script=root.document?.currentScript?.src;
 const workerURL=script?new URL('math_worker.js'+new URL(script).search,script).href:'/js/math_worker.js?v=151';
 const slots=[],queue=[],jobs=new Set();let serial=0,monitor=null,owner=()=>'';
 const current=job=>{try{return job.current()&&job.owner===owner();}catch{return false;}};
 function drop(slot){clearTimeout(slot.timer);slot.worker?.terminate();slot.worker=null;slot.ready=false;}
 function settle(job,result){
  if(!jobs.has(job))return;clearTimeout(job.timer);jobs.delete(job);
  const at=queue.indexOf(job);if(at>=0)queue.splice(at,1);
  if(job.slot){const slot=job.slot;clearTimeout(slot.timer);slot.job=null;job.slot=null;}
  job.resolve(result);if(!jobs.size){clearInterval(monitor);monitor=null;}
 }
 function cancel(job,status='CANCELLED'){
  if(job.slot)drop(job.slot);settle(job,{status});pump();
 }
 function fail(slot,status){const job=slot.job;drop(slot);if(job)settle(job,{status});pump();}
 function send(slot){
  const job=slot.job;if(!job)return;
  if(!current(job)){cancel(job);return;}
  clearTimeout(slot.timer);slot.timer=setTimeout(()=>fail(slot,'TIMEOUT'),L.compute);
  try{slot.worker.postMessage({id:job.id,expressions:job.expressions,strict:job.strict});}catch{fail(slot,'UNAVAILABLE');}
 }
 function start(slot){
  try{
   slot.worker=new root.Worker(workerURL);slot.ready=false;const worker=slot.worker;
   slot.timer=setTimeout(()=>fail(slot,'STARTUP_TIMEOUT'),L.startup);
   slot.worker.onerror=()=>{if(slot.worker===worker)fail(slot,'UNAVAILABLE');};
   slot.worker.onmessageerror=()=>{if(slot.worker===worker)fail(slot,'INVALID_RESULT');};
   slot.worker.onmessage=event=>{
    if(slot.worker!==worker)return;
    const data=event.data||{};
    if(data.status==='READY'&&!slot.ready){clearTimeout(slot.timer);slot.ready=true;send(slot);return;}
    const job=slot.job;if(!slot.ready||!job||data.id!==job.id)return;
    if(!current(job)){cancel(job);return;}
    if(data.status==='OK'){
     if(!Array.isArray(data.output)||data.output.length!==job.expressions.length||
       !data.output.every(x=>typeof x==='string'&&x.length<=L.output)||
       data.output.reduce((n,x)=>n+new TextEncoder().encode(x).length,0)>L.output){fail(slot,'INVALID_RESULT');return;}
    }else if(!['INPUT_LIMIT','OUTPUT_LIMIT','RENDER_FAILED'].includes(data.status)){fail(slot,'INVALID_RESULT');return;}
    settle(job,{status:data.status,output:data.output});pump();
   };
  }catch{fail(slot,'UNAVAILABLE');}
 }
 function pump(){
  for(const slot of slots){
   if(slot.job)continue;
   let job;while((job=queue.shift())&&!current(job))settle(job,{status:'CANCELLED'});
   if(!job)break;slot.job=job;job.slot=slot;clearTimeout(job.timer);
   if(slot.worker&&slot.ready)send(slot);else start(slot);
  }
 }
 function submit(expressions,{current:isCurrent=()=>true,strict=false}={}){
  if(!protocol.valid(expressions))return {promise:Promise.resolve({status:'INPUT_LIMIT'}),cancel:()=>{}};
  if(typeof root.Worker!=='function')return {promise:Promise.resolve({status:'UNAVAILABLE'}),cancel:()=>{}};
  if(jobs.size>=L.queue+L.pool)return {promise:Promise.resolve({status:'QUEUE_LIMIT'}),cancel:()=>{}};
  let resolve;const promise=new Promise(done=>resolve=done),job={id:++serial,expressions:expressions.map(x=>({latex:x.latex,displayMode:x.displayMode})),
   current:isCurrent,strict,owner:owner(),resolve};
  jobs.add(job);queue.push(job);job.timer=setTimeout(()=>cancel(job,'QUEUE_TIMEOUT'),L.waiting);
  if(!monitor)monitor=setInterval(()=>{for(const pending of jobs)if(!current(pending))cancel(pending);},100);
  while(slots.length<L.pool)slots.push({worker:null,job:null,ready:false});pump();
  return {promise,cancel:()=>cancel(job)};
 }
 function cancelAll(){
  // Do not start queued work while shutting down or changing owner callbacks.
  for(const slot of slots)drop(slot);
  for(const job of [...jobs])settle(job,{status:'CANCELLED'});
 }
 root.addEventListener?.('pagehide',cancelAll);
 root.MoraMathWorker={submit,configureOwner:fn=>{cancelAll();owner=fn;},cancelAll,
  captureOwner:()=>{const captured=owner();return ()=>captured===owner();}};
})(globalThis);
