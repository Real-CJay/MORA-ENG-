// Synthetic-only backend. Never connects to Supabase or R2.
const { PGlite } = require('@electric-sql/pglite');
const { randomUUID } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const encode = x => new TextEncoder().encode(JSON.stringify(x));
async function fixture({validateImage,scoped=false}={}) {
  const core = await import('../supabase/functions/content-upload/core.mjs');
  const db = new PGlite(), objects = new Map(), admin = randomUUID(), student = randomUUID(), other = randomUUID();
  await db.exec(`create role anon; create role authenticated; create role service_role;
    create schema mora_private; create table public.user_profiles(id uuid primary key,is_admin boolean);
    create table public.curriculum_modules(id text primary key,status text,content_kind text default 'hosted');
    insert into public.curriculum_modules values('synthetic','draft','hosted'),('other','published','hosted'),('math','published','hosted');`);
  await db.query('insert into public.user_profiles values($1,true),($2,false),($3,true)', [admin,student,other]);
  for (const name of ['20260916122337_content_upload_reservations.sql','20260919191600_content_validation.sql','20260920075557_content_validation_repair.sql','20260921091335_content_publication.sql'])
    await db.exec(fs.readFileSync(path.join(__dirname,'../supabase/migrations',name),'utf8'));
  const catalog=require('./curriculum-fixture.cjs').contentSnapshot();catalog.visibility='admin';
  if(scoped){
    await db.exec(`create table public.curriculum_semesters(id text primary key,status text);
      create table public.curriculum_departments(id text primary key,status text);
      create table public.curriculum_streams(id text primary key,status text);
      create table public.curriculum_placements(id text primary key,module_id text,semester_id text,department_id text,stream_id text,status text);
      create table public.curriculum_units(id text primary key,placement_id text,unit_key integer,label text,status text);
      create table public.curriculum_papers(id text primary key,placement_id text,paper_key text,label text,status text);`);
    await db.exec(`create table public.curriculum_department_identities(id text primary key,status text);
      create table public.curriculum_stream_identities(id text primary key,status text);
      alter table public.curriculum_modules add column department_identity_id text;
      alter table public.curriculum_departments add column identity_id text;
      alter table public.curriculum_streams add column identity_id text;`);
    for(const type of ['department_identities','stream_identities'])for(const r of catalog[type])await db.query(`insert into public.curriculum_${type} values($1,$2)`,[r.id,r.status]);
    for(const type of ['semesters','departments','streams','modules'])for(const r of catalog[type])await db.query(`insert into public.curriculum_${type}(id,status) values($1,$2) on conflict do nothing`,[r.id,r.status]);
    for(const p of catalog.placements)await db.query('insert into public.curriculum_placements values($1,$2,$3,$4,$5,$6)',[p.id,p.module_id,p.semester_id,p.department_id,p.stream_id,p.status]);
    for(const type of ['departments','streams'])for(const r of catalog[type])await db.query(`update public.curriculum_${type} set identity_id=$1 where id=$2`,[r.identity_id,r.id]);
    for(const u of catalog.units)await db.query('insert into public.curriculum_units values($1,$2,$3,$4,$5)',[u.id,u.placement_id,u.unit_key,u.label,u.status]);
    for(const p of catalog.papers)await db.query('insert into public.curriculum_papers values($1,$2,$3,$4,$5)',[p.id,p.placement_id,p.paper_key,p.label,p.status]);
    await db.exec(fs.readFileSync(path.join(__dirname,'../supabase/migrations/20260924061313_studio_scope_validation.sql'),'utf8'));
    await db.exec(fs.readFileSync(path.join(__dirname,'../supabase/migrations/20260925191800_content_delivery_foundation.sql'),'utf8'));
  }
  await db.exec(fs.readFileSync(path.join(__dirname,'../supabase/migrations/20260924163708_private_v2_draft_identity.sql'),'utf8'));
  const sql = async (name, args, casts) => {
    try { return (await db.query(`select public.${name}(${casts.map((c,i)=>'$'+(i+1)+'::'+c).join(',')}) as result`,args)).rows[0].result; }
    catch (e) { throw new core.UploadError(/^(?:UPLOAD|PUBLICATION|CONTENT_PUBLICATION)_[A-Z_]+$/.test(e.message)?e.message:'TEST_SQL_ERROR',409); }
  };
  const manage = (a,b,c)=>sql('content_upload_manage',[a,b,JSON.stringify(c)],['uuid','text','jsonb']);
  const freeze = (a,b)=>sql('content_upload_freeze',[a,b],['uuid','uuid']);
  const finish = (a,b,c,d,e,f)=>sql('content_upload_validate_result',[a,b,c,d,e,JSON.stringify(f)],['uuid','uuid','uuid','text','text','jsonb']);
  const publicationStatus = (a,b)=>sql('content_publication_status',[a,b],['uuid','text']);
  const scopeStatus = (a,s)=>sql('content_scope_status',[a,s.moduleKey,s.placementId,s.entryId,s.bucket],['uuid','text','text','text','text']);
  const publish = (a,b,c,d)=>sql('content_publish',[a,b,c,d],['uuid','uuid','uuid','bigint']);
  const storage = {ticket:async s=>({putUrl:'http://127.0.0.1/__content-put/'+s.uploadId,putHeaders:{'Content-Type':s.mime,'If-None-Match':'*'}}),
    read:async s=>{ if(!objects.has(s.objectKey))throw new core.UploadError('UPLOAD_NOT_STORED',409);return objects.get(s.objectKey); },
    exists:async s=>{ const b=objects.get(s.objectKey);if(!b)throw new core.UploadError('UPLOAD_NOT_STORED',409);if(b.length!==s.bytes)throw new core.UploadError('UPLOAD_INTEGRITY',409);return true; }};
  const handler=core.createHandler({origins:[],authenticate:async token=>{
    if(![admin,student,other].includes(token.slice(7)))throw new core.UploadError('SIGN_IN_REQUIRED',401);return token.slice(7);
  },manage,freeze,setDiagnostics:finish,publicationStatus,scopeStatus,publish,storage,inventory:{version:1,ids:{}},validateImage});
  const call=async(action,payload,who=admin)=>handler(new Request('http://synthetic.test/upload',{method:'POST',headers:{authorization:'Bearer '+who,'content-type':'application/json'},body:JSON.stringify({action,payload})}));
  const resetRate=()=>db.exec('update mora_private.content_upload_budget set requests=0');
  const put=async(draft,name,bytes,kind=name==='manifest.json'?'manifest':'pack',mime='application/json')=>{
    const slot=await manage(admin,'reserve',{draftId:draft.draftId,operationId:randomUUID(),filename:name,bytes:bytes.length,sha256:await core.sha256(bytes),kind,mime});
    objects.set(slot.objectKey,bytes);
    const result=await call('complete',{uploadId:slot.uploadId});
    if(!result.ok)throw Error(JSON.stringify(await result.json()));return slot;
  };
  return {db,objects,admin,student,other,core,manage,freeze,finish,publicationStatus,scopeStatus,publish,storage,handler,call,put,resetRate,catalog};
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
