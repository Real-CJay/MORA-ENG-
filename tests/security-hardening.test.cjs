const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {randomUUID}=require('node:crypto'),{PGlite}=require('@electric-sql/pglite');
const {createHandler}=require('../api/guest-analytics.js');
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const auth=read('auth.js');
const section=(a,b)=>auth.slice(auth.indexOf(a),auth.indexOf(b,auth.indexOf(a)+a.length));
const escape=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const payload=()=>({operationId:randomUUID(),guestId:'guest_synthetic',subject:'math',appMode:'pastpaper',
 score:1,total:2,timeTaken:5,countdownLimit:60,completedAt:new Date().toISOString()});
async function database(){
 const db=new PGlite();await db.exec(`create role anon;create role authenticated;create role service_role;create schema auth;
 create table auth.users(id uuid primary key);create function auth.uid() returns uuid language sql stable as $$
 select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;grant usage on schema auth to anon,authenticated,service_role;
 create table public.answer_history(user_id uuid,subject text,question_id text,selected int,correct boolean,answered_at timestamptz,primary key(user_id,subject,question_id));
 create table public.question_performance(user_id uuid,subject text,question_id text,correct_count int,incorrect_count int,primary key(user_id,question_id));
 create table public.quiz_sessions(user_id uuid,subject text,app_mode text,score int,total int,time_taken int,countdown_limit int,completed_at timestamptz);`);
 await db.exec(read('supabase/migrations/20260905130344_progress_receipts_and_rate_limits.sql'));
 await db.exec(read('supabase/legacy/supabase_guest_analytics.sql'));
 await db.exec("insert into public.guest_quiz_sessions(guest_id,subject,app_mode,total,score,time_taken) values('old','math','pastpaper',-5,0,-10)");
 await db.exec(read('supabase/migrations/20261101071806_guest_analytics_intake.sql'));return db;
}
async function service(db,name,args){await db.exec('set role service_role');try{
 return (await db.query('select public.'+name+'('+args.map((_,i)=>'$'+(i+1)).join(',')+') result',args)).rows[0].result;
 }finally{await db.exec('reset role');}}
function transport(db){return async(url,opts)=>{
 const name=new URL(url).pathname.split('/').pop(),body=JSON.parse(opts.body);
 assert.equal(opts.headers.Authorization,'Bearer synthetic-service');
 try{
 const result=name==='consume_rate_limit'?await service(db,name,[body.bucket_key,body.window_ms,body.max_requests]):
  await service(db,name,[JSON.stringify(body.p_operation)]);
 return Response.json(result);
 }catch(e){return Response.json({message:e.message},{status:400});}
};}
async function send(handler,p,extras={}){
 let body;const headers={};const res={setHeader:(k,v)=>headers[k]=v,end:s=>body=JSON.parse(s)};
 await handler({method:'POST',headers:{'content-type':'application/json',host:'local.test',...extras.headers},body:p,
  socket:{remoteAddress:extras.ip||'192.0.2.1'},...extras,headers:{'content-type':'application/json',host:'local.test',...extras.headers}},res);
 return {status:res.statusCode,body,headers};
}
const env={SUPABASE_URL:'https://synthetic.invalid',SUPABASE_SERVICE_ROLE_KEY:'synthetic-service'};

test('guest intake closes direct writes, validates payloads, preserves history and deduplicates exact retries',async()=>{
 const db=await database();try{
  for(const role of ['anon','authenticated']){
   await db.exec('set role '+role);
   await assert.rejects(db.query("insert into public.guest_quiz_sessions(guest_id,subject,app_mode) values('bad','math','pastpaper')"),/permission denied/);
   await assert.rejects(db.query("update public.guest_quiz_sessions set total=1"),/permission denied/);
   await assert.rejects(db.query('select public.save_guest_analytics($1::jsonb)',[JSON.stringify(payload())]),/permission denied/);
   await assert.rejects(db.query('select * from mora_private.guest_analytics_receipts'),/permission denied/);
   await db.exec('reset role');
  }
  const handler=createHandler({env,fetchFn:transport(db)}),p=payload();
  assert.equal((await send(handler,p)).status,200);assert.equal((await send(handler,p)).body.duplicate,true);
  assert.equal((await send(handler,{...p,score:0})).status,409);
  for(const bad of [{...payload(),total:-5},{...payload(),score:3},{...payload(),subject:'X'.repeat(102)},
    {...payload(),user_id:randomUUID()},{...payload(),timeTaken:-1},{...payload(),appMode:'invented'},
    {...payload(),completedAt:'infinity'},{...payload(),completedAt:new Date(Date.now()+600000).toISOString()}]){
   assert.equal((await send(handler,bad)).status,400);
   await assert.rejects(service(db,'save_guest_analytics',[JSON.stringify(bad)]));
  }
  assert.equal((await db.query('select count(*)::int n from public.guest_quiz_sessions')).rows[0].n,2);
  assert.equal((await db.query("select total from public.guest_quiz_sessions where guest_id='old'")).rows[0].total,-5);
  assert.equal((await db.query('select count(*)::int n from mora_private.guest_analytics_receipts')).rows[0].n,1);
 }finally{await db.close();}
});

test('durable IP/global limits cannot be evaded by changing guest IDs or local forwarded headers',async()=>{
 const db=await database();try{
  const handler=createHandler({env:{...env,GUEST_ANALYTICS_IP_LIMIT:'2'},fetchFn:transport(db)});
  assert.equal((await send(handler,payload(),{headers:{'x-forwarded-for':'198.51.100.1'}})).status,200);
  assert.equal((await send(handler,{...payload(),guestId:'guest_changed'},{headers:{'x-forwarded-for':'198.51.100.2'}})).status,200);
  const denied=await send(handler,payload());assert.equal(denied.status,429);assert.ok(Number(denied.headers['Retry-After'])>0);
  await db.exec('truncate mora_private.rate_limits');
  const global=createHandler({env:{...env,GUEST_ANALYTICS_GLOBAL_HOURLY_LIMIT:'1'},fetchFn:transport(db)});
  assert.equal((await send(global,payload(),{ip:'192.0.2.2'})).status,200);
  assert.equal((await send(global,payload(),{ip:'192.0.2.3'})).status,429);
  const production=createHandler({env:{...env,VERCEL:'1'},fetchFn:transport(db)});
  assert.equal((await send(production,payload())).status,503,'missing trusted platform IP fails closed');
 }finally{await db.close();}
});

test('intake rejects cross-origin/simple/oversized requests and hides backend failures',async()=>{
 const handler=createHandler({env,fetchFn:async()=>{throw Error('private-secret');}});
 assert.equal((await send(handler,payload(),{method:'GET'})).status,405);
 assert.equal((await send(handler,payload(),{headers:{'content-type':'text/plain'}})).status,415);
 assert.equal((await send(handler,payload(),{headers:{origin:'https://evil.invalid'}})).status,403);
 assert.equal((await send(handler,'x'.repeat(4097))).status,413);
 const failed=await send(handler,payload());assert.equal(failed.status,503);assert.ok(!JSON.stringify(failed).includes('private-secret'));
});

test('guest intake omits Authorization Bearer when SUPABASE_SERVICE_ROLE_KEY is an sb_secret_ key',async()=>{
 const secretKey='sb_secret_synthetic_guest_key',seen=[];
 const handler=createHandler({
  env:{SUPABASE_URL:'https://synthetic.invalid',SUPABASE_SERVICE_ROLE_KEY:secretKey},
  fetchFn:async(url,opts)=>{
   const name=new URL(url).pathname.split('/').pop(),body=JSON.parse(opts.body);
   seen.push({name,headers:opts.headers});
   if(name==='consume_rate_limit')return Response.json({limited:false,resetAt:Date.now()+60000});
   return Response.json({operationId:body.p_operation.operationId});
  }
 });
 const p=payload(),res=await send(handler,p);
 assert.equal(res.status,200);
 assert.equal(seen.length,3);
 for(const call of seen){
  assert.equal(call.headers.apikey,secretKey);
  assert.equal('Authorization' in call.headers,false);
 }
});

test('guest client only acknowledges the same receipt, backs off on limits and never falls back to direct inserts',async()=>{
 const p=payload(),session={local_id:p.operationId,guest_id:p.guestId,subject:p.subject,app_mode:p.appMode,
  score:p.score,total:p.total,time_taken:p.timeTaken,countdown_limit:p.countdownLimit,completed_at:p.completedAt};
 let calls=0,response;
 const c={Date,AbortSignal,fetch:async(url,opts)=>{calls++;assert.equal(url,'/api/guest-analytics');
  assert.equal(JSON.parse(opts.body).operationId,p.operationId);return response;}};vm.createContext(c);
 vm.runInContext(section('let _guestAnalyticsRetryAt=', 'async function dbSyncGuestAnalytics('),c);
 response=Response.json({operationId:randomUUID()});assert.equal(await c.dbSaveGuestAnalyticsSession(session),false);
 response=Response.json({operationId:p.operationId});assert.equal(await c.dbSaveGuestAnalyticsSession(session),true);
 response=Response.json({error:'RATE_LIMITED'},{status:429,headers:{'Retry-After':'60'}});
 assert.equal(await c.dbSaveGuestAnalyticsSession(session),false);const before=calls;
 assert.equal(await c.dbSaveGuestAnalyticsSession(session),false);assert.equal(calls,before);
 assert.ok(!section('let _guestAnalyticsRetryAt=','async function dbSyncGuestAnalytics(').includes('.insert('));
});

test('late avatar uploads cannot change another account, including a return to the original identity',async()=>{
 for(const returnToA of [false,true]){
 let owner='A',generation=1,release;const writes=[];
 const c={getUserId:()=>owner,isLoggedIn:()=>true,get authGeneration(){return generation;},alert(){},Date,
  updateProfileSetting:async p=>writes.push({owner,p}),_sb:{storage:{from:()=>({
   upload:()=>new Promise(r=>release=r),getPublicUrl:p=>({data:{publicUrl:'https://synthetic.invalid/'+p}})})}}};
 vm.createContext(c);vm.runInContext(section('async function uploadProfileAvatar(','function lpComputeStreaks('),c);
 const pending=c.uploadProfileAvatar({files:[{name:'avatar.png',size:1,type:'image/png'}]});
 owner='B';generation++;if(returnToA){owner='A';generation++;}release({error:null});await pending;assert.equal(writes.length,0);
 }
});

test('weak-area labels remain inert data and delegated clicks retain their exact text',async()=>{
 let listener,asked;const label="'); auditExecuted=true; //";
 const c={document:{addEventListener:(type,fn)=>listener=fn},isGuest:()=>false,renderAreaTable:()=>'',lpEscape:escape,
  dbLoadLearningSnapshot:async()=>({weak:{weakSubjects:[],weakSections:[],weakSubsections:[],
   weakQuestions:[{unitLabel:label,text:'Synthetic',accuracy:0,incorrect:1,attempts:1}]}})};
 vm.createContext(c);vm.runInContext(section('async function renderWeakAreasPage(','function practiceWeakArea('),c);
 c.askJanudaAbout=value=>asked=value;const html=await c.renderWeakAreasPage();
 assert.ok(html.includes('data-ask-januda-area="&#39;'));assert.ok(!html.includes('onclick="askJanudaAbout'));
 listener({target:{closest:()=>({getAttribute:()=>label})}});assert.equal(asked,label);assert.equal(c.auditExecuted,undefined);
});

test('browser policy and vendor hashes agree across document, worker and PDF loader',()=>{
 const config=JSON.parse(read('vercel.json')),headers=Object.fromEntries(config.headers.find(r=>r.source==='/(.*)').headers.map(h=>[h.key,h.value]));
 assert.equal(headers['X-Frame-Options'],'DENY');assert.equal(headers['X-Content-Type-Options'],'nosniff');
 assert.match(headers['Content-Security-Policy'],/frame-ancestors 'none'/);assert.match(headers['Content-Security-Policy'],/object-src 'none'/);
 assert.ok(!headers['Content-Security-Policy'].includes("'unsafe-eval'"));
 const html=read('index.html'),worker=read('service-worker.js'),studio=read('js/app_content_studio.js');
 const hash=html.match(/supabase-js@2\.115\.0\/dist\/umd\/supabase\.js" integrity="([^"]+)"/)[1];assert.ok(worker.includes(hash));assert.ok(html.includes('crossorigin="anonymous"'));
 for(const value of [...studio.matchAll(/(?:script.integrity=|integrity:)'(sha384-[^']+)'/g)].map(m=>m[1]))assert.ok(worker.includes(value));
 assert.match(studio,/isEvalSupported:false/,'preserve the existing PDF.js security mitigation');
 const c={self:{addEventListener(){}},Request,URL};vm.createContext(c);vm.runInContext(worker,c);
 const sdk='/vendor/supabase-js@2.115.0/dist/umd/supabase.js';
 assert.equal('sha384-'+require('node:crypto').createHash('sha384').update(read(sdk.slice(1))).digest('base64'),hash);
 const request=c.verifiedVendorRequest('https://mora.invalid'+sdk);
 assert.equal(request.integrity,hash);assert.equal(request.credentials,'omit');
});
