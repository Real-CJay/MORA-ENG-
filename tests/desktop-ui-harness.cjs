// Native desktop acceptance. Actual V2 renderer/attempt/actions, synthetic questions,
// in-memory receipts only. The server cannot serve question banks or credentials.
const fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(__dirname,'..'),read=file=>fs.readFileSync(path.join(root,file),'utf8');
const app=read('quiz_app.js'),section=(start,end)=>{const a=app.indexOf(start),b=app.indexOf(end,a+start.length);if(a<0||b<=a)throw Error(start);return app.slice(a,b)};
const json=v=>JSON.stringify(v).replace(/</g,'\\u003c');
const questions=[1,2].map(n=>({id:'__dev_synthetic_desktop_'+n,type:'mcq',unit:1,body:[{type:'text',value:'Synthetic interface question '+n+'. Choose the second option.'},...(n===1?[{type:'image',assetId:'diagram'}]:[{type:'code',language:'python',value:'# Synthetic formatting example\ndef count(items):\n    total = 0\n    for item in items:\n        if item > 0:\n            total += item\n    return total\n\nprint(count([1, 2]))'},{type:'code',language:'pseudocode',value:'BEGIN\n    FOR each item\n        IF item is positive THEN\n            OUTPUT item\n        ENDIF\n    END\nEND'}])],
 options:[{label:'a',body:[{type:'text',value:'First option'}]},{label:'b',body:[{type:'text',value:'Second option'}]}],answer:{mode:'single',value:'b'},explanation:[{type:'text',value:'Synthetic explanation. The second option is correct.'}]}));
const assets=['js/app_helpers.js','js/app_enrollment_catalog.js','vendor/inter/InterVariable.woff2','quiz_style.css','desktop_shell.css','desktop_ui.css','js/app_desktop_ui.js','js/app_desktop_home.js','js/app_desktop_shell.js','js/question_runtime.js','js/app_v2_responses.js','js/app_v2_attempt.js','js/question_renderer.js','vendor/dompurify/purify.min.js','vendor/format-parser/entities.min.js','js/math_protocol.js','js/math_worker_client.js','js/math_worker.js','js/safe_formatting.js','vendor/katex/katex.min.css','vendor/katex/katex.min.js','vendor/katex/contrib/auto-render.min.js'];
const scripts=assets.filter(x=>x.endsWith('.js')&&!['js/math_worker.js','js/question_renderer.js'].includes(x)).map(x=>'<script src="/'+x+'?v=161"></script>').join('');
function html(){return `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Synthetic desktop acceptance</title>
 ${assets.filter(x=>x.endsWith('.css')).map(x=>'<link rel="stylesheet" href="/'+x+'?v=161">').join('')}
 <div class="nav-bar"><div style="display:flex;width:100%;align-items:center"><div class="nav-brand"><span class="nav-title"><strong>mora</strong></span></div><nav id="desktopMainNav" class="desktop-main-nav"></nav><div id="nav-back"></div></div></div>
 <nav id="desktopSectionNav" class="desktop-section-nav" hidden></nav><div id="desktopSessionNav" hidden></div><main id="app"></main>${scripts}
 <script>
 const questions=${json(questions)},receipts=[];let state={screen:'subjectHome'},_pendingActiveQuizLeaveAction=null,_allowQuizBackOnce=false;
 const syntheticSessions=[{subject:'synthetic',completed_at:new Date().toISOString(),total:12,score:9,time_taken:1440,manual_total:3,manual_completed:2}];
 const syntheticSource={getSemesters:()=>[{id:'sem1',label:'Semester 1',kind:'common',active:true}],getDepartments:()=>[],getStreams:()=>[],getModules:()=>[{key:'synthetic',label:'Synthetic mechanics',active:true}],getStatus:()=>({source:'server'})};
 const legacyQuestions=[1,2].map(n=>({id:'__dev_synthetic_legacy_'+n,unit:1,year:'Synthetic paper',text:'Synthetic interface question '+n+'. Which option equals two?',img:n===1?'/synthetic.svg':null,imgAlt:'Synthetic beam figure',opts:['One','Two','Three','Four'],ans:1,exp:'Two is the second option.'}));
 const letters=['A','B','C','D'],answerHistory={},rootAssetPath=s=>s,subj=()=>({color:'#4e60f7',label:'Synthetic module'}),getQuizModeMeta=()=>({isTarget:false,label:'Practice'}),unitClass=()=>'',unitTag=()=> 'Synthetic unit',isFlagged=()=>false;
 const formatTime=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'),getGrade=()=>({color:'#4e60f7',label:'Complete'});
 const reportSaveFailure=()=>{},canUseAppHistory=()=>false,getQuizModeSetupScreen=()=> 'subjectHome',writeRouteForCurrentState=()=>{},syncRouteFromState=()=>{};
 function isActiveQuizScreen(){return ['quiz','examQuiz'].includes(state.screen)}
 function requestLeaveActiveQuizToScreen(screen){_pendingActiveQuizLeaveAction=()=>{state.screen=screen;renderApp()};confirmLeaveActiveQuiz()}
 function resetQuizAttemptState(){state.v2Attempt=null;state.v2Entry=null}function examGoToPage(){}
 function start(mode){
  if(mode==='legacy'){state={screen:'quiz',currentSubject:'synthetic',current:0,questions:legacyQuestions,results:[],score:0,answered:false,selected:-1,devBlockFixture:true,timerPaused:false,timerSeconds:0,countdownLimit:0,timerPausedMs:0,timerStartedAt:Date.now()};renderApp();return;}
  state={screen:mode==='exam'?'examQuiz':'quiz',currentSubject:'synthetic',current:0,questions,answered:false,timerPaused:false,timerSeconds:0,countdownLimit:0,timerPausedMs:0,timerStartedAt:Date.now(),showReview:false,examSubmitted:false};
  state.v2Attempt=MoraV2Attempt.create({moduleKey:'synthetic',contentVersionId:'synthetic_desktop_v1',ownerId:null,questions,mode,saveAnswer:async(...args)=>{receipts.push('answer');return args.at(-1).operationId},saveSession:async(...args)=>{receipts.push('session');return args.at(-1).operationId}});
  state.v2Entry={images:{diagram:{alt:'Synthetic beam figure',caption:'Synthetic figure'}},stimuli:{},questionAssets:q=>q.id===questions[0].id?['diagram']:[],image:async()=>'/synthetic.svg',release(){}};renderApp();
 }
 function renderApp(){
  MoraDesktopShell.sync({screen:state.screen,readAdmin:()=>false,navigate:navigateDesktopPage,readSession:getDesktopSessionState});
  document.getElementById('nav-back').innerHTML='<button onclick="requestLeaveActiveQuizToScreen(&quot;subjectHome&quot;)">Back</button>';
  const host=document.getElementById('app');
  if(isActiveQuizScreen()){host.innerHTML=state.v2Attempt?renderV2Quiz():renderQuiz();if(state.v2Attempt)hydrateV2Question();else MoraFormatting.renderMath(host);}
  else if(state.screen==='results'){host.innerHTML=renderV2Results();if(state.showReview)hydrateV2Review();}
  else if(state.screen==='analytics')host.innerHTML=MoraDesktopUI.renderActivity({sessions:syntheticSessions},{subjectLabel:()=> 'Synthetic mechanics',formatTime});
  else if(state.screen==='landing')host.innerHTML=MoraDesktopHome.render({signedIn:true,name:'Student',progressUnknown:false,sessions:syntheticSessions,answered:12,accuracy:75,progressNotice:'',manualTotal:0,curriculumErrorHtml:'',semesterStatus:'ready',semesterCount:1,semesterCards:'<button class="lp-tile" data-demo-route="enrollmentCatalog">Semester 1 · Browse modules</button>',suggestedModule:{key:'synthetic',label:'Synthetic mechanics',location:{semesterId:'sem1',label:'Semester 1'}}});
  else if(state.screen==='enrollmentCatalog')host.innerHTML=MoraEnrollmentCatalog.renderSemester({semesterId:'sem1'},syntheticSource,{status:'ready',ids:['synthetic'],pending:[]},{status:'ready',ids:['sem1'],records:[{semester_id:'sem1'}],pending:[]});
  else host.innerHTML=MoraDesktopUI.modulePage({label:'Synthetic module',description:'No hosted services or real progress. Two synthetic questions only.',cards:'<button class="mode-card" onclick="start(&quot;legacy&quot;)"><h2>Legacy practice</h2><p>Select, Check and continue with the actual engine</p></button><button class="mode-card" onclick="start(&quot;practice&quot;)"><h2>Practice</h2><p>Actual renderer and grading actions</p></button><button class="mode-card" onclick="start(&quot;exam&quot;)"><h2>Exam</h2><p>Actual pause and finish actions</p></button><p id="receipt">In-memory sessions: '+receipts.filter(x=>x==='session').length+'</p>'});
  MoraDesktopShell.mountSessionControls();
  MoraDesktopUI.mountStudySurface();
 }
 ${section('function getDesktopSessionState()', 'function _doRenderApp()')}
 ${section('function pauseTimer()', 'function getAnsweredQuestionIds()')}
 ${section('function canonicalAnswer(', 'function saveAttemptMetadata()')}
 ${section('function revealPracticeAnswer(', '// ── Keyboard Shortcuts')}
 ${section('function renderQuiz()', 'function renderResults()')}
 ${section('function finishQuizAttempt(', 'async function submitExamPaper()')}
 ${section('function confirmLeaveActiveQuiz()', 'function initRouter()')}
 ${section('function renderV2Quiz()', '// Intercept checkAnswer for legacy')}
 ${section('window.nextQuestion = function()', 'function renderV2Results()')}
 ${section('function renderV2Results()', 'function hydrateV2Review()')}
 ${app.slice(app.indexOf('function hydrateV2Review()'))}
 renderApp();</script>`;}
function admin(){
 const statistics=section('async function renderAdminStatistics()', 'function renderExamQuiz()');
 const settings=section('function _adminToggle(', 'function adminConfirmResetHistory(');
 const setup=`const lpEscape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const defaultExamModeKeys=()=>['pastpaper','fullpaper'],quizModeAdminOptions=keys=>keys.map(key=>[key,key]);async function dbSaveAppSetting(){throw Error('Visual fixture forbids settings writes')}
 async function ensureAllSubjectData(){};function lookupQuestion(){return {text:'Synthetic question preview only'}}
 async function dbAdminOverview(){return {total_users:6,active_7d:2,active_30d:4,total_quizzes:12,total_questions:40,total_correct:30,quizzes_today:1}}
 async function dbAdminUserStats(){return [{display_name:'Synthetic student',email:'student@example.invalid',user_id:'synthetic',quizzes:2,total_q:8,accuracy:75,last_active:'2026-11-05T12:00:00Z'}]}
 async function dbAdminMostMissed(){return [{question_id:'__dev_synthetic_preview',total_attempts:4,accuracy:25}]}
 async function dbAdminDailyActivity(){return [{day:'2026-11-05',quizzes:2,questions:8},{day:'2026-11-04',quizzes:1,questions:4}]}
 async function dbAdminGuestStats(){return {total_guests:3,active_7d:1,active_30d:2,total_questions:8,total_correct:6,converted:1,total_quizzes:2}}`;
 return require('./curriculum-admin-harness.cjs').html().replace("function renderAdminStatistics(){return Promise.resolve('<p>Synthetic statistics</p>');}",setup+statistics).replace("function renderAdminSettings(){return '<p>Synthetic settings</p>';}",settings)
 .replace('</head>','<link rel="stylesheet" href="/desktop_shell.css"><link rel="stylesheet" href="/desktop_ui.css"></head>').replace('<body>','<body data-desktop-app="true" data-desktop-screen="admin">').replace('<div id="host">','<div id="app"><div id="host">').replace('</body>','</div></body>');
}
const extra=['js/curriculum_registry.js','js/curriculum_content_metadata.js','js/app_curriculum_admin.js','js/app_content_studio.js','js/app_admin_tabs.js','js/app_studio_workspace.js','js/content_schema.js','js/math_catalogue.js','js/app_math_authoring.js','js/app_sample_explorer.js','js/app_content_upload.js'];
exports.html=html;
exports.adminHTML=admin;
if(require.main===module)http.createServer((req,res)=>{
 try{const url=new URL(req.url,'http://127.0.0.1:4262');res.setHeader('Cache-Control','no-store');
  if(url.pathname==='/'){res.setHeader('Content-Type','text/html');res.end(html());return;}
  if(url.pathname==='/admin'){res.setHeader('Content-Type','text/html');res.end(admin());return;}
  if(url.pathname==='/synthetic.svg'){res.setHeader('Content-Type','image/svg+xml');res.end('<svg xmlns="http://www.w3.org/2000/svg" width="480" height="160"><rect width="480" height="160" fill="white"/><path d="M50 110h380M80 110l-15 25h30zm320 0-15 25h30zM240 20v65m-8-10 8 10 8-10" stroke="#4e60f7" fill="none" stroke-width="3"/></svg>');return;}
  const file=url.pathname.slice(1);if(!assets.includes(file)&&!extra.includes(file)&&!/^vendor\/katex\/fonts\/[A-Za-z_0-9.-]+\.(woff2?|ttf)$/.test(file)){res.writeHead(404).end();return;}
  res.setHeader('Content-Type',file.endsWith('.js')?'text/javascript':file.endsWith('.css')?'text/css':'font/woff2');res.end(read(file));
 }catch(e){res.writeHead(500).end('Synthetic desktop fixture failed');}
}).listen(4262,'127.0.0.1',()=>console.log('Synthetic desktop acceptance: http://127.0.0.1:4262'));
