const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { randomUUID } = require('node:crypto');
const { PGlite } = require('@electric-sql/pglite');
const { AwsClient } = require('aws4fetch');
let db, core, handler, actor, draft, slot;
const admin = randomUUID(), other = randomUUID(), student = randomUUID();
const objects = new Map();
const bytes = new TextEncoder().encode('{"synthetic":true}');
async function rpc(who, action, payload) {
  return (await db.query('select public.content_upload_manage($1::uuid,$2,$3::jsonb) as result', [who, action, JSON.stringify(payload)])).rows[0].result;
}
async function request(action, payload, overrides = {}) {
  const response = await handler(new Request('https://example.test/upload', {
    method: 'POST', headers: { authorization: 'Bearer synthetic', 'content-type': 'application/json', origin: 'https://example.test' },
    body: JSON.stringify({ action, payload }), ...overrides
  }));
  return { status: response.status, data: await response.json() };
}
before(async () => {
  core = await import('../supabase/functions/content-upload/core.mjs');
  db = new PGlite();
  await db.exec(`create role anon; create role authenticated; create role service_role;
    create schema mora_private; create table public.user_profiles(id uuid primary key,is_admin boolean);
    create table public.curriculum_modules(id text primary key,status text);
    insert into public.curriculum_modules values('synthetic','draft');`);
  await db.query('insert into public.user_profiles values($1,true),($2,true),($3,false)', [admin, other, student]);
  await db.exec(fs.readFileSync(path.join(__dirname, '../supabase/migrations/20260916122337_content_upload_reservations.sql'), 'utf8'));
  actor = admin;
  handler = core.createHandler({ origins: ['https://example.test'], authenticate: async () => actor,
    manage: async (...args) => { try { return await rpc(...args); } catch (e) { throw new core.UploadError(e.message.startsWith('UPLOAD_') ? e.message : 'INVALID_INPUT', 403); } },
    storage: { ticket: async () => ({ putUrl: 'https://synthetic.invalid/private', expiresIn: 60 }),
      read: async s => { if (!objects.has(s.objectKey)) throw new core.UploadError('UPLOAD_NOT_STORED', 409); return objects.get(s.objectKey); } }
  });
});
after(async () => { await db?.close(); });
test('preview origin is additive, exact and HTTPS-only', () => {
  const base = 'https://mora.example, http://localhost:4195';
  assert.deepEqual(core.configuredUploadOrigins(base, 'https://preview.example'),
    ['https://mora.example', 'http://localhost:4195', 'https://preview.example']);
  assert.deepEqual(core.configuredUploadOrigins(base, 'https://old-preview.example, https://new-preview.example'),
    ['https://mora.example', 'http://localhost:4195', 'https://old-preview.example', 'https://new-preview.example']);
  for (const invalid of ['*', 'http://preview.example', 'https://preview.example/path']) {
    assert.deepEqual(core.configuredUploadOrigins(base, invalid),
      ['https://mora.example', 'http://localhost:4195']);
  }
  assert.deepEqual(core.configuredUploadOrigins(base, 'https://evil.example/path,https://preview.example'),
    ['https://mora.example', 'http://localhost:4195', 'https://preview.example']);
});
test('optional localhost upload origin is exact and rejects nonlocal hosts', () => {
  assert.deepEqual(core.configuredUploadOrigins('https://mora.example', '', 'http://localhost:4173'),
    ['https://mora.example', 'http://localhost:4173']);
  for (const invalid of ['*', 'http://127.0.0.1:4173', 'http://evil.example:4173', 'http://localhost:4173/path', 'https://localhost:4173']) {
    assert.deepEqual(core.configuredUploadOrigins('https://mora.example', '', invalid), ['https://mora.example']);
  }
});
test('database roles cannot spoof admin or directly access upload state', async () => {
  for (const role of ['anon', 'authenticated']) {
    await db.exec(`set role ${role}`);
    await assert.rejects(() => rpc(admin, 'begin', { operationId: randomUUID(), moduleKey: 'synthetic' }), /permission denied/);
    await assert.rejects(() => db.query('select * from mora_private.content_uploads'), /permission denied/);
    await db.exec('reset role');
  }
  await db.exec('set role service_role');
  await assert.rejects(() => rpc(student, 'begin', { operationId: randomUUID(), moduleKey: 'synthetic' }), /UPLOAD_ADMIN_REQUIRED/);
  await db.exec('reset role');
});
test('begin and reserve retry with stable identity and no repeated budget', async () => {
  const input = { operationId: randomUUID(), moduleKey: 'synthetic' };
  draft = await rpc(admin, 'begin', input);
  assert.deepEqual(await rpc(admin, 'begin', input), draft);
  const payload = { operationId: randomUUID(), draftId: draft.draftId, kind: 'pack', filename: 'synthetic.json', mime: 'application/json', bytes: bytes.length, sha256: await core.sha256(bytes) };
  slot = await rpc(admin, 'reserve', payload);
  const [a,b] = await Promise.all([rpc(admin, 'reserve', payload), rpc(admin, 'reserve', payload)]);
  assert.equal(a.uploadId, b.uploadId);
  assert.equal((await db.query('select retained_bytes from mora_private.content_upload_budget')).rows[0].retained_bytes, bytes.length);
  await assert.rejects(() => rpc(admin, 'reserve', { ...payload, filename: 'changed.json' }), /UPLOAD_OPERATION_CONFLICT/);
  await assert.rejects(() => rpc(other, 'status', { draftId: draft.draftId }), /UPLOAD_NOT_FOUND/);
});
test('completion verifies bytes, rejects missing/mismatched objects, remains unvalidated', async () => {
  assert.equal((await request('complete', { uploadId: slot.uploadId })).data.error, 'UPLOAD_NOT_STORED');
  objects.set(slot.objectKey, new Uint8Array(bytes.length));
  assert.equal((await request('complete', { uploadId: slot.uploadId })).data.error, 'UPLOAD_INTEGRITY');
  objects.set(slot.objectKey, bytes);
  const completed = await request('complete', { uploadId: slot.uploadId });
  assert.equal(completed.status, 200); assert.equal(completed.data.state, 'stored_unvalidated');
  assert.equal(completed.data.objectKey, undefined);
  assert.deepEqual(await request('complete', { uploadId: slot.uploadId }), completed);
  assert.equal((await request('status', { draftId: draft.draftId })).data.uploads.length, 1);
  assert.equal((await request('stored', { uploadId: slot.uploadId })).data.error, 'INVALID_ACTION');
});
test('malformed inputs, duplicate keys, missing authorization and origins rejected', async () => {
  for (const text of ['{"action":"begin","action":"status","payload":{}}', '{"action":"begin","payload":{"a":1,"a":2}}', '{', '{} trailing']) {
    assert.equal((await request('', {}, { body: text })).data.error, 'INVALID_JSON');
  }
  assert.equal((await request('status', {}, { body: ' '.repeat(262145) })).status, 413);
  assert.equal((await request('status', {}, { headers: { 'content-type': 'application/json' } })).status, 401);
  assert.equal((await request('status', {}, { headers: { origin: 'https://evil.invalid' } })).status, 403);
  for (const value of [null, {}, 42]) await assert.rejects(() => rpc(admin, 'status', { draftId: value }), /UPLOAD_INVALID_INPUT/);
});
test('quotas, revocation and archived module fail closed', async () => {
  const input = { operationId: randomUUID(), draftId: draft.draftId, kind: 'pack', filename: 'another.json', mime: 'application/json', bytes: bytes.length, sha256: slot.sha256 };
  await db.exec('update mora_private.content_upload_budget set retained_bytes=1073741824');
  await assert.rejects(() => rpc(admin, 'reserve', input), /UPLOAD_BYTE_BUDGET/);
  await db.exec('update mora_private.content_upload_budget set retained_bytes=0,day_bytes=104857600');
  await assert.rejects(() => rpc(admin, 'reserve', input), /UPLOAD_BYTE_BUDGET/);
  await db.query('update public.user_profiles set is_admin=false where id=$1', [admin]);
  assert.equal((await request('complete', { uploadId: slot.uploadId })).data.error, 'UPLOAD_ADMIN_REQUIRED');
  await db.query('update public.user_profiles set is_admin=true where id=$1', [admin]);
  await db.exec("update public.curriculum_modules set status='archived'");
  await assert.rejects(() => rpc(admin, 'status', { draftId: draft.draftId }), /UPLOAD_MODULE_UNAVAILABLE/);
  await db.exec("update public.curriculum_modules set status='draft'; update mora_private.content_upload_budget set requests=60,minute_start=clock_timestamp()");
  assert.equal((await request('status', { draftId: draft.draftId })).status, 429);
});
test('bounded readers time out and control parser rejects nested/escaped duplicates', async () => {
  await assert.rejects(() => core.boundedBytes(new ReadableStream({ start() {} }), 50, 10), /READ_TIMEOUT/);
  for (const input of ['{"action":"x","\\u0061ction":"y"}', '{"a":{"b":{}}}', '{"a":true,}', '{"a":01}', '{"a":[]}']) {
    assert.throws(() => core.controlJSON(input), /INVALID_JSON/);
  }
});
test('R2 signature locks byte length, type, immutable create and expiry; reads bounded', async () => {
  const { createStorage } = await import('../supabase/functions/content-upload/r2.mjs');
  const config = { AwsClient, account: 'a'.repeat(32), bucket: 'synthetic-private', accessKeyId: 'synthetic-key', secretAccessKey: 'synthetic-secret' };
  const storage = createStorage({ ...config, fetchFn: async () => new Response(bytes, { headers: { 'content-type': slot.mime, 'content-length': String(bytes.length) } }) });
  const ticket = await storage.ticket(slot), url = new URL(ticket.putUrl);
  assert.equal(url.searchParams.get('X-Amz-Expires'), '60');
  assert.equal(url.searchParams.get('X-Amz-SignedHeaders'), 'content-length;content-type;host;if-none-match');
  assert.equal(ticket.putHeaders['If-None-Match'], '*');
  assert.notEqual(new URL((await storage.ticket({ ...slot, bytes: slot.bytes + 1 })).putUrl).searchParams.get('X-Amz-Signature'), url.searchParams.get('X-Amz-Signature'));
  assert.deepEqual(await storage.read(slot), bytes);
  assert.equal(await storage.exists(slot), true);
  const oversized = createStorage({ ...config, fetchFn: async () => new Response(new Uint8Array(slot.bytes + 1), { headers: { 'content-type': slot.mime } }) });
  await assert.rejects(() => oversized.read(slot), /BODY_TOO_LARGE/);
});

test('R2 integrity diagnostics distinguish size and type without exposing private values', async () => {
  const { createStorage } = await import('../supabase/functions/content-upload/r2.mjs');
  const config = { AwsClient, account: 'a'.repeat(32), bucket: 'synthetic-private', accessKeyId: 'synthetic-key', secretAccessKey: 'synthetic-secret' };
  const privateSlot = { ...slot, kind: 'pack', filename: 'PRIVATE_FILENAME', privateText: 'PRIVATE_QUESTION_TEXT' };
  for (const [headers, operation, expected] of [
    [{ 'content-type': slot.mime, 'content-length': String(slot.bytes + 1) }, 'HEAD', { sizeMatches: false, mimeMatches: true, reportedBytes: slot.bytes + 1, lengthHeaderPresent: true }],
    [{ 'content-type': 'image/png', 'content-length': String(slot.bytes) }, 'HEAD', { sizeMatches: true, mimeMatches: false, reportedBytes: slot.bytes, lengthHeaderPresent: true }],
    [{ 'content-type': 'image/png' }, 'GET', { sizeMatches: null, mimeMatches: false, reportedBytes: null, lengthHeaderPresent: false }]
  ]) {
    const records = [];
    const storage = createStorage({ ...config, fetchFn: async () => new Response(null, { headers }), onIntegrityFailure: data => records.push(data) });
    await assert.rejects(() => operation === 'HEAD' ? storage.exists(privateSlot) : storage.read(privateSlot), error => error.message === 'UPLOAD_INTEGRITY' && error.status === 409);
    assert.deepEqual(records, [{ operation, fileKind: 'pack', expectedBytes: slot.bytes, ...expected }]);
    const logged = JSON.stringify(records);
    for (const sensitive of [privateSlot.filename, privateSlot.privateText, privateSlot.objectKey, config.accessKeyId, config.secretAccessKey, config.account]) assert.ok(!logged.includes(sensitive));
  }
  const failedLogger = createStorage({ ...config, fetchFn: async () => new Response(null), onIntegrityFailure: () => { throw Error('logger failed'); } });
  await assert.rejects(() => failedLogger.exists(privateSlot), error => error.message === 'UPLOAD_INTEGRITY' && error.status === 409);
  const records = [];
  const valid = createStorage({ ...config, fetchFn: async () => new Response(null, { headers: { 'content-type': slot.mime, 'content-length': String(slot.bytes) } }), onIntegrityFailure: data => records.push(data) });
  assert.equal(await valid.exists(privateSlot), true);
  assert.deepEqual(records, []);
});

test('missing HEAD size uses bounded GET and exact size/hash verification, never a bypass', async () => {
  const { createStorage } = await import('../supabase/functions/content-upload/r2.mjs');
  const config = { AwsClient, account: 'a'.repeat(32), bucket: 'synthetic-private', accessKeyId: 'synthetic-key', secretAccessKey: 'synthetic-secret' };
  const goodSlot = { ...slot, kind: 'pack', bytes: bytes.length, sha256: await core.sha256(bytes) };
  for (const [body, expected] of [
    [bytes, null],
    [new Uint8Array(bytes.length), 'UPLOAD_INTEGRITY'],
    [bytes.slice(0, bytes.length - 1), 'UPLOAD_INTEGRITY'],
    [new Uint8Array(bytes.length + 1), 'BODY_TOO_LARGE']
  ]) {
    const methods = [];
    const storage = createStorage({ ...config, fetchFn: async request => {
      methods.push(request.method);
      return new Response(request.method === 'HEAD' ? null : body, { headers: { 'content-type': goodSlot.mime } });
    } });
    if (expected) await assert.rejects(() => storage.exists(goodSlot), error => error.message === expected);
    else assert.equal(await storage.exists(goodSlot), true);
    assert.deepEqual(methods, ['HEAD', 'GET']);
  }
  for (const length of ['0', String(bytes.length + 1), 'invalid']) {
    const methods = [];
    const storage = createStorage({ ...config, fetchFn: async request => {
      methods.push(request.method);
      return new Response(null, { headers: { 'content-type': goodSlot.mime, 'content-length': length } });
    } });
    await assert.rejects(() => storage.exists(goodSlot), /UPLOAD_INTEGRITY/);
    assert.deepEqual(methods, ['HEAD']);
  }
  const wrongType = createStorage({ ...config, fetchFn: async () => new Response(null, { headers: { 'content-type': 'image/png' } }) });
  await assert.rejects(() => wrongType.exists(goodSlot), /UPLOAD_INTEGRITY/);
  const missing = createStorage({ ...config, fetchFn: async request => new Response(null, { status: request.method === 'HEAD' ? 200 : 404, headers: { 'content-type': goodSlot.mime } }) });
  await assert.rejects(() => missing.exists(goodSlot), /UPLOAD_NOT_STORED/);
});
