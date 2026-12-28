// Synthetic-only unit and end-to-end tests for Content Studio Batch Import.
// Never reads real question banks or connects to hosted Supabase/R2.
const { test, before, after, beforeEach } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { webcrypto } = require('node:crypto');
const { fixture } = require('./content-upload-fixture.cjs');

let f;
let pngBytes;

before(async () => {
  const imgFixtures = await import('./image-fixtures.mjs');
  const { imageHeader } = await import('../supabase/functions/content-upload/image-header.mjs');
  pngBytes = imgFixtures.png(24, 16);
  f = await fixture({
    scoped: true,
    allowV2Publication: true,
    validateImage: async (bytes, mime) => imageHeader(bytes, mime)
  });
  await f.db.exec("insert into public.curriculum_units(id,placement_id,unit_key,label,status) values('unit_fluid_one','sem1_fluid',1,'Synthetic fluid unit','published')");
});
beforeEach(async () => f.resetRate());
after(async () => f?.db.close());

class Element {
  constructor(tag) {
    this.tag = tag;
    this.children = [];
    this.handlers = {};
    this.isConnected = true;
    this.textContent = '';
    this.value = '';
    this.checked = false;
    this.disabled = false;
    this.files = [];
    this.className = '';
    this._style = {};
    this._attrs = {};
  }
  get style() { return this._style; }
  set style(v) { this._style = typeof v === 'string' ? { cssText: v } : v; }
  append(...xs) { this.children.push(...xs); }
  prepend(...xs) { this.children.unshift(...xs); }
  appendChild(x) { this.append(x); }
  replaceChildren(...xs) { this.children = xs; }
  setAttribute(k, v) { this._attrs[k] = String(v); this[k] = String(v); }
  getAttribute(k) { return this._attrs[k] ?? null; }
  addEventListener(k, fn) { if (fn) (this.handlers[k] ||= []).push(fn); }
  focus() {}
  querySelector(sel) {
    return all(this).find(x => sel[0] === '#' ? x.id === sel.slice(1) : sel[0] === '.' ? x.className.split(/\s+/).includes(sel.slice(1)) : x.tag === sel);
  }
  click() {
    if (this.disabled) return;
    for (const fn of this.handlers.click || []) fn({ target: this, preventDefault() {} });
  }
}

const all = e => [e, ...e.children.flatMap(all)];
const textOf = e => all(e).map(x => x.textContent).join(' ');

async function settle(host, needle, maxTicks = 3000) {
  for (let i = 0; i < maxTicks; i++) {
    if (textOf(host).includes(needle)) return;
    await new Promise(setImmediate);
  }
  assert.fail(`Timed out waiting for "${needle}" in:\n${textOf(host)}`);
}

function makeFile(relPath, content, type = 'application/json') {
  const bytes = content instanceof Uint8Array
    ? content
    : new TextEncoder().encode(typeof content === 'string' ? content : JSON.stringify(content));
  const name = relPath.split('/').pop();
  const file = new File([bytes], name, { type });
  Object.defineProperty(file, 'webkitRelativePath', { value: relPath, configurable: true });
  return file;
}

function makeSyntheticPack({ subject, year, idPrefix, unit = 1, assetId = null }) {
  const body = [{ type: 'text', value: `Synthetic batch question for ${subject} ${year}.` }];
  const images = {};
  if (assetId) {
    images[assetId] = { src: `${assetId}.png` };
    body.push({ type: 'image', assetId });
  }
  return {
    schemaVersion: 2,
    subject,
    bucket: 'pastPaper',
    stimuli: {},
    images,
    questions: [
      {
        id: `${idPrefix}_Q01`,
        source: { order: 1, qno: '1' },
        type: 'mcq',
        unit,
        year,
        body,
        options: [
          { label: 'A', body: [{ type: 'text', value: 'First choice' }] },
          { label: 'B', body: [{ type: 'text', value: 'Second choice' }] }
        ],
        answer: { mode: 'single', value: 'B' },
        explanation: [{ type: 'text', value: 'B is the synthetic correct answer.' }]
      }
    ]
  };
}

function createHarness({ liveEntriesByPlacement = {} } = {}) {
  const host = new Element('div');
  const calls = [];
  const writes = [];
  const confirms = [];
  const receipts = new Map();
  const catalog = structuredClone(f.catalog);
  catalog.units.push({
    id: 'unit_fluid_one',
    placement_id: 'sem1_fluid',
    unit_key: 1,
    label: 'Synthetic fluid unit',
    status: 'published',
    sort_order: 0
  });

  const c = {
    console,
    DOMException,
    AbortController,
    AbortSignal,
    crypto: webcrypto,
    Blob,
    File,
    TextEncoder,
    Uint8Array,
    URL,
    setTimeout,
    clearTimeout,
    structuredClone,
    navigator: { onLine: true },
    document: {
      createElement: t => new Element(t),
      createTextNode: t => Object.assign(new Element('#text'), { textContent: String(t) })
    },
    sessionStorage: {
      getItem: k => receipts.get(k) || null,
      setItem: (k, v) => receipts.set(k, v),
      removeItem: k => receipts.delete(k)
    },
    owner: f.admin,
    admin: true,
    authGeneration: 0,
    SUPABASE_URL: 'http://local.test',
    SUPABASE_ANON: 'synthetic',
    confirm: msg => { confirms.push(msg); return true; },
    handlers: {},
    lose: null
  };
  c.window = c;
  c.getUserId = () => c.owner;
  c.isAdmin = () => c.admin;
  c.addEventListener = (n, fn) => (c.handlers[n] ||= []).push(fn);
  c.removeEventListener = () => {};

  c.MoraCurriculum = {
    adminSnapshot: async () => structuredClone(catalog),
    write: async (entity, action, id, patch, revision) => {
      writes.push({ entity, action, id, patch: structuredClone(patch), revision });
      if (!c.admin) throw Error('ADMIN_REQUIRED');
      if (revision !== catalog.revision) throw Error('CATALOG_CONFLICT');
      if (action === 'create') {
        catalog[entity].push({ id, ...patch });
        if (entity === 'papers') {
          await f.db.query(
            'insert into public.curriculum_papers(id,placement_id,paper_key,label,status,sort_order) values($1,$2,$3,$4,$5,$6) on conflict (id) do update set label=excluded.label,status=excluded.status,sort_order=excluded.sort_order',
            [id, patch.placement_id, patch.paper_key, patch.label, patch.status || 'draft', patch.sort_order || 0]
          );
        }
      } else {
        const row = catalog[entity].find(r => r.id === id);
        if (!row) throw Error('CATALOG_NOT_FOUND');
        Object.assign(row, patch);
        if (entity === 'papers') {
          await f.db.query(
            'update public.curriculum_papers set label=$2,status=$3,sort_order=$4 where id=$1',
            [id, row.label, row.status, row.sort_order]
          );
        }
      }
      catalog.revision++;
      return catalog.revision;
    }
  };

  c.fetch = async (url, options = {}) => {
    const urlStr = String(url);
    if (options.signal?.aborted) throw new DOMException('Aborted', 'AbortError');

    if (urlStr.includes('/functions/v1/content-delivery')) {
      const parsed = new URL(urlStr);
      const pid = parsed.searchParams.get('placementId');
      const entries = liveEntriesByPlacement[pid] || [];
      return Response.json({ placementId: pid, entries });
    }

    if (options.method === 'PUT') {
      const slot = await f.manage(f.admin, 'slot', { uploadId: c.slot });
      if (f.objects.has(slot.objectKey)) return new Response(null, { status: 412 });
      f.objects.set(slot.objectKey, new Uint8Array(await options.body.arrayBuffer()));
      return new Response();
    }

    const input = JSON.parse(options.body);
    calls.push(input);
    if (input.action === 'publish') {
      await f.db.query('update public.curriculum_revision set revision=$1 where singleton',[catalog.revision]);
    }
    let response = await f.handler(new Request(urlStr, options));
    if (input.action === 'publish' && response.ok) {
      const result = await response.clone().json();
      catalog.revision = result.catalogRevision;
      const paper = catalog.papers.find(p => p.id === result.entryId);
      if (paper) paper.status = (await f.db.query('select status from public.curriculum_papers where id=$1',[paper.id])).rows[0].status;
    }
    if (input.action === 'reserve' && response.ok) {
      const data = await response.json();
      c.slot = data.uploadId;
      response = Response.json(data, { status: response.status, headers: response.headers });
    }
    if (input.action === c.lose) {
      c.lose = null;
      throw Error('Lost acknowledgement');
    }
    return response;
  };

  vm.createContext(c);
  vm.runInContext('const _sb={auth:{getSession:async()=>({data:{session:{access_token:owner,user:{id:owner}}}})}};', c);
  for (const file of ['curriculum_content_metadata.js', 'content_schema.js', 'app_content_upload.js', 'app_content_batch_import.js', 'app_content_studio.js']) {
    vm.runInContext(fs.readFileSync(path.join(__dirname, '../js', file), 'utf8'), c);
  }

  const click = label => {
    const b = all(host).find(x => x.tag === 'button' && x.textContent === label);
    assert.ok(b, `Button not found: "${label}". Available: ${all(host).filter(x => x.tag === 'button').map(x => x.textContent).join(' | ')}`);
    b.click();
  };
  const selectByName = (name, value) => {
    const sel = all(host).find(x => x.tag === 'select' && x.name === name);
    assert.ok(sel, `Select not found: ${name}`);
    sel.value = value;
    for (const fn of sel.handlers.change || []) fn({ target: sel });
  };
  const feedFolder = async files => {
    const input = all(host).find(x => x.tag === 'input' && x.className === 'studio-batch-file-input');
    assert.ok(input, 'Folder file input not found');
    input.files = files;
    for (const fn of input.handlers.change || []) await fn({ target: input });
  };

  return { c, host, calls, writes, confirms, catalog, receipts, click, selectByName, feedFolder };
}

test('pure helpers parse PNG dimensions, order Model above 2025, and group folder packages cleanly', () => {
  const h = createHarness();
  const api = h.c.MoraContentBatchImport._test;

  const dims = api.readPngDimensions(pngBytes);
  assert.equal(dims.width, 24);
  assert.equal(dims.height, 16);
  assert.equal(api.readPngDimensions(new Uint8Array([1, 2, 3, 4])), null);

  assert.equal(api.defaultSortOrder('Model'), 5);
  assert.ok(api.defaultSortOrder('Model') < api.defaultSortOrder('2025'));
  assert.ok(api.defaultSortOrder('2025') < api.defaultSortOrder('2024'));
  assert.ok(api.defaultSortOrder('2022-Dec') < api.defaultSortOrder('2022'));
  assert.ok(api.defaultSortOrder('2022') < api.defaultSortOrder('2014'));

  const mixed = api.groupFolderFiles([
    makeFile('v2-studio-packages/math_2025/pack.json', '{}'),
    makeFile('v2-studio-packages/math_2025/meta.json', '{}'),
    makeFile('v2-studio-packages/math_2025/images/fig1.png', pngBytes, 'image/png'),
    makeFile('v2-studio-packages/math_2025/svg/fig1.svg', '<svg/>', 'image/svg+xml'),
    makeFile('v2-studio-packages/.tmp-scratch/pack.json', '{}'),
    makeFile('v2-studio-packages/legacy-migration/old_paper/pack.json', '{}')
  ]);
  assert.equal(mixed.length, 1);
  assert.equal(mixed[0].folderName, 'math_2025');
  assert.ok(mixed[0].metaFile);
  assert.ok(mixed[0].imageFiles.has('fig1'));

  const directLegacy = api.groupFolderFiles([
    makeFile('legacy-migration/old_paper/pack.json', '{}'),
    makeFile('legacy-migration/old_paper/flat_fig.png', pngBytes, 'image/png')
  ]);
  assert.equal(directLegacy.length, 1);
  assert.equal(directLegacy[0].folderName, 'old_paper');
  assert.ok(directLegacy[0].imageFiles.has('flat_fig'));
});

test('Content Studio switches cleanly between Single Paper and Batch Import and supports subject/year filters and inline metadata edits', async () => {
  const h = createHarness({
    liveEntriesByPlacement: {
      sem1_math: [{ entryId: 'paper_math_2024', bucket: 'pastPaper', revision: 1, versionId: '00000000-0000-4000-8000-000000000001' }]
    }
  });
  h.c.MoraContentStudio.open({ host: h.host });
  await settle(h.host, 'Choose a unit');
  assert.ok(all(h.host).some(x => x.tag === 'button' && x.textContent === 'Batch Import'));

  h.click('Batch Import');
  await settle(h.host, 'Batch Import V2 Packages');

  const files = [
    makeFile('pkgs/math_model/pack.json', makeSyntheticPack({ subject: 'math', year: 'Model', idPrefix: 'batch_mm', assetId: 'fig_m1' })),
    makeFile('pkgs/math_model/meta.json', { moduleKey: 'math', semesterId: 'sem1', bucket: 'pastPaper', paperKey: 'Model', label: 'Model Paper', sortOrder: 5 }),
    makeFile('pkgs/math_model/images/fig_m1.png', pngBytes, 'image/png'),

    makeFile('pkgs/math_2024/pack.json', makeSyntheticPack({ subject: 'math', year: '2024 Batch A', idPrefix: 'batch_m24' })),
    makeFile('pkgs/math_2024/meta.json', { moduleKey: 'math', semesterId: 'sem1', bucket: 'pastPaper', paperKey: '2024 Batch A', label: '2024 (23 Batch)', sortOrder: 20 }),

    makeFile('pkgs/fluid_2025/pack.json', makeSyntheticPack({ subject: 'fluid', year: '2025', idPrefix: 'batch_f25' })),

    makeFile('pkgs/math_broken/pack.json', makeSyntheticPack({ subject: 'math', year: '2023', idPrefix: 'batch_mb', unit: 99, assetId: 'missing_fig' }))
  ];

  await h.feedFolder(files);
  await settle(h.host, 'Scanned 4 papers');

  // Verify status & metadata summaries
  const fullText = textOf(h.host);
  assert.match(fullText, /3 ready, 1 already live, 2 unpublished pre-selected/);
  assert.match(fullText, /Update label \/ order/);
  assert.match(fullText, /Create paper slot/);
  assert.match(fullText, /Missing registered unit\(s\) in Curriculum: 99/);
  assert.match(fullText, /Missing PNG file\(s\): missing_fig\.png/);

  // Subject filter: fluid only -> 1 row
  h.selectByName('batchFilterModule', 'fluid');
  const fluidRows = all(h.host).filter(x => x.tag === 'tr').slice(1);
  assert.equal(fluidRows.length, 1);
  assert.match(textOf(fluidRows[0]), /fluid_2025/);

  h.selectByName('batchFilterModule','math');
  h.selectByName('batchFilterYear','2024 Batch A');
  const blocked=all(h.host).find(el=>el.tag==='button' && el.textContent.startsWith('Upload & Publish Live'));
  assert.equal(blocked.disabled,true,'a filter with no selected rows must never publish hidden rows');

  // Year filter across subjects: Model -> 1 row
  h.selectByName('batchFilterModule', '');
  h.selectByName('batchFilterYear', 'Model');
  const modelRows = all(h.host).filter(x => x.tag === 'tr').slice(1);
  assert.equal(modelRows.length, 1);
  assert.match(textOf(modelRows[0]), /math_model/);

  // Inline edit of display label and sort order
  const labelInput = all(h.host).find(x => x.tag === 'input' && x.className === 'studio-batch-input');
  labelInput.value = 'Model Paper (Edited)';
  for (const fn of labelInput.handlers.change || []) fn({ target: labelInput });
  assert.equal(all(h.host).find(x => x.tag === 'input' && x.className === 'studio-batch-input').value, 'Model Paper (Edited)');

  // Switch back to Single Paper cleanly
  h.click('Single Paper');
  await settle(h.host, 'Choose a unit');
  h.c.MoraContentStudio.close();
});

test('subject-specific Private Draft upload creates draft paper slot and validates without publishing', async () => {
  const h = createHarness();
  h.c.MoraContentStudio.open({ host: h.host });
  await settle(h.host, 'Choose a unit');
  h.click('Batch Import');
  await settle(h.host, 'Batch Import V2 Packages');

  await h.feedFolder([
    makeFile('pkgs/fluid_draft_2025/pack.json', makeSyntheticPack({ subject: 'fluid', year: '2025', idPrefix: 'batch_fd25' })),
    makeFile('pkgs/fluid_draft_2025/meta.json', { moduleKey: 'fluid', semesterId: 'sem1', bucket: 'pastPaper', paperKey: '2025', label: '2025 (24 Batch)', sortOrder: 10 })
  ]);
  await settle(h.host, 'Scanned 1 paper');

  h.click('Upload Private Drafts (1)');
  await settle(h.host, 'Batch finished: 1 of 1 uploaded as private drafts');

  const createWrite = h.writes.find(w => w.entity === 'papers' && w.action === 'create');
  assert.ok(createWrite);
  assert.equal(createWrite.patch.placement_id, 'sem1_fluid');
  assert.equal(createWrite.patch.paper_key, '2025');
  assert.equal(createWrite.patch.label, '2025 (24 Batch)');
  assert.equal(createWrite.patch.sort_order, 10);
  assert.equal(createWrite.patch.status, 'draft');

  // No publish call and slot remains draft
  assert.equal(h.calls.filter(x => x.action === 'publish').length, 0);
  assert.equal(h.calls.filter(x => x.action === 'validate').length, 1);
  const createdPaper = h.catalog.papers.find(p => p.id === createWrite.id);
  assert.equal(createdPaper.status, 'draft');
  h.c.MoraContentStudio.close();
});

test('Upload & Publish Live creates new slot with PNG, syncs existing slot metadata, promotes draft slot, and recovers via Retry Publish after lost ack', async () => {
  const h = createHarness();
  h.c.MoraContentStudio.open({ host: h.host });
  await settle(h.host, 'Choose a unit');
  h.click('Batch Import');
  await settle(h.host, 'Batch Import V2 Packages');

  await h.feedFolder([
    makeFile('pkgs/math_model_pub/pack.json', makeSyntheticPack({ subject: 'math', year: 'Model', idPrefix: 'batch_mpub', assetId: 'fig_pub' })),
    makeFile('pkgs/math_model_pub/meta.json', { moduleKey: 'math', semesterId: 'sem1', bucket: 'pastPaper', paperKey: 'Model', label: 'Model Paper', sortOrder: 5 }),
    makeFile('pkgs/math_model_pub/images/fig_pub.png', pngBytes, 'image/png'),

    makeFile('pkgs/math_2024_sync/pack.json', makeSyntheticPack({ subject: 'math', year: '2024 Batch A', idPrefix: 'batch_m24s' })),
    makeFile('pkgs/math_2024_sync/meta.json', { moduleKey: 'math', semesterId: 'sem1', bucket: 'pastPaper', paperKey: '2024 Batch A', label: '2024 (23 Batch)', sortOrder: 20 })
  ]);
  await settle(h.host, 'Scanned 2 papers');

  // Select both visible papers (including already-live math_2024 to test metadata sync + republish)
  h.click('Select visible (2)');
  await settle(h.host, 'Upload & Publish Live (2)');

  // Inject one lost ack on the first 'complete' so math_model_pub fails first and can be retried
  h.c.lose = 'complete';
  h.click('Upload & Publish Live (2)');
  await settle(h.host, 'Batch finished: 1 of 2 published, 1 failed');

  // math_2024_sync should have updated label & sort_order and published rev 1 (in test DB)
  const updateWrite = h.writes.find(w => w.entity === 'papers' && w.action === 'update' && w.id === 'paper_math_2024');
  assert.ok(updateWrite, 'Expected metadata update on existing paper_math_2024');
  assert.equal(updateWrite.patch.label, '2024 (23 Batch)');
  assert.equal(updateWrite.patch.sort_order, 20);
  assert.equal(h.calls.filter(x => x.action === 'publish').length, 1);

  // math_model_pub should show Failed + Retry Publish button
  const firstBeginOp = h.calls.find(x => x.action === 'begin').payload.operationId;
  assert.ok(all(h.host).some(x => x.tag === 'button' && x.textContent === 'Retry Publish'));

  // Retry Publish on failed row -> reuses same receipt operationId, finishes PNG upload, promotes paper slot, publishes!
  h.click('Retry Publish');
  await settle(h.host, 'Batch finished: 1 of 1 published');

  const retryBegins = h.calls.filter(x => x.action === 'begin' && x.payload.operationId === firstBeginOp);
  assert.equal(retryBegins.length, 2, 'Retry must reuse the idempotent operationId');
  assert.equal(h.calls.filter(x => x.action === 'publish').length, 2);

  const modelPaper = h.catalog.papers.find(p => p.placement_id === 'sem1_math' && p.paper_key === 'Model');
  assert.ok(modelPaper);
  assert.equal(modelPaper.label, 'Model Paper');
  assert.equal(modelPaper.sort_order, 5);
  assert.equal(modelPaper.status, 'published');

  h.c.MoraContentStudio.close();
});

test('Sync Labels & Order updates outdated live slots without re-uploading packs, single-folder auto-selects live paper, and batch run auto-syncs unchecked outdated live slots', async () => {
  const h = createHarness({
    liveEntriesByPlacement: {
      sem1_math: [{ entryId: 'paper_math_2024', bucket: 'pastPaper', revision: 1, versionId: '00000000-0000-4000-8000-000000000001' }]
    }
  });
  h.c.MoraContentStudio.open({ host: h.host });
  await settle(h.host, 'Choose a unit');
  h.click('Batch Import');
  await settle(h.host, 'Batch Import V2 Packages');

  // 1. Single-paper folder with already-live paper must auto-select and expose Sync Labels & Order (1)
  await h.feedFolder([
    makeFile('pkgs/math_2024/pack.json', makeSyntheticPack({ subject: 'math', year: '2024 Batch A', idPrefix: 'batch_meta_only' })),
    makeFile('pkgs/math_2024/meta.json', { moduleKey: 'math', semesterId: 'sem1', bucket: 'pastPaper', paperKey: '2024 Batch A', label: '2024 (23 Batch)', sortOrder: 20 })
  ]);
  await settle(h.host, 'Scanned 1 paper');
  assert.match(textOf(h.host), /live: "Synthetic 2024 paper" \(#0\)/);
  assert.ok(all(h.host).some(x => x.tag === 'button' && x.textContent === 'Upload & Publish Live (1)'), 'Single-paper folder must pre-select even when already live');
  assert.ok(all(h.host).some(x => x.tag === 'button' && x.textContent === 'Sync Labels & Order (1)'), 'Outdated live slot must expose Sync Labels & Order (1)');

  // Status filter: Needs metadata update keeps the row visible
  h.selectByName('batchFilterStatus', 'meta-update');
  assert.equal(all(h.host).filter(x => x.tag === 'tr').slice(1).length, 1);
  h.selectByName('batchFilterStatus', 'all');

  // Click Sync Labels & Order (1) -> updates label & sort_order with ZERO upload/publish calls
  h.click('Sync Labels & Order (1)');
  await settle(h.host, 'Metadata synced: 1 of 1 existing paper slot updated.');
  assert.equal(h.calls.length, 0, 'Metadata-only sync must not invoke content-upload begin/publish');
  const syncedRow = h.catalog.papers.find(p => p.id === 'paper_math_2024');
  assert.equal(syncedRow.label, '2024 (23 Batch)');
  assert.equal(syncedRow.sort_order, 20);

  // 2. Multi-paper scan where already-live paper is unchecked but outdated -> Upload & Publish Live on unpublished paper also syncs unchecked outdated live slot
  await h.feedFolder([
    makeFile('pkgs/math_2024/pack.json', makeSyntheticPack({ subject: 'math', year: '2024 Batch A', idPrefix: 'batch_m24_auto' })),
    makeFile('pkgs/math_2024/meta.json', { moduleKey: 'math', semesterId: 'sem1', bucket: 'pastPaper', paperKey: '2024 Batch A', label: '2024 (23 Batch Renamed)', sortOrder: 25 }),
    makeFile('pkgs/fluid_2023_new/pack.json', makeSyntheticPack({ subject: 'fluid', year: '2023', idPrefix: 'batch_f23_auto' })),
    makeFile('pkgs/fluid_2023_new/meta.json', { moduleKey: 'fluid', semesterId: 'sem1', bucket: 'pastPaper', paperKey: '2023', label: '2023 (22 Batch)', sortOrder: 30 })
  ]);
  await settle(h.host, 'Scanned 2 papers');
  // Only unpublished fluid_2025_new is pre-selected; math_2024 is unchecked
  h.click('Upload & Publish Live (1)');
  await settle(h.host, '1 existing label/order synced');

  const autoSyncedRow = h.catalog.papers.find(p => p.id === 'paper_math_2024');
  assert.equal(autoSyncedRow.label, '2024 (23 Batch Renamed)');
  assert.equal(autoSyncedRow.sort_order, 25);
  assert.equal(h.calls.filter(x => x.action === 'publish').length, 1, 'Only the newly uploaded paper should publish; existing live slot gets metadata-only sync');

  h.c.MoraContentStudio.close();
});

test('a failed live publication scan prevents both upload and publication',async()=>{
  const h=createHarness();
  h.c.MoraContentStudio.open({host:h.host});
  await settle(h.host,'Choose a unit');
  h.click('Batch Import');
  await settle(h.host,'Batch Import V2 Packages');
  const fetch=h.c.fetch;
  h.c.fetch=(url,opts)=>String(url).includes('content-delivery')?Promise.reject(Error('Offline')):fetch(url,opts);
  await h.feedFolder([makeFile('pkgs/math/pack.json',makeSyntheticPack({subject:'math',year:'Model',idPrefix:'unavailable'}))]);
  await settle(h.host,'Scanned 1 paper');
  assert.match(textOf(h.host),/Publication status unavailable/);
  assert.equal(h.writes.length,0);
  for(const button of all(h.host).filter(x=>x.tag==='button'&&x.textContent.startsWith('Upload ')))
    assert.equal(button.disabled,true);
  h.c.MoraContentStudio.close();
});

test('a draft parent uses scoped lookup and a lost publish acknowledgement reuses the committed receipt', async()=>{
  const h=createHarness();
  const placement=h.catalog.placements.find(p=>p.id==='sem1_fluid');
  placement.status='draft';
  h.c.MoraContentStudio.open({host:h.host});
  await settle(h.host,'Choose a unit');
  h.click('Batch Import');
  await settle(h.host,'Batch Import V2 Packages');
  const fetch=h.c.fetch;
  h.c.fetch=(url,opts)=>String(url).includes('content-delivery')&&String(url).includes('sem1_fluid')
    ? Promise.resolve(Response.json({}, {status:404})) : fetch(url,opts);
  await h.feedFolder([makeFile('pkgs/fluid/pack.json',makeSyntheticPack({subject:'fluid',year:'2023 Synthetic Retry',idPrefix:'retry_ack'}))]);
  await settle(h.host,'Scanned 1 paper');
  h.c.lose='publish';
  h.click('Upload & Publish Live (1)');
  await settle(h.host,'Batch finished: 1 of 1 published');
  const sent=h.calls.filter(c=>c.action==='publish');
  assert.equal(sent.length,2);
  assert.deepEqual(sent[0].payload,sent[1].payload);
  assert.ok(h.confirms.some(text=>text.includes('Also publish these draft folders')));
  h.c.MoraContentStudio.close();
});

test('changed curriculum and changed live revision are both rejected before upload',async()=>{
  for(const kind of ['catalog','live']){
    const h=createHarness({liveEntriesByPlacement:{sem1_math:[{entryId:'paper_math_2024',bucket:'pastPaper',
      revision:9,versionId:'00000000-0000-4000-8000-000000000009'}]}});
    h.c.MoraContentStudio.open({host:h.host});
    await settle(h.host,'Choose a unit');
    h.click('Batch Import');
    await settle(h.host,'Batch Import V2 Packages');
    await h.feedFolder([makeFile('pkgs/math/pack.json',makeSyntheticPack({subject:'math',year:'2024 Batch A',idPrefix:'stale'}))]);
    await settle(h.host,'Scanned 1 paper');
    if(kind==='catalog')h.catalog.revision++;
    h.click('Upload & Publish Live (1)');
    await settle(h.host,kind==='catalog'?'Curriculum changed':'Publication changed since scan');
    assert.equal(h.writes.length,0);
    assert.equal(h.calls.some(c=>c.action==='publish'||c.action==='begin'),false);
    h.c.MoraContentStudio.close();
  }
});
