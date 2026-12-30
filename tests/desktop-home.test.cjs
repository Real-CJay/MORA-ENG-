const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {JSDOM}=require('jsdom');
function fixture(){
 const dom=new JSDOM('<body></body>');let membership={status:'loading',ids:[]},signed=false;
 const c={document:dom.window.document,window:{matchMedia:()=>({matches:true,addEventListener(){}})},
  SUBJECTS:{},state:{screen:'landing'},authReady:false,authGeneration:0,_navigationEpoch:0,
  _learningSnapshotCache:{totals:{totalQuestions:0,totalCorrect:0,accuracy:null,currentStreak:0}},
  getUserId:()=>signed?'synthetic-student':null,
  localStorage:{getItem:()=>null},isLoggedIn:()=>signed,curriculumHelpersReady:()=>true,
  ensureCurriculumHomeSelection:()=>({semesters:[{id:'sem1',label:'Synthetic semester'}]}),isArchived:()=>false,
  escapeHTML:v=>String(v).replace(/</g,'&lt;').replace(/"/g,'&quot;'),getDisplayName:()=>'<img src=x onerror=alert(1)>',
  navigateDesktopPage:id=>visits.push(id)};
 const visits=[];c.window.MoraSemesterEnrollments={snapshot:()=>membership};
 vm.createContext(c);vm.runInContext(fs.readFileSync('js/app_desktop_home.js','utf8'),c);
 const app=fs.readFileSync('quiz_app.js','utf8');vm.runInContext(app.slice(app.indexOf('function renderLanding()'),app.indexOf('function renderEnrollmentCatalog()')),c);
 return {c,dom,visits,setMembership:v=>{membership=v},signIn:()=>{signed=true;c.authReady=true;c.authGeneration++},paint:()=>{const html=c.renderLanding();dom.window.document.body.innerHTML=html;return html}};
}
test('real desktop landing retains pending/error recovery and omits the removed semester section',()=>{
 const f=fixture();try{let html=f.paint();assert.match(html,/Loading Home/);assert.doesNotMatch(html,/0 enrolled|Explore modules/);
 f.c.authReady=true;f.setMembership({status:'error',ids:[],error:'Membership unavailable'});html=f.paint();assert.match(html,/Your modules are unavailable/);assert.match(html,/Membership unavailable/);
 let reads=0;f.c.window.MoraSemesterEnrollments.refresh=()=>{reads++};f.dom.window.document.querySelector('[data-home-retry=semesters]').click();assert.equal(reads,1,'Retry keeps the existing semester enrollment reader');
 f.signIn();f.setMembership({status:'ready',ids:[]});html=f.paint();assert.match(html,/Choose your modules/);assert.doesNotMatch(html,/0 enrolled|Join a semester|My semesters/);
 f.setMembership({status:'ready',ids:['sem1']});html=f.paint();assert.match(html,/Choose your modules/);assert.doesNotMatch(html,/1 enrolled|Synthetic semester|data-curriculum-semester=/);}finally{f.dom.window.close()}
});
test('desktop Home escapes account labels and routes the empty enrolled view to My Modules',()=>{
 const f=fixture();try{f.signIn();f.setMembership({status:'ready',ids:['sem1']});const html=f.paint();assert(!html.includes('<img src=x'));assert.match(html,/&lt;img/);
 f.c.window.MoraEnrollments={snapshot:()=>({status:'ready'})};
 f.c.window.MoraEnrolledDashboard={build:()=>[{label:'Mathematics',key:'math',locations:[{available:true}]}]};
 assert.match(f.paint(),/Choose your modules/);assert.doesNotMatch(f.paint(),/Explore modules|Browse modules/);
 f.dom.window.document.querySelector('[data-desktop-home-route=dashboard]').click();assert.deepEqual(f.visits,['dashboard']);
 const b=f.dom.window.document.createElement('button');b.dataset.desktopHomeRoute='admin';f.dom.window.document.body.appendChild(b);b.click();assert.deepEqual(f.visits,['dashboard']);}finally{f.dom.window.close()}
});
test('same-account refresh keeps confirmed Home and an account change clears it',()=>{
 const f=fixture();try{f.signIn();f.setMembership({status:'ready',ids:['sem1']});f.c._learningSnapshotCache={totals:{totalQuestions:12,totalCorrect:9,accuracy:75,currentStreak:2,manualTotal:3,manualCompleted:1}};
 let html=f.paint();assert.match(html,/75%/);assert.match(html,/Manual work: 1 \/ 3/);assert.doesNotMatch(html,/Exam Readiness|instant AI/);
 f.c._learningSnapshotCache=null;f.setMembership({status:'loading',ids:[]});assert.equal(f.paint(),html);
 f.c.authGeneration++;assert.match(f.paint(),/Loading Home/);assert.doesNotMatch(f.paint(),/75%|Manual work/);
 f.setMembership({status:'ready',ids:[]});f.c.state.landingProgress.status='error';
 assert.match(f.paint(),/Progress is unavailable/);assert.doesNotMatch(f.paint(),/75%/);}finally{f.dom.window.close()}
});
test('weekday markers reflect actual sessions separately from the consecutive-day streak',()=>{
 const f=fixture();
 try {
  vm.runInContext(fs.readFileSync('js/app_desktop_ui.js','utf8'),f.c);
  f.signIn();
  f.setMembership({status:'ready',ids:[]});
  const {start}=f.c.window.MoraDesktopUI.periodRange('Week');
  const monday=new Date(start.getTime()+60*60*1000);
  f.c._learningSnapshotCache.sessions=[{completed_at:monday.toISOString(),total:1,score:1,subject:'math'}];
  f.paint();
  assert.equal(f.dom.window.document.querySelector('.demo-home-count strong').textContent,'0');
  const done=f.dom.window.document.querySelectorAll('.demo-home-week .done');
  assert.equal(done.length,1);
  assert.equal(done[0].parentElement.getAttribute('aria-label'),'Monday: practiced');
 } finally { f.dom.window.close(); }
});
test('pre-router desktop render starts Home reads without mounting a view on a deep link',()=>{
 const app=fs.readFileSync('quiz_app.js','utf8');
 const start=app.indexOf('function _doRenderApp()'), end=app.indexOf('  syncRouteFromState();',start);
 const calls=[], c={state:{screen:'landing'},window:{MoraDesktopHome:{isDesktop:()=>true}},_routerReady:false,_pendingStudyEntry:null,
  canUseAppHistory:()=>true,document:{querySelector:()=>null,body:{dataset:{}},documentElement:{dataset:{homeStartup:''}}},renderLanding:()=>calls.push('home')};
 vm.createContext(c);vm.runInContext(app.slice(start,end)+'calls.push("mount");}',Object.assign(c,{calls}));
 c._doRenderApp();assert.deepEqual(calls,['home']);
 delete c.document.documentElement.dataset.homeStartup;c._doRenderApp();assert.deepEqual(calls,['home']);
 c._routerReady=true;c._doRenderApp();assert.deepEqual(calls,['home','mount']);
});
test('light study flag is restricted to Home and module screens, not account/admin/attempt screens',()=>{
 const dom=new JSDOM('<body><nav id="desktopMainNav"></nav><nav id="desktopSectionNav"></nav></body>');
 try{const c={window:dom.window,document:dom.window.document};vm.createContext(c);vm.runInContext(fs.readFileSync('js/app_desktop_shell.js','utf8'),c);
 for(const screen of ['landing','dashboard','enrollmentCatalog','subjectHome','paperHome']){c.window.MoraDesktopShell.sync({screen,readAdmin:()=>false,navigate(){}});assert.equal(c.document.body.dataset.desktopStudy,'true')}
 for(const screen of ['quiz','examQuiz','admin','profile','analytics']){c.window.MoraDesktopShell.sync({screen,readAdmin:()=>false,navigate(){}});assert.equal(c.document.body.dataset.desktopStudy,'false')}}finally{dom.window.close()}
});

test('Stage 2 layout stability guards: zero skeleton entrance restart, zero forced reflow, and zero nav-bar padding transition',()=>{
 const app=fs.readFileSync('quiz_app.js','utf8');
 const doRender=app.slice(app.indexOf('function _doRenderApp()'),app.indexOf('function finishAppRender('));
 const finishRender=app.slice(app.indexOf('function finishAppRender('),app.indexOf('function appScrollToElement('));
 assert.doesNotMatch(doRender,/\bwasSkeleton\b/,'_doRenderApp must not restart entrance animation while loading skeletons are visible');
 assert.doesNotMatch(finishRender,/void\s+app\.offsetWidth/,'finishAppRender must not force synchronous layout reflow');
 assert.match(finishRender,/isSkeletonNow/,'finishAppRender must skip app-view-enter while a loading skeleton is mounted');
 const quizCss=fs.readFileSync('quiz_style.css','utf8');
 assert.doesNotMatch(quizCss,/\.nav-bar\s*\{[^}]*transition\s*:[^;}]*\bpadding\b/s,'quiz_style.css must not animate .nav-bar padding');
 const shellCss=fs.readFileSync('desktop_shell.css','utf8');
 const mobileNav=shellCss.slice(shellCss.indexOf('@media (width < 1000px)'));
 assert.match(mobileNav,/\.nav-bar[\s\S]*?transition\s*:\s*none/,'desktop_shell.css mobile .nav-bar must disable layout transitions on load');
});
