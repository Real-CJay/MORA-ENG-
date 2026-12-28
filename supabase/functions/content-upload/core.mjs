// Private transport only. Integrity is not content validation or publication.
export class UploadError extends Error {
  constructor(code, status = 400) { super(code); this.status = status; }
}
export async function boundedBytes(body, max, timeoutMs = 15000) {
  if (!body) throw new UploadError('EMPTY_BODY');
  const reader = body.getReader(), chunks = [];
  let length = 0, timer;
  const deadline = new Promise((_, reject) => {
    timer = setTimeout(() => { reject(new UploadError('READ_TIMEOUT', 408)); void reader.cancel().catch(() => {}); }, timeoutMs);
  });
  try {
    while (true) {
      const { done, value } = await Promise.race([reader.read(), deadline]);
      if (done) break;
      length += value.length;
      if (length > max) throw new UploadError('BODY_TOO_LARGE', 413);
      chunks.push(value);
    }
  } finally { clearTimeout(timer); void reader.cancel().catch(() => {}); reader.releaseLock(); }
  const bytes = new Uint8Array(length);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
  return bytes;
}
export async function sha256(bytes) {
  return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes)), n => n.toString(16).padStart(2, '0')).join('');
}
// This control API has a deliberately flat scalar payload. Parsing token by
// token rejects duplicate keys instead of JSON.parse silently taking the last.
export function controlJSON(text) {
  const tokens = text.match(/"(?:[^"\\\u0000-\u001f]|\\(?:["\\/bfnrt]|u[0-9a-fA-F]{4}))*"|-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?|true|false|null|[{}:,]|\s+/g);
  if (!tokens || tokens.join('') !== text) throw new UploadError('INVALID_JSON');
  const t = tokens.filter(x => !/^\s+$/.test(x)); let i = 0;
  function object(depth) {
    if (depth > 1 || t[i++] !== '{') throw new UploadError('INVALID_JSON');
    const result = Object.create(null);
    if (t[i] === '}') { i++; return result; }
    while (i < t.length) {
      const token = t[i++];
      if (!token?.startsWith('"')) throw new UploadError('INVALID_JSON');
      const key = JSON.parse(token);
      if (Object.hasOwn(result, key) || t[i++] !== ':') throw new UploadError('INVALID_JSON');
      if (t[i] === '{') result[key] = object(depth + 1);
      else {
        if (!t[i] || '{}:,'.includes(t[i])) throw new UploadError('INVALID_JSON');
        result[key] = JSON.parse(t[i++]);
      }
      if (t[i] === '}') { i++; return result; }
      if (t[i++] !== ',') throw new UploadError('INVALID_JSON');
    }
    throw new UploadError('INVALID_JSON');
  }
  const result = object(0);
  if (i !== t.length) throw new UploadError('INVALID_JSON');
  return result;
}

export function configuredUploadOrigins(primary, preview, local) {
  const origins = (primary || '').split(',').map(x => x.trim()).filter(exact => {
    try { const u = new URL(exact); return u.origin === exact && (u.protocol === 'https:' ||
      u.protocol === 'http:' && ['localhost','127.0.0.1','[::1]'].includes(u.hostname)); }
    catch { return false; }
  });
  for (const exact of (preview || '').split(',').map(x => x.trim()).filter(Boolean).slice(0, 4)) {
    try {
      const url = new URL(exact);
      if (url.protocol === 'https:' && url.origin === exact) origins.push(exact);
    } catch { /* Invalid optional preview origin stays denied. */ }
  }
  try {
    const url = new URL(local);
    if (url.protocol === 'http:' && url.hostname === 'localhost' && url.origin === local) origins.push(local);
  } catch { /* Invalid optional local origin stays denied. */ }
  return [...new Set(origins)];
}

export function createHandler({ origins, authenticate, manage, freeze, setDiagnostics, listDrafts, lifecycle, deleteEntry, cleanupEntry, publicationStatus, scopeStatus, publish, storage, inventory, validateImage, allowV2Publication = false, registerGrading = null }) {
  return async request => {
    const origin = request.headers.get('origin');
    const headers = { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'Vary': 'Origin' };
    if (origin && origins.includes(origin)) headers['Access-Control-Allow-Origin'] = origin;
    const reply = (data, status = 200) => new Response(JSON.stringify(data), { status, headers });
    try {
      if (origin && !origins.includes(origin)) throw new UploadError('ORIGIN_DENIED', 403);
      if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: {
        ...headers, 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'authorization,apikey,content-type,x-client-info'
      }});
      if (request.method !== 'POST') throw new UploadError('METHOD_NOT_ALLOWED', 405);
      if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') throw new UploadError('JSON_REQUIRED', 415);
      const token = request.headers.get('authorization');
      if (!/^Bearer [^\s]+$/.test(token || '')) throw new UploadError('SIGN_IN_REQUIRED', 401);
      const actor = await authenticate(token);
      const ensureAccess = async () => {
        if (await authenticate(token) !== actor) throw new UploadError('SIGN_IN_REQUIRED', 401);
      };
      const privileged = async (operation, ...args) => { await ensureAccess(); return operation(...args); };
      // Storage/validation can be slow. Recheck the exact original bearer on
      // both sides, before releasing bytes/tickets or continuing a mutation.
      const checkedStorage = Object.create(storage || null);
      for (const name of ['read','exists','ticket','remove']) if (typeof storage?.[name] === 'function') {
        checkedStorage[name] = async (...args) => {
          await ensureAccess(); const value = await storage[name](...args); await ensureAccess(); return value;
        };
      }
      // Acknowledge only successful deletes. Replayed deletes treat R2 404 as success.
    const drainCleanup = async () => {
      if (!cleanupEntry) return false;
      let slots = await privileged(cleanupEntry, actor, []);
      for (let batch = 0; slots.length && batch < 12; batch++) {
        const settled = await Promise.allSettled(slots.map(slot =>
          checkedStorage.remove({objectKey:'drafts/' + slot.draftId + '/' + slot.uploadId})));
        const removed = slots.filter((_,i)=>settled[i].status === 'fulfilled').map(slot=>slot.uploadId);
        if (!removed.length) return true;
        slots = await privileged(cleanupEntry, actor, removed);
        if (settled.some(x=>x.status === 'rejected')) return true;
      }
      return slots.length > 0;
    };
    const input = controlJSON(new TextDecoder('utf-8', { fatal: true }).decode(await boundedBytes(request.body, 262144)));
      if (Object.keys(input).sort().join(',') !== 'action,payload' || !input.payload || typeof input.payload !== 'object') throw new UploadError('INVALID_INPUT');
      if (!['begin', 'reserve', 'status', 'complete', 'validate', 'preview', 'listDrafts', 'hideDraft', 'restoreDraft', 'deleteDraft', 'deleteEntry', 'publishStatus', 'publish'].includes(input.action)) throw new UploadError('INVALID_ACTION');
      const rpc = async (action, payload) => {
        const result = await privileged(manage, actor, action, payload);
        if (result?.error) throw new UploadError(result.error, result.error === 'UPLOAD_RATE_LIMIT' ? 429 : 409);
        return result;
      };
      let result;
      if (input.action === 'complete') {
        const slot = await rpc('slot', input.payload);
        const bytes = await checkedStorage.read(slot);
        if (bytes.length !== slot.bytes || await sha256(bytes) !== slot.sha256) throw new UploadError('UPLOAD_INTEGRITY', 409);
        result = await rpc('stored', { uploadId: slot.uploadId, bytes: bytes.length, sha256: slot.sha256 });
      } else if (input.action === 'preview') {
        const slot = await rpc('slot', input.payload);
        const draft = await rpc('status', { draftId: slot.draftId });
        if (draft.state !== 'validated') throw new UploadError('UPLOAD_NOT_VALIDATED', 409);
        const bytes = await checkedStorage.read(slot);
        if (bytes.length !== slot.bytes || await sha256(bytes) !== slot.sha256) throw new UploadError('UPLOAD_INTEGRITY', 409);
        await rpc('slot', input.payload); // Recheck access after slow storage read.
        await ensureAccess();
        return new Response(bytes, { headers: { ...headers, 'Content-Type': slot.mime, 'X-Content-Type-Options': 'nosniff' } });
      } else if (input.action === 'validate') {
        if (Object.keys(input.payload).join(',') !== 'draftId') throw new UploadError('INVALID_INPUT');
        await rpc('status', {draftId:input.payload.draftId});
        const draft = await privileged(freeze, actor, input.payload.draftId);
        if (draft.error) throw new UploadError(draft.error, 429);
        const { validateDraft } = await import('./validation.mjs');
        const v = await validateDraft(draft, checkedStorage, { inventory, validateImage });
        result = await privileged(setDiagnostics, actor, draft.draftId, draft.validationToken, v.state, v.manifestHash, v.diagnostics);
      } else if (['hideDraft','restoreDraft','deleteDraft'].includes(input.action)) {
        if (Object.keys(input.payload).join(',') !== 'draftId' || typeof input.payload.draftId !== 'string') throw new UploadError('INVALID_INPUT');
        if (!lifecycle) throw new UploadError('UPLOAD_MANAGEMENT_UNAVAILABLE',503);
        if (input.action !== 'deleteDraft') {
          result = await privileged(lifecycle, actor,input.action === 'hideDraft' ? 'hide' : 'restore',input.payload.draftId);
        } else {
          const removal = await privileged(lifecycle, actor,'startDelete',input.payload.draftId);
          if (removal.deleted) result = { draftId: removal.draftId, deleted: true };
          else if (!removal.ready) result = { draftId: removal.draftId, deleted: false, deleteAfter: removal.deleteAfter };
          else {
            // Keys originate in the owner-checked database operation, never input.
            // Remove at most four objects at once; a failed batch keeps its tombstone.
            for (let i=0;i<removal.uploads.length;i+=4) await Promise.all(removal.uploads.slice(i,i+4).map(slot=>
              checkedStorage.remove({objectKey:`drafts/${removal.draftId}/${slot.uploadId}`})));
            result = await privileged(lifecycle, actor,'finishDelete',removal.draftId);
          }
        }
      } else if (input.action === 'deleteEntry') {
        if (Object.keys(input.payload).sort().join(',') !== 'entity,force,id,revision'
          || !['papers', 'units'].includes(input.payload.entity)
          || typeof input.payload.id !== 'string' || !/^[a-z][a-z0-9_-]{0,63}$/.test(input.payload.id)
          || !Number.isSafeInteger(input.payload.revision) || input.payload.revision < 1
          || typeof input.payload.force !== 'boolean') {
          throw new UploadError('INVALID_INPUT');
        }
        if (!deleteEntry) throw new UploadError('UPLOAD_MANAGEMENT_UNAVAILABLE', 503);
        const { entity, id, revision, force } = input.payload;
        if (!cleanupEntry) throw new UploadError('UPLOAD_MANAGEMENT_UNAVAILABLE', 503);
      result = await privileged(deleteEntry, actor, entity, id, revision, force);
      if (result.deleted) result.cleanupPending = await drainCleanup().catch(()=>true);
    } else if (input.action === 'listDrafts') {
        if (Object.keys(input.payload).length !== 0) throw new UploadError('INVALID_INPUT');
        result = await privileged(listDrafts, actor);
      if (cleanupEntry) await drainCleanup().catch(()=>true);
      } else if (input.action === 'publishStatus') {
        if (Object.hasOwn(input.payload,'placementId')) {
          if (Object.keys(input.payload).sort().join(',') !== 'bucket,entryId,moduleKey,placementId' || Object.values(input.payload).some(v=>typeof v!=='string')) throw new UploadError('INVALID_INPUT');
          result = await privileged(scopeStatus, actor,input.payload);
        } else {
          if (Object.keys(input.payload).join(',') !== 'moduleKey' || typeof input.payload.moduleKey !== 'string') throw new UploadError('INVALID_INPUT');
          result = await privileged(publicationStatus, actor, input.payload.moduleKey);
        }
      } else if (input.action === 'publish') {
        const batch = Object.hasOwn(input.payload, 'catalogRevision');
        if (Object.keys(input.payload).sort().join(',') !== (batch ? 'catalogRevision,draftId,expectedRevision,operationId' : 'draftId,expectedRevision,operationId')
          || (batch && (!Number.isSafeInteger(input.payload.catalogRevision) || input.payload.catalogRevision < 1))
          || typeof input.payload.draftId !== 'string' || typeof input.payload.operationId !== 'string'
          || !Number.isSafeInteger(input.payload.expectedRevision) || input.payload.expectedRevision < 0) throw new UploadError('INVALID_INPUT');
        const draft = await rpc('status', { draftId: input.payload.draftId });
        if (draft.state !== 'validated') throw new UploadError('PUBLICATION_NOT_VALIDATED', 409);
        for (let i = 0; i < draft.uploads.length; i += 8) {
          await Promise.all(draft.uploads.slice(i, i + 8).map(slot => checkedStorage.exists({ ...slot, objectKey: `drafts/${draft.draftId}/${slot.uploadId}` })));
        }
        // Never rely on an older, more permissive validation receipt at release.
        const { validateDraft } = await import('./validation.mjs');
        const checked = await validateDraft(draft, checkedStorage, { inventory, validateImage });
        if (checked.state !== 'validated') throw new UploadError('PUBLICATION_NOT_VALIDATED',409);
        if (!checked.diagnostics.publicationEligible) throw new UploadError('PUBLICATION_PREVIEW_ONLY',409);
        if (checked.diagnostics.contentFormat === 'v2' && !allowV2Publication) throw new UploadError('V2_PUBLICATION_DISABLED',409);
        result = await privileged(publish, actor, input.payload.operationId, input.payload.draftId, input.payload.expectedRevision, input.payload.catalogRevision);
        if(registerGrading){
          // Publication has committed. A grading failure must not claim it was
          // rolled back. Retrying the same publication also retries key setup.
          try{await registerGrading(draft,checked);result={...result,gradingStatus:'ready'};}
          catch{result={...result,gradingStatus:'pending'};}
        }
      } else {
        result = await rpc(input.action, input.payload);
        if (input.action === 'reserve' && result.state === 'reserved') result = { ...result, ...await checkedStorage.ticket(result) };
      }
      // A committed publication still returns its idempotent receipt. Revocation
      // cannot undo that commit; private read responses must pass a fresh check.
      if (input.action !== 'publish') await ensureAccess();
      const { objectKey: _privateKey, ...publicResult } = result;
      return reply(publicResult);
    } catch (error) {
      // Never return provider responses, credentials, URLs or raw SQL errors.
      return reply({ error: error instanceof UploadError ? error.message : 'UPLOAD_UNAVAILABLE' }, error instanceof UploadError ? error.status : 503);
    }
  };
}
