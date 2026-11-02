// Native browser acceptance: actual Studio and legacy renderers, synthetic data only.
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),curriculum=require('./curriculum-admin-harness.cjs'),{harness}=require('./metadata-security-fixture.cjs');
const assets=['/quiz_style.css','/vendor/katex/katex.min.css','/vendor/katex/katex.min.js','/vendor/katex/contrib/auto-render.min.js','/vendor/dompurify/purify.min.js',
 '/vendor/format-parser/entities.min.js','/js/safe_formatting.js','/js/math_catalogue.js','/js/app_math_authoring.js','/js/content_schema.js','/js/question_runtime.js',
 '/js/curriculum_registry.js','/js/curriculum_content_metadata.js','/js/app_curriculum_admin.js','/js/app_content_studio.js','/js/app_admin_tabs.js','/js/question_renderer.js'];
const scripts=assets.filter(x=>x.endsWith('.js')).slice(0,9).map(src=>'<script src="'+src+'"></script>').join('');
const style='<link rel="stylesheet" href="/vendor/katex/katex.min.css">';
const safeJSON=x=>JSON.stringify(x).replace(/</g,'\\u003c');
const pack={schemaVersion:2,subject:'math',bucket:'pastUnit',images:{},stimuli:{},questions:[{id:'__dev_synthetic_formatting_q',type:'mcq',unit:1,source:{order:1},
 body:[{type:'text',value:'Insert here: '},{type:'math',latex:'x^2',display:true}],options:[{label:'A',body:[{type:'text',value:'A'}]},{label:'B',body:[{type:'text',value:'B'}]}],answer:{mode:'single',value:'A'}}]};
require('../js/content_schema.js').validate(pack);
const saveButton='<button id="save-offline">Save synthetic demo offline</button><p id="offline-status" role="status"></p>';
const saveScript=`<script>document.getElementById('save-offline').onclick=async()=>{const status=document.getElementById('offline-status');try{await navigator.serviceWorker.register('/fixture-worker.js');await navigator.serviceWorker.ready;status.textContent='Synthetic formatting demo ready offline.';}catch{status.textContent='Offline preparation failed.';}};</script>`;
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
  '<p id="proof">Checking formatting…</p><main id="content">'+body+'</main>'+saveScript+`<script>window.__formatAttack=0;const content=document.getElementById('content');MoraFormatting.renderMath(content);
  ${proof}
  window.openImgViewer=()=>{};window.toggleFlagUI=()=>{};window.toggleDirectoryQuestion=()=>{};window.askJanudaFromDirectory=()=>{};</script>`+
  (view==='v2'?`<script type="module">import {renderQuestion} from '/js/question_renderer.js';const content=document.getElementById('content'),pack=${safeJSON(v2Pack)};renderQuestion(content,pack.questions[0],pack,{locked:true});${proof}</script>`:'');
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
  function run(){MoraFormatting.renderMath(legacy);MoraFormatting.renderMath(typed);document.getElementById('recovery-proof').textContent='Warnings: '+document.querySelectorAll('[data-mora-math-warning]').length+' · rendered equations: '+document.querySelectorAll('.katex').length;}
  let actions=0;document.getElementById('answer-test').onclick=()=>{document.getElementById('action-status').textContent='Actions: '+(++actions);};
  document.getElementById('render-again').onclick=run;document.getElementById('recover').onclick=()=>{bad.textContent='$y^2$';typedBad.replaceChildren();renderBlock({type:'math',latex:'y^2'},typedBad);run();};run();</script>`;
}
const fonts=fs.readdirSync(path.join(root,'vendor/katex/fonts')).filter(x=>x.endsWith('.woff2')).map(x=>'/vendor/katex/fonts/'+x);
const cacheURLs=['/','/formatting-check','/formatting-recovery',...['practice','review','exam','browse','directory','v2'].map(x=>'/formatting-check?view='+x),...assets,...fonts];
const worker=`const CACHE='synthetic-safe-formatting-v150';self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(${JSON.stringify(cacheURLs)})).then(()=>self.skipWaiting())));self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));self.addEventListener('fetch',event=>event.respondWith(fetch(event.request).catch(()=>caches.match(event.request))));`;
http.createServer((req,res)=>{try{
 const url=new URL(req.url,'http://127.0.0.1:4253');res.setHeader('Cache-Control','no-store');
 if(url.pathname==='/'){res.setHeader('Content-Type','text/html');res.end(studio());return;}
 if(url.pathname==='/formatting-check'){res.setHeader('Content-Type','text/html');res.end(demo(url.searchParams.get('view')));return;}
 if(url.pathname==='/formatting-recovery'){res.setHeader('Content-Type','text/html');res.end(recovery());return;}
 if(url.pathname==='/fixture-worker.js'){res.setHeader('Content-Type','text/javascript');res.end(worker);return;}
 const pathname=decodeURIComponent(url.pathname),file=path.resolve(root,'.'+pathname);
 if(!file.startsWith(root+path.sep)||!assets.includes(pathname)&&!fonts.includes(pathname)){res.writeHead(404).end();return;}
 res.setHeader('Content-Type',pathname.endsWith('.js')?'text/javascript':pathname.endsWith('.css')?'text/css':'font/woff2');res.end(fs.readFileSync(file));
 }catch{res.writeHead(500).end('Synthetic fixture failed');}
}).listen(4253,'127.0.0.1',()=>console.log('Synthetic formatting/Studio: http://127.0.0.1:4253 (no hosted calls)'));
