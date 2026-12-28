// Personal practice priorities. Never contributes grades or public rankings.
(function(root){
  'use strict';
  let config,owner,epoch;
  const requests=new Map();
  const states=new Map(),versions=new Map(),capable=new Set();
  const key=(version,id)=>JSON.stringify([version,id]);
  const clone=value=>structuredClone(value);
  function sync(){
    const next=config.userId(),generation=config.generation();
    if(next!==owner||generation!==epoch){owner=next;epoch=generation;states.clear();capable.clear();requests.clear();}
  }
  const guestKey=()=> 'mora_smart_guest_v1_'+config.guestId();
  function guestOperations(){return JSON.parse(root.localStorage.getItem(guestKey())||'[]');}
  async function bounded(work){let timer;try{return await Promise.race([work,new Promise((_,reject)=>{
    timer=setTimeout(()=>reject(Error('Smart progress timed out. Retry when online.')),10000);
  })]);}finally{clearTimeout(timer);}}
  function canonical(question){
    const q=clone(question);
    if(q.optionOrder){const options=[];q.opts.forEach((value,i)=>{options[q.optionOrder[i]]=value;});q.opts=options;q.ans=q.optionOrder[q.ans];delete q.optionOrder;}
    const sorted=value=>Array.isArray(value)?value.map(sorted):value&&typeof value==='object'
      ?Object.fromEntries(Object.keys(value).sort().map(k=>[k,sorted(value[k])])):value;
    return JSON.stringify(sorted(q));
  }
  async function prepare(questions){
    for(const q of questions){const serialized=canonical(q);if(versions.has(serialized))continue;
      const digest=await root.crypto.subtle.digest('SHA-256',new TextEncoder().encode(serialized));
      versions.set(serialized,'bundled_'+Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join(''));
    }
  }
  function version(question){const result=versions.get(canonical(question));if(!result)throw Error('Smart question version is not ready.');return result;}
  function aggregate(operations,moduleKey){
    const unique=new Map();
    for(const op of operations){if(op.type!=='smart_attempt'||op.payload?.moduleKey!==moduleKey)continue;
      if(!Number.isFinite(Date.parse(op.occurredAt)))throw Error('Invalid Smart event');
      const prior=unique.get(op.operationId);if(prior&&JSON.stringify(prior)!==JSON.stringify(op))throw Error('Conflicting Smart receipt');
      unique.set(op.operationId,op);
    }
    const result=new Map();
    for(const op of [...unique.values()].sort((a,b)=>Date.parse(a.occurredAt)-Date.parse(b.occurredAt)||a.operationId.localeCompare(b.operationId))){
      const seen=new Set();
      for(const answer of op.payload.answers){
        if(typeof answer.correct!=='boolean')throw Error('Invalid Smart result');
        const id=key(answer.versionId,answer.questionId);if(seen.has(id))throw Error('Duplicate Smart question');seen.add(id);
        const previous=result.get(id)||{difficulty:0,wrong:0,correct:0};
        result.set(id,{difficulty:answer.correct?previous.difficulty*.7:Math.min(10,previous.difficulty+2),
          wrong:previous.wrong+(answer.correct?0:1),correct:previous.correct+(answer.correct?1:0)});
      }
    }
    return result;
  }
  async function load(moduleKey){
    sync();const capturedOwner=owner,capturedEpoch=epoch,request=(requests.get(moduleKey)||0)+1;
    requests.set(moduleKey,request);
    states.set(moduleKey,{status:'loading'});
    let active=true;
    const current=()=>{sync();return active&&owner===capturedOwner&&epoch===capturedEpoch&&requests.get(moduleKey)===request;};
    try{
      const operations=await bounded((async()=>{
        if(!capturedOwner)return guestOperations();
        // Capture pending before cloud reads, preserving receipts removed by replay.
        const pending=await config.outbox().pending(capturedOwner);if(!current())throw Error('Account changed');
        const cloud=[];
        const seen=new Set();
        for(let offset=0;current();offset+=1000){
          const query=config.client.from('smart_attempt_history').select('operation_id,module_key,answers,occurred_at')
            .eq('user_id',capturedOwner).eq('module_key',moduleKey);
          const paged=typeof query.order==='function'&&typeof query.range==='function';
          const result=await (paged?query.order('occurred_at').order('operation_id').range(offset,offset+999):query.limit(1000));
          if(result.error)throw result.error;
          if(!Array.isArray(result.data)||result.data.length>1000)throw Error('Smart history is incomplete');
          for(const row of result.data){
            if(!row.operation_id||seen.has(row.operation_id))throw Error('Smart history is incomplete');
            seen.add(row.operation_id);
            cloud.push({operationId:row.operation_id,type:'smart_attempt',occurredAt:row.occurred_at,
              payload:{moduleKey:row.module_key,answers:row.answers}});
          }
          if(result.data.length<1000)break;
          if(!paged)throw Error('Smart history is incomplete');
        }
        const merged=new Map(cloud.map(op=>[op.operationId,op]));
        for(const op of pending)if(op.type==='smart_attempt'&&op.userId===capturedOwner)merged.set(op.operationId,op);
        return [...merged.values()];
      })());
      if(!current())return;
      capable.add(moduleKey);states.set(moduleKey,{status:'ready',summary:aggregate(operations,moduleKey)});
    }catch(error){if(current())states.set(moduleKey,{status:'error',error:'Smart practice is currently unavailable. Please retry.'});}
    active=false;return snapshot(moduleKey);
  }
  function snapshot(moduleKey){sync();const s=states.get(moduleKey);return {status:s?.status||'idle',error:s?.error||''};}
  function priority(summary,question,progress,versionFor){
    const tracked=summary.get(key(versionFor(question),question.id));
    const previous=progress[question.id];
    return {weight:tracked?1+tracked.difficulty:!previous?.completed?5:previous.automatic&&previous.correct===false?3:1,
      misses:tracked?.wrong||0, correct:tracked?.correct||0};
  }
  function topicPriority(moduleKey,questions,progress,versionFor){
    sync();const state=states.get(moduleKey);
    if(state?.status!=='ready'||!questions.length)return null;
    const unique=[...new Map(questions.map(q=>[q.id,q])).values()];
    const scores=unique.map(question=>priority(state.summary,question,progress,versionFor));
    const totals=scores.reduce((sum,score)=>({weight:sum.weight+score.weight,misses:sum.misses+score.misses,
      correct:sum.correct+score.correct}),{weight:0,misses:0,correct:0});
    return {weight:totals.weight/scores.length,misses:totals.misses,correct:totals.correct};
  }
  function select(moduleKey,questions,progress,count,versionFor,random=Math.random){
    if(!Array.isArray(questions)||!Number.isSafeInteger(count)||count<1||count>5000)throw Error('Invalid Smart question count');
    sync();const s=states.get(moduleKey);if(s?.status!=='ready')throw Error('Smart progress unavailable. Retry before using Smart.');
    const seen=new Set(),ranked=[];
    for(const q of questions){if(seen.has(q.id))continue;seen.add(q.id);
      const {weight}=priority(s.summary,q,progress,versionFor);
      const u=Math.max(Number.MIN_VALUE,Math.min(1,random()));
      ranked.push({q,rank:-Math.log(u)/weight});
    }
    return ranked.sort((a,b)=>a.rank-b.rank).slice(0,count).map(item=>item.q);
  }
  async function importOperations(){
    sync();const capturedOwner=owner,capturedEpoch=epoch,operations=guestOperations();
    if(!owner||!operations.length)return [];
    try{
      const result=await bounded(config.client.from('smart_attempt_history').select('operation_id').eq('user_id',owner).limit(1));
      sync();return owner===capturedOwner&&epoch===capturedEpoch&&!result.error&&Array.isArray(result.data)?operations:[];
    }catch(_){return [];}
  }
  async function record(moduleKey,answers,metadata){
    sync();if(metadata.userId!==owner)throw Error('Smart progress belongs to another account');
    if(!Array.isArray(answers)||answers.length>5000)throw Error('Invalid Smart answers');
    if(!answers.length)return;
    // Old backends keep ordinary saving usable; Smart stays explicitly unavailable.
    if(owner&&!capable.has(moduleKey))return;
    if(!/^[a-f0-9-]{36}$/i.test(metadata.operationId||'')||!Number.isFinite(Date.parse(metadata.occurredAt))||
      answers.some(a=>!a||typeof a.correct!=='boolean'||!a.versionId||!a.questionId))throw Error('Invalid Smart attempt');
    answers=[...new Map(answers.map(answer=>[key(answer.versionId,answer.questionId),answer])).values()];
    const capturedOwner=owner,capturedEpoch=epoch;
    const operation={operationId:metadata.operationId,type:'smart_attempt',occurredAt:metadata.occurredAt,
      payload:{moduleKey,answers:clone(answers)}};
    if(owner&&metadata.batch){
      metadata.batch.operations.push({...operation,userId:owner});
      metadata.batch.after.push(()=>{
        sync();if(owner!==capturedOwner||epoch!==capturedEpoch)return;
        requests.set(moduleKey,(requests.get(moduleKey)||0)+1);
        states.delete(moduleKey);
      });
      return;
    }
    if(owner)await config.outbox().enqueue({...operation,userId:owner});
    else{const rows=guestOperations(),prior=rows.find(op=>op.operationId===operation.operationId);
      if(prior&&JSON.stringify(prior)!==JSON.stringify(operation))throw Error('Conflicting Smart receipt');
      if(!prior){rows.push(operation);root.localStorage.setItem(guestKey(),JSON.stringify(rows));}
    }
    sync();if(owner!==capturedOwner||epoch!==capturedEpoch)return;
    // A read started before this receipt must not restore older priorities.
    requests.set(moduleKey,(requests.get(moduleKey)||0)+1);
    states.delete(moduleKey);
    if(owner)config.outbox().flush().catch(()=>{});
    root.dispatchEvent?.(new Event('mora-progress-queued'));
  }
  root.MoraSmart=Object.freeze({configure(options){config=options;sync();},load,snapshot,prepare,version,select,topicPriority,record,guestOperations,importOperations,aggregate});
})(typeof window!=='undefined'?window:globalThis);
