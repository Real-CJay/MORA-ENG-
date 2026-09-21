const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const fixture=require('./curriculum-fixture.cjs');
const {PGlite}=require('@electric-sql/pglite');
const admin='00000000-0000-0000-0000-000000000001';
const student='00000000-0000-0000-0000-000000000002';

test('units and papers: additive migration, ownership, permissions, keys and revision safety',async t=>{
 const db=new PGlite();
 try {
  await db.exec(`create role anon;create role authenticated;
   create schema auth;grant usage on schema auth to anon,authenticated;
   create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
   create table public.user_profiles(id uuid primary key,is_admin boolean);
   insert into public.user_profiles values('${admin}',true),('${student}',false);
   create table public.answer_history(subject text,question_id text,selected int);
   insert into public.answer_history values('math','synthetic_history',2);`);
  const dir=path.join(__dirname,'../supabase/migrations');
  const migrate=async suffix=>db.exec(fs.readFileSync(path.join(dir,fs.readdirSync(dir).find(n=>n.endsWith(suffix))),'utf8'));
  await migrate('_dynamic_curriculum.sql');await migrate('_shared_curriculum_identities.sql');
  const snapshot=async full=>(await db.query('select public.curriculum_snapshot($1) as value',[!!full])).rows[0].value;
  const before=await snapshot();
  await migrate('_curriculum_units_and_papers.sql');await migrate('_curriculum_content_placement_ownership.sql');await migrate('_department_owned_modules.sql');
  let revision=(await snapshot()).revision;
  const role=async(name,id='')=>{await db.exec('set role '+name);await db.query("select set_config('request.jwt.claim.sub',$1,false)",[id]);};
  const write=(entity,action,id,patch,rev=revision)=>db.query('select public.curriculum_write($1,$2,$3,$4::jsonb,$5) as revision',[entity,action,id,JSON.stringify(patch),rev]);
  const change=async(...args)=>{const r=await write(...args);revision=Number(r.rows[0].revision);};
  await t.test('empty metadata does not replace the existing catalog',async()=>{
   const after=await snapshot();
   assert.equal(after.contentMetadataVersion,2);assert.deepEqual(after.units,[]);assert.deepEqual(after.papers,[]);
   assert.equal(after.revision,before.revision+3);
   for(const key of Object.keys(before).filter(k=>!['revision','modules'].includes(k))) assert.deepEqual(after[key],before[key]);
   assert.deepEqual(after.modules.map(({department_identity_id,...m})=>m),before.modules);
   const context={SUBJECTS:fixture.subjects(),navigator:{onLine:true},setTimeout,clearTimeout,addEventListener(){}};
   context.window=context;vm.createContext(context);
   vm.runInContext(fs.readFileSync(path.join(__dirname,'../js/curriculum_registry.js'),'utf8'),context);
   const questions=context.SUBJECTS.math.pastUnit;
   context.MoraCurriculum.validateSnapshot(after);
   await context.MoraCurriculum.initialize({project:'synthetic',rpc:async()=>({data:after})});
   assert.equal(context.SUBJECTS.math.pastUnit,questions);
  });
  await t.test('admin writes default to drafts; other roles and direct writes are denied',async()=>{
   for(const r of ['anon','authenticated']){
    await role(r,r==='authenticated'?student:'');
    await assert.rejects(snapshot(true),/ADMIN_REQUIRED/);
    await assert.rejects(write('units','create','forbidden',{placement_id:'sem1_math',unit_key:1,label:'No'}),/permission denied|ADMIN_REQUIRED/);
   }
   await role('authenticated',admin);
   for(const entity of ['units','papers']){
    for(const sql of [`delete from public.curriculum_${entity}`,`update public.curriculum_${entity} set label='No'`,`truncate public.curriculum_${entity}`])
     await assert.rejects(db.exec(sql),/permission denied/);
   }
   await assert.rejects(db.exec("select mora_private.curriculum_write_structure('modules','archive','math','{}',3)"),/permission denied/);
   await change('units','create','unit_math_one',{placement_id:'sem1_math',unit_key:1,label:'First unit'});
   await change('papers','create','paper_math_old',{placement_id:'sem1_math',paper_key:'2015 Batch 14',label:'Synthetic paper'});
   assert.equal((await snapshot(true)).units[0].status,'draft');
   assert.deepEqual((await snapshot()).units,[]);assert.deepEqual((await snapshot()).papers,[]);
  });
  await t.test('invalid inputs roll back without changing the revision',async()=>{
   const cases=[
    ['units',{placement_id:'missing',unit_key:1,label:'X'},/INVALID_PLACEMENT_PARENT/],
    ['units',{placement_id:'sem1_math',unit_key:0,label:'X'},/check constraint/],
    ['units',{placement_id:'sem1_math',unit_key:1.5,label:'X'},/FIELD_TYPE/],
    ['units',{placement_id:'sem1_math',unit_key:'2',label:'X'},/FIELD_TYPE/],
    ['units',{placement_id:'sem1_math',unit_key:2,label:null},/FIELD_TYPE/],
    ['units',{placement_id:'sem1_math',unit_key:2,label:' '.repeat(2)},/check constraint/],
    ['units',{placement_id:'sem1_math',unit_key:2,label:'x'.repeat(121)},/check constraint/],
    ['units',{placement_id:'sem1_math',unit_key:2,label:'X',status:'published'},/CREATE_AS_DRAFT/],
    ['units',{placement_id:'sem1_math',unit_key:2,label:'X',sort_order:0.5},/FIELD_TYPE/],
    ['papers',{placement_id:'sem1_math',paper_key:' ',label:'X'},/check constraint/],
    ['papers',{placement_id:'sem1_math',paper_key:2024,label:'X'},/FIELD_TYPE/],
    ['papers',{placement_id:'sem1_math',paper_key:'2024',label:'X',unexpected:true},/IMMUTABLE/]
   ];
   for(const [entity,patch,error] of cases) await assert.rejects(change(entity,'create','invalid',patch),error);
   await assert.rejects(write('units','create','bad id',{}),/INVALID_CATALOG_WRITE/);
   await assert.rejects(write('units','create','bad',null),/INVALID_CATALOG_WRITE/);
   assert.equal((await snapshot(true)).revision,revision);
  });
  await t.test('immutable unique keys, shared placements and published reads',async()=>{
   await change('units','update','unit_math_one',{status:'published'});
   await change('papers','update','paper_math_old',{status:'published'});
   for(const [entity,id,key,value] of [['units','unit_math_one','unit_key',2],['papers','paper_math_old','paper_key','new']]){
    await assert.rejects(change(entity,'update',id,{[key]:value}),/IMMUTABLE/);
    await assert.rejects(change(entity,'update',id,{placement_id:'sem1_fluid'}),/IMMUTABLE/);
    await assert.rejects(change(entity,'update',id,{id:'new_id'}),/IMMUTABLE/);
   }
   await assert.rejects(change('units','create','duplicate',{placement_id:'sem1_math',unit_key:1,label:'Duplicate'}),/duplicate key/);
   await assert.rejects(change('papers','create','duplicate',{placement_id:'sem1_math',paper_key:'2015 Batch 14',label:'Duplicate'}),/duplicate key/);
   await change('semesters','create','second',{label:'Second',status:'published'});
   await change('placements','create','shared_math',{module_id:'math',semester_id:'second',status:'published'});
   await change('units','create','unit_math_second',{placement_id:'shared_math',unit_key:1,label:'Different semester'});
   for(const r of ['anon','authenticated']){
    await role(r,r==='authenticated'?student:'');
    const s=await snapshot();assert.equal(s.units.length,1);assert.equal(s.papers.length,1);
    assert.equal(s.placements.filter(p=>p.module_id==='math').length,2);
    assert.equal((await db.query('select * from public.curriculum_units')).rows.length,1);
    assert.equal((await db.query('select * from public.curriculum_papers')).rows.length,1);
   }
   await role('authenticated',admin);
  });
  await t.test('department-owned modules stay in their department across semesters',async()=>{
   await change('department_identities','create','identity_electrical',{label:'Electrical'});
   await change('department_identities','update','identity_electrical',{status:'published'});
   await change('semesters','create','third',{label:'Third',kind:'departmental'});
   await change('semesters','update','third',{status:'published'});
   await change('departments','create','electrical_third',{label:'Electrical',semester_id:'third',identity_id:'identity_electrical',status:'published'});
   const before=revision;
   await change('module_placements','create','circuits',{placement_id:'third_circuits',label:'Circuits',description:'Department module',semester_id:'third',department_id:'electrical_third',stream_id:null,department_identity_id:'identity_electrical'});
   assert.equal(revision,before+2);
   let adminView=await snapshot(true);
   assert.equal(adminView.modules.find(m=>m.id==='circuits').department_identity_id,'identity_electrical');
   assert.equal(adminView.placements.find(p=>p.id==='third_circuits').module_id,'circuits');
   await assert.rejects(change('placements','create','wrong_scope',{module_id:'circuits',semester_id:'sem1'}),/SCOPE_MISMATCH/);
   await change('modules','update','circuits',{status:'published'});await change('placements','update','third_circuits',{status:'published'});
   await role('authenticated',student);assert.ok((await snapshot()).modules.some(m=>m.id==='circuits'));
   await role('authenticated',admin);await change('department_identities','update','identity_electrical',{status:'draft'});
   await role('authenticated',student);assert.ok(!(await snapshot()).modules.some(m=>m.id==='circuits'));
   assert.ok(!(await db.query("select id from public.curriculum_modules where id='circuits'")).rows.length);
   await role('authenticated',admin);await change('department_identities','update','identity_electrical',{status:'published'});
   await change('semesters','create','fourth',{label:'Fourth',kind:'departmental'});
   await change('semesters','update','fourth',{status:'published'});
   await change('departments','create','electrical_fourth',{label:'Electrical',semester_id:'fourth',identity_id:'identity_electrical',status:'published'});
   await change('placements','create','fourth_circuits',{module_id:'circuits',semester_id:'fourth',department_id:'electrical_fourth'});
   adminView=await snapshot(true);assert.equal(adminView.placements.filter(p=>p.module_id==='circuits').length,2);
   await assert.rejects(change('modules','update','circuits',{department_identity_id:null}),/IMMUTABLE/);
  });
  await t.test('parent publication, competing edits, renames and archive retention',async()=>{
   await change('modules','create','empty',{label:'Empty'});
   await change('placements','create','empty_module',{module_id:'empty',semester_id:'sem1'});
   await change('units','create','empty_unit',{placement_id:'empty_module',unit_key:1,label:'Empty unit'});
   await assert.rejects(change('units','update','empty_unit',{status:'published'}),/PARENT_NOT_PUBLISHED/);
   const attempts=await Promise.allSettled([
    write('units','update','unit_math_one',{label:'New label'}),
    write('papers','update','paper_math_old',{label:'Competing label'})
   ]);
   assert.equal(attempts.filter(r=>r.status==='fulfilled').length,1);
   assert.match(attempts.find(r=>r.status==='rejected').reason.message,/CATALOG_CONFLICT/);
   revision=(await snapshot(true)).revision;
   await change('units','update','unit_math_one',{label:'Renamed',sort_order:8});
   assert.equal((await snapshot()).units[0].unit_key,1);
   await change('papers','archive','paper_math_old',{});
   await assert.rejects(change('papers','update','paper_math_old',{status:'published'}),/ARCHIVED_READ_ONLY/);
   await assert.rejects(change('papers','create','reuse',{placement_id:'sem1_math',paper_key:'2015 Batch 14',label:'Reuse'}),/duplicate key/);
   await change('modules','archive','math',{});
   assert.deepEqual((await snapshot()).units,[]);assert.deepEqual((await snapshot()).papers,[]);
   assert.ok((await snapshot(true)).units.some(u=>u.id==='unit_math_one'));
   await assert.rejects(change('units','create','under_archived',{placement_id:'sem1_math',unit_key:2,label:'No'}),/PARENT_NOT_PUBLISHED|PARENT_ARCHIVED/);
   await change('units','archive','unit_math_one',{});
   await role('authenticated',student);
   assert.equal((await db.query('select * from public.curriculum_units')).rows.length,0);
   assert.equal((await db.query('select * from public.curriculum_papers')).rows.length,0);
   await role('postgres');
   assert.deepEqual((await db.query('select * from public.answer_history')).rows,[{subject:'math',question_id:'synthetic_history',selected:2}]);
   assert.equal((await db.query("select content_kind from public.curriculum_modules where id='empty'")).rows[0].content_kind,'none');
   assert.ok((await db.query("select relrowsecurity from pg_class where relname in ('curriculum_units','curriculum_papers')")).rows.every(r=>r.relrowsecurity));
  });
 } finally {await db.close();}
});
