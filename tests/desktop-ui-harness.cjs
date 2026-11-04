// Native desktop acceptance. Actual V2 renderer/attempt/actions, synthetic questions,
// in-memory receipts only. The server cannot serve question banks or credentials.
const fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(__dirname,'..'),read=file=>fs.readFileSync(path.join(root,file),'utf8');
const app=read('quiz_app.js'),section=(start,end)=>{const a=app.indexOf(start),b=app.indexOf(end,a+start.length);if(a<0||b<=a)throw Error(start);return app.slice(a,b)};
const json=v=>JSON.stringify(v).replace(/</g,'\\u003c');
const questions=[1,2].map(n=>({id:'__dev_synthetic_desktop_'+n,type:'mcq',unit:1,body:[{type:'text',value:'Synthetic interface question '+n+'. Choose the second option.'},...(n===1?[{type:'image',assetId:'diagram'}]:[])],
 options:[{label:'a',body:[{type:'text',value:'First option'}]},{label:'b',body:[{type:'text',value:'Second option'}]}],answer:{mode:'single',value:'b'},explanation:[{type:'text',value:'Synthetic explanation. The second option is correct.'}]}));
const assets=['quiz_style.css','desktop_shell.css','desktop_ui.css','js/app_desktop_ui.js','js/app_desktop_home.js','js/app_desktop_shell.js','js/question_runtime.js','js/app_v2_responses.js','js/app_v2_attempt.js','js/question_renderer.js','vendor/dompurify/purify.min.js','vendor/format-parser/entities.min.js','js/math_protocol.js','js/math_worker_client.js','js/math_worker.js','js/safe_formatting.js','vendor/katex/katex.min.css','vendor/katex/katex.min.js','vendor/katex/contrib/auto-render.min.js'];
const scripts=assets.filter(x=>x.endsWith('.js')&&!['js/math_worker.js','js/question_renderer.js'].includes(x)).map(x=>'<script src="/'+x+'?v=157"></script>').join('');
function html(){return `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Synthetic desktop acceptance</title>
 ${assets.filter(x=>x.endsWith('.css')).map(x=>'<link rel="stylesheet" href="/'+x+'?v=157">').join('')}
 <div class="nav-bar"><div style="display:flex;width:100%;align-items:center"><div class="nav-brand"><span class="nav-title"><strong>mora</strong></span></div><nav id="desktopMainNav" class="desktop-main-nav"></nav><div id="nav-back"></div></div></div>
 <nav id="desktopSectionNav" class="desktop-section-nav" hidden></nav><div id="desktopSessionNav" hidden></div><main id="app"></main>${scripts}
 <script>
 const questions=${json(questions)},receipts=[];let state={screen:'subjectHome'},_pendingActiveQuizLeaveAction=null,_allowQuizBackOnce=false;
 const formatTime=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'),getGrade=()=>({color:'#4e60f7',label:'Complete'});
 const reportSaveFailure=()=>{},canUseAppHistory=()=>false,getQuizModeSetupScreen=()=> 'subjectHome',writeRouteForCurrentState=()=>{},syncRouteFromState=()=>{};
 function isActiveQuizScreen(){return ['quiz','examQuiz'].includes(state.screen)}
 function requestLeaveActiveQuizToScreen(screen){_pendingActiveQuizLeaveAction=()=>{state.screen=screen;renderApp()};confirmLeaveActiveQuiz()}
 function resetQuizAttemptState(){state.v2Attempt=null;state.v2Entry=null}function examGoToPage(){}
 function start(mode){
  state={screen:mode==='exam'?'examQuiz':'quiz',currentSubject:'synthetic',current:0,questions,answered:false,timerPaused:false,timerSeconds:0,countdownLimit:0,timerPausedMs:0,timerStartedAt:Date.now(),showReview:false,examSubmitted:false};
  state.v2Attempt=MoraV2Attempt.create({moduleKey:'synthetic',contentVersionId:'synthetic_desktop_v1',ownerId:null,questions,mode,saveAnswer:async(...args)=>{receipts.push('answer');return args.at(-1).operationId},saveSession:async(...args)=>{receipts.push('session');return args.at(-1).operationId}});
  state.v2Entry={images:{diagram:{alt:'Synthetic beam figure',caption:'Synthetic figure'}},stimuli:{},questionAssets:q=>q.id===questions[0].id?['diagram']:[],image:async()=>'/synthetic.svg',release(){}};renderApp();
 }
 function renderApp(){
  MoraDesktopShell.sync({screen:state.screen,readAdmin:()=>false,navigate:navigateDesktopPage,readSession:getDesktopSessionState});
  document.getElementById('nav-back').innerHTML='<button onclick="requestLeaveActiveQuizToScreen(&quot;subjectHome&quot;)">Back</button>';
  const host=document.getElementById('app');
  if(isActiveQuizScreen()){host.innerHTML=renderV2Quiz();hydrateV2Question();}
  else if(state.screen==='results'){host.innerHTML=renderV2Results();if(state.showReview)hydrateV2Review();}
  else if(state.screen==='analytics')host.innerHTML=MoraDesktopUI.renderActivity({sessions:[{subject:'synthetic',completed_at:new Date().toISOString(),total:2,score:1,time_taken:180,manual_total:1,manual_completed:1}]},{subjectLabel:()=> 'Synthetic module',formatTime});
  else host.innerHTML=MoraDesktopUI.modulePage({label:'Synthetic module',description:'No hosted services or real progress. Two synthetic questions only.',cards:'<button class="mode-card" onclick="start(&quot;practice&quot;)"><h2>Practice</h2><p>Actual renderer and grading actions</p></button><button class="mode-card" onclick="start(&quot;exam&quot;)"><h2>Exam</h2><p>Actual pause and finish actions</p></button><p id="receipt">In-memory sessions: '+receipts.filter(x=>x==='session').length+'</p>'});
  MoraDesktopShell.mountSessionControls();
 }
 ${section('function getDesktopSessionState()', 'function _doRenderApp()')}
 ${section('function pauseTimer()', 'function getAnsweredQuestionIds()')}
 ${section('function finishQuizAttempt(', 'async function submitExamPaper()')}
 ${section('function confirmLeaveActiveQuiz()', 'function initRouter()')}
 ${section('function renderV2Quiz()', '// Intercept checkAnswer for legacy')}
 ${section('window.nextQuestion = function()', 'function renderV2Results()')}
 ${section('function renderV2Results()', 'function hydrateV2Review()')}
 ${app.slice(app.indexOf('function hydrateV2Review()'))}
 renderApp();</script>`;}
function admin(){return require('./curriculum-admin-harness.cjs').html().replace('</head>','<link rel="stylesheet" href="/desktop_shell.css"><link rel="stylesheet" href="/desktop_ui.css"></head>').replace('<body>','<body data-desktop-app="true" data-desktop-screen="admin">').replace('<div id="host">','<div id="app"><div id="host">').replace('</body>','</div></body>');}
const extra=['js/curriculum_registry.js','js/curriculum_content_metadata.js','js/app_curriculum_admin.js','js/app_content_studio.js','js/app_admin_tabs.js','js/app_studio_workspace.js','js/content_schema.js','js/math_catalogue.js','js/app_math_authoring.js','js/app_sample_explorer.js','js/app_content_upload.js'];
exports.html=html;
if(require.main===module)http.createServer((req,res)=>{
 try{const url=new URL(req.url,'http://127.0.0.1:4262');res.setHeader('Cache-Control','no-store');
  if(url.pathname==='/'){res.setHeader('Content-Type','text/html');res.end(html());return;}
  if(url.pathname==='/admin'){res.setHeader('Content-Type','text/html');res.end(admin());return;}
  if(url.pathname==='/synthetic.svg'){res.setHeader('Content-Type','image/svg+xml');res.end('<svg xmlns="http://www.w3.org/2000/svg" width="480" height="160"><rect width="480" height="160" fill="white"/><path d="M50 110h380M80 110l-15 25h30zm320 0-15 25h30zM240 20v65m-8-10 8 10 8-10" stroke="#4e60f7" fill="none" stroke-width="3"/></svg>');return;}
  const file=url.pathname.slice(1);if(!assets.includes(file)&&!extra.includes(file)&&!/^vendor\/katex\/fonts\/[A-Za-z_0-9.-]+\.(woff2?|ttf)$/.test(file)){res.writeHead(404).end();return;}
  res.setHeader('Content-Type',file.endsWith('.js')?'text/javascript':file.endsWith('.css')?'text/css':'font/woff2');res.end(read(file));
 }catch(e){res.writeHead(500).end('Synthetic desktop fixture failed');}
}).listen(4262,'127.0.0.1',()=>console.log('Synthetic desktop acceptance: http://127.0.0.1:4262'));
