import { createVerifyUomHandler } from './core.mjs';
import { parseMailerUrls } from '../send-email/core.mjs';
import { configuredDeliveryOrigins } from '../content-delivery/core.mjs';

const env = name => Deno.env.get(name) || '';
const base = env('SUPABASE_URL');
const serviceKey = env('SUPABASE_SERVICE_ROLE_KEY');
const anonKey = env('SUPABASE_ANON_KEY');
const rawUrls = env('MAILER_WEBHOOK_URLS') || env('MAILER_WEBHOOK_URL');

const defaultOrigins = [
  'https://moraquiz.vercel.app',
  'http://localhost:4173',
  'http://127.0.0.1:4173'
];
const origins = [...new Set([
  ...defaultOrigins,
  ...configuredDeliveryOrigins(
    env('UPLOAD_ALLOWED_ORIGINS'),
    env('DELIVERY_ALLOWED_ORIGINS'),
    env('UPLOAD_PREVIEW_ORIGIN'),
    env('UPLOAD_LOCAL_ORIGIN')
  )
])];

async function rpc(name, body) {
  const response = await fetch(`${base}/rest/v1/rpc/${name}`, {
    method: 'POST',
    redirect: 'error',
    signal: AbortSignal.timeout(8000),
    headers: {
      Authorization: `Bearer ${serviceKey}`,
      apikey: serviceKey,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body)
  });
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(data?.message || 'RPC_FAILED');
  }
  return data;
}

Deno.serve(createVerifyUomHandler({
  origins,
  mailerUrls: parseMailerUrls(rawUrls),
  mailerSecret: env('MAILER_WEBHOOK_SECRET'),
  async authenticate(token) {
    const r = await fetch(`${base}/auth/v1/user`, {
      redirect: 'error',
      signal: AbortSignal.timeout(8000),
      headers: { Authorization: token, apikey: anonKey }
    });
    if (!r.ok) throw new Error('SIGN_IN_REQUIRED');
    const user = await r.json();
    if (!user?.id || user.is_anonymous) throw new Error('SIGN_IN_REQUIRED');
    return {
      id: user.id,
      email: user.email || '',
      displayName: user.user_metadata?.display_name || user.user_metadata?.full_name || ''
    };
  },
  createCodeRpc: params => rpc('uom_verification_create_code', params),
  releaseFailedCodeRpc: params => rpc('release_failed_uom_code', params),
  verifyCodeRpc: params => rpc('uom_verification_verify_code', params)
}));
