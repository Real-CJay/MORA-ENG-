const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {PGlite}=require('@electric-sql/pglite');
const a='00000000-0000-0000-0000-000000000001',b='00000000-0000-0000-0000-000000000002';
const dir=path.join(__dirname,'../supabase/migrations');
const migration=suffix=>fs.readFileSync(path.join(dir,fs.readdirSync(dir).find(f=>f.endsWith('_'+suffix+'.sql'))),'utf8');
test('semester defaults are atomic, scoped, owner-only, removable and independent of progress',async()=>{
 const db=new PGlite();try{
  await db.exec(`create role anon;create role authenticated;create schema auth;grant usage on schema auth to anon,authenticated;
   create table auth.users(id uuid primary key);insert into auth.users values('${a}'),('${b}');
   create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
   create table public.user_profiles(id uuid primary key,is_admin boolean default false);insert into public.user_profiles values('${a}',true),('${b}',false);
   create table public.answer_history(question_id text);insert into public.answer_history values('__dev_synthetic_preserved');`);
  for(const suffix of ['dynamic_curriculum','shared_curriculum_identities','curriculum_units_and_papers',
   'curriculum_content_placement_ownership','department_owned_modules','user_module_enrollments','semester_enrollment_defaults'])await db.exec(migration(suffix));
  let actor;
  const role=async(name,id='')=>{actor=id;await db.exec('reset role;set role '+name);await db.query("select set_config('request.jwt.claim.sub',$1,false)",[id]);};
  const join=(sem,dep=null,stream=null)=>db.query('select public.enroll_semester($1,$2,$3,$4)',[sem,actor||null,dep,stream]);
  const modules=async()=>(await db.query('select module_id from public.user_module_enrollments order by module_id')).rows.map(r=>r.module_id);
  await role('authenticated',a);
  let rev=Number((await db.query('select revision from public.curriculum_revision')).rows[0].revision);
  const write=(patch,revision=rev)=>db.query("select public.curriculum_write('placements','update','sem1_math',$1::jsonb,$2) as revision",[JSON.stringify(patch),revision]);
  assert.equal((await db.query("select auto_enroll from public.curriculum_placements where id='sem1_math'")).rows[0].auto_enroll,false);
  rev=Number((await write({auto_enroll:true})).rows[0].revision);
  await assert.rejects(write({auto_enroll:false},rev-1),/CATALOG_CONFLICT/);
  await assert.rejects(write({auto_enroll:'true'}),/INVALID_CATALOG_WRITE/);
  const catalog=(await db.query('select public.curriculum_snapshot(false) as data')).rows[0].data;
  assert.equal(catalog.placements.find(p=>p.id==='sem1_math').auto_enroll,true);
  await role('authenticated',b);
  await assert.rejects(db.query('select public.enroll_semester($1,$2)',['sem1',a]),/SIGN_IN_REQUIRED/,'a request pinned to account A cannot enroll account B');
  await assert.rejects(write({auto_enroll:false}),/ADMIN_REQUIRED|permission denied/);
  await join('sem1');assert.deepEqual(await modules(),['math']);
  await db.query("delete from public.user_module_enrollments where module_id='math'");
  await join('sem1');assert.deepEqual(await modules(),[],'duplicate join does not re-add an opted-out default');
  await assert.rejects(db.query('insert into public.user_semester_enrollments(user_id,semester_id) values($1,$2)',[a,'sem1']),/row-level security/);
  await assert.rejects(db.query("update public.user_semester_enrollments set semester_id='sem2'"),/permission denied/);
  await role('authenticated',a);assert.equal((await db.query('select * from public.user_semester_enrollments')).rows.length,0);
  await db.query('delete from public.user_semester_enrollments where user_id=$1',[b]);
  await role('authenticated',b);assert.equal((await db.query('select * from public.user_semester_enrollments')).rows.length,1);
  await db.exec('reset role');
  await db.exec(`insert into public.curriculum_semesters(id,label,status,kind) values('sem2','Synthetic semester','published','departmental'),('sem3','Synthetic draft','draft','common');
   insert into public.curriculum_departments(id,label,status,semester_id) values('dep_a','A','published','sem2'),('dep_b','B','published','sem2');
   insert into public.curriculum_streams(id,label,status,department_id) values('stream_a','A stream','published','dep_a');
   insert into public.curriculum_placements(id,module_id,semester_id,department_id,stream_id,status,auto_enroll) values
    ('common_default','fluid','sem2',null,null,'published',true),('department_default','math','sem2','dep_a',null,'published',true),
    ('other_department','materials','sem2','dep_b',null,'published',true),('stream_default','mechanics','sem2','dep_a','stream_a','published',true),
    ('draft_default','materials','sem2','dep_a',null,'draft',true);`);
  await role('authenticated',b);await join('sem2','dep_a','stream_a');assert.deepEqual(await modules(),['fluid','math','mechanics']);
  await assert.rejects(join('sem2','dep_b'),/SEMESTER_ALREADY_JOINED/);
  await assert.rejects(join('sem3'),/row-level security/);
  await role('authenticated',a);await join('sem2','dep_b');assert.deepEqual(await modules(),['fluid','materials'],'other department/stream defaults excluded');
  await db.query("delete from public.user_semester_enrollments where semester_id='sem2'");assert.deepEqual(await modules(),['fluid','materials']);
  await assert.rejects(join('sem2','dep_b','stream_a'),/row-level security|foreign key/);
  assert.equal((await db.query('select * from public.user_semester_enrollments')).rows.length,0,'failed join rolls back membership');
  await role('anon');await assert.rejects(join('sem1'),/permission denied/);await assert.rejects(db.query('select * from public.user_semester_enrollments'),/permission denied/);
  await db.exec('reset role');assert.deepEqual((await db.query('select * from public.answer_history')).rows,[{question_id:'__dev_synthetic_preserved'}]);
 }finally{await db.close();}
});
