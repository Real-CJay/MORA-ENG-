// Shared classic-script/Edge validation for Studio's private V2 authoring surface.
// Schema validity is deliberately NOT live-quiz compatibility.
(function (root) {
  'use strict';
  const object = x => x !== null && typeof x === 'object' && !Array.isArray(x);
  const id = x => typeof x === 'string' && /^[A-Za-z0-9_-]{1,120}$/.test(x) && !['__proto__','constructor','prototype'].includes(x);
  const text = x => typeof x === 'string' && x.trim().length > 0;
  const number = x => typeof x === 'number' && Number.isFinite(x);
  const types = ['mcq','multi_select','numeric','short_answer','structured','written','code_output','matching','image_based'];
  const buckets = ['pastUnit','pastPaper','targetNormal','targetHard'];
  const tutorCategories = Object.freeze(['standard','reasoning','diagram']);
  const tutorCategoryRule = 'Set tutorCategory to standard for routine help, reasoning for multi-step calculations, proofs or code reasoning, or diagram when interpreting a visual is essential. Use only these category IDs.';
  const hintLimit = 500;
  const hintRule = 'Include hints as exactly two short strings on every new question: Hint 1 gives a small starting nudge; Hint 2 gives a more useful next step without revealing the final answer. Each hint must be nonempty and at most 500 characters. Preserve supported inline math syntax. Do not invent facts missing from the source.';
  const assert = (ok, code) => { if (!ok) throw Error(code); };
  function keys(x, required, optional = []) {
    return object(x) && required.every(k => Object.hasOwn(x,k)) && Object.keys(x).every(k => required.includes(k) || optional.includes(k));
  }
  function parse(text) {
    let i=0;
    const bad=()=>{throw Error('INVALID_JSON');};
    const space=()=>{while(i<text.length && /[\t\r\n ]/.test(text[i]))i++;};
    function string(){const start=i++;while(i<text.length){const c=text[i++];if(c==='\\'){i++;continue;}if(c==='"')return JSON.parse(text.slice(start,i));}bad();}
    function value(depth){
      if(depth>32)bad();space();if(text[i]==='"')return string();
      if(text[i]==='{'){i++;space();const out=Object.create(null);if(text[i]==='}'){i++;return out;}
        while(i<text.length){space();if(text[i]!=='"')bad();const key=string();if(Object.hasOwn(out,key))bad();space();if(text[i++]!==':')bad();out[key]=value(depth+1);space();if(text[i]==='}'){i++;return out;}if(text[i++]!==',')bad();}bad();}
      if(text[i]==='['){i++;space();const out=[];if(text[i]===']'){i++;return out;}while(i<text.length){out.push(value(depth+1));space();if(text[i]===']'){i++;return out;}if(text[i++]!==',')bad();}bad();}
      const m=/^(?:true|false|null|-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?)/.exec(text.slice(i));if(!m)bad();i+=m[0].length;const out=JSON.parse(m[0]);if(typeof out==='number'&&!Number.isFinite(out))bad();return out;
    }
    const out=value(0);space();if(i!==text.length)bad();return out;
  }
  function blocks(value, images, required = false) {
    assert(Array.isArray(value) && (!required || value.length > 0), 'INVALID_BLOCKS');
    for (const b of value) {
      assert(object(b),'INVALID_BLOCK');
      if (b.type==='text') assert(keys(b,['type','value']) && text(b.value),'INVALID_TEXT_BLOCK');
      else if(b.type==='math') assert(keys(b,['type','latex'],['display']) && text(b.latex) && (b.display===undefined||typeof b.display==='boolean'),'INVALID_MATH_BLOCK');
      else if(b.type==='code') assert(keys(b,['type','value'],['language']) && text(b.value) && (b.language===undefined||typeof b.language==='string'),'INVALID_CODE_BLOCK');
      else if(b.type==='image') assert(keys(b,['type','assetId']) && id(b.assetId) && Object.hasOwn(images,b.assetId),'INVALID_IMAGE_REFERENCE');
      else if(b.type==='table') assert(keys(b,['type','rows'],['header']) && Array.isArray(b.rows) && b.rows.length>0 && b.rows.every(r=>Array.isArray(r)&&r.length>0&&r.every(c=>typeof c==='string')) && (b.header===undefined||typeof b.header==='boolean'),'INVALID_TABLE_BLOCK');
      else if(b.type==='playground') assert(keys(b,['type','kind'],['config','caption']) && id(b.kind) && (b.config===undefined||(object(b.config)&&Object.keys(b.config).length<=40&&(!Object.hasOwn(b.config,'reveal')||b.config.reveal==='setup-only'||b.config.reveal==='explore'))) && (b.caption===undefined||(typeof b.caption==='string'&&b.caption.length<=300)),'INVALID_PLAYGROUND_BLOCK');
      else throw Error('INVALID_BLOCK_TYPE');
    }
  }
  function refs(value,images) {
    assert(Array.isArray(value) && new Set(value).size===value.length && value.every(a=>id(a)&&Object.hasOwn(images,a)),'INVALID_IMAGE_REFERENCE');
  }
  function matchingItems(matching, images) {
    assert(keys(matching,['left','right'],['allowReuse']) && Array.isArray(matching.left) && Array.isArray(matching.right)
      && matching.left.length>0 && matching.right.length>0 && matching.left.length<=100 && matching.right.length<=100
      && (matching.allowReuse===undefined || typeof matching.allowReuse==='boolean'),'INVALID_MATCHING');
    const seen=new Set();
    for(const item of [...matching.left,...matching.right]){
      assert(keys(item,['id','body']) && id(item.id) && !seen.has(item.id),'INVALID_MATCHING_ITEM');
      seen.add(item.id);blocks(item.body,images,true);
    }
  }
  function validateResponseSize(answer) {
    const {mode,value,matchMode}=answer;
    if(mode==='manual'||mode==='self_mark')return;
    const fits=raw=>(!Array.isArray(raw)||raw.length<=100)&&
      (Array.isArray(raw)?raw:[raw]).every(item=>typeof item!=='string'||item.length<=10000)&&
      new TextEncoder().encode(JSON.stringify(raw)).byteLength<=16384;
    if(mode==='text'||mode==='numeric'){
      const values=(Array.isArray(value)?value:[value]).map(String);
      assert(matchMode==='all'?fits(values):values.some(item=>fits([item])),'ANSWER_EXCEEDS_RESPONSE_LIMIT');
    }else assert(fits(value),'ANSWER_EXCEEDS_RESPONSE_LIMIT');
  }
  function answer(a, labels, type, matching) {
    assert(keys(a,['mode','value'],['matchMode','orderedMatch','extraAllowed','tolerance','toleranceType']),'INVALID_ANSWER');
    assert(['single','multiple','numeric','text','self_mark','manual','matching'].includes(a.mode),'INVALID_ANSWER_MODE');
    if(type==='mcq')assert(a.mode==='single','INVALID_ANSWER_MODE');
    if(type==='multi_select')assert(a.mode==='multiple','INVALID_ANSWER_MODE');
    if(type==='numeric')assert(a.mode==='numeric','INVALID_ANSWER_MODE');
    if(matching)assert(type==='matching'&&a.mode==='matching','INVALID_ANSWER_MODE');
    if(a.mode==='matching')assert(type==='matching'&&matching,'INVALID_ANSWER_MODE');
    if(a.matchMode!==undefined)assert(['any','all'].includes(a.matchMode)&&['numeric','text','multiple'].includes(a.mode),'INVALID_MATCH_MODE');
    for(const k of ['orderedMatch','extraAllowed']) if(a[k]!==undefined)assert(typeof a[k]==='boolean','INVALID_ANSWER');
    if(a.orderedMatch!==undefined||a.extraAllowed!==undefined)assert(a.matchMode==='all','INVALID_MATCH_MODE');
    if(a.tolerance!==undefined)assert(a.mode==='numeric'&&number(a.tolerance)&&a.tolerance>=0,'INVALID_TOLERANCE');
    if(a.toleranceType!==undefined)assert(a.mode==='numeric'&&['absolute','relative'].includes(a.toleranceType),'INVALID_TOLERANCE');
    if(a.mode==='single')assert(typeof a.value==='string'&&labels.includes(a.value),'INVALID_ANSWER_VALUE');
    if(a.mode==='multiple')assert(Array.isArray(a.value)&&a.value.length>0&&new Set(a.value).size===a.value.length&&a.value.every(x=>labels.includes(x)),'INVALID_ANSWER_VALUE');
    if(['numeric','text'].includes(a.mode)) {
      const values=Array.isArray(a.value)?a.value:[a.value];
      assert(values.length>0&&values.every(a.mode==='numeric'?number:text),'INVALID_ANSWER_VALUE');
      assert(values.length<2||a.matchMode!==undefined,'INVALID_MATCH_MODE');
    }
    if(['manual','self_mark'].includes(a.mode))assert(a.value===null,'INVALID_ANSWER_VALUE');
    if(a.mode==='matching'){
      const leftIds=new Set(matching.left.map(item=>item.id)),rightIds=new Set(matching.right.map(item=>item.id));
      assert(Array.isArray(a.value)&&a.value.length===leftIds.size,'INVALID_MATCHING_ANSWER');
      const pairedLeft=new Set(),pairedRight=new Set();
      for(const pair of a.value){
        assert(keys(pair,['leftId','rightId'])&&leftIds.has(pair.leftId)&&rightIds.has(pair.rightId)
          &&!pairedLeft.has(pair.leftId),'INVALID_MATCHING_ANSWER');
        pairedLeft.add(pair.leftId);pairedRight.add(pair.rightId);
      }
      assert(pairedLeft.size===leftIds.size&&(matching.allowReuse||pairedRight.size===a.value.length),'INVALID_MATCHING_ANSWER');
    }
  }
  // Membership is metadata, not a second question or a scored identity.
  // Older packs keep their single primary unit without any conversion.
  function unitKeys(question) {
    if(question.unitKeys===undefined)return [question.unit];
    const units=question.unitKeys;
    assert(Array.isArray(units)&&units.length>0&&units.length<=100
      &&units.every(u=>Number.isSafeInteger(u)&&u>0)
      &&new Set(units).size===units.length&&units.includes(question.unit),'INVALID_UNIT_KEYS');
    return units.slice();
  }
  // Authoring may contain unitKeys; delivered packs use the older question shape.
  // The separately hashed manifest carries only these optional topic references.
  function deliveryPack(pack) {
    validate(pack);
    const questionUnits=Object.create(null);
    const questionTutorCategories=Object.create(null);
    const questionHints=Object.create(null);
    const questions=pack.questions.map(q=>{
      if(Object.hasOwn(q,'unitKeys'))questionUnits[q.id]=unitKeys(q);
      if(Object.hasOwn(q,'tutorCategory'))questionTutorCategories[q.id]=q.tutorCategory;
      if(Object.hasOwn(q,'hints'))questionHints[q.id]=q.hints.slice();
      const {unitKeys:unusedUnits,tutorCategory:unusedCategory,hints:unusedHints,...delivered}=q;
      return delivered;
    });
    return {pack:{...pack,questions},questionUnits,questionTutorCategories,questionHints};
  }
  function validHints(hints) {
    return Array.isArray(hints)&&hints.length===2&&hints.every(value=>text(value)&&value.length<=hintLimit);
  }
  function validateQuestionHints(questions,metadata) {
    assert(questions.every(q=>!Object.hasOwn(q,'hints')),'QUESTION_HINTS_IN_DELIVERY_PACK');
    if(metadata===undefined)return;
    assert(object(metadata)&&Object.keys(metadata).length<=5000,'INVALID_QUESTION_HINTS');
    const questionIds=new Set(questions.filter(q=>q.body!==undefined).map(q=>q.id));
    for(const [key,hints] of Object.entries(metadata))
      assert(id(key)&&questionIds.has(key)&&validHints(hints),'INVALID_QUESTION_HINTS');
  }
  function validateTutorCategories(questions,metadata) {
    assert(questions.every(q=>!Object.hasOwn(q,'tutorCategory')),'TUTOR_CATEGORY_IN_DELIVERY_PACK');
    if(metadata===undefined)return;
    assert(object(metadata)&&Object.keys(metadata).length<=5000,'INVALID_TUTOR_CATEGORIES');
    const questionIds=new Set(questions.filter(q=>q.body!==undefined).map(q=>q.id));
    for(const [key,category] of Object.entries(metadata))
      assert(id(key)&&questionIds.has(key)&&tutorCategories.includes(category),'INVALID_TUTOR_CATEGORY');
  }
  function deriveTutorCategory(question,bucket,hasImage) {
    if(hasImage)return 'diagram';
    if(bucket==='targetHard'||question.hard===true||
      ['numeric','structured','written','code_output'].includes(question.type)||
      question.body?.some?.(block=>block?.type==='code'))return 'reasoning';
    return 'standard';
  }
  function tutorDiagramIds(question,stimulus,legacyImage) {
    const result=new Set();
    const scan=blocks=>{for(const block of blocks||[])if(block.type==='image')result.add(block.assetId);};
    scan(question.body);
    scan(stimulus?.body);
    for(const option of question.options||[])scan(option.body);
    for(const side of ['left','right'])for(const item of question.matching?.[side]||[])scan(item.body);
    for(const id of [...(question.images||[]),...(stimulus?.images||[])])result.add(id);
    if(legacyImage)result.add(legacyImage);
    return [...result];
  }
  function applyUnitMetadata(questions,metadata,allowUnmatched=false) {
    if(metadata===undefined)return questions;
    assert(object(metadata)&&Object.keys(metadata).length<=5000,'INVALID_QUESTION_UNITS');
    const byId=new Map(questions.map(q=>[q.id,q]));
    for(const [key,units] of Object.entries(metadata)){
      assert(id(key),'INVALID_QUESTION_UNITS');
      // Validate every row, including another pack's rows during private preview.
      unitKeys({unit:Array.isArray(units)?units[0]:null,unitKeys:units});
      const q=byId.get(key);
      assert(q||allowUnmatched,'INVALID_QUESTION_UNITS');
      if(q){
        assert(q.body!==undefined&&!Object.hasOwn(q,'unitKeys'),'INVALID_QUESTION_UNITS');
        unitKeys({...q,unitKeys:units});
      }
    }
    return questions.map(q=>Object.hasOwn(metadata,q.id)?{...q,unitKeys:metadata[q.id].slice()}:q);
  }
  function validate(pack) {
    assert(keys(pack,['schemaVersion','subject','bucket','questions'],['stimuli','images'])&&pack.schemaVersion===2&&id(pack.subject)&&buckets.includes(pack.bucket)&&Array.isArray(pack.questions)&&pack.questions.length>0&&pack.questions.length<=500,'INVALID_PACK');
    const images=pack.images||{}, stimuli=pack.stimuli||{};
    assert(object(images)&&object(stimuli),'INVALID_REGISTRY');
    for(const [key,a] of Object.entries(images)) {
      assert(id(key)&&keys(a,['src'],['alt','sourcePage','caption'])&&text(a.src)&&typeof(a.alt??'')==='string'&&(a.caption===undefined||typeof a.caption==='string')&&(a.sourcePage===undefined||(Number.isInteger(a.sourcePage)&&a.sourcePage>0)),'INVALID_IMAGE_REGISTRY');
      // Source paths are authoring hints, never fetch targets. Preview resolves only verified assets.
      assert(!/^(?:[a-z]+:|\/\/)|\.\.|[<>\\]/i.test(a.src),'INVALID_IMAGE_SOURCE');
    }
    for(const [key,s] of Object.entries(stimuli)) {
      assert(id(key)&&keys(s,[],['body','title','images'])&&(s.title===undefined||typeof s.title==='string'),'INVALID_STIMULUS');
      if(s.images!==undefined)refs(s.images,images);blocks(s.body||[],images,!s.images?.length);
    }
    const seen=new Set();
    for(const q of pack.questions) {
      assert(keys(q,['id','type','body','answer','unit'],['unitKeys','subject','year','hard','options','matching','explanation','stimulusId','images','source','topic','status','tutorCategory','hints'])&&id(q.id)&&!seen.has(q.id),'INVALID_QUESTION_FIELDS');seen.add(q.id);
      assert(!Object.hasOwn(q,'tutorCategory')||tutorCategories.includes(q.tutorCategory),'INVALID_TUTOR_CATEGORY');
      assert(!Object.hasOwn(q,'hints')||validHints(q.hints),'INVALID_QUESTION_HINTS');
      assert(types.includes(q.type)&&Number.isInteger(q.unit)&&q.unit>0&&(q.subject===undefined||q.subject===pack.subject),'INVALID_QUESTION_METADATA');
      unitKeys(q);
      if(q.year!==undefined)assert(text(q.year)&&q.year.length<=120,'INVALID_PAPER');
      if(pack.bucket==='pastPaper')assert(text(q.year),'INVALID_PAPER');
      if(q.hard!==undefined)assert(typeof q.hard==='boolean'&&q.hard===(pack.bucket==='targetHard'),'INVALID_DIFFICULTY');
      if(q.stimulusId!==undefined)assert(id(q.stimulusId)&&Object.hasOwn(stimuli,q.stimulusId),'INVALID_STIMULUS_REFERENCE');
      blocks(q.body,images,!q.stimulusId);blocks(q.explanation||[],images);
      if(q.images!==undefined)refs(q.images,images);
      if(q.status!==undefined)assert(['draft','published'].includes(q.status),'INVALID_QUESTION_STATUS');
      if(q.options!==undefined)assert(Array.isArray(q.options),'INVALID_OPTIONS');
      if(q.matching!==undefined)matchingItems(q.matching,images);
      const options=q.options||[],labels=[];
      if(['mcq','multi_select'].includes(q.type))assert(options.length>=2,'INVALID_OPTIONS');
      for(const o of options){assert(keys(o,['label','body'])&&text(o.label)&&!labels.includes(o.label),'INVALID_OPTIONS');labels.push(o.label);blocks(o.body,images,true);}
      answer(q.answer,labels,q.type,q.matching);
      validateResponseSize(q.answer);
    }
    return pack;
  }
  function requiredAssets(pack) {
    const found=new Set();
    const scan=b=>{for(const x of b||[])if(x.type==='image')found.add(x.assetId);};
    const scanStimulus=s=>{if(!s)return;scan(s.body);for(const a of s.images||[])found.add(a);};
    for(const q of pack.questions){scanStimulus(pack.stimuli?.[q.stimulusId]);scan(q.body);for(const o of q.options||[])scan(o.body);for(const side of ['left','right'])for(const item of q.matching?.[side]||[])scan(item.body);for(const a of q.images||[])found.add(a);scan(q.explanation);}
    for(const s of Object.values(pack.stimuli||{}))scanStimulus(s);
    return [...found];
  }
  function questionOrder(q) {
    const source=q.source;
    const explicit=source?.order;
    assert(explicit===undefined||(Number.isSafeInteger(explicit)&&explicit>0),'INVALID_SOURCE_ORDER');
    const printed=String(source?.qno??'').trim();
    const printedNumber=/^0*[1-9][0-9]*$/.test(printed)?Number(printed):null;
    const idMatch=/_Q([0-9]+)$/i.exec(q.id);
    const idNumber=idMatch?Number(idMatch[1]):null;
    if(explicit===undefined)for(const value of [printedNumber,idNumber])if(value!==null&&!Number.isSafeInteger(value))throw Error('INVALID_SOURCE_ORDER');
    // An explicit whole-paper position is the author's correction. Printed
    // labels and immutable legacy IDs need not equal that position.
    if(explicit===undefined&&printedNumber!==null&&idNumber!==null&&printedNumber!==idNumber)throw Error('SOURCE_ORDER_CONFLICT');
    const order=explicit??printedNumber??idNumber;
    assert(Number.isSafeInteger(order)&&order>0,'SOURCE_ORDER_REQUIRED');
    return order;
  }
  function orderPack(pack) {
    validate(pack);
    const seen=new Set(),questions=[...pack.questions].sort((a,b)=>questionOrder(a)-questionOrder(b));
    for(const q of questions){const order=questionOrder(q);assert(!seen.has(order),'DUPLICATE_SOURCE_ORDER');seen.add(order);}
    return {...pack,questions};
  }
  function merge(packs) {
    assert(packs.length>0,'EMPTY_MERGE');
    const out={schemaVersion:2,subject:packs[0].subject,bucket:packs[0].bucket,stimuli:Object.create(null),images:Object.create(null),questions:[]},seen=new Set();
    for(const p of packs){validate(p);assert(p.subject===out.subject&&p.bucket===out.bucket,'CHUNK_DESTINATION_MISMATCH');
      for(const field of ['stimuli','images'])for(const [key,value] of Object.entries(p[field]||{})){
        assert(!Object.hasOwn(out[field],key)||JSON.stringify(out[field][key])===JSON.stringify(value),'REGISTRY_CONFLICT');out[field][key]=value;
      }
      for(const q of p.questions){assert(!seen.has(q.id),'DUPLICATE_QUESTION_ID');seen.add(q.id);out.questions.push(q);}
    }
    assert(out.questions.length<=5000,'VERSION_LIMIT');
    // Each uploaded pack is validated above. The assembled version can be
    // larger than the single-pack limit, so do not revalidate it as one pack.
    out.questions.sort((a,b)=>questionOrder(a)-questionOrder(b));
    const positions=new Set();
    for(const q of out.questions){const position=questionOrder(q);assert(!positions.has(position),'DUPLICATE_SOURCE_ORDER');positions.add(position);}
    return out;
  }
  // Includes scored figure bytes and shared stimulus, excludes explanation-only edits.
  function scoredIdentity(q,pack,assets) {
    const needed=new Set(q.images||[]),scan=bs=>{for(const b of bs||[])if(b.type==='image')needed.add(b.assetId);};
    scan(q.body);for(const o of q.options||[])scan(o.body);
    for(const side of ['left','right'])for(const item of q.matching?.[side]||[])scan(item.body);
    const stimulus=q.stimulusId?pack.stimuli[q.stimulusId]:null;
    if(stimulus){scan(stimulus.body);for(const a of stimulus.images||[])needed.add(a);}
    return [q.body,q.options||[],q.matching||null,q.answer,stimulus,[...needed].sort().map(a=>[a,assets.get(a)?.sha256])];
  }
  const api={parse,validate,merge,orderPack,questionOrder,unitKeys,deliveryPack,applyUnitMetadata,requiredAssets,scoredIdentity,
    tutorCategories,tutorCategoryRule,validateTutorCategories,deriveTutorCategory,tutorDiagramIds,
    hintLimit,hintRule,validateQuestionHints};
  root.MoraContentSchema=api;
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(globalThis);
