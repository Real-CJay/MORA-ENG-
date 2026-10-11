import { AwsClient } from 'aws4fetch';
import { createHandler, configuredDeliveryOrigins, DeliveryError } from './core.mjs';
import { createStorage } from '../content-upload/r2.mjs';

const env = name => Deno.env.get(name);
const base = env('SUPABASE_URL');

async function jsonFetch(path, options) {
  const response = await fetch(base + path, { ...options, signal: AbortSignal.timeout(8000), redirect: 'error' });
  const data = await response.json();
  return { response, data };
}

const handler = createHandler({
  origins: configuredDeliveryOrigins(env('UPLOAD_ALLOWED_ORIGINS'), env('DELIVERY_ALLOWED_ORIGINS'),
    env('UPLOAD_PREVIEW_ORIGIN'), env('UPLOAD_LOCAL_ORIGIN')),
  resolve: async (placementId, bucket, entryId, action, versionId, itemId) => {
    const key = env('SUPABASE_SERVICE_ROLE_KEY');
    const { response, data } = await jsonFetch('/rest/v1/rpc/content_delivery_resolve', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, apikey: key, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        p_placement_id: placementId,
        p_bucket: bucket,
        p_entry_id: entryId,
        p_action: action,
        p_version_id: versionId,
        p_item_id: itemId
      })
    });

    if (!response.ok) {
      const msg = typeof data?.message === 'string' ? data.message : '';
      const code = /^DELIVERY_[A-Z_]+$/.test(msg) ? msg : 'DELIVERY_UNAVAILABLE';
      const status = code === 'DELIVERY_NOT_FOUND' ? 404
        : (code === 'DELIVERY_UNAUTHORIZED_VERSION' ? 403
          : (code === 'DELIVERY_UNAVAILABLE' ? 503 : 400));
      throw new DeliveryError(code, status);
    }
    return data;
  },
  storage: createStorage({ AwsClient, account: env('R2_ACCOUNT_ID'), bucket: env('R2_PRIVATE_BUCKET'), accessKeyId: env('R2_ACCESS_KEY_ID'), secretAccessKey: env('R2_SECRET_ACCESS_KEY') })
});

Deno.serve(handler);
