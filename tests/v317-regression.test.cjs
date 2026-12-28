// Synthetic client scenarios. No network, real question fixtures or user data.
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {JSDOM} = require('jsdom');
const read = file => fs.readFileSync(path.join(__dirname,'..',file),'utf8');
const app = read('quiz_app.js');
function section(from,to) {
  const i=app.indexOf(from),j=app.indexOf(to,i+1);
  assert.ok(i>=0 && j>i,from);
  return app.slice(i,j);
}

test('published directory search handles missing packs, escapes text and releases every opened version',async()=>{
  let released=0;
  const state={directorySource:'all',directorySubject:'all',directoryQuery:'synthetic'};
  const c={state,SUPABASE_URL:'synthetic',SUBJECTS:{demo:{label:'Demo'}},
    MoraSubjectData:{ensureSubjectData:async()=>{}},
    MoraCurriculum:{
      publicLocations:()=>[{key:'demo',placementId:'p'}],
      getModuleEntries:()=>({papers:[{id:'good'},{id:'missing'}],units:[]}),
      getModuleInfo:()=>({label:'Demo',color:'#112233'})
    },
    publishedContentTransport:async(_,req)=>({moduleKey:'demo',placementId:'p',
      entries:req.bucket==='pastPaper'?['good','missing'].map(entryId=>({entryId,bucket:req.bucket,versionId:entryId})):[]}),
    MoraPublishedContent:{loadVersion:async(_,version)=>{
      if(version==='missing')throw Error('offline');
      return {questions:[{id:'demo_one',body:[{type:'text',value:'Synthetic <b>text</b>'}],
        options:[{body:[{type:'text',value:'First'}]}],explanation:[{type:'text',value:'A detail'}]}],
        release(){released++;}};
    }},
    cleanDisplayText:text=>text, isSyntheticDevQuestion:()=>false,
    escapeHTML:text=>String(text).replaceAll('<','&lt;').replaceAll('>','&gt;')
  };
  c.window=c;
  vm.createContext(c);
  vm.runInContext(read('js/app_directory_data.js')+section('function filteredDirectoryRecords()', 'function toggleDirectoryQuestion('),c);
  assert.equal((await c.ensureDirectoryDataLoaded()).incomplete,true);
  assert.equal(released,1);
  assert.equal(c.filteredDirectoryRecords().length,1);
  state.directoryOpenId=c.directoryRecords()[0].id;
  const html=c.renderDirectoryResults();
  assert.ok(html.includes('&lt;b&gt;text&lt;/b&gt;'));
  assert.ok(!html.includes('<b>text'));
  state.directoryQuery='detail';
  assert.equal(c.filteredDirectoryRecords().length,1);
  await c.ensureDirectoryDataLoaded(()=>false);
  assert.equal(c.directoryRecords().length,0);
});

test('flagged exam pages keep shared groups together and desktop arrows follow the filtered page',()=>{
  const questions=Array.from({length:22},(_,i)=>({id:'q'+i,stimulusId:i===9||i===10?'group':''}));
  const flags=new Set(questions.map(q=>q.id));
  const state={questions,screen:'examQuiz',examCurrentPage:1,flaggedOnlyMode:true,flaggedPage:0,
    v2Attempt:{isFlagged:id=>flags.has(id)}};
  const c={state,window:{scrollTo(){}},getV2SingleImageAssetId:()=>'',renderApp(){},
    v2ExamProgressSnapshot:()=>({totalAnswered:0,questionMapItems:[]})};
  vm.runInNewContext(section('function getExamSharedGroupKey(','function showExamTransition(')+
    section('function getFlaggedQuestionIndices(', 'function getPracticeStepNeighbors(')+
    section('function flaggedExamPages(', 'function setQuizFlaggedOnlyMode(')+
    section('function examGoToPage(', 'window.examGoToPage =')+
    section('function getDesktopSessionState(', 'function navigateDesktopPage('),c);
  state.examPages=c.buildExamPages(questions);
  assert.equal(c.getActiveExamVisibleQuestions().length,9);
  const first=c.getDesktopSessionState();
  assert.equal(first.previousDisabled,true);
  assert.equal(first.nextDisabled,false);
  first.next();
  assert.equal(c.getActiveExamVisibleQuestions()[0].id,'q9');
  assert.equal(c.getActiveExamVisibleQuestions()[1].id,'q10');
  assert.equal(c.getDesktopSessionState().previousDisabled,false);
  c.getDesktopSessionState().next();
  assert.equal(c.getDesktopSessionState().nextDisabled,true);
  for(const id of ['q19','q20','q21'])flags.delete(id);
  assert.equal(c.getActiveExamVisibleQuestions()[0].id,'q9');
  assert.equal(state.examCurrentPage,1);
});

test('an exam cannot start before its shared reference is ready, and failed references can retry',async t=>{
  const dom=new JSDOM('<div id="app"><div class="mora-v2-shared-ref-host" data-v2-shared-group="grp" data-v2-shared-asset="demo"></div><div class="mora-v2-exam-host" data-v2-exam-qid="q"></div></div>');
  t.after(()=>dom.window.close());
  const document=dom.window.document;
  const answer=document.querySelector('.mora-v2-exam-host');
  let fail=true,starts=0;
  const state={screen:'examQuiz',examCurrentPage:0,examPages:[[{id:'q'}]],
    v2Attempt:{getAnswer:()=>null},v2Entry:{images:{demo:{}},questionAssets:()=>[]},clockReady(){starts++;}};
  const c={state,window:dom.window,document,CSS:{escape:x=>x},tryResolveSyncV2Assets:(_,ids)=>ids.length?null:[],
    resolveAsyncV2Asset:async()=>{if(fail)throw Error('offline');return ['demo','synthetic'];},
    v2QuestionRenderer:{renderSharedReference(){return {};},renderQuestion(){return {};}},
    renderApp(){c.hydrateV2ExamPage();}};
  vm.runInNewContext(section('function hydrateV2ExamPage()', 'function hydrateV2Question()'),c);
  c.hydrateV2ExamPage();
  assert.equal(answer.inert,true);
  await new Promise(setImmediate);
  assert.equal(starts,0);
  assert.equal(answer.inert,true);
  fail=false;
  document.querySelector('button').click();
  await new Promise(setImmediate);
  assert.equal(starts,1);
  assert.equal(answer.inert,false);
});

test('Study Path refuses a missing semester placement and refreshes inventory on catalog revision change',()=>{
  const state={screen:'subjectHome',currentSubject:'demo',curriculumRoute:{semesterId:'sem2',moduleKey:'demo'}};
  let loads=0;
  const registry={getStatus:()=>({source:'server',revision:4}),
    findPlacementForModule:()=>({placementId:'other'}),getModuleInfo:()=>({placementId:'p'})};
  const c={state,window:{MoraCurriculum:registry},SUBJECTS:{demo:{}},resolveModuleSelection:()=>null,
    hasBundledSubjectQuestions:()=>false,isSyntheticDevSubject:()=>false,loadRemoteCatalog(){loads++;}};
  vm.runInNewContext(section('function resolveSubjectHomePlacement(', '// Auth initialises first'),c);
  assert.equal(c.hydrateSubjectHomePlacement(),'unavailable');
  state.curriculumRoute.placementId='p';
  state.remoteCatalog={placementId:'p',catalogRevision:3};
  assert.equal(c.hydrateSubjectHomePlacement(),'loading');
  state.remoteCatalog.catalogRevision=4;
  assert.equal(c.hydrateSubjectHomePlacement(),'ready');
  assert.equal(loads,1);
});

test('a question restores its own finished chat messages without leaking them to a later attempt',()=>{
  const state={screen:'quiz',questions:[{id:'q1'},{id:'q2'}],current:0,v2Attempt:{isChecked:()=>false}};
  const chatState={messages:[{id:'hello'},{id:'first'},{id:'pending',loading:true}]};
  const c={state,chatState,janudaQuestionHistory:new WeakMap(),renderApp(){},renderChatMessages(){},
    resetAndCloseJanudaForNextQuestion(){chatState.messages=chatState.messages.slice(0,1);}};
  vm.runInNewContext(section('function navigateV2Question(', 'let v2QuestionRenderer'),c);
  c.navigateV2Question(1,true);
  chatState.messages.push({id:'second'});
  c.navigateV2Question(0,true);
  assert.deepEqual(chatState.messages.map(m=>m.id),['hello','first']);
  state.v2Attempt={isChecked:()=>false};
  chatState.messages=[{id:'hello'}];
  c.navigateV2Question(1,true);
  assert.equal(chatState.messages.length,1);
});
