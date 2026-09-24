const {test,before,after,beforeEach}=require('node:test');
const assert=require('node:assert/strict');
const {randomUUID}=require('node:crypto');
const {fixture,packageFiles,encode}=require('./content-upload-fixture.cjs');
let f,validateDraft,parseStrictJSON;
before(async()=>{f=await fixture();({validateDraft}=await import('../supabase/functions/content-upload/validation.mjs'));({parseStrictJSON}=await import('../supabase/functions/content-upload/strict-json.mjs'));});
beforeEach(async()=>f.resetRate());after(async()=>f?.db.close());
async function candidate(mutate,mod='synthetic') {
  const draft=await f.manage(f.admin,'begin',{operationId:randomUUID(),moduleKey:mod});
  const files=await packageFiles(draft.draftId,mutate,mod),slots={};
  for(const [name,bytes] of Object.entries(files))slots[name]=await f.put(draft,name,bytes);
  return {draft,files,slots};
}
test('all migrations apply; validation and identity tables are inaccessible to clients',async()=>{
  for(const role of ['anon','authenticated']) {
    await f.db.exec('set role '+role);
    for(const sql of ['select * from public.curriculum_question_ids',`select public.content_upload_freeze('${f.admin}', '${randomUUID()}')`,`select public.content_upload_validate_result('${f.admin}','${randomUUID()}','${randomUUID()}','validated','${'a'.repeat(64)}','{}')`])
      await assert.rejects(()=>f.db.query(sql),/permission denied/);
    await f.db.exec('reset role');
  }
});
test('empty candidates cannot validate; complete candidate freezes atomically and retries',async()=>{
  const empty=await f.manage(f.admin,'begin',{operationId:randomUUID(),moduleKey:'synthetic'});
  await assert.rejects(()=>f.freeze(f.admin,empty.draftId),/UPLOAD_INCOMPLETE/);
  const {draft,slots}=await candidate();const frozen=await f.freeze(f.admin,draft.draftId);
  assert.equal(frozen.state,'validating');
  const reservation={draftId:draft.draftId,operationId:randomUUID(),filename:'late.json',kind:'pack',mime:'application/json',bytes:2,sha256:await f.core.sha256(encode({}))};
  await assert.rejects(()=>f.manage(f.admin,'reserve',reservation),/UPLOAD_FROZEN/);
  assert.equal((await f.freeze(f.admin,draft.draftId)).validationToken,frozen.validationToken);
  const response=await f.call('validate',{draftId:draft.draftId});const result=await response.json();
  assert.equal(result.state,'validated',JSON.stringify(result));
  assert.equal((await (await f.call('validate',{draftId:draft.draftId})).json()).state,'validated');
  const preview=await f.call('preview',{uploadId:slots['sample.json'].uploadId});
  assert.equal(preview.status,200);assert.equal((await preview.json()).questions[0].ans,1);
  assert.equal(preview.headers.get('cache-control'),'no-store');
  const denied=await f.call('preview',{uploadId:slots['sample.json'].uploadId},f.other);assert.equal(denied.status,409);
  await assert.rejects(()=>f.finish(f.admin,draft.draftId,randomUUID(),'validated',result.manifestHash,result.diagnostics),/UPLOAD_FROZEN/);
});
test('database blocks changed scored identities, but permits explanation-only revisions',async()=>{
  for(const [change,expected] of [[p=>{p.questions[0].exp='An updated explanation.';},'validated'],[p=>{p.questions[0].ans=0;},'UPLOAD_QUESTION_ID_CONFLICT']]) {
    const {draft}=await candidate(change);const r=await (await f.call('validate',{draftId:draft.draftId})).json();assert.equal(r.state||r.error,expected);
  }
  const {draft}=await candidate(undefined,'other');
  assert.equal((await (await f.call('validate',{draftId:draft.draftId})).json()).error,'UPLOAD_QUESTION_ID_CONFLICT');
});
test('result writer rejects duplicate IDs in one validation receipt',async()=>{
  const {draft}=await candidate();
  const frozen=await f.freeze(f.admin,draft.draftId);
  const result=await validateDraft(frozen,f.storage,{inventory:{version:1,ids:{}}});
  result.diagnostics.identities.push({...result.diagnostics.identities[0]});
  await assert.rejects(()=>f.finish(f.admin,draft.draftId,frozen.validationToken,result.state,result.manifestHash,result.diagnostics),/UPLOAD_INVALID_INPUT/);
  assert.equal((await f.manage(f.admin,'status',{draftId:draft.draftId})).state,'validating');
});
test('revoked administrator and archived module cannot approve a frozen candidate',async()=>{
  const {draft}=await candidate();const snapshot=await f.freeze(f.admin,draft.draftId);
  const v=await validateDraft(snapshot,f.storage,{inventory:{version:1,ids:{}}});
  const finish=()=>f.finish(f.admin,draft.draftId,snapshot.validationToken,v.state,v.manifestHash,v.diagnostics);
  await f.db.query('update public.user_profiles set is_admin=false where id=$1',[f.admin]);await assert.rejects(finish,/UPLOAD_ADMIN_REQUIRED/);
  await f.db.query('update public.user_profiles set is_admin=true where id=$1',[f.admin]);
  await f.db.exec("update public.curriculum_modules set status='archived' where id='synthetic'");await assert.rejects(finish,/UPLOAD_MODULE_UNAVAILABLE/);
  await f.db.exec("update public.curriculum_modules set status='draft' where id='synthetic'");
});
test('manifest receipt retries once and filename collisions cannot substitute bytes',async()=>{
  const {draft,slots}=await candidate();const slot=slots['manifest.json'];
  const payload={draftId:draft.draftId,operationId:slot.operationId,kind:'manifest',filename:'manifest.json',mime:slot.mime,bytes:slot.bytes,sha256:slot.sha256};
  // The transport intentionally omits operation IDs from its public response.
  payload.operationId=(await f.db.query('select operation_id from mora_private.content_uploads where id=$1',[slot.uploadId])).rows[0].operation_id;
  const budget=(await f.db.query('select retained_bytes from mora_private.content_upload_budget')).rows[0].retained_bytes;
  assert.equal((await f.manage(f.admin,'reserve',payload)).uploadId,slot.uploadId);
  assert.equal((await f.db.query('select retained_bytes from mora_private.content_upload_budget')).rows[0].retained_bytes,budget);
  await assert.rejects(()=>f.manage(f.admin,'reserve',{...payload,operationId:randomUUID()}),/UPLOAD_FILENAME_CONFLICT/);
});
test('strict parser rejects duplicate/escaped keys, malformed JSON and excessive depth',()=>{
  for(const value of ['{"a":1,"a":2}','{"a":{"x":1,"\\u0078":2}}','[1,]','{"a":01}','{"a":1e999}', '['.repeat(40)+'0'+']'.repeat(40)])assert.throws(()=>parseStrictJSON(value));
  assert.equal(parseStrictJSON('{"a":[true,null,"x"]}').a[2],'x');
});
async function pure(mutator=()=>{},manifestMutator=()=>{},options={}) {
  const id=randomUUID(),files=await packageFiles(id,mutator),m=JSON.parse(new TextDecoder().decode(files['manifest.json']));manifestMutator(m);files['manifest.json']=encode(m);
  const uploads=[];
  for(const [filename,bytes]of Object.entries(files))uploads.push({filename,bytes:bytes.length,sha256:await f.core.sha256(bytes),uploadId:randomUUID(),state:'stored_unvalidated',kind:filename==='manifest.json'?'manifest':'pack',mime:'application/json'});
  return validateDraft({draftId:id,moduleKey:'synthetic',uploads},{read:async s=>files[s.filename]},{inventory:{version:1,ids:{}},...options});
}
test('live gate rejects invalid answers, units, papers, blocks, empty packs and identity changes',async()=>{
  assert.equal((await pure()).state,'validated');
  for(const edit of [q=>q.opts=[],q=>q.ans='1',q=>q.ans=2,q=>q.ans=-1,q=>q.unit=99,q=>q.text='',q=>q.blocks=[],q=>q.text='<img onerror=alert(1)>',q=>q.year={}])
    assert.equal((await pure(p=>edit(p.questions[0]))).state,'invalid');
  assert.equal((await pure(p=>p.questions=[])).state,'invalid');
  assert.equal((await pure(p=>p.bucket='pastPaper')).state,'invalid');
  assert.equal((await pure(()=>{},m=>m.questionImages.synthetic_q1={assetId:'missing',alt:''})).state,'invalid');
  assert.equal((await pure(()=>{},()=>{},{inventory:{version:1,ids:{synthetic_q1:[{moduleKey:'elsewhere',scoredHash:'a'.repeat(64)}]}}})).diagnostics.errors[0],'BUNDLED_QUESTION_ID_CONFLICT');
  assert.equal((await pure(()=>{},m=>m.packs[0].sha256='a'.repeat(64))).state,'invalid');
});
test('stored-object tampering and premature preview fail closed',async()=>{
  const {draft,slots}=await candidate();
  assert.equal((await(await f.call('preview',{uploadId:slots['sample.json'].uploadId})).json()).error,'UPLOAD_NOT_VALIDATED');
  f.objects.set(slots['sample.json'].objectKey,encode({tampered:true}));
  const result=await(await f.call('validate',{draftId:draft.draftId})).json();assert.equal(result.state,'invalid');assert.deepEqual(result.diagnostics.errors,['UPLOAD_INTEGRITY']);
});
