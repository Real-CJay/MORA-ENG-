// Native desktop acceptance. Actual V2 renderer/attempt/actions, synthetic questions,
// in-memory receipts only. The server cannot serve question banks or credentials.
const fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(__dirname,'..'),read=file=>fs.readFileSync(path.join(root,file),'utf8');
const app=read('quiz_app.js'),auth=read('auth.js'),section=(start,end,source=app)=>{const a=source.indexOf(start),b=source.indexOf(end,a+start.length);if(a<0||b<=a)throw Error(start);return source.slice(a,b)};
const json=v=>JSON.stringify(v).replace(/</g,'\\u003c');
const questions=[1,2].map(n=>({id:'__dev_synthetic_desktop_'+n,type:'mcq',unit:1,body:[{type:'text',value:'Synthetic interface question '+n+'. Choose the second option.'},...(n===1?[{type:'image',assetId:'diagram'}]:[])],
 options:[{label:'a',body:[{type:'text',value:'First option'}]},{label:'b',body:[{type:'text',value:'Second option'}]}],answer:{mode:'single',value:'b'},explanation:[{type:'text',value:'Synthetic explanation. The second option is correct.'}]}));
const layoutSamples={
 flowchart:{type:'image_based',body:[{type:'text',value:'Trace the accumulator. What value is printed for the input 4?'} ,{type:'image',assetId:'flowchart'}],
  choices:['4','8','12','16'], explanation:'The flowchart doubles the input before printing it.'},
 math:{body:[{type:'text',value:String.raw`For $x\in\mathbb R$, consider the function below.`},{type:'math',latex:String.raw`f(x)=\frac{x^2-4}{x-2},\qquad x\ne2`},
  {type:'text',value:String.raw`I. The original expression is undefined at $x=2$.
II. For $x\ne2$, the expression is equal to $x+2$.
III. The limit at $x=2$ is zero.
Which statements are true?`}],
  choices:['I only','I and II','II and III','All three'],explanation:'Factoring the numerator gives x + 2 away from x = 2, so the limit is 4.'},
 code:{body:[{type:'text',value:'Which result does this function produce for the input list below?'},{type:'code',language:'Python', value:'def sum_even(values):\n    total = 0\n    for value in values:\n        if value % 2 == 0:\n            total += value\n    return total\n\nprint(sum_even([2, 3, 6]))'}],
  choices:['2','8','9','11'],explanation:'Only 2 and 6 contribute to the total.'},
 matching:{type:'matching',body:[{type:'text',value:'Match each sample with its description.'}],
  matching:{left:[{id:'solid',body:[{type:'text',value:'Solid'}]},{id:'liquid',body:[{type:'text',value:'Liquid'}]}],
   right:[{id:'fixed',body:[{type:'text',value:'Fixed shape'}]},{id:'flows',body:[{type:'text',value:'Takes the shape of its container'}]}]},
  answer:{mode:'matching',value:[{leftId:'solid',rightId:'fixed'},{leftId:'liquid',rightId:'flows'}]},
  explanation:'Solids keep their shape. Liquids take the shape of their container.'},
 output:{type:'code_output',body:[{type:'code',language:'Python',value:'print(2)\nprint(3)'},
  {type:'text',value:'Enter the two output lines.'}],answer:{mode:'text',value:['2\n3']},explanation:'The program prints one value per line.'},
 multiple:{type:'multi_select',body:[{type:'text',value:'Select the even numbers.'}],
  choices:['2','3','4','5'],answer:{mode:'multiple',value:['a','c']},explanation:'Both 2 and 4 are divisible by two.'},
 numeric:{type:'numeric',body:[{type:'text',value:'Enter both roots of the equation.'},
  {type:'math',latex:'x^2-4=0'}],answer:{mode:'numeric',value:[2,-2],matchMode:'all',extraAllowed:true},explanation:'The two roots are 2 and −2.'},
 short:{type:'short_answer',body:[{type:'text',value:'Name a polygon with three sides.'}],
  answer:{mode:'text',value:'triangle'},explanation:'A triangle has three sides.'},
 manual:{type:'written',body:[{type:'text',value:'Describe the assumptions behind your synthetic estimate.'}],
  answer:{mode:'manual',value:null},explanation:'A review considers the assumptions and their justification.'},
 written:{type:'structured',body:[{type:'text',value:'Explain why 2 is an even number.'}],
  answer:{mode:'self_mark',value:null},explanation:'Two is divisible by two with a remainder of zero.'}
};
const assets=['js/app_helpers.js','vendor/inter/InterVariable.woff2','quiz_style.css','desktop_shell.css','desktop_ui.css','js/app_desktop_ui.js','js/app_desktop_home.js','js/app_desktop_shell.js','js/question_runtime.js','js/app_v2_responses.js','js/app_v2_attempt.js','js/question_renderer.js','vendor/dompurify/purify.min.js','vendor/format-parser/entities.min.js','js/math_protocol.js','js/math_worker_client.js','js/math_worker.js','js/safe_formatting.js','vendor/katex/katex.min.css','vendor/katex/katex.min.js','vendor/katex/contrib/auto-render.min.js'];
const optionalAssets=['vendor/react-question/react-runtime.min.js','vendor/react-question/question-help.min.js','assets/mascot/v1/mascot.svg'];
const scripts=assets.filter(x=>x.endsWith('.js')&&!['js/math_worker.js','js/question_renderer.js'].includes(x)).map(x=>'<script src="/'+x+'?v=159"></script>').join('');
function html(){return `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Synthetic desktop acceptance</title>
 ${assets.filter(x=>x.endsWith('.css')).map(x=>'<link rel="stylesheet" href="/'+x+'?v=159">').join('')}
 <div class="nav-bar"><div style="display:flex;width:100%;align-items:center"><div class="nav-brand"><span class="nav-title"><strong>mora</strong></span></div><nav id="desktopMainNav" class="desktop-main-nav"></nav><div id="nav-back"></div></div></div>
 <nav id="desktopSectionNav" class="desktop-section-nav" hidden></nav><div id="desktopSessionNav" hidden></div><main id="app"></main>${scripts}
 <script>
 const questions=${json(questions)},receipts=[];let state={screen:'subjectHome'},_pendingActiveQuizLeaveAction=null,_allowQuizBackOnce=false;
 const legacyQuestions=[1,2].map(n=>({id:'__dev_synthetic_legacy_'+n,unit:1,year:'Synthetic paper',text:'Synthetic interface question '+n+'. Which option equals two?',img:n===1?'/synthetic.svg':null,imgAlt:'Synthetic beam figure',opts:['One','Two','Three','Four'],ans:1,exp:'Two is the second option.'}));
 const letters=['A','B','C','D'],answerHistory={},rootAssetPath=s=>s,subj=()=>({color:'#4e60f7',label:'Synthetic module'}),getQuizModeMeta=()=>({isTarget:false,label:'Practice'}),unitClass=()=>'',unitTag=()=> 'Synthetic unit';
 const authGeneration=0,getUserId=()=>null,getGuestId=()=> 'desktop-synthetic-guest';
 ${section('const _flagsCache','// ── Performance cache',auth)}
 ${section('function v2FlagStore(','async function startV2Quiz(')}
 const formatTime=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'),getGrade=()=>({color:'#4e60f7',label:'Complete'});
 function openImgViewer(src,alt){
  const viewer=document.createElement('dialog'),image=new Image(),close=document.createElement('button');
  viewer.setAttribute('aria-label','Enlarged figure');image.src=src;image.alt=alt;image.style.maxWidth='min(82vw,760px)';
  close.textContent='Close';close.onclick=()=>viewer.close();
  viewer.append(image,close);viewer.addEventListener('close',()=>viewer.remove(),{once:true});document.body.append(viewer);viewer.showModal();
 }
 const reportSaveFailure=()=>{},canUseAppHistory=()=>false,getQuizModeSetupScreen=()=> 'subjectHome',writeRouteForCurrentState=()=>{},syncRouteFromState=()=>{};
 function isActiveQuizScreen(){return ['quiz','examQuiz'].includes(state.screen)}
 function requestLeaveActiveQuizToScreen(screen){_pendingActiveQuizLeaveAction=()=>{state.screen=screen;renderApp()};confirmLeaveActiveQuiz()}
 function resetQuizAttemptState(){state.v2Attempt=null;state.v2Entry=null}function examGoToPage(){}
 const layoutSamples=${json(layoutSamples)};
 function start(mode,sample){
  if(mode==='legacy'){state={screen:'quiz',currentSubject:'synthetic',current:0,questions:legacyQuestions,results:[],score:0,answered:false,selected:-1,devBlockFixture:true,timerPaused:false,timerSeconds:0,countdownLimit:0,timerPausedMs:0,timerStartedAt:Date.now()};renderApp();return;}
  const selection=layoutSamples[sample];
  const selectedQuestions=selection?[{...questions[0],body:selection.body,type:selection.type||questions[0].type,
   options:selection.choices?.map((value,index)=>({label:'abcd'[index],body:[{type:'text',value}]})),
   answer:selection.answer||questions[0].answer,matching:selection.matching,
   explanation:[{type:'text',value:selection.explanation}]}]:questions;
  state={screen:mode==='exam'?'examQuiz':'quiz',currentSubject:'synthetic',current:0,questions:selectedQuestions,answered:false,timerPaused:false,timerSeconds:0,countdownLimit:0,timerPausedMs:0,timerStartedAt:Date.now(),showReview:false,examSubmitted:false};
  state.v2Attempt=MoraV2Attempt.create({moduleKey:'synthetic',contentVersionId:'synthetic_desktop_v1',ownerId:null,questions:selectedQuestions,mode,flagStore:v2FlagStore('synthetic'),saveAnswer:async(...args)=>{receipts.push('answer');return args.at(-1).operationId},saveSession:async(...args)=>{receipts.push('session');return args.at(-1).operationId}});
  state.v2Entry={images:{diagram:{alt:'Synthetic beam figure',caption:'Synthetic figure'},flowchart:{alt:'Synthetic accumulator flowchart',caption:'Figure 1 · Accumulator flowchart'}},stimuli:{},
    manifest:{questionHints:{[questions[0].id]:['Start with the two choices.','Compare the first and second option.']}},
    questionAssets:q=>q.body.filter(block=>block.type==='image'&&block.assetId!=='missing').map(block=>block.assetId),
    image:async id=>id==='flowchart'?'/synthetic-flowchart.svg':'/synthetic.svg',release(){}};renderApp();
 }
 function renderApp(){
  disposeV2QuestionHelp();
  MoraDesktopShell.sync({screen:state.screen,readAdmin:()=>false,navigate:navigateDesktopPage,readSession:getDesktopSessionState});
  document.getElementById('nav-back').innerHTML='<button onclick="requestLeaveActiveQuizToScreen(&quot;subjectHome&quot;)">Back</button>';
  const host=document.getElementById('app');
  if(isActiveQuizScreen()){host.innerHTML=state.v2Attempt?renderV2Quiz():renderQuiz();if(state.v2Attempt)hydrateV2Question();else MoraFormatting.renderMath(host);}
  else if(state.screen==='results'){host.innerHTML=renderV2Results();if(state.showReview)hydrateV2Review();}
  else if(state.screen==='analytics')host.innerHTML=MoraDesktopUI.renderActivity({sessions:[{subject:'synthetic',completed_at:new Date().toISOString(),total:2,score:1,time_taken:180,manual_total:1,manual_completed:1}]},{subjectLabel:()=> 'Synthetic module',formatTime});
  else host.innerHTML=MoraDesktopUI.modulePage({label:'Synthetic question player',description:'No hosted services or real progress.',cards:
   Object.entries({flowchart:'Flowchart',math:'Maths · Equation and statements',code:'CS · Python code',matching:'Matching',output:'Code output',multiple:'Multiple selection',numeric:'Numeric entry',short:'Short answer',manual:'Written response',written:'Structured response'}).map(([key,label])=>
    '<button class="mode-card" onclick="start(&quot;practice&quot;,&quot;'+key+'&quot;)"><h2>'+label+'</h2></button>').join('')+
   '<button class="mode-card" onclick="start(&quot;legacy&quot;)"><h2>Legacy practice</h2><p>Select, Check and continue with the actual engine</p></button><button class="mode-card" onclick="start(&quot;practice&quot;)"><h2>Practice</h2><p>Actual renderer and grading actions</p></button><button class="mode-card" onclick="start(&quot;exam&quot;)"><h2>Exam</h2><p>Actual pause and finish actions</p></button><p id="receipt">In-memory sessions: '+receipts.filter(x=>x==='session').length+'</p>'});
  MoraDesktopShell.mountSessionControls();
  MoraDesktopUI.mountStudySurface();
 }
 ${section('function getDesktopSessionState()', 'function _doRenderApp()')}
 ${section('function pauseTimer()', 'function getAnsweredQuestionIds()')}
 ${section('function canonicalAnswer(', 'function saveAttemptMetadata()')}
 ${section('function revealPracticeAnswer(', '// ── Keyboard Shortcuts')}
 ${section('function renderQuiz()', 'function renderResults()')}
 ${section('function finishQuizAttempt(', 'async function submitExamPaper()')}
 ${section('function clearPracticeSubmitWarning()', 'function initRouter()')}
 ${section('function publishedUnitLabel(', 'function buildV2QuizProps()')}
 ${section('function captureV2Draft(', 'function toggleV2ExamFlag(')}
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
 if(url.pathname==='/synthetic-flowchart.svg'){res.setHeader('Content-Type','image/svg+xml');res.end('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 320" width="400" height="320"><g stroke="#536179" stroke-width="1.6" fill="#f5f7fb"><rect x="110" y="24" width="180" height="44" rx="20"/><path d="M117 100h180l-14 44H103z"/><rect x="110" y="176" width="180" height="44" rx="6"/><path d="M117 252h180l-14 44H103z"/><path fill="none" d="M200 68v32m-6-7 6 7 6-7m-6 51v32m-6-7 6 7 6-7m-6 51v32m-6-7 6 7 6-7"/></g><g font-family="sans-serif" font-size="17" fill="#253142" text-anchor="middle"><text x="200" y="51">Start</text><text x="200" y="128">Read input</text><text x="200" y="204">Double the value</text><text x="200" y="280">Print the result</text></g></svg>');return;}
  const file=url.pathname.slice(1);if(!assets.includes(file)&&!optionalAssets.includes(file)&&!extra.includes(file)&&!/^vendor\/katex\/fonts\/[A-Za-z_0-9.-]+\.(woff2?|ttf)$/.test(file)){res.writeHead(404).end();return;}
  res.setHeader('Content-Type',file.endsWith('.js')?'text/javascript':file.endsWith('.css')?'text/css':file.endsWith('.svg')?'image/svg+xml':'font/woff2');res.end(fs.readFileSync(path.join(root,file)));
 }catch(e){res.writeHead(500).end('Synthetic desktop fixture failed');}
}).listen(Number(process.env.MORA_QUESTION_PORT || 4262),'127.0.0.1',()=>console.log('Synthetic desktop acceptance: http://127.0.0.1:'+(process.env.MORA_QUESTION_PORT || '4262')));
