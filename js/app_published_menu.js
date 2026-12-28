// Metadata-only views of verified published entries. Never creates a new bank,
// changes question identity, or turns past-paper content into target questions.
(function(root){
  'use strict';
  const buckets=['pastUnit','pastPaper','targetNormal','targetHard'];
  function summarize(entry){
    const bucketHard=entry?.scope?.bucket==='targetHard'||entry?.bucket==='targetHard';
    return {questionCount:entry.questions.length,
      questionIndex:entry.questions.map(q=>({id:q.id,unit:q.unit,unitKeys:q.unitKeys?.slice(),
        hard:Boolean(q.hard===true||q.difficulty==='hard'||bucketHard),
        // Only grading metadata is retained; no question prose, blocks or images.
        grading:{id:q.id,type:q.type,body:[],answer:structuredClone(q.answer),
          options:q.options?.map(o=>({label:o.label})),matching:q.matching?{
            allowReuse:q.matching.allowReuse,left:q.matching.left.map(o=>({id:o.id})),
            right:q.matching.right.map(o=>({id:o.id}))}:undefined}}))};
  }
  function isHardQuestion(question,overrides=null){
    if(question&&overrides&&typeof overrides.has==='function'&&overrides.has(question.id))return Boolean(overrides.get(question.id));
    return Boolean(question?.hard===true||question?.difficulty==='hard');
  }
  function matchesDifficulty(question,difficulty='all',overrides=null){
    if(!difficulty||difficulty==='all')return true;
    const hard=isHardQuestion(question,overrides);
    return difficulty==='hard'?hard:!hard;
  }
  function index(entries,units=null,difficulty='all',overrides=null){
    const seen=new Map(),items=[];
    for(const entry of entries)for(const q of entry.questionIndex||[]){
      // Match before deduplication, just like selectUnits() on loaded sources.
      // A copy outside the selection must not take ownership from a matching one.
      if(units&&!inUnits(q,units))continue;
      const baseHard=Boolean(q.hard===true||entry.bucket==='targetHard');
      const withHard=baseHard===Boolean(q.hard)?q:{...q,hard:baseHard};
      if(!matchesDifficulty(withHard,difficulty,overrides))continue;
      const prior=seen.get(q.id);
      if(prior){prior.unitKeys=[...new Set([...root.MoraContentSchema.unitKeys(prior),...root.MoraContentSchema.unitKeys(q)])].sort((a,b)=>a-b);continue;}
      const item={...withHard,unitKeys:q.unitKeys?.slice(),versionId:entry.versionId};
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
  function unitGroups(entries,authored,bucket='pastUnit',difficulty='all',overrides=null){
    const selectedBuckets=Array.isArray(bucket)?bucket:bucket==='pastUnit'?['pastUnit','pastPaper']:[bucket];
    const candidates=entries.filter(e=>selectedBuckets.includes(e.bucket));
    return (authored?.units||[]).filter(u=>u.status===undefined||u.status==='published')
      .slice().sort((a,b)=>(a.sort_order||0)-(b.sort_order||0)||a.unit_key-b.unit_key)
      .map(unit=>{
        const matches=e=>(e.questionIndex||[]).filter(q=>inUnits(q,[unit.unit_key])&&
          matchesDifficulty(e.bucket==='targetHard'&&!q.hard?{...q,hard:true}:q,difficulty,overrides));
        const sources=candidates.filter(e=>matches(e).length>0);
        const ids=new Set(sources.flatMap(e=>matches(e).map(q=>q.id)));
        return {id:'unit_'+unit.unit_key,unitKey:unit.unit_key,label:unit.label,
          bucket,sources,questionCount:ids.size};
      });
  }
  function count(entries,difficulty='all',overrides=null){
    return new Set(entries.flatMap(e=>(e.questionIndex||[])
      .filter(q=>matchesDifficulty(e.bucket==='targetHard'&&!q.hard?{...q,hard:true}:q,difficulty,overrides))
      .map(q=>q.id))).size;
  }
  function selectUnits(entry,units){
    if(!Array.isArray(units)||!units.length||units.some(u=>!Number.isSafeInteger(u)||u<1))
      throw Error('INVALID_UNIT_SELECTION');
    const questions=entry.questions.filter(q=>inUnits(q,units));
    if(!questions.length)throw Error('EMPTY_UNIT_SELECTION');
    return Object.freeze({...entry,questions:Object.freeze(questions),
      attemptQuestions:()=>structuredClone(questions)});
  }
  root.MoraPublishedMenu=Object.freeze({buckets:Object.freeze(buckets),summarize,unitGroups,count,selectUnits,index,progress,selectQuestions,inUnits,isHardQuestion,matchesDifficulty});
})(typeof window!=='undefined'?window:globalThis);
