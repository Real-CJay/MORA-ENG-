// Synthetic SQL, Edge Function, security-boundary, and Curriculum Admin UI tests
// for permanent deletion of curriculum_papers and curriculum_units (Option 1).
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { randomUUID, webcrypto } = require('node:crypto');
const { fixture, encode } = require('./content-upload-fixture.cjs');

async function publishSyntheticPaper(f, { paperId = 'paper_math_2024', paperKey = '2024 Batch A', paperLabel = 'Synthetic 2024 paper', qid = 'del_test_Q01', assetId = 'fig_del' } = {}) {
  const { png } = await import('./image-fixtures.mjs');
  const pngBytes = png(16, 16);
  const scope = { moduleKey: 'math', placementId: 'sem1_math', entryId: paperId, bucket: 'pastPaper' };
  const d = await f.manage(f.admin, 'begin', { operationId: randomUUID(), ...scope });
  const pack = {
    schemaVersion: 2,
    subject: 'math',
    bucket: 'pastPaper',
    stimuli: {},
    images: { [assetId]: { src: `${assetId}.png` } },
    questions: [{
      id: qid,
      source: { order: 1, qno: '1' },
      type: 'mcq',
      unit: 1,
      year: paperKey,
      body: [{ type: 'text', value: 'Synthetic delete test question.' }, { type: 'image', assetId }],
      options: [
        { label: 'A', body: [{ type: 'text', value: 'One' }] },
        { label: 'B', body: [{ type: 'text', value: 'Two' }] }
      ],
      answer: { mode: 'single', value: 'B' },
      explanation: [{ type: 'text', value: 'B is right.' }]
    }]
  };
  const packBytes = encode(pack);
  const manifest = {
    contentVersion: 1,
    moduleKey: 'math',
    versionId: d.draftId,
    ...scope,
    units: [{ id: 1, label: 'Synthetic unit one' }],
    papers: [{ year: paperKey, label: paperLabel }],
    packs: [{ packId: 'pack_1', bucket: 'pastPaper', bytes: packBytes.length, sha256: await f.core.sha256(packBytes), questionCount: 1 }],
    assets: [{ assetId, sha256: await f.core.sha256(pngBytes), bytes: pngBytes.length, mime: 'image/png', width: 16, height: 16 }],
    questionImages: {}
  };
  await f.put(d, 'manifest.json', encode(manifest), 'manifest');
  await f.put(d, 'pack_1.json', packBytes, 'pack');
  await f.put(d, `${assetId}.png`, pngBytes, 'image', 'image/png');
  const vRes = await f.call('validate', { draftId: d.draftId });
  assert.equal(vRes.status, 200);
  const vBody = await vRes.json();
  assert.equal(vBody.state, 'validated');
  const pRes = await f.call('publish', { draftId: d.draftId, operationId: randomUUID(), expectedRevision: 0 });
  assert.equal(pRes.status, 200);
  return { draftId: d.draftId, scope };
}

test('deleteEntry permanently removes published paper, R2 objects, publication records, question IDs, and frees paper_key for re-import', async () => {
  const { imageHeader } = await import('../supabase/functions/content-upload/image-header.mjs');
  const f = await fixture({ scoped: true, allowV2Publication: true, validateImage: imageHeader });
  try {
    const { draftId } = await publishSyntheticPaper(f);
    assert.equal(f.objects.size, 3, 'manifest + pack + png stored in R2');

    const rev0 = Number((await f.db.query('select revision from public.curriculum_revision where singleton')).rows[0].revision);

    // Non-admin rejected
    const denied = await f.call('deleteEntry', { entity: 'papers', id: 'paper_math_2024', revision: rev0, force: false }, f.student);
    assert.equal(denied.status, 409);

    // Bad payload rejected
    const bad = await f.call('deleteEntry', { entity: 'semesters', id: 'sem1', revision: rev0, force: false });
    assert.equal(bad.status, 400);

    // Stale revision rejected
    const stale = await f.call('deleteEntry', { entity: 'papers', id: 'paper_math_2024', revision: rev0 + 5, force: false });
    assert.equal(stale.status, 409);
    assert.equal((await stale.json()).error, 'CATALOG_CONFLICT');
    assert.equal(f.objects.size, 3, 'R2 untouched on conflict');

    // Valid permanent delete
    const res = await f.call('deleteEntry', { entity: 'papers', id: 'paper_math_2024', revision: rev0, force: false });
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.deleted, true);
    assert.equal(data.revision, rev0 + 1);
    assert.equal(data.removedDrafts, 1);
    assert.equal(data.removedUploads, 3);
    assert.equal(f.objects.size, 0, 'All R2 objects removed');

    // Verify every Postgres table cleaned
    assert.equal((await f.db.query("select count(*)::int c from public.curriculum_papers where id='paper_math_2024'")).rows[0].c, 0);
    assert.equal((await f.db.query("select count(*)::int c from mora_private.content_entry_publication where entry_id='paper_math_2024'")).rows[0].c, 0);
    assert.equal((await f.db.query('select count(*)::int c from mora_private.content_published_versions where draft_id=$1', [draftId])).rows[0].c, 0);
    assert.equal((await f.db.query("select count(*)::int c from mora_private.content_published_question_ids where id='del_test_Q01'")).rows[0].c, 0);
    assert.equal((await f.db.query("select count(*)::int c from public.curriculum_question_ids where id='del_test_Q01'")).rows[0].c, 0);
    assert.equal(Number((await f.db.query('select retained_bytes from mora_private.content_upload_budget where id=true')).rows[0].retained_bytes), 0);

    // Verify paper_key and question ID are completely free for clean re-import!
    await f.db.query(
      "insert into public.curriculum_papers(id,placement_id,paper_key,label,status,sort_order) values('paper_math_2024_new','sem1_math','2024 Batch A','Re-imported 2024','published',20)"
    );
    const rePub = await publishSyntheticPaper(f, { paperId: 'paper_math_2024_new', paperKey: '2024 Batch A', paperLabel: 'Re-imported 2024', qid: 'del_test_Q01' });
    assert.ok(rePub.draftId);
  } finally {
    await f.db.close();
  }
});

test('deleteEntry blocks when saved V2 student history exists unless force=true is explicitly passed', async () => {
  const { imageHeader } = await import('../supabase/functions/content-upload/image-header.mjs');
  const f = await fixture({ scoped: true, allowV2Publication: true, validateImage: imageHeader });
  try {
    await f.db.exec(`
      create table public.v2_answer_history (
        user_id uuid not null, module_key text not null, content_version_id text not null, question_id text not null
      );
      create table public.v2_quiz_sessions (
        operation_id uuid primary key, user_id uuid not null, module_key text not null, content_version_id text not null, source_versions jsonb
      );
    `);
    const { draftId } = await publishSyntheticPaper(f);
    await f.db.query("insert into public.v2_answer_history values($1,'math',$2,'del_test_Q01')", [f.student, draftId]);
    await f.db.query("insert into public.v2_quiz_sessions values($1,$2,'math',$3,null)", [randomUUID(), f.student, draftId]);

    const rev0 = Number((await f.db.query('select revision from public.curriculum_revision where singleton')).rows[0].revision);

    // Without force -> blocked, zero R2 or DB removals
    const blockedRes = await f.call('deleteEntry', { entity: 'papers', id: 'paper_math_2024', revision: rev0, force: false });
    assert.equal(blockedRes.status, 200);
    const blocked = await blockedRes.json();
    assert.equal(blocked.blocked, true);
    assert.equal(blocked.reason, 'ENTRY_HAS_HISTORY');
    assert.equal(blocked.answerCount, 1);
    assert.equal(blocked.sessionCount, 1);
    assert.equal(f.objects.size, 3, 'R2 must remain intact when history blocks deletion');

    // With force=true -> deletes R2 + history + paper cleanly
    const forceRes = await f.call('deleteEntry', { entity: 'papers', id: 'paper_math_2024', revision: rev0, force: true });
    assert.equal(forceRes.status, 200);
    const forced = await forceRes.json();
    assert.equal(forced.deleted, true);
    assert.equal(forced.removedAnswers, 1);
    assert.equal(forced.removedSessions, 1);
    assert.equal(f.objects.size, 0);
    assert.equal((await f.db.query('select count(*)::int c from public.v2_answer_history')).rows[0].c, 0);
    assert.equal((await f.db.query('select count(*)::int c from public.v2_quiz_sessions')).rows[0].c, 0);
    assert.equal((await f.db.query("select count(*)::int c from public.curriculum_papers where id='paper_math_2024'")).rows[0].c, 0);
  } finally {
    await f.db.close();
  }
});

test('interrupted storage cleanup leaves a durable retry after the publication has gone', async () => {
  const { imageHeader } = await import('../supabase/functions/content-upload/image-header.mjs');
  const f = await fixture({ scoped:true, allowV2Publication:true, validateImage:imageHeader });
  try {
    await publishSyntheticPaper(f);
    const revision = Number((await f.db.query('select revision from public.curriculum_revision')).rows[0].revision);
    const remove = f.storage.remove;
    let failed = false;
    f.storage.remove = async slot => {
      const live = await f.db.query("select 1 from public.curriculum_papers where id='paper_math_2024'");
      assert.equal(live.rows.length,0);
      if (!failed) { failed=true; throw Error('interrupted'); }
      return remove(slot);
    };
    const response = await f.call('deleteEntry',{entity:'papers',id:'paper_math_2024',revision,force:false});
    assert.equal((await response.json()).cleanupPending,true);
    assert.equal(f.objects.size,1);
    assert.equal((await f.cleanupEntry(f.admin,[])).length,1);
    await assert.rejects(f.cleanupEntry(f.student,[]),/UPLOAD_ADMIN_REQUIRED/);
    await f.call('listDrafts',{});
    assert.equal(f.objects.size,0);
    assert.deepEqual(await f.cleanupEntry(f.admin,[]),[]);
  } finally { await f.db.close(); }
});

test('Curriculum Admin UI permanent delete requires typing DELETE, handles ENTRY_HAS_HISTORY force flow, and supports archived papers', async () => {
  const { JSDOM } = require('jsdom');
  const dom = new JSDOM('<div id="host"></div>', { url: 'http://localhost:4173/' });
  const catalog = require('./curriculum-fixture.cjs').contentSnapshot();
  catalog.visibility = 'admin';
  catalog.papers[0].status = 'archived'; // verify even archived papers can be permanently deleted!

  const calls = [];
  let forceNeeded = true;
  let refreshed = 0;

  const ctx = {
    window: dom.window,
    document: dom.window.document,
    AbortController,
    crypto: webcrypto,
    setTimeout,
    clearTimeout,
    navigator: { onLine: true },
    SUPABASE_URL: 'http://local.test',
    SUPABASE_ANON: 'synthetic',
    isAdmin: () => true,
    getUserId: () => 'admin-1',
    authGeneration: 1,
    MoraAdminSecurity: { canAccess: () => true },
    MoraCurriculum: {
      adminSnapshot: async () => structuredClone(catalog),
      refresh: async () => { refreshed++; }
    },
    fetch: async (_url, opts) => {
      const body = JSON.parse(opts.body);
      calls.push(body);
      if (forceNeeded && !body.payload.force) {
        return Response.json({ blocked: true, reason: 'ENTRY_HAS_HISTORY', answerCount: 5, sessionCount: 2, draftCount: 1, uploadCount: 2 });
      }
      catalog.papers = catalog.papers.filter(p => p.id !== body.payload.id);
      catalog.revision++;
      return Response.json({ deleted: true, entity: 'papers', id: body.payload.id, revision: catalog.revision, removedDrafts: 1, removedUploads: 2, removedAnswers: 5, removedSessions: 2 });
    }
  };
  ctx.window.MoraAdminSecurity = ctx.MoraAdminSecurity;
  ctx.window.MoraCurriculum = ctx.MoraCurriculum;
  ctx.window.confirm = () => true;
  vm.createContext(ctx);
  vm.runInContext("const _sb={auth:{getSession:async()=>({data:{session:{access_token:'tok',user:{id:'admin-1'}}}})}};", ctx);
  vm.runInContext(fs.readFileSync(path.join(__dirname, '../js/curriculum_content_metadata.js'), 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(path.join(__dirname, '../js/app_curriculum_admin.js'), 'utf8'), ctx);

  const host = dom.window.document.getElementById('host');
  ctx.window.MoraCurriculumAdmin.open({ host });
  await new Promise(r => setTimeout(r, 40));

  // Click the archived paper record in the tree
  const paperBtn = [...host.querySelectorAll('button.ca-record')].find(b => b.textContent.includes('Synthetic 2024 paper'));
  assert.ok(paperBtn, 'Paper button should exist in Curriculum tree');
  paperBtn.click();

  const openDelBtn = [...host.querySelectorAll('button')].find(b => b.textContent === 'Delete permanently');
  assert.ok(openDelBtn, 'Delete permanently button must appear even on archived papers');
  openDelBtn.click();

  const confirmBtn = () => [...host.querySelectorAll('button')].find(b => b.textContent === 'Confirm permanent delete');
  const input = host.querySelector('.ca-delete-confirm-input');
  assert.equal(confirmBtn().disabled, true, 'Confirm button must stay disabled until DELETE is typed');

  input.value = 'DELETE';
  input.dispatchEvent(new dom.window.Event('input', { bubbles: true }));
  assert.equal(confirmBtn().disabled, false);

  // First click returns ENTRY_HAS_HISTORY -> reveals force checkbox and disables confirm until checked
  confirmBtn().click();
  await new Promise(r => setTimeout(r, 40));
  assert.equal(calls.length, 1);
  assert.equal(calls[0].payload.force, false);
  assert.match(host.textContent, /5 answers across 2 sessions/);
  assert.equal(confirmBtn().disabled, true);

  // Check force box -> enables confirm -> deletes permanently!
  const forceChk = host.querySelector('.ca-delete-force input[type="checkbox"]');
  forceChk.checked = true;
  forceChk.dispatchEvent(new dom.window.Event('change', { bubbles: true }));
  assert.equal(confirmBtn().disabled, false);

  confirmBtn().click();
  await new Promise(r => setTimeout(r, 60));

  assert.equal(calls.length, 2);
  assert.equal(calls[1].payload.force, true);
  assert.equal(refreshed, 1);
  assert.match(host.textContent, /Permanently deleted "Synthetic 2024 paper"/);
  assert.equal(catalog.papers.length, 0);

  ctx.window.MoraCurriculumAdmin.close();
  dom.window.close();
});

test('access expiring after a storage delete leaves the slot unacknowledged for retry',async()=>{
  const {createHandler,UploadError}=await import('../supabase/functions/content-upload/core.mjs');
  const actor=randomUUID(),slot={draftId:randomUUID(),uploadId:randomUUID()};
  let expired=false,committed=false,acks=0;
  const handler=createHandler({origins:[],
    authenticate:async()=>{if(expired)throw new UploadError('SIGN_IN_REQUIRED',401);return actor;},
    deleteEntry:async()=>{committed=true;return {deleted:true};},
    cleanupEntry:async(_,ids)=>{acks+=ids.length;return [slot];},
    storage:{remove:async()=>{assert.ok(committed);expired=true;}}
  });
  const response=await handler(new Request('http://synthetic.test/upload',{method:'POST',
    headers:{authorization:'Bearer synthetic','content-type':'application/json'},
    body:JSON.stringify({action:'deleteEntry',payload:{entity:'papers',id:'paper_math_2024',revision:1,force:false}})}));
  assert.equal(response.status,401);
  assert.equal(expired,true);
  assert.equal(acks,0);
});
