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
  const ctx={setTimeout,clearTimeout,AbortController,state,SUBJECTS:{},SUPABASE_URL:'https://synthetic.invalid',window:{
    addEventListener(){},
    _devV2Transport:f.transport,MoraPublishedContent:globalThis.MoraPublishedContent,MoraPublishedMenu:globalThis.MoraPublishedMenu,
    MoraV2Attempt:globalThis.MoraV2Attempt,MoraCurriculum:{getModuleEntries:()=>f.authored,getModuleInfo:()=>({label:'Synthetic module'})},
    dbLoadV2History:async()=>({answers:[]}),
    dbSaveV2Answer:async(...args)=>{saved.push(['answer',...args]);return args.at(-1).operationId;},
    dbSaveV2Session:async(...args)=>{saved.push(['session',...args]);return args.at(-1).operationId;}},
    isRemoteModule:()=>true,getUserId:()=>null,authGeneration:1,_navigationEpoch:1,
    resetQuizAttemptState(){state.v2Attempt=null;state.v2Entry=null;state.v2Scope=null;},renderApp(){},startTimer(){},formatTime:()=> '0:00',
    document:{addEventListener(){},body:{classList:{add(){}}}},URL,Uint8Array,Date,console,
    escapeHTML:value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;'),
    alert:message=>{throw Error(message)}};
  vm.createContext(ctx);
  vm.runInContext(section('const studyPathSources', 'function renderSubjectHome()'),ctx);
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

test('Practice Flagged opens only available saved flags with each V2 source pinned',async()=>{
  const h=harness(),flags=new Set(['synthetic_Q001','synthetic_Q002','synthetic_Q005','not_in_catalog']);
  Object.assign(h.ctx,{getFlaggedIds:()=>flags,isFlagged:(_module,id)=>flags.has(id),
    toggleFlag:(_module,id)=>flags.delete(id)?false:(flags.add(id),true)});
  await h.ctx.loadRemoteCatalog();
  assert.match(h.ctx.renderRemoteSubjectHome(),/Practice Flagged <span>\(3\)<\/span>/);
  h.ctx.window._appSettings={flags_enabled:false};
  assert.doesNotMatch(h.ctx.renderRemoteSubjectHome(),/Practice Flagged/);
  h.ctx.window._appSettings.flags_enabled=true;
  await h.ctx.startRemoteFlagged();
  assert.equal(h.state.screen,'quiz');
  assert.deepEqual(Array.from(h.state.questions,q=>q.id),['synthetic_Q001','synthetic_Q002','synthetic_Q005']);
  assert.equal(h.state.v2Attempt.isFlagged('synthetic_Q001'),true);
  assert.equal(h.state.v2Attempt.toggleFlag('synthetic_Q001'),false);
  assert.equal(flags.has('synthetic_Q001'),false);
  const result=h.state.v2Attempt.complete();
  assert.deepEqual(result.answers.map(a=>a.contentVersionId),[h.f.rows[0].versionId,h.f.rows[1].versionId,h.f.rows[4].versionId]);
  h.state.v2Entry.release();

  h.state.screen='subjectHome';
  h.state.remoteCatalog.status='offline';
  h.state.remoteCatalog.entries=h.state.remoteCatalog.entries.filter(row=>row.bucket==='pastPaper');
  h.ctx.window.MoraPublishedCache={openCached:async scope=>{
    const row=h.f.rows.find(item=>item.scope.entryId===scope.entryId&&item.scope.bucket===scope.bucket);
    return globalThis.MoraPublishedContent.loadVersion(scope,row.versionId,h.f.transport);
  }};
  h.ctx.window._devV2Transport=()=>{throw Error('Unexpected network');};
  assert.match(h.ctx.renderRemoteSubjectHome(),/Practice Flagged <span>\(1\)<\/span>/);
  await h.ctx.startRemoteFlagged();
  assert.deepEqual(Array.from(h.state.questions,q=>q.id),['synthetic_Q002']);
  h.state.v2Entry.release();
});
test('published module path uses verified counts, authored year and existing entry actions',async()=>{
  const h=harness();await h.ctx.loadRemoteCatalog();
  let path;
  h.ctx.window.MoraDesktopUI={modulePath:value=>{path=value;return 'synthetic path';}};
  assert.equal(h.ctx.renderRemoteSubjectHome(),'synthetic path');
  assert.deepEqual(Array.from(path.mastery,item=>item.count),[3,2]);
  assert.match(path.mastery[0].actions,/data-study-path-start="1"/);
  assert.match(path.mixed.actions,/data-study-path-start="setup"/);
  assert.equal(path.papers.length,2);
  assert.equal(new Set(Array.from(path.papers,paper=>paper.key)).size,2);
  assert(path.papers.some(paper=>String(paper.year).includes('2025')));
  assert.match(path.papers[0].actions,/data-remote-entry="[^" ]+" data-remote-bucket="pastPaper"/);
  assert.equal(path.archiveActions,'');
  h.ctx.window.MoraPublishedCache={};
  assert.equal(h.ctx.renderRemoteSubjectHome(),'synthetic path');
  assert.match(path.papers[0].actions,/data-remote-download="[^" ]+" data-remote-bucket="pastPaper"/);
});
test('mixed published practice and exams keep each selected question on its verified source version',async()=>{
  for(const [mode,offline] of [['practice',false],['exam',true]]){
    const h=harness();await h.ctx.loadRemoteCatalog();
    const catalog=h.state.remoteCatalog;
    const selection=h.ctx.studyPathSelection(h.ctx.studyPathTopics('mixed',catalog),[1,2],catalog);
    assert.equal(selection.questionCount,5);
    if(offline){
      const cached=new Map();
      for(const row of selection.rows){
        const scope={moduleKey:'synthetic',placementId:'place_one',bucket:row.bucket,entryId:row.id};
        cached.set(row.bucket+'|'+row.id,await globalThis.MoraPublishedContent.loadVersion(scope,row.versionId,h.f.transport));
      }
      catalog.status='offline';
      h.ctx.window.MoraPublishedCache={openCached:async scope=>cached.get(scope.bucket+'|'+scope.entryId)};
    }
    h.state.appMode=mode;
    const before=h.f.calls.length;
    await h.ctx.startV2Quiz(false,selection.rows,false,[1,2],{mode,count:5,pathSource:'mixed'});
    assert.equal(h.state.screen,mode==='exam'?'examQuiz':'quiz');
    assert.equal(h.state.questions.length,5);
    if(offline)assert.equal(h.f.calls.length,before);
    for(const question of h.state.questions)h.state.v2Attempt.setAnswer(question.id,'b');
    h.state.v2Attempt.complete();
    await h.state.v2Attempt.persist();
    const saved=h.saved.filter(row=>row[0]==='answer');
    assert.equal(saved.length,5);
    const target=saved.find(row=>row[2].questionId==='synthetic_Q004');
    assert.equal(target[2].contentVersionId,selection.rows.find(row=>row.bucket==='targetNormal').versionId);
    h.state.v2Entry.release();
  }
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
  assert.match(h.ctx.renderRemoteSubjectHome(),/unit-chip-panel[^>]*--unit-accent:#a78bfa/);
  assert.match(h.ctx.renderRemoteSubjectHome(),/unit-chip selected/);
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

test('secondary-unit menus, counts and combined attempts share one question and one saved response',async()=>{
  const h=harness(fixture({multiUnits:true}));await h.ctx.loadRemoteCatalog();
  h.state.remoteCatalog.view='units';h.state.remoteCatalog.selectedUnitIds=[2];
  assert.deepEqual(Array.from(h.ctx.remoteMenuUnits(),g=>g.questionCount),[2,2,0]);
  assert.deepEqual(Array.from(h.ctx.remotePracticeState().questions,q=>q.id),['synthetic_Q001','synthetic_Q002']);
  const source=h.state.remoteCatalog.entries.find(e=>e.bucket==='pastPaper'&&e.id==='paper_2024');
  assert.deepEqual(Array.from(source.questionIndex[0].unitKeys),[1,2]);
  await h.ctx.startRemoteUnits([2]);
  assert.deepEqual(Array.from(h.state.questions,q=>q.id),['synthetic_Q001','synthetic_Q002']);
  h.state.v2Entry.release();
  h.state.screen='subjectHome';
  await h.ctx.startRemoteUnits([2,1]);
  assert.deepEqual(Array.from(h.state.questions,q=>q.id),['synthetic_Q001','synthetic_Q002','synthetic_Q003']);
  for(const q of h.state.questions)h.state.v2Attempt.setAnswer(q.id,'b');
  h.state.v2Attempt.complete();await h.state.v2Attempt.persist();
  assert.equal(h.saved.filter(s=>s[0]==='answer').length,3);
  assert.equal(h.saved.filter(s=>s[0]==='answer'&&s[2].questionId==='synthetic_Q001').length,1);
  assert.equal(h.saved.find(s=>s[0]==='answer'&&s[2].questionId==='synthetic_Q001')[2].contentVersionId,h.f.rows[0].versionId);
  h.state.v2Entry.release();
});

test('cold offline metadata retains secondary-unit membership from verified cached papers',async()=>{
  const f=fixture({multiUnits:true}),cached=[];
  for(const row of f.rows)cached.push(await globalThis.MoraPublishedContent.loadVersion(row.scope,row.versionId,f.transport));
  const h=harness(f);h.ctx.window._devV2Transport=async()=>{throw Error('offline');};
  h.ctx.window.MoraPublishedCache={listReady:async()=>f.rows.map(r=>({...r.scope,versionId:r.versionId})),
    openCached:async scope=>cached.find(e=>e.scope.entryId===scope.entryId&&e.scope.bucket===scope.bucket)};
  await h.ctx.loadRemoteCatalog();assert.equal(h.state.remoteCatalog.status,'offline');
  h.state.remoteCatalog.view='units';await h.ctx.startRemoteUnits([2]);
  assert.deepEqual(Array.from(h.state.questions,q=>q.id),['synthetic_Q001','synthetic_Q002']);
  h.state.v2Entry.release();
});

test('different topic copies agree on secondary counts, progress, weak selection and owning versions',async()=>{
  const h=harness(fixture({splitMemberships:true}));
  const wrong=await answerRow(h,1,0,'a'),right=await answerRow(h,0,1,'b');
  h.ctx.window.dbLoadV2History=async()=>({answers:[wrong,right]});
  await h.ctx.loadRemoteCatalog();h.state.remoteCatalog.view='units';h.state.remoteCatalog.selectedUnitIds=[2];
  const group=h.ctx.remoteMenuUnits().find(g=>g.unitKey===2);
  assert.equal(group.questionCount,3);
  const setup=h.ctx.remotePracticeState();
  assert.deepEqual(Array.from(setup.questions,q=>q.id),['synthetic_Q003','synthetic_Q001','synthetic_Q002']);
  assert.equal(setup.done,2);
  assert.equal(setup.questions.find(q=>q.id==='synthetic_Q001').versionId,h.f.rows[1].versionId);
  assert.match(h.ctx.renderRemoteSubjectHome(),/2\/3 answered/);
  h.state.remoteCatalog.practiceMode='weak';assert.equal(h.ctx.remotePracticeState().eligible,1);
  await h.ctx.startRemoteUnits([2],{mode:'practice',selectionMode:'weak',count:20});
  assert.deepEqual(Array.from(h.state.questions,q=>q.id),['synthetic_Q001']);
  assert.equal(h.state.v2Entry.entryFor(h.state.questions[0]).versionId,h.f.rows[1].versionId);
  h.state.v2Entry.release();h.state.screen='subjectHome';
  // Reversed unit selection must not reorder source ownership versus setup.
  h.state.remoteCatalog.selectedUnitIds=[2,1];
  const both=h.ctx.remotePracticeState();assert.equal(both.questions.length,3);
  assert.equal(both.questions.find(q=>q.id==='synthetic_Q001').versionId,h.f.rows[0].versionId);
  await h.ctx.startRemoteUnits([2,1]);
  assert.equal(h.state.questions.length,3);
  const shared=h.state.questions.find(q=>q.id==='synthetic_Q001');
  assert.deepEqual(Array.from(shared.unitKeys),[1,2]);
  assert.equal(h.state.v2Entry.entryFor(shared).versionId,h.f.rows[0].versionId);
  for(const q of h.state.questions)h.state.v2Attempt.setAnswer(q.id,'b');
  h.state.v2Attempt.complete();await h.state.v2Attempt.persist();
  assert.equal(h.saved.filter(s=>s[0]==='answer').length,3);
  assert.equal(h.saved.find(s=>s[0]==='answer'&&s[2].questionId===shared.id)[2].contentVersionId,h.f.rows[0].versionId);
  h.state.v2Entry.release();
});

test('a single unit across 100 papers supports counts, limited practice, single saves and pinned history',async()=>{
  const h=harness(fixture({sourceCount:100}));await h.ctx.loadRemoteCatalog();
  assert.equal(h.state.remoteCatalog.status,'ready');h.state.remoteCatalog.view='units';h.state.remoteCatalog.selectedUnitIds=[1];
  assert.equal(h.ctx.remotePracticeState().questions.length,100);
  await h.ctx.startRemoteUnits([1],{mode:'practice',selectionMode:'standard',count:5});
  assert.equal(h.state.questions.length,5);assert.equal(h.state.v2Entry.entries.length,100);
  for(const q of h.state.questions)h.state.v2Attempt.setAnswer(q.id,'b');
  h.state.v2Attempt.complete();await h.state.v2Attempt.persist();
  const answers=h.saved.filter(s=>s[0]==='answer'),session=h.saved.find(s=>s[0]==='session');
  assert.equal(answers.length,5);assert.equal(new Set(answers.map(s=>s[2].questionId)).size,5);
  assert.equal(session.at(-1).sources.length,100);
  const review=await globalThis.MoraV2HistoryReview.open({module_key:'synthetic',source_versions:session.at(-1).sources},h.f.transport);
  for(const answer of answers){
    assert.equal(answer[2].contentVersionId,h.state.v2Entry.entryFor({id:answer[2].questionId}).versionId);
    assert.equal(review.resolve(answer[2]).question.id,answer[2].questionId);
  }
  review.release();h.state.v2Entry.release();
});

test('a failed paper beyond the old limit never starts a partial attempt',async()=>{
  const f=fixture({sourceCount:21}),h=harness(f);await h.ctx.loadRemoteCatalog();h.state.remoteCatalog.view='units';
  const base=f.transport;h.ctx.window._devV2Transport=async(action,request)=>{
    if(request.entryId===f.rows.at(-1).scope.entryId)throw Error('SYNTHETIC_SOURCE_FAILURE');
    return base(action,request);
  };
  h.ctx.console={error(){}};
  await h.ctx.startRemoteUnits([1],{mode:'practice',selectionMode:'standard',count:5});
  assert.equal(h.state.screen,'subjectHome');assert.equal(h.state.v2Attempt,null);assert.equal(h.saved.length,0);
  assert.match(h.state.v2LoadError,/Could not load verified content/);
});

test('a large bank retains the 5000-question attempt cap and still permits a limited selection',async()=>{
  const h=harness(fixture({sourceCount:100,questionsPerSource:51}));h.ctx.console={error(){}};
  await h.ctx.loadRemoteCatalog();h.state.remoteCatalog.view='units';h.state.remoteCatalog.selectedUnitIds=[1];
  assert.equal(h.ctx.remotePracticeState().questions.length,5100);
  await h.ctx.startRemoteUnits([1]);
  assert.equal(h.state.screen,'subjectHome');assert.equal(h.state.v2Attempt,null);
  assert.match(h.state.v2LoadError,/5,000 questions/);
  await h.ctx.startRemoteUnits([1],{mode:'practice',selectionMode:'standard',count:5});
  assert.equal(h.state.screen,'quiz');assert.equal(h.state.questions.length,5);
  h.state.v2Entry.release();
});

test('offline secondary selection reconciles differing topics using the same matching source owners',async()=>{
  const f=fixture({splitMemberships:true}),cached=[];
  for(const row of f.rows)cached.push(await globalThis.MoraPublishedContent.loadVersion(row.scope,row.versionId,f.transport));
  const h=harness(f);h.ctx.window._devV2Transport=async()=>{throw Error('offline');};
  h.ctx.window.MoraPublishedCache={listReady:async()=>f.rows.map(r=>({...r.scope,versionId:r.versionId})),
    openCached:async scope=>cached.find(e=>e.scope.entryId===scope.entryId&&e.scope.bucket===scope.bucket)};
  await h.ctx.loadRemoteCatalog();assert.equal(h.state.remoteCatalog.status,'offline');
  h.state.remoteCatalog.view='units';h.state.remoteCatalog.selectedUnitIds=[2];
  assert.equal(h.ctx.remotePracticeState().questions.length,3);
  await h.ctx.startRemoteUnits([2]);assert.equal(h.state.questions.length,3);
  assert.equal(h.state.v2Entry.entryFor(h.state.questions.find(q=>q.id==='synthetic_Q001')).versionId,f.rows[1].versionId);
  h.state.v2Entry.release();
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

async function answerRow(h,index,questionIndex,value){
  const row=h.f.rows[index],entry=await globalThis.MoraPublishedContent.loadVersion(row.scope,row.versionId,h.f.transport);
  const q=entry.questions[questionIndex];
  const response=globalThis.MoraV2Responses.capture(q,value,entry.versionId);entry.release();
  return {module_key:'synthetic',content_version_id:row.versionId,question_id:q.id,response,
    self_assessment:null,answered_at:'2026-10-12T00:00:00Z'};
}
test('full setup renders unit chips, bulk selection, progress modes and count controls safely',async()=>{
  const h=harness();await h.ctx.loadRemoteCatalog();h.state.remoteCatalog.view='units';h.state.remoteCatalog.selectedUnitIds=[1,2];
  const html=h.ctx.renderRemoteSubjectHome();
  for(const part of ['unit-chip-grid','Select All','Deselect All','Standard','Weak Areas','Smart','Custom','Start Quiz','3 unseen'])assert.ok(html.includes(part),part);
  assert.match(html,/0\/2 answered/);assert.match(html,/data-remote-count="50"/);
  assert.equal((html.match(/<h1>/g)||[]).length,1);
  assert.doesNotMatch(html,/data-remote-unit-start/);
});
test('standard selects unseen questions and respects a custom count without changing source identity',async()=>{
  const h=harness(),seen=await answerRow(h,0,0,'b');
  h.ctx.window.dbLoadV2History=async()=>({answers:[seen]});await h.ctx.loadRemoteCatalog();h.state.remoteCatalog.view='units';
  h.state.remoteCatalog.selectedUnitIds=[1,2];
  assert.equal(h.ctx.remotePracticeState().done,1);
  await h.ctx.startRemoteUnits([1,2],{mode:'practice',selectionMode:'standard',count:1});
  assert.equal(h.state.questions.length,1);assert.notEqual(h.state.questions[0].id,'synthetic_Q001');
  const q=h.state.questions[0];h.state.v2Attempt.setAnswer(q.id,'b');h.state.v2Attempt.complete();await h.state.v2Attempt.persist();
  assert.equal(h.saved.find(r=>r[0]==='answer')[2].contentVersionId,h.state.v2Entry.entryFor(q).versionId);
  h.state.v2Entry.release();
});
test('weak mode uses only latest wrong automatic responses in the exact owning version',async()=>{
  const h=harness(),wrong=await answerRow(h,1,1,'a'),obsolete=await answerRow(h,1,0,'a');
  h.ctx.window.dbLoadV2History=async()=>({answers:[wrong,obsolete]});await h.ctx.loadRemoteCatalog();h.state.remoteCatalog.view='units';
  await h.ctx.startRemoteUnits([1,2],{mode:'exam',selectionMode:'weak',count:20});
  assert.deepEqual(Array.from(h.state.questions,q=>q.id),['synthetic_Q002']);assert.equal(h.state.screen,'examQuiz');
  assert.throws(()=>h.state.v2Attempt.feedback('synthetic_Q002'),/EXAM_FEEDBACK_LOCKED/);h.state.v2Entry.release();
});
test('manual work never enters weak mode; smart prioritizes unseen/wrong and standard reuses an all-done pool',()=>{
  const questions=[{id:'right'},{id:'wrong'},{id:'unseen'},{id:'manual'}];
  const progress={right:{completed:true,automatic:true,correct:true},wrong:{completed:true,automatic:true,correct:false},
    manual:{completed:true,automatic:false,correct:null}};
  const select=globalThis.MoraPublishedMenu.selectQuestions;
  assert.deepEqual(select(questions,progress,'weak',20).map(q=>q.id),['wrong']);
  assert.deepEqual(select(questions,progress,'smart',20,{},()=>.5).map(q=>q.id),['unseen','wrong']);
  assert.deepEqual(select(questions,progress,'standard',20).map(q=>q.id),['unseen']);
  assert.equal(select(questions,{...progress,unseen:{completed:true}},'standard',2).length,2);
  assert.throws(()=>select(questions,progress,'bogus',1),/INVALID_PRACTICE/);
});
test('full-paper practice preserves every question in paper order, while presentation follows chosen mode',async()=>{
  const h=harness();await h.ctx.loadRemoteCatalog();h.state.appMode='fullpaper';
  const row=h.state.remoteCatalog.entries.find(e=>e.id==='paper_2024');
  await h.ctx.startV2Quiz(false,row,false,null,{mode:'practice',selectionMode:'smart',count:1});
  assert.equal(h.state.screen,'quiz');assert.deepEqual(Array.from(h.state.questions,q=>q.source.order),[1,2]);
  vm.runInContext(section('function renderV2Quiz()', 'function revealV2Navigation()'),h.ctx);
  assert.match(h.ctx.renderV2Quiz(),/Check<\/button>/);h.state.v2Entry.release();
});
test('failed or late account history never shows invented progress or enables weak/smart',async()=>{
  const h=harness();h.ctx.window.dbLoadV2History=async()=>{throw Error('network');};
  await h.ctx.loadRemoteCatalog();h.state.remoteCatalog.view='units';h.state.remoteCatalog.selectedUnitIds=[1];
  assert.equal(h.state.remoteCatalog.progressStatus,'error');assert.equal(h.ctx.remotePracticeState().ready,false);
  assert.match(h.ctx.renderRemoteSubjectHome(),/Standard uses all selected questions/);
  assert.match(h.ctx.renderRemoteSubjectHome(),/data-remote-practice-mode="weak"[^>]*disabled/);
  await h.ctx.startRemoteUnits([1],{mode:'practice',selectionMode:'standard',count:1});
  assert.equal(h.state.questions.length,1);h.state.v2Entry.release();
  h.state.screen='subjectHome';let release;
  h.ctx.window.dbLoadV2History=()=>new Promise(resolve=>{release=resolve;});
  const pending=h.ctx.loadRemotePracticeProgress();h.ctx.authGeneration++;release({answers:[]});await pending;
  assert.equal(h.ctx.remotePracticeState().ready,false);
});

test('capped or absent history stays explicitly unknown instead of reporting everything unseen',async()=>{
  const h=harness();h.ctx.window.dbLoadV2History=async()=>({answers:Array(5000).fill({})});
  await h.ctx.loadRemoteCatalog();assert.equal(h.state.remoteCatalog.progressStatus,'error');
  delete h.ctx.window.dbLoadV2History;await h.ctx.loadRemotePracticeProgress();
  assert.equal(h.state.remoteCatalog.progressStatus,'error');
});

test('count-limited wrong retry includes only attempted questions and retains practice mode',async()=>{
  const h=harness();await h.ctx.loadRemoteCatalog();h.state.remoteCatalog.view='units';
  await h.ctx.startRemoteUnits([1,2],{mode:'practice',selectionMode:'standard',count:1});
  const q=h.state.questions[0];h.state.v2Attempt.setAnswer(q.id,'a');h.state.v2Attempt.complete();
  await h.ctx.startV2Quiz(true);
  assert.deepEqual(Array.from(h.state.questions,item=>item.id),[q.id]);
  assert.equal(h.state.screen,'quiz');assert.equal(h.state.v2Scope.placementId,'place_one');
  h.state.v2Attempt.setAnswer(q.id,'a');assert.equal(h.state.v2Attempt.complete().mode,'practice');
  await h.ctx.startV2Quiz(true);assert.equal(h.state.questions[0].id,q.id);h.state.v2Entry.release();
});

test('latest corrected response wins; incomplete, obsolete and manual responses are not automatic weaknesses',async()=>{
  const h=harness(),wrong=await answerRow(h,0,0,'a');
  const corrected={...await answerRow(h,0,0,'b'),answered_at:'2026-10-12T01:00:00Z'};
  const entry=await globalThis.MoraPublishedContent.loadVersion(h.f.rows[0].scope,h.f.rows[0].versionId,h.f.transport);
  const data={...globalThis.MoraPublishedMenu.summarize(entry),versionId:entry.versionId};entry.release();
  const p=globalThis.MoraPublishedMenu.progress([data],[wrong,corrected]);
  assert.equal(p.synthetic_Q001.correct,true);
  const pending={...corrected,response:{...corrected.response,value:null},answered_at:'2026-10-12T02:00:00Z'};
  for(const rows of [[corrected,pending],[pending,corrected]]){
    assert.deepEqual(globalThis.MoraPublishedMenu.progress([data],rows),p);
  }
  assert.deepEqual(globalThis.MoraPublishedMenu.progress([data],[pending]),{});
  const manual={id:'synthetic_written',type:'written',body:[],answer:{mode:'manual'}};
  const manualData={versionId:'synthetic_version',questionIndex:[{id:manual.id,unit:1,grading:manual}]};
  const response=globalThis.MoraV2Responses.capture(manual,'Synthetic written response','synthetic_version');
  const manualProgress=globalThis.MoraPublishedMenu.progress([manualData],[{question_id:manual.id,content_version_id:'synthetic_version',response}]);
  assert.equal(manualProgress[manual.id].completed,true);assert.equal(manualProgress[manual.id].automatic,false);
  assert.equal(globalThis.MoraPublishedMenu.selectQuestions([manual],manualProgress,'weak',20).length,0);
});

test('pending mode choice is account/view pinned and never hijacks a later bundled start',async()=>{
  const h=harness();await h.ctx.loadRemoteCatalog();h.state.remoteCatalog.view='units';
  let starts=0;Object.assign(h.ctx,{_appTutorialActive:false,_timerPreviewOnly:false,maybeShowJanudaIntro:fn=>fn(),
    showModePickerModal(){},_pendingExamMode:false,startQuiz(){starts++;}});
  vm.runInContext(section('function beginPendingQuizStart(', 'function selectPresetTimer('),h.ctx);
  h.ctx.requestRemoteStart(h.state.remoteCatalog.entries,[1]);h.ctx.authGeneration++;
  h.ctx.beginPendingQuizStart('pastpaper',false);assert.equal(starts,0);assert.equal(h.state.screen,'subjectHome');
  h.ctx.requestRemoteStart(h.state.remoteCatalog.entries,[1]);h.state.remoteCatalog.view='papers';
  h.ctx.beginPendingQuizStart('pastpaper',false);assert.equal(starts,0);
  h.ctx.requestRemoteStart(h.state.remoteCatalog.entries,[1]);h.state.currentSubject='bundled';
  h.ctx.beginPendingQuizStart('pastpaper',false);assert.equal(starts,1);
});

test('target chip progress uses its own source version when an ID is also present in past papers',async()=>{
  const h=harness();await h.ctx.loadRemoteCatalog();h.state.remoteCatalog.view='targetNormal';
  const target=h.state.remoteCatalog.entries.find(row=>row.bucket==='targetNormal');
  const q=target.questionIndex[0];q.id='synthetic_Q001';q.grading.id=q.id;
  h.state.remoteCatalog.selectedUnitIds=[1];h.state.remoteCatalog.progressAnswers=[{question_id:q.id,
    content_version_id:target.versionId,response:globalThis.MoraV2Responses.capture(q.grading,'b',target.versionId)}];
  assert.equal(h.ctx.remotePracticeState().done,1);
  assert.match(h.ctx.renderRemoteSubjectHome(),/1\/1 answered/);
});

test('catalog refresh preserves setup choices while first entry into a practice view selects available units',async()=>{
  const h=harness();await h.ctx.loadRemoteCatalog();Object.assign(h.state.remoteCatalog,{view:'units',
    selectedUnitIds:[2],practiceMode:'smart',practiceCount:50});
  await h.ctx.loadRemoteCatalog();assert.deepEqual(Array.from(h.state.remoteCatalog.selectedUnitIds),[2]);
  assert.equal(h.state.remoteCatalog.practiceMode,'smart');assert.equal(h.state.remoteCatalog.practiceCount,50);
  delete h.state.remoteCatalog.selectedUnitIds;await h.ctx.loadRemoteCatalog();
  assert.deepEqual(Array.from(h.state.remoteCatalog.selectedUnitIds),[1,2]);
});

test('one-unit offline action downloads original sources sequentially and stops on failed verification',async()=>{
  const h=harness();let active=0,max=0,downloads=[];
  h.ctx.window.MoraPublishedCache={listReady:async()=>[],download:async scope=>{
    active++;max=Math.max(max,active);downloads.push(scope.entryId);await new Promise(setImmediate);active--;
    return {versionId:h.f.rows.find(row=>row.scope.bucket===scope.bucket&&row.scope.entryId===scope.entryId).versionId};
  }};
  await h.ctx.loadRemoteCatalog();h.state.remoteCatalog.view='units';
  const group=h.ctx.remoteMenuUnits().find(unit=>unit.unitKey===1);
  await h.ctx.saveRemoteUnitSources(group);assert.equal(max,1);
  assert.deepEqual(downloads,Array.from(group.sources,row=>row.id));assert.equal(h.state.remoteCatalog.savingUnit,false);
  downloads=[];h.ctx.window.MoraPublishedCache.download=async scope=>{downloads.push(scope.entryId);throw Error('bad asset');};
  const prior=group.sources[0].savedVersionId;await h.ctx.saveRemoteUnitSources(group);
  assert.equal(downloads.length,1);assert.equal(group.sources[0].savedVersionId,prior);
  assert.match(h.state.remoteCatalog.downloadError,/previous copy was kept/);
});


function deliveryClock(ctx){
 const timers=new Map();let id=0;
 ctx.setTimeout=(fn,ms)=>{assert.equal(ms,30000);timers.set(++id,fn);return id;};ctx.clearTimeout=id=>timers.delete(id);
 return {expire(){for(const [id,fn] of [...timers]){timers.delete(id);fn();}},get size(){return timers.size;}};
}
const deliveryTick=()=>new Promise(setImmediate);

test('stalled delivery listings reach catalog retry and a fresh request recovers without late replacement',async()=>{
 const h=harness(),clock=deliveryClock(h.ctx),ordinary=h.ctx.window._devV2Transport;let release;
 h.ctx.window._devV2Transport=()=>new Promise(r=>release=r);
 const loading=h.ctx.loadRemoteCatalog();await deliveryTick();clock.expire();await loading;
 assert.equal(h.state.remoteCatalog.status,'error');assert.equal(clock.size,0);
 h.ctx.window._devV2Transport=ordinary;await h.ctx.loadRemoteCatalog();const recovered=h.state.remoteCatalog;
 assert.equal(recovered.status,'ready');release({entries:[]});await deliveryTick();assert.equal(h.state.remoteCatalog,recovered);
});

test('delivery deadlines include headers and JSON/binary bodies, abort fetch and clear timers',async()=>{
 for(const phase of ['headers','json','binary']){
  let signal,release;const ctx={URL,Uint8Array,AbortController,window:{},SUPABASE_URL:'https://synthetic.invalid',
   fetch:async(_url,options)=>{signal=options.signal;if(phase==='headers')return new Promise(r=>release=r);
    return {ok:true,json:()=>new Promise(r=>release=r),arrayBuffer:()=>new Promise(r=>release=r)};}};
  const clock=deliveryClock(ctx);vm.createContext(ctx);vm.runInContext(section('async function publishedContentTransport(', 'window.MoraPublishedContentTransport='),ctx);
  const pending=ctx.publishedContentTransport(phase==='binary'?'asset':'list',{});await deliveryTick();clock.expire();
  await assert.rejects(pending,/PUBLISHED_CONTENT_TIMEOUT/);assert.equal(signal.aborted,true);assert.equal(clock.size,0);
  release(phase==='headers'?{ok:true,json:async()=>({})}:phase==='binary'?new ArrayBuffer(0):{});await deliveryTick();
 }
});

test('timed-out downloads leave saving state, keep prior saved metadata and allow retry',async()=>{
 const h=harness();await h.ctx.loadRemoteCatalog();const row=h.state.remoteCatalog.entries[0],ordinary=h.ctx.window._devV2Transport;
 row.savedVersionId='earlier_saved';row.cached=false;const clock=deliveryClock(h.ctx);
 h.ctx.window.MoraPublishedCache={download:async(scope,transport)=>({versionId:(await transport('head',scope)).versionId})};
 h.ctx.window._devV2Transport=()=>new Promise(()=>{});
 const pending=h.ctx.downloadRemoteEntry(row.id,row.bucket);await deliveryTick();assert.equal(row.downloading,true);
 clock.expire();await pending;assert.equal(row.downloading,false);assert.equal(row.savedVersionId,'earlier_saved');
 assert.match(h.state.remoteCatalog.downloadError,/previous copy was kept/);
 h.ctx.window._devV2Transport=ordinary;await h.ctx.downloadRemoteEntry(row.id,row.bucket);
 assert.equal(row.cached,true);assert.equal(row.downloading,false);assert.equal(clock.size,0);
});


test('unavailable or loading source catalogs never expose a stale multi-unit start shortcut',async()=>{
 const h=harness();await h.ctx.loadRemoteCatalog();h.state.remoteCatalog.selectedUnitIds=[1,2];
 for(const status of ['error','loading']){
  h.state.remoteCatalog.status=status;
  assert.doesNotMatch(h.ctx.renderRemoteSubjectHome(),/data-remote-start-selected/);
 }
});

test('a failed source keeps verified siblings and targeted retry reuses pinned summaries',async()=>{
  const h=harness(),base=h.f.transport,broken=h.f.rows[0].scope;
  const matches=req=>req.bucket===broken.bucket&&req.entryId===broken.entryId;
  h.ctx.window._devV2Transport=async(action,req)=>action==='pack'&&matches(req)?new Uint8Array([1]):base(action,req);
  await h.ctx.loadRemoteCatalog();
  const partial=h.state.remoteCatalog;
  assert.equal(partial.status,'ready');
  assert.equal(partial.failed.length,1);
  assert.ok(partial.entries.length);
  assert.match(h.ctx.renderRemoteSubjectHome(),/Retry missing sources/);
  const saved=h.f.calls.length;
  h.ctx.window._devV2Transport=base;
  await h.ctx.loadRemoteCatalog(true);
  assert.equal(h.state.remoteCatalog.failed.length,0);
  assert.equal(h.f.calls.slice(saved).filter(c=>c.action==='pack').length,1);
});

test('only whole published past papers get the full-paper history marker in both modes',async()=>{
  for(const mode of ['practice','exam']){
    const h=harness();await h.ctx.loadRemoteCatalog();h.state.appMode='fullpaper';
    const row=h.state.remoteCatalog.entries.find(e=>e.id==='paper_2024');
    await h.ctx.startV2Quiz(false,row,false,null,{mode});
    const attempt=h.state.v2Attempt;
    attempt.setAnswer(h.state.questions[0].id,'b');
    assert.equal(attempt.complete().mode,mode);await attempt.persist();
    assert.equal(h.saved.find(s=>s[0]==='session')[3],'fullpaper');
    await h.ctx.startV2Quiz(true);
    assert.equal(h.state.questions.length,1);
    h.state.v2Attempt.complete();await h.state.v2Attempt.persist();
    assert.equal(h.saved.filter(s=>s[0]==='session').at(-1)[3],mode);
    h.state.v2Entry.release();
  }
});

test('Studio rejects unanswerable keys and allows a usable alternative within the player limits',()=>{
  const pack=JSON.parse(new TextDecoder().decode(fixture().rows[0].packRaw));
  const q=pack.questions[0];
  delete q.options;q.type='numeric';q.answer={mode:'numeric',matchMode:'all',value:Array.from({length:100},(_,i)=>i)};
  const validate=()=>globalThis.MoraContentSchema.validate(pack);
  assert.doesNotThrow(validate);
  q.answer.value.push(100);assert.throws(validate,/ANSWER_EXCEEDS_RESPONSE_LIMIT/);
  q.type='short_answer';q.answer={mode:'text',matchMode:'all',value:['水'.repeat(6000),'ok']};
  assert.throws(validate,/ANSWER_EXCEEDS_RESPONSE_LIMIT/);
  q.answer.matchMode='any';assert.doesNotThrow(validate);
  q.answer.value=['x'.repeat(10001)];assert.throws(validate,/ANSWER_EXCEEDS_RESPONSE_LIMIT/);
});
