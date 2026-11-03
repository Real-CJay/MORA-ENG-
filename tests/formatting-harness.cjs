// Native browser acceptance: actual Studio and legacy renderers, synthetic data only.
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),curriculum=require('./curriculum-admin-harness.cjs'),{harness}=require('./metadata-security-fixture.cjs');
const assets=['/quiz_style.css','/vendor/katex/katex.min.css','/vendor/katex/katex.min.js','/vendor/katex/contrib/auto-render.min.js','/vendor/dompurify/purify.min.js',
 '/vendor/format-parser/entities.min.js','/js/math_protocol.js','/js/math_worker_client.js','/js/math_worker.js','/js/safe_formatting.js','/js/math_catalogue.js','/js/app_math_authoring.js','/js/content_schema.js','/js/question_runtime.js','/js/app_v2_responses.js','/js/app_v2_attempt.js',
 '/js/curriculum_registry.js','/js/curriculum_content_metadata.js','/js/app_curriculum_admin.js','/js/app_content_studio.js','/js/app_admin_tabs.js','/js/question_renderer.js'];
const scripts=assets.filter(x=>x.endsWith('.js')&&!x.endsWith('/math_worker.js')).slice(0,13).map(src=>'<script src="'+src+'?v=151"></script>').join('');
const style='<link rel="stylesheet" href="/vendor/katex/katex.min.css">';
const safeJSON=x=>JSON.stringify(x).replace(/</g,'\\u003c');
const pack={schemaVersion:2,subject:'math',bucket:'pastUnit',images:{},stimuli:{},questions:[{id:'__dev_synthetic_formatting_q',type:'mcq',unit:1,source:{order:1},
 body:[{type:'text',value:'Insert here: '},{type:'math',latex:'x^2',display:true}],options:[{label:'A',body:[{type:'text',value:'A'}]},{label:'B',body:[{type:'text',value:'B'}]}],answer:{mode:'single',value:'A'}}]};
require('../js/content_schema.js').validate(pack);
const saveButton='<button id="save-offline">Save synthetic demo offline</button><p id="offline-status" role="status"></p>';
const saveScript=`<script>document.getElementById('save-offline').onclick=async()=>{const status=document.getElementById('offline-status');try{const registration=await navigator.serviceWorker.register('/fixture-worker.js');const installing=registration.installing||registration.waiting;if(installing&&installing.state!=='activated')await new Promise((resolve,reject)=>{installing.addEventListener('statechange',()=>{if(installing.state==='activated')resolve();else if(installing.state==='redundant')reject(Error('install'));});});await navigator.serviceWorker.ready;status.textContent='Synthetic formatting demo ready offline.';}catch{status.textContent='Offline preparation failed.';}};</script>`;
function studio(){return curriculum.html().replace('</head>',style+scripts+'</head>').replace('<div id="host">',
 '<p><a href="/formatting-check">Open synthetic formatting/security demo</a> · <a href="/formatting-recovery">Open synthetic math recovery check</a></p>'+saveButton+'<button id="load-synthetic">Load synthetic JSON into the open editor</button><div id="host">')
 .replace('</body>',`<script>document.getElementById('load-synthetic').onclick=()=>{const field=[...document.querySelectorAll('textarea')].find(t=>t.name==='full_json')||[...document.querySelectorAll('textarea')].find(t=>t.placeholder.includes('schemaVersion'));if(field){field.value=${safeJSON(JSON.stringify(pack,null,2))};field.dispatchEvent(new Event('input',{bubbles:true}));const pos=field.value.indexOf('Insert here: ')+13;field.setSelectionRange(pos,pos);field.focus();}};</script>`+saveScript+'</body>');}
function demo(view){
 const f=harness(undefined,false),q=f.q;q.text='<p style="text-align:center"><strong>Rich text</strong> · x<sup>2</sup> · H<sub>2</sub>O</p><table style="border-collapse:collapse"><tr><th colspan="2">Synthetic values</th></tr><tr><td>A</td><td>B</td></tr></table>'+
  '$$\\begin{bmatrix}a&b\\\\c&d\\end{bmatrix}$$ and \\(x<y\\) <a href="java&#x73;cript:window.__formatAttack+=1">Unsafe link becomes text</a>';
 const names={practice:'renderQuiz',review:'renderResults',exam:'renderExamQuiz',browse:'renderViewAll',directory:'renderDirectoryResults',v2:null},body=view==='v2'?'':f.c[names[view]||names.practice]();
 const v2Pack=JSON.parse(JSON.stringify(pack));v2Pack.questions[0].body.push({type:'table',header:true,rows:[['Safe typed table'],['<b>Literal HTML</b> $\\frac{1}{2}$']]});
 const proof="document.getElementById('proof').textContent='Attack sentinel: '+window.__formatAttack+' · equations: '+content.querySelectorAll('.katex').length+' · table preserved: '+!!content.querySelector('table')+' · executable links: '+content.querySelectorAll('a[href^=\"javascript:\"]').length;";
 return '<!doctype html><meta charset="utf-8"><title>Safe formatting acceptance</title>'+style+scripts+
  '<style>body{font:17px system-ui;margin:24px auto;max-width:1000px;padding:16px}button{margin:5px;padding:10px}td,th{border:1px solid #94a3b8;padding:8px}#proof{position:sticky;top:0;background:white;padding:10px;border:1px solid #64748b;z-index:2}.q-card{padding:16px;border:1px solid #64748b}.format-warning{display:block;color:#92400e}</style>'+
  '<h1>Safe formatting acceptance</h1><p>Synthetic questions and mocked actions. No hosted backend or real progress.</p><p><a href="/">Open actual Studio fixture</a> · '+Object.keys(names).map(x=>'<a href="/formatting-check?view='+x+'">'+x+'</a>').join(' · ')+'</p>'+saveButton+
  '<p id="proof">Checking formatting…</p><main id="content">'+body+'</main>'+saveScript+`<script>window.__formatAttack=0;const content=document.getElementById('content');MoraFormatting.renderMath(content).then(()=>{ ${proof} });
  ${proof}
  window.openImgViewer=()=>{};window.toggleFlagUI=()=>{};window.toggleDirectoryQuestion=()=>{};window.askJanudaFromDirectory=()=>{};</script>`+
  (view==='v2'?`<script type="module">import {renderQuestion} from '/js/question_renderer.js';const content=document.getElementById('content'),pack=${safeJSON(v2Pack)};renderQuestion(content,pack.questions[0],pack,{locked:true});await MoraFormatting.renderMath(content);${proof}</script>`:'');
}
function recovery(){
 return '<!doctype html><meta charset="utf-8"><title>Synthetic math failure recovery</title>'+style+scripts+
  '<style>body{font:17px system-ui;max-width:960px;margin:24px auto;padding:16px}section,article{border:1px solid #94a3b8;margin:12px 0;padding:12px}.raw-source,#typed-bad{white-space:nowrap;overflow:auto;max-width:100%}button{padding:10px;margin:6px}.format-warning{display:block;color:#92400e}#recovery-proof{padding:12px;background:#eff6ff}</style>'+
  '<h1>Synthetic math failure recovery</h1><p>Real KaTeX and renderer code. Synthetic content only; no backend or progress saves.</p><p id="recovery-proof">Checking…</p>'+
  '<main id="legacy"><section class="mora-math-scope"><strong>Legacy question: formatting and actions stay usable</strong><p id="bad-source" class="raw-source"></p><button id="answer-test">Try answer action</button><span id="action-status">Actions: 0</span></section>'+
  '<section class="mora-math-scope">Following question: <span>\\(x^2\\)</span></section></main>'+
  '<article id="typed"><strong>V2 typed math failure</strong><div id="typed-bad"></div><p>Following V2 formula:</p><div id="typed-good"></div></article>'+
  '<button id="render-again">Rerender</button><button id="recover">Replace failed formulas</button>'+saveButton+saveScript+
  `<script type="module">import {renderBlock} from '/js/question_renderer.js';
  const source='{'.repeat(6000)+'x'+'}'.repeat(6000),legacy=document.getElementById('legacy'),typed=document.getElementById('typed'),bad=document.getElementById('bad-source'),typedBad=document.getElementById('typed-bad');
  bad.textContent='$'+source+'$';renderBlock({type:'math',latex:source},typedBad);renderBlock({type:'math',latex:'x^2'},document.getElementById('typed-good'));
  async function run(){await Promise.all([MoraFormatting.renderMath(legacy),MoraFormatting.renderMath(typed)]);document.getElementById('recovery-proof').textContent='Warnings: '+document.querySelectorAll('[data-mora-math-warning]').length+' · rendered equations: '+document.querySelectorAll('.katex').length;}
  let actions=0;document.getElementById('answer-test').onclick=()=>{document.getElementById('action-status').textContent='Actions: '+(++actions);};
  document.getElementById('render-again').onclick=run;document.getElementById('recover').onclick=()=>{bad.textContent='$y^2$';typedBad.replaceChildren();renderBlock({type:'math',latex:'y^2'},typedBad);run();};run();</script>`;
}
function workerCheck(){
 return '<!doctype html><meta charset="utf-8"><title>Background math acceptance</title>'+style+
  scripts.replace('/js/math_worker_client.js?v=151','/js/math_worker_client.js?v=151&test=stall')+
  '<style>body{font:17px system-ui;max-width:1000px;margin:24px auto;padding:16px}button{padding:10px;margin:6px}.format-warning{display:block;color:#92400e}#slow{max-width:100%;overflow:auto}#proof{white-space:pre-wrap;background:#eff6ff;padding:16px}</style>'+
  '<h1>Background math acceptance</h1><p>Synthetic questions, real worker client/KaTeX and V2 attempt engine. Test-only worker stall; no hosted services or real progress.</p>'+
  '<button id="run">Run integrated acceptance</button><button id="action">Try UI action</button><span id="counter">Actions: 0</span><p id="heartbeat"></p><pre id="proof">Ready</pre><div id="slow"></div><div id="following"></div><div id="stale"></div><div id="question"></div>'+saveButton+saveScript+
  `<script type="module">import {renderQuestion} from '/js/question_renderer.js';
  let generation=1,actions=0,ticks=0;const report=document.getElementById('proof'),slow=document.getElementById('slow'),following=document.getElementById('following'),stale=document.getElementById('stale');
  MoraMathWorker.configureOwner(()=>String(generation));setInterval(()=>{ticks++;document.getElementById('heartbeat').textContent='UI heartbeat: '+ticks;},25);
  document.getElementById('action').onclick=()=>{document.getElementById('counter').textContent='Actions: '+(++actions);};
  document.getElementById('run').onclick=async()=>{
   const button=document.getElementById('run');button.disabled=true;report.textContent='Running timeout and quiz acceptance…';
   const lines=[],before=ticks,start=performance.now();
   const stalled=MoraFormatting.renderExpression(slow,'synthetic-stall');following.textContent='Following question: $\\\\frac{a}{b}$';
   await MoraFormatting.renderMath(following);lines.push('Following equation rendered: '+!!following.querySelector('.katex'));
   const timeout=await stalled;lines.push('Stalled worker: '+timeout.status,'Heartbeat advances during work: '+(ticks-before),'Elapsed milliseconds: '+Math.round(performance.now()-start));
   const recovery=await MoraFormatting.renderExpression(slow,'x^2+y^2');lines.push('Worker recovery: '+recovery.status);
   const late=MoraFormatting.renderExpression(stale,'synthetic-late');generation++;stale.textContent='New account/route content';await late;
   lines.push('Stale result discarded: '+(stale.textContent==='New account/route content'));
   const pack=${safeJSON(pack)},q=pack.questions[0];let clock=100000,sessions=0,answers=0;
   const attempt=MoraV2Attempt.create({moduleKey:'synthetic',contentVersionId:'synthetic_version',ownerId:null,questions:[q],mode:'exam',now:()=>clock,
    saveAnswer:async(_module,_response,_assessment,meta)=>{answers++;return meta.operationId;},saveSession:async(_module,_version,_mode,_summary,_elapsed,meta)=>{sessions++;return meta.operationId;}});
   const target=document.getElementById('question');renderQuestion(target,q,pack,{onChange:value=>attempt.setAnswer(q.id,value)});
   await MoraFormatting.renderMath(target);attempt.setAnswer(q.id,'A');clock+=5000;attempt.pause();const paused=attempt.elapsed();clock+=5000;
   let locked=false;try{attempt.setAnswer(q.id,'B');}catch{locked=true;}
   lines.push('Pause freezes timer and locks answers: '+(paused===attempt.elapsed()&&locked));
   attempt.complete();await attempt.persist();await attempt.persist();lines.push('Finish while paused retains answer: '+(attempt.getAnswer(q.id)==='A'),'Exactly one synthetic session: '+(sessions===1&&answers===1));
   report.textContent=lines.join('\\n');button.disabled=false;
  };</script>`;
}
const fonts=fs.readdirSync(path.join(root,'vendor/katex/fonts')).filter(x=>x.endsWith('.woff2')).map(x=>'/vendor/katex/fonts/'+x);
const cacheURLs=['/','/math-worker-check','/formatting-check','/formatting-recovery',...['practice','review','exam','browse','directory','v2'].map(x=>'/formatting-check?view='+x),...assets,...assets.filter(x=>x.endsWith('.js')).map(x=>x+'?v=151'),'/js/math_worker_client.js?v=151&test=stall','/js/math_worker.js?v=151&test=stall',...fonts];
const fixtureRevision=require('node:crypto').createHash('sha256').update(fs.readFileSync(__filename)).update(Buffer.concat(assets.map(x=>fs.readFileSync(path.join(root,x))))).digest('hex').slice(0,12);
const worker=`const CACHE='synthetic-safe-formatting-v151-${fixtureRevision}';self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(${JSON.stringify(cacheURLs)})).then(()=>self.skipWaiting())));self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));self.addEventListener('fetch',event=>event.respondWith(fetch(event.request).catch(()=>caches.match(event.request))));`;
http.createServer((req,res)=>{try{
 const url=new URL(req.url,'http://127.0.0.1:4253');res.setHeader('Cache-Control','no-store');
 for(const header of JSON.parse(fs.readFileSync(path.join(root,'vercel.json'),'utf8')).headers.find(x=>x.source==='/(.*)').headers)res.setHeader(header.key,header.value);
 if(url.pathname==='/math-worker-check'){res.setHeader('Content-Type','text/html');res.end(workerCheck());return;}
 if(url.pathname==='/js/math_worker.js'&&url.searchParams.get('test')==='stall'){res.setHeader('Content-Type','text/javascript');res.end("importScripts('/js/math_worker.js?v=151');const actual=self.onmessage;self.onmessage=event=>{if(event.data.expressions?.[0]?.latex==='synthetic-stall'){for(;;){}}else if(event.data.expressions?.[0]?.latex==='synthetic-late')setTimeout(()=>actual(event),250);else actual(event);};");return;}
 if(url.pathname==='/'){res.setHeader('Content-Type','text/html');res.end(studio());return;}
 if(url.pathname==='/formatting-check'){res.setHeader('Content-Type','text/html');res.end(demo(url.searchParams.get('view')));return;}
 if(url.pathname==='/formatting-recovery'){res.setHeader('Content-Type','text/html');res.end(recovery());return;}
 if(url.pathname==='/fixture-worker.js'){res.setHeader('Content-Type','text/javascript');res.end(worker);return;}
 const pathname=decodeURIComponent(url.pathname),file=path.resolve(root,'.'+pathname);
 if(!file.startsWith(root+path.sep)||!assets.includes(pathname)&&!fonts.includes(pathname)){res.writeHead(404).end();return;}
 res.setHeader('Content-Type',pathname.endsWith('.js')?'text/javascript':pathname.endsWith('.css')?'text/css':'font/woff2');res.end(fs.readFileSync(file));
 }catch{res.writeHead(500).end('Synthetic fixture failed');}
}).listen(4253,'127.0.0.1',()=>console.log('Synthetic formatting/Studio: http://127.0.0.1:4253 (no hosted calls)'));
