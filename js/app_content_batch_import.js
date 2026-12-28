// Content Studio Batch Import — subject-specific and year-specific V2 package uploader.
// Uses the exact same sanctioned MoraCurriculum.write and content-upload Edge Function
// pipeline as single-paper Content Studio. Requires an active Admin + MFA session.
(function () {
  'use strict';

  let active = null;

  const allowed = () => typeof isAdmin === 'function' && isAdmin() && !!getUserId()
    && (!window.MoraAdminSecurity || window.MoraAdminSecurity.canAccess());
  const generation = () => typeof authGeneration === 'number' ? authGeneration : 0;
  const current = s => active === s && s.host.isConnected && allowed()
    && s.owner === getUserId() && s.generation === generation();

  const DEFAULT_SORT_ORDER = Object.freeze({
    Model: 5,
    '2025': 10,
    '2024': 20,
    '2023': 30,
    '2022-Dec': 40,
    '2022': 50,
    '2021': 60,
    '2020': 70,
    '2019': 80,
    '2018': 90,
    '2017': 100,
    '2016': 110,
    '2015': 120,
    '2014': 130
  });

  const REASON_LABELS = Object.freeze({
    PLACEMENT_REQUIRED: 'No curriculum placement.',
    ENTRY_SCOPE_UNSUPPORTED: 'Package targets more than one paper or mismatched destination.',
    MULTIPLE_PACKS_UNSUPPORTED: 'Public V2 delivery requires a single pack per entry.',
    LEGACY_IMAGE_MAPPING: 'Uses legacy image mapping.',
    INLINE_UNIT_KEYS: 'Extra unit keys must be stored in manifest.',
    SOURCE_ORDER_INVALID: 'Missing or repeated question source.order.',
    CODE_BLOCK_REQUIRED: 'Code-output question missing code block.',
    QUESTION_IMAGE_REQUIRED: 'Image-based question missing image.',
    ANSWER_MODE_UNSUPPORTED: 'Question type / answer mode unsupported.',
    OPTION_SHAPE_UNSUPPORTED: 'Unsupported answer option shape.',
    QUESTION_NOT_PUBLISHED: 'Contains draft or archived question.',
    QUESTION_NUMBER_UNSUPPORTED: 'Question number must be 1–4 digits.',
    MATCHING_METADATA_UNSUPPORTED: 'Matching question missing pair metadata.',
    BLOCK_TYPE_UNSUPPORTED: 'Contains unsupported block type.',
    ASSET_SET_MISMATCH: 'Pack and manifest required images do not match.',
    UNUSED_STIMULUS: 'Shared stimulus declared but unused.'
  });

  const PNG_SIG = [0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A];

  function el(tag, text, className) {
    const n = document.createElement(tag);
    if (text !== undefined && text !== null) n.textContent = String(text);
    if (className) n.className = className;
    return n;
  }

  function opt(label, value) {
    const o = document.createElement('option');
    o.textContent = String(label);
    o.value = String(value);
    return o;
  }

  function btn(label, onClick, opts = {}) {
    const b = el('button', label);
    b.type = 'button';
    b.className = 'studio-ui-button'
      + (opts.primary ? ' studio-ui-primary' : '')
      + (opts.emerald ? ' studio-ui-emerald' : '')
      + (opts.danger ? ' studio-ui-danger' : '')
      + (opts.className ? ' ' + opts.className : '');
    if (opts.disabled) b.disabled = true;
    if (opts.title) b.title = opts.title;
    b.addEventListener('click', onClick);
    return b;
  }

  async function sha256Hex(fileOrBlob) {
    const buf = await fileOrBlob.arrayBuffer();
    return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', buf)),
      b => b.toString(16).padStart(2, '0')).join('');
  }

  function readPngDimensions(bytes) {
    if (!(bytes instanceof Uint8Array) || bytes.length < 24) return null;
    for (let i = 0; i < 8; i++) if (bytes[i] !== PNG_SIG[i]) return null;
    if (bytes[12] !== 0x49 || bytes[13] !== 0x48 || bytes[14] !== 0x44 || bytes[15] !== 0x52) return null;
    const width = ((bytes[16] << 24) | (bytes[17] << 16) | (bytes[18] << 8) | bytes[19]) >>> 0;
    const height = ((bytes[20] << 24) | (bytes[21] << 16) | (bytes[22] << 8) | bytes[23]) >>> 0;
    if (!width || !height) return null;
    return { width, height };
  }

  function defaultSortOrder(paperKey) {
    const key = String(paperKey || '').trim();
    if (Object.hasOwn(DEFAULT_SORT_ORDER, key)) return DEFAULT_SORT_ORDER[key];
    const yr = /^(\d{4})/.exec(key);
    if (yr) return Math.max(10, (2026 - Number(yr[1])) * 10);
    return 200;
  }

  function defaultPaperLabel(paperKey, folderName) {
    const key = String(paperKey || '').trim();
    if (key === 'Model') return 'Model Paper';
    if (key === '2022-Dec') return '2022 Dec (21 Batch)';
    if (folderName && /sample/i.test(folderName)) return `${key} Sample Paper`;
    return key || folderName || 'Past Paper';
  }

  function groupFolderFiles(fileList) {
    const files = Array.from(fileList || []);
    const byDir = new Map();
    for (const file of files) {
      const rel = String(file.webkitRelativePath || file.name || '').replace(/\\/g, '/').replace(/^\/+/, '');
      const parts = rel.split('/').filter(Boolean);
      if (!parts.length) continue;
      if (parts.some(p => p.startsWith('.tmp-'))) continue;
      const filename = parts[parts.length - 1];
      if (filename.toLowerCase() === 'pack.json') {
        const dir = parts.slice(0, -1).join('/');
        if (!byDir.has(dir)) byDir.set(dir, { dir, folderName: parts[parts.length - 2] || 'package', packFile: null, metaFile: null, imageFiles: new Map() });
        byDir.get(dir).packFile = file;
      }
    }
    const allDirs = [...byDir.keys()];
    const hasNonLegacy = allDirs.some(d => !d.split('/').includes('legacy-migration'));
    for (const dir of allDirs) {
      if (hasNonLegacy && dir.split('/').includes('legacy-migration')) {
        byDir.delete(dir);
      }
    }
    const sortedDirs = [...byDir.keys()].sort((a, b) => b.length - a.length);
    for (const file of files) {
      const rel = String(file.webkitRelativePath || file.name || '').replace(/\\/g, '/').replace(/^\/+/, '');
      const parts = rel.split('/').filter(Boolean);
      if (!parts.length) continue;
      const filename = parts[parts.length - 1];
      const lower = filename.toLowerCase();
      if (lower === 'pack.json') continue;
      const fileDir = parts.slice(0, -1).join('/');
      if (lower === 'meta.json' && byDir.has(fileDir)) {
        byDir.get(fileDir).metaFile = file;
        continue;
      }
      if (!lower.endsWith('.png')) continue;
      for (const pkgDir of sortedDirs) {
        const isDirect = fileDir === pkgDir;
        const isImagesSub = fileDir === (pkgDir ? pkgDir + '/images' : 'images');
        if (isDirect || isImagesSub) {
          const entry = byDir.get(pkgDir);
          const stem = filename.slice(0, -4);
          if (isImagesSub || !entry.imageFiles.has(stem)) {
            entry.imageFiles.set(stem, file);
          }
          break;
        }
      }
    }
    return [...byDir.values()].sort((a, b) => a.folderName.localeCompare(b.folderName, undefined, { numeric: true }));
  }

  function bounded(promise, ms = 15000) {
    let timer;
    return Promise.race([
      promise,
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error('Request timed out. Retry after checking your connection.')), ms);
      })
    ]).finally(() => clearTimeout(timer));
  }

  async function rpc(s, action, payload) {
    if (!current(s) || s.controller?.signal.aborted) throw new DOMException('Batch cancelled', 'AbortError');
    if (navigator.onLine === false) throw new Error('Offline. Reconnect and retry.');
    const { data, error } = await _sb.auth.getSession();
    if (!current(s)) throw new DOMException('Batch cancelled', 'AbortError');
    if (error || !data?.session?.access_token || data.session.user.id !== s.owner) {
      const err = new Error('Sign in again before uploading.');
      err.fatal = true;
      throw err;
    }
    let timer;
    const reqController = new AbortController();
    const onParentAbort = () => reqController.abort();
    s.controller?.signal.addEventListener('abort', onParentAbort, { once: true });
    try {
      const response = await Promise.race([
        fetch(SUPABASE_URL + '/functions/v1/content-upload', {
          method: 'POST',
          signal: reqController.signal,
          headers: {
            Authorization: 'Bearer ' + data.session.access_token,
            apikey: SUPABASE_ANON,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ action, payload })
        }),
        new Promise((_, reject) => {
          timer = setTimeout(() => {
            reqController.abort();
            reject(new Error('Upload request timed out. Retry this paper to reconcile.'));
          }, 30000);
        })
      ]);
      if (!current(s)) throw new DOMException('Batch cancelled', 'AbortError');
      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        const code = body.error || 'UPLOAD_UNAVAILABLE';
        const err = new Error(code === 'UPLOAD_QUESTION_ID_CONFLICT'
          ? 'Question ID conflict with previously published scored content.'
          : code === 'ADMIN_MFA_REQUIRED'
            ? 'Admin MFA verification required. Re-verify in Admin → Security.'
            : code);
        err.code = code;
        if (code === 'SIGN_IN_REQUIRED' || code === 'ADMIN_MFA_REQUIRED' || code === 'UPLOAD_ADMIN_REQUIRED') {
          err.fatal = true;
        }
        throw err;
      }
      return await response.json();
    } finally {
      clearTimeout(timer);
      s.controller?.signal.removeEventListener('abort', onParentAbort);
    }
  }

  async function putBinary(s, slot, file) {
    if (!current(s) || s.controller?.signal.aborted) throw new DOMException('Batch cancelled', 'AbortError');
    let timer;
    const reqController = new AbortController();
    const onParentAbort = () => reqController.abort();
    s.controller?.signal.addEventListener('abort', onParentAbort, { once: true });
    try {
      const response = await Promise.race([
        fetch(slot.putUrl, { method: 'PUT', body: file, headers: slot.putHeaders, signal: reqController.signal }),
        new Promise((_, reject) => {
          timer = setTimeout(() => {
            reqController.abort();
            reject(new Error('File transfer timed out. Retry this paper.'));
          }, 30000);
        })
      ]);
      if (!response.ok && response.status !== 412) {
        throw new Error(`File transfer failed (${response.status}). Retry this paper.`);
      }
    } finally {
      clearTimeout(timer);
      s.controller?.signal.removeEventListener('abort', onParentAbort);
    }
  }

  async function fetchLivePublishedMap(catalog) {
    const published = new Map();
    if (!catalog?.placements?.length || typeof fetch !== 'function' || typeof SUPABASE_URL !== 'string') {
      throw Error('Publication inventory unavailable. Retry scan.');
    }
    // Public delivery intentionally returns 404 when a parent is a draft.
    // Query scoped publication status for existing papers under such parents.
    const activePlacements = catalog.placements.filter(p => p.status !== 'archived' &&
      !destinationFolders(catalog,{placementId:p.id}).some(f=>f.row.status==='draft'));
    await Promise.all(activePlacements.map(async p => {
      try {
        const url = new URL(SUPABASE_URL + '/functions/v1/content-delivery');
        url.searchParams.set('action', 'list');
        url.searchParams.set('placementId', p.id);
        url.searchParams.set('bucket', 'pastPaper');
        const res = await bounded(fetch(url.toString()));
        if (!res.ok) throw Error();
        const json = await bounded(res.json());
        if (json?.placementId !== p.id || !Array.isArray(json.entries)) throw Error();
        for (const row of json.entries) {
          if (!row?.entryId || row.bucket !== 'pastPaper' || !row.versionId ||
              !Number.isSafeInteger(row.revision) || row.revision < 1) throw Error();
          published.set(p.id + ':' + row.entryId, { revision:row.revision, versionId:row.versionId });
        }
      } catch (_) {
        published.set(p.id + ':?', true);
      }
    }));
    return published;
  }

  function resolvePlacement(catalog, moduleKey, semesterId, placementId) {
    if (!catalog || !moduleKey) return null;
    const placements = (catalog.placements || []).filter(p => p.status !== 'archived' && p.module_id === moduleKey);
    const matches = placements.filter(p => (!semesterId || p.semester_id === semesterId) &&
      (!placementId || p.id === placementId));
    return matches.length === 1 ? matches[0] : null;
  }

  function findExistingPaper(catalog, placementId, paperKey) {
    if (!catalog || !placementId || !paperKey) return null;
    return (catalog.papers || []).find(p => p.placement_id === placementId && p.paper_key === paperKey) || null;
  }

  function computeMetaAction(item, catalog) {
    if (!item.placementId) return { kind: 'missing-placement', label: 'No placement' };
    const existing = findExistingPaper(catalog, item.placementId, item.paperKey);
    if (!existing) return { kind: 'create', label: 'Create paper slot' };
    if (existing.status === 'archived') return { kind: 'archived', label: 'Archived slot' };
    const wantLabel = String(item.label || '').trim();
    const wantOrder = Number(item.sortOrder);
    if (existing.label !== wantLabel || existing.sort_order !== wantOrder) {
      return { kind: 'update', label: 'Update label / order', row: existing };
    }
    if (existing.status === 'draft') return { kind: 'draft', label: 'Draft slot', row: existing };
    return { kind: 'reuse', label: 'Reuse slot', row: existing };
  }

  async function inspectCandidate(group, catalog, liveMap) {
    const errors = [];
    let pack = null;
    let meta = null;
    let rawPackText = '';
    try {
      rawPackText = await group.packFile.text();
    } catch (_) {
      errors.push('Could not read pack.json.');
    }
    if (group.metaFile) {
      try {
        meta = JSON.parse(await group.metaFile.text());
      } catch (_) {
        errors.push('Invalid meta.json.');
      }
    }
    if (rawPackText) {
      if (!window.MoraContentSchema?.parse || !window.MoraContentSchema?.orderPack) {
        errors.push('MoraContentSchema unavailable.');
      } else {
        try {
          const parsed = window.MoraContentSchema.parse(rawPackText);
          pack = window.MoraContentSchema.orderPack(parsed);
        } catch (err) {
          errors.push(err?.message || 'Schema validation failed.');
        }
      }
    }

    const moduleKey = String(meta?.moduleKey || pack?.subject || '').trim();
    const semesterId = String(meta?.semesterId || 'sem1').trim();
    const bucket = String(meta?.bucket || pack?.bucket || 'pastPaper').trim();
    if (bucket !== 'pastPaper') {
      errors.push(`Unsupported batch bucket "${bucket}" (pastPaper only).`);
    }
    if (meta?.moduleKey && pack?.subject && meta.moduleKey !== pack.subject) {
      errors.push(`meta.json moduleKey (${meta.moduleKey}) differs from pack.json subject (${pack.subject}).`);
    }

    const questions = Array.isArray(pack?.questions) ? pack.questions : [];
    const years = [...new Set(questions.map(q => q.year).filter(y => y !== undefined && y !== null && String(y).trim() !== '').map(String))];
    let paperKey = String(meta?.paperKey || years[0] || '').trim();
    if (years.length > 1) {
      errors.push(`Multiple question year keys in pack (${years.join(', ')}).`);
    } else if (years.length === 0) {
      errors.push('Questions are missing year / paper key.');
    } else if (meta?.paperKey && String(meta.paperKey) !== years[0]) {
      errors.push(`meta.json paperKey (${meta.paperKey}) differs from question year (${years[0]}).`);
    }

    const placement = resolvePlacement(catalog, moduleKey, semesterId, meta?.placementId);
    if (placement && liveMap.has(placement.id + ':?')) errors.push('Publication status unavailable. Rescan before upload.');
    const modRow = (catalog?.modules || []).find(m => m.id === moduleKey);
    if (!placement || !modRow || modRow.status === 'archived') {
      errors.push(`Unique active curriculum placement not found (check semesterId and placementId) for module "${moduleKey || 'unknown'}".`);
    }

    const registeredUnits = placement
      ? (catalog.units || []).filter(u => u.placement_id === placement.id && u.status !== 'archived')
      : [];
    const registeredUnitKeys = new Set(registeredUnits.map(u => u.unit_key));
    const usedUnitKeys = new Set();
    for (const q of questions) {
      for (const uk of (window.MoraContentSchema?.unitKeys ? window.MoraContentSchema.unitKeys(q) : (q.unit ? [q.unit] : []))) {
        usedUnitKeys.add(uk);
      }
    }
    const missingUnits = [...usedUnitKeys].filter(k => !registeredUnitKeys.has(k)).sort((a, b) => a - b);
    if (placement && missingUnits.length) {
      errors.push(`Missing registered unit(s) in Curriculum: ${missingUnits.join(', ')}.`);
    }

    const requiredAssets = pack && window.MoraContentSchema?.requiredAssets
      ? window.MoraContentSchema.requiredAssets(pack)
      : [];
    const resolvedAssets = [];
    const missingImages = [];
    for (const assetId of requiredAssets) {
      let file = group.imageFiles.get(assetId);
      if (!file) {
        const lower = assetId.toLowerCase();
        for (const [stem, f] of group.imageFiles.entries()) {
          if (stem.toLowerCase() === lower) { file = f; break; }
        }
      }
      if (!file) {
        missingImages.push(assetId + '.png');
        continue;
      }
      if (file.size < 1 || file.size > 2097152) {
        errors.push(`Image ${assetId}.png exceeds 2 MiB limit.`);
        continue;
      }
      const bytes = new Uint8Array(await file.arrayBuffer());
      const dims = readPngDimensions(bytes);
      if (!dims || dims.width > 4096 || dims.height > 4096 || dims.width * dims.height > 16000000) {
        errors.push(`Image ${assetId}.png is invalid or exceeds 4096px / 16MP.`);
        continue;
      }
      resolvedAssets.push({ assetId, file, width: dims.width, height: dims.height, bytes: file.size });
    }
    if (missingImages.length) {
      errors.push(`Missing PNG file(s): ${missingImages.slice(0, 4).join(', ')}${missingImages.length > 4 ? ` (+${missingImages.length - 4})` : ''}.`);
    }

    const existingPaper = placement ? findExistingPaper(catalog, placement.id, paperKey) : null;
    if (existingPaper?.status === 'archived') {
      errors.push(`Paper slot "${paperKey}" is archived in Curriculum.`);
    }

    const liveInfo = placement && existingPaper ? (liveMap.get(`${placement.id}:${existingPaper.id}`) || null) : null;
    const label = String(meta?.label || existingPaper?.label || defaultPaperLabel(paperKey, group.folderName)).trim();
    const sortOrder = Number.isInteger(meta?.sortOrder)
      ? meta.sortOrder
      : (existingPaper && Number.isInteger(existingPaper.sort_order) && existingPaper.sort_order !== 0
        ? existingPaper.sort_order
        : defaultSortOrder(paperKey));

    const item = {
      id: `${group.dir || group.folderName}::${moduleKey}::${paperKey}`,
      folderName: group.folderName,
      dir: group.dir,
      hasMetaFile: Boolean(meta),
      semesterId: placement?.semester_id || semesterId,
      moduleKey,
      moduleLabel: modRow?.label || moduleKey || 'Unknown',
      placementId: placement?.id || '',
      bucket,
      paperKey,
      label,
      sortOrder,
      batch: String(meta?.batch || ''),
      questionCount: questions.length,
      imageCount: requiredAssets.length,
      pack,
      resolvedAssets,
      scannedEntryId: existingPaper?.id || null,
      liveInfo,
      errors,
      selected: errors.length === 0 && !liveInfo,
      runState: 'idle', // idle | running | draft | published | error
      runMessage: '',
      draftId: '',
      publishedRevision: liveInfo?.revision || null,
      gradingPending: false
    };
    return item;
  }

  async function buildManifestAndCompanions(item, catalog, entryId) {
    const pack = JSON.parse(JSON.stringify(item.pack));
    const units = (catalog.units || []).filter(u => u.placement_id === item.placementId && u.status !== 'archived');
    const papers = (catalog.papers || []).filter(p => p.placement_id === item.placementId && p.status !== 'archived');
    const paperRow = papers.find(p => p.id === entryId);
    if (!paperRow) throw new Error('Destination paper slot not found in catalog.');
    for (const q of pack.questions) {
      if (window.MoraContentSchema.unitKeys(q).some(key => !units.some(u => u.unit_key === key))) {
        throw new Error('INVALID_UNIT: question references an unregistered unit.');
      }
      if (q.year !== paperRow.paper_key) {
        throw new Error(`CHUNK_DESTINATION_MISMATCH: question year (${q.year}) != paper key (${paperRow.paper_key}).`);
      }
    }

    const manifest = {
      contentVersion: 1,
      versionId: null,
      moduleKey: item.moduleKey,
      placementId: item.placementId,
      entryId,
      bucket: item.bucket,
      units: units
        .filter(u => pack.questions.some(q => window.MoraContentSchema.unitKeys(q).includes(u.unit_key)))
        .map(u => ({ id: u.unit_key, label: u.label })),
      papers: [{ year: paperRow.paper_key, label: paperRow.label }],
      packs: [],
      assets: [],
      questionImages: {}
    };

    const companions = [];
    let chunk = [];
    async function addPack() {
      if (!chunk.length) return;
      const candidate = { ...pack, questions: chunk };
      const delivered = window.MoraContentSchema.deliveryPack(candidate);
      if (Object.keys(delivered.questionUnits).length) {
        if (!manifest.questionUnits) manifest.questionUnits = Object.create(null);
        Object.assign(manifest.questionUnits, delivered.questionUnits);
      }
      if (Object.keys(delivered.questionTutorCategories).length) {
        if (!manifest.questionTutorCategories) manifest.questionTutorCategories = Object.create(null);
        Object.assign(manifest.questionTutorCategories, delivered.questionTutorCategories);
      }
      if (Object.keys(delivered.questionHints).length) {
        if (!manifest.questionHints) manifest.questionHints = Object.create(null);
        Object.assign(manifest.questionHints, delivered.questionHints);
      }
      const file = new File([JSON.stringify(delivered.pack)], 'pack_' + (manifest.packs.length + 1) + '.json', { type: 'application/json' });
      if (file.size > 2097152 || manifest.packs.length >= 20) throw new Error('PACK_OR_VERSION_LIMIT');
      manifest.packs.push({
        packId: file.name.slice(0, -5),
        bucket: item.bucket,
        questionCount: chunk.length,
        bytes: file.size,
        sha256: await sha256Hex(file)
      });
      companions.push({ file, kind: 'pack', mime: 'application/json' });
      chunk = [];
    }

    for (const q of pack.questions) {
      const proposed = [...chunk, q];
      if (chunk.length && (proposed.length > 500 || new Blob([JSON.stringify({ ...pack, questions: proposed })]).size > 2097152)) {
        await addPack();
      }
      chunk.push(q);
    }
    await addPack();

    for (const asset of item.resolvedAssets) {
      const file = new File([asset.file], asset.assetId + '.png', { type: 'image/png' });
      const digest = await sha256Hex(file);
      manifest.assets.push({
        assetId: asset.assetId,
        sha256: digest,
        bytes: file.size,
        mime: 'image/png',
        width: asset.width,
        height: asset.height
      });
      companions.push({ file, kind: 'image', mime: 'image/png' });
    }

    const templateBlob = new Blob([JSON.stringify(manifest)], { type: 'application/json' });
    if (templateBlob.size > 262144) throw new Error('Manifest exceeds 256 KiB limit.');
    return { manifestTemplate: manifest, companions };
  }

  async function refreshCatalog(s, expectedRevision) {
    const snap = await bounded(window.MoraCurriculum.adminSnapshot());
    if (!current(s)) throw new DOMException('Batch cancelled', 'AbortError');
    if(expectedRevision!=null && snap.revision!==expectedRevision){
      const conflict=Error('Curriculum changed. Rescan before continuing.');
      conflict.fatal=true;
      throw conflict;
    }
    s.catalog = window.MoraCurriculumContent.validate(snap, true);
    s.onCatalogUpdated?.(s.catalog);
    return s.catalog;
  }

  async function ensurePaperMetadata(s, item) {
    const label = String(item.label || '').trim();
    const sortOrder = Number(item.sortOrder);
    if (!label || [...label].length > 120) throw new Error('Paper label must be 1–120 characters.');
    if (!Number.isInteger(sortOrder) || Math.abs(sortOrder) > 2147483647) throw new Error('Sort order must be an integer.');

    let existing = findExistingPaper(s.catalog, item.placementId, item.paperKey);
    if (!existing) {
      item.runMessage = 'Creating paper slot…';
      draw(s);
      const newId = 'paper_' + crypto.randomUUID();
      const writtenRevision=await bounded(window.MoraCurriculum.write('papers', 'create', newId, {
        placement_id: item.placementId,
        paper_key: item.paperKey,
        label,
        sort_order: sortOrder,
        status: 'draft'
      }, s.catalog.revision));
      await refreshCatalog(s,writtenRevision);
      existing = findExistingPaper(s.catalog, item.placementId, item.paperKey);
      if (!existing) throw new Error('Paper slot was created but could not be confirmed in catalog.');
      return existing;
    }

    if (existing.status === 'archived') {
      throw new Error(`Paper slot "${item.paperKey}" is archived in Curriculum.`);
    }

    if (s.syncExistingMeta && (existing.label !== label || existing.sort_order !== sortOrder)) {
      item.runMessage = 'Updating paper metadata…';
      draw(s);
      const writtenRevision=await bounded(window.MoraCurriculum.write('papers', 'update', existing.id, {
        label,
        sort_order: sortOrder
      }, s.catalog.revision));
      await refreshCatalog(s,writtenRevision);
      existing = findExistingPaper(s.catalog, item.placementId, item.paperKey) || existing;
    }
    return existing;
  }

  function destinationFolders(catalog, item, entryId) {
    const p = (catalog.placements || []).find(r => r.id === item.placementId);
    if (!p) return [];
    const rows = [];
    const add = (entity, id) => {
      const row = (catalog[entity] || []).find(r => r.id === id);
      if (row && !rows.some(x => x.entity === entity && x.row.id === id)) rows.push({ entity, row });
    };
    add('semesters', p.semester_id);
    const dept = (catalog.departments || []).find(r => r.id === p.department_id);
    if (dept) { add('department_identities', dept.identity_id); add('departments', dept.id); }
    const stream = (catalog.streams || []).find(r => r.id === p.stream_id);
    if (stream) { add('stream_identities', stream.identity_id); add('streams', stream.id); }
    const mod = (catalog.modules || []).find(r => r.id === p.module_id);
    if (mod?.department_identity_id) add('department_identities', mod.department_identity_id);
    add('modules', p.module_id);
    add('placements', p.id);
    const usedUnits = new Set((item.pack?.questions || []).flatMap(q => window.MoraContentSchema.unitKeys(q)));
    for (const u of (catalog.units || []).filter(r => r.placement_id === p.id && usedUnits.has(r.unit_key))) {
      add('units', u.id);
    }
    add('papers', entryId);
    return rows;
  }

  async function checkScannedPublication(s, item, row) {
    if ((row?.id || null) !== item.scannedEntryId) throw Error('Paper destination changed. Rescan before publishing.');
    if (!row) return;
    const status = await rpc(s, 'publishStatus', {
      moduleKey:item.moduleKey, placementId:item.placementId, entryId:row.id, bucket:item.bucket
    });
    if (status.revision !== (item.liveInfo?.revision || 0) ||
        (status.activeDraftId || null) !== (item.liveInfo?.versionId || null)) {
      if (item.draftId && status.activeDraftId === item.draftId) return;
      throw Error('Publication changed since scan. Review and rescan before publishing.');
    }
  }

  async function uploadAndMaybePublishItem(s, item, publishLive) {
    item.runState = 'running';
    item.runMessage = 'Checking curriculum metadata…';
    draw(s);

    if (publishLive) await checkScannedPublication(s, item, findExistingPaper(s.catalog, item.placementId, item.paperKey));
    const paperRow = await ensurePaperMetadata(s, item);
    item.scannedEntryId = paperRow.id;
    item.runMessage = 'Building manifest & hashing files…';
    draw(s);

    const { manifestTemplate, companions } = await buildManifestAndCompanions(item, s.catalog, paperRow.id);
    const dest = {
      moduleKey: item.moduleKey,
      placementId: item.placementId,
      entryId: paperRow.id,
      bucket: item.bucket
    };

    const sigs = [];
    sigs.push('manifest:' + await sha256Hex(new Blob([JSON.stringify(manifestTemplate)])));
    for (const c of companions) {
      sigs.push(c.file.name + ':' + await sha256Hex(c.file));
    }
    sigs.sort();
    const fingerprint = await sha256Hex(new Blob([JSON.stringify(sigs)]));
    const receiptKey = `mora-batch-upload-v1:${SUPABASE_URL}:${s.owner}:${fingerprint}`;
    let receipt;
    try { receipt = JSON.parse(sessionStorage.getItem(receiptKey)); } catch (_) {}
    if (!receipt || typeof receipt.operationId !== 'string' || !receipt.operations) {
      receipt = { operationId: crypto.randomUUID(), operations: {} };
    }
    sessionStorage.setItem(receiptKey, JSON.stringify(receipt));

    item.runMessage = 'Creating private draft…';
    draw(s);
    const draft = await rpc(s, 'begin', { operationId: receipt.operationId, ...dest });
    const draftId = draft.draftId;
    item.draftId = draftId;

    const status = await rpc(s, 'status', { draftId });
    const stored = new Map((status.uploads || []).map(u => [u.filename, u]));

    async function sendOne(file, kind, mime) {
      const opId = receipt.operations[file.name] || crypto.randomUUID();
      receipt.operations[file.name] = opId;
      sessionStorage.setItem(receiptKey, JSON.stringify(receipt));
      const digest = await sha256Hex(file);
      const prev = stored.get(file.name);
      if (prev?.state === 'stored_unvalidated' && prev.sha256 === digest && prev.bytes === file.size && prev.mime === mime && prev.kind === kind) {
        return;
      }
      const slot = await rpc(s, 'reserve', {
        draftId,
        operationId: opId,
        filename: file.name,
        kind,
        mime,
        bytes: file.size,
        sha256: digest
      });
      if (slot.state === 'stored_unvalidated') return;
      await putBinary(s, slot, file);
      await rpc(s, 'complete', { uploadId: slot.uploadId });
    }

    if (status.state === 'draft') {
      item.runMessage = 'Uploading manifest…';
      draw(s);
      const finalManifest = new File([JSON.stringify({ ...manifestTemplate, versionId: draftId })], 'manifest.json', { type: 'application/json' });
      await sendOne(finalManifest, 'manifest', 'application/json');

      const totalFiles = companions.length;
      for (let i = 0; i < totalFiles; i++) {
        const c = companions[i];
        item.runMessage = `Uploading ${c.file.name} (${i + 1}/${totalFiles})…`;
        draw(s);
        await sendOne(c.file, c.kind, c.mime);
      }
    }

    item.runMessage = 'Validating on server…';
    draw(s);
    const validated = await rpc(s, 'validate', { draftId });
    if (validated.state !== 'validated') {
      const codes = Array.isArray(validated.diagnostics?.errors) ? validated.diagnostics.errors.filter(Boolean).slice(0, 3) : [];
      throw new Error(codes.length
        ? `Server validation failed (${codes.join(', ')}); draft remains private.`
        : 'Server validation failed; draft remains private.');
    }
    const eligible = validated.diagnostics?.publicationEligible === true;
    const reasons = Array.isArray(validated.diagnostics?.publicationReasons)
      ? validated.diagnostics.publicationReasons.map(r => REASON_LABELS[r] || r)
      : [];

    if (!publishLive) {
      item.runState = 'draft';
      item.selected = false;
      item.runMessage = eligible
        ? `Private draft validated (${draftId.slice(0, 8)}).`
        : `Draft saved (not publish-ready: ${reasons.join('; ') || 'check diagnostics'}).`;
      draw(s);
      return;
    }

    if (!eligible) {
      throw new Error(`Not publish-eligible: ${reasons.join('; ') || 'validation blocked publication'}.`);
    }

    // Promotion and publication commit together in the database.
    await checkScannedPublication(s, item, paperRow);
    if (!receipt.publication || receipt.publication.draftId !== draftId ||
        (item.liveInfo?.versionId!==draftId && receipt.publication.expectedRevision!==(item.liveInfo?.revision||0))) {
      receipt.publication = {
        operationId: crypto.randomUUID(),
        draftId,
        expectedRevision: item.liveInfo?.revision || 0
      };
      sessionStorage.setItem(receiptKey, JSON.stringify(receipt));
    }

    item.runMessage = 'Publishing publicly…';
    draw(s);
    const publishRequest={...receipt.publication,catalogRevision:s.catalog.revision};
    let pubResult;
    try {
      pubResult=await rpc(s,'publish',publishRequest);
    } catch (err) {
      if (!current(s) || err.fatal || err.name==='AbortError') throw err;
      // A lost response may follow a successful commit. Only replay the exact receipt
      // if this draft is now the active version at the expected next revision.
      const head=await rpc(s,'publishStatus',dest).catch(()=>null);
      if(head?.activeDraftId!==draftId || head.revision!==publishRequest.expectedRevision+1)throw err;
      pubResult=await rpc(s,'publish',publishRequest);
    }

    item.publishedRevision = pubResult.revision;
    item.liveInfo = { revision: pubResult.revision, versionId: draftId };
    let refreshFailed=false;
    if (pubResult.catalogRevision !== s.catalog.revision) {
      try { await refreshCatalog(s,pubResult.catalogRevision); }
      catch (_) { refreshFailed=true; s.stopRequested=true; }
    }
    item.gradingPending = pubResult.gradingStatus === 'pending';
    item.runState = 'published';
    item.selected = false;
    item.runMessage = `Published rev ${pubResult.revision}${item.gradingPending ? ' (grading setup pending)' : ''}.`;
    item.refreshFailed=refreshFailed;
    if(refreshFailed)s.message='Published, but the catalog could not be refreshed. Rescan before continuing.';
    draw(s);
  }

  function filteredItems(s) {
    return s.items.filter(item => {
      if (s.filterModule && s.filterModule !== 'all' && item.moduleKey !== s.filterModule) return false;
      if (s.filterYear && s.filterYear !== 'all' && item.paperKey !== s.filterYear) return false;
      if (s.filterStatus === 'unpublished' && item.liveInfo) return false;
      if (s.filterStatus === 'published' && !item.liveInfo) return false;
      if (s.filterStatus === 'ready' && item.errors.length > 0) return false;
      if (s.filterStatus === 'issues' && item.errors.length === 0) return false;
      if (s.filterStatus === 'meta-update' && computeMetaAction(item, s.catalog).kind !== 'update') return false;
      return true;
    });
  }

  function outdatedMetadataItems(items, catalog) {
    return (Array.isArray(items) ? items : []).filter(item =>
      item.errors.length === 0 && computeMetaAction(item, catalog).kind === 'update'
    );
  }

  async function syncSingleSlotMetadata(s, item) {
    item.runState = 'running';
    item.runMessage = 'Updating paper label & order…';
    draw(s);
    const label = String(item.label || '').trim();
    const sortOrder = Number(item.sortOrder);
    if (!label || [...label].length > 120) throw new Error('Paper label must be 1–120 characters.');
    if (!Number.isInteger(sortOrder) || Math.abs(sortOrder) > 2147483647) throw new Error('Sort order must be an integer.');
    const existing = findExistingPaper(s.catalog, item.placementId, item.paperKey);
    if (!existing) throw new Error(`Paper slot "${item.paperKey}" does not exist yet.`);
    if (existing.status === 'archived') throw new Error(`Paper slot "${item.paperKey}" is archived in Curriculum.`);
    if (existing.label !== label || existing.sort_order !== sortOrder) {
      const writtenRevision=await bounded(window.MoraCurriculum.write('papers', 'update', existing.id, {
        label,
        sort_order: sortOrder
      }, s.catalog.revision));
      await refreshCatalog(s,writtenRevision);
    }
    item.runState = 'synced';
    item.runMessage = `Metadata synced ("${label}", #${sortOrder}).`;
    draw(s);
  }

  async function runMetadataSyncOnly(s, itemsToSync) {
    if (s.running || !itemsToSync.length || !current(s)) return;
    if (navigator.onLine === false) {
      s.message = 'Offline. Reconnect before syncing metadata.';
      draw(s);
      return;
    }
    const previewLines = itemsToSync.slice(0, 6).map(it => {
      const act = computeMetaAction(it, s.catalog);
      const fromText = act.row ? `"${act.row.label}" (#${act.row.sort_order})` : 'existing';
      return `• ${it.moduleLabel} (${it.paperKey}): ${fromText} → "${String(it.label || '').trim()}" (#${it.sortOrder})`;
    });
    if (itemsToSync.length > 6) previewLines.push(`…and ${itemsToSync.length - 6} more`);
    const prompt = `Sync display label & sort order for ${itemsToSync.length} existing paper slot${itemsToSync.length > 1 ? 's' : ''} (without re-uploading packs)?\n\n${previewLines.join('\n')}`;
    if (!window.confirm(prompt)) return;

    s.running = true;
    s.stopRequested = false;
    s.controller = new AbortController();
    s.progress = { done: 0, total: itemsToSync.length, ok: 0, failed: 0, mode: 'meta' };
    s.message = `Syncing paper labels & order 0 / ${itemsToSync.length}…`;
    draw(s);

    try {
      await refreshCatalog(s,s.catalog.revision);
      for (const item of itemsToSync) {
        if (!current(s)) return;
        if (s.stopRequested) {
          s.message = `Stopped metadata sync after ${s.progress.done} of ${s.progress.total} (${s.progress.ok} updated, ${s.progress.failed} failed).`;
          break;
        }
        try {
          await syncSingleSlotMetadata(s, item);
          s.progress.ok++;
        } catch (error) {
          if (!current(s)) return;
          if (error?.name === 'AbortError') break;
          item.runState = 'error';
          item.runMessage = error?.message || 'Metadata update failed.';
          s.progress.failed++;
        }
        s.progress.done++;
        if (!s.stopRequested) {
          s.message = `Syncing paper labels & order ${s.progress.done} / ${s.progress.total} (${s.progress.ok} updated${s.progress.failed ? `, ${s.progress.failed} failed` : ''})…`;
        }
        draw(s);
      }
      if (!s.stopRequested && current(s)) {
        s.message = `Metadata synced: ${s.progress.ok} of ${s.progress.total} existing paper slot${s.progress.total === 1 ? '' : 's'} updated${s.progress.failed ? `, ${s.progress.failed} failed` : ''}.`;
      }
    } catch (error) {
      if (current(s) && error?.name !== 'AbortError') {
        s.message = error?.message || 'Metadata sync stopped due to an error.';
      }
    } finally {
      if (current(s)) {
        s.running = false;
        s.stopRequested = false;
        s.controller = null;
        draw(s);
      }
    }
  }

  function selectedReadyItems(s) {
    return s.items.filter(item => item.selected && item.errors.length === 0);
  }

  async function runQueue(s, itemsToRun, publishLive, { extraMetaItems = [] } = {}) {
    if (s.running || s.scanning || !itemsToRun.length || !current(s)) return;
    if (navigator.onLine === false) {
      s.message = 'Offline. Reconnect before uploading.';
      draw(s);
      return;
    }
    const runSet = new Set(itemsToRun);
    const metaOnlyExtras = s.syncExistingMeta
      ? outdatedMetadataItems(extraMetaItems, s.catalog).filter(it => !runSet.has(it))
      : [];
    const createCount = itemsToRun.filter(it => computeMetaAction(it, s.catalog).kind === 'create').length;
    const updateCount = s.syncExistingMeta
      ? itemsToRun.filter(it => computeMetaAction(it, s.catalog).kind === 'update').length
      : 0;
    const totalQ = itemsToRun.reduce((sum, it) => sum + it.questionCount, 0);
    const totalImg = itemsToRun.reduce((sum, it) => sum + it.imageCount, 0);
    const metaNote = [
      createCount ? `${createCount} new paper slot${createCount > 1 ? 's' : ''} created` : '',
      updateCount ? `${updateCount} paper label/order update${updateCount > 1 ? 's' : ''}` : '',
      metaOnlyExtras.length ? `${metaOnlyExtras.length} already-live slot${metaOnlyExtras.length > 1 ? 's' : ''} label/order synced` : ''
    ].filter(Boolean).join(', ');
    const targets = itemsToRun.map(it => [it.semesterId, it.placementId, it.paperKey].join(' / '));
    const folders = new Set();
    if (publishLive) for (const it of itemsToRun) {
      for (const f of destinationFolders(s.catalog, it, it.scannedEntryId)) {
        if (f.row.status === 'draft') folders.add(f.entity + ' / ' + (f.row.label || f.row.id));
      }
    }
    const prompt = publishLive
      ? `Upload and PUBLISH ${itemsToRun.length} paper${itemsToRun.length > 1 ? 's' : ''} (${totalQ} questions, ${totalImg} PNGs${metaNote ? '; ' + metaNote : ''}) publicly?\n\nPublished papers become immediately visible to students.`
      : `Upload ${itemsToRun.length} paper${itemsToRun.length > 1 ? 's' : ''} (${totalQ} questions, ${totalImg} PNGs${metaNote ? '; ' + metaNote : ''}) as PRIVATE drafts?\n\nDrafts stay hidden from students until published.`;
    if (!window.confirm(prompt + '\n\n' + targets.join('\n') + (folders.size ? '\n\nAlso publish these draft folders\n' + [...folders].join('\n') : ''))) return;

    s.running = true;
    s.stopRequested = false;
    s.controller = new AbortController();
    s.progress = { done: 0, total: itemsToRun.length, ok: 0, failed: 0, mode: publishLive ? 'publish' : 'draft', metaSynced: 0, metaFailed: 0 };
    s.message = `${publishLive ? 'Uploading & publishing' : 'Uploading drafts'} 0 / ${itemsToRun.length}…`;
    draw(s);

    try {
      await refreshCatalog(s,s.catalog.revision);
      for (const item of itemsToRun) {
        if (!current(s)) return;
        if (s.stopRequested) {
          s.message = `Stopped after ${s.progress.done} of ${s.progress.total} (${s.progress.ok} succeeded, ${s.progress.failed} failed).`;
          break;
        }
        try {
          await uploadAndMaybePublishItem(s, item, publishLive);
          s.progress.ok++;
        } catch (error) {
          if (!current(s)) return;
          if (error?.name === 'AbortError') break;
          item.runState = 'error';
          item.runMessage = error?.message || 'Upload failed.';
          s.progress.failed++;
          if (error?.fatal) {
            s.message = `Stopped: ${item.runMessage}`;
            s.stopRequested = true;
            draw(s);
            break;
          }
        }
        s.progress.done++;
        if (!s.stopRequested) {
          s.message = `${publishLive ? 'Uploading & publishing' : 'Uploading drafts'} ${s.progress.done} / ${s.progress.total} (${s.progress.ok} done${s.progress.failed ? `, ${s.progress.failed} failed` : ''})…`;
        }
        draw(s);
      }
      if (!s.stopRequested && metaOnlyExtras.length && current(s)) {
        for (const extra of metaOnlyExtras) {
          if (!current(s) || s.stopRequested) break;
          try {
            await syncSingleSlotMetadata(s, extra);
            s.progress.metaSynced++;
          } catch (error) {
            if (!current(s)) return;
            if (error?.name === 'AbortError') break;
            extra.runState = 'error';
            extra.runMessage = error?.message || 'Metadata update failed.';
            s.progress.metaFailed++;
          }
          draw(s);
        }
      }
      if (!s.stopRequested && current(s)) {
        const metaSummary = s.progress.metaSynced
          ? `; ${s.progress.metaSynced} existing label/order synced`
          : '';
        const metaFailSummary = s.progress.metaFailed
          ? `, ${s.progress.metaFailed} metadata sync failed`
          : '';
        s.message = `Batch finished: ${s.progress.ok} of ${s.progress.total} ${publishLive ? 'published' : 'uploaded as private drafts'}${s.progress.failed ? `, ${s.progress.failed} failed (use Retry on failed rows)` : ''}${metaSummary}${metaFailSummary}.`;
      }
    } catch (error) {
      if (current(s) && error?.name !== 'AbortError') {
        s.message = error?.message || 'Batch run stopped due to an error.';
      }
    } finally {
      if (current(s)) {
        s.running = false;
        s.stopRequested = false;
        s.controller = null;
        draw(s);
      }
    }
  }

  async function handleFolderFiles(s, fileList) {
    if (s.running || s.scanning || !current(s)) return;
    if (!s.catalog) {
      s.message = 'Wait for the curriculum catalog to finish loading before scanning folders.';
      draw(s);
      return;
    }
    const groups = groupFolderFiles(fileList);
    if (!groups.length) {
      s.message = 'No pack.json files found in the selected folder.';
      draw(s);
      return;
    }
    s.items=[];
    s.scanning = true;
    s.message = `Scanning ${groups.length} package folder${groups.length > 1 ? 's' : ''} and checking live status…`;
    draw(s);
    try {
      await refreshCatalog(s);
      const liveMap = await fetchLivePublishedMap(s.catalog);
      if (!current(s)) return;
      const items = [];
      for (const group of groups) {
        if (!current(s)) return;
        const item = await inspectCandidate(group, s.catalog, liveMap);
        if(!current(s))return;
        if(!item.errors.length && item.scannedEntryId && !item.liveInfo &&
            destinationFolders(s.catalog,{placementId:item.placementId},item.scannedEntryId).some(f=>f.row.status==='draft')){
          try{
            const status=await rpc(s,'publishStatus',{moduleKey:item.moduleKey,placementId:item.placementId,
              entryId:item.scannedEntryId,bucket:item.bucket});
            if(!Number.isSafeInteger(status.revision)||status.revision<0)throw Error('Invalid publication status');
            if(status.revision || status.activeDraftId){
              item.liveInfo={revision:status.revision,versionId:status.activeDraftId||null};
              item.publishedRevision=status.revision;
              item.selected=false;
            }
          }catch(_){
            item.errors.push('Publication status unavailable. Rescan before upload.');
            item.selected=false;
          }
        }
        items.push(item);
      }
      items.sort((a, b) =>
        a.moduleLabel.localeCompare(b.moduleLabel)
        || (a.sortOrder - b.sortOrder)
        || a.paperKey.localeCompare(b.paperKey, undefined, { numeric: true })
      );
      const seen = new Map();
      for (const item of items) {
        const destination = JSON.stringify([item.placementId, item.paperKey]);
        const previous = seen.get(destination);
        if (previous) for (const duplicate of [previous, item]) {
          duplicate.errors.push('Duplicate paper destination in this batch.');
          duplicate.selected = false;
        }
        seen.set(destination, item);
      }
      if (items.length === 1 && items[0].errors.length === 0) {
        items[0].selected = true;
      }
      s.items = items;
      s.filterModule = 'all';
      s.filterYear = 'all';
      s.filterStatus = 'all';
      const readyCount = items.filter(it => it.errors.length === 0).length;
      const liveCount = items.filter(it => Boolean(it.liveInfo)).length;
      const preselected = items.filter(it => it.selected && !it.liveInfo).length;
      const outdatedCount = outdatedMetadataItems(items, s.catalog).length;
      s.message = `Scanned ${items.length} paper${items.length !== 1 ? 's' : ''} (${readyCount} ready, ${liveCount} already live, ${preselected} unpublished pre-selected${outdatedCount ? `, ${outdatedCount} need label/order sync` : ''}). Filter by subject or year below.`;
    } catch (error) {
      if (current(s)) s.message = error?.message || 'Failed to scan selected folder.';
    } finally {
      if (current(s)) {
        s.scanning = false;
        draw(s);
      }
    }
  }

  async function loadInitialCatalog(s) {
    s.loadingCatalog = true;
    s.message = 'Loading curriculum catalog…';
    draw(s);
    try {
      await refreshCatalog(s);
      s.message = 'Select a packages folder (e.g. AI exports/v2-studio-packages/ or any single paper folder) to inspect metadata and run a subject-specific or year-specific batch import.';
    } catch (error) {
      if (current(s)) s.message = error?.message || 'Could not load curriculum catalog.';
    } finally {
      if (current(s)) {
        s.loadingCatalog = false;
        draw(s);
      }
    }
  }

  function draw(s) {
    if (!current(s)) return;
    s.host.replaceChildren();
    const wrap = el('section', undefined, 'studio-batch-wrap');

    if (s.message) {
      const msg = el('p', s.message, 'studio-message');
      msg.setAttribute('role', 'status');
      wrap.append(msg);
    }

    // 1. Folder picker & options panel
    const pickPanel = el('section', undefined, 'studio-panel studio-batch-picker');
    const head = el('div', undefined, 'studio-card-head');
    const headText = el('div');
    headText.append(
      el('h3', 'Batch Import V2 Packages'),
      el('p', 'Import an entire subject, a single year across subjects, or any selected subset using the exact Content Studio upload, validation, and publication pipeline.')
    );
    head.append(headText);

    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.multiple = true;
    fileInput.setAttribute('webkitdirectory', '');
    fileInput.setAttribute('directory', '');
    fileInput.className = 'studio-batch-file-input';
    fileInput.setAttribute('aria-label', 'Select V2 packages folder');
    fileInput.addEventListener('change', e => {
      const fl = e.target.files;
      if (fl && fl.length) handleFolderFiles(s, fl);
      e.target.value = '';
    });

    const pickActions = el('div', undefined, 'studio-actions-row');
    pickActions.append(
      btn(s.scanning ? 'Scanning…' : (s.items.length ? 'Choose Another Folder' : 'Select Packages Folder'), () => fileInput.click(), {
        primary: true,
        disabled: s.running || s.scanning || s.loadingCatalog
      }),
      btn('Refresh Catalog', () => loadInitialCatalog(s), {
        disabled: s.running || s.scanning || s.loadingCatalog || navigator.onLine === false
      }),
      fileInput
    );
    head.append(pickActions);
    pickPanel.append(head);

    const syncRow = el('label', undefined, 'studio-batch-checkbox-row');
    const syncChk = document.createElement('input');
    syncChk.type = 'checkbox';
    syncChk.checked = s.syncExistingMeta;
    syncChk.disabled = s.running;
    syncChk.addEventListener('change', () => { s.syncExistingMeta = syncChk.checked; draw(s); });
    syncRow.append(syncChk, el('span', 'Sync paper display labels & sort order on existing slots (uses meta.json or edited values below)'));
    pickPanel.append(syncRow);
    wrap.append(pickPanel);

    if (!s.items.length) {
      s.host.append(wrap);
      return;
    }

    // 2. Subject-specific + Year-specific filter bar & batch actions
    const controlPanel = el('section', undefined, 'studio-panel studio-batch-controls');
    const filters = el('div', undefined, 'studio-batch-filters');

    const modCounts = new Map();
    const yearCounts = new Map();
    for (const it of s.items) {
      const mk = it.moduleKey || 'unknown';
      if (!modCounts.has(mk)) modCounts.set(mk, { key: mk, label: it.moduleLabel, count: 0 });
      modCounts.get(mk).count++;
      const yk = it.paperKey || 'unknown';
      if (!yearCounts.has(yk)) yearCounts.set(yk, { key: yk, sortOrder: defaultSortOrder(yk), count: 0 });
      yearCounts.get(yk).count++;
    }

    const modField = el('div', undefined, 'studio-field');
    const modLbl = el('label', 'Subject / Module');
    modLbl.htmlFor = 'batch-filter-module';
    modField.append(modLbl);
    const modSel = document.createElement('select');
    modSel.id = 'batch-filter-module';
    modSel.name = 'batchFilterModule';
    modSel.className = 'studio-control';
    modSel.setAttribute('aria-label', 'Filter by subject or module');
    modSel.disabled = s.running;
    modSel.append(opt(`All subjects (${s.items.length})`, 'all'));
    for (const m of [...modCounts.values()].sort((a, b) => a.label.localeCompare(b.label))) {
      modSel.append(opt(`${m.label} (${m.count})`, m.key));
    }
    modSel.value = s.filterModule || 'all';
    modSel.addEventListener('change', () => { s.filterModule = modSel.value; draw(s); });
    modField.append(modSel);

    const yearField = el('div', undefined, 'studio-field');
    const yearLbl = el('label', 'Year / Paper Key');
    yearLbl.htmlFor = 'batch-filter-year';
    yearField.append(yearLbl);
    const yearSel = document.createElement('select');
    yearSel.id = 'batch-filter-year';
    yearSel.name = 'batchFilterYear';
    yearSel.className = 'studio-control';
    yearSel.setAttribute('aria-label', 'Filter by year or paper key');
    yearSel.disabled = s.running;
    yearSel.append(opt(`All years (${yearCounts.size})`, 'all'));
    for (const y of [...yearCounts.values()].sort((a, b) => a.sortOrder - b.sortOrder || a.key.localeCompare(b.key))) {
      yearSel.append(opt(`${y.key} (${y.count})`, y.key));
    }
    yearSel.value = s.filterYear || 'all';
    yearSel.addEventListener('change', () => { s.filterYear = yearSel.value; draw(s); });
    yearField.append(yearSel);

    const statusField = el('div', undefined, 'studio-field');
    const statusLbl = el('label', 'Status Filter');
    statusLbl.htmlFor = 'batch-filter-status';
    statusField.append(statusLbl);
    const statusSel = document.createElement('select');
    statusSel.id = 'batch-filter-status';
    statusSel.name = 'batchFilterStatus';
    statusSel.className = 'studio-control';
    statusSel.setAttribute('aria-label', 'Filter by publication status');
    statusSel.disabled = s.running;
    statusSel.append(
      opt('All papers', 'all'),
      opt('Not published yet', 'unpublished'),
      opt('Already published live', 'published'),
      opt('Needs metadata update', 'meta-update'),
      opt('Ready only', 'ready'),
      opt('Has issues', 'issues')
    );
    statusSel.value = s.filterStatus;
    statusSel.addEventListener('change', () => { s.filterStatus = statusSel.value; draw(s); });
    statusField.append(statusSel);

    filters.append(modField, yearField, statusField);
    controlPanel.append(filters);

    const visible = filteredItems(s);
    const selected = selectedReadyItems(s);
    const visibleSelected = visible.filter(it => it.selected && it.errors.length === 0);

    const toolbar = el('div', undefined, 'studio-batch-toolbar');
    const selBtns = el('div', undefined, 'studio-actions-row');
    selBtns.append(
      btn(`Select visible (${visible.filter(it => it.errors.length === 0).length})`, () => {
        for (const it of visible) if (it.errors.length === 0) it.selected = true;
        draw(s);
      }, { disabled: s.running }),
      btn('Select unpublished in view', () => {
        for (const it of s.items) it.selected = false;
        for (const it of visible) if (it.errors.length === 0 && !it.liveInfo) it.selected = true;
        draw(s);
      }, { disabled: s.running }),
      btn('Clear selection', () => {
        for (const it of s.items) it.selected = false;
        draw(s);
      }, { disabled: s.running || selected.length === 0 })
    );

    const runBtns = el('div', undefined, 'studio-actions-row');
    if (s.running) {
      runBtns.append(
        btn(s.stopRequested ? 'Stopping after current…' : 'Stop after current paper', () => {
          s.stopRequested = true;
          draw(s);
        }, { danger: true, disabled: s.stopRequested })
      );
    } else {
      const hasFilter = (s.filterModule && s.filterModule !== 'all') || (s.filterYear && s.filterYear !== 'all') || s.filterStatus !== 'all';
      const scopeItems = hasFilter ? visible : s.items;
      const targetList = hasFilter ? visibleSelected : selected;
      const scopeHint = hasFilter && visibleSelected.length !== selected.length
        ? ` in view`
        : '';
      const metaSyncTargets = outdatedMetadataItems(scopeItems, s.catalog);
      if (metaSyncTargets.length > 0) {
        runBtns.append(
          btn(`Sync Labels & Order (${metaSyncTargets.length}${hasFilter ? ' in view' : ''})`, () => runMetadataSyncOnly(s, metaSyncTargets), {
            primary: true,
            disabled: navigator.onLine === false,
            title: 'Update display labels and sort orders on existing Curriculum slots without re-uploading packs'
          })
        );
      }
      runBtns.append(
        btn(`Upload Private Drafts (${targetList.length}${scopeHint})`, () => runQueue(s, targetList, false, { extraMetaItems: scopeItems }), {
          disabled: !targetList.length || navigator.onLine === false
        }),
        btn(`Upload & Publish Live (${targetList.length}${scopeHint})`, () => runQueue(s, targetList, true, { extraMetaItems: scopeItems }), {
          emerald: true,
          disabled: !targetList.length || navigator.onLine === false
        })
      );
    }
    toolbar.append(selBtns, runBtns);
    controlPanel.append(toolbar);

    if (s.progress && s.progress.total > 0) {
      const progBar = el('div', undefined, 'studio-batch-progress');
      const pct = Math.round((s.progress.done / s.progress.total) * 100);
      const track = el('div', undefined, 'studio-batch-progress-track');
      const fill = el('div', undefined, 'studio-batch-progress-fill');
      fill.style.width = `${pct}%`;
      track.append(fill);
      progBar.append(
        track,
        el('span', `${s.progress.done}/${s.progress.total} (${s.progress.ok} ok${s.progress.failed ? `, ${s.progress.failed} failed` : ''})`, 'studio-batch-progress-meta')
      );
      controlPanel.append(progBar);
    }

    // 3. Editable metadata & pre-flight table
    const tableWrap = el('div', undefined, 'studio-batch-table-wrap');
    const table = el('table', undefined, 'studio-batch-table');
    const thead = el('thead');
    const hrow = el('tr');
    for (const title of ['', 'Module', 'Key', 'Display Label (Editable)', 'Order', 'Content', 'Metadata', 'Status']) {
      hrow.append(el('th', title));
    }
    thead.append(hrow);
    table.append(thead);

    const tbody = el('tbody');
    if (!visible.length) {
      const tr = el('tr');
      const td = el('td', 'No papers match the current subject / year filters.');
      td.colSpan = 8;
      td.className = 'studio-batch-empty-row';
      tr.append(td);
      tbody.append(tr);
    } else {
      for (const item of visible) {
        const tr = el('tr', undefined, item.errors.length ? 'is-invalid' : (item.runState === 'published' || item.runState === 'draft' ? 'is-done' : ''));

        // Checkbox
        const tdChk = el('td');
        const chk = document.createElement('input');
        chk.type = 'checkbox';
        chk.checked = item.selected;
        chk.disabled = s.running || item.errors.length > 0;
        chk.setAttribute('aria-label', `Select ${item.moduleLabel} ${item.paperKey}`);
        chk.addEventListener('change', () => { item.selected = chk.checked; draw(s); });
        tdChk.append(chk);

        // Module
        const tdMod = el('td');
        tdMod.append(el('strong', item.moduleLabel), el('div', item.folderName, 'studio-batch-sub'));

        // Paper key
        const tdKey = el('td');
        tdKey.append(el('code', item.paperKey || '—', 'studio-batch-code'));

        // Editable label
        const tdLabel = el('td');
        const labelInput = document.createElement('input');
        labelInput.type = 'text';
        labelInput.maxLength = 120;
        labelInput.value = item.label;
        labelInput.disabled = s.running;
        labelInput.className = 'studio-batch-input';
        labelInput.setAttribute('aria-label', `Display label for ${item.folderName}`);
        labelInput.addEventListener('input', () => { item.label = labelInput.value; });
        labelInput.addEventListener('change', () => { item.label = labelInput.value.trim() || item.label; draw(s); });
        tdLabel.append(labelInput);

        // Editable sort order
        const tdOrder = el('td');
        const orderInput = document.createElement('input');
        orderInput.type = 'number';
        orderInput.step = '1';
        orderInput.value = String(item.sortOrder);
        orderInput.disabled = s.running;
        orderInput.className = 'studio-batch-order';
        orderInput.setAttribute('aria-label', `Sort order for ${item.folderName}`);
        orderInput.addEventListener('input', () => {
          const raw = orderInput.value.trim();
          const n = Number(raw);
          if (raw !== '' && Number.isInteger(n)) item.sortOrder = n;
        });
        orderInput.addEventListener('change', () => {
          const raw = orderInput.value.trim();
          const n = Number(raw);
          if (raw !== '' && Number.isInteger(n)) item.sortOrder = n;
          else orderInput.value = String(item.sortOrder);
          draw(s);
        });
        tdOrder.append(orderInput);

        // Content stats
        const tdStats = el('td');
        tdStats.append(
          el('div', `${item.questionCount} Qs`),
          el('div', `${item.imageCount} PNG${item.imageCount === 1 ? '' : 's'}`, 'studio-batch-sub')
        );

        // Metadata slot action
        const tdMeta = el('td');
        const metaAct = computeMetaAction(item, s.catalog);
        const metaBadge = el('span', metaAct.label, `studio-batch-pill is-meta-${metaAct.kind}`);
        tdMeta.append(metaBadge);
        if (metaAct.kind === 'update' && metaAct.row) {
          tdMeta.append(el('div', `live: "${metaAct.row.label}" (#${metaAct.row.sort_order})`, 'studio-batch-sub'));
        }
        if (!item.hasMetaFile) {
          tdMeta.append(el('div', 'inferred from pack', 'studio-batch-sub'));
        }

        // Status + Retry
        const tdStatus = el('td');
        if (item.errors.length) {
          tdStatus.append(el('span', 'Blocked', 'studio-batch-pill is-error'));
          tdStatus.append(el('div', item.errors.join(' '), 'studio-batch-err-text'));
        } else if (item.runState === 'running') {
          tdStatus.append(el('span', 'Running', 'studio-batch-pill is-running'));
          tdStatus.append(el('div', item.runMessage, 'studio-batch-sub'));
        } else if (item.runState === 'synced') {
          tdStatus.append(el('span', 'Metadata synced', 'studio-batch-pill is-live'));
          tdStatus.append(el('div', item.runMessage, 'studio-batch-sub'));
        } else if (item.runState === 'published') {
          tdStatus.append(el('span', `Published rev ${item.publishedRevision}`, 'studio-batch-pill is-live'));
          if (item.refreshFailed) tdStatus.append(el('div','Catalog refresh failed. Rescan before continuing.','studio-batch-err-text'));
          if (item.gradingPending) tdStatus.append(el('div', 'Grading setup pending', 'studio-batch-sub'));
        } else if (item.runState === 'draft') {
          tdStatus.append(el('span', 'Draft uploaded', 'studio-batch-pill is-draft'));
          tdStatus.append(el('div', item.runMessage, 'studio-batch-sub'));
        } else if (item.runState === 'error') {
          tdStatus.append(el('span', 'Failed', 'studio-batch-pill is-error'));
          tdStatus.append(el('div', item.runMessage, 'studio-batch-err-text'));
          const retryWrap = el('div', undefined, 'studio-batch-retry-row');
          retryWrap.append(
            btn('Retry Draft', () => runQueue(s, [item], false), { disabled: s.running, className: 'studio-batch-mini-btn' }),
            btn('Retry Publish', () => runQueue(s, [item], true), { emerald: true, disabled: s.running, className: 'studio-batch-mini-btn' })
          );
          tdStatus.append(retryWrap);
        } else if (item.liveInfo) {
          tdStatus.append(el('span', `Live rev ${item.liveInfo.revision}`, 'studio-batch-pill is-live'));
          tdStatus.append(el('div', 'Check to publish new revision', 'studio-batch-sub'));
        } else {
          tdStatus.append(el('span', 'Ready', 'studio-batch-pill is-ready'));
        }

        tr.append(tdChk, tdMod, tdKey, tdLabel, tdOrder, tdStats, tdMeta, tdStatus);
        tbody.append(tr);
      }
    }

    table.append(tbody);
    tableWrap.append(table);
    controlPanel.append(tableWrap);
    wrap.append(controlPanel);
    s.host.append(wrap);
  }

  function open({ host, catalog = null, onCatalogUpdated = null }) {
    close();
    if (!allowed() || !host) return;
    active = {
      host,
      owner: getUserId(),
      generation: generation(),
      catalog,
      onCatalogUpdated: typeof onCatalogUpdated === 'function' ? onCatalogUpdated : null,
      loadingCatalog: false,
      scanning: false,
      running: false,
      stopRequested: false,
      controller: null,
      syncExistingMeta: true,
      filterModule: 'all',
      filterYear: 'all',
      filterStatus: 'all',
      items: [],
      progress: null,
      message: catalog
        ? 'Select a packages folder (e.g. AI exports/v2-studio-packages/ or any single paper folder) to inspect metadata and run a subject-specific or year-specific batch import.'
        : ''
    };
    draw(active);
    if (!catalog) loadInitialCatalog(active);
  }

  function close() {
    if (!active) return;
    active.stopRequested = true;
    active.controller?.abort();
    active.host.replaceChildren();
    active = null;
  }

  function isBusy() {
    return Boolean(active && (active.running || active.scanning));
  }

  function canLeave() {
    if (!active) return true;
    if (isBusy()) return window.confirm('A batch import is still running. Stop and leave?');
    return true;
  }

  window.MoraContentBatchImport = Object.freeze({
    open,
    close,
    isBusy,
    canLeave,
    _test: Object.freeze({
      groupFolderFiles,
      readPngDimensions,
      defaultSortOrder,
      defaultPaperLabel,
      buildManifestAndCompanions,
      computeMetaAction,
      outdatedMetadataItems
    })
  });

  window.addEventListener('mora-auth-ready', () => { if (active && !current(active)) close(); });
})();
