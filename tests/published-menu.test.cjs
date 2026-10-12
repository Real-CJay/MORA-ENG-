const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
globalThis.crypto ||= require('node:crypto').webcrypto;
require('../js/content_schema.js');require('../js/question_runtime.js');require('../js/app_v2_responses.js');
require('../js/app_v2_attempt.js');require('../js/app_published_content.js');require('../js/app_published_menu.js');
require('../js/app_v2_history_review.js');
const {fixture}=require('./published-menu-fixture.cjs');
const app=fs.readFileSync(require('node:path').join(__dirname,'../quiz_app.js'),'utf8');
function section(start,end){const a=app.indexOf(start),b=app.indexOf(end,a+start.length);assert.ok(a>=0&&b>a,start);return app.slice(a,b);}
function harness(f=fixture()){
  const saved=[];
  const state={screen:'subjectHome',currentSubject:'synthetic',appMode:'pastpaper',topics:[],curriculumRoute:{placementId:'place_one'}};
  const ctx={state,SUBJECTS:{},SUPABASE_URL:'https://synthetic.invalid',window:{
    _devV2Transport:f.transport,MoraPublishedContent:globalThis.MoraPublishedContent,MoraPublishedMenu:globalThis.MoraPublishedMenu,
    MoraV2Attempt:globalThis.MoraV2Attempt,MoraCurriculum:{getModuleEntries:()=>f.authored,getModuleInfo:()=>({label:'Synthetic module'})},
    dbSaveV2Answer:async(...args)=>{saved.push(['answer',...args]);return args.at(-1).operationId;},
    dbSaveV2Session:async(...args)=>{saved.push(['session',...args]);return args.at(-1).operationId;}},
    isRemoteModule:()=>true,getUserId:()=>null,authGeneration:1,_navigationEpoch:1,
    resetQuizAttemptState(){state.v2Attempt=null;state.v2Entry=null;},renderApp(){},startTimer(){},
    document:{addEventListener(){},body:{classList:{add(){}}}},URL,Uint8Array,Date,console,
    escapeHTML:value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;'),
    alert:message=>{throw Error(message)}};
  vm.createContext(ctx);
  vm.runInContext(section('function renderRemoteSubjectHome()', 'function renderPastpaperHome()'),ctx);
  vm.runInContext(section('let _remoteCatalogRequest=0;', 'function renderV2Quiz()'),ctx);
  return {ctx,state,f,saved};
}
test('automatic menu uses all four published buckets, source years, unit membership and exact counts',async()=>{
  const h=harness();await h.ctx.loadRemoteCatalog();assert.equal(h.state.remoteCatalog.status,'ready');
  assert.deepEqual(h.f.calls.filter(c=>c.action==='list').map(c=>c.request.bucket),['pastUnit','pastPaper','targetNormal','targetHard']);
  assert.ok(!h.f.calls.some(c=>c.action==='asset'));
  let html=h.ctx.renderRemoteSubjectHome();assert.match(html,/Unit-wise Papers/);assert.match(html,/Full Past Papers/);
  h.state.remoteCatalog.view='papers';html=h.ctx.renderRemoteSubjectHome();assert.match(html,/2024/);assert.match(html,/2025/);
  assert.doesNotMatch(html,/First unit/);
  h.state.remoteCatalog.view='units';html=h.ctx.renderRemoteSubjectHome();assert.match(html,/First unit/);assert.match(html,/Second unit/);
  const groups=h.ctx.remoteMenuUnits();assert.deepEqual(Array.from(groups,g=>g.questionCount),[2,1,0]);
  assert.match(html,/Coming soon/);
  h.state.remoteCatalog.view='targets';assert.match(h.ctx.renderRemoteSubjectHome(),/Hard Target Questions/);
  h.state.remoteCatalog.view='targetHard';assert.deepEqual(Array.from(h.ctx.remoteMenuUnits(),g=>g.questionCount),[0,1,0]);
  assert.equal(h.ctx.SUBJECTS.synthetic,undefined);
});
test('new modules and every menu level inherit safe colour-coded cards',async()=>{
  const h=harness();
  h.ctx.window.MoraCurriculum.getModuleInfo=()=>({label:'Synthetic new module',color:'#a78bfa'});
  await h.ctx.loadRemoteCatalog();
  const home=h.ctx.renderRemoteSubjectHome();
  assert.match(home,/--card-color:#a78bfa;--card-shadow:#a78bfa22/);
  assert.match(home,/--card-color:#7fa3ff;--card-shadow:#7fa3ff22/);
  assert.match(home,/subject-mode-icon[^>]*>UW/);assert.match(home,/subject-mode-icon[^>]*>FP/);
  h.state.remoteCatalog.view='targets';
  assert.match(h.ctx.renderRemoteSubjectHome(),/--card-color:#43d7ff/);
  assert.match(h.ctx.renderRemoteSubjectHome(),/--card-color:#f87171/);
  h.state.remoteCatalog.view='targetHard';
  assert.match(h.ctx.renderRemoteSubjectHome(),/published-entry-card[^>]*style="--card-color:#f87171/);
  h.state.remoteCatalog.view='units';h.state.remoteCatalog.selectedUnitIds=[1];
  assert.match(h.ctx.renderRemoteSubjectHome(),/published-entry-card selected[^>]*--card-color:#a78bfa/);
  h.state.remoteCatalog.view='papers';
  assert.match(h.ctx.renderRemoteSubjectHome(),/tc-icon[^>]*>Paper/);
  h.ctx.window.MoraCurriculum.getModuleInfo=()=>({label:'Safe',color:'red;" onmouseover="alert(1)'});
  const safe=h.ctx.renderRemoteSubjectHome();assert.doesNotMatch(safe,/onmouseover/);
  assert.equal(h.ctx.remoteMenuPresentation('units').style,'--card-color:#63d7e7;--card-shadow:#63d7e722;');
});
test('unit practice reuses paper versions, deduplicates IDs and saves the original sources',async()=>{
  const h=harness();await h.ctx.loadRemoteCatalog();h.state.remoteCatalog.view='units';
  await h.ctx.startRemoteUnits([1]);assert.equal(h.state.screen,'quiz');
  assert.deepEqual(Array.from(h.state.questions,q=>q.id),['synthetic_Q001','synthetic_Q003']);
  assert.ok(h.state.questions.every(q=>q.unit===1));
  for(const q of h.state.questions)h.state.v2Attempt.setAnswer(q.id,'b');
  assert.equal(h.state.v2Attempt.complete().mode,'practice');await h.state.v2Attempt.persist();
  assert.equal(h.saved.filter(s=>s[0]==='answer').length,2);
  const session=h.saved.find(s=>s[0]==='session');assert.ok(session);
  assert.deepEqual(Array.from(session.at(-1).sources,s=>s.bucket),['pastUnit','pastPaper','pastPaper']);
  assert.equal(h.saved.find(s=>s[0]==='answer')[2].contentVersionId,h.f.rows[0].versionId);
  const review=await globalThis.MoraV2HistoryReview.open({module_key:'synthetic',source_versions:session.at(-1).sources},h.f.transport);
  for(const item of h.saved.filter(s=>s[0]==='answer'))assert.equal(review.resolve(item[2]).question.id,item[2].questionId);
  review.release();
  assert.ok(h.f.calls.filter(c=>c.action==='version').every(c=>c.request.versionId));
  h.state.v2Entry.release();
});
test('multiple units include every requested question but never target questions',async()=>{
  const h=harness();await h.ctx.loadRemoteCatalog();h.state.remoteCatalog.view='units';await h.ctx.startRemoteUnits([2,1]);
  assert.deepEqual(Array.from(h.state.questions,q=>q.id),['synthetic_Q001','synthetic_Q002','synthetic_Q003']);
  h.state.v2Entry.release();
  const target=harness();await target.ctx.loadRemoteCatalog();target.state.remoteCatalog.view='targetNormal';
  await target.ctx.startRemoteUnits([1]);assert.deepEqual(Array.from(target.state.questions,q=>q.id),['synthetic_Q004']);target.state.v2Entry.release();
});
test('empty banks stay unavailable and database labels cannot create HTML',async()=>{
  const f=fixture();const h=harness(f);await h.ctx.loadRemoteCatalog();
  h.state.remoteCatalog.entries=h.state.remoteCatalog.entries.filter(e=>e.bucket==='pastPaper');
  h.state.remoteCatalog.view='unitwise';assert.match(h.ctx.renderRemoteSubjectHome(),/disabled aria-disabled="true"/);
  h.state.remoteCatalog.authored.units[0].label='<img src=x onerror=alert(1)>';
  h.state.remoteCatalog.view='units';const html=h.ctx.renderRemoteSubjectHome();assert.doesNotMatch(html,/<img/);assert.match(html,/&lt;img/);
});
test('cold offline menus derive units from verified saved papers, without fetching the network',async()=>{
  const f=fixture(),cached=[];
  for(const row of f.rows)cached.push(await globalThis.MoraPublishedContent.loadVersion(row.scope,row.versionId,f.transport));
  const h=harness(f);h.ctx.window._devV2Transport=async()=>{throw Error('offline');};
  h.ctx.window.MoraPublishedCache={listReady:async()=>f.rows.map(r=>({...r.scope,versionId:r.versionId})),
    openCached:async scope=>cached.find(e=>e.scope.entryId===scope.entryId&&e.scope.bucket===scope.bucket)};
  await h.ctx.loadRemoteCatalog();assert.equal(h.state.remoteCatalog.status,'offline');
  h.state.remoteCatalog.view='units';await h.ctx.startRemoteUnits([2]);
  assert.deepEqual(Array.from(h.state.questions,q=>q.id),['synthetic_Q002']);
  h.state.v2Entry.release();
});
test('late verified metadata from another account cannot replace the current menu',async()=>{
  const h=harness(),base=h.f.transport;let release;
  const gate=new Promise(resolve=>{release=resolve;});
  h.ctx.window._devV2Transport=async(action,request)=>{
    if(action==='version')await gate;
    return base(action,request);
  };
  const pending=h.ctx.loadRemoteCatalog();
  await new Promise(setImmediate);h.ctx.authGeneration++;
  release();await pending;
  assert.equal(h.state.remoteCatalog.status,'loading');
  assert.equal(h.state.remoteCatalog.entries.length,0);
});
test('a paper alone supplies both menus without separate unit uploads',async()=>{
  const h=harness(),base=h.f.transport;
  h.ctx.window._devV2Transport=async(action,request)=>action==='list'&&request.bucket!=='pastPaper'
    ? {placementId:'place_one',moduleKey:'synthetic',entries:[]} : base(action,request);
  await h.ctx.loadRemoteCatalog();h.state.remoteCatalog.view='units';
  assert.deepEqual(Array.from(h.ctx.remoteMenuUnits(),u=>u.questionCount),[2,1,0]);
  await h.ctx.startRemoteUnits([2]);assert.deepEqual(Array.from(h.state.questions,q=>q.id),['synthetic_Q002']);
  assert.equal(h.state.v2Entry.scope.bucket,'pastPaper');h.state.v2Entry.release();
});
test('broken pack verification leaves a retry state instead of invented menu counts',async()=>{
  const h=harness(),base=h.f.transport;
  h.ctx.window._devV2Transport=async(action,request)=>action==='pack'?new Uint8Array([1]):base(action,request);
  await h.ctx.loadRemoteCatalog();assert.equal(h.state.remoteCatalog.status,'error');
  assert.match(h.ctx.renderRemoteSubjectHome(),/Could not check published content/);
  assert.doesNotMatch(h.ctx.renderRemoteSubjectHome(),/data-remote-unit-start/);
});
