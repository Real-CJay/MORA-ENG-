const {test}=require('node:test'),assert=require('node:assert/strict');
const schema=require('../js/content_schema.js');
const {packageFiles}=require('./content-upload-fixture.cjs');
test('existing synthetic V2 schema variants remain supported for private preview',()=>{
  schema.validate(require('../examples/synthetic/preview.json'));
});
function pack(){return {schemaVersion:2,subject:'math',bucket:'pastUnit',stimuli:{},images:{},questions:[{id:'math_Q001',source:{order:1,qno:'1'},type:'mcq',unit:1,body:[{type:'text',value:'Choose two.'}],options:[{label:'a',body:[{type:'text',value:'One'}]},{label:'b',body:[{type:'text',value:'Two'}]}],answer:{mode:'single',value:'b'},explanation:[]}]};}

test('two authored hints are optional for legacy questions, strict when present, and outside scored identity',()=>{
  const p=pack(),q=p.questions[0],before=JSON.stringify(schema.scoredIdentity(q,p,new Map()));
  schema.validate(p);
  q.hints=['Consider the units first.','Compare the two values after converting to the same unit.'];
  schema.validate(p);
  assert.equal(JSON.stringify(schema.scoredIdentity(q,p,new Map())),before);
  const delivered=schema.deliveryPack(p);
  assert.equal(Object.hasOwn(delivered.pack.questions[0],'hints'),false);
  assert.deepEqual({...delivered.questionHints},{math_Q001:q.hints});
  schema.validateQuestionHints(delivered.pack.questions,delivered.questionHints);
  assert.throws(()=>schema.validateQuestionHints(p.questions,delivered.questionHints),/QUESTION_HINTS_IN_DELIVERY_PACK/);
  for(const hints of [[],['one'],['one','two','three'],['','two'],['one','  '],[1,'two'],['a'.repeat(501),'two']]){
    q.hints=hints;assert.throws(()=>schema.validate(p),/INVALID_QUESTION_HINTS/);
  }
  for(const metadata of [null,[],{unknown:['one','two']},{math_Q001:['one']},JSON.parse('{"__proto__":["one","two"]}')])
    assert.throws(()=>schema.validateQuestionHints(delivered.pack.questions,metadata),/INVALID_QUESTION_HINTS/);
});

test('optional unit membership is strict, nonmutating and does not change scoring identity',()=>{
  const p=pack(),q=p.questions[0],before=JSON.stringify(schema.scoredIdentity(q,p,new Map()));
  assert.deepEqual(schema.unitKeys(q),[1]);
  q.unitKeys=[2,1];schema.validate(p);
  const keys=schema.unitKeys(q);keys.push(3);assert.deepEqual(q.unitKeys,[2,1]);
  assert.equal(JSON.stringify(schema.scoredIdentity(q,p,new Map())),before);
  for(const invalid of [null,[],1,'1',[1,1],[2],[1,0],[1,-1],[1,'2'],[1,true],[1,1.5],
    [1,Number.MAX_SAFE_INTEGER+1],Array.from({length:101},(_,i)=>i+1)]){
    q.unitKeys=invalid;assert.throws(()=>schema.validate(p),/INVALID_UNIT_KEYS/);
  }
  delete q.unitKeys;schema.validate(p);
});
test('private V2 rejects empty answers, missing stimuli, duplicates and malformed blocks',()=>{
  schema.validate(pack());
  for(const mutate of [p=>p.questions[0].answer={},p=>p.questions[0].body=[],p=>p.questions[0].stimulusId='missing',p=>p.questions[0].answer.value='c',p=>p.questions[0].options[0].body=[{type:'image',assetId:'missing'}],p=>p.questions[0].body=[{type:'html',value:'<img>'}]]){const p=pack();mutate(p);assert.throws(()=>schema.validate(p));}
  for(const json of ['{"a":1,"a":2}','{"a":1,"\\u0061":2}','[1,]','1e999'])assert.throws(()=>schema.parse(json));
});

test('delivery moves membership to manifest metadata and restores it without changing identities',()=>{
  const authoring=pack();authoring.questions[0].unitKeys=[1,2];
  const before=JSON.stringify(authoring),delivered=schema.deliveryPack(authoring);
  assert.equal(Object.hasOwn(delivered.pack.questions[0],'unitKeys'),false);
  assert.deepEqual({...delivered.questionUnits},{math_Q001:[1,2]});
  const restored=schema.applyUnitMetadata(delivered.pack.questions,delivered.questionUnits);
  assert.deepEqual(restored,authoring.questions);
  restored[0].unitKeys.push(3);
  assert.equal(JSON.stringify(authoring),before);assert.deepEqual(delivered.questionUnits.math_Q001,[1,2]);
  assert.deepEqual(schema.scoredIdentity(authoring.questions[0],authoring,new Map()),schema.scoredIdentity(delivered.pack.questions[0],delivered.pack,new Map()));
});

test('manifest unit metadata rejects unknown IDs, invalid memberships and ambiguous inline metadata',()=>{
  const p=pack(),q=p.questions[0];
  for(const metadata of [null,[],{unknown:[1]},JSON.parse('{"__proto__":[1]}'),{math_Q001:[]},{math_Q001:[2]},
    {math_Q001:[1,1]},{math_Q001:[1,'2']},{math_Q001:[1,true]},{math_Q001:[1,0]},{math_Q001:[1,1.5]},
    {math_Q001:[1,Number.MAX_SAFE_INTEGER+1]}])assert.throws(()=>schema.applyUnitMetadata(p.questions,metadata),/INVALID_(QUESTION_UNITS|UNIT_KEYS)/);
  assert.throws(()=>schema.applyUnitMetadata([{...q,unitKeys:[1,2]}],{math_Q001:[1,2]}),/INVALID_QUESTION_UNITS/);
  assert.throws(()=>schema.applyUnitMetadata([{id:'legacy',unit:1,text:'Synthetic'}],{legacy:[1]}),/INVALID_QUESTION_UNITS/);
  assert.deepEqual(schema.applyUnitMetadata(p.questions,{another_pack:[1,2]},true),p.questions);
  assert.throws(()=>schema.applyUnitMetadata(p.questions,{another_pack:[1,1]},true),/INVALID_UNIT_KEYS/);
});
test('merge refuses conflicting registries and contexts; scanner covers every asset location',()=>{
  const a=pack(),b=pack();b.questions[0].id='math_Q002';b.questions[0].source={order:2,qno:'2'};b.subject='other';assert.throws(()=>schema.merge([a,b]),/DESTINATION/);
  b.subject='math';a.images.x={src:'x.png'};b.images.x={src:'different.png'};assert.throws(()=>schema.merge([a,b]),/REGISTRY_CONFLICT/);
  b.images.x={src:'x.png'};a.stimuli.s={body:[{type:'image',assetId:'x'}]};a.questions[0].stimulusId='s';
  assert.deepEqual(schema.requiredAssets(a),['x']);assert.equal(schema.merge([a,b]).questions.length,2);
});
test('chunk arrival and internal order never change source order',()=>{
  const chunks=[1,2,3].map(n=>{const p=pack();p.questions[0].id=`math_Q${String(n).padStart(3,'0')}`;p.questions[0].source={order:n,qno:String(n)};return p;});
  assert.deepEqual(schema.merge([chunks[2],chunks[0],chunks[1]]).questions.map(q=>q.id),['math_Q001','math_Q002','math_Q003']);
  const reversed=pack();reversed.questions=[chunks[2].questions[0],chunks[0].questions[0],chunks[1].questions[0]];
  assert.deepEqual(schema.orderPack(reversed).questions.map(q=>q.id),['math_Q001','math_Q002','math_Q003']);
  const ambiguous=pack();ambiguous.questions[0].id='math_part';ambiguous.questions[0].source={qno:'1(a)'};assert.throws(()=>schema.orderPack(ambiguous),/SOURCE_ORDER_REQUIRED/);
  const duplicate=pack();duplicate.questions.push({...chunks[1].questions[0],id:'math_other',source:{order:1,qno:'01'}});assert.throws(()=>schema.orderPack(duplicate),/DUPLICATE_SOURCE_ORDER/);
  const conflict=pack();conflict.questions[0].source={qno:'2'};assert.throws(()=>schema.orderPack(conflict),/SOURCE_ORDER_CONFLICT/);
  conflict.questions[0].source.order=2;assert.equal(schema.questionOrder(conflict.questions[0]),2);
  const old=pack();delete old.questions[0].source;assert.equal(schema.questionOrder(old.questions[0]),1);
  const assets=pack();assets.questions=[structuredClone(chunks[2].questions[0]),structuredClone(chunks[0].questions[0])];
  for(const q of assets.questions){const key=`figure_${q.source.order}`;assets.images[key]={src:`${key}.png`};q.body=[{type:'image',assetId:key}];}
  assert.deepEqual(schema.requiredAssets(schema.orderPack(assets)),['figure_1','figure_3']);
});
test('merged version can exceed one pack without bypassing per-pack validation',()=>{
  const chunks=[0,1].map(offset=>{
    const p=pack();p.questions=Array.from({length:300},(_,index)=>({
      ...structuredClone(p.questions[0]),id:`math_Q${String(offset*300+index+1).padStart(3,'0')}`,
      source:{order:offset*300+index+1,qno:String(offset*300+index+1)}
    }));return p;
  });
  assert.equal(schema.merge(chunks.reverse()).questions.length,600);
});
test('identity follows scored image and stimulus changes, but not explanation-only edits',()=>{
  const p=pack(),q=p.questions[0];p.images.x={src:'x.png'};p.stimuli.s={body:[{type:'image',assetId:'x'}]};q.stimulusId='s';
  const assets=new Map([['x',{sha256:'a'}]]),identity=()=>JSON.stringify(schema.scoredIdentity(q,p,assets)),before=identity();
  q.explanation=[{type:'text',value:'New explanation'}];assert.equal(identity(),before);
  assets.set('x',{sha256:'b'});assert.notEqual(identity(),before);
});
test('matching pairs require stable item IDs, complete mapping and declared image assets',()=>{
  const p=pack(),q=p.questions[0];q.type='matching';delete q.options;
  p.images.diagram={src:'diagram.png'};
  q.matching={left:[{id:'left_a',body:[{type:'image',assetId:'diagram'}]},{id:'left_b',body:[{type:'text',value:'B'}]}],right:[{id:'right_1',body:[{type:'text',value:'One'}]},{id:'right_2',body:[{type:'text',value:'Two'}]}]};
  q.answer={mode:'matching',value:[{leftId:'left_a',rightId:'right_2'},{leftId:'left_b',rightId:'right_1'}]};
  schema.validate(p);assert.deepEqual(schema.requiredAssets(p),['diagram']);
  const before=JSON.stringify(schema.scoredIdentity(q,p,new Map([['diagram',{sha256:'a'}]])));
  q.matching.right[0].body[0].value='Changed';assert.notEqual(JSON.stringify(schema.scoredIdentity(q,p,new Map([['diagram',{sha256:'a'}]]))),before);
  q.answer.value.pop();assert.throws(()=>schema.validate(p),/INVALID_MATCHING_ANSWER/);
  q.answer.value.push({leftId:'left_b',rightId:'right_1'});schema.validate(p);
  q.answer.value[1].rightId='right_2';assert.throws(()=>schema.validate(p),/INVALID_MATCHING_ANSWER/);
  q.matching.allowReuse=true;schema.validate(p);
});
test('server accepts complete Studio envelope privately but never marks it publishable',async()=>{
  const {validateDraft}=await import('../supabase/functions/content-upload/validation.mjs'),{sha256}=await import('../supabase/functions/content-upload/core.mjs');
  async function validate(p){const files=await packageFiles('draft',target=>{for(const k of Object.keys(target))delete target[k];Object.assign(target,p);},'math');
    const uploads=await Promise.all(Object.entries(files).map(async([filename,b])=>({filename,bytes:b.length,sha256:await sha256(b),state:'stored_unvalidated',kind:filename==='manifest.json'?'manifest':'pack'})));
    return validateDraft({draftId:'draft',moduleKey:'math',uploads},{read:async u=>files[u.filename]},{inventory:{version:1,ids:{}}});}
  const valid=await validate(pack());assert.equal(valid.state,'validated');assert.equal(valid.diagnostics.publicationEligible,false);
  const invalid=pack();invalid.questions[0].body=[];invalid.questions[0].answer={};assert.equal((await validate(invalid)).state,'invalid');
});
test('math and table blocks render as untrusted math and text-only cells',async()=>{
  const fs=require('node:fs'),path=require('node:path');
  const source=fs.readFileSync(path.join(__dirname,'../js/question_renderer.js'));
  const renderer=await import('data:text/javascript;base64,'+source.toString('base64'));
  const previousDocument=globalThis.document,previousWindow=globalThis.window;
  class Element{
    constructor(tag){this.tag=tag;this.children=[];this.textContent='';}
    appendChild(child){this.children.push(child);return child;}
    set innerHTML(_){throw Error('HTML_INSERTION_FORBIDDEN');}
  }
  const mathOptions=[],inlineTargets=[];
  try{
    globalThis.document={createElement:tag=>new Element(tag)};
    globalThis.window={MoraFormatting:{
      renderExpression:(node,latex,options)=>{assert.equal(latex,'x^2=4');mathOptions.push(options);},
      renderMath:node=>{inlineTargets.push(node.tag);}}};
    const host=new Element('host');
    renderer.renderBlock({type:'math',latex:'x^2=4'},host);
    renderer.renderBlock({type:'text',value:'$x^2$'},host);
    renderer.renderBlock({type:'table',header:true,
      rows:[['Name','Value'],['x','<img src=x onerror=alert(1)>']]},host);
    assert.deepEqual(inlineTargets,['p','table']);
    assert.equal(mathOptions.length,1);assert.equal(mathOptions[0].displayMode,true);
    const cells=[];const walk=node=>{if(node.tag==='td'||node.tag==='th')cells.push(node);for(const child of node.children)walk(child);};
    walk(host);
    assert.equal(cells.at(-1).textContent,'<img src=x onerror=alert(1)>');
    const scroll=host.children.at(-1);
    assert.equal(scroll.tag,'div');
    assert.equal(scroll.children[0].tag,'table');
  }finally{
    if(previousDocument===undefined)delete globalThis.document;else globalThis.document=previousDocument;
    if(previousWindow===undefined)delete globalThis.window;else globalThis.window=previousWindow;
  }
});
module.exports={pack};
