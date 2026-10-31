// Connected synthetic client -> local PostgreSQL journey. No browser or hosted calls.
const {test}=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {PGlite}=require('@electric-sql/pglite'),{IDBFactory}=require('fake-indexeddb');
const {randomUUID,webcrypto}=require('node:crypto');
const root=path.join(__dirname,'..'),read=file=>fs.readFileSync(path.join(root,file),'utf8');
const app=read('quiz_app.js'),auth=read('auth.js');
function section(source,start,end){const a=source.indexOf(start),b=source.indexOf(end,a+start.length);assert.ok(a>=0&&b>a,start);return source.slice(a,b);}
const normalize=value=>JSON.parse(JSON.stringify(value));
async function environment(){
 const db=new PGlite(),a=randomUUID(),b=randomUUID(),admin=randomUUID(),indexedDB=new IDBFactory(),storage=new Map();
 await db.exec(`create role anon;create role authenticated;create role service_role;
  create schema auth;create table auth.users(id uuid primary key);grant usage on schema auth to anon,authenticated;
  create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
  create table public.user_profiles(id uuid primary key,is_admin boolean not null default false);
  create table public.answer_history(user_id uuid,subject text,question_id text,selected integer,correct boolean,answered_at timestamptz,primary key(user_id,subject,question_id));
  create table public.question_performance(user_id uuid,subject text,question_id text,correct_count int,incorrect_count int,primary key(user_id,question_id));
  create table public.quiz_sessions(id uuid default gen_random_uuid(),user_id uuid,subject text,app_mode text,score int,total int,time_taken int,countdown_limit int,completed_at timestamptz);
  alter table public.quiz_sessions enable row level security;grant select on public.quiz_sessions to authenticated;
  create policy sessions_owner_read on public.quiz_sessions for select to authenticated using(auth.uid()=user_id);`);
 const migrations=fs.readdirSync(path.join(root,'supabase/migrations'));
 for(const suffix of ['progress_receipts_and_rate_limits','v2_personal_progress','v2_attempt_answer_links','dynamic_curriculum',
  'shared_curriculum_identities','curriculum_units_and_papers','curriculum_content_placement_ownership','department_owned_modules',
  'user_module_enrollments','semester_enrollment_defaults'])
  await db.exec(read('supabase/migrations/'+migrations.find(f=>f.endsWith('_'+suffix+'.sql'))));
 await db.query('insert into auth.users values($1),($2),($3)',[a,b,admin]);
 await db.query('insert into public.user_profiles values($1,false),($2,false),($3,true)',[a,b,admin]);
 await db.exec(`insert into public.curriculum_modules(id,label,status,content_kind) values('synthetic','Synthetic published module','published','none');
  insert into public.curriculum_placements(id,module_id,semester_id,status,auto_enroll) values('place_one','synthetic','sem1','published',true);
  insert into public.curriculum_semesters(id,label,status,kind) values('sem2','Synthetic departmental semester','published','departmental');
  insert into public.curriculum_department_identities(id,label,status) values('synthetic_department','Synthetic department','published');
  insert into public.curriculum_departments(id,label,status,semester_id,identity_id) values('synthetic_department2','Synthetic department','published','sem2','synthetic_department');
  insert into public.curriculum_stream_identities(id,label,status,department_identity_id) values('synthetic_stream','Synthetic stream','published','synthetic_department');
  insert into public.curriculum_streams(id,label,status,department_id,identity_id) values('synthetic_stream2','Synthetic stream','published','synthetic_department2','synthetic_stream');
  insert into public.curriculum_placements(id,module_id,semester_id,department_id,stream_id,status)
   values('shared_synthetic','synthetic','sem2','synthetic_department2','synthetic_stream2','published');
  insert into public.curriculum_papers(id,placement_id,paper_key,label,status) values
   ('synthetic_paper1','place_one','2024','Synthetic paper','published'),
   ('synthetic_paper2','shared_synthetic','2024','Synthetic shared paper','published');`);
 let owner=a,online=true,loseAck=false;const events=new Map(),rpcCalls=[];
 const asUser=(actor,fn)=>db.transaction(async tx=>{await tx.exec('set local role authenticated');await tx.query("select set_config('request.jwt.claim.sub',$1,true)",[actor||'']);return fn(tx);});
 const client={from(table){
  assert.ok(['user_module_enrollments','user_semester_enrollments','v2_answer_history','v2_quiz_sessions','quiz_sessions'].includes(table));
  const actor=owner,filters=[];let columns='*',method='select',row,sort='',max='';
  const query={select(value){assert.match(value,/^[a-z_,*]+$/);columns=value;return this;},eq(key,value){assert.match(key,/^[a-z_]+$/);filters.push([key,value]);return this;},
   order(key,opts){assert.match(key,/^[a-z_]+$/);sort=' order by '+key+(opts?.ascending===false?' desc':' asc');return this;},
   limit(n){assert.ok(Number.isSafeInteger(n));max=' limit '+n;return this;},insert(value){method='insert';row=value;return this;},delete(){method='delete';return this;},
   then(resolve,reject){return (async()=>{if(!online)return {error:{code:'OFFLINE'}};
    try{return await asUser(actor,async tx=>{let result;
     if(method==='insert'){const keys=Object.keys(row);assert.ok(keys.every(k=>/^[a-z_]+$/.test(k)));result=await tx.query('insert into public.'+table+'('+keys.join(',')+') values('+keys.map((_,i)=>'$'+(i+1)).join(',')+') returning *',Object.values(row));}
     else{const values=filters.map(f=>f[1]),where=filters.length?' where '+filters.map((f,i)=>f[0]+'=$'+(i+1)).join(' and '):'';
      result=await tx.query((method==='delete'?'delete from public.':'select '+columns+' from public.')+table+where+(method==='select'?sort+max:' returning *'),values);}
     return {data:result.rows};});}catch(error){return {error};}})().then(resolve,reject);}
  };return query;
 },async rpc(name,args){const actor=owner;if(!online)return {error:{code:'OFFLINE'}};rpcCalls.push({name,actor,operationId:args?.operation?.operationId});
  try{const data=await asUser(actor,async tx=>{
   if(name==='curriculum_snapshot')return (await tx.query('select public.curriculum_snapshot(false) as result')).rows[0].result;
   if(name==='enroll_semester')return (await tx.query('select public.enroll_semester($1,$2,$3,$4) as result',[args.p_semester_id,args.p_expected_user_id,args.p_department_id,args.p_stream_id])).rows[0].result;
   if(name==='save_v2_progress_operation')return (await tx.query('select public.save_v2_progress_operation($1::jsonb) as result',[JSON.stringify(args.operation)])).rows[0].result;
   if(name==='load_v2_attempt_review')return (await tx.query('select public.load_v2_attempt_review($1,$2,$3) as result',[args.p_session_id,args.p_offset,args.p_limit])).rows[0].result;
   throw Error('Unexpected RPC '+name);
  });if(loseAck&&name==='save_v2_progress_operation'){loseAck=false;return {error:Error('SYNTHETIC_ACK_LOST')};}return {data};}catch(error){return {error};}
 }};
 const published=require('./published-menu-fixture.cjs').fixture();
 const c={AbortController,indexedDB,navigator:{onLine:true},crypto:webcrypto,TextEncoder,TextDecoder,Uint8Array,ArrayBuffer,URL,Blob,structuredClone,setTimeout,clearTimeout,console,
  localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,String(v)),removeItem:k=>storage.delete(k)},
  Event:class{constructor(type){this.type=type;}},authGeneration:1,_navigationEpoch:0,_learningSnapshotCache:null,_learningSnapshotRequest:0,SUPABASE_URL:'https://synthetic.invalid',
  getUserId:()=>owner,isGuest:()=>!owner,dbRun:async(_label,build)=>build(),_sb:client,SUBJECTS:require('./curriculum-fixture.cjs').subjects(),
  addEventListener:(name,fn)=>{if(!events.has(name))events.set(name,[]);events.get(name).push(fn);},dispatchEvent:e=>{for(const fn of events.get(e.type)||[])fn(e);},
  state:{screen:'subjectHome',currentSubject:'synthetic',appMode:'fullpaper',topics:[],curriculumRoute:{placementId:'place_one'}},
  document:{addEventListener(){},getElementById:()=>null,body:{classList:{add(){},remove(){}}}},
  isRemoteModule:()=>true,isActiveQuizScreen:()=>['quiz','examQuiz'].includes(c.state.screen),
  renderApp(){},startTimer(){},stopTimer(){},resetQuizAttemptState(){Object.assign(c.state,{v2Attempt:null,v2Entry:null,examSubmitted:false,current:0,questions:[],v2ResponseApi:null,timerPaused:false});},
  alert:message=>{throw Error(message);},reportSaveFailure:error=>{throw error;},
  fetch:async url=>{assert.equal(online,true,'Content network used while offline');const u=new URL(url),action=u.searchParams.get('action');
   const request=Object.fromEntries(u.searchParams);const data=await published.transport(action,request);
   return {ok:true,status:200,json:async()=>data,arrayBuffer:async()=>data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength)};}
 };c.window=c;vm.createContext(c);
 for(const file of ['js/content_schema.js','js/question_runtime.js','js/app_v2_responses.js','js/app_v2_attempt.js','js/app_published_content.js','js/app_published_cache.js',
  'js/app_progress_outbox.js','js/curriculum_registry.js','js/curriculum_module_adapter.js','js/app_enrollments.js',
  'js/app_semester_enrollments.js','js/app_enrollment_catalog.js','js/app_enrolled_dashboard.js'])vm.runInContext(read(file),c,{filename:file});
 vm.runInContext(section(auth,'async function dbSendProgressOperation(','// ── Load stats'),c);
 vm.runInContext(section(app,'let _remoteCatalogRequest=0;','function renderV2Quiz'),c);
 vm.runInContext(section(app,'function finishQuizAttempt(','async function submitExamPaper'),c);
 await c.MoraCurriculum.initialize({project:c.SUPABASE_URL,rpc:client.rpc,accountGeneration:()=>c.authGeneration,navigationGeneration:()=>0,isBusy:()=>false});
 assert.equal(c.MoraCurriculum.getStatus().source,'server');
 c.MoraEnrollments.configure({client,userId:c.getUserId,accountGeneration:()=>c.authGeneration,onChange(){}});
 c.MoraSemesterEnrollments.configure({client,userId:c.getUserId,accountGeneration:()=>c.authGeneration,onJoined:()=>c.MoraEnrollments.refresh(),onChange(){}});
 await Promise.all([c.MoraEnrollments.refresh(),c.MoraSemesterEnrollments.refresh()]);
 c.MoraProgressOutbox.configure(c.dbSendProgressOperation,c.getUserId);
 const source={getSemesters:c.getSemesters,getDepartments:c.getDepartments,getStreams:c.getStreams,getModules:c.getModules,getStatus:c.MoraCurriculum.getStatus};
 const dashboard=()=>c.MoraEnrolledDashboard.build(c.MoraEnrollments.snapshot(),source,c.MoraSemesterEnrollments.snapshot());
 const switchTo=async id=>{owner=id;c.authGeneration++;await Promise.all([c.MoraEnrollments.refresh(),c.MoraSemesterEnrollments.refresh()]);};
 return {c,db,a,b,client,published,source,dashboard,switchTo,rpcCalls,storage,indexedDB,
  async rename(){const revision=(await db.query('select revision from public.curriculum_revision')).rows[0].revision;
   await asUser(admin,tx=>tx.query("select public.curriculum_write('modules','update','synthetic',$1::jsonb,$2)",[JSON.stringify({label:'Renamed synthetic module'}),revision]));await c.MoraCurriculum.refresh();},
  online(value){online=value;c.navigator.onLine=value;},loseAck(){loseAck=true;},
  async close(){c.state.v2Entry?.release?.();await db.close();}};
}

test('framework journey connects semester defaults, offline exam, account isolation, receipt retry and preserved history',async()=>{
 const e=await environment(),{c}=e;try{
  assert.equal(e.dashboard().length,0);
  assert.equal((await c.MoraSemesterEnrollments.set('sem1',true)).ok,true);
  assert.deepEqual([...c.MoraEnrollments.snapshot().ids],['synthetic']);
  assert.equal(e.dashboard()[0].key,'synthetic');
  const catalog=c.MoraEnrollmentCatalog.buildSemester({semesterId:'sem1'},e.source,c.MoraSemesterEnrollments.snapshot());
  assert.ok(catalog.modules.some(item=>item.module.key==='synthetic'));
  assert.equal(c.resolveModuleSelection({semesterId:'sem1',moduleKey:'synthetic'}).dataKey,'synthetic');
  const row=e.published.rows.find(r=>r.scope.entryId==='paper_2024');
  const saved=await c.MoraPublishedCache.download({...row.scope,project:c.SUPABASE_URL},e.published.transport,async()=>({ok:true}));
  const selection={id:row.scope.entryId,bucket:row.scope.bucket,placementId:row.scope.placementId,versionId:row.versionId,savedVersionId:saved.versionId};
  c.state.remoteCatalog={status:'offline',entries:[selection]};
  const contentRequests=e.published.calls.length;e.online(false);
  await c.startV2Quiz(false,selection);assert.equal(c.state.screen,'examQuiz');
  assert.equal(e.published.calls.length,contentRequests,'saved start makes no content network request');
  assert.deepEqual(Array.from(c.state.questions,q=>q.id),['synthetic_Q001','synthetic_Q002']);
  c.state.v2Attempt.setAnswer(c.state.questions[0].id,'b');c.state.current=1;
  c.finishQuizAttempt(true);c.finishQuizAttempt(true);await c.state.v2Attempt.persist();
  assert.equal(c.state.screen,'results');assert.equal(c.state.score,1);
  const queued=normalize(await c.MoraProgressOutbox.pending(e.a));assert.equal(queued.length,3);
  const session=queued.find(op=>op.type==='v2_session');assert.ok(session);
  const offlineReview=await c.dbLoadV2AttemptReview(session.operationId);
  assert.equal(offlineReview.answers.length,2);assert.equal(offlineReview.answers[1].response.value,null);
  e.online(true);await e.switchTo(e.b);assert.equal(e.dashboard().length,0);
  assert.equal((await c.dbLoadHistory()).length,0);
  assert.equal((await e.client.from('v2_quiz_sessions').select('*').eq('user_id',e.a)).data.length,0,'database RLS also denies an explicit other-owner filter');
  const sentBefore=e.rpcCalls.filter(row=>row.name==='save_v2_progress_operation').length;
  await c.MoraProgressOutbox.flush();
  assert.equal(e.rpcCalls.filter(row=>row.name==='save_v2_progress_operation').length,sentBefore,'B cannot replay A receipts');
  assert.equal((await c.MoraProgressOutbox.pending(e.a)).length,3);
  await e.switchTo(e.a);e.loseAck();await assert.rejects(c.MoraProgressOutbox.flush(),/SYNTHETIC_ACK_LOST/);
  assert.equal((await c.MoraProgressOutbox.pending(e.a)).length,3,'lost cloud acknowledgement keeps retry data');
  await c.MoraProgressOutbox.flush();assert.equal((await c.MoraProgressOutbox.pending(e.a)).length,0);
  for(let historyRead=0;historyRead<2;historyRead++){
   const history=await c.dbLoadHistory();assert.equal(history.length,1);assert.equal(history[0].operation_id,session.operationId);
   const review=await c.dbLoadV2AttemptReview(session.operationId);assert.equal(review.answers.length,2);
   assert.equal(review.answers[0].response.value,'b');assert.equal(review.answers[1].response.value,null);
  }
  assert.equal((await e.db.query('select count(*)::int as n from public.v2_quiz_sessions')).rows[0].n,1);
  assert.equal((await e.db.query('select count(*)::int as n from mora_private.v2_answer_attempt_links')).rows[0].n,2);
  assert.equal((await c.MoraEnrollments.set('synthetic',false)).ok,true);
  assert.equal((await c.MoraSemesterEnrollments.set('sem1',true)).ok,true);
  assert.equal(c.MoraEnrollments.snapshot().ids.length,0,'duplicate join preserves removal of a default');
  assert.equal((await c.MoraSemesterEnrollments.set('sem1',false)).ok,true);assert.equal(e.dashboard().length,0);
  assert.equal((await c.MoraSemesterEnrollments.set('sem1',true)).ok,true);
  assert.deepEqual([...c.MoraEnrollments.snapshot().ids],['synthetic'],'explicit leave/rejoin reapplies current defaults as documented');
  assert.equal((await c.MoraEnrollments.set('synthetic',true)).ok,true);
  assert.equal((await c.MoraSemesterEnrollments.set('sem2',true,'synthetic_department2','synthetic_stream2')).ok,true);
  assert.equal(e.dashboard().length,1);assert.equal(e.dashboard()[0].locations.length,2,'shared module has one canonical selection');
  assert.equal(c.resolveModuleSelection({semesterId:'sem2',departmentId:'synthetic_department2',streamId:'synthetic_stream2',moduleKey:'synthetic'}).dataKey,'synthetic');
  await e.rename();assert.equal(e.dashboard()[0].label,'Renamed synthetic module');
  assert.equal((await c.dbLoadHistory()).length,1);assert.equal((await c.dbLoadV2AttemptReview(session.operationId)).answers.length,2);
  await e.switchTo(e.b);assert.equal((await c.dbLoadHistory()).length,0);
  await assert.rejects(c.dbLoadV2AttemptReview(session.operationId),/not found|unavailable/i);
 }finally{await e.close();}
});

test('framework rejects a delayed published start after an account switch without installing its attempt',async()=>{
 const e=await environment(),{c}=e;try{
  await c.MoraSemesterEnrollments.set('sem1',true);
  const row=e.published.rows.find(r=>r.scope.entryId==='paper_2024');
  const selection={id:row.scope.entryId,bucket:row.scope.bucket,placementId:row.scope.placementId,versionId:row.versionId};
  c.state.remoteCatalog={status:'ready',entries:[selection]};let release,entered;
  const began=new Promise(r=>entered=r),gate=new Promise(r=>release=r),fetch=c.fetch;
  c.fetch=async(...args)=>{entered();await gate;return fetch(...args);};
  const start=c.startV2Quiz(false,selection);await began;await e.switchTo(e.b);release();await start;
  assert.notEqual(c.state.screen,'examQuiz');assert.equal(c.state.v2Attempt,null);
  assert.equal(e.dashboard().length,0);assert.equal((await c.MoraProgressOutbox.pending(e.a)).length,0);
 }finally{await e.close();}
});
