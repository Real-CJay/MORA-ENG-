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

export function createHandler({ origins, authenticate, manage, setDiagnostics, storage }) {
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
      const input = controlJSON(new TextDecoder('utf-8', { fatal: true }).decode(await boundedBytes(request.body, 262144)));
      if (Object.keys(input).sort().join(',') !== 'action,payload' || !input.payload || typeof input.payload !== 'object') throw new UploadError('INVALID_INPUT');
      if (!['begin', 'reserve', 'status', 'complete', 'validate'].includes(input.action)) throw new UploadError('INVALID_ACTION');
      const rpc = async (action, payload) => {
        const result = await manage(actor, action, payload);
        if (result?.error) throw new UploadError(result.error, result.error === 'UPLOAD_RATE_LIMIT' ? 429 : 409);
        return result;
      };
      let result;
      if (input.action === 'complete') {
        const slot = await rpc('slot', input.payload);
        const bytes = await storage.read(slot);
        if (bytes.length !== slot.bytes || await sha256(bytes) !== slot.sha256) throw new UploadError('UPLOAD_INTEGRITY', 409);
        result = await rpc('stored', { uploadId: slot.uploadId, bytes: bytes.length, sha256: slot.sha256 });
      } else if (input.action === 'validate') {
        const draft = await rpc('status', input.payload);
        const { validateDraft } = await import('./validation.mjs');
        const validationResult = await validateDraft(draft, storage);
        
        // Pass actor, draftId, state, diagnostics to the new setDiagnostics wrapper (must be destructured from the handler args)
        // Wait, the handler args are `origins, authenticate, manage, setDiagnostics, storage`
        result = await setDiagnostics(actor, draft.draftId, validationResult.state, validationResult.diagnostics);
      } else {
        if (input.action === 'reserve') {
          const draft = await rpc('status', { draftId: input.payload.draftId });
          if (draft.state === 'validated') throw new UploadError('UPLOAD_OPERATION_CONFLICT', 409);
        }
        result = await rpc(input.action, input.payload);
        if (input.action === 'reserve' && result.state === 'reserved') result = { ...result, ...await storage.ticket(result) };
      }
      const { objectKey: _privateKey, ...publicResult } = result;
      return reply(publicResult);
    } catch (error) {
      // Never return provider responses, credentials, URLs or raw SQL errors.
      return reply({ error: error instanceof UploadError ? error.message : 'UPLOAD_UNAVAILABLE' }, error instanceof UploadError ? error.status : 503);
    }
  };
}
