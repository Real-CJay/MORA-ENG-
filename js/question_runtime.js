// Shared, side-effect-free answer identity and marking for bundled and V2 questions.
// Persistence is deliberately outside this runtime.
(function (root) {
  'use strict';

  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const values = value => Array.isArray(value) ? value : [value];
  const cleanText = value => String(value ?? '').trim().toLowerCase();
  const finite = value => {
    if (typeof value === 'number') return Number.isFinite(value) ? value : null;
    if (typeof value !== 'string' || !value.trim()) return null;
    const parsed = Number(value.trim());
    return Number.isFinite(parsed) ? parsed : null;
  };

  function adaptBundled(question) {
    if (Array.isArray(question?.body) && question?.answer?.mode) return question;
    if (!question || !Array.isArray(question.opts) || !Number.isInteger(question.ans)) throw Error('INVALID_BUNDLED_QUESTION');
    const optionIds = question.opts.map((_, index) => String(question.optionOrder?.[index] ?? index));
    const body = Array.isArray(question.body) ? [...question.body] : [{type:'text',value:String(question.text ?? '')}];
    if (question.context) body.unshift({type:'text',value:String(question.context)});
    if (question.img) body.push({type:'image',src:String(question.img),alt:String(question.imgAlt ?? '')});
    return {
      id: question.id,
      type: 'mcq',
      body,
      options: question.opts.map((option,index) => ({
        id: optionIds[index],
        label: letters[index] || String(index+1),
        body: [{type:'text',value:String(option)}]
      })),
      answer: {mode:'single',value:optionIds[question.ans]},
      explanation: question.exp ? [{type:'text',value:String(question.exp)}] : []
    };
  }

  function equalNumber(actual, expected, answer) {
    const a=finite(actual), b=finite(expected), tolerance=answer.tolerance ?? 0;
    if (a===null || b===null || typeof tolerance!=='number' || !Number.isFinite(tolerance) || tolerance<0) return false;
    const delta=Math.abs(a-b);
    if(tolerance===0) return delta===0;
    const absolute=answer.toleranceType==='absolute'||b===0;
    const limit=absolute?tolerance:Math.abs(b)*tolerance;
    // Only redo comparisons at a rounding boundary. Compare the represented
    // decimal values exactly instead of expanding the accepted range.
    if(Number.isFinite(delta)&&Number.isFinite(limit)&&
       Math.abs(delta-limit)>4*Number.EPSILON*Math.max(Math.abs(a),Math.abs(b),limit))
      return delta<limit;
    const decimal=n=>{
      const [mantissa,power='0']=String(n).split('e');
      return [BigInt(mantissa.replace('.','')),Number(power)-(mantissa.split('.')[1]?.length||0)];
    };
    const [x,px]=decimal(a),[y,py]=decimal(b),[t,pt]=decimal(tolerance);
    const pl=absolute?pt:py+pt, base=Math.min(px,py,pl);
    const scale=p=>10n**BigInt(p-base);
    const d=x*scale(px)-y*scale(py);
    return (d<0n?-d:d)<=(absolute?t:(y<0n?-y:y)*t)*scale(pl);
  }

  function equalAll(required, selected, same, ordered, extraAllowed) {
    if (!extraAllowed && required.length!==selected.length) return false;
    if (selected.length<required.length) return false;
    if (ordered) {
      let next=0;
      for(const item of required){
        while(next<selected.length && !same(selected[next],item))next++;
        if(next===selected.length)return false;
        next++;
      }
      return true;
    }
    // Maximum bipartite matching avoids factorial work on ambiguous numeric
    // tolerances or repeated values, including adversarial server submissions.
    const matched=new Map();
    const visit=(index,seen)=>{
      for(let i=0;i<selected.length;i++){
        if(seen.has(i)||!same(selected[i],required[index]))continue;
        seen.add(i);
        if(!matched.has(i)||visit(matched.get(i),seen)){matched.set(i,index);return true;}
      }
      return false;
    };
    return required.every((_,index)=>visit(index,new Set()));
  }

  function grade(question, response) {
    const q=adaptBundled(question), answer=q.answer || {}, mode=answer.mode;
    if(mode==='manual'||mode==='self_mark')return {automatic:false,correct:null};
    if(mode==='single')return {automatic:true,correct:response!==null && response!==undefined && String(response)===String(answer.value)};
    if(mode==='multiple'){
      const actual=Array.isArray(response)?response.map(String):[], expected=Array.isArray(answer.value)?answer.value.map(String):[];
      const selected=new Set(actual), required=new Set(expected);
      return {automatic:true,correct:actual.length===selected.size && selected.size===required.size && [...required].every(id=>selected.has(id))};
    }
    if(mode==='numeric'||mode==='text'){
      const actual=values(response).filter(value=>value!==null && String(value).trim()!=='');
      const required=values(answer.value);
      const same=mode==='numeric'?(a,b)=>equalNumber(a,b,answer)
        :q.type==='code_output'?(a,b)=>String(a).trim()===String(b).trim()
        :(a,b)=>cleanText(a)===cleanText(b);
      const correct=answer.matchMode==='all'
        ? equalAll(required,actual,same,Boolean(answer.orderedMatch),Boolean(answer.extraAllowed))
        : actual.length>0 && required.some(item=>same(actual[0],item));
      return {automatic:true,correct};
    }
    if(mode==='matching'){
      const required=Array.isArray(answer.value)?answer.value:[];
      const actual=Array.isArray(response)?response:[];
      const byLeft=new Map();
      for(const pair of actual){
        if(!pair || typeof pair.leftId!=='string' || typeof pair.rightId!=='string' || byLeft.has(pair.leftId))return {automatic:true,correct:false};
        byLeft.set(pair.leftId,pair.rightId);
      }
      const expected=new Map(required.map(pair=>[pair.leftId,pair.rightId]));
      return {automatic:true,correct:byLeft.size===expected.size && [...expected].every(([left,right])=>byLeft.get(left)===right)};
    }
    throw Error('UNSUPPORTED_ANSWER_MODE');
  }

  root.MoraQuestionRuntime=Object.freeze({adaptBundled,grade,equalNumber});
})(typeof window!=='undefined'?window:globalThis);
