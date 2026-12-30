const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
require('../js/question_runtime.js');
require('../js/app_v2_responses.js');
require('../js/app_v2_attempt.js');
const app=fs.readFileSync(path.join(__dirname,'../quiz_app.js'),'utf8');
const auth=fs.readFileSync(path.join(__dirname,'../auth.js'),'utf8');
function section(src,start,end){const a=src.indexOf(start),b=src.indexOf(end,a+start.length);assert.ok(a>=0&&b>a,start);return src.slice(a,b);}

test('flags survive offline reloads and replay the latest intent only for their owner and module',async()=>{
  const storage={getItem:key=>storage[key]??null,setItem:(key,val)=>{storage[key]=val;},removeItem:key=>{delete storage[key];}};
  const saved=new Map(),writes=[];
  let pausedWrite;
  function flags(owner,online){
    const handlers={},events=[];
    const ctx={owner,authGeneration:1,getUserId:()=>ctx.owner,getGuestId:()=> 'guest_device',localStorage:storage,
      navigator:{onLine:online},dbRun:async(_label,build)=>build(),CustomEvent:class {constructor(type,params){this.type=type;this.detail=params.detail;}},
      window:{addEventListener:(event,fn)=>{handlers[event]=fn;},dispatchEvent:event=>events.push(event)},
      _sb:{from:table=>{
        assert.equal(table,'user_flags');
        const query=type=>{
          const filters={};
          const queryThen={eq:(key,value)=>{filters[key]=value;return queryThen;},
            then(resolve){
              const key=[filters.user_id,filters.subject,filters.question_id].join('|');
              if(type==='delete'){writes.push(['delete',key]);saved.delete(key);resolve({});}
              else resolve({data:[...saved.values()].filter(row=>row.user_id===filters.user_id&&row.subject===filters.subject)});
            }};
          return queryThen;
        };
        return {select:()=>query('select'),delete:()=>query('delete'),upsert:async(row,opts)=>{
          assert.equal(opts.ignoreDuplicates,true);
          const key=[row.user_id,row.subject,row.question_id].join('|');writes.push(['add',key]);
          if(pausedWrite)await pausedWrite;
          saved.set(key,row);return {};
        }};
      }}};
    vm.createContext(ctx);
    vm.runInContext(section(auth,'const _flagsCache','// ── Performance cache'),ctx);
    vm.runInContext(section(auth,'async function dbLoadFlags(', '// ── App Settings'),ctx);
    return {ctx,handlers,events};
  }
  const a=flags('A',false);
  assert.equal(a.ctx.toggleFlag('module','q1'),true);
  assert.equal(a.ctx.toggleFlag('module','q2'),true);
  assert.equal(a.ctx.toggleFlag('module','q2'),false);
  assert.deepEqual(writes,[]);
  assert.equal(flags('B',false).ctx.isFlagged('module','q1'),false);
  const replay=flags('A',true);
  assert.equal(replay.ctx.isFlagged('module','q1'),true);
  assert.equal(replay.ctx.isFlagged('other','q1'),false);
  replay.handlers.online();
  await replay.ctx.dbLoadFlags('module');
  assert.deepEqual(writes,[['add','A|module|q1'],['delete','A|module|q2']]);
  assert.equal(flags('A',false).ctx.isFlagged('module','q1'),true);
  let resume;
  pausedWrite=new Promise(resolve=>{resume=resolve;});
  replay.ctx.toggleFlag('module','q3');
  replay.ctx.toggleFlag('module','q3');
  resume();await replay.ctx.dbLoadFlags('module');
  assert.equal(saved.has('A|module|q3'),false);
  assert.equal(replay.ctx.isFlagged('module','q3'),false);
  const guest=flags(null,false);
  guest.ctx.toggleFlag('module','q4');
  assert.equal(flags(null,false).ctx.isFlagged('module','q4'),true);
  assert.equal(flags('A',false).ctx.isFlagged('module','q4'),false);
});

function tutorialHarness(timerEnabled=false) {
  const elements=new Map(), saved=new Map(), routes=[], mounted=[], unmounted=[];
  const element=()=>({style:{setProperty(){}},classList:{add(){},remove(){}},remove(){},value:'',innerHTML:''});
  const ctx={state:{screen:'landing',currentSubject:null,appMode:null,topics:[],targetHardOnly:false},
    window:{_appSettings:{timer_enabled:timerEnabled},MoraAccount:{
      mountWelcomeGuide(host,props){mounted.push({host,props})},
      unmount(host){unmounted.push(host)}
    }},
    localStorage:{getItem:k=>saved.get(k),setItem:(k,v)=>saved.set(k,v)},
    document:{
      getElementById:id=>{if(/authModal/.test(id))return null;if(id==='appTutorialOverlay')return elements.get(id)||null;if(!elements.has(id))elements.set(id,element());return elements.get(id)},
      createElement:()=>element(),
      querySelector:()=>null,
      body:{classList:{add(){},remove(){}},appendChild(node){if(node.id)elements.set(node.id,node)},insertAdjacentHTML(){}}
    },
    isActiveQuizScreen:()=>false,isGuest:()=>false,getDisplayName:()=>'Synthetic',
    ensureSubjectData:async()=>{throw Error('Welcome guide must not load subject banks')},
    SUBJECTS:{materials:{units:{1:{}},pastUnit:[{unit:1}]}},
    getQuizModeMeta:()=>({}),TIMER_PRESETS:[],_pendingStartMode:null,_pendingExamMode:false,_selectedTimerMins:null,
    setTimeout(){},getUserId:()=> 'student-1',renderApp(){ctx.syncRouteFromState()},
    _routerReady:true,_isApplyingRoute:false,canUseAppHistory:()=>true,_lastRoutePath:'/',location:{pathname:'/'},
    routeForState:()=>ctx.state.screen==='landing'?'/':'/materials',routePayloadForState:()=>({}),
    history:{pushState:(a,b,p)=>routes.push(p),replaceState:(a,b,p)=>routes.push(p)},
    maybeShowJanudaIntro(){throw Error('Tutorial must not queue Januda/quiz')},
    startQuiz(){throw Error('Tutorial started quiz')},startExamQuiz(){throw Error('Tutorial started exam')},startTargetQuiz(){throw Error('Tutorial started target')}};
  vm.createContext(ctx);
  vm.runInContext('let _appTutorialStep=0,_appTutorialActive=false,_appTutorialPrevState=null,_appTutorialGeneration=0,_timerPreviewOnly=false;',ctx);
  vm.runInContext(section(app,'function syncRouteFromState(', 'function writeRouteForCurrentState('),ctx);
  vm.runInContext(section(app,'function appTutorialStorageKey()', 'function closeGuestAccountModal('),ctx);
  vm.runInContext(section(app,'function showTimerModal(', 'function janudaIntroStorageKey('),ctx);
  vm.runInContext(section(app,'function confirmTimer(', '// RENDERERS'),ctx);
  return {ctx,routes,saved,mounted,unmounted};
}

test('welcome guide advances 5 steps without mutating screens, loading banks, or starting quizzes',async()=>{
  for(const enabled of [false,true]) for(const exit of ['finish','skip','timer']) {
    const {ctx,routes,saved,mounted,unmounted}=tutorialHarness(enabled);
    await ctx.startAppTutorial();
    assert.equal(mounted.length,1);
    assert.equal(mounted[0].props.step,0);
    mounted[0].props.onStepChange(1);
    mounted[1].props.onStepChange(4);
    assert.equal(mounted.at(-1).props.step,4);
    assert.deepEqual(routes,[]);
    if(exit==='timer')ctx.confirmTimer(true);else if(exit==='skip')mounted.at(-1).props.onSkip();else mounted.at(-1).props.onFinish();
    assert.equal(ctx.state.screen,'landing');assert.equal(ctx.state.currentSubject,null);
    assert.equal(ctx.state.appMode,null);assert.deepEqual(routes,[]);
    assert.equal(ctx._pendingStartMode,null);
    assert.equal(saved.get('mora_quiz_app_tutorial_v2_seen_student-1'),'1');
    assert.equal(unmounted.length,1);
  }
});

test('welcome guide only auto-opens for signed-in users on landing and preserves any starting screen',async()=>{
  const guest=tutorialHarness();
  guest.ctx.isGuest=()=>true;guest.ctx.getUserId=()=>null;
  guest.ctx.maybeShowAppTutorial();
  assert.equal(guest.mounted.length,0);

  const signedIn=tutorialHarness();
  signedIn.ctx.state.screen='subjectHome';signedIn.ctx.state.currentSubject='fluid';
  signedIn.ctx.maybeShowAppTutorial();
  assert.equal(signedIn.mounted.length,0);
  await signedIn.ctx.startAppTutorial();
  assert.equal(signedIn.mounted.length,1);
  signedIn.ctx.finishAppTutorial();
  assert.equal(signedIn.ctx.state.screen,'subjectHome');assert.equal(signedIn.ctx.state.currentSubject,'fluid');
});

test('account change cancels active welcome guide without marking new account or replacing its screen',async()=>{
  const {ctx,saved,unmounted}=tutorialHarness();
  await ctx.startAppTutorial();
  Object.assign(ctx,{_renderEpoch:0,_navigationEpoch:0,_navigationKey:'',_renderScheduled:false,requestAnimationFrame(){}});
  vm.runInContext(section(app,'function renderApp()', 'function _doRenderApp()'),ctx);
  ctx.getUserId=()=> 'new-account';ctx.state.screen='profile';ctx.renderApp();
  assert.equal(ctx.state.screen,'profile');assert.equal(saved.size,0);
  assert.equal(vm.runInContext('_appTutorialActive',ctx),false);
  assert.equal(unmounted.length,1);
});

test('quiz setup return routes always point to subjectHome or landing instead of legacy setup screens',()=>{
  const ctx={state:{currentSubject:'math',appMode:'pastpaper'}};
  vm.createContext(ctx);
  vm.runInContext('const QUIZ_MODE_META={};'+section(app,'function getQuizModeSetupScreen(', 'function quizModeAdminOptions('),ctx);
  assert.equal(ctx.getQuizModeSetupScreen('pastpaper'),'subjectHome');
  assert.equal(ctx.getQuizModeSetupScreen('target'),'subjectHome');
  assert.equal(ctx.getQuizModeSetupScreen('fullpaper'),'subjectHome');
  ctx.state.currentSubject=null;
  assert.equal(ctx.getQuizModeSetupScreen('pastpaper'),'landing');
});

test('intentional quiz start still uses Januda tutorial and continues exactly once',()=>{
  const {ctx}=tutorialHarness();let starts=0;
  Object.assign(ctx,{getDisplayName:()=> 'Synthetic',openJanudaChat(){},startQuiz(){starts++;}});
  vm.runInContext(section(app,'function janudaIntroStorageKey()', 'function confirmTimer('),ctx);
  ctx.beginPendingQuizStart('pastpaper',false);assert.equal(starts,0);
  ctx.startJanudaTutorial();assert.equal(starts,0);
  ctx.continueAfterJanudaIntro();ctx.continueAfterJanudaIntro();assert.equal(starts,1);
});
test('shuffled options retain canonical identity, including identical option text',()=>{
  const ctx={window:{},Math:Object.assign(Object.create(Math),{random:()=>0})};
  vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../js/app_quiz_utils.js'),'utf8'),ctx);
  vm.runInNewContext(section(app,'function canonicalAnswer(', 'function saveAttemptMetadata('),ctx);
  for(const original of [{opts:['A','B','C'],ans:1},{opts:['same','same','C'],ans:1}]){
    const q=ctx.window.shuffleQuestionOptions(original);
    const selected=ctx.canonicalAnswer(q,q.ans);
    assert.equal(selected,original.ans);
    assert.equal(ctx.savedAnswerIndex(q,{selected,answerFormat:'canonical-v1'}),q.ans);
    assert.equal(ctx.savedAnswerIndex(q,{selected}),-1);
  }
});
test('exam completion renders immediately, saves once, and snapshots subject',async()=>{
  const writes=[],state={screen:'examQuiz',examSubmitted:false,currentSubject:'math',appMode:'fullpaper',questions:[{id:'q',opts:['A','B'],ans:0}],examAnswers:{q:0},timerSeconds:10,countdownLimit:60,attemptUserId:'A'};
  const ctx={state,window:{MoraQuestionRuntime:globalThis.MoraQuestionRuntime},getUserId:()=> 'A',answerHistory:{},document:{getElementById:()=>null,body:{classList:{remove(){}}}},stopTimer(){},isActiveQuizScreen:()=>['quiz','examQuiz'].includes(state.screen),renderApp(){writes.push('render')},saveAttemptMetadata:()=>({userId:'A'}),canonicalAnswer:(_,i)=>i,saveExamAnswer:async(...args)=>{writes.push(args)},saveCompletedQuizSession:async(...args)=>{writes.push(args)},reportSaveFailure:error=>{throw error}};
  vm.runInNewContext(section(app,'function finishQuizAttempt(', 'window.submitExamPaper ='),ctx);
  ctx.finishQuizAttempt(true); state.currentSubject='fluid';ctx.finishQuizAttempt(true);
  assert.equal(state.score,1);assert.equal(state.results.length,1);assert.equal(state.screen,'results');
  assert.equal(writes[0],'render');assert.equal(writes.length,3);
  assert.equal(writes[1][0],'math');assert.equal(writes[2][0],'math');assert.equal(ctx.answerHistory.q.correct,true);
});
test('timer uses elapsed time, excludes pause, and submits exam at expiry',()=>{
  let now=10000,tick,submitted=0;
  const state={screen:'examQuiz',countdownLimit:5};
  const ctx={state,window:{},Date:{now:()=>now},setInterval:fn=>{tick=fn;return 1},clearInterval(){},setTimeout(){},formatTime:String,playAlarm(){},submitExamPaper(){submitted++;state.screen='results'},finishQuizAttempt(){throw Error('wrong mode')},document:{getElementById:()=>null,createElement:()=>({style:{},remove(){}}),body:{appendChild(){}}}};
  vm.runInNewContext(section(app,'function startTimer()', 'function getAnsweredQuestionIds('),ctx);
  ctx.startTimer(); now+=2000;ctx.pauseTimer();now+=10000;ctx.resumeTimer();now+=3000;tick();
  assert.equal(state.timerSeconds,5);assert.equal(submitted,1);assert.equal(state.countdownRemaining,0);
});

function timedV2Exam() {
  let now=10000,tick,captures=0;
  const writes=[];
  const question={id:'synthetic_paused_exam',type:'mcq',body:[{type:'text',value:'Synthetic timed exam'}],
    options:[{label:'a'},{label:'b'}],answer:{mode:'single',value:'b'}};
  const attempt=globalThis.MoraV2Attempt.create({moduleKey:'synthetic',contentVersionId:'version_one',ownerId:null,
    questions:[question],mode:'exam',now:()=>now,
    saveAnswer:async(...args)=>{writes.push(['answer',args[1]]);return args.at(-1).operationId;},
    saveSession:async(...args)=>{writes.push(['session',args[4]]);return args.at(-1).operationId;}});
  const state={screen:'examQuiz',questions:[question],current:0,countdownLimit:3,examSubmitted:false,
    v2Attempt:attempt,v2RenderedQuestionId:question.id,
    v2ResponseApi:{getAnswer:()=>{captures++;assert.equal(state.timerPaused,false);return 'b';}}};
  const ctx={state,window:{},Date:{now:()=>now},setInterval:fn=>{tick=fn;return 1;},clearInterval(){},setTimeout(){},
    document:{getElementById:()=>null,createElement:()=>({style:{},remove(){}}),
      body:{classList:{remove(){}},appendChild(){}}},formatTime:String,playAlarm(){},renderApp(){},
    isActiveQuizScreen:()=>['quiz','examQuiz'].includes(state.screen),reportSaveFailure:error=>{throw error}};
  vm.createContext(ctx);
  vm.runInContext(section(app,'function startTimer()', 'function getAnsweredQuestionIds('),ctx);
  vm.runInContext(section(app,'function finishQuizAttempt(', 'window.submitExamPaper ='),ctx);
  return {ctx,state,attempt,writes,advance:ms=>{now+=ms;},tick:()=>tick(),get captures(){return captures;}};
}

test('paused V2 exam finishes with captured or blank response, excluding paused time and saving once',async()=>{
  for(const answered of [true,false]) {
    const h=timedV2Exam();
    if(answered)h.attempt.setAnswer('synthetic_paused_exam','b');
    h.ctx.startTimer();h.advance(2000);h.ctx.pauseTimer();h.advance(60000);
    h.ctx.finishQuizAttempt(true);h.ctx.finishQuizAttempt(true);
    await h.attempt.persist();await Promise.resolve();
    assert.equal(h.captures,0);assert.equal(h.state.screen,'results');assert.equal(h.state.v2SaveStatus,'queued');
    assert.equal(h.state.score,answered?1:0);assert.equal(h.attempt.complete().timeTaken,2);
    assert.equal(h.state.timerSeconds,2);assert.equal(h.state.timerInterval,null);
    assert.deepEqual(h.writes.map(row=>row[0]),['answer','session']);
    assert.equal(h.writes[0][1].value,answered?'b':null);
  }
});

test('active V2 exam still captures the final response and ignores repeat Finish',async()=>{
  const h=timedV2Exam();h.attempt.setAnswer('synthetic_paused_exam','a');
  h.ctx.startTimer();h.advance(1000);h.ctx.finishQuizAttempt(true);h.ctx.finishQuizAttempt(true);
  await h.attempt.persist();
  assert.equal(h.captures,1);assert.equal(h.state.score,1);
  assert.deepEqual(h.writes.map(row=>row[0]),['answer','session']);assert.equal(h.writes[0][1].value,'b');
});

test('V2 timer waits through pause then completes once at resumed expiry',async()=>{
  const h=timedV2Exam();h.ctx.startTimer();h.advance(1000);h.ctx.pauseTimer();h.advance(60000);h.tick();
  assert.equal(h.state.screen,'examQuiz');assert.equal(h.writes.length,0);
  h.ctx.resumeTimer();h.advance(2000);h.tick();h.ctx.finishQuizAttempt(true);await h.attempt.persist();
  assert.equal(h.state.screen,'results');assert.equal(h.state.countdownRemaining,0);
  assert.equal(h.attempt.complete().timeTaken,3);assert.equal(h.state.timerSeconds,3);
  assert.deepEqual(h.writes.map(row=>row[0]),['answer','session']);
});

test('V2 header exposes native pause state and paused exam can finish before the last question',()=>{
  const state={screen:'examQuiz',current:1,questions:[{id:'a'},{id:'b'},{id:'c'}],timerPaused:true};
  const ctx={state,formatTime:String,window:{addEventListener(){}}};
  vm.createContext(ctx);vm.runInContext(section(app,'function renderV2Quiz()', 'function revealV2Navigation('),ctx);
  const paused=ctx.renderV2Quiz();
  assert.match(paused,/<button[^>]+id="pauseTimerBtn"[^>]+aria-pressed="true"[^>]*>Resume<\/button>/);
  assert.match(paused,/role="status">Paused/);
  for(const name of ['prev','next'])assert.match(paused,new RegExp('<button[^>]+class="nav-btn '+name+'"[^>]+disabled'));
  assert.match(paused,/<button[^>]+v2-finish-attempt[^>]*>Finish Attempt<\/button>/);
  assert.doesNotMatch(paused,/<button[^>]+v2-finish-attempt[^>]+disabled/);
  state.screen='quiz';state.answered=false;
  assert.match(ctx.renderV2Quiz(),/<button[^>]+id="btnCheck"[^>]+disabled/);
  state.timerPaused=false;const active=ctx.renderV2Quiz();
  assert.match(active,/aria-pressed="false"[^>]*>Pause<\/button>/);
  assert.doesNotMatch(active,/role="status">Paused/);
});

test('paused V2 navigation refuses stale calls without capturing answers or changing question',()=>{
  let captures=0,renders=0;
  const state={screen:'examQuiz',timerPaused:true,current:1,questions:[{id:'a'},{id:'b'},{id:'c'}],
    v2ResponseApi:{getAnswer:()=>{captures++;return 'b';}},v2RenderedQuestionId:'b',
    v2Attempt:{setAnswer:()=>{captures++;},getAnswer:()=>null}};
  const ctx={state,window:{},document:{getElementById:()=>null},renderApp:()=>{renders++;},finishQuizAttempt:()=>{throw Error('unexpected finish');}};
  vm.createContext(ctx);vm.runInContext(section(app,'function captureV2Draft(', 'function canSubmitV2Drafts(')+section(app,'window.nextQuestion = function()', 'let v2QuestionRenderer'),ctx);
  ctx.window.nextQuestion();ctx.window.prevQuestion();
  assert.equal(state.current,1);assert.equal(captures,0);assert.equal(renders,0);
  state.timerPaused=false;ctx.window.nextQuestion();assert.equal(state.current,2);assert.equal(captures,2);
  ctx.window.prevQuestion();assert.equal(state.current,1);assert.equal(renders,2);
});

test('native V2 buttons keep Enter and Space while paused shortcuts cannot navigate',()=>{
  let handle,prevented=0,advanced=0,toggled=0;
  const state={screen:'quiz',timerPaused:true,answered:true,current:1,v2Attempt:{}};
  const ctx={state,window:{},document:{getElementById:()=>null,addEventListener:(_type,fn)=>{handle=fn;}},
    next:()=>{advanced++;},togglePauseTimer:()=>{toggled++;},renderApp:()=>{throw Error('unexpected redraw');}};
  vm.createContext(ctx);vm.runInContext(section(app,'(function initQuizKeyboard()', 'function _maybeNudgeShortcuts('),ctx);
  const press=(key,button)=>handle({key,altKey:false,target:{tagName:button?'BUTTON':'BODY',closest:()=>button?{}:null},preventDefault:()=>{prevented++;}});
  press('Enter',true);press(' ',true);
  assert.equal(prevented,0);assert.equal(toggled,0);assert.equal(advanced,0);
  press('Enter',false);press('Backspace',false);
  assert.equal(prevented,2);assert.equal(state.current,1);assert.equal(advanced,0);
  press(' ',false);assert.equal(toggled,1);
});

test('the V2 flag shortcut uses the current button outside the picker and never writes legacy flags',()=>{
  let handle,clicks=0,prevented=0;
  const state={screen:'examQuiz',timerPaused:false,v2Attempt:{}};
  const flag={disabled:false,click:()=>{clicks++;}};
  const ctx={state,window:{},document:{getElementById:id=>id==='v2-flag-current'?flag:null,
    addEventListener:(_type,fn)=>{handle=fn;}},
    toggleFlagUI:()=>{throw Error('unexpected legacy flag');}};
  vm.runInNewContext(section(app,'(function initQuizKeyboard()', 'function _maybeNudgeShortcuts('),ctx);
  const press=options=>handle({key:'f',target:{tagName:'BODY'},preventDefault:()=>{prevented++;},...options});
  press({});press({repeat:true});press({ctrlKey:true});
  press({target:{tagName:'SELECT',id:'v2-flag-jump'}});
  flag.disabled=true;press({});
  flag.disabled=false;state.timerPaused=true;press({});
  assert.equal(clicks,1);assert.equal(prevented,1);
});

test('paused V2 question locks all answer controls and refuses delayed self-mark callbacks',()=>{
  let options,writes=0;
  const controls=[{disabled:false},{disabled:false}],host={innerHTML:'',querySelectorAll:()=>controls};
  const q={id:'synthetic_written',answer:{mode:'self_mark'}};
  const attempt={getAnswer:()=>null,feedback:()=>({selfAssessment:'partial'}),state:()=> 'paused',
    setAnswer:()=>{writes++;},selfAssess:()=>{writes++;}};
  const entry={images:{},stimuli:{},questionAssets:()=>[]};
  const state={screen:'quiz',timerPaused:true,current:0,questions:[q],v2Attempt:attempt,v2Entry:entry,answered:true};
  const ctx={state,window:{},document:{getElementById:()=>host},renderer:{renderQuestion:(_host,_q,_data,opts)=>{options=opts;return {
    checkAnswer:()=>{controls.push({disabled:false});}
  };}}};
  vm.createContext(ctx);vm.runInContext(section(app,'let v2QuestionRenderer', 'function renderV2Results()'),ctx);
  vm.runInContext('v2QuestionRenderer=renderer',ctx);ctx.hydrateV2Question();
  assert.equal(options.locked,true);assert.ok(controls.every(c=>c.disabled));
  options.onSelfMark('correct');options.onChange();assert.equal(writes,0);
});
test('profile name-only edit cannot overwrite privacy or creation time',async()=>{
  let sent;const query={update(row){sent=row;return this},eq(){return this},select(){return this},single:async()=>({data:sent})};
  const ctx={isGuest:()=>false,getUserId:()=> 'A',authGeneration:0,dbEnsureUserProfile:async()=>({public_profile:false}),_sb:{from:()=>query},dbRun:async(_,fn)=>fn(),_learningSnapshotCache:null,userProfile:{display_name:'Old'}};
  vm.runInNewContext(section(auth,'async function dbUpdateUserProfile(', 'async function uploadProfileAvatar('),ctx);
  await ctx.dbUpdateUserProfile({display_name:'New',is_admin:true});
  assert.equal(sent.display_name,'New');for(const key of ['public_profile','leaderboard_visible','created_at','is_admin'])assert.ok(!(key in sent));
});
test('out-of-order page responses do not replace newer navigation',async()=>{
  let release,committed=false;const ctx={_renderEpoch:1,authGeneration:1,state:{screen:'history'}};
  vm.runInNewContext(section(app,'function renderAsyncPage(', 'async function loadCurrentSubjectHistory('),ctx);
  const pending=ctx.renderAsyncPage(new Promise(resolve=>{release=resolve}),()=>{committed=true});
  ctx._renderEpoch=2;ctx.state.screen='profile';release('old history');await pending;
  assert.equal(committed,false);
});
test('signup requires a session and recovery form is present',()=>{
  assert.ok(auth.includes('if (signupData?.session?.user)'));
  assert.ok(!auth.includes('signupData?.session?.user || signupData?.user'));
  assert.ok(auth.includes("event === 'PASSWORD_RECOVERY'"));assert.ok(auth.includes('_sb.auth.updateUser({ password })'));
});

test('offline answer history overlays pending work but preserves newer cloud answers',async()=>{
  const pending=[{type:'answer',occurredAt:'2026-01-02T00:00:00Z',payload:{subject:'math',questionId:'q',selected:1,correct:true,answerFormat:'canonical-v1'}},{type:'answer',occurredAt:'2025-01-01T00:00:00Z',payload:{subject:'math',questionId:'newer',selected:0}},{type:'answer',occurredAt:'2026-01-02T00:00:00Z',payload:{subject:'fluid',questionId:'other',selected:1}}];
  let offline=false;
  const query={select(){return this},eq(){return this},then(resolve){resolve(offline?{error:{message:'offline'}}:{data:[{question_id:'newer',selected:'2',answered_at:'2026-01-01',answer_format:'canonical-v1'}]})}};
  const ctx={isGuest:()=>false,getUserId:()=> 'A',authGeneration:0,_sb:{from:()=>query},dbRun:(_,fn)=>fn(),window:{MoraProgressOutbox:{pending:async uid=>{assert.equal(uid,'A');return pending}}}};
  vm.runInNewContext(section(auth,'async function dbLoadAnswerHistory(', 'async function dbSendProgressOperation('),ctx);
  let result=await ctx.dbLoadAnswerHistory('math');assert.equal(result.q.selected,1);assert.equal(result.newer.selected,2);assert.ok(!result.other);
  offline=true;result=await ctx.dbLoadAnswerHistory('math');assert.equal(result.q.correct,true);
});

test('exam owned by A never changes B history after switching accounts',()=>{
  const state={screen:'examQuiz',examSubmitted:false,currentSubject:'math',appMode:'fullpaper',questions:[{id:'q',opts:['A','B'],ans:0}],examAnswers:{q:0},timerSeconds:10,countdownLimit:60};
  const owners=[];
  const ctx={state,window:{MoraQuestionRuntime:globalThis.MoraQuestionRuntime},getUserId:()=> 'B',answerHistory:{},document:{getElementById:()=>null,body:{classList:{remove(){}}}},stopTimer(){},isActiveQuizScreen:()=>true,renderApp(){},saveAttemptMetadata:()=>({userId:'A'}),canonicalAnswer:(_,i)=>i,saveExamAnswer:async(...args)=>owners.push(args.at(-1).userId),saveCompletedQuizSession:async(...args)=>owners.push(args.at(-1).userId),reportSaveFailure:error=>{throw error}};
  vm.runInNewContext(section(app,'function finishQuizAttempt(', 'window.submitExamPaper ='),ctx);ctx.finishQuizAttempt(true);
  assert.equal(Object.keys(ctx.answerHistory).length,0);assert.deepEqual(owners,['A','A']);
});

test('practice count applies to unit mode but never truncates a full paper',()=>{
  const pool=Array.from({length:53},(_,id)=>({id,opts:['a','b'],ans:0}));
  for(const mode of ['pastpaper','fullpaper']) {
    const state={appMode:mode,count:20};
    const ctx={state,getPracticeQuizPool:()=>({pool,fullScope:pool}),isSyntheticDevSubject:()=>false,isSyntheticDevQuestion:()=>false,getAnsweredQuestionIds:()=>[],clearBrowseState(){},resetQuizAttemptState(){},limitQuestionCount:p=>p.slice(0,state.count),subj:()=>({}),ensureActiveQuizHistoryEntry(){},startTimer(){},renderApp(){},setTimeout(){},_maybeNudgeShortcuts(){}};
    ctx.window={};
    vm.runInNewContext(section(app,'function startQuiz(', 'function startTargetQuiz('),ctx);ctx.startQuiz();
    assert.equal(state.questions.length,mode==='fullpaper'?53:20);
  }
});

test('practice answer reveal keeps the question DOM and updates feedback in place',()=>{
  const classes=[new Set(),new Set()];
  const buttons=classes.map(set=>({disabled:false,classList:{toggle:(name,on)=>on?set.add(name):set.delete(name)}}));
  const feedback={textContent:''},explanation={style:{display:'none'},querySelector:()=>feedback};
  const nextButton={style:{display:'none'}},score={textContent:'0'},answered={textContent:'/ 0'};
  let removed=false;
  const card={querySelectorAll:()=>buttons,querySelector:key=>({'.explanation':explanation,'.next-btn':nextButton,
    '.prev-answer-tag':{remove(){removed=true}}})[key]};
  const ctx={state:{score:1,results:[{}]},document:{querySelector:()=>card,
    getElementById:key=>({'quiz-score-value':score,'quiz-answered-value':answered})[key]}};
  vm.runInNewContext(section(app,'function revealPracticeAnswer(', 'function selectAnswer('),ctx);
  assert.equal(ctx.revealPracticeAnswer({opts:['A','B'],ans:1},1),true);
  assert.equal(buttons.every(button=>button.disabled),true);
  assert.equal(classes[1].has('correct'),true);
  assert.equal(explanation.style.display,'');assert.equal(nextButton.style.display,'');
  assert.equal(score.textContent,'1');assert.equal(answered.textContent,'/ 1');assert.equal(removed,true);
});

test('V2 practice feedback adds next navigation without rebuilding the question',()=>{
  let nextButton=null,advanced=0;
  const check={remove(){}};
  const nav={querySelector:key=>key==='#btnCheck'?check:nextButton,
    append:button=>{nextButton=button}};
  const ctx={state:{screen:'quiz',current:0,questions:[{},{}]},window:{nextQuestion:()=>{advanced++}},refreshV2FlagPicker(){},
    document:{querySelector:()=>nav,createElement:()=>({addEventListener(_,fn){this.click=fn}})}};
  vm.runInNewContext(section(app,'function revealV2Navigation(', 'function checkV2Answer('),ctx);
  assert.equal(ctx.revealV2Navigation(),true);assert.equal(nextButton.className,'nav-btn next');
  nextButton.click();assert.equal(advanced,1);
  assert.equal(ctx.revealV2Navigation(),true);
});

function learningHarness(clock={setTimeout,clearTimeout}){
 const calls=[],rows={quiz_sessions:[{total:3,score:2}]},queued=[];let failing=null,switched=false,syncs=0;
 const c={Date,...clock,window:{MoraProgressOutbox:{pending:async()=>queued.slice()}},authGeneration:1,_learningSnapshotCache:null,_learningSnapshotAt:0,_learningSnapshotRequest:0,
  isGuest:()=>false,getUserId:()=> 'synthetic-a',dbEnsureUserProfile:async()=>({id:'synthetic-a'}),
  dbRun:async(_name,fn)=>fn(),dbSyncAchievements:async()=>{syncs++;},
  lpAggregateLearning:(_p,sessions)=>({totals:{totalQuizzes:sessions.length}}),
  _sb:{from(table){calls.push(table);return {select(){return this;},eq(){return this;},order(){return this;},limit(){return this;},then(resolve){
   if(switched)c.authGeneration++;
   resolve(failing==='all'||failing===table?{error:{message:'Synthetic read failure'}}:{data:rows[table]||[]});
  }};}}};
 vm.createContext(c);vm.runInContext(section(auth,'function lpMergeLearningSessions(', 'async function dbSyncAchievements('),c);
 return {c,calls,rows,queued,fail:v=>failing=v,switchDuringRead:()=>switched=true,get syncs(){return syncs;}};
}
test('failed/partial analytics reads preserve confirmed cache and recover without caching zeros',async()=>{
 for(const failure of ['all','quiz_sessions','question_performance','answer_history','user_achievements','v2_quiz_sessions']){
  const f=learningHarness();f.fail(failure);
  await assert.rejects(f.c.dbLoadLearningSnapshot(),/Progress could not be loaded/);
  assert.equal(f.c._learningSnapshotCache,null);assert.equal(f.syncs,0);
  f.fail(null);const recovered=await f.c.dbLoadLearningSnapshot();assert.equal(recovered.totals.totalQuizzes,1);
  const age=f.c._learningSnapshotAt;f.fail(failure);
  await assert.rejects(f.c.dbLoadLearningSnapshot(true),/Progress could not be loaded/);
  assert.equal(f.c._learningSnapshotCache,recovered);assert.equal(f.c._learningSnapshotAt,age);assert.equal(f.syncs,1);
 }
 const f=learningHarness();f.switchDuringRead();await assert.rejects(f.c.dbLoadLearningSnapshot(),/Account changed/);assert.equal(f.c._learningSnapshotCache,null);
});
test('analytics read failures render an explicit Retry page through the actual async page handler',async()=>{
 const f=learningHarness();f.fail('quiz_sessions');const node={innerHTML:''};
 Object.assign(f.c,{_renderEpoch:0,state:{screen:'analytics'},document:{getElementById:()=>node},lpEscape:String});
 vm.runInContext(section(app,'function renderAsyncPage(', 'async function loadCurrentSubjectHistory('),f.c);
 await f.c.renderAsyncPage(f.c.dbLoadLearningSnapshot(),()=>assert.fail('Failed reads cannot commit analytics'));
 assert.match(node.innerHTML,/Progress could not be loaded/);assert.match(node.innerHTML,/>Retry</);
});
test('streaks use consistent local calendar dates across midnight, DST and year boundaries',()=>{
 const original=process.env.TZ;
 try{
  const run=(zone,now,dates)=>{process.env.TZ=zone;const RealDate=Date;
   class FixedDate extends RealDate{constructor(...args){super(...(args.length?args:[now]));}}
   const c={Date:FixedDate};vm.createContext(c);vm.runInContext(section(auth,'function lpComputeStreaks(', 'function lpAggregateLearning('),c);
   return c.lpComputeStreaks(dates.map(completed_at=>({completed_at})));
  };
  assert.equal(run('Asia/Colombo','2026-10-30T06:30:00Z',['2026-10-30T06:00:00Z']).current,1);
  assert.equal(run('Asia/Colombo','2026-10-30T00:15:00+05:30',['2026-10-30T00:05:00+05:30','2026-10-29T20:00:00+05:30']).current,2);
  assert.equal(run('America/New_York','2026-03-09T12:00:00-04:00',['2026-03-09T09:00:00-04:00','2026-03-08T09:00:00-04:00','2026-03-07T09:00:00-05:00']).current,3);
  assert.equal(run('UTC','2027-01-01T12:00:00Z',['2027-01-01T10:00:00Z','2026-12-31T10:00:00Z']).current,2);
  assert.equal(run('Asia/Colombo','2026-10-30T12:00:00+05:30',['2026-10-29T12:00:00+05:30']).current,1);
  assert.equal(run('UTC','2026-10-30T12:00:00Z',['2026-10-27T10:00:00Z']).current,0);
 }finally{if(original===undefined)delete process.env.TZ;else process.env.TZ=original;}
});

function learningAggregateHarness(){
 const c={Date,SUBJECTS:{},LEARNING_ACHIEVEMENTS:[{id:'perfect',metric:'perfectScores',target:1},{id:'accuracy',metric:'accuracy',target:80},{id:'first',metric:'totalQuizzes',target:1}],lpQuestionIndex:()=>({}),lpPct:(a,b)=>b>0?Math.round(a/b*100):0,lpSubjectLabel:String};
 vm.createContext(c);vm.runInContext(section(auth,'function lpComputeStreaks(', 'async function dbLoadLearningSnapshot('),c);return c;
}
test('V2 cloud and queued sessions contribute activity once while manual work stays out of percentages',()=>{
 const c=learningAggregateHarness(),date=new Date().toISOString();
 const legacy=[{subject:'math',total:2,score:1,time_taken:10,completed_at:date}];
 const rows=[{operation_id:'auto',module_key:'synthetic-v2',client_automatic_correct:2,client_automatic_total:3,manual_total:2,manual_completed:1,time_taken:20,completed_at:date}];
 const op=(id,user='A')=>({operationId:id,userId:user,type:'v2_session',occurredAt:date,payload:{moduleKey:'manual',automaticCorrect:0,automaticTotal:0,manualTotal:3,manualCompleted:2,timeTaken:30}});
 const sessions=c.lpMergeLearningSessions(legacy,rows,[op('auto'),op('manual'),op('foreign','B')],'A');
 assert.equal(sessions.length,3);assert.equal(legacy.length,1);assert.equal(rows.length,1);
 const s=c.lpAggregateLearning({},sessions,[],[],[]);
 assert.equal(s.totals.totalQuizzes,3);assert.equal(s.totals.totalStudyTime,60);
 assert.equal(s.totals.totalQuestions,5);assert.equal(s.totals.totalCorrect,3);assert.equal(s.totals.totalIncorrect,2);
 assert.equal(s.totals.accuracy,60);assert.equal(s.totals.averageScore,58);assert.equal(s.totals.bestScore,67);
 assert.equal(s.totals.manualTotal,5);assert.equal(s.totals.manualCompleted,3);assert.equal(s.totals.currentStreak,1);
 assert.equal(s.bySubject.manual.accuracy,null);assert.equal(s.bySubject.manual.averageScore,null);
 assert.equal(s.bySubject['synthetic-v2'].manualCompleted,1);
});
test('manual-only activity has no percentage and cannot unlock score achievements',()=>{
 const c=learningAggregateHarness(),rows=[{subject:'manual',score:0,total:0,manual_total:3,manual_completed:2,time_taken:12,completed_at:new Date().toISOString()}];
 const s=c.lpAggregateLearning({},rows,[],[],[]);
 for(const key of ['accuracy','bestScore','averageScore'])assert.equal(s.totals[key],null,key);
 assert.equal(s.totals.totalIncorrect,0);assert.equal(s.totals.totalQuizzes,1);
 assert.equal(s.achievements.find(a=>a.id==='perfect').unlocked,false);assert.equal(s.achievements.find(a=>a.id==='accuracy').unlocked,false);
 assert.equal(s.achievements.find(a=>a.id==='first').unlocked,true);
});

// Observe the data sent to the shared Home view. Its real markup and controls
// are exercised by desktop-home.test.cjs and the native Home fixture.
const homeView = {
  mount() {},
  render(data) {
    const accuracy = data.accuracy === null ? '' : '<span>'+data.accuracy+'%</span>';
    const manual = data.manualTotal ? '<p>Manual work completed: '+data.manualCompleted+' / '+data.manualTotal+'</p>' : '';
    return data.progressNotice + accuracy + manual;
  }
};

test('manual-only Home and Analytics show an unscored state rather than null or zero percent',async()=>{
 const c=learningAggregateHarness();const snapshot=c.lpAggregateLearning({},[{subject:'manual',score:0,total:0,manual_total:3,manual_completed:2,time_taken:12,completed_at:new Date().toISOString()}],[],[],[]);
 Object.assign(c,{window:c,_navigationEpoch:0,authReady:true,isGuest:()=>false,isLoggedIn:()=>true,state:{},localStorage:{getItem:()=>null},escapeHTML:String,lpEscape:String,lpSubjectIcon:()=>'*',formatTime:String,subjectTotalCount:()=>0,curriculumHelpersReady:()=>true,ensureCurriculumHomeSelection:()=>({semesters:[]}),_learningSnapshotCache:snapshot,dbLoadLearningSnapshot:async()=>snapshot});
 c.MoraSemesterEnrollments={snapshot:()=>({status:'ready',ids:[]})};c.MoraDesktopHome=homeView;
 vm.runInContext(section(auth,'function lpScoreLabel(', 'function lpSubjectLabel(')+section(auth,'function lpMetricCards(', 'async function renderProfilePage(')+section(auth,'async function renderAnalyticsPage(', 'async function renderWeakAreasPage('),c);
 vm.runInContext(section(app,'function renderLanding()', 'function renderEnrollmentCatalog()'),c);
  c.window.matchMedia=()=>({matches:false});
  c.document={addEventListener(){}};
  vm.runInContext(fs.readFileSync('js/app_desktop_ui.js','utf8'),c);
 const home=c.renderLanding(),analytics=await c.renderAnalyticsPage();
 assert.match(home,/Manual work completed: 2 \/ 3/);assert.match(analytics,/Manual work completed/);
 assert.doesNotMatch(home,/null%|NaN%|>0%/);assert.doesNotMatch(analytics,/null%|NaN%|>0%/);
 assert.match(analytics,/\u2014/);
});

test('global snapshot reads V2 sessions and merges owner pending receipts without duplication',async()=>{
 const f=learningHarness(),date=new Date().toISOString();
 f.rows.v2_quiz_sessions=[{operation_id:'saved',module_key:'v2',client_automatic_correct:1,client_automatic_total:2,completed_at:date}];
 const op=(id,user='synthetic-a')=>({operationId:id,userId:user,type:'v2_session',occurredAt:date,payload:{moduleKey:'v2',automaticCorrect:1,automaticTotal:2}});
 f.queued.push(op('saved'),op('pending'),op('foreign','other-user'));
 const s=await f.c.dbLoadLearningSnapshot();assert.ok(f.calls.includes('v2_quiz_sessions'));
 assert.equal(s.totals.totalQuizzes,3,'one legacy plus two unique owned V2 sessions');
 const changed=learningHarness();changed.c.window.MoraProgressOutbox.pending=async()=>{changed.c.authGeneration++;return [];};
 await assert.rejects(changed.c.dbLoadLearningSnapshot(),/Account changed/);assert.equal(changed.c._learningSnapshotCache,null);
});

function homeProgressHarness(){
 let owner='A',generation=1;const loads=[];
 const c={SUBJECTS:{},state:{screen:'landing'},_navigationEpoch:0,_learningSnapshotCache:null,authReady:true,
  isLoggedIn:()=>owner!==null,getUserId:()=>owner,authGeneration:generation,subjectTotalCount:()=>0,
  localStorage:{getItem:()=>null},curriculumHelpersReady:()=>true,ensureCurriculumHomeSelection:()=>({semesters:[]}),escapeHTML:String,window:null,
  dbLoadLearningSnapshot:()=>new Promise((resolve,reject)=>loads.push({resolve,reject})),renderApp:()=>{c.lastHtml=c.renderLanding();}};
 c.window=c;c.MoraSemesterEnrollments={snapshot:()=>({status:'ready',ids:[]})};c.MoraDesktopHome=homeView;vm.createContext(c);
 vm.runInContext(section(app,'function renderLanding()', 'function renderEnrollmentCatalog()'),c);
 return {c,loads,switchTo:id=>{owner=id;c.authGeneration=++generation;},paint:()=>{c.renderApp();return c.lastHtml;}};
}
const homeTick=()=>new Promise(resolve=>setImmediate(resolve));
test('Home shows unknown progress, deduplicates loads, exposes failure and retries to confirmed values',async()=>{
 const f=homeProgressHarness();let html=f.paint();assert.match(html,/Loading your progress/);assert.doesNotMatch(html,/>0%/);
 f.paint();f.paint();await homeTick();assert.equal(f.loads.length,1);
 f.loads[0].reject(Error('Synthetic offline'));await homeTick();html=f.c.lastHtml;
 assert.match(html,/Progress is unavailable/);assert.match(html,/Retry progress/);assert.doesNotMatch(html,/>0%/);
 f.paint();await homeTick();assert.equal(f.loads.length,1,'an error does not create an automatic retry loop');
 f.c.state.landingProgress.status='idle';f.paint();await homeTick();assert.equal(f.loads.length,2);
 f.c._learningSnapshotCache={totals:{totalQuestions:5,totalCorrect:4,accuracy:80,currentStreak:2},bySubject:{}};
 f.loads[1].resolve(f.c._learningSnapshotCache);await homeTick();html=f.c.lastHtml;
 assert.match(html,/>80%/);assert.doesNotMatch(html,/Loading your progress|Progress is unavailable/);
});
test('late Home failures cannot replace a newer account view and guests keep genuine zero state',async()=>{
 const f=homeProgressHarness();f.paint();await homeTick();f.switchTo('B');f.paint();await homeTick();assert.equal(f.loads.length,2);
 f.loads[0].reject(Error('Old account'));await homeTick();assert.equal(f.c.state.landingProgress.status,'loading');
 assert.doesNotMatch(f.paint(),/Progress is unavailable/);
 f.switchTo(null);const guest=f.paint();assert.doesNotMatch(guest,/Loading your progress|Progress is unavailable/);assert.match(guest,/>0%/);
 f.loads[1].reject(Error('Signed out'));await homeTick();assert.doesNotMatch(f.c.lastHtml,/Progress is unavailable/);
});

test('Home waits for session resolution before displaying guest zero progress',()=>{
 const f=homeProgressHarness();f.switchTo(null);f.c.authReady=false;
 assert.match(f.paint(),/Loading your progress/);assert.doesNotMatch(f.c.lastHtml,/>0%/);
 f.c.authReady=true;assert.doesNotMatch(f.paint(),/Loading your progress/);assert.match(f.c.lastHtml,/>0%/);
});

function progressDeadlineClock(){
 const timers=new Map();let id=0;
 return {setTimeout(fn,ms){assert.equal(ms,10000);timers.set(++id,fn);return id;},clearTimeout(key){timers.delete(key);},expire(){for(const [key,fn] of [...timers]){timers.delete(key);fn();}},get size(){return timers.size;}};
}
test('a stalled profile has a snapshot deadline and cannot launch late progress reads',async()=>{
 const clock=progressDeadlineClock(),f=learningHarness(clock);let release;
 f.c.dbEnsureUserProfile=()=>new Promise(r=>release=r);
 const pending=f.c.dbLoadLearningSnapshot();await homeTick();assert.equal(clock.size,1);
 clock.expire();await assert.rejects(pending,/timed out/);assert.equal(f.c._learningSnapshotCache,null);assert.equal(f.syncs,0);
 release({id:'synthetic-a'});await homeTick();assert.equal(f.calls.length,0);
 f.c.dbEnsureUserProfile=async()=>({id:'synthetic-a'});assert.equal((await f.c.dbLoadLearningSnapshot()).totals.totalQuizzes,1);assert.equal(clock.size,0);
});
test('stalled progress or pending-storage reads time out without overwriting a successful retry',async()=>{
 for(const phase of ['queries','pending']){
  const clock=progressDeadlineClock(),f=learningHarness(clock);let release;
  const confirmed=await f.c.dbLoadLearningSnapshot(),confirmedAt=f.c._learningSnapshotAt;
  if(phase==='queries')f.c.dbRun=async(name,fn)=>name==='learning sessions'?new Promise(r=>release=r):fn();
  else f.c.window.MoraProgressOutbox.pending=()=>new Promise(r=>release=r);
  const pending=f.c.dbLoadLearningSnapshot(true);await homeTick();clock.expire();await assert.rejects(pending,/timed out/);
  assert.equal(f.c._learningSnapshotCache,confirmed);assert.equal(f.c._learningSnapshotAt,confirmedAt);assert.equal(f.syncs,1);
  f.c.dbRun=async(_name,fn)=>fn();f.c.window.MoraProgressOutbox.pending=async()=>[];
  const recovered=await f.c.dbLoadLearningSnapshot(true);const age=f.c._learningSnapshotAt;
  release(phase==='queries'?{data:[{total:99,score:99}]}:[]);await homeTick();
  assert.equal(f.c._learningSnapshotCache,recovered);assert.equal(f.c._learningSnapshotAt,age);assert.equal(f.syncs,2);assert.equal(clock.size,0);
 }
});


test('subject and overall averages round only after averaging automatic attempt percentages',()=>{
 const c=learningAggregateHarness(),date=new Date().toISOString();
 const sessions=[{subject:'synthetic',score:1,total:6,completed_at:date},{subject:'synthetic',score:1,total:2,completed_at:date},
  {subject:'synthetic',score:0,total:0,manual_total:2,manual_completed:1,completed_at:date}];
 const s=c.lpAggregateLearning({},sessions,[],[],[]),subject=s.bySubject.synthetic;
 assert.equal(s.totals.averageScore,33);assert.equal(subject.averageScore,33);
 assert.equal(subject.bestScore,50);assert.equal(subject.accuracy,25);
 assert.equal(subject.manualCompleted,1);assert.equal(subject.quizzes,3);
});

test('daily analytics group completed attempts by local calendar day across midnight, DST and year boundaries',()=>{
 const original=process.env.TZ;
 try{
  const cases=[
   ['Asia/Colombo',['2026-10-29T19:15:00Z','2026-10-30T12:00:00Z','2026-10-29T18:00:00Z'],[['2026-10-29',1],['2026-10-30',2]]],
   ['America/New_York',['2026-10-30T02:00:00Z','2026-10-29T12:00:00Z','2026-10-30T12:00:00Z'],[['2026-10-29',2],['2026-10-30',1]]],
   ['America/New_York',['2026-11-01T05:30:00Z','2026-11-01T06:30:00Z','2026-11-02T12:00:00Z'],[['2026-11-01',2],['2026-11-02',1]]],
   ['Asia/Colombo',['2026-12-31T19:00:00Z','2027-01-01T12:00:00Z'],[['2027-01-01',2]]],
   ['UTC',['2026-10-29T19:15:00Z','2026-10-30T12:00:00Z'],[['2026-10-29',1],['2026-10-30',1]]]
  ];
  for(const [zone,dates,expected] of cases){
   process.env.TZ=zone;const c=learningAggregateHarness();
   const sessions=dates.map(completed_at=>({subject:'synthetic',score:1,total:2,time_taken:10,completed_at}));
   const s=c.lpAggregateLearning({},sessions,[],[],[]);
   assert.deepEqual(Array.from(s.trends,t=>[t.date,t.quizzes]),expected,zone);
   assert.equal(s.trends.reduce((n,t)=>n+t.time,0),dates.length*10);
   assert.ok(s.trends.every(t=>t.accuracy===50));
  }
 }finally{if(original===undefined)delete process.env.TZ;else process.env.TZ=original;}
});

test('Analytics labels retain their calendar date in timezones west of UTC',async()=>{
 const original=process.env.TZ;
 try{
  process.env.TZ='America/New_York';const c=learningAggregateHarness();
  Object.assign(c,{window:{matchMedia:()=>({matches:false})},document:{addEventListener(){}},isGuest:()=>false,lpEscape:String,lpSubjectIcon:()=>'*',formatTime:String});
  vm.runInContext(fs.readFileSync('js/app_desktop_ui.js','utf8'),c);
  const snapshot=c.lpAggregateLearning({},[{subject:'synthetic',score:1,total:2,completed_at:'2026-10-30T12:00:00Z'}],[],[],[]);
  c.dbLoadLearningSnapshot=async()=>snapshot;
  vm.runInContext(section(auth,'function lpScoreLabel(', 'function lpSubjectLabel(')+section(auth,'function lpMetricCards(', 'async function renderProfilePage(')+section(auth,'async function renderAnalyticsPage(', 'async function renderWeakAreasPage('),c);
  const html=await c.renderAnalyticsPage(),trend=html.split('<h2>Accuracy trend</h2>')[1].split('</section>')[0];
  assert.match(trend,/>30 Oct</);assert.doesNotMatch(trend,/>29 Oct</);
 }finally{if(original===undefined)delete process.env.TZ;else process.env.TZ=original;}
});


test('an undated attempt keeps its aggregate activity without breaking valid daily trends',()=>{
 const c=learningAggregateHarness();
 const s=c.lpAggregateLearning({},[{subject:'synthetic',score:1,total:2,time_taken:10,completed_at:'invalid'},
  {subject:'synthetic',score:1,total:2,time_taken:10,completed_at:'2026-10-30T12:00:00Z'}],[],[],[]);
 assert.equal(s.totals.totalQuizzes,2);assert.equal(s.totals.totalQuestions,4);assert.equal(s.totals.totalStudyTime,20);
 assert.equal(s.trends.length,1);assert.equal(s.trends[0].quizzes,1);
 assert.equal(s.trends[0].accuracy,50);
});


test('older progress reads cannot replace newer confirmed snapshots or sync stale achievements',async()=>{
 const f=learningHarness();let release,first=true;
 f.c.dbRun=async(name,fn)=>name==='learning sessions'&&first?(first=false,new Promise(r=>release=r)):fn();
 const older=f.c.dbLoadLearningSnapshot(true);await homeTick();
 f.rows.quiz_sessions=[{total:2,score:1},{total:3,score:2}];
 const newer=await f.c.dbLoadLearningSnapshot(true),age=f.c._learningSnapshotAt;
 release({data:[{total:2,score:1}]});await assert.rejects(older,/superseded/);
 assert.equal(f.c._learningSnapshotCache,newer);assert.equal(f.c._learningSnapshotAt,age);
 assert.equal(newer.totals.totalQuizzes,2);assert.equal(f.syncs,1);
});

test('an older successful read cannot turn a newer failed refresh into confirmed success',async()=>{
 const f=learningHarness(),confirmed=await f.c.dbLoadLearningSnapshot();let release,first=true;
 const age=f.c._learningSnapshotAt;
 f.c.dbRun=async(name,fn)=>name==='learning sessions'&&first?(first=false,new Promise(r=>release=r)):fn();
 const older=f.c.dbLoadLearningSnapshot(true);await homeTick();f.fail('quiz_sessions');
 await assert.rejects(f.c.dbLoadLearningSnapshot(true),/Progress could not be loaded/);
 release({data:[]});await assert.rejects(older,/superseded/);
 assert.equal(f.c._learningSnapshotCache,confirmed);assert.equal(f.c._learningSnapshotAt,age);assert.equal(f.syncs,1);
});

test('Home refreshes expired snapshots once, retains confirmed values on failure and retries explicitly',async()=>{
 const f=homeProgressHarness(),snapshot={totals:{totalQuestions:5,totalCorrect:4,accuracy:80,currentStreak:2},bySubject:{}};
 f.c._learningSnapshotCache=snapshot;f.c._learningSnapshotAt=Date.now()-120000;
 assert.match(f.paint(),/Refreshing your progress/);assert.match(f.c.lastHtml,/>80%/);
 f.paint();f.paint();await homeTick();assert.equal(f.loads.length,1);
 f.loads[0].reject(Error('Synthetic offline'));await homeTick();
 assert.match(f.c.lastHtml,/Showing previously loaded progress/);assert.match(f.c.lastHtml,/Retry progress/);
 assert.match(f.c.lastHtml,/>80%/);assert.equal(f.c._learningSnapshotCache,snapshot);
 f.paint();await homeTick();assert.equal(f.loads.length,1);
 f.c.state.landingProgress.status='idle';f.paint();await homeTick();assert.equal(f.loads.length,2);
 f.c._learningSnapshotCache={totals:{totalQuestions:10,totalCorrect:9,accuracy:90,currentStreak:3},bySubject:{}};
 f.c._learningSnapshotAt=Date.now();f.loads[1].resolve(f.c._learningSnapshotCache);await homeTick();
 assert.match(f.c.lastHtml,/>90%/);assert.doesNotMatch(f.c.lastHtml,/Refreshing your progress|Retry progress|previously loaded/);
 f.paint();await homeTick();assert.equal(f.loads.length,2);
});

test('Home uses fresh progress without requesting a refresh and refreshes at the sixty-second boundary',async()=>{
 const f=homeProgressHarness(),now=Date.now();f.c.Date={now:()=>now};
 f.c._learningSnapshotCache={totals:{totalQuestions:5,totalCorrect:4,accuracy:80,currentStreak:1},bySubject:{}};
 f.c._learningSnapshotAt=now-59999;assert.doesNotMatch(f.paint(),/Refreshing/);await homeTick();assert.equal(f.loads.length,0);
 f.c._learningSnapshotAt=now-60000;assert.match(f.paint(),/Refreshing/);await homeTick();assert.equal(f.loads.length,1);
});


test('actual Home and snapshot loader recover an expired cache through deadline, Retry and fresh metadata',async()=>{
 const h=homeProgressHarness(),f=learningHarness(),clock=progressDeadlineClock(),c=h.c;
 Object.assign(c,{...clock,isGuest:()=>false,dbEnsureUserProfile:f.c.dbEnsureUserProfile,dbRun:()=>new Promise(()=>{}),
  dbSyncAchievements:async()=>{},_sb:f.c._sb,_learningSnapshotRequest:0,_learningSnapshotAt:Date.now()-120000,
  lpQuestionIndex:()=>({}),LEARNING_ACHIEVEMENTS:[],lpPct:(a,b)=>b?Math.round(a/b*100):0,lpSubjectLabel:String});
 c.MoraProgressOutbox={pending:async()=>[]};
 c._learningSnapshotCache={totals:{totalQuestions:5,totalCorrect:4,accuracy:80,currentStreak:1},bySubject:{}};
 vm.runInContext(section(auth,'function lpComputeStreaks(', 'async function dbSyncAchievements('),c);
 assert.match(h.paint(),/Refreshing your progress/);await homeTick();assert.equal(clock.size,1);
 clock.expire();await homeTick();assert.match(c.lastHtml,/Showing previously loaded progress/);assert.match(c.lastHtml,/>80%/);
 c.dbRun=async(_name,fn)=>fn();f.rows.quiz_sessions=[{subject:'synthetic',total:10,score:9,time_taken:12,completed_at:new Date().toISOString()}];
 c.state.landingProgress.status='idle';h.paint();await homeTick();
 assert.match(c.lastHtml,/>90%/);assert.equal(c._learningSnapshotCache.totals.totalQuestions,10);
 assert.doesNotMatch(c.lastHtml,/Refreshing|previously loaded|Retry progress/);assert.equal(clock.size,0);
});


test('an older response arriving first cannot commit while the latest progress read is pending',async()=>{
 const f=learningHarness(),confirmed=await f.c.dbLoadLearningSnapshot(),releases=[];
 f.c.dbRun=async(name,fn)=>name==='learning sessions'?new Promise(r=>releases.push(r)):fn();
 const older=f.c.dbLoadLearningSnapshot(true);await homeTick();
 const newer=f.c.dbLoadLearningSnapshot(true);await homeTick();
 releases[0]({data:[]});await assert.rejects(older,/superseded/);
 assert.equal(f.c._learningSnapshotCache,confirmed);assert.equal(f.syncs,1);
 releases[1]({data:[{total:2,score:1},{total:2,score:2}]});const result=await newer;
 assert.equal(f.c._learningSnapshotCache,result);assert.equal(result.totals.totalQuizzes,2);assert.equal(f.syncs,2);
});


test('a newly queued completion supersedes earlier snapshot reads before they can repopulate stale cache',async()=>{
 const f=learningHarness();let release;
 f.c.Event=class{constructor(type){this.type=type;}};f.c.crypto={randomUUID:()=> 'synthetic-new-session'};
 f.c.window.dispatchEvent=()=>{};f.c.window.MoraProgressOutbox.enqueue=async op=>f.queued.push(op);
 vm.runInContext(section(auth,'async function queueProgress(', 'async function dbSaveAnswer('),f.c);
 f.c.dbRun=async(name,fn)=>name==='learning V2 sessions'?new Promise(r=>release=r):fn();
 const earlier=f.c.dbLoadLearningSnapshot();await homeTick();
 const date=new Date().toISOString();
 await f.c.queueProgress('v2_session',{moduleKey:'synthetic',automaticCorrect:1,automaticTotal:2},{occurredAt:date});
 f.rows.v2_quiz_sessions=[{operation_id:f.queued[0].operationId,module_key:'synthetic',client_automatic_correct:1,client_automatic_total:2,completed_at:date}];
 f.queued.splice(0);release({data:[]});await assert.rejects(earlier,/superseded/);
 assert.equal(f.c._learningSnapshotCache,null);assert.equal(f.syncs,0);
 f.c.dbRun=async(_name,fn)=>fn();const fresh=await f.c.dbLoadLearningSnapshot();
 assert.equal(fresh.totals.totalQuizzes,2);assert.equal(f.syncs,1);
});

test('snapshot keeps queued receipts that finish replaying between pending and cloud reads, without double counting',async()=>{
 for(const cloudAlreadyContainsReceipt of [false,true]){
  const f=learningHarness(),date=new Date().toISOString();let release;
  const operation={userId:'synthetic-a',operationId:'synthetic-offline-receipt',type:'v2_session',occurredAt:date,payload:{moduleKey:'synthetic',automaticCorrect:1,automaticTotal:2}};
  f.queued.push(operation);
  f.c.dbRun=async(name,fn)=>name==='learning V2 sessions'?new Promise(r=>release=r):fn();
  const loading=f.c.dbLoadLearningSnapshot();await homeTick();
  f.queued.splice(0);release({data:cloudAlreadyContainsReceipt?[{operation_id:operation.operationId,module_key:'synthetic',client_automatic_correct:1,client_automatic_total:2,completed_at:date}]:[]});
  const snapshot=await loading;assert.equal(snapshot.totals.totalQuizzes,2);assert.equal(f.syncs,1);
 }
});


function accountStatsHarness(sessions,guest=false){
 const c=learningAggregateHarness();
 Object.assign(c,{isGuest:()=>guest,getGuestSessions:()=>sessions.legacy||[],getGuestV2Sessions:()=>sessions.queued||[],
  lpEscape:value=>String(value).replace(/</g,'&lt;').replace(/>/g,'&gt;')});
 c.dbLoadLearningSnapshot=async()=>c.lpAggregateLearning({},c.lpMergeLearningSessions(sessions.legacy||[],sessions.v2||[],[],null),[],[],[]);
 vm.runInContext(section(auth,'function v2SessionRow(', 'async function dbLoadV2History(')+section(auth,'function lpScoreLabel(', 'function lpSubjectLabel(')+section(auth,'async function dbLoadStats(', '// ── Weak questions')+section(auth,'async function renderStats(', '// ── Boot:'),c);
 return c;
}

test('Statistics includes published attempts, uses automatic denominators and separates manual-only activity',async()=>{
 const date=new Date().toISOString();
 const row={module_key:'synthetic',operation_id:'published',client_automatic_correct:1,client_automatic_total:2,manual_total:3,manual_completed:2,completed_at:date};
 const c=accountStatsHarness({v2:[row]});const stats=await c.dbLoadStats();
 assert.equal(stats.totalQuizzes,1);assert.equal(stats.avgPct,50);assert.equal(stats.totalQ,2);assert.equal(stats.manualCompleted,2);
 const html=await c.renderStats();assert.match(html,/50%/);assert.match(html,/Manual work completed/);assert.doesNotMatch(html,/No data yet|Avg Score/);
 const manual=accountStatsHarness({v2:[{...row,client_automatic_correct:0,client_automatic_total:0}]});
 assert.equal((await manual.dbLoadStats()).avgPct,null);const text=await manual.renderStats();
 assert.match(text,/—/);assert.doesNotMatch(text,/null%|NaN%|>0%/);
});

test('Statistics handles guests, empty and all-wrong attempts and escapes curriculum labels',async()=>{
 const date=new Date().toISOString();
 const c=accountStatsHarness({legacy:[{subject:'legacy',score:0,total:2,completed_at:date}],queued:[{operationId:'guest-v2',occurredAt:date,payload:{moduleKey:'manual',automaticCorrect:0,automaticTotal:0,manualTotal:2,manualCompleted:1}}]},true);
 c.dbLoadLearningSnapshot=()=>assert.fail('Guest statistics must not query an account');
 const stats=await c.dbLoadStats();assert.equal(stats.totalQuizzes,2);assert.equal(stats.avgPct,0);assert.equal(stats.bestSession.total,2);
 assert.equal(stats.manualCompleted,1);assert.match(await c.renderStats(),/0%/);
 c.lpSubjectLabel=()=>'<img src=x onerror=alert(1)>';
 assert.doesNotMatch(await c.renderStats(),/<img/);assert.match(await c.renderStats(),/&lt;img/);
 const empty=accountStatsHarness({});assert.match(await empty.renderStats(),/No data yet/);
});

test('Statistics failed reads use the actual Retry page instead of inventing empty data',async()=>{
 const c=accountStatsHarness({}),node={innerHTML:''};
 Object.assign(c,{authGeneration:1,_renderEpoch:0,state:{screen:'stats'},document:{getElementById:()=>node},
  dbLoadLearningSnapshot:async()=>{throw Error('Synthetic progress unavailable');}});
 vm.runInContext(section(app,'function renderAsyncPage(', 'async function loadCurrentSubjectHistory('),c);
 await c.renderAsyncPage(c.renderStats(),()=>assert.fail('Failed statistics cannot render empty success'));
 assert.match(node.innerHTML,/Retry/);assert.match(node.innerHTML,/Synthetic progress unavailable/);assert.doesNotMatch(node.innerHTML,/No data yet/);
});

function historyReadHarness(clock={setTimeout,clearTimeout}){
 const f=learningHarness(clock);
 vm.runInContext(section(auth,'function v2SessionRow(', 'async function dbLoadV2History(')+section(auth,'async function dbLoadHistory(', '// ── Load stats'),f.c);
 return f;
}

test('History captures queued receipts before cloud replay and deduplicates saved receipts without mutating source rows',async()=>{
 for(const acknowledgedInCloud of [false,true]){
  const f=historyReadHarness(),date=new Date().toISOString();let release;
  const row={operation_id:'receipt',module_key:'synthetic',completed_at:date};
  f.queued.push({userId:'synthetic-a',operationId:'receipt',type:'v2_session',occurredAt:date,payload:{moduleKey:'synthetic'}});
  f.c.dbRun=async(name,fn)=>name==='dbLoadHistoryV2'?new Promise(r=>release=r):fn();
  const read=f.c.dbLoadHistory();await homeTick();f.queued.splice(0);release({data:acknowledgedInCloud?[row]:[]});
  const result=await read;assert.equal(result.filter(item=>item._isV2).length,1);assert.equal(row._isV2,undefined);
 }
});

test('History deadlines cover pending storage and cloud queries, reject late responses and allow retry',async()=>{
 for(const phase of ['pending','cloud']){
  const clock=progressDeadlineClock(),f=historyReadHarness(clock);let release;const cloudReleases=[];
  if(phase==='pending')f.c.window.MoraProgressOutbox.pending=()=>new Promise(r=>release=r);
  else f.c.dbRun=async()=>new Promise(r=>cloudReleases.push(r));
  const read=f.c.dbLoadHistory();await homeTick();clock.expire();await assert.rejects(read,/History request timed out/);
  f.c.window.MoraProgressOutbox.pending=async()=>[];f.c.dbRun=async(_name,fn)=>fn();
  assert.equal((await f.c.dbLoadHistory()).length,1);
  const calls=f.calls.length;if(phase==='pending')release([]);else cloudReleases.forEach(resolve=>resolve({data:[]}));await homeTick();assert.equal(clock.size,0);
  if(phase==='pending')assert.equal(f.calls.length,calls,'expired storage reads cannot start cloud queries');
 }
});


test('Statistics uses the real shared loader for published-only success and source-error Retry',async()=>{
 const f=learningHarness(),c=accountStatsHarness({}),node={innerHTML:''},date=new Date().toISOString();
 f.rows.quiz_sessions=[];f.rows.v2_quiz_sessions=[{operation_id:'synthetic-stats',module_key:'synthetic',client_automatic_correct:1,client_automatic_total:2,manual_total:2,manual_completed:1,completed_at:date}];
 Object.assign(c,{setTimeout,clearTimeout,_sb:f.c._sb,dbRun:f.c.dbRun,dbEnsureUserProfile:f.c.dbEnsureUserProfile,dbSyncAchievements:f.c.dbSyncAchievements,
  getUserId:()=> 'synthetic-a',authGeneration:1,_learningSnapshotCache:null,_learningSnapshotAt:0,_learningSnapshotRequest:0,window:f.c.window});
 vm.runInContext(section(auth,'function lpMergeLearningSessions(', 'async function dbSyncAchievements('),c);
 const stats=await c.dbLoadStats();assert.equal(stats.totalQuizzes,1);assert.equal(stats.avgPct,50);assert.equal(stats.manualCompleted,1);
 assert.ok(f.calls.includes('v2_quiz_sessions'));assert.equal(f.syncs,1);assert.match(await c.renderStats(),/50%/);
 c._learningSnapshotAt=0;f.fail('v2_quiz_sessions');
 Object.assign(c,{_renderEpoch:0,state:{screen:'stats'},document:{getElementById:()=>node}});
 vm.runInContext(section(app,'function renderAsyncPage(', 'async function loadCurrentSubjectHistory('),c);
 await c.renderAsyncPage(c.renderStats(),()=>assert.fail('Partial Statistics reads must not look empty'));
 assert.match(node.innerHTML,/Retry/);assert.doesNotMatch(node.innerHTML,/No data yet/);assert.equal(f.syncs,1);
});

test('History rejects a cloud response after an account switch',async()=>{
 const f=historyReadHarness();f.switchDuringRead();await assert.rejects(f.c.dbLoadHistory(),/Account changed/);
});

test('Stage A.3 retires legacy setup routes and dormant dark setup renderers',()=>{
 const c={state:{screen:'landing',topics:[],questions:[]},SUBJECTS:{math:{key:'math',label:'Mathematics',desc:'Math',icon:'M',color:'#3b5bff',units:{1:'Vectors'},pastUnit:[],pastPaper:[],targetNormal:[],targetHard:[]}},
  setupRouteDefaults(){},ensureCurriculumHomeSelection:()=>({}),isArchived:()=>false,isSyntheticDevSubject:()=>false,
  async loadCurrentSubjectHistory(){},isRemoteModule:()=>false,loadRemoteCatalog(){},reportSaveFailure(){},async dbLoadFlags(){},async dbLoadPerformance(){},
  enterQuestionDirectoryBrowseState(){},writeRouteForCurrentState(){},renderApp(){},window:{MoraCurriculum:{isModuleAvailable:()=>true,applyPending(){}}},
  history:{},location:{pathname:'/'},document:{documentElement:{dataset:{}},querySelector:()=>null}};
 vm.createContext(c);
 vm.runInContext(section(app,'function applyRoute(','function confirmLeaveActiveQuiz()'),c);
 for(const path of ['/subjects/math/past-papers','/subjects/math/past-papers/full','/subjects/math/target']){
  c.applyRoute(path,null);
  assert.equal(c.state.screen,'subjectHome',`${path} should route to subjectHome`);
 }
 for(const path of ['/past-papers','/target-quiz']){
  c.applyRoute(path,null);
  assert.equal(c.state.screen,'dashboard',`${path} should route to dashboard`);
 }
 vm.runInContext(section(app,'function renderTargetHome()','function buildReviewText()'),c);
 vm.runInContext(section(app,'function renderDevCurriculumNav()','function renderLanding()'),c);
 assert.equal(c.renderDevCurriculumNav(),'');
 assert.doesNotMatch(app,/class="subject-mode-card/);
});

test('Stage U1 routes /signin and /signup cleanly and restores app route on Back or close',()=>{
 const elements=new Map();
 function makeEl(tag){
  const el={tagName:tag.toUpperCase(),id:'',className:'',dataset:{},isConnected:true,
   remove(){this.isConnected=false;if(this.id&&elements.get(this.id)===this)elements.delete(this.id);},
   setAttribute(){},querySelector:()=>({}),addEventListener(){},showModal(){}};
  return el;
 }
 const pushed=[],replaced=[],mounts=[];
 const loc={protocol:'https:',pathname:'/semester/sem1/math',search:'',hash:''};
 const listeners={};
 const c={
  AUTH_REMEMBER_KEY:'mora_remember',
  _appTutorialActive:false,_isApplyingRoute:false,_routerReady:true,_lastRoutePath:'/semester/sem1/math',_allowQuizBackOnce:false,
  loggedIn:false,
  getUserId(){return this.loggedIn?'u1':null;},
  authUser:{email:'student@gmail.com',user_metadata:{full_name:'C Jay'}},
  state:{screen:'subjectHome',currentSubject:'math',topics:[],questions:[]},
  SUBJECTS:{math:{key:'math',label:'Mathematics',desc:'Math',icon:'M',color:'#3b5bff',units:{1:'Vectors'},pastUnit:[],pastPaper:[],targetNormal:[],targetHard:[]}},
  localStorage:{getItem:()=> '1'},
  location:loc,
  history:{
   state:null,
   pushState(st,_,url){this.state=st;loc.pathname=url;pushed.push(url);},
   replaceState(st,_,url){this.state=st;loc.pathname=url;replaced.push(url);}
  },
  document:{
   documentElement:{dataset:{}},
   body:{appendChild(el){if(el.id)elements.set(el.id,el);},append(el){if(el.id)elements.set(el.id,el);}},
   createElement:makeEl,
   getElementById:id=>elements.get(id)||null,
   querySelector:()=>null
  },
  window:{
   addEventListener(type,fn){listeners[type]=fn;},
   MoraAccount:{
    mountSignIn(host,opts){mounts.push({host,opts});},
    unmount(){}
   },
   MoraCurriculum:{isModuleAvailable:()=>true,applyPending(){}}
  },
  isLoggedIn:()=>c.loggedIn,
  isGuest:()=>!c.loggedIn,
  routeForState:()=>'/semester/sem1/math',
  routePayloadForState:()=>({screen:c.state.screen,subject:c.state.currentSubject}),
  setupRouteDefaults(){},isArchived:()=>false,isSyntheticDevSubject:()=>false,isActiveQuizScreen:()=>false,
  confirmRouteLeaveQuiz(){},cancelRouteLeaveQuiz(){},resolveCurriculumRoute:()=>null,
  shouldOpenDevBlockFixture:()=>false,injectSyntheticDevSubjects(){},
  async loadCurrentSubjectHistory(){},isRemoteModule:()=>false,loadRemoteCatalog(){},reportSaveFailure(){},
  async dbLoadFlags(){},async dbLoadPerformance(){},enterQuestionDirectoryBrowseState(){},renderApp(){}
 };
 c.window.MoraAccount=c.window.MoraAccount;
 vm.createContext(c);
 vm.runInContext(
  section(auth,'const AUTH_ROUTE_PATHS','async function submitAuth(')
  +section(app,'function canUseAppHistory(','function ensureActiveQuizHistoryEntry()')
  +section(app,'function writeRouteForCurrentState(','function protectActiveQuizBrowserBack()')
  +section(app,'function applyRoute(','function confirmLeaveActiveQuiz()')
  +section(app,'function initRouter()','function renderMath()'),
  c
 );
 c.window._moraSyncLastRoutePath=c._moraSyncLastRoutePath;

 // 1. Opening Sign in from /semester/sem1/math pushes /signin and mounts #authModal
 c.showAuthModal('login');
 assert.equal(loc.pathname,'/signin');
 assert.deepEqual(pushed,['/signin']);
 assert.ok(c.document.getElementById('authModal'));

 // 5. syncRouteFromState(true) must not overwrite /signin while #authModal is open
 c.syncRouteFromState(true);
 assert.equal(loc.pathname,'/signin');

 // 3. Closing via closeMoraAuthModal() restores /semester/sem1/math via replaceState
 const replacedBefore=replaced.length;
 c.closeMoraAuthModal();
 assert.equal(c.document.getElementById('authModal'),null);
 assert.equal(loc.pathname,'/semester/sem1/math');
 assert.equal(replaced[replacedBefore],'/semester/sem1/math');
 assert.equal(c._lastRoutePath,'/semester/sem1/math');

 // 2. Re-open Sign in then simulate browser Back (popstate back to /semester/sem1/math)
 c._routerReady=false;
 c.initRouter();
 c.showAuthModal('login');
 assert.equal(loc.pathname,'/signin');
 const pushCountAfterOpen=pushed.length;
 const replaceCountAfterOpen=replaced.length;
 loc.pathname='/semester/sem1/math';
 listeners.popstate({state:{}});
 assert.equal(c.document.getElementById('authModal'),null);
 assert.equal(pushed.length,pushCountAfterOpen);
 assert.equal(replaced.length,replaceCountAfterOpen);

 // 4a. Direct /signin and /signup route opens modal with no extra pushState
 loc.pathname='/signin';
 c.applyRoute('/signin',null);
 assert.equal(c.state.screen,'landing');
 assert.ok(c.document.getElementById('authModal'));
 assert.equal(mounts.at(-1).opts.initialMode,'signin');
 assert.equal(pushed.length,pushCountAfterOpen);

 loc.pathname='/signup';
 c.applyRoute('/signup',null);
 assert.equal(c.state.screen,'landing');
 assert.ok(c.document.getElementById('authModal'));
 assert.equal(mounts.at(-1).opts.initialMode,'signup');
 assert.equal(pushed.length,pushCountAfterOpen);

 // 4b. Direct /signin when already logged in redirects cleanly to '/'
 c.closeMoraAuthModal({fromPopstate:true});
 const mountsBeforeLoggedIn=mounts.length;
 c.loggedIn=true;
 loc.pathname='/signin';
 c.applyRoute('/signin',null);
 assert.equal(mounts.length,mountsBeforeLoggedIn);
 assert.equal(loc.pathname,'/');

 // 4c. applyRoute('/signin') preserves an open auth error modal instead of wiping initialError
 c.loggedIn=false;
 c.showAuthModal('login','Google OAuth blocked');
 const mountsAfterError=mounts.length;
 assert.equal(c.document.getElementById('authModal').dataset.hasAuthError,'1');
 loc.pathname='/signin';
 c.applyRoute('/signin',null);
 assert.equal(mounts.length,mountsAfterError);

 // 4d. applyRoute('/') preserves an open Google onboarding modal
 c.loggedIn=true;
 c.showAuthModal('signup','',{googleOnboarding:true,fromRoute:true});
 c.document.getElementById('authModal').dataset.googleOnboarding='1';
 loc.pathname='/';
 c.applyRoute('/',null);
 assert.ok(c.document.getElementById('authModal'));
 assert.equal(c.document.getElementById('authModal').dataset.googleOnboarding,'1');
 listeners.popstate({state:{}});
 assert.equal(c.document.getElementById('authModal').dataset.googleOnboarding,'1');
});

test('visibleQuestionContext suppresses redundant figure-reference text when a diagram is shown', () => {
  const c = vm.createContext({});
  vm.runInContext(section(app, 'function shouldSuppressDiagramContext(', 'function buildLegacyQuizProps('), c);
  assert.equal(c.visibleQuestionContext({ img: 'fig1.png', context: 'Reference for Q28-Q31 (2010): Figure 1 periodic table.' }), '');
  assert.equal(c.visibleQuestionContext({ img: 'fig1.png', context: 'Figure 1: Schematic diagram.' }), '');
  assert.equal(c.visibleQuestionContext({ context: 'Reference for Q28-Q31 (2010): Figure 1 periodic table.' }), 'Reference for Q28-Q31 (2010): Figure 1 periodic table.');
  assert.equal(c.visibleQuestionContext({ img: 'fig1.png', context: 'Given a beam of length L = 4 m with uniform load w.' }), 'Given a beam of length L = 4 m with uniform load w.');
});

test('computeNewlyUnlockedAchievements only unlocks real crossed achievements for confirmed signed-in snapshots', () => {
  const c = vm.createContext({});
  vm.runInContext(section(app, 'function computeNewlyUnlockedAchievements(', 'function currentQuizLoadingCopy('), c);
  const baseAchievements = [
    { id: 'first_quiz', title: 'First Quiz', desc: 'Complete your first quiz.', target: 1, metric: 'totalQuizzes', unlocked: true },
    { id: 'perfect_score', title: 'First Perfect Score', desc: 'Score 100%.', target: 1, metric: 'perfectScores', unlocked: false },
    { id: 'q100', title: '100 Questions', desc: 'Answer 100 questions.', target: 100, metric: 'totalQuestions', unlocked: false },
    { id: 'master_math', title: 'Math Master', desc: '85% after 100.', target: 1, metric: 'master_math', unlocked: false }
  ];
  const snap = {
    totals: { totalQuizzes: 5, totalQuestions: 97, totalCorrect: 85, longestStreak: 2, currentStreak: 2 },
    sessions: [],
    bySubject: { math: { attempted: 97, correct: 85 } },
    achievements: baseAchievements
  };
  // Guests never unlock badges
  assert.deepEqual([...c.computeNewlyUnlockedAchievements({ signedIn: false, snap, score: 3, total: 3, pct: 100, subjectKey: 'math' })], []);
  // Unloaded snapshot never fabricates badges
  assert.deepEqual([...c.computeNewlyUnlockedAchievements({ signedIn: true, snap: null, score: 3, total: 3, pct: 100, subjectKey: 'math' })], []);
  // Ordinary quiz crossing no new threshold returns empty
  assert.deepEqual([...c.computeNewlyUnlockedAchievements({ signedIn: true, snap, score: 1, total: 2, pct: 50, subjectKey: 'math' })], []);
  // Crossing perfect_score, q100, and master_math returns only those 3 (never re-awards first_quiz)
  const unlocked = [...c.computeNewlyUnlockedAchievements({ signedIn: true, snap, score: 3, total: 3, pct: 100, subjectKey: 'math' })];
  assert.deepEqual(unlocked.map(b => b.id), ['perfect_score', 'q100', 'master_math']);
  // Already-celebrated IDs are never repeated before cache refresh
  const celebrated = new Set(['perfect_score', 'q100', 'master_math']);
  assert.deepEqual([...c.computeNewlyUnlockedAchievements({ signedIn: true, snap, celebratedIds: celebrated, score: 3, total: 3, pct: 100, subjectKey: 'math' })], []);
});

test('Stage 3a: dbLoadLearningSnapshot deduplicates concurrent non-force calls without false superseded errors',async()=>{
 const f=learningHarness();let release;let sessionReads=0;
 f.c._learningSnapshotInFlight=null;
 f.c.dbRun=async(name,fn)=>{
  if(name==='learning sessions'){sessionReads++;return new Promise(r=>{release=r;});}
  return fn();
 };
 const p1=f.c.dbLoadLearningSnapshot();
 const p2=f.c.dbLoadLearningSnapshot();
 await homeTick();
 assert.equal(sessionReads,1,'concurrent non-force snapshot reads must share one in-flight query');
 release({data:[{subject:'synthetic',total:4,score:3,completed_at:new Date().toISOString()}]});
 const [r1,r2]=await Promise.all([p1,p2]);
 assert.equal(r1,r2);
 assert.equal(r1.totals.totalQuizzes,1);
});

test('Stage 3a: MoraSWRCache enforces owner/project isolation, midnight streak refresh, and sign-out/save purge',()=>{
 const store=new Map();
 const ls={
  get length(){return store.size;},
  key:i=>[...store.keys()][i]??null,
  getItem:k=>store.has(k)?store.get(k):null,
  setItem:(k,v)=>store.set(k,String(v)),
  removeItem:k=>store.delete(k)
 };
 const c={window:{},localStorage:ls,SUPABASE_URL:'https://project-a.supabase.co',Date,
  lpComputeStreaks:()=>({current:0,longest:2})};
 vm.createContext(c);
 vm.runInContext(section(auth,'let _learningSnapshotCache = null;','function lpEscape('),c);
 const swr=c.window.MoraSWRCache;
 c.moraSwrWriteSnapshot('user-a',{
  profile:{display_name:'Student A'},
  sessions:[{subject:'math',score:2,total:2,completed_at:'2020-01-01T12:00:00Z'}],
  totals:{totalQuizzes:1,totalQuestions:2,totalCorrect:2,accuracy:100,currentStreak:5,longestStreak:5},
  bySubject:{math:{attempted:2,accuracy:100}},
  achievements:[],
  homePerformance:{rows:[],complete:true,pendingModules:[],publishedModules:[]}
 });
 // Different owner cannot read user-a cache
 assert.equal(swr.hydrateSnapshot('user-b'),false);
 assert.equal(vm.runInContext('_learningSnapshotCache',c),null);
 // Same owner hydrates as stale (_learningSnapshotAt === 1) so background refresh always runs
 assert.equal(swr.hydrateSnapshot('user-a'),true);
 assert.equal(vm.runInContext('_learningSnapshotCache.profile.display_name',c),'Student A');
 assert.equal(vm.runInContext('_learningSnapshotAt',c),1);
 // Tampered owner inside payload is rejected and removed
 const rawKey=[...store.keys()][0];
 const tampered=JSON.parse(store.get(rawKey));
 tampered.owner='spoofed';
 store.set(rawKey,JSON.stringify(tampered));
 assert.equal(swr.read('snapshot','user-a'),null);
 assert.equal(store.has(rawKey),false);
 // Midnight crossing recomputes currentStreak via lpComputeStreaks
 vm.runInContext('_learningSnapshotCache=null;',c);
 c.moraSwrWriteSnapshot('user-a',{
  profile:{display_name:'Student A'},
  sessions:[{subject:'math',score:2,total:2,completed_at:'2020-01-01T12:00:00Z'}],
  totals:{totalQuizzes:1,totalQuestions:2,totalCorrect:2,accuracy:100,currentStreak:5,longestStreak:5},
  bySubject:{},achievements:[]
 });
 const k2=[...store.keys()][0];
 const prevDay=JSON.parse(store.get(k2));
 prevDay.localDay='2020-01-01';
 store.set(k2,JSON.stringify(prevDay));
 assert.equal(swr.hydrateSnapshot('user-a'),true);
 assert.equal(vm.runInContext('_learningSnapshotCache.totals.currentStreak',c),0,'stale local day must recompute currentStreak');
 // clearAll removes every SWR entry on sign-out
 swr.clearAll();
 assert.equal(store.size,0);
});

test('Stage 3b: dbLoadLearningSnapshot uses single-RPC bundle when available and falls back seamlessly on PGRST202',async()=>{
 // 1. RPC available -> zero table queries, single RPC read
 const f=learningHarness();
 let rpcCalls=0;
 f.c._sb.rpc=async name=>{
  assert.equal(name,'get_learning_snapshot_bundle');
  rpcCalls++;
  return {data:{
   sessions:[{subject:'math',app_mode:'practice',score:4,total:5,time_taken:25,completed_at:new Date().toISOString()}],
   performance:[{subject:'math',question_id:'q1',correct_count:1,incorrect_count:0}],
   recentAnswers:[],achievements:[],
   v2Sessions:[{operation_id:'op-v2',module_key:'cs',app_mode:'practice',client_automatic_correct:2,client_automatic_total:2,manual_total:0,manual_completed:0,time_taken:15,completed_at:new Date().toISOString()}]
  }};
 };
 const snap=await f.c.dbLoadLearningSnapshot();
 assert.equal(rpcCalls,1);
 assert.equal(f.calls.length,0,'RPC path must not run legacy 5-table scans');
 assert.equal(snap.totals.totalQuizzes,2);
 assert.deepEqual(Array.from(snap.homePerformance.publishedModules),['cs']);

 // 2. Unapplied RPC (PGRST202) -> falls back transparently to existing 5-table reads
 const f2=learningHarness();
 let fallbackRpcCalls=0;
 f2.c._sb.rpc=async()=>{fallbackRpcCalls++;return {error:{code:'PGRST202',message:'Could not find function'}};};
 const snap2=await f2.c.dbLoadLearningSnapshot();
 assert.equal(fallbackRpcCalls,1);
 assert.ok(f2.calls.includes('quiz_sessions'),'PGRST202 must fall back to legacy 5-table reads');
 assert.equal(snap2.totals.totalQuizzes,1);
});

test('Stage 3b: publishedContentTransport.listPlacement uses listAll in 1 request and falls back to 4 list calls on HTTP 400',async()=>{
 const urls=[];
 const makeCtx=(listAllStatus=200)=>{
  const c={URL,Uint8Array,AbortController,setTimeout,clearTimeout,window:{},SUPABASE_URL:'https://synthetic.invalid',
   sessionStorage:{getItem:()=>null,setItem(){}},
   fetch:async url=>{
    const u=new URL(url);urls.push(u.searchParams.get('action')+':'+(u.searchParams.get('bucket')||''));
    if(u.searchParams.get('action')==='listAll'){
     if(listAllStatus!==200)return {ok:false,status:listAllStatus,json:async()=>({error:'DELIVERY_INVALID_INPUT'})};
     return {ok:true,status:200,json:async()=>({placementId:'p1',moduleKey:'math',buckets:{
      pastUnit:[{entryId:'u1',bucket:'pastUnit',versionId:'v1',revision:1}],pastPaper:[],targetNormal:[],targetHard:[]}})};
    }
    const b=u.searchParams.get('bucket');
    return {ok:true,status:200,json:async()=>({placementId:'p1',moduleKey:'math',entries:b==='pastUnit'?[{entryId:'u1',bucket:'pastUnit',versionId:'v1',revision:1}]:[]})};
   }};
  vm.createContext(c);
  vm.runInContext(section(app,'let _remoteAttemptRequest=0;','async function loadRemoteCatalog('),c);
  return c;
 };
 const buckets=['pastUnit','pastPaper','targetNormal','targetHard'];
 const c1=makeCtx(200);
 const g1=await c1.publishedContentTransport.listPlacement('p1',buckets);
 assert.deepEqual(urls,['listAll:'],'listPlacement must make 1 listAll request when supported');
 assert.equal(g1[0].entries[0].entryId,'u1');
 assert.equal(g1[1].entries.length,0);
 urls.length=0;
 const c2=makeCtx(400);
 const g2=await c2.publishedContentTransport.listPlacement('p1',buckets);
 assert.deepEqual(urls,['listAll:','list:pastUnit','list:pastPaper','list:targetNormal','list:targetHard'],'HTTP 400 on listAll must fall back cleanly to 4 bucket lists');
 assert.equal(g2[0].entries[0].entryId,'u1');
});
