// Local HTTP acceptance with actual handlers, synthetic Auth/storage/keys only.
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),{randomUUID}=require('node:crypto');
const root=path.resolve(__dirname,'..'),origin='http://127.0.0.1:4257';
async function probe(name){
 const {createHandler:upload,UploadError,sha256}=await import('../supabase/functions/content-upload/core.mjs');
 const {createHandler:grade,checkGradingRate}=await import('../supabase/functions/offline-grade/core.mjs');
 const bytes=new TextEncoder().encode('Synthetic private preview'),digest=await sha256(bytes);let revoked=false,saved=0,resolved=0;
 if(['allowed-preview','revoked-preview'].includes(name)){
  const handler=upload({origins:[origin],authenticate:async()=>{if(revoked)throw new UploadError('ADMIN_MFA_REQUIRED',403);return 'admin';},
   manage:async(_actor,action)=>action==='slot'?{draftId:'draft',bytes:bytes.length,sha256:digest,mime:'text/plain'}:{state:'validated'},
   storage:{read:async()=>{if(name==='revoked-preview')revoked=true;return bytes;}}});
  const response=await handler(new Request(origin+'/upload',{method:'POST',headers:{Authorization:'Bearer synthetic','Content-Type':'application/json',Origin:origin},body:'{"action":"preview","payload":{"uploadId":"synthetic"}}'}));
  const text=await response.text();return {status:response.status,returnedPrivateBytes:text==='Synthetic private preview',passed:name==='allowed-preview'?response.status===200&&text==='Synthetic private preview':response.status===403&&text!=='Synthetic private preview'};
 }
 if(name==='wildcard-cors'){
  const {createHandler}=await import('../supabase/functions/content-delivery/core.mjs');
  const handler=createHandler({origins:['*'],resolve:async()=>{resolved++;return {};},storage:{}});
  const response=await handler(new Request(origin+'/delivery?action=list&placementId=place&bucket=pastUnit',{headers:{Origin:'https://evil.invalid'}}));
  return {status:response.status,resolved,passed:response.status===403&&resolved===0};
 }
 const owner=randomUUID(),version='bundled_'+'a'.repeat(64),operation={userId:owner,operationId:randomUUID(),type:'regrade_attempt',occurredAt:new Date().toISOString(),
  payload:{kind:'legacy',moduleKey:'synthetic',mode:'pastpaper',sessionId:randomUUID(),timeTaken:0,answers:[{questionId:'q',versionId:version,value:'B'}]}};
 const question={id:'q',type:'mcq',body:[],options:[{label:'A'},{label:'B'}],answer:{mode:'single',value:'A'}};
 const handler=grade({origins:[origin],authenticate:async()=>owner,limit:async()=>checkGradingRate(name==='malformed-rate'?{}:{limited:false,resetAt:Date.now()+60000}),
  resolve:async()=>{resolved++;return [{versionId:version,question}];},save:async(_actor,_operation,summary)=>{saved++;return summary;}});
 const body=name==='duplicate-json'?'{"operation":{},"operation":{}}':JSON.stringify({operation,...(name==='forged-keys'?{keys:[question]}:{})});
 const response=await handler(new Request(origin+'/grade',{method:'POST',headers:{Authorization:'Bearer synthetic','Content-Type':'application/json',Origin:origin},body}));
 const data=await response.json();return {status:response.status,resolved,saved,...(response.ok?{score:data.automaticCorrect,total:data.automaticTotal}:{}),
  passed:name==='valid-grade'?response.status===200&&data.automaticCorrect===0&&data.automaticTotal===1&&saved===1:
   response.status===(name==='malformed-rate'?503:400)&&saved===0&&resolved===0};
}
const html=`<!doctype html><meta charset="utf-8"><title>Security boundary acceptance</title>
 <style>body{font:17px system-ui;max-width:1000px;margin:32px auto;padding:16px}button{padding:12px}pre{white-space:pre-wrap;background:#eff6ff;padding:20px}</style>
 <h1>Security boundary acceptance</h1><p>Actual local upload, grading and delivery handlers. Synthetic authentication/storage/grading keys. No hosted writes, real accounts or academic content.</p>
 <button id="run">Run all security probes</button><pre id="proof">Ready</pre>
 <script>document.getElementById('run').onclick=async()=>{const button=document.getElementById('run'),proof=document.getElementById('proof');button.disabled=true;proof.textContent='Running…';
 const rows=[];try{for(const name of ['allowed-preview','revoked-preview','malformed-rate','duplicate-json','forged-keys','valid-grade','wildcard-cors']){const response=await fetch('/probe/'+name,{method:'POST'});rows.push({name,...await response.json()});}
 proof.textContent=rows.map(r=>(r.passed?'PASS':'FAIL')+' '+r.name+' · HTTP '+r.status+(r.score!==undefined?' · server score '+r.score+'/'+r.total:'')).join('\\n')+'\\n\\n'+rows.filter(r=>r.passed).length+'/'+rows.length+' probes passed.';
 }catch{proof.textContent='Probe transport failed.';}finally{button.disabled=false;}};</script>`;
http.createServer(async(req,res)=>{try{
 for(const header of JSON.parse(fs.readFileSync(path.join(root,'vercel.json'),'utf8')).headers.find(x=>x.source==='/(.*)').headers)res.setHeader(header.key,header.value);
 res.setHeader('Cache-Control','no-store');
 const url=new URL(req.url,origin);if(url.pathname==='/'&&req.method==='GET'){res.setHeader('Content-Type','text/html');res.end(html);return;}
 const name=url.pathname.slice('/probe/'.length);
 if(req.method==='POST'&&url.pathname.startsWith('/probe/')&&['allowed-preview','revoked-preview','malformed-rate','duplicate-json','forged-keys','valid-grade','wildcard-cors'].includes(name)){
  res.setHeader('Content-Type','application/json');res.end(JSON.stringify(await probe(name)));return;
 }
 res.writeHead(404).end();
 }catch{res.writeHead(500,{'Content-Type':'application/json'}).end('{"error":"SYNTHETIC_PROBE_FAILED"}');}
}).listen(4257,'127.0.0.1',()=>console.log('Synthetic security acceptance: '+origin+' (no hosted writes)'));
