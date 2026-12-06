// User-controlled authenticator enrollment. Backend policy is authoritative.
(function () {
  'use strict';
  let state = { phase: 'idle' }, sequence = 0, active = null, expiryTimer;
  const owner = () => typeof getUserId === 'function' ? getUserId() : null;
  const generation = () => typeof authGeneration === 'number' ? authGeneration : 0;
  const admin = () => typeof isAdmin === 'function' && isAdmin() && !!owner();
  const same = s => s.owner === owner() && s.generation === generation() && admin();
  const current = s => active === s && s.host.isConnected && same(s);
  const notify = () => window.dispatchEvent(new Event('mora-admin-security-changed'));
  function canAccess() {
    return admin() && same(state) && state.phase === 'ready' && state.allowed === true &&
      (!state.required || state.expiresAt > Date.now());
  }
  function isChecking() { return state.phase === 'loading' && same(state); }
  function unmount() {
    if (active) { active.host.replaceChildren(); active = null; }
  }
  function reset() { sequence++; clearTimeout(expiryTimer); unmount(); state = { phase: 'idle' }; notify(); }
  async function refresh() {
    const s = { owner: owner(), generation: generation() }, request = ++sequence;
    if (!admin()) { state = { ...s, phase: 'denied' }; notify(); return; }
    if (!canAccess()) { state = { ...s, phase: 'loading' }; notify(); }
    const controller = new AbortController(), timer = setTimeout(() => controller.abort(), 10000);
    try {
      const { data: sessionData, error: sessionError } = await Promise.race([
        _sb.auth.getSession(), new Promise((_, reject) => controller.signal.addEventListener('abort', () => reject(Error('TIMEOUT')), { once: true }))
      ]);
      if (sessionError || sessionData?.session?.user?.id !== s.owner) throw Error('SESSION_UNAVAILABLE');
      const { data, error } = await _sb.rpc('admin_security_status').abortSignal(controller.signal);
      if (error) {
        // A genuinely older backend remains compatible. This is explicitly shown
        // as unconfirmed, never as MFA protection. An already-required gate fails closed.
        if (error.code === 'PGRST202' && /admin_security_status/.test(error.message || '')) {
          if (state.required || knownRequired) throw Error('POLICY_UNAVAILABLE');
          s.installed = false; s.required = false; s.allowed = true;
        } else throw error;
      } else {
        if (!data || typeof data.required !== 'boolean' || typeof data.allowed !== 'boolean' || typeof data.isAdmin !== 'boolean')
          throw Error('INVALID_POLICY');
        s.installed = true; s.required = data.required; s.allowed = data.allowed && data.isAdmin;
      }
      s.expiresAt = Number(sessionData.session.expires_at) * 1000;
      if (same(s) && request === sequence) {
        knownRequired = !!s.required;
        state = { ...s, phase: 'ready' }; notify();
        clearTimeout(expiryTimer);
        if (s.required && s.allowed) {
          expiryTimer = setTimeout(() => { state = { ...state, phase: 'expired' }; notify(); }, Math.max(0, Math.min(2147483647, s.expiresAt - Date.now())));
          expiryTimer?.unref?.();
        }
      }
    } catch (_) {
      if (same(s) && request === sequence) { state = { ...s, phase: 'error' }; notify(); }
    } finally { clearTimeout(timer); }
  }
  let knownRequired = false;
  function sessionChanged() {
    if (!admin()) { reset(); return; }
    state = { phase: 'idle' };
    return refresh();
  }
  function render() {
    return '<section id="mora-admin-security"><h2 class="mora-admin-page-title">Security</h2>' +
      '<p class="mora-admin-description">Manage authenticator access and review the backend policy.</p>' +
      '<div class="mora-admin-grid admin-security-grid"><section class="mora-admin-card">' +
      '<div class="mora-admin-card-head"><div><h3>Authenticator</h3>' +
      '<p>Use an authenticator app for a second verification step.</p></div>' +
      '<span class="mora-admin-icon-badge" aria-hidden="true">' +
      '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span></div>' +
      '<div data-factors></div><button type="button" class="mora-admin-primary" data-enroll>Add authenticator</button>' +
      '<div data-setup></div><p data-message role="status" aria-live="polite"></p>' +
      '<p class="mora-admin-footnote">Enrollment signs out other sessions after verification.</p></section>' +
      '<div class="mora-admin-stack"><section class="mora-admin-card">' +
      '<div class="mora-admin-card-heading"><h3>Backend policy</h3>' +
      '<span class="mora-admin-status is-pending" data-verdict>Checking policy</span></div>' +
      '<p data-policy role="status">Checking backend policy…</p></section>' +
      '<section class="mora-admin-card"><h3>Recovery and status</h3>' +
      '<p>Keep secure backup access to your authenticator. Password reset does not remove MFA.</p>' +
      '<p>Before enforcement, confirm that a secured Supabase project owner can restore access. The app has no recovery bypass.</p>' +
      '<button type="button" data-refresh>Refresh security status</button></section></div></div></section>';
  }
  async function mount(host) {
    unmount();
    const s = { host, owner: owner(), generation: generation(), busy: false, pending: null, attempt: 0 };
    active = s;
    host.innerHTML = render();
    const find = selector => host.querySelector(selector);
    const message = text => { if (current(s)) find('[data-message]').textContent = text; };
    function status() {
      if (!current(s)) return;
      find('[data-policy]').textContent = state.phase === 'error' ? 'Could not confirm backend policy. Admin tools are locked. Retry when online.' :
        state.phase === 'expired' ? 'Session expired. Sign in again, then verify your authenticator.' :
        state.phase !== 'ready' ? 'Checking backend policy…' : !state.installed ?
        'Backend policy is not installed or cannot be confirmed. Authenticator enrollment is optional; enforcement is not confirmed.' :
        !state.required ? 'Backend enforcement is disabled. Enrollment alone does not enforce admin MFA.' :
        canAccess() ? 'Second factor verified. Admin tools are available.' : 'Backend requires a second factor. Verify below to unlock admin tools.';
      const badge = find('[data-verdict]');
      const [label, tone] = state.phase === 'error' ? ['Admin tools locked', 'blocked'] :
        state.phase === 'expired' ? ['Session expired', 'blocked'] :
        state.phase !== 'ready' ? ['Checking policy', 'pending'] :
        !state.installed ? ['Policy unconfirmed', 'pending'] :
        !state.required ? ['Enforcement disabled', 'pending'] :
        canAccess() ? ['Verified', 'ready'] : ['Verification required', 'pending'];
      badge.textContent = label;
      badge.className = 'mora-admin-status is-' + tone;
    }
    s.update = status;
    // Isolate MFA SDK writes until owner/generation are checked. The main auth
    // mutex serializes adoption with sign-in/out; no seed enters durable storage.
    async function action(work) {
      if (!current(s) || s.busy) return;
      s.busy = true; const attempt = ++s.attempt;
      for (const b of host.querySelectorAll('button')) b.disabled = true;
      try {
        await runAuthMutation(async () => {
          if (!current(s) || attempt !== s.attempt) return;
          const { data, error } = await _sb.auth.getSession();
          if (error || data?.session?.user?.id !== s.owner) throw Error('SESSION_UNAVAILABLE');
          const client = supabase.createClient(SUPABASE_URL, SUPABASE_ANON, {
            auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
            global: { fetch: (url, options) => fetch(url, { ...options, signal: AbortSignal.timeout(8000) }) }
          });
          const initialized = await client.auth.setSession({ access_token: data.session.access_token, refresh_token: data.session.refresh_token });
          if (initialized.error) throw initialized.error;
          if (!current(s) || attempt !== s.attempt) return;
          await work(client, () => current(s) && attempt === s.attempt);
        });
      } catch (_) { message('Could not complete setup or verification. Check the current six-digit code, connection and account. Refresh security status before retrying.'); }
      finally {
        if (current(s)) {
          s.busy = false;
          for (const b of host.querySelectorAll('button')) b.disabled = false;
          status();
        }
      }
    }
    function codeForm(factorId, box) {
      const form = document.createElement('form'), label = document.createElement('label');
      label.textContent = 'Six-digit authenticator code ';
      const input = document.createElement('input'); input.type = 'text'; input.inputMode = 'numeric';
      input.autocomplete = 'one-time-code'; input.pattern = '[0-9]{6}'; input.maxLength = 6; input.required = true;
      label.appendChild(input); form.appendChild(label);
      const submit = document.createElement('button'); submit.type = 'submit'; submit.className = 'mora-admin-primary'; submit.textContent = 'Verify authenticator'; form.appendChild(submit);
      form.addEventListener('submit', event => {
        event.preventDefault();
        if (!current(s) || s.busy) return;
        const code = input.value.trim(); input.value = '';
        if (!/^[0-9]{6}$/.test(code)) { message('Enter the six-digit code from your authenticator.'); return; }
        action(async (client, valid) => {
          const { data, error } = await client.auth.mfa.challengeAndVerify({ factorId, code });
          if (error) throw error;
          if (!valid()) return;
          if (!data?.access_token || !data.refresh_token || data.user?.id !== s.owner) throw Error('INVALID_VERIFICATION');
          find('[data-setup]').replaceChildren(); s.pending = null;
          const adopted = await _sb.auth.setSession({ access_token: data.access_token, refresh_token: data.refresh_token });
          if (adopted.error) throw adopted.error;
          if (!valid()) return;
          await refresh(); await factors();
          message('Authenticator verified. Keep your backup secure. This does not switch on backend enforcement.');
        });
      });
      box.appendChild(form);
    }
    async function factors() {
      const request = s.factorRequest = (s.factorRequest || 0) + 1;
      let timer;
      const { data, error } = await Promise.race([
        _sb.auth.mfa.listFactors(), new Promise((_,reject) => { timer=setTimeout(() => reject(Error('TIMEOUT')),10000); })
      ]).finally(() => clearTimeout(timer));
      if (!current(s) || request !== s.factorRequest) return;
      const box = find('[data-factors]'); box.replaceChildren();
      if (error) { message('Could not load authenticator factors. Retry when online.'); return; }
      const rows = data?.all || [];
      if (!rows.length) box.textContent = 'No authenticator enrolled yet.';
      for (const factor of rows.filter(f => f.factor_type === 'totp')) {
        const row = document.createElement('div'), text = document.createElement('p');
        text.textContent = factor.status === 'verified' ? 'Verified authenticator: ' + (factor.friendly_name || 'Authenticator') : 'Unfinished authenticator setup';
        row.appendChild(text);
        if (factor.status === 'verified') codeForm(factor.id, row);
        else {
          const remove = document.createElement('button'); remove.type = 'button'; remove.textContent = 'Delete unfinished setup';
          remove.addEventListener('click', () => action(async (client, valid) => {
            const result = await client.auth.mfa.unenroll({ factorId: factor.id });
            if (result.error) throw result.error;
            if (valid()) { if (s.pending === factor.id) { s.pending = null; find('[data-setup]').replaceChildren(); } await factors(); message('Unfinished setup removed.'); }
          })); row.appendChild(remove);
        }
        box.appendChild(row);
      }
    }
    find('[data-enroll]').addEventListener('click', () => action(async (client, valid) => {
      if (s.pending) { message('Complete or delete the unfinished setup before adding another.'); return; }
      const { data, error } = await client.auth.mfa.enroll({ factorType: 'totp', friendlyName: 'Mora Quiz ' + new Date().toISOString() });
      if (error) throw error;
      if (!valid()) return;
      if (!data?.id || !/^[A-Z2-7]{16,128}$/.test(data.totp?.secret || '')) throw Error('INVALID_ENROLLMENT');
      s.pending = data.id;
      const setup = find('[data-setup]'); setup.replaceChildren();
      const hint = document.createElement('p'); hint.textContent = 'Scan privately with your authenticator, or enter this setup key. Never send the key or QR code to support.';
      const img = document.createElement('img'); img.alt = 'Private authenticator setup QR code'; img.width = 220; img.height = 220;
      const qr = data.totp.qr_code;
      if (typeof qr === 'string' && qr.length < 262144 && qr.startsWith('data:image/svg+xml')) img.src = qr;
      const secret = document.createElement('code'); secret.textContent = data.totp.secret;
      setup.append(hint, img, secret); codeForm(data.id, setup);
      await factors(); message('Setup is unfinished until a code is verified. Leaving this page clears the setup key from view.');
    }));
    find('[data-refresh]').addEventListener('click', async () => {
      if (s.busy) return;
      try { await refresh(); if (current(s)) await factors(); } catch (_) { message('Could not load security status. Retry when online.'); }
    });
    status();
    try { await factors(); } catch (_) { message('Could not load authenticator factors. Retry when online.'); }
  }
  window.addEventListener('mora-admin-security-changed', () => active?.update?.());
  window.addEventListener('mora-auth-ready', sessionChanged);
  window.addEventListener('focus', () => { if (admin()) refresh(); });
  window.MoraAdminSecurity = { render, mount, unmount, reset, refresh, sessionChanged, canAccess, isChecking };
})();
