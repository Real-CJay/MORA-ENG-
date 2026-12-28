// Offline answers are durable; only backend-owned grading can change provenance.
(function(root){
  'use strict';
  let config, probePromise = null;
  const clone=value=>structuredClone(value);
  const missingRpcKey=()=>typeof root.SUPABASE_URL==='string'&&root.SUPABASE_URL&&root.sessionStorage
    ?'mora_unapplied_regrade_rpc_v1:'+root.SUPABASE_URL:'';
  function configure(value){config=value;probePromise=null;}
  async function record(moduleKey,kind,mode,answers,timeTaken,metadata){
    if(!metadata.userId)return null; // Guests retain their existing local history.
    if(config.userId()!==metadata.userId)throw Error('Regrading belongs to another account');
    const operation={operationId:metadata.operationId,userId:metadata.userId,type:'regrade_attempt',
      occurredAt:metadata.occurredAt,payload:{moduleKey,kind,mode,sessionId:metadata.sessionId,
        answers:clone(answers),timeTaken}};
    // The Edge limit applies to the complete request, including the envelope.
    if(new TextEncoder().encode(JSON.stringify({operation})).byteLength>4194304){
      const error=Error('Regrading submission is too large');
      error.code='GRADING_TOO_LARGE';
      throw error;
    }
    if(metadata.batch){metadata.batch.operations.push(operation);return operation.operationId;}
    await config.outbox().enqueue(operation);
    root.dispatchEvent(new Event('mora-progress-queued'));
    return operation.operationId;
  }
  async function bundled(moduleKey,mode,results,timeTaken,metadata){
    if(!metadata.userId)return null;
    await root.MoraSmart.prepare(results.map(r=>r.question));
    const answers=results.map(r=>({questionId:r.question.id,versionId:root.MoraSmart.version(r.question),
      value:r.selected<0?null:String(r.question.optionOrder?.[r.selected]??r.selected)}));
    return record(moduleKey,'legacy',mode,answers,timeTaken,metadata);
  }
  function published(moduleKey,mode,answers,timeTaken,metadata){
    return record(moduleKey,'v2',mode,answers.map(r=>({questionId:r.questionId,
      versionId:r.contentVersionId,value:r.value})),timeTaken,metadata);
  }
  async function overlay(rows,owner){
    if(!owner||!rows.length)return rows;
    const generation=config.generation();
    const refs=rows.flatMap(row=>{
      const v2=row._isV2||!!row.operation_id,sessionId=v2?row.operation_id:row.progress_operation_id;
      return sessionId?[{kind:v2?'v2':'legacy',sessionId}]:[];
    });
    if(!refs.length)return rows;
    if(refs.length>10000)throw Error('Regrading history exceeds the supported read limit');
    const storageKey=missingRpcKey();
    if(storageKey){
      try{if(root.sessionStorage.getItem(storageKey)==='1')return rows;}catch(_){}
      if(probePromise){
        await probePromise;
        if(config.userId()!==owner||config.generation()!==generation)throw Error('Account changed');
        try{if(root.sessionStorage.getItem(storageKey)==='1')return rows;}catch(_){}
      }
    }
    const batches=[];for(let i=0;i<refs.length;i+=2500)batches.push(refs.slice(i,i+2500));
    const req=Promise.all(batches.map(batch=>config.client.rpc('get_regraded_attempts',{p_refs:batch})));
    if(storageKey&&!probePromise)probePromise=req.catch(()=>null).finally(()=>{if(probePromise)probePromise=null;});
    const results=await req;
    if(config.userId()!==owner||config.generation()!==generation)throw Error('Account changed');
    for(const result of results)if(result.error){
      if(['42P01','PGRST205','42883','PGRST202'].includes(result.error.code)){
        if(storageKey){try{root.sessionStorage.setItem(storageKey,'1');}catch(_){}}
        return rows;
      }
      throw Error('Regrading status could not be loaded. Retry when online.');
    }
    const grades=new Map(results.flatMap(result=>result.data||[]).map(g=>[g.kind+'|'+g.session_id,g]));
    return rows.map(row=>{
      const v2=row._isV2||!!row.operation_id;
      const grade=grades.get((v2?'v2':'legacy')+'|'+(v2?row.operation_id:row.progress_operation_id));
      if(!grade||grade.module_key!==(row.module_key||row.subject))return row;
      return {...row,grade_status:'server_regraded',score:grade.automatic_correct,total:grade.automatic_total,
        client_automatic_correct:grade.automatic_correct,client_automatic_total:grade.automatic_total,
        manual_total:grade.manual_total,manual_completed:grade.manual_completed};
    });
  }
  const label=row=>row.grade_status==='server_regraded'
    ?'Server-regraded practice · time self-reported':'Device-reported · not server-regraded';
  root.MoraRegrading=Object.freeze({configure,bundled,published,overlay,label});
})(typeof window!=='undefined'?window:globalThis);
