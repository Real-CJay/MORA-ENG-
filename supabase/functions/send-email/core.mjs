// Pure ESM Send Email Auth Hook core (runs identically in Deno and Node 20+).
// Zero external dependencies: uses Web Crypto API (crypto.subtle) and standard fetch.

const APPS_SCRIPT_PREFIX = 'https://script.google.com/macros/s/';
const DEFAULT_TOLERANCE_SECONDS = 300;
// Leave headroom for webhook validation, cold starts and the response.
const DELIVERY_TIMEOUT_MS = 4600;
const WEBHOOK_DEDUP_TTL_MS = 5 * 60 * 1000;
const WEBHOOK_DEDUP_MAX = 200;

export function parseMailerUrls(raw, { allowAnyHttps = false } = {}) {
  const seen = new Set();
  const out = [];
  for (const part of String(raw || '').split(/[\r\n,]+/)) {
    const trimmed = part.trim();
    if (!trimmed || seen.has(trimmed)) continue;
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol !== 'https:') continue;
      if (!allowAnyHttps && !trimmed.startsWith(APPS_SCRIPT_PREFIX)) continue;
      seen.add(trimmed);
      out.push(trimmed);
    } catch {
      // Skip malformed URLs
    }
  }
  return out;
}

function decodeBase64(b64) {
  const clean = String(b64 || '').replace(/\s+/g, '');
  if (!clean) return new Uint8Array(0);
  const bin = atob(clean);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

function constantTimeEqual(a, b) {
  if (!(a instanceof Uint8Array) || !(b instanceof Uint8Array)) return false;
  if (a.length !== b.length || a.length === 0) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

function getHeader(headers, name) {
  if (!headers) return '';
  if (typeof headers.get === 'function') return headers.get(name) || '';
  const target = name.toLowerCase();
  for (const [k, v] of Object.entries(headers)) {
    if (k.toLowerCase() === target) return String(v ?? '');
  }
  return '';
}

export async function verifyStandardWebhook(rawBody, headers, hookSecret, nowMs = Date.now()) {
  const secretRaw = String(hookSecret || '').trim();
  if (!secretRaw) return { ok: false, reason: 'MISSING_SECRET' };

  const id = getHeader(headers, 'webhook-id').trim();
  const timestamp = getHeader(headers, 'webhook-timestamp').trim();
  const signatureHeader = getHeader(headers, 'webhook-signature').trim();
  if (!id || !timestamp || !signatureHeader) return { ok: false, reason: 'MISSING_HEADERS' };

  if (!/^\d+$/.test(timestamp)) return { ok: false, reason: 'INVALID_TIMESTAMP' };
  const tsSeconds = Number(timestamp);
  const nowSeconds = Math.floor(nowMs / 1000);
  if (!Number.isSafeInteger(tsSeconds) || Math.abs(nowSeconds - tsSeconds) > DEFAULT_TOLERANCE_SECONDS) {
    return { ok: false, reason: 'TIMESTAMP_OUT_OF_RANGE' };
  }

  let keyB64 = secretRaw;
  if (keyB64.startsWith('v1,')) keyB64 = keyB64.slice(3);
  if (keyB64.startsWith('whsec_')) keyB64 = keyB64.slice(6);

  let keyBytes;
  try {
    keyBytes = decodeBase64(keyB64);
  } catch {
    return { ok: false, reason: 'INVALID_SECRET' };
  }
  if (!keyBytes.length) return { ok: false, reason: 'INVALID_SECRET' };

  const cryptoKey = await crypto.subtle.importKey(
    'raw',
    keyBytes,
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const signedPayload = new TextEncoder().encode(`${id}.${timestamp}.${rawBody}`);
  const expectedBytes = new Uint8Array(await crypto.subtle.sign('HMAC', cryptoKey, signedPayload));

  for (const entry of signatureHeader.split(/\s+/)) {
    if (!entry.startsWith('v1,')) continue;
    const candidateB64 = entry.slice(3);
    try {
      const candidateBytes = decodeBase64(candidateB64);
      if (constantTimeEqual(expectedBytes, candidateBytes)) {
        return { ok: true };
      }
    } catch {
      // Ignore malformed candidate signature
    }
  }
  return { ok: false, reason: 'SIGNATURE_MISMATCH' };
}

export function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, ch => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
  ));
}

export function buildVerifyUrl(supabaseUrl, tokenHash, type, redirectTo) {
  const base = String(supabaseUrl || '').replace(/\/+$/, '');
  const params = new URLSearchParams({
    token: String(tokenHash || ''),
    type: String(type || 'signup'),
    redirect_to: String(redirectTo || '')
  });
  return `${base}/auth/v1/verify?${params.toString()}`;
}

function renderEmailHtml({ greeting, title, intro, ctaLabel, actionUrl, otpCode, footer }) {
  const safeGreeting = escapeHtml(greeting);
  const safeTitle = escapeHtml(title);
  const safeIntro = escapeHtml(intro);
  const safeCta = escapeHtml(ctaLabel);
  const safeUrl = escapeHtml(actionUrl);
  const safeFooter = escapeHtml(footer);
  const otpBlock = otpCode
    ? `<p style="margin:20px 0 8px;font-size:13px;color:#555;">Or enter this verification code:</p>
       <div style="display:inline-block;padding:10px 18px;border-radius:12px;background:#F6F8F7;border:1px solid #E5E7EB;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:20px;font-weight:700;letter-spacing:4px;color:#140404;">${escapeHtml(otpCode)}</div>`
    : '';
  const ctaBlock = actionUrl
    ? `<div style="margin:24px 0;">
         <a href="${safeUrl}" style="display:inline-block;padding:12px 26px;border-radius:999px;background:#140404;color:#FFFFFF;text-decoration:none;font-weight:600;font-size:14px;">${safeCta}</a>
       </div>
       <p style="margin:16px 0 0;font-size:12px;color:#666;word-break:break-all;">If the button does not work, copy and paste this link:<br><a href="${safeUrl}" style="color:#009B2B;">${safeUrl}</a></p>`
    : '';

  return `<!doctype html>
<html>
<body style="margin:0;padding:24px;background:#F6F8F7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#140404;">
  <div style="max-width:520px;margin:0 auto;background:#FFFFFF;border-radius:20px;border:1px solid #E5E7EB;overflow:hidden;">
    <div style="height:5px;background:#2ac852;"></div>
    <div style="padding:28px 28px 24px;">
      <div style="font-size:13px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#009B2B;margin-bottom:10px;">Mora Quiz · UoM Engineering</div>
      <h1 style="margin:0 0 12px;font-size:22px;line-height:1.25;color:#140404;">${safeTitle}</h1>
      <p style="margin:0 0 12px;font-size:14px;line-height:1.6;color:#333;">${safeGreeting}</p>
      <p style="margin:0;font-size:14px;line-height:1.6;color:#333;">${safeIntro}</p>
      ${ctaBlock}
      ${otpBlock}
      <hr style="border:none;border-top:1px solid #EFEFEF;margin:24px 0 16px;">
      <p style="margin:0;font-size:12px;line-height:1.5;color:#777;">${safeFooter}</p>
    </div>
  </div>
</body>
</html>`;
}

function buildSingleMessage({ to, greeting, subject, title, intro, ctaLabel, actionUrl, otpCode, footer }) {
  const textParts = [greeting, '', intro];
  if (actionUrl) textParts.push('', `${ctaLabel}: ${actionUrl}`);
  if (otpCode) textParts.push('', `Verification code: ${otpCode}`);
  textParts.push('', footer);
  return {
    to,
    subject,
    text: textParts.join('\n'),
    html: renderEmailHtml({ greeting, title, intro, ctaLabel, actionUrl, otpCode, footer })
  };
}

export function buildAuthEmailMessages(payload, supabaseUrl) {
  const user = payload?.user || {};
  const emailData = payload?.email_data || {};
  const actionType = String(emailData.email_action_type || 'signup').toLowerCase();
  const displayName = String(user.user_metadata?.display_name || '').trim();
  const greeting = displayName ? `Hi ${displayName},` : 'Hi there,';
  const redirectTo = String(emailData.redirect_to || emailData.site_url || 'https://moraquiz.vercel.app/');
  const footer = 'If you did not request this email from Mora Quiz, you can safely ignore it.';

  const makeUrl = (hash, type) => (hash ? buildVerifyUrl(supabaseUrl, hash, type, redirectTo) : '');

  if (actionType === 'email_change') {
    const messages = [];
    if (user.new_email && emailData.token_hash) {
      messages.push(buildSingleMessage({
        to: user.new_email,
        greeting,
        subject: 'Confirm your new Mora Quiz email',
        title: 'Confirm your new email address',
        intro: 'Click below to confirm this as your new Mora Quiz email address.',
        ctaLabel: 'Confirm new email',
        actionUrl: makeUrl(emailData.token_hash, 'email_change'),
        otpCode: emailData.token || '',
        footer
      }));
    }
    if (user.email && emailData.token_hash_new) {
      messages.push(buildSingleMessage({
        to: user.email,
        greeting,
        subject: 'Confirm your Mora Quiz email change',
        title: 'Confirm email change request',
        intro: `A request was made to change your Mora Quiz email to ${user.new_email || 'a new address'}. Click below to confirm.`,
        ctaLabel: 'Confirm email change',
        actionUrl: makeUrl(emailData.token_hash_new, 'email_change'),
        otpCode: emailData.token_new || '',
        footer
      }));
    }
    if (!messages.length && (user.new_email || user.email)) {
      messages.push(buildSingleMessage({
        to: user.new_email || user.email,
        greeting,
        subject: 'Confirm your new Mora Quiz email',
        title: 'Confirm your new email address',
        intro: 'Click below to confirm your email change on Mora Quiz.',
        ctaLabel: 'Confirm email',
        actionUrl: makeUrl(emailData.token_hash || emailData.token_hash_new, 'email_change'),
        otpCode: emailData.token || emailData.token_new || '',
        footer
      }));
    }
    return messages;
  }

  const to = String(user.email || '').trim();
  if (!to) return [];

  const copyByType = {
    signup: {
      subject: 'Verify your Mora Quiz account',
      title: 'Verify your @uom.lk email',
      intro: 'Welcome to Mora Quiz! Confirm your University of Moratuwa email address to activate your account and sync your progress.',
      ctaLabel: 'Verify email'
    },
    recovery: {
      subject: 'Reset your Mora Quiz password',
      title: 'Reset your password',
      intro: 'Click the button below to choose a new password for your Mora Quiz account.',
      ctaLabel: 'Reset password'
    },
    magiclink: {
      subject: 'Your Mora Quiz sign-in link',
      title: 'Sign in to Mora Quiz',
      intro: 'Click the button below to sign in to your Mora Quiz account.',
      ctaLabel: 'Sign in'
    },
    invite: {
      subject: "You're invited to Mora Quiz",
      title: 'Accept your Mora Quiz invite',
      intro: 'Click the button below to finish setting up your Mora Quiz account.',
      ctaLabel: 'Accept invite'
    },
    reauthentication: {
      subject: 'Your Mora Quiz verification code',
      title: 'Confirm your identity',
      intro: 'Use the verification code below to confirm this sensitive change on your Mora Quiz account.',
      ctaLabel: 'Verify'
    }
  };

  const copy = copyByType[actionType] || copyByType.signup;
  return [buildSingleMessage({
    to,
    greeting,
    subject: copy.subject,
    title: copy.title,
    intro: copy.intro,
    ctaLabel: copy.ctaLabel,
    actionUrl: actionType === 'reauthentication' ? '' : makeUrl(emailData.token_hash, actionType),
    otpCode: emailData.token || '',
    footer
  })];
}

export async function deliverWithFailover(
  message,
  mailerUrls,
  mailerSecret,
  fetchFn = fetch,
  deadline = Date.now() + DELIVERY_TIMEOUT_MS,
  idempotencyKey = ''
) {
  let attempts = 0;
  for (const url of mailerUrls) {
    const remaining = deadline - Date.now();
    if (remaining <= 0) break;
    const remainingUrls = mailerUrls.length - attempts;
    const budget = attempts === 0 && remainingUrls > 1
      ? Math.max(1, Math.floor(remaining * 0.75))
      : Math.max(1, Math.floor(remaining / remainingUrls));
    attempts += 1;
    try {
      const response = await fetchFn(url, {
        method: 'POST',
        redirect: 'follow',
        signal: AbortSignal.timeout(budget),
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          secret: mailerSecret,
          to: message.to,
          subject: message.subject,
          text: message.text,
          html: message.html,
          ...(idempotencyKey ? { idempotencyKey } : {})
        })
      });
      if (!response.ok) {
        if(response.status>=500 || response.status===408) return {ok:false,attempts,uncertain:true};
        continue;
      }
      let data = null;
      try {
        data = await response.json();
      } catch {
        return {ok:false,attempts,uncertain:true};
      }
      if (data?.ok !== true && data?.ok !== false) return {ok:false,attempts,uncertain:true};
      if (data && data.ok === true) {
        return { ok: true, attempts };
      }
    } catch {
      // A lost acknowledgement may already have delivered the message.
      // Retry through the original keyed transport, never a second mailbox.
      return {ok:false,attempts,uncertain:true};
    }
  }
  return { ok: false, attempts };
}

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' }
  });
}

export function createSendEmailHandler({
  hookSecret,
  mailerUrls,
  mailerSecret,
  supabaseUrl,
  fetchFn = fetch,
  now = () => Date.now()
}) {
  const processedWebhookIds = new Map();
  const inFlightWebhookIds = new Map();

  function pruneProcessed(currentNow) {
    for (const [id, ts] of processedWebhookIds) {
      if (currentNow - ts > WEBHOOK_DEDUP_TTL_MS) processedWebhookIds.delete(id);
    }
    while (processedWebhookIds.size > WEBHOOK_DEDUP_MAX) {
      const oldest = processedWebhookIds.keys().next().value;
      if (oldest === undefined) break;
      processedWebhookIds.delete(oldest);
    }
  }

  return async function handleSendEmail(request) {
    if (request.method !== 'POST') {
      return jsonResponse({ error: { http_code: 405, message: 'Method not allowed.' } }, 405);
    }

    const currentNow = now();
    const deadline = Date.now() + DELIVERY_TIMEOUT_MS;
    const rawBody = await request.text();
    const verified = await verifyStandardWebhook(rawBody, request.headers, hookSecret, currentNow);
    if (!verified.ok) {
      return jsonResponse({ error: { http_code: 401, message: 'Unauthorized webhook request.' } }, 401);
    }

    const webhookId = getHeader(request.headers, 'webhook-id').trim();
    if (webhookId) {
      pruneProcessed(currentNow);
      const seenAt = processedWebhookIds.get(webhookId);
      if (seenAt !== undefined && currentNow - seenAt <= WEBHOOK_DEDUP_TTL_MS) {
        return jsonResponse({}, 200);
      }
      const existingFlight = inFlightWebhookIds.get(webhookId);
      if (existingFlight) {
        const ok = await existingFlight;
        return ok
          ? jsonResponse({}, 200)
          : jsonResponse({ error: { http_code: 500, message: 'Email delivery is temporarily unavailable. Please try again shortly.' } }, 500);
      }
    }

    let payload;
    try {
      payload = JSON.parse(rawBody);
    } catch {
      return jsonResponse({ error: { http_code: 400, message: 'Invalid JSON payload.' } }, 400);
    }

    if (!Array.isArray(mailerUrls) || mailerUrls.length === 0 || !mailerSecret || !supabaseUrl) {
      return jsonResponse({
        error: { http_code: 500, message: 'Email delivery is temporarily unavailable. Please try again shortly.' }
      }, 500);
    }

    const messages = buildAuthEmailMessages(payload, supabaseUrl);
    if (!messages.length) {
      return jsonResponse({ error: { http_code: 400, message: 'Missing recipient email.' } }, 400);
    }

    const deliveryPromise = (async () => {
      const results = await Promise.all(messages.map((message,index) =>
        deliverWithFailover(message, mailerUrls, mailerSecret, fetchFn, deadline,
          webhookId && messages.length>1 ? webhookId+'-'+index : webhookId)));
      const allOk = !results.some(result => !result.ok);
      if (allOk && webhookId) {
        processedWebhookIds.set(webhookId, now());
      }
      return allOk;
    })();
    if (webhookId) inFlightWebhookIds.set(webhookId, deliveryPromise);

    let allOk = false;
    try {
      allOk = await deliveryPromise;
    } finally {
      if (webhookId) inFlightWebhookIds.delete(webhookId);
    }
    if (!allOk) {
      return jsonResponse({
        error: { http_code: 500, message: 'Email delivery is temporarily unavailable. Please try again shortly.' }
      }, 500);
    }

    return jsonResponse({}, 200);
  };
}
