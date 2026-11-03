const {test}=require('node:test'),assert=require('node:assert/strict'),{JSDOM}=require('jsdom');
const {install,waitFor}=require('./math-worker-fixture.cjs'),{environment,read}=require('./formatting-fixture.cjs');
function controlled(limits={}){
 const dom=new JSDOM('<body></body>',{runScripts:'outside-only',url:'https://synthetic.invalid'}),w=dom.window,workers=[];
 class ControlledWorker{
  constructor(){workers.push(this);}
  postMessage(data){this.data=data;}
  terminate(){this.terminated=true;}
  emit(data){this.onmessage?.({data});}
  ready(){this.emit({status:'READY'});}
  finish(output=['<span class="katex">synthetic</span>']){this.emit({id:this.data.id,status:'OK',output});}
 }
 install(w,{limits,WorkerClass:ControlledWorker});
 return {dom,w,workers,submit:(latex='x',options={})=>w.MoraMathWorker.submit([{latex,displayMode:false}],options)};
}
test('stalled computation is terminated while UI work continues; later jobs recover',async()=>{
 const t=controlled({compute:40});try{
  const job=t.submit();t.workers[0].ready();let heartbeats=0;const pulse=setInterval(()=>heartbeats++,5);
  assert.equal((await job.promise).status,'TIMEOUT');clearInterval(pulse);assert.ok(heartbeats>2);assert.equal(t.workers[0].terminated,true);
  const next=t.submit('y');t.workers[1].ready();t.workers[1].finish();assert.equal((await next.promise).status,'OK');
 }finally{t.dom.window.close();}
});
test('worker startup failure, blocked workers and malformed results fail closed',async()=>{
 const t=controlled({startup:30});try{
  assert.equal((await t.submit().promise).status,'STARTUP_TIMEOUT');
  const invalid=t.submit();t.workers[1].ready();t.workers[1].finish([null]);assert.equal((await invalid.promise).status,'INVALID_RESULT');
  t.w.Worker=class{constructor(){throw Error('blocked');}};assert.equal((await t.submit().promise).status,'UNAVAILABLE');
 }finally{t.dom.window.close();}
});
test('queue and pool are bounded and waiting requests expire',async()=>{
 const t=controlled({pool:2,queue:2,waiting:35,startup:500});try{
  const jobs=Array.from({length:4},()=>t.submit());assert.equal(t.workers.length,2);
  assert.equal((await t.submit().promise).status,'QUEUE_LIMIT');
  assert.equal((await jobs[2].promise).status,'QUEUE_TIMEOUT');assert.equal((await jobs[3].promise).status,'QUEUE_TIMEOUT');
  jobs[0].cancel();jobs[1].cancel();assert.equal((await jobs[0].promise).status,'CANCELLED');
 }finally{t.dom.window.close();}
});
test('account/route changes cancel work and old worker events cannot complete a replacement job',async()=>{
 const t=controlled();try{
  let owner='account-a:route1';t.w.MoraMathWorker.configureOwner(()=>owner);
  const old=t.submit();const worker=t.workers[0];worker.ready();owner='account-b:route1';worker.finish();assert.equal((await old.promise).status,'CANCELLED');
  const next=t.submit('new');const replacement=t.workers[1];replacement.ready();
  worker.emit({id:replacement.data.id,status:'OK',output:['OLD']});replacement.finish(['NEW']);assert.equal((await next.promise).output[0],'NEW');
 }finally{t.dom.window.close();}
});
test('cancellation releases a busy slot and pagehide cancels every queued job',async()=>{
 const t=controlled({pool:1});try{
  const first=t.submit(),second=t.submit();first.cancel();assert.equal((await first.promise).status,'CANCELLED');
  t.workers[1].ready();t.workers[1].finish();assert.equal((await second.promise).status,'OK');
  const a=t.submit(),b=t.submit();t.w.dispatchEvent(new t.w.Event('pagehide'));assert.equal((await a.promise).status,'CANCELLED');assert.equal((await b.promise).status,'CANCELLED');
 }finally{t.dom.window.close();}
});
test('source/count/output bounds retain original content; no synchronous fallback is used',async()=>{
 const {w,f,dom}=environment();try{
  w.katex.render=()=>{throw Error('MAIN_THREAD_COMPILATION');};w.renderMathInElement=()=>{throw Error('MAIN_THREAD_COMPILATION');};
  const host=w.document.createElement('div');w.document.body.append(host);
  host.textContent='$'+'x'.repeat(8193)+'$';const raw=host.textContent;assert.equal(await f.renderMath(host),false);assert.ok(host.textContent.includes(raw));
  host.textContent=Array(65).fill('$x$').join(' ');assert.equal(await f.renderMath(host),false);assert.equal(host.querySelector('.katex'),null);
  const big='\\sqrt{'.repeat(1000)+'x'+'}'.repeat(1000);const result=await f.renderExpression(host,big);
  assert.equal(result.status,'OUTPUT_LIMIT');assert.ok(host.textContent.includes(big));
  host.textContent='$x^2$';assert.equal(await f.renderMath(host),true);assert.ok(host.querySelector('.katex'));
 }finally{dom.window.close();}
});
test('all 901 catalogue examples work with actual pinned worker KaTeX',async()=>{
 const {w,dom}=environment();try{
  for(const example of w.MoraMathCatalogue.examples){const result=await w.MoraMathWorker.submit([{latex:example.latex,displayMode:true}],{strict:true}).promise;assert.equal(result.status,'OK');}
 }finally{dom.window.close();}
});
test('macro definitions share one scope but never another; hostile options cannot enable trusted extensions',async()=>{
 const {w,dom}=environment();try{
  const result=await w.MoraMathWorker.submit([{latex:'\\gdef\\moraTest{A}\\moraTest',displayMode:false},{latex:'\\moraTest',displayMode:false}]).promise;
  assert.equal(result.status,'OK');assert.ok(!result.output[1].includes('katex-error'));
  const fresh=await w.MoraMathWorker.submit([{latex:'\\moraTest',displayMode:false}],{strict:true}).promise;assert.equal(fresh.status,'RENDER_FAILED');
  const attack=await w.MoraMathWorker.submit([{latex:'\\href{javascript:alert(1)}{click}',displayMode:false}],{trust:true,macros:{}}).promise;
  assert.equal(attack.status,'OK');assert.ok(!attack.output[0].includes('<a '));
 }finally{dom.window.close();}
});
test('superseded, removed and edited targets cannot receive stale math or warning notices',async()=>{
 const t=controlled();try{
  t.w.eval(read('js/safe_formatting.js'));const f=t.w.MoraFormatting,host=t.w.document.createElement('div');t.w.document.body.append(host);
  const first=f.renderExpression(host,'old');await Promise.resolve();t.workers[0].ready();host.textContent='new content';t.workers[0].finish();assert.equal((await first).status,'CANCELLED');assert.equal(host.textContent,'new content');
  const second=f.renderExpression(host,'removed');await Promise.resolve();const next=t.workers.at(-1);next.ready();host.remove();next.finish();assert.equal((await second).status,'CANCELLED');assert.equal(host.querySelector('.katex'),null);
 }finally{t.dom.window.close();}
});
test('repeated inline passes share pending work, preserve buttons and join adjacent text nodes',async()=>{
 const {w,f,dom}=environment();try{
  const host=w.document.createElement('section');w.document.body.append(host);host.append(w.document.createTextNode('Value $\\frac{'),w.document.createTextNode('a}{b}$ '));
  const button=w.document.createElement('button');button.textContent='Finish';let clicks=0;button.onclick=()=>clicks++;host.append(button);
  const first=f.renderMath(host),second=f.renderMath(host);button.click();await Promise.all([first,second]);assert.equal(clicks,1);assert.equal(host.querySelectorAll('.katex').length,1);assert.equal(host.querySelector('button'),button);
 }finally{dom.window.close();}
});
test('toolbar rejects late previews and keeps Insert disabled until current expression is ready',async()=>{
 const {w,author,dom}=environment();try{
  const host=w.document.createElement('div'),field=w.document.createElement('textarea');w.document.body.append(host,field);field.value='{"questions":[{"text":"here"}]}';
  const mounted=author.mount({host,textarea:field});const input=host.querySelector('textarea'),button=[...host.querySelectorAll('button')].find(b=>b.textContent==='Insert equation into JSON');
  input.value='\\frac{';input.dispatchEvent(new w.Event('input'));assert.equal(button.disabled,true);await new Promise(r=>setTimeout(r,350));assert.equal(button.disabled,true);
  input.value='y^2';input.dispatchEvent(new w.Event('input'));assert.equal(button.disabled,true);await waitFor(()=>!button.disabled);assert.ok(host.querySelector('.katex'));
  input.value='$x$';input.dispatchEvent(new w.Event('input'));await w.MoraFormatting.renderMath(host);
  await new Promise(r=>setTimeout(r,250));assert.equal(button.disabled,true);assert.equal(host.querySelector('[aria-label="Equation preview"] .katex'),null);
  mounted.close();assert.equal(host.children.length,0);
 }finally{dom.window.close();}
});
test('worker and dependencies are required version-matched offline shell assets',()=>{
 const sw=read('service-worker.js'),index=read('index.html');
 for(const file of ['math_protocol.js','math_worker_client.js','math_worker.js'])assert.ok(sw.includes("versionedAppAsset('/js/"+file+"')"));
 assert.ok(index.indexOf('/js/math_protocol.js')<index.indexOf('/js/math_worker_client.js'));assert.ok(index.indexOf('/js/math_worker_client.js')<index.indexOf('/js/safe_formatting.js'));
 assert.ok(!read('js/math_worker.js').includes('stall-probe'));assert.ok(!read('js/safe_formatting.js').includes('root.renderMathInElement('));
});
test('full V2 question construction renders typed and inline math after its detached tree is attached',async()=>{
 const {w,f,dom}=environment();try{
  w.eval(read('js/question_renderer.js').replace(/^export /gm,''));
  const host=w.document.createElement('main');w.document.body.append(host);
  const q={id:'synthetic',type:'mcq',body:[{type:'text',value:'Inline $x^2$'},{type:'math',latex:'y^2'}],
   options:[{label:'A',body:[{type:'text',value:'$z^2$'}]},{label:'B',body:[{type:'text',value:'B'}]}],answer:{mode:'single',value:'A'}};
  w.renderQuestion(host,q,{},{});await f.renderMath(host);await waitFor(()=>host.querySelectorAll('.katex').length===3);
  assert.equal(host.querySelectorAll('.katex').length,3);assert.equal(host.querySelectorAll('[data-mora-math-warning]').length,0);
 }finally{dom.window.close();}
});
test('large review pages feed the bounded queue gradually without dropping ordinary questions',async()=>{
 const {w,f,dom}=environment();try{
  const host=w.document.createElement('main');w.document.body.append(host);
  host.innerHTML=Array.from({length:100},()=>'<section class="mora-math-scope">$x^2$</section>').join('');
  assert.equal(await f.renderMath(host),true);assert.equal(host.querySelectorAll('.katex').length,100);assert.equal(host.querySelectorAll('.format-warning').length,0);
 }finally{dom.window.close();}
});
