// Versioned V2 response data. This module does not persist, submit or reveal answers.
(function (root) {
  'use strict';
  const id=/^[A-Za-z0-9_-]{1,120}$/;
  const fail=()=>{throw Error('INVALID_V2_RESPONSE');};
  const validId=value=>typeof value==='string'&&id.test(value);
  const string=value=>typeof value==='string'&&value.length<=10000?value:fail();
  function capture(question,raw,contentVersionId){
    if(!validId(question?.id)||!validId(contentVersionId))fail();
    const mode=question.answer?.mode;
    if(!['single','multiple','numeric','text','matching','manual','self_mark'].includes(mode))fail();
    let value=null;
    if(raw!==null&&raw!==undefined){
      if(mode==='single'){
        const options=question.options||[];
        if(!options.some(option=>option.label===raw))fail();
        value=string(raw);
      }else if(mode==='multiple'){
        if(!Array.isArray(raw)||raw.length>100)fail();
        const allowed=new Set((question.options||[]).map(option=>option.label));
        if(raw.some(item=>!allowed.has(item))||new Set(raw).size!==raw.length)fail();
        value=raw.map(string).sort();
      }else if(mode==='numeric'||mode==='text'){
        if(!Array.isArray(raw)||raw.length>100)fail();
        value=raw.map(string);
      }else if(mode==='matching'){
        if(!Array.isArray(raw)||raw.length>100||!question.matching)fail();
        const left=new Set(question.matching.left.map(item=>item.id));
        const right=new Set(question.matching.right.map(item=>item.id));
        const usedLeft=new Set(),usedRight=new Set();
        value=raw.map(pair=>{
          if(!pair||!left.has(pair.leftId)||!right.has(pair.rightId)||usedLeft.has(pair.leftId)||
            (!question.matching.allowReuse&&usedRight.has(pair.rightId)))fail();
          usedLeft.add(pair.leftId);usedRight.add(pair.rightId);
          return {leftId:pair.leftId,rightId:pair.rightId};
        }).sort((a,b)=>a.leftId.localeCompare(b.leftId));
      }else value=string(raw);
    }
    if(new TextEncoder().encode(JSON.stringify(value)).byteLength>16384)fail();
    return Object.freeze({formatVersion:2,contentVersionId,questionId:question.id,mode,value});
  }
  function hasValue(value){
    if(Array.isArray(value))return value.some(item=>typeof item==='string'?!!item.trim():!!item);
    return !!String(value??'').trim();
  }
  function status(question,value){
    if(!hasValue(value))return 'blank';
    const {mode,matchMode,value:expected}=question.answer;
    if(mode==='matching')return value.length===question.matching?.left?.length?'complete':'partial';
    if(mode==='numeric'||mode==='text'){
      const count=matchMode==='all'&&Array.isArray(expected)?expected.length:1;
      if(!Array.isArray(value)||value.length<count||!value.slice(0,count).every(v=>
        typeof v==='string'&&v.trim()&&(mode!=='numeric'||Number.isFinite(Number(v)))))return 'partial';
    }
    return 'complete';
  }
  function mark(question,response,contentVersionId,selfAssessment=null){
    if(response?.formatVersion!==2||response.contentVersionId!==contentVersionId||
      response.questionId!==question?.id||response.mode!==question.answer?.mode)fail();
    const clean=capture(question,response.value,contentVersionId);
    const graded=root.MoraQuestionRuntime.grade(question,clean.value);
    if(graded.automatic&&selfAssessment!==null)fail();
    if(!graded.automatic&&selfAssessment!==null&&
      (!['correct','partial','incorrect'].includes(selfAssessment)||!String(clean.value||'').trim()))fail();
    const completed=status(question,clean.value)==='complete';
    return Object.freeze({response:clean,automatic:graded.automatic,correct:graded.correct,completed,selfAssessment});
  }
  function summarize(results){
    if(!Array.isArray(results))fail();
    const automatic=results.filter(item=>item.automatic);
    const manual=results.filter(item=>!item.automatic);
    if(results.some(item=>typeof item.automatic!=='boolean'||
      (item.automatic&&typeof item.correct!=='boolean')||(!item.automatic&&item.correct!==null)))fail();
    const automaticCorrect=automatic.filter(item=>item.correct).length;
    return Object.freeze({automaticCorrect,automaticTotal:automatic.length,
      automaticPercent:automatic.length?Math.round(100*automaticCorrect/automatic.length):null,
      manualTotal:manual.length,manualCompleted:manual.filter(item=>item.completed).length,
      selfAssessedCorrect:manual.filter(item=>item.selfAssessment==='correct').length,
      selfAssessedPartial:manual.filter(item=>item.selfAssessment==='partial').length,
      selfAssessedIncorrect:manual.filter(item=>item.selfAssessment==='incorrect').length});
  }
  root.MoraV2Responses=Object.freeze({capture,mark,summarize,hasValue,status});
})(typeof window!=='undefined'?window:globalThis);
