const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {randomUUID}=require('node:crypto');
const {PGlite}=require('@electric-sql/pglite');
const migrations=path.join(__dirname,'../supabase/migrations');
const migration=suffix=>fs.readFileSync(path.join(migrations,fs.readdirSync(migrations).find(name=>name.endsWith(suffix))),'utf8');
test('V2 receipts save private personal history without touching public rankings',async()=>{
  const db=new PGlite(),a=randomUUID(),b=randomUUID();
  try{
    await db.exec(`create role anon; create role authenticated; create role service_role;
      create schema auth; create table auth.users(id uuid primary key);
      create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid $$;
      grant usage on schema auth to authenticated;
      create table public.answer_history(user_id uuid, subject text, question_id text, selected integer, correct boolean, answered_at timestamptz, primary key(user_id,subject,question_id));
      create table public.question_performance(user_id uuid, subject text, question_id text, correct_count int, incorrect_count int, primary key(user_id,question_id));
      create table public.quiz_sessions(id uuid default gen_random_uuid(), user_id uuid, subject text, app_mode text, score int, total int, time_taken int, countdown_limit int, completed_at timestamptz, progress_operation_id uuid);`);
    await db.exec(migration('_progress_receipts_and_rate_limits.sql'));
    await db.exec(migration('_v2_personal_progress.sql'));
    await db.query('insert into auth.users values ($1),($2)',[a,b]);
    await db.exec('set role authenticated');
    await db.query("select set_config('request.jwt.claim.sub',$1,false)",[a]);
    const save=operation=>db.query('select public.save_v2_progress_operation($1::jsonb) as result',[JSON.stringify(operation)]);
    const answer={formatVersion:2,contentVersionId:'version_one',questionId:'q_one',mode:'self_mark',value:'A worked explanation'};
    const op={operationId:randomUUID(),userId:a,type:'v2_answer',occurredAt:new Date().toISOString(),
      payload:{moduleKey:'synthetic',contentVersionId:'version_one',questionId:'q_one',response:answer,selfAssessment:'partial'}};
    assert.equal((await save(op)).rows[0].result.duplicate,false);
    assert.equal((await save(op)).rows[0].result.duplicate,true);
    await assert.rejects(save({...op,payload:{...op.payload,selfAssessment:'correct'}}),/Receipt reused/);
    await assert.rejects(save({...op,operationId:randomUUID(),userId:b}),/owner mismatch/);
    const older={...op,operationId:randomUUID(),occurredAt:new Date(Date.now()-86400000).toISOString(),
      payload:{...op.payload,response:{...answer,value:'Old answer'},selfAssessment:'incorrect'}};
    await save(older);
    let rows=(await db.query('select response,self_assessment from public.v2_answer_history')).rows;
    assert.equal(rows.length,1);assert.equal(rows[0].response.value,'A worked explanation');assert.equal(rows[0].self_assessment,'partial');
    const session={...op,operationId:randomUUID(),type:'v2_session',payload:{moduleKey:'synthetic',contentVersionId:'version_one',appMode:'exam',
      automaticCorrect:0,automaticTotal:0,manualTotal:1,manualCompleted:1,timeTaken:35}};
    await save(session);await save(session);
    assert.equal((await db.query('select count(*)::int as n from public.v2_quiz_sessions')).rows[0].n,1);
    await db.exec('reset role');
    for(const table of ['quiz_sessions','question_performance','answer_history'])
      assert.equal((await db.query(`select count(*)::int as n from public.${table}`)).rows[0].n,0);
    await db.exec('set role authenticated');
    const legacy={operationId:randomUUID(),userId:a,type:'answer',occurredAt:new Date().toISOString(),
      payload:{subject:'synthetic',questionId:'legacy_one',selected:1,correct:true,answerFormat:'canonical-v1'}};
    await db.query('select public.save_progress_operation($1::jsonb)',[JSON.stringify(legacy)]);
    await db.exec('reset role');
    assert.equal((await db.query('select count(*)::int as n from public.answer_history')).rows[0].n,1);
    await db.exec('set role authenticated');
    const invalid={...op,operationId:randomUUID(),payload:{...op.payload,correct:true}};
    await assert.rejects(save(invalid),/Invalid V2 answer/);
    const invalidSession={...session,operationId:randomUUID(),payload:{...session.payload,automaticCorrect:1}};
    await assert.rejects(save(invalidSession),/Invalid V2 session/);
    const forged={...op,operationId:randomUUID(),payload:{...op.payload,response:{...answer,correct:true}}};
    await assert.rejects(save(forged),/Invalid V2 answer/);
    const autoAssessment={...op,operationId:randomUUID(),payload:{...op.payload,
      response:{...answer,mode:'single',value:'a'},selfAssessment:'correct'}};
    await assert.rejects(save(autoAssessment),/Invalid V2 answer/);
    await db.exec('reset role');
    assert.equal((await db.query('select count(*)::int as n from mora_private.progress_receipts where operation_id=$1',[invalid.operationId])).rows[0].n,0);
    assert.equal((await db.query('select count(*)::int as n from mora_private.progress_receipts where operation_id=$1',[invalidSession.operationId])).rows[0].n,0);
    await db.exec('set role authenticated');
    await assert.rejects(db.query('insert into public.v2_answer_history(user_id) values ($1)',[a]),/permission denied/);
    await assert.rejects(db.query('select * from mora_private.progress_receipts'),/permission denied/);
    await db.query("select set_config('request.jwt.claim.sub',$1,false)",[b]);
    assert.equal((await db.query('select * from public.v2_answer_history')).rows.length,0);
    assert.equal((await db.query('select * from public.v2_quiz_sessions')).rows.length,0);
    const other={...op,operationId:randomUUID(),userId:b};await save(other);
    assert.equal((await db.query('select * from public.v2_answer_history')).rows.length,1);
    await db.exec('set role anon');
    await assert.rejects(save(op),/permission denied/);
    await assert.rejects(db.query('select mora_private.save_v2_progress_operation($1::jsonb)',[JSON.stringify(op)]),/permission denied/);
    await assert.rejects(db.query('select * from public.v2_answer_history'),/permission denied/);
  }finally{await db.close();}
});

test('Stage 3b: get_learning_snapshot_bundle enforces SECURITY INVOKER RLS isolation, denies anon, and creates hot composite indexes',async()=>{
  const db=new PGlite(),a=randomUUID(),b=randomUUID();
  try{
    await db.exec(`create role anon; create role authenticated; create role service_role;
      create schema auth; create table auth.users(id uuid primary key);
      create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid $$;
      grant usage on schema auth to authenticated;
      create table public.answer_history(user_id uuid, subject text, question_id text, selected integer, correct boolean, answered_at timestamptz, primary key(user_id,subject,question_id));
      create table public.question_performance(user_id uuid, subject text, question_id text, correct_count int, incorrect_count int, primary key(user_id,question_id));
      create table public.quiz_sessions(id uuid default gen_random_uuid(), user_id uuid, subject text, app_mode text, score int, total int, time_taken int, countdown_limit int, completed_at timestamptz, progress_operation_id uuid);
      create table public.user_achievements(user_id uuid, achievement_id text, progress numeric, unlocked_at timestamptz, primary key(user_id,achievement_id));
      create table public.user_flags(user_id uuid, subject text, question_id text, primary key(user_id,question_id));
      alter table public.answer_history enable row level security;
      alter table public.question_performance enable row level security;
      alter table public.quiz_sessions enable row level security;
      alter table public.user_achievements enable row level security;
      grant select on public.answer_history, public.question_performance, public.quiz_sessions, public.user_achievements to authenticated;
      create policy ah_own on public.answer_history for select to authenticated using (user_id = (select auth.uid()));
      create policy qp_own on public.question_performance for select to authenticated using (user_id = (select auth.uid()));
      create policy qs_own on public.quiz_sessions for select to authenticated using (user_id = (select auth.uid()));
      create policy ua_own on public.user_achievements for select to authenticated using (user_id = (select auth.uid()));`);
    await db.exec(migration('_progress_receipts_and_rate_limits.sql'));
    await db.exec(migration('_v2_personal_progress.sql'));
    await db.exec(migration('_learning_snapshot_rpc_and_indexes.sql'));
    await db.query('insert into auth.users values ($1),($2)',[a,b]);
    const opA=randomUUID(),opB=randomUUID();
    await db.query("insert into public.quiz_sessions(user_id,subject,app_mode,score,total,time_taken,completed_at,progress_operation_id) values ($1,'math','practice',4,5,30,now(),$2),($3,'fluid','exam',2,4,60,now(),$4)",[a,opA,b,opB]);
    await db.query("insert into public.question_performance(user_id,subject,question_id,correct_count,incorrect_count) values ($1,'math','q1',2,0),($2,'fluid','q2',0,1)",[a,b]);
    await db.query("insert into public.answer_history(user_id,subject,question_id,selected,correct,answered_at) values ($1,'math','q1',1,true,now()),($2,'fluid','q2',0,false,now())",[a,b]);
    await db.query("insert into public.user_achievements(user_id,achievement_id,progress,unlocked_at) values ($1,'first_quiz',100,now()),($2,'streak3',50,null)",[a,b]);
    await db.query("insert into public.v2_quiz_sessions(operation_id,user_id,module_key,content_version_id,app_mode,client_automatic_correct,client_automatic_total,manual_total,manual_completed,time_taken,completed_at) values ($1,$2,'cs','v1','practice',3,4,0,0,40,now()),($3,$4,'math','v2','exam',1,2,0,0,20,now())",[randomUUID(),a,randomUUID(),b]);

    // Verify indexes exist
    const idxNames=(await db.query("select indexname from pg_indexes where schemaname='public' and indexname like 'idx_%'")).rows.map(r=>r.indexname);
    for(const expected of ['idx_quiz_sessions_user_completed','idx_answer_history_user_answered','idx_user_flags_user_subject','idx_v2_answer_history_user_module_answered','idx_v2_quiz_sessions_user_module_completed']){
      assert.ok(idxNames.includes(expected),`missing index ${expected}`);
    }

    // Authenticated user A sees ONLY A's data (including progress_operation_id)
    await db.exec('set role authenticated');
    await db.query("select set_config('request.jwt.claim.sub',$1,false)",[a]);
    const resA=(await db.query('select public.get_learning_snapshot_bundle() as bundle')).rows[0].bundle;
    assert.equal(resA.sessions.length,1);
    assert.equal(resA.sessions[0].subject,'math');
    assert.equal(resA.sessions[0].progress_operation_id,opA);
    assert.equal(resA.performance.length,1);
    assert.equal(resA.performance[0].question_id,'q1');
    assert.equal(resA.recentAnswers.length,1);
    assert.equal(resA.achievements.length,1);
    assert.equal(resA.achievements[0].achievement_id,'first_quiz');
    assert.equal(resA.v2Sessions.length,1);
    assert.equal(resA.v2Sessions[0].module_key,'cs');

    // Authenticated user B sees ONLY B's data
    await db.query("select set_config('request.jwt.claim.sub',$1,false)",[b]);
    const resB=(await db.query('select public.get_learning_snapshot_bundle() as bundle')).rows[0].bundle;
    assert.equal(resB.sessions.length,1);
    assert.equal(resB.sessions[0].subject,'fluid');
    assert.equal(resB.v2Sessions[0].module_key,'math');

    // Missing auth.uid() raises 42501 SIGN_IN_REQUIRED
    await db.query("select set_config('request.jwt.claim.sub','',false)");
    await assert.rejects(db.query('select public.get_learning_snapshot_bundle()'),/SIGN_IN_REQUIRED/);

    // Anon is denied EXECUTE permission
    await db.exec('set role anon');
    await assert.rejects(db.query('select public.get_learning_snapshot_bundle()'),/permission denied/);
  }finally{await db.close();}
});

test('Option B: RLS initplan & policy consolidation preserves owner/admin/guest isolation with zero duplicate permissive policies or bare auth.uid()',async()=>{
  const db=new PGlite(),a=randomUUID(),b=randomUUID(),admin=randomUUID();
  try{
    await db.exec(`create role anon; create role authenticated; create role service_role;
      create schema auth; create table auth.users(id uuid primary key);
      create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid $$;
      grant usage on schema auth to anon, authenticated;
      create table public.answer_history(user_id uuid, subject text, question_id text, selected integer, correct boolean, answered_at timestamptz, primary key(user_id,subject,question_id));
      create table public.quiz_sessions(id uuid default gen_random_uuid(), user_id uuid, subject text, app_mode text, score int, total int, time_taken int, completed_at timestamptz);
      create table public.question_performance(user_id uuid, subject text, question_id text, correct_count int, incorrect_count int, primary key(user_id,question_id));
      create table public.user_achievements(user_id uuid, achievement_id text, progress numeric, unlocked_at timestamptz, primary key(user_id,achievement_id));
      create table public.user_daily_activity(user_id uuid, activity_date date, quizzes_completed int, primary key(user_id,activity_date));
      create table public.user_flags(user_id uuid, subject text, question_id text, primary key(user_id,question_id));
      create table public.user_profiles(id uuid primary key, display_name text, is_admin boolean default false, public_profile boolean default false);
      create table public.profiles(id uuid primary key, display_name text);
      create table public.guest_quiz_sessions(id uuid default gen_random_uuid(), user_id uuid, is_linked boolean default false);
      create table public.app_settings(key text primary key, value jsonb);
      create table public.question_reports(id uuid default gen_random_uuid(), user_id uuid, details text);

      create index idx_quiz_sessions_user_completed on public.quiz_sessions(user_id, completed_at desc);
      create index quiz_sessions_user on public.quiz_sessions(user_id, completed_at desc);
      create index idx_question_performance_user_subject on public.question_performance(user_id, subject);
      create index question_perf_user_subject on public.question_performance(user_id, subject);

      alter table public.answer_history enable row level security;
      alter table public.quiz_sessions enable row level security;
      alter table public.question_performance enable row level security;
      alter table public.user_achievements enable row level security;
      alter table public.user_daily_activity enable row level security;
      alter table public.user_flags enable row level security;
      alter table public.user_profiles enable row level security;
      alter table public.profiles enable row level security;
      alter table public.guest_quiz_sessions enable row level security;
      alter table public.app_settings enable row level security;
      alter table public.question_reports enable row level security;

      grant select, insert, update on public.answer_history, public.question_performance, public.user_achievements, public.user_daily_activity, public.user_profiles to authenticated;
      grant select, insert on public.quiz_sessions to authenticated;
      grant select, insert, delete on public.user_flags to authenticated;
      grant select, update on public.profiles to authenticated;
      grant select, insert on public.guest_quiz_sessions to anon, authenticated;
      grant select on public.app_settings, public.user_profiles to anon;
      grant select, insert, update, delete on public.app_settings to authenticated;
      grant select, insert, update on public.question_reports to authenticated;
      grant insert on public.question_reports to anon;

      -- Seed legacy duplicate / bare auth.uid() policies matching live pre-migration state
      create policy "Users can read own answer history" on public.answer_history for select using (auth.uid() = user_id);
      create policy "answer history own read" on public.answer_history for select using (user_id = auth.uid());
      create policy "Users can update own answer history" on public.answer_history for update using (auth.uid() = user_id);
      create policy "Users can read own sessions" on public.quiz_sessions for select using (auth.uid() = user_id);
      create policy "quiz sessions own read" on public.quiz_sessions for select using (user_id = auth.uid());
      create policy "Users can read own performance" on public.question_performance for select using (auth.uid() = user_id);
      create policy "question performance own read" on public.question_performance for select using (user_id = auth.uid());
      create policy "settings public read" on public.app_settings for select using (true);
      create policy "settings admin write" on public.app_settings for all using (coalesce((select is_admin from public.user_profiles where id = auth.uid()), false));
      create policy "guest sessions anonymous insert" on public.guest_quiz_sessions for insert with check (user_id is null and is_linked = false);
      create policy "guest sessions linked user read" on public.guest_quiz_sessions for select using (user_id = auth.uid());
      create policy "question_reports_insert_guest" on public.question_reports for insert to anon with check (user_id is null);
      create policy "question_reports_read_own" on public.question_reports for select to authenticated using (user_id = auth.uid());
      create policy "question_reports_admin_read" on public.question_reports for select to authenticated using (exists (select 1 from public.user_profiles p where p.id = auth.uid() and coalesce(p.is_admin, false) = true));`);

    await db.exec(migration('_rls_initplan_and_policy_consolidation.sql'));

    // 1. Verify duplicate indexes dropped while canonical indexes remain
    const idxs=(await db.query("select indexname from pg_indexes where schemaname='public'")).rows.map(r=>r.indexname);
    assert.ok(idxs.includes('idx_quiz_sessions_user_completed'));
    assert.ok(!idxs.includes('quiz_sessions_user'));
    assert.ok(idxs.includes('idx_question_performance_user_subject'));
    assert.ok(!idxs.includes('question_perf_user_subject'));

    // 2. Verify ZERO bare auth.uid() expressions and ZERO duplicate permissive policies across all 11 tables
    const policies=(await db.query("select tablename, policyname, permissive, roles::text, cmd, coalesce(qual,'') as qual, coalesce(with_check,'') as with_check from pg_policies where schemaname='public'")).rows;
    for(const p of policies){
      const expr=`${p.qual} ${p.with_check}`;
      // Remove initplan-wrapped "( SELECT auth.uid()" before checking for bare auth.uid()
      const unwrapped=expr.replace(/\(\s*SELECT\s+auth\.uid\(\)(?:\s+AS\s+\w+)?\s*\)/gi,'');
      assert.equal(/auth\.uid\s*\(/i.test(unwrapped),false,`Policy ${p.tablename}.${p.policyname} still has bare auth.uid(): ${expr}`);
    }
    const perTableCmdRole=new Map();
    for(const p of policies.filter(x=>x.permissive==='PERMISSIVE')){
      const cmds=p.cmd==='ALL'?['SELECT','INSERT','UPDATE','DELETE']:[p.cmd];
      const roles=p.roles.replace(/[{}]/g,'').split(',').flatMap(r=>r==='public'?['anon','authenticated']:[r]);
      for(const c of cmds){
        for(const r of roles){
          const key=`${p.tablename}:${c}:${r}`;
          assert.equal(perTableCmdRole.has(key),false,`Duplicate permissive policy on ${key}: ${perTableCmdRole.get(key)} and ${p.policyname}`);
          perTableCmdRole.set(key,p.policyname);
        }
      }
    }

    // 3. Seed synthetic rows for Student A, Student B, and Admin
    await db.query('insert into auth.users values ($1),($2),($3)',[a,b,admin]);
    await db.query("insert into public.user_profiles(id,display_name,is_admin,public_profile) values ($1,'Student A',false,false),($2,'Student B',false,true),($3,'Admin',true,false)",[a,b,admin]);
    await db.query("insert into public.answer_history values ($1,'math','q1',1,true,now()),($2,'math','q1',0,false,now())",[a,b]);
    await db.query("insert into public.quiz_sessions(user_id,subject,app_mode,score,total,time_taken,completed_at) values ($1,'math','practice',4,5,30,now()),($2,'fluid','exam',1,5,40,now())",[a,b]);
    await db.query("insert into public.question_performance values ($1,'math','q1',2,0),($2,'math','q1',0,3)",[a,b]);
    await db.query("insert into public.user_achievements values ($1,'a1',100,now()),($2,'a1',50,null)",[a,b]);
    await db.query("insert into public.user_daily_activity values ($1,current_date,2),($2,current_date,1)",[a,b]);
    await db.query("insert into public.user_flags values ($1,'math','q1'),($2,'math','q2')",[a,b]);
    await db.query("insert into public.profiles values ($1,'A'),($2,'B')",[a,b]);
    await db.query("insert into public.guest_quiz_sessions(user_id,is_linked) values ($1,true),($2,true)",[a,b]);
    await db.query("insert into public.app_settings values ('theme','\"light\"'::jsonb)");
    await db.query("insert into public.question_reports(user_id,details) values ($1,'report A'),($2,'report B')",[a,b]);

    // 4. Student A isolation across every table + anti-escalation checks
    await db.exec('set role authenticated');
    await db.query("select set_config('request.jwt.claim.sub',$1,false)",[a]);
    assert.equal((await db.query('select * from public.answer_history')).rows.length,1);
    assert.equal((await db.query('select * from public.quiz_sessions')).rows.length,1);
    assert.equal((await db.query('select * from public.question_performance')).rows.length,1);
    assert.equal((await db.query('select * from public.user_achievements')).rows.length,1);
    assert.equal((await db.query('select * from public.user_daily_activity')).rows.length,1);
    assert.equal((await db.query('select * from public.user_flags')).rows.length,1);
    assert.equal((await db.query('select * from public.profiles')).rows.length,1);
    assert.equal((await db.query('select * from public.guest_quiz_sessions')).rows.length,1);
    assert.equal((await db.query('select * from public.question_reports')).rows.length,1);
    // Student A can read own private profile + Student B public profile, NOT Admin private profile
    const visProfiles=(await db.query('select id from public.user_profiles order by display_name')).rows.map(r=>r.id);
    assert.deepEqual(visProfiles,[a,b]);
    // Student A cannot reassign row ownership on UPDATE (WITH CHECK enforced)
    await assert.rejects(db.query('update public.answer_history set user_id=$1 where user_id=$2',[b,a]),/row-level security/);
    await assert.rejects(db.query('update public.question_performance set user_id=$1 where user_id=$2',[b,a]),/row-level security/);
    await assert.rejects(db.query('update public.profiles set id=$1 where id=$2',[b,a]),/row-level security/);
    // Student A cannot write app_settings or update question_reports
    await assert.rejects(db.query("insert into public.app_settings values('hack','1'::jsonb)"),/row-level security/);
    assert.equal((await db.query("update public.app_settings set value='2'::jsonb returning *")).rows.length,0);
    assert.equal((await db.query("update public.question_reports set details='hijack' returning *")).rows.length,0);
    // Fresh user cannot self-escalate is_admin=true on user_profiles insert
    const newcomer=randomUUID();
    await db.exec('reset role');
    await db.query('insert into auth.users values ($1)',[newcomer]);
    await db.exec('set role authenticated');
    await db.query("select set_config('request.jwt.claim.sub',$1,false)",[newcomer]);
    await assert.rejects(db.query("insert into public.user_profiles(id,display_name,is_admin) values ($1,'Evil',true)",[newcomer]),/row-level security/);
    await db.query("insert into public.user_profiles(id,display_name,is_admin) values ($1,'Good',false)",[newcomer]);

    // 5. Admin can read all question_reports and write app_settings
    await db.query("select set_config('request.jwt.claim.sub',$1,false)",[admin]);
    assert.equal((await db.query('select * from public.question_reports')).rows.length,2);
    assert.equal((await db.query("update public.app_settings set value='\"updated\"'::jsonb returning *")).rows.length,1);

    // 6. Anon can read app_settings and public profiles + submit guest report/session, NEVER read private profiles/tables
    await db.exec('set role anon');
    await db.query("select set_config('request.jwt.claim.sub','',false)");
    assert.equal((await db.query('select * from public.app_settings')).rows.length,1);
    const anonProfiles=(await db.query('select id from public.user_profiles')).rows.map(r=>r.id);
    assert.deepEqual(anonProfiles,[b]);
    await db.query("insert into public.question_reports(user_id,details) values (null,'guest report')");
    await assert.rejects(db.query("insert into public.question_reports(user_id,details) values ($1,'forged')",[a]),/row-level security/);
    await db.query('insert into public.guest_quiz_sessions(user_id,is_linked) values (null,false)');
    assert.equal((await db.query('select * from public.guest_quiz_sessions')).rows.length,0);
  }finally{await db.close();}
});
