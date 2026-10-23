// Metadata-only views of verified published entries. Never creates a new bank,
// changes question identity, or turns past-paper content into target questions.
(function(root){
  'use strict';
  const buckets=['pastUnit','pastPaper','targetNormal','targetHard'];
  function summarize(entry){
    return {questionCount:entry.questions.length,
      questionIndex:entry.questions.map(q=>({id:q.id,unit:q.unit}))};
  }
  function unitGroups(entries,authored,bucket='pastUnit'){
    const candidates=entries.filter(e=>bucket==='pastUnit'
      ? ['pastUnit','pastPaper'].includes(e.bucket) : e.bucket===bucket);
    return (authored?.units||[]).filter(u=>u.status===undefined||u.status==='published')
      .slice().sort((a,b)=>(a.sort_order||0)-(b.sort_order||0)||a.unit_key-b.unit_key)
      .map(unit=>{
        const sources=candidates.filter(e=>e.questionIndex?.some(q=>q.unit===unit.unit_key));
        const ids=new Set(sources.flatMap(e=>e.questionIndex.filter(q=>q.unit===unit.unit_key).map(q=>q.id)));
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
    const selected=new Set(units),questions=entry.questions.filter(q=>selected.has(q.unit));
    if(!questions.length)throw Error('EMPTY_UNIT_SELECTION');
    return Object.freeze({...entry,questions:Object.freeze(questions),
      attemptQuestions:()=>structuredClone(questions)});
  }
  root.MoraPublishedMenu=Object.freeze({buckets:Object.freeze(buckets),summarize,unitGroups,count,selectUnits});
})(typeof window!=='undefined'?window:globalThis);
