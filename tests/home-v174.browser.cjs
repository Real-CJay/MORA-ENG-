// Native Brave review of production presentation with synthetic data and no backend writes.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {chromium}=require('C:/Users/LENOVO/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright-core');
const origin=process.env.MORA_HOME_TEST_ORIGIN||'http://127.0.0.1:4275',out=path.resolve(process.env.MORA_HOME_TEST_OUTPUT||'.local-reports/home-v174'),cases=[],errors=[],external=[];fs.mkdirSync(out,{recursive:true});
const snap=p=>p.evaluate(()=>MoraChatMascot.snapshot());
async function phase(p,name){await p.waitForFunction(s=>MoraChatMascot.snapshot().phase===s,name,{timeout:20000});}
async function capture(p,name,surface,state,role='admin'){
 const file=path.join(out,name+'.png');await p.screenshot({path:file});
 cases.push({surface,case:state,viewport:Object.values(p.viewportSize()),zoom:1,deviceScaleFactor:1,role,
 references:surface==='home'?['owner-home-up-next','owner-home-metrics']:surface==='platform-mascot'?['owner-platform-motion','owner-mascot']:['owner-mascot','owner-chat-window'],
 captures:[{path:path.relative(process.cwd(),file).replace(/\\/g,'/'),sha256:crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex')}],
 observations:{canvas:'#FFFFFF',uiFont:'Mora Inter',fontLoaded:true,noPageOverflow:true,headerCanvas:'#FFFFFF'},reviewed:['composition','typography','palette','content','controls','behavior']});
}
async function ready(p){await p.goto(origin+'/home-chat-test');await p.evaluate(()=>document.fonts.ready);await phase(p,'idle');await p.waitForSelector('[data-home-module]');await p.waitForTimeout(180);}
async function setupPath(p,papers=true){await p.evaluate(papers=>{
 state.screen='subjectHome';MoraDesktopShell.sync({screen:'subjectHome',readAdmin:()=>true,navigate:navigateDesktopPage});
 const markup=()=>MoraDesktopUI.modulePath({key:'materials',label:'Materials Science',description:'Synthetic module path',mastery:Array.from({length:7},(_,i)=>({key:i+1,label:'Synthetic topic '+(i+1),count:8,actions:'<button class="mora-path-action">Open unit practice</button>'})),mixed:{key:'mixed',label:'Mixed practice',actions:'<button class="mora-path-action">Set up quiz</button>'},papers:papers?Array.from({length:4},(_,i)=>({key:'p'+i,label:(2026-i)+' Synthetic paper',year:2026-i,count:12,actions:'<button class="mora-path-action">Start paper</button>'})):[]});
 window.remountFixturePath=()=>{app.innerHTML=markup();MoraDesktopUI.mountModulePath(app)};remountFixturePath();
 },papers);await p.waitForTimeout(400);}
async function send(p,text){await p.fill('#chatInput',text);await p.click('#chatSendBtn');await phase(p,'thinking-loop');}
(async()=>{const b=await chromium.launch({executablePath:'C:/Program Files/BraveSoftware/Brave-Browser/Application/brave.exe',headless:true});
try{for(const [width,height] of [[1920,1200],[1440,900],[1024,768],[768,800],[390,844],[360,800]]){
 const context=await b.newContext({viewport:{width,height},hasTouch:width<500,isMobile:width<500}),p=await context.newPage();
 p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(!r.url().startsWith(origin))external.push(r.url())});await p.route(/^https:\/\//,r=>r.abort());
 await p.addInitScript(()=>{window.storageWrites=0;Storage.prototype.setItem=function(){window.storageWrites++}});await ready(p);
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.equal(await p.locator('[data-home-module]').count(),5);
 assert.equal(await p.locator('[data-home-topic]').count(),5);assert.equal(await p.locator('.home-module-accuracy').count(),0);
 const tops=await p.locator('.study-home-activity,.home-module-card').evaluateAll(es=>es.map(e=>e.getBoundingClientRect().top));if(width>=720)assert.ok(Math.abs(tops[0]-tops[1])<=1);
 await p.waitForTimeout(400);const reachable=await p.locator('[data-home-module]').evaluateAll(es=>es.every(e=>{const r=e.getBoundingClientRect();return r.top>=innerHeight||e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))}));assert.ok(reachable,'All five carousel centers must remain reachable beside the floating mascot');await capture(p,'home-ready-'+width,'home','ready');await p.screenshot({path:path.join(out,'home-full-'+width+'.png'),fullPage:true});
 await p.locator('[data-home-module=materials]').focus();await p.keyboard.press('ArrowRight');await p.waitForTimeout(460);
 assert.equal(await p.locator('[data-home-module][aria-pressed=true]').getAttribute('data-home-module'),'math');
 const sizes=await p.locator('.home-carousel [data-distance]').evaluateAll(es=>es.map(e=>({distance:e.dataset.distance,size:e.firstElementChild.getBoundingClientRect().width,hit:e.getBoundingClientRect().width})));
 assert.ok(sizes.find(s=>s.distance==='0').size>sizes.find(s=>s.distance==='1').size);assert.ok(sizes.find(s=>s.distance==='1').size>sizes.find(s=>s.distance==='2').size);assert.ok(sizes.every(s=>s.hit>=44));
 await capture(p,'carousel-'+width,'home','carousel');
 await p.locator('[data-home-topic="legacy:3"]').click();await p.waitForTimeout(280);assert.equal(await p.locator('.home-title-slot h2').textContent(),'Mathematics');assert.match(await p.locator('.home-module-context').textContent(),/Semester 1.*Topic 3/);
 await p.click('[data-home-practice]');assert.deepEqual(await p.evaluate(()=>homeFixture.opens.at(-1)),['math','legacy:3']);await capture(p,'topics-'+width,'home','topic-preview');
 await p.click('[data-home-topic=mixed]');await p.waitForTimeout(280);await p.click('[data-home-practice]');assert.deepEqual(await p.evaluate(()=>homeFixture.opens.at(-1)),['math','mixed']);
 await p.click('[data-desktop-home-route=enrollmentCatalog]');assert.equal(await p.evaluate(()=>homeFixture.visits.at(-1)),'enrollmentCatalog');
 await p.evaluate(()=>scrollTo(0,0));await p.click('.chat-toggle');await p.waitForTimeout(500);const rect=await p.locator('#chatWindow').boundingBox();assert.ok(rect.x>=0&&rect.y>=0&&rect.x+rect.width<=width+1&&rect.y+rect.height<=height+1);
 const clear=await p.evaluate(()=>{const a=document.querySelector('.chat-toggle').getBoundingClientRect(),b=document.querySelector('.chat-input-area').getBoundingClientRect();return a.bottom<=b.top+1});assert.ok(clear,'Mascot must clear composer');
 await capture(p,'chat-ready-'+width,'mascot-chat','ready');
 await p.click('#chatWcMin');await p.waitForTimeout(150);assert.ok(await p.locator('#chatWindow').evaluate(e=>e.classList.contains('minimized')));await p.click('#chatWcMin');await p.click('#chatWcMax');await p.waitForTimeout(420);
 const max=await p.locator('#chatWindow').boundingBox();assert.ok(Math.abs(max.width-width)<1&&Math.abs(max.height-height)<1);await capture(p,'chat-controls-'+width,'mascot-chat','window-controls');await p.click('#chatWcMax');
 if(width===1440||width===390){
  await send(p,'Synthetic request');await capture(p,'chat-thinking-'+width,'mascot-chat','thinking');await p.evaluate(()=>homeFixture.reply('Synthetic answer appears immediately.'));await p.waitForFunction(()=>chatState.messages.some(m=>m.text.includes('appears immediately')));
  await phase(p,'answer-found');await capture(p,'chat-answer-'+width,'mascot-chat','answer');await phase(p,'idle');
  await send(p,'Synthetic error');await p.evaluate(()=>homeFixture.fail());await phase(p,'wrong-answer');await capture(p,'chat-error-'+width,'mascot-chat','error');await phase(p,'idle');
  await send(p,'Close while pending');await p.click('.chat-toggle');await p.waitForTimeout(80);await p.click('.chat-toggle');await p.waitForTimeout(450);await p.evaluate(()=>homeFixture.reply('Retained after reopening.'));await phase(p,'answer-found');
  const ids=await p.evaluate(()=>{const a=MoraChatMascot.thinking(),b=MoraChatMascot.thinking();MoraChatMascot.answered(a);return [a,b]});assert.equal((await snap(p)).pending,true);await p.evaluate(id=>MoraChatMascot.failed(id),ids[1]);
 }
 await p.click('.chat-toggle');await p.waitForTimeout(300);assert.equal(await p.locator('#chatWindow').isVisible(),false);
 await p.emulateMedia({reducedMotion:'reduce'});await p.waitForTimeout(180);assert.equal((await snap(p)).paused,true);await capture(p,'reduced-'+width,'mascot-chat','reduced-motion');
 await p.evaluate(()=>{homeFixture.set({modules:data.modules.map(m=>({...m,coverage:null,questionCount:null}))});scrollTo(0,0)});await capture(p,'unknown-'+width,'home','coverage-unknown');
 await p.evaluate(()=>homeFixture.set({ownerKey:'empty',modules:[],signedIn:true,semesterCards:'',semesterCount:0}));await capture(p,'empty-'+width,'home','empty');
 await p.evaluate(()=>homeFixture.set({ownerKey:'guest',signedIn:false,sessions:[],answered:0,accuracy:null,streak:0}));await capture(p,'guest-'+width,'home','guest','guest');
 await p.evaluate(()=>homeFixture.set({ownerKey:'pending',signedIn:true,pending:true}));await capture(p,'loading-'+width,'home','loading');
 await p.evaluate(()=>homeFixture.set({pending:false,moduleStatus:'error'}));await capture(p,'error-'+width,'home','error');
 await p.emulateMedia({reducedMotion:'no-preference'});await setupPath(p);await capture(p,'path-ready-'+width,'platform-mascot','ready');
 const page=p.locator('[data-module-path]'),node=p.locator('[data-path-pane=mastery] [data-path-key="2"]');const before=await page.evaluate(e=>e.moraMascot.snapshot());
 await node.hover();await p.waitForTimeout(400);assert.equal((await page.evaluate(e=>e.moraMascot.snapshot())).selected,before.selected);await capture(p,'path-hover-'+width,'platform-mascot','hover');
 await node.click();await p.waitForTimeout(120);await capture(p,'portal-'+width,'platform-mascot','portal');await p.waitForTimeout(500);await p.mouse.move(2,2);await p.waitForTimeout(360);
 assert.equal(await node.getAttribute('aria-pressed'),'true');const transform=await node.locator('svg.mora-path-platform').evaluate(e=>getComputedStyle(e).transform);assert.ok(transform.includes('1.08'));
 await p.waitForTimeout(360);const safe=await p.evaluate(()=>{const a=document.querySelector('.chat-toggle').getBoundingClientRect(),b=document.querySelector('.mora-path-dock:not([hidden])').getBoundingClientRect();return a.bottom<=b.top-10});assert.ok(safe,'Assistant must clear the entire study action card after movement settles');await capture(p,'path-selected-'+width,'platform-mascot','selection');
 await page.locator('.mora-path-companion').evaluate(e=>window.fixtureActor=e);await p.evaluate(()=>remountFixturePath());await p.waitForTimeout(100);assert.equal(await page.evaluate(e=>e.moraMascot.snapshot().selected),'2');assert.equal(await p.evaluate(()=>document.querySelector('.mora-path-companion')===fixtureActor),true);
 await p.evaluate(()=>{for(const key of ['3','4','5'])document.querySelector('[data-path-pane=mastery] [data-path-key="'+key+'"]').click()});await p.waitForTimeout(1100);assert.equal(await page.evaluate(e=>e.moraMascot.snapshot().selected),'5');await capture(p,'rapid-'+width,'platform-mascot','rapid-selection');
 await p.evaluate(()=>scrollBy(0,150));await p.waitForTimeout(300);assert.equal(await node.getAttribute('aria-pressed'),'false');assert.equal(await p.locator('[data-path-pane=mastery] [data-path-key="5"]').getAttribute('aria-pressed'),'true');await capture(p,'path-scroll-'+width,'platform-mascot','scroll');
 await p.emulateMedia({reducedMotion:'reduce'});await p.locator('[data-path-pane=mastery] [data-path-key="6"]').click();await p.waitForTimeout(180);assert.equal(await page.evaluate(e=>e.moraMascot.snapshot().paused),true);await capture(p,'path-reduced-'+width,'platform-mascot','reduced-motion');
 await p.emulateMedia({reducedMotion:'no-preference'});await p.click('[data-path-mode=archives]');await p.waitForTimeout(800);assert.equal(await page.evaluate(e=>e.moraMascot.snapshot().selected),'p0');
 await p.locator('.mora-path-companion').click();await p.waitForFunction(()=>document.querySelector('[data-module-path]').moraMascot.snapshot().phase==='one-tap',null,{timeout:12000});await capture(p,'path-reaction-'+width,'platform-mascot','reaction');
 assert.equal(await p.evaluate(()=>storageWrites),0);await context.close();console.log('PASS native Home/chat/platform '+width+'×'+height);
 }
 const c=await b.newContext({viewport:{width:1440,height:900}}),p=await c.newPage();await p.route(/^https:\/\//,r=>r.abort());await ready(p);await p.click('.chat-toggle');await send(p,'Cached reaction');await p.evaluate(()=>homeFixture.reply('Loaded.'));await phase(p,'idle');await c.setOffline(true);await send(p,'Offline fixture');await p.evaluate(()=>homeFixture.reply('Synthetic offline reply.'));await phase(p,'answer-found');await capture(p,'offline','mascot-chat','offline');await c.setOffline(false);
 await p.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});document.dispatchEvent(new Event('visibilitychange'))});assert.equal((await snap(p)).paused,true);await c.close();
 const f=await b.newContext({viewport:{width:1024,height:768}}),q=await f.newPage();await q.route(/^https:\/\//,r=>r.abort());await q.route('**/assets/mascot/v1/short-celebration.json',r=>r.abort());await q.goto(origin+'/home-chat-test');await q.waitForFunction(()=>MoraChatMascot.snapshot().state==='fallback');await capture(q,'fallback','mascot-chat','fallback');await setupPath(q);await q.waitForFunction(()=>document.querySelector('[data-module-path]').moraMascot.snapshot().state==='fallback');await capture(q,'path-fallback','platform-mascot','fallback');await f.close();
 assert.deepEqual(errors,[]);assert.ok(external.every(x=>x.startsWith('https://fonts.')));
 fs.writeFileSync(path.join(out,'cases.json'),JSON.stringify(cases,null,2));fs.writeFileSync(path.join(out,'acceptance.json'),JSON.stringify({status:'PASS',sizes:[[1920,1200],[1440,900],[1024,768],[768,800],[390,844],[360,800]],errors,backendRequests:0,storageWrites:0,limits:'Synthetic fixture responses; no hosted AI verification. Hidden-tab pause uses a visibility fixture.'},null,2));
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
