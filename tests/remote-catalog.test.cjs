// Published-only remote listing, independent of validation order or SUBJECTS.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const app=fs.readFileSync(path.join(__dirname,'../quiz_app.js'),'utf8');
const start=app.indexOf('let _remoteCatalogRequest=0;');
const end=app.indexOf('async function startV2Quiz',start);
assert.ok(start>=0&&end>start);
function harness(transport){
  const state={screen:'subjectHome',currentSubject:'remote',curriculumRoute:{placementId:'place_one'}};
  const ctx={state,SUBJECTS:{},window:{_devV2Transport:transport,MoraCurriculum:{getModuleEntries:()=>({
    units:[{id:'unit_one',label:'Unit One'}],papers:[{id:'paper_one',label:'Paper One'}]
  })}},authGeneration:1,_navigationEpoch:1,renderApp(){},URL,Uint8Array};
  vm.createContext(ctx);vm.runInContext(app.slice(start,end),ctx);return ctx;
}
test('remote listing admits only published free entries belonging to this placement',async()=>{
  const ctx=harness(async(action,request)=>({placementId:'place_one',moduleKey:'remote',entries:
    request.bucket==='pastUnit'?[{entryId:'unit_one',bucket:'pastUnit',versionId:'v1',revision:1}]:
      [{entryId:'paper_one',bucket:'pastPaper',versionId:'v2',revision:2}]}));
  await ctx.loadRemoteCatalog();
  assert.equal(ctx.state.remoteCatalog.status,'ready');
  assert.deepEqual(Array.from(ctx.state.remoteCatalog.entries,x=>x.id),['unit_one','paper_one']);
  assert.equal(ctx.SUBJECTS.remote,undefined);
});
test('unknown entry and late account response never reach the current catalog',async()=>{
  const invalid=harness(async(action,request)=>({placementId:'place_one',moduleKey:'remote',entries:
    request.bucket==='pastUnit'?[{entryId:'unknown',bucket:'pastUnit',versionId:'v1',revision:1}]:[]}));
  await invalid.loadRemoteCatalog();
  assert.equal(invalid.state.remoteCatalog.status,'error');
  const releases=[];
  const stale=harness(()=>new Promise(resolve=>{releases.push(resolve);}));
  const pending=stale.loadRemoteCatalog();
  stale.authGeneration++;
  for(const release of releases)release({placementId:'place_one',moduleKey:'remote',entries:[]});
  await pending;
  assert.equal(stale.state.remoteCatalog.status,'loading');
});
