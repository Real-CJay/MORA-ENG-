// Local-only rendering acceptance. Actual classic renderers, synthetic questions,
// inert mocked actions. No Auth, real progress, question banks or hosted calls.
const http=require('node:http');
const {execFileSync}=require('node:child_process');
const {harness,attack}=require('./metadata-security-fixture.cjs');
const original=execFileSync('git',['show','e313612:quiz_app.js'],{encoding:'utf8',maxBuffer:2000000});
const f=harness(),before=harness(original);
const pages={practice:'renderQuiz',review:'renderResults',exam:'renderExamQuiz',browse:'renderViewAll',papers:'renderPaperHome',directory:'renderDirectoryResults'};
function page(kind,old=false){
 const env=old?before:f,body=env.c[pages[kind]||pages.practice]();
 return `<!doctype html><meta charset="utf-8"><title>Synthetic metadata security check</title>
 <style>body{font:16px system-ui;background:#111827;color:#eef;padding:24px;max-width:950px;margin:auto}button,input{font:inherit;padding:8px;margin:6px}img{max-width:140px}a{color:#a5b4fc}.topic-card,.directory-row,.q-card{padding:15px;border:1px solid #64748b;margin:10px 0}#proof{padding:12px;border:1px solid #64748b;position:sticky;top:0;background:#111827}sup{color:#a5b4fc}.guest-auth-overlay{background:#1e293b;padding:15px;border:1px solid white}</style>
 <h1>Synthetic metadata security check</h1><p>${old?'Original vulnerable checkpoint':'Repaired local renderer'} · ${kind}. No real account or content is used.</p>
 <nav>${Object.keys(pages).map(k=>'<a href="/?screen='+k+'">'+k+'</a>').join(' · ')} · <a href="/?screen=practice&before=1">Original attack reproduction</a></nav>
 <p id="proof">Attack sentinel: pending</p><button id="inspect">Inspect attack result</button><button id="reset-demo">Open synthetic reset dialog</button>
 <script>window.__metadataSentinel=0;let calls=[];function proof(){document.getElementById('proof').textContent='Attack sentinel: '+window.__metadataSentinel+'; action calls: '+calls.length+(calls.length?' · last action '+calls.at(-1)[0]:'');}function record(...args){calls.push(args);document.getElementById('calls').textContent=JSON.stringify(calls.at(-1));proof();}
 const lpEscape=escapeHTML=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
 const actions=['startPaper','downloadForOffline','removeFromOffline','showViewAllConfirm','doResetProgress','openImgViewer','toggleDirectoryQuestion','askJanudaFromDirectory','toggleFlagUI','examSelectAnswer','selectAnswer','next','goHome','startQuiz','startViewAllQuiz'];for(const name of actions)window[name]=(...args)=>record(name,...args);
 </script><pre id="calls" style="white-space:pre-wrap;overflow-wrap:anywhere"></pre>
 <main>${body}</main>
 <section><h2>Offline unit action</h2>${env.c._offlineBtn('unit','synthetic',1)}<h2>Offline paper action</h2>${env.c._offlineBtn('paper','synthetic',attack)}</section>
 <script>${env.c.confirmResetProgress.toString()}
 document.getElementById('inspect').onclick=proof;
 document.getElementById('reset-demo').onclick=()=>confirmResetProgress('paper',${JSON.stringify(attack).replace(/</g,'\\u003c')},${JSON.stringify(attack).replace(/</g,'\\u003c')});
 window.addEventListener('load',proof);</script>`;
}
http.createServer((req,res)=>{
 const url=new URL(req.url,'http://127.0.0.1:4251');res.setHeader('Cache-Control','no-store');
 if(url.pathname==='/tiny.svg'){res.setHeader('Content-Type','image/svg+xml');res.end('<svg xmlns="http://www.w3.org/2000/svg" width="80" height="60"><rect width="80" height="60" fill="#6366f1"/><text x="10" y="35" fill="white">Sample</text></svg>');return;}
 if(url.pathname!=='/'){res.writeHead(404).end();return;}
 const screen=url.searchParams.get('screen')||'practice';if(!Object.hasOwn(pages,screen)){res.writeHead(404).end();return;}
 res.setHeader('Content-Type','text/html');res.end(page(screen,url.searchParams.get('before')==='1'));
}).listen(4251,'127.0.0.1',()=>console.log('Synthetic metadata fixture: http://127.0.0.1:4251 (no hosted requests)'));
