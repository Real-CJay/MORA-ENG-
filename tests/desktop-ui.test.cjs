const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {JSDOM}=require('jsdom');
function fixture(){
 const dom=new JSDOM('<body><nav id="desktopMainNav"></nav><nav id="desktopSectionNav"></nav><div id="desktopSessionNav" hidden></div><div id="nav-back"><button id="original-exit">Back</button></div><div id="app"></div></body>');
 let desktop=true,renders=0;const visits=[];
 dom.window.matchMedia=()=>({get matches(){return desktop},addEventListener(){}});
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
 for(const asset of ['desktop_ui.css','desktop_shell.css','js/app_desktop_ui.js','js/app_desktop_shell.js','js/app_desktop_home.js']){assert(html.includes('/'+asset+'?v=161'),asset);assert(worker.includes("versionedAppAsset('/"+asset+"')"),asset)}
 assert(!html.includes('desktop_study.css'));assert(!worker.includes('desktop_study.css'));
 const font=fs.readFileSync('vendor/inter/InterVariable.woff2');assert.equal(font.subarray(0,4).toString(),'wOF2');
 assert(worker.includes("'/vendor/inter/InterVariable.woff2'"));assert(html.includes('href="/vendor/inter/InterVariable.woff2" as="font"'));assert(fs.readFileSync('vendor/inter/LICENSE.txt','utf8').includes('SIL OPEN FONT LICENSE'));
});
test('figure enlargement delegates the original image without changing content or duplicating controls',()=>{
 const f=fixture();try{const calls=[];f.c.openImgViewer=(...args)=>calls.push(args);
 f.paint('<figure class="mq-image-block"><img class="mq-image" src="https://synthetic.invalid/diagram.svg" alt="Synthetic figure"><figcaption>Original caption</figcaption></figure>');
 f.ui.mountFigures(f.c.document.getElementById('app'));f.ui.mountFigures(f.c.document.getElementById('app'));
 assert.equal(f.c.document.querySelectorAll('[data-demo-enlarge]').length,1);f.c.document.querySelector('[data-demo-enlarge]').click();assert.deepEqual(calls,[['https://synthetic.invalid/diagram.svg','Synthetic figure','']]);assert.equal(f.c.document.querySelector('figcaption').textContent,'Original caption');
 }finally{f.dom.window.close()}
});
test('native acceptance harness compiles the actual extracted action scripts',()=>{
 const harness=require('./desktop-ui-harness.cjs'),html=harness.html();for(const page of [html,harness.adminHTML()])for(const script of page.matchAll(/<script>([\s\S]*?)<\/script>/g))assert.doesNotThrow(()=>new vm.Script(script[1]));
 assert(html.includes('function hydrateV2Review()'));assert(!html.includes('supabase.co'));
});
test('desktop legacy selection waits for Check and invokes original grading/save exactly once',()=>{
 const f=fixture();try{let grades=0,saves=0;const q={id:'__dev_synthetic_choice',opts:['First','Second'],ans:1};
 Object.assign(f.c.state,{screen:'quiz',current:0,questions:[q,{...q,id:'__dev_synthetic_next'}],results:[],answered:false,selected:-1,score:0,attemptUserId:null});
 Object.assign(f.c,{getUserId:()=>null,canonicalAnswer:(_,index)=>index,answerHistory:{},saveAttemptMetadata:()=>({}),savePracticeAnswer:async()=>{saves++},reportSaveFailure(){},maybeNudgeJanuda(){},revealPracticeAnswer:()=>true});
 f.c.window.MoraQuestionRuntime={grade:(_,index)=>{grades++;return {correct:Number(index)===1}}};
 const app=fs.readFileSync('quiz_app.js','utf8');vm.runInContext(app.slice(app.indexOf('function selectAnswer('),app.indexOf('function next()')),f.c);
 f.paint('<div class="q-card"><div class="options"><button class="opt-btn">First</button><button class="opt-btn">Second</button></div></div>');f.ui.mountStudySurface();
 assert(f.c.document.querySelector('.demo-check-answer').disabled);f.c.selectAnswer(0);f.c.selectAnswer(1);assert.equal(grades,0);assert.equal(saves,0);assert.equal(f.c.state.answered,false);assert.equal(f.c.state.results.length,0);
 assert.equal(f.c.document.querySelectorAll('.demo-selected').length,1);f.c.document.querySelector('.demo-check-answer').click();
 assert.equal(grades,1);assert.equal(saves,1);assert.equal(f.c.state.score,1);assert.equal(f.c.state.results.length,1);assert.equal(f.c.document.body.dataset.desktopFeedback,'correct');
 assert.equal(f.ui.commitLegacyAnswer(),false);assert.equal(saves,1);
 }finally{f.dom.window.close()}
});
test('paused or stale pending desktop choices cannot grade a later question; mobile retains direct answers',()=>{
 const f=fixture();try{let commits=0;f.c.selectAnswer=()=>commits++;const q={opts:['A','B']};Object.assign(f.c.state,{screen:'quiz',current:0,questions:[q,{...q}],results:[],answered:false});
 f.paint('<div class="q-card"><button class="opt-btn">A</button><button class="opt-btn">B</button></div>');f.ui.chooseLegacyAnswer(1);f.c.state.timerPaused=true;assert.equal(f.ui.commitLegacyAnswer(),false);
 f.c.state.timerPaused=false;f.c.state.current=1;assert.equal(f.ui.commitLegacyAnswer(),false);assert.equal(commits,0);f.setDesktop(false);assert.equal(f.ui.chooseLegacyAnswer(0),false);
 }finally{f.dom.window.close()}
});
test('compact explanation preserves the original formatted DOM and reveals it only after Check',()=>{
 const f=fixture();try{const q={opts:['A'],ans:0};Object.assign(f.c.state,{screen:'quiz',current:0,questions:[q],results:[],answered:false});
 f.paint('<div class="q-card"><button class="opt-btn">A</button><div class="explanation"><strong>Correct</strong><span><sup>2</sup> Original formatted explanation</span></div></div>');
 const original=f.c.document.querySelector('.explanation');f.ui.mountStudySurface();assert.equal(original.closest('details').hidden,true);assert.equal(original.closest('details').open,false);
 f.c.state.answered=true;f.c.state.selected=0;f.ui.mountStudySurface();assert.equal(original.closest('details').hidden,false);assert.equal(f.c.document.querySelector('.explanation'),original);assert.equal(original.querySelector('sup').textContent,'2');assert.equal(f.c.document.querySelectorAll('.demo-explanation-details').length,1);
 }finally{f.dom.window.close()}
});

test('optional code colors preserve source exactly, stay inert and mount only once',()=>{
 const f=fixture();try{
 const source='def example():\n    return "<img src=x onerror=evil()>" # comment\nprint(42)';
 f.paint('<div class="mq-code-block"><div class="mq-code-toolbar"><span class="mq-code-language">python</span><button class="mq-copy-button">Copy</button></div><pre><code></code></pre></div>');
 const code=f.c.document.querySelector('code');code.textContent=source;f.ui.mountCodeBlocks(f.c.document.getElementById('app'));f.ui.mountCodeBlocks(f.c.document.getElementById('app'));
 const toggle=f.c.document.querySelector('[data-demo-code-colors]');assert.equal(toggle.getAttribute('aria-pressed'),'false');assert.equal(code.children.length,0);assert.equal(f.c.document.querySelectorAll('[data-demo-code-colors]').length,1);
 toggle.click();assert.equal(toggle.getAttribute('aria-pressed'),'true');assert.equal(code.textContent,source);assert(code.querySelector('.demo-code-keyword'));assert.equal(code.querySelector('img'),null);
 toggle.click();assert.equal(code.textContent,source);assert.equal(code.children.length,0);assert.equal(toggle.getAttribute('aria-pressed'),'false');
 }finally{f.dom.window.close()}
});

test('V2 choice Check follows real selection and pause state without changing answers',()=>{
 const f=fixture();try{Object.assign(f.c.state,{screen:'quiz',v2Attempt:{},answered:false,timerPaused:false});
 f.paint('<div id="v2-question-host"><label class="mq-option"><input type="radio" name="answer" value="a">A</label></div><button id="btnCheck">Check</button>');
 const input=f.c.document.querySelector('input'),check=f.c.document.getElementById('btnCheck');f.ui.mountStudySurface();assert(check.disabled);
 input.checked=true;input.dispatchEvent(new f.dom.window.Event('change',{bubbles:true}));assert(!check.disabled);assert.equal(f.c.state.answered,false);
 f.c.state.timerPaused=true;f.ui.mountStudySurface();assert(check.disabled);assert(input.checked);f.c.state.timerPaused=false;f.ui.mountStudySurface();assert(!check.disabled);
 }finally{f.dom.window.close()}
});

test('legacy figure follows the stem and its enlargement retains the original viewer action',()=>{
 const f=fixture();try{Object.assign(f.c.state,{screen:'quiz',questions:[{opts:['A'],ans:0}],current:0,results:[],answered:false});let opened=0;
 f.paint('<div class="q-card"><div><img data-question-html="Original" alt="Synthetic"><div>Old hint</div></div><div class="q-text">Original stem</div><button class="opt-btn">A</button></div>');
 const image=f.c.document.querySelector('img');image.onclick=()=>opened++;f.ui.mountStudySurface();f.ui.mountStudySurface();
 assert.equal(f.c.document.querySelector('.q-card').firstElementChild.className,'q-text');assert.equal(f.c.document.querySelectorAll('.demo-enlarge-legacy').length,1);f.c.document.querySelector('.demo-enlarge-legacy').click();assert.equal(opened,1);assert.equal(image.dataset.questionHtml,'Original');
 }finally{f.dom.window.close()}
});

test('unknown, oversized and excessive-token code keeps complete plain source',()=>{
 for(const [language,source]of [['unknown','plain source'],['python','x'.repeat(32769)],['python','a '.repeat(2100)]]){
  const f=fixture();try{f.paint('<div class="mq-code-block"><div class="mq-code-toolbar"><span class="mq-code-language"></span></div><pre><code></code></pre></div>');
   f.c.document.querySelector('.mq-code-language').textContent=language;const code=f.c.document.querySelector('code');code.textContent=source;f.ui.mountCodeBlocks(f.c.document.getElementById('app'));
   const toggle=f.c.document.querySelector('[data-demo-code-colors]');toggle.click();assert(toggle.disabled);assert.equal(code.textContent,source);assert.equal(code.children.length,0);
  }finally{f.dom.window.close()}
 }
 const f=fixture();try{f.setDesktop(false);f.paint('<div class="mq-code-block"><div class="mq-code-toolbar"></div><pre><code>print(1)</code></pre></div>');f.ui.mountCodeBlocks(f.c.document.getElementById('app'));assert.equal(f.c.document.querySelector('[data-demo-code-colors]'),null)}finally{f.dom.window.close()}
});
