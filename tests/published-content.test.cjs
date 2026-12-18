const {test}=require('node:test');
const assert=require('node:assert/strict');
const {createHash,webcrypto}=require('node:crypto');
globalThis.crypto ||= webcrypto;
require('../js/content_schema.js');
require('../js/question_runtime.js');
require('../js/app_published_content.js');
const {loadEntry,loadEntries}=globalThis.MoraPublishedContent;
const encode=value=>new TextEncoder().encode(JSON.stringify(value));
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
const scope={moduleKey:'synthetic',placementId:'place_one',entryId:'unit_one',bucket:'pastUnit'};
function question(order){return {id:`synthetic_Q${String(order).padStart(3,'0')}`,source:{order,qno:String(order)},type:'mcq',unit:1,body:[{type:'text',value:`Synthetic ${order}`}],options:[{label:'a',body:[{type:'text',value:'A'}]},{label:'b',body:[{type:'text',value:'B'}]}],answer:{mode:'single',value:'b'}};}
function fixture(mutator=()=>{}){
  const pack={schemaVersion:2,subject:'synthetic',bucket:'pastUnit',stimuli:{},images:{},questions:[question(3),question(1),question(2)]};
  const assets=new Map();mutator(pack,assets);
  const packBytes=encode(pack),manifest={contentVersion:1,moduleKey:scope.moduleKey,placementId:scope.placementId,entryId:scope.entryId,bucket:scope.bucket,
    versionId:'draft_a',units:[{id:1,label:'Synthetic unit'}],papers:[],packs:[{packId:'pack_a',bucket:'pastUnit',sha256:hash(packBytes),bytes:packBytes.length,questionCount:pack.questions.length}],
    assets:[...assets].map(([assetId,value])=>({assetId,sha256:hash(value),bytes:value.length,mime:'image/png',width:2,height:2})),questionImages:{}};
  const manifestBytes=encode(manifest),head={visibility:'published',access:'free',versionId:'draft_a',revision:1,manifestHash:hash(manifestBytes)};
  const calls=[];
  const transport=async(action,request)=>{calls.push({action,request});if(action==='head')return head;if(action==='manifest')return manifestBytes;
    if(action==='pack')return packBytes;if(action==='asset')return assets.get(request.assetId);throw Error('BAD_ACTION');};
  return {pack,manifest,head,packBytes,manifestBytes,calls,transport};
}
test('published V2 loading sorts source positions and pins the immutable version',async()=>{
  const f=fixture(),entry=await loadEntry(scope,f.transport);
  assert.deepEqual(entry.questions.map(q=>q.id),['synthetic_Q001','synthetic_Q002','synthetic_Q003']);
  assert.ok(f.calls.every(call=>call.request.versionId===undefined||call.request.versionId==='draft_a'));
  f.head.versionId='draft_b';
  assert.equal(entry.versionId,'draft_a');
  const attempt=entry.attemptQuestions();attempt[0].body[0].value='Edited in attempt';
  assert.equal(entry.questions[0].body[0].value,'Synthetic 1');
  assert.equal(Object.isFrozen(entry.questions[0].body[0]),true);
  entry.release();
});
test('history loader refuses a newer head and uses the requested earlier version',async()=>{
  const old=fixture(),newer=fixture();
  newer.head.versionId='draft_b';
  const entry=await globalThis.MoraPublishedContent.loadVersion(scope,'draft_a',
    (action,request)=>action==='version'?old.head:old.transport(action,request));
  assert.equal(entry.versionId,'draft_a');entry.release();
  await assert.rejects(globalThis.MoraPublishedContent.loadVersion(scope,'draft_a',
    (action,request)=>action==='version'?newer.head:old.transport(action,request)),/PUBLISHED_VERSION_MISMATCH/);
  await assert.rejects(globalThis.MoraPublishedContent.loadVersion(scope,'draft_a',
    (action,request)=>action==='version'?{...old.head,manifestHash:'0'.repeat(64)}:old.transport(action,request)),/PUBLISHED_MANIFEST_INTEGRITY/);
});
test('published loader refuses altered bytes, drafts, and wrong scope',async()=>{
  const bad=fixture();bad.packBytes[0]^=1;
  await assert.rejects(loadEntry(scope,bad.transport),/PUBLISHED_PACK_INTEGRITY/);
  const draft=fixture();draft.head.visibility='draft';await assert.rejects(loadEntry(scope,draft.transport),/CONTENT_NOT_AVAILABLE/);
  const wrong=fixture();wrong.manifest.placementId='other';const raw=encode(wrong.manifest);wrong.head.manifestHash=hash(raw);
  await assert.rejects(loadEntry(scope,async(action,request)=>action==='manifest'?raw:wrong.transport(action,request)),/INVALID_PUBLISHED_MANIFEST/);
});
test('combining shared appearances deduplicates identical IDs and rejects changed content',async()=>{
  const first=fixture(),second=fixture();
  const both=await loadEntries([scope,scope],async(action,request)=>first.transport(action,request));
  assert.equal(both.questions.length,3);both.release();
  const secondScope={...scope,placementId:'place_two',entryId:'unit_two'};
  second.pack.questions[0].body[0].value='Changed';second.packBytes=encode(second.pack);second.manifest.packs[0].sha256=hash(second.packBytes);second.manifest.packs[0].bytes=second.packBytes.length;
  second.manifest.placementId=secondScope.placementId;second.manifest.entryId=secondScope.entryId;
  second.manifestBytes=encode(second.manifest);second.head.manifestHash=hash(second.manifestBytes);
  const alternate=(action,request)=>action==='head'?second.head:action==='manifest'?second.manifestBytes:action==='pack'?second.packBytes:first.transport(action,request);
  await assert.rejects(loadEntries([scope,secondScope],(action,request)=>request.placementId===secondScope.placementId?alternate(action,request):first.transport(action,request)),/PUBLISHED_QUESTION_CONFLICT/);
});
test('first selected published source owns identical shared questions and keeps assets scoped',()=>{
  const shared=question(1),other=question(2),released=[];
  const first={versionId:'version_first',scope:{...scope,entryId:'unit_first'},questions:[shared],
    questionAssets:()=>['figure'],image:async()=> 'first-image',stimuli:{shared:'first'},release(){released.push('first');}};
  const second={versionId:'version_second',scope:{...scope,entryId:'unit_second'},questions:[shared,other],
    questionAssets:()=>['figure'],image:async()=> 'second-image',stimuli:{shared:'second'},release(){released.push('second');}};
  const combined=globalThis.MoraPublishedContent.combineEntries([first,second]);
  assert.deepEqual(combined.questions.map(q=>q.id),[shared.id,other.id]);
  assert.equal(combined.entryFor(shared),first);
  assert.equal(combined.entryFor(other),second);
  combined.release();assert.deepEqual(released,['first','second']);
});
test('same question ID with changed shared stimulus or image bytes is not deduplicated',()=>{
  const q={...question(1),stimulusId:'stimulus_one'};
  const make=(stimulus,hashValue)=>({versionId:'version_one',questions:[q],
    stimuli:{stimulus_one:stimulus},manifest:{assets:[{assetId:'figure',sha256:hashValue,mime:'image/png'}]},
    questionAssets:()=>['figure'],release(){}});
  const first=make({title:'Synthetic prompt'},'a'.repeat(64));
  assert.throws(()=>globalThis.MoraPublishedContent.combineEntries([
    first,make({title:'Changed prompt'},'a'.repeat(64))]),/PUBLISHED_QUESTION_CONFLICT/);
  assert.throws(()=>globalThis.MoraPublishedContent.combineEntries([
    first,make({title:'Synthetic prompt'},'b'.repeat(64))]),/PUBLISHED_QUESTION_CONFLICT/);
});

test('V2 topic differences reconcile without mutating copies or changing their owning version',()=>{
  const original=question(1),copy={...original,unit:2,unitKeys:[2,3]};
  const make=(q,versionId)=>({versionId,questions:[q],questionAssets:()=>[],release(){}});
  const first=make(original,'version_first'),second=make(copy,'version_second');
  const combined=globalThis.MoraPublishedContent.combineEntries([first,second]);
  assert.equal(combined.questions.length,1);
  assert.equal(combined.questions[0].unit,1);
  assert.deepEqual(combined.questions[0].unitKeys,[1,2,3]);
  assert.equal(combined.entryFor(combined.questions[0]),first);
  assert.equal(Object.isFrozen(combined.questions[0].unitKeys),true);
  assert.equal(original.unitKeys,undefined);assert.deepEqual(copy.unitKeys,[2,3]);
  assert.deepEqual(second.questions,[copy]);
  for(const changed of [
    {...copy,body:[{type:'text',value:'Changed prompt'}]},
    {...copy,answer:{mode:'single',value:'a'}},
    {...copy,explanation:[{type:'text',value:'Changed explanation'}]},
    {...copy,source:{order:2,qno:'2'}}
  ])assert.throws(()=>globalThis.MoraPublishedContent.combineEntries([first,make(changed,'changed')]),/PUBLISHED_QUESTION_CONFLICT/);
});
test('only referenced verified assets can be loaded',async()=>{
  const {png}=await import('./image-fixtures.mjs');
  const f=fixture((pack,assets)=>{assets.set('figure_one',png());pack.images.figure_one={src:'figure_one.png',alt:'Synthetic figure'};pack.questions[0].body.push({type:'image',assetId:'figure_one'});});
  const entry=await loadEntry(scope,f.transport);
  assert.deepEqual(entry.questionAssets(entry.questions[2]),['figure_one']);
  await assert.rejects(entry.image('unlisted'),/UNREFERENCED_PUBLISHED_ASSET/);
  const [url,shared]=await Promise.all([entry.image('figure_one'),entry.image('figure_one')]);
  assert.equal(shared,url);
  assert.equal(await entry.image('figure_one'),url);
  assert.equal(f.calls.filter(call=>call.action==='asset').length,1);
  entry.release();
});

test('manifest topic metadata is hash-verified and must bind to known questions and their primary unit',async()=>{
  async function load(metadata,mutateHash=true){
    const f=fixture();f.manifest.questionUnits=metadata;
    const raw=encode(f.manifest);
    if(mutateHash)f.head.manifestHash=hash(raw);
    return loadEntry(scope,(action,request)=>action==='manifest'?raw:f.transport(action,request));
  }
  await assert.rejects(load({synthetic_Q001:[1,2]},false),/PUBLISHED_MANIFEST_INTEGRITY/);
  for(const metadata of [{unknown:[1]},{synthetic_Q001:[2]},{synthetic_Q001:[1,1]},null,[]])
    await assert.rejects(load(metadata),/INVALID_(QUESTION_UNITS|UNIT_KEYS)/);
});

test('published sources support the existing 100-source save boundary and refuse 101',async()=>{
  const many=require('./published-menu-fixture.cjs').fixture({sourceCount:100});
  assert.equal(globalThis.MoraPublishedContent.maxSources,100);
  const inputs=many.rows.map(row=>row.scope),combined=await loadEntries(inputs,many.transport);
  assert.equal(combined.questions.length,100);
  const last=combined.questions.at(-1);
  assert.equal(combined.entryFor(last).versionId,many.rows.at(-1).versionId);
  assert.throws(()=>globalThis.MoraPublishedContent.combineEntries(Array(101).fill(combined.entries[0])),/INVALID_CONTENT_SCOPE/);
  await assert.rejects(loadEntries([...inputs,inputs[0]],many.transport),/INVALID_CONTENT_SCOPE/);
  combined.release();
});

test('an in-flight verified figure cannot create a new object URL after release',async()=>{
  const {png}=await import('./image-fixtures.mjs');
  const f=fixture((pack,assets)=>{
    assets.set('img',png());pack.images.img={src:'img.png',alt:'Synthetic'};
    pack.questions[0].body.push({type:'image',assetId:'img'});
  });
  const entry=await loadEntry(scope,f.transport);
  const pending=entry.image('img');
  entry.release();
  await assert.rejects(pending,/PUBLISHED_ENTRY_RELEASED/);
});
