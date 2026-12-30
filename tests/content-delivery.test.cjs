const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { randomUUID } = require('node:crypto');
const { fixture, packageFiles, encode } = require('./content-upload-fixture.cjs');

let f, deliveryHandler, publishedVersionId;
const scope = { placementId: 'sem1_math', bucket: 'pastUnit', entryId: 'unit_math_one' };

test('delivery uses configured exact upload/local/preview and delivery origins', async () => {
  const { configuredDeliveryOrigins, createHandler } = await import('../supabase/functions/content-delivery/core.mjs');
  const origins = configuredDeliveryOrigins('https://example.test', 'https://delivery.test',
    'https://preview.test', 'http://localhost:4173');
  assert.deepEqual(origins, ['https://example.test', 'https://delivery.test', 'https://preview.test', 'http://localhost:4173']);
  let calls = 0;
  const handler = createHandler({ origins, resolve: async () => { calls++; return { entries: [] }; }, storage: {} });
  const url = 'https://example.test/delivery?action=list&placementId=sem1_math&bucket=pastPaper';
  for (const origin of origins) {
    const response = await handler(new Request(url, { headers: { origin } }));
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('access-control-allow-origin'), origin);
    assert.equal(response.headers.get('vary'), 'Origin');
    const preflight = await handler(new Request(url, { method: 'OPTIONS', headers: { origin } }));
    assert.equal(preflight.status, 200);
    assert.equal(preflight.headers.get('access-control-allow-origin'), origin);
  }
  for (const origin of ['http://localhost:4195', 'https://preview.test.evil.test', 'https://malicious.test']) {
    const response = await handler(new Request(url, { headers: { origin } }));
    assert.equal(response.status, 403);
    assert.equal(response.headers.get('access-control-allow-origin'), null);
    assert.equal((await response.json()).error, 'DELIVERY_ORIGIN_DENIED');
    assert.equal((await handler(new Request(url, { method: 'OPTIONS', headers: { origin } }))).status, 403);
  }
  assert.equal(calls, origins.length, 'denied origins never reach the database');
  assert.deepEqual(configuredDeliveryOrigins('', '', 'http://preview.test,https://preview.test/path', 'http://evil.test:4173'), []);
});

before(async () => {
  f = await fixture({ scoped: true });

  // Import delivery core and create delivery handler
  const core = await import('../supabase/functions/content-delivery/core.mjs');

  deliveryHandler = core.createHandler({
    origins: ['https://example.test'],
    resolve: async (placementId, bucket, entryId, action, versionId, itemId) => {
      // Mock the DB resolver call
      try {
        return (await f.db.query('select public.content_delivery_resolve($1,$2,$3,$4,$5::uuid,$6) as result', [placementId, bucket, entryId, action, versionId || null, itemId || null])).rows[0].result;
      } catch (e) {
        throw new core.DeliveryError(e.message || 'DELIVERY_ERROR', e.message.includes('NOT_FOUND') ? 404 : 403);
      }
    },
    storage: {
      read: async s => {
        if (!f.objects.has(s.objectKey)) throw new core.DeliveryError('STORAGE_NOT_FOUND', 404);
        return f.objects.get(s.objectKey);
      }
    }
  });

  // Create a published entry
  const target = { moduleKey: 'math', ...scope };
  const d = await f.manage(f.admin, 'begin', { operationId: randomUUID(), ...target });

  const mutate = (p) => { p.questions[0].id = 'scoped_' + randomUUID(); };
  const files = await packageFiles(d.draftId, mutate, target.moduleKey);
  const m = JSON.parse(new TextDecoder().decode(files['manifest.json']));
  Object.assign(m, target);
  m.units = [{ id: 1, label: 'Synthetic unit one' }];
  files['manifest.json'] = encode(m);

  for (const [name, bytes] of Object.entries(files)) {
    await f.put(d, name, bytes);
  }

  const r = await f.call('validate', { draftId: d.draftId });
  assert.equal(r.status, 200);

  const op = randomUUID();
  const published = await f.publish(f.admin, op, d.draftId, 0);
  publishedVersionId = published.draftId;
});

after(async () => {
  await f?.db.close();
});

async function get(action, extraParams = {}, origin = 'https://example.test') {
  const url = new URL('https://example.test/delivery');
  url.searchParams.set('action', action);
  url.searchParams.set('placementId', scope.placementId);
  url.searchParams.set('bucket', scope.bucket);
  url.searchParams.set('entryId', scope.entryId);
  if (publishedVersionId) url.searchParams.set('versionId', publishedVersionId);
  for (const [k, v] of Object.entries(extraParams)) url.searchParams.set(k, v);

  const response = await deliveryHandler(new Request(url, {
    method: 'GET',
    headers: { origin }
  }));

  let data;
  if (response.headers.get('content-type')?.includes('application/json')) {
    data = await response.json();
  } else {
    data = await response.arrayBuffer();
  }

  return { status: response.status, headers: response.headers, data };
}

test('successful read-only delivery of published head, manifest, and pack', async () => {
  // Test head
  const head = await get('head');
  assert.equal(head.status, 200, JSON.stringify(head.data));
  assert.equal(head.data.visibility, 'published');
  assert.equal(head.data.access, 'free');
  assert.equal(head.data.versionId, publishedVersionId);
  assert.ok(head.headers.get('access-control-allow-origin'));

  // Test manifest
  const manifest = await get('manifest');
  assert.equal(manifest.status, 200);
  assert.equal(manifest.data.versionId, publishedVersionId);
  assert.equal(manifest.headers.get('cache-control'), 'public, max-age=31536000, immutable');

  // Test pack
  const pack = await get('pack', { itemId: 'sample' });
  assert.equal(pack.status, 200);
  assert.equal(pack.data.subject, 'math');
  assert.equal(pack.headers.get('cache-control'), 'public, max-age=31536000, immutable');
});

test('CORS handles origins appropriately', async () => {
  const allowed = await get('head', {}, 'https://example.test');
  assert.equal(allowed.headers.get('access-control-allow-origin'), 'https://example.test');

  const notAllowed = await get('head', {}, 'https://malicious.com');
  assert.equal(notAllowed.status, 403);
  assert.equal(notAllowed.headers.get('access-control-allow-origin'), null);
});

test('delivery strictly denies unpublished versions, archived entries, and arbitrary keys', async () => {
  // Try fetching arbitrary key (invalid action)
  const invalid = await get('arbitrary');
  assert.equal(invalid.status, 400);
  assert.match(invalid.data.error, /DELIVERY_INVALID_INPUT/);

  // Try fetching with mismatched versionId (draft or another entry's version)
  const wrongVersion = await get('manifest', { versionId: randomUUID() });
  assert.equal(wrongVersion.status, 403);
  assert.match(wrongVersion.data.error, /DELIVERY_UNAUTHORIZED_VERSION/);

  // Try fetching from a non-published placement
  const url = new URL('https://example.test/delivery');
  url.searchParams.set('action', 'head');
  url.searchParams.set('placementId', 'nonexistent');
  url.searchParams.set('bucket', 'pastUnit');
  url.searchParams.set('entryId', 'unit_math_one');
  const missing = await deliveryHandler(new Request(url, { method: 'GET', headers: { origin: 'https://example.test' } }));
  assert.equal(missing.status, 404);
  const errData = await missing.json();
  assert.match(errData.error, /DELIVERY_NOT_FOUND/);
});

test('list exposes only active free published entries in the selected placement', async () => {
  const listed = await get('list');
  assert.equal(listed.status, 200);
  assert.deepEqual(listed.data.entries.map(e => e.entryId), [scope.entryId]);
  assert.equal(listed.data.moduleKey, 'math');
  await f.db.exec("update mora_private.content_entry_publication set delivery_access='premium' where entry_id='unit_math_one'");
  assert.deepEqual((await get('list')).data.entries, []);
  assert.equal((await get('head')).status, 404);
  await f.db.exec("update mora_private.content_entry_publication set delivery_access='free' where entry_id='unit_math_one'");
});

test('archiving each real ancestor or entry revokes list and direct bytes', async () => {
  const cases = [
    ['curriculum_placements', 'sem1_math'],
    ['curriculum_modules', 'math'],
    ['curriculum_semesters', 'sem1'],
    ['curriculum_units', 'unit_math_one'],
  ];
  for (const [table, id] of cases) {
    await f.db.query(`update public.${table} set status='archived' where id=$1`, [id]);
    assert.equal((await get('head')).status, 404, table);
    assert.equal((await get('manifest')).status, 404, table);
    const listed = await get('list');
    assert.equal(listed.status, table === 'curriculum_units' ? 200 : 404, table);
    if (listed.status === 200) assert.deepEqual(listed.data.entries, []);
    await f.db.query(`update public.${table} set status='published' where id=$1`, [id]);
  }
});

test('archived department and shared identity hide the same module placement', async () => {
  // A second published placement of the same module must not borrow sem1 access.
  await f.db.exec(`insert into public.curriculum_units(id,placement_id,unit_key,label,status)
    values('shared_unit','shared_math',2,'Shared test','published');`);
  const shared = { placementId: 'shared_math', entryId: 'shared_unit' };
  const d = await f.manage(f.admin, 'begin', {operationId: randomUUID(), moduleKey:'math', bucket:'pastUnit', ...shared});
  const files = await packageFiles(d.draftId, p => {p.questions[0].id='shared_'+randomUUID();p.questions[0].unit=2;}, 'math');
  const manifest = JSON.parse(new TextDecoder().decode(files['manifest.json']));
  Object.assign(manifest, {moduleKey:'math', bucket:'pastUnit', ...shared, units:[{id:2,label:'Shared test'}]});
  files['manifest.json'] = encode(manifest);
  for (const [name, bytes] of Object.entries(files)) await f.put(d, name, bytes);
  assert.equal((await f.call('validate', {draftId:d.draftId})).status, 200);
  await f.publish(f.admin, randomUUID(), d.draftId, 0);
  assert.equal((await get('head', shared)).status, 200);
  for (const [table, id] of [['curriculum_departments','mechanical'],['curriculum_streams','mechatronics'],
    ['curriculum_department_identities','identity_mechanical'],['curriculum_stream_identities','identity_mechatronics']]) {
    await f.db.query(`update public.${table} set status='archived' where id=$1`, [id]);
    assert.equal((await get('head', shared)).status, 404, table);
    assert.equal((await get('head')).status, 200, `unrelated sem1 after ${table}`);
    await f.db.query(`update public.${table} set status='published' where id=$1`, [id]);
  }
});

test('OPTIONS request returns CORS headers', async () => {
  const response = await deliveryHandler(new Request('https://example.test/delivery', {
    method: 'OPTIONS',
    headers: { origin: 'https://example.test' }
  }));
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('access-control-allow-methods'), 'GET, OPTIONS');
});

test('historical head verifies the exact earlier published version after a newer release', async () => {
  const firstVersion=publishedVersionId;
  const firstHead=await get('version',{versionId:firstVersion});
  assert.equal(firstHead.status,200);
  assert.equal(firstHead.data.versionId,firstVersion);
  assert.match(firstHead.data.manifestHash,/^[a-f0-9]{64}$/);
  assert.equal(firstHead.headers.get('cache-control'),'no-store');

  const target={moduleKey:'math',...scope};
  const draft=await f.manage(f.admin,'begin',{operationId:randomUUID(),...target});
  const files=await packageFiles(draft.draftId,pack=>{
    pack.questions[0].id='replacement_'+randomUUID();
    pack.questions[0].text='Different synthetic revision';
  },target.moduleKey);
  const manifest=JSON.parse(new TextDecoder().decode(files['manifest.json']));
  Object.assign(manifest,target,{units:[{id:1,label:'Synthetic unit one'}]});
  files['manifest.json']=encode(manifest);
  for(const [name,bytes] of Object.entries(files))await f.put(draft,name,bytes);
  assert.equal((await f.call('validate',{draftId:draft.draftId})).status,200);
  const released=await f.publish(f.admin,randomUUID(),draft.draftId,1);
  assert.equal((await get('head')).data.versionId,released.draftId);
  const older=await get('version',{versionId:firstVersion});
  assert.equal(older.status,200);
  assert.equal(older.data.versionId,firstVersion);
  assert.equal(older.data.manifestHash,firstHead.data.manifestHash);
  assert.equal((await get('manifest',{versionId:firstVersion})).status,200);

  const unknown=await get('version',{versionId:randomUUID()});
  assert.equal(unknown.status,403);
  assert.match(unknown.data.error,/DELIVERY_UNAUTHORIZED_VERSION/);
  assert.equal((await get('version',{versionId:'bad'})).status,400);
  await f.db.exec("update mora_private.content_entry_publication set delivery_access='premium' where entry_id='unit_math_one'");
  assert.equal((await get('version',{versionId:firstVersion})).status,404);
  await f.db.exec("update mora_private.content_entry_publication set delivery_access='free' where entry_id='unit_math_one'");
  await f.db.exec("update public.curriculum_semesters set status='archived' where id='sem1'");
  assert.equal((await get('version',{versionId:firstVersion})).status,404);
  await f.db.exec("update public.curriculum_semesters set status='published' where id='sem1'");
  assert.equal((await get('version',{versionId:firstVersion,placementId:'shared_math',entryId:'shared_unit'})).status,403);
  await f.db.exec("update public.curriculum_placements set module_id='other' where id='sem1_math'");
  assert.equal((await get('version',{versionId:firstVersion})).status,404);
  assert.equal((await get('manifest',{versionId:firstVersion})).status,404);
  await f.db.exec("update public.curriculum_placements set module_id='math' where id='sem1_math'");
});

test('Stage 3b: listAll returns all four published free buckets in one verified query and rejects malformed inputs or unpublished chains', async () => {
  const reqUrl = new URL('https://example.test/delivery');
  reqUrl.searchParams.set('action', 'listAll');
  reqUrl.searchParams.set('placementId', scope.placementId);
  const res = await deliveryHandler(new Request(reqUrl, { method: 'GET', headers: { origin: 'https://example.test' } }));
  assert.equal(res.status, 200);
  assert.equal(res.headers.get('cache-control'), 'public, max-age=60, stale-while-revalidate=300');
  const body = await res.json();
  assert.equal(body.placementId, scope.placementId);
  assert.equal(body.moduleKey, 'math');
  assert.equal(body.buckets.pastUnit.length, 1);
  assert.equal(body.buckets.pastUnit[0].entryId, scope.entryId);
  assert.deepEqual(body.buckets.pastPaper, []);
  assert.deepEqual(body.buckets.targetNormal, []);
  assert.deepEqual(body.buckets.targetHard, []);

  // Reject unexpected extra query params on listAll
  for (const [k, v] of [['bucket', 'pastUnit'], ['entryId', scope.entryId], ['versionId', publishedVersionId], ['itemId', 'p1']]) {
    const bad = new URL(reqUrl);
    bad.searchParams.set(k, v);
    const badRes = await deliveryHandler(new Request(bad, { method: 'GET', headers: { origin: 'https://example.test' } }));
    assert.equal(badRes.status, 400, `listAll must reject extra param ${k}`);
    assert.equal((await badRes.json()).error, 'DELIVERY_INVALID_INPUT');
  }

  // Reject disallowed origin
  const denied = await deliveryHandler(new Request(reqUrl, { method: 'GET', headers: { origin: 'https://evil.test' } }));
  assert.equal(denied.status, 403);

  // Unpublished semester hides placement from listAll identically to list
  await f.db.exec("update public.curriculum_semesters set status='archived' where id='sem1'");
  const hidden = await deliveryHandler(new Request(reqUrl, { method: 'GET', headers: { origin: 'https://example.test' } }));
  assert.equal(hidden.status, 404);
  await f.db.exec("update public.curriculum_semesters set status='published' where id='sem1'");

  // Verify anon & authenticated still cannot invoke content_delivery_resolve directly
  for (const role of ['anon', 'authenticated']) {
    await f.db.exec(`set role ${role}`);
    await assert.rejects(f.db.query("select public.content_delivery_resolve('sem1_math', null, null, 'listAll', null, null)"), /permission denied/);
    await f.db.exec('reset role');
  }
});
