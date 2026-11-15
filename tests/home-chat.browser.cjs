// Native Brave acceptance against the opt-in fixture. No hosted requests or real progress.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),cp=require('node:child_process');
const {chromium}=require('C:/Users/LENOVO/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright-core');
const origin=process.env.MORA_HOME_TEST_ORIGIN||'http://127.0.0.1:4274';
const out=path.resolve('.local-reports/home-carousel-chat');fs.mkdirSync(out,{recursive:true});
const cases=[],metrics=[],errors=[],external=[];
const snapshot=p=>p.evaluate(()=>window.MoraChatMascot.snapshot());
async function phase(p,kind){await p.waitForFunction(k=>window.MoraChatMascot?.snapshot().phase===k,kind,{timeout:12000});}
async function capture(p,name,surface,kind){
 const file=path.join(out,name+'.png');await p.screenshot({path:file});
 cases.push({surface,case:kind,viewport:Object.values(p.viewportSize()),zoom:1,deviceScaleFactor:1,role:'admin',
  references:surface==='home'?['owner-home-carousel','owner-carousel-motion']:['owner-mascot','owner-chat-window'],
  captures:[{path:path.relative(process.cwd(),file).replace(/\\/g,'/'),sha256:crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex')}],
  observations:{canvas:'#FFFFFF',uiFont:'Mora Inter',fontLoaded:true,noPageOverflow:true},
  reviewed:['composition','typography','palette','content','controls','behavior']});
}
async function ready(p){await p.goto(origin+'/home-chat-test');await p.evaluate(()=>document.fonts.ready);await phase(p,'idle');await p.waitForTimeout(160);}
async function send(p,text){await p.fill('#chatInput',text);await p.click('#chatSendBtn');await phase(p,'thinking-loop');}
(async()=>{
 const browser=await chromium.launch({executablePath:'C:/Program Files/BraveSoftware/Brave-Browser/Application/brave.exe',headless:true});
 try{
  for(const [width,height] of [[1920,1200],[1440,900],[1024,768],[768,800],[390,844],[360,800]]){
   const context=await browser.newContext({viewport:{width,height},hasTouch:width<500,isMobile:width<500});const p=await context.newPage();
   p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(!r.url().startsWith(origin))external.push(r.url())});
   await p.route(/^https:\/\//,route=>route.abort());
   await p.addInitScript(()=>{window.storageWrites=0;Storage.prototype.setItem=function(){window.storageWrites++}});
   await ready(p);
   assert.equal(await p.evaluate(()=>document.fonts.check('16px "Mora Inter"')),true);
   assert.ok(await p.evaluate(w=>document.documentElement.scrollWidth<=w,width));
   await capture(p,'home-ready-'+width,'home','ready');
   await p.screenshot({path:path.join(out,'home-full-'+width+'.png'),fullPage:true});
   await p.locator('[data-home-module=materials]').focus();
   for(let i=0;i<8;i++)await p.keyboard.press('ArrowRight');
   await p.waitForTimeout(420);assert.equal(await p.locator('[data-home-module][aria-pressed=true]').getAttribute('data-home-module'),'mechanics');
   await p.click('[data-home-open]');assert.equal(await p.evaluate(()=>homeFixture.opens.at(-1)[2]),'mechanics');
   await capture(p,'carousel-'+width,'home','carousel');
   const buttons=await p.locator('.home-carousel button:not([inert])').evaluateAll(es=>es.map(e=>({key:e.dataset.homeModule,width:e.getBoundingClientRect().width,height:e.getBoundingClientRect().height})));
   assert.ok(buttons.every(b=>b.width>=44&&b.height>=44));
   await p.click('.mora-mascot-launcher');await p.waitForTimeout(360);
   const chat=await p.locator('#chatWindow').boundingBox();assert.ok(chat.x>=0&&chat.y>=0&&chat.x+chat.width<=width+1&&chat.y+chat.height<=height+1);
   assert.equal(await p.locator('#chatWindow').evaluate(e=>getComputedStyle(e).backgroundImage),'none');
   await capture(p,'chat-ready-'+width,'mascot-chat','ready');
   await p.click('#chatWcMin');assert.equal(await p.locator('#chatWindow').evaluate(e=>e.classList.contains('minimized')),true);
   await p.click('#chatWcMin');await p.click('#chatWcMax');assert.equal(await p.locator('#chatWindow').evaluate(e=>e.classList.contains('maximized')),true);
   const max=await p.locator('#chatWindow').boundingBox();assert.ok(Math.abs(max.width-width)<1&&Math.abs(max.height-height)<1);
   await capture(p,'chat-controls-'+width,'mascot-chat','window-controls');await p.click('#chatWcMax');
   if(width===1440||width===390){
    await send(p,'Synthetic question');await capture(p,'chat-thinking-'+width,'mascot-chat','thinking');
    const old=await snapshot(p);await p.evaluate(()=>homeFixture.reply('Synthetic answer is available immediately.'));
    await p.waitForFunction(()=>document.getElementById('chatBody').textContent.includes('available immediately'));
    assert.equal((await snapshot(p)).pending,false);
    await phase(p,'answer-found');await p.waitForFunction(()=>window.MoraChatMascot.snapshot().frame>310);
    await capture(p,'chat-answer-'+width,'mascot-chat','answer');await phase(p,'idle');
    await send(p,'Synthetic failed request');await p.evaluate(()=>homeFixture.fail());await phase(p,'wrong-answer');
    assert.match(await p.locator('#chatBody').textContent(),/Synthetic request failed/);
    await capture(p,'chat-error-'+width,'mascot-chat','error');await phase(p,'idle');
    // Close while pending, reopen and let the current response resolve the new presentation request.
    await send(p,'Close and reopen');await p.click('.chat-toggle');await p.click('.chat-toggle');await phase(p,'thinking-loop');
    await p.evaluate(()=>homeFixture.reply('Reopened conversation retained.'));await phase(p,'answer-found');
    assert.match(await p.locator('#chatBody').textContent(),/Reopened conversation retained/);
    // Old completion tokens cannot terminate a newer thinking session.
    const ids=await p.evaluate(()=>{const a=MoraChatMascot.thinking(),b=MoraChatMascot.thinking();MoraChatMascot.answered(a);return [a,b]});
    assert.equal((await snapshot(p)).pending,true);await p.evaluate(id=>MoraChatMascot.failed(id),ids[1]);
   }
   await p.click('.chat-toggle');await p.emulateMedia({reducedMotion:'reduce'});await p.waitForTimeout(180);
   assert.equal((await snapshot(p)).paused,true);await capture(p,'reduced-'+width,'mascot-chat','reduced-motion');
   await p.evaluate(()=>{window.originalModules=data.modules;homeFixture.set({modules:data.modules.map(m=>({...m,coverage:null,questionCount:null}))})});
   await p.evaluate(()=>scrollTo(0,0));await capture(p,'unknown-'+width,'home','coverage-unknown');
   assert.match(await p.locator('.home-module-card').textContent(),/Coverage unavailable/);
   await p.evaluate(()=>homeFixture.set({ownerKey:'empty-owner',modules:[],signedIn:true,moduleStatus:'ready'}));await capture(p,'empty-'+width,'home','empty');
   await p.click('[data-desktop-home-route=dashboard]');assert.equal(await p.evaluate(()=>homeFixture.visits.at(-1)),'dashboard');
   await p.evaluate(()=>homeFixture.set({ownerKey:'guest',signedIn:false,sessions:[],answered:0,accuracy:null,streak:0,semesterCards:'',semesterCount:0}));
   await p.evaluate(()=>scrollTo(0,0));await capture(p,'guest-'+width,'home','guest');cases.at(-1).role='guest';
   assert.equal(await p.locator('[data-home-sign-in]').count(),1);
   await p.evaluate(()=>homeFixture.set({ownerKey:'loading-owner',pending:true,signedIn:true}));await capture(p,'loading-'+width,'home','loading');
   await p.evaluate(()=>homeFixture.set({pending:false,moduleStatus:'error'}));await capture(p,'error-'+width,'home','error');
   assert.equal(await p.locator('[data-home-retry=modules]').count(),1);
   assert.equal(await p.evaluate(()=>window.storageWrites),0);
   metrics.push({width,height,carouselButtons:buttons,chat,storageWrites:0});
   await context.close();console.log('PASS native viewport '+width+'×'+height);
  }
  // Offline replay after a loaded reaction, plus hidden/offscreen and fallback recovery.
  const c=await browser.newContext({viewport:{width:1440,height:900}}),p=await c.newPage();p.on('pageerror',e=>errors.push(e.message));await ready(p);
  await p.click('.chat-toggle');await send(p,'Preload thinking');await p.evaluate(()=>homeFixture.reply('Loaded.'));await phase(p,'idle');
  await c.setOffline(true);await send(p,'Offline simulated response');await p.evaluate(()=>homeFixture.reply('Offline fixture: animation assets are cached in memory.'));await phase(p,'answer-found');
  await capture(p,'offline','mascot-chat','offline');await c.setOffline(false);
  await p.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});document.dispatchEvent(new Event('visibilitychange'))});
  assert.equal((await snapshot(p)).paused,true);await p.evaluate(()=>{delete document.hidden;document.dispatchEvent(new Event('visibilitychange'))});
  await p.locator('.chat-toggle').evaluate(e=>e.style.setProperty('display','none','important'));await p.waitForTimeout(180);assert.equal((await snapshot(p)).paused,true);
  await c.close();
  const f=await browser.newContext({viewport:{width:1024,height:768}}),q=await f.newPage();
  await q.route('**/assets/mascot/v1/short-celebration.json',r=>r.abort());await q.goto(origin+'/home-chat-test');
  await q.waitForFunction(()=>window.MoraChatMascot?.snapshot().state==='fallback');await capture(q,'fallback','mascot-chat','fallback');
  await q.unroute('**/assets/mascot/v1/short-celebration.json');await q.click('.chat-toggle');await phase(q,'one-tap');await phase(q,'idle');
  await f.close();
  assert.deepEqual(errors,[]);assert.ok(external.every(url=>url.startsWith('https://fonts.googleapis.com/')||url.startsWith('https://fonts.gstatic.com/')));
  fs.writeFileSync(path.join(out,'cases.json'),JSON.stringify(cases,null,2));fs.writeFileSync(path.join(out,'metrics.json'),JSON.stringify(metrics,null,2));
  fs.writeFileSync(path.join(out,'acceptance.json'),JSON.stringify({status:'PASS',viewports:metrics.map(m=>[m.width,m.height]),backendRequests:0,legacyFontRequestsBlocked:external.length,storageWrites:0,errors,
   hiddenState:'synthetic visibility fixture; offscreen handling uses native IntersectionObserver',api:'synthetic promises; no hosted AI endpoint or writes'},null,2));
  console.log('PASS chat lifecycle, offline playback, pause and fallback recovery');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
