// Stage 13.4: isolated synthetic integration of actual enrollment/curriculum/progress SQL.
const {test}=require('node:test'),assert=require('node:assert/strict');
const {PGlite}=require('@electric-sql/pglite');
const {randomUUID}=require('node:crypto');
const fs=require('node:fs'),path=require('node:path');
const directory=path.join(__dirname,'../supabase/migrations');
const migration=suffix=>fs.readFileSync(path.join(directory,
  fs.readdirSync(directory).find(name=>name.endsWith('_'+suffix+'.sql'))),'utf8');

test('unenroll, re-enroll, rename and shared/archive transitions preserve legacy and V2 history, receipts and review',async()=>{
  const db=new PGlite(),a=randomUUID(),b=randomUUID();
  try{
    await db.exec(`create role anon;create role authenticated;create role service_role;
      create schema auth;create table auth.users(id uuid primary key);
      grant usage on schema auth to anon,authenticated;
      create function auth.uid() returns uuid language sql stable as $$
        select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
      create table public.user_profiles(id uuid primary key,is_admin boolean not null default false);
      create table public.answer_history(user_id uuid,subject text,question_id text,selected integer,
        correct boolean,answered_at timestamptz,primary key(user_id,subject,question_id));
      create table public.question_performance(user_id uuid,subject text,question_id text,
        correct_count int,incorrect_count int,primary key(user_id,question_id));
      create table public.quiz_sessions(id uuid default gen_random_uuid(),user_id uuid,subject text,
        app_mode text,score int,total int,time_taken int,countdown_limit int,completed_at timestamptz);`);
    for(const suffix of ['progress_receipts_and_rate_limits','v2_personal_progress','v2_attempt_answer_links',
      'dynamic_curriculum','shared_curriculum_identities','curriculum_units_and_papers',
      'curriculum_content_placement_ownership','department_owned_modules','user_module_enrollments','semester_enrollment_defaults'])
      await db.exec(migration(suffix));
    await db.query('insert into auth.users values($1),($2)',[a,b]);
    await db.query('insert into public.user_profiles values($1,true),($2,false)',[a,b]);
    await db.exec(`insert into public.curriculum_semesters(id,label,status,kind) values('sem2','Synthetic semester','published','departmental');
      insert into public.curriculum_department_identities(id,label,status) values('synthetic_department','Synthetic department','published');
      insert into public.curriculum_departments(id,label,status,semester_id,identity_id)
        values('synthetic_department2','Synthetic department','published','sem2','synthetic_department');
      insert into public.curriculum_stream_identities(id,label,status,department_identity_id)
        values('synthetic_stream','Synthetic stream','published','synthetic_department');
      insert into public.curriculum_streams(id,label,status,department_id,identity_id)
        values('synthetic_stream2','Synthetic stream','published','synthetic_department2','synthetic_stream');
      insert into public.curriculum_placements(id,module_id,semester_id,department_id,stream_id,status)
        values('shared_math2','math','sem2','synthetic_department2','synthetic_stream2','published');`);
    const role=async id=>{await db.exec('reset role;set role authenticated');
      await db.query("select set_config('request.jwt.claim.sub',$1,false)",[id]);};
    const save=async operation=>(await db.query('select public.'+
      (operation.type.startsWith('v2_')?'save_v2_progress_operation':'save_progress_operation')+
      '($1::jsonb) as result',[JSON.stringify(operation)])).rows[0].result;
    const now=new Date(Date.now()-1000).toISOString();
    const operation=(owner,type,payload)=>({operationId:randomUUID(),userId:owner,type,occurredAt:now,payload});
    const legacy=operation(a,'answer',{subject:'math',questionId:'__dev_synthetic_shared',selected:1,correct:true,answerFormat:'canonical-v1'});
    const legacySession=operation(a,'session',{subject:'math',appMode:'pastpaper',score:1,total:1,timeTaken:12,countdownLimit:0});
    const oldAttempt=randomUUID(),newAttempt=randomUUID();
    const v2Answer=(owner,version,value,attempt)=>operation(owner,'v2_answer',{
      moduleKey:'math',contentVersionId:version,questionId:'__dev_synthetic_v2_shared',
      response:{formatVersion:2,contentVersionId:version,questionId:'__dev_synthetic_v2_shared',mode:'single',value},
      selfAssessment:null,sessionId:attempt,position:1});
    const v2Session=(owner,version,attempt,placementId)=>({...operation(owner,'v2_session',{
      moduleKey:'math',contentVersionId:version,appMode:'exam',automaticCorrect:0,automaticTotal:1,
      manualTotal:0,manualCompleted:0,timeTaken:17,
      sources:[{placementId,bucket:'pastPaper',entryId:'__dev_synthetic_paper',versionId:version}]}),operationId:attempt});
    await role(a);await save(legacy);await save(legacySession);
    const oldAnswer=v2Answer(a,'synthetic_version_one','a',oldAttempt);
    await save(oldAnswer);await save(v2Session(a,'synthetic_version_one',oldAttempt,'sem1_math'));
    await save(v2Answer(a,'synthetic_version_two','b',newAttempt));
    await save(v2Session(a,'synthetic_version_two',newAttempt,'shared_math2'));
    await db.query('insert into public.user_module_enrollments(user_id,module_id) values($1,$2)',[a,'math']);
    await role(b);
    await save(operation(b,'answer',{...legacy.payload,selected:0,correct:false}));
    await save(v2Answer(b,'synthetic_version_one','other',randomUUID()));
    await db.query('insert into public.user_module_enrollments(user_id,module_id) values($1,$2)',[b,'math']);

    const tables=['public.answer_history','public.question_performance','public.quiz_sessions',
      'public.v2_answer_history','public.v2_quiz_sessions','mora_private.progress_receipts','mora_private.v2_answer_attempt_links'];
    const snapshot=async()=>{
      await db.exec('reset role');const result={};
      for(const table of tables)result[table]=(await db.query(
        `select coalesce(jsonb_agg(to_jsonb(t) order by to_jsonb(t)::text),'[]'::jsonb) as rows from ${table} t`)).rows[0].rows;
      return result;
    };
    const before=await snapshot();
    const unchanged=async label=>assert.deepEqual(await snapshot(),before,label);
    await role(a);
    const enrollmentRevision=Number((await db.query('select revision from public.curriculum_revision')).rows[0].revision);
    await db.query("select public.curriculum_write('placements','update','sem1_math','{\"auto_enroll\":true}'::jsonb,$1)",[enrollmentRevision]);
    await db.query('select public.enroll_semester($1,$2)',['sem1',a]);
    await db.query('select public.enroll_semester($1,$2,$3,$4)',['sem2',a,'synthetic_department2','synthetic_stream2']);
    assert.equal((await db.query('select * from public.user_module_enrollments')).rows.length,1,'shared automatic module retains one enrollment');
    await unchanged('semester joins and automatic defaults preserve legacy/V2 history, owning versions, counters and receipts');
    await role(a);
    await db.query("delete from public.user_semester_enrollments where semester_id='sem1'");
    await db.query('select public.enroll_semester($1,$2)',['sem1',a]);
    await unchanged('leaving and rejoining a semester preserves all recorded progress');
    await role(a);
    await db.query('delete from public.user_module_enrollments where user_id=$1 and module_id=$2',[a,'math']);
    assert.equal((await db.query('select * from public.user_module_enrollments')).rows.length,0);
    await db.query('select public.enroll_semester($1,$2)',['sem1',a]);
    assert.equal((await db.query('select * from public.user_module_enrollments')).rows.length,0,'repeat join preserves removal of automatic module');
    await unchanged('unenrollment preserves every progress table and receipt');
    await role(a);
    await db.query('insert into public.user_module_enrollments(user_id,module_id) values($1,$2)',[a,'math']);
    await unchanged('re-enrollment reuses original history');

    await role(a);
    let revision=Number((await db.query('select revision from public.curriculum_revision')).rows[0].revision);
    const write=async(entity,id,patch,action='update')=>{
      const row=(await db.query('select public.curriculum_write($1,$2,$3,$4::jsonb,$5) as revision',
        [entity,action,id,JSON.stringify(patch),revision])).rows[0];revision=Number(row.revision);
    };
    await write('modules','math',{label:'Renamed synthetic module'});
    await write('department_identities','synthetic_department',{label:'Renamed synthetic department'});
    await write('stream_identities','synthetic_stream',{label:'Renamed synthetic stream'});
    const catalog=(await db.query('select public.curriculum_snapshot(false) as catalog')).rows[0].catalog;
    assert.equal(catalog.placements.filter(p=>p.module_id==='math').length,2);
    assert.equal(catalog.modules.find(m=>m.id==='math').label,'Renamed synthetic module');
    await unchanged('shared labels and multiple placements retain one module history');
    await role(a);
    assert.equal((await save(legacy)).duplicate,true);assert.equal((await save(oldAnswer)).duplicate,true);
    await unchanged('receipt retry after renaming does not add attempts or counters');
    await role(a);
    await write('placements','shared_math2',{},'archive');
    await write('modules','math',{},'archive');
    await db.query('delete from public.user_module_enrollments where user_id=$1 and module_id=$2',[a,'math']);
    await assert.rejects(db.query('insert into public.user_module_enrollments(user_id,module_id) values($1,$2)',[a,'math']),/row-level security/i);
    const review=async id=>(await db.query('select public.load_v2_attempt_review($1::uuid,0,100) as review',[id])).rows[0].review;
    assert.equal((await review(oldAttempt)).answers[0].response.value,'a');
    assert.equal((await review(newAttempt)).answers[0].response.value,'b');
    assert.equal((await review(oldAttempt)).session.source_versions[0].versionId,'synthetic_version_one');
    assert.equal((await db.query('select * from public.v2_answer_history')).rows.length,2);
    await role(b);
    assert.equal((await db.query('select * from public.user_module_enrollments')).rows.length,1);
    assert.equal((await db.query('select * from public.v2_answer_history')).rows.length,1);
    await assert.rejects(review(oldAttempt),/not found/i);
    await unchanged('archive, unenroll and other-account reads retain both accounts and historical versions');
  }finally{await db.close();}
});
