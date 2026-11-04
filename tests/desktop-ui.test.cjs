const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {JSDOM}=require('jsdom');
function fixture(){
 const dom=new JSDOM('<body><nav id="desktopMainNav"></nav><nav id="desktopSectionNav"></nav><div id="desktopSessionNav" hidden></div><div id="nav-back"><button id="original-exit">Back</button></div><div id="app"></div></body>');
 let desktop=true,renders=0;const visits=[];
 dom.window.matchMedia=()=>({matches:desktop,addEventListener(){}});
 const c={window:dom.window,document:dom.window.document,state:{screen:'analytics'},navigateDesktopPage:id=>visits.push(id),renderApp:()=>renders++};
 vm.createContext(c);for(const file of ['app_desktop_ui','app_desktop_shell'])vm.runInContext(fs.readFileSync('js/'+file+'.js','utf8'),c);
 return {dom,c,ui:c.window.MoraDesktopUI,shell:c.window.MoraDesktopShell,visits,renders:()=>renders,setDesktop:v=>desktop=v,paint:html=>c.document.getElementById('app').innerHTML=html};
}
test('calendar ranges cross months and years without dropping local boundary days',()=>{
 const f=fixture();try{const now=new Date(2026,0,1,12),week=f.ui.periodRange('Week',0,now);
 assert.equal(week.start.getFullYear(),2025);assert.equal(week.start.getMonth(),11);assert.equal(week.start.getDate(),29);assert.equal(week.end.getDate(),5);
 const month=f.ui.periodRange('Month',-1,now);assert.equal(month.start.getMonth(),11);assert.equal(month.end.getFullYear(),2026);
 const year=f.ui.periodRange('Year',-1,now);assert.equal(year.start.getFullYear(),2025);assert.equal(year.end.getFullYear(),2026);}finally{f.dom.window.close()}
});
test('activity filters actual completed rows and separates automatic scores from manual work',()=>{
 const f=fixture();try{const now=new Date(2026,10,4,12),range=f.ui.periodRange('Week',0,now),rows=[
 {completed_at:new Date(2026,10,2,12).toISOString(),subject:'__proto__',total:4,score:3,time_taken:120},
 {completed_at:new Date(2026,10,3,12).toISOString(),subject:'manual',total:0,score:0,manual_total:2,manual_completed:1,time_taken:90},
 {completed_at:range.end.toISOString(),total:100,score:100},{completed_at:'invalid',total:10}];
 const a=f.ui.aggregate(rows,range);assert.equal(a.attempts,2);assert.equal(a.total,4);assert.equal(a.accuracy,75);assert.equal(a.time,210);assert.equal(a.manualDone,1);assert.equal(a.manual,2);assert.equal(a.days.size,2);assert.equal(a.subjects.__proto__.attempts,1);
 const manual=f.ui.aggregate([rows[1]],range);assert.equal(manual.accuracy,null);
 f.paint(f.ui.renderActivity({sessions:rows},{subjectLabel:()=>'<img onerror=evil()>'},now));assert.equal(f.c.document.querySelector('img'),null);assert.match(f.c.document.getElementById('app').textContent,/75%/);}finally{f.dom.window.close()}
});
test('period controls and back use existing navigation and never write progress',()=>{
 const f=fixture();try{f.paint(f.ui.renderActivity({sessions:[]}));const button=f.c.document.querySelector('[data-demo-period="Month"]');button.click();assert.equal(f.renders(),1);
 f.paint(f.ui.renderActivity({sessions:[]}));assert.equal(f.c.document.querySelector('[data-demo-period="Month"]').getAttribute('aria-pressed'),'true');
 f.c.document.querySelector('[data-demo-period-shift="-1"]').click();f.paint(f.ui.renderActivity({sessions:[]}));assert.equal(f.c.document.querySelector('[data-demo-period-shift="1"]').disabled,false);
 let exits=0;f.c.document.getElementById('original-exit').onclick=()=>exits++;f.paint(f.ui.modulePage({label:'Synthetic',description:'Papers',cards:''}));f.c.document.querySelector('[data-demo-back]').click();assert.equal(exits,1);
 f.paint('<button data-demo-route="admin">Forged action</button>');f.c.document.querySelector('[data-demo-route]').click();assert.deepEqual(f.visits,[]);}finally{f.dom.window.close()}
});
test('session arrows recheck engine permissions and preserve the unique live timer',()=>{
 const f=fixture();try{let next=0,exit=0,paused=false;const data=()=>({index:1,total:3,previousDisabled:paused,nextDisabled:paused,previous(){},next:()=>next++,exit:()=>exit++});
 f.shell.sync({screen:'examQuiz',readAdmin:()=>false,navigate(){},readSession:data});
 const stale=f.c.document.querySelector('[aria-label="Next question"]');paused=true;stale.click();assert.equal(next,0);
 paused=false;stale.click();assert.equal(next,1);
 f.paint('<div class="v2-timer-controls"><span id="quiz-timer">00:10</span><button id="pauseTimerBtn">Pause</button></div>');
 f.shell.mountSessionControls();f.shell.refreshSession();assert.equal(f.c.document.querySelectorAll('#quiz-timer').length,1);assert(f.c.document.querySelector('#desktopSessionNav #pauseTimerBtn'));
 f.paint('<div class="progress-meta"><span>Question 21 <span>20 answered</span></span><span><span><span id="quiz-timer">00:20</span><button id="pauseTimerBtn">Pause</button></span></span></div>');f.shell.mountSessionControls();assert.equal(f.c.document.querySelector('#desktopSessionNav #quiz-timer').textContent,'00:20');assert(!f.c.document.querySelector('#desktopSessionNav').textContent.includes('20 answered'));
 f.c.document.querySelector('[aria-label="Exit session"]').click();assert.equal(exit,1);
 f.setDesktop(false);f.shell.refreshSession();f.paint('<span id="quiz-timer">Mobile timer</span>');assert.equal(f.c.document.getElementById('desktopSessionNav').hidden,true);assert.equal(f.c.document.querySelectorAll('#quiz-timer').length,1);}finally{f.dom.window.close()}
});
test('actual session adapter preserves resume numbering and engine-specific navigation limits',()=>{
 const app=fs.readFileSync('quiz_app.js','utf8'),fn=app.slice(app.indexOf('function getDesktopSessionState()'),app.indexOf('function navigateDesktopPage('));
 const state={screen:'quiz',current:1,questions:[{}, {}, {}],resumeOffset:20,answered:false},c={state,window:{},document:{querySelector:()=>null},navigateDesktopPage(){}};vm.createContext(c);vm.runInContext(fn,c);
 let s=c.getDesktopSessionState();assert.equal(s.index,21);assert.equal(s.total,23);assert.equal(s.previousDisabled,true);assert.equal(s.nextDisabled,true);
 state.v2Attempt={};state.answered=true;s=c.getDesktopSessionState();assert.equal(s.index,1);assert.equal(s.total,3);assert.equal(s.previousDisabled,false);assert.equal(s.nextDisabled,false);
 state.timerPaused=true;assert.equal(c.getDesktopSessionState().nextDisabled,true);state.screen='results';assert.equal(c.getDesktopSessionState(),null);
});
test('desktop CSS parses and required offline assets match the document version',()=>{
 const css=require('css-tree');for(const file of ['desktop_ui.css','desktop_shell.css']){const errors=[];css.parse(fs.readFileSync(file,'utf8'),{onParseError:e=>errors.push(e)});assert.equal(errors.length,0,file);}
 const html=fs.readFileSync('index.html','utf8'),worker=fs.readFileSync('service-worker.js','utf8');
 for(const asset of ['desktop_ui.css','desktop_shell.css','js/app_desktop_ui.js','js/app_desktop_shell.js','js/app_desktop_home.js']){assert(html.includes('/'+asset+'?v=157'),asset);assert(worker.includes("versionedAppAsset('/"+asset+"')"),asset)}
 assert(!html.includes('desktop_study.css'));assert(!worker.includes('desktop_study.css'));
});
test('figure enlargement delegates the original image without changing content or duplicating controls',()=>{
 const f=fixture();try{const calls=[];f.c.openImgViewer=(...args)=>calls.push(args);
 f.paint('<figure class="mq-image-block"><img class="mq-image" src="https://synthetic.invalid/diagram.svg" alt="Synthetic figure"><figcaption>Original caption</figcaption></figure>');
 f.ui.mountFigures(f.c.document.getElementById('app'));f.ui.mountFigures(f.c.document.getElementById('app'));
 assert.equal(f.c.document.querySelectorAll('[data-demo-enlarge]').length,1);f.c.document.querySelector('[data-demo-enlarge]').click();assert.deepEqual(calls,[['https://synthetic.invalid/diagram.svg','Synthetic figure','']]);assert.equal(f.c.document.querySelector('figcaption').textContent,'Original caption');
 }finally{f.dom.window.close()}
});
test('native acceptance harness compiles the actual extracted action scripts',()=>{
 const html=require('./desktop-ui-harness.cjs').html();for(const script of html.matchAll(/<script>([\s\S]*?)<\/script>/g))assert.doesNotThrow(()=>new vm.Script(script[1]));
 assert(html.includes('function hydrateV2Review()'));assert(!html.includes('supabase.co'));
});
