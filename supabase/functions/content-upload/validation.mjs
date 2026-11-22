import { sha256 } from './core.mjs';
import { parseStrictJSON } from './strict-json.mjs';
import '../../../js/content_schema.js';
import '../../../vendor/format-parser/parser.min.js';
import '../../../vendor/format-parser/entities.min.js';
import '../../../js/safe_formatting.js';
const schema = globalThis.MoraContentSchema;
const encode = value => new TextEncoder().encode(JSON.stringify(value));
const ID = /^[A-Za-z0-9_-]{1,120}$/;
const HASH = /^[a-f0-9]{64}$/;
const buckets = ['pastUnit','pastPaper','targetNormal','targetHard'];
const object = x => x && typeof x === 'object' && !Array.isArray(x);
const exact = (x, keys) => object(x) && Object.keys(x).every(k => keys.includes(k)) && keys.every(k => Object.hasOwn(x, k));
const label = x => typeof x === 'string' && x.trim().length > 0 && x.length <= 120;
const safeText = x => typeof x === 'string' && globalThis.MoraFormatting.inspect(x).safe;
export const assetFilename = a => `${a.assetId}.${{'image/png':'png','image/jpeg':'jpg','image/webp':'webp'}[a.mime] || 'invalid'}`;

export async function validateDraft(draft, storage, options = {}) {
  const diagnostics = { errors: [], warnings: [], identities: [], publicationEligible: true, validationVersion: 2 };
  const publicationReasons = new Set();
  const publicationCheck = (condition, code) => {
    if (!condition) publicationReasons.add(code);
    return condition;
  };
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
    const scopeFields = draft.placementId ? ['placementId','entryId','bucket'] : [];
    const membershipFields=['questionUnits','questionTutorCategories','questionHints'].filter(key=>Object.hasOwn(m||{},key));
    if (!exact(m, ['contentVersion','moduleKey','versionId','units','papers','packs','assets','questionImages', ...scopeFields,...membershipFields]) || m.contentVersion !== 1 || m.moduleKey !== draft.moduleKey || m.versionId !== draft.draftId) fail('INVALID_MANIFEST');
    if (!Array.isArray(m.units) || !Array.isArray(m.papers) || !Array.isArray(m.packs) || !Array.isArray(m.assets) || !object(m.questionImages)) fail('INVALID_MANIFEST');
    if (draft.placementId) {
      if (m.placementId !== draft.placementId || m.entryId !== draft.entryId || m.bucket !== draft.bucket) fail('UPLOAD_DESTINATION_MISMATCH');
      for (const u of m.units) if (!draft.catalogUnits?.some(r => r.id === u.id && r.label === u.label)) fail('INVALID_UNIT');
      for (const p of m.papers) if (!draft.catalogPapers?.some(r => r.year === p.year && r.label === p.label)) fail('INVALID_PAPER');
    }
    const units = new Set(), papers = new Set(), packIds = new Set(), assets = new Map(), questions = [];
    for (const u of m.units) { if (!exact(u,['id','label']) || !Number.isInteger(u.id) || u.id < 1 || !label(u.label) || units.has(u.id)) fail('INVALID_UNIT'); units.add(u.id); }
    for (const p of m.papers) { if (!exact(p,['year','label']) || !label(p.year) || !label(p.label) || papers.has(p.year)) fail('INVALID_PAPER'); papers.add(p.year); }
    diagnostics.units = [...units]; diagnostics.papers = [...papers];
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
    let contentFormat = null, v2SupportedChoice = true, v2HasCode = false, v2HasImage = false,
      v2HasStimulus = false, v2HasMathTable = false, v2HasMultiple = false,
      v2HasNumeric = false, v2HasSingle = false, v2HasExpanded = false;
    for (const p of m.packs) {
      if (!exact(p,['packId','bucket','sha256','bytes','questionCount']) || typeof p.packId !== 'string' || !ID.test(p.packId) || packIds.has(p.packId) || !buckets.includes(p.bucket) || typeof p.sha256 !== 'string' || !HASH.test(p.sha256) || !Number.isInteger(p.bytes) || p.bytes < 1 || p.bytes > 2097152 || !Number.isInteger(p.questionCount) || p.questionCount < 1 || p.questionCount > 500) fail('INVALID_PACK_REFERENCE');
      packIds.add(p.packId); const name = p.packId + '.json', u = names.get(name); expectedFiles.add(name);
      if (!u || u.kind !== 'pack' || u.sha256 !== p.sha256 || u.bytes !== p.bytes) fail('PACK_MISMATCH');
      const bytes = await read(name), pack = decode(bytes);
      const v2 = Array.isArray(pack?.questions) && pack.questions.some(q => q?.body !== undefined);
      const format = v2 ? 'v2' : 'legacy';
      if (contentFormat && contentFormat !== format) fail('MIXED_PACK_FORMATS');
      contentFormat = format;
      if (v2) {
        schema.validate(pack);
        const inlineSupported=publicationCheck(pack.questions.every(q=>!Object.hasOwn(q,'unitKeys')),'INLINE_UNIT_KEYS');
        pack.questions=schema.applyUnitMetadata(pack.questions,m.questionUnits,true);
        const positions = new Set();
        const scopeSupported = publicationCheck(Boolean(draft.placementId), 'PLACEMENT_REQUIRED');
        const entrySupported = publicationCheck(
          (p.bucket === 'pastPaper' && m.papers.length === 1
            && m.papers[0].year === draft.entryKey)
          || (p.bucket === 'pastUnit' && units.has(draft.entryKey)
            && m.papers.length === 0),
          'ENTRY_SCOPE_UNSUPPORTED');
        const packSupported = publicationCheck(m.packs.length === 1, 'MULTIPLE_PACKS_UNSUPPORTED');
        const mappingSupported = publicationCheck(Object.keys(m.questionImages).length === 0, 'LEGACY_IMAGE_MAPPING');
        const questionsSupported = pack.questions.map(q => {
            const order = q.source?.order;
            const orderSupported = publicationCheck(Number.isSafeInteger(order) && order > 0 && !positions.has(order), 'SOURCE_ORDER_INVALID');
            if (orderSupported) positions.add(order);
            const promptBlocks = [q.body, ...(q.options || []).map(o => o.body)];
            const blocks = [...promptBlocks, q.explanation || []];
            const stimulus = q.stimulusId ? pack.stimuli?.[q.stimulusId] : null;
            const stimulusBlocks = stimulus?.body || [];
            const hasCode = [...blocks,stimulusBlocks].some(group => group.some(b => b.type === 'code'));
            const hasImage = Boolean(stimulus?.images?.length)
              || [...blocks,stimulusBlocks].some(group => group.some(b => b.type === 'image'));
            const hasMathTable = [...blocks,stimulusBlocks].some(group =>
              group.some(b => b.type === 'math' || b.type === 'table'));
            const promptHasImage = Boolean(stimulus?.images?.length || q.images?.length)
              || [...promptBlocks,stimulusBlocks].some(group => group.some(b => b.type === 'image'));
            const codeSupported = publicationCheck(q.type !== 'code_output'
              || [...promptBlocks,stimulusBlocks].some(group => group.some(b => b.type === 'code')), 'CODE_BLOCK_REQUIRED');
            const imageSupported = publicationCheck(q.type !== 'image_based' || promptHasImage, 'QUESTION_IMAGE_REQUIRED');
            v2HasCode ||= hasCode;
            v2HasImage ||= hasImage;
            v2HasStimulus ||= Boolean(stimulus);
            v2HasMathTable ||= hasMathTable;
            const single = (q.type === 'mcq' || q.type === 'code_output' || q.type === 'image_based')
              && q.answer.mode === 'single';
            const multiple = q.type === 'multi_select' && q.answer.mode === 'multiple'
              && q.answer.matchMode === undefined;
            const noOptions = !Array.isArray(q.options) || q.options.length === 0;
            const numeric = q.type === 'numeric' && q.answer.mode === 'numeric' && noOptions;
            const text = (q.type === 'short_answer' ||
              (q.type === 'code_output' && typeof q.answer.value === 'string'
                && !/[\r\n]/.test(q.answer.value) && q.answer.matchMode === undefined))
              && q.answer.mode === 'text' && noOptions;
            const matching = q.type === 'matching' && q.answer.mode === 'matching'
              && q.matching !== undefined && noOptions;
            const manual = ['short_answer','structured','written','code_output','image_based'].includes(q.type)
              && ['self_mark','manual'].includes(q.answer.mode) && noOptions;
            const baseNumeric = numeric && (q.answer.tolerance === undefined || q.answer.tolerance === 0)
              && q.answer.orderedMatch !== true && q.answer.extraAllowed !== true;
            v2HasSingle ||= single;
            v2HasMultiple ||= multiple;
            v2HasNumeric ||= numeric;
            v2HasExpanded ||= !single && !multiple && !baseNumeric || Boolean(q.images?.length);
            const answerSupported = publicationCheck(single || multiple || numeric || text || matching || manual, 'ANSWER_MODE_UNSUPPORTED');
            const optionsSupported = publicationCheck((single || multiple)
              ? (Array.isArray(q.options) && q.options.length >= 2) : noOptions, 'OPTION_SHAPE_UNSUPPORTED');
            const statusSupported = publicationCheck(q.status === undefined || q.status === 'published', 'QUESTION_NOT_PUBLISHED');
            const numberSupported = publicationCheck(typeof q.source?.qno === 'string'
              && /^[0-9]{1,4}$/.test(q.source.qno), 'QUESTION_NUMBER_UNSUPPORTED');
            const matchingSupported = publicationCheck(matching || q.matching === undefined, 'MATCHING_METADATA_UNSUPPORTED');
            const blocksSupported = publicationCheck([...blocks,stimulusBlocks].every(group => group.every(b =>
              ['text','code','image','math','table'].includes(b.type))), 'BLOCK_TYPE_UNSUPPORTED');
            return orderSupported && codeSupported && imageSupported && answerSupported
              && optionsSupported && statusSupported && numberSupported && matchingSupported && blocksSupported;
          }).every(Boolean);
        const referenced = new Set(schema.requiredAssets(pack));
        const usedStimuli = new Set(pack.questions.map(q=>q.stimulusId).filter(Boolean));
        const assetsSupported = publicationCheck(referenced.size === m.assets.length
          && Object.keys(pack.images || {}).length === referenced.size
          && [...referenced].every(id => assets.has(id) && Object.hasOwn(pack.images || {}, id)), 'ASSET_SET_MISMATCH');
        const stimuliSupported = publicationCheck(usedStimuli.size === Object.keys(pack.stimuli || {}).length, 'UNUSED_STIMULUS');
        v2SupportedChoice &&= inlineSupported && scopeSupported && entrySupported && packSupported && mappingSupported
          && questionsSupported && assetsSupported && stimuliSupported;
      }
      else if (!exact(pack,['schemaVersion','subject','bucket','questions']) || pack.schemaVersion !== 2 || !Array.isArray(pack.questions)) fail('INVALID_PACK');
      if (pack.subject !== m.moduleKey || pack.bucket !== p.bucket || pack.questions.length !== p.questionCount) fail('INVALID_PACK');
      if (draft.placementId && p.bucket !== draft.bucket) fail('UPLOAD_DESTINATION_MISMATCH');
      if (v2 && schema.requiredAssets(pack).some(id => !assets.has(id))) fail('INVALID_QUESTION_IMAGE');
      for (const q of pack.questions) {
        if (!object(q) || typeof q.id !== 'string' || !ID.test(q.id) || seen.has(q.id)) fail('INVALID_QUESTION_ID_OR_FIELDS');
        seen.add(q.id);

        let scoredHash;
        if (q.body !== undefined) {
          if (Object.hasOwn(m.questionImages,q.id)) fail('UNSUPPORTED_PRESENTATION');
          if (!Number.isInteger(q.unit) || schema.unitKeys(q).some(key => !units.has(key)) || encode(q).length > 65536) fail('INVALID_QUESTION_METADATA');
          if (q.year !== undefined && !papers.has(q.year)) fail('INVALID_PAPER');
          scoredHash = await sha256(encode(schema.scoredIdentity(q, pack, assets)));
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

        if (draft.placementId && (draft.bucket === 'pastPaper' ? String(q.year) !== draft.entryKey : q.unit !== draft.entryKey)) fail('UPLOAD_DESTINATION_MISMATCH');
        const previous = Object.hasOwn(options.inventory.ids, q.id) ? options.inventory.ids[q.id] : null;
        if (previous && (previous.length !== 1 || previous[0].moduleKey !== m.moduleKey || previous[0].scoredHash !== scoredHash)) fail('BUNDLED_QUESTION_ID_CONFLICT');
        diagnostics.identities.push({ id: q.id, scoredHash }); questions.push(q);
      }
    }
    // Across all packs, every manifest row must resolve to one V2 question.
    // Strip the transient field here only to reuse the strict binding validator.
    schema.applyUnitMetadata(questions.map(q=>{
      if(!Object.hasOwn(m.questionUnits||{},q.id))return q;
      const copy={...q};delete copy.unitKeys;return copy;
    }),m.questionUnits);
    schema.validateTutorCategories(questions,m.questionTutorCategories);
    schema.validateQuestionHints(questions,m.questionHints);
    diagnostics.contentFormat = contentFormat;
    if (contentFormat === 'v2') {
      // Combinations beyond the earlier narrow tags use one explicitly reviewed
      // expanded capability; the public rollout switch remains separate.
      if ((v2HasMultiple || v2HasNumeric) &&
        (v2HasCode || v2HasImage || v2HasStimulus || v2HasMathTable)) v2HasExpanded = true;
      if (v2HasNumeric && (v2HasSingle || v2HasMultiple)) v2HasExpanded = true;
      diagnostics.publicationEligible = v2SupportedChoice;
      diagnostics.publicationReasons = [...publicationReasons];
      if (v2SupportedChoice) diagnostics.publicationCapability = v2HasExpanded ? 'v2-expanded-v1'
        : v2HasNumeric ? 'v2-numeric-exact-text-v1'
        : v2HasMultiple ? 'v2-multi-select-text-v1'
        : v2HasMathTable ? 'v2-math-table-mcq-v1'
        : v2HasStimulus ? 'v2-stimulus-mcq-v1'
        : v2HasImage ? 'v2-image-mcq-v1'
        : v2HasCode ? 'v2-code-mcq-v1' : 'v2-text-mcq-v1';
    }
    if (!questions.length || questions.length > 5000 || Object.keys(m.questionImages).some(id => !seen.has(id)) || uploads.length !== expectedFiles.size || uploads.some(u => !expectedFiles.has(u.filename))) fail('VERSION_CONTENT_MISMATCH');
    return { state: 'validated', manifestHash, diagnostics, manifest: m, questions };
  } catch (error) {
    // Diagnostics contain codes, never input text, filenames or provider errors.
    diagnostics.errors.push(/^[A-Z_]+$/.test(error.message) ? error.message : 'INVALID_CONTENT');
    return { state: 'invalid', manifestHash, diagnostics };
  }
}
