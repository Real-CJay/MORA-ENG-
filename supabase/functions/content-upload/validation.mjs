import { sha256 } from './core.mjs';
import { parseStrictJSON } from './strict-json.mjs';
const encode = value => new TextEncoder().encode(JSON.stringify(value));
const ID = /^[A-Za-z0-9_-]{1,120}$/;
const HASH = /^[a-f0-9]{64}$/;
const buckets = ['pastUnit','pastPaper','targetNormal','targetHard'];
const object = x => x && typeof x === 'object' && !Array.isArray(x);
const exact = (x, keys) => object(x) && Object.keys(x).every(k => keys.includes(k)) && keys.every(k => Object.hasOwn(x, k));
const label = x => typeof x === 'string' && x.trim().length > 0 && x.length <= 120;
const safeText = x => typeof x === 'string' && !/<\s*(?:script|iframe|object|embed|svg|math|style|link|meta)\b|\bon\w+\s*=|javascript\s*:/i.test(x);
export const assetFilename = a => `${a.assetId}.${{'image/png':'png','image/jpeg':'jpg','image/webp':'webp'}[a.mime] || 'invalid'}`;

export async function validateDraft(draft, storage, options = {}) {
  const diagnostics = { errors: [], warnings: [], identities: [] };
  const fail = code => { throw new Error(code); };
  let manifestHash = await sha256(encode(draft.uploads || []));
  try {
    if (!options.inventory || options.inventory.version !== 1) fail('BUNDLED_ID_INVENTORY_REQUIRED');
    const uploads = draft.uploads || [], names = new Map();
    if (!uploads.length || uploads.length > 221 || uploads.reduce((n,u)=>n+u.bytes,0)>104857600) fail('UPLOAD_INCOMPLETE');
    for (const u of uploads) {
      if (u.state !== 'stored_unvalidated' || names.has(u.filename)) fail('UPLOAD_INCOMPLETE');
      names.set(u.filename, u);
    }
    async function read(name) {
      const u = names.get(name); if (!u) fail('MISSING_FILE');
      const bytes = await storage.read({ ...u, objectKey: `drafts/${draft.draftId}/${u.uploadId}` });
      if (bytes.length !== u.bytes || await sha256(bytes) !== u.sha256) fail('UPLOAD_INTEGRITY');
      return bytes;
    }
    const manifestBytes = await read('manifest.json');
    if (manifestBytes.length > 262144 || names.get('manifest.json').kind !== 'manifest') fail('INVALID_MANIFEST');
    manifestHash = await sha256(manifestBytes);
    const decode = b => parseStrictJSON(new TextDecoder('utf-8', { fatal: true }).decode(b));
    const m = decode(manifestBytes);
    if (!exact(m, ['contentVersion','moduleKey','versionId','units','papers','packs','assets','questionImages']) || m.contentVersion !== 1 || m.moduleKey !== draft.moduleKey || m.versionId !== draft.draftId) fail('INVALID_MANIFEST');
    if (!Array.isArray(m.units) || !Array.isArray(m.papers) || !Array.isArray(m.packs) || !Array.isArray(m.assets) || !object(m.questionImages)) fail('INVALID_MANIFEST');
    const units = new Set(), papers = new Set(), packIds = new Set(), assets = new Map(), questions = [];
    for (const u of m.units) { if (!exact(u,['id','label']) || !Number.isInteger(u.id) || u.id < 1 || !label(u.label) || units.has(u.id)) fail('INVALID_UNIT'); units.add(u.id); }
    for (const p of m.papers) { if (!exact(p,['year','label']) || !label(p.year) || !label(p.label) || papers.has(p.year)) fail('INVALID_PAPER'); papers.add(p.year); }
    if (!m.packs.length || m.packs.length > 20 || m.assets.length > 200) fail('VERSION_LIMIT');
    const expectedFiles = new Set(['manifest.json']);
    for (const a of m.assets) {
      if (!exact(a,['assetId','sha256','bytes','mime','width','height']) || typeof a.assetId !== 'string' || !ID.test(a.assetId) || assets.has(a.assetId) || typeof a.sha256 !== 'string' || !HASH.test(a.sha256) || !Number.isInteger(a.bytes) || a.bytes < 1 || a.bytes > 2097152) fail('INVALID_ASSET');
      const name = assetFilename(a), u = names.get(name); expectedFiles.add(name);
      if (!u || u.kind !== 'image' || u.mime !== a.mime || u.sha256 !== a.sha256 || u.bytes !== a.bytes) fail('ASSET_MISMATCH');
      const bytes = await read(name);
      const imageValidator = options.validateImage || (await import('./decoder.mjs')).validateImageBytes;
      const bounds = await imageValidator(bytes, a.mime);
      if (a.width !== bounds.width || a.height !== bounds.height) fail('ASSET_DIMENSIONS');
      assets.set(a.assetId, a);
    }
    const seen = new Set();
    for (const p of m.packs) {
      if (!exact(p,['packId','bucket','sha256','bytes','questionCount']) || typeof p.packId !== 'string' || !ID.test(p.packId) || packIds.has(p.packId) || !buckets.includes(p.bucket) || typeof p.sha256 !== 'string' || !HASH.test(p.sha256) || !Number.isInteger(p.bytes) || p.bytes < 1 || p.bytes > 2097152 || !Number.isInteger(p.questionCount) || p.questionCount < 1 || p.questionCount > 500) fail('INVALID_PACK_REFERENCE');
      packIds.add(p.packId); const name = p.packId + '.json', u = names.get(name); expectedFiles.add(name);
      if (!u || u.kind !== 'pack' || u.sha256 !== p.sha256 || u.bytes !== p.bytes) fail('PACK_MISMATCH');
      const bytes = await read(name), pack = decode(bytes);
      if (!exact(pack,['schemaVersion','subject','bucket','questions']) || pack.schemaVersion !== 2 || pack.subject !== m.moduleKey || pack.bucket !== p.bucket || !Array.isArray(pack.questions) || pack.questions.length !== p.questionCount) fail('INVALID_PACK');
      for (const q of pack.questions) {
        if (!object(q) || typeof q.id !== 'string' || !ID.test(q.id) || seen.has(q.id)) fail('INVALID_QUESTION_ID_OR_FIELDS');
        seen.add(q.id);

        let scoredHash;
        if (q.body !== undefined) {
          // Schema V2 Branch
          if (Object.keys(q).some(k => !['id','body','options','answer','explanation','unit','year','hard','subject','type','stimulusId','topic','source','images','status'].includes(k))) fail('INVALID_QUESTION_ID_OR_FIELDS');
          
          if (!Array.isArray(q.body) || !Number.isInteger(q.unit) || !units.has(q.unit) || encode(q).length > 65536) fail('INVALID_LIVE_MCQ');
          
          if (q.options !== undefined && (!Array.isArray(q.options) || q.options.length < 2)) fail('INVALID_LIVE_MCQ');
          if (q.answer === undefined || !object(q.answer)) fail('INVALID_LIVE_MCQ');
          
          if ((q.subject !== undefined && q.subject !== m.moduleKey) || (q.type !== undefined && !['mcq','multi_select','numeric','short_answer','structured','written','code_output','matching','image_based'].includes(q.type))) fail('UNSUPPORTED_PRESENTATION');
          if ((p.bucket === 'pastPaper' && !papers.has(String(q.year))) || (q.year !== undefined && ((typeof q.year !== 'string' && !Number.isInteger(q.year)) || !papers.has(String(q.year))))) fail('INVALID_PAPER');
          if (q.hard !== undefined && (typeof q.hard !== 'boolean' || q.hard !== (p.bucket === 'targetHard'))) fail('INVALID_DIFFICULTY');
          
          // Note: Full block typing/images validation is enforced heavily by tools/validate_questions.py.
          // This edge validation mainly prevents arbitrary huge payloads, bad types, or unknown IDs.
          const scanBlocks = (blocks) => {
            for (const b of (blocks || [])) {
              if (object(b) && b.type === 'image' && b.assetId && !assets.has(b.assetId)) fail('INVALID_QUESTION_IMAGE');
            }
          };
          scanBlocks(q.body);
          scanBlocks(q.explanation);
          (q.options || []).forEach(o => scanBlocks(o.body));

          scoredHash = await sha256(encode([q.body, q.options || [], q.answer, q.explanation || []]));
        } else {
          // Schema V1 Legacy Branch
          if (Object.keys(q).some(k => !['id','text','opts','ans','unit','year','hard','exp','context','subject','type'].includes(k))) fail('INVALID_QUESTION_ID_OR_FIELDS');
          if (!safeText(q.text) || !q.text.trim() || !Array.isArray(q.opts) || q.opts.length < 2 || !q.opts.every(x => safeText(x) && x.trim()) || !Number.isInteger(q.ans) || q.ans < 0 || q.ans >= q.opts.length || !Number.isInteger(q.unit) || !units.has(q.unit) || encode(q).length > 65536) fail('INVALID_LIVE_MCQ');
          if ((q.subject !== undefined && q.subject !== m.moduleKey) || (q.type !== undefined && q.type !== 'mcq') || (q.exp !== undefined && !safeText(q.exp)) || (q.context !== undefined && !safeText(q.context))) fail('UNSUPPORTED_PRESENTATION');
          if ((p.bucket === 'pastPaper' && !papers.has(String(q.year))) || (q.year !== undefined && ((typeof q.year !== 'string' && !Number.isInteger(q.year)) || !papers.has(String(q.year))))) fail('INVALID_PAPER');
          if (q.hard !== undefined && (typeof q.hard !== 'boolean' || q.hard !== (p.bucket === 'targetHard'))) fail('INVALID_DIFFICULTY');
          
          const mapping = m.questionImages[q.id]; let imageHash = null;
          if (mapping !== undefined) { if (!exact(mapping,['assetId','alt']) || !assets.has(mapping.assetId) || typeof mapping.alt !== 'string' || mapping.alt.length > 1000 || /[<>]/.test(mapping.alt)) fail('INVALID_QUESTION_IMAGE'); imageHash = assets.get(mapping.assetId).sha256; }
          scoredHash = await sha256(encode([q.text, q.opts, q.ans, q.context || '', imageHash]));
        }

        const previous = Object.hasOwn(options.inventory.ids, q.id) ? options.inventory.ids[q.id] : null;
        if (previous && (previous.length !== 1 || previous[0].moduleKey !== m.moduleKey || previous[0].scoredHash !== scoredHash)) fail('BUNDLED_QUESTION_ID_CONFLICT');
        diagnostics.identities.push({ id: q.id, scoredHash }); questions.push(q);
      }
    }
    if (!questions.length || questions.length > 5000 || Object.keys(m.questionImages).some(id => !seen.has(id)) || uploads.length !== expectedFiles.size || uploads.some(u => !expectedFiles.has(u.filename))) fail('VERSION_CONTENT_MISMATCH');
    return { state: 'validated', manifestHash, diagnostics, manifest: m, questions };
  } catch (error) {
    // Diagnostics contain codes, never input text, filenames or provider errors.
    diagnostics.errors.push(/^[A-Z_]+$/.test(error.message) ? error.message : 'INVALID_CONTENT');
    return { state: 'invalid', manifestHash, diagnostics };
  }
}
