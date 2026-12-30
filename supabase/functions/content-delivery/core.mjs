// Delivery and upload share the explicitly configured local/preview origins.
// Keep delivery-specific production origins additive, without host wildcards.
export function configuredDeliveryOrigins(upload, delivery, preview, local) {
  // Remain independent of the private upload validator and its image decoders.
  const origins = [upload, delivery].filter(Boolean).join(',').split(',').map(x => x.trim()).filter(exact => {
    try { const u = new URL(exact); return u.origin === exact && (u.protocol === 'https:' ||
      u.protocol === 'http:' && ['localhost','127.0.0.1','[::1]'].includes(u.hostname)); }
    catch { return false; }
  });
  for (const exact of (preview || '').split(',').map(x => x.trim()).filter(Boolean).slice(0, 4)) {
    try { const u = new URL(exact); if (u.protocol === 'https:' && u.origin === exact) origins.push(exact); }
    catch { /* Invalid optional preview origin stays denied. */ }
  }
  try { const u = new URL(local); if (u.protocol === 'http:' && u.hostname === 'localhost' && u.origin === local) origins.push(local); }
  catch { /* Invalid optional local origin stays denied. */ }
  return [...new Set(origins)];
}

export class DeliveryError extends Error {
  constructor(code, status = 400) { super(code); this.status = status; }
}

export function createHandler({ origins, resolve, storage }) {
  return async function handler(req) {
    const origin = req.headers.get('Origin') || '';
    const isAllowed = origins.includes(origin);
    const corsHeaders = {
      'Vary': 'Origin',
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'no-store',
      ...(isAllowed && origin ? { 'Access-Control-Allow-Origin': origin } : {}),
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
      'Access-Control-Max-Age': '86400',
    };

    if (req.method === 'OPTIONS') return new Response('ok', { status: isAllowed ? 200 : 403, headers: corsHeaders });

    try {
      if (!isAllowed && origin) throw new DeliveryError('DELIVERY_ORIGIN_DENIED', 403);
      if (req.method !== 'GET') throw new DeliveryError('Method Not Allowed', 405);

      const url = new URL(req.url);
      if (url.search.length > 1024) throw new DeliveryError('DELIVERY_INVALID_INPUT', 400);
      const action = url.searchParams.get('action');
      const placementId = url.searchParams.get('placementId');
      const bucket = url.searchParams.get('bucket');
      const entryId = url.searchParams.get('entryId');
      const versionId = url.searchParams.get('versionId');
      const itemId = url.searchParams.get('itemId');

      const id = /^[A-Za-z0-9_-]{1,120}$/;
      const isListAll = action === 'listAll';
      if (!['list', 'listAll', 'head', 'version', 'manifest', 'pack', 'asset'].includes(action)
          || !id.test(placementId || '')
          || (isListAll && (bucket !== null || entryId !== null || versionId !== null || itemId !== null))
          || (!isListAll && !['pastUnit', 'pastPaper', 'targetNormal', 'targetHard'].includes(bucket))
          || (!isListAll && action !== 'list' && !id.test(entryId || ''))
          || (['version', 'manifest', 'pack', 'asset'].includes(action) && !/^[a-f0-9-]{36}$/i.test(versionId || ''))
          || (['pack', 'asset'].includes(action) && !id.test(itemId || ''))) {
        throw new DeliveryError('DELIVERY_INVALID_INPUT', 400);
      }

      const data = await resolve(placementId, isListAll ? null : bucket, entryId, action, versionId, itemId);

      if (action === 'head' || action === 'list' || isListAll || action === 'version') {
        return new Response(JSON.stringify(data), {
          headers: {
            ...corsHeaders,
            'Content-Type': 'application/json',
            'Cache-Control': action === 'version' ? 'no-store' : 'public, max-age=60, stale-while-revalidate=300'
          }
        });
      }

      const maxBytes = action === 'manifest' ? 262144 : 2097152;
      const expectedMime = action === 'asset'
        ? ['image/png', 'image/jpeg', 'image/webp'] : ['application/json'];
      if (!Number.isSafeInteger(data?.bytes) || data.bytes < 1 || data.bytes > maxBytes
          || !expectedMime.includes(data.mime) || !/^[a-f0-9]{64}$/.test(data.sha256 || '')) {
        throw new DeliveryError('DELIVERY_INVALID_OBJECT', 502);
      }
      const bytes = await storage.read({ objectKey: data.objectKey, mime: data.mime, bytes: data.bytes, sha256: data.sha256 });
      return new Response(bytes, {
        headers: {
          ...corsHeaders,
          'Content-Type': data.mime,
          'Content-Length': String(data.bytes),
          'ETag': `"${data.sha256}"`,
          'Cache-Control': 'public, max-age=31536000, immutable'
        }
      });

    } catch (err) {
      const status = err.status || 500;
      const error = err instanceof DeliveryError ? err.message : 'DELIVERY_UNAVAILABLE';
      return new Response(JSON.stringify({ error }), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }
  };
}
