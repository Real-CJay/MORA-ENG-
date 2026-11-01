const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { randomUUID } = require('node:crypto');
const { fixture, packageFiles, encode } = require('./content-upload-fixture.cjs');

let f;
before(async () => { f = await fixture(); });
after(async () => { await f?.db.close(); });

test('grading registration failure reports committed publication and retries the same publication receipt',async()=>{
 const local=await fixture();
 try{
  const files=await packageFiles();
  const draft=await local.manage(local.admin,'begin',{operationId:randomUUID(),moduleKey:'synthetic'});
  const manifest=JSON.parse(new TextDecoder().decode(files['manifest.json']));manifest.versionId=draft.draftId;
  await local.put(draft,'manifest.json',encode(manifest),'manifest');await local.put(draft,'sample.json',files['sample.json']);
  await local.call('validate',{draftId:draft.draftId});
  let registration=0;
  const handler=local.core.createHandler({origins:[],authenticate:async()=>local.admin,manage:local.manage,
   storage:local.storage,inventory:{version:1,ids:{}},publish:local.publish,
   registerGrading:async(serverDraft,checked)=>{registration++;assert.equal(serverDraft.draftId,draft.draftId);
    assert.equal(checked.questions[0].ans,1);if(registration===1)throw Error('private failure');}});
  const payload={operationId:randomUUID(),draftId:draft.draftId,expectedRevision:0};
  const send=()=>handler(new Request('http://synthetic.test/upload',{method:'POST',headers:{Authorization:'Bearer synthetic','Content-Type':'application/json'},body:JSON.stringify({action:'publish',payload})}));
  const first=await(await send()).json();assert.equal(first.gradingStatus,'pending');
  assert.equal((await local.publicationStatus(local.admin,'synthetic')).activeDraftId,draft.draftId);
  const retry=await(await send()).json();assert.equal(retry.gradingStatus,'ready');assert.equal(retry.revision,first.revision);
 }finally{await local.db.close();}
});

async function validatedDraft(mutate = () => {}) {
  const files = await packageFiles(null, mutate);
  const draft = await f.manage(f.admin, 'begin', { operationId: randomUUID(), moduleKey: 'synthetic' });
  const manifest = JSON.parse(new TextDecoder().decode(files['manifest.json']));
  manifest.versionId = draft.draftId;
  await f.put(draft, 'manifest.json', encode(manifest), 'manifest');
  await f.put(draft, 'sample.json', files['sample.json']);
  const response = await f.call('validate', { draftId: draft.draftId });
  assert.equal(response.status, 200);
  assert.equal((await response.json()).state, 'validated');
  return draft;
}

async function action(name, payload, who = f.admin) {
  const response = await f.call(name, payload, who);
  return { status: response.status, data: await response.json() };
}

test('publication metadata and RPCs remain service-only', async () => {
  for (const role of ['anon', 'authenticated']) {
    await f.db.exec(`set role ${role}`);
    try {
      await assert.rejects(() => f.db.query('select * from mora_private.content_module_publication'), /permission denied/);
      await assert.rejects(() => f.db.query('select public.content_publication_status($1,$2)', [f.admin, 'synthetic']), /permission denied/);
    } finally { await f.db.exec('reset role'); }
  }
  await f.db.exec('set role service_role');
  await assert.rejects(() => f.publicationStatus(f.student, 'synthetic'), /UPLOAD_ADMIN_REQUIRED/);
  await f.db.exec('reset role');
});

test('validated publication is explicit, revision checked, idempotent and reversible', async () => {
  const first = await validatedDraft();
  assert.deepEqual(await f.publicationStatus(f.admin, 'synthetic'), {
    moduleKey: 'synthetic', revision: 0, activeDraftId: null, versions: []
  });

  const firstOperation = randomUUID();
  const published = await action('publish', { draftId: first.draftId, operationId: firstOperation, expectedRevision: 0 });
  assert.equal(published.status, 200);
  assert.equal(published.data.revision, 1);
  assert.equal(published.data.draftId, first.draftId);
  assert.deepEqual(await action('publish', { draftId: first.draftId, operationId: firstOperation, expectedRevision: 0 }), published);
  assert.equal((await action('publish', { draftId: first.draftId, operationId: firstOperation, expectedRevision: 1 })).data.error, 'UPLOAD_OPERATION_CONFLICT');

  const noOp = await action('publish', { draftId: first.draftId, operationId: randomUUID(), expectedRevision: 1 });
  assert.equal(noOp.data.revision, 1);

  const second = await validatedDraft(pack => { pack.questions[0].exp = 'Updated synthetic explanation.'; });
  const third = await validatedDraft(pack => { pack.questions[0].exp = 'Another synthetic explanation.'; });
  const [a, b] = await Promise.all([
    action('publish', { draftId: second.draftId, operationId: randomUUID(), expectedRevision: 1 }),
    action('publish', { draftId: third.draftId, operationId: randomUUID(), expectedRevision: 1 })
  ]);
  assert.deepEqual([a.status, b.status].sort(), [200, 409]);
  assert.ok([a.data.error, b.data.error].includes('CONTENT_PUBLICATION_CONFLICT'));

  const status = await f.publicationStatus(f.admin, 'synthetic');
  assert.equal(status.revision, 2);
  assert.equal(status.versions.length, 2);
  assert.notEqual(status.activeDraftId, first.draftId);

  const rollback = await action('publish', { draftId: first.draftId, operationId: randomUUID(), expectedRevision: 2 });
  assert.equal(rollback.status, 200);
  assert.equal(rollback.data.revision, 3);
  assert.equal(rollback.data.draftId, first.draftId);
  assert.equal((await f.publicationStatus(f.admin, 'synthetic')).versions.length, 2);
});

test('missing objects, revoked admins and archived modules fail closed', async () => {
  const missing = await validatedDraft(pack => { pack.questions[0].exp = 'Missing-object candidate.'; });
  const status = await f.manage(f.admin, 'status', { draftId: missing.draftId });
  const slot = await f.manage(f.admin, 'slot', { uploadId: status.uploads[0].uploadId });
  f.objects.delete(slot.objectKey);
  assert.equal((await action('publish', { draftId: missing.draftId, operationId: randomUUID(), expectedRevision: 3 })).data.error, 'UPLOAD_NOT_STORED');
  assert.equal((await f.publicationStatus(f.admin, 'synthetic')).revision, 3);

  await f.db.query('update public.user_profiles set is_admin=false where id=$1', [f.admin]);
  assert.equal((await action('publishStatus', { moduleKey: 'synthetic' })).data.error, 'UPLOAD_ADMIN_REQUIRED');
  await f.db.query('update public.user_profiles set is_admin=true where id=$1', [f.admin]);
  await f.db.exec("update public.curriculum_modules set status='archived' where id='synthetic'");
  assert.equal((await action('publish', { draftId: missing.draftId, operationId: randomUUID(), expectedRevision: 3 })).data.error, 'UPLOAD_MODULE_UNAVAILABLE');
});
