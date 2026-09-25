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
      create table public.quiz_sessions(id uuid default gen_random_uuid(), user_id uuid, subject text, app_mode text, score int, total int, time_taken int, countdown_limit int, completed_at timestamptz);`);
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
