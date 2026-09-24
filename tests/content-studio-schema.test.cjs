const {test}=require('node:test'),assert=require('node:assert/strict');
const schema=require('../js/content_schema.js');
const {packageFiles}=require('./content-upload-fixture.cjs');
test('existing synthetic V2 schema variants remain supported for private preview',()=>{
  schema.validate(require('../examples/synthetic/preview.json'));
});
function pack(){return {schemaVersion:2,subject:'math',bucket:'pastUnit',stimuli:{},images:{},questions:[{id:'math_Q001',source:{order:1,qno:'1'},type:'mcq',unit:1,body:[{type:'text',value:'Choose two.'}],options:[{label:'a',body:[{type:'text',value:'One'}]},{label:'b',body:[{type:'text',value:'Two'}]}],answer:{mode:'single',value:'b'},explanation:[]}]};}
test('private V2 rejects empty answers, missing stimuli, duplicates and malformed blocks',()=>{
  schema.validate(pack());
  for(const mutate of [p=>p.questions[0].answer={},p=>p.questions[0].body=[],p=>p.questions[0].stimulusId='missing',p=>p.questions[0].answer.value='c',p=>p.questions[0].options[0].body=[{type:'image',assetId:'missing'}],p=>p.questions[0].body=[{type:'html',value:'<img>'}]]){const p=pack();mutate(p);assert.throws(()=>schema.validate(p));}
  for(const json of ['{"a":1,"a":2}','{"a":1,"\\u0061":2}','[1,]','1e999'])assert.throws(()=>schema.parse(json));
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
test('identity follows scored image and stimulus changes, but not explanation-only edits',()=>{
  const p=pack(),q=p.questions[0];p.images.x={src:'x.png'};p.stimuli.s={body:[{type:'image',assetId:'x'}]};q.stimulusId='s';
  const assets=new Map([['x',{sha256:'a'}]]),identity=()=>JSON.stringify(schema.scoredIdentity(q,p,assets)),before=identity();
  q.explanation=[{type:'text',value:'New explanation'}];assert.equal(identity(),before);
  assets.set('x',{sha256:'b'});assert.notEqual(identity(),before);
});
test('server accepts complete Studio envelope privately but never marks it publishable',async()=>{
  const {validateDraft}=await import('../supabase/functions/content-upload/validation.mjs'),{sha256}=await import('../supabase/functions/content-upload/core.mjs');
  async function validate(p){const files=await packageFiles('draft',target=>{for(const k of Object.keys(target))delete target[k];Object.assign(target,p);},'math');
    const uploads=await Promise.all(Object.entries(files).map(async([filename,b])=>({filename,bytes:b.length,sha256:await sha256(b),state:'stored_unvalidated',kind:filename==='manifest.json'?'manifest':'pack'})));
    return validateDraft({draftId:'draft',moduleKey:'math',uploads},{read:async u=>files[u.filename]},{inventory:{version:1,ids:{}}});}
  const valid=await validate(pack());assert.equal(valid.state,'validated');assert.equal(valid.diagnostics.publicationEligible,false);
  const invalid=pack();invalid.questions[0].body=[];invalid.questions[0].answer={};assert.equal((await validate(invalid)).state,'invalid');
});
module.exports={pack};
