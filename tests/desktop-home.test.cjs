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

test('signed-in Home boot: curriculum background refresh never blocks cached Home, snapshot timestamp never resets module loads, and static skeleton is preserved without collapse',()=>{
 const f=fixture();
 try{
  f.signIn();
  f.setMembership({status:'ready',ids:['sem1']});
  f.c.window.MoraEnrollments={snapshot:()=>({status:'ready',ids:['math']})};
  let curStatus={loading:true,source:'cache',revision:7};
  f.c.window.MoraCurriculum={getStatus:()=>curStatus,getModuleEntries:()=>({units:[],papers:[]})};
  f.c._learningSnapshotAt=1;
  f.c._learningSnapshotCache={totals:{totalQuizzes:2,totalQuestions:10,totalCorrect:8,accuracy:80,currentStreak:1,manualTotal:0,manualCompleted:0},sessions:[{completed_at:'2026-12-30T10:00:00Z'}],homePerformance:{complete:true,pendingModules:[]}};
  // 1. Background curriculum refresh over cached data must NOT hold Home on Loading Home
  let html=f.paint();
  assert.doesNotMatch(html,/Loading Home/,'cached curriculum refresh must not block Home behind skeleton');
  assert.match(html,/80%/);
  // Cold curriculum loading (no cache/server yet) still waits on skeleton
  curStatus={loading:true,source:'idle',revision:0};
  // Fresh account generation so confirmed cache doesn't mask cold pending behavior
  f.c.authGeneration++;
  assert.match(f.paint(),/Loading Home/,'cold uncached curriculum loading still displays skeleton');
  // 2. progressRevision is content-fingerprinted, not tied to _learningSnapshotAt timestamp
  curStatus={loading:false,source:'server',revision:7};
  let capturedRevisions=[];
  const realRender=f.c.window.MoraDesktopHome.render;
  f.c.window.MoraDesktopHome.render=data=>{capturedRevisions.push(data.progressRevision);return realRender(data);};
  f.c._learningSnapshotAt=1;
  f.paint();
  f.c._learningSnapshotAt=Date.now()+9999;
  f.paint();
  assert.equal(capturedRevisions[0],capturedRevisions[1],'background snapshot refresh with identical data must keep progressRevision stable');
  f.c._learningSnapshotCache.totals.totalQuestions=11;
  f.paint();
  assert.notEqual(capturedRevisions[1],capturedRevisions[2],'changed snapshot totals must advance progressRevision');
  // 3. Static [data-home-loading] skeleton is preserved without duplicate React mountHome while pending
  const container=f.dom.window.document.createElement('div');
  container.innerHTML='<section class="study-home study-home-skeleton" data-home-loading aria-busy="true"><div class="study-home-skeleton-greeting"></div></section>';
  const originalNode=container.firstElementChild;
  let reactMounts=0;
  f.c.window.MoraStudyUI={isMounted:()=>false,mountHome:()=>{reactMounts++;}};
  f.c.authGeneration++;
  f.c.authReady=false;
  const pendingHtml=realRender({ownerKey:'"pending-test"',pending:true});
  f.c.window.MoraDesktopHome.mount(container,pendingHtml);
  assert.equal(reactMounts,0,'must not tear down static [data-home-loading] skeleton to remount duplicate React skeleton');
  assert.equal(container.firstElementChild,originalNode,'exact static skeleton DOM node stays mounted');
  // 4. coverStudentArea preserves neutral [data-home-loading] skeleton in place, keeps inert=true, and scrubs real student content
  const authSrc=fs.readFileSync('auth.js','utf8');
  const coverSrc=authSrc.slice(authSrc.indexOf('function coverStudentArea()'),authSrc.indexOf('function activateAccount()'));
  const authDom=new JSDOM('<div class="nav-bar"></div><div id="app"><section class="study-home study-home-skeleton" data-home-loading aria-busy="true"></section></div>');
  const ac={document:authDom.window.document};
  vm.createContext(ac);vm.runInContext(coverSrc,ac);
  const staticSkel=authDom.window.document.querySelector('#app > [data-home-loading]');
  ac.coverStudentArea();
  assert.equal(authDom.window.document.getElementById('app').inert,true);
  assert.equal(authDom.window.document.querySelector('.nav-bar').inert,true);
  assert.equal(authDom.window.document.getElementById('app').firstElementChild,staticSkel,'neutral startup skeleton preserved without 64px collapse');
  // When #app holds real student content, coverStudentArea scrubs it and renders neutral 2-column skeleton
  authDom.window.document.getElementById('app').innerHTML='<main class="study-home">Private student score</main>';
  ac.coverStudentArea();
  assert.doesNotMatch(authDom.window.document.getElementById('app').textContent,/Private student score/);
  assert.ok(authDom.window.document.querySelector('#app > .study-home-skeleton[data-home-loading]'),'replaces real content with neutral 2-column Home skeleton');
  authDom.window.close();
 }finally{f.dom.window.close()}
});

test('Stage 3d single-frame paint & zero-flash navigation guards',()=>{
 const app=fs.readFileSync('quiz_app.js','utf8');
 const doRender=app.slice(app.indexOf('function _doRenderApp()'),app.indexOf('function finishAppRender('));
 const finishRender=app.slice(app.indexOf('function finishAppRender('),app.indexOf('function appScrollToElement('));
 assert.match(doRender,/readAdminHint:\s*\(\)=>typeof hasAdminTabHint==='function' && hasAdminTabHint\(\)/,'wires UI-only admin hint to desktop shell');
 assert.match(doRender,/service\?\.refresh\(\{\s*background:\s*status === 'ready'\s*\}\)/,'Modules tab keeps ready enrollments mounted during background refresh');
 assert.match(finishRender,/if\s*\(!hadViewEnter\)\s*\{\s*app\.classList\.add\('app-view-enter'\)/,'adds app-view-enter synchronously when not mid-animation to prevent 1-frame white flash');
 assert.match(app,/dataset\?\.studyStartup === 'modules' && typeof preloadModulesPagesBundle === 'function'[\s\S]*?preloadModulesPagesBundle\(\)/,'preloads modules-pages bundle in parallel with bootAuth on /dashboard or /catalog');
 const authSrc=fs.readFileSync('auth.js','utf8');
 assert.match(authSrc,/function isAdmin\(\)\s*\{\s*return userProfile\?\.is_admin === true;\s*\}/,'isAdmin() remains strictly live server profile only');
 assert.match(authSrc,/function hasAdminTabHint\(\)[\s\S]*?if\s*\(userProfile !== null\)\s*return userProfile\?\.is_admin === true;/,'hasAdminTabHint() yields to live userProfile as soon as loaded');
 const homeTsx=fs.readFileSync('tests/question-react-preview/src/study-ui/HomeView.tsx','utf8');
 assert.doesNotMatch(homeTsx,/home-bulb\.svg|home-target\.svg/,'HomeView inlines bulb and target SVGs for Frame-1 paint');
 assert.match(homeTsx,/function HomeBulbSvg\(\)[\s\S]*function HomeTargetSvg\(\)/,'HomeView defines inline bulb and target SVG components');
 assert.match(homeTsx,/titleAnimRef[\s\S]*animate:\s*false[\s\S]*animate:\s*true/,'HomeView skips home-title-enter opacity fade on initial mount');
 // MoraYou initialData hydrates same owner synchronously and isolates across account switches
 const youDom=new JSDOM('<div id="app"></div>');
 try{
  const mounted=[];
  let uid='student-a', gen=1;
  const snapA={profile:{display_name:'Student A'},sessions:[{completed_at:'2026-12-30T10:00:00Z',score:4,total:5,time_taken:60}],achievements:[{id:'a1',label:'First',progress:1,unlocked:true}],bySubject:{math:{attempted:5,accuracy:80,quizzes:1}}};
  const yc={
   window:youDom.window,document:youDom.window.document,localStorage:{getItem:()=>null,setItem(){},removeItem(){},length:0},
   sessionStorage:{getItem:()=>null,setItem(){},removeItem(){}},
   SUPABASE_URL:'https://example.supabase.co',
   getUserId:()=>uid,authGeneration:gen,authReady:true,_learningSnapshotCache:snapA,
   LEARNING_AVATARS:[{id:'initials',label:'Initials',icon:'SA',color:'#111',bg:'#eee',group:'Classic'}],
   lpProfileAppearance:p=>({display_name:p?.display_name||'Student'}),
   lpSubjectLabel:k=>k.toUpperCase(),
   getSemesters:()=>[],getDepartments:()=>[],getStreams:()=>[],getModules:()=>[],
   isAdmin:()=>false,isFlagged:()=>false,getFlaggedIds:()=>new Set(),SUBJECTS:{},
   dbLoadLearningSnapshot:async()=>snapA,dbLoadHistory:async()=>[],dbLoadFlags:async()=>{},
   dbRun:async(_l,fn)=>fn(),_sb:{from:()=>({select:()=>({eq:()=>({maybeSingle:async()=>({data:null,error:null}),limit:async()=>({data:[],error:null})})})})},
   navigateDesktopPage(){},showAuthModal(){},authSignOut:async()=>{},updateProfileSetting:async()=>{},uploadProfileAvatar:async()=>{},downloadProgressRecovery(){},runAuthMutation:fn=>fn(),
   setTimeout,clearTimeout
  };
  youDom.window.MoraAccount={mountYou:(_host,props)=>mounted.push(props),unmount(){}};
  youDom.window.MoraDesktopUI={moduleTheme:()=>['#111','#fff','#eee']};
  vm.createContext(yc);
  vm.runInContext(fs.readFileSync('js/app_you.js','utf8'),yc);
  const appEl=youDom.window.document.getElementById('app');
  yc.window.MoraYou.mount(appEl,'analytics');
  assert.ok(mounted.at(-1).initialData,'analytics receives synchronous initialData from _learningSnapshotCache');
  assert.equal(mounted.at(-1).initialData.profile.display_name,'Student A');
  // Cold history screen does not show a misleading empty attempts list before history loads
  yc.window.MoraYou.unmount();
  yc.window.MoraYou.mount(appEl,'history');
  assert.equal(mounted.at(-1).initialData,null,'cold history screen waits for real attempts rather than flashing empty state');
  // Account switch clears cached initialData so Student B never sees Student A
  yc.window.MoraYou.unmount();
  uid='student-b'; yc.authGeneration=2; yc._learningSnapshotCache=null;
  yc.window.MoraYou.mount(appEl,'analytics');
  assert.equal(mounted.at(-1).initialData,null,'account switch immediately clears previous owner initialData');
 }finally{youDom.window.close();}
});
