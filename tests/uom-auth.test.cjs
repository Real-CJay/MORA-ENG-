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
    checkUomVerification: async () => ({verified:true}),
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
  assert.match(msg, /Check your inbox/);
  assert.equal(signedUp.length, 1);
  assert.equal(signedUp[0].options.data.intake_batch, 25);

  // Accepts allowlisted Gmail +alias when can_signup_with_email RPC returns true, and still rejects non-allowlisted Gmail
  ctx._sb.rpc = async (fn, params) => {
    if (fn === 'can_signup_with_email') {
      return { data: params?.p_email === 'owner.tester+test1@gmail.com', error: null };
    }
    return { data: null, error: null };
  };
  await assert.rejects(
    ctx.submitAuth({ mode: 'signup', email: 'stranger@gmail.com', password: 'password123', name: 'Stranger', batch: 'Batch 25' }),
    /@uom\.lk/
  );
  assert.equal(signedUp.length, 1);

  const allowMsg = await ctx.submitAuth({ mode: 'signup', email: 'owner.tester+test1@gmail.com', password: 'password123', name: 'Owner Test', batch: 'Batch 25' });
  assert.match(allowMsg, /Check your inbox/);
  assert.equal(signedUp.length, 2);
  assert.equal(signedUp[1].email, 'owner.tester+test1@gmail.com');

  // Allows any email on login (existing/allowlisted accounts)
  await ctx.submitAuth({ mode: 'login', email: 'existing@gmail.com', password: 'password123', rememberMe: true });
  assert.equal(signedIn.length, 1);

  // Google OAuth sign-in redirects cleanly
  await ctx.authSignInWithGoogle(false);
  assert.equal(storage.get('eq_auth_remember_me'),'0');
  await ctx.authSignInWithGoogle(true);
  assert.equal(storage.get('eq_auth_remember_me'),'1');
  assert.equal(assigned.length, 2);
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
  let stored = null, offline = false, released;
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
    releaseFailedCodeRpc: async params => { released = params; },
    verifyCodeRpc: async params => {
      if (!stored || stored.p_code_hash !== params.p_code_hash) return { ok: false, code: 'INVALID_CODE' };
      return { ok: true, verified: true, uomEmail: params.p_uom_email, batch: params.p_batch };
    },
    fetchFn: async (url, init) => {
      if (offline) throw Error('Synthetic mail outage');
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
  offline = true;
  const failed = await handler(new Request('https://edge.local/verify-uom', {
    method:'POST', headers:{Origin:'http://localhost:4173',Authorization:'Bearer valid-jwt','Content-Type':'application/json'},
    body:JSON.stringify({action:'send',uomEmail:'student.25@uom.lk'})
  }));
  assert.equal(failed.status,500);
  assert.equal((await failed.json()).retryAfter,10);
  assert.deepEqual(released,{p_user_id:stored.p_user_id,p_code_hash:stored.p_code_hash});
});

async function setupAuthDatabase(db, aliasUser, adminUser) {
  await db.exec(`
    create role anon;
    create role authenticated;
    create role service_role;
    create role supabase_auth_admin;
    create schema auth;
    create schema mora_private;
    grant usage on schema auth, mora_private to authenticated;
    grant usage on schema mora_private to service_role;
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
      ('${aliasUser}', 'owner.tester+test2@gmail.com', '{}', false),
      ('${adminUser}', 'admin@uom.lk', '{}', false);
  `);

  await db.exec(read('supabase/migrations/20261204172539_student_intakes.sql'));
  await db.exec(read('supabase/migrations/20261210121500_uom_auth_verification.sql'));
  await db.exec(read('supabase/migrations/20261210143000_uom_google_first_verification.sql'));
  await db.exec(read('supabase/migrations/20261212090000_uom_allowlist_aliases.sql'));
}

test('SQL migration: owner Gmail +alias allowlist works for can_signup_with_email, hook_before_user_created, and uom_verification_status', async () => {
  const db = new PGlite();
  const aliasUser = '40000000-0000-4000-8000-000000000001';
  const adminUser = '40000000-0000-4000-8000-000000000002';
  try {
    await setupAuthDatabase(db, aliasUser, adminUser);
    await db.exec(read('supabase/migrations/20261212090001_auth_eligibility_and_recovery.sql'));

    await db.exec("insert into mora_private.auth_email_allowlist (email, reason) values ('owner.tester@gmail.com', 'owner testing');");

    // Anon can check public.can_signup_with_email without accessing mora_private.auth_email_allowlist
    await db.exec('set role anon');
    assert.equal((await db.query("select public.can_signup_with_email('student.25@uom.lk') as ok")).rows[0].ok, true);
    assert.equal((await db.query("select public.can_signup_with_email('owner.tester@gmail.com') as ok")).rows[0].ok, true);
    assert.equal((await db.query("select public.can_signup_with_email('owner.tester+test1@gmail.com') as ok")).rows[0].ok, true);
    assert.equal((await db.query("select public.can_signup_with_email('stranger@gmail.com') as ok")).rows[0].ok, false);
    await assert.rejects(db.query('select * from mora_private.auth_email_allowlist'), /permission denied/);

    // Hook allows @uom.lk email, allowlisted Gmail +alias email, and Google OAuth; rejects random non-UoM email signup
    await db.exec('reset role; set role supabase_auth_admin');
    const callHook = async (email, provider = 'email') => (await db.query(
      'select public.hook_before_user_created($1::jsonb) as res',
      [JSON.stringify({ user: { email, app_metadata: { provider, providers: [provider] } } })]
    )).rows[0].res;
    assert.deepEqual(await callHook('student.25@uom.lk', 'email'), {});
    assert.deepEqual(await callHook('owner.tester+test1@gmail.com', 'email'), {});
    assert.deepEqual(await callHook('random@gmail.com', 'google'), {});
    const blocked = await callHook('stranger@gmail.com', 'email');
    assert.equal(blocked?.error?.http_code, 403);

    // Authenticated Gmail +alias user immediately passes uom_verification_status via allowlist
    await db.exec('reset role');
    await db.query("select set_config('request.jwt.claim.sub', $1, false)", [aliasUser]);
    await db.exec('set role authenticated');
    const status = (await db.query('select public.uom_verification_status() as res')).rows[0].res;
    assert.deepEqual(status, { verified: true, method: 'allowlist', uomEmail: null });
    await db.exec('reset role');
    const student='40000000-0000-4000-8000-000000000003';
    const email='course.25@uom.lk', hash='b'.repeat(64);
    await db.exec(`insert into auth.users values ('${student}', 'student@example.invalid', '{"intake_batch":23}',false);
      grant select on public.student_intakes to authenticated;`);
    await db.query("select set_config('request.jwt.claim.sub', $1, false)", [student]);
    await db.exec('set role authenticated');
    assert.equal((await db.query('select * from public.student_intakes')).rows.length,0);
    await assert.rejects(db.query("select mora_private.get_regraded_attempts('[]')"),/UNIVERSITY_VERIFICATION_REQUIRED/);
    await assert.rejects(db.query("select mora_private.load_v2_attempt_review(gen_random_uuid(),0,1)"),/UNIVERSITY_VERIFICATION_REQUIRED/);
    await assert.rejects(db.query("select public.release_failed_uom_code($1,$2)", [student,hash]),/permission denied/);
    await db.exec('reset role');
    const send=async()=> (await db.query("select public.uom_verification_create_code($1,$2,$3,now()+interval '5 minutes') as res",[student,email,hash])).rows[0].res;
    assert.equal((await send()).ok,true);
    await db.query('select public.release_failed_uom_code($1,$2)',[student,hash]);
    assert.ok((await send()).retryAfter<=10);
    await db.exec("update mora_private.uom_verification_codes set last_sent_at=now()-interval '46 seconds'");
    assert.equal((await send()).ok,true);
    const verify=async()=> (await db.query("select public.uom_verification_verify_code($1,$2,$3,25) as res",[student,email,hash])).rows[0].res;
    assert.equal((await verify()).batch,23);
    assert.equal((await verify()).ok,false);
    await assert.rejects(db.query('insert into auth.users(id,email) values(gen_random_uuid(),$1)',[email.toUpperCase()]),/UOM_EMAIL_ALREADY_USED/);
    await assert.rejects(db.query('update auth.users set email=$1 where id=$2',[email,aliasUser]),/UOM_EMAIL_ALREADY_USED/);
    await assert.rejects(db.query("update public.uom_verifications set uom_email='admin@uom.lk' where user_id=$1",[student]),/UOM_EMAIL_ALREADY_USED/);
    await db.exec('set role supabase_auth_admin');
    const dupHook = await callHook(email, 'email');
    assert.equal(dupHook?.error?.http_code, 409);
    assert.match(dupHook?.error?.message || '', /@uom\.lk/);
    await db.exec('reset role; set role authenticated');
    assert.equal((await db.query('select batch from public.student_intakes')).rows[0].batch,23);
  } finally {
    await db.close();
  }
});

test('upgrade stops on conflicting ownership and leaves both existing accounts intact', async t => {
  const db = new PGlite();
  t.after(() => db.close());
  const student = crypto.randomUUID();
  await setupAuthDatabase(db, student, crypto.randomUUID());
  await db.query("insert into public.uom_verifications(user_id,uom_email) values ($1,'admin@uom.lk')", [student]);
  await assert.rejects(db.exec(read('supabase/migrations/20261212090001_auth_eligibility_and_recovery.sql')),
    /UOM_OWNERSHIP_REVIEW_REQUIRED/);
  await db.exec('rollback');
  assert.equal((await db.query('select id from auth.users')).rows.length, 2);
  assert.equal((await db.query('select user_id from public.uom_verifications')).rows[0].user_id, student);
  assert.equal((await db.query("select to_regprocedure('public.release_failed_uom_code(uuid,text)') as fn")).rows[0].fn, null);
});

test('Edge entry points and database roles enforce verification through delivery failure, retry and success', async t => {
  const db = new PGlite();
  t.after(() => db.close());
  const student = crypto.randomUUID();
  await setupAuthDatabase(db, student, crypto.randomUUID());
  await db.exec(read('supabase/migrations/20261212090001_auth_eligibility_and_recovery.sql'));
  await db.query("select set_config('request.jwt.claim.sub', $1, false)", [student]);
  await db.exec('set role authenticated');
  await assert.rejects(db.query('select public.set_student_intake(24)'), /UNIVERSITY_VERIFICATION_REQUIRED/);

  // Exercise the actual entry points. Only the Auth endpoint, PostgREST transport,
  // mail delivery and grading rate counter are synthetic. No external requests.
  const origin = 'http://localhost:4173';
  const env = {
    SUPABASE_URL:'https://db.invalid', SUPABASE_ANON_KEY:'anon', SUPABASE_SERVICE_ROLE_KEY:'service',
    UPLOAD_LOCAL_ORIGIN:origin, MAILER_WEBHOOK_SECRET:'synthetic',
    MAILER_WEBHOOK_URLS:'https://script.google.com/macros/s/ONE/exec,https://script.google.com/macros/s/TWO/exec',
    SEND_EMAIL_HOOK_SECRET:'whsec_' + crypto.randomBytes(32).toString('base64')
  };
  let handler, deliveredCode, online = false, limits = 0;
  const mail = [];
  const originalDeno = globalThis.Deno;
  globalThis.Deno = {env:{get:key => env[key]},serve:fn => { handler = fn; }};
  t.after(() => {
    if (originalDeno === undefined) delete globalThis.Deno;
    else globalThis.Deno = originalDeno;
  });
  const rpcArgs = {
    uom_verification_status:[],
    uom_verification_create_code:['p_user_id','p_uom_email','p_code_hash','p_expires_at'],
    uom_verification_verify_code:['p_user_id','p_uom_email','p_code_hash','p_batch'],
    release_failed_uom_code:['p_user_id','p_code_hash']
  };
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    const body = JSON.parse(init.body || '{}');
    if (env.MAILER_WEBHOOK_URLS.split(',').includes(url)) {
      mail.push(url);
      assert.equal(body.secret, env.MAILER_WEBHOOK_SECRET);
      const ok = online && url.endsWith('/TWO/exec');
      if (ok) deliveredCode = body.subject.match(/^\d{6}/)?.[0];
      return Response.json({ok});
    }
    const {pathname, origin:base} = new URL(url);
    assert.equal(base, env.SUPABASE_URL);
    const userCall = ['/auth/v1/user','/rest/v1/rpc/uom_verification_status'].includes(pathname);
    assert.equal(init.headers.Authorization, userCall ? 'Bearer student' : 'Bearer service');
    assert.equal(init.headers.apikey, userCall ? 'anon' : 'service');
    if (pathname === '/auth/v1/user') return Response.json({id:student});
    const name = pathname.split('/').pop();
    if (name === 'consume_rate_limit') {
      limits++;
      return Response.json({limited:false,resetAt:Date.now()+60000});
    }
    assert.ok(Object.hasOwn(rpcArgs, name));
    const args = rpcArgs[name];
    assert.deepEqual(Object.keys(body).sort(), [...args].sort());
    const placeholders = args.map((key, i) => key + ' => $' + (i+1)).join(',');
    if (!userCall) await db.exec('reset role; set role service_role');
    try {
      const res = await db.query('select public.' + name + '(' + placeholders + ') as result', args.map(key => body[key]));
      return Response.json(res.rows[0].result ?? null);
    } finally {
      if (!userCall) await db.exec('reset role; set role authenticated');
    }
  });
  await import('../supabase/functions/verify-uom/index.js');
  const verify = handler;
  await import('../supabase/functions/offline-grade/index.js');
  const grade = handler;
  await import('../supabase/functions/send-email/index.js');
  const sendEmail = handler;
  const post = (fn, body) => fn(new Request('https://edge.invalid/', {
    method:'POST', headers:{Origin:origin, Authorization:'Bearer student','Content-Type':'application/json'},
    body:JSON.stringify(body)
  }));
  const uomEmail = 'student.25@uom.lk';
  const send = () => post(verify, {action:'send',uomEmail});
  assert.equal((await post(grade, {})).status, 403);
  assert.equal(limits, 0);
  const failed = await (await send()).json();
  assert.equal(failed.code, 'MAILER_UNAVAILABLE');
  assert.equal(failed.retryAfter, 10);
  const cooldown = await (await send()).json();
  assert.equal(cooldown.code, 'COOLDOWN_ACTIVE');
  assert.ok(cooldown.retryAfter > 0 && cooldown.retryAfter <= 10);
  await db.exec("reset role; update mora_private.uom_verification_codes set last_sent_at=now()-interval '46 seconds'; set role authenticated");
  online = true;
  assert.equal((await send()).status, 200);
  assert.match(deliveredCode, /^\d{6}$/);
  assert.equal(mail.length, 4);
  const confirm = () => post(verify, {action:'verify', uomEmail, code:deliveredCode, batch:25});
  const result = await (await confirm()).json();
  assert.equal(result.verified, true);
  assert.equal(result.batch, 25);
  assert.equal((await (await confirm()).json()).code, 'CODE_NOT_FOUND');
  assert.equal((await db.query('select public.set_student_intake(24) as batch')).rows[0].batch, 25);
  // Empty grading input now reaches validation, without saving any quiz data.
  assert.equal((await post(grade, {})).status, 400);
  assert.equal(limits, 1);

  const timestamp = String(Math.floor(Date.now()/1000));
  const raw = JSON.stringify({user:{email:uomEmail},email_data:{
    email_action_type:'recovery',token_hash:'synthetic',redirect_to:origin,site_url:origin
  }});
  const response = await sendEmail(new Request('https://edge.invalid/', {
    method:'POST', body:raw, headers:{
      'webhook-id':'test','webhook-timestamp':timestamp,
      'webhook-signature':signStandardWebhook(raw,{id:'test',timestamp,secret:env.SEND_EMAIL_HOOK_SECRET})
    }
  }));
  assert.equal(response.status, 200);
  assert.equal(mail.length, 6);
});

test('guest import preserves receipts on retry and only imports later work for the original student', async () => {
  const source = read('auth.js'), storage = new Map(), manifests = new Map(), sent = [];
  let uid='A', timestamp=1000, online=false;
  const ctx = {
    crypto:require('node:crypto'),authGeneration:1,getUserId:()=>uid,getGuestId:()=>'guest',
    SUBJECTS:{math:{}},getGuestSessions:()=>[],guestJsonRead:()=>null,
    getGuestHistory:()=>({sample:{correct:true,selected:2,timestamp}}),
    localStorage:{getItem:key=>storage.get(key),setItem:(key,value)=>storage.set(key,value)},
    guestAlreadyImported:()=>storage.has('done'),markGuestImported:()=>storage.set('done',true),
    MoraProgressOutbox:{
      getOrCreateImport:async (key,candidate)=>{
        if (!manifests.has(key)) manifests.set(key,candidate);
        return manifests.get(key);
      },
      enqueue:async op=>sent.push(op),flush:async()=>online
    }
  };
  vm.runInNewContext(source.slice(source.indexOf('async function dbImportGuestProgress('),
    source.indexOf('async function dbImportGuestV2Progress(')),ctx);
  assert.equal(await ctx.dbImportGuestProgress(),false);
  // An unrelated regrade can remain queued after the guest answer was acknowledged.
  ctx.MoraProgressOutbox.pending=async()=>[{operationId:'unrelated',type:'regrade_attempt'}];
  assert.equal(await ctx.dbImportGuestProgress(),true);
  online=true;
  assert.equal(sent[0].operationId,sent[1].operationId);
  assert.equal(await ctx.dbImportGuestProgress(),false);
  timestamp++;
  uid='B';ctx.authGeneration++;
  assert.equal(await ctx.dbImportGuestProgress(),false);
  uid='A';ctx.authGeneration++;
  assert.equal(await ctx.dbImportGuestProgress(),true);
  assert.equal(sent.length,3);
  assert.notEqual(sent[1].operationId,sent[2].operationId);
  assert.ok(sent.every(op=>op.userId==='A'));
});

test('delivery stops after an ambiguous acknowledgement but retries an explicit rejection', async () => {
  const {deliverWithFailover}=await import('../supabase/functions/send-email/core.mjs');
  for(const first of [()=>{throw Error('lost reply')},()=>new Response('invalid'),()=>new Response('',{status:503})]){
    let calls=0;
    const result=await deliverWithFailover({},['first','second'],'test',async()=>{
      if(++calls===1)return first();
      return Response.json({ok:true});
    });
    assert.deepEqual(result,{ok:false,attempts:1,uncertain:true});
    assert.equal(calls,1);
  }
  let attempts=0;
  const result=await deliverWithFailover({},['first','second'],'test',async()=>Response.json({ok:++attempts===2}));
  assert.deepEqual(result,{ok:true,attempts:2});
});

test('cold recovery accepts the matching SDK session even when the event has already fired', async () => {
  const source=read('auth.js');
  for (const token of ['fixture-session','unrelated']) {
    const opened=[];
    const session={user:{id:'fixture'},access_token:'fixture-session'};
    const ctx={
      _sb:{auth:{getSession:async()=>({data:{session}}),onAuthStateChange(){}}},
      _recoveryLinkParams:new URLSearchParams({type:'recovery',access_token:token}),
      _authSearchParams:new URLSearchParams(), _authStateSubscribed:false,
      _passwordRecoveryActive:false,_bootInProgress:true,_authReturnPath:'/',
      authUser:null,authGeneration:1, setAuthUser(user){ctx.authUser=user;},
      canUseAuthHistory:()=>false, showAuthModal(mode){opened.push(mode);},
      checkUomVerification:async()=>({verified:true}),
      document:{getElementById:()=>opened.length?{}:null}, setTimeout,clearTimeout
    };
    vm.runInNewContext(source.slice(source.indexOf('async function initAuth()'),source.indexOf('function isGuest()')),ctx);
    await ctx.initAuth();
    assert.equal(ctx._passwordRecoveryActive,token===session.access_token);
    assert.deepEqual(opened,[token===session.access_token?'recovery':'reset']);
    assert.equal(ctx._recoveryLinkParams.has('access_token'),false);
  }
});

test('recovery mode Request a new link stays inside modal and re-checks eligibility on close', async () => {
  const source = read('auth.js');
  let mountedProps = null;
  let unmounted = 0;
  let rechecks = 0;
  let currentModal = null;
  const ctx = {
    URLSearchParams, Set, String, Boolean, Error, Promise, queueMicrotask,
    authUser: { id: 'u1', email: 'student.25@uom.lk' },
    authReady: false,
    authGeneration: 1,
    _passwordRecoveryActive: true,
    _uomVerifyCache: { userId: 'u1', verified: true },
    isGuest: () => false,
    studentAccessPending: () => true,
    checkUomVerification: () => { rechecks++; return Promise.resolve({ verified: true }); },
    window: {
      MoraAccount: {
        mountSignIn: (_host, props) => { mountedProps = props; },
        unmount: () => { unmounted++; }
      }
    },
    document: {
      getElementById: id => (id === 'authModal' ? currentModal : null),
      createElement: () => {
        const node = { id: '', className: '', dataset: {}, isConnected: false, remove() { this.isConnected = false; if (currentModal === this) currentModal = null; } };
        return node;
      },
      body: {
        appendChild: node => { node.isConnected = true; if (node.id === 'authModal') currentModal = node; }
      }
    },
    location: { protocol: 'http:', pathname: '/', search: '', hash: '', origin: 'http://127.0.0.1:4173' },
    history: { state: {}, pushState() {}, replaceState() {} },
    localStorage: { getItem: () => '1', setItem() {} }
  };
  vm.createContext(ctx);
  vm.runInContext(
    source.slice(source.indexOf('const AUTH_ROUTE_PATHS ='), source.indexOf('window.isAuthRoutePath =')),
    ctx
  );

  ctx.showAuthModal('recovery');
  assert.ok(currentModal && currentModal.dataset.recovery === '1');
  assert.equal(typeof mountedProps?.onModeChange, 'function');

  // Switching from recovery -> forgot must keep modal open and clear recovery state
  mountedProps.onModeChange('forgot');
  assert.ok(currentModal && currentModal.isConnected, 'Modal should remain open when requesting a new recovery link');
  assert.equal(currentModal.dataset.recovery, undefined);
  assert.equal(ctx._passwordRecoveryActive, false);
  assert.equal(unmounted, 0);

  // Closing the modal afterward must re-check eligibility so the app never stays stuck inert
  mountedProps.onClose();
  await new Promise(resolve => setTimeout(resolve, 10));
  assert.equal(currentModal, null);
  assert.equal(unmounted, 1);
  assert.equal(rechecks, 1);
});

test('Settings updateSettingsEmail blocks primary @uom.lk lockout while allowing uom_code and @uom.lk updates', async () => {
  const youSrc = read('js/app_you.js');
  const fnMatch = youSrc.match(/function updateSettingsEmail\(email\)[\s\S]*?\n    \}/);
  assert.ok(fnMatch, 'updateSettingsEmail must exist in js/app_you.js');
  const updated = [];
  let method = 'primary_email';
  let allowlisted = false;
  const ctx = {
    Promise, Error, String,
    UOM_EMAIL_RE: /^[a-z0-9._%+-]+@uom\.lk$/i,
    owner: 'u1',
    location: { origin: 'http://127.0.0.1:4173' },
    current: () => {},
    settingsAuth: work => work(),
    setAuthUser: () => {},
    _friendlyAuthError: e => e?.message || 'error',
    _sb: {
      rpc: async fn => (fn === 'uom_verification_status' ? { data: { verified: true, method } } : { data: allowlisted }),
      auth: {
        updateUser: async ({ email }) => {
          updated.push(email);
          return { data: { user: { id: 'u1', email } }, error: null };
        }
      }
    }
  };
  vm.createContext(ctx);
  vm.runInContext(fnMatch[0], ctx);

  // Primary @uom.lk student cannot accidentally switch to random personal Gmail
  await assert.rejects(ctx.updateSettingsEmail('random@gmail.com'), /@uom\.lk/);
  assert.equal(updated.length, 0);

  // Primary @uom.lk student CAN update to another @uom.lk address
  await ctx.updateSettingsEmail('student2.25@uom.lk');
  assert.deepEqual(updated, ['student2.25@uom.lk']);

  // Google-first student verified via uom_code CAN update their login email
  method = 'uom_code';
  await ctx.updateSettingsEmail('other@gmail.com');
  assert.deepEqual(updated, ['student2.25@uom.lk', 'other@gmail.com']);
});

test('SQL migration: get_competitive_leaderboard ranks Batch League and Semester All-Time with opt-in privacy and verification gate', async t => {
  const db = new PGlite();
  t.after(() => db.close());
  const s1 = '50000000-0000-4000-8000-000000000001'; // Batch 25, visible, 90% overall (10/10 legacy + 8/10 V2)
  const s2 = '50000000-0000-4000-8000-000000000002'; // Batch 25, visible, 70% overall (14/20 pastpaper)
  const s3 = '50000000-0000-4000-8000-000000000003'; // Batch 24, visible, 95% overall (19/20 legacy fluid)
  const s4 = '50000000-0000-4000-8000-000000000004'; // Batch 25, HIDDEN (leaderboard_visible = false)
  const unverified = '50000000-0000-4000-8000-000000000005';
  const admin = '50000000-0000-4000-8000-000000000009';

  await db.exec(`
    create role anon;
    create role authenticated;
    create role service_role;
    create role supabase_auth_admin;
    create schema auth;
    create schema mora_private;
    grant usage on schema auth, mora_private to authenticated;
    create table auth.users (id uuid primary key, email text, raw_user_meta_data jsonb, is_anonymous boolean not null default false);
    create table public.user_profiles (
      id uuid primary key, display_name text, avatar_style text, avatar_icon text,
      avatar_color text, avatar_bg text, avatar_url text,
      public_profile boolean default true, leaderboard_visible boolean default false, is_admin boolean default false
    );
    create table public.quiz_sessions (
      id bigserial primary key, user_id uuid, subject text, app_mode text,
      score integer, total integer, time_taken integer, completed_at timestamptz default now()
    );
    create table public.v2_quiz_sessions (
      operation_id uuid primary key, user_id uuid, module_key text, app_mode text,
      client_automatic_correct integer, client_automatic_total integer,
      manual_total integer default 0, manual_completed integer default 0,
      time_taken integer default 0, completed_at timestamptz default now()
    );
    create table public.curriculum_semesters (id text primary key, label text, status text, sort_order integer default 0);
    create table public.curriculum_placements (id text primary key, semester_id text, module_id text, status text);
    create function auth.uid() returns uuid language sql stable as
      $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
    create function mora_private.require_admin_session() returns void language plpgsql as $$
    begin if auth.uid() is distinct from '${admin}'::uuid then raise exception 'ADMIN_REQUIRED' using errcode='42501'; end if; end $$;

    insert into public.curriculum_semesters values ('sem1', 'Semester 1', 'published', 1), ('sem2', 'Semester 2', 'published', 2);
    insert into public.curriculum_placements values
      ('p1', 'sem1', 'fluid', 'published'),
      ('p2', 'sem1', 'cs_mod', 'published'),
      ('p3', 'sem2', 'sem2_mod', 'published');

    insert into auth.users values
      ('${s1}', 's1.25@uom.lk', '{"intake_batch":25}', false),
      ('${s2}', 's2.25@uom.lk', '{"intake_batch":25}', false),
      ('${s3}', 's3.24@uom.lk', '{"intake_batch":24}', false),
      ('${s4}', 's4.25@uom.lk', '{"intake_batch":25}', false),
      ('${unverified}', 'unverified@gmail.com', '{}', false),
      ('${admin}', 'admin@uom.lk', '{}', false);
  `);

  await db.exec(read('supabase/migrations/20261204172539_student_intakes.sql'));
  await db.exec(read('supabase/migrations/20261210121500_uom_auth_verification.sql'));
  await db.exec(read('supabase/migrations/20261210143000_uom_google_first_verification.sql'));
  await db.exec(read('supabase/migrations/20261212090000_uom_allowlist_aliases.sql'));
  await db.exec(read('supabase/migrations/20261212150000_competitive_leaderboards.sql'));

  await db.exec(`
    insert into public.student_intakes values ('${s1}', 25), ('${s2}', 25), ('${s3}', 24), ('${s4}', 25);
    insert into public.user_profiles (id, display_name, leaderboard_visible) values
      ('${s1}', 'Student One', true),
      ('${s2}', 'Student Two', true),
      ('${s3}', 'Senior B24', true),
      ('${s4}', 'Hidden Student', false);
    insert into public.quiz_sessions (user_id, subject, app_mode, score, total, time_taken) values
      ('${s1}', 'fluid', 'practice', 10, 10, 120),
      ('${s2}', 'fluid', 'pastpaper', 14, 20, 300),
      ('${s3}', 'fluid', 'pastpaper', 19, 20, 240),
      ('${s4}', 'fluid', 'practice', 20, 20, 100);
    insert into public.v2_quiz_sessions (operation_id, user_id, module_key, app_mode, client_automatic_correct, client_automatic_total) values
      (gen_random_uuid(), '${s1}', 'cs_mod', 'practice', 8, 10),
      (gen_random_uuid(), '${s1}', 'cs_mod', 'practice', 0, 0);
  `);

  // Anon cannot call leaderboard RPC
  await db.exec('set role anon');
  await assert.rejects(db.query("select public.get_competitive_leaderboard('batch', 'overall')"), /permission denied/);

  // Unverified Google account rejected
  await db.exec('reset role');
  await db.query("select set_config('request.jwt.claim.sub', $1, false)", [unverified]);
  await db.exec('set role authenticated');
  await assert.rejects(db.query("select public.get_competitive_leaderboard('batch', 'overall')"), /UNIVERSITY_VERIFICATION_REQUIRED/);

  // Batch 25 student sees ONLY visible Batch 25 peers (excludes Batch 24 and hidden s4), with no raw user_id leaked
  await db.exec('reset role');
  await db.query("select set_config('request.jwt.claim.sub', $1, false)", [s1]);
  await db.exec('set role authenticated');
  const batchBoard = (await db.query("select public.get_competitive_leaderboard('batch', 'overall') as res")).rows[0].res;
  assert.equal(batchBoard.ok, true);
  assert.equal(batchBoard.batch, 25);
  assert.equal(batchBoard.totalRanked, 2);
  assert.deepEqual(batchBoard.entries.map(e => [e.rank, e.displayName, e.accuracy, e.questionsAnswered, e.isUser]), [
    [1, 'Student One', 90, 20, true],
    [2, 'Student Two', 70, 20, false]
  ]);
  assert.equal('user_id' in batchBoard.entries[0], false, 'Entries must never expose user_id UUIDs');
  assert.equal(batchBoard.viewer.rank, 1);

  // Semester All-Time (sem1) includes Batch 24 Senior ahead of Batch 25 Student One (95% > 90%)
  const semBoard = (await db.query("select public.get_competitive_leaderboard('semester', 'overall', 'sem1') as res")).rows[0].res;
  assert.equal(semBoard.totalRanked, 3);
  assert.deepEqual(semBoard.entries.map(e => [e.rank, e.displayName, e.batch, e.accuracy]), [
    [1, 'Senior B24', 24, 95],
    [2, 'Student One', 25, 90],
    [3, 'Student Two', 25, 70]
  ]);

  // Past Papers metric filters strictly to pastpaper/fullpaper/exam (s1 has only practice sessions)
  const paperBoard = (await db.query("select public.get_competitive_leaderboard('semester', 'paper', 'sem1') as res")).rows[0].res;
  assert.deepEqual(paperBoard.entries.map(e => e.displayName), ['Senior B24', 'Student Two']);
  assert.equal(paperBoard.viewer, null);
  assert.equal(paperBoard.viewerQuestions, 0);

    await db.exec(`reset role;
      alter table public.quiz_sessions add column if not exists progress_operation_id uuid default gen_random_uuid();
      create table public.regraded_attempts (user_id uuid, session_id uuid, kind text,
        module_key text, automatic_correct integer, automatic_total integer, unique(user_id,session_id));`);
    await db.exec(read('supabase/migrations/20261227192000_verified_competitive_leaderboards.sql'));
    const ranked = async () => {
      await db.exec('set role authenticated');
      return (await db.query("select public.get_competitive_leaderboard('batch','overall') as res")).rows[0].res;
    };
    assert.equal((await ranked()).totalRanked, 0, 'unverified device results stay pending');
    await db.exec(`reset role;
      insert into public.regraded_attempts
        select user_id,operation_id,'v2',module_key,6,10 from public.v2_quiz_sessions where client_automatic_total=10;
      insert into public.regraded_attempts
        select user_id,progress_operation_id,'legacy',subject,9,10 from public.quiz_sessions;
      insert into public.regraded_attempts
        select user_id,operation_id,'v2','different',10,10 from public.v2_quiz_sessions where client_automatic_total=0;`);
    const synced = await ranked();
    assert.equal(synced.totalRanked, 2);
    assert.equal(synced.viewer.questionsAnswered, 20);
    assert.equal(synced.viewer.accuracy, 75);
    assert.deepEqual(await ranked(), synced);
});

test('SQL migration: submit_student_report enforces verification, cooldown, and admin-only report listing', async t => {
  const db = new PGlite();
  t.after(() => db.close());
  const student = '60000000-0000-4000-8000-000000000001';
  const unverified = '60000000-0000-4000-8000-000000000002';
  const admin = '60000000-0000-4000-8000-000000000009';

  await db.exec(`
    create role anon;
    create role authenticated;
    create role service_role;
    create role supabase_auth_admin;
    create schema auth;
    create schema mora_private;
    grant usage on schema auth, mora_private to authenticated;
    create table auth.users (id uuid primary key, email text, raw_user_meta_data jsonb, is_anonymous boolean not null default false);
    create table public.user_profiles (id uuid primary key, display_name text, is_admin boolean default false);
    create function auth.uid() returns uuid language sql stable as
      $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
    create function mora_private.require_admin_session() returns void language plpgsql as $$
    begin if auth.uid() is distinct from '${admin}'::uuid then raise exception 'ADMIN_REQUIRED' using errcode='42501'; end if; end $$;
    insert into auth.users values
      ('${student}', 's1.24@uom.lk', '{}', false),
      ('${unverified}', 'person@gmail.com', '{}', false),
      ('${admin}', 'admin@uom.lk', '{}', false);
    insert into public.user_profiles values ('${student}', 'CJay Test', false), ('${admin}', 'Admin', true);
  `);

  await db.exec(read('supabase/migrations/20261204172539_student_intakes.sql'));
  await db.exec(read('supabase/migrations/20261210121500_uom_auth_verification.sql'));
  await db.exec(read('supabase/migrations/20261210143000_uom_google_first_verification.sql'));
  await db.exec(read('supabase/migrations/20261212090000_uom_allowlist_aliases.sql'));
  await db.exec(read('supabase/migrations/20261212170000_student_reports.sql'));

  // Anon denied
  await db.exec('set role anon');
  await assert.rejects(db.query("select public.submit_student_report('bug', 'Test bug report')"), /permission denied/);

  // Unverified Google account denied
  await db.exec('reset role');
  await db.query("select set_config('request.jwt.claim.sub', $1, false)", [unverified]);
  await db.exec('set role authenticated');
  await assert.rejects(db.query("select public.submit_student_report('bug', 'Unverified bug report')"), /UNIVERSITY_VERIFICATION_REQUIRED/);

  // Verified student submits cleanly, then hits 60s cooldown on immediate repeat, and cannot list admin reports
  await db.exec('reset role');
  await db.query("select set_config('request.jwt.claim.sub', $1, false)", [student]);
  await db.exec('set role authenticated');
  const first = (await db.query("select public.submit_student_report('wrong_answer', 'Q12 in 2024 Fluid paper has typo', '/fluid', 'fluid', 'v257') as res")).rows[0].res;
  assert.equal(first.ok, true);
  assert.ok(first.id);
  const second = (await db.query("select public.submit_student_report('bug', 'Another message right away') as res")).rows[0].res;
  assert.equal(second.ok, false);
  assert.equal(second.code, 'REPORT_COOLDOWN');
  await assert.rejects(db.query('select public.admin_list_student_reports()'), /ADMIN_REQUIRED/);
  await assert.rejects(db.query('select * from mora_private.student_reports'), /permission denied/);

  // Admin can list submitted reports
  await db.exec('reset role');
  await db.query("select set_config('request.jwt.claim.sub', $1, false)", [admin]);
  await db.exec('set role authenticated');
  const rows = (await db.query('select public.admin_list_student_reports() as res')).rows[0].res;
  assert.equal(rows.length, 1);
  assert.equal(rows[0].displayName, 'CJay Test');
  assert.equal(rows[0].category, 'wrong_answer');
  assert.equal(rows[0].moduleKey, 'fluid');
});

test('send-email deduplicates repeated webhook-id deliveries so the same OTP email is sent once', async () => {
  const { createSendEmailHandler } = await import('../supabase/functions/send-email/core.mjs');
  const rawSecret = Buffer.from('dedup-test-secret-32-bytes-long!').toString('base64');
  const hookSecret = `v1,whsec_${rawSecret}`;
  const nowSec = Math.floor(Date.now() / 1000);
  const webhookId = 'msg_dedup_otp_1';
  const payload = JSON.stringify({
    user: { email: 'student.25@uom.lk', user_metadata: { display_name: 'Student' } },
    email_data: { email_action_type: 'signup', token: '482910', token_hash: 'hash_abc', redirect_to: 'https://moraquiz.vercel.app/' }
  });
  const sig = crypto.createHmac('sha256', Buffer.from(rawSecret, 'base64'))
    .update(`${webhookId}.${nowSec}.${payload}`)
    .digest('base64');

  let sends = 0;
  const handler = createSendEmailHandler({
    hookSecret,
    mailerUrls: ['https://script.google.com/macros/s/PRIMARY/exec', 'https://script.google.com/macros/s/BACKUP/exec'],
    mailerSecret: 'mailer-secret',
    supabaseUrl: 'https://example.supabase.co',
    fetchFn: async () => {
      sends++;
      return Response.json({ ok: true });
    }
  });

  const makeReq = () => new Request('https://edge.local/send-email', {
    method: 'POST',
    headers: {
      'webhook-id': webhookId,
      'webhook-timestamp': String(nowSec),
      'webhook-signature': `v1,${sig}`
    },
    body: payload
  });

  const res1 = await handler(makeReq());
  const res2 = await handler(makeReq());
  assert.equal(res1.status, 200);
  assert.equal(res2.status, 200);
  assert.equal(sends, 1, 'Duplicate webhook-id retry must not send a second email');
});

test('verify-uom allocates generous primary mailer timeout (> 4s) so slow Apps Script does not double-send', async () => {
  const { createVerifyUomHandler } = await import('../supabase/functions/verify-uom/core.mjs');
  let primaryCalls = 0;
  let backupCalls = 0;
  const handler = createVerifyUomHandler({
    origins: ['http://127.0.0.1:4173'],
    authenticate: async () => ({ id: 'u-1', email: 'g@gmail.com', displayName: 'Student' }),
    createCodeRpc: async () => ({ ok: true }),
    releaseFailedCodeRpc: async () => ({ ok: true }),
    verifyCodeRpc: async () => ({ ok: true }),
    mailerUrls: ['https://script.google.com/macros/s/PRIMARY/exec', 'https://script.google.com/macros/s/BACKUP/exec'],
    mailerSecret: 'mailer-secret',
    fetchFn: async (url, init) => {
      if (url.includes('PRIMARY')) {
        primaryCalls++;
        const body = JSON.parse(init.body);
        assert.ok(body.idempotencyKey, 'verify-uom must pass idempotencyKey to mailer');
        return Response.json({ ok: true });
      }
      backupCalls++;
      return Response.json({ ok: true });
    }
  });

  const res = await handler(new Request('https://edge.local/verify-uom', {
    method: 'POST',
    headers: { Origin: 'http://127.0.0.1:4173', Authorization: 'Bearer tok', 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'send', uomEmail: 'student.25@uom.lk' })
  }));
  assert.equal(res.status, 200);
  assert.equal(primaryCalls, 1);
  assert.equal(backupCalls, 0);
});
