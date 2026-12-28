const {test}=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {randomUUID}=require('node:crypto'),{PGlite}=require('@electric-sql/pglite');
const {indexedDB}=require('fake-indexeddb');
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const user='00000000-0000-0000-0000-000000000001',other='00000000-0000-0000-0000-000000000002';
const version='bundled_'+'a'.repeat(64);
const question={id:'test_q',type:'mcq',body:[],options:[{label:'A'},{label:'B'}],answer:{mode:'single',value:'A'}};
const makeOp=()=>({userId:user,operationId:randomUUID(),type:'regrade_attempt',occurredAt:new Date().toISOString(),
 payload:{moduleKey:'demo',kind:'legacy',mode:'pastpaper',sessionId:randomUUID(),timeTaken:0,
  answers:[{questionId:'test_q',versionId:version,value:'B'}]}});

async function database(){
 const db=new PGlite();
 await db.exec(`create role anon;create role authenticated;create role service_role;create schema auth;
 create table auth.users(id uuid primary key);
 create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
 grant usage on schema auth to anon,authenticated,service_role;
 create table public.answer_history(user_id uuid,subject text,question_id text,selected int,correct boolean,answered_at timestamptz,primary key(user_id,subject,question_id));
 create table public.question_performance(user_id uuid,subject text,question_id text,correct_count int,incorrect_count int,primary key(user_id,question_id));
 create table public.quiz_sessions(id uuid default gen_random_uuid(),user_id uuid,subject text,app_mode text,score int,total int,time_taken int,countdown_limit int,completed_at timestamptz);
 create table public.user_profiles(id uuid primary key,display_name text,leaderboard_visible boolean default true,
 avatar_style text,avatar_icon text,avatar_color text,avatar_bg text,avatar_url text);
 grant select,insert on public.quiz_sessions to authenticated;
 alter table public.quiz_sessions enable row level security;
 create policy own_sessions on public.quiz_sessions to authenticated using(user_id=auth.uid()) with check(user_id=auth.uid());`);
 await db.exec(read('supabase/migrations/20260905130344_progress_receipts_and_rate_limits.sql'));
 await db.exec(read('supabase/migrations/20260925033628_v2_personal_progress.sql'));
 await db.exec('create table mora_private.content_published_versions(draft_id uuid primary key,module_key text)');
 await db.exec(read('supabase/legacy/supabase_leaderboard_modes.sql'));
 await db.exec(read('supabase/migrations/20260914203020_public_leaderboard_boundary.sql'));
 await db.exec(read('supabase/migrations/20261101061308_offline_server_regrading.sql'));
 await db.query('insert into auth.users values($1),($2)',[user,other]);
 await db.query("insert into public.user_profiles(id,display_name) values($1,'A'),($2,'B')",[user,other]);
 await db.query("select set_config('request.jwt.claim.sub',$1,false)",[user]);
 return db;
}
async function asRole(db,role,action){await db.exec('set role '+role);try{return await action();}finally{await db.exec('reset role');}}
const sql=db=>(name,args)=>db.query('select public.'+name+'('+args.map((_,i)=>'$'+(i+1)).join(',')+') as result',args)
 .then(r=>r.rows[0].result);

test('real migrations + real grader reject fabricated scores, privilege bypasses, replay and cross-owner reads',async()=>{
 const {createHandler}=await import('../supabase/functions/offline-grade/core.mjs');
 const db=await database(),call=sql(db);
 try{
  await asRole(db,'service_role',()=>call('register_grading_questions',['demo',JSON.stringify([{versionId:version,question}])]));
  const handler=createHandler({origins:['http://localhost'],authenticate:async()=>user,limit:async()=>{},
   resolve:(m,refs)=>asRole(db,'service_role',()=>call('resolve_grading_questions',[m,JSON.stringify(refs)])),
   save:(actor,op,summary)=>asRole(db,'service_role',()=>call('save_regraded_attempt',[actor,JSON.stringify(op),JSON.stringify(summary)]))});
  const send=(operation,extra={})=>handler(new Request('http://localhost/grade',{method:'POST',headers:{Authorization:'Bearer synthetic',Origin:'http://localhost','Content-Type':'application/json'},body:JSON.stringify({operation,...extra})}));
  const op=makeOp();
  const fake={userId:user,operationId:op.payload.sessionId,type:'session',occurredAt:op.occurredAt,
   payload:{subject:'demo',appMode:'pastpaper',score:10000,total:10000,timeTaken:0,countdownLimit:0}};
  await asRole(db,'authenticated',()=>call('save_progress_operation',[JSON.stringify(fake)]));
  assert.equal((await db.query('select score from public.quiz_sessions')).rows[0].score,10000,'old data stays explicitly unverified');
  const first=await send(op);assert.equal(first.status,200);assert.equal((await first.json()).status,'server_regraded');
  const saved=(await db.query('select * from public.regraded_attempts')).rows[0];
  assert.equal(saved.automatic_correct,0);assert.equal(saved.automatic_total,1);
  assert.equal((await (await send(op)).json()).duplicate,true);
  const changed=structuredClone(op);changed.payload.answers[0].value='A';
  assert.equal((await send(changed)).status,503,'raw database errors are sanitized by core adapter');
  assert.equal((await db.query('select count(*)::int n from public.regraded_attempts')).rows[0].n,1);
  assert.equal((await send({...op,operationId:randomUUID()})).status,503,'new receipt cannot count the same session twice');
  const crossKind=structuredClone(op);crossKind.operationId=randomUUID();crossKind.payload.kind='v2';
  assert.equal((await send(crossKind)).status,503,'changing kind cannot count the same session twice');
  assert.equal((await db.query('select count(*)::int n from mora_private.progress_receipts')).rows[0].n,2,'failed writes roll back receipt');
  assert.equal((await send({...op,userId:other})).status,400);
  const forged=structuredClone(op);forged.payload.score=1;assert.equal((await send(forged)).status,400);
  const mismatch=structuredClone(op);mismatch.payload.answers[0].versionId='unregistered';assert.equal((await send(mismatch)).status,503);
  const refs=JSON.stringify([{kind:'legacy',sessionId:op.payload.sessionId}]);
  const mine=await asRole(db,'authenticated',()=>call('get_regraded_attempts',[refs]));assert.equal(mine.length,1);
  await db.query("select set_config('request.jwt.claim.sub',$1,false)",[other]);
  assert.deepEqual(await asRole(db,'authenticated',()=>call('get_regraded_attempts',[refs])),[]);
  assert.deepEqual(await asRole(db,'authenticated',()=>db.query('select * from public.regraded_attempts')).then(r=>r.rows),[]);
  for(const role of ['anon','authenticated'])await asRole(db,role,async()=>{
   for(const [name,args] of [['register_grading_questions',['demo','[]']],['resolve_grading_questions',['demo','[]']],['save_regraded_attempt',[user,'{}','{}']]])
    await assert.rejects(call(name,args),/permission denied/);
   await assert.rejects(db.query('select * from mora_private.grading_questions'),/permission denied/);
   await assert.rejects(db.query("insert into public.regraded_attempts(user_id) values($1)",[user]),/permission denied/);
   for(const prefix of ['learning_leaderboard','learning_pastpaper_leaderboard'])for(const period of ['all_time','weekly','monthly'])
    assert.equal((await db.query('select count(*)::int n from public.'+prefix+'_'+period)).rows[0].n,0,'untrusted scores never enter competitive ranking');
  });
  await assert.rejects(asRole(db,'service_role',()=>call('register_grading_questions',['demo',JSON.stringify([{versionId:version,question:{...question,answer:{mode:'single',value:'B'}}}])])),/IMMUTABLE/);
  const pub=randomUUID();
  await asRole(db,'service_role',()=>call('register_grading_questions',['demo',JSON.stringify([{versionId:pub,question}])]));
  const pubRefs=JSON.stringify([{versionId:pub,questionId:question.id}]);
  await assert.rejects(asRole(db,'service_role',()=>call('resolve_grading_questions',['demo',pubRefs])),/VERSION_UNAVAILABLE/,'unpublished versions stay unavailable');
  await db.query('insert into mora_private.content_published_versions values($1,$2)',[pub,'demo']);
  assert.equal((await asRole(db,'service_role',()=>call('resolve_grading_questions',['demo',pubRefs]))).length,1);
  const v2=makeOp();v2.payload.kind='v2';v2.payload.answers[0].versionId=pub;
  const v2Session={userId:user,operationId:v2.payload.sessionId,type:'v2_session',occurredAt:v2.occurredAt,
   payload:{moduleKey:'demo',contentVersionId:pub,appMode:'pastpaper',automaticCorrect:1,automaticTotal:1,
    manualTotal:0,manualCompleted:0,timeTaken:0}};
  await db.query("select set_config('request.jwt.claim.sub',$1,false)",[user]);
  await asRole(db,'authenticated',()=>call('save_v2_progress_operation',[JSON.stringify(v2Session)]));
  assert.equal((await send(v2)).status,200);
  assert.equal((await db.query("select automatic_correct from public.regraded_attempts where kind='v2'")).rows[0].automatic_correct,0);
  const value="Example '); drop table public.quiz_sessions; -- \\ Unicode Ω";
  const toolKey={versionId:'bundled_'+'b'.repeat(64),question:{id:'tool_text',type:'short_answer',body:[],answer:{mode:'text',value}}};
  const generated=require('node:child_process').spawnSync('python',['-B','-c',
   "import sys,json;sys.path.insert(0,'tools');from build_grading_registry import render_sql;print(render_sql(json.loads(sys.stdin.read())))"],
   {cwd:root,input:JSON.stringify([{moduleKey:'demo',keys:[toolKey]}]),encoding:'utf8'});
  assert.equal(generated.status,0);await asRole(db,'service_role',()=>db.exec(generated.stdout));
  const resolved=await asRole(db,'service_role',()=>call('resolve_grading_questions',['demo',JSON.stringify([{versionId:toolKey.versionId,questionId:'tool_text'}])]));
  assert.equal(resolved[0].question.answer.value,value,'generated SQL preserves literal answer data without executing it');
  assert.equal((await db.query('select count(*)::int n from public.quiz_sessions')).rows[0].n,1);
 }finally{await db.close();}
});

test('offline V2 paper survives reconnect and a delayed grade, then ranks once using server answers',async()=>{
 const {createHandler}=await import('../supabase/functions/offline-grade/core.mjs');
 const db=await database(),call=sql(db),pub=randomUUID();
 try{
  await db.exec(`create table public.student_intakes(user_id uuid,batch smallint);
    insert into public.student_intakes values ('${user}',25);
    create table public.curriculum_placements(id text primary key,semester_id text,module_id text,status text);
    insert into public.curriculum_placements values ('place','sem1','demo','published');
    create function mora_private.uom_verification_status() returns jsonb language sql as $$select '{"verified":true}'::jsonb$$;`);
  for(const file of ['20260926081440_v2_attempt_answer_links','20261122042537_v2_assisted_attempts',
    '20261217143530_v2_mastery_nonblank','20261212150000_competitive_leaderboards','20261227192000_verified_competitive_leaderboards'])
   await db.exec(read('supabase/migrations/'+file+'.sql'));
  const board=(scope='batch',metric='overall')=>asRole(db,'authenticated',()=>
   call('get_competitive_leaderboard',[scope,metric,scope==='semester'?'sem1':null,25]));
  const questions=Array.from({length:10},(_,i)=>({...question,id:'offline_'+i}));
  await asRole(db,'service_role',()=>call('register_grading_questions',['demo',
   JSON.stringify(questions.map(question=>({versionId:pub,question})))]));
  await db.query('insert into mora_private.content_published_versions values($1,$2)',[pub,'demo']);
  const grade=createHandler({origins:['http://localhost'],authenticate:async()=>user,limit:async()=>{},
   resolve:(m,refs)=>asRole(db,'service_role',()=>call('resolve_grading_questions',[m,JSON.stringify(refs)])),
   save:(actor,op,summary)=>asRole(db,'service_role',()=>call('save_regraded_attempt',[actor,JSON.stringify(op),JSON.stringify(summary)]))});
  let available=false;
  const c={indexedDB:new (require('fake-indexeddb').IDBFactory)(),navigator:{onLine:false},TextEncoder,structuredClone,
   Event,dispatchEvent(){},crypto:require('node:crypto').webcrypto,setTimeout,clearTimeout,getUserId:()=>user,
   _learningSnapshotCache:null,_learningSnapshotRequest:0,
   _sb:{rpc:async(name,{operation})=>({data:await asRole(db,'authenticated',()=>call(name,[JSON.stringify(operation)]))}),
    functions:{invoke:async(name,{body})=>{
     assert.equal(name,'offline-grade');
     if(!available)return {error:Error('temporarily unavailable')};
     const response=await grade(new Request('http://localhost/grade',{method:'POST',
      headers:{Authorization:'Bearer synthetic',Origin:'http://localhost','Content-Type':'application/json'},body:JSON.stringify(body)}));
     return {data:await response.json()};
    }}}};
  c.window=c;vm.createContext(c);
  for(const file of ['js/question_runtime.js','js/app_v2_responses.js','js/app_progress_outbox.js','js/app_v2_attempt.js','js/app_regrading.js'])
   vm.runInContext(read(file),c);
  const auth=read('auth.js');
  vm.runInContext(auth.slice(auth.indexOf('async function dbSendProgressOperation('),auth.indexOf('function v2AnswerRow(')),c);
  const box=c.MoraProgressOutbox;
  box.configure(c.dbSendProgressOperation,c.getUserId);
  c.MoraRegrading.configure({outbox:()=>box,userId:c.getUserId});
  const attempt=c.MoraV2Attempt.create({moduleKey:'demo',contentVersionId:pub,ownerId:user,questions,mode:'exam',fullPaper:true,
   saveAnswer:c.dbSaveV2Answer,saveRegrade:c.MoraRegrading.published,enqueueBatch:box.enqueueBatch,
   // Deliberately disagree with the actual answers to distinguish device and server scores.
   saveSession:(key,ver,mode,summary,...rest)=>c.dbSaveV2Session(key,ver,mode,{...summary,automaticCorrect:10},...rest)});
  questions.forEach((q,i)=>attempt.setAnswer(q.id,i<7?'A':'B'));
  assert.equal(attempt.complete().summary.automaticCorrect,7);
  await attempt.persist();
  assert.equal(await box.flush(),false);
  assert.equal((await box.pending(user)).length,12);
  assert.equal((await board()).totalRanked,0);
  c.navigator.onLine=true;
  assert.equal(await box.flush(),false);
  const pending=await box.pending(user);
  assert.equal(pending.length,1);
  assert.equal(pending[0].type,'regrade_attempt');
  assert.equal(pending[0].payload.mode,'fullpaper');
  assert.equal((await db.query('select client_automatic_correct from public.v2_quiz_sessions')).rows[0].client_automatic_correct,10);
  assert.equal((await board()).viewerQuestions,0);
  available=true;
  assert.equal(await box.flush(),true);
  assert.equal((await board()).viewer.accuracy,70);
  assert.equal((await board('semester','paper')).viewer.questionsAnswered,10);
  await box.enqueue(pending[0]);
  assert.equal(await box.flush(),true);
  assert.equal((await board()).viewer.quizzesCompleted,1);
 }finally{await db.close();}
});

test('a paper beyond the grading body limit still commits personal progress before warning',async()=>{
 const warnings=[],queued=[];
 const c={TextEncoder,structuredClone,crypto:require('node:crypto').webcrypto,getUserId:()=>user,
  showAuthToast:message=>warnings.push(message)};
 c.window=c;vm.createContext(c);
 for(const file of ['js/question_runtime.js','js/app_v2_responses.js','js/app_v2_attempt.js','js/app_regrading.js'])
  vm.runInContext(read(file),c);
 c.MoraRegrading.configure({userId:c.getUserId});
 const auth=read('auth.js');
 vm.runInContext(auth.slice(auth.indexOf('async function queueProgress('),auth.indexOf('function v2AnswerRow(')),c);
 const questions=Array.from({length:420},(_,i)=>({id:'written_'+i,body:[],answer:{mode:'self_mark',value:null}}));
 const attempt=c.MoraV2Attempt.create({moduleKey:'demo',contentVersionId:randomUUID(),ownerId:user,questions,
  saveAnswer:c.dbSaveV2Answer,saveSession:c.dbSaveV2Session,saveRegrade:c.MoraRegrading.published,
  enqueueBatch:async operations=>{assert.equal(warnings.length,0);queued.push(...operations);}});
 c._learningSnapshotRequest=0;
 questions.forEach(q=>attempt.setAnswer(q.id,'x'.repeat(10000)));
 attempt.complete();
 await attempt.persist();
 await attempt.persist();
 assert.equal(queued.filter(op=>op.type==='v2_answer').length,420);
 assert.equal(queued.length,421);
 assert.equal(queued.at(-1).type,'v2_session');
 assert.equal(warnings.length,1);
 assert.match(warnings[0],/too large for server grading/);
});

test('all synthetic automatic modes agree with shared grading; manual work remains separate',async()=>{
 await import('../supabase/functions/offline-grade/core.mjs');
 const questions=JSON.parse(read('examples/synthetic/preview.json')).questions;
 for(const q of questions){
  const key=global.MoraGradingContract.project(q);
  const raw=['manual','self_mark'].includes(q.answer.mode)?'Synthetic response':null;
  const s=global.MoraGradingContract.grade('demo',[{questionId:q.id,versionId:'v',value:raw}],[{versionId:'v',question:key}]);
  assert.equal(s.automaticTotal,['manual','self_mark'].includes(q.answer.mode)?0:1);
 }
 const q={id:'ambiguous',type:'numeric',body:[],answer:{mode:'numeric',value:Array(35).fill(0).concat(1),matchMode:'all'}};
 const begin=Date.now();assert.equal(global.MoraQuestionRuntime.grade(q,Array(36).fill('0')).correct,false);
 assert.ok(Date.now()-begin<1000,'ambiguous all-match inputs remain bounded');
 const flexible={...q,answer:{mode:'numeric',value:[0,1],matchMode:'all',tolerance:1,toleranceType:'absolute'}};
 assert.equal(global.MoraQuestionRuntime.grade(flexible,['1','2']).correct,true,'matching can reassign an earlier choice');
 for(const [q,value] of [
  [question,'A'],
  [{...question,type:'multi_select',answer:{mode:'multiple',value:['A','B']}},['B','A']],
  [{id:'num',type:'numeric',body:[],answer:{mode:'numeric',value:1,tolerance:.1,toleranceType:'absolute'}},['1.05']],
  [{id:'txt',type:'short_answer',body:[],answer:{mode:'text',value:'Example'}},[' example ']],
  [{id:'code',type:'code_output',body:[],answer:{mode:'text',value:'Case'}},['Case']],
  [{id:'pairs',type:'matching',body:[],answer:{mode:'matching',value:[{leftId:'l',rightId:'r'}]},
   matching:{left:[{id:'l'}],right:[{id:'r'}],allowReuse:false}},[{leftId:'l',rightId:'r'}]]
 ]){
  const s=global.MoraGradingContract.grade('demo',[{questionId:q.id,versionId:'v',value}],
   [{versionId:'v',question:global.MoraGradingContract.project(q)}]);
  assert.equal(s.automaticCorrect,1);
 }
});

test('versioned V2 completion queues every response including blanks with one stable regrading receipt',async()=>{
 const c={structuredClone,TextEncoder,crypto:require('node:crypto').webcrypto};vm.createContext(c);
 for(const file of ['js/question_runtime.js','js/app_v2_responses.js','js/app_v2_attempt.js'])vm.runInContext(read(file),c);
 const calls=[];let fail=true;
 const attempt=c.MoraV2Attempt.create({moduleKey:'demo',contentVersionId:'v',ownerId:user,
  questions:[question,{...question,id:'blank'}],saveAnswer:async(m,r,s,meta)=>meta.operationId,
  saveSession:async(m,v,mode,s,t,meta)=>meta.operationId,
  saveRegrade:async(m,mode,answers,t,meta)=>{calls.push({answers,meta});if(fail){fail=false;throw Error('disk unavailable');}return meta.operationId;}});
 attempt.setAnswer('test_q','B');attempt.complete();await assert.rejects(attempt.persist());
 await attempt.persist();await attempt.persist();
 assert.equal(calls.length,2);assert.equal(calls[0].meta.operationId,calls[1].meta.operationId);
 assert.equal(calls[1].answers.length,2);assert.equal(calls[1].answers[1].value,null);
});

test('registry tooling uses identical shuffled fingerprints and never turns samples into live grading keys',async()=>{
 const {build}=require('../tools/grading_keys.cjs');
 const q={id:'tool_q',text:'Synthetic only',opts:['first','second'],ans:0};
 const original=await build([{moduleKey:'demo',questions:[q]}]);
 const shuffled=await build([{moduleKey:'demo',questions:[{...q,opts:['second','first'],ans:1,optionOrder:[1,0]}]}]);
 assert.equal(JSON.stringify(shuffled),JSON.stringify(original));
 assert.ok(!JSON.stringify(original).includes('Synthetic only'));assert.ok(!JSON.stringify(original).includes('first'));
 await assert.rejects(build([{moduleKey:'demo',questions:[{...q,id:'__dev_synthetic_q'}]}]));
 await assert.rejects(build([{moduleKey:'__sample_demo',questions:[q]}]));
});

test('client persists canonical answers across offline reload; failed regrading does not block normal saves',async()=>{
 const c={structuredClone,TextEncoder,crypto:require('node:crypto').webcrypto,indexedDB,localStorage:{},navigator:{onLine:false},
  Event,dispatchEvent(){},setTimeout,clearTimeout};c.window=c;vm.createContext(c);
 for(const file of ['js/app_progress_outbox.js','js/app_smart.js','js/app_regrading.js'])vm.runInContext(read(file),c);
 let owner=user,generation=1,cloud=[];
 c.MoraRegrading.configure({outbox:()=>c.MoraProgressOutbox,userId:()=>owner,generation:()=>generation,
  client:{rpc:async()=>({data:cloud,error:null})}});
 const metadata={userId:user,operationId:randomUUID(),sessionId:randomUUID(),occurredAt:new Date().toISOString()};
 await c.MoraRegrading.bundled('demo','pastpaper',[{question:{id:'test_q',text:'Synthetic',opts:['second','first'],ans:1,optionOrder:[1,0]},selected:0}],0,metadata);
 const pending=await c.MoraProgressOutbox.pending(user);assert.equal(pending.length,1);
 assert.equal(pending[0].payload.answers[0].value,'1');assert.ok(!JSON.stringify(pending[0]).includes('correct'));
 vm.runInContext(read('js/app_progress_outbox.js'),c);assert.equal((await c.MoraProgressOutbox.pending(user)).length,1,'reload retains answers');
 await c.MoraProgressOutbox.enqueue({userId:user,operationId:randomUUID(),type:'answer',occurredAt:new Date().toISOString(),payload:{}});
 const sent=[];c.MoraProgressOutbox.configure(async op=>{sent.push(op.type);if(op.type==='regrade_attempt')throw Error('backend unavailable');return {operationId:op.operationId};},()=>owner);
 c.navigator.onLine=true;assert.equal(await c.MoraProgressOutbox.flush(),false);assert.ok(sent.includes('answer'));
 assert.equal((await c.MoraProgressOutbox.pending(user)).length,1);
 cloud=[{kind:'legacy',session_id:metadata.sessionId,module_key:'demo',automatic_correct:0,automatic_total:1,manual_total:0,manual_completed:0}];
 const rows=[{subject:'demo',progress_operation_id:metadata.sessionId,score:10000,total:10000}];
 const overlaid=await c.MoraRegrading.overlay(rows,user);assert.equal(overlaid[0].score,0);assert.equal(rows[0].score,10000);
 assert.match(c.MoraRegrading.label(overlaid[0]),/Server-regraded/);
 c.MoraProgressOutbox.configure(async op=>({operationId:op.operationId}),()=>owner);assert.equal(await c.MoraProgressOutbox.flush(),true);
 owner=other;generation++;await assert.rejects(c.MoraRegrading.bundled('demo','pastpaper',[],0,metadata),/another account/);
});

test('endpoint rejects missing auth, forged keys, duplicate questions, unsafe origins and oversized bodies',async()=>{
 const {createHandler}=await import('../supabase/functions/offline-grade/core.mjs');
 const handler=createHandler({origins:['http://localhost'],authenticate:async()=>user,limit:async()=>{},
  resolve:async()=>[{versionId:version,question}],save:async()=>{throw Error('private-key-must-not-leak');}});
 const request=(body,headers={Authorization:'Bearer test'})=>new Request('http://localhost/',{method:'POST',headers:{'Content-Type':'application/json',...headers},body:JSON.stringify(body)});
 assert.equal((await handler(request({operation:makeOp()},{}))).status,401);
 assert.equal((await handler(request({operation:makeOp()},{Authorization:'Bearer test',Origin:'https://evil.invalid'}))).status,403);
 const duplicate=makeOp();duplicate.payload.answers.push(duplicate.payload.answers[0]);
 assert.equal((await handler(request({operation:duplicate}))).status,400);
 assert.equal((await handler(request({operation:makeOp(),keys:[question]}))).status,400);
 const response=await handler(request({operation:makeOp()}));assert.equal(response.status,503);assert.ok(!(await response.text()).includes('private-key'));
 assert.equal((await handler(request({padding:'x'.repeat(4194304)}))).status,413);
});

test('overlay rejects late account responses and preserves ordinary history against an older backend',async()=>{
 const c={structuredClone,TextEncoder};c.window=c;vm.createContext(c);vm.runInContext(read('js/app_regrading.js'),c);
 let owner=user,generation=1,release,result;
 c.MoraRegrading.configure({userId:()=>owner,generation:()=>generation,client:{rpc:()=>new Promise(r=>release=r)}});
 const rows=[{subject:'demo',progress_operation_id:randomUUID(),score:1,total:2}];
 const request=c.MoraRegrading.overlay(rows,user);owner=other;generation++;release({data:[],error:null});
 await assert.rejects(request,/Account changed/);
 c.MoraRegrading.configure({userId:()=>owner,generation:()=>generation,client:{rpc:async()=>result}});
 result={error:{code:'PGRST202'}};assert.equal(await c.MoraRegrading.overlay(rows,other),rows);
 result={error:{message:'network failed'}};await assert.rejects(c.MoraRegrading.overlay(rows,other),/could not be loaded/);
 const sizes=[];c.MoraRegrading.configure({userId:()=>other,generation:()=>generation,
  client:{rpc:async(name,args)=>{sizes.push(args.p_refs.length);return {data:[]};}}});
 await c.MoraRegrading.overlay(Array.from({length:5001},()=>({operation_id:randomUUID(),subject:'demo'})),other);
 assert.deepEqual(sizes,[2500,2500,1]);
});

test('legacy history cannot execute a forged subject label from a client-reported session',async()=>{
 const source=read('auth.js'),from=source.indexOf('async function renderHistory()'),to=source.indexOf('const _v2HistoryEntries=',from);
 const c={releaseV2HistoryEntries(){},dbLoadHistory:async()=>[{subject:'<img src=x onerror=alert(1)>',app_mode:'pastpaper',
  score:1,total:1,time_taken:0,completed_at:new Date().toISOString()}],SUBJECTS:{},formatTime:()=> '0s',
  MoraAppHelpers:{escapeHTML:value=>String(value).replaceAll('<','&lt;').replaceAll('>','&gt;')}};
 vm.createContext(c);vm.runInContext(source.slice(from,to),c);
 const html=await c.renderHistory();assert.ok(!html.includes('<img'));assert.ok(html.includes('&lt;img'));
});
