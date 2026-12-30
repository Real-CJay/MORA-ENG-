// auth.js N/A Supabase authentication & data layer
// Load BEFORE quiz_app.js in index.html

// ── Supabase client ───────────────────────────────────────────────────────────
const SUPABASE_URL  = 'https://zjjvtqcuaqyccxdklvbs.supabase.co';
const SUPABASE_ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpqanZ0cWN1YXF5Y2N4ZGtsdmJzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODAyMTE4OTIsImV4cCI6MjA5NTc4Nzg5Mn0.B7Hqy5w0HZlJZZAtAnoxztaZsl7qIUdRdigCiHWR90M';

const AUTH_REMEMBER_KEY = 'eq_auth_remember_me';
const UOM_EMAIL_RE = /^[a-z0-9._%+-]+@uom\.lk$/i;
const GUEST_ID_KEY = 'mora_guest_id_v1';
const GUEST_SESSIONS_KEY = 'mora_guest_quiz_sessions_v1';
const GUEST_ACCEPTED_KEY = 'mora_guest_mode_accepted_v1';
const GUEST_COMPLETED_KEY = 'mora_guest_completed_quizzes_v1';
const GUEST_REMIND_AFTER_KEY = 'mora_guest_signin_remind_after_v1';
const GUEST_IMPORTED_KEY = 'mora_guest_progress_imported_v1';
const GUEST_V2_ANSWERS_PREFIX = 'mora_guest_v2_answers_v1_';
const GUEST_V2_SESSIONS_PREFIX = 'mora_guest_v2_sessions_v1_';
const authStorage = {
  getItem(key) {
    return sessionStorage.getItem(key) ?? localStorage.getItem(key);
  },
  setItem(key, value) {
    if (localStorage.getItem(AUTH_REMEMBER_KEY) === '0') {
      localStorage.removeItem(key);
      sessionStorage.setItem(key, value);
    } else {
      sessionStorage.removeItem(key);
      localStorage.setItem(key, value);
    }
  },
  removeItem(key) {
    localStorage.removeItem(key);
    sessionStorage.removeItem(key);
  }
};

const _recoveryLinkParams = new URLSearchParams(location.hash.slice(1));
const _authSearchParams = new URLSearchParams(location.search);
let _sb = null;
try {
  _sb = supabase.createClient(SUPABASE_URL, SUPABASE_ANON, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
      storage: authStorage
    }
  });
} catch { /* bootAuth presents a retry dialog. */ }

// ── Auth state ────────────────────────────────────────────────────────────────
let authUser    = null;   // supabase user object, null = guest
let authReady   = false;  // true once initial session check is done
let userProfile = null;   // cached user_profiles row (includes is_admin)
let _dbPermissionWarned = false;
let _authRefreshInFlight = null;
let _authRefreshLastAttempt = 0;   // timestamp of last refreshSession call
let _authStateSubscribed = false;
let authGeneration = 0;
let _authMutationTail = Promise.resolve();
// Serialize user-initiated account changes with MFA session adoption, including
// across tabs in browsers with Web Locks. Background same-owner refresh remains SDK-managed.
function runAuthMutation(work) {
  if (typeof navigator !== 'undefined' && navigator.locks)
    return navigator.locks.request('mora-account-mutation', work);
  const next = _authMutationTail.then(work, work);
  _authMutationTail = next.catch(() => {});
  return next;
}
let _passwordRecoveryActive = false;
let _uomVerifyCache = null;
let _eligibilityRequest = null;
let _activatedGeneration = -1;
let _bootInProgress = true;

function studentAccessPending() {
  return !!authUser && (_passwordRecoveryActive || !_uomVerifyCache?.verified);
}

function coverStudentArea() {
  for (const el of document.querySelectorAll('#app, .nav-bar')) {
    if (!el.inert) {
      el.dataset.authBlocked = '1';
      el.inert = true;
    }
  }
  const app = document.getElementById('app');
  if (!app) return;
  // Preserve neutral startup skeletons in place (zero student data, zero collapse/pulse restart).
  if (app.firstElementChild?.matches?.('[data-home-loading], [data-study-loading]')) return;
  app.innerHTML =
    '<section class="study-home study-home-skeleton" data-home-loading aria-busy="true">' +
    '<p class="study-home-loading-status" role="status">Checking your account…</p>' +
    '<div class="study-home-skeleton-greeting" aria-hidden="true"></div>' +
    '<div class="study-home-grid" aria-hidden="true"><div></div><div></div></div>' +
    '</section>';
}

function activateAccount() {
  if (studentAccessPending() || _activatedGeneration === authGeneration) return;
  _activatedGeneration = authGeneration;
  authReady = true;
  if (isLoggedIn() && !_learningSnapshotCache && typeof moraSwrHydrateSnapshot === 'function') {
    moraSwrHydrateSnapshot(getUserId());
  }
  for (const el of document.querySelectorAll('[data-auth-blocked]')) {
    el.inert = false;
    delete el.dataset.authBlocked;
  }
  const modal = document.getElementById('authModal');
  if (modal?.dataset.googleOnboarding || (isLoggedIn() && modal && (!_bootInProgress || !modal.dataset.hasAuthError))) closeMoraAuthModal();
  window.dispatchEvent(new Event('mora-auth-ready'));
  window.MoraAdminSecurity?.sessionChanged();
  if (!_bootInProgress) {
    renderAuthPill();
    renderApp();
    if (isLoggedIn()) loadCurrentSubjectHistory().catch(() => {});
  }
  if (isLoggedIn()) {
    refreshUserProfileInBackground(!_bootInProgress);
    void finishStudentSignIn(authGeneration);
  }
}
function setAuthUser(user) {
  if (authUser?.id !== user?.id || authUser?.email !== user?.email) {
    const previousUserId = authUser?.id || null;
    const recheckIdentity = !!user && user.id === authUser?.id;
    if (recheckIdentity) setTimeout(() => {
      if (authUser?.id === user.id && !authReady && !_bootInProgress) void checkUomVerification();
    }, 0);
    authReady = false;
    _eligibilityRequest = null;
    if (user) coverStudentArea();
    if (_passwordRecoveryActive) closeMoraAuthModal({ fromPopstate:true, discard:true });
    window.MoraAdminSecurity?.reset();
    window.MoraCurriculum?.invalidate();
    window.MoraAdminTabs?.close();
    window.MoraPublishedContentTransport?.clearCache?.();
    releaseV2HistoryEntries();
    authGeneration++;
    _passwordRecoveryActive = false;
    _uomVerifyCache = null;
    if (typeof closeUomVerifyModal === 'function') closeUomVerifyModal();
    userProfile = null;
    _learningSnapshotCache = null;
    _learningSnapshotInFlight = null;
    _v2HistoryInFlight.clear();
    _historyInFlight.clear();
    if (previousUserId && (!user || user.id !== previousUserId)) {
      moraSwrClearOwner(previousUserId);
      if (!user) moraSwrClearAll();
    }
    _perfCache = {};
    Object.keys(_flagsCache).forEach(key => delete _flagsCache[key]);
    if (typeof answerHistory !== 'undefined') answerHistory = {};
  }
  authUser = user || null;
}

const _AUTH_REFRESH_COOLDOWN_MS = 30000; // never refresh more than once per 30 s

function dbIsPermissionError(error) {
  return error && (error.code === '42501' || /permission denied/i.test(error.message || ''));
}

function dbWarnOnce(label, error) {
  if (dbIsPermissionError(error)) {
    if (!_dbPermissionWarned) {
      _dbPermissionWarned = true;
      console.warn('Supabase permissions need the latest SQL migration. The app will continue with local/empty progress until grants are applied.');
    }
    return;
  }
  if (error) console.warn(label + ':', error.message || error);
}

async function dbRefreshSessionForRetry() {
  if (isGuest()) return false;
  // Rate-limit manual refresh calls so we never trigger a 429
  const now = Date.now();
  if (now - _authRefreshLastAttempt < _AUTH_REFRESH_COOLDOWN_MS) return false;
  if (!_authRefreshInFlight) {
    _authRefreshLastAttempt = now;
    _authRefreshInFlight = _sb.auth.refreshSession()
      .then(({ data, error }) => {
        if (error || !data?.session?.user) return false;
        setAuthUser(data.session.user);
        return true;
      })
      .catch(() => false)
      .finally(() => { _authRefreshInFlight = null; });
  }
  return _authRefreshInFlight;
}

async function dbRun(label, buildQuery) {
  let result = await buildQuery();
  if (dbIsPermissionError(result?.error) && await dbRefreshSessionForRetry()) {
    result = await buildQuery();
  }
  if (result?.error) dbWarnOnce(label, result.error);
  return result || {};
}

async function loadUserProfile() {
  if (isGuest()) { userProfile = null; return; }
  const generation = authGeneration, uid = getUserId();
  const { data } = await dbRun('loadUserProfile', () => _sb.from('user_profiles')
    .select('display_name, is_admin, avatar_color, avatar_bg, avatar_icon, avatar_style, avatar_url')
    .eq('id', uid)
    .single());
  if (generation === authGeneration) {
    userProfile = data || null;
    if (uid && typeof moraSwrWrite === 'function') {
      moraSwrWrite('admin-tab-hint', uid, data?.is_admin === true, 1024);
    }
  }
}

function refreshUserProfileInBackground(shouldRender = false) {
  if (isGuest()) {
    userProfile = null;
    if (shouldRender) renderAuthPill();
    return;
  }
  const generation = authGeneration;
  loadUserProfile()
    .catch(() => { if (generation === authGeneration) userProfile = null; })
    .finally(() => {
      if (generation !== authGeneration) return;
      window.MoraAdminTabs?.checkAccess();
      renderAuthPill();
      if (shouldRender && typeof renderApp === 'function') renderApp();
    });
}

function isAdmin() { return userProfile?.is_admin === true; }
// UI-only tab hint while live userProfile is still fetching on boot.
// Never grants access: clicking Admin and all admin routes/RPCs still require live isAdmin() + MFA.
function hasAdminTabHint() {
  if (userProfile !== null) return userProfile?.is_admin === true;
  const uid = getUserId();
  return Boolean(uid && typeof moraSwrRead === 'function' && moraSwrRead('admin-tab-hint', uid)?.data === true);
}

// Called once on page load N/A resolves current session
async function initAuth() {
  if (!_sb) throw Error('Account client unavailable');
  if (!_authStateSubscribed) {
    _authStateSubscribed = true;
    _sb.auth.onAuthStateChange((event, session) => {
      const previous = authGeneration;
      setAuthUser(session?.user);
      const generation = authGeneration;
      if (event === 'PASSWORD_RECOVERY' && session?.user) {
        _passwordRecoveryActive = true;
        coverStudentArea();
        _activatedGeneration = -1;
        authReady = false;
      }
      // Never await a second SDK operation within its auth lock.
      setTimeout(() => {
        if (generation !== authGeneration || _bootInProgress) return;
        if (_passwordRecoveryActive) {
          if (!document.getElementById('authModal')?.dataset.recovery) showAuthModal('recovery');
          return;
        }
        if (generation !== previous || !authReady) {
          if (isGuest()) activateAccount();
          else void checkUomVerification();
        } else if (event !== 'INITIAL_SESSION') {
          window.MoraAdminSecurity?.sessionChanged();
          refreshUserProfileInBackground(false);
        }
      }, 0);
    });
  }
  let timer;
  const {data, error} = await Promise.race([
    _sb.auth.getSession(),
    new Promise((_,reject) => { timer=setTimeout(() => reject(Error('Session timed out')),15000); })
  ]).finally(() => clearTimeout(timer));
  if (error) throw error;
  const session = data?.session;
  setAuthUser(session?.user);
  const callbackError = [_recoveryLinkParams,_authSearchParams].find(p => p.has('error') || p.has('error_code'));
  const recoveryLink = _recoveryLinkParams.get('type') === 'recovery';
  // The SDK can finish parsing the fragment before the event listener is installed.
  // A URL marker alone must never turn an unrelated session into a recovery session.
  const matchesRecovery = recoveryLink && session?.access_token &&
    session.access_token === _recoveryLinkParams.get('access_token');
  if (callbackError || recoveryLink) {
    if (canUseAuthHistory()) history.replaceState(history.state || {}, '', location.pathname || '/');
    _authReturnPath = '/';
  }
  for (const key of ['access_token','refresh_token','provider_token','provider_refresh_token']) _recoveryLinkParams.delete(key);
  if (callbackError) {
    const type = callbackError.get('type');
    const expired = callbackError.get('error_code') === 'otp_expired';
    if (type === 'recovery') showAuthModal('reset', 'This link expired. Request a new password reset link.');
    else showAuthModal('login', expired
      ? 'This link expired. Use the latest email or request a new confirmation.'
      : 'Sign-in was cancelled or could not finish. Please try again.', {canResend:expired});
  } else if (authUser && (_passwordRecoveryActive || matchesRecovery)) {
    _passwordRecoveryActive = true;
    showAuthModal('recovery');
  } else if (recoveryLink) {
    showAuthModal('reset', 'This recovery link could not be verified. Request a new link.');
  }
  while (authUser && !_passwordRecoveryActive) {
    const generation = authGeneration;
    await checkUomVerification();
    if (generation === authGeneration) break;
  }
  if (!authUser) activateAccount();
  if (_passwordRecoveryActive && !document.getElementById('authModal')) showAuthModal('recovery');
  _bootInProgress = false;
}

function isGuest()    { return authUser === null; }
function isLoggedIn() { return !!authUser && !studentAccessPending(); }
function getUserId()  { return isLoggedIn() ? authUser.id : null; }
function getDisplayName() {
  return String(authUser?.user_metadata?.display_name
      || authUser?.email?.split('@')[0]
      || 'User');
}

function guestJsonRead(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch(e) {
    return fallback;
  }
}

function guestJsonWrite(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function getGuestId() {
  try {
    let id = localStorage.getItem(GUEST_ID_KEY);
    if (!id) {
      const rand = (window.crypto?.randomUUID?.() || (Date.now().toString(36) + Math.random().toString(36).slice(2)));
      id = 'guest_' + rand.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 48);
      localStorage.setItem(GUEST_ID_KEY, id);
    }
    return id;
  } catch(e) {
    return 'guest_fallback';
  }
}

function getGuestHistoryKey(subject) {
  const subjectDef = typeof SUBJECTS !== 'undefined' ? SUBJECTS[subject] : null;
  return subjectDef?.historyKey || ('mora_guest_answer_history_' + subject);
}

function getGuestHistory(subject) {
  return guestJsonRead(getGuestHistoryKey(subject), {});
}

function saveGuestHistory(subject, history) {
  guestJsonWrite(getGuestHistoryKey(subject), history || {});
}

function getGuestSessions() {
  return guestJsonRead(GUEST_SESSIONS_KEY, []);
}

function saveGuestSessions(sessions) {
  guestJsonWrite(GUEST_SESSIONS_KEY, sessions || []);
}

function getGuestV2Answers() {
  const rows=guestJsonRead(GUEST_V2_ANSWERS_PREFIX + getGuestId(), {});
  return rows&&typeof rows==='object'&&!Array.isArray(rows)?rows:{};
}
function saveGuestV2Answers(rows) { guestJsonWrite(GUEST_V2_ANSWERS_PREFIX + getGuestId(), rows); }
function getGuestV2Sessions() {
  const rows=guestJsonRead(GUEST_V2_SESSIONS_PREFIX + getGuestId(), []);
  return Array.isArray(rows)?rows:[];
}
function saveGuestV2Sessions(rows) { guestJsonWrite(GUEST_V2_SESSIONS_PREFIX + getGuestId(), rows); }

function guestModeAccepted() {
  try { return localStorage.getItem(GUEST_ACCEPTED_KEY) === '1'; } catch(e) { return false; }
}

function acceptGuestMode() {
  try {
    localStorage.setItem(GUEST_ACCEPTED_KEY, '1');
    if (!localStorage.getItem(GUEST_REMIND_AFTER_KEY)) localStorage.setItem(GUEST_REMIND_AFTER_KEY, '5');
  } catch(e) {}
}

function guestCompletedCount() {
  try { return parseInt(localStorage.getItem(GUEST_COMPLETED_KEY) || '0', 10) || 0; } catch(e) { return 0; }
}

function setGuestReminderAfter(count) {
  try { localStorage.setItem(GUEST_REMIND_AFTER_KEY, String(count)); } catch(e) {}
}

function shouldShowGuestAccountReminder() {
  if (!isGuest()) return false;
  try {
    const count = guestCompletedCount();
    const remindAfter = parseInt(localStorage.getItem(GUEST_REMIND_AFTER_KEY) || '5', 10) || 5;
    return count >= 5 && count >= remindAfter;
  } catch(e) {
    return false;
  }
}

function markGuestImported() {
  try { localStorage.setItem(GUEST_IMPORTED_KEY, getGuestId()); } catch(e) {}
}

function guestAlreadyImported() {
  try { return localStorage.getItem(GUEST_IMPORTED_KEY) === getGuestId(); } catch(e) { return false; }
}

let _guestAnalyticsRetryAt=0;
async function dbSaveGuestAnalyticsSession(session) {
  if (!session || session.analytics_sent) return false;
  if(Date.now()<_guestAnalyticsRetryAt)return false;
  try{
    const response=await fetch('/api/guest-analytics',{method:'POST',credentials:'same-origin',
      signal:AbortSignal.timeout(8000),headers:{'Content-Type':'application/json'},body:JSON.stringify({
        operationId:session.local_id,guestId:session.guest_id||getGuestId(),subject:session.subject,
        appMode:session.app_mode,score:session.score,total:session.total,timeTaken:session.time_taken,
        countdownLimit:session.countdown_limit,completedAt:session.completed_at})});
    if(!response.ok){
      if(![400,409,413].includes(response.status)){
        const seconds=Math.min(3600,Math.max(1,Number(response.headers.get('Retry-After'))||30));
        _guestAnalyticsRetryAt=Date.now()+seconds*1000;
      }
      return false;
    }
    const data=await response.json();
    return data?.operationId===session.local_id;
  }catch{_guestAnalyticsRetryAt=Date.now()+30000;return false;}
}

async function dbSyncGuestAnalytics() {
  if (!navigator.onLine) return;
  const sessions = getGuestSessions();
  let changed = false;
  for (const session of sessions) {
    if(Date.now()<_guestAnalyticsRetryAt)break;
    // Combined study path attempts are personal activity. Guest intake accepts the legacy source-specific modes.
    if(session.app_mode==='practice'||session.app_mode==='exam')continue;
    if (!session.analytics_sent && await dbSaveGuestAnalyticsSession(session)) {
      session.analytics_sent = true;
      changed = true;
    }
  }
  if (changed) {
    const sent = new Set(sessions.filter(s => s.analytics_sent).map(s => s.local_id));
    saveGuestSessions(getGuestSessions().map(s => sent.has(s.local_id) ? { ...s, analytics_sent: true } : s));
  }
}

async function finishStudentSignIn(generation) {
  const current = () => generation === authGeneration && isLoggedIn();
  try {
    await dbEnsureUserProfile(true);
  } catch {
    if (current()) showAuthToast('Your profile could not sync. Try again in Settings.', 'neutral');
  }
  if (!current()) return;
  try {
    const legacy = await dbImportGuestProgress();
    if (!current()) return;
    const v2 = await dbImportGuestV2Progress();
    if (current() && (legacy || v2)) {
      _learningSnapshotCache = null;
      _learningSnapshotInFlight = null;
      moraSwrClearOwner(getUserId());
      await loadCurrentSubjectHistory();
      if (!current()) return;
      if (state.screen === 'landing') renderApp();
      showAuthToast('Guest progress synced to your account');
    }
  } catch {
    if (current()) showAuthToast('Guest progress is still on this device. Sync will retry on sign-in.', 'neutral');
  }
}

async function dbImportGuestProgress() {
  const uid = getUserId(), generation = authGeneration, guestId = getGuestId();
  if (!uid || guestId === 'guest_fallback') return false;
  const current = () => generation === authGeneration && uid === getUserId();
  const key = 'mora_guest_import_v2_' + guestId;
  const rows = [];
  for (const subject of Object.keys(SUBJECTS)) {
    for (const [questionId,item] of Object.entries(getGuestHistory(subject))) {
      rows.push({type:'answer', occurredAt:new Date(item.timestamp || 0).toISOString(),
        payload:{subject, questionId, selected:item.selected, correct:!!item.correct,
          answerFormat:item.answerFormat || null, imported:true}});
    }
  }
  for (const session of getGuestSessions()) {
    rows.push({type:'session', occurredAt:session.completed_at, localId:session.local_id,
      payload:{subject:session.subject, appMode:session.app_mode, score:session.score,
        total:session.total, timeTaken:session.time_taken, countdownLimit:session.countdown_limit}});
  }
  if (!rows.length) return false;
  const bound = localStorage.getItem(key + ':owner');
  if (bound && bound !== uid) return false;
  const previous = guestJsonRead(key, null);
  if (previous && previous.userId !== uid) return false;
  const manifest = await MoraProgressOutbox.getOrCreateImport(key,previous || {userId:uid,operations:[],incremental:true});
  if (!current() || manifest.userId !== uid) return false;
  // A legacy completion marker alone has no owner or operation history.
  // Do not replay unidentifiable historical rows after an IndexedDB reset.
  if (guestAlreadyImported() && manifest.incremental && !manifest.operations.length &&
      !bound) return false;
  localStorage.setItem(key + ':owner',uid);
  const owner = await MoraProgressOutbox.getOrCreateImport('mora_guest_v2_owner_'+guestId,{userId:uid});
  if (!current() || owner.userId !== uid) return false;
  // Retain pre-upgrade operation IDs, including a partially flushed first import.
  const original = manifest.operations || [];
  const operations = guestAlreadyImported() ? [] : [...original];
  for (const row of rows) {
    if (!current()) return false;
    if (original.some(op => op.type === row.type && op.occurredAt === row.occurredAt &&
      op.payload.subject === row.payload.subject && op.payload.questionId === row.payload.questionId)) continue;
    const {localId,...operation} = row;
    const receipt = key + ':' + JSON.stringify([row.type,row.payload.subject,row.payload.questionId,localId,row.occurredAt]);
    if (localStorage.getItem(receipt) === uid) continue;
    const stable = await MoraProgressOutbox.getOrCreateImport(receipt,
      {userId:uid,operation:{...operation,userId:uid,operationId:crypto.randomUUID()}});
    if (stable.userId !== uid || !current()) return false;
    operations.push({...stable.operation,receipt});
  }
  if (!operations.length) return false;
  for (const {receipt,...operation} of operations) {
    if (!current()) return false;
    await MoraProgressOutbox.enqueue(operation);
  }
  if (!current()) return false;
  const flushed=await MoraProgressOutbox.flush().catch(()=>false);
  if(!current())return false;
  if(!flushed){
    if(!MoraProgressOutbox.pending)return false;
    const remaining=new Set((await MoraProgressOutbox.pending(uid)).map(op=>op.operationId));
    if(!current()||operations.some(op=>remaining.has(op.operationId)))return false;
  }
  markGuestImported();
  for (const {receipt} of operations) if (receipt) localStorage.setItem(receipt,uid);
  return true;
}

async function dbImportGuestV2Progress() {
  const uid=getUserId(),generation=authGeneration,guestId=getGuestId();
  if (!uid || guestId === 'guest_fallback') return false;
  const operations=[...Object.values(getGuestV2Answers()),...getGuestV2Sessions(),...(await window.MoraSmart?.importOperations()||[])];
  if(!operations.length||generation!==authGeneration||uid!==getUserId())return false;
  if (typeof localStorage !== 'undefined') {
    const bound = localStorage.getItem('mora_guest_import_v2_' + guestId + ':owner');
    if (bound && bound !== uid) return false;
  }
  // Lock this guest history to its first account. New guest operations may be
  // added later; stable receipts make replay safe without a false final marker.
  const ownership=await MoraProgressOutbox.getOrCreateImport('mora_guest_v2_owner_'+guestId,{userId:uid});
  if(ownership.userId!==uid||generation!==authGeneration)return false;
  const pending = operations.filter(op => typeof localStorage === 'undefined' ||
    localStorage.getItem('mora_guest_synced_' + op.operationId) !== uid);
  if (!pending.length) return false;
  for (const operation of pending) {
    if (generation !== authGeneration || uid !== getUserId()) return false;
    await MoraProgressOutbox.enqueue({...operation,userId:uid});
  }
  if(generation!==authGeneration)return false;
  const synced=await MoraProgressOutbox.flush().catch(()=>false);
  if (!synced) {
    if(!MoraProgressOutbox.pending)return false;
    const remaining=new Set((await MoraProgressOutbox.pending(uid)).map(op=>op.operationId));
    if(pending.some(op=>remaining.has(op.operationId)))return false;
  }
  if (generation !== authGeneration || uid !== getUserId()) return false;
  if (typeof localStorage !== 'undefined') {
    for (const op of pending) localStorage.setItem('mora_guest_synced_' + op.operationId,uid);
  }
  return true;
}

// ── Sign up ───────────────────────────────────────────────────────────────────
async function authSignUp(email, password, displayName, intakeBatch) {
  window.MoraAdminSecurity?.reset();
  return runAuthMutation(async () => {
  const { data, error } = await _sb.auth.signUp({
    email, password,
    options: {
      emailRedirectTo: window.location.origin + '/',
      data: { display_name: displayName, ...(intakeBatch ? { intake_batch: intakeBatch } : {}) }
    }
  });
  if (error) throw error;
  return data;
  });
}

// ── Sign in ───────────────────────────────────────────────────────────────────
async function authSignIn(email, password) {
  window.MoraAdminSecurity?.reset();
  return runAuthMutation(async () => {
  const { data, error } = await _sb.auth.signInWithPassword({ email, password });
  if (error) throw error;
  setAuthUser(data.user);
  return data;
  });
}

// ── Sign out ──────────────────────────────────────────────────────────────────
async function authSignOut() {
  const generation = authGeneration;
  window.MoraAdminSecurity?.reset();
  return runAuthMutation(async () => {
  if (generation !== authGeneration) return;
  const { error } = await _sb.auth.signOut();
  if (error) throw error;
  if (authUser && generation !== authGeneration) return;
  moraSwrClearAll();
  setAuthUser(null);
  // Reset to landing screen
  state.screen = 'landing';
  activateAccount();
  showAuthToast('Signed out of Mora', 'neutral');
  });
}

// ── Password reset ────────────────────────────────────────────────────────────
async function authResetPassword(email) {
  const { error } = await _sb.auth.resetPasswordForEmail(email, {
    redirectTo: window.location.origin + '/'
  });
  if (error) throw error;
}

// ── Google OAuth sign-in ─────────────────────────────────────────────────────
async function authSignInWithGoogle(remember = true) {
  window.MoraAdminSecurity?.reset();
  return runAuthMutation(async () => {
    const { data, error } = await _sb.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin + '/', skipBrowserRedirect: true }
    });
    if (error || !data?.url) throw error || Error('Google sign-in is unavailable right now.');
    localStorage.setItem(AUTH_REMEMBER_KEY, remember ? '1' : '0');
    window.location.assign(data.url);
  });
}

// ── Answer History (Supabase version) ────────────────────────────────────────
// These replace the localStorage functions when user is logged in.

async function dbLoadAnswerHistory(subject) {
  if (isGuest()) return getGuestHistory(subject);
  const uid = getUserId(), generation = authGeneration;
  const pending = await window.MoraProgressOutbox.pending(uid);
  if(generation!==authGeneration||uid!==getUserId())return {};
  const { data, error } = await dbRun('dbLoadAnswerHistory', () => _sb
    .from('answer_history')
    .select('question_id, selected, correct, answered_at, answer_format')
    .eq('user_id', uid)
    .eq('subject', subject));
  const hist = {};
  (error ? [] : data || []).forEach(r => {
    hist[r.question_id] = {
      selected: r.answer_format === 'canonical-v1' ? Number(r.selected) : r.selected,
      answerFormat: r.answer_format,
      correct: r.correct,
      timestamp: new Date(r.answered_at).getTime()
    };
  });
  // Unacknowledged answers remain visible after an offline reload.
  for (const operation of pending) {
    if (operation.type !== 'answer' || operation.payload.subject !== subject) continue;
    const p = operation.payload, timestamp = Date.parse(operation.occurredAt);
    if (!hist[p.questionId] || timestamp > hist[p.questionId].timestamp) {
      hist[p.questionId] = { selected: p.selected, correct: p.correct, answerFormat: p.answerFormat, timestamp };
    }
  }
  if (generation !== authGeneration || uid !== getUserId()) return {};
  return hist;
}

async function dbSendProgressOperation(operation) {
  if (getUserId() !== operation.userId) throw new Error('Progress belongs to another account');
  if(operation.type==='regrade_attempt'){
    if(typeof window!=='undefined'&&window.location?.protocol==='http:'&&(window.location.hostname==='127.0.0.1'||window.location.hostname==='localhost')&&typeof SUPABASE_URL==='string'&&/^https:\/\//.test(SUPABASE_URL)&&!/[?&]remoteContent=1(?:&|$)/.test(window.location.search||'')){
      throw Error('Offline regrading is unavailable on localhost');
    }
    let {data,error}=await _sb.functions.invoke('offline-grade',{body:{operation}});
    // Older clients sent the player mode for full papers. Retry only a rejected
    // request whose owner, module and saved session confirm the discrepancy.
    const p=operation.payload;
    if(error?.context?.status===409 && p?.kind==='v2' && ['practice','exam'].includes(p.mode)){
      const reason=await error.context.clone().json().catch(()=>null);
      if(reason?.error==='GRADING_SESSION_MISMATCH' && getUserId()===operation.userId){
        const saved=await _sb.from('v2_quiz_sessions').select('app_mode')
          .eq('user_id',operation.userId).eq('module_key',p.moduleKey).eq('operation_id',p.sessionId).maybeSingle();
        if(!saved.error && saved.data?.app_mode==='fullpaper' && getUserId()===operation.userId){
          const corrected={...operation,payload:{...p,mode:'fullpaper'}};
          ({data,error}=await _sb.functions.invoke('offline-grade',{body:{operation:corrected}}));
        }
      }
    }
    if(error)throw error;
    if(data?.operationId!==operation.operationId||data.status!=='server_regraded')throw Error('Regrading was not acknowledged');
    if(getUserId()===operation.userId){_learningSnapshotRequest++;_learningSnapshotCache=null;if(typeof _learningSnapshotInFlight!=='undefined')_learningSnapshotInFlight=null;if(typeof _v2HistoryInFlight!=='undefined')_v2HistoryInFlight.clear();if(typeof _historyInFlight!=='undefined')_historyInFlight.clear();if(typeof moraSwrClearOwner==='function')moraSwrClearOwner(operation.userId);}
    return data;
  }
  const rpc = operation.type==='smart_attempt' ? 'save_smart_progress_operation' : ['v2_answer','v2_session'].includes(operation.type)
    ? 'save_v2_progress_operation' : 'save_progress_operation';
  const { data, error } = await _sb.rpc(rpc, { operation });
  if (error) throw error;
  return data;
}

async function queueProgress(type, payload, metadata = {}) {
  const userId = Object.prototype.hasOwnProperty.call(metadata, 'userId') ? metadata.userId : getUserId();
  if (!userId) throw new Error('A signed-in progress owner is required');
  const operation = {
    operationId: metadata.operationId || crypto.randomUUID(),
    userId, occurredAt: metadata.occurredAt || new Date().toISOString(),
    type, payload
  };
  if (metadata.batch) {
    metadata.batch.operations.push(operation);
    metadata.batch.invalidate = () => {
      _learningSnapshotRequest++;
      _learningSnapshotCache = null;
      if (typeof _learningSnapshotInFlight !== 'undefined') _learningSnapshotInFlight = null;
      if (typeof _v2HistoryInFlight !== 'undefined') _v2HistoryInFlight.clear();
      if (typeof _historyInFlight !== 'undefined') _historyInFlight.clear();
      if (typeof moraSwrClearOwner === 'function') moraSwrClearOwner(userId);
    };
    return operation.operationId;
  }
  await window.MoraProgressOutbox.enqueue(operation);
  // An earlier read must not restore progress captured before this save.
  _learningSnapshotRequest++;
  _learningSnapshotCache = null;
  if (typeof _learningSnapshotInFlight !== 'undefined') _learningSnapshotInFlight = null;
  if (typeof _v2HistoryInFlight !== 'undefined') _v2HistoryInFlight.clear();
  if (typeof _historyInFlight !== 'undefined') _historyInFlight.clear();
  if (typeof moraSwrClearOwner === 'function') moraSwrClearOwner(userId);
  window.dispatchEvent(new Event('mora-progress-queued'));
  return operation.operationId;
}

async function dbSaveAnswer(subject, questionId, selected, correct, metadata = {}) {
  const owner = Object.prototype.hasOwnProperty.call(metadata, 'userId') ? metadata.userId : getUserId();
  if (!owner) {
    const hist = getGuestHistory(subject);
    hist[questionId] = { selected, correct, timestamp: Date.now(), answerFormat: metadata.answerFormat || null };
    saveGuestHistory(subject, hist);
    return;
  }
  return queueProgress('answer', {
    subject, questionId, selected, correct, answerFormat: metadata.answerFormat || null
  }, { ...metadata, userId: owner });
}


// ── Save quiz session on completion ──────────────────────────────────────────
async function dbSaveSession(subject, appMode, score, total, timeTaken, countdownLimit, metadata = {}) {
  const owner = Object.prototype.hasOwnProperty.call(metadata, 'userId') ? metadata.userId : getUserId();
  let sessionOperationId;
  if (!owner) {
    const sessions = getGuestSessions();
    sessions.push({
      local_id: metadata.operationId || crypto.randomUUID(), guest_id: getGuestId(),
      subject, app_mode: appMode, score, total, time_taken: timeTaken,
      countdown_limit: countdownLimit,
      completed_at: metadata.occurredAt || new Date().toISOString(), analytics_sent: false
    });
    saveGuestSessions(sessions);
    localStorage.setItem(GUEST_COMPLETED_KEY, String(guestCompletedCount() + 1));
    dbSyncGuestAnalytics().catch(() => {});
  } else {
    sessionOperationId=await queueProgress('session', { subject, appMode, score, total, timeTaken, countdownLimit }, { ...metadata, userId: owner });
  }
  window.dispatchEvent(new Event('mora-quiz-completed'));
  return sessionOperationId;
}

// V2 personal progress is separate from legacy scores and public leaderboards.
// The server records responses, not trusted correctness. A queued operation is
// not a cloud acknowledgement; MoraProgressOutbox retains it until receipt.
async function dbSaveV2Answer(moduleKey, response, selfAssessment = null, metadata = {}) {
  const validId=value=>typeof value==='string'&&/^[A-Za-z0-9_-]{1,120}$/.test(value);
  const validUuid=value=>typeof value==='string'&&/^[a-f0-9-]{36}$/i.test(value);
  const linked=Object.prototype.hasOwnProperty.call(metadata,'sessionId');
  if(linked&&(!validUuid(metadata.sessionId)||!Number.isSafeInteger(metadata.position)||
      metadata.position<1||metadata.position>5000))throw new Error('Invalid V2 attempt link');
  if (!validId(moduleKey)||!validId(response?.contentVersionId)||!validId(response?.questionId)||
      response?.formatVersion !== 2 || Object.keys(response).length !== 5 ||
      !['single','multiple','numeric','text','matching','manual','self_mark'].includes(response.mode)||
      !Object.prototype.hasOwnProperty.call(response,'value')||
      (selfAssessment!==null&&(!['manual','self_mark'].includes(response.mode)||
        !['correct','partial','incorrect'].includes(selfAssessment)||!String(response.value||'').trim()))||
      new TextEncoder().encode(JSON.stringify(response)).byteLength>20000)
    throw new Error('Invalid V2 response');
  const payload = { moduleKey, contentVersionId:response.contentVersionId,
    questionId:response.questionId, response, selfAssessment };
  if(linked){payload.sessionId=metadata.sessionId;payload.position=metadata.position;}
  const owner = Object.prototype.hasOwnProperty.call(metadata,'userId') ? metadata.userId : getUserId();
  if (owner) return queueProgress('v2_answer',payload,{...metadata,userId:owner});
  const operation = { operationId:metadata.operationId||crypto.randomUUID(),type:'v2_answer',
    occurredAt:metadata.occurredAt||new Date().toISOString(),payload };
  const answers=getGuestV2Answers();
  answers[linked?operation.operationId:[moduleKey,response.contentVersionId,response.questionId].join('|')]=operation;
  saveGuestV2Answers(answers);
  return operation.operationId;
}

async function dbSaveV2Session(moduleKey,contentVersionId,appMode,summary,timeTaken,metadata={}) {
  const validId=value=>typeof value==='string'&&/^[A-Za-z0-9_-]{1,120}$/.test(value);
  const nonnegative=value=>Number.isSafeInteger(value)&&value>=0;
  if(!validId(moduleKey)||!validId(contentVersionId)||typeof appMode!=='string'||
     appMode.length<1||appMode.length>50||!summary||
     !['automaticCorrect','automaticTotal','manualTotal','manualCompleted'].every(key=>nonnegative(summary[key]))||
     summary.automaticCorrect>summary.automaticTotal||summary.manualCompleted>summary.manualTotal||
     summary.automaticTotal+summary.manualTotal<1||summary.automaticTotal+summary.manualTotal>10000||
     !nonnegative(timeTaken)||timeTaken>86400)throw new Error('Invalid V2 session');
  const payload={moduleKey,contentVersionId,appMode,automaticCorrect:summary.automaticCorrect,
    automaticTotal:summary.automaticTotal,manualTotal:summary.manualTotal,
    manualCompleted:summary.manualCompleted,timeTaken};
  if(Object.prototype.hasOwnProperty.call(metadata,'sources')){
    if(!Array.isArray(metadata.sources)||metadata.sources.length>100)
      throw new Error('Invalid V2 attempt sources');
  }
  if(metadata.sources?.length){
    if(metadata.sources.some(source=>!source||Object.keys(source).length!==4||
         !['placementId','bucket','entryId','versionId'].every(key=>typeof source[key]==='string')||
         !['pastUnit','pastPaper','targetNormal','targetHard'].includes(source.bucket)||
         ![source.placementId,source.entryId,source.versionId].every(validId))||
       metadata.sources[0].versionId!==contentVersionId)
      throw new Error('Invalid V2 attempt sources');
    payload.sources=structuredClone(metadata.sources);
  }
  if(Object.hasOwn(metadata,'assisted')){
    if(typeof metadata.assisted!=='boolean')throw new Error('Invalid V2 assisted status');
    if(metadata.assisted)payload.assisted=true;
  }
  const owner=Object.prototype.hasOwnProperty.call(metadata,'userId') ? metadata.userId : getUserId();
  if(owner){
    const receipt=await queueProgress('v2_session',payload,{...metadata,userId:owner});
    const notify=()=>{if(owner===getUserId())window.dispatchEvent?.(new Event('mora-quiz-completed'));};
    if(metadata.batch)metadata.batch.after.push(notify);
    else notify();
    return receipt;
  }
  const operation={operationId:metadata.operationId||crypto.randomUUID(),type:'v2_session',
    occurredAt:metadata.occurredAt||new Date().toISOString(),payload};
  const sessions=getGuestV2Sessions();sessions.push(operation);saveGuestV2Sessions(sessions);
  window.dispatchEvent?.(new Event('mora-quiz-completed'));
  return operation.operationId;
}

function v2AnswerRow(operation) {
  const p=operation.payload;
  return {module_key:p.moduleKey,content_version_id:p.contentVersionId,question_id:p.questionId,
    answer_mode:p.response.mode,response:p.response,self_assessment:p.selfAssessment,answered_at:operation.occurredAt};
}
function v2SessionRow(operation) {
  const p=operation.payload;
  return {operation_id:operation.operationId,module_key:p.moduleKey,content_version_id:p.contentVersionId,
    app_mode:p.appMode,client_automatic_correct:p.automaticCorrect,client_automatic_total:p.automaticTotal,
    manual_total:p.manualTotal,manual_completed:p.manualCompleted,time_taken:p.timeTaken,
    source_versions:p.sources||null,assisted:p.assisted===true,completed_at:operation.occurredAt};
}

async function dbLoadV2History(moduleKey) {
  const owner=getUserId(),generation=authGeneration;
  if(!owner)return {answers:Object.values(getGuestV2Answers()).filter(op=>op.payload.moduleKey===moduleKey).map(v2AnswerRow)
      .sort((a,b)=>Date.parse(b.answered_at)-Date.parse(a.answered_at)),
    sessions:getGuestV2Sessions().filter(op=>op.payload.moduleKey===moduleKey).map(v2SessionRow)
      .sort((a,b)=>Date.parse(b.completed_at)-Date.parse(a.completed_at))};
  const dedupMap=typeof _v2HistoryInFlight!=='undefined'?_v2HistoryInFlight:null;
  const dedupKey=owner+'|'+generation+'|'+moduleKey;
  if(dedupMap?.has(dedupKey))return dedupMap.get(dedupKey);
  let active=true,timer;
  const current=()=>{if(!active||generation!==authGeneration||owner!==getUserId())throw Error('Account changed or practice history expired');};
  const run=(async()=>{try{return await Promise.race([(async()=>{
    const pending=await window.MoraProgressOutbox.pending(owner);current();
    const [answersResult,sessionsResult]=await Promise.all([
      (async()=>{
        const data=[];
        let expected=null;
        for(;;){
          current();
          const page=await dbRun('V2 answers',()=>{
            const query=_sb.from('v2_answer_history').select('module_key,content_version_id,question_id,answer_mode,response,self_assessment,answered_at',{count:'exact'})
              .eq('user_id',owner).eq('module_key',moduleKey).order('answered_at',{ascending:false});
            return query.order('content_version_id').order('question_id').range(data.length,data.length+499);
          });
          current();
          if(page.error)return page;
          if(!Array.isArray(page.data))throw Error('Missing answer history');
          expected??=page.count;
          if(page.count!==expected)throw Error('History changed during loading. Retry.');
          data.push(...page.data);
          if(data.length===expected || (expected==null&&page.data.length<500))break;
          if(!page.data.length || (expected!=null&&data.length>expected))throw Error('Incomplete answer history');
        }
        return {data};
      })(),
      dbRun('V2 sessions',()=>_sb.from('v2_quiz_sessions').select('operation_id,module_key,content_version_id,app_mode,client_automatic_correct,client_automatic_total,manual_total,manual_completed,time_taken,completed_at')
        .eq('user_id',owner).eq('module_key',moduleKey).order('completed_at',{ascending:false}).limit(100))
    ]);
    const missingV2=error=>['42P01','PGRST205'].includes(error?.code);
    if((answersResult.error||sessionsResult.error)&&
      !(missingV2(answersResult.error)&&missingV2(sessionsResult.error)))
      throw answersResult.error||sessionsResult.error;
    current();
    const answers=new Map((answersResult.data||[]).map(row=>[[row.content_version_id,row.question_id].join('|'),row]));
    if(answers.size!==(answersResult.data||[]).length)throw Error('History changed during loading. Retry.');
    const sessions=[...(sessionsResult.data||[])];
    for(const operation of pending){
      if(operation.payload.moduleKey!==moduleKey)continue;
      if(operation.type==='v2_answer'){
        const p=operation.payload,key=[p.contentVersionId,p.questionId].join('|'),previous=answers.get(key);
        const hasValue=window.MoraV2Responses?.hasValue;
        if(hasValue && !hasValue(p.response.value))continue;
        if(!previous||(hasValue && !hasValue(previous.response?.value))||Date.parse(operation.occurredAt)>Date.parse(previous.answered_at))
          answers.set(key,v2AnswerRow(operation));
      }else if(operation.type==='v2_session'&&!sessions.some(row=>row.operation_id===operation.operationId)){
        sessions.push(v2SessionRow(operation));
      }
    }
    current();
    return {complete:true,answers:[...answers.values()].sort((a,b)=>Date.parse(b.answered_at)-Date.parse(a.answered_at)),
      sessions:sessions.sort((a,b)=>Date.parse(b.completed_at)-Date.parse(a.completed_at))};
  })(),new Promise((_,reject)=>{
    timer=setTimeout(()=>{active=false;reject(Error('Practice history timed out. Retry when you are online.'));},10000);
  })]);}finally{active=false;clearTimeout(timer);if(dedupMap?.get(dedupKey)===run)dedupMap.delete(dedupKey);}})();
  if(dedupMap)dedupMap.set(dedupKey,run);
  return run;
}

// Read one immutable attempt's responses. The cloud RPC joins owner-scoped
// receipt links; pending/guest operations use the same stable session ID.
async function dbLoadV2AttemptReview(sessionId,offset=0,limit=100){
  if(typeof sessionId!=='string'||!/^[a-f0-9-]{36}$/i.test(sessionId)||
     !Number.isSafeInteger(offset)||offset<0||offset>5000||
     !Number.isSafeInteger(limit)||limit<1||limit>100)
    throw new Error('Invalid V2 review request');
  const owner=getUserId(),generation=authGeneration;
  let active=true,timer;
  const current=()=>{if(!active||generation!==authGeneration||owner!==getUserId())throw Error('Account changed or attempt review expired');};
  try{return await Promise.race([(async()=>{
    const operations=owner?await window.MoraProgressOutbox.pending(owner):
      [...Object.values(getGuestV2Answers()),...getGuestV2Sessions()];
    current();
    const pendingSession=operations.find(op=>op.type==='v2_session'&&op.operationId===sessionId);
    const pendingAnswers=operations.filter(op=>op.type==='v2_answer'&&
      op.payload?.sessionId===sessionId&&op.payload.position>offset&&
      op.payload.position<=offset+limit);
    let cloud=null;
    if(owner){
      const result=await dbRun('V2 attempt review',()=>{
        current();
        return _sb.rpc('load_v2_attempt_review',{
          p_session_id:sessionId,p_offset:offset,p_limit:limit});
      });
      current();
      if(result.error&&!pendingSession)throw result.error;
      if(!result.error)cloud=result.data;
    }
    const session=cloud?.session||(pendingSession?v2SessionRow(pendingSession):null);
    if(!session)throw new Error('V2 attempt is unavailable');
    const byPosition=new Map((cloud?.answers||[]).map(row=>[row.position,row]));
    for(const op of pendingAnswers){
      const position=op.payload.position,prior=byPosition.get(position);
      if(!prior||Date.parse(op.occurredAt)>=Date.parse(prior.answeredAt))
        byPosition.set(position,{position,response:op.payload.response,
          selfAssessment:op.payload.selfAssessment,answeredAt:op.occurredAt});
    }
    current();
    return {session,answers:[...byPosition.values()].sort((a,b)=>a.position-b.position),
      total:Math.max(Number.isSafeInteger(cloud?.total)?cloud.total:0,
        ...operations.filter(op=>op.type==='v2_answer'&&op.payload?.sessionId===sessionId&&
          Number.isSafeInteger(op.payload.position)&&op.payload.position>=1&&op.payload.position<=5000)
          .map(op=>op.payload.position),0)};
  })(),new Promise((_,reject)=>{
    timer=setTimeout(()=>{active=false;reject(Error('Attempt review timed out. Try again when you are online.'));},10000);
  })]);}finally{active=false;clearTimeout(timer);}
}

// ── Load quiz history ─────────────────────────────────────────────────────────
async function dbLoadHistory(limit = 30) {
  const owner = getUserId(), generation = authGeneration;
  const combine = (legacy, v2) => [
    ...legacy.map(row=>({...row,_isV2:false})),
    ...v2.map(row=>({...row,_isV2:true}))
  ].sort((a,b)=>Date.parse(b.completed_at)-Date.parse(a.completed_at)).slice(0,limit);
  if (isGuest()) return combine(getGuestSessions(),getGuestV2Sessions().map(v2SessionRow));
  const dedupMap = typeof _historyInFlight !== 'undefined' ? _historyInFlight : null;
  const dedupKey = owner + '|' + generation + '|' + limit;
  if (dedupMap?.has(dedupKey)) return dedupMap.get(dedupKey);
  let active = true, timer;
  const current = () => {
    if (!active || generation !== authGeneration || owner !== getUserId()) throw Error('Account changed or history request expired');
  };
  const run = (async () => {
    try {
      return await Promise.race([(async()=>{
        // Capture receipts before replay can remove them during cloud reads.
        const pending = await window.MoraProgressOutbox?.pending(owner) || [];
        current();
        const [legacyRes,v2Res] = await Promise.all([
          dbRun('dbLoadHistoryLegacy',()=>_sb.from('quiz_sessions').select('*').eq('user_id',owner).order('completed_at',{ascending:false}).limit(limit)),
          dbRun('dbLoadHistoryV2',()=>_sb.from('v2_quiz_sessions').select('*').eq('user_id',owner).order('completed_at',{ascending:false}).limit(limit))
        ]);
        current();
        if (legacyRes.error) throw legacyRes.error;
        if (v2Res.error && !['42P01','PGRST205'].includes(v2Res.error.code)) throw v2Res.error;
        const legacy = [...(legacyRes.data||[])];
        const known = new Set(legacy.map(row=>row.progress_operation_id));
        for(const op of pending){
          if(op.type!=='session'||op.userId!==owner||known.has(op.operationId))continue;
          const p=op.payload;
          legacy.push({progress_operation_id:op.operationId,subject:p.subject,app_mode:p.appMode,
            score:p.score,total:p.total,time_taken:p.timeTaken,countdown_limit:p.countdownLimit,completed_at:op.occurredAt});
          known.add(op.operationId);
        }
        const v2 = [...(v2Res.error?[]:v2Res.data||[])];
        for (const op of pending) {
          if (op.type !== 'v2_session' || op.userId !== owner) continue;
          const row = v2SessionRow(op);
          if (!v2.some(item=>item.operation_id===row.operation_id)) v2.push(row);
        }
        const rows=combine(legacy,v2);
        const graded=window.MoraRegrading?await window.MoraRegrading.overlay(rows,owner):rows;
        current();return graded;
      })(),new Promise((_,reject)=>{
        timer=setTimeout(()=>{active=false;reject(Error('History request timed out. Retry when you are online.'));},10000);
      })]);
    } finally {
      active=false;clearTimeout(timer);
      if (dedupMap?.get(dedupKey) === run) dedupMap.delete(dedupKey);
    }
  })();
  if (dedupMap) dedupMap.set(dedupKey, run);
  return run;
}

// ── Load stats ────────────────────────────────────────────────────────────────
async function dbLoadStats() {
  const snapshot = isGuest()
    ? lpAggregateLearning({},lpMergeLearningSessions(getGuestSessions(),getGuestV2Sessions().map(v2SessionRow),[],null),[],[],[])
    : await dbLoadLearningSnapshot();
  const t=snapshot.totals;
  const bestSession=snapshot.sessions.filter(row=>Number(row.total)>0).reduce((best,row)=>
    !best || row.score/row.total>best.score/best.total ? row : best,null);
  const bySubject={};
  for (const [key,row] of Object.entries(snapshot.bySubject)) {
    bySubject[key]={correct:row.correct,total:row.attempted,count:row.quizzes,
      manualTotal:row.manualTotal,manualCompleted:row.manualCompleted};
  }
  return {sessions:snapshot.sessions,totalQuizzes:t.totalQuizzes,totalCorrect:t.totalCorrect,
    totalQ:t.totalQuestions,avgPct:t.accuracy,bestSession,bySubject,
    manualTotal:t.manualTotal,manualCompleted:t.manualCompleted};
}

// ── Weak questions ────────────────────────────────────────────────────────────
async function dbLoadWeakQuestions(subject, limit = 10) {
  if (isGuest()) return [];
  const { data, error } = await dbRun('dbLoadWeakQuestions', () => _sb
    .from('question_performance')
    .select('question_id, correct_count, incorrect_count')
    .eq('user_id', getUserId())
    .eq('subject', subject)
    .gt('incorrect_count', 0)
    .order('incorrect_count', { ascending: false })
    .limit(limit));
  if (error) return [];
  return data || [];
}

// ── Question Flags ────────────────────────────────────────────────────────────
const _flagsCache = Object.create(null);
const FLAGS_PREFIX = 'mora_flags_v2_';
const FLAG_CHANGES_PREFIX = 'mora_flag_changes_v1_';
const flagChangesInMemory = new Map();
const flagSyncs = new Map();

function _flagKey(subject) { return FLAGS_PREFIX + (getUserId() || ('guest:' + getGuestId())) + ':' + subject; }
function flagChangesKey(owner, subject) { return FLAG_CHANGES_PREFIX + owner + ':' + subject; }

function readFlagChanges(key) {
  if (flagChangesInMemory.has(key)) return new Map(flagChangesInMemory.get(key));
  try { return new Map(JSON.parse(localStorage.getItem(key) || '[]')); }
  catch (_) { return new Map(); }
}

function saveFlagChanges(key, changes) {
  try {
    if (changes.size) localStorage.setItem(key, JSON.stringify([...changes]));
    else localStorage.removeItem(key);
    flagChangesInMemory.delete(key);
  } catch (_) { flagChangesInMemory.set(key, changes); }
}

function _flagsForSubject(subject) {
  if (!_flagsCache[subject]) {
    try { _flagsCache[subject] = new Set(JSON.parse(localStorage.getItem(_flagKey(subject)) || '[]')); }
    catch (_) { _flagsCache[subject] = new Set(); }
    const owner = getUserId();
    if (owner) for (const [id, selected] of readFlagChanges(flagChangesKey(owner, subject))) {
      if (selected) _flagsCache[subject].add(id);
      else _flagsCache[subject].delete(id);
    }
  }
  return _flagsCache[subject];
}

function _saveLocalFlags(subject) {
  try { localStorage.setItem(_flagKey(subject), JSON.stringify([..._flagsForSubject(subject)])); }
  catch (_) {}
}

function isFlagged(subject, qId) { return _flagsForSubject(subject).has(qId); }

function getFlagCount(subject) { return _flagsForSubject(subject).size; }

function getFlaggedIds(subject) { return _flagsForSubject(subject); }

function toggleFlag(subject, qId) {
  const owner = getUserId(), set = _flagsForSubject(subject);
  const adding = !set.has(qId);
  if (owner) {
    const key = flagChangesKey(owner, subject), changes = readFlagChanges(key);
    changes.set(qId, adding);
    saveFlagChanges(key, changes);
  }
  if (adding) set.add(qId); else set.delete(qId);
  _saveLocalFlags(subject);
  if (owner) dbLoadFlags(subject).catch(() => {});
  return adding;
}

// ── Performance cache (for spaced repetition) ────────────────────────────────
// Keyed by questionId → { correct_count, incorrect_count }
let _perfCache = {};
let _perfSubject = null;
let _perfLoadEpoch = 0;

async function dbLoadPerformance(subject) {
  const epoch = ++_perfLoadEpoch, generation = authGeneration;
  _perfSubject = subject;
  _perfCache = {};
  if (isGuest()) return;
  const { data } = await dbRun('load perf', () =>
    _sb.from('question_performance')
      .select('question_id,correct_count,incorrect_count')
      .eq('user_id', getUserId())
      .eq('subject', subject)
  );
  if (epoch === _perfLoadEpoch && generation === authGeneration && data) data.forEach(r => { _perfCache[r.question_id] = r; });
}

function getPerfCache() { return _perfSubject === state.currentSubject ? _perfCache : {}; }

async function dbResetAnswers(subject, questionIds) {
  if (!questionIds || questionIds.length === 0) return;
  if (isGuest()) {
    // Guest: remove from localStorage history
    const hist = getGuestHistory(subject);
    questionIds.forEach(id => delete hist[id]);
    saveGuestHistory(subject, hist);
    return;
  }
  // Logged in: delete rows in batches of 50 (Supabase IN clause limit)
  const uid = getUserId(),generation=authGeneration;
  const affected=new Set(questionIds);
  const pending=await window.MoraProgressOutbox.pending(uid);
  if(pending.some(op=>op.type==='answer'&&op.payload.subject===subject&&affected.has(op.payload.questionId)))
    throw Error('PENDING_RESET');
  for (let i = 0; i < questionIds.length; i += 50) {
    const batch = questionIds.slice(i, i + 50);
    const result=await dbRun('reset answers', () => {
      if(uid!==getUserId()||generation!==authGeneration)throw Error('Account changed');
      return       _sb.from('answer_history')
        .delete()
        .eq('user_id', uid)
        .eq('subject', subject)
        .in('question_id', batch)
    });
    if(result.error)throw result.error;
  }
  _learningSnapshotCache = null;
  if (typeof _learningSnapshotInFlight !== 'undefined') _learningSnapshotInFlight = null;
  if (typeof _v2HistoryInFlight !== 'undefined') _v2HistoryInFlight.clear();
  if (typeof _historyInFlight !== 'undefined') _historyInFlight.clear();
  if (typeof moraSwrClearOwner === 'function') moraSwrClearOwner(uid);
}

async function dbLoadFlags(subject) {
  const owner = getUserId(), generation = authGeneration;
  if (!owner || !subject || navigator.onLine === false) return;
  const key = flagChangesKey(owner, subject), request = generation + ':' + key;
  if (flagSyncs.has(request)) return flagSyncs.get(request);
  const isCurrent = () => owner === getUserId() && generation === authGeneration && navigator.onLine !== false;
  const guarded = build => () => {
    if (!isCurrent()) throw Error('Flag owner changed');
    return build();
  };
  const run = async () => {
    while (isCurrent()) {
      for (const [id, adding] of readFlagChanges(key)) {
        const { error } = await dbRun('save flag', guarded(() => adding
          ? _sb.from('user_flags').upsert({user_id:owner,subject,question_id:id},
              {onConflict:'user_id,question_id',ignoreDuplicates:true})
          : _sb.from('user_flags').delete().eq('user_id',owner).eq('subject',subject).eq('question_id',id)));
        if (error || !isCurrent()) return;
        const latest = readFlagChanges(key);
        if (latest.get(id) === adding) {
          latest.delete(id);
          saveFlagChanges(key, latest);
        }
      }
      const { data, error } = await dbRun('load flags', guarded(() =>
        _sb.from('user_flags').select('question_id').eq('user_id',owner).eq('subject',subject)));
      if (error || !isCurrent() || !data) return;
      if (readFlagChanges(key).size) continue;
      const previous = _flagsForSubject(subject), next = new Set(data.map(row => row.question_id));
      _flagsCache[subject] = next;
      _saveLocalFlags(subject);
      if (previous.size !== next.size || [...next].some(id => !previous.has(id))) {
        window.dispatchEvent(new CustomEvent('mora-flags-changed', {detail:{subject}}));
      }
      return;
    }
  };
  const sync = (navigator.locks ? navigator.locks.request(key, run) : run())
    .finally(() => flagSyncs.delete(request));
  flagSyncs.set(request, sync);
  return sync;
}

function syncPendingFlags() {
  const owner = getUserId();
  if (!owner) return;
  const prefix = flagChangesKey(owner, '');
  let keys = [...flagChangesInMemory.keys()];
  try { keys = keys.concat(Object.keys(localStorage)); } catch (_) {}
  for (const key of new Set(keys)) if (key.startsWith(prefix)) dbLoadFlags(key.slice(prefix.length)).catch(() => {});
}
window.addEventListener('online', syncPendingFlags);
window.addEventListener('mora-auth-ready', syncPendingFlags);

// ── App Settings ──────────────────────────────────────────────────────────────
let _appSettings = {
  exam_mode_enabled: true,
  exam_mode_modes: ['pastpaper', 'fullpaper'],
  timer_enabled: true,
  flags_enabled: true,
  leaderboard_public: true,
  leaderboard_modes: ['pastpaper', 'target']
};

async function dbLoadAppSettings() {
  const { data } = await dbRun('app settings', () =>
    _sb.from('app_settings').select('key,value')
  );
  if (data && data.length) {
    data.forEach(row => {
      try { _appSettings[row.key] = row.value; } catch(e) {}
    });
  }
  window._appSettings = _appSettings;
}

async function dbSaveAppSetting(key, value) {
  if (!isAdmin()) return;
  await dbRun('save setting', () =>
    _sb.from('app_settings').upsert(
      { key, value, updated_by: getUserId(), updated_at: new Date().toISOString() },
      { onConflict: 'key' }
    )
  );
  _appSettings[key] = value;
  window._appSettings = _appSettings;
}
window.dbSaveAppSetting = dbSaveAppSetting;

// ── Question Difficulty Overrides (Admin live Hard/Normal tagging) ───────────
const _difficultyOverridesCache = Object.create(null);
const _difficultyOverridesInFlight = new Map();
const DIFFICULTY_CACHE_PREFIX = 'mora_difficulty_overrides_v1_';

function _readLocalDifficultyOverrides(moduleKey) {
  const map = new Map();
  if (!moduleKey) return map;
  try {
    const raw = localStorage.getItem(DIFFICULTY_CACHE_PREFIX + moduleKey);
    if (!raw) return map;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      for (const [qId, val] of Object.entries(parsed)) {
        if (typeof val === 'boolean') map.set(qId, val);
      }
    }
  } catch (_) {}
  return map;
}

function _writeLocalDifficultyOverrides(moduleKey, map) {
  if (!moduleKey || !(map instanceof Map)) return;
  try {
    const obj = Object.create(null);
    for (const [qId, val] of map.entries()) obj[qId] = Boolean(val);
    localStorage.setItem(DIFFICULTY_CACHE_PREFIX + moduleKey, JSON.stringify(obj));
  } catch (_) {}
}

function getDifficultyOverrides(moduleKey) {
  if (!moduleKey) return new Map();
  if (!Object.hasOwn(_difficultyOverridesCache, moduleKey)) {
    _difficultyOverridesCache[moduleKey] = _readLocalDifficultyOverrides(moduleKey);
  }
  return _difficultyOverridesCache[moduleKey];
}

function isQuestionHardEffective(moduleKey, question, fallbackBucket = '') {
  const qId = question?.id;
  if (moduleKey && qId) {
    const overrides = getDifficultyOverrides(moduleKey);
    if (overrides.has(qId)) return Boolean(overrides.get(qId));
  }
  return Boolean(question?.hard === true || question?.difficulty === 'hard' || fallbackBucket === 'targetHard');
}

async function dbLoadDifficultyOverrides(moduleKey) {
  const key = String(moduleKey || '').trim();
  if (!key) return new Map();
  const cached = getDifficultyOverrides(key);
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return cached;
  if (typeof _sb === 'undefined' || !_sb) return cached;
  if (_difficultyOverridesInFlight.has(key)) return _difficultyOverridesInFlight.get(key);
  const promise = (async () => {
    try {
      const { data, error } = await _sb
        .from('question_difficulty_overrides')
        .select('question_id,is_hard')
        .eq('module_key', key);
      if (error || !Array.isArray(data)) return getDifficultyOverrides(key);
      const next = new Map();
      for (const row of data) {
        if (row && typeof row.question_id === 'string' && typeof row.is_hard === 'boolean') {
          next.set(row.question_id, row.is_hard);
        }
      }
      _difficultyOverridesCache[key] = next;
      _writeLocalDifficultyOverrides(key, next);
      if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
        window.dispatchEvent(new CustomEvent('mora-difficulty-changed', { detail: { moduleKey: key } }));
      }
      return next;
    } catch (_) {
      return getDifficultyOverrides(key);
    } finally {
      _difficultyOverridesInFlight.delete(key);
    }
  })();
  _difficultyOverridesInFlight.set(key, promise);
  return promise;
}

async function dbSetQuestionDifficulty(moduleKey, questionId, isHard) {
  const key = String(moduleKey || '').trim();
  const qId = String(questionId || '').trim();
  const nextHard = Boolean(isHard);
  if (!key || !qId) throw new Error('INVALID_DIFFICULTY_TARGET');
  if (typeof isAdmin !== 'function' || !isAdmin()) throw new Error('ADMIN_REQUIRED');
  if (typeof navigator !== 'undefined' && navigator.onLine === false) throw new Error('OFFLINE_DIFFICULTY_UPDATE');
  if (typeof _sb === 'undefined' || !_sb) throw new Error('SUPABASE_UNAVAILABLE');
  const { data, error } = await _sb.rpc('set_question_difficulty', {
    p_module_key: key,
    p_question_id: qId,
    p_is_hard: nextHard
  });
  if (error) throw error;
  const map = getDifficultyOverrides(key);
  map.set(qId, nextHard);
  _writeLocalDifficultyOverrides(key, map);
  if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
    window.dispatchEvent(new CustomEvent('mora-difficulty-changed', { detail: { moduleKey: key, questionId: qId, isHard: nextHard } }));
  }
  return data || { moduleKey: key, questionId: qId, isHard: nextHard };
}

window.getDifficultyOverrides = getDifficultyOverrides;
window.isQuestionHardEffective = isQuestionHardEffective;
window.dbLoadDifficultyOverrides = dbLoadDifficultyOverrides;
window.dbSetQuestionDifficulty = dbSetQuestionDifficulty;

// ── Admin DB functions ────────────────────────────────────────────────────────

async function dbAdminOverview() {
  const { data, error } = await _sb.rpc('admin_overview');
  if (error) throw error;
  return data;
}

async function dbAdminUserStats() {
  const { data, error } = await _sb.rpc('admin_user_stats');
  if (error) throw error;
  return data || [];
}

async function dbAdminMostMissed(limit = 15) {
  const { data, error } = await _sb.rpc('admin_most_missed', { p_limit: limit });
  if (error) throw error;
  return data || [];
}

async function dbAdminDailyActivity() {
  const { data, error } = await _sb.rpc('admin_daily_activity');
  if (error) throw error;
  return data || [];
}

async function dbAdminGuestStats() {
  const { data, error } = await _sb.rpc('admin_guest_stats');
  if (error) throw error;
  return data || {};
}

async function dbAdminResetUserHistory(userId) {
  const { error } = await _sb.rpc('admin_reset_user_history', { p_user_id: userId });
  if (error) throw error;
}

// ── AUTH UI ───────────────────────────────────────────────────────────────────

// Renders the small pill in the nav bar
function renderAuthPill() {
  window.MoraDesktopShell?.refresh();
  const container = document.getElementById('authPill');
  if (!container) return;
  if (isGuest()) {
    container.innerHTML = `
      <button onclick="showAuthModal('login')"
        style="background:var(--surface2);border:1px solid var(--border);border-radius:20px;
               color:var(--text-muted);padding:4px 14px;cursor:pointer;font-size:0.78rem;
               font-family:inherit;transition:border-color 0.15s,color 0.15s;">
        Sign in
      </button>`;
  } else {
    container.innerHTML = `
      <div style="display:flex;align-items:center;gap:8px;">
        <div style="width:28px;height:28px;border-radius:50%;background:var(--accent);
                    display:flex;align-items:center;justify-content:center;
                    font-size:0.8rem;font-weight:700;color:#fff;flex-shrink:0;">
          ${lpEscape(getDisplayName().charAt(0).toUpperCase())}
        </div>
        <span style="font-size:0.82rem;color:var(--text-muted);max-width:120px;
                     overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
          ${lpEscape(getDisplayName())}
        </span>
        <button onclick="showAccountMenu(event)"
          style="background:none;border:none;color:var(--text-muted);cursor:pointer;
                 font-size:0.75rem;padding:2px 4px;">&#9662;</button>
      </div>`;
  }
}

// Account dropdown menu
function showAccountMenu(e) {
  e.stopPropagation();
  const existing = document.getElementById('accountMenu');
  if (existing) { existing.remove(); return; }

  const menu = document.createElement('div');
  menu.id = 'accountMenu';
  menu.style.cssText = `
    position:fixed;top:54px;right:16px;
    background:var(--surface);border:1px solid var(--border);
    border-radius:12px;box-shadow:0 8px 32px rgba(0,0,0,0.5);
    z-index:1000;min-width:180px;overflow:hidden;
  `;
  menu.innerHTML = `
    <div style="padding:10px 14px;border-bottom:1px solid var(--border);">
      <div style="font-size:0.85rem;font-weight:600;color:var(--text);">${lpEscape(getDisplayName())}</div>
      <div style="font-size:0.72rem;color:var(--text-muted);margin-top:1px;">${lpEscape(authUser?.email || '')}</div>
    </div>
    <button onclick="state.screen='history';renderApp();document.getElementById('accountMenu')?.remove()"
      style="width:100%;text-align:left;padding:10px 14px;background:none;border:none;
             color:var(--text);cursor:pointer;font-size:0.85rem;font-family:inherit;
             display:flex;align-items:center;gap:8px;">
      History Quiz History
    </button>
    <button onclick="state.screen='stats';renderApp();document.getElementById('accountMenu')?.remove()"
      style="width:100%;text-align:left;padding:10px 14px;background:none;border:none;
             color:var(--text);cursor:pointer;font-size:0.85rem;font-family:inherit;
             display:flex;align-items:center;gap:8px;">
      Stats Statistics
    </button>
    <div style="height:1px;background:var(--border);margin:0 14px;"></div>
    <button onclick="authSignOut();document.getElementById('accountMenu')?.remove()"
      style="width:100%;text-align:left;padding:10px 14px;background:none;border:none;
             color:#f87171;cursor:pointer;font-size:0.85rem;font-family:inherit;
             display:flex;align-items:center;gap:8px;">
      Sign out
    </button>
  `;
  document.body.appendChild(menu);
  setTimeout(() => document.addEventListener('click', () => menu.remove(), { once: true }), 0);
}

// ── Auth Modal (Login / Signup / Reset) ───────────────────────────────────────
function _isAuthRateLimit(err) {
  const text = String(err?.message || err || '').toLowerCase();
  return text.includes('rate limit') || text.includes('too many') || err?.status === 429;
}

function _friendlyAuthError(err) {
  if (_isAuthRateLimit(err)) {
    return 'Too many email requests right now. Please wait a few minutes, then try again. If you already created the account, check your inbox or sign in after confirming.';
  }
  const text = String(err?.message || '');
  if (text.toLowerCase().includes('invalid login credentials')) {
    return 'Email or password is incorrect.';
  }
  if (text.toLowerCase().includes('email not confirmed')) {
    return 'Please confirm your email first, then sign in.';
  }
  if (text.toLowerCase().includes('@uom.lk') || text.toLowerCase().includes('university of moratuwa')) {
    return text;
  }
  if (text.toLowerCase().includes('identity_already_exists') || text.toLowerCase().includes('already linked')) {
    return 'This Google account is already linked to another Mora account.';
  }
  if (text.toLowerCase().includes('manual_linking_disabled')) {
    return 'Google account linking is not enabled yet.';
  }
  return text || 'Something went wrong.';
}

function showAuthToast(message = 'Successfully logged in', tone = 'success') {
  document.getElementById('authToast')?.remove();
  const toast = document.createElement('div');
  toast.id = 'authToast';
  toast.className = 'mora-pill mora-toast';
  toast.dataset.tone = tone;
  toast.innerHTML = '<span class="mora-status-icon" aria-hidden="true"></span><strong></strong>';
  const text = toast.querySelector('strong');
  text.setAttribute('role', tone === 'danger' ? 'alert' : 'status');
  (document.getElementById('moraStatusDock') || document.body).append(toast);
  text.textContent = message;
  setTimeout(() => toast.remove(), tone === 'success' || tone === 'neutral' ? 3200 : 6500);
}

// ── History Screen ────────────────────────────────────────────────────────────
async function renderHistory() {
  releaseV2HistoryEntries();
  const sessions = await dbLoadHistory(50);

  if (sessions.length === 0) {
    return `
    <div style="text-align:center;padding:3rem 0;">
      <div style="font-size:3rem;margin-bottom:1rem;">History</div>
      <h2 style="margin-bottom:0.5rem;">No quizzes yet</h2>
      <p style="color:var(--text-muted);">Complete a quiz to see your history here.</p>
      <button onclick="state.screen='landing';renderApp()"
        style="margin-top:1.5rem;background:var(--accent);border:none;border-radius:10px;
               color:#fff;padding:10px 20px;cursor:pointer;font-family:inherit;font-weight:600;">
        Start a Quiz
      </button>
    </div>`;
  }

  const rows = sessions.map(s => {
    if (s._isV2) {
       const hasAuto = s.client_automatic_total > 0;
       const pct = hasAuto ? Math.round((s.client_automatic_correct / s.client_automatic_total) * 100) : null;
       const color = pct === null ? 'var(--text-muted)' : (pct >= 75 ? 'var(--correct)' : pct >= 50 ? '#fbbf24' : 'var(--wrong)');
       const modeStr = s.app_mode === 'target' ? 'Target' : s.app_mode === 'fullpaper' ? 'Full Paper'
         : s.app_mode === 'exam' ? 'Exam' : 'Practice';
       const dateStr = new Date(s.completed_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
       
       let scoreText = '';
       if (hasAuto) scoreText += `Auto: ` + s.client_automatic_correct + `/` + s.client_automatic_total;
       if (s.manual_total > 0) scoreText += (scoreText ? ' &middot; ' : '') + `Manual: ` + s.manual_completed + `/` + s.manual_total;
       if (!hasAuto && s.manual_total === 0) scoreText = 'No scorable items';
       const reviewId=typeof s.operation_id==='string'&&/^[a-f0-9-]{36}$/i.test(s.operation_id)
         ? s.operation_id : null;
       
       return `
        <div style="background:var(--surface);border:1px solid var(--border);border-radius:14px;
                    padding:1rem 1.2rem;display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
          <div style="font-size:1.6rem;font-weight:700;color:` + color + `;font-family:'DM Mono',monospace;
                      min-width:52px;text-align:center;">` + (pct !== null ? pct + '%' : '-') + `</div>
          <div style="flex:1;min-width:120px;">
            <div style="font-weight:600;font-size:0.92rem;">` + MoraAppHelpers.escapeHTML(typeof SUBJECTS !== 'undefined' && SUBJECTS[s.module_key] ? SUBJECTS[s.module_key].label : s.module_key) + ` (V2)</div>
            <div style="font-size:0.78rem;color:var(--text-muted);margin-top:2px;">
              ` + modeStr + ` &nbsp;&middot;&nbsp; ` + scoreText + (s.assisted?' &nbsp;&middot;&nbsp; Assisted':'') + `
              <div>` + (typeof MoraRegrading!=='undefined'?MoraRegrading.label(s):'Device-reported · not server-regraded') + `</div>
            </div>
          </div>
          <div style="font-size:0.8rem;color:var(--text-muted);white-space:nowrap;">` + dateStr + `</div>
          ` + (reviewId?`<div style="width:100%;">
            <button type="button" class="v2-history-review-btn" data-v2-history-review="`+reviewId+`">View saved responses</button>
            <div class="v2-history-detail" data-v2-history-detail="`+reviewId+`" aria-live="polite"></div>
          </div>`:'') + `
        </div>
       `;
    }

    const pct     = s.total > 0 ? Math.round((s.score / s.total) * 100) : 0;
    const color   = pct >= 75 ? 'var(--correct)' : pct >= 50 ? '#fbbf24' : 'var(--wrong)';
    const modeStr = s.app_mode === 'target' ? 'Target Target'
                  : s.app_mode === 'fullpaper' ? 'Full Paper Full Paper'
                  : s.app_mode === 'exam' ? 'Exam' : s.app_mode === 'practice' ? 'Practice' : 'Stats Past Paper';
    const dateStr = new Date(s.completed_at).toLocaleDateString('en-GB', {
      day: '2-digit', month: 'short', year: 'numeric'
    });
    const subjectLabel = (typeof SUBJECTS !== 'undefined' && SUBJECTS[s.subject])
      ? SUBJECTS[s.subject].label : s.subject;

    return `
    <div style="background:var(--surface);border:1px solid var(--border);border-radius:14px;
                padding:1rem 1.2rem;display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
      <div style="font-size:1.6rem;font-weight:700;color:${color};font-family:'DM Mono',monospace;
                  min-width:52px;text-align:center;">${pct}%</div>
      <div style="flex:1;min-width:120px;">
        <div style="font-weight:600;font-size:0.92rem;">${MoraAppHelpers.escapeHTML(subjectLabel)}</div>
        <div style="font-size:0.78rem;color:var(--text-muted);margin-top:2px;">
          ${modeStr} &nbsp;&middot;&nbsp; ${s.score}/${s.total} correct
          <div>${typeof MoraRegrading!=='undefined'?MoraRegrading.label(s):'Device-reported · not server-regraded'}</div>
        </div>
      </div>
      <div style="text-align:right;font-size:0.78rem;color:var(--text-muted);">
        <div>${dateStr}</div>
        <div style="margin-top:2px;">Time ${formatTime(s.time_taken)}</div>
      </div>
    </div>`;
  }).join('');

  return `
  <div class="header" style="padding:2rem 0 1.5rem;">
    <h1>Quiz History</h1>
    <p style="color:var(--text-muted);">${sessions.length} quiz${sessions.length !== 1 ? 'zes' : ''} completed</p>
  </div>
  <div style="display:flex;flex-direction:column;gap:10px;">
    ${rows}
  </div>`;
}

const _v2HistoryEntries=new Map();
function releaseV2HistoryEntries(){
  for(const review of _v2HistoryEntries.values())review.release();
  _v2HistoryEntries.clear();
}

document.addEventListener('click',async event=>{
  const first=event.target.closest?.('[data-v2-history-review]');
  const more=event.target.closest?.('[data-v2-review-more]');
  const button=first||more;
  if(!button)return;
  event.preventDefault();
  const sessionId=button.getAttribute(first?'data-v2-history-review':'data-v2-review-more');
  const host=first?button.parentElement?.querySelector('[data-v2-history-detail]'):
    button.closest('[data-v2-history-detail]');
  if(!host||host.getAttribute('data-v2-history-detail')!==sessionId)return;
  const generation=authGeneration,owner=getUserId(),offset=first?0:Number(host.dataset.nextOffset||0);
  const requestId=String(Number(host.dataset.requestId||0)+1);
  host.dataset.requestId=requestId;
  if(first){_v2HistoryEntries.get(sessionId)?.release();_v2HistoryEntries.delete(sessionId);host.replaceChildren();}
  button.disabled=true;
  host.querySelector('[data-v2-review-status]')?.remove();
  const status=document.createElement('p');status.setAttribute('role','status');
  status.setAttribute('data-v2-review-status','');
  status.textContent='Loading saved responses…';host.append(status);
  const currentOwner=()=>host.isConnected&&generation===authGeneration&&
    owner===getUserId()&&state.screen==='history';
  const current=()=>host.dataset.requestId===requestId&&currentOwner();
  try{
    const page=await dbLoadV2AttemptReview(sessionId,offset,100);
    if(!current())return;
    status.remove();
    host.querySelector('[data-v2-review-more]')?.remove();
    if(offset===0){
      const note=document.createElement('p');
      note.className='v2-history-review-note';
      note.textContent='Loading the original published questions for this attempt…';
      host.append(note);
    }
    if(!page.answers.length&&offset===0){
      const empty=document.createElement('p');
      empty.textContent='Detailed responses were not recorded for this older attempt.';
      host.append(empty);
    }
    let review=_v2HistoryEntries.get(sessionId)||null,renderer=null;
    if(!review&&page.session?.source_versions?.length&&window.MoraV2HistoryReview&&window.MoraPublishedContentTransport){
      try{
        review=await window.MoraV2HistoryReview.open(page.session,window.MoraPublishedContentTransport);
        if(!current()){review.release();return;}
        _v2HistoryEntries.set(sessionId,review);
      }catch(_){review=null;}
    }
    if(review){try{renderer=await import('/js/question_renderer.js');}catch(_){renderer=null;}}
    if(!current())return;
    const note=host.querySelector('.v2-history-review-note');
    if(note)note.textContent=review&&renderer
      ?'Original published questions and your saved responses. Nothing is saved from this review.'
      :'Original question content is unavailable; showing saved responses only. No newer version was substituted.';
    const retryAnswers=[];
    for(const item of page.answers){
      const row=document.createElement('article');row.className='review-item';
      const title=document.createElement('strong');
      title.textContent=`Question ${item.position} · ${item.response?.questionId||'Unknown ID'}`;
      row.append(title);
      const found=renderer&&review?.resolve(item.response);
      if(found&&window.MoraV2Responses){
        try{
          const mark=window.MoraV2Responses.mark(found.question,item.response,
            found.entry.versionId,item.selfAssessment||null);
          if(mark.automatic&&!mark.correct)retryAnswers.push({response:item.response,
            selfAssessment:item.selfAssessment||null});
        }catch(_){/* A malformed historical response is not retryable. */}
      }
      let hydrated=false;
      if(found&&Array.isArray(found.question.body)){
        try{
          const images={};
          for(const assetId of found.entry.questionAssets(found.question))
            images[assetId]=await found.entry.image(assetId);
          if(!current())return;
          const questionHost=document.createElement('div');
          questionHost.setAttribute('data-mora-block-render','');
          const api=renderer.renderQuestion(questionHost,found.question,
            {images,stimuli:found.entry.stimuli},{questionNumber:item.position,
              mode:'practice',hideControls:true,locked:true,response:item.response.value});
          if(!['manual','self_mark'].includes(item.response.mode))api.checkAnswer();
          api.showExplanation();
          row.append(questionHost);hydrated=true;
        }catch(_){hydrated=false;}
      }
      if(!hydrated){
        const value=document.createElement('pre');value.style.whiteSpace='pre-wrap';
        value.style.overflowWrap='anywhere';
        value.textContent=typeof item.response?.value==='string'?item.response.value:
          JSON.stringify(item.response?.value??null);
        row.append(value);
      }
      if(item.selfAssessment){
        const assessment=document.createElement('p');
        assessment.textContent=`Self-assessed: ${item.selfAssessment}`;
        row.append(assessment);
      }
      if(!current())return;
      host.append(row);
    }
    if(retryAnswers.length&&page.session?.source_versions?.length<=(window.MoraPublishedContent?.maxSources||100)&&current()){
      const retry=document.createElement('button');retry.type='button';
      retry.className='v2-history-review-btn';
      retry.textContent='Retry wrong questions on this page';
      retry.addEventListener('click',()=>{
        if(!currentOwner()||!host.contains(retry))return;
        document.dispatchEvent(new CustomEvent('mora-v2-history-retry',{detail:{
          moduleKey:page.session.module_key,
          sources:page.session.source_versions,answers:retryAnswers
        }}));
      });
      host.append(retry);
    }
    host.dataset.nextOffset=String(offset+100);
    if(offset+100<page.total){
      const next=document.createElement('button');next.type='button';
      next.className='v2-history-review-btn';
      next.setAttribute('data-v2-review-more',sessionId);
      next.textContent='Load more responses';host.append(next);
    }
  }catch(_){
    if(current())status.textContent='Could not load saved responses. Try again.';
  }finally{if(current())button.disabled=false;}
});

// ── Stats Screen ──────────────────────────────────────────────────────────────
async function renderStats() {
  const stats = await dbLoadStats();

  if (stats.sessions.length === 0) {
    return `
    <div style="text-align:center;padding:3rem 0;">
      <div style="font-size:3rem;margin-bottom:1rem;">Stats</div>
      <h2 style="margin-bottom:0.5rem;">No data yet</h2>
      <p style="color:var(--text-muted);">Complete some quizzes to see your statistics.</p>
    </div>`;
  }

  const subjectRows = Object.entries(stats.bySubject).map(([key, s]) => {
    const pct   = s.total > 0 ? Math.round((s.correct / s.total) * 100) : s.manualTotal ? null : 0;
    const color = pct === null ? 'var(--text-muted)' : pct >= 75 ? 'var(--correct)' : pct >= 50 ? '#fbbf24' : 'var(--wrong)';
    const label = lpEscape(lpSubjectLabel(key));
    return `
    <div style="display:flex;align-items:center;gap:12px;padding:0.7rem 0;
                border-bottom:1px solid var(--border);">
      <div style="flex:1;font-size:0.88rem;font-weight:500;">${label}</div>
      <div style="font-size:0.78rem;color:var(--text-muted);">${s.count} quiz${s.count!==1?'zes':''}${s.manualTotal?' &middot; Manual: '+s.manualCompleted+'/'+s.manualTotal:''}</div>
      <div style="font-family:'DM Mono',monospace;font-weight:700;color:${color};
                  min-width:44px;text-align:right;">${lpScoreLabel(pct)}</div>
    </div>`;
  }).join('');

  const bestPct = stats.bestSession
    ? Math.round((stats.bestSession.score / stats.bestSession.total) * 100) : stats.manualTotal ? null : 0;

  return `
  <div class="header" style="padding:2rem 0 1.5rem;">
    <h1>Statistics</h1>
    <p style="color:var(--text-muted);">Bundled and published attempts. Accuracy covers automatically graded questions; manual work is separate.</p>
  </div>

  <div style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:1.5rem;">
    ${[
      ['Q', stats.totalQuizzes, 'Quizzes'],
      ['OK', stats.totalCorrect, 'Correct'],
      ['Target', lpScoreLabel(stats.avgPct), 'Accuracy'],
      ['Best', lpScoreLabel(bestPct), 'Best Score'],
      ...(stats.manualTotal ? [['Manual',stats.manualCompleted+' / '+stats.manualTotal,'Manual work completed']] : [])
    ].map(([icon, val, lbl]) => `
      <div style="flex:1;min-width:90px;background:var(--surface);border:1px solid var(--border);
                  border-radius:14px;padding:1rem;text-align:center;">
        <div style="font-size:1.4rem;margin-bottom:4px;">${icon}</div>
        <div style="font-size:1.5rem;font-weight:700;font-family:'DM Mono',monospace;
                    color:var(--accent-light);">${val}</div>
        <div style="font-size:0.75rem;color:var(--text-muted);margin-top:2px;">${lbl}</div>
      </div>`).join('')}
  </div>

  <div style="background:var(--surface);border:1px solid var(--border);border-radius:14px;
              padding:1.2rem 1.4rem;">
    <h3 style="font-size:0.95rem;margin-bottom:0.8rem;color:var(--text-muted);">By Subject</h3>
    ${subjectRows || '<p style="color:var(--text-muted);font-size:0.85rem;">No data yet.</p>'}
  </div>`;
}

// ── Boot: show auth gate on first load ────────────────────────────────────────
// Called from quiz_app.js after DOM is ready
async function bootAuth() {
  await initAuth();
  // Don't start curriculum, history or routing behind recovery/onboarding.
  if (studentAccessPending()) {
    await new Promise(resolve => window.addEventListener('mora-auth-ready', resolve, {once:true}));
  }
  renderAuthPill();
  // Load app settings (affects mode picker, flags visibility etc.)
  dbLoadAppSettings().catch(() => {});
  renderApp();

  if (!isGuest()) {
    loadCurrentSubjectHistory().catch(() => {});
    // Load flags for current subject in background
    dbLoadFlags(state.currentSubject).catch(() => {});
  } else {
    dbSyncGuestAnalytics().catch(() => {});
  }
}

// Premium nav account controls. These intentionally override the early simple
// definitions above while keeping the same public function names.
function renderAuthPill() {
  window.MoraDesktopShell?.refresh();
  const container = document.getElementById('authPill');
  if (!container) return;
  if (isGuest()) {
    container.innerHTML = `
      <button type="button" class="auth-signin-btn" onclick="showAuthModal('login')">
        <span class="mora-header-icon mora-signin-icon" aria-hidden="true"></span>
        Sign in
      </button>`;
    return;
  }

  container.innerHTML = `
    <button class="account-pill" onclick="showAccountMenu(event)" aria-label="Open account menu">
      ${lpAvatar(userProfile || lpDefaultProfile(), 36).replace('lp-avatar', 'lp-avatar account-avatar')}
      <span class="account-name">${lpEscape(getDisplayName())}</span>
      <span class="account-chevron">&#9662;</span>
    </button>`;
}

function showAccountMenu(e) {
  if (e) e.stopPropagation();
  const existing = document.getElementById('accountMenu');
  if (existing) { existing.remove(); return; }

  const menu = document.createElement('div');
  menu.id = 'accountMenu';
  menu.className = 'account-menu';
  menu.innerHTML = `
    <div class="account-menu-head">
      <div class="account-menu-name">${lpEscape(getDisplayName())}</div>
      <div class="account-menu-email">${lpEscape(authUser?.email || '')}</div>
    </div>
    <button onclick="state.screen='dashboard';renderApp();document.getElementById('accountMenu')?.remove()" class="account-menu-item">
      My Modules
    </button>
    <button onclick="state.screen='profile';renderApp();document.getElementById('accountMenu')?.remove()" class="account-menu-item">
      Profile
    </button>
    <button onclick="state.screen='analytics';renderApp();document.getElementById('accountMenu')?.remove()" class="account-menu-item">
      Analytics
    </button>
    <button onclick="state.screen='weakAreas';renderApp();document.getElementById('accountMenu')?.remove()" class="account-menu-item">
      Weak Areas
    </button>
    <button onclick="state.screen='achievements';renderApp();document.getElementById('accountMenu')?.remove()" class="account-menu-item">
      Achievements
    </button>
    <button onclick="state.screen='leaderboards';renderApp();document.getElementById('accountMenu')?.remove()" class="account-menu-item">
      Leaderboards
    </button>
    <div class="account-menu-sep"></div>
    <button onclick="state.screen='history';renderApp();document.getElementById('accountMenu')?.remove()" class="account-menu-item">
      Quiz History
    </button>
    <button onclick="state.screen='stats';renderApp();document.getElementById('accountMenu')?.remove()" class="account-menu-item">
      Statistics
    </button>
    <div class="account-menu-sep"></div>
    <button onclick="downloadProgressRecovery()" class="account-menu-item">Export offline recovery copy</button>
    <button onclick="authSignOut().catch(error=>showAuthToast(error.message,'danger'));document.getElementById('accountMenu')?.remove()" class="account-menu-item danger">
      Sign out
    </button>
  `;
  document.body.appendChild(menu);
  setTimeout(() => document.addEventListener('click', () => menu.remove(), { once: true }), 0);
}

// Learning platform data/services. These functions intentionally live in the
// auth/data layer because they aggregate Supabase-owned learning data.
const LEARNING_AVATARS = [
  { id:'initials', label:'Initials', icon:'initials', group:'Basic', color:'#dfe7ff', bg:'#1d2745' },
  { id:'engineer', label:'Engineer', iconHtml:'&#128104;&#8205;&#128295;', group:'Built-in', color:'#c7f9ff', bg:'#12313d' },
  { id:'robot', label:'AI Bot', iconHtml:'&#129302;', group:'Built-in', color:'#d7d8ff', bg:'#25204a' },
  { id:'rocket', label:'Rocket', iconHtml:'&#128640;', group:'Built-in', color:'#ffd7a8', bg:'#3c2412' },
  { id:'atom', label:'Atom', iconHtml:'&#9883;', group:'Built-in', color:'#c9f7ff', bg:'#102f42' },
  { id:'books', label:'Books', iconHtml:'&#128218;', group:'Built-in', color:'#d9f99d', bg:'#1f3018' },
  { id:'sigma', label:'Sigma', iconHtml:'&#931;', group:'Built-in', color:'#ead7ff', bg:'#291f48' },
  { id:'code', label:'Code', iconHtml:'&lt;/&gt;', group:'Built-in', color:'#bff5d2', bg:'#143321' }
];

const LEARNING_ACHIEVEMENTS = [
  { id:'first_quiz', group:'Getting Started', title:'First Quiz', desc:'Complete your first quiz.', target:1, metric:'totalQuizzes' },
  { id:'perfect_score', group:'Getting Started', title:'First Perfect Score', desc:'Score 100% on the automatically graded questions in a quiz.', target:1, metric:'perfectScores' },
  { id:'first_full_paper', group:'Getting Started', title:'First Full Paper', desc:'Complete a full past paper.', target:1, metric:'fullPapers' },
  { id:'q100', group:'Progress', title:'100 Questions Answered', desc:'Answer 100 automatically graded questions.', target:100, metric:'totalQuestions' },
  { id:'q500', group:'Progress', title:'500 Questions Answered', desc:'Answer 500 automatically graded questions.', target:500, metric:'totalQuestions' },
  { id:'q1000', group:'Progress', title:'1000 Questions Answered', desc:'Answer 1000 automatically graded questions.', target:1000, metric:'totalQuestions' },
  { id:'acc80', group:'Performance', title:'80% Accuracy', desc:'Reach 80% overall accuracy.', target:80, metric:'accuracy' },
  { id:'acc90', group:'Performance', title:'90% Accuracy', desc:'Reach 90% overall accuracy.', target:90, metric:'accuracy' },
  { id:'acc95', group:'Performance', title:'95% Accuracy', desc:'Reach 95% overall accuracy.', target:95, metric:'accuracy' },
  { id:'streak3', group:'Consistency', title:'3 Day Streak', desc:'Complete quizzes on 3 consecutive days.', target:3, metric:'longestStreak' },
  { id:'streak7', group:'Consistency', title:'7 Day Streak', desc:'Complete quizzes on 7 consecutive days.', target:7, metric:'longestStreak' },
  { id:'streak30', group:'Consistency', title:'30 Day Streak', desc:'Complete quizzes on 30 consecutive days.', target:30, metric:'longestStreak' },
  { id:'master_math', group:'Subject Mastery', title:'Mathematics Master', desc:'Reach 85% accuracy after 100 Mathematics questions.', target:1, metric:'master_math' },
  { id:'master_mechanics', group:'Subject Mastery', title:'Mechanics Master', desc:'Reach 85% accuracy after 100 Mechanics questions.', target:1, metric:'master_mechanics' },
  { id:'master_fluid', group:'Subject Mastery', title:'Fluid Mechanics Master', desc:'Reach 85% accuracy after 100 Fluid questions.', target:1, metric:'master_fluid' },
  { id:'master_materials', group:'Subject Mastery', title:'Material Science Master', desc:'Reach 85% accuracy after 100 Materials questions.', target:1, metric:'master_materials' }
];

let _learningSnapshotCache = null;
let _learningSnapshotAt = 0;
let _learningSnapshotRequest = 0;
let _learningSnapshotInFlight = null;
const _v2HistoryInFlight = new Map();
const _historyInFlight = new Map();

const MORA_SWR_PREFIX = 'mora_swr_v1:';
const MORA_SWR_TTL_MS = 24 * 60 * 60 * 1000;
const MORA_SWR_MAX_BYTES = 180000;

function moraSwrProject() {
  try {
    return typeof SUPABASE_URL === 'string' && SUPABASE_URL ? new URL(SUPABASE_URL).origin : 'default';
  } catch (_) {
    return 'default';
  }
}
function moraSwrLocalDay(date = new Date()) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
}
function moraSwrKey(kind, owner) {
  return `${MORA_SWR_PREFIX}${moraSwrProject()}:${owner}:${kind}`;
}
function moraSwrRead(kind, owner) {
  if (!owner || typeof localStorage === 'undefined') return null;
  const key = moraSwrKey(kind, owner);
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || parsed.v !== 1 || parsed.owner !== owner || parsed.project !== moraSwrProject() ||
        !Number.isFinite(parsed.savedAt) || Date.now() - parsed.savedAt > MORA_SWR_TTL_MS || Date.now() < parsed.savedAt - 300000) {
      localStorage.removeItem(key);
      return null;
    }
    return parsed;
  } catch (_) {
    try { localStorage.removeItem(key); } catch (_) {}
    return null;
  }
}
function moraSwrWrite(kind, owner, data, maxBytes = MORA_SWR_MAX_BYTES) {
  if (!owner || typeof localStorage === 'undefined') return false;
  try {
    const payload = JSON.stringify({
      v: 1,
      owner,
      project: moraSwrProject(),
      savedAt: Date.now(),
      localDay: moraSwrLocalDay(),
      data
    });
    if (payload.length > maxBytes) return false;
    localStorage.setItem(moraSwrKey(kind, owner), payload);
    return true;
  } catch (_) {
    return false;
  }
}
function moraSwrClearOwner(owner) {
  if (!owner || typeof localStorage === 'undefined') return;
  const ownerPrefix = `${MORA_SWR_PREFIX}${moraSwrProject()}:${owner}:`;
  try {
    const remove = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(ownerPrefix)) remove.push(k);
    }
    for (const k of remove) localStorage.removeItem(k);
  } catch (_) {}
}
function moraSwrClearAll() {
  if (typeof localStorage === 'undefined') return;
  try {
    const remove = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(MORA_SWR_PREFIX)) remove.push(k);
    }
    for (const k of remove) localStorage.removeItem(k);
  } catch (_) {}
}
function moraSwrWriteSnapshot(owner, snap) {
  if (!owner || !snap || !snap.totals) return;
  const sessions = Array.isArray(snap.sessions) ? snap.sessions.slice(0, 200) : [];
  const hp = snap.homePerformance || null;
  const keepRows = hp && Array.isArray(hp.rows) && hp.rows.length <= 1500;
  const compact = {
    profile: snap.profile || null,
    sessions,
    recentAnswers: Array.isArray(snap.recentAnswers) ? snap.recentAnswers.slice(0, 25) : [],
    totals: snap.totals,
    bySubject: snap.bySubject || {},
    bySection: snap.bySection || {},
    bySubsection: snap.bySubsection || {},
    trends: Array.isArray(snap.trends) ? snap.trends : [],
    weak: snap.weak || { weakSubjects: [], weakSections: [], weakSubsections: [], weakQuestions: [] },
    achievements: Array.isArray(snap.achievements) ? snap.achievements : [],
    recommendations: Array.isArray(snap.recommendations) ? snap.recommendations : [],
    homePerformance: hp ? {
      rows: keepRows ? hp.rows : [],
      complete: keepRows ? hp.complete === true : false,
      pendingModules: Array.isArray(hp.pendingModules) ? hp.pendingModules : [],
      publishedModules: Array.isArray(hp.publishedModules) ? hp.publishedModules : []
    } : undefined
  };
  moraSwrWrite('snapshot', owner, compact, MORA_SWR_MAX_BYTES);
}
function moraSwrHydrateSnapshot(owner) {
  if (!owner || _learningSnapshotCache) return false;
  const entry = moraSwrRead('snapshot', owner);
  if (!entry?.data?.totals) return false;
  const data = entry.data;
  if (entry.localDay !== moraSwrLocalDay() && Array.isArray(data.sessions) && typeof lpComputeStreaks === 'function') {
    const streaks = lpComputeStreaks(data.sessions);
    data.totals = { ...data.totals, currentStreak: streaks.current };
  }
  _learningSnapshotCache = data;
  // Mark stale (1ms epoch) so Home paints immediately while triggering background refresh
  // and dbLoadLearningSnapshot() always fetches authoritative cloud + outbox data.
  _learningSnapshotAt = 1;
  return true;
}
if (typeof window !== 'undefined') {
  window.MoraSWRCache = Object.freeze({
    read: moraSwrRead,
    write: moraSwrWrite,
    clearOwner: moraSwrClearOwner,
    clearAll: moraSwrClearAll,
    hydrateSnapshot: moraSwrHydrateSnapshot
  });
}

function lpEscape(v) {
  return String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

function lpPct(a, b) {
  return b > 0 ? Math.round((a / b) * 100) : 0;
}

function lpScoreLabel(value) { return value === null ? '—' : value + '%'; }

function lpSubjectLabel(key) {
  return (typeof SUBJECTS !== 'undefined' && SUBJECTS[key]) ? SUBJECTS[key].label : (window.MoraCurriculum?.getModuleInfo?.(key)?.label || key || 'Unknown');
}

function lpSubjectIcon(key) {
  return (typeof SUBJECTS !== 'undefined' && SUBJECTS[key]) ? SUBJECTS[key].icon : '*';
}

function lpQuestionIndex() {
  const map = {};
  if (typeof SUBJECTS === 'undefined') return map;
  Object.values(SUBJECTS).forEach(s => {
    const collect = (q, source) => {
      if (!q || !q.id) return;
      map[q.id] = {
        id: q.id,
        subject: s.key,
        subjectLabel: s.label,
        unit: q.unit ?? null,
        unitLabel: q.unit ? (s.units?.[q.unit] || ('Unit ' + q.unit)) : (q.year || source),
        section: q.year || source,
        subsection: q.unit ? (s.units?.[q.unit] || ('Unit ' + q.unit)) : (q.year || source),
        text: q.text || ''
      };
    };
    (s.pastUnit || []).forEach(q => collect(q, 'Past Paper'));
    (s.pastPaper || []).forEach(q => collect(q, 'Full Paper'));
    (s.allTarget || []).forEach(q => collect(q, 'Target Quiz'));
  });
  return map;
}

function lpDefaultProfile() {
  const name = getDisplayName();
  return {
    id: getUserId(),
    display_name: name,
    avatar_style: 'initials',
    avatar_icon: 'initials',
    avatar_color: '#8fa6f5',
    avatar_bg: '#182033',
    avatar_url: '',
    public_profile: true,
    leaderboard_visible: true,
    created_at: authUser?.created_at || new Date().toISOString()
  };
}

function lpColor(value, fallback = '#182033') {
  return typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value) ? value : fallback;
}

function lpProfileAppearance(profile) {
  const p = profile || lpDefaultProfile();
  if (!p.avatar_url && (!p.avatar_style || p.avatar_style === 'initials') &&
      (!p.avatar_icon || p.avatar_icon === 'initials') &&
      /^#8fa6f5$/i.test(p.avatar_color || '#8fa6f5') &&
      /^#182033$/i.test(p.avatar_bg || '#182033')) {
    return { ...p, avatar_style: 'built-in', avatar_icon: 'januda', avatar_bg: '#EDE9FE' };
  }
  return p;
}

function lpAvatar(profile, size = 44) {
  const p = lpProfileAppearance(profile);
  if (p.avatar_url) {
    return `<span class="lp-avatar lp-avatar-image" style="width:${size}px;height:${size}px;"><img src="${lpEscape(p.avatar_url)}" alt="${lpEscape(p.display_name || 'Profile avatar')}"></span>`;
  }
  if (p.avatar_icon === 'januda') {
    return `<span class="lp-avatar" style="width:${size}px;height:${size}px;background:${lpColor(p.avatar_bg,'#EDE9FE')};"><img src="/assets/mora-design/v1/avatar-januda.svg" width="${size}" height="${size}" alt=""></span>`;
  }
  const iconDef = LEARNING_AVATARS.find(a => a.id === p.avatar_icon);
  const text = (p.avatar_icon === 'initials' || !iconDef)
    ? (p.display_name || getDisplayName() || 'U').trim().slice(0, 2).toUpperCase()
    : (iconDef.iconHtml || lpEscape(iconDef.icon));
  const bg = lpColor(p.avatar_bg, lpColor(iconDef?.bg));
  const color = lpColor(p.avatar_color, lpColor(iconDef?.color, '#8fa6f5'));
  const content = iconDef?.iconHtml && p.avatar_icon !== 'initials' ? text : lpEscape(text);
  return `<span class="lp-avatar" style="width:${size}px;height:${size}px;background:${bg};color:${color};">${content}</span>`;
}

async function dbEnsureUserProfile(strict = false) {
  if (isGuest()) return null;
  const uid = getUserId(), generation = authGeneration;
  const base = lpDefaultProfile();
  const existing = await dbRun('dbEnsureUserProfile.select', () => _sb
    .from('user_profiles')
    .select('*')
    .eq('id', uid)
    .maybeSingle());
  if (generation !== authGeneration) throw new Error('Account changed. Please try again.');
  if (existing.data) return existing.data;
  if (existing.error && existing.error.code !== 'PGRST116') {
    if (strict) throw existing.error;
    return base;
  }

  const { data, error } = await dbRun('dbEnsureUserProfile.insert', () => _sb
    .from('user_profiles')
    .insert(base)
    .select('*')
    .single());
  if (error) {
    if (strict && error.code !== '23505') throw error;
    return base;
  }
  return data || base;
}

async function dbUpdateUserProfile(patch) {
  if (isGuest()) return null;
  const allowed = new Set([
    'display_name',
    'avatar_style',
    'avatar_icon',
    'avatar_color',
    'avatar_bg',
    'avatar_url',
    'public_profile',
    'leaderboard_visible'
  ]);
  const cleanPatch = {};
  Object.entries(patch || {}).forEach(([key, value]) => {
    if (allowed.has(key)) cleanPatch[key] = value;
  });
  if ('avatar_color' in cleanPatch) cleanPatch.avatar_color = lpColor(cleanPatch.avatar_color, '#8fa6f5');
  if ('avatar_bg' in cleanPatch) cleanPatch.avatar_bg = lpColor(cleanPatch.avatar_bg);
  const uid = getUserId(), generation = authGeneration;
  await dbEnsureUserProfile();
  if (generation !== authGeneration) throw new Error('Account changed. Please try again.');
  const { data, error } = await dbRun('dbUpdateUserProfile', () => _sb
    .from('user_profiles')
    .update({ ...cleanPatch, updated_at: new Date().toISOString() })
    .eq('id', uid)
    .select('*')
    .single());
  if (error) throw error;
  _learningSnapshotCache = null;
  if (typeof _learningSnapshotInFlight !== 'undefined') _learningSnapshotInFlight = null;
  if (typeof _v2HistoryInFlight !== 'undefined') _v2HistoryInFlight.clear();
  if (typeof _historyInFlight !== 'undefined') _historyInFlight.clear();
  if (typeof moraSwrClearOwner === 'function') moraSwrClearOwner(uid);
  if (generation === authGeneration) userProfile = data || userProfile;
  return data;
}

async function uploadProfileAvatar(input, reportToCaller = false) {
  const file = input?.files?.[0];
  if (!file) return;
  const fail = message => {
    input.value = '';
    if (reportToCaller) throw Error(message);
    alert(message);
  };
  if (!isLoggedIn()) {
    return fail('Please sign in before uploading a profile picture.');
  }
  const owner=getUserId(),generation=authGeneration;
  const current=()=>getUserId()===owner&&authGeneration===generation;
  if (!file.type.startsWith('image/')) {
    return fail('Please choose an image file.');
  }
  if (file.size > 2 * 1024 * 1024) {
    return fail('Please choose an image smaller than 2 MB.');
  }

  const ext = (file.name.split('.').pop() || 'png').replace(/[^a-z0-9]/gi, '').toLowerCase() || 'png';
  const objectPath = `${owner}/avatar-${Date.now()}.${ext}`;
  const { error } = await _sb.storage
    .from('profile-avatars')
    .upload(objectPath, file, { cacheControl: '3600', upsert: true, contentType: file.type });

  if(!current())return;

  if (error) {
    return fail('Profile picture could not be uploaded. Try again.');
  }

  const { data } = _sb.storage.from('profile-avatars').getPublicUrl(objectPath);
  return updateProfileSetting({
    avatar_url: data.publicUrl,
    avatar_style: 'custom',
    avatar_icon: 'custom'
  }, reportToCaller);
}

function lpComputeStreaks(sessions) {
  // Use local calendar dates throughout; UTC midnight is only an ordinal for
  // comparing days, so daylight-saving changes cannot create 23/25-hour gaps.
  const localDay = value => {
    const date = new Date(value);
    return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000;
  };
  const days = [...new Set((sessions || []).map(s => localDay(s.completed_at)).filter(Number.isFinite))].sort((a,b)=>a-b);
  let longest = 0, run = 0, prev = null;
  days.forEach(d => {
    const cur = d;
    if (prev !== null && cur - prev === 1) run += 1;
    else run = 1;
    longest = Math.max(longest, run);
    prev = cur;
  });
  const today = localDay(new Date());
  const yesterday = today - 1;
  const daySet = new Set(days);
  let current = 0;
  let cursor = daySet.has(today) ? today : yesterday;
  while (daySet.has(cursor)) {
    current += 1;
    cursor -= 1;
  }
  return { current, longest };
}

function lpAggregateLearning(profile, sessions, performance, recentAnswers, storedAchievements) {
  const qIndex = lpQuestionIndex();
  const totalQuizzes = sessions.length;
  const totalQuestions = sessions.reduce((s, r) => s + (Number(r.total) || 0), 0);
  const totalCorrect = sessions.reduce((s, r) => s + (Number(r.score) || 0), 0);
  const totalIncorrect = Math.max(0, totalQuestions - totalCorrect);
  const totalStudyTime = sessions.reduce((s, r) => s + (Number(r.time_taken) || 0), 0);
  const manualTotal = sessions.reduce((n,r)=>n+(Number(r.manual_total)||0),0);
  const manualCompleted = sessions.reduce((n,r)=>n+(Number(r.manual_completed)||0),0);
  const accuracy = totalQuestions ? lpPct(totalCorrect, totalQuestions) : manualTotal ? null : 0;
  const sessionPcts = sessions.filter(s=>Number(s.total)>0).map(s=>(s.score/s.total)*100);
  const bestScore = sessionPcts.length ? Math.round(Math.max(...sessionPcts)) : manualTotal ? null : 0;
  const averageScore = sessionPcts.length ? Math.round(sessionPcts.reduce((a,b)=>a+b,0) / sessionPcts.length) : manualTotal ? null : 0;
  const streaks = lpComputeStreaks(sessions);

  const bySubject = {};
  sessions.forEach(r => {
    if (!bySubject[r.subject]) bySubject[r.subject] = { subject:r.subject, quizzes:0, attempted:0, correct:0, incorrect:0, studyTime:0, manualTotal:0, manualCompleted:0, bestScore:0, scores:[] };
    const b = bySubject[r.subject];
    const scorePct = r.total > 0 ? (r.score / r.total) * 100 : 0;
    b.quizzes += 1;
    b.attempted += Number(r.total) || 0;
    b.correct += Number(r.score) || 0;
    b.incorrect = Math.max(0, b.attempted - b.correct);
    b.studyTime += Number(r.time_taken) || 0;
    b.bestScore = Math.max(b.bestScore, Math.round(scorePct));
    if (Number(r.total)>0) b.scores.push(scorePct);
    b.manualTotal += Number(r.manual_total)||0;
    b.manualCompleted += Number(r.manual_completed)||0;
  });
  Object.values(bySubject).forEach(b => {
    b.accuracy = b.attempted ? lpPct(b.correct, b.attempted) : b.manualTotal ? null : 0;
    b.averageScore = b.scores.length ? Math.round(b.scores.reduce((a,c)=>a+c,0) / b.scores.length) : b.manualTotal ? null : 0;
    if(!b.scores.length && b.manualTotal)b.bestScore=null;
  });

  const bySection = {};
  const bySubsection = {};
  const weakQuestions = [];
  (performance || []).forEach(p => {
    const meta = qIndex[p.question_id] || { subject:p.subject, unitLabel:'Unknown', section:'Unknown', subsection:'Unknown', text:p.question_id };
    const attempts = (Number(p.correct_count)||0) + (Number(p.incorrect_count)||0);
    const incorrect = Number(p.incorrect_count)||0;
    const correct = Number(p.correct_count)||0;
    if (!attempts) return;
    const secKey = `${meta.subject}|${meta.section}`;
    const subKey = `${meta.subject}|${meta.subsection}`;
    if (!bySection[secKey]) bySection[secKey] = { subject:meta.subject, name:meta.section, attempted:0, correct:0, incorrect:0 };
    if (!bySubsection[subKey]) bySubsection[subKey] = { subject:meta.subject, name:meta.subsection, attempted:0, correct:0, incorrect:0 };
    bySection[secKey].attempted += attempts; bySection[secKey].correct += correct; bySection[secKey].incorrect += incorrect;
    bySubsection[subKey].attempted += attempts; bySubsection[subKey].correct += correct; bySubsection[subKey].incorrect += incorrect;
    if (incorrect > 0) weakQuestions.push({ ...p, ...meta, attempts, incorrect, correct, accuracy:lpPct(correct, attempts) });
  });
  [bySection, bySubsection].forEach(group => Object.values(group).forEach(x => x.accuracy = lpPct(x.correct, x.attempted)));

  const trendMap = {};
  sessions.forEach(r => {
    const completed = new Date(r.completed_at);
    if (!Number.isFinite(completed.getTime())) return;
    // Match streaks: group activity by the student's local calendar date.
    const day = [completed.getFullYear(), String(completed.getMonth()+1).padStart(2,'0'), String(completed.getDate()).padStart(2,'0')].join('-');
    if (!trendMap[day]) trendMap[day] = { date:day, quizzes:0, total:0, correct:0, time:0 };
    trendMap[day].quizzes += 1;
    trendMap[day].total += Number(r.total)||0;
    trendMap[day].correct += Number(r.score)||0;
    trendMap[day].time += Number(r.time_taken)||0;
  });
  const trends = Object.values(trendMap).sort((a,b)=>a.date.localeCompare(b.date)).slice(-30);
  trends.forEach(t => t.accuracy = lpPct(t.correct, t.total));

  const master = {};
  Object.entries(bySubject).forEach(([k,b]) => master['master_' + k] = (b.attempted >= 100 && b.accuracy >= 85) ? 1 : Math.min(0.99, b.attempted / 100));
  const achievementMetrics = {
    totalQuizzes,
    totalQuestions,
    accuracy,
    longestStreak: streaks.longest,
    perfectScores: sessions.some(s => s.total > 0 && s.score === s.total) ? 1 : 0,
    fullPapers: sessions.some(s => s.app_mode === 'fullpaper') ? 1 : 0,
    ...master
  };
  const stored = Object.fromEntries((storedAchievements || []).map(a => [a.achievement_id, a]));
  const achievements = LEARNING_ACHIEVEMENTS.map(a => {
    const value = Number(achievementMetrics[a.metric] || 0);
    const progress = a.target > 0 ? Math.min(100, Math.round((value / a.target) * 100)) : 0;
    const unlocked = value >= a.target;
    return { ...a, value, progress, unlocked, unlocked_at: stored[a.id]?.unlocked_at || (unlocked ? new Date().toISOString() : null) };
  });

  const weakSubjects = Object.values(bySubject).filter(s => s.attempted >= 10 && s.accuracy < 60).sort((a,b)=>a.accuracy-b.accuracy);
  const weakSections = Object.values(bySection).filter(s => s.attempted >= 5 && s.accuracy < 60).sort((a,b)=>a.accuracy-b.accuracy);
  const weakSubsections = Object.values(bySubsection).filter(s => s.attempted >= 5 && s.accuracy < 60).sort((a,b)=>a.accuracy-b.accuracy);
  weakQuestions.sort((a,b) => b.incorrect - a.incorrect || a.accuracy - b.accuracy);

  const recommendations = lpBuildRecommendations({ bySubject, weakSubjects, weakSections, weakSubsections, trends, sessions });

  return {
    profile,
    sessions,
    recentAnswers,
    totals: { totalQuizzes, totalQuestions, totalCorrect, totalIncorrect, manualTotal, manualCompleted, accuracy, bestScore, averageScore, totalStudyTime, currentStreak:streaks.current, longestStreak:streaks.longest },
    bySubject,
    bySection,
    bySubsection,
    trends,
    weak: { weakSubjects, weakSections, weakSubsections, weakQuestions: weakQuestions.slice(0, 20) },
    achievements,
    recommendations
  };
}

function lpBuildRecommendations(data) {
  const out = [];
  data.weakSubsections.slice(0, 3).forEach(x => {
    out.push({ priority:'High', title:`Review ${x.name}`, text:`Your accuracy here is ${x.accuracy}% after ${x.attempted} attempts.` });
  });
  const subjects = Object.values(data.bySubject);
  if (subjects.length) {
    const max = Math.max(...subjects.map(s => s.attempted));
    subjects.filter(s => s.attempted < Math.max(20, max * 0.35)).slice(0, 2).forEach(s => {
      out.push({ priority:'Medium', title:`Practice more ${lpSubjectLabel(s.subject)}`, text:`You have answered ${s.attempted} questions here compared with ${max} in your most practiced subject.` });
    });
  }
  const lastBySubject = {};
  data.sessions.forEach(s => {
    const t = new Date(s.completed_at).getTime();
    lastBySubject[s.subject] = Math.max(lastBySubject[s.subject] || 0, t);
  });
  Object.keys(typeof SUBJECTS !== 'undefined' ? SUBJECTS : {}).forEach(k => {
    const days = lastBySubject[k] ? Math.floor((Date.now() - lastBySubject[k]) / 86400000) : null;
    if (days !== null && days >= 12) out.push({ priority:'Low', title:`Revisit ${lpSubjectLabel(k)}`, text:`You have not practiced this subject for ${days} days.` });
  });
  if (!out.length) out.push({ priority:'Good', title:'Keep the rhythm', text:'Your recent performance is balanced. Continue rotating subjects.' });
  return out.slice(0, 6);
}

function lpMergeLearningSessions(legacy, published, operations, owner) {
  const versions = new Map(published.map(row=>[row.operation_id,row]));
  for(const op of operations){
    if(op.userId!==owner || op.type!=='v2_session' || versions.has(op.operationId))continue;
    const p=op.payload;
    versions.set(op.operationId,{operation_id:op.operationId,module_key:p.moduleKey,app_mode:p.appMode,
      client_automatic_correct:p.automaticCorrect,client_automatic_total:p.automaticTotal,
      manual_total:p.manualTotal,manual_completed:p.manualCompleted,time_taken:p.timeTaken,completed_at:op.occurredAt});
  }
  return [...legacy,...[...versions.values()].map(row=>({
    subject:row.module_key,app_mode:row.app_mode,score:row.client_automatic_correct,total:row.client_automatic_total,
    manual_total:row.manual_total,manual_completed:row.manual_completed,time_taken:row.time_taken,
    completed_at:row.completed_at,operation_id:row.operation_id
  }))].sort((a,b)=>Date.parse(b.completed_at)-Date.parse(a.completed_at));
}

async function dbLoadLearningSnapshot(force = false) {
  const generation = authGeneration, owner = getUserId();
  if (isGuest()) return lpAggregateLearning(lpDefaultProfile(), [], [], [], []);
  if (!force && _learningSnapshotCache && Date.now() - _learningSnapshotAt < 60000) return _learningSnapshotCache;
  if (!force && typeof _learningSnapshotInFlight !== 'undefined' && _learningSnapshotInFlight &&
      _learningSnapshotInFlight.owner === owner && _learningSnapshotInFlight.generation === generation &&
      _learningSnapshotInFlight.request === _learningSnapshotRequest) {
    return _learningSnapshotInFlight.promise;
  }
  // Bound the complete read. The underlying request may finish after timeout;
  // active guards prevent that expired work from caching or syncing progress.
  const request = ++_learningSnapshotRequest;
  let active = true, timer;
  const checkCurrent = () => {
    if (!active || generation !== authGeneration || owner !== getUserId()) throw new Error('Account changed');
    if (request !== _learningSnapshotRequest) throw new Error('Progress request superseded. Retry.');
  };
  const deadline = new Promise((_,reject)=>{
    timer = setTimeout(()=>{
      active = false;
      reject(new Error('Progress request timed out. Retry when you are online.'));
    },10000);
  });
  const run = (async () => {
    try {
      return await Promise.race([(async()=>{
        const profile = await dbEnsureUserProfile();
        checkCurrent();
        // Capture receipts before cloud reads: replay may remove them while those
        // reads are in flight. The receipt ID merge prevents double counting.
        const pending = await window.MoraProgressOutbox?.pending(owner) || [];
        checkCurrent();
        let legacySessions = null, perfRows = null, recentAnswers = null, storedAch = null, v2Sessions = null;
        const missingRpcStorageKey = typeof SUPABASE_URL === 'string' && SUPABASE_URL && typeof sessionStorage !== 'undefined'
          ? 'mora_unapplied_snapshot_rpc_v1:' + SUPABASE_URL : '';
        let skipSnapshotRpc = false;
        if (missingRpcStorageKey) {
          try { skipSnapshotRpc = sessionStorage.getItem(missingRpcStorageKey) === '1'; } catch (_) {}
        }
        if (!skipSnapshotRpc && typeof _sb?.rpc === 'function') {
          const rpcRes = await dbRun('learning snapshot bundle', () => _sb.rpc('get_learning_snapshot_bundle'));
          checkCurrent();
          if (!rpcRes?.error && rpcRes?.data && typeof rpcRes.data === 'object' && Array.isArray(rpcRes.data.sessions)) {
            legacySessions = rpcRes.data.sessions;
            perfRows = Array.isArray(rpcRes.data.performance) ? rpcRes.data.performance : [];
            recentAnswers = Array.isArray(rpcRes.data.recentAnswers) ? rpcRes.data.recentAnswers : [];
            storedAch = Array.isArray(rpcRes.data.achievements) ? rpcRes.data.achievements : [];
            v2Sessions = Array.isArray(rpcRes.data.v2Sessions) ? rpcRes.data.v2Sessions : [];
          } else if (rpcRes?.error && ['PGRST202', '42883', '42P01', 'PGRST205'].includes(rpcRes.error.code)) {
            if (missingRpcStorageKey) { try { sessionStorage.setItem(missingRpcStorageKey, '1'); } catch (_) {} }
          } else if (rpcRes?.error) {
            throw new Error('Progress could not be loaded. Retry when you are online.');
          }
        }
        if (legacySessions === null) {
          const [sessionsRes, perfRes, answersRes, achRes, v2Res] = await Promise.all([
            dbRun('learning sessions', () => _sb.from('quiz_sessions').select('*').eq('user_id', owner).order('completed_at', { ascending:false }).limit(5000)),
            dbRun('learning performance', () => _sb.from('question_performance').select('subject, question_id, correct_count, incorrect_count').eq('user_id', owner).limit(20000)),
            dbRun('learning answers', () => _sb.from('answer_history').select('subject, question_id, selected, correct, answered_at').eq('user_id', owner).order('answered_at', { ascending:false }).limit(25)),
            dbRun('learning achievements', () => _sb.from('user_achievements').select('*').eq('user_id', owner)),
            dbRun('learning V2 sessions', () => _sb.from('v2_quiz_sessions').select('operation_id,module_key,app_mode,client_automatic_correct,client_automatic_total,manual_total,manual_completed,time_taken,completed_at').eq('user_id', owner).order('completed_at',{ascending:false}).limit(5000))
          ]);
          checkCurrent();
          const missingV2 = ['42P01','PGRST205'].includes(v2Res.error?.code);
          if ([sessionsRes, perfRes, answersRes, achRes].some(result => result?.error) || (v2Res.error && !missingV2)) {
            // Preserve the last confirmed snapshot and its age. Failed/partial reads
            // are not evidence of zero progress and must not sync achievement changes.
            throw new Error('Progress could not be loaded. Retry when you are online.');
          }
          legacySessions = sessionsRes.data || [];
          perfRows = perfRes.data || [];
          recentAnswers = answersRes.data || [];
          storedAch = achRes.data || [];
          v2Sessions = v2Res.data || [];
        }
        let sessions = lpMergeLearningSessions(legacySessions, v2Sessions, pending, owner);
        if(window.MoraRegrading)sessions=await window.MoraRegrading.overlay(sessions,owner);
        checkCurrent();
        const snap = lpAggregateLearning(profile, sessions, perfRows, recentAnswers, storedAch);
        // Presentation-only identities from the existing read, not session totals or new storage.
        const localRegradeBlocked = typeof window !== 'undefined' && window.location?.protocol === 'http:' && (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost') && typeof SUPABASE_URL === 'string' && /^https:\/\//.test(SUPABASE_URL) && !/[?&]remoteContent=1(?:&|$)/.test(window.location.search || '');
        const activePending = localRegradeBlocked ? pending.filter(op => op.type !== 'regrade_attempt') : pending;
        snap.homePerformance = { rows: perfRows, complete: perfRows.length < 20000,
          pendingModules: [...new Set(activePending.map(op=>op.payload?.moduleKey||op.payload?.subject).filter(Boolean))],
          publishedModules: [...new Set([...v2Sessions.map(row=>row.module_key),
            ...pending.filter(op=>op.type==='v2_session').map(op=>op.payload.moduleKey)])] };
        checkCurrent();
        _learningSnapshotCache = snap;
        _learningSnapshotAt = Date.now();
        if (typeof moraSwrWriteSnapshot === 'function') moraSwrWriteSnapshot(owner, snap);
        dbSyncAchievements(snap).catch(() => {});
        return snap;
      })(),deadline]);
    } finally {
      active = false;
      clearTimeout(timer);
      if (typeof _learningSnapshotInFlight !== 'undefined' && _learningSnapshotInFlight?.request === request) {
        _learningSnapshotInFlight = null;
      }
    }
  })();
  if (typeof _learningSnapshotInFlight !== 'undefined') {
    _learningSnapshotInFlight = { owner, generation, request, promise: run };
  }
  return run;
}

async function dbSyncAchievements(snapshot) {
  if (isGuest()) return;
  const rows = snapshot.achievements
    .filter(a => a.unlocked || a.progress > 0)
    .map(a => ({ user_id:getUserId(), achievement_id:a.id, progress:a.progress, unlocked_at:a.unlocked_at }));
  if (!rows.length) return;
  await dbRun('dbSyncAchievements', () => _sb.from('user_achievements').upsert(rows, { onConflict:'user_id,achievement_id' }));
}

function lpSignInPrompt(title = 'Sign in to save this') {
  return `<div class="lp-page"><div class="lp-empty"><h2>${lpEscape(title)}</h2><p>Guests can practice and view leaderboards, but profile, analytics, achievements, and recommendations need an account.</p><button class="primary" onclick="showAuthModal('login')">Sign in</button></div></div>`;
}

function lpMetricCards(items) {
  return `<div class="lp-metric-grid">${items.map(i => `<div class="lp-metric-card"><div class="lp-metric-val">${i.val}</div><div class="lp-metric-lbl">${lpEscape(i.lbl)}</div></div>`).join('')}</div>`;
}

function lpBars(items, valueKey = 'accuracy') {
  const max = Math.max(1, ...items.map(x => Number(x[valueKey]) || 0));
  return `<div class="lp-bars">${items.map(x => `<div class="lp-bar-row"><span>${lpEscape(x.label || x.name || lpSubjectLabel(x.subject))}</span><div><i style="width:${Math.max(4, ((Number(x[valueKey])||0) / max) * 100)}%"></i></div><b>${Math.round(Number(x[valueKey])||0)}${valueKey.includes('time') || valueKey === 'attempted' ? '' : '%'}</b></div>`).join('')}</div>`;
}

async function renderDashboard() {
  if (!window.MoraEnrolledDashboard) return '<p role="status">Your modules are unavailable. Reload and try again.</p>';
  return window.MoraEnrolledDashboard.render(window.MoraEnrollments?.snapshot(),
    {getSemesters,getDepartments,getStreams,getModules,getStatus:()=>window.MoraCurriculum?.getStatus()},
    getDisplayName(),window.MoraSemesterEnrollments?.snapshot(),getUserId());
}

function renderRecoveryExport() {
  return '<section class="lp-panel"><h2>Offline recovery</h2><button type="button" class="btn-home" onclick="downloadProgressRecovery()">Export offline recovery copy</button></section>';
}

async function renderProfilePage() {
  if (isGuest()) return lpSignInPrompt('Profile is saved online');
  let s;
  try {
    s = await dbLoadLearningSnapshot(true);
  } catch (error) {
    return `<div class="lp-page"><h1>Profile</h1><p role="alert">Could not load profile. ${lpEscape(error.message)}</p>
      <button type="button" class="btn-home" onclick="renderApp()">Retry</button>${renderRecoveryExport()}</div>`;
  }
  const t = s.totals;
  const avatarButtons = LEARNING_AVATARS.map(a => {
    const previewProfile = {
      ...s.profile,
      avatar_url: '',
      avatar_icon: a.id,
      avatar_style: a.group.toLowerCase(),
      avatar_color: a.color || s.profile.avatar_color,
      avatar_bg: a.bg || s.profile.avatar_bg
    };
    return `<button class="lp-avatar-choice ${!s.profile.avatar_url && s.profile.avatar_icon===a.id?'active':''}"
      title="${lpEscape(a.label)}"
      onclick="updateProfileSetting({avatar_url:'',avatar_icon:'${a.id}',avatar_style:'${a.group.toLowerCase()}',avatar_color:'${a.color || '#8fa6f5'}',avatar_bg:'${a.bg || '#182033'}'})">
      ${lpAvatar(previewProfile, 46)}
      <span>${lpEscape(a.label)}</span>
    </button>`;
  }).join('');
  return `<div class="lp-page">
    <div class="lp-page-head" id="profileIdentityPanel"><div>${lpAvatar(s.profile, 72)}</div><div><h1>${lpEscape(s.profile.display_name)}</h1><p>${lpEscape(authUser.email)} &middot; Joined ${new Date(s.profile.created_at || authUser.created_at).toLocaleDateString()}</p></div></div>
    <div id="profileStatsPanel">${lpMetricCards([
      {val:t.totalQuizzes, lbl:'Quizzes completed'}, {val:t.totalQuestions, lbl:'Automatically graded questions'},
      ...(t.manualTotal ? [{val:t.manualCompleted+' / '+t.manualTotal,lbl:'Manual work completed'}] : []),
      {val:t.totalCorrect, lbl:'Correct'}, {val:t.totalIncorrect, lbl:'Incorrect'},
      {val:lpScoreLabel(t.accuracy), lbl:'Overall accuracy'}, {val:lpScoreLabel(t.bestScore), lbl:'Best score'},
      {val:lpScoreLabel(t.averageScore), lbl:'Average score'}, {val:formatTime(t.totalStudyTime), lbl:'Study time'},
      {val:'N/A', lbl:'Current rank'}, {val:t.currentStreak, lbl:'Current streak'}, {val:t.longestStreak, lbl:'Longest streak'}
    ])}</div>
    <section class="lp-panel" id="profileSettingsPanel"><h2>Profile Settings</h2>
      <button type="button" onclick="window.MoraYou?.intakeDialog()">Manage intake batch</button>
      <div class="lp-form-grid">
        <label>Display name<input id="profileNameInput" value="${lpEscape(s.profile.display_name)}"></label>
        <label>Avatar color<input id="profileAvatarColor" type="color" value="${lpColor(s.profile.avatar_color, '#8fa6f5')}"></label>
        <label>Background color<input id="profileAvatarBg" type="color" value="${lpColor(s.profile.avatar_bg)}"></label>
      </div>
      <div class="lp-profile-upload" id="profileAvatarPanel">
        <div>
          <strong>Profile picture</strong>
          <span>Use a built-in avatar or upload your own image.</span>
        </div>
        <input id="profileAvatarUpload" type="file" accept="image/*" onchange="uploadProfileAvatar(this)" hidden>
        <button type="button" onclick="document.getElementById('profileAvatarUpload')?.click()">Upload image</button>
        ${s.profile.avatar_url ? `<button type="button" onclick="updateProfileSetting({avatar_url:'',avatar_icon:'initials',avatar_style:'basic'})">Remove photo</button>` : ''}
      </div>
      <div class="lp-avatar-row">${avatarButtons}</div>
      <div id="profilePrivacyPanel">
        <label class="lp-toggle"><input type="checkbox" ${s.profile.public_profile?'checked':''} onchange="updateProfileSetting({public_profile:this.checked})"> Public profile</label>
        <label class="lp-toggle"><input type="checkbox" ${s.profile.leaderboard_visible?'checked':''} onchange="updateProfileSetting({leaderboard_visible:this.checked})"> Show me on leaderboards</label>
      </div>
      <button class="primary" onclick="saveProfileSettings()">Save Profile</button>
    </section>
    ${renderRecoveryExport()}
  </div>`;
}

async function updateProfileSetting(patch, reportToCaller = false) {
  const owner=getUserId(),generation=authGeneration;
  const current=()=>owner===getUserId()&&generation===authGeneration;
  try {
    const saved = await dbUpdateUserProfile(patch);
    if(!current())return;
    if (patch && Object.prototype.hasOwnProperty.call(patch, 'display_name') && _sb?.auth?.updateUser) {
      await _sb.auth.updateUser({ data: { display_name: patch.display_name } }).catch(() => {});
      if(!current())return;
      if (authUser) authUser.user_metadata = { ...(authUser.user_metadata || {}), display_name: patch.display_name };
    }
    if (reportToCaller) {
      renderAuthPill();
      return saved;
    }
    if (typeof showAuthToast === 'function') showAuthToast('Profile saved', 'success');
    renderApp();
  } catch(e) {
    if(!current())return;
    if (reportToCaller) throw e;
    alert(e.message || 'Could not update profile.');
  }
}

async function saveProfileSettings() {
  const name = document.getElementById('profileNameInput')?.value.trim() || getDisplayName();
  const avatar_color = document.getElementById('profileAvatarColor')?.value || '#8fa6f5';
  const avatar_bg = document.getElementById('profileAvatarBg')?.value || '#182033';
  await updateProfileSetting({ display_name:name, avatar_color, avatar_bg });
}

function maybeShowProfileTutorial() {}
function startProfileTutorial() {}
function skipProfileTutorial() {}
function nextProfileTutorialStep() {}
function prevProfileTutorialStep() {}

Object.assign(window, {
  maybeShowProfileTutorial,
  startProfileTutorial,
  skipProfileTutorial,
  nextProfileTutorialStep,
  prevProfileTutorialStep
});

async function renderAnalyticsPage() {
  if (isGuest()) return lpSignInPrompt('Analytics need an account');
  const s = await dbLoadLearningSnapshot();
  const view = window.MoraDesktopUI?.renderActivity(s, {subjectLabel:lpSubjectLabel, formatTime});
  if (!view) return '<p role="alert">Analytics could not load. Reload and try again.</p>';
  const subjects = Object.values(s.bySubject).sort((a,b)=>b.attempted-a.attempted);
  const trend = s.trends.filter(t=>t.total>0).slice(-12).map(t=>({
    name:new Date(t.date+'T12:00:00').toLocaleDateString('en-GB',{day:'2-digit',month:'short'}),
    accuracy:t.accuracy
  }));
  return view + `<details class="demo-activity-details"><summary>Detailed analytics</summary>
    <section class="lp-panel"><h2>Subject analytics</h2>${renderSubjectAnalyticsTable(subjects)}</section>
    <div class="lp-two-col">
      <section class="lp-panel"><h2>Accuracy trend</h2>${lpBars(trend)}</section>
      <section class="lp-panel"><h2>Subject distribution</h2>${lpBars(subjects.map(x=>({name:lpSubjectLabel(x.subject),attempted:x.attempted})), 'attempted')}</section>
    </div>
    <div class="lp-two-col">
      <section class="lp-panel"><h2>Section analytics</h2>${renderAreaTable(Object.values(s.bySection).slice(0,12))}</section>
      <section class="lp-panel"><h2>Subsection analytics</h2>${renderAreaTable(Object.values(s.bySubsection).slice(0,12))}</section>
    </div></details>`;
}

function renderSubjectAnalyticsTable(rows) {
  if (!rows.length) return '<p class="muted">No subject analytics yet.</p>';
  return `<div class="lp-table">${rows.map(r => `<div class="lp-table-row"><b>${lpSubjectIcon(r.subject)} ${lpEscape(lpSubjectLabel(r.subject))}</b><span>${r.attempted} automatically graded</span>${r.manualTotal?`<span>Manual: ${r.manualCompleted}/${r.manualTotal}</span>`:''}<span>${r.correct} correct</span><span>${r.incorrect} incorrect</span><strong>${lpScoreLabel(r.accuracy)}</strong></div>`).join('')}</div>`;
}

function renderAreaTable(rows) {
  const sorted = [...rows].sort((a,b)=>a.accuracy-b.accuracy);
  if (!sorted.length) return '<p class="muted">No data yet.</p>';
  return `<div class="lp-table compact">${sorted.map(r => `<div class="lp-table-row"><b>${lpEscape(r.name)}</b><span>${lpEscape(lpSubjectLabel(r.subject))}</span><span>${r.attempted} attempts</span><strong>${lpScoreLabel(r.accuracy)}</strong></div>`).join('')}</div>`;
}

async function renderWeakAreasPage() {
  if (isGuest()) return lpSignInPrompt('Weak area tracking needs an account');
  const s = await dbLoadLearningSnapshot();
  return `<div class="lp-page"><div class="lp-page-head"><div><h1>Weak Areas</h1><p>Built from question performance data</p></div></div>
    <div class="lp-two-col"><section class="lp-panel"><h2>Weak Subjects</h2>${renderAreaTable(s.weak.weakSubjects)}</section><section class="lp-panel"><h2>Weak Sections</h2>${renderAreaTable(s.weak.weakSections)}</section></div>
    <section class="lp-panel"><h2>Weak Subsections</h2>${renderAreaTable(s.weak.weakSubsections)}</section>
    <section class="lp-panel"><h2>Frequently Missed Questions</h2>${s.weak.weakQuestions.length ? s.weak.weakQuestions.map(q => `<div class="lp-weak-q"><b>${lpEscape(q.unitLabel)}</b><p>${lpEscape(q.text).slice(0,180)}</p><span>${q.accuracy}% accuracy &middot; ${q.incorrect} incorrect &middot; ${q.attempts} attempts</span><button type="button" data-ask-januda-area="${lpEscape(q.unitLabel)}">Ask Januda</button></div>`).join('') : '<p class="muted">No missed questions yet.</p>'}</section>
    <div class="lp-action-row"><button onclick="practiceWeakArea()">Practice Weak Questions</button><button onclick="retryIncorrectFromHistory()">Retry Incorrect Questions</button><button onclick="openJanudaChat()">Ask AI Tutor About Weak Areas</button></div>
  </div>`;
}

document.addEventListener('click',event=>{
  const button=event.target.closest?.('[data-ask-januda-area]');
  if(button)askJanudaAbout(button.getAttribute('data-ask-januda-area'));
});

function practiceWeakArea() {
  state.screen = 'landing';
  renderApp();
  alert('Choose a subject, then use Weak Areas mode. Your weak-area list above shows what to target first.');
}

function retryIncorrectFromHistory() {
  state.screen = 'landing';
  renderApp();
  alert('Open a subject quiz and use Retry Incorrect after a quiz. Stored weak-question practice is ready for the next phase.');
}

function askJanudaAbout(area) {
  openJanudaChat();
  const input = document.getElementById('chatInput');
  if (input) input.value = `Explain my weak area: ${area}. Give me a concise revision plan and common mistakes.`;
}

async function renderAchievementsPage() {
  if (isGuest()) return lpSignInPrompt('Achievements need an account');
  const s = await dbLoadLearningSnapshot(true);
  const groups = {};
  s.achievements.forEach(a => { if (!groups[a.group]) groups[a.group] = []; groups[a.group].push(a); });
  return `<div class="lp-page"><div class="lp-page-head"><div><h1>Achievements</h1><p>${s.achievements.filter(a=>a.unlocked).length}/${s.achievements.length} unlocked</p></div></div>
    ${Object.entries(groups).map(([g,items]) => `<section class="lp-panel"><h2>${lpEscape(g)}</h2><div class="lp-ach-grid">${items.map(a => `<div class="lp-ach ${a.unlocked?'unlocked':'locked'}"><b>${lpEscape(a.title)}</b><p>${lpEscape(a.desc)}</p><div class="lp-ach-track"><i style="width:${a.progress}%"></i></div><span>${a.unlocked ? 'Unlocked' : a.progress + '%'}</span></div>`).join('')}</div></section>`).join('')}
  </div>`;
}

async function dbLoadLeaderboard(kind = 'accuracy', period = 'all') {
  const prefix = kind === 'pastpaper_accuracy' ? 'learning_pastpaper_leaderboard' : 'learning_leaderboard';
  const view = period === 'weekly' ? `${prefix}_weekly` : period === 'monthly' ? `${prefix}_monthly` : `${prefix}_all_time`;
  let orderCol = kind === 'active' ? 'questions_answered' : kind === 'time' ? 'study_time' : 'accuracy';
  const buildQuery = () => {
    let q = _sb.from(view).select('*').order(orderCol, { ascending:false }).limit(25);
    // Minimum 10 questions for accuracy board (avoids 100% from single-question fluke)
    if (kind === 'accuracy' || kind === 'pastpaper_accuracy') q = q.gte('questions_answered', 10);
    return q;
  };
  let timer;
  let result;
  try{result=await Promise.race([dbRun('leaderboard',buildQuery),new Promise(resolve=>{timer=setTimeout(()=>resolve({error:{message:'Leaderboard timed out. Retry when online.'}}),10000);})]);}
  finally{clearTimeout(timer);}
  const {data,error}=result;
  if (error) {
    return { rows: [], error: error.message || 'query failed' };
  }
  return { rows: data || [], error: null };
}

async function renderLeaderboardsPage() {
  const kind   = window._leaderboardKind   || 'accuracy';
  const period = window._leaderboardPeriod || 'all';
  const { rows, error } = await dbLoadLeaderboard(kind, period);
  const tabs    = [['accuracy','Overall Accuracy'],['pastpaper_accuracy','Past Paper Accuracy'],['active','Most Active'],['time','Study Time']];
  const periods = [['all','All-Time'],['weekly','Weekly'],['monthly','Monthly']];

  let emptyMsg;
  if (error) {
    emptyMsg = `<p class="muted">Could not load leaderboard.<br><span style="font-size:0.8rem;opacity:0.6;">${lpEscape(error)}</span></p>`;
  } else if (period !== 'all') {
    emptyMsg = `<p class="muted">No activity yet for this period. Switch to <strong>All-Time</strong> or complete more quizzes.</p>`;
  } else if (kind === 'accuracy' || kind === 'pastpaper_accuracy') {
    emptyMsg = `<p class="muted">No users with 10+ questions answered yet.<br>Complete some quizzes to appear here!</p>`;
  } else {
    emptyMsg = `<p class="muted">No quiz data yet. Complete a quiz to appear on the leaderboard.</p>`;
  }

  const rowsHtml = rows.length
    ? rows.map((r, i) => `<div class="lp-leader-row">
        <span class="rank">#${i+1}</span>
        ${lpAvatar(r, 38)}
        <b>${lpEscape(r.display_name)}</b>
        <span>${r.questions_answered} questions</span>
        <strong>${kind==='time' ? formatTime(r.study_time) : kind==='active' ? r.questions_answered : r.accuracy+'%'}</strong>
      </div>`).join('')
    : emptyMsg;

  return `<div class="lp-page">
    <div class="lp-page-head"><div><h1>Leaderboards</h1><p>Public rankings N/A complete quizzes to climb the board.</p></div></div>
    <div class="lp-tabs">${tabs.map(t=>`<button class="${kind===t[0]?'active':''}" onclick="window._leaderboardKind='${t[0]}';renderApp()">${t[1]}</button>`).join('')}</div>
    <div class="lp-tabs small">${periods.map(t=>`<button class="${period===t[0]?'active':''}" onclick="window._leaderboardPeriod='${t[0]}';renderApp()">${t[1]}</button>`).join('')}</div>
    <section class="lp-panel">${rowsHtml}</section>
  </div>`;
}

function renderPostQuizInsights() {
  const grouped = {};
  state.results.forEach(r => {
    const key = r.question.unit ? unitTag(r.question.unit) : (r.question.year || 'Quiz');
    if (!grouped[key]) grouped[key] = { total:0, correct:0 };
    grouped[key].total += 1;
    if (r.correct) grouped[key].correct += 1;
  });
  const areas = Object.entries(grouped).map(([name,x]) => ({ name, accuracy:lpPct(x.correct,x.total), total:x.total })).sort((a,b)=>b.accuracy-a.accuracy);
  const strengths = areas.filter(a => a.accuracy >= 75).slice(0,3);
  const weak = areas.filter(a => a.accuracy < 60).slice(0,3);
  return `<div class="post-insights">
    <h3>Post Quiz Insights</h3>
    <div class="lp-two-col">
      <section><h4>Strengths</h4>${strengths.length ? strengths.map(a=>`<p>${lpEscape(a.name)} &middot; ${a.accuracy}%</p>`).join('') : '<p>No clear strength yet.</p>'}</section>
      <section><h4>Needs Work</h4>${weak.length ? weak.map(a=>`<p>${lpEscape(a.name)} &middot; ${a.accuracy}%</p>`).join('') : '<p>No major weakness in this quiz.</p>'}</section>
    </div>
    <div class="lp-action-row"><button onclick="retryIncorrectFromHistory()">Retry Incorrect Questions</button><button onclick="state.screen='weakAreas';renderApp()">Practice Weak Areas</button><button onclick="openJanudaChat()">Ask Januda About Mistakes</button></div>
  </div>`;
}

const AUTH_ROUTE_PATHS = new Set(['/signin', '/signup', '/login']);
let _authReturnPath = '/';
let _authHistoryPushed = false;

function isAuthRoutePath(pathname) {
  const norm = String(pathname || '').replace(/\/+$/, '') || '/';
  return AUTH_ROUTE_PATHS.has(norm);
}

function authRoutePathForMode(mode) {
  return mode === 'signup' ? '/signup' : '/signin';
}

function canUseAuthHistory() {
  return typeof location !== 'undefined'
    && (location.protocol === 'http:' || location.protocol === 'https:')
    && typeof history !== 'undefined'
    && typeof history.pushState === 'function';
}

function closeMoraAuthModal(options = {}) {
  const existing = document.getElementById('authModal');
  if (existing) {
    if (existing.dataset?.recovery && !options.discard && _passwordRecoveryActive) {
      _passwordRecoveryActive = false;
      _uomVerifyCache = null;
    }
    window.MoraAccount?.unmount(existing);
    existing.remove();
    if (!options.discard && typeof authUser !== 'undefined' && authUser && typeof authReady !== 'undefined' && !authReady && typeof _passwordRecoveryActive !== 'undefined' && !_passwordRecoveryActive) {
      queueMicrotask(() => checkUomVerification());
    }
  }
  if (!options.fromPopstate && canUseAuthHistory() && isAuthRoutePath(location.pathname)) {
    const targetPath = _authReturnPath && !isAuthRoutePath(_authReturnPath)
      ? _authReturnPath
      : (typeof routeForState === 'function' ? routeForState() : '/');
    const payload = typeof routePayloadForState === 'function' ? routePayloadForState() : {};
    history.replaceState(payload, '', targetPath);
    window._moraSyncLastRoutePath?.(targetPath);
  }
  _authHistoryPushed = false;
}

function showAuthModal(mode = 'login', initialError = '', options = {}) {
  if (typeof studentAccessPending === 'function' && studentAccessPending() && !options.googleOnboarding && mode !== 'recovery' && !initialError) return;
  if (!options.fromRoute && canUseAuthHistory() && !isAuthRoutePath(location.pathname)) {
    _authReturnPath = (location.pathname || '/') + (location.search || '') + (location.hash || '');
  } else if (!_authReturnPath || isAuthRoutePath(_authReturnPath)) {
    _authReturnPath = '/';
  }
  closeMoraAuthModal({ fromPopstate: true });
  if (!options.fromRoute && mode !== 'recovery' && canUseAuthHistory() && !isAuthRoutePath(location.pathname)) {
    const authPath = authRoutePathForMode(mode);
    history.pushState({ ...(history.state || {}), moraAuthRoute: true, authMode: mode }, '', authPath);
    _authHistoryPushed = true;
  } else if (options.fromRoute && canUseAuthHistory() && String(location.pathname || '').replace(/\/+$/, '') === '/login') {
    history.replaceState(history.state || {}, '', '/signin');
  }
  const overlay = document.createElement('div');
  overlay.id = 'authModal';
  if (mode === 'recovery') overlay.dataset.recovery = '1';
  if (initialError && overlay.dataset) overlay.dataset.hasAuthError = '1';
  if (window.MoraAccount?.mountSignIn) {
    overlay.className = 'mora-account';
    document.body.appendChild(overlay);
    const isGoogleOnboarding = Boolean(options.googleOnboarding && !isGuest());
    const generation = typeof authGeneration !== 'undefined' ? authGeneration : 0;
    const ownsDialog = () => overlay.isConnected && generation === authGeneration;
    if (isGoogleOnboarding) overlay.dataset.googleOnboarding = '1';
    const googleName = isGoogleOnboarding
      ? String(authUser?.user_metadata?.display_name || authUser?.user_metadata?.full_name || authUser?.user_metadata?.name || '').trim()
      : '';
    window.MoraAccount.mountSignIn(overlay, {
      initialMode: isGoogleOnboarding ? 'signup' : { login:'signin', signup:'signup', reset:'forgot', recovery:'recovery' }[mode],
      initialRemember: true,
      initialError,
      googleOnboarding: isGoogleOnboarding,
      initialName: googleName,
      connectedEmail: isGoogleOnboarding ? (authUser?.email || '') : '',
      onClose: () => { if (overlay.isConnected) closeMoraAuthModal(); },
      onResendConfirmation: options.canResend ? async email => {
        if (!email) throw Error('Enter your email address first.');
        const {error} = await _sb.auth.resend({type:'signup',email,options:{emailRedirectTo:location.origin + '/'}});
        if (error) throw Error(_friendlyAuthError(error));
      } : undefined,
      onModeChange: next => {
        if (mode === 'recovery') {
          if (next === 'forgot') {
            delete overlay.dataset.recovery;
            _passwordRecoveryActive = false;
            _uomVerifyCache = null;
            return;
          }
          closeMoraAuthModal();
          return;
        }
        if (canUseAuthHistory()) {
          const path = authRoutePathForMode(next);
          history.replaceState({...history.state,authMode:next},'',path);
          window._moraSyncLastRoutePath?.(path);
        }
      },
      onContinueGuest: isGuest() ? () => {
        acceptGuestMode();
        closeMoraAuthModal();
        if (typeof state !== 'undefined' && state.screen === 'landing' && typeof navigateDesktopPage === 'function') {
          navigateDesktopPage('dashboard');
        }
      } : undefined,
      onSignOutOnboarding: isGoogleOnboarding ? async () => {
        if (!ownsDialog()) return;
        try { await authSignOut(); }
        catch { throw Error('Sign out failed. Please try again.'); }
      } : undefined,
      onSignIn: input => submitAuth({ ...input, mode:'login' }),
      onSignUp: isGoogleOnboarding
        ? async input => {
            const cleanEmail = String(input.email || '').trim().toLowerCase();
            if (!UOM_EMAIL_RE.test(cleanEmail)) {
              throw Error('Please sign up with your @uom.lk university email (e.g. name.25@uom.lk).');
            }
            const res = await _invokeVerifyUom({ action: 'send', uomEmail: cleanEmail });
            return {
              needsCode: true,
              cooldown: res.cooldown || 45,
              message: `We sent a 6-digit verification code to ${cleanEmail}.`
            };
          }
        : input => submitAuth({ ...input, mode:'signup' }),
      onVerifySignUpCode: isGoogleOnboarding
        ? async input => {
            const cleanEmail = String(input.email || '').trim().toLowerCase();
            const intakeBatch = input.batch ? Number(input.batch.replace('Batch ', '')) : null;
            if (!ownsDialog()) return;
            const result = await _invokeVerifyUom({ action: 'verify', uomEmail: cleanEmail, code: input.code, batch: intakeBatch });
            if (!ownsDialog()) return;
            if (result.verified !== true) throw Error('Could not confirm your university email. Try again.');
            _uomVerifyCache = {userId:authUser.id, verified:true};
            const cleanName = String(input.name || '').trim();
            let nameSaved = false;
            try {
              await dbUpdateUserProfile({display_name:cleanName});
              if (!ownsDialog()) return;
              await runAuthMutation(async () => {
                if (!ownsDialog()) return;
                const {error} = await _sb.auth.updateUser({data:{display_name:cleanName}});
                if (error) throw error;
                nameSaved = true;
              });
            } catch { /* The university code is already consumed. Allow profile repair in Settings. */ }
            if (!ownsDialog()) return;
            _learningSnapshotCache = null;
            if (typeof _learningSnapshotInFlight !== 'undefined') _learningSnapshotInFlight = null;
            if (typeof moraSwrClearOwner === 'function') moraSwrClearOwner(authUser?.id);
            activateAccount();
            if (!nameSaved) showAuthToast('Email verified. Check your display name in Settings.', 'neutral');
            else showAuthToast('Account ready!', 'success');
          }
        : undefined,
      onGoogleAuth: async remember => {
        try { await authSignInWithGoogle(remember); }
        catch (error) { throw Error(_friendlyAuthError(error)); }
      },
      onResetPassword: async email => {
        try { await authResetPassword(email); }
        catch (error) { throw Error(_friendlyAuthError(error)); }
      },
      onRecoverPassword: async password => {
        if (!_passwordRecoveryActive || isGuest()) throw Error('This recovery link is invalid or expired. Request a new link.');
        if (!ownsDialog()) return;
        const { error } = await runAuthMutation(async () => {
          if (!ownsDialog() || !_passwordRecoveryActive) throw Error('This reset has ended.');
          return _sb.auth.updateUser({ password });
        });
        if (!ownsDialog()) return;
        if (error) throw Error(_friendlyAuthError(error));
        closeMoraAuthModal();
        showAuthToast('Password updated');
      }
    });
    return;
  }
  if (mode === 'recovery') return showAuthUnavailable(true);
  const recovery = document.createElement('dialog');
  recovery.id = 'authModal';
  recovery.className = 'mora-account-recovery mora-recovery-card';
  recovery.setAttribute('aria-label','Mora account');
  recovery.innerHTML = '<span class="mora-status-icon" aria-hidden="true"></span><h2>Sign in could not load</h2><p>Check your connection and reload this page.</p><div><button type="button" class="btn-home" data-auth-close>Close</button><button type="button" class="btn-home" data-auth-reload>Reload page</button></div>';
  recovery.querySelector('[data-auth-close]').onclick = () => recovery.close();
  recovery.querySelector('[data-auth-reload]').onclick = () => location.reload();
  recovery.addEventListener('close', () => closeMoraAuthModal(), { once: true });
  document.body.append(recovery);
  recovery.showModal();
}

window.isAuthRoutePath = isAuthRoutePath;
window.closeMoraAuthModal = closeMoraAuthModal;
window.showAuthModal = showAuthModal;

function closeUomVerifyModal() {
  const existing = typeof document !== 'undefined' ? document.getElementById('authModal') : null;
  if (existing && existing.dataset.googleOnboarding === '1') {
    closeMoraAuthModal({ fromPopstate: true });
  }
}

async function _invokeVerifyUom(payload) {
  const { data, error } = await _sb.functions.invoke('verify-uom', { body: payload });
  if (error) {
    let retryAfter;
    let msg = error.message || 'Verification failed. Please try again.';
    try {
      const parsed = await error.context?.json?.();
      if (parsed?.message) msg = parsed.message;
      retryAfter = parsed?.retryAfter;
    } catch (_) {}
    throw Object.assign(Error(msg), {cooldown:retryAfter});
  }
  if (!data?.ok) {
    throw Error(data?.message || 'Verification failed. Please try again.');
  }
  return data;
}

function showUomVerifyModal() {
  if (typeof document === 'undefined' || !authUser || _passwordRecoveryActive) return;
  if (!window.MoraAccount?.mountSignIn) return showAuthUnavailable(true);
  const existing = document.getElementById('authModal');
  if (existing?.dataset?.googleOnboarding === '1') return;
  showAuthModal('signup', '', { googleOnboarding: true, fromRoute: true });
  const mounted = document.getElementById('authModal');
  if (mounted) mounted.dataset.googleOnboarding = '1';
}

function showAuthUnavailable(signedIn = false) {
  const current = document.getElementById('authModal');
  if (current?.dataset.unavailable) return;
  if (current) closeMoraAuthModal({fromPopstate:true, discard:true});
  const dialog = document.createElement('dialog');
  dialog.id = 'authModal';
  dialog.className = 'mora-account-recovery mora-recovery-card';
  dialog.dataset.unavailable = '1';
  if (signedIn) dialog.dataset.googleOnboarding = '1';
  dialog.innerHTML = '<span class="mora-status-icon" aria-hidden="true"></span><h2>Account check unavailable</h2><p role="alert">Check your connection and try again.</p><div><button type="button" class="btn-home">Retry</button></div>';
  dialog.addEventListener('cancel', e => e.preventDefault());
  dialog.querySelector('button').onclick = () => location.reload();
  if (signedIn) {
    const exit = document.createElement('button');
    exit.className = 'btn-home';
    exit.textContent = 'Sign out';
    exit.onclick = () => authSignOut().catch(() => { dialog.querySelector('p').textContent = 'Sign out failed. Try again.'; });
    dialog.querySelector('div').append(exit);
  }
  document.body.append(dialog);
  dialog.showModal();
}

function checkUomVerification() {
  if (!authUser || _passwordRecoveryActive) return Promise.resolve({verified:false});
  if (_uomVerifyCache?.verified) {
    activateAccount();
    return Promise.resolve(_uomVerifyCache);
  }
  if (_eligibilityRequest) return _eligibilityRequest;
  const generation = authGeneration, uid = authUser.id;
  const task = (async () => {
    let timer;
    try {
      const {data,error} = await Promise.race([
        _sb.rpc('uom_verification_status'),
        new Promise((_, reject) => { timer=setTimeout(() => reject(Error('Timeout')),10000); })
      ]);
      if (generation !== authGeneration || _passwordRecoveryActive) return {verified:false};
      if (error || typeof data?.verified !== 'boolean') throw Error('Account unavailable');
      _uomVerifyCache = {userId:uid, verified:data.verified};
      if (data.verified) activateAccount();
      else showUomVerifyModal();
      return data;
    } catch {
      if (generation === authGeneration && !_passwordRecoveryActive) showAuthUnavailable(true);
      return {verified:false};
    } finally { clearTimeout(timer); }
  })();
  _eligibilityRequest = task;
  task.finally(() => { if (_eligibilityRequest === task) _eligibilityRequest = null; });
  return task;
}

window.checkUomVerification = checkUomVerification;
window.showUomVerifyModal = showUomVerifyModal;
window.closeUomVerifyModal = closeUomVerifyModal;

async function submitAuth({ mode, email, password, name, batch, rememberMe }) {
  const confirmationNotice = 'Check your inbox for a confirmation link. If you already have an account, sign in or reset your password.';
  const intakeBatch = batch ? Number(batch.replace('Batch ', '')) : null;
  if (!email || !password) throw Error('Please fill in all required fields.');

  if (mode === 'signup') {
    const cleanEmail = String(email || '').trim().toLowerCase();
    if (!UOM_EMAIL_RE.test(cleanEmail)) {
      let allowlisted = false;
      if (typeof _sb?.rpc === 'function') {
        try {
          const { data, error } = await _sb.rpc('can_signup_with_email', { p_email: cleanEmail });
          if (!error && data === true) allowlisted = true;
        } catch {}
      }
      if (!allowlisted) {
        throw Error('Please sign up with your @uom.lk university email (e.g. name.25@uom.lk).');
      }
    }
    if (!name) throw Error('Please enter a display name.');
    if (![21,22,23,24,25].includes(intakeBatch)) throw Error('Choose your intake batch.');
  }

  if (mode === 'login') {
    localStorage.setItem(AUTH_REMEMBER_KEY, rememberMe ? '1' : '0');
  }

  try {
    if (mode === 'signup') {
      localStorage.setItem(AUTH_REMEMBER_KEY, '1');
      const signupData = await authSignUp(email, password, name, intakeBatch);
      if (signupData?.session?.user) {
        setAuthUser(signupData.session.user);
        await checkUomVerification();
      } else {
        return confirmationNotice;
      }
    } else {
      await authSignIn(email, password);
      await checkUomVerification();
    }
  } catch(err) {
    if (mode === 'signup' && (err?.code === 'user_already_exists' || /already registered/i.test(err?.message || ''))) {
      return confirmationNotice;
    }
    throw Object.assign(Error(_friendlyAuthError(err)), { cooldown:_isAuthRateLimit(err) });
  }
}

window._sb = _sb;

window.SUPABASE_URL = SUPABASE_URL;
window.SUPABASE_ANON = SUPABASE_ANON;
