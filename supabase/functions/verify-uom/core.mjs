// Pure ESM UoM student verification core (runs in Deno and Node 20+).
// Reuses the multi-Gmail Apps Script failover from ../send-email/core.mjs.

import { deliverWithFailover, escapeHtml } from '../send-email/core.mjs';

const UOM_EMAIL_RE = /^[a-z0-9._%+-]+@uom\.lk$/i;
const CODE_RE = /^\d{6}$/;
const CODE_TTL_MS = 15 * 60 * 1000;
const VERIFY_DELIVERY_TIMEOUT_MS = 14000;

export function generateSixDigitCode(randomBytes = n => crypto.getRandomValues(new Uint8Array(n))) {
  // Rejection sampling to avoid modulo bias
  while (true) {
    const bytes = randomBytes(4);
    const num = ((bytes[0] << 24) | (bytes[1] << 16) | (bytes[2] << 8) | bytes[3]) >>> 0;
    if (num < 4_294_000_000) {
      return String(num % 1_000_000).padStart(6, '0');
    }
  }
}

export async function hashVerificationCode(userId, uomEmail, code, pepper = '') {
  const input = `${String(pepper)}:${String(userId)}:${String(uomEmail).trim().toLowerCase()}:${String(code).trim()}`;
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(input));
  return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('');
}

export function buildVerificationCodeEmail(uomEmail, code, displayName = '') {
  const greeting = displayName ? `Hi ${displayName},` : 'Hi there,';
  const safeGreeting = escapeHtml(greeting);
  const safeCode = escapeHtml(code);
  const subject = `${code} is your Mora Quiz verification code`;
  const text = [
    greeting,
    '',
    'Use this 6-digit code to verify your University of Moratuwa (@uom.lk) student email on Mora Quiz:',
    '',
    `Verification code: ${code}`,
    '',
    'This code expires in 15 minutes. If you did not request this, you can safely ignore this email.'
  ].join('\n');

  const html = `<!doctype html>
<html>
<body style="margin:0;padding:24px;background:#F6F8F7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#140404;">
  <div style="max-width:520px;margin:0 auto;background:#FFFFFF;border-radius:20px;border:1px solid #E5E7EB;overflow:hidden;">
    <div style="height:5px;background:#2ac852;"></div>
    <div style="padding:28px 28px 24px;">
      <div style="font-size:13px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#009B2B;margin-bottom:10px;">Mora Quiz · UoM Engineering</div>
      <h1 style="margin:0 0 12px;font-size:22px;line-height:1.25;color:#140404;">Verify your @uom.lk email</h1>
      <p style="margin:0 0 12px;font-size:14px;line-height:1.6;color:#333;">${safeGreeting}</p>
      <p style="margin:0 0 20px;font-size:14px;line-height:1.6;color:#333;">Enter this 6-digit code in Mora Quiz to confirm you are a University of Moratuwa student and unlock your account:</p>
      <div style="display:inline-block;padding:14px 24px;border-radius:14px;background:#F6F8F7;border:1.5px solid #2ac852;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:28px;font-weight:800;letter-spacing:6px;color:#140404;">${safeCode}</div>
      <p style="margin:20px 0 0;font-size:12px;line-height:1.5;color:#666;">This code expires in 15 minutes. If you did not request it, you can safely ignore this email.</p>
    </div>
  </div>
</body>
</html>`;

  return { to: uomEmail, subject, text, html };
}

const ERROR_MESSAGES = {
  SIGN_IN_REQUIRED: { status: 401, message: 'Please sign in first.' },
  INVALID_UOM_EMAIL: { status: 400, message: 'Enter a valid @uom.lk university email (e.g. name.25@uom.lk).' },
  UOM_EMAIL_ALREADY_USED: { status: 409, message: 'This @uom.lk email is already linked to another Mora Quiz account.' },
  COOLDOWN_ACTIVE: { status: 429, message: 'Please wait a moment before requesting another code.' },
  RATE_LIMITED: { status: 429, message: 'Too many verification code requests. Try again in an hour.' },
  CODE_NOT_FOUND: { status: 400, message: 'Request a new verification code first.' },
  CODE_EXPIRED: { status: 400, message: 'That code has expired. Request a new code.' },
  TOO_MANY_ATTEMPTS: { status: 429, message: 'Too many incorrect attempts. Request a new code.' },
  INVALID_CODE: { status: 400, message: 'Incorrect code. Check your @uom.lk inbox and try again.' }
};

export function createVerifyUomHandler({
  origins,
  authenticate,
  createCodeRpc,
  releaseFailedCodeRpc,
  verifyCodeRpc,
  mailerUrls,
  mailerSecret,
  fetchFn = fetch,
  codeGenerator = generateSixDigitCode,
  now = () => Date.now()
}) {
  return async function handleVerifyUom(request) {
    const origin = request.headers.get('Origin') || '';
    const allowedOrigin = origins.includes(origin);
    const headers = {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'Vary': 'Origin',
      ...(allowedOrigin ? { 'Access-Control-Allow-Origin': origin } : {}),
      'Access-Control-Allow-Headers': 'authorization,apikey,content-type,x-client-info',
      'Access-Control-Allow-Methods': 'POST,OPTIONS'
    };
    const reply = (body, status = 200) => new Response(JSON.stringify(body), { status, headers });

    if (origin && !allowedOrigin) {
      return reply({ ok: false, code: 'ORIGIN_DENIED', message: 'Origin not allowed.' }, 403);
    }
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers });
    }
    if (request.method !== 'POST') {
      return reply({ ok: false, code: 'METHOD_NOT_ALLOWED', message: 'Method not allowed.' }, 405);
    }

    const token = request.headers.get('Authorization') || '';
    if (!token.startsWith('Bearer ')) {
      return reply({ ok: false, code: 'SIGN_IN_REQUIRED', message: 'Please sign in first.' }, 401);
    }

    let user;
    try {
      user = await authenticate(token);
    } catch {
      return reply({ ok: false, code: 'SIGN_IN_REQUIRED', message: 'Please sign in again.' }, 401);
    }
    if (!user?.id) {
      return reply({ ok: false, code: 'SIGN_IN_REQUIRED', message: 'Please sign in again.' }, 401);
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return reply({ ok: false, code: 'INVALID_JSON', message: 'Invalid request body.' }, 400);
    }

    const action = String(body?.action || '').trim();
    const uomEmail = String(body?.uomEmail || '').trim().toLowerCase();

    if (!UOM_EMAIL_RE.test(uomEmail)) {
      return reply({
        ok: false,
        code: 'INVALID_UOM_EMAIL',
        message: ERROR_MESSAGES.INVALID_UOM_EMAIL.message
      }, 400);
    }

    if (action === 'send') {
      if (!Array.isArray(mailerUrls) || mailerUrls.length === 0 || !mailerSecret) {
        return reply({
          ok: false,
          code: 'MAILER_UNAVAILABLE',
          message: 'Email delivery is temporarily unavailable. Please try again shortly.'
        }, 500);
      }

      const code = codeGenerator();
      const codeHash = await hashVerificationCode(user.id, uomEmail, code, mailerSecret);
      const expiresAt = new Date(now() + CODE_TTL_MS).toISOString();

      const stored = await createCodeRpc({
        p_user_id: user.id,
        p_uom_email: uomEmail,
        p_code_hash: codeHash,
        p_expires_at: expiresAt
      });

      if (!stored?.ok) {
        const mapped = ERROR_MESSAGES[stored?.code] || { status: 400, message: 'Could not start verification. Please try again.' };
        return reply({
          ok: false,
          code: stored?.code || 'VERIFY_FAILED',
          message: mapped.message,
          ...(stored?.retryAfter ? { retryAfter: stored.retryAfter } : {})
        }, mapped.status);
      }

      const message = buildVerificationCodeEmail(uomEmail, code, user.displayName || '');
      const delivered = await deliverWithFailover(
        message,
        mailerUrls,
        mailerSecret,
        fetchFn,
        Date.now() + VERIFY_DELIVERY_TIMEOUT_MS,
        codeHash
      );
      if (!delivered.ok) {
        let retryAfter = 45;
        try {
          if (releaseFailedCodeRpc) {
            await releaseFailedCodeRpc({p_user_id:user.id, p_code_hash:codeHash});
            retryAfter = 10;
          }
        } catch { /* Preserve the original cooldown when release is unavailable. */ }
        return reply({
          ok: false,
          code: 'MAILER_UNAVAILABLE', retryAfter,
          message: 'Could not send verification email right now. Please try again shortly.'
        }, 500);
      }

      return reply({ ok: true, uomEmail, cooldown: 45 }, 200);
    }

    if (action === 'verify') {
      const code = String(body?.code || '').trim();
      if (!CODE_RE.test(code)) {
        return reply({
          ok: false,
          code: 'INVALID_CODE',
          message: 'Enter the 6-digit code sent to your @uom.lk inbox.'
        }, 400);
      }

      const rawBatch = Number(body?.batch);
      const batch = Number.isInteger(rawBatch) && rawBatch >= 21 && rawBatch <= 25 ? rawBatch : null;
      const codeHash = await hashVerificationCode(user.id, uomEmail, code, mailerSecret || '');

      const verified = await verifyCodeRpc({
        p_user_id: user.id,
        p_uom_email: uomEmail,
        p_code_hash: codeHash,
        p_batch: batch
      });

      if (!verified?.ok) {
        const mapped = ERROR_MESSAGES[verified?.code] || { status: 400, message: 'Could not verify code. Please try again.' };
        return reply({
          ok: false,
          code: verified?.code || 'VERIFY_FAILED',
          message: mapped.message
        }, mapped.status);
      }

      return reply({
        ok: true,
        verified: true,
        uomEmail: verified.uomEmail || uomEmail,
        batch: verified.batch ?? batch
      }, 200);
    }

    return reply({ ok: false, code: 'INVALID_ACTION', message: 'Unsupported action.' }, 400);
  };
}
