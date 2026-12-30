// Synthetic-only backend. Never connects to Supabase or R2.
const { PGlite } = require('@electric-sql/pglite');
const { randomUUID } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const encode = x => new TextEncoder().encode(JSON.stringify(x));
async function fixture({validateImage,scoped=false,identityMigration=true,allowV2Publication=false}={}) {
  const core = await import('../supabase/functions/content-upload/core.mjs');
  const db = new PGlite(), objects = new Map(), admin = randomUUID(), student = randomUUID(), other = randomUUID();
  await db.exec(`create role anon; create role authenticated; create role service_role;
    create schema mora_private; create schema auth;
    create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
    create table public.user_profiles(id uuid primary key,is_admin boolean);
    create table public.answer_history(question_id text not null);
    create table public.question_performance(question_id text not null);
    ${scoped?'':`create table public.curriculum_modules(id text primary key,status text,content_kind text default 'none');
    insert into public.curriculum_modules values('synthetic','draft','none'),('other','published','none'),('math','published','bundled');`}`);
  await db.query('insert into public.user_profiles values($1,true),($2,false),($3,true)', [admin,student,other]);
  if(scoped){
    const migrations=['20260913194332_dynamic_curriculum.sql','20260915163949_shared_curriculum_identities.sql',
      '20260920164000_curriculum_units_and_papers.sql','20260920171209_curriculum_content_placement_ownership.sql',
      '20260921040209_department_owned_modules.sql'];
    for(const name of migrations)await db.exec(fs.readFileSync(path.join(__dirname,'../supabase/migrations',name),'utf8'));
    await db.exec(`insert into public.curriculum_modules(id,label,status) values('synthetic','Synthetic draft','draft'),('other','Other','published');`);
  }
  for (const name of ['20260916122337_content_upload_reservations.sql','20260919191600_content_validation.sql','20260920075557_content_validation_repair.sql','20260921091335_content_publication.sql'])
    await db.exec(fs.readFileSync(path.join(__dirname,'../supabase/migrations',name),'utf8'));
  const catalog=require('./curriculum-fixture.cjs').contentSnapshot();catalog.visibility='admin';
  if(scoped){
    for(const r of catalog.department_identities)await db.query('insert into public.curriculum_department_identities(id,label,status) values($1,$2,$3)',[r.id,r.label,r.status]);
    for(const r of catalog.stream_identities)await db.query('insert into public.curriculum_stream_identities(id,label,status,department_identity_id) values($1,$2,$3,$4)',[r.id,r.label,r.status,r.department_identity_id]);
    for(const r of catalog.semesters)await db.query('insert into public.curriculum_semesters(id,label,status,kind) values($1,$2,$3,$4) on conflict do nothing',[r.id,r.label,r.status,r.kind]);
    for(const r of catalog.departments)await db.query('insert into public.curriculum_departments(id,label,status,semester_id,identity_id) values($1,$2,$3,$4,$5)',[r.id,r.label,r.status,r.semester_id,r.identity_id]);
    for(const r of catalog.streams)await db.query('insert into public.curriculum_streams(id,label,status,department_id,identity_id) values($1,$2,$3,$4,$5)',[r.id,r.label,r.status,r.department_id,r.identity_id]);
    for(const r of catalog.modules)await db.query('insert into public.curriculum_modules(id,label,status) values($1,$2,$3) on conflict do nothing',[r.id,r.label,r.status]);
    for(const p of catalog.placements)await db.query('insert into public.curriculum_placements(id,module_id,semester_id,department_id,stream_id,status) values($1,$2,$3,$4,$5,$6) on conflict do nothing',[p.id,p.module_id,p.semester_id,p.department_id,p.stream_id,p.status]);
    for(const u of catalog.units)await db.query('insert into public.curriculum_units(id,placement_id,unit_key,label,status) values($1,$2,$3,$4,$5)',[u.id,u.placement_id,u.unit_key,u.label,u.status]);
    for(const p of catalog.papers)await db.query('insert into public.curriculum_papers(id,placement_id,paper_key,label,status) values($1,$2,$3,$4,$5)',[p.id,p.placement_id,p.paper_key,p.label,p.status]);
    await db.exec(fs.readFileSync(path.join(__dirname,'../supabase/migrations/20260924061313_studio_scope_validation.sql'),'utf8'));
    await db.exec(fs.readFileSync(path.join(__dirname,'../supabase/migrations/20260925191800_content_delivery_foundation.sql'),'utf8'));
  }
  await db.exec(fs.readFileSync(path.join(__dirname,'../supabase/migrations/20260924163708_private_v2_draft_identity.sql'),'utf8'));
  if(scoped)await db.exec(fs.readFileSync(path.join(__dirname,
    '../supabase/migrations/20260926091144_content_delivery_historical_version_head.sql'),'utf8'));
  if(scoped)await db.exec(fs.readFileSync(path.join(__dirname,
    '../supabase/migrations/20261230160100_content_delivery_list_all.sql'),'utf8'));
  if(identityMigration)await db.exec(fs.readFileSync(path.join(__dirname,
    '../supabase/migrations/20260926132426_published_question_identity_registry.sql'),'utf8'));
  if(identityMigration)await db.exec(fs.readFileSync(path.join(__dirname,
    '../supabase/migrations/20260926134411_v2_publication_capability.sql'),'utf8'));
  if(identityMigration)await db.exec(fs.readFileSync(path.join(__dirname,
    '../supabase/migrations/20261002165356_v2_code_mcq_publication_capability.sql'),'utf8'));
  if(identityMigration)await db.exec(fs.readFileSync(path.join(__dirname,
    '../supabase/migrations/20261002171330_v2_image_mcq_publication_capability.sql'),'utf8'));
  if(identityMigration)await db.exec(fs.readFileSync(path.join(__dirname,
    '../supabase/migrations/20261002201308_v2_stimulus_mcq_publication_capability.sql'),'utf8'));
  if(identityMigration)await db.exec(fs.readFileSync(path.join(__dirname,
    '../supabase/migrations/20261003041815_v2_math_table_mcq_publication_capability.sql'),'utf8'));
  if(identityMigration)await db.exec(fs.readFileSync(path.join(__dirname,
    '../supabase/migrations/20261003044433_v2_multi_select_publication_capability.sql'),'utf8'));
  if(identityMigration)await db.exec(fs.readFileSync(path.join(__dirname,
    '../supabase/migrations/20261003050400_v2_numeric_exact_publication_capability.sql'),'utf8'));
  if(identityMigration)await db.exec(fs.readFileSync(path.join(__dirname,
    '../supabase/migrations/20261003053702_v2_expanded_publication_capability.sql'),'utf8'));
  if(scoped)await db.exec(fs.readFileSync(path.join(__dirname,
    '../supabase/migrations/20261003181932_content_owned_draft_listing.sql'),'utf8'));
  if(scoped)await db.exec(fs.readFileSync(path.join(__dirname,
    '../supabase/migrations/20261008093950_content_draft_management.sql'),'utf8'));
  if(scoped)await db.exec(fs.readFileSync(path.join(__dirname,
    '../supabase/migrations/20261227101500_curriculum_entry_permanent_delete.sql'),'utf8'));
  if(scoped)await db.exec(fs.readFileSync(path.join(__dirname,'../supabase/migrations/20261227191000_entry_cleanup_queue.sql'),'utf8'));
  if(scoped)await db.exec(fs.readFileSync(path.join(__dirname,'../supabase/migrations/20261227190000_batch_publication.sql'),'utf8'));
  const sql = async (name, args, casts) => {
    try { return (await db.query(`select public.${name}(${casts.map((c,i)=>'$'+(i+1)+'::'+c).join(',')}) as result`,args)).rows[0].result; }
    catch (e) { throw new core.UploadError(/^(?:UPLOAD|PUBLICATION|CONTENT_PUBLICATION|CATALOG|DELETE|ENTRY)_[A-Z_]+$/.test(e.message)?e.message:'TEST_SQL_ERROR',409); }
  };
  const manage = (a,b,c)=>sql('content_upload_manage',[a,b,JSON.stringify(c)],['uuid','text','jsonb']);
  const freeze = (a,b)=>sql('content_upload_freeze',[a,b],['uuid','uuid']);
  const finish = (a,b,c,d,e,f)=>sql('content_upload_validate_result',[a,b,c,d,e,JSON.stringify(f)],['uuid','uuid','uuid','text','text','jsonb']);
  const listDrafts = async a=>({drafts:await sql('content_owned_drafts',[a],['uuid'])});
  const lifecycle=(a,b,c)=>sql('content_draft_lifecycle',[a,b,c],['uuid','text','uuid']);
  const deleteEntry=(a,b,c,d,e)=>sql('content_entry_delete_queued',[a,b,c,d,e],['uuid','text','text','bigint','boolean']);
  const cleanupEntry=scoped?(a,ids)=>sql('content_entry_cleanup',[a,ids],['uuid','uuid[]']):null;
  const publicationStatus = (a,b)=>sql('content_publication_status',[a,b],['uuid','text']);
  const scopeStatus = (a,s)=>sql('content_scope_status',[a,s.moduleKey,s.placementId,s.entryId,s.bucket],['uuid','text','text','text','text']);
  const publish = (a,b,c,d,revision)=>revision ? sql('content_batch_publish',[a,b,c,d,revision],['uuid','uuid','uuid','bigint','bigint']) : sql('content_publish',[a,b,c,d],['uuid','uuid','uuid','bigint']);
  const storage = {ticket:async s=>({putUrl:'http://127.0.0.1/__content-put/'+s.uploadId,putHeaders:{'Content-Type':s.mime,'If-None-Match':'*'}}),
    read:async s=>{ if(!objects.has(s.objectKey))throw new core.UploadError('UPLOAD_NOT_STORED',409);return objects.get(s.objectKey); },
    exists:async s=>{ const b=objects.get(s.objectKey);if(!b)throw new core.UploadError('UPLOAD_NOT_STORED',409);if(b.length!==s.bytes)throw new core.UploadError('UPLOAD_INTEGRITY',409);return true; },
    remove:async s=>{objects.delete(s.objectKey);}};
  const handler=core.createHandler({origins:[],allowV2Publication,authenticate:async token=>{
    if(![admin,student,other].includes(token.slice(7)))throw new core.UploadError('SIGN_IN_REQUIRED',401);return token.slice(7);
  },manage,freeze,setDiagnostics:finish,listDrafts,lifecycle,deleteEntry,cleanupEntry,publicationStatus,scopeStatus,publish,storage,inventory:{version:1,ids:{}},validateImage});
  const call=async(action,payload,who=admin)=>handler(new Request('http://synthetic.test/upload',{method:'POST',headers:{authorization:'Bearer '+who,'content-type':'application/json'},body:JSON.stringify({action,payload})}));
  const resetRate=()=>db.exec('update mora_private.content_upload_budget set requests=0');
  const put=async(draft,name,bytes,kind=name==='manifest.json'?'manifest':'pack',mime='application/json')=>{
    const slot=await manage(admin,'reserve',{draftId:draft.draftId,operationId:randomUUID(),filename:name,bytes:bytes.length,sha256:await core.sha256(bytes),kind,mime});
    objects.set(slot.objectKey,bytes);
    const result=await call('complete',{uploadId:slot.uploadId});
    if(!result.ok)throw Error(JSON.stringify(await result.json()));return slot;
  };
  return {db,objects,admin,student,other,core,manage,freeze,finish,listDrafts,lifecycle,deleteEntry,cleanupEntry,publicationStatus,scopeStatus,publish,storage,handler,call,put,resetRate,catalog};
}
async function packageFiles(versionId=null, mutate=()=>{}, moduleKey='synthetic') {
  const {sha256}=await import('../supabase/functions/content-upload/core.mjs');
  const pack={schemaVersion:2,subject:moduleKey,bucket:'pastUnit',questions:[{id:'synthetic_q1',text:'Choose the larger number.',opts:['1','2'],ans:1,unit:1,exp:'2 is larger than 1.'}]};
  mutate(pack);
  const bytes=encode(pack);
  const manifest={contentVersion:1,moduleKey,versionId,units:[{id:1,label:'Synthetic unit'}],papers:[],packs:[{packId:'sample',bucket:pack.bucket,bytes:bytes.length,sha256:await sha256(bytes),questionCount:pack.questions.length}],assets:[],questionImages:{}};
  return {'manifest.json':encode(manifest),'sample.json':bytes};
}
module.exports={fixture,packageFiles,encode};
