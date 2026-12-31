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
test('module colors share artwork aliases and retain distinct accent, progress and readable action roles',()=>{
 const f=fixture();try{
  for(const key of ['cs','computer-science','computer_science','sem1-computer-science','computing'])assert.equal(f.ui.moduleTheme(key,'Computer Science')[0],'#8B5CF6');
  assert.equal(f.ui.moduleTheme('a-shared-module','Computer Science')[0],'#8B5CF6');
  const green=f.ui.moduleTheme('materials','Material Science');assert.equal(green[0],'#059669');assert.equal(green[4],'#10B981');assert.equal(green[3],'#A7F3D0');
  const luminance=hex=>{const values=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return values.reduce((sum,v,i)=>sum+v*[.2126,.7152,.0722][i],0);};
  for(const key of ['cs','math','materials','mechanics','fluid','electrical'])assert.ok(1.05/(luminance(f.ui.moduleTheme(key,'')[5])+.05)>=4.5,key);
 }finally{f.dom.window.close();}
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
test('module path preserves batch identity, switches modes and restores selection after render',()=>{
 const f=fixture();try{
  const app=f.c.document.getElementById('app');
  const papers=[
   {key:'older',year:'2024',label:'2024 Batch C',count:1,actions:'<button>Start older</button>'},
   {key:'batch-a',year:'Batch A (2025)',label:'Batch A',count:1,actions:'<button data-paper="a">Start A</button>'},
   {key:'batch-b',year:'Batch B (2025)',label:'Batch B',count:2,actions:'<button data-paper="b">Start B</button>'},
   {key:'ambiguous',year:'2024/2025',label:'Other paper',count:3,actions:'<button>Start other</button>'}];
  const paint=()=>{
   f.paint(f.ui.modulePath({key:'math',label:'Synthetic module',papers,
    mastery:[{key:'1',label:'Specimen topic',count:3,actions:'<button>Open unit practice</button>'}],
    mixed:{key:'mixed-setup',label:'Mixed practice',actions:'<button>Set up quiz</button>'}}));
   f.ui.mountModulePath(app);
  };
  paint();
  const archives=app.querySelector('[data-path-pane=archives]');
  assert.equal(archives.querySelectorAll('.mora-path-track').length,1);
  assert.equal(archives.querySelector('.mora-path-track h3'),null);
  assert.deepEqual([...archives.querySelectorAll('[data-path-node]')].map(el=>el.dataset.pathKey),['batch-a','batch-b','older','ambiguous']);
  assert.equal(app.querySelector('[data-path-pane=mastery] .mora-path-dock').hidden,true);
  app.querySelector('[data-path-mode=archives]').click();
  app.querySelector('[data-path-key=batch-b]').click();
  paint();
  assert.equal(app.querySelector('[data-path-key=batch-b]').getAttribute('aria-pressed'),'true');
  assert.equal(archives.hidden,false);
  assert.equal(app.querySelector('[data-path-pane=archives] [data-path-actions]:not([hidden]) button').dataset.paper,'b');
  assert.match(app.querySelector('[data-path-pane=archives] [data-path-count]').textContent,/2 questions/);
  app.querySelector('[data-path-mode=mastery]').click();
  const mastery=app.querySelector('[data-path-pane=mastery]');
  assert.equal(mastery.querySelector('.mora-path-dock').hidden,true);
  assert.equal(mastery.querySelectorAll('.mora-path-node').length,1,'Topic Mastery omits legacy bottom mixed platform');
  assert.equal(mastery.querySelector('.mora-path-custom'),null,'No legacy .mora-path-custom platform at bottom');
  const mixedCard=app.querySelector('.mora-mixed-card[data-study-path-start="setup"]');
  assert.ok(mixedCard,'Standalone Mod 1 Mixed Practice card renders below module info card');
  assert.match(mixedCard.textContent,/Mixed Practice/);
  app.querySelector('[data-path-mode=archives]').click();
  assert.equal(app.querySelector('.mora-path-modes--morph').classList.contains('is-archives'),true);
  app.querySelector('[data-archive-sub=target]').click();
  assert.equal(app.querySelector('[data-path-pane=targetArchives]').hidden,false);
  assert.equal(app.querySelector('[data-path-pane=archives]').hidden,true);
 }finally{f.dom.window.close()}
});
test('study path combines existing unit assignments and filters sources without extracting bundled papers',()=>{
 const app=fs.readFileSync('quiz_app.js','utf8');
 const subject={units:{1:'Specimen topic',2:'Another topic'},
  pastUnit:[{id:'shared',unit:1,unitKeys:[1,2]},{id:'practice',unit:2}],
  pastPaper:[{id:'archive-only',unit:1}],
  targetNormal:[{id:'shared',unit:1},{id:'normal',unit:1}],
  targetHard:[{id:'hard',unit:1}]};
 const context={subj:()=>subject};vm.createContext(context);
 vm.runInContext(app.slice(app.indexOf('const studyPathSources'),app.indexOf('function pathExamAllowed')),context);
 const topics=context.studyPathTopics('mixed',null);
 assert.deepEqual(Array.from(topics,topic=>topic.questionCount),[3,2]);
 const ids=source=>Array.from(context.studyPathSelection(context.studyPathTopics(source,null),[1,2],null).questions,q=>q.id);
 assert.deepEqual(ids('mixed').sort(),['hard','normal','practice','shared']);
 assert.deepEqual(ids('practice'),['shared','practice']);
 assert.deepEqual(ids('target'),['shared','normal','hard']);
});
test('actual session adapter preserves resume numbering and engine-specific navigation limits',()=>{
 const app=fs.readFileSync('quiz_app.js','utf8'),fn=app.slice(app.indexOf('function getDesktopSessionState()'),app.indexOf('function navigateDesktopPage('));
 const state={screen:'quiz',current:1,questions:[{}, {}, {}],resumeOffset:20,answered:false},c={state,window:{},document:{querySelector:()=>null},navigateDesktopPage(){}};vm.createContext(c);vm.runInContext(fn,c);
 let s=c.getDesktopSessionState();assert.equal(s.index,21);assert.equal(s.total,23);assert.equal(s.previousDisabled,false);assert.equal(s.nextDisabled,false);
 state.v2Attempt={};state.answered=true;s=c.getDesktopSessionState();assert.equal(s.index,1);assert.equal(s.total,3);assert.equal(s.previousDisabled,false);assert.equal(s.nextDisabled,false);
 state.timerPaused=true;assert.equal(c.getDesktopSessionState().nextDisabled,true);state.screen='results';assert.equal(c.getDesktopSessionState(),null);
});
test('desktop CSS parses and required offline assets match the document version',()=>{
 const css=require('css-tree');for(const file of ['desktop_ui.css','desktop_shell.css']){const errors=[];css.parse(fs.readFileSync(file,'utf8'),{onParseError:e=>errors.push(e)});assert.equal(errors.length,0,file);}
 const html=fs.readFileSync('index.html','utf8'),worker=fs.readFileSync('service-worker.js','utf8');
 const version=worker.match(/PRECACHE_ASSET_VERSION\s*=\s*'([0-9]+)'/)?.[1];assert.ok(version);
 for(const asset of ['desktop_ui.css','desktop_shell.css','js/app_desktop_ui.js','js/app_desktop_shell.js','js/app_desktop_home.js']){assert(html.includes('/'+asset+'?v='+version),asset);assert(worker.includes("versionedAppAsset('/"+asset+"')"),asset)}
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
test('global Mora dropdown enhancer replaces single selects cleanly, flips upward near viewport bottom, and skips multi-row lists',async()=>{
 const f=fixture();try{
  f.paint('<form id="f"><label>Module <select id="s1"><option value="a">Alpha</option><option value="b">Beta</option></select></label><select id="multi" multiple><option value="x">X</option></select><select id="sized" size="4"><option value="y">Y</option></select></form>');
  await new Promise(resolve=>setTimeout(resolve,0));
  const s1=f.c.document.getElementById('s1'), multi=f.c.document.getElementById('multi'), sized=f.c.document.getElementById('sized');
  assert.equal(s1.parentElement.tagName,'LABEL');
  const trigger=f.c.document.querySelector('.mora-select-trigger');
  assert.ok(trigger);
  assert.equal(trigger.getAttribute('aria-expanded'),'false');
  assert.match(trigger.textContent,/Alpha/);
  assert.equal(multi.nextElementSibling,sized);
  assert.equal(sized.nextElementSibling,null);
  trigger.getBoundingClientRect=()=>({left:24,top:860,right:224,bottom:896,width:200,height:36});
  f.c.window.innerHeight=900; f.c.window.innerWidth=1200;
  let changes=0; s1.addEventListener('change',()=>changes++);
  trigger.click();
  const menu=f.c.document.body.querySelector('.mora-select-menu');
  assert.ok(menu,'floating menu mounts on body');
  assert.equal(menu.dataset.placement,'top','flips upward when near viewport bottom');
  const opts=[...menu.querySelectorAll('.mora-select-option')];
  assert.equal(opts.length,2);
  opts[1].click();
  assert.equal(s1.value,'b');
  assert.equal(changes,1);
  assert.match(trigger.textContent,/Beta/);
  assert.equal(f.c.document.body.querySelector('.mora-select-menu'),null);
 }finally{f.dom.window.close()}
});
test('study path pointer selection does not fire competing focusin smooth scroll',()=>{
 const f=fixture();try{
  const app=f.c.document.getElementById('app');
  const scrollCalls=[]; f.c.window.scrollBy=args=>scrollCalls.push(['by',args]); f.c.window.scrollTo=(x,y)=>scrollCalls.push(['to',x,y]);
  f.paint(f.ui.modulePath({key:'math',label:'Synthetic',mastery:[{key:'1',label:'Unit 1',count:2,actions:'<button>Go</button>'},{key:'2',label:'Unit 2',count:2,actions:'<button>Go</button>'}],papers:[]}));
  f.ui.mountModulePath(app);
  const page=app.querySelector('[data-module-path]'), second=app.querySelector('[data-path-key="2"]');
  second.getBoundingClientRect=()=>({top:950,bottom:1080,height:130});
  app.querySelector('.mora-path-toolbar').getBoundingClientRect=()=>({bottom:120});
  page.dispatchEvent(new f.c.window.Event('pointerdown',{bubbles:true}));
  second.dispatchEvent(new f.c.window.FocusEvent('focusin',{bubbles:true}));
  assert.equal(scrollCalls.length,0,'focusin during pointer selection must not trigger competing scroll');
 }finally{f.dom.window.close()}
});
test('clicking path mascot opens hidden mastery dock on the active platform without swallowing selection',()=>{
 const dom=new JSDOM('<!doctype html><body><div data-module-path="sem1/math"><div data-path-pane="mastery"><button data-path-node="0" data-path-key="1" aria-pressed="true"><span class="mora-path-footprint"></span></button><section class="mora-path-dock" hidden></section></div></div></body>');
 try{
  const w=dom.window;let taps=0,nodeClicks=0;
  w.MoraMascotPlayer={create:()=>({hold(){},tap(){taps++;},request(){},destroy(){},snapshot:()=>({phase:'idle'})})};
  w.ResizeObserver=class{observe(){}unobserve(){}disconnect(){}};
  w.matchMedia=()=>({matches:true,addEventListener(){},removeEventListener(){}});
  const c={window:w,document:w.document,MoraMascotPlayer:w.MoraMascotPlayer,ResizeObserver:w.ResizeObserver,matchMedia:w.matchMedia,getComputedStyle:w.getComputedStyle.bind(w),requestAnimationFrame:fn=>1,cancelAnimationFrame(){},setTimeout:()=>1,clearTimeout(){},innerWidth:1280};
  vm.createContext(c);vm.runInContext(fs.readFileSync('js/app_path_mascot.js','utf8'),c);
  const page=w.document.querySelector('[data-module-path]'),btn=w.document.querySelector('[data-path-key="1"]'),dock=w.document.querySelector('.mora-path-dock');
  btn.addEventListener('click',()=>{nodeClicks++;dock.hidden=false;});
  w.MoraPathMascot.mount(page);
  const mascot=page.querySelector('.mora-path-companion');
  assert.ok(mascot);
  mascot.click();
  assert.equal(taps,1);
  assert.equal(nodeClicks,1);
  assert.equal(dock.hidden,false);
  mascot.click();
  assert.equal(taps,2);
  assert.equal(nodeClicks,1,'clicking mascot after dock is open only reacts without re-selecting');
 }finally{dom.window.close()}
});
test('resetAndCloseJanudaForNextQuestion closes chat, trims history to greeting, and clears walkthrough chrome',()=>{
 const app=fs.readFileSync('quiz_app.js','utf8');
 const fnStart=app.indexOf('function clearActiveWalkthrough()');
 const fnEnd=app.indexOf('window.openJanudaWithExplanation =');
 const snippet=app.slice(fnStart,fnEnd);
 const dom=new JSDOM('<body class="mora-chat-rail-open"><div id="app"></div><button class="mora-mascot-launcher" aria-expanded="true"></button><div id="chatWindow" class="open mora-chat-docked" style="display:flex"><div id="chatSubtitle">Unit 1 · Q1</div><div id="chatQuickChips"><button>Why?</button></div><input id="chatInput" value="follow up"></div></body>');
 try{
  const w=dom.window;let renders=0,closed=0,reset=0;
  w.MoraChatMascot={closed(){closed++;},reset(){reset++;}};
  w.syncChatDockState=()=>{};
  const chatState={isOpen:true,isTyping:true,messages:[{role:'model',text:'Hello Machan'},{role:'user',text:'Why?'},{role:'model',text:'Because...'}]};
  const c={window:w,document:w.document,chatState,_activeWalkthrough:{displayNum:1},janudaGeneration:1,setJanudaBusy(){},renderChatMessages(){renders++;}};
  vm.createContext(c);vm.runInContext(snippet,c);
  c.resetAndCloseJanudaForNextQuestion();
  assert.equal(c._activeWalkthrough,null);
  assert.equal(chatState.isOpen,false);
  assert.equal(chatState.isTyping,false);
  assert.equal(chatState.messages.length,1);
  assert.equal(chatState.messages[0].text,'Hello Machan');
  assert.equal(w.document.getElementById('chatWindow').style.display,'none');
  assert.equal(w.document.getElementById('chatWindow').classList.contains('open'),false);
  assert.equal(w.document.body.classList.contains('mora-chat-rail-open'),false);
  assert.equal(w.document.getElementById('chatInput').value,'');
  assert.equal(w.document.getElementById('chatSubtitle').textContent,'Study tutor');
  assert.equal(w.document.getElementById('chatQuickChips').hidden,true);
  assert.equal(closed,1);assert.equal(reset,1);
 }finally{dom.window.close()}
});
test('openJanudaWithExplanation preserves user pop-out preference while defaulting unset mode to docked',()=>{
 const app=fs.readFileSync('quiz_app.js','utf8');
 const fnStart=app.indexOf('window.openJanudaWithExplanation =');
 const fnEnd=app.indexOf('function syncChatWalkthroughChrome(');
 const snippet=app.slice(fnStart,fnEnd);
 const dom=new JSDOM('<body><div id="chatWindow"></div><select id="chatIntent"><option value="chat">chat</option></select></body>');
 try{
  const w=dom.window;let opened=0;
  const c={window:w,document:w.document,_activeWalkthrough:null,_activeHints:null,_hintAutoSelectedIntent:false,emitHintState(){},openJanudaChat(){opened++;}};
  vm.createContext(c);vm.runInContext(snippet,c);
  const win=w.document.getElementById('chatWindow');
  w.openJanudaWithExplanation({displayNum:1});
  assert.equal(win.dataset.chatPopout,'0','Unset mode must default to docked left-panned rail');
  win.dataset.chatPopout='1';
  w.openJanudaWithExplanation({displayNum:2});
  assert.equal(win.dataset.chatPopout,'1','Explicit user pop-out choice must be preserved');
  assert.equal(opened,2);
 }finally{dom.window.close()}
});
test('modulePath respects explicit distinct sortOrder on papers while keeping papersByYear default',()=>{
 const f=fixture();
 try{
  const app=f.c.document.getElementById('app');
  const papers=[
   {key:'p-2025',year:'2025',label:'2025 Paper',count:10,sortOrder:30,actions:'<button>Start</button>'},
   {key:'p-2023',year:'2023',label:'2023 Paper',count:20,sortOrder:10,actions:'<button>Start</button>'},
   {key:'p-2024',year:'2024',label:'2024 Paper',count:15,sortOrder:20,actions:'<button>Start</button>'}
  ];
  f.paint(f.ui.modulePath({key:'math',label:'Mathematics',papers,mastery:[]}));
  f.ui.mountModulePath(app);
  const archives=app.querySelector('[data-path-pane=archives]');
  assert.deepEqual([...archives.querySelectorAll('[data-path-node]')].map(el=>el.dataset.pathKey),['p-2023','p-2024','p-2025']);
 }finally{f.dom.window.close()}
});
test('Stage 4 motion subtraction & crisp-text invariants stay enforced across CSS and landing page',()=>{
 const shellCss=fs.readFileSync('desktop_shell.css','utf8');
 const uiCss=fs.readFileSync('desktop_ui.css','utf8');
 const quizCss=fs.readFileSync('quiz_style.css','utf8');
 const homeCss=fs.readFileSync('home_carousel.css','utf8');
 const modCss=fs.readFileSync('tests/question-react-preview/src/modules-pages/modules-pages.css','utf8');
 const accCss=fs.readFileSync('tests/question-react-preview/src/account-preview/live-account.css','utf8');
 const landingTsx=fs.readFileSync('tests/question-react-preview/src/landing/MoraLandingPage.tsx','utf8');
 const landingCss=fs.readFileSync('tests/question-react-preview/src/landing/landing.css','utf8');

 assert.doesNotMatch(shellCss,/transition\s*:\s*all\b/i,'desktop_shell.css must not use transition: all');
 assert.doesNotMatch(uiCss,/transition\s*:\s*all\b/i,'desktop_ui.css must not use transition: all');

 const extractKeyframes=(src,name)=>{
  const start=src.search(new RegExp(`@keyframes\\s+${name}\\b`));
  if(start<0)return '';
  const open=src.indexOf('{',start);
  if(open<0)return '';
  let depth=0;
  for(let i=open;i<src.length;i++){
   if(src[i]==='{')depth++;
   else if(src[i]==='}'){depth--;if(depth===0)return src.slice(start,i+1);}
  }
  return '';
 };
 for(const [label,src,kf] of [
  ['desktop_shell.css',shellCss,'moraScreenEnter'],
  ['quiz_style.css',quizCss,'appViewEnter'],
  ['home_carousel.css',homeCss,'homeTitleIn']
 ]){
  const block=extractKeyframes(src,kf);
  assert.ok(block,`${label} missing @keyframes ${kf}`);
  assert.doesNotMatch(block,/transform|translate|scale/i,`${label} @keyframes ${kf} must remain opacity-only to prevent Windows text blur`);
 }

 assert.doesNotMatch(uiCss,/\.mora-path-(?:summary|toolbar|dock|dock-slot)[^}]*will-change\s*:\s*transform/i,'Static Study Path panels must not hold permanent will-change: transform');
 assert.doesNotMatch(uiCss,/\.mora-path-modes--morph[\s\S]{0,240}transition\s*:[^;]*\bwidth\b/i,'Study Path mode switcher must not animate layout width');
 assert.doesNotMatch(uiCss,/\.modules-tile[\s\S]{0,120}scale\(1\.012\)/i,'Module tiles must not scale text on hover');
 assert.doesNotMatch(accCss,/will-change\s*:\s*width/i,'live-account.css must not use will-change: width');
 assert.doesNotMatch(modCss,/scale\((?:0\.955|1\.016)\)/i,'modules-pages.css must not scale text cards/modals');

 assert.doesNotMatch(landingTsx,/setScrollProgress|setHeroTilt/,'MoraLandingPage must not call React setState on scroll or mousemove');
 assert.doesNotMatch(landingTsx,/smoothGlideTo/,'MoraLandingPage must not run 95ms JS magnetic scroll hijacking');
 assert.doesNotMatch(landingTsx,/key=\{activeCurriculum\.id\}/,'Curriculum Explorer must update in place without remount flash');
 assert.doesNotMatch(landingTsx,/transition-all|lp-orb-a|lp-wave-travel|lp-dash-flow|lp-prism-text|lp-fade-slide/,'MoraLandingPage must not retain removed paint-heavy/excess animations');
 assert.match(landingTsx,/\.lp-offscreen[\s\S]*animation-play-state:\s*paused/,'MoraLandingPage must pause offscreen CSS animations');
 assert.match(landingTsx,/visibilitychange/,'MoraLandingPage must pause animations/timers when tab is hidden');
 assert.match(landingTsx,/scaleX\(/,'MoraLandingPage scroll progress bar must use compositor scaleX');
 assert.match(landingCss,/@media\s*\(hover:\s*hover\)\s*and\s*\(pointer:\s*fine\)/,'landing.css must gate hover behind fine pointer capability');
});

test('Stage 5: Study Path mascot positions via GPU translate3d and skips intermediate targets on rapid mid-exit clicks',async()=>{
 const dom=new JSDOM('<!doctype html><body><div data-module-path="sem1/math"><div data-path-pane="mastery">'
  +'<button data-path-node="0" data-path-key="1" aria-pressed="true"><span class="mora-path-footprint"></span></button>'
  +'<button data-path-node="1" data-path-key="2" aria-pressed="false"><span class="mora-path-footprint"></span></button>'
  +'<button data-path-node="2" data-path-key="3" aria-pressed="false"><span class="mora-path-footprint"></span></button>'
  +'</div></div></body>');
 try{
  const w=dom.window;
  w.MoraMascotPlayer={create:()=>({hold(){},tap(){},request(){},destroy(){},snapshot:()=>({phase:'idle'})})};
  w.ResizeObserver=class{observe(){}unobserve(){}disconnect(){}};
  w.matchMedia=()=>({matches:false,addEventListener(){},removeEventListener(){}});
  const c={window:w,document:w.document,MoraMascotPlayer:w.MoraMascotPlayer,ResizeObserver:w.ResizeObserver,matchMedia:w.matchMedia,getComputedStyle:()=>({transform:'none'}),requestAnimationFrame:fn=>1,cancelAnimationFrame(){},setTimeout:()=>1,clearTimeout(){},innerWidth:1280};
  vm.createContext(c);vm.runInContext(fs.readFileSync('js/app_path_mascot.js','utf8'),c);
  const page=w.document.querySelector('[data-module-path]');
  page.getBoundingClientRect=()=>({left:0,top:0,width:800,height:800});
  const nodes=[...w.document.querySelectorAll('[data-path-node]')];
  nodes.forEach((n,idx)=>{n.querySelector('.mora-path-footprint').getBoundingClientRect=()=>({left:100+idx*120,top:150+idx*140,width:142,height:100});});
  const animResolvers=[];
  const origCreate=w.document.createElement.bind(w.document);
  w.MoraPathMascot.mount(page);
  const host=page.querySelector('.mora-path-companion');
  const body=host.querySelector('.mora-path-companion-body');
  assert.equal(host.style.left,'','Mascot must not write layout style.left');
  assert.equal(host.style.top,'','Mascot must not write layout style.top');
  assert.match(host.style.transform,/^translate3d\(-?\d+px,\s*-?\d+px,\s*0\)$/,'Mascot must use integer-snapped GPU translate3d');

  // Wire controllable WAAPI animation so we can interrupt mid-exit
  body.animate=(frames,opts)=>{
   let resolveFn;
   const finished=new Promise(r=>{resolveFn=r;});
   const entry={frames,opts,resolve:()=>resolveFn(),cancel(){resolveFn();},finished};
   animResolvers.push(entry);
   return entry;
  };
  // Rapid click node 2 then immediately click node 3 before node 2's exit finishes
  page.dispatchEvent(new w.CustomEvent('mora-path-selection',{detail:{button:nodes[1]}}));
  assert.equal(animResolvers.length,1,'First selection starts exit animation');
  page.dispatchEvent(new w.CustomEvent('mora-path-selection',{detail:{button:nodes[2]}}));
  assert.equal(animResolvers.length,1,'Rapid click mid-exit must reuse active exit instead of restarting/queuing');
  // Complete exit animation -> mascot must skip node 2 and rise directly on node 3!
  animResolvers[0].resolve();
  await new Promise(r=>setImmediate(r));
  await new Promise(r=>setImmediate(r));
  assert.equal(page.moraMascot.snapshot().selected,'3','Mascot must skip intermediate node 2 and land directly on node 3');
  assert.equal(page.moraMascot.snapshot().portals,1,'Skipped intermediate platform must count as 1 portal transfer, not 2');
  // Re-tapping node 3 mid-entrance must NOT cancel the rise and trigger a second exit/enter!
  page.dispatchEvent(new w.CustomEvent('mora-path-selection',{detail:{button:nodes[2]}}));
  assert.equal(animResolvers.length,2,'Same-node tap mid-entrance must not cancel rise or start extra animations');
  animResolvers[1].resolve();
  await new Promise(r=>setImmediate(r));
  assert.equal(page.moraMascot.snapshot().moving,false);
  assert.equal(page.moraMascot.snapshot().portals,1);
  assert.match(host.style.transform,/^translate3d\(-?\d+px,\s*-?\d+px,\s*0\)$/);
 }finally{dom.window.close()}
});
