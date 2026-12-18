// Isolated PGlite verification; no hosted Supabase connection or real content.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {randomUUID}=require('node:crypto');
const {PGlite}=require('@electric-sql/pglite');
const migrations=path.join(__dirname,'../supabase/migrations');
const migration=suffix=>fs.readFileSync(path.join(migrations,
  fs.readdirSync(migrations).find(name=>name.endsWith(suffix))),'utf8');
test('attempt links retain exact old answers with owner-only paged review',async()=>{
  const db=new PGlite(),a=randomUUID(),b=randomUUID();
  try{
    await db.exec(`create role anon; create role authenticated; create role service_role;
      create schema auth; create table auth.users(id uuid primary key);
      create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid $$;
      grant usage on schema auth to authenticated;
      create table public.answer_history(user_id uuid, subject text, question_id text, selected integer, correct boolean, answered_at timestamptz, primary key(user_id,subject,question_id));
      create table public.question_performance(user_id uuid, subject text, question_id text, correct_count int, incorrect_count int, primary key(user_id,question_id));
      create table public.quiz_sessions(id uuid default gen_random_uuid(), user_id uuid, subject text, app_mode text, score int, total int, time_taken int, countdown_limit int, completed_at timestamptz);`);
    for(const suffix of ['_progress_receipts_and_rate_limits.sql','_v2_personal_progress.sql','_v2_attempt_answer_links.sql','_v2_assisted_attempts.sql'])
      await db.exec(migration(suffix));
    await db.query('insert into auth.users values ($1),($2)',[a,b]);
    await db.exec('set role authenticated');
    await db.query("select set_config('request.jwt.claim.sub',$1,false)",[a]);
    const save=operation=>db.query('select public.save_v2_progress_operation($1::jsonb) as result',[JSON.stringify(operation)]);
    const review=(id,offset=0,limit=100)=>db.query(
      'select public.load_v2_attempt_review($1::uuid,$2::integer,$3::integer) as result',[id,offset,limit]);
    const s1=randomUUID(),s2=randomUUID(),base=new Date(Date.now()-60000).toISOString();
    const answer=(sessionId,value,when=base)=>({operationId:randomUUID(),userId:a,type:'v2_answer',occurredAt:when,
      payload:{moduleKey:'synthetic',contentVersionId:'version_one',questionId:'q_one',
        response:{formatVersion:2,contentVersionId:'version_one',questionId:'q_one',mode:'single',value},
        selfAssessment:null,sessionId,position:1}});
    const sources=[{placementId:'place_one',bucket:'pastPaper',entryId:'paper_one',versionId:'version_one'}];
    const session=sessionId=>({operationId:sessionId,userId:a,type:'v2_session',occurredAt:new Date().toISOString(),
      payload:{moduleKey:'synthetic',contentVersionId:'version_one',appMode:'exam',automaticCorrect:0,
        automaticTotal:1,manualTotal:0,manualCompleted:0,timeTaken:35,sources}});
    const first=answer(s1,'A');
    await save(first);const firstSession=session(s1);await save(firstSession);
    const second=answer(s2,'B',new Date(Date.now()-30000).toISOString());
    await save(second);await save(session(s2));
    assert.equal((await review(s1)).rows[0].result.answers[0].response.value,'A');
    assert.equal((await review(s2)).rows[0].result.answers[0].response.value,'B');
    assert.equal((await review(s1,1)).rows[0].result.answers.length,0);
    assert.equal((await review(s1)).rows[0].result.session.source_versions[0].versionId,'version_one');
    assert.equal((await save(first)).rows[0].result.duplicate,true);
    await assert.rejects(save({...first,payload:{...first.payload,sessionId:s2}}),/another attempt/);
    await assert.rejects(save({...first,payload:{...first.payload,position:2}}),/another attempt/);
    await assert.rejects(save({...firstSession,payload:{...firstSession.payload,
      sources:[{...sources[0],entryId:'other'}]}}),/different sources/);
    const mastery=async()=> (await db.query("select response->'value' as value from public.v2_answer_history where question_id='q_one'")).rows[0]?.value;
    const skipped=randomUUID();
    await save(answer(skipped,null,new Date(Date.now()-20000).toISOString()));await save(session(skipped));
    assert.equal(await mastery(),null);
    await db.exec('reset role');
    await db.exec(migration('_v2_mastery_nonblank.sql'));
    await db.exec('set role authenticated');
    assert.equal(await mastery(),'B');
    for(const value of [null,'','  ',[],['','  ']]){
      const retry=randomUUID(),op=answer(retry,value,new Date(Date.now()-10000).toISOString());
      if(Array.isArray(value))op.payload.response.mode='text';
      await save(op);await save(session(retry));
      assert.equal(await mastery(),'B');
      assert.deepEqual((await review(retry)).rows[0].result.answers[0].response.value,value);
      assert.equal((await save(op)).rows[0].result.duplicate,true);
    }
    assert.equal((await review(skipped)).rows[0].result.answers[0].response.value,null);
    const assistedSession=session(randomUUID());assistedSession.payload.assisted=true;
    await save(assistedSession);
    assert.equal((await db.query('select assisted from public.v2_quiz_sessions where operation_id=$1',[assistedSession.operationId])).rows[0].assisted,true);
    assert.equal((await save(assistedSession)).rows[0].result.duplicate,true);
    await assert.rejects(save({...assistedSession,payload:{...assistedSession.payload,assisted:false}}),/different assisted status/);
    await assert.rejects(save({...session(randomUUID()),payload:{...session(randomUUID()).payload,assisted:'yes'}}),/Invalid V2 assisted status/);
    assert.equal((await db.query('select assisted from public.v2_quiz_sessions where operation_id=$1',[s1])).rows[0].assisted,false);
    const manySources=[...sources,...Array.from({length:99},(_,i)=>({placementId:'place_one',bucket:'pastPaper',entryId:'paper_'+i,versionId:'version_'+i}))];
    const manyId=randomUUID(),manySession=session(manyId);manySession.payload.sources=manySources;
    await save(answer(manyId,'A'));await save(manySession);
    assert.deepEqual((await review(manyId)).rows[0].result.session.source_versions,manySources);
    assert.equal((await review(manyId)).rows[0].result.answers[0].response.contentVersionId,'version_one');
    const overLimit=session(randomUUID());overLimit.payload.sources=[...manySources,{...sources[0],entryId:'paper_extra'}];
    await assert.rejects(save(overLimit),/Invalid V2 attempt sources/);
    const manual=assessment=>({operationId:randomUUID(),userId:a,type:'v2_answer',
      occurredAt:new Date(Date.now()+(assessment?1000:0)).toISOString(),payload:{moduleKey:'synthetic',
        contentVersionId:'version_one',questionId:'q_written',response:{formatVersion:2,
          contentVersionId:'version_one',questionId:'q_written',mode:'self_mark',value:'My work'},
        selfAssessment:assessment,sessionId:s1,position:2}});
    await save(manual(null));await save(manual('partial'));
    assert.equal((await review(s1)).rows[0].result.answers[1].selfAssessment,'partial');
    assert.equal((await review(s1)).rows[0].result.total,2);
    assert.equal((await review(s1,1,1)).rows[0].result.answers[0].position,2);
    await assert.rejects(review(s1,0,101),/Invalid V2 review request/);
    await assert.rejects(save({...session(randomUUID()),payload:{...session(randomUUID()).payload,
      sources:[{...sources[0],versionId:'different'}]}}),/Primary V2 source mismatch/);
    await assert.rejects(save({...session(randomUUID()),payload:{...session(randomUUID()).payload,
      sources:'not an array'}}),/Invalid V2 attempt sources/);
    await assert.rejects(db.query('select * from mora_private.v2_answer_attempt_links'),/permission denied/);
    await db.query("select set_config('request.jwt.claim.sub',$1,false)",[b]);
    await assert.rejects(review(s1),/not found/);
    assert.equal((await db.query('select * from public.v2_quiz_sessions')).rows.length,0);
    await db.exec('set role anon');
    await assert.rejects(review(s1),/permission denied/);
  }finally{await db.close();}
});
