// Explicit local test route. Production index never loads this synthetic data.
const fs=require('node:fs'),path=require('node:path');
const {fixture}=require('./published-menu-fixture.cjs');
exports.html=()=>{
  const f=fixture({multiUnits:process.env.MORA_MULTI_UNITS==='1',splitMemberships:process.env.MORA_SPLIT_MEMBERSHIPS==='1',sourceCount:process.env.MORA_MANY_SOURCES==='1'?21:0}),app=fs.readFileSync(path.join(__dirname,'../quiz_app.js'),'utf8').replace(/\r\n/g,'\n');
  const auth=fs.readFileSync(path.join(__dirname,'../auth.js'),'utf8');
  const section=(start,end,source=app)=>source.slice(source.indexOf(start),source.indexOf(end,source.indexOf(start)+start.length));
  const rows=f.rows.map(r=>({...r,packRaw:Array.from(r.packRaw),manifestRaw:Array.from(r.manifestRaw)}));
  return `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
    <title>Synthetic published-menu acceptance</title><link rel="stylesheet" href="/quiz_style.css">
    <p>Local synthetic menu test. No accounts, real questions or hosted writes.</p><div id="nav-back"></div><main id="app"></main>
    <div id="timerModal" style="display:none"><div id="timerModalBox"><h2 id="timerModalTitle"></h2><p id="timerModalSubtitle"></p>
      <div id="timerOptionGrid"></div><input id="timerCustomInput" type="number"><button id="timerStartBtn" onclick="confirmTimer()">Start timed</button>
      <button id="noTimer" onclick="confirmTimer(true)">No Timer</button></div></div>
    <script src="/js/content_schema.js"></script><script src="/js/question_runtime.js"></script>
    <script src="/js/app_v2_responses.js"></script><script src="/js/app_v2_attempt.js"></script>
    <script src="/js/app_published_content.js"></script><script src="/js/app_published_cache.js"></script><script src="/js/app_smart.js"></script><script src="/js/app_published_menu.js"></script><script>
    const authored=${JSON.stringify(f.authored)},rows=${JSON.stringify(rows)};
    let state={screen:'subjectHome',currentSubject:'synthetic',appMode:'pastpaper',topics:[],curriculumRoute:{placementId:'place_one'}};
    let authGeneration=1,_navigationEpoch=1,SUPABASE_URL='https://synthetic.invalid';const SUBJECTS={},saved=[];
    let _pendingExamMode=false,_modePickerPending=null,_modePickerBypass=false,_pendingStartMode=null,_selectedTimerMins=null;
    let _timerPreviewOnly=false,_appTutorialActive=false;const TIMER_PRESETS=[{mins:5,label:'5 min'}];
    const getQuizModeMeta=mode=>({supportsExam:mode!=='target',isTarget:mode==='target',timerTitle:'Set timer',timerPresetSet:mode,timerAccent:'#7fa3ff'});
    const defaultExamModeKeys=()=>['pastpaper','fullpaper'];const maybeShowJanudaIntro=fn=>fn();
    window.dbLoadV2History=async()=>({answers:saved.filter(row=>row[0]==='answer').map(row=>({content_version_id:row[2].contentVersionId,
      question_id:row[2].questionId,response:row[2],self_assessment:row[3],answered_at:row[4].occurredAt}))});
    const escapeHTML=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
    const getUserId=()=>null,getGuestId=()=> 'synthetic-flag-guest',isRemoteModule=()=>true;
    ${section('const _flagsCache','// ── Performance cache',auth)}
    window.MoraSmart.configure({userId:getUserId,generation:()=>authGeneration,guestId:()=> 'published-smart-acceptance',outbox(){throw Error('No hosted progress in this fixture');}});
    window.MoraCurriculum={getModuleEntries:()=>authored,getModuleInfo:()=>({label:'Synthetic module',color:'#a78bfa'})};
    window._devV2Transport=async(action,request)=>{
      if(action==='list')return {placementId:'place_one',moduleKey:'synthetic',entries:rows.filter(r=>r.scope.bucket===request.bucket)
        .map(r=>({bucket:r.scope.bucket,entryId:r.scope.entryId,versionId:r.versionId,revision:1}))};
      const r=rows.find(r=>r.scope.entryId===request.entryId&&r.scope.bucket===request.bucket);
      if(!r||request.versionId&&r.versionId!==request.versionId)throw Error('DELIVERY_NOT_FOUND');
      if(action==='head'||action==='version')return r.head;
      if(action==='manifest')return new Uint8Array(r.manifestRaw);
      if(action==='pack')return new Uint8Array(r.packRaw);
      throw Error('UNEXPECTED_ASSET_FETCH');
    };
    window.dbSaveV2Answer=async(...args)=>{saved.push(['answer',...args]);return args.at(-1).operationId;};
    window.dbSaveV2Session=async(...args)=>{saved.push(['session',...args]);return args.at(-1).operationId;};
    function resetQuizAttemptState(){state.v2Entry?.release();state.v2Entry=null;state.v2Attempt=null;}
    function startTimer(){}
    function renderApp(){
      const host=document.getElementById('app'),back=document.getElementById('nav-back');
      if(state.screen==='subjectHome'){
        const parent={unitwise:'home',papers:'home',units:'unitwise',targets:'unitwise',targetNormal:'targets',targetHard:'targets'}[state.remoteCatalog?.view];
        back.innerHTML=parent?'<button data-remote-view="'+parent+'">Back</button>':'';
        host.innerHTML=renderRemoteSubjectHome();return;
      }
      back.innerHTML='';
      if(state.screen==='quizLoading'){host.textContent='Loading verified questions…';return;}
      host.innerHTML='<h1>'+state.screen+'</h1><p>'+state.questions.length+' questions</p>'+renderV2FlagButton(0)+renderV2FlagPicker()+'<button id="finish">Answer synthetic pack and finish</button><button id="return">Return to menu</button><div id="question"></div>';
      const attempt=state.v2Attempt;
      import('/js/question_renderer.js').then(renderer=>{
        if(state.v2Attempt!==attempt)return;
        renderer.renderQuestion(document.getElementById('question'),state.questions[0],{}, {interactive:false});
      });
      document.getElementById('finish').onclick=async()=>{
        for(const q of state.questions)attempt.setAnswer(q.id,'b');attempt.complete();await attempt.persist();
        host.insertAdjacentHTML('beforeend','<p id="receipt">Saved '+saved.filter(s=>s[0]==='answer').length+' answers locally only.</p>');
      };
      document.getElementById('return').onclick=()=>{resetQuizAttemptState();state.screen='subjectHome';loadRemotePracticeProgress();renderApp();};
    }
    ${section('function renderRemoteSubjectHome()', 'function renderPastpaperHome()')}
    ${section('let _remoteCatalogRequest=0;', 'function renderV2Quiz()')}
    ${section('function renderV2FlagButton(', 'function revealV2Navigation()')}
    function isActiveQuizScreen(){return ['quiz','examQuiz'].includes(state.screen);}
    ${section('function showModePickerModal(', '// Build paginated exam pages')}
    ${section('function showTimerModal(', 'function selectPresetTimer(')}
    ${section('function confirmTimer(', '// RENDERERS')}
    ${section("document.addEventListener('click', event => {\n  const remoteView=", "document.addEventListener('click', event => {\n  const nav =")}
    loadRemoteCatalog();</script>`;
};
