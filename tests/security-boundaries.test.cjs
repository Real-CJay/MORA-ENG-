const {test}=require('node:test'),assert=require('node:assert/strict'),{randomUUID}=require('node:crypto'),path=require('node:path');
const request=(action,payload={})=>new Request('https://synthetic.invalid/upload',{method:'POST',headers:{Authorization:'Bearer synthetic','Content-Type':'application/json'},body:JSON.stringify({action,payload})});
test('revocation during a private read withholds bytes and prevents completion commits',async()=>{
 const {createHandler,UploadError,sha256}=await import('../supabase/functions/content-upload/core.mjs');
 for(const action of ['preview','complete']){
  let revoked=false,commits=0;const bytes=new TextEncoder().encode('synthetic private bytes'),digest=await sha256(bytes);
  const handler=createHandler({origins:[],authenticate:async()=>{if(revoked)throw new UploadError('ADMIN_MFA_REQUIRED',403);return 'admin';},
   manage:async(_actor,operation)=>{if(operation==='stored')commits++;return operation==='slot'?{draftId:'draft',mime:'text/plain',sha256:digest,bytes:bytes.length}:{state:'validated'};},
   storage:{read:async()=>{revoked=true;return bytes;}}});
  const response=await handler(request(action,{uploadId:'slot'}));assert.equal(response.status,403);assert.deepEqual(await response.json(),{error:'ADMIN_MFA_REQUIRED'});assert.equal(commits,0);
 }
});
test('expired access while reading control input cannot reach a privileged operation',async()=>{
 const {createHandler,UploadError}=await import('../supabase/functions/content-upload/core.mjs');let revoked=false,calls=0;
 const handler=createHandler({origins:[],authenticate:async()=>{if(revoked)throw new UploadError('SIGN_IN_REQUIRED',401);return 'admin';},manage:async()=>{calls++;return {};},storage:{}});
 const stream=new ReadableStream({pull(c){revoked=true;c.enqueue(new TextEncoder().encode('{"action":"begin","payload":{}}'));c.close();}});
 const response=await handler(new Request('https://synthetic.invalid/upload',{method:'POST',headers:{Authorization:'Bearer synthetic','Content-Type':'application/json'},body:stream,duplex:'half'}));
 assert.equal(response.status,401);assert.equal(calls,0);
});
test('changed identity and revocation after metadata reads withhold private results and upload tickets',async()=>{
 const {createHandler,UploadError}=await import('../supabase/functions/content-upload/core.mjs');
 for(const action of ['listDrafts','reserve']){
  let revoked=false,tickets=0;const handler=createHandler({origins:[],authenticate:async()=>{if(revoked)throw new UploadError('SIGN_IN_REQUIRED',401);return 'admin';},
   manage:async()=>{revoked=true;return {state:'reserved'};},listDrafts:async()=>{revoked=true;return {drafts:['private']};},storage:{ticket:async()=>{tickets++;return {putUrl:'private'};}}});
  const response=await handler(request(action));assert.equal(response.status,401);assert.equal(tickets,0);assert.ok(!(await response.text()).includes('private'));
 }
 let calls=0,writes=0;const handler=createHandler({origins:[],authenticate:async()=>++calls===1?'admin-a':'admin-b',manage:async()=>{writes++;return {};},storage:{}});
 assert.equal((await handler(request('begin'))).status,401);assert.equal(writes,0);
});
test('revocation during the final preview permission read still withholds bytes',async()=>{
 const {createHandler,UploadError,sha256}=await import('../supabase/functions/content-upload/core.mjs');
 const bytes=new TextEncoder().encode('synthetic'),digest=await sha256(bytes);let revoked=false,slots=0;
 const handler=createHandler({origins:[],authenticate:async()=>{if(revoked)throw new UploadError('ADMIN_MFA_REQUIRED',403);return 'admin';},
  manage:async(_actor,action)=>{if(action==='slot'){if(++slots===2)revoked=true;return {draftId:'draft',bytes:bytes.length,sha256:digest,mime:'text/plain'};}return {state:'validated'};},
  storage:{read:async()=>bytes}});
 assert.equal((await handler(request('preview',{uploadId:'slot'}))).status,403);
});
test('revoked administrator cannot publish after slow object checks or finish further deletion batches',async()=>{
 const {createHandler,UploadError}=await import('../supabase/functions/content-upload/core.mjs');
 let revoked=false,published=0;const auth=async()=>{if(revoked)throw new UploadError('ADMIN_MFA_REQUIRED',403);return 'admin';};
 const handler=createHandler({origins:[],authenticate:auth,manage:async()=>({state:'validated',draftId:'draft',uploads:[{uploadId:'one'}]}),
  storage:{exists:async()=>{revoked=true;}},publish:async()=>{published++;return {};}});
 assert.equal((await handler(request('publish',{draftId:'draft',operationId:'op',expectedRevision:0}))).status,403);assert.equal(published,0);
 revoked=false;let removed=0,finished=0;
 const deleting=createHandler({origins:[],authenticate:auth,storage:{remove:async()=>{removed++;revoked=true;}},
  lifecycle:async(_actor,action)=>{if(action==='finishDelete')finished++;return {ready:true,draftId:'draft',uploads:Array.from({length:8},()=>({uploadId:randomUUID()}))};}});
 assert.equal((await deleting(request('deleteDraft',{draftId:'draft'}))).status,403);assert.ok(removed<=4);assert.equal(finished,0);
});
test('explicit origins reject wildcard/null/malformed settings without blocking free nonbrowser delivery',async()=>{
 const {configuredUploadOrigins}=await import('../supabase/functions/content-upload/core.mjs'),{configuredDeliveryOrigins,createHandler}=await import('../supabase/functions/content-delivery/core.mjs');
 const invalid='*,null,https://safe.invalid/path,https://u:p@safe.invalid,http://unsafe.invalid';
 assert.deepEqual(configuredUploadOrigins(invalid),[]);assert.deepEqual(configuredDeliveryOrigins(invalid,invalid),[]);
 assert.deepEqual(configuredUploadOrigins('https://safe.invalid,http://localhost:4173'),['https://safe.invalid','http://localhost:4173']);
 let reads=0;const handler=createHandler({origins:['*'],resolve:async()=>{reads++;return {};},storage:{}}),url='https://synthetic.invalid/delivery?action=list&placementId=place&bucket=pastUnit';
 assert.equal((await handler(new Request(url,{headers:{Origin:'https://evil.invalid'}}))).status,403);assert.equal(reads,0);
 const response=await handler(new Request(url));assert.equal(response.status,200);assert.equal(response.headers.get('X-Content-Type-Options'),'nosniff');
});
test('grading rejects malformed limiter receipts instead of silently admitting work',async()=>{
 const {checkGradingRate}=await import('../supabase/functions/offline-grade/core.mjs');
 for(const value of [null,{},[],{limited:false},{limited:0,resetAt:10},{limited:false,resetAt:'later'}])assert.throws(()=>checkGradingRate(value),/GRADING_UNAVAILABLE/);
 assert.throws(()=>checkGradingRate({limited:true,resetAt:10}),/GRADING_RATE_LIMITED/);assert.doesNotThrow(()=>checkGradingRate({limited:false,resetAt:10}));
});
test('grading rejects duplicate/deep JSON and stale authentication before saving',async()=>{
 const {createHandler,GradingError}=await import('../supabase/functions/offline-grade/core.mjs');
 const owner=randomUUID(),version='bundled_'+'a'.repeat(64),op={userId:owner,operationId:randomUUID(),occurredAt:new Date().toISOString(),type:'regrade_attempt',payload:{kind:'legacy',moduleKey:'synthetic',mode:'pastpaper',sessionId:randomUUID(),timeTaken:0,answers:[{questionId:'q',versionId:version,value:'A'}]}};
 const question={id:'q',type:'mcq',body:[],options:[{label:'A'},{label:'B'}],answer:{mode:'single',value:'A'}};let revoked=false,saved=0,resolved=0;
 const handler=createHandler({origins:[],authenticate:async()=>{if(revoked)throw new GradingError('GRADING_SIGN_IN_REQUIRED',401);return owner;},limit:async()=>{},
  resolve:async()=>{resolved++;revoked=true;return [{versionId:version,question}];},save:async()=>{saved++;return {};}});
 const send=(text,type='application/json')=>handler(new Request('https://synthetic.invalid/grade',{method:'POST',headers:{Authorization:'Bearer synthetic','Content-Type':type},body:text}));
 for(const text of ['{"operation":{},"operation":{}}','{"operation":{"x":1,"\\u0078":2}}','{"operation":'+ '['.repeat(34)+'0'+']'.repeat(34)+'}'])assert.equal((await send(text)).status,400);
 assert.equal(resolved,0);assert.equal((await send('{}','text/plain')).status,415);
 assert.equal((await send(JSON.stringify({operation:op}))).status,401);assert.equal(saved,0);
});
test('database denies direct privilege/MFA bypass across the prepared RPC catalogue',async()=>{
 const {database}=require('./admin-security-fixture.cjs'),f=await database();try{
  await f.verified();await f.enable();const {db,admin,student}=f;
  const catalogue=(await db.query(`select n.nspname schema,p.proname name,p.prosecdef definer,
   coalesce(array_to_string(p.proconfig,','),'') config,has_function_privilege('anon',p.oid,'execute') anon,
   has_function_privilege('authenticated',p.oid,'execute') student
   from pg_proc p join pg_namespace n on n.oid=p.pronamespace where n.nspname in ('public','mora_private')`)).rows;
  for(const fn of catalogue){
   if(fn.name.startsWith('mfa_original_')||fn.name.startsWith('content_')||fn.name==='check_admin_edge_session'){
    assert.equal(fn.anon,false,fn.schema+'.'+fn.name);assert.equal(fn.student,false,fn.schema+'.'+fn.name);
   }
   if(fn.definer)assert.ok(fn.config.includes('search_path='),fn.schema+'.'+fn.name);
  }
  await f.role('authenticated',f.claims(student,{aal:'aal2',user_metadata:{is_admin:true}}));
  await assert.rejects(db.query('select public.admin_overview()'),/ADMIN_REQUIRED/);
  await assert.rejects(db.query('select public.content_upload_manage($1,$2,$3)',[admin,'begin','{}']),/permission denied/);
  await f.role('authenticated',f.claims(admin,{aal:'aal1'}));await assert.rejects(db.query('select public.admin_overview()'),/ADMIN_MFA_REQUIRED/);
 }finally{await f.db.close();}
});
test('actual verified-bearer adapter plus enabled SQL MFA gate rejects mid-read session revocation',async()=>{
 const {database}=require('./admin-security-fixture.cjs'),f=await database();try{
  const {createAdminAuthenticator}=await import('../supabase/functions/content-upload/admin-auth.mjs');
  const {createHandler,sha256}=await import('../supabase/functions/content-upload/core.mjs');
  await f.verified();await f.enable();const claims=f.claims(),token='Bearer '+Buffer.from('{"alg":"HS256"}').toString('base64url')+'.'+Buffer.from(JSON.stringify(claims)).toString('base64url')+'.synthetic-signature';
  const authenticate=createAdminAuthenticator({anonKey:'synthetic-anon',serviceKey:'synthetic-service',jsonFetch:async(url,options)=>{
   if(url==='/auth/v1/user'){assert.equal(options.headers.Authorization,token);return {response:{ok:true},data:{id:f.admin}};}
   const body=JSON.parse(options.body);await f.role('service_role');const result=await f.db.query('select public.check_admin_edge_session($1,$2) result',[body.p_actor,JSON.stringify(body.p_claims)]);
   return {response:{ok:true},data:result.rows[0].result};
  }});
  const bytes=new TextEncoder().encode('synthetic private bytes'),digest=await sha256(bytes);
  const handler=createHandler({origins:[],authenticate,manage:async(_actor,action)=>action==='slot'?{draftId:'draft',bytes:bytes.length,sha256:digest,mime:'text/plain'}:{state:'validated'},
   storage:{read:async()=>{await f.db.exec('reset role');await f.db.query('delete from auth.sessions where id=$1',[f.session]);return bytes;}}});
  const response=await handler(new Request('https://synthetic.invalid/upload',{method:'POST',headers:{Authorization:token,'Content-Type':'application/json'},body:'{"action":"preview","payload":{"uploadId":"slot"}}'}));
  assert.equal(response.status,403);assert.deepEqual(await response.json(),{error:'ADMIN_MFA_REQUIRED'});
 }finally{await f.db.close();}
});
test('release checks detect privileged credentials without disclosing their values and preserve runtime assets',()=>{
 const {secretCodes,exclusionCheck}=require('../tools/audit_release_security.cjs');
 const token=role=>Buffer.from('{"alg":"HS256"}').toString('base64url')+'.'+Buffer.from(JSON.stringify({role})).toString('base64url')+'.syntheticsignature';
 assert.deepEqual(secretCodes(token('anon')),[]);assert.deepEqual(secretCodes(token('service_role')),['PRIVILEGED_JWT']);
 const secret='sb_secret_'+'a'.repeat(30);assert.deepEqual(secretCodes(secret),['SECRET_TOKEN']);assert.ok(!JSON.stringify(secretCodes(secret)).includes(secret));
 const result=exclusionCheck(path.resolve(__dirname,'..'));assert.equal(result.failures,0);
});
test('runtime-history audit detects an old removed credential without printing its value',()=>{
 const fs=require('node:fs'),os=require('node:os'),{spawnSync}=require('node:child_process'),{historyCheck}=require('../tools/audit_release_security.cjs');
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'mora-history-probe-')),secret='sb_secret_'+'h'.repeat(30);
 const git=(...args)=>{const r=spawnSync('git',['-C',dir,...args],{encoding:'utf8'});assert.equal(r.status,0);};
 try{
  git('init','--quiet');fs.writeFileSync(path.join(dir,'auth.js'),'const key="'+secret+'";');git('add','--','auth.js');
  git('-c','user.name=Synthetic Test','-c','user.email=synthetic@example.invalid','-c','core.hooksPath=','-c','commit.gpgsign=false','commit','--quiet','-m','synthetic old runtime');
  fs.writeFileSync(path.join(dir,'auth.js'),'const key="removed";');git('add','--','auth.js');
  git('-c','user.name=Synthetic Test','-c','user.email=synthetic@example.invalid','-c','core.hooksPath=','-c','commit.gpgsign=false','commit','--quiet','-m','synthetic corrected runtime');
  const report=historyCheck(dir);assert.equal(report.scannedBlobs,2);assert.equal(report.findings.length,1);assert.equal(report.findings[0].code,'SECRET_TOKEN');assert.ok(!JSON.stringify(report).includes(secret));
 }finally{const target=path.resolve(dir);assert.ok(target.startsWith(path.resolve(os.tmpdir())+path.sep)&&path.basename(target).startsWith('mora-history-probe-'));fs.rmSync(target,{recursive:true,force:true});}
});
