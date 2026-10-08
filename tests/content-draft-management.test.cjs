const {test,before,after}=require('node:test');
const assert=require('node:assert/strict');
const {randomUUID}=require('node:crypto');
const {fixture,packageFiles}=require('./content-upload-fixture.cjs');
let f;
before(async()=>{f=await fixture({scoped:true});});after(async()=>f?.db.close());
async function draft(){
 await f.resetRate();
 const operationId=randomUUID(),d=await f.manage(f.admin,'begin',{operationId,moduleKey:'math',placementId:'sem1_math',entryId:'unit_math_one',bucket:'pastUnit'});
 const files=await packageFiles(d.draftId,p=>{p.questions[0].id='synthetic_'+randomUUID().replaceAll('-','');},'math');
 const manifest=JSON.parse(new TextDecoder().decode(files['manifest.json']));
 manifest.units[0].label=f.catalog.units.find(u=>u.id==='unit_math_one').label;
 Object.assign(manifest,{placementId:'sem1_math',entryId:'unit_math_one',bucket:'pastUnit'});
 files['manifest.json']=new TextEncoder().encode(JSON.stringify(manifest));
 for(const [name,bytes] of Object.entries(files))await f.put(d,name,bytes);
 const response=await f.call('validate',{draftId:d.draftId});assert.equal(response.status,200);const result=await response.json();assert.equal(result.state,'validated',JSON.stringify(result.diagnostics));
 return {...d,operationId};
}
test('hide and restore persist for the owner; guests, students and other admins cannot remove it',async()=>{
 const d=await draft();
 for(const action of ['hide','restore','startDelete']){
  await assert.rejects(()=>f.lifecycle(f.student,action,d.draftId),/UPLOAD_ADMIN_REQUIRED/);
  await assert.rejects(()=>f.lifecycle(f.other,action,d.draftId),/UPLOAD_NOT_FOUND/);
 }
 for(const role of ['anon','authenticated']){
  await f.db.exec('set role '+role);
  await assert.rejects(()=>f.lifecycle(f.admin,'hide',d.draftId),/TEST_SQL_ERROR/);
  await f.db.exec('reset role');
 }
 assert.equal((await f.lifecycle(f.admin,'hide',d.draftId)).hidden,true);
 assert.equal((await f.listDrafts(f.admin)).drafts.find(r=>r.draftId===d.draftId).hidden,true);
 await f.lifecycle(f.admin,'restore',d.draftId);
 assert.equal((await f.listDrafts(f.admin)).drafts.find(r=>r.draftId===d.draftId).hidden,false);
});
test('deletion waits for tickets, blocks reuse, retains failures, and releases storage exactly once',async()=>{
 const d=await draft();
 const bytes=(await f.db.query('select sum(bytes)::int as n from mora_private.content_uploads where draft_id=$1',[d.draftId])).rows[0].n;
 const before=(await f.db.query('select retained_bytes from mora_private.content_upload_budget')).rows[0].retained_bytes;
 let response=await f.call('deleteDraft',{draftId:d.draftId});let result=await response.json();assert.equal(result.deleted,false);
 const deleteAfter=result.deleteAfter;
 response=await f.call('deleteDraft',{draftId:d.draftId});assert.equal((await response.json()).deleteAfter,deleteAfter);
 assert.equal((await f.call('preview',{uploadId:(await f.db.query('select id from mora_private.content_uploads where draft_id=$1 limit 1',[d.draftId])).rows[0].id})).status,409);
 assert.equal((await f.call('validate',{draftId:d.draftId})).status,409);
 await assert.rejects(()=>f.manage(f.admin,'begin',{operationId:d.operationId,moduleKey:'math',placementId:'sem1_math',entryId:'unit_math_one',bucket:'pastUnit'}),/UPLOAD_DRAFT_DELETED/);
 await assert.rejects(()=>f.lifecycle(f.admin,'finishDelete',d.draftId),/UPLOAD_DELETE_PENDING/);
 // Synthetic clock advance; no real wait or hosted writes.
 await f.db.query("update mora_private.content_draft_removals set delete_after=now()-interval '1 second' where draft_id=$1",[d.draftId]);
 const remove=f.storage.remove;let count=0;
 f.storage.remove=async slot=>{if(++count===2)throw new f.core.UploadError('STORAGE_UNAVAILABLE',503);await remove(slot);};
 response=await f.call('deleteDraft',{draftId:d.draftId});assert.equal(response.status,503);
 assert.equal((await f.db.query('select count(*)::int as n from mora_private.content_drafts where id=$1',[d.draftId])).rows[0].n,1);
 f.storage.remove=remove;
 response=await f.call('deleteDraft',{draftId:d.draftId});assert.equal((await response.json()).deleted,true);
 assert.equal((await f.db.query('select retained_bytes from mora_private.content_upload_budget')).rows[0].retained_bytes,before-bytes);
 assert.ok(![...f.objects.keys()].some(k=>k.startsWith('drafts/'+d.draftId+'/')));
 response=await f.call('deleteDraft',{draftId:d.draftId});assert.equal((await response.json()).deleted,true);
 assert.equal((await f.db.query('select retained_bytes from mora_private.content_upload_budget')).rows[0].retained_bytes,before-bytes);
});
test('published versions may be hidden but never deleted; deletion blocks publication',async()=>{
 const d=await draft();await f.publish(f.admin,randomUUID(),d.draftId,0);
 await f.lifecycle(f.admin,'hide',d.draftId);await f.lifecycle(f.admin,'restore',d.draftId);
 for(const action of ['startDelete','finishDelete'])await assert.rejects(()=>f.lifecycle(f.admin,action,d.draftId),/UPLOAD_PUBLISHED_PROTECTED/);
 const other=await draft();await f.lifecycle(f.admin,'startDelete',other.draftId);
 await assert.rejects(()=>f.publish(f.admin,randomUUID(),other.draftId,1),/UPLOAD_DRAFT_DELETED/);
 assert.equal((await f.listDrafts(f.admin)).drafts.find(r=>r.draftId===d.draftId).everPublished,true);
});
test('R2 cleanup signs a constrained DELETE and treats absent objects as already removed',async()=>{
 const {createStorage}=await import('../supabase/functions/content-upload/r2.mjs');
 const {AwsClient}=require('aws4fetch');let method,requests=0,status=404;
 const storage=createStorage({AwsClient,account:'a'.repeat(32),bucket:'synthetic-bucket',accessKeyId:'synthetic',secretAccessKey:'synthetic',fetchFn:async(request,options)=>{requests++;method=options.method;assert.ok(request.url.includes('/synthetic-bucket/drafts/'));return new Response(null,{status});}});
 await storage.remove({objectKey:'drafts/'+randomUUID()+'/'+randomUUID()});assert.equal(method,'DELETE');
 status=403;await assert.rejects(()=>storage.remove({objectKey:'drafts/'+randomUUID()+'/'+randomUUID()}),/STORAGE_UNAVAILABLE/);
 await assert.rejects(()=>storage.remove({objectKey:'published/anything'}),/INVALID_OBJECT_KEY/);assert.equal(requests,2);
});
