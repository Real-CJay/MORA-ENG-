const {test}=require('node:test');
const assert=require('node:assert/strict');
const {createHash,webcrypto}=require('node:crypto');
const {IDBFactory}=require('fake-indexeddb');
globalThis.crypto ||= webcrypto;
globalThis.indexedDB=new IDBFactory();
require('../js/content_schema.js');
require('../js/app_published_content.js');
require('../js/app_published_cache.js');
const {download,openCached,listReady,remove}=globalThis.MoraPublishedCache;
const runtimeReady=async()=>({ok:true});
const encode=value=>new TextEncoder().encode(JSON.stringify(value));
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
function fixture(placementId,revision=1,withImage=true,variant='',withStimulus=false){
  const scope={project:'https://one.supabase.co',moduleKey:'synthetic',placementId,entryId:'unit_one',bucket:'pastUnit'};
  const asset=new Uint8Array([137,80,78,71,1]);
  const question={id:'synthetic_Q001',source:{order:1,qno:'1'},type:'mcq',unit:1,
    body:[{type:'text',value:`Version ${revision}`},...(withImage&&!withStimulus?[{type:'image',assetId:'figure_one'}]:[])],
    options:[{label:'a',body:[{type:'text',value:'A'}]},{label:'b',body:[{type:'text',value:'B'}]}],answer:{mode:'single',value:'b'}};
  if(withStimulus)question.stimulusId='shared';
  const pack={schemaVersion:2,subject:'synthetic',bucket:'pastUnit',
    stimuli:withStimulus?{shared:{body:[{type:'text',value:'Shared prompt'}],images:['figure_one']}}:{},
    images:withImage?{figure_one:{src:'figure_one.png',alt:'Figure'}}:{},questions:[question]};
  const packRaw=encode(pack),versionId=`version_${revision}${variant}`;
  const manifest={contentVersion:1,moduleKey:scope.moduleKey,placementId,entryId:scope.entryId,bucket:scope.bucket,versionId,
    units:[{id:1,label:'Synthetic unit'}],papers:[],packs:[{packId:'pack_one',bucket:scope.bucket,sha256:hash(packRaw),bytes:packRaw.length,questionCount:1}],
    assets:withImage?[{assetId:'figure_one',sha256:hash(asset),bytes:asset.length,mime:'image/png',width:2,height:2}]:[],questionImages:{}};
  const manifestRaw=encode(manifest),head={visibility:'published',access:'free',versionId,revision,manifestHash:hash(manifestRaw)};
  const transport=async(action)=>({head,manifest:manifestRaw,pack:packRaw,asset})[action];
  return {scope,head,transport};
}
test('offline download verifies assets and opens the same pinned version without network',async()=>{
  const f=fixture('place_cache_one');
  const saved=await download(f.scope,f.transport,runtimeReady);
  assert.deepEqual(saved,{versionId:'version_1',revision:1,assets:1});
  const cached=await openCached(f.scope);
  assert.equal(cached.questions[0].body[0].value,'Version 1');
  assert.match(await cached.image('figure_one'),/^blob:/);
  cached.release();
});
test('offline download includes figures referenced only by a shared stimulus',async()=>{
  const f=fixture('place_shared_figure',1,true,'',true);
  assert.equal((await download(f.scope,f.transport,runtimeReady)).assets,1);
  const cached=await openCached(f.scope);
  try{
    assert.deepEqual(cached.questionAssets(cached.questions[0]),['figure_one']);
    assert.match(await cached.image('figure_one'),/^blob:/);
  }finally{cached.release();}
});

test('offline cache preserves verified manifest memberships across a cold reopen',async()=>{
  const {fixture}=require('./published-menu-fixture.cjs'),f=fixture({multiUnits:true});
  const row=f.rows.find(r=>r.scope.bucket==='pastPaper'&&r.scope.entryId==='paper_2024');
  const scope={...row.scope,project:'https://synthetic-cache.invalid'};
  await download(scope,f.transport,runtimeReady);
  const cached=await openCached(scope);
  assert.deepEqual(cached.questions[0].unitKeys,[1,2]);
  assert.deepEqual(cached.manifest.questionUnits.synthetic_Q001,[1,2]);
  assert.equal(cached.versionId,row.versionId);cached.release();
});

test('a saved unit spanning 21 sources reopens and combines without network access',async()=>{
  const f=require('./published-menu-fixture.cjs').fixture({sourceCount:21}),scopes=[];
  for(const row of f.rows){
    const scope={...row.scope,project:'https://many-sources-cache.invalid'};
    await download(scope,f.transport,runtimeReady);scopes.push(scope);
  }
  const networkCalls=f.calls.length,entries=[];
  for(const scope of scopes)entries.push(await openCached(scope));
  const combined=globalThis.MoraPublishedContent.combineEntries(entries);
  assert.equal(combined.questions.length,21);assert.equal(f.calls.length,networkCalls);
  for(const question of combined.questions)assert.equal(combined.entryFor(question).questions[0].id,question.id);
  combined.release();
});
test('offline copies and listings are isolated by backend project',async()=>{
  const first=fixture('place_project');
  await download(first.scope,first.transport,runtimeReady);
  assert.equal((await listReady(first.scope)).length,1);
  const other={...first.scope,project:'https://two.supabase.co'};
  assert.equal((await listReady(other)).length,0);
  await assert.rejects(openCached(other),/OFFLINE_CONTENT_UNAVAILABLE/);
});
test('failed update and stale version leave previous download ready',async()=>{
  const first=fixture('place_cache_two',1),second=fixture('place_cache_two',2);
  await download(first.scope,first.transport,runtimeReady);
  await assert.rejects(download(second.scope,async(action)=>action==='asset'?new Uint8Array([1]):second.transport(action),runtimeReady),/PUBLISHED_ASSET_INTEGRITY/);
  let cached=await openCached(first.scope);
  assert.equal(cached.versionId,'version_1');cached.release();
  await assert.rejects(download(second.scope,second.transport,async()=>{throw Error('OFFLINE_SHELL_MISSING');}),/OFFLINE_SHELL_MISSING/);
  cached=await openCached(first.scope);
  assert.equal(cached.versionId,'version_1');cached.release();
  await download(second.scope,second.transport,runtimeReady);
  await assert.rejects(download(first.scope,first.transport,runtimeReady),/OFFLINE_VERSION_STALE/);
  const conflicting=fixture('place_cache_two',2,true,'_other');
  await assert.rejects(download(conflicting.scope,conflicting.transport,runtimeReady),/OFFLINE_VERSION_STALE/);
  cached=await openCached(first.scope);
  assert.equal(cached.versionId,'version_2');cached.release();
});
test('drafts cannot be cached and unknown scopes have no offline fallback',async()=>{
  const f=fixture('place_cache_three');f.head.visibility='draft';
  await assert.rejects(download(f.scope,f.transport,runtimeReady),/CONTENT_NOT_AVAILABLE/);
  await assert.rejects(openCached(f.scope),/OFFLINE_CONTENT_UNAVAILABLE/);
});
test('an unconfirmed runtime cannot mark content ready',async()=>{
  const f=fixture('place_runtime_missing');
  await assert.rejects(download(f.scope,f.transport,async()=>({ok:false})),/OFFLINE_RUNTIME_UNAVAILABLE/);
  await assert.rejects(openCached(f.scope),/OFFLINE_CONTENT_UNAVAILABLE/);
});


test('stalled cache opening expires, closes late connections and permits a fresh read',async()=>{
 const vm=require('node:vm'),fs=require('node:fs');let timeout,request,closed=0;
 const c={URL,setTimeout:fn=>{timeout=fn;return 1;},clearTimeout(){},indexedDB:{open:()=>{request={};return request;}}};
 vm.runInNewContext(fs.readFileSync(require('node:path').join(__dirname,'../js/app_published_cache.js'),'utf8'),c);
 const scope={project:'https://synthetic.invalid',placementId:'p',moduleKey:'m'};
 const read=c.MoraPublishedCache.listReady(scope),failed=assert.rejects(read,/TIMEOUT/);timeout();await failed;
 request.result={close(){closed++;}};request.onsuccess();assert.equal(closed,1);
 c.indexedDB=new IDBFactory();assert.equal((await c.MoraPublishedCache.listReady(scope)).length,0);
});

test('remove deletes active and stored version copies for a scope while leaving other entries intact',async()=>{
  const a=fixture('place_remove_one',1),b=fixture('place_remove_two',1);
  await download(a.scope,a.transport,runtimeReady);
  await download(b.scope,b.transport,runtimeReady);
  assert.equal((await listReady(a.scope)).length,1);
  assert.equal(await remove(a.scope),true);
  assert.equal((await listReady(a.scope)).length,0);
  await assert.rejects(openCached(a.scope),/OFFLINE_CONTENT_UNAVAILABLE/);
  const stillThere=await openCached(b.scope);
  assert.equal(stillThere.versionId,'version_1');
  stillThere.release();
});
