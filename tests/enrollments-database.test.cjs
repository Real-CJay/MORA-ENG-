const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {PGlite}=require('@electric-sql/pglite');

const userA='00000000-0000-0000-0000-000000000001';
const userB='00000000-0000-0000-0000-000000000002';
const directory=path.join(__dirname,'../supabase/migrations');
const migration=suffix=>fs.readFileSync(path.join(directory,
  fs.readdirSync(directory).find(name=>name.endsWith('_'+suffix+'.sql'))),'utf8');

test('module enrollment is account-owned, unique, published-only and independent of progress',async()=>{
  const db=new PGlite();
  try{
    await db.exec(`create role anon;create role authenticated;
      create schema auth;grant usage on schema auth to anon,authenticated;
      create table auth.users(id uuid primary key);
      insert into auth.users values('${userA}'),('${userB}');
      create function auth.uid() returns uuid language sql stable as $$
        select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
      create table public.user_profiles(id uuid primary key,is_admin boolean not null default false);
      insert into public.user_profiles values('${userA}',false),('${userB}',false);
      create table public.answer_history(subject text,question_id text);
      insert into public.answer_history values('math','synthetic_progress');`);
    for(const suffix of ['dynamic_curriculum','shared_curriculum_identities',
      'curriculum_units_and_papers','curriculum_content_placement_ownership',
      'department_owned_modules','user_module_enrollments'])await db.exec(migration(suffix));
    const role=async(name,id='')=>{await db.exec('reset role;set role '+name);
      await db.query("select set_config('request.jwt.claim.sub',$1,false)",[id]);};
    const own=()=>db.query('select module_id from public.user_module_enrollments order by module_id');
    await role('authenticated',userA);
    await db.query('insert into public.user_module_enrollments(user_id,module_id) values($1,$2)',[userA,'math']);
    await assert.rejects(db.query('insert into public.user_module_enrollments(user_id,module_id) values($1,$2)',[userA,'math']),/unique|duplicate/i);
    assert.deepEqual( (await own()).rows.map(r=>r.module_id),['math']);
    await assert.rejects(db.query('insert into public.user_module_enrollments(user_id,module_id) values($1,$2)',[userB,'fluid']),/row-level security|permission denied/i);
    await assert.rejects(db.query("update public.user_module_enrollments set module_id='fluid'"),/permission denied/i);
    await role('authenticated',userB);
    assert.equal((await own()).rows.length,0);
    await db.query('insert into public.user_module_enrollments(user_id,module_id) values($1,$2)',[userB,'math']);
    assert.equal((await own()).rows.length,1);
    await db.query('delete from public.user_module_enrollments where user_id=$1',[userA]);
    await role('authenticated',userA);
    assert.equal((await own()).rows.length,1,'other account could not remove A');
    await role('anon');
    await assert.rejects(own(),/permission denied/i);
    await assert.rejects(db.query('insert into public.user_module_enrollments(user_id,module_id) values($1,$2)',[userA,'fluid']),/permission denied/i);
    await role('authenticated',userA);
    await db.exec('reset role');
    await db.exec("insert into public.curriculum_modules(id,label,status) values('draft_module','Draft','draft');");
    await db.exec("insert into public.curriculum_placements(id,module_id,semester_id,status) values('draft_placement','draft_module','sem1','draft');");
    await role('authenticated',userA);
    await assert.rejects(db.query('insert into public.user_module_enrollments(user_id,module_id) values($1,$2)',[userA,'draft_module']),/row-level security/i);
    await db.exec('reset role');
    await db.exec(`update public.user_profiles set is_admin=true where id='${userA}'`);
    await role('authenticated',userA);
    await assert.rejects(db.query('insert into public.user_module_enrollments(user_id,module_id) values($1,$2)',[userA,'draft_module']),/row-level security/i,
      'an admin account cannot enroll in its visible draft');
    await db.exec('reset role');
    await db.exec(`update public.user_profiles set is_admin=false where id='${userA}'`);
    await db.exec("insert into public.curriculum_semesters(id,label,status,kind) values('sem2','Semester 2','published','departmental');");
    await db.exec("insert into public.curriculum_department_identities(id,label,status) values('mechanical','Mechanical','published');");
    await db.exec("insert into public.curriculum_departments(id,label,status,semester_id,identity_id) values('mech2','Mechanical','published','sem2','mechanical');");
    await db.exec("insert into public.curriculum_placements(id,module_id,semester_id,department_id,status) values('shared_math2','math','sem2','mech2','published');");
    await role('authenticated',userA);
    await assert.rejects(db.query('insert into public.user_module_enrollments(user_id,module_id) values($1,$2)',[userA,'math']),/unique|duplicate/i,'second placement still has one enrollment');
    await db.exec('reset role');
    await db.exec("update public.curriculum_modules set status='archived' where id='math'");
    await role('authenticated',userA);
    assert.equal((await own()).rows.length,1,'archiving retains selection');
    await db.query('delete from public.user_module_enrollments where user_id=$1 and module_id=$2',[userA,'math']);
    assert.equal((await own()).rows.length,0);
    await db.exec('reset role');
    assert.deepEqual((await db.query('select * from public.answer_history')).rows,
      [{subject:'math',question_id:'synthetic_progress'}]);
  }finally{await db.close();}
});
