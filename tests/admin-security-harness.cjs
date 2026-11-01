// Native-browser acceptance against isolated SQL and synthetic Auth. No hosted calls.
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const {database}=require('./admin-security-fixture.cjs');
const root=path.resolve(__dirname,'..');
(async()=>{
 const f=await database(),{db,admin,student}=f;
 await f.verified();await f.enable();
 const html=`<!doctype html><meta charset="utf-8"><title>Synthetic admin MFA acceptance</title>
 <style>body{font:17px system-ui;max-width:920px;margin:30px auto;padding:20px;background:#111827;color:#eef}button,input{font:inherit;margin:6px;padding:10px}button:disabled{opacity:.45}img{display:block;background:white}code{overflow-wrap:anywhere}p{line-height:1.5}</style>
 <h1>Synthetic admin MFA acceptance</h1><p>No live account, seed or backend is used.</p>
 <div><button id="role-admin">Admin A</button><button id="role-student">Student B</button><button id="expire">Expire session</button><button id="network">Toggle policy outage</button><button id="defer">Defer next verification</button><button id="finish">Release deferred verification</button></div>
 <button id="inspect">Inspect fixture proof</button><p id="proof" role="status"></p><main id="app"></main><script src="/fixture.js"></script>
 <script src="/js/app_admin_security.js"></script><script src="/js/app_admin_tabs.js"></script>
 <script>draw();</script>`;
 const js=`let uid=${JSON.stringify(admin)},authGeneration=1,level='aal1',expiry=Date.now()/1000+3600,outage=false,defer=false,release,verified=false,adoptions=0,isolatedWrites=0;
 const adminId=${JSON.stringify(admin)},studentId=${JSON.stringify(student)},factorId=${JSON.stringify(f.factor)};
 const SUPABASE_URL='https://synthetic.invalid',SUPABASE_ANON='synthetic-public';
 function getUserId(){return uid;}function isAdmin(){return uid===adminId;}
 const session=()=>({user:{id:uid},expires_at:expiry,access_token:'synthetic-access',refresh_token:'synthetic-refresh'});
 function runAuthMutation(work){return navigator.locks.request('mora-account-mutation',work);}
 function proof(){document.querySelector('#proof').textContent='Account '+(uid===adminId?'admin':'student')+'; session adoptions='+adoptions+'; isolated clients='+isolatedWrites+'; setup key in local storage='+Object.keys(localStorage).some(k=>String(localStorage.getItem(k)).includes('JBSWY3DPEHPK3PXP'));}
 const _sb={auth:{getSession:async()=>({data:{session:session()}}),setSession:async()=>{adoptions++;level='aal2';proof();return {data:{session:session()}};},
 mfa:{listFactors:async()=>({data:{all:verified?[{id:factorId,factor_type:'totp',status:'verified',friendly_name:'Synthetic authenticator'}]:pending?[{id:factorId,factor_type:'totp',status:'unverified'}]:[]}})}},
 rpc:()=>({abortSignal:async signal=>{if(outage)return {error:{message:'Synthetic outage'}};const r=await fetch('/policy',{method:'POST',signal,headers:{'content-type':'application/json'},body:JSON.stringify({uid,level})});return {data:await r.json()};}})};
 let pending=false;
 const supabase={createClient:(url,key,options)=>{
 if(options.auth.persistSession!==false||options.auth.autoRefreshToken!==false||options.auth.detectSessionInUrl!==false)throw Error('MFA client must be isolated');
 isolatedWrites++;
 const captured=uid;
 return {auth:{setSession:async()=>({data:{session:session()}}),mfa:{
 enroll:async()=>{pending=true;return {data:{id:factorId,totp:{secret:'JBSWY3DPEHPK3PXP',qr_code:'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100"%3E%3Crect width="100" height="100" fill="gray"/%3E%3C/svg%3E'}}};},
 unenroll:async()=>{pending=false;return {data:{id:factorId}};},
 challengeAndVerify:async({code})=>{if(defer){await new Promise(r=>release=r);defer=false;}if(code!=='123456')return {error:{message:'Synthetic invalid code'}};verified=true;pending=false;return {data:{access_token:'verified-access',refresh_token:'verified-refresh',user:{id:captured}}};}
 }}};}};
 function renderAdminStatistics(){return Promise.resolve('<p id="stats">Synthetic statistics unlocked</p>');}
 function renderAdminSettings(){return 'Synthetic settings';}
 function draw(){MoraAdminTabs.close();document.querySelector('#app').innerHTML=MoraAdminTabs.render();MoraAdminTabs.mount();}
 function account(id){uid=id;level='aal1';expiry=Date.now()/1000+3600;authGeneration++;MoraAdminSecurity.reset();draw();proof();}
 document.querySelector('#role-admin').onclick=()=>account(adminId);document.querySelector('#role-student').onclick=()=>account(studentId);
 document.querySelector('#expire').onclick=()=>{expiry=Date.now()/1000-1;MoraAdminSecurity.refresh();};
 document.querySelector('#network').onclick=()=>{outage=!outage;MoraAdminSecurity.refresh();};
 document.querySelector('#defer').onclick=()=>{defer=true;document.querySelector('#proof').textContent='Next verification deferred';};
 document.querySelector('#finish').onclick=()=>{release?.();document.querySelector('#proof').textContent='Deferred response released; adoptions='+adoptions;};
 document.querySelector('#inspect').onclick=proof;`;
 const server=http.createServer(async(req,res)=>{
  try{
   if(req.url==='/policy'&&req.method==='POST'){
    let body='';for await(const c of req)body+=c;const p=JSON.parse(body);
    if(![admin,student].includes(p.uid)||!['aal1','aal2'].includes(p.level)){res.writeHead(400).end();return;}
    await f.role('authenticated',f.claims(p.uid,{aal:p.level}));
    const result=(await db.query('select public.admin_security_status() result')).rows[0].result;
    await db.exec('reset role');res.setHeader('Content-Type','application/json');res.end(JSON.stringify(result));return;
   }
   res.setHeader('Cache-Control','no-store');
   if(req.url==='/'){res.setHeader('Content-Type','text/html');res.end(html);return;}
   if(req.url==='/fixture.js'){res.setHeader('Content-Type','text/javascript');res.end(js);return;}
   if(['/js/app_admin_security.js','/js/app_admin_tabs.js'].includes(req.url)){res.setHeader('Content-Type','text/javascript');res.end(fs.readFileSync(path.join(root,req.url.slice(1))));return;}
   res.writeHead(404).end();
  }catch(_){res.writeHead(500).end('Synthetic fixture failed');}
 });
 server.listen(4250,'127.0.0.1',()=>console.log('Synthetic MFA fixture: http://127.0.0.1:4250 (no hosted requests)'));
 process.on('SIGINT',()=>server.close(()=>db.close().then(()=>process.exit(0))));
})();
