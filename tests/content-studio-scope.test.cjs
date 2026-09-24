const {test,before,after,beforeEach}=require('node:test'),assert=require('node:assert/strict'),{randomUUID}=require('node:crypto');
const {fixture,packageFiles,encode}=require('./content-upload-fixture.cjs');
let f;before(async()=>{f=await fixture({scoped:true});});after(async()=>f?.db.close());beforeEach(async()=>f.resetRate());
const scope={moduleKey:'math',placementId:'sem1_math',entryId:'unit_math_one',bucket:'pastUnit'};
async function draft(target=scope,mutate=()=>{}){
  const d=await f.manage(f.admin,'begin',{operationId:randomUUID(),...target});
  const files=await packageFiles(d.draftId,p=>{p.questions[0].id='scoped_'+randomUUID();mutate(p);},target.moduleKey),m=JSON.parse(new TextDecoder().decode(files['manifest.json']));
  Object.assign(m,target);m.units=[{id:1,label:target.placementId==='sem1_math'?'Synthetic unit one':'Different semester unit'}];files['manifest.json']=encode(m);
  for(const [name,bytes]of Object.entries(files))await f.put(d,name,bytes);
  const r=await f.call('validate',{draftId:d.draftId});assert.equal(r.status,200);const v=await r.json();return {...d,result:v};
}
test('scope permissions, cross-semester checks, immutable receipts and legacy gate',async()=>{
  for(const role of ['anon','authenticated']){
    await assert.rejects(f.db.exec(`set role ${role}; select * from mora_private.content_draft_scopes`));await f.db.exec('reset role');
    assert.equal((await f.db.query("select has_function_privilege($1,'public.content_scope_status(uuid,text,text,text,text)','execute') as allowed",[role])).rows[0].allowed,false);
  }
  await assert.rejects(f.manage(f.student,'begin',{operationId:randomUUID(),...scope}),/ADMIN/);
  await assert.rejects(f.manage(f.admin,'begin',{operationId:randomUUID(),moduleKey:'math'}),/SCOPE/);
  await assert.rejects(f.manage(f.admin,'begin',{operationId:randomUUID(),...scope,entryId:'unit_math_sem2'}),/DESTINATION/);
  const op=randomUUID(),one=await f.manage(f.admin,'begin',{operationId:op,...scope});
  assert.equal((await f.manage(f.admin,'begin',{operationId:op,...scope})).draftId,one.draftId);
  await assert.rejects(f.manage(f.admin,'begin',{operationId:op,...scope,placementId:'shared_math',entryId:'unit_math_sem2'}),/CONFLICT/);
});
test('independent semester publication, conflict protection, receipt replay and rollback',async()=>{
  const a=await draft(),b=await draft({...scope,placementId:'shared_math',entryId:'unit_math_sem2'});
  assert.equal(a.result.state,'validated');assert.equal(b.result.state,'validated');
  const op=randomUUID(),r=await f.publish(f.admin,op,a.draftId,0);assert.equal(r.revision,1);
  assert.equal((await f.publish(f.admin,op,a.draftId,0)).revision,1);
  assert.equal((await f.scopeStatus(f.admin,{...scope,placementId:'shared_math',entryId:'unit_math_sem2'})).revision,0);
  assert.equal((await f.publish(f.admin,randomUUID(),b.draftId,0)).revision,1);
  const next=await draft();await assert.rejects(f.publish(f.admin,randomUUID(),next.draftId,0),/CONFLICT/);
  assert.equal((await f.publish(f.admin,randomUUID(),next.draftId,1)).revision,2);
  assert.equal((await f.publish(f.admin,randomUUID(),a.draftId,2)).revision,3);
});
test('V2 private drafts cannot publish through API or direct service RPC',async()=>{
  const d=await draft(scope,p=>{p.stimuli={};p.images={};p.questions=[{id:'v2_'+randomUUID(),unit:1,type:'numeric',body:[{type:'text',value:'Enter two.'}],answer:{mode:'numeric',value:2,tolerance:0}}];});
  assert.equal(d.result.state,'validated');assert.equal(d.result.diagnostics.publicationEligible,false);
  await assert.rejects(f.publish(f.admin,randomUUID(),d.draftId,0),/PREVIEW_ONLY/);
  const r=await f.call('publish',{draftId:d.draftId,operationId:randomUUID(),expectedRevision:0});assert.equal((await r.json()).error,'PUBLICATION_PREVIEW_ONLY');
});
test('corrected private V2 drafts reuse IDs without reserving or publishing them',async()=>{
 const id='synthetic_revised_Q001',freshId='synthetic_revised_Q002',oldHash='a'.repeat(64);
 const priorRevision=(await f.scopeStatus(f.admin,scope)).revision;
 await f.db.query('insert into public.curriculum_question_ids(id,module_key,scored_hash) values($1,$2,$3)',[id,'math',oldHash]);
 async function candidate(answerValue,includeFresh=false){
  const operationId=randomUUID(),d=await f.manage(f.admin,'begin',{operationId,...scope});
  const files=await packageFiles(d.draftId,p=>{
   p.questions=[{id,unit:1,type:'numeric',body:[{type:'text',value:'Enter the number.'}],answer:{mode:'numeric',value:answerValue,tolerance:0}}];
   if(includeFresh)p.questions.push({id:freshId,unit:1,type:'numeric',body:[{type:'text',value:'Enter another number.'}],answer:{mode:'numeric',value:4,tolerance:0}});
  },'math');
  const m=JSON.parse(new TextDecoder().decode(files['manifest.json']));
  Object.assign(m,scope);m.units=[{id:1,label:'Synthetic unit one'}];files['manifest.json']=encode(m);
  for(const [name,bytes] of Object.entries(files))await f.put(d,name,bytes);
  return {d,operationId};
 }
 const first=await candidate(2),second=await candidate(3,true);
 const frozen=await f.freeze(f.admin,second.d.draftId);
 assert.equal(frozen.state,'validating');
 for(const {d} of [first,second]){
  const result=await(await f.call('validate',{draftId:d.draftId})).json();
  assert.equal(result.state,'validated',JSON.stringify(result));
  assert.equal(result.diagnostics.publicationEligible,false);
 }
 assert.equal((await(await f.call('validate',{draftId:second.d.draftId})).json()).state,'validated');
 assert.equal((await f.manage(f.admin,'begin',{operationId:second.operationId,...scope})).draftId,second.d.draftId);
 assert.equal((await f.scopeStatus(f.admin,scope)).revision,priorRevision);
 assert.equal((await f.db.query('select scored_hash from public.curriculum_question_ids where id=$1',[id])).rows[0].scored_hash,oldHash);
 assert.equal((await f.db.query('select count(*)::int as n from public.curriculum_question_ids where id=$1',[freshId])).rows[0].n,0);
 assert.equal((await(await f.call('publish',{draftId:second.d.draftId,operationId:randomUUID(),expectedRevision:0})).json()).error,'PUBLICATION_PREVIEW_ONLY');
});
test('a published paper cannot expose an unpublished referenced unit',async()=>{
 const target={...scope,bucket:'pastPaper',entryId:'paper_math_2024'};
 const d=await f.manage(f.admin,'begin',{operationId:randomUUID(),...target});
 const files=await packageFiles(d.draftId,p=>{p.bucket='pastPaper';p.questions[0].id='paper_'+randomUUID();p.questions[0].year='2024 Batch A';},'math');
 const m=JSON.parse(new TextDecoder().decode(files['manifest.json']));Object.assign(m,target);
 m.units=[{id:1,label:'Synthetic unit one'}];m.papers=[{year:'2024 Batch A',label:'Synthetic 2024 paper'}];files['manifest.json']=encode(m);
 for(const [name,b]of Object.entries(files))await f.put(d,name,b);
 assert.equal((await (await f.call('validate',{draftId:d.draftId})).json()).state,'validated');
 await f.db.exec("update public.curriculum_units set status='draft' where id='unit_math_one'");
 await assert.rejects(f.publish(f.admin,randomUUID(),d.draftId,0),/DESTINATION/);
 await f.db.exec("update public.curriculum_units set status='published' where id='unit_math_one'");
});
test('unregistered unit and changed destination reject validation; archived entries block operations',async()=>{
  const bad=await draft(scope,p=>p.questions[0].unit=99);assert.equal(bad.result.state,'invalid');
  const d=await draft();await f.db.exec("update public.curriculum_units set status='archived' where id='unit_math_one'");
  await assert.rejects(f.publish(f.admin,randomUUID(),d.draftId,3),/DESTINATION/);
  await f.db.exec("update public.curriculum_units set status='published' where id='unit_math_one'");
  await f.db.exec("update public.curriculum_department_identities set status='archived' where id='identity_mechanical'");
  await assert.rejects(f.manage(f.admin,'begin',{operationId:randomUUID(),...scope,placementId:'shared_math',entryId:'unit_math_sem2'}),/DESTINATION/);
  await f.db.exec("update public.curriculum_department_identities set status='published' where id='identity_mechanical'");
});
test('migration composes with the real curriculum migration chain',async()=>{
 const {PGlite}=require('@electric-sql/pglite'),fs=require('node:fs'),path=require('node:path'),db=new PGlite();
 try{
  await db.exec(`create role anon;create role authenticated;create role service_role;
   create schema auth;create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
   create table public.user_profiles(id uuid primary key,is_admin boolean);`);
  const dir=path.join(__dirname,'../supabase/migrations');
  for(const suffix of ['dynamic_curriculum','shared_curriculum_identities','curriculum_units_and_papers','curriculum_content_placement_ownership','department_owned_modules','content_upload_reservations','content_validation','content_validation_repair','content_publication','studio_scope_validation','private_v2_draft_identity']){
   const filename=fs.readdirSync(dir).find(n=>n.endsWith('_'+suffix+'.sql'));assert.ok(filename,suffix);await db.exec(fs.readFileSync(path.join(dir,filename),'utf8'));
  }
  assert.equal((await db.query('select count(*)::int as n from mora_private.content_draft_scopes')).rows[0].n,0);
 }finally{await db.close();}
});
