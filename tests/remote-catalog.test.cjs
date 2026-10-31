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
function harness(transport,cache){
  const state={screen:'subjectHome',currentSubject:'remote',curriculumRoute:{placementId:'place_one'}};
  const ctx={setTimeout,clearTimeout,AbortController,state,SUBJECTS:{},SUPABASE_URL:'https://synthetic.supabase.co',window:{_devV2Transport:transport,MoraPublishedCache:cache,MoraCurriculum:{getModuleEntries:()=>({
    units:[{id:'unit_one',label:'Unit One'}],papers:[{id:'paper_one',label:'Paper One'}]
  })},dbLoadV2History:async()=>({answers:[]})},getUserId:()=>null,authGeneration:1,_navigationEpoch:1,renderApp(){},URL,Uint8Array};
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
test('bundled modules can list a separate hosted entry under the same identity',async()=>{
  const ctx=harness(async(action,request)=>({placementId:'place_one',moduleKey:'remote',entries:
    request.bucket==='pastPaper'?[{entryId:'paper_one',bucket:'pastPaper',versionId:'v1',revision:1}]:[]}));
  const bundled={key:'remote',pastPaper:[{year:'2015'}]};
  ctx.SUBJECTS.remote=bundled;
  await ctx.loadRemoteCatalog();
  assert.equal(ctx.SUBJECTS.remote,bundled);
  assert.deepEqual(Array.from(ctx.state.remoteCatalog.entries,row=>row.id),['paper_one']);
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
test('cold offline start lists only saved copies still in curriculum metadata',async()=>{
  const ctx=harness(async()=>{throw Error('offline')},{listReady:async(scope)=>{
    assert.equal(scope.project,'https://synthetic.supabase.co');
    return [{entryId:'unit_one',bucket:'pastUnit',versionId:'saved_v1',revision:1},
      {entryId:'removed',bucket:'pastUnit',versionId:'saved_v1',revision:1}];
  }});
  await ctx.loadRemoteCatalog();
  assert.equal(ctx.state.remoteCatalog.status,'offline');
  assert.deepEqual(Array.from(ctx.state.remoteCatalog.entries,row=>row.id),['unit_one']);
});
test('failed download keeps the online catalog and old offline copy',async()=>{
  const ctx=harness(async(action,request)=>({placementId:'place_one',moduleKey:'remote',entries:
    request.bucket==='pastUnit'?[{entryId:'unit_one',bucket:'pastUnit',versionId:'v2',revision:2}]:[]}),{
    listReady:async()=>[{entryId:'unit_one',bucket:'pastUnit',versionId:'v1',revision:1}],
    download:async()=>{throw Error('asset unavailable');}
  });
  await ctx.loadRemoteCatalog();
  await ctx.downloadRemoteEntry('unit_one','pastUnit');
  assert.equal(ctx.state.remoteCatalog.status,'ready');
  assert.equal(ctx.state.remoteCatalog.entries[0].cached,false);
  assert.equal(ctx.state.remoteCatalog.entries[0].savedVersionId,'v1');
  assert.match(ctx.state.remoteCatalog.downloadError,/previous copy was kept/);
});
