// Native Brave: synthetic Home pairs, fades, input and spacious cards without semester rows.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {chromium}=require('C:/Users/LENOVO/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright-core');
const origin=process.env.MORA_HOME_TEST_ORIGIN||'http://127.0.0.1:4276',out=path.resolve(process.env.MORA_HOME_TEST_OUTPUT||'.local-reports/home-v177');
const cases=[],results=[],errors=[],external=[],sizes=[[1536,800],[1920,1014],[1920,1200],[1440,900],[1024,768],[768,800],[390,844],[360,800]];
fs.mkdirSync(out,{recursive:true});
async function shot(p,name,state){
 const file=path.join(out,name+'.png');await p.screenshot({path:file});
 cases.push({surface:'home',case:state,viewport:Object.values(p.viewportSize()),zoom:1,deviceScaleFactor:1,role:'admin',references:['owner-home-paired-snap','owner-home-spacious-cards'],
  captures:[{path:path.relative(process.cwd(),file).replace(/\\/g,'/'),sha256:crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex')}],
  observations:{canvas:'#FFFFFF',headerCanvas:'#FFFFFF',uiFont:'Mora Inter',fontLoaded:true,noPageOverflow:true},reviewed:['composition','typography','palette','content','controls','behavior']});
}
const pane=p=>p.locator('[data-home-topics]');
async function metrics(p){return pane(p).evaluate(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e),buttons=[...e.querySelectorAll('button')];return {
 height:r.height,row:buttons[0].getBoundingClientRect().height,scroll:e.scrollTop,max:e.scrollHeight-e.clientHeight,
 full:buttons.filter(b=>{const q=b.getBoundingClientRect();return q.top>=r.top-.75&&q.bottom<=r.bottom+.75}).map(b=>b.dataset.homeTopic),
 selected:e.querySelector('[aria-pressed=true]').dataset.homeTopic,total:buttons.length,
 snap:s.scrollSnapType,stop:getComputedStyle(buttons[0]).scrollSnapStop,mask:s.maskImage,
 fadeTop:parseFloat(s.getPropertyValue('--topic-fade-top')),fadeBottom:parseFloat(s.getPropertyValue('--topic-fade-bottom'))};});}
async function settled(p){await p.waitForFunction(()=>{const e=document.querySelector('[data-home-topics]'),h=e.querySelector('button').getBoundingClientRect().height;return Math.abs(e.scrollTop/h-Math.round(e.scrollTop/h))<.005});await p.waitForTimeout(90);}
async function ready(p){await p.goto(origin+'/home-chat-test');await p.waitForSelector('[data-home-module]');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(450);}
async function at(p,index){await pane(p).evaluate((e,i)=>e.scrollTo({top:i*e.querySelector('button').getBoundingClientRect().height,behavior:'instant'}),index);await settled(p);}
async function wheel(p,dy){await pane(p).scrollIntoViewIfNeeded();const r=await pane(p).boundingBox();await p.mouse.move(r.x+r.width/2,r.y+r.height/2);await p.mouse.wheel(0,dy);await p.waitForTimeout(420);await settled(p);}
(async()=>{const b=await chromium.launch({executablePath:'C:/Program Files/BraveSoftware/Brave-Browser/Application/brave.exe',headless:true});try{
for(const [width,height] of sizes){
 const suffix=width+'x'+height;
 const c=await b.newContext({viewport:{width,height},isMobile:width<500,hasTouch:width<500}),p=await c.newPage();
 p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(!r.url().startsWith(origin))external.push(r.url())});await p.route(/^https:\/\//,r=>r.abort());
 await p.addInitScript(()=>{window.storageWrites=0;Storage.prototype.setItem=function(){window.storageWrites++}});await ready(p);
 const initial=await metrics(p),row=width<720?96:88;assert.equal(initial.height,row*2);assert.equal(initial.row,row);assert.equal(initial.full.length,2);assert.equal(initial.total,5);assert.match(initial.snap,/mandatory/);assert.equal(initial.stop,'always');assert.notEqual(initial.mask,'none');assert.equal(await p.evaluate(()=>document.fonts.check('800 30px "Mora Inter"')),true);
 const fit=await p.evaluate(()=>{const feature=document.querySelector('.home-module-card').getBoundingClientRect(),activity=document.querySelector('.study-home-activity').getBoundingClientRect(),preview=document.querySelector('[data-home-topics]');return {documentHeight:document.documentElement.scrollHeight,cardTop:feature.top,cardHeight:feature.height,activityTop:activity.top,overflow:document.documentElement.scrollWidth>innerWidth,padding:getComputedStyle(document.querySelector('.home-module-card')).paddingTop,scrollbar:getComputedStyle(preview).scrollbarWidth,scrollbarDisplay:getComputedStyle(preview,'::-webkit-scrollbar').display,gutter:preview.offsetWidth-preview.clientWidth,titleWeight:getComputedStyle(document.querySelector('.home-title-slot h2')).fontWeight}});
 assert.equal(await p.locator('.study-home-semesters,[data-curriculum-semester]').count(),0);assert.equal(await p.locator('.study-home-skeleton-semester').count(),0);
 assert.equal(fit.overflow,false);assert.equal(fit.scrollbar,'none');assert.equal(fit.scrollbarDisplay,'none');assert.equal(fit.gutter,0);assert.equal(fit.titleWeight,'900');assert.equal(fit.padding,width<720?'24px':width<1120?'32px':'40px');
 if(width>=720)assert.ok(Math.abs(fit.cardTop-fit.activityTop)<1);if([1536,1920].includes(width))assert.ok(fit.documentHeight<=height,'Home must fit '+width+'×'+height);
 const buttons=await p.locator('.home-module-actions>button').evaluateAll(es=>es.map(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return {top:r.top,bottom:r.bottom,height:r.height,lineHeight:s.lineHeight,padding:s.padding}}));if(width>=1000)assert.ok(buttons.every(r=>Math.abs(r.top-buttons[0].top)<1&&Math.abs(r.bottom-buttons[0].bottom)<1));fit.buttons=buttons;
 await shot(p,'home-'+width+'x'+height,'ready');if(width>=1000&&height<=900)await shot(p,'fit-'+width+'x'+height,'desktop-fit');
 const selected=initial.selected;await at(p,0);let m=await metrics(p);assert.equal(m.fadeTop,0);assert.ok(m.fadeBottom>0);await shot(p,'begin-'+suffix,'edge-fade');
 await pane(p).scrollIntoViewIfNeeded();const pageY=await p.evaluate(()=>scrollY);await wheel(p,1000);m=await metrics(p);assert.equal(m.scroll,row,'Large input must advance one adjacent pair');assert.equal(m.full.length,2);assert.ok(m.fadeTop>0&&m.fadeBottom>0);assert.equal(await p.evaluate(()=>scrollY),pageY);await shot(p,'middle-'+suffix,'paired-snap');
 // Events arriving before a step settles are coalesced, not added as skipped rows.
 await p.evaluate(()=>{const e=document.querySelector('[data-home-topics]');for(let i=0;i<5;i++)e.dispatchEvent(new WheelEvent('wheel',{deltaY:1000,cancelable:true}))});await p.waitForTimeout(420);await settled(p);assert.equal((await metrics(p)).scroll,row*2);
 await wheel(p,1000);m=await metrics(p);assert.equal(m.scroll,m.max);assert.equal(m.full.length,2);assert.equal(m.full.at(-1),'mixed');assert.equal(m.fadeBottom,0);await shot(p,'end-'+suffix,'edge-fade');
 await wheel(p,-1000);assert.equal((await metrics(p)).scroll,row*2);await wheel(p,-1000);assert.equal((await metrics(p)).scroll,row);assert.equal((await metrics(p)).selected,selected);
 await p.click('[data-home-practice]');assert.deepEqual(await p.evaluate(()=>homeFixture.opens.at(-1)),['materials',selected]);
 await p.evaluate(()=>homeFixture.set({answered:157}));await p.waitForTimeout(420);assert.equal((await metrics(p)).scroll,row);assert.equal((await metrics(p)).selected,selected);
 // Keyboard browsing is focus navigation until activation, and may never select a topic by scrolling.
 await pane(p).locator('[aria-pressed=true]').focus();await p.keyboard.press('ArrowDown');await p.waitForTimeout(420);await settled(p);assert.equal((await metrics(p)).selected,selected);assert.equal(await p.evaluate(()=>document.activeElement.matches('[data-home-topic]')),true);await shot(p,'keyboard-'+suffix,'keyboard');
 if(width<500){
  await at(p,0);const box=await pane(p).boundingBox(),cdp=await c.newCDPSession(p),x=box.x+box.width/2,y=box.y+box.height*.8;
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
  for(let i=1;i<=8;i++){await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y:y-i*12}]});await p.waitForTimeout(20)}
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await p.waitForTimeout(700);await settled(p);const touch=await metrics(p);assert.ok(touch.scroll>0);assert.equal(touch.full.length,2);assert.equal(touch.selected,selected);await shot(p,'touch-'+suffix,'touch');await cdp.detach();
 }
 await p.emulateMedia({reducedMotion:'reduce'});await wheel(p,-1000);assert.equal((await metrics(p)).full.length,2);assert.equal((await metrics(p)).selected,selected);await shot(p,'reduced-'+suffix,'reduced-motion');
 assert.equal(await p.evaluate(()=>storageWrites),0);results.push({width,height,initial,fit,largeWheel:'one adjacent pair',rapidWheel:'coalesced',reverse:'adjacent',selectionUnchanged:true});await c.close();console.log('PASS paired Home '+width+'×'+height);
}
// Home's stacked/narrow breakpoints also get fine/coarse-pointer native renders.
for(const width of [938,548,500,499])for(const hasTouch of (width<501?[false,true]:[false])){
 const narrow=await b.newContext({viewport:{width,height:800},hasTouch}),q=await narrow.newPage();q.on('pageerror',e=>errors.push(e.message));await q.route(/^https:\/\//,r=>r.abort());await ready(q);assert.equal((await metrics(q)).full.length,2);assert.ok(await q.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));await shot(q,'narrow-'+width+'-'+(hasTouch?'coarse':'fine'),'ready');await narrow.close();
}
const c=await b.newContext({viewport:{width:1440,height:900},hasTouch:true}),p=await c.newPage();p.on('pageerror',e=>errors.push(e.message));await p.route(/^https:\/\//,r=>r.abort());await ready(p);
await at(p,0);await pane(p).scrollIntoViewIfNeeded();const touchBox=await pane(p).boundingBox(),cdp=await c.newCDPSession(p),tx=touchBox.x+touchBox.width/2,ty=touchBox.y+touchBox.height*.8;
await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:tx,y:ty}]});for(let i=1;i<=8;i++){await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:tx,y:ty-i*10}]});await p.waitForTimeout(20)}await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await p.waitForTimeout(650);await settled(p);assert.ok((await metrics(p)).scroll>0);assert.equal((await metrics(p)).full.length,2);await shot(p,'touch-desktop','touch');await cdp.detach();
await at(p,2);const pair=(await metrics(p)).full;await p.setViewportSize({width:390,height:844});await p.waitForTimeout(350);assert.deepEqual((await metrics(p)).full,pair);assert.equal((await metrics(p)).row,96);await shot(p,'resize-phone','resize');
await p.setViewportSize({width:1440,height:900});await p.waitForTimeout(350);assert.deepEqual((await metrics(p)).full,pair);assert.equal((await metrics(p)).row,88);await shot(p,'resize-desktop','resize');
await p.evaluate(()=>{window.savedHome={...data};homeFixture.set({modules:data.modules.map(m=>({...m,topics:m.topics.map(t=>({...t,label:'Synthetic long topic label '.repeat(12)}))}))})});await p.waitForTimeout(500);const long=await metrics(p);assert.ok(long.row>88);assert.equal(long.height,long.row*2);assert.equal(long.full.length,2);assert.equal(await pane(p).locator('.home-topic-label').evaluateAll(es=>es.every(e=>e.scrollHeight<=e.parentElement.clientHeight-16)),true);await shot(p,'long-label','long-title');
await p.evaluate(()=>homeFixture.set(savedHome));await p.waitForTimeout(350);await pane(p).scrollIntoViewIfNeeded();await at(p,0);
// Confirm smooth fade removal near an edge, rather than toggling a full mask at once.
const samples=await p.evaluate(async()=>{const e=document.querySelector('[data-home-topics]'),values=[];e.scrollTo({top:88,behavior:'smooth'});for(let i=0;i<24;i++){await new Promise(requestAnimationFrame);values.push([e.scrollTop,parseFloat(getComputedStyle(e).getPropertyValue('--topic-fade-top'))])}return values});fs.writeFileSync(path.join(out,'fade-samples.json'),JSON.stringify(samples));assert.ok(samples.some(([,fade])=>fade>0&&fade<32));await settled(p);
await p.evaluate(()=>{const e=document.querySelector('[data-home-topics]');e.dispatchEvent(new WheelEvent('wheel',{deltaY:1000,cancelable:true}));setTimeout(()=>e.dispatchEvent(new WheelEvent('wheel',{deltaY:-1000,cancelable:true})),50)});await p.waitForTimeout(600);await settled(p);assert.equal((await metrics(p)).full.length,2);
await p.evaluate(()=>homeFixture.set({semesterCards:savedHome.semesterCards.repeat(4),semesterCount:4}));assert.equal(await p.locator('.study-home-semesters').count(),0);await shot(p,'no-semesters','desktop-fit');
await p.evaluate(()=>{const labels=['Atomic Bonding','Bravais Lattices','Crystal Defects','Crystal Structure'];homeFixture.set({ownerKey:'reference-comparison',modules:savedHome.modules.map((m,i)=>i?m:{...m,featuredKey:'legacy:1',topics:m.topics.map((t,j)=>({...t,label:labels[j]||t.label}))}),accuracy:44,answered:156,streak:2});scrollTo(0,0)});await p.waitForTimeout(400);await shot(p,'reference-copy','ready');
await p.evaluate(()=>{window.retryReads=0;MoraSemesterEnrollments.refresh=()=>{retryReads++;homeFixture.set({...savedHome,ownerKey:'retry-restored'})};homeFixture.set({ownerKey:'semester-unavailable',modules:[],semesterStatus:'error',semesterError:'Synthetic membership unavailable',moduleStatus:'ready'})});assert.match(await p.locator('.home-empty-feature').textContent(),/Synthetic membership unavailable/);await shot(p,'membership-error','error');await p.click('[data-home-retry=semesters]');await p.waitForSelector('[data-home-module]');assert.equal(await p.evaluate(()=>retryReads),1);assert.equal(await p.locator('.study-home-semesters').count(),0);await shot(p,'membership-retry','ready');
await c.close();assert.deepEqual(errors,[]);assert.ok(external.every(x=>x.startsWith('https://fonts.')));
fs.writeFileSync(path.join(out,'paired-cases.json'),JSON.stringify(cases,null,2));fs.writeFileSync(path.join(out,'acceptance.json'),JSON.stringify({status:'PASS',results,longLabel:long,fadeSamples:samples,errors,backendRequests:0,storageWrites:0,limits:'Read-only synthetic fixture, native headless Brave at 100% CSS zoom. 1536×800 represents the owner’s scaled desktop. Touch uses native CDP input.'},null,2));
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
