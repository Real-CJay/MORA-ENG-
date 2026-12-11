const { test } = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { PGlite } = require(process.env.MORA_PGLITE_MODULE || '@electric-sql/pglite');

const ROOT = path.resolve(__dirname, '..');
const read = rel => fs.readFileSync(path.join(ROOT, rel), 'utf8');

function signStandardWebhook(rawBody, { id, timestamp, secret }) {
  let keyB64 = secret;
  if (keyB64.startsWith('v1,')) keyB64 = keyB64.slice(3);
  if (keyB64.startsWith('whsec_')) keyB64 = keyB64.slice(6);
  const key = Buffer.from(keyB64, 'base64');
  const sig = crypto.createHmac('sha256', key).update(`${id}.${timestamp}.${rawBody}`).digest('base64');
  return `v1,${sig}`;
}

test('SQL migration: hook_before_user_created enforces @uom.lk + allowlist, denies anon/auth, and supports Batch 25', async () => {
  const db = new PGlite();
  const student25 = '20000000-0000-4000-8000-000000000001';
  const existing = '20000000-0000-4000-8000-000000000002';
  const admin = '20000000-0000-4000-8000-000000000003';
  try {
    await db.exec(`
      create role anon;
      create role authenticated;
      create role service_role;
      create role supabase_auth_admin;
      create schema auth;
      create schema mora_private;
      grant usage on schema auth, mora_private to authenticated;
      create table auth.users (
        id uuid primary key,
        email text,
        raw_user_meta_data jsonb,
        is_anonymous boolean not null default false
      );
      create function auth.uid() returns uuid language sql stable as
        $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
      create function mora_private.require_admin_session() returns void language plpgsql as $$
      begin
        if auth.uid() is distinct from '${admin}'::uuid then raise exception 'ADMIN_REQUIRED' using errcode='42501'; end if;
      end $$;
      insert into auth.users values ('${existing}', 'existing.24@uom.lk', '{}', false), ('${admin}', 'admin@uom.lk', '{}', false);
    `);

    await db.exec(read('supabase/migrations/20261204172539_student_intakes.sql'));
    await db.exec(read('supabase/migrations/20261210121500_uom_auth_verification.sql'));

    // Auto-infer Batch 25 from @uom.lk email when intake_batch metadata is omitted
    await db.exec(`insert into auth.users values ('${student25}', 'synthetic.25@uom.lk', '{}', false);`);
    assert.deepEqual(
      (await db.query(`select batch from public.student_intakes where user_id = '${student25}'`)).rows,
      [{ batch: 25 }]
    );

    // Authenticated user can choose Batch 25, rejected for 20 or 26
    await db.query("select set_config('request.jwt.claim.sub', $1, false)", [existing]);
    await db.exec('set role authenticated');
    await assert.rejects(db.query('select public.set_student_intake(20)'), /INVALID_BATCH/);
    await assert.rejects(db.query('select public.set_student_intake(26)'), /INVALID_BATCH/);
    assert.equal((await db.query('select public.set_student_intake(25) as batch')).rows[0].batch, 25);

    // Authenticated and anon roles must NOT execute hook_before_user_created or read allowlist
    await assert.rejects(db.query("select public.hook_before_user_created('{}'::jsonb)"), /permission denied/);
    await assert.rejects(db.query('select * from mora_private.auth_email_allowlist'), /permission denied/);
    await db.exec('reset role; set role anon');
    await assert.rejects(db.query("select public.hook_before_user_created('{}'::jsonb)"), /permission denied/);

    // Seed allowlist as owner
    await db.exec("reset role; insert into mora_private.auth_email_allowlist (email, reason) values ('allowed.tester@gmail.com', 'test');");

    // Run hook as supabase_auth_admin
    await db.exec('set role supabase_auth_admin');
    const callHook = async email => (await db.query(
      'select public.hook_before_user_created($1::jsonb) as res',
      [JSON.stringify({ user: { email } })]
    )).rows[0].res;

    assert.deepEqual(await callHook('synthetic.25@uom.lk'), {});
    assert.deepEqual(await callHook('  SYNTHETIC.24@UOM.LK  '), {});
    assert.deepEqual(await callHook('allowed.tester@gmail.com'), {});

    for (const bad of ['random@gmail.com', 'fake@uom.lk.evil.com', 'fake@evil-uom.lk', 'a@b@uom.lk', '']) {
      const res = await callHook(bad);
      assert.equal(res?.error?.http_code, 403, `Expected 403 for ${bad}`);
      assert.match(res?.error?.message || '', /@uom\.lk/);
    }
  } finally {
    await db.close();
  }
});

test('send-email core: verifies Standard Webhooks HMAC, templates, HTML escaping, and multi-Gmail failover', async () => {
  const mod = await import('../supabase/functions/send-email/core.mjs');
  const rawSecretBytes = Buffer.from('synthetic-hook-secret-for-tests-32b');
  const hookSecret = 'v1,whsec_' + rawSecretBytes.toString('base64');
  const nowMs = 1_750_000_000_000;
  const nowSec = String(Math.floor(nowMs / 1000));

  // URL parser filters out non-Apps-Script / HTTP URLs
  const parsed = mod.parseMailerUrls(
    'https://script.google.com/macros/s/MAILER_1/exec, http://insecure.example/exec, https://evil.example/steal, https://script.google.com/macros/s/MAILER_2/exec'
  );
  assert.deepEqual(parsed, [
    'https://script.google.com/macros/s/MAILER_1/exec',
    'https://script.google.com/macros/s/MAILER_2/exec'
  ]);

  const signupBody = JSON.stringify({
    user: {
      email: 'student.25@uom.lk',
      user_metadata: { display_name: '<script>alert(1)</script> Januda' }
    },
    email_data: {
      token: '482910',
      token_hash: 'hash_signup_123',
      redirect_to: 'https://moraquiz.vercel.app/',
      email_action_type: 'signup',
      site_url: 'https://moraquiz.vercel.app'
    }
  });

  // 1. Rejects invalid signature
  const calls = [];
  const handler = mod.createSendEmailHandler({
    hookSecret,
    mailerUrls: parsed,
    mailerSecret: 'synthetic-mailer-secret',
    supabaseUrl: 'https://example.supabase.co',
    now: () => nowMs,
    fetchFn: async (url, init) => {
      calls.push({ url, body: JSON.parse(init.body) });
      if (url.includes('MAILER_1')) {
        return new Response(JSON.stringify({ ok: false, error: 'Service invoked too many times for one day: email' }), { status: 200 });
      }
      return new Response(JSON.stringify({ ok: true, remainingQuota: 98 }), { status: 200 });
    }
  });

  const badSigRes = await handler(new Request('https://edge.local/send-email', {
    method: 'POST',
    headers: { 'webhook-id': 'msg_1', 'webhook-timestamp': nowSec, 'webhook-signature': 'v1,aW52YWxpZA==' },
    body: signupBody
  }));
  assert.equal(badSigRes.status, 401);
  assert.equal(calls.length, 0);

  // 2. Rejects stale timestamp (> 5 minutes)
  const staleTs = String(Math.floor(nowMs / 1000) - 600);
  const staleRes = await handler(new Request('https://edge.local/send-email', {
    method: 'POST',
    headers: {
      'webhook-id': 'msg_2',
      'webhook-timestamp': staleTs,
      'webhook-signature': signStandardWebhook(signupBody, { id: 'msg_2', timestamp: staleTs, secret: hookSecret })
    },
    body: signupBody
  }));
  assert.equal(staleRes.status, 401);
  assert.equal(calls.length, 0);

  // 3. Valid signature triggers Mailer 1 -> quota failover to Mailer 2, with HTML-escaped display name
  const goodRes = await handler(new Request('https://edge.local/send-email', {
    method: 'POST',
    headers: {
      'webhook-id': 'msg_3',
      'webhook-timestamp': nowSec,
      'webhook-signature': signStandardWebhook(signupBody, { id: 'msg_3', timestamp: nowSec, secret: hookSecret })
    },
    body: signupBody
  }));
  assert.equal(goodRes.status, 200);
  assert.equal(calls.length, 2);
  assert.equal(calls[0].url, parsed[0]);
  assert.equal(calls[1].url, parsed[1]);
  assert.equal(calls[1].body.to, 'student.25@uom.lk');
  assert.equal(calls[1].body.secret, 'synthetic-mailer-secret');
  assert.match(calls[1].body.html, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  assert.doesNotMatch(calls[1].body.html, /<script>alert/);
  assert.match(calls[1].body.html, /https:\/\/example\.supabase\.co\/auth\/v1\/verify\?token=hash_signup_123/);

  // 4. Dual email_change builds 2 messages (new_email + current email)
  const dualMessages = mod.buildAuthEmailMessages({
    user: { email: 'old.25@uom.lk', new_email: 'new.25@uom.lk', user_metadata: {} },
    email_data: {
      token: '111111',
      token_hash: 'hash_new',
      token_new: '222222',
      token_hash_new: 'hash_old',
      redirect_to: 'https://moraquiz.vercel.app/',
      email_action_type: 'email_change'
    }
  }, 'https://example.supabase.co');
  assert.equal(dualMessages.length, 2);
  assert.equal(dualMessages[0].to, 'new.25@uom.lk');
  assert.equal(dualMessages[1].to, 'old.25@uom.lk');

  // 5. All mailers failing returns 500 without leaking secrets or URLs
  const failingHandler = mod.createSendEmailHandler({
    hookSecret,
    mailerUrls: parsed,
    mailerSecret: 'super-secret-value',
    supabaseUrl: 'https://example.supabase.co',
    now: () => nowMs,
    fetchFn: async () => new Response('error', { status: 500 })
  });
  const failRes = await failingHandler(new Request('https://edge.local/send-email', {
    method: 'POST',
    headers: {
      'webhook-id': 'msg_4',
      'webhook-timestamp': nowSec,
      'webhook-signature': signStandardWebhook(signupBody, { id: 'msg_4', timestamp: nowSec, secret: hookSecret })
    },
    body: signupBody
  }));
  assert.equal(failRes.status, 500);
  const failText = await failRes.text();
  assert.doesNotMatch(failText, /super-secret-value|MAILER_1|MAILER_2/);
});

test('auth.js: submitAuth enforces @uom.lk on signup, allows Batch 25, and authSignInWithGoogle redirects cleanly', async () => {
  const source = read('auth.js');
  const assigned = [];
  const signedUp = [];
  const signedIn = [];
  const storage = new Map();
  const ctx = {
    Promise,
    Error,
    Object,
    String,
    Number,
    URLSearchParams,
    document: { getElementById: () => null },
    localStorage: {
      getItem: k => storage.get(k) ?? null,
      setItem: (k, v) => storage.set(k, String(v)),
      removeItem: k => storage.delete(k)
    },
    window: {
      location: { origin: 'http://localhost:4173', assign: url => assigned.push(url) }
    },
    _sb: {
      auth: {
        signUp: async args => { signedUp.push(args); return { data: { user: { id: 'u1' }, session: null }, error: null }; },
        signInWithOtp: async args => { signedUp.push(args); return { data: { user: null, session: null }, error: null }; },
        signInWithPassword: async args => { signedIn.push(args); return { data: { user: { id: 'u2' } }, error: null }; },
        signInWithOAuth: async args => ({ data: { url: 'https://accounts.google.com/o/oauth2/v2/auth?provider=' + args.provider }, error: null })
      }
    },
    setAuthUser: () => {},
    loadCurrentSubjectHistory: async () => {},
    renderAuthPill: () => {},
    renderApp: () => {},
    showAuthToast: () => {},
    closeMoraAuthModal: () => {}
  };
  vm.createContext(ctx);
  vm.runInContext("const AUTH_REMEMBER_KEY = 'eq_auth_remember_me'; const UOM_EMAIL_RE = /^[a-z0-9._%+-]+@uom\\.lk$/i;", ctx);
  vm.runInContext(source.slice(source.indexOf('let _authMutationTail'), source.indexOf('let _passwordRecoveryActive')), ctx);
  vm.runInContext(source.slice(source.indexOf('// ── Sign up'), source.indexOf('// ── Answer History')), ctx);
  vm.runInContext(source.slice(source.indexOf('function _isAuthRateLimit'), source.indexOf('function showAuthToast')), ctx);
  vm.runInContext(source.slice(source.indexOf('async function submitAuth('), source.indexOf('window._sb = _sb;')), ctx);

  // Rejects non-@uom.lk on signup
  await assert.rejects(
    ctx.submitAuth({ mode: 'signup', email: 'student@gmail.com', password: 'password123', name: 'Student', batch: 'Batch 25' }),
    /@uom\.lk/
  );
  assert.equal(signedUp.length, 0);

  // Accepts standard @uom.lk + password + Batch 25 on normal signup
  const msg = await ctx.submitAuth({ mode: 'signup', email: 'student.25@uom.lk', password: 'password123', name: 'Student', batch: 'Batch 25' });
  assert.match(msg, /Account created/);
  assert.equal(signedUp.length, 1);
  assert.equal(signedUp[0].options.data.intake_batch, 25);

  // Allows any email on login (existing/allowlisted accounts)
  await ctx.submitAuth({ mode: 'login', email: 'existing@gmail.com', password: 'password123', rememberMe: true });
  assert.equal(signedIn.length, 1);

  // Google OAuth sign-in redirects cleanly
  await ctx.authSignInWithGoogle();
  assert.equal(assigned.length, 1);
  assert.match(assigned[0], /accounts\.google\.com/);

  // Friendly error preserves @uom.lk hook message
  assert.match(
    ctx._friendlyAuthError({ message: 'Only University of Moratuwa (@uom.lk) emails can create a Mora Quiz account right now.' }),
    /@uom\.lk/
  );
});

test('SQL migration (Google-first): allows Google signup, enforces 6-digit @uom.lk verification, uniqueness, and Batch 25 seed', async () => {
  const db = new PGlite();
  const googleUser = '30000000-0000-4000-8000-000000000001';
  const secondGoogleUser = '30000000-0000-4000-8000-000000000002';
  const uomUser = '30000000-0000-4000-8000-000000000003';
  const adminUser = '30000000-0000-4000-8000-000000000004';
  try {
    await db.exec(`
      create role anon;
      create role authenticated;
      create role service_role;
      create role supabase_auth_admin;
      create schema auth;
      create schema mora_private;
      grant usage on schema auth, mora_private to authenticated, service_role;
      create table auth.users (
        id uuid primary key,
        email text,
        raw_user_meta_data jsonb,
        is_anonymous boolean not null default false
      );
      create table public.user_profiles (
        id uuid primary key,
        is_admin boolean not null default false
      );
      create function auth.uid() returns uuid language sql stable as
        $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
      create function mora_private.require_admin_session() returns void language plpgsql as $$
      begin
        if auth.uid() is distinct from '${adminUser}'::uuid then raise exception 'ADMIN_REQUIRED' using errcode='42501'; end if;
      end $$;
      insert into auth.users values
        ('${googleUser}', 'student@gmail.com', '{}', false),
        ('${secondGoogleUser}', 'other@gmail.com', '{}', false),
        ('${uomUser}', 'direct.25@uom.lk', '{}', false),
        ('${adminUser}', 'owner@gmail.com', '{}', false);
      insert into public.user_profiles values ('${adminUser}', true);
    `);

    await db.exec(read('supabase/migrations/20261204172539_student_intakes.sql'));
    await db.exec(read('supabase/migrations/20261210121500_uom_auth_verification.sql'));
    await db.exec(read('supabase/migrations/20261210143000_uom_google_first_verification.sql'));

    // Hook now allows Google sign-in account creation smoothly
    await db.exec('set role supabase_auth_admin');
    const hookRes = (await db.query(
      'select public.hook_before_user_created($1::jsonb) as res',
      [JSON.stringify({ user: { email: 'brandnew@gmail.com' } })]
    )).rows[0].res;
    assert.deepEqual(hookRes, {});

    // Check status for unverified Google user vs primary @uom.lk vs admin
    const checkStatus = async uid => {
      await db.exec('reset role');
      await db.query("select set_config('request.jwt.claim.sub', $1, false)", [uid]);
      await db.exec('set role authenticated');
      return (await db.query('select public.uom_verification_status() as res')).rows[0].res;
    };

    assert.equal((await checkStatus(googleUser)).verified, false);
    assert.equal((await checkStatus(uomUser)).verified, true);
    assert.equal((await checkStatus(uomUser)).method, 'primary_email');
    assert.equal((await checkStatus(adminUser)).verified, true);
    assert.equal((await checkStatus(adminUser)).method, 'admin');

    // Authenticated user CANNOT call service_role RPCs or insert directly into uom_verifications
    await assert.rejects(
      db.query("select public.uom_verification_create_code($1,'a.25@uom.lk','aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',now()+interval '10 min')", [googleUser]),
      /permission denied/
    );
    await assert.rejects(
      db.query("insert into public.uom_verifications values ($1,'a.25@uom.lk')", [googleUser]),
      /permission denied/
    );

    // Service role creates hashed code, rejects wrong code, accepts right code & seeds Batch 25
    await db.exec('reset role; set role service_role');
    const goodHash = 'a'.repeat(64);
    const badHash = 'b'.repeat(64);
    const created = (await db.query(
      "select public.uom_verification_create_code($1, 'verified.25@uom.lk', $2, now() + interval '15 minutes') as res",
      [googleUser, goodHash]
    )).rows[0].res;
    assert.equal(created.ok, true);

    const wrongVerify = (await db.query(
      "select public.uom_verification_verify_code($1, 'verified.25@uom.lk', $2, 25) as res",
      [googleUser, badHash]
    )).rows[0].res;
    assert.equal(wrongVerify.ok, false);
    assert.equal(wrongVerify.code, 'INVALID_CODE');

    const rightVerify = (await db.query(
      "select public.uom_verification_verify_code($1, 'verified.25@uom.lk', $2, 25) as res",
      [googleUser, goodHash]
    )).rows[0].res;
    assert.equal(rightVerify.ok, true);
    assert.equal(rightVerify.verified, true);
    assert.equal(rightVerify.batch, 25);

    // Second Google user cannot reuse the same @uom.lk email
    const dupRes = (await db.query(
      "select public.uom_verification_create_code($1, 'verified.25@uom.lk', $2, now() + interval '15 minutes') as res",
      [secondGoogleUser, goodHash]
    )).rows[0].res;
    assert.equal(dupRes.ok, false);
    assert.equal(dupRes.code, 'UOM_EMAIL_ALREADY_USED');

    // Verified Google user now sees verified=true and Batch 25 saved
    const postStatus = await checkStatus(googleUser);
    assert.equal(postStatus.verified, true);
    assert.equal(postStatus.method, 'uom_code');
    assert.equal(postStatus.uomEmail, 'verified.25@uom.lk');
    assert.deepEqual(
      (await db.query('select batch from public.student_intakes')).rows,
      [{ batch: 25 }]
    );
  } finally {
    await db.close();
  }
});

test('verify-uom core: authenticates JWT, sends 6-digit code via multi-Gmail failover, and verifies code', async () => {
  const mod = await import('../supabase/functions/verify-uom/core.mjs');
  const sentEmails = [];
  let stored = null;
  const handler = mod.createVerifyUomHandler({
    origins: ['http://localhost:4173'],
    mailerUrls: [
      'https://script.google.com/macros/s/MAILER_1/exec',
      'https://script.google.com/macros/s/MAILER_2/exec'
    ],
    mailerSecret: 'synthetic-mailer-secret',
    codeGenerator: () => '739204',
    authenticate: async token => {
      if (token !== 'Bearer valid-jwt') throw new Error('BAD');
      return { id: '30000000-0000-4000-8000-000000000001', displayName: 'Januda' };
    },
    createCodeRpc: async params => {
      stored = params;
      return { ok: true, uomEmail: params.p_uom_email };
    },
    verifyCodeRpc: async params => {
      if (!stored || stored.p_code_hash !== params.p_code_hash) return { ok: false, code: 'INVALID_CODE' };
      return { ok: true, verified: true, uomEmail: params.p_uom_email, batch: params.p_batch };
    },
    fetchFn: async (url, init) => {
      sentEmails.push({ url, body: JSON.parse(init.body) });
      if (url.includes('MAILER_1')) return new Response(JSON.stringify({ ok: false }), { status: 200 });
      return new Response(JSON.stringify({ ok: true }), { status: 200 });
    }
  });

  // CORS preflight succeeds without JWT
  const preflight = await handler(new Request('https://edge.local/verify-uom', {
    method: 'OPTIONS',
    headers: { Origin: 'http://localhost:4173' }
  }));
  assert.equal(preflight.status, 204);
  assert.equal(preflight.headers.get('Access-Control-Allow-Origin'), 'http://localhost:4173');

  // Unauthenticated request rejected with 401
  const noAuth = await handler(new Request('https://edge.local/verify-uom', {
    method: 'POST',
    headers: { Origin: 'http://localhost:4173', 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'send', uomEmail: 'student.25@uom.lk' })
  }));
  assert.equal(noAuth.status, 401);

  // Send code succeeds via failover Mailer 1 -> Mailer 2
  const sendRes = await handler(new Request('https://edge.local/verify-uom', {
    method: 'POST',
    headers: { Origin: 'http://localhost:4173', Authorization: 'Bearer valid-jwt', 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'send', uomEmail: 'student.25@uom.lk' })
  }));
  assert.equal(sendRes.status, 200);
  assert.equal(sentEmails.length, 2);
  assert.match(sentEmails[1].body.subject, /739204/);

  // Wrong code rejected with 400
  const badVerify = await handler(new Request('https://edge.local/verify-uom', {
    method: 'POST',
    headers: { Origin: 'http://localhost:4173', Authorization: 'Bearer valid-jwt', 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'verify', uomEmail: 'student.25@uom.lk', code: '000000', batch: 25 })
  }));
  assert.equal(badVerify.status, 400);

  // Right code verified with 200
  const okVerify = await handler(new Request('https://edge.local/verify-uom', {
    method: 'POST',
    headers: { Origin: 'http://localhost:4173', Authorization: 'Bearer valid-jwt', 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'verify', uomEmail: 'student.25@uom.lk', code: '739204', batch: 25 })
  }));
  assert.equal(okVerify.status, 200);
  const okJson = await okVerify.json();
  assert.equal(okJson.verified, true);
  assert.equal(okJson.batch, 25);
});
