const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {PGlite}=require('@electric-sql/pglite');
test('12.2 shared identities: permissions, mapping, duplicate links, publication and immutable history',async()=>{
 const db=new PGlite();try{
 await db.exec(`create role anon;create role authenticated;create schema auth;grant usage on schema auth to anon,authenticated;
 create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
 create table public.user_profiles(id uuid primary key,is_admin boolean);
 insert into public.user_profiles values('00000000-0000-0000-0000-000000000001',true);
 create table public.answer_history(subject text,question_id text);insert into public.answer_history values('math','synthetic');`);
 const dir=path.join(__dirname,'../supabase/migrations');
 for(const suffix of ['dynamic_curriculum','shared_curriculum_identities']){
  await db.exec(fs.readFileSync(path.join(dir,fs.readdirSync(dir).find(f=>f.endsWith('_'+suffix+'.sql'))),'utf8'));
  if(suffix==='dynamic_curriculum')await db.exec("insert into public.curriculum_semesters(id,label,status,kind) values('sem4','Legacy semester','published','departmental');insert into public.curriculum_departments(id,label,status,semester_id) values('legacy_electrical','Electrical','published','sem4');");
 }
 await db.exec(`set role authenticated;select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000001',false);`);
 let rev=2;
 const write=async(e,a,id,p)=>{const r=await db.query('select public.curriculum_write($1,$2,$3,$4,$5) as r',[e,a,id,p,rev]);rev=Number(r.rows[0].r);};
 const snap=async(admin=false)=>(await db.query('select public.curriculum_snapshot($1) as c',[admin])).rows[0].c;
 assert.equal((await snap(true)).departments[0].identity_id,null,'migration never guesses mappings');
 await write('department_identities','create','electrical',{label:'Electrical'});
 await assert.rejects(write('department_identities','create','duplicate_identity',{label:' electrical '}),/unique/);
 await assert.rejects(write('departments','update','legacy_electrical',{identity_id:'electrical'}),/IDENTITY_NOT_PUBLISHED/);
 await write('department_identities','update','electrical',{status:'published'});
 await write('departments','update','legacy_electrical',{identity_id:'electrical'});
 for(const sem of ['sem2','sem3']){
  await write('semesters','create',sem,{label:sem,kind:'departmental',status:'published'});
  await write('departments','create',sem+'_electrical',{semester_id:sem,identity_id:'electrical',status:'published'});
  await write('placements','create',sem+'_math',{semester_id:sem,department_id:sem+'_electrical',module_id:'math',status:'published'});
 }
 await assert.rejects(write('departments','create','duplicate',{semester_id:'sem2',identity_id:'electrical'}),/unique/);
 await assert.rejects(write('departments','create','unlinked',{semester_id:'sem2',label:'Electrical'}),/IDENTITY_REQUIRED/);
 await assert.rejects(write('departments','update','sem2_electrical',{identity_id:null}),/IMMUTABLE/);
 await assert.rejects(write('placements','update','sem2_math',{module_id:'fluid'}),/IMMUTABLE/);
 await assert.rejects(db.query("select public.curriculum_write('modules','update','math','{}',1)"),/CATALOG_CONFLICT/);
 await write('department_identities','update','electrical',{label:'Renamed Electrical'});
 assert.ok((await snap()).departments.every(d=>d.label==='Renamed Electrical'));
 await write('stream_identities','create','power',{label:'Power',department_identity_id:'electrical',status:'published'});
 await write('streams','create','power2',{department_id:'sem2_electrical',identity_id:'power',status:'published'});
 await write('department_identities','create','other',{label:'Other',status:'published'});
 await write('stream_identities','create','other_stream',{label:'Other stream',department_identity_id:'other',status:'published'});
 await assert.rejects(write('streams','create','wrong_stream',{department_id:'sem2_electrical',identity_id:'other_stream'}),/STREAM_IDENTITY_PARENT_MISMATCH/);
 await write('departments','update','sem2_electrical',{sort_order:12});
 await write('department_identities','archive','electrical',{});
 assert.equal((await snap()).departments.length,0);assert.equal((await snap()).streams.length,0);
 assert.equal((await snap()).placements.length,4);assert.equal((await snap(true)).departments.length,3);
 await assert.rejects(write('department_identities','update','electrical',{label:'No'}),/ARCHIVED_READ_ONLY/);
 await write('placements','archive','sem2_math',{});
 for(const role of ['anon','authenticated']){
  await db.exec('reset role;set role '+role);await db.query("select set_config('request.jwt.claim.sub','',false)");
  assert.equal((await snap()).departments.length,0);
  await assert.rejects(snap(true),/ADMIN_REQUIRED/);
  await assert.rejects(write('modules','update','math',{label:'No'}),/permission denied|ADMIN_REQUIRED/);
  for(const table of ['curriculum_department_identities','curriculum_stream_identities']){
   await assert.rejects(db.exec('insert into public.'+table+"(id,label) values('evil','Evil')"),/permission denied/);
   await assert.rejects(db.exec('delete from public.'+table),/permission denied/);
   await assert.rejects(db.exec('update public.'+table+" set label='No'"),/permission denied/);
  }
  assert.equal((await db.query('select * from public.curriculum_departments')).rows.length,0);
  assert.equal((await db.query('select * from public.curriculum_placements')).rows.length,4);
 }
 await db.exec('reset role');assert.deepEqual((await db.query('select * from public.answer_history')).rows,[{subject:'math',question_id:'synthetic'}]);
 }finally{await db.close();}
});
