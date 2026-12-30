const {test}=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const {JSDOM}=require('jsdom');
const source=fs.readFileSync('js/app_desktop_shell.js','utf8');
function harness(){
 const dom=new JSDOM('<body><nav id="desktopMainNav"></nav><nav id="desktopSectionNav"></nav></body>');
 const c={window:dom.window,document:dom.window.document};vm.createContext(c);vm.runInContext(source,c);
 let admin=false;const visits=[];
 const sync=screen=>c.window.MoraDesktopShell.sync({screen,readAdmin:()=>admin,navigate:id=>visits.push(id)});
 const labels=id=>[...c.document.getElementById(id).children].map(n=>n.textContent);
 return {dom,c,sync,visits,labels,setAdmin:v=>{admin=v}};
}
test('main navigation uses real destinations, with Admin immediately after You only for admins',()=>{
 const h=harness();try{h.sync('landing');assert.deepEqual(h.labels('desktopMainNav'),['Home','Modules','You']);
 h.setAdmin(true);h.c.window.MoraDesktopShell.refresh();assert.deepEqual(h.labels('desktopMainNav'),['Home','Modules','You','Admin']);
 h.c.document.querySelector('[data-desktop-destination=admin]').click();assert.deepEqual(h.visits,['admin']);
 h.setAdmin(false);h.c.window.MoraDesktopShell.refresh();assert.deepEqual(h.labels('desktopMainNav'),['Home','Modules','You']);}finally{h.dom.window.close()}
});
test('a previously rendered Admin button rechecks the role before invoking navigation',()=>{
 const h=harness();try{h.setAdmin(true);h.sync('landing');const stale=h.c.document.querySelector('[data-desktop-destination=admin]');
 h.setAdmin(false);stale.click();assert.equal(h.visits.length,0);assert.equal(h.c.document.querySelector('[data-desktop-destination=admin]'),null);}finally{h.dom.window.close()}
});
test('You links share one header and the old section tabs stay hidden',()=>{
 const h=harness();try{
 for(const screen of ['analytics','history','stats','profile','weakAreas','achievements','leaderboards']){
  h.sync(screen);assert.equal(h.c.document.querySelector('#desktopMainNav [aria-current=page]').textContent,'You');
  assert.equal(h.c.document.getElementById('desktopSectionNav').hidden,true);
  assert.deepEqual(h.labels('desktopSectionNav'),[]);
 }
 for(const screen of ['dashboard','enrollmentCatalog','subjectHome']){
  h.sync(screen);
  assert.equal(h.c.document.getElementById('desktopSectionNav').hidden,true);
  assert.deepEqual(h.labels('desktopSectionNav'),[]);
  const modules=h.c.document.querySelector('#desktopMainNav [aria-current=page]');
  assert.equal(modules.textContent,'Modules');
  modules.click();assert.equal(h.visits.at(-1),'dashboard');
 }}finally{h.dom.window.close()}
});
test('active practice and exams hide ordinary navigation; returning restores it',()=>{
 const h=harness();try{for(const screen of ['quiz','examQuiz','quizLoading']){h.sync(screen);assert.equal(h.c.document.getElementById('desktopMainNav').hidden,true);assert.equal(h.c.document.getElementById('desktopSectionNav').hidden,true);assert(h.c.document.body.classList.contains('mora-session'))}
 h.sync('analytics');assert.equal(h.c.document.getElementById('desktopMainNav').hidden,false);assert(!h.c.document.body.classList.contains('mora-session'));}finally{h.dom.window.close()}
});
test('shell controls delegate to the existing guarded leave path and role refresh is part of auth rendering',()=>{
 const app=fs.readFileSync('quiz_app.js','utf8'),auth=fs.readFileSync('auth.js','utf8');
 assert.match(app,/MoraDesktopShell\?\.sync\(\{screen:state\.screen,[^\n]*navigate:navigateDesktopPage/);
 const last=auth.slice(auth.lastIndexOf('function renderAuthPill()'));
 assert.match(last,/MoraDesktopShell\?\.refresh\(\)/);
});

test('ordinary navigation is immediate; active attempts use the existing confirmation guard',()=>{
 const app=fs.readFileSync('quiz_app.js','utf8');
 const fn=app.slice(app.indexOf('function navigateDesktopPage('),app.indexOf('function _doRenderApp()'));
 let active=false,renders=0;const calls=[],state={screen:'landing'};
 const c={state,_pendingStudyEntry:()=>true,_subjectEntryEpoch:4,isActiveQuizScreen:()=>active,requestLeaveActiveQuizToScreen:id=>calls.push(id),renderApp:()=>renders++};
 vm.createContext(c);vm.runInContext(fn,c);c.navigateDesktopPage('analytics');assert.equal(state.screen,'analytics');assert.equal(renders,1);assert.equal(calls.length,0);
 assert.equal(c._pendingStudyEntry,null);assert.equal(c._subjectEntryEpoch,5);
 active=true;state.screen='quiz';c.navigateDesktopPage('landing');assert.equal(state.screen,'quiz');assert.deepEqual(calls,['landing']);assert.equal(renders,1);
});

test('refreshSession reuses the progress meter fill element across question updates for smooth transitions',()=>{
 const dom=new JSDOM('<body><nav id="desktopMainNav"></nav><nav id="desktopSectionNav"></nav><div id="desktopSessionNav" hidden></div></body>');
 try{
  dom.window.matchMedia=()=>({matches:true});
  const c={window:dom.window,document:dom.window.document};vm.createContext(c);vm.runInContext(source,c);
  let idx=0;
  c.window.MoraDesktopShell.sync({
   screen:'quiz',readAdmin:()=>false,navigate:()=>{},
   readSession:()=>({index:idx,total:4,previousDisabled:idx===0,nextDisabled:false,previous:()=>{},next:()=>{},exit:()=>{}})
  });
  const firstFill=c.document.querySelector('.demo-session-meter > i');
  assert.ok(firstFill);
  assert.equal(firstFill.style.width,'0%');
  idx=1;
  c.window.MoraDesktopShell.refreshSession();
  const secondFill=c.document.querySelector('.demo-session-meter > i');
  assert.equal(secondFill,firstFill);
  assert.equal(secondFill.style.width,'25%');
  assert.equal(c.document.querySelector('.demo-session-count').textContent,'2 / 4');
 }finally{dom.window.close();}
});

test('header menu opens About and Help modals without legacy placeholder dialog and closes on screen change',()=>{
 const dom=new JSDOM('<body><nav id="desktopMainNav"></nav><nav id="desktopSectionNav"></nav><div id="moraHeaderMenu"><button type="button" class="mora-menu-toggle"></button><div class="mora-menu-panel" hidden><div><button type="button" data-menu-settings>Settings</button></div><div><button type="button" data-menu-info="about">About</button><button type="button" data-menu-info="help">Help</button></div><div data-menu-signed-in hidden><button type="button" data-menu-logout>Log out</button></div></div></div></body>');
 try{
  const opened=[];let closed=0;
  dom.window.openMoraInfoModal=tab=>opened.push(tab);
  dom.window.closeMoraInfoModal=()=>{closed++;};
  const c={window:dom.window,document:dom.window.document,isGuest:()=>false};
  vm.createContext(c);vm.runInContext(source,c);
  c.window.MoraDesktopShell.sync({screen:'landing',readAdmin:()=>false,navigate:()=>{}});
  c.document.querySelector('.mora-menu-toggle').click();
  c.document.querySelector('[data-menu-info=about]').click();
  c.document.querySelector('.mora-menu-toggle').click();
  c.document.querySelector('[data-menu-info=help]').click();
  assert.deepEqual(opened,['about','help']);
  const closedBefore=closed;
  c.window.MoraDesktopShell.sync({screen:'dashboard',readAdmin:()=>false,navigate:()=>{}});
  assert.equal(closed,closedBefore+1);
 }finally{dom.window.close();}
});

test('Stage 3d single-paint nav: reuses static buttons in place and readAdminHint never authorizes Admin navigation',()=>{
 const dom=new JSDOM('<body><nav id="desktopMainNav"><button type="button" data-desktop-destination="landing">Home</button><button type="button" data-desktop-destination="dashboard">Modules</button><button type="button" data-desktop-destination="analytics">You</button></nav><nav id="desktopSectionNav"></nav></body>');
 try{
  const c={window:dom.window,document:dom.window.document,isGuest:()=>false};
  vm.createContext(c);vm.runInContext(source,c);
  const staticHome=c.document.querySelector('[data-desktop-destination=landing]');
  const staticModules=c.document.querySelector('[data-desktop-destination=dashboard]');
  const staticYou=c.document.querySelector('[data-desktop-destination=analytics]');
  const visits=[];
  let liveAdmin=false, adminHint=false;
  c.window.MoraDesktopShell.sync({
   screen:'landing',
   readAdmin:()=>liveAdmin,
   readAdminHint:()=>adminHint,
   navigate:id=>visits.push(id)
  });
  // Static buttons are bound and reused in place without DOM churn
  assert.equal(c.document.querySelector('[data-desktop-destination=landing]'),staticHome);
  assert.equal(c.document.querySelector('[data-desktop-destination=dashboard]'),staticModules);
  assert.equal(c.document.querySelector('[data-desktop-destination=analytics]'),staticYou);
  assert.equal(staticHome.getAttribute('aria-current'),'page');
  staticModules.click();
  assert.deepEqual(visits,['dashboard']);
  // Visual hint shows Admin tab while live profile is pending, but clicking it is strictly rejected if liveAdmin is false
  adminHint=true;
  c.window.MoraDesktopShell.refresh();
  const hintedAdmin=c.document.querySelector('[data-desktop-destination=admin]');
  assert.ok(hintedAdmin,'UI-only admin hint renders placeholder tab during boot');
  adminHint=false;
  hintedAdmin.click();
  assert.deepEqual(visits,['dashboard'],'clicking hinted Admin button never navigates without live readAdmin() === true');
  assert.equal(c.document.querySelector('[data-desktop-destination=admin]'),null,'rejected click clears unverified Admin tab');
 }finally{dom.window.close();}
});
