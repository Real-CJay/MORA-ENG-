// Metadata-only views of verified published entries. Never creates a new bank,
// changes question identity, or turns past-paper content into target questions.
(function(root){
  'use strict';
  const buckets=['pastUnit','pastPaper','targetNormal','targetHard'];
  function summarize(entry){
    return {questionCount:entry.questions.length,
      questionIndex:entry.questions.map(q=>({id:q.id,unit:q.unit,unitKeys:q.unitKeys?.slice(),
        // Only grading metadata is retained; no question prose, blocks or images.
        grading:{id:q.id,type:q.type,body:[],answer:structuredClone(q.answer),
          options:q.options?.map(o=>({label:o.label})),matching:q.matching?{
            allowReuse:q.matching.allowReuse,left:q.matching.left.map(o=>({id:o.id})),
            right:q.matching.right.map(o=>({id:o.id}))}:undefined}}))};
  }
  function index(entries,units=null){
    const seen=new Map(),items=[];
    for(const entry of entries)for(const q of entry.questionIndex||[]){
      // Match before deduplication, just like selectUnits() on loaded sources.
      // A copy outside the selection must not take ownership from a matching one.
      if(units&&!inUnits(q,units))continue;
      const prior=seen.get(q.id);
      if(prior){prior.unitKeys=[...new Set([...root.MoraContentSchema.unitKeys(prior),...root.MoraContentSchema.unitKeys(q)])].sort((a,b)=>a-b);continue;}
      const item={...q,unitKeys:q.unitKeys?.slice(),versionId:entry.versionId};
      seen.set(q.id,item);items.push(item);
    }
    return items;
  }
  function progress(entries,answers=[],units=null){
    const latest=new Map();
    for(const row of answers){
      // A skip belongs to the attempt, never to the mastery projection.
      if(!root.MoraV2Responses.hasValue(row.response?.value))continue;
      const key=row.content_version_id+'|'+row.question_id,prior=latest.get(key);
      if(!prior||Date.parse(row.answered_at)>Date.parse(prior.answered_at))latest.set(key,row);
    }
    const result={};
    for(const q of index(entries,units)){
      const row=latest.get(q.versionId+'|'+q.id);
      if(!row||!q.grading)continue;
      try{
        const mark=root.MoraV2Responses.mark(q.grading,row.response,q.versionId,row.self_assessment??null);
        if(mark.completed)result[q.id]={automatic:mark.automatic,correct:mark.correct,completed:true};
      }catch(_){/* Invalid historical responses never become answered or weak. */}
    }
    return result;
  }
  function selectQuestions(questions,progress={},mode='standard',count=20,settings={},random=Math.random){
    if(!['standard','weak','smart'].includes(mode)||!Number.isSafeInteger(count)||count<1)throw Error('INVALID_PRACTICE_SELECTION');
    let pool=questions.slice();
    if(mode==='weak')pool=pool.filter(q=>progress[q.id]?.automatic&&progress[q.id].correct===false);
    else if(mode==='standard'){
      const unseen=pool.filter(q=>!progress[q.id]?.completed);if(unseen.length)pool=unseen;
    }
    if(mode==='smart'){
      const weight=(value,fallback)=>{const n=Number(value??fallback);return Number.isFinite(n)?Math.max(0,Math.min(100,n)):fallback;};
      const ranked=pool.map(q=>{const p=progress[q.id];
        const w=!p?weight(settings.sr_weight_never,5):p.automatic&&p.correct===false?
          weight(settings.sr_weight_wrong,3):weight(settings.sr_weight_correct,0);
        return {q,w,key:w>0?-Math.log(Math.max(Number.MIN_VALUE,random()))/w:Infinity};});
      const active=ranked.filter(x=>x.w>0);
      pool=(active.length?active:ranked.map(x=>({...x,key:random()}))).sort((a,b)=>a.key-b.key).map(x=>x.q);
    }else for(let i=pool.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}
    return pool.slice(0,count);
  }
  function inUnits(question,units){
    return root.MoraContentSchema.unitKeys(question).some(unit=>units.includes(unit));
  }
  function unitGroups(entries,authored,bucket='pastUnit'){
    const selectedBuckets=Array.isArray(bucket)?bucket:bucket==='pastUnit'?['pastUnit','pastPaper']:[bucket];
    const candidates=entries.filter(e=>selectedBuckets.includes(e.bucket));
    return (authored?.units||[]).filter(u=>u.status===undefined||u.status==='published')
      .slice().sort((a,b)=>(a.sort_order||0)-(b.sort_order||0)||a.unit_key-b.unit_key)
      .map(unit=>{
        const sources=candidates.filter(e=>e.questionIndex?.some(q=>inUnits(q,[unit.unit_key])));
        const ids=new Set(sources.flatMap(e=>e.questionIndex.filter(q=>inUnits(q,[unit.unit_key])).map(q=>q.id)));
        return {id:'unit_'+unit.unit_key,unitKey:unit.unit_key,label:unit.label,
          bucket,sources,questionCount:ids.size};
      });
  }
  function count(entries){
    return new Set(entries.flatMap(e=>e.questionIndex?.map(q=>q.id)||[])).size;
  }
  function selectUnits(entry,units){
    if(!Array.isArray(units)||!units.length||units.some(u=>!Number.isSafeInteger(u)||u<1))
      throw Error('INVALID_UNIT_SELECTION');
    const questions=entry.questions.filter(q=>inUnits(q,units));
    if(!questions.length)throw Error('EMPTY_UNIT_SELECTION');
    return Object.freeze({...entry,questions:Object.freeze(questions),
      attemptQuestions:()=>structuredClone(questions)});
  }
  root.MoraPublishedMenu=Object.freeze({buckets:Object.freeze(buckets),summarize,unitGroups,count,selectUnits,index,progress,selectQuestions,inUnits});
})(typeof window!=='undefined'?window:globalThis);
