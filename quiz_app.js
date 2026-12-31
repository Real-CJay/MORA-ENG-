window.MoraMathWorker?.configureOwner(()=>[getUserId(),authGeneration,_navigationEpoch].join('|'));
window.MoraSmart?.configure({client:_sb,outbox:()=>window.MoraProgressOutbox,userId:getUserId,
  generation:()=>authGeneration,guestId:getGuestId});
window.MoraRegrading?.configure({client:_sb,outbox:()=>window.MoraProgressOutbox,userId:getUserId,
  generation:()=>authGeneration});
// quiz_app.js — Application logic, state, renderers

// Interactive visual playgrounds are gated OFF for live v1 launch (schema & sandbox kept intact for background testing / v1.1 rollout).
function isLivePlaygroundsEnabled() {
  if (typeof window === 'undefined') return false;
  if (window.MORA_PLAYGROUNDS_ENABLED === true) return true;
  try {
    const host = window.location?.hostname || '';
    if ((host === 'localhost' || host === '127.0.0.1') && new URLSearchParams(window.location?.search || '').get('playgrounds') === '1') {
      return true;
    }
  } catch (_) {}
  return false;
}
if (typeof window !== 'undefined' && window.MORA_PLAYGROUNDS_ENABLED !== true) {
  window.MORA_PLAYGROUNDS_ENABLED = isLivePlaygroundsEnabled();
}

// Helper: get current subject registry entry
function subj() { return SUBJECTS[state.currentSubject] || SUBJECTS.materials; }

// Returns the active past-paper pool based on appMode
function pastPool() {
  const s = subj();
  return state.appMode === 'fullpaper' ? s.pastPaper : s.pastUnit;
}

// progressKey for past modes
let state = {
  screen: 'landing',
  appMode: null,       // 'pastpaper', 'fullpaper', or 'target'
  currentSubject: 'materials',
  topics: [1,2,3,4,5],
  mode: 'standard',
  count: 20,
  questions: [],
  current: 0,
  answered: false,
  selected: -1,
  score: 0,
  results: [],
  showReview: false,
  timerSeconds: 0,
  timerInterval: null,
  timerPaused: false,
  countdownLimit: 0,
  countdownRemaining: 0,
  allDoneMode: '',
  targetHardOnly: false,
  categoryMode: 'pastpaper',
  categoryEntry: '',
  directoryQuery: '',
  directorySubject: 'all',
  directorySource: 'all',
  directoryOpenId: '',
  viewAllQuestions: [],  // pool for the view-all browser
  viewAllTitle: '',      // heading shown in that screen
  viewAllBack: 'home',  // screen to return to
  viewAllToken: '',     // token used to start quiz from browse screen
  devBlockFixture: false,
  devCurriculumSemester: '',
  devCurriculumDepartment: '',
  devCurriculumError: '',
  curriculumSemester: '',
  curriculumDepartment: '',
  curriculumStream: '',
  curriculumError: '',
  curriculumRoute: null,
  enrollmentDepartment: '',
  enrollmentSemester: '',
  enrollmentStream: '',
  catalogModuleOrigin: false,
  resumeOffset: 0,      // questions already answered before this session (for display)
  // ── Exam mode ──
  examPages: [],        // array of question arrays (one per page)
  examCurrentPage: 0,
  examAnswers: {},      // { questionId: selectedOptionIndex } — survives page nav
  examSubmitted: false
};

let _routerReady = false;
let _isApplyingRoute = false;
let _lastRoutePath = '';
let _allowQuizBackOnce = false;
let _pendingActiveQuizLeaveAction = null;

const QUIZ_MODE_META = {
  pastpaper: {
    key: 'pastpaper',
    label: 'Past Paper Quiz',
    setupScreen: 'home',
    backLabel: '&larr; Past Paper',
    categoryTitle: 'Past Papers',
    categorySubtitle: 'Choose a subject for unit-wise or full past paper practice.',
    categoryBadge: 'PP',
    categoryAccent: '#7fa3ff',
    timerTitle: 'Set a Time Limit?',
    timerAccent: '#6c8bef',
    timerAccentBg: '#1a2040',
    timerPresetSet: 'standard',
    supportsExam: true,
    adminLabel: 'Unit-wise Past Papers',
    completionQuestionLabel: 'Past Paper'
  },
  fullpaper: {
    key: 'fullpaper',
    label: 'Past Paper Quiz',
    setupScreen: 'paperHome',
    backLabel: '&larr; Full Papers',
    timerTitle: 'Set a Time Limit?',
    timerAccent: '#6c8bef',
    timerAccentBg: '#1a2040',
    timerPresetSet: 'fullpaper',
    supportsExam: true,
    adminLabel: 'Full Papers',
    completionQuestionLabel: 'Past Paper'
  },
  target: {
    key: 'target',
    label: 'Target Quiz',
    setupScreen: 'targetHome',
    backLabel: '&larr; Target Quiz',
    categoryTitle: 'Target Quiz',
    categorySubtitle: 'Choose a subject for curated normal and hard target questions.',
    categoryBadge: 'TQ',
    categoryAccent: '#43d7ff',
    timerTitle: 'Set a Target Quiz Time Limit?',
    timerAccent: '#e74c3c',
    timerAccentBg: '#2b0d0d',
    timerPresetSet: 'standard',
    supportsExam: false,
    adminLabel: 'Target Quiz',
    completionQuestionLabel: 'Target',
    isTarget: true
  }
};

const TARGET_VARIANT_META = {
  normal: {
    label: 'Normal Target',
    countLabel: 'Normal target questions',
    accent: '#43d7ff',
    selectedStyle: ''
  },
  hard: {
    label: 'Hard Target',
    countLabel: 'Hard target questions',
    accent: '#f87171',
    selectedStyle: 'background:#c0392b;border-color:#c0392b;'
  }
};

function getQuizModeMeta(mode = state.appMode) {
  return QUIZ_MODE_META[mode] || QUIZ_MODE_META.pastpaper;
}

function getQuizModeSetupScreen(mode = state.appMode) {
  return state.currentSubject ? 'subjectHome' : 'landing';
}

function quizModeAdminOptions(keys) {
  return keys.map(key => [key, getQuizModeMeta(key).adminLabel || key]);
}

function defaultExamModeKeys() {
  return Object.keys(QUIZ_MODE_META).filter(key => getQuizModeMeta(key).supportsExam);
}

function getTargetVariantMeta(hardOnly = state.targetHardOnly) {
  return hardOnly ? TARGET_VARIANT_META.hard : TARGET_VARIANT_META.normal;
}

function isActiveQuizScreen(screen = state.screen) {
  return screen === 'quiz' || screen === 'examQuiz';
}

function resetQuizAttemptState() {
  if (typeof resetAndCloseJanudaForNextQuestion === 'function') resetAndCloseJanudaForNextQuestion();
  else if (typeof _activeWalkthrough !== 'undefined') _activeWalkthrough = null;
  state.pathAttempt = null;
  state.smartOperationId=window.MoraSmart?crypto.randomUUID():null;
  state.v2Entry?.release?.();
  state.v2Entry = null;
  state.v2Attempt = null;
  state.v2Scope = null;
  state.invalidDrafts = new Map();
  state.v2ResponseApi = null;
  state.v2ExamApis?.forEach?.(api => { try { api?.dispose?.(); } catch (_) {} });
  state.v2ExamApis = null;
  state.examPaperTitle = '';
  state.v2SessionKind = '';
  state.v2SourceLabels = null;
  state.v2RenderedQuestionId = null;
  state.v2SaveStatus = '';
  state.v2ReturnScreen = null;
  state.timerPaused = false;
  state.timerSeconds = 0;
  state.timerStartedAt = null;
  state.clockReady = null;
  state.countdownRemaining = state.countdownLimit || 0;
  state.questions = [];
  state.current = 0;
  state.answered = false;
  state.selected = -1;
  state.score = 0;
  state.results = [];
  state.showReview = false;
  state.allDoneMode = '';
  state.examPages = [];
  state.examCurrentPage = 0;
  state.examAnswers = {};
  state.examSubmitted = false;
  state.flaggedOnlyMode = false;
  state.attemptId = crypto.randomUUID();
  state.attemptUserId = getUserId();
  state.devBlockFixture = false;
  window.MoraDevBlockFixtureActive = false;
  document.body.classList.remove('exam-active');
}

function resetActiveQuizStateForBrowse() {
  resetQuizAttemptState();
  state.resumeOffset = 0;
}

function clearViewAllBrowseState() {
  state.viewAllQuestions = [];
  state.viewAllTitle = '';
  state.viewAllBack = 'home';
  state.viewAllToken = '';
}

function clearBrowseState() {
  clearViewAllBrowseState();
  state.directoryOpenId = '';
}

function enterViewAllBrowseState(questions, title, backScreen, token) {
  resetActiveQuizStateForBrowse();
  state.viewAllQuestions = questions;
  state.viewAllTitle = title;
  state.viewAllBack = backScreen || 'home';
  state.viewAllToken = typeof token === 'string' ? token : '';
  state.screen = 'viewAll';
}

function exitViewAllBrowseState() {
  const backScreen = state.viewAllBack || 'home';
  clearViewAllBrowseState();
  state.screen = backScreen;
  renderApp();
}

function enterQuestionDirectoryBrowseState(subjectKey = state.currentSubject || 'all') {
  resetActiveQuizStateForBrowse();
  clearViewAllBrowseState();
  state.categoryEntry = '';
  state.directorySubject = subjectKey;
  state.directorySource = 'all';
  state.directoryQuery = '';
  state.directoryOpenId = '';
  state.screen = 'questionDirectory';
}

function targetPoolForSubject(subjectEntry = subj()) {
  return state.targetHardOnly ? subjectEntry.targetHard : subjectEntry.targetNormal;
}

function targetModeLabel() {
  return getTargetVariantMeta().label;
}

const MoraSubjectData = window.MoraSubjectData;
if (!MoraSubjectData) {
  throw new Error('MoraSubjectData must load before quiz_app.js');
}

var rootAssetPath = MoraSubjectData.rootAssetPath;
var isUnitOffline = MoraSubjectData.isUnitOffline;
var isPaperOffline = MoraSubjectData.isPaperOffline;
var _markOfflineItem = MoraSubjectData._markOfflineItem;
var _hasAnyOffline = MoraSubjectData._hasAnyOffline;
var subjectCount = MoraSubjectData.subjectCount;
var subjectTotalCount = MoraSubjectData.subjectTotalCount;
var isSubjectLoaded = MoraSubjectData.isSubjectLoaded;
var applySubjectData = MoraSubjectData.applySubjectData;
var ensureSubjectData = MoraSubjectData.ensureSubjectData;
var ensureAllSubjectData = MoraSubjectData.ensureAllSubjectData;
var getSubjectLoadError = MoraSubjectData.getSubjectLoadError;

// ── Offline / Download (per-unit and per-paper) ───────────────────────────────
const MoraOfflineCache = window.MoraOfflineCache;
if (!MoraOfflineCache) {
  throw new Error('MoraOfflineCache must load before quiz_app.js');
}
var _cacheSubjectData = MoraOfflineCache.cacheSubjectData;
var _cacheImages = MoraOfflineCache.cacheImages;

const MoraQuizUtils = window.MoraQuizUtils;
if (!MoraQuizUtils) {
  throw new Error('MoraQuizUtils must load before quiz_app.js');
}
var shuffle = MoraQuizUtils.shuffle;
var shuffleQuestionOptions = MoraQuizUtils.shuffleQuestionOptions;
var formatTime = MoraQuizUtils.formatTime;
var unitClass = MoraQuizUtils.unitClass;
var clampQuestionCount = MoraQuizUtils.clampQuestionCount;

const MoraSubjectHelpers = window.MoraSubjectHelpers;
if (!MoraSubjectHelpers) {
  throw new Error('MoraSubjectHelpers must load before quiz_app.js');
}
var subjectCategoryCount = MoraSubjectHelpers.subjectCategoryCount;

async function downloadForOffline(type, subjectKey, id) {
  if (isSyntheticDevSubject(subjectKey)) return;
  const safeId = String(id).replace(/[\s'"]/g, '-');
  const btn = document.getElementById(`ol-btn-${type}-${subjectKey}-${safeId}`);
  if (btn) { btn.disabled = true; btn.innerHTML = '<span style="opacity:0.6;font-size:0.79rem;">Saving...</span>'; }
  try {
    const s = await ensureSubjectData(subjectKey);
    const questions = type === 'unit'
      ? s.pastUnit.filter(q => q.unit === Number(id))
      : s.pastPaper.filter(q => String(q.year) === String(id));
    const images = [...new Set(questions.filter(q => q.img).map(q => rootAssetPath(q.img)))];
    await _cacheSubjectData(subjectKey);
    await _cacheImages(images);
    _markOfflineItem(type, subjectKey, id, true);
  } catch(e) {
    _markOfflineItem(type, subjectKey, id, false);
    showAuthToast(e.message || 'Offline download failed. Please retry.', 'danger');
  }
  renderApp();
}

async function removeFromOffline(type, subjectKey, id) {
  if (isSyntheticDevSubject(subjectKey)) return;
  _markOfflineItem(type, subjectKey, id, false);
  if (!_hasAnyOffline(subjectKey)) {
    const src = rootAssetPath(`subject_data/${subjectKey}.js?v=${MoraSubjectData.SUBJECT_DATA_VERSION}`);
    if (navigator.serviceWorker?.controller) {
      navigator.serviceWorker.controller.postMessage({ type: 'REMOVE_SUBJECT', url: src, subjectKey });
    }
  }
  renderApp();
}

function _offlineBtn(type, subjectKey, id) {
  if (isSyntheticDevSubject(subjectKey)) return '';
  const saved  = type === 'unit' ? isUnitOffline(subjectKey, id) : isPaperOffline(subjectKey, id);
  const safeId = String(id).replace(/[\s'"]/g, '-');
  const args = `data-offline-type="${escapeHTML(type)}" data-offline-subject="${escapeHTML(subjectKey)}" data-offline-id="${escapeHTML(id)}"`;
  if (saved) {
    return `<div class="offline-action saved-offline-action">
      <span>
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
        Saved offline
      </span>
      <button ${args} onclick="removeFromOffline(this.dataset.offlineType,this.dataset.offlineSubject,this.dataset.offlineType==='unit'?Number(this.dataset.offlineId):this.dataset.offlineId)"
        style="background:none;border:none;color:var(--text-muted);font-size:0.7rem;cursor:pointer;font-family:inherit;padding:0;transition:color 0.13s;"
        onmouseover="this.style.color='#f87171'"
        onmouseout="this.style.color='var(--text-muted)'">Remove</button>
    </div>`;
  }
  return `<button id="${escapeHTML(`ol-btn-${type}-${subjectKey}-${safeId}`)}" ${args} onclick="downloadForOffline(this.dataset.offlineType,this.dataset.offlineSubject,this.dataset.offlineType==='unit'?Number(this.dataset.offlineId):this.dataset.offlineId)"
    class="offline-action save-offline-action"
    style="background:rgba(108,139,239,0.07);border-color:rgba(108,139,239,0.2);color:var(--accent-light);"
    onmouseover="this.style.background='rgba(108,139,239,0.13)';this.style.borderColor='rgba(108,139,239,0.4)'"
    onmouseout="this.style.background='rgba(108,139,239,0.07)';this.style.borderColor='rgba(108,139,239,0.2)'">
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v13M7 11l5 5 5-5"/><line x1="2" y1="21" x2="22" y2="21"/></svg>
    Save offline
  </button>`;
}

window.downloadForOffline = downloadForOffline;
window.removeFromOffline  = removeFromOffline;
let _appTutorialStep = 0;
let _appTutorialActive = false;
let _appTutorialPrevState = null;
let _appTutorialGeneration = 0;
let _timerPreviewOnly = false;

let _janudaMsgSeq = 1;
function nextJanudaMsgId() {
  return 'jmsg-' + (_janudaMsgSeq++);
}
let _janudaScrollTargetId = null;
let _janudaScrollPending = false;

let chatState = {
  isOpen: false,
  messages: [{ id: 'jmsg-greeting', rev: 1, role: 'model', kind: 'text', text: "Hello Machan. I'm Januda Ayya but you can call me Sudu. Stuck on a tricky question? Throw it at me. Explaining difficult topics is like cutting through butter for me."}],
  isTyping: false
};

function screenNeedsSubjectData(screen) {
  return !isRemoteModule() && ['subjectHome', 'pastpaperHome', 'paperHome', 'home', 'targetHome', 'quiz', 'examQuiz', 'results', 'allDone'].includes(screen);
}

function hasBundledSubjectQuestions(subjectKey) {
  const s = subjectKey && SUBJECTS[subjectKey];
  if (!s) return false;
  if ((s.pastUnit?.length || 0) + (s.pastPaper?.length || 0) + (s.allTarget?.length || 0) > 0) return true;
  return typeof subjectTotalCount === 'function' ? subjectTotalCount(subjectKey) > 0 : false;
}

function isRemoteModule() {
  return !!state.curriculumRoute?.placementId && !hasBundledSubjectQuestions(state.currentSubject);
}

function renderSubjectLoading() {
  const s = subj();
  const loadError = getSubjectLoadError(state.currentSubject);
  if (loadError) {
    return renderPageRecovery(
      s.label || 'Could not load module',
      loadError,
      "ensureSubjectData('" + escapeHTML(state.currentSubject) + "').then(renderApp).catch(()=>renderApp())",
      'Retry'
    );
  }
  return `
    <section class="study-menu-loading" data-study-loading="topic" aria-busy="true">
      <p class="study-menu-status" role="status">Loading questions…</p>
      <div class="study-menu-title-placeholder" aria-hidden="true"></div>
      <div class="study-menu-card-placeholder" aria-hidden="true"></div>
      <div class="study-menu-card-placeholder" aria-hidden="true"></div>
      <div class="study-menu-card-placeholder" aria-hidden="true"></div>
    </section>
  `;
}


// ── Persistence: save & restore quiz progress ────────────────────────────────
// ── Persistence: remember answers across sessions ────────────────────────────
function playAlarm() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const beep = (freq, start, dur) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.connect(g); g.connect(ctx.destination);
      o.type = 'sine'; o.frequency.value = freq;
      g.gain.setValueAtTime(0.4, ctx.currentTime + start);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + start + dur);
      o.start(ctx.currentTime + start);
      o.stop(ctx.currentTime + start + dur + 0.05);
    };
    beep(880, 0, 0.18); beep(880, 0.22, 0.18); beep(880, 0.44, 0.18);
    beep(1100, 0.7, 0.4);
  } catch(e) {}
}

function startTimer() {
  stopTimer();
  state.timerSeconds = 0;
  state.timerStartedAt = null;
  state.countdownRemaining = state.countdownLimit || 0;
  const id = state.attemptId, attempt = state.v2Attempt;
  // Includes delayed hydration, transition skip, reduced motion and retries.
  const ready = () => {
    if (state.clockReady !== ready || state.attemptId !== id || state.v2Attempt !== attempt ||
        state.examSubmitted || !['quiz','examQuiz'].includes(state.screen)) return;
    const activeOverlay = document.getElementById('moraCelebrationOverlay');
    if (state.timerPaused || (activeOverlay && !activeOverlay.classList?.contains?.('is-exiting'))) return;
    if (attempt && state.v2ExamApis?.loading) return;
    if (attempt && !state.v2ResponseApi && !(state.v2ExamApis?.size &&
        (typeof getActiveExamVisibleQuestions === 'function' ? getActiveExamVisibleQuestions() : state.examPages[state.examCurrentPage])?.every(q => state.v2ExamApis.has(q.id)))) return;
    state.clockReady = null;
    attempt?.startClock?.();
    runQuizClock();
  };
  state.clockReady = ready;
  if (typeof requestAnimationFrame === 'function') requestAnimationFrame(ready);
  else ready();
}

function runQuizClock() {
  state.timerSeconds = 0;
  state.timerPaused = false;
  state.timerStartedAt = Date.now();
  state.timerPausedMs = 0;
  state.timerPauseStartedAt = null;
  if (state.countdownLimit > 0) {
    state.countdownRemaining = state.countdownLimit;
  }
  state.timerInterval = setInterval(() => {
    if (state.timerPaused || !['quiz','examQuiz'].includes(state.screen)) return;
    updateElapsedTime();
    if (state.countdownLimit > 0) {
      state.countdownRemaining = Math.max(0, state.countdownLimit - state.timerSeconds);
      const el = document.getElementById('quiz-timer');
      if (el) {
        el.textContent = formatTime(state.countdownRemaining);
        el.style.color = state.countdownRemaining <= 30 ? '#f87171' : '';
        el.style.fontWeight = state.countdownRemaining <= 30 ? '700' : '';
      }
      if (state.countdownRemaining <= 0) {
        stopTimer();
        playAlarm();
        // Timeout and manual submission share the same exactly-once completion.
        if (state.screen === 'examQuiz') submitExamPaper();
        else finishQuizAttempt(false);
        // flash overlay
        const flash = document.createElement('div');
        flash.style.cssText = 'position:fixed;inset:0;background:rgba(248,113,113,0.18);z-index:9999;pointer-events:none;animation:flashFade 1s ease forwards;';
        document.body.appendChild(flash);
        setTimeout(() => flash.remove(), 1000);
      }
    } else {
      const el = document.getElementById('quiz-timer');
      if (el) el.textContent = formatTime(state.timerSeconds);
    }
  }, 1000);
}

function pauseTimer() {
  if (state.timerPaused) return;
  if (typeof flushV2ExamApis === 'function') flushV2ExamApis();
  state.v2Attempt?.pause?.();
  updateElapsedTime();
  state.timerPauseStartedAt = Date.now();
  state.timerPaused = true;
  const btn = document.getElementById('pauseTimerBtn');
  const timerEl = document.getElementById('quiz-timer');
  if (btn) { btn.textContent = 'Resume'; btn.title = 'Resume timer'; btn.setAttribute('aria-pressed', 'true'); }
  if (timerEl) timerEl.style.opacity = '0.45';
  window.MoraSoundEffects?.playPause?.();
  window.MoraStudyUI?.syncPause?.(true);
  window.MoraDesktopUI?.mountStudySurface();
  if (state.v2Attempt) renderApp();
}

function resumeTimer() {
  if (!state.timerPaused) return;
  state.v2Attempt?.resume?.();
  state.timerPausedMs += Date.now() - state.timerPauseStartedAt;
  state.timerPauseStartedAt = null;
  state.timerPaused = false;
  const btn = document.getElementById('pauseTimerBtn');
  const timerEl = document.getElementById('quiz-timer');
  if (btn) { btn.textContent = 'Pause'; btn.title = 'Pause timer'; btn.setAttribute('aria-pressed', 'false'); }
  if (timerEl) timerEl.style.opacity = '';
  window.MoraSoundEffects?.playResume?.();
  window.MoraStudyUI?.syncPause?.(false);
  window.MoraDesktopUI?.mountStudySurface();
  if (state.v2Attempt) renderApp();
  state.clockReady?.();
}

function togglePauseTimer() {
  if (state.timerPaused) resumeTimer(); else pauseTimer();
}

function updateElapsedTime() {
  if (state.timerStartedAt == null) return;
  const end = state.timerPaused ? state.timerPauseStartedAt : Date.now();
  const elapsed = Math.max(0, Math.floor((end - state.timerStartedAt - state.timerPausedMs) / 1000));
  state.timerSeconds = state.countdownLimit > 0 ? Math.min(elapsed, state.countdownLimit) : elapsed;
}

function stopTimer() {
  state.clockReady = null;
  if (state.timerInterval) updateElapsedTime();
  if (state.timerInterval) { clearInterval(state.timerInterval); state.timerInterval = null; }
}

function getAnsweredQuestionIds() {
  return Object.keys(answerHistory);
}

function getUnansweredQuestions(pool) {
  const answered = getAnsweredQuestionIds();
  return pool.filter(q => !answered.includes(q.id));
}

function getUnansweredOrOriginalPool(pool) {
  const unanswered = getUnansweredQuestions(pool);
  return unanswered.length > 0 ? unanswered : pool;
}

function getSelectedPastPaperPool(allPast = pastPool()) {
  return state.topics.length > 0
    ? allPast.filter(q => state.topics.includes(q.year))
    : [...allPast];
}

function getSelectedPastUnitPool(allPast = pastPool()) {
  const pool = allPast.filter(q => state.topics.includes(q.unit));
  pool.sort((a, b) => a.unit - b.unit);
  return pool;
}

function getPastUnitPoolByUnit(unitId, subjectEntry = subj()) {
  return subjectEntry.pastUnit.filter(q => q.unit === Number(unitId));
}

function getPastPaperPoolByYear(year, subjectEntry = subj()) {
  return subjectEntry.pastPaper.filter(q => String(q.year) === String(year));
}

function applyWeakPracticePool(pool) {
  if (state.mode !== 'weak' || state.results.length === 0) return pool;
  const wrong = new Set(state.results.filter(r => !r.correct).map(r => r.id));
  const wrongQs = pool.filter(q => wrong.has(q.id));
  return wrongQs.length > 0 ? wrongQs : pool;
}

function applySmartPracticePool(pool) {
  return state.mode === 'smart'
    ? buildSmartPool(pool, state.currentSubject)
    : pool;
}

function getPracticeQuizPool(onlyWrong = false) {
  const activeMode = state.appMode;
  const allPast = pastPool();

  if (onlyWrong && state.results.length > 0) {
    const wrongIds = state.results.filter(r => !r.correct).map(r => r.id);
    const originals = new Map(state.results.filter(r => r.question).map(r => [r.id,r.question]));
    const pool = wrongIds.map(id => originals.get(id) || allPast.find(q => q.id === id)).filter(Boolean);
    return { activeMode, pool, fullScope: pool };
  }

  if (activeMode === 'fullpaper') {
    const selectedPool = getSelectedPastPaperPool(allPast);
    const pool = getUnansweredOrOriginalPool(selectedPool);
    return { activeMode, pool, fullScope: onlyWrong ? pool : selectedPool };
  }

  if (state.topics.length === 0) {
    return { activeMode, pool: [], fullScope: [], error: 'Please select at least one unit.' };
  }

  const selectedPool = getSelectedPastUnitPool(allPast);
  let pool = state.mode==='smart'&&window.MoraSmart?selectedPool:getUnansweredOrOriginalPool(selectedPool);
  pool = applyWeakPracticePool(pool);
  if(state.mode==='smart'&&(!window.MoraSmart||window.MoraSmart.snapshot(state.currentSubject).status!=='ready'))return {activeMode,pool:[],fullScope:selectedPool,error:'Smart progress unavailable. Select Smart again to retry.'};
  pool = applySmartPracticePool(pool);
  return { activeMode, pool, fullScope: onlyWrong ? pool : selectedPool };
}

function getTargetQuizPool(subjectEntry = subj()) {
  let sourcePool = [...targetPoolForSubject(subjectEntry)];
  if (state.topics.length > 0) {
    sourcePool = sourcePool.filter(q => state.topics.includes(q.unit));
  }
  return sourcePool;
}

function limitQuestionCount(pool, count = state.count) {
  return pool.slice(0, Math.min(count, pool.length));
}

function prepareTargetQuestionSet(pool) {
  return limitQuestionCount((state.mode==='smart'&&window.MoraSmart?buildSmartPool(pool,state.currentSubject):shuffle(pool)).map(shuffleQuestionOptions));
}

function getExamPool() {
  if (state.appMode === 'fullpaper') {
    return { pool: getSelectedPastPaperPool() };
  }
  if (state.topics.length === 0) {
    return { pool: [], error: 'Please select at least one unit.' };
  }
  return { pool: getSelectedPastUnitPool() };
}

function getViewAllPool(questions, subjectEntry = subj()) {
  if (Array.isArray(questions)) return questions;
  if (typeof questions === 'string') {
    const unitMatch = questions.match(/^pastUnit_unit_(\d+)$/);
    if (unitMatch) return getPastUnitPoolByUnit(unitMatch[1], subjectEntry);
    const yearMatch = questions.match(/^pastPaper_year_(.+)$/);
    if (yearMatch) return getPastPaperPoolByYear(yearMatch[1], subjectEntry);
  }
  return [];
}

function isLocalDevHost() {
  return ['', 'localhost', '127.0.0.1', '::1', '[::1]'].includes(location.hostname);
}

function shouldOpenDevBlockFixture() {
  if (!isLocalDevHost()) return false;
  return new URLSearchParams(location.search).get('devBlockFixture') === '1';
}

function shouldEnableDevSyntheticSubjects() {
  if (!isLocalDevHost()) return false;
  return new URLSearchParams(location.search).get('devSyntheticSubjects') === '1';
}

function shouldShowDevCurriculumNav() {
  return new URLSearchParams(location.search).get('devCurriculumNav') === '1';
}

function isSyntheticDevSubject(subjectKey = state.currentSubject) {
  return !!(subjectKey && SUBJECTS[subjectKey]?._devSynthetic);
}

function isSyntheticDevQuestion(question) {
  return !!(question?._devSynthetic || String(question?.id || '').startsWith('__dev_synthetic_'));
}

function enableDevBlockRendering() {
  window._appSettings = window._appSettings || {};
  window._appSettings.block_renderer_enabled = true;
}

function createSyntheticDevBlockQuestion(id, { unit = 1, year = 'Future Semester 2027 Pilot' } = {}) {
  return {
    id,
    unit,
    year,
    hard: false,
    _devSynthetic: true,
    text: 'DEV synthetic block question. This flat text is the fallback if block rendering is unavailable.',
    body: [
      { type: 'text', text: 'DEV-only synthetic block body for future subject/semester renderer testing.' },
      { type: 'math', latex: 'N \\times N' },
      {
        type: 'code',
        language: 'pseudocode',
        code: 'for i <- 1 to N\n  for j <- 1 to i\n    A[i][j] <- i + j'
      },
      {
        type: 'table',
        header: true,
        rows: [
          ['Schema', 'Purpose'],
          ['flat', 'legacy fallback'],
          ['block', 'future rich content']
        ]
      },
      {
        type: 'image',
        img: 'assets/icons/icon-192.png',
        alt: 'Mora Quiz icon used as a local dev-only synthetic image fixture'
      }
    ],
    opts: [
      'A[i][j] stores only the row number',
      'The nested loop fills the lower-triangular part of an N x N table',
      'The algorithm cannot use arrays',
      'The code runs only when j > i'
    ],
    ans: 1,
    exp: 'DEV synthetic fallback explanation. The block explanation should render when the bridge is enabled.',
    explanation: [
      { type: 'text', text: 'The correct answer is B because j runs from 1 to i for each row i.' },
      { type: 'math', latex: 'j \\le i' },
      {
        type: 'code',
        language: 'pseudocode',
        code: 'if j <= i\n  write A[i][j]\nelse\n  leave the cell unchanged'
      }
    ]
  };
}

function createSyntheticDevFlatQuestion(id, { unit = 1, year = 'Future Semester 2027 Pilot' } = {}) {
  return {
    id,
    unit,
    year,
    hard: false,
    _devSynthetic: true,
    text: 'DEV synthetic flat legacy question for mixed-schema testing.',
    opts: [
      'Legacy flat questions still render through quiz_app.js',
      'Legacy flat questions must use renderer-owned check buttons',
      'Legacy flat questions must be saved as production progress',
      'Legacy flat questions require a production subject file'
    ],
    ans: 0,
    exp: 'The synthetic harness keeps legacy flat rendering available beside block-shaped questions.'
  };
}

function buildSyntheticDevSubjects() {
  const unitSubjectQuestions = [
    createSyntheticDevBlockQuestion('__dev_synthetic_unit_block_q1', { unit: 1, year: 'Future Semester A' }),
    createSyntheticDevFlatQuestion('__dev_synthetic_unit_flat_q2', { unit: 1, year: 'Future Semester A' })
  ];
  const paperSubjectQuestions = [
    createSyntheticDevBlockQuestion('__dev_synthetic_paper_block_q1', { unit: 1, year: 'Future Semester 2027 Pilot' }),
    createSyntheticDevFlatQuestion('__dev_synthetic_paper_flat_q2', { unit: 2, year: 'Future Semester 2027 Pilot' })
  ];

  return {
    dev_future_unit: {
      key: 'dev_future_unit',
      label: 'DEV Synthetic Unit Lab',
      semesterId: 'sem2',
      departmentIds: ['all'],
      icon: 'DEV',
      color: '#f59e0b',
      colorBg: '#2b1a05',
      desc: 'Localhost-only fixture for future unit-wise subjects and mixed schemas.',
      pastUnit: unitSubjectQuestions,
      pastPaper: [],
      targetHard: [],
      targetNormal: [],
      allTarget: [],
      units: { 1: 'Future Semester A - Mixed Schema', 2: 'Future Semester B - Empty Unit' },
      unitColors: ['unit1', 'unit2'],
      hideEmptyPastUnits: true,
      historyKey: '__dev_synthetic_unit_history',
      progressKeyPastUnit: '__dev_synthetic_unit_progress',
      progressKeyPastPaper: '__dev_synthetic_unit_paper',
      progressKeyTarget: '__dev_synthetic_unit_target',
      _questionsLoaded: true,
      _devSynthetic: true
    },
    dev_future_paper: {
      key: 'dev_future_paper',
      label: 'DEV Synthetic Semester Pack',
      semesterId: 'sem2',
      departmentIds: ['all'],
      icon: 'DEV',
      color: '#22c55e',
      colorBg: '#082412',
      desc: 'Localhost-only fixture for future full-paper and View All block rendering.',
      pastUnit: [],
      pastPaper: paperSubjectQuestions,
      targetHard: [],
      targetNormal: [],
      allTarget: [],
      units: { 1: 'Future Paper Section A', 2: 'Future Paper Section B' },
      unitColors: ['unit1', 'unit2'],
      historyKey: '__dev_synthetic_paper_history',
      progressKeyPastUnit: '__dev_synthetic_paper_unit',
      progressKeyPastPaper: '__dev_synthetic_paper_progress',
      progressKeyTarget: '__dev_synthetic_paper_target',
      _questionsLoaded: true,
      _devSynthetic: true
    }
  };
}

function injectSyntheticDevSubjects() {
  if (!shouldEnableDevSyntheticSubjects()) return false;
  enableDevBlockRendering();
  if (!window.MoraDevSyntheticSubjectsActive) {
    Object.assign(SUBJECTS, buildSyntheticDevSubjects());
    window.MoraDevSyntheticSubjectsActive = true;
  }
  return true;
}

function createDevBlockFixtureQuestion() {
  return {
    id: '__dev_block_renderer_fixture_q1',
    unit: 1,
    year: 'Dev fixture',
    hard: false,
    text: 'Dev-only block renderer fixture. If blocks fail, this flat fallback text appears.',
    body: [
      { type: 'text', text: 'This dev-only question is rendered through the live renderQuiz() body bridge.' },
      { type: 'math', latex: 'N \\times N' },
      {
        type: 'code',
        language: 'pseudocode',
        code: 'for i <- 1 to N\n  for j <- 1 to i\n    A[i][j] <- i + j'
      },
      {
        type: 'table',
        header: true,
        rows: [
          ['Block type', 'Expected render'],
          ['text', 'paragraph'],
          ['math', 'KaTeX block'],
          ['code', 'pre/code block']
        ]
      },
      {
        type: 'image',
        img: 'assets/icons/icon-192.png',
        alt: 'Mora Quiz icon used as a local dev-only image fixture'
      }
    ],
    opts: [
      'Legacy option button A',
      'Legacy option button B - correct',
      'Legacy option button C',
      'Legacy option button D'
    ],
    ans: 1,
    exp: 'Dev-only flat fallback explanation. The block explanation should replace this when the bridge is enabled.',
    explanation: [
      { type: 'text', text: 'The explanation is also rendered through the block bridge after selecting an answer.' },
      { type: 'math', latex: 'j \\le i' },
      {
        type: 'code',
        language: 'pseudocode',
        code: 'if bridgeRendered = true\n  keep existing option buttons'
      }
    ]
  };
}

function startDevBlockRendererFixture() {
  enableDevBlockRendering();
  stopTimer();
  clearBrowseState();
  resetQuizAttemptState();
  window.MoraDevBlockFixtureActive = true;
  state.currentSubject = 'materials';
  state.appMode = 'pastpaper';
  state.categoryMode = 'pastpaper';
  state.categoryEntry = '';
  state.topics = [1];
  state.mode = 'standard';
  state.count = 1;
  state.resumeOffset = 0;
  state.devBlockFixture = true;
  state.questions = [createDevBlockFixtureQuestion()];
  state.screen = 'quiz';
  ensureActiveQuizHistoryEntry();
  renderApp();
}

function startQuiz(onlyWrong = false, pathAttempt = onlyWrong ? state.pathAttempt : null) {
  if(onlyWrong&&state.v2Attempt)return startV2Quiz(true);
  window.MoraCurriculum?.applyPending();
  if (window.MoraCurriculum?.isModuleAvailable(state.currentSubject) === false && !isSyntheticDevSubject()) {
    alert('This module is archived or its content is unavailable.'); return;
  }
  
  if ((onlyWrong&&state.v2Attempt)||subj()?.dynamic) {
    return startV2Quiz(onlyWrong);
  }

  const resolved = pathAttempt ? {
    pool: onlyWrong ? pathAttempt.questions.filter(q=>state.results.some(result=>result.id===q.id&&!result.correct))
      : pathAttempt.smart ? pathAttempt.questions : shuffle(getUnansweredOrOriginalPool(pathAttempt.questions)),
    fullScope: pathAttempt.questions
  } : getPracticeQuizPool(onlyWrong);
  const activeMode = resolved.activeMode;
  const pool = resolved.pool;
  const fullScope = resolved.fullScope;

  if (resolved.error) { alert(resolved.error); return; }

  if (pool.length === 0) { alert('No questions available for the selected filter.'); return; }
  const devSyntheticAttempt = isSyntheticDevSubject() || pool.some(isSyntheticDevQuestion);

  // Check if all questions have been answered
  if (!pathAttempt && !onlyWrong && !(state.mode==='smart'&&state.appMode!=='fullpaper')) {
    const answered = getAnsweredQuestionIds();
    if (fullScope.length > 0 && fullScope.every(q => answered.includes(q.id))) {
      state.screen = 'allDone';
      state.allDoneMode = activeMode;
      renderApp();
      return;
    }
    // How many already answered in this scope → used to show "Q 8 of 30" not "Q 1 of 22"
    state.resumeOffset = fullScope.filter(q => answered.includes(q.id)).length;
  } else {
    state.resumeOffset = 0;
  }

  clearBrowseState();
  resetQuizAttemptState();
  if (typeof snapshotPreQuizCelebrationBaseline === 'function') snapshotPreQuizCelebrationBaseline();
  if(pathAttempt){state.pathAttempt=pathAttempt;state.appMode='practice';state.mode='standard';}
  state.devBlockFixture = devSyntheticAttempt;
  if (devSyntheticAttempt) enableDevBlockRendering();
  state.questions = (pathAttempt?limitQuestionCount(pool,pathAttempt.count):state.appMode === 'fullpaper' ? pool : limitQuestionCount(pool)).map(q => ({...q}));
  state.screen = 'quiz';
  ensureActiveQuizHistoryEntry();
  startTimer();
  renderApp();
  if (!devSyntheticAttempt) {
    window.MoraCelebrationController?.showLoadingOverlay?.({ ...(typeof currentQuizLoadingCopy === 'function' ? currentQuizLoadingCopy() : {}), ready: true, minDurationMs: 1750 });
  }
  setTimeout(_maybeNudgeShortcuts, 800);
}

function startTargetQuiz() {
  window.MoraCurriculum?.applyPending();
  if (window.MoraCurriculum?.isModuleAvailable(state.currentSubject) === false && !isSyntheticDevSubject()) {
    alert('This module is archived or its content is unavailable.'); return;
  }
  state.appMode = 'target';
  if(state.mode==='smart'&&(!window.MoraSmart||window.MoraSmart.snapshot(state.currentSubject).status!=='ready')){alert('Smart progress unavailable. Select Smart again to retry.');return;}
  const sourcePool = getTargetQuizPool();

  if (sourcePool.length === 0) { alert('No questions available for the selected units.'); return; }

  // Filter out already-answered questions
  const unanswered = state.mode==='smart'&&window.MoraSmart?sourcePool:getUnansweredQuestions(sourcePool);

  // Check if all answered
  if (unanswered.length === 0) {
    state.screen = 'allDone';
    state.allDoneMode = 'target';
    renderApp();
    return;
  }

  const pool = prepareTargetQuestionSet(unanswered);
  clearBrowseState();
  resetQuizAttemptState();
  if (typeof snapshotPreQuizCelebrationBaseline === 'function') snapshotPreQuizCelebrationBaseline();
  state.resumeOffset = 0;
  state.questions = pool;
  state.screen = 'quiz';
  ensureActiveQuizHistoryEntry();
  startTimer();
  renderApp();
  window.MoraCelebrationController?.showLoadingOverlay?.({ ...(typeof currentQuizLoadingCopy === 'function' ? currentQuizLoadingCopy() : {}), ready: true, minDurationMs: 1750 });
}

function goHome() {
  stopTimer();
  state.screen = 'landing';
  renderApp();
}

function savePracticeAnswer(subject, questionId, selected, correct, metadata) {
  return dbSaveAnswer(subject, questionId, selected, correct, metadata);
}

function saveExamAnswer(subject, questionId, selected, correct, metadata) {
  return dbSaveAnswer(subject, questionId, selected, correct, metadata);
}

async function saveCompletedQuizSession(subject, appMode, score, total, timeTaken, countdownLimit, metadata) {
  const gradingResults=state.questions.map(question=>{
    const result=state.results.find(r=>r.id===question.id);
    return {question:structuredClone(question),selected:result?.selected??-1};
  });
  const results=state.results.filter(r=>r.selected>=0).map(r=>({question:structuredClone(r.question),correct:!!r.correct}));
  const sessionId=await dbSaveSession(subject, appMode, score, total, timeTaken, countdownLimit, metadata);
  if(window.MoraRegrading&&metadata.userId)await window.MoraRegrading.bundled(subject,appMode,gradingResults,timeTaken,
    {...metadata,operationId:metadata.regradeOperationId,sessionId});
  if(window.MoraSmart&&metadata.smartOperationId){
    await window.MoraSmart.prepare(results.map(r=>r.question));
    await window.MoraSmart.record(subject,results.map(r=>({questionId:r.question.id,
      versionId:window.MoraSmart.version(r.question),correct:r.correct})),{...metadata,operationId:metadata.smartOperationId});
  }
}

function canonicalAnswer(q, selected) {
  return q.optionOrder ? q.optionOrder[selected] : selected;
}

function savedAnswerIndex(q, history) {
  if (!history || history.answerFormat !== 'canonical-v1') return -1;
  return q.optionOrder ? q.optionOrder.indexOf(history.selected) : history.selected;
}

function saveAttemptMetadata() {
  return { userId: state.attemptUserId, occurredAt: new Date().toISOString(), answerFormat: 'canonical-v1',smartOperationId:state.smartOperationId,
    regradeOperationId:crypto.randomUUID() };
}

function reportSaveFailure(error) {
  console.warn('Progress save pending or failed:', error.message || error);
  showAuthToast('Progress could not be saved. Keep this page open and retry when storage is available.', 'danger');
}

function revealPracticeAnswer(q, idx) {
  if (typeof window !== 'undefined' && window.MoraStudyUI?.isMounted?.(document.getElementById('app'), 'question-player')) return false;
  const card = document.querySelector('#app .q-card');
  const buttons = card?.querySelectorAll('.options .opt-btn');
  const explanation = card?.querySelector('.explanation');
  const nextButton = card?.querySelector('.next-btn');
  const score = document.getElementById('quiz-score-value');
  const answered = document.getElementById('quiz-answered-value');
  const feedback = explanation?.querySelector('strong');
  if (!buttons || buttons.length !== q.opts.length || !feedback || !nextButton || !score || !answered) return false;
  buttons.forEach((button, i) => {
    button.disabled = true;
    button.classList.toggle('correct', i === q.ans);
    button.classList.toggle('wrong', i === idx && i !== q.ans);
  });
  feedback.textContent = idx === q.ans ? '✓ Correct!' : '✗ Incorrect.';
  explanation.style.display = '';
  nextButton.style.display = '';
  score.textContent = String(state.score);
  answered.textContent = `/ ${state.results.length}`;
  card.querySelector('.prev-answer-tag')?.remove();
  return true;
}

function selectAnswer(idx, desktopCommit = false) {
  if (state.timerPaused || state.answered || state.examSubmitted || state.screen !== 'quiz') return;
  if(!desktopCommit&&(window.MoraStudyUI?.chooseLegacyAnswer?.(idx)||window.MoraDesktopUI?.chooseLegacyAnswer(idx)))return;
  state.answered = true;
  state.selected = idx;
  const q = state.questions[state.current];
  if (state.results.some(r => r.question === q)) return;
  const correct = window.MoraQuestionRuntime.grade(q, String(canonicalAnswer(q,idx))).correct;
  if (correct) {
    state.score++;
    if (!state.devBlockFixture) window.MoraCelebrationController?.popXpBurst?.(15);
  }
  state.results.push({ id: q.id, correct, selected: idx, question: q });
  if (!state.devBlockFixture) {
    // Update in-memory history
    const selected = canonicalAnswer(q, idx);
    if (state.attemptUserId === getUserId()) {
      answerHistory[q.id] = { selected, correct, timestamp: Date.now(), answerFormat: 'canonical-v1' };
    }
    // Save to Supabase (no-op for guests)
    savePracticeAnswer(state.currentSubject, q.id, selected, correct, saveAttemptMetadata()).catch(reportSaveFailure);
  }
  if (!revealPracticeAnswer(q, idx)) renderApp();
  window.MoraDesktopShell?.refreshSession();
  window.MoraDesktopShell?.mountSessionControls();
  window.MoraDesktopUI?.mountStudySurface();
  if (typeof chatState !== 'undefined' && chatState.isOpen && _activeHints?.open && typeof renderChatMessages === 'function') {
    renderChatMessages();
  }
  if (!state.devBlockFixture) maybeNudgeJanuda();
}

function goToLegacyQuestion(targetIndex) {
  if (state.screen !== 'quiz' || state.timerPaused || state.examSubmitted) return;
  if (!Number.isInteger(targetIndex) || targetIndex < 0 || targetIndex >= state.questions.length) return;
  if (typeof resetAndCloseJanudaForNextQuestion === 'function') resetAndCloseJanudaForNextQuestion();
  else if (typeof clearActiveWalkthrough === 'function') clearActiveWalkthrough();
  state.current = targetIndex;
  const q = state.questions[state.current];
  const existing = state.results.find(r => r.question === q);
  state.answered = !!existing;
  state.selected = existing ? existing.selected : -1;
  renderApp();
}

function next() {
  if (state.screen !== 'quiz' || state.examSubmitted || !state.answered) return;
  if (typeof resetAndCloseJanudaForNextQuestion === 'function') resetAndCloseJanudaForNextQuestion();
  else if (typeof clearActiveWalkthrough === 'function') clearActiveWalkthrough();
  const step = typeof getPracticeStepNeighbors === 'function' ? getPracticeStepNeighbors() : null;
  const targetIdx = step ? step.nextIdx : (state.current + 1 < state.questions.length ? state.current + 1 : -1);
  if (targetIdx < 0 || targetIdx >= state.questions.length) {
    if (state.devBlockFixture) {
      state.answered = false;
      state.selected = -1;
      stopTimer();
      resetQuizAttemptState();
      state.screen = 'landing';
      renderApp();
      return;
    }
    requestFinishPracticeAttempt(false);
    return;
  }
  state.current = targetIdx;
  const nextQ = state.questions[state.current];
  const existing = state.results.find(r => r.question === nextQ);
  state.answered = !!existing;
  state.selected = existing ? existing.selected : -1;
  renderApp();
}

// ── Keyboard Shortcuts ────────────────────────────────────────────────────────
const SHORTCUTS = [
  { keys: ['1','2','3',' …'],  desc: 'Select answer option' },
  { keys: ['←','→'],           desc: 'Previous / next question' },
  { keys: ['Enter'],           desc: 'Check / next question' },
  { keys: ['Backspace'],       desc: 'Go back one question' },
  { keys: ['Space'],           desc: 'Pause / resume timer' },
  { keys: ['F'],               desc: 'Flag / unflag current question' },
  { keys: ['Alt+H'],           desc: 'Go to home screen' },
  { keys: ['Esc'],             desc: 'Close overlay / quit quiz' },
  { keys: ['?'],               desc: 'Show this shortcuts panel' },
];

function showShortcutsPanel() {
  document.getElementById('shortcutsPanel')?.remove();
  const closeSvg = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';
  document.body.insertAdjacentHTML('beforeend', `
    <div id="shortcutsPanel" class="guest-auth-overlay" role="dialog" aria-modal="true" aria-labelledby="moraShortcutsTitle" onclick="if(event.target===this)document.getElementById('shortcutsPanel')?.remove()">
      <div class="guest-auth-card mora-exit-modal mora-shortcuts-modal" onclick="event.stopPropagation()">
        <button type="button" class="mora-modal-close" aria-label="Close" onclick="document.getElementById('shortcutsPanel')?.remove()">${closeSvg}</button>
        <div class="mora-modal-kicker">Keyboard Shortcuts</div>
        <h2 id="moraShortcutsTitle">Quick Controls</h2>
        <div class="mora-shortcuts-list">
          ${SHORTCUTS.map(s => `
            <div class="mora-shortcut-row">
              <span class="mora-shortcut-desc">${s.desc}</span>
              <span class="mora-shortcut-keys">${s.keys.map(k =>
                `<kbd class="mora-kbd">${k}</kbd>`
              ).join('<span class="mora-shortcut-sep">/</span>')}</span>
            </div>`).join('')}
        </div>
        <p class="mora-shortcuts-foot">Shortcuts are active during quizzes</p>
      </div>
    </div>
  `);
}
window.showShortcutsPanel = showShortcutsPanel;

// Wire up global keyboard handler for quiz
(function initQuizKeyboard() {
  const SHORTCUT_NUDGE_KEY = 'mora_shortcut_nudge_seen';
  let lastInputWasKeyboard = false;
  document.addEventListener('keydown', (e) => {
    if (['Tab', 'Escape', 'Enter', ' ', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
      lastInputWasKeyboard = true;
    }
  }, true);
  document.addEventListener('pointerdown', () => { lastInputWasKeyboard = false; }, true);
  if (typeof window !== 'undefined') {
    window._moraFocusModalControl = function (el) {
      if (!el || typeof el.focus !== 'function') return;
      if (!lastInputWasKeyboard && el.dataset) {
        el.dataset.moraSuppressRing = '1';
        const clear = () => { delete el.dataset.moraSuppressRing; };
        el.addEventListener('blur', clear, { once: true });
        el.addEventListener('keydown', (ev) => { if (ev.key === 'Tab') clear(); }, { once: true });
      }
      el.focus();
    };
  }
  document.addEventListener('keydown', (e) => {
    if (document.getElementById('appTutorialOverlay') || document.getElementById('profileTutorialOverlay') ||
        document.getElementById('janudaIntroModal') || document.getElementById('imgViewer')?.classList?.contains('is-open')) return;
    if (document.getElementById('practiceSubmitSkippedPrompt') || document.getElementById('examSubmitDlg') ||
        document.getElementById('routeLeaveQuizPrompt')) {
      if (e.key === 'Escape') {
        e.preventDefault();
        if (document.getElementById('practiceSubmitSkippedPrompt')) cancelPracticeSubmitWarning();
        else if (document.getElementById('examSubmitDlg')) closeExamSubmitDialog();
        else cancelRouteLeaveQuiz();
      }
      return;
    }
    if (e.key === 'Escape') {
      if (document.getElementById('appTutorialOverlay') || document.getElementById('profileTutorialOverlay')) {
        e.preventDefault();
        return;
      }
      if (document.getElementById('timerModal')?.style.display === 'block') {
        e.preventDefault();
        closeTimerModal();
        return;
      }
      if (document.getElementById('shortcutsPanel')) { e.preventDefault(); document.getElementById('shortcutsPanel').remove(); return; }
      if (document.getElementById('routeLeaveQuizPrompt')) { e.preventDefault(); cancelRouteLeaveQuiz(); return; }
      if (document.querySelector?.('#v2-question-guide .help-wrap[data-open="true"]')) {
        e.preventDefault();
        if (typeof v2ReactHelp !== 'undefined') v2ReactHelp?.close?.();
        return;
      }
      if (document.querySelector?.('.mora-qmap-popover, .mora-qjump-popover, .mora-flag-popover, .mora-sound-popover, .mora-select-menu')) return;
      if (isActiveQuizScreen()) { e.preventDefault(); confirmLeaveActiveQuiz(); return; }
    }

    // Keep quiz shortcuts out of text/number answer fields and the native flag picker.
    const isChoiceInput = e.target.tagName === 'INPUT' && (e.target.type === 'radio' || e.target.type === 'checkbox');
    if ((!isChoiceInput && e.target.tagName === 'INPUT') || e.target.tagName === 'TEXTAREA' ||
        e.target.isContentEditable || e.target.id === 'v2-flag-jump') return;

    if (e.key === '?') {
      if (isActiveQuizScreen()) { e.preventDefault(); showShortcutsPanel(); return; }
      return;
    }

    // Alt+H → home from anywhere
    if (e.altKey && e.key.toUpperCase() === 'H') {
      e.preventDefault();
      if (isActiveQuizScreen()) {
        confirmLeaveActiveQuiz();
      } else {
        stopTimer();
        state.screen = 'landing';
        renderApp();
      }
      return;
    }

    // Tab selection and numeric keys belong to the open map, never to a question behind it.
  if (document.querySelector?.('.mora-qmap-popover')) return;
  // Let native quiz buttons handle Enter/Space, including Check, Pause and Finish.
    if ((state.v2Attempt||window.MoraDesktopUI?.isDesktop()) && e.target.closest?.('button') && ['Enter', ' '].includes(e.key)) return;
    if (state.v2Attempt && state.timerPaused && e.key !== ' ') {
      if (['Enter', 'Backspace'].includes(e.key)) e.preventDefault();
      return;
    }
    if (state.v2Attempt && (state.screen === 'quiz' || state.screen === 'examQuiz') &&
        e.key.toUpperCase() === 'F' && !e.repeat && !e.altKey && !e.ctrlKey && !e.metaKey) {
      const flag = document.getElementById('v2-flag-current');
      if (flag && !flag.disabled) { e.preventDefault(); flag.click(); }
      return;
    }
    if (e.key === ' ' && ['quiz','examQuiz'].includes(state.screen)) {
      e.preventDefault();
      togglePauseTimer();
      return;
    }
    if (state.screen !== 'quiz' || state.timerPaused) return;

    // ArrowLeft / ArrowRight → smooth question rotation in V2 Practice (outside form fields & popovers)
    if (state.v2Attempt && (e.key === 'ArrowLeft' || e.key === 'ArrowRight') &&
        !e.altKey && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'SELECT' &&
        !e.target.closest?.('[role="listbox"], [role="dialog"]')) {
      const step = typeof getPracticeStepNeighbors === 'function' ? getPracticeStepNeighbors() : null;
      const canPrev = step ? step.prevIdx >= 0 : state.current > 0;
      const canNext = step ? step.nextIdx >= 0 : state.current < (state.questions?.length || 0) - 1;
      if (e.key === 'ArrowLeft' && canPrev) {
        e.preventDefault();
        window.MoraSoundEffects?.playNavPrev?.();
        window.prevQuestion?.();
      } else if (e.key === 'ArrowRight' && canNext) {
        e.preventDefault();
        window.MoraSoundEffects?.playNavNext?.();
        window.nextQuestion?.(true);
      }
      return;
    }

    // 1–8 → select answer option (supports up to 8 options across Legacy and V2)
    const num = parseInt(e.key, 10);
    if (!isNaN(num) && num >= 1 && num <= 8 && !state.answered) {
      const idx = num - 1;
      if (state.v2Attempt) {
        const inputs = document.querySelectorAll?.('#v2-question-host .mq-option input');
        if (inputs && idx < inputs.length && !inputs[idx].disabled) {
          e.preventDefault();
          if (inputs[idx].type === 'checkbox') inputs[idx].checked = !inputs[idx].checked;
          else inputs[idx].checked = true;
          inputs[idx].focus?.({ preventScroll: true });
          if (typeof Event === 'function') inputs[idx].dispatchEvent?.(new Event('change', { bubbles: true }));
          window.MoraSoundEffects?.playTap?.();
        }
        return;
      }
      if (idx < (state.questions[state.current]?.opts?.length ?? 0)) {
        e.preventDefault();
        selectAnswer(idx);
      }
      return;
    }

    if (e.key === 'Enter' && !state.answered && state.v2Attempt &&
        state.questions?.[state.current]?.answer?.mode !== 'self_mark' &&
        typeof checkV2Answer === 'function' && state.v2ResponseApi?.canCheck?.()) {
      e.preventDefault();
      checkV2Answer();
      return;
    }
    if(e.key==='Enter'&&!state.answered&&(window.MoraStudyUI?.commitLegacyAnswer?.()||window.MoraDesktopUI?.commitLegacyAnswer())){e.preventDefault();return;}
    if(e.key==='Backspace'&&!state.v2Attempt&&(window.MoraStudyUI?.isMounted?.(document.getElementById('app'),'question-player')||window.MoraDesktopUI?.isDesktop())){e.preventDefault();return;}
    // Enter → next question
    const canEnterNext = state.answered ||
      (state.v2Attempt && state.v2ModelRevealedId === state.questions?.[state.current]?.id);
    if (e.key === 'Enter' && canEnterNext) {
      e.preventDefault();
      if (state.v2Attempt) window.nextQuestion();
      else next();
      return;
    }

    // Backspace → go back one step (only when not mid-answer; respects Review Flagged filtering)
    const backStep = typeof getPracticeStepNeighbors === 'function' ? getPracticeStepNeighbors() : null;
    const prevIdx = backStep ? backStep.prevIdx : state.current - 1;
    if (e.key === 'Backspace' && state.v2Attempt && prevIdx >= 0) {
      e.preventDefault();
      if (typeof window.prevQuestion === 'function') window.prevQuestion();
      else navigateV2Question(prevIdx, true);
      return;
    }
    if (e.key === 'Backspace' && !state.answered && prevIdx >= 0) {
      e.preventDefault();
      if (typeof goToLegacyQuestion === 'function') goToLegacyQuestion(prevIdx);
      else {
        state.current = prevIdx;
        state.answered = false;
        state.selected = -1;
        renderApp();
      }
      return;
    }

    // F → flag
    if (!state.v2Attempt && e.key.toUpperCase() === 'F' && state.questions[state.current] && !state.devBlockFixture) {
      e.preventDefault();
      toggleFlagUI(state.currentSubject, state.questions[state.current].id);
      return;
    }
  });

  // One-time nudge on first quiz entry (desktop only)
  window._quizShortcutNudgeFired = false;
})();

function _maybeNudgeShortcuts() {
  if (window._quizShortcutNudgeFired) return;
  if (window.matchMedia('(pointer:coarse)').matches) return; // skip on touch devices
  if (localStorage.getItem('mora_shortcut_nudge_seen')) return;
  window._quizShortcutNudgeFired = true;
  localStorage.setItem('mora_shortcut_nudge_seen', '1');

  // Figure out max option count for current question
  const q = state.questions?.[state.current];
  const maxOpt = q?.opts?.length ?? 4;
  const rangeLabel = maxOpt <= 1 ? '1' : `1–${maxOpt}`;

  function _kbd(t) {
    return `<kbd class="mora-kbd">${t}</kbd>`;
  }

  const toast = document.createElement('div');
  toast.id = 'moraShortcutToast';
  toast.className = 'mora-shortcut-toast';

  toast.innerHTML = [
    `${_kbd(rangeLabel)} to answer`,
    `${_kbd('Enter')} to submit / next`,
    `more at ${_kbd('?')}`,
  ].join('<span class="mora-shortcut-dot">·</span>');

  // Make it clickable to open the panel
  toast.title = 'Click to see all shortcuts';
  toast.addEventListener('click', () => { toast.remove(); showShortcutsPanel(); });

  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 6000);
}

function getGrade(pct) {
  if (getQuizModeMeta().isTarget) {
    if (pct >= 75) return {label:'A', msg:'Excellent performance - outstanding mastery!', color:'#4ade80'};
    if (pct >= 65) return {label:'B', msg:'Good work - solid understanding shown.', color:'#7dd3fc'};
    if (pct >= 50) return {label:'C', msg:'Passing - review the weaker areas.', color:'#fbbf24'};
    if (pct >= 35) return {label:'S', msg:'Satisfactory - more practice needed.', color:'#f97316'};
    return {label:'F', msg:'Needs improvement - keep studying!', color:'#f87171'};
  }
  if (pct >= 85) return {label:'Excellent', msg:'Outstanding performance!', color:'#4ade80'};
  if (pct >= 70) return {label:'Good', msg:'Solid understanding shown.', color:'#7dd3fc'};
  if (pct >= 50) return {label:'Passing', msg:'Review the tricky topics.', color:'#fbbf24'};
  return {label:'Needs work', msg:'Practice more and try again!', color:'#f87171'};
}

function unitTag(u) {
  const units = subj().units;
  return units[u] || '';
}

function startPaper(yr) {
  state.appMode = 'fullpaper';
  state.topics = [yr];
  showModePickerModal('fullpaper');
}

function startAllPapers() {
  state.appMode = 'fullpaper';
  state.topics = [];
  showModePickerModal('fullpaper');
}

// ── Exam Mode ─────────────────────────────────────────────────────────────────
let _pendingExamMode   = false;
let _modePickerPending = null;   // quiz mode stored while mode picker is open
let _modePickerBypass  = false;

function showModePickerModal(quizMode, bypassGuestPrompt = false) {
  const cfg = window._appSettings || {};
  const modeMeta = getQuizModeMeta(quizMode);
  // Skip picker if: target mode, exam disabled globally, or this mode not in allowed list
  const examAllowed = cfg.exam_mode_enabled !== false
    && (cfg.exam_mode_modes ?? defaultExamModeKeys()).includes(quizMode);
  if (!modeMeta.supportsExam || !examAllowed) {
    showTimerModal(quizMode, bypassGuestPrompt);
    return;
  }
  _modePickerPending = quizMode;
  _modePickerBypass  = bypassGuestPrompt;
  window.MoraCelebrationController?.preload?.();
  if (typeof window._cleanupModePickerKeys === 'function') {
    window._cleanupModePickerKeys();
  }
  document.getElementById('modePickerModal')?.remove();

  const isRemote = (typeof isRemoteModule === 'function' && isRemoteModule()) || Boolean(typeof _remoteQuizStart !== 'undefined' && _remoteQuizStart);
  const s = isRemote
    ? (typeof remoteMenuPresentation === 'function' ? remoteMenuPresentation() : { color: '#3B5BFF', label: '' })
    : (typeof subj === 'function' ? subj() : { color: '#3B5BFF', label: '' });
  const modInfo = window.MoraCurriculum?.getModuleInfo?.(state.currentSubject);
  const moduleName = (s && s.label) || modInfo?.label || state.currentSubject || 'Module';
  const theme = window.MoraDesktopUI?.moduleTheme?.(state.currentSubject, moduleName);
  const accentColor = (Array.isArray(theme) && theme[0]) || (s && s.color) || '#3B5BFF';
  const surfaceColor = (Array.isArray(theme) && theme[2]) || '#EEF2FF';

  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  const arrowSvg = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`;
  const closeSvg = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`;
  const practiceGlyph = `<span aria-hidden="true" class="mora-mode-glyph mora-mode-glyph-practice"><svg viewBox="0 0 28 28" width="26" height="26" fill="none"><rect x="8.2" y="4.2" width="14.2" height="14.8" rx="3.4" transform="rotate(9 8.2 4.2)" fill="#A7F3C0"/><rect x="4.6" y="7.8" width="15" height="15.8" rx="3.6" fill="#FFFFFF"/><path d="M8.8 15.8L11.1 18.1L15.6 13.1" stroke="#0F6E31" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`;
  const examGlyph = `<span aria-hidden="true" class="mora-mode-glyph mora-mode-glyph-exam"><svg viewBox="0 0 28 28" width="26" height="26" fill="none"><path d="M5.5 5.4C5.5 4.35 6.35 3.5 7.4 3.5H15.6L20.3 8.2V21.1C20.3 22.15 19.45 23 18.4 23H7.4C6.35 23 5.5 22.15 5.5 21.1V5.4Z" fill="#FFFFFF"/><path d="M15.4 3.5V8.4H20.3" fill="#D4D7DD"/><path d="M8.8 11.4H16.8M8.8 15H14.1M8.8 18.6H12.4" stroke="#140404" stroke-width="1.8" stroke-linecap="round"/><circle cx="19.3" cy="19.5" r="5.2" fill="${esc(accentColor)}" stroke="#140404" stroke-width="1.5"/><path d="M19.3 16.9V19.6L21.2 20.8" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`;

  document.body.insertAdjacentHTML('beforeend', `
    <div id="modePickerModal" class="mora-mode-modal-backdrop" style="--mm-accent:${esc(accentColor)};--mm-surface:${esc(surfaceColor)};" onclick="if(event.target===this)_closeModePickerModal()">
      <div class="mora-mode-modal-card" role="dialog" aria-modal="true" aria-labelledby="moraModeModalHeading" onclick="event.stopPropagation()">
        <button type="button" class="mora-mode-modal-close" aria-label="Close" onclick="_closeModePickerModal()">${closeSvg}</button>
        <div class="mora-mode-modal-head">
          <h2 id="moraModeModalHeading" class="mora-mode-modal-title">How do you want to practise?</h2>
        </div>
        <div class="mora-mode-modal-grid">
          <button type="button" class="mora-mode-card mora-mode-card-practice" data-mode-pick="practice" onclick="_pickQuizMode('practice')">
            ${practiceGlyph}
            <h3 class="mora-mode-card-title">Practice</h3>
            <p class="mora-mode-card-copy"><strong>Instant feedback</strong> after each question with explanations.</p>
            <div class="mora-mode-card-foot">
              <span class="mora-mode-card-tag mora-mode-card-tag-practice"><span class="mora-mode-tag-dot" aria-hidden="true"></span><span>Hints &amp; tutor</span></span>
              <span class="mora-mode-card-arrow">${arrowSvg}</span>
            </div>
          </button>
          <button type="button" class="mora-mode-card mora-mode-card-exam" data-mode-pick="exam" onclick="_pickQuizMode('exam')">
            ${examGlyph}
            <h3 class="mora-mode-card-title">Exam</h3>
            <p class="mora-mode-card-copy"><strong>${isRemote ? 'Timed navigation.' : 'All questions at once.'}</strong> Answers revealed only after you submit.</p>
            <div class="mora-mode-card-foot">
              <span class="mora-mode-card-tag mora-mode-card-tag-exam"><span class="mora-mode-tag-dot" aria-hidden="true"></span><span>Full paper</span></span>
              <span class="mora-mode-card-arrow">${arrowSvg}</span>
            </div>
          </button>
        </div>
      </div>
    </div>
  `);

  const onKeyDown = e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const target = e.target;
    if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable)) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      _closeModePickerModal();
    } else if (e.key === '1') {
      e.preventDefault();
      _pickQuizMode('practice');
    } else if (e.key === '2') {
      e.preventDefault();
      _pickQuizMode('exam');
    }
  };
  window.addEventListener('keydown', onKeyDown);
  window._cleanupModePickerKeys = () => {
    window.removeEventListener('keydown', onKeyDown);
    window._cleanupModePickerKeys = null;
  };
}
window.showModePickerModal = showModePickerModal;

function _closeModePickerModal(afterClose) {
  if (typeof window._cleanupModePickerKeys === 'function') {
    window._cleanupModePickerKeys();
  }
  const el = document.getElementById('modePickerModal');
  if (!el) {
    if (typeof afterClose === 'function') afterClose();
    return;
  }
  if (el.dataset.closing === '1') return;
  el.dataset.closing = '1';
  el.classList.add('is-closing');
  const reduced = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finish = () => {
    el.remove();
    if (typeof afterClose === 'function') afterClose();
  };
  if (reduced || typeof afterClose === 'function') {
    finish();
  } else {
    setTimeout(finish, 180);
  }
}
window._closeModePickerModal = _closeModePickerModal;

function _pickQuizMode(mode) {
  _closeModePickerModal(() => {
    _pendingExamMode = (mode === 'exam');
    showTimerModal(_modePickerPending, _modePickerBypass);
  });
}
window._pickQuizMode = _pickQuizMode;

// Extract a single shared-reference key for consecutive exam question grouping
function getV2SingleImageAssetId(q) {
  if (!q || q.stimulusId) return '';
  const found = [];
  if (Array.isArray(q.body)) {
    for (const b of q.body) {
      if (b && b.type === 'image' && b.assetId) found.push(String(b.assetId));
    }
  }
  if (Array.isArray(q.images)) {
    for (const id of q.images) {
      if (id && !found.includes(String(id))) found.push(String(id));
    }
  }
  return found.length === 1 ? found[0] : '';
}

function getExamSharedGroupKey(q) {
  if (!q) return '';
  const source = typeof state !== 'undefined' && state.v2Entry?.entryFor?.(q);
  const prefix = source?.versionId ? source.versionId + ':' : '';
  if (q.stimulusId) return prefix + `stim:${q.stimulusId}`;
  if (q.img) return `img:${q.img}`;
  if (q.context) return `ctx:${q.context}`;
  const v2Img = getV2SingleImageAssetId(q);
  if (v2Img) return prefix + `v2img:${v2Img}`;
  return '';
}

// Build paginated exam pages, keeping context/image/stimulus-linked questions together
function buildExamPages(questions, target = 10) {
  // Step 1: group consecutive questions sharing a context, img, stimulus, or single V2 figure
  const groups = [];
  let i = 0;
  while (i < questions.length) {
    const grp = [questions[i]];
    const baseKey = getExamSharedGroupKey(questions[i]);
    let j = i + 1;
    while (j < questions.length) {
      const curKey = getExamSharedGroupKey(questions[j]);
      if (baseKey && curKey && baseKey === curKey) { grp.push(questions[j]); j++; } else break;
    }
    groups.push(grp);
    i = j;
  }
  // Step 2: pack groups into pages of ~target questions
  const pages = [];
  let page = [];
  for (const grp of groups) {
    if (page.length > 0 && page.length + grp.length > target) {
      pages.push(page);
      page = [...grp];
    } else {
      page.push(...grp);
    }
  }
  if (page.length > 0) pages.push(page);
  return pages;
}

function showExamTransition(subjectLabelOrOptions, callback) {
  document.getElementById('examTransitionOverlay')?.remove();
  const opts = (subjectLabelOrOptions && typeof subjectLabelOrOptions === 'object')
    ? subjectLabelOrOptions
    : { moduleName: String(subjectLabelOrOptions || '') };
  const s = (typeof isRemoteModule === 'function' && isRemoteModule())
    ? null
    : (typeof subj === 'function' ? subj() : null);
  const modInfo = window.MoraCurriculum?.getModuleInfo?.(state.currentSubject);
  const moduleName = opts.moduleName || s?.label || modInfo?.label || 'Module';
  const moduleCode = opts.moduleCode || modInfo?.code || s?.code || '';
  const theme = window.MoraDesktopUI?.moduleTheme?.(state.currentSubject, moduleName);
  const accentColor = opts.accentColor || (Array.isArray(theme) && theme[0]) || s?.color || '#3B5BFF';
  const surfaceColor = opts.surfaceColor || (Array.isArray(theme) && theme[2]) || '#EEF2FF';
  const mode = opts.mode === 'practice' ? 'practice' : 'exam';

  if (window.MoraCelebrationController?.showPaperLaunchTransition) {
    return window.MoraCelebrationController.showPaperLaunchTransition({
      mode,
      moduleName,
      moduleCode,
      paperLabel: opts.paperLabel || '',
      questionCount: typeof opts.questionCount === 'number' ? opts.questionCount : (state.questions?.length || 0),
      accentColor,
      surfaceColor,
      isReady: opts.isReady !== undefined ? opts.isReady : true,
      progress: opts.progress,
      statusText: opts.statusText,
      allowSkip: opts.allowSkip,
      onSwap: typeof callback === 'function' ? () => callback() : undefined
    });
  }
  if (typeof callback === 'function') callback();
  return null;
}

function startExamQuiz(pathAttempt = null) {
  window.MoraCurriculum?.applyPending();
  if (window.MoraCurriculum?.isModuleAvailable(state.currentSubject) === false && !isSyntheticDevSubject()) {
    alert('This module is archived or its content is unavailable.'); return;
  }
  
  if (subj()?.dynamic) {
    return startV2Quiz(false); // V2 uses startV2Quiz for both, we determine exam from appMode
  }

  const resolved = pathAttempt ? {pool:pathAttempt.questions} : getExamPool();
  const pool = resolved.pool;
  if (resolved.error) { alert(resolved.error); return; }
  if (pool.length === 0) { alert('No questions available.'); return; }
  const devSyntheticAttempt = isSyntheticDevSubject() || pool.some(isSyntheticDevQuestion);

  clearBrowseState();
  resetQuizAttemptState();
  if(pathAttempt){state.pathAttempt=pathAttempt;state.appMode='exam';state.mode='standard';}
  state.devBlockFixture = devSyntheticAttempt;
  if (devSyntheticAttempt) enableDevBlockRendering();
  state.resumeOffset = 0;
  // Sample across sources, then keep their original ordering for linked exam questions.
  const sampled = pathAttempt ? new Set(limitQuestionCount(shuffle([...pool]),pathAttempt.count)) : null;
  state.questions       = (sampled?pool.filter(q=>sampled.has(q)):state.appMode === 'fullpaper' ? pool : limitQuestionCount(pool)).map(q => ({...q}));
  state.examPages       = buildExamPages(state.questions);
  state.screen          = 'examQuiz';
  ensureActiveQuizHistoryEntry();
  document.body.classList.add('exam-active');
  startTimer();
  // Show module-colored exam transition overlay, swapping the exam screen at midpoint
  const s = subj();
  const paperLabel = state.appMode === 'fullpaper' && state.topics.length === 1
    ? String(state.topics[0])
    : (pathAttempt?.label || (state.appMode === 'fullpaper' ? 'Complete Paper' : 'Exam Paper'));
  showExamTransition({
    mode: 'exam',
    moduleName: s.label,
    paperLabel,
    questionCount: state.questions.length
  }, () => renderApp());
}
window.startExamQuiz = startExamQuiz;

function examSelectAnswer(qId, optIdx) {
  if (state.timerPaused || state.examSubmitted || state.screen !== 'examQuiz') return;
  state.examAnswers[qId] = optIdx;
  window.MoraDesktopShell?.refreshSession?.();
  if (document.querySelector('#app [data-react-player="legacy-exam"]') && typeof mountUnifiedQuestionPlayer === 'function') {
    mountUnifiedQuestionPlayer(document.getElementById('app'));
    return;
  }
  // DOM-only: no full re-render so page position & other answers stay intact
  const card = document.getElementById('eq-' + qId);
  if (card) {
    card.querySelectorAll('.exam-opt').forEach((btn, i) => {
      btn.classList.toggle('exam-selected', i === optIdx);
      btn.querySelector('.exam-opt-letter')?.classList.toggle('sel', i === optIdx);
    });
  }
  const prog = document.querySelector('.exam-progress');
  if (prog) prog.textContent = `${Object.keys(state.examAnswers).length} / ${state.questions.length} answered`;
}
window.examSelectAnswer = examSelectAnswer;

// Flag toggle — DOM-only update, no re-render
async function toggleFlagUI(subject, qId) {
  const owner=getUserId(),generation=authGeneration;
  const adding = await toggleFlag(subject, qId);
  if(owner!==getUserId()||generation!==authGeneration)return;
  if (state.flaggedOnlyMode && typeof getFlaggedQuestionIndices === 'function' && getFlaggedQuestionIndices().length === 0) {
    state.flaggedOnlyMode = false;
  }
  if (document.querySelector('#app [data-react-player]') && typeof mountUnifiedQuestionPlayer === 'function') {
    mountUnifiedQuestionPlayer(document.getElementById('app'));
    window.MoraDesktopShell?.refreshSession?.();
    return;
  }
  document.querySelectorAll(`#flag-${qId}, #eflag-${qId}`).forEach(btn => {
    btn.classList.toggle('flagged', adding);
    btn.title = adding ? 'Remove flag' : 'Flag for review';
  });
}
window.toggleFlagUI = toggleFlagUI;

function startFlaggedQuiz(unitId) {
  const s = subj();
  const flagged = getFlaggedIds(s.key);
  const pool = s.pastUnit.filter(q => q.unit === unitId && flagged.has(q.id));
  startFlaggedPool(pool, [unitId]);
}

function startFlaggedPool(pool, units) {
  if (pool.length === 0) { alert('No flagged questions are available.'); return; }
  clearBrowseState();
  resetQuizAttemptState();
  state.resumeOffset = 0;
  state.appMode  = 'pastpaper';
  state.topics   = units;
  state.questions = pool.map(q => ({...q}));
  state.screen   = 'quiz';
  ensureActiveQuizHistoryEntry();
  startTimer();
  renderApp();
}
window.startFlaggedQuiz = startFlaggedQuiz;

// ── Reset quiz progress for a unit or paper ───────────────────────────────────
function confirmResetProgress(type, id, label) {
  // type: 'unit' | 'paper'   id: unitId | year string
  if (type !== 'unit' && type !== 'paper') return;
  document.getElementById('resetProgressDlg')?.remove();
  document.body.insertAdjacentHTML('beforeend', `
    <div id="resetProgressDlg" class="guest-auth-overlay" onclick="if(event.target===this)document.getElementById('resetProgressDlg')?.remove()">
      <div style="background:var(--surface);border:1.5px solid var(--border);border-radius:20px;padding:1.8rem 1.5rem;max-width:380px;width:calc(100% - 2rem);position:relative;">
        <button class="auth-close" onclick="document.getElementById('resetProgressDlg')?.remove()">×</button>
        <div style="font-size:0.68rem;font-weight:800;letter-spacing:0.12em;text-transform:uppercase;color:var(--accent-light);margin-bottom:0.7rem;">Reset Progress</div>
        <h2 style="font-size:1.05rem;margin-bottom:0.5rem;">Start ${escapeHTML(label)} over?</h2>
        <p style="font-size:0.85rem;color:var(--text-muted);line-height:1.6;margin-bottom:1.2rem;">
          Your answer history for this ${type === 'unit' ? 'unit' : 'paper'} will be cleared so you can attempt it fresh.<br>
          <strong style="color:var(--text);">Your quiz statistics and scores are kept.</strong>
        </p>
        <div class="guest-auth-actions">
          <button data-reset-type="${escapeHTML(type)}" data-reset-id="${escapeHTML(id)}" data-reset-label="${escapeHTML(label)}" onclick="document.getElementById('resetProgressDlg')?.remove();doResetProgress(this.dataset.resetType,this.dataset.resetId,this.dataset.resetLabel)">Reset &amp; Start Fresh</button>
          <button class="guest-primary" onclick="document.getElementById('resetProgressDlg')?.remove()">Keep Progress</button>
        </div>
      </div>
    </div>
  `);
}
window.confirmResetProgress = confirmResetProgress;

async function doResetProgress(type, id, label) {
  const s = subj();
  let qIds = [];
  if (type === 'unit') {
    qIds = s.pastUnit.filter(q => q.unit === Number(id)).map(q => q.id);
  } else {
    qIds = s.pastPaper.filter(q => String(q.year) === String(id)).map(q => q.id);
  }
  const owner=getUserId(),generation=authGeneration,history=answerHistory;
  try{await dbResetAnswers(s.key,qIds);}
  catch(error){if(owner===getUserId()&&generation===authGeneration)alert(error?.message==='PENDING_RESET'?'Sync your pending answers before resetting this unit or paper.':'Could not reset progress. Please retry.');return;}
  if(owner!==getUserId()||generation!==authGeneration||history!==answerHistory)return;
  qIds.forEach(qId=>{delete history[qId];});
  renderApp();
}
window.doResetProgress = doResetProgress;

function scrollExamCardIntoView(scrollToQuestionId) {
  const card = document.getElementById('eq-' + scrollToQuestionId);
  if (!card) return false;
  const scrollWrap = document.querySelector('#app .mora-exam-scroll');
  if (scrollWrap && scrollWrap.scrollHeight > scrollWrap.clientHeight + 2) {
    const wrapRect = scrollWrap.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    const targetTop = Math.max(0, scrollWrap.scrollTop + (cardRect.top - wrapRect.top) - 16);
    scrollWrap.scrollTo({ top: targetTop, behavior: 'smooth' });
    return true;
  }
  const sessionNav = document.getElementById('desktopSessionNav');
  const navBar = document.querySelector('.nav-bar');
  const toolbar = document.querySelector('#app .mora-exam-toolbar');
  const topChrome = (sessionNav && !sessionNav.hidden ? sessionNav.getBoundingClientRect().height : 0)
    || (navBar && getComputedStyle(navBar).display !== 'none' ? navBar.getBoundingClientRect().height : 0);
  const toolbarH = toolbar ? toolbar.getBoundingClientRect().height : 0;
  const targetY = Math.max(0, card.getBoundingClientRect().top + window.scrollY - topChrome - toolbarH - 16);
  window.scrollTo({ top: targetY, behavior: 'smooth' });
  return true;
}

function examGoToPage(delta, scrollToQuestionId = null) {
  if (state.timerPaused) return;
  const filtered=state.flaggedOnlyMode && state.v2Attempt;
  const next = (filtered ? state.flaggedPage||0 : state.examCurrentPage) + delta;
  if (next < 0 || next >= (filtered ? flaggedExamPages() : state.examPages).length) return;
  if (typeof flushV2ExamApis === 'function') flushV2ExamApis();
  if(filtered)state.flaggedPage=next;
  else {state.flaggedOnlyMode = false;state.examCurrentPage = next;}
  renderApp();
  if (scrollToQuestionId) {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (!scrollExamCardIntoView(scrollToQuestionId)) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    });
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
window.examGoToPage = examGoToPage;

function closeExamSubmitDialog() {
  document.getElementById('examSubmitDlg')?.remove();
  state.submitFocus?.focus?.();
  state.submitFocus = null;
}

function submitExamConfirm() {
  const total     = state.questions.length;
  if (state.v2Attempt && typeof flushV2ExamApis === 'function') flushV2ExamApis();
  if (state.invalidDrafts?.size && !canSubmitV2Drafts()) return;
  state.submitFocus = document.activeElement;
  const progress = state.v2Attempt && typeof v2ExamProgressSnapshot === 'function' ? v2ExamProgressSnapshot() : null;
  const answered = progress
    ? progress.totalAnswered
    : Object.keys(state.examAnswers).length;
  const missing = total - answered;
  const partial = progress?.totalPartial || 0;
  const blank = missing - partial;
  document.getElementById('examSubmitDlg')?.remove();
  const closeSvg = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';
  document.body.insertAdjacentHTML('beforeend', `
    <div id="examSubmitDlg" class="guest-auth-overlay" role="dialog" aria-modal="true" aria-labelledby="moraExamSubmitTitle" onclick="if(event.target===this)closeExamSubmitDialog()">
      <div class="guest-auth-card mora-exit-modal mora-exam-submit-modal" onclick="event.stopPropagation()">
        <button type="button" class="mora-modal-close" aria-label="Close" onclick="closeExamSubmitDialog()">${closeSvg}</button>
        <div class="mora-modal-kicker">Submit Exam</div>
        <h2 id="moraExamSubmitTitle">
          ${missing > 0 ? missing + ' question' + (missing > 1 ? 's' : '') + ' unanswered' : 'All questions answered'}
        </h2>
        <p>
          ${blank ? blank + ' blank. ' : ''}${partial ? partial + ' incomplete. ' : ''}Once submitted your answers are locked and the review is shown.
        </p>
        <div class="guest-auth-actions mora-exit-actions">
          <button class="primary" onclick="document.getElementById('examSubmitDlg')?.remove();submitExamPaper()">Submit Paper</button>
          <button class="guest-primary mora-modal-secondary" onclick="closeExamSubmitDialog()">Keep going</button>
        </div>
      </div>
    </div>
  `);
  const keepGoingBtn = document.getElementById('examSubmitDlg')?.querySelector?.('.guest-primary');
  if (typeof window._moraFocusModalControl === 'function') window._moraFocusModalControl(keepGoingBtn);
  else keepGoingBtn?.focus?.();
}
window.submitExamConfirm = submitExamConfirm;

function snapshotPreQuizCelebrationBaseline() {
  const owner = typeof getUserId === 'function' ? getUserId() : null;
  if (state._celebratedAchievementOwner !== owner) {
    state._celebratedAchievementOwner = owner;
    state._celebratedAchievementIds = new Set();
  }
  const snap = typeof _learningSnapshotCache !== 'undefined' ? _learningSnapshotCache : null;
  if (snap && Array.isArray(snap.achievements)) {
    state._preQuizUnlockedIds = new Set(snap.achievements.filter(a => a.unlocked).map(a => a.id));
    state._preQuizSnapshotConfirmed = true;
  } else {
    state._preQuizUnlockedIds = new Set();
    state._preQuizSnapshotConfirmed = false;
    if (typeof isLoggedIn === 'function' && isLoggedIn() && typeof dbLoadLearningSnapshot === 'function') {
      const startOwner = owner;
      dbLoadLearningSnapshot().then(loaded => {
        if (!loaded || !Array.isArray(loaded.achievements)) return;
        if ((typeof getUserId === 'function' ? getUserId() : null) !== startOwner) return;
        if (!state._preQuizSnapshotConfirmed) {
          state._preQuizUnlockedIds = new Set(loaded.achievements.filter(a => a.unlocked).map(a => a.id));
          state._preQuizSnapshotConfirmed = true;
        }
      }).catch(() => {});
    }
  }
  const sub = typeof subj === 'function' ? subj() : null;
  const bySub = snap?.bySubject?.[state.currentSubject];
  if (bySub && Number.isFinite(bySub.attempted)) {
    state._preQuizSolvedCount = bySub.attempted;
  } else if (sub && typeof answerHistory === 'object' && answerHistory) {
    state._preQuizSolvedCount = Object.keys(answerHistory).length;
  } else {
    state._preQuizSolvedCount = 0;
  }
}

function computeNewlyUnlockedAchievements({ signedIn, snap, prevUnlockedIds, celebratedIds, subjectKey, appMode, score, total, pct }) {
  if (!signedIn || !snap || !Array.isArray(snap.achievements)) return [];
  const alreadyUnlocked = new Set();
  for (const a of snap.achievements) {
    if (a?.unlocked) alreadyUnlocked.add(a.id);
  }
  if (prevUnlockedIds) {
    for (const id of prevUnlockedIds) alreadyUnlocked.add(id);
  }
  if (celebratedIds) {
    for (const id of celebratedIds) alreadyUnlocked.add(id);
  }

  const prevTotalQ = Number(snap.totals?.totalQuestions) || 0;
  const prevTotalCorrect = Number(snap.totals?.totalCorrect) || 0;
  const autoTotal = Math.max(0, Number(total) || 0);
  const autoCorrect = Math.max(0, Number(score) || 0);
  const nextTotalQuizzes = (Number(snap.totals?.totalQuizzes) || 0) + 1;
  const nextTotalQuestions = prevTotalQ + autoTotal;
  const nextTotalCorrect = prevTotalCorrect + autoCorrect;
  const nextAccuracy = nextTotalQuestions > 0 ? Math.round((nextTotalCorrect / nextTotalQuestions) * 100) : 0;

  const prevLongestStreak = Number(snap.totals?.longestStreak) || 0;
  const prevCurrentStreak = Number(snap.totals?.currentStreak) || 0;
  const now = new Date();
  const todayKey = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-');
  const practicedToday = Array.isArray(snap.sessions) && snap.sessions.some(r => {
    const d = new Date(r?.completed_at);
    if (!Number.isFinite(d.getTime())) return false;
    return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-') === todayKey;
  });
  const nextCurrentStreak = practicedToday ? prevCurrentStreak : prevCurrentStreak + 1;
  const nextLongestStreak = Math.max(prevLongestStreak, nextCurrentStreak);

  const subPrev = snap.bySubject?.[subjectKey];
  const subNextAttempted = (Number(subPrev?.attempted) || 0) + autoTotal;
  const subNextCorrect = (Number(subPrev?.correct) || 0) + autoCorrect;
  const subNextAcc = subNextAttempted > 0 ? Math.round((subNextCorrect / subNextAttempted) * 100) : 0;

  const metrics = {
    totalQuizzes: nextTotalQuizzes,
    totalQuestions: nextTotalQuestions,
    accuracy: nextAccuracy,
    longestStreak: nextLongestStreak,
    perfectScores: (autoTotal > 0 && autoCorrect === autoTotal && pct === 100) ? 1 : 0,
    fullPapers: appMode === 'fullpaper' ? 1 : 0
  };
  if (subjectKey) {
    metrics['master_' + subjectKey] = (subNextAttempted >= 100 && subNextAcc >= 85) ? 1 : 0;
  }

  const unlocked = [];
  for (const a of snap.achievements) {
    if (!a || a.unlocked || alreadyUnlocked.has(a.id)) continue;
    const nextVal = Number(metrics[a.metric] || 0);
    if (a.target > 0 && nextVal >= a.target) {
      unlocked.push({ id: a.id, title: a.title, desc: a.desc, group: a.group });
    }
  }
  return unlocked;
}

function currentQuizLoadingCopy() {
  const s = typeof subj === 'function' ? subj() : null;
  const modInfo = window.MoraCurriculum?.getModuleInfo?.(state.currentSubject);
  const label = s?.label || modInfo?.label || 'Mora Quiz';
  const code = modInfo?.code || s?.code || '';
  const isExam = state.appMode === 'fullpaper' || state.screen === 'examQuiz';
  const topic = state.pathAttempt?.label || (isExam ? 'Past Paper' : state.appMode === 'target' ? 'Target Quiz' : 'Topic Mastery');
  return {
    moduleBadge: code ? `${code} · ${topic}` : `${label} · ${topic}`,
    title: isExam ? 'Preparing your exam paper…' : 'Preparing your questions…',
    subtitle: isExam
      ? 'Loading verified past paper questions & timer'
      : 'Shuffling unit drills & Smart Practice priorities'
  };
}

function launchPostQuizCelebration({ isV2, exam, score, total, pct, manualCompleted = 0, manualTotal = 0 }) {
  if (!window.MoraCelebrationController?.showPostQuizCelebration) return;
  const s = typeof subj === 'function' ? subj() : null;
  const modInfo = window.MoraCurriculum?.getModuleInfo?.(state.currentSubject);
  const moduleLabel = s?.label || modInfo?.label || 'Module';
  const moduleCode = modInfo?.code || s?.code || '';
  const isPaper = state.appMode === 'fullpaper' || exam;
  const topicLabel = state.pathAttempt?.label || (isPaper ? 'Exam Archive' : state.appMode === 'target' ? 'Target Practice' : 'Practice Sprint');
  const kickerLabel = isPaper ? 'Paper Complete' : state.pathAttempt ? 'Unit Complete' : 'Quiz Complete';
  const studentName = (typeof isLoggedIn === 'function' && isLoggedIn() && typeof getDisplayName === 'function')
    ? getDisplayName()
    : '';
  const xpEarned = pct === null && manualTotal > 0
    ? Math.max(10, manualCompleted * 10)
    : Math.max(10, score * 15 + (pct === 100 && total > 0 ? 15 : 5));
  const snap = typeof _learningSnapshotCache !== 'undefined' ? _learningSnapshotCache : null;
  const solvedBefore = Number(state._preQuizSolvedCount) || 0;
  const newSolvedCount = Math.max(1, total || manualCompleted || 1);
  const solvedTotal = Math.max(solvedBefore + newSolvedCount, typeof subjectTotalCount === 'function' ? (subjectTotalCount(state.currentSubject) || 0) : 0, 20);
  const solvedAfter = Math.min(solvedTotal, solvedBefore + newSolvedCount);
  const unitPctBefore = Math.min(100, Math.round((solvedBefore / Math.max(1, solvedTotal)) * 100));
  const unitPctAfter = Math.min(100, Math.round((solvedAfter / Math.max(1, solvedTotal)) * 100));
  const dailyTarget = 25;
  const prevTotalQ = Number(snap?.totals?.totalQuestions) || 0;
  const dailyBefore = Math.min(dailyTarget, prevTotalQ % dailyTarget);
  const dailyAfter = Math.min(dailyTarget, dailyBefore + newSolvedCount);
  const streakDays = Math.max(1, Number(snap?.totals?.currentStreak) || parseInt(localStorage.getItem('eq_streak') || '1', 10) || 1);
  const wrongCount = Math.max(0, total - score);
  const smartHeadline = wrongCount === 0
    ? 'Weak-area priority cooling ↓'
    : `${wrongCount} ${wrongCount === 1 ? 'question' : 'questions'} queued for review`;
  const smartDetail = wrongCount === 0
    ? `${topicLabel} mastery is strengthening`
    : 'Smart Practice will prioritize missed concepts next';

  const signedIn = typeof isLoggedIn === 'function' && isLoggedIn();
  const prevUnlocked = state._preQuizUnlockedIds instanceof Set ? state._preQuizUnlockedIds : new Set();
  const celebratedIds = state._celebratedAchievementIds instanceof Set ? state._celebratedAchievementIds : new Set();
  const unlockedBadges = computeNewlyUnlockedAchievements({
    signedIn,
    snap,
    prevUnlockedIds: prevUnlocked,
    celebratedIds,
    subjectKey: state.currentSubject,
    appMode: state.appMode,
    score,
    total,
    pct
  });
  for (const b of unlockedBadges) celebratedIds.add(b.id);
  const totalBadgesCount = snap?.achievements?.length || 16;
  const confirmedUnlockedCount = Array.isArray(snap?.achievements)
    ? snap.achievements.filter(a => a.unlocked).length
    : prevUnlocked.size;
  const totalBadgesUnlocked = Math.min(totalBadgesCount, confirmedUnlockedCount + unlockedBadges.length);

  const nowLocal = new Date();
  const todayKey = `${nowLocal.getFullYear()}-${String(nowLocal.getMonth() + 1).padStart(2, '0')}-${String(nowLocal.getDate()).padStart(2, '0')}`;
  const streakDayStorageKey = `mora_streak_celebrated_day_${(typeof getUserId === 'function' && getUserId()) || 'guest'}`;
  let showStreak = true;
  try {
    if (localStorage.getItem(streakDayStorageKey) === todayKey) {
      showStreak = false;
    } else {
      localStorage.setItem(streakDayStorageKey, todayKey);
    }
  } catch (_) {}

  let weekDaysDone;
  try {
    const ui = window.MoraDesktopUI;
    const range = ui?.periodRange?.('Week');
    const week = range && snap?.sessions ? ui.aggregate(snap.sessions, range) : null;
    if (range && week?.days) {
      weekDaysDone = Array.from({ length: 7 }, (_, i) => {
        const d = new Date(range.start);
        d.setDate(d.getDate() + i);
        return week.days.has([d.getFullYear(), d.getMonth(), d.getDate()].join('-'));
      });
    }
  } catch (_) {}

  const celebrationPayload = {
    studentName,
    moduleCode,
    moduleLabel,
    topicLabel,
    kickerLabel,
    score,
    total,
    percent: pct,
    manualCompleted,
    manualTotal,
    xpEarned,
    unitPctBefore,
    unitPctAfter,
    solvedBefore,
    solvedAfter,
    solvedTotal,
    newSolvedCount,
    dailyBefore,
    dailyAfter,
    dailyTarget,
    streakDays,
    showStreak,
    weekDaysDone,
    smartHeadline,
    smartDetail,
    unlockedBadges,
    totalBadgesUnlocked,
    totalBadgesCount,
    onFinishToReview: () => {},
    onBackToModule: isV2
      ? () => leaveV2Results()
      : () => {
          if (typeof leaveResultsToModule === 'function') leaveResultsToModule();
          else goHome();
        },
    onReplayQuiz: isV2 ? undefined : () => startQuiz()
  };
  state._lastCelebrationPayload = celebrationPayload;
  window.MoraCelebrationController.showPostQuizCelebration(celebrationPayload);
}

function finishQuizAttempt(exam) {
  if (state.examSubmitted || !isActiveQuizScreen()) return;
  if (typeof clearPracticeSubmitWarning === 'function') clearPracticeSubmitWarning();
  document.getElementById('routeLeaveQuizPrompt')?.remove();
  if (typeof _pendingActiveQuizLeaveAction !== 'undefined') _pendingActiveQuizLeaveAction = null;
  state.submitFocus = null;
  state.leaveFocus = null;
  if (document.getElementById('imgViewer')?.classList?.contains('is-open')) window.closeImgViewer?.();
  if (state.v2Attempt) {
    const attempt = state.v2Attempt;
    const currentQuestion = state.questions[state.current];
    if (state.screen === 'examQuiz' && !state.timerPaused) {
      if (typeof flushV2ExamApis === 'function') flushV2ExamApis();
      if (currentQuestion && state.v2ResponseApi && state.v2RenderedQuestionId === currentQuestion.id) {
        const raw = state.v2ResponseApi.getAnswer();
        if (typeof captureV2Draft === 'function') captureV2Draft(attempt,currentQuestion.id,raw,document.getElementById('v2-question-host'));
        else attempt.setAnswer(currentQuestion.id,raw);
      }
    }
    if (state.invalidDrafts?.size && !canSubmitV2Drafts()) return;
    state.examSubmitted = true;
    stopTimer();
    document.getElementById('examSubmitDlg')?.remove();
    document.body.classList.remove('exam-active');
    const completed = attempt.complete();
    state.score = completed.summary.automaticCorrect;
    state.showReview = exam || !!state.invalidDrafts?.size;
    state.screen = 'results';
    state.v2SaveStatus = 'pending';
    renderApp();
    if (!state.devBlockFixture) {
      if (typeof isGuest === 'function' && isGuest()) {
        setTimeout(() => {
          if (['results', 'allDone'].includes(state.screen) && typeof isGuest === 'function' && isGuest()) {
            showGuestAccountModal('quiz-complete');
          }
        }, 350);
      } else if (typeof launchPostQuizCelebration === 'function') {
        launchPostQuizCelebration({
          isV2: true,
          exam,
          score: completed.summary.automaticCorrect,
          total: completed.summary.automaticTotal,
          pct: completed.summary.automaticPercent,
          manualCompleted: completed.summary.manualCompleted,
          manualTotal: completed.summary.manualTotal
        });
      }
    }
    attempt.persist().then(() => {
      if (state.v2Attempt === attempt) { state.v2SaveStatus = 'queued'; renderApp(); }
    }).catch(error => {
      if (state.v2Attempt === attempt) { state.v2SaveStatus = 'failed'; renderApp(); }
      reportSaveFailure(error);
    });
    return;
  }
  state.examSubmitted = true;
  stopTimer();
  document.getElementById('examSubmitDlg')?.remove();
  document.body.classList.remove('exam-active');
  if (exam) {
    state.results = state.questions.map(q => ({
      id: q.id, question: q, selected: state.examAnswers[q.id] ?? -1,
      correct: (state.examAnswers[q.id] ?? -1) >= 0 && window.MoraQuestionRuntime.grade(q,String(canonicalAnswer(q,state.examAnswers[q.id]))).correct
    }));
    state.score = state.results.filter(r => r.correct).length;
  }
  if (!exam) {
    const byId = new Map(state.results.map(r => [r.id,r]));
    state.results = state.questions.map(q => byId.get(q.id) || {id:q.id,question:q,selected:-1,correct:false});
  }
  const attempt = {
    subject: state.currentSubject, mode: state.appMode, score: state.score,
    total: state.questions.length, seconds: state.timerSeconds, limit: state.countdownLimit,
    results: state.results.slice(), metadata: saveAttemptMetadata(), dev: state.devBlockFixture
  };
  state.showReview = exam;
  state.screen = 'results';
  // Render before network work; callbacks below never read mutable quiz state.
  renderApp();
  if (!attempt.dev) {
    if (typeof isGuest === 'function' && isGuest()) {
      setTimeout(() => {
        if (['results', 'allDone'].includes(state.screen) && typeof isGuest === 'function' && isGuest()) {
          showGuestAccountModal('quiz-complete');
        }
      }, 350);
    } else if (typeof launchPostQuizCelebration === 'function') {
      const legacyPct = attempt.total > 0 ? Math.round((attempt.score / attempt.total) * 100) : 0;
      launchPostQuizCelebration({
        isV2: false,
        exam,
        score: attempt.score,
        total: attempt.total,
        pct: legacyPct
      });
    }
  }
  if (attempt.dev) return;
  const writes = [];
  if (exam) {
    for (const result of attempt.results) {
      if (result.selected < 0) continue;
      const selected = canonicalAnswer(result.question, result.selected);
      if (attempt.metadata.userId === getUserId()) {
        answerHistory[result.id] = {
          selected, correct: result.correct, timestamp: Date.now(), answerFormat: 'canonical-v1'
        };
      }
      writes.push(saveExamAnswer(attempt.subject, result.id, selected, result.correct, attempt.metadata));
    }
  }
  writes.push(saveCompletedQuizSession(attempt.subject, attempt.mode, attempt.score,
    attempt.total, attempt.seconds, attempt.limit, attempt.metadata));
  Promise.all(writes).catch(reportSaveFailure);
}

async function submitExamPaper() {
  finishQuizAttempt(true);
}
window.submitExamPaper = submitExamPaper;

// ── View All Questions ────────────────────────────────────────────────────────
// `questions` may be a real array OR a string token: 'pastUnit_unit_N' / 'pastPaper_year_YYYY'
function _resolveViewAllPool(questions) {
  return getViewAllPool(questions);
}

function showViewAllConfirm(token, title, backScreen) {
  document.getElementById('viewAllConfirm')?.remove();
  const resolved = _resolveViewAllPool(token);
  const n = resolved.length;
  document.body.insertAdjacentHTML('beforeend', `
    <div id="viewAllConfirm" class="guest-auth-overlay" onclick="if(event.target===this)document.getElementById('viewAllConfirm')?.remove()">
      <div class="guest-auth-card" role="dialog" aria-modal="true" style="max-width:380px;">
        <button class="auth-close" onclick="document.getElementById('viewAllConfirm')?.remove()">×</button>
        <div class="guest-auth-kicker">Full Paper</div>
        <h2 style="font-size:1.15rem;margin-bottom:0.5rem;">${escapeHTML(title)}</h2>
        <p style="font-size:0.88rem;color:var(--text-muted);line-height:1.6;">
          Shows all <strong style="color:var(--text);">${n} question${n!==1?'s':''}</strong>.
          Tap <strong style="color:var(--text);">Show Answer</strong> next to any question to reveal its answer and explanation.
        </p>
        <div class="guest-auth-actions">
          <button class="primary" onclick="document.getElementById('viewAllConfirm')?.remove();openViewAll(window._viewAllPending.q,window._viewAllPending.t,window._viewAllPending.b,window._viewAllPending.k)">Show Full Paper →</button>
          <button class="guest-primary" onclick="document.getElementById('viewAllConfirm')?.remove()">Cancel</button>
        </div>
      </div>
    </div>
  `);
  window._viewAllPending = { q: resolved, t: title, b: backScreen, k: token };
}

function openViewAll(questions, title, backScreen, token) {
  enterViewAllBrowseState(questions, title, backScreen, token);
  renderApp();
}
window.openViewAll = openViewAll;

// Start quiz directly from the browse/view-all screen
function startViewAllQuiz() {
  const token = state.viewAllToken;
  const unitMatch = token.match(/^pastUnit_unit_(\d+)$/);
  if (unitMatch) {
    const id = Number(unitMatch[1]);
    state.appMode = 'pastpaper';
    state.topics  = [id];
    state.screen  = 'home';
    showModePickerModal('pastpaper');
    return;
  }
  const yearMatch = token.match(/^pastPaper_year_(.+)$/);
  if (yearMatch) {
    startPaper(yearMatch[1]);
    return;
  }
}
window.startViewAllQuiz = startViewAllQuiz;

function selectAllTopics() {
  const s = subj();
  state.topics = Object.keys(s.units).map(Number).filter(id => s.pastUnit.filter(q => q.unit === id).length > 0);
  renderApp();
}
function deselectAllTopics() {
  const s = subj();
  const active = Object.keys(s.units).map(Number).filter(id => s.pastUnit.filter(q => q.unit === id).length > 0);
  if (active.length > 0) state.topics = [active[0]];
  renderApp();
}
function selectAllTargetTopics() {
  const s = subj();
  const pool = targetPoolForSubject(s);
  state.topics = Object.keys(s.units).map(Number).filter(id => pool.filter(q => q.unit === id).length > 0);
  renderApp();
}
function deselectAllTargetTopics() {
  const s = subj();
  const pool = targetPoolForSubject(s);
  const active = Object.keys(s.units).map(Number).filter(id => pool.filter(q => q.unit === id).length > 0);
  if (active.length > 0) state.topics = [active[0]];
  renderApp();
}

function toggleTopic(id) {
  // Don't allow selecting units that have no questions
  const s = subj();
  if (s.pastUnit.filter(q => q.unit === id).length === 0) return;
  if (state.topics.includes(id) && state.topics.length > 1) {
    state.topics = state.topics.filter(t => t !== id);
  } else if (!state.topics.includes(id)) {
    state.topics.push(id);
  }
  renderApp();
}

function toggleTargetTopic(id) {
  const s = subj();
  const pool = targetPoolForSubject(s);
  if (pool.filter(q => q.unit === id).length === 0) return;
  if (state.topics.includes(id) && state.topics.length > 1) {
    state.topics = state.topics.filter(t => t !== id);
  } else if (!state.topics.includes(id)) {
    state.topics.push(id);
  }
  renderApp();
}

async function setMode(m) {
  if(m==='smart'&&!window.MoraSmart){alert('Smart practice is currently unavailable. Please retry.');return;}
  if(m==='smart'&&window.MoraSmart){
    const moduleKey=state.currentSubject,owner=getUserId(),generation=authGeneration;
    const entry=SUBJECTS[moduleKey];
    if(entry)await window.MoraSmart.prepare(['pastUnit','pastPaper','targetNormal','targetHard'].flatMap(bucket=>entry[bucket]||[]));
    await window.MoraSmart.load(moduleKey);
    if(owner!==getUserId()||generation!==authGeneration||moduleKey!==state.currentSubject)return;
    if(window.MoraSmart.snapshot(moduleKey).status!=='ready'){alert('Smart practice is currently unavailable. Please retry.');return;}
  }
  state.mode=m;renderApp();
}

// ── Spaced Repetition ─────────────────────────────────────────────────────────
function buildSmartPool(questions, subject) {
  if(!window.MoraSmart)throw Error('Smart practice is currently unavailable. Please retry.');
  if(!questions.length)return [];
  const progress=Object.fromEntries(Object.entries(answerHistory).map(([id,row])=>[id,{completed:true,automatic:true,correct:row.correct}]));
  return window.MoraSmart.select(subject,questions,progress,Math.min(5000,questions.length),q=>window.MoraSmart.version(q));
}

function setQuestionCount(value, maxAvailable) {
  state.count = clampQuestionCount(value, maxAvailable);
  renderApp();
}

function renderQuestionCountPicker(maxAvailable, accent = 'var(--accent)') {
  const max = Math.max(1, parseInt(maxAvailable, 10) || 1);
  const presets = [20, 50, 100];
  const isCustom = !presets.includes(state.count);
  const chip = n => `
    <button type="button"
      class="question-count-chip ${state.count === n ? 'selected' : ''}"
      onclick="setQuestionCount(${n}, ${max})">
      ${n}
    </button>`;

  return `
    <div class="question-count-picker" style="--count-accent:${accent};">
      <div class="question-count-head">
        <span>Questions</span>
        <small>${max} available</small>
      </div>
      <div class="question-count-options">
        ${presets.map(chip).join('')}
        <label class="question-count-custom ${isCustom ? 'selected' : ''}">
          <span>Custom</span>
          <input type="number" min="1" max="${max}" value="${isCustom ? state.count : ''}"
            placeholder="${Math.min(20, max)}"
            onchange="setQuestionCount(this.value, ${max})"
            onfocus="this.select()">
        </label>
      </div>
    </div>`;
}

function routeSubjectKey() {
  return SUBJECTS[state.currentSubject]?.key || state.currentSubject || 'materials';
}

function curriculumPathForSelection(semesterId, departmentId, moduleKey, streamId) {
  const safeSemester = String(semesterId || '').trim();
  const safeDepartment = String(departmentId || '').trim();
  const safeModule = String(moduleKey || '').trim();
  if (!safeSemester || !safeModule) return '';
  if (safeDepartment && streamId) return `/semester/${encodeURIComponent(safeSemester)}/${encodeURIComponent(safeDepartment)}/${encodeURIComponent(streamId)}/${encodeURIComponent(safeModule)}`;
  return safeDepartment
    ? `/semester/${encodeURIComponent(safeSemester)}/${encodeURIComponent(safeDepartment)}/${encodeURIComponent(safeModule)}`
    : `/semester/${encodeURIComponent(safeSemester)}/${encodeURIComponent(safeModule)}`;
}

function curriculumRouteForSubject(subjectKey) {
  const route = state.curriculumRoute;
  if (!route || route.dataKey !== subjectKey || route.moduleKey !== subjectKey) return '';
  return curriculumPathForSelection(route.semesterId, route.departmentId, route.moduleKey, route.streamId);
}

function routeForState() {
  const subject = routeSubjectKey();
  const curriculumSubjectHomeRoute = state.screen === 'subjectHome'
    ? curriculumRouteForSubject(subject)
    : '';
  const routes = {
    landing: '/',
    curriculumModules: '/',
    enrollmentCatalog: '/catalog',
    categorySubjects: state.categoryMode === 'target' ? '/target-quiz' : '/past-papers',
    subjectHome: curriculumSubjectHomeRoute || `/subjects/${subject}`,
    pastpaperHome: `/subjects/${subject}/past-papers`,
    home: `/subjects/${subject}/past-papers/units`,
    paperHome: `/subjects/${subject}/past-papers/full`,
    targetHome: `/subjects/${subject}/target`,
    questionDirectory: '/questions',
    quiz: `/quiz/${subject}`,
    examQuiz: `/quiz/${subject}/exam`,
    results: `/quiz/${subject}/results`,
    allDone: `/quiz/${subject}/all-done`,
    history: '/history',
    stats: '/stats',
    dashboard: '/dashboard',
    profile: '/profile',
    analytics: '/analytics',
    weakAreas: '/weak-areas',
    achievements: '/achievements',
    leaderboards: '/leaderboards',
    admin: '/admin'
  };
  return routes[state.screen] || '/';
}

function routePayloadForState() {
  return {
    screen: state.screen,
    attemptId: isActiveQuizScreen() ? state.attemptId : undefined,
    subject: state.currentSubject,
    appMode: state.appMode,
    categoryMode: state.categoryMode,
    categoryEntry: state.categoryEntry,
    mode: state.mode,
    targetHardOnly: state.targetHardOnly,
    curriculumSemester: state.curriculumSemester,
    curriculumDepartment: state.curriculumDepartment,
    curriculumStream: state.curriculumStream,
    curriculumRoute: state.curriculumRoute,
    enrollmentDepartment: state.enrollmentDepartment,
    enrollmentSemester: state.enrollmentSemester,
    enrollmentStream: state.enrollmentStream,
    catalogModuleOrigin: state.catalogModuleOrigin,
    topics: Array.isArray(state.topics) ? [...state.topics] : []
  };
}

function canUseAppHistory() {
  return location.protocol === 'http:' || location.protocol === 'https:';
}

function syncRouteFromState(replace = false) {
  if (_appTutorialActive) return; // Demonstration screens are not navigation.
  if (_isApplyingRoute || !_routerReady || !canUseAppHistory() || !history.pushState) return;
  if (typeof document !== 'undefined' && typeof document.getElementById === 'function'
      && document.getElementById('authModal')
      && typeof isAuthRoutePath === 'function' && isAuthRoutePath(location.pathname)) {
    return;
  }
  const path = routeForState();
  if (path === _lastRoutePath && location.pathname === path) return;
  const payload = routePayloadForState();
  const method = replace || !_lastRoutePath ? 'replaceState' : 'pushState';
  history[method](payload, '', path);
  _lastRoutePath = path;
}

function writeRouteForCurrentState(replace = false) {
  if (!_routerReady || !canUseAppHistory() || !history.pushState) return;
  const path = routeForState();
  const method = replace || location.pathname === path ? 'replaceState' : 'pushState';
  history[method](routePayloadForState(), '', path);
  _lastRoutePath = path;
}

function ensureActiveQuizHistoryEntry() {
  _allowQuizBackOnce = false;
  writeRouteForCurrentState(location.pathname === routeForState());
}

function protectActiveQuizBrowserBack() {
  writeRouteForCurrentState(false);
  confirmLeaveActiveQuiz();
}

function requestLeaveActiveQuiz(action = null) {
  _pendingActiveQuizLeaveAction = typeof action === 'function' ? action : null;
  confirmLeaveActiveQuiz();
}

function requestLeaveActiveQuizToScreen(screen) {
  requestLeaveActiveQuiz(() => {
    state.screen = screen;
    renderApp();
  });
}

function setupRouteDefaults(subjectKey) {
  const s = SUBJECTS[subjectKey];
  if (!s) return;
  state.currentSubject = subjectKey;
  state.topics = Object.keys(s.units).map(Number);
}

function resolveCurriculumRoute(parts) {
  if (parts[0] !== 'semester') return null;
  if (parts.length !== 3 && parts.length !== 4 && parts.length !== 5) {
    return { ok: false, error: 'Malformed curriculum route.' };
  }
  if (typeof resolveModuleSelection !== 'function') {
    return { ok: false, error: 'Curriculum module adapter is unavailable.' };
  }

  const semesterId = parts[1] || '';
  const departmentId = parts.length >= 4 ? parts[2] : null;
  const streamId = parts.length === 5 ? parts[3] : null;
  const moduleKey = parts[parts.length-1];

  if (departmentId && typeof getSemesters === 'function' && typeof getDepartments === 'function') {
    const semesterExists = getSemesters().some(semester => semester && semester.id === semesterId);
    if (semesterExists && getDepartments(semesterId) === null) {
      return { ok: false, error: `Department route is not valid for common semester ${semesterId}.` };
    }
  }

  const resolved = resolveModuleSelection({ semesterId, departmentId, streamId, moduleKey });
  if (!resolved) {
    return {
      ok: false,
      error: resolveModuleSelection.lastError || 'Curriculum route could not be resolved.'
    };
  }
  return { ok: true, semesterId, departmentId: departmentId || '', streamId:streamId || '', moduleKey,
    dataKey: resolved.dataKey, placementId:resolved.placementId, remoteCandidate:resolved.remoteCandidate };
}

function hasUnqueuedResult() {
  return !!state.v2Attempt && ['pending','failed'].includes(state.v2SaveStatus);
}
window.addEventListener?.('beforeunload',event=>{
  if(typeof hasUnqueuedResult==='function' && hasUnqueuedResult()){event.preventDefault();event.returnValue='';}
});

function applyRoute(path, routeState) {
  if((typeof hasUnqueuedResult==='function' && hasUnqueuedResult()) || window.MoraCurriculumAdmin?.canLeave()===false || window.MoraContentUploadAdmin?.canLeave()===false || window.MoraContentStudio?.canLeave?.()===false){
    if(canUseAppHistory())history.replaceState(routePayloadForState(),'',routeForState());
    return;
  }
  window.MoraCurriculum?.applyPending();
  if (typeof _appTutorialActive !== 'undefined' && _appTutorialActive) finishAppTutorial(false);
  state.curriculumError = '';
  const parts = path.replace(/^\/+|\/+$/g, '').split('/').filter(Boolean);
  const isAuthRoute = parts.length === 1 && (parts[0] === 'signin' || parts[0] === 'signup' || parts[0] === 'login');
  let nextScreen = 'landing';
  let subjectKey = routeState?.subject || state.currentSubject;
  let nextAppMode = routeState?.appMode ?? state.appMode;
  let nextCategoryEntry = routeState?.categoryEntry || '';
  let enterDirectoryFromRoute = false;
  let nextCurriculumRoute = null;
  const catalogPending = window.MoraCurriculum?.getStatus?.()?.source === 'bundled';
  const resolveModuleRouteFallback = (key, preferredRoute) => {
    if (!key) return null;
    if (preferredRoute?.placementId && preferredRoute.moduleKey === key) {
      const info = window.MoraCurriculum?.getModuleInfo?.(key, preferredRoute.placementId);
      if (catalogPending || info?.placementId === preferredRoute.placementId) {
        return {
          semesterId: preferredRoute.semesterId || SUBJECTS[key]?.semesterId || 'sem1',
          departmentId: preferredRoute.departmentId || '',
          streamId: preferredRoute.streamId || '',
          moduleKey: key,
          dataKey: key,
          placementId: preferredRoute.placementId
        };
      }
    }
    if (preferredRoute?.semesterId && typeof resolveModuleSelection === 'function') {
      const resolved = resolveModuleSelection({
        semesterId: preferredRoute.semesterId,
        departmentId: preferredRoute.departmentId || null,
        streamId: preferredRoute.streamId || null,
        moduleKey: key
      });
      if (resolved?.placementId) {
        return {
          semesterId: preferredRoute.semesterId,
          departmentId: preferredRoute.departmentId || '',
          streamId: preferredRoute.streamId || '',
          moduleKey: key,
          dataKey: resolved.dataKey,
          placementId: resolved.placementId
        };
      }
    }
    if(preferredRoute?.semesterId)return {...preferredRoute,moduleKey:key,placementId:null};
    const found = window.MoraCurriculum?.findPlacementForModule?.(key);
    if (found?.placementId) return found;
    const semId = SUBJECTS[key]?.semesterId || 'sem1';
    const placed = window.MoraCurriculum?.getPlacement?.(semId, null, null, key);
    if (placed?.placementId) {
      return {
        semesterId: semId,
        departmentId: '',
        streamId: '',
        moduleKey: key,
        dataKey: key,
        placementId: placed.placementId
      };
    }
    return null;
  };

  if (parts[0] === 'semester') {
    const curriculumRoute = resolveCurriculumRoute(parts);
    if (curriculumRoute?.ok) {
      subjectKey = curriculumRoute.dataKey;
      if (SUBJECTS[subjectKey]) setupRouteDefaults(subjectKey);
      nextScreen = 'subjectHome';
      nextCurriculumRoute = {
        semesterId: curriculumRoute.semesterId,
        departmentId: curriculumRoute.departmentId || '',
        streamId: curriculumRoute.streamId || '',
        moduleKey: curriculumRoute.moduleKey,
        dataKey: curriculumRoute.dataKey,
        placementId: curriculumRoute.placementId
      };
    } else if (catalogPending && parts.length >= 3 && parts.length <= 5) {
      subjectKey = parts[parts.length - 1];
      if (SUBJECTS[subjectKey]) setupRouteDefaults(subjectKey);
      nextScreen = 'subjectHome';
      nextCurriculumRoute = {
        semesterId: parts[1] || '',
        departmentId: parts.length >= 4 ? (parts[2] || '') : '',
        streamId: parts.length === 5 ? (parts[3] || '') : '',
        moduleKey: subjectKey,
        dataKey: subjectKey,
        placementId: null
      };
    } else {
      console.warn('[Mora Quiz] Refused curriculum route:', curriculumRoute?.error || path);
      state.curriculumError = curriculumRoute?.error || 'This module is unavailable.';
    }
  } else if (parts[0] === 'subjects' && parts[1] && (SUBJECTS[parts[1]] ||
      window.MoraCurriculum?.findPlacementForModule?.(parts[1]) || catalogPending)) {
    subjectKey = parts[1];
    if (SUBJECTS[subjectKey]) setupRouteDefaults(subjectKey);
    nextScreen = 'subjectHome';
    if (typeof hasBundledSubjectQuestions === 'function' && !hasBundledSubjectQuestions(subjectKey)) {
      const resolved = resolveModuleRouteFallback(subjectKey, routeState?.curriculumRoute);
      if (resolved?.placementId) {
        nextCurriculumRoute = resolved;
      }
    }
    if (parts[2] === 'past-papers' && parts[3] === 'full') nextAppMode = 'fullpaper';
    else if (parts[2] === 'target') nextAppMode = 'target';
    else if (parts[2] === 'past-papers' && parts[3] === 'units') nextAppMode = 'pastpaper';
  } else if (parts[0] === 'quiz' && parts[1] && (SUBJECTS[parts[1]] ||
      (parts[1] === state.currentSubject && state.curriculumRoute?.placementId && state.curriculumRoute.moduleKey === parts[1]) ||
      routeState?.curriculumRoute?.moduleKey === parts[1] ||
      window.MoraCurriculum?.findPlacementForModule?.(parts[1]) ||
      catalogPending)) {
    subjectKey = parts[1];
    if (SUBJECTS[subjectKey]) setupRouteDefaults(subjectKey);
    if (subjectKey === state.currentSubject && state.curriculumRoute?.moduleKey === subjectKey && state.curriculumRoute?.placementId) {
      nextCurriculumRoute = state.curriculumRoute;
    } else if (typeof hasBundledSubjectQuestions !== 'function' || !hasBundledSubjectQuestions(subjectKey)) {
      nextCurriculumRoute = resolveModuleRouteFallback(subjectKey, routeState?.curriculumRoute);
    }
    if (parts[2] === 'results') nextScreen = state.questions.length ? 'results' : 'subjectHome';
    else if (parts[2] === 'all-done') nextScreen = 'allDone';
    else {
      const matching = state.questions.length && !state.examSubmitted && state.currentSubject === subjectKey &&
        state.attemptId && routeState?.attemptId === state.attemptId;
      const requested = parts[2] === 'exam' ? 'examQuiz' : 'quiz';
      const isExam = Boolean(state.examPages?.length || state.v2Attempt?.isPractice?.() === false);
      nextScreen = matching && requested === routeState.screen && (requested === 'examQuiz') === isExam
        ? requested : 'subjectHome';
    }
  } else {
    const simpleRoutes = {
      history: 'history',
      stats: 'stats',
      dashboard: 'dashboard',
      catalog: 'enrollmentCatalog',
      profile: 'profile',
      analytics: 'analytics',
      'weak-areas': 'weakAreas',
      achievements: 'achievements',
      leaderboards: 'leaderboards',
      'past-papers': 'dashboard',
      'target-quiz': 'dashboard',
      questions: 'questionDirectory',
      admin: 'admin'
    };
    nextScreen = simpleRoutes[parts[0]] || 'landing';
    if (parts.length === 0 && routeState?.screen === 'curriculumModules' && typeof routeState.curriculumSemester === 'string') {
      const canRestoreCurriculumModules = typeof getSemesters === 'function'
        && typeof isArchived === 'function'
        && getSemesters().some(semester => semester && semester.id === routeState.curriculumSemester)
        && !isArchived(routeState.curriculumSemester);
      if (canRestoreCurriculumModules) nextScreen = 'curriculumModules';
    }
    enterDirectoryFromRoute = parts[0] === 'questions';
    if (parts[0] === 'past-papers') state.categoryMode = 'pastpaper';
    if (parts[0] === 'target-quiz') state.categoryMode = 'target';
  }

  if (['subjectHome','home','paperHome','pastpaperHome','targetHome','quiz','examQuiz'].includes(nextScreen)
      && !catalogPending
      && window.MoraCurriculum?.isModuleAvailable(subjectKey) === false && !nextCurriculumRoute?.placementId && !isSyntheticDevSubject(subjectKey)) {
    nextScreen = 'landing'; nextCurriculumRoute = null;
    state.curriculumError = 'This module is archived or its content is unavailable.';
  }
  state.currentSubject = subjectKey;
  if (Array.isArray(routeState?.topics)) state.topics = routeState.topics;
  if (routeState?.mode) state.mode = routeState.mode;
  if (routeState?.categoryMode) state.categoryMode = routeState.categoryMode;
  state.categoryEntry = nextCategoryEntry;
  if (typeof routeState?.targetHardOnly === 'boolean') state.targetHardOnly = routeState.targetHardOnly;
  if (typeof routeState?.curriculumSemester === 'string') state.curriculumSemester = routeState.curriculumSemester;
  if (typeof routeState?.curriculumDepartment === 'string') state.curriculumDepartment = routeState.curriculumDepartment;
  state.curriculumStream = typeof routeState?.curriculumStream === 'string' ? routeState.curriculumStream : '';
  state.curriculumRoute = nextCurriculumRoute;
  state.enrollmentDepartment = typeof routeState?.enrollmentDepartment === 'string' ? routeState.enrollmentDepartment : state.enrollmentDepartment;
  state.enrollmentSemester = typeof routeState?.enrollmentSemester === 'string' ? routeState.enrollmentSemester : state.enrollmentSemester;
  state.enrollmentStream = typeof routeState?.enrollmentStream === 'string' ? routeState.enrollmentStream : state.enrollmentStream;
  state.catalogModuleOrigin = !!(nextCurriculumRoute && routeState?.catalogModuleOrigin);
  if (nextCurriculumRoute) {
    state.curriculumSemester = nextCurriculumRoute.semesterId;
    state.curriculumDepartment = nextCurriculumRoute.departmentId || '';
    state.curriculumStream = nextCurriculumRoute.streamId || '';
  }
  state.appMode = nextAppMode;
  if (enterDirectoryFromRoute) {
    enterQuestionDirectoryBrowseState(state.directorySubject || 'all');
  } else {
    state.screen = nextScreen;
  }
  _isApplyingRoute = true;
  renderApp();
  _isApplyingRoute = false;
  _lastRoutePath = location.pathname;
  if (isAuthRoute) {
    const openAuthModal = typeof document !== 'undefined' && typeof document.getElementById === 'function'
      ? document.getElementById('authModal')
      : null;
    if (openAuthModal?.dataset?.googleOnboarding === '1' || openAuthModal?.dataset?.recovery) {
      // Preserve active Google onboarding Create Account modal.
    } else if (typeof isLoggedIn === 'function' && isLoggedIn()) {
      if (canUseAppHistory() && history.replaceState) {
        history.replaceState(routePayloadForState(), '', '/');
        _lastRoutePath = '/';
      }
    } else if (openAuthModal?.dataset?.hasAuthError === '1') {
      // Preserve auth modal opened with an OAuth/recovery error message during boot.
    } else if (typeof showAuthModal === 'function') {
      showAuthModal(parts[0] === 'signup' ? 'signup' : 'login', '', { fromRoute: true });
    }
  } else if (typeof document !== 'undefined' && typeof document.getElementById === 'function') {
    const openAuthModal = document.getElementById('authModal');
    if (openAuthModal && openAuthModal.dataset?.googleOnboarding !== '1' && !openAuthModal.dataset?.recovery && !openAuthModal.dataset?.hasAuthError && typeof closeMoraAuthModal === 'function') {
      closeMoraAuthModal({ fromPopstate: true });
    }
  }
  if (nextScreen==='subjectHome' && nextCurriculumRoute?.placementId) {
    loadRemoteCatalog();
    if(isRemoteModule())return;
  }
  loadCurrentSubjectHistory().catch(reportSaveFailure);
  dbLoadFlags(subjectKey).catch(() => {});
  dbLoadPerformance(subjectKey).catch(() => {});
}

function clearPracticeSubmitWarning() {
  document.getElementById('practiceSubmitSkippedPrompt')?.remove();
  window._pendingPracticeSubmitConfirm = null;
  window._pendingPracticeReviewSkipped = null;
}

function cancelPracticeSubmitWarning() {
  window.MoraSoundEffects?.playPromptCancel?.();
  clearPracticeSubmitWarning();
  state.submitFocus?.focus?.();
  state.submitFocus = null;
}
window.cancelPracticeSubmitWarning = cancelPracticeSubmitWarning;

function confirmPracticeSubmitWithSkipped(unansweredCount, firstSkippedIdx, onConfirmSubmit, unchecked = 0, partial = 0) {
  window.MoraSoundEffects?.playPromptOpen?.();
  document.getElementById('practiceSubmitSkippedPrompt')?.remove();
  state.submitFocus = document.activeElement;
  window._pendingPracticeSubmitConfirm = () => {
    window.MoraSoundEffects?.playPromptConfirm?.();
    document.getElementById('practiceSubmitSkippedPrompt')?.remove();
    window._pendingPracticeSubmitConfirm = null;
    window._pendingPracticeReviewSkipped = null;
    onConfirmSubmit();
  };
  window._pendingPracticeReviewSkipped = () => {
    window.MoraSoundEffects?.playPromptCancel?.();
    document.getElementById('practiceSubmitSkippedPrompt')?.remove();
    window._pendingPracticeSubmitConfirm = null;
    window._pendingPracticeReviewSkipped = null;
    if (state.v2Attempt) navigateV2Question(firstSkippedIdx, true);
    else if (typeof goToLegacyQuestion === 'function') goToLegacyQuestion(firstSkippedIdx);
  };
  const counts = [unansweredCount && unansweredCount + ' blank', partial && partial + ' incomplete',
    unchecked && unchecked + ' unchecked'].filter(Boolean).join(' · ');
  const explanation = [
    unchecked && 'Unchecked answers will be submitted for grading.',
    partial && 'Incomplete answers may receive no credit.',
    unansweredCount && 'Blank answers receive no credit.'
  ].filter(Boolean).join(' ');
  document.body.insertAdjacentHTML('beforeend', `
    <div id="practiceSubmitSkippedPrompt" class="guest-auth-overlay" role="dialog" aria-modal="true" aria-label="Finish practice" onclick="if(event.target===this)cancelPracticeSubmitWarning()">
      <div class="guest-auth-card guest-confirm-card mora-exit-modal" role="dialog" aria-modal="true" aria-labelledby="moraPracticeSkipTitle">
        <h2 id="moraPracticeSkipTitle">${counts}</h2>
        <p>${explanation}</p>
        <div class="guest-auth-actions mora-exit-actions">
          <button class="primary" onclick="window._pendingPracticeReviewSkipped && window._pendingPracticeReviewSkipped()">${unchecked || partial ? 'Review answers' : 'Review skipped'}</button>
          <button class="guest-primary" onclick="window._pendingPracticeSubmitConfirm && window._pendingPracticeSubmitConfirm()">Submit anyway</button>
        </div>
      </div>
    </div>
  `);
  const skipPrimaryBtn = document.getElementById('practiceSubmitSkippedPrompt')?.querySelector('button');
  if (typeof window._moraFocusModalControl === 'function') window._moraFocusModalControl(skipPrimaryBtn);
  else skipPrimaryBtn?.focus?.();
}

function requestFinishPracticeAttempt(examFlag = false) {
  if (state.examSubmitted || !isActiveQuizScreen()) return;
  if (state.screen === 'examQuiz') {
    finishQuizAttempt(examFlag);
    return;
  }
  const questions = Array.isArray(state.questions) ? state.questions : [];
  if (state.invalidDrafts?.size && !canSubmitV2Drafts()) return;
  let blank = 0, unchecked = 0, partial = 0, first = -1;
  questions.forEach((q, index) => {
    if (state.v2Attempt) {
      if (state.v2Attempt.isChecked(q.id)) return;
      const status = window.MoraV2Responses.status(q, state.v2Attempt.getAnswer(q.id));
      if (status === 'complete') unchecked++;
      else if (status === 'partial') partial++;
      else blank++;
    } else {
      if (state.results.some(r => r.question === q || r.id === q.id)) return;
      blank++;
    }
    if (first < 0) first = index;
  });
  if (first >= 0) {
    confirmPracticeSubmitWithSkipped(blank, first, () => finishQuizAttempt(examFlag), unchecked, partial);
    return;
  }
  finishQuizAttempt(examFlag);
}

function confirmLeaveActiveQuiz() {
  if (document.getElementById('routeLeaveQuizPrompt') || document.getElementById('practiceSubmitSkippedPrompt') ||
      document.getElementById('examSubmitDlg')) return;
  state.leaveFocus = document.activeElement;
  window.MoraSoundEffects?.playPromptOpen?.();
  document.getElementById('routeLeaveQuizPrompt')?.remove();
  document.body.insertAdjacentHTML('beforeend', `
    <div id="routeLeaveQuizPrompt" class="guest-auth-overlay" onclick="if(event.target===this)cancelRouteLeaveQuiz()">
      <div class="guest-auth-card guest-confirm-card mora-exit-modal" role="dialog" aria-modal="true" aria-labelledby="moraExitModalTitle">
        <h2 id="moraExitModalTitle">Are you sure?</h2>
        <p>If you quit now, this active session will end. ${state.v2Attempt || state.screen === 'examQuiz' ? 'Unsubmitted answers will be lost.' : 'Checked answers may still be syncing.'}</p>
        <div class="guest-auth-actions mora-exit-actions">
          <button class="primary" onclick="cancelRouteLeaveQuiz()">Keep learning</button>
          <button class="guest-primary" onclick="confirmRouteLeaveQuiz()">Quit</button>
        </div>
      </div>
    </div>
  `);
  const leavePrimaryBtn = document.getElementById('routeLeaveQuizPrompt')?.querySelector?.('button');
  if (typeof window._moraFocusModalControl === 'function') window._moraFocusModalControl(leavePrimaryBtn);
  else leavePrimaryBtn?.focus?.();
}

function confirmRouteLeaveQuiz() {
  if(typeof hasUnqueuedResult==='function' && hasUnqueuedResult())return;
  state.leaveFocus = null;
  clearPracticeSubmitWarning();
  window.MoraSoundEffects?.playPromptConfirm?.();
  document.getElementById('routeLeaveQuizPrompt')?.remove();
  const pendingLeaveAction = _pendingActiveQuizLeaveAction;
  _pendingActiveQuizLeaveAction = null;
  document.body.classList.remove('exam-active');
  stopTimer();
  resetQuizAttemptState();
  if (pendingLeaveAction) {
    _allowQuizBackOnce = false;
    pendingLeaveAction();
    return;
  }
  _allowQuizBackOnce = true;
  if (canUseAppHistory()) history.back();
  else {
    state.screen = getQuizModeSetupScreen();
    renderApp();
  }
}

function cancelRouteLeaveQuiz() {
  const trigger = state.leaveFocus;
  state.leaveFocus = null;
  window.MoraSoundEffects?.playPromptCancel?.();
  document.getElementById('routeLeaveQuizPrompt')?.remove();
  _pendingActiveQuizLeaveAction = null;
  _allowQuizBackOnce = false;
  trigger?.focus?.();
  if (isActiveQuizScreen()) writeRouteForCurrentState(true);
  else syncRouteFromState(true);
}

function initRouter() {
  if (_routerReady) return;
  injectSyntheticDevSubjects();
  if (shouldOpenDevBlockFixture()) {
    _routerReady = canUseAppHistory();
    startDevBlockRendererFixture();
    return;
  }
  if (!canUseAppHistory()) {
    _routerReady = false;
    renderApp();
    return;
  }
  _routerReady = true;
  if (location.hash.startsWith('#subject-')) {
    const subjectKey = location.hash.replace('#subject-', '');
    if (subjectKey) {
      history.replaceState({}, '', '/');
      enterSubject(subjectKey);
      return;
    }
  }
  applyRoute(location.pathname, history.state);
  syncRouteFromState(true);
  window.addEventListener('popstate', event => {
  if(typeof hasUnqueuedResult==='function' && hasUnqueuedResult()){
    if(canUseAppHistory())history.replaceState(routePayloadForState(),'',routeForState());
    return;
  }
    const authOpen = typeof document !== 'undefined' && typeof document.getElementById === 'function' && !!document.getElementById('authModal');
    const onAuthPath = typeof isAuthRoutePath === 'function' && isAuthRoutePath(location.pathname);
    const dialog = authOpen && document.getElementById('authModal');
    if (dialog?.dataset?.googleOnboarding || dialog?.dataset?.recovery) return;
    if (authOpen && !onAuthPath) {
      if (typeof closeMoraAuthModal === 'function') closeMoraAuthModal({ fromPopstate: true });
      _lastRoutePath = location.pathname;
      return;
    }
    if (onAuthPath) {
      if (typeof isLoggedIn === 'function' && isLoggedIn()) {
        if (canUseAppHistory() && history.replaceState) history.replaceState(routePayloadForState(), '', routeForState());
        _lastRoutePath = location.pathname;
        return;
      }
      if (typeof showAuthModal === 'function') {
        showAuthModal(location.pathname.replace(/\/+$/, '') === '/signup' ? 'signup' : 'login', '', { fromRoute: true });
      }
      _lastRoutePath = location.pathname;
      return;
    }
    if (isActiveQuizScreen() && !_allowQuizBackOnce) {
      protectActiveQuizBrowserBack();
      return;
    }
    _allowQuizBackOnce = false;
    applyRoute(location.pathname, event.state || {});
  });
}

window.confirmRouteLeaveQuiz = confirmRouteLeaveQuiz;
window.cancelRouteLeaveQuiz = cancelRouteLeaveQuiz;
window._moraSyncLastRoutePath = path => { _lastRoutePath = path; };

function renderMath() {
  const target = document.getElementById('app');
  if (target) window.MoraFormatting?.renderMath(target);
}

let revealObserver = null;
function applyScrollReveal() {
  const root = document.getElementById('app');
  if (!root) return;
  const revealSelectors = ['.results', '.results-stats .rs-card', '.review-item', '.target-stat-card'];
  const items = root.querySelectorAll(revealSelectors.join(','));
  if (!items.length) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    items.forEach(el => el.classList.add('reveal-in'));
    return;
  }
  if (revealObserver) revealObserver.disconnect();
  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-in');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  items.forEach((el, i) => {
    el.classList.add('reveal-item');
    el.style.setProperty('--reveal-delay', Math.min(i % 9, 8) * 32 + 'ms');
    revealObserver.observe(el);
  });
}

let _renderScheduled = false;
let _renderEpoch = 0;
let _navigationEpoch = 0, _navigationKey = '', _subjectEntryEpoch = 0;
let _moduleEnrollmentRefreshKey = '';
let _historyLoadEpoch = 0;
let _pendingStudyEntry = null;
let _lastRenderedScreen = null;
let _appHadViewEnter = false;

function renderQuestionSkeletonHtml(statusLabel = 'Loading question…') {
  return `<div class="mora-skel-q" aria-busy="true">` +
    `<p class="study-menu-status" role="status">${escapeHTML(statusLabel)}</p>` +
    `<div class="mora-skel-q-badges" aria-hidden="true"><span></span><span></span><span></span></div>` +
    `<div class="mora-skel-q-stem" aria-hidden="true"></div>` +
    `<div class="mora-skel-q-stem is-short" aria-hidden="true"></div>` +
    `<div class="mora-skel-q-box" aria-hidden="true"></div>` +
    `<div class="mora-skel-q-opts" aria-hidden="true"><div></div><div></div><div></div><div></div></div>` +
    `</div>`;
}

function showStudyMenuLoading(app, layout, status = layout === 'modules' ? 'Loading modules…' : 'Loading study options…') {
  if (app.firstElementChild?.dataset.studyLoading === layout) return;
  unmountModulesPages(app);
  window.MoraStudyUI?.unmount?.(app);
  const loading = document.getElementById('studyLoadingTemplate').content.cloneNode(true);
  loading.firstElementChild.dataset.studyLoading = layout;
  loading.querySelector('[role="status"]').textContent = status;
  app.replaceChildren(loading);
}

const studyMenuAssets = new Map();
function studyMenuAsset(key, load) {
  if (!studyMenuAssets.has(key)) {
    const asset = {status:'loading'};
    studyMenuAssets.set(key, asset);
    let timer;
    asset.ready = Promise.race([
      Promise.resolve().then(load),
      new Promise(resolve => { timer = setTimeout(() => resolve(false), 1500); })
    ]).then(ok => { asset.status = ok ? 'ready' : 'failed'; },
      () => { asset.status = 'failed'; }).finally(() => clearTimeout(timer));
  }
  return studyMenuAssets.get(key);
}

function commitStudyMenu(app, layout, html, animateView = false) {
  const markup = document.createElement('template');
  markup.innerHTML = html;
  const assets = [];
  if (markup.content.querySelector('.modules-tile-entry,[data-path-node]')) {
    assets.push(studyMenuAsset('React Modules', () => {
      if (window.MoraReactModules) return true;
      const loadScript = src => new Promise(resolve => {
        const script = document.createElement('script');
        script.src = src;
        const done = () => {
          script.remove();
          resolve();
        };
        script.addEventListener('load', done, { once: true });
        script.addEventListener('error', done, { once: true });
        document.head.append(script);
      });
      return (window.MoraReactRuntime ? Promise.resolve() : loadScript('/vendor/react-question/react-runtime.min.js?v=328'))
        .then(() => window.MoraReactRuntime ? loadScript('/vendor/react-question/modules.min.js?v=328') : undefined)
        .then(() => Boolean(window.MoraReactModules));
    }));
  }
  const epoch = _renderEpoch, generation = authGeneration;
  let showedLoading = false;
  const commit = () => {
    if (epoch !== _renderEpoch || generation !== authGeneration) return;
    const nextPathKey = markup.content.querySelector('[data-module-path]')?.dataset?.modulePath;
    const livePathKey = app.querySelector('[data-module-path]')?.dataset?.modulePath;
    const sameLiveStudyPath = Boolean(
      nextPathKey && livePathKey && nextPathKey === livePathKey &&
      !showedLoading && window.MoraStudyUI?.isMounted?.(app, 'study-path')
    );
    if (sameLiveStudyPath) {
      finishAppRender(app, false);
      return;
    }
    unmountModulesPages(app);
    window.MoraStudyUI?.unmount?.(app);
    app.replaceChildren(markup.content);
    for (const img of app.querySelectorAll('img:is(.mora-module-art,.mora-semester-art)')) {
      img.addEventListener('error', () => {
        if (!img.isConnected) return;
        if (img.classList.contains('mora-module-art')) img.outerHTML = window.MoraDesktopUI?.artwork(state.currentSubject) || '';
        else img.remove();
      }, { once: true });
    }
    window.MoraReactModules?.mount(app);
    finishAppRender(app, Boolean(animateView));
  };
  const pending = assets.filter(asset => asset.status === 'loading');
  if (!pending.length) return commit();
  showedLoading = true;
  showStudyMenuLoading(app, layout);
  Promise.all(pending.map(asset => asset.ready)).then(commit);
}

function enrollmentReadPending(service) {
  return ['idle','loading'].includes(service?.snapshot()?.status);
}

function renderAsyncPage(promise, commit) {
  const epoch = _renderEpoch, generation = authGeneration, screen = state.screen;
  return promise.then(html => {
    if (epoch === _renderEpoch && generation === authGeneration && screen === state.screen) commit(html);
  }).catch(error => {
    if (epoch !== _renderEpoch || generation !== authGeneration || screen !== state.screen) return;
    const app = document.getElementById('app');
    if (app) app.innerHTML = renderPageRecovery('Could not load this page', error.message, 'renderApp()');
  });
}

function renderPageRecovery(heading, detail, action = 'location.reload()', label = 'Retry') {
  return `<div class="study-menu-load-error"><section class="mora-recovery-card">
    <span class="mora-status-icon" aria-hidden="true"></span><h1>${lpEscape(heading)}</h1>
    <p role="alert">${lpEscape(detail)}</p><button type="button" onclick="${lpEscape(action)}">${lpEscape(label)}</button>
  </section></div>`;
}

async function loadCurrentSubjectHistory() {
  const subject = state.currentSubject, generation = authGeneration, epoch = ++_historyLoadEpoch;
  answerHistory = {};
  const history = await dbLoadAnswerHistory(subject);
  if (generation !== authGeneration || subject !== state.currentSubject || epoch !== _historyLoadEpoch) return;
  answerHistory = history;
  if(window.MoraSmart){
    const entry=SUBJECTS[subject];
    if(entry)await window.MoraSmart.prepare(['pastUnit','pastPaper','targetNormal','targetHard'].flatMap(bucket=>entry[bucket]||[]));
    await window.MoraSmart.load(subject);
    if(generation!==authGeneration||subject!==state.currentSubject||epoch!==_historyLoadEpoch)return;
  }
  renderApp();
}

function settleBlockRenderHydration(hydration) {
  if (hydration?.then) {
    hydration.then(rendered => {
      if (rendered) { window.MoraDesktopUI?.mountFigures(document.getElementById('app')); setTimeout(renderMath, 0); }
    });
  }
}

function hydrateBlockRenderSurface(methodName, root = document.getElementById('app')) {
  const hydrate = window.MoraQuestionRenderBridge?.[methodName];
  if (typeof hydrate !== 'function') return null;
  const hydration = hydrate(root || document);
  settleBlockRenderHydration(hydration);
  return hydration;
}

function v2FlagOptionsData() {
  const active = state.screen !== 'results';
  return state.questions.flatMap((question, index) => {
    if (!state.v2Attempt?.isFlagged?.(question.id)) return [];
    const current = active && index === state.current;
    return [{ index, label: `Question ${index + 1}${current ? ' (current)' : ''}`, disabled: current }];
  });
}

function shouldSuppressDiagramContext(q) {
  if (!q?.img || !q?.context) return false;
  const ctx = String(q.context).trim();
  if (!ctx) return true;
  return /^(?:Reference\s+for\s+Q|Figure\s*\d*\s*[:\-–]|Fig\.?\s*\d*\s*[:\-–])/i.test(ctx);
}

function visibleQuestionContext(q) {
  if (!q?.context || shouldSuppressDiagramContext(q)) return '';
  return q.context;
}

function estimateOptionVisualLength(opt) {
  const raw = cleanDisplayText(opt);
  const stripped = String(raw || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\\(?:left|right|big|Big|bigg|Bigg|mathrm|mathbf|mathit|text|displaystyle|limits|cdot|times)\b/g, '')
    .replace(/\\(?:frac|dfrac|tfrac|sqrt|sin|cos|tan|sec|csc|cot|ln|log|exp|int|sum|prod|lim|infty|alpha|beta|gamma|delta|theta|pi|sigma|omega|lambda|mu|phi|psi|epsilon|varepsilon|pm|mp|le|ge|ne|approx|equiv|to|rightarrow)\b/g, 'xx')
    .replace(/\\[a-zA-Z]+/g, 'x')
    .replace(/[${}^_\\]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return stripped.length;
}

function getStudioHeaderMeta(fallbackTitle = '') {
  const modInfo = window.MoraCurriculum?.getModuleInfo?.(state.currentSubject);
  const s = (typeof isRemoteModule === 'function' && isRemoteModule())
    ? null
    : (typeof subj === 'function' ? subj() : null);
  const subjectLabel = modInfo?.label || s?.label || state.currentSubject || 'Module';
  const subjectCode = modInfo?.code || s?.code || window.MoraDesktopUI?.moduleCode?.(state.currentSubject, subjectLabel) || '';
  const theme = window.MoraDesktopUI?.moduleTheme?.(state.currentSubject, subjectLabel);
  const accentColor = (Array.isArray(theme) && theme[0]) || s?.color || '#3B5BFF';
  const surfaceColor = (Array.isArray(theme) && theme[2]) || '#EEF2FF';
  const sessionTitle = fallbackTitle || state.examPaperTitle || state.pathAttempt?.label || '';
  const onExit = () => {
    const button = document.querySelector('#nav-back button');
    if (button) button.click();
    else if (typeof navigateDesktopPage === 'function') navigateDesktopPage('landing');
  };
  return { subjectCode, subjectLabel, sessionTitle, accentColor, surfaceColor, onExit };
}

function extractQuestionMapPreview(q, idx) {
  let raw = '';
  if (Array.isArray(q?.body)) {
    const firstText = q.body.find(b => b && b.type === 'text' && String(b.value ?? b.text ?? '').trim());
    if (firstText) {
      raw = String(firstText.value ?? firstText.text ?? '')
        .trim()
        .replace(/^(?:[A-Z]\d+[a-z]?|Q\d+)(?:\s+\[[^\]]+\])?(?:\r?\n+|\s+)/, '');
    }
  } else if (typeof q?.text === 'string') {
    raw = typeof cleanDisplayText === 'function' ? cleanDisplayText(q.text) : q.text;
  }
  const compact = String(raw || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\$\$|\\\(|\\\)|\\\[|\\\]|\$/g, '')
    .replace(/\\(?:text|mathrm|mathbf|mathit|displaystyle)\{([^}]*)\}/g, '$1')
    .replace(/\\[a-zA-Z]+/g, ' ')
    .replace(/[{}]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (compact) return compact.length > 100 ? `${compact.slice(0, 99).trimEnd()}…` : compact;
  return `Question ${idx + 1}`;
}

function getFlaggedQuestionIndices() {
  const qs = Array.isArray(state.questions) ? state.questions : [];
  if (!qs.length || window._appSettings?.flags_enabled === false || state.devBlockFixture) return [];
  const out = [];
  for (let i = 0; i < qs.length; i++) {
    const q = qs[i];
    const flagged = state.v2Attempt
      ? Boolean(state.v2Attempt.isFlagged?.(q?.id))
      : Boolean(typeof isFlagged === 'function' && isFlagged(state.currentSubject, q?.id));
    if (flagged) out.push(i);
  }
  return out;
}

function getPracticeStepNeighbors() {
  const total = Array.isArray(state.questions) ? state.questions.length : 0;
  const cur = state.current || 0;
  const flagged = getFlaggedQuestionIndices();
  if (state.flaggedOnlyMode && flagged.length > 0) {
    let prevIdx = -1;
    let nextIdx = -1;
    for (const f of flagged) {
      if (f < cur) prevIdx = f;
      else if (f > cur && nextIdx === -1) nextIdx = f;
    }
    const exactPos = flagged.indexOf(cur);
    const nearestPos = exactPos >= 0 ? exactPos : flagged.findIndex(f => f > cur);
    return {
      prevIdx,
      nextIdx,
      flaggedOnly: true,
      flaggedPos: exactPos >= 0 ? exactPos : (nearestPos >= 0 ? nearestPos : flagged.length - 1),
      flaggedCount: flagged.length
    };
  }
  return {
    prevIdx: cur > 0 ? cur - 1 : -1,
    nextIdx: cur < total - 1 ? cur + 1 : -1,
    flaggedOnly: false,
    flaggedPos: -1,
    flaggedCount: flagged.length
  };
}

function buildQuestionMapItems(statuses = null) {
  const qs = Array.isArray(state.questions) ? state.questions : [];
  const isExam = state.screen === 'examQuiz';
  const flagsAllowed = window._appSettings?.flags_enabled !== false && !state.devBlockFixture;
  const attempt = state.v2Attempt;
  // A question's stem is immutable during its attempt. Avoid reformatting it on every input.
  const cache = buildQuestionMapItems.previews ||= new WeakMap();

  return qs.map((q, idx) => {
    let meta = cache.get(q);
    if (!meta || meta.idx!==idx || meta.v2!==!!attempt) {
      meta={idx,v2:!!attempt,badge:attempt?extractV2QuestionMeta(q,idx+1).numberLabel:'Q'+(idx+1),
        preview:extractQuestionMapPreview(q, idx)};
      cache.set(q,meta);
    }
    const {badge,preview}=meta;
    const flagged = flagsAllowed
      ? (attempt
          ? Boolean(attempt.isFlagged?.(q.id))
          : Boolean(typeof isFlagged === 'function' && isFlagged(state.currentSubject, q.id)))
      : false;

    let answered = false;
    let graded = false;
    let correct = false;
    let wrong = false;

    if (attempt) {
      const status = statuses?.get(q) || window.MoraV2Responses?.status?.(q, attempt.getAnswer(q.id)) || 'blank';
      if (isExam) {
        answered = status === 'complete';
      } else {
        const checked = Boolean(attempt.isChecked?.(q.id));
        answered = checked || status === 'complete';
        if (checked) {
          try {
            const mark = attempt.feedback?.(q.id);
            if (mark?.automatic) {
              graded = true;
              correct = Boolean(mark.correct);
              wrong = !mark.correct;
            } else if (mark?.selfAssessment === 'correct') {
              graded = true;
              correct = true;
            } else if (mark?.selfAssessment === 'incorrect') {
              graded = true;
              wrong = true;
            }
          } catch (_) {}
        }
      }
    } else if (isExam) {
      answered = state.examAnswers?.[q.id] !== undefined && state.examAnswers[q.id] >= 0;
    } else {
      const res = Array.isArray(state.results) ? state.results.find(r => r.question === q || r.question?.id === q.id) : null;
      if (res) {
        answered = true;
        graded = true;
        correct = Boolean(res.correct);
        wrong = !res.correct;
      }
    }

    return { index: idx, id: String(q.id || `q-${idx}`), badge, preview, answered, graded, correct, wrong, flagged };
  });
}

function flaggedExamPages(indices=getFlaggedQuestionIndices()) {
  return buildExamPages(indices.map(i=>state.questions[i]).filter(Boolean));
}
function getActiveExamVisibleQuestions() {
  const pages = Array.isArray(state.examPages) && state.examPages.length ? state.examPages : [state.questions || []];
  const pageIdx = Math.max(0, Math.min(pages.length - 1, state.examCurrentPage || 0));
  if (state.flaggedOnlyMode) {
    const flaggedIndices = getFlaggedQuestionIndices();
    if (flaggedIndices.length > 0) {
      if(state.v2Attempt){
        const filtered=flaggedExamPages(flaggedIndices);
        state.flaggedPage=Math.min(state.flaggedPage||0,filtered.length-1);
        return filtered[state.flaggedPage]||[];
      }
      return flaggedIndices.map(idx => state.questions[idx]).filter(Boolean);
    }
    state.flaggedOnlyMode = false;
  }
  return pages[pageIdx] || [];
}

function setQuizFlaggedOnlyMode(next) {
  if (state.timerPaused) return;
  const flagged = getFlaggedQuestionIndices();
  const enabled = Boolean(next && flagged.length > 0);
  state.flaggedOnlyMode = enabled;
  state.flaggedPage = 0;
  if (state.screen === 'examQuiz') {
    if (typeof flushV2ExamApis === 'function') flushV2ExamApis();
    renderApp();
    return;
  }
  if (state.screen === 'quiz') {
    if (enabled && !flagged.includes(state.current)) {
      if (state.v2Attempt) navigateV2Question(flagged[0], true);
      else goToLegacyQuestion(flagged[0]);
      return;
    }
    if (state.v2Attempt && window.MoraStudyUI?.isMounted?.(document.getElementById('app'), 'question-player')) {
      const step = getPracticeStepNeighbors();
      window.MoraStudyUI.refreshV2Nav({
        flaggedOnlyMode: enabled,
        questionMapItems: buildQuestionMapItems(),
        showPrev: step.prevIdx >= 0,
        showNext: step.nextIdx >= 0 && state.answered
      });
      window.MoraDesktopShell?.refreshSession?.();
      return;
    }
    if (document.querySelector('#app [data-react-player]') && typeof mountUnifiedQuestionPlayer === 'function') {
      mountUnifiedQuestionPlayer(document.getElementById('app'));
      window.MoraDesktopShell?.refreshSession?.();
    }
  }
}

function exitExamFlaggedToPage(targetPageIndex) {
  if (state.timerPaused || state.screen !== 'examQuiz') return;
  if (typeof flushV2ExamApis === 'function') flushV2ExamApis();
  state.flaggedOnlyMode = false;
  const maxPage = Math.max(0, (state.examPages?.length || 1) - 1);
  state.examCurrentPage = Math.max(0, Math.min(maxPage, targetPageIndex));
  renderApp();
}

function toggleQuestionFlagByIndex(index) {
  if (state.timerPaused || window._appSettings?.flags_enabled === false || state.devBlockFixture) return;
  const q = state.questions?.[index];
  if (!q) return;
  if (state.v2Attempt) {
    state.v2Attempt.toggleFlag(q.id);
    const remainingFlagged = getFlaggedQuestionIndices();
    const wasFlaggedOnly = Boolean(state.flaggedOnlyMode);
    if (wasFlaggedOnly && remainingFlagged.length === 0) state.flaggedOnlyMode = false;
    if (state.screen === 'examQuiz') {
      if (wasFlaggedOnly) {
        if (typeof flushV2ExamApis === 'function') flushV2ExamApis();
        renderApp();
      } else {
        window.MoraStudyUI?.syncExamMeta?.(v2ExamProgressSnapshot());
        window.MoraDesktopShell?.refreshSession?.();
      }
      return;
    }
    if (window.MoraStudyUI?.isMounted?.(document.getElementById('app'), 'question-player')) {
      const step = getPracticeStepNeighbors();
      window.MoraStudyUI.refreshV2Nav({
        currentFlagged: !!state.v2Attempt.isFlagged(state.questions[state.current]?.id),
        flagOptions: v2FlagOptionsData(),
        questionMapItems: buildQuestionMapItems(),
        flaggedOnlyMode: Boolean(state.flaggedOnlyMode),
        showPrev: step.prevIdx >= 0,
        showNext: step.nextIdx >= 0 && state.answered
      });
      window.MoraDesktopShell?.refreshSession?.();
    }
    return;
  }
  toggleFlagUI(state.currentSubject, q.id);
}

function jumpToQuestionFromMap(index) {
  if (state.timerPaused) return;
  const q = state.questions?.[index];
  if (!q) return;
  if (state.screen === 'examQuiz') {
    if (state.flaggedOnlyMode) {
      const flaggedNow = state.v2Attempt
        ? Boolean(state.v2Attempt.isFlagged?.(q.id))
        : Boolean(typeof isFlagged === 'function' && isFlagged(state.currentSubject, q.id));
      if (flaggedNow && scrollExamCardIntoView(q.id)) return;
      if(flaggedNow && state.v2Attempt){
        const page=flaggedExamPages().findIndex(pg=>pg.some(item=>item.id===q.id));
        if(page>=0){examGoToPage(page-(state.flaggedPage||0),q.id);return;}
      }
      state.flaggedOnlyMode = false;
      const targetPage = Array.isArray(state.examPages)
        ? state.examPages.findIndex(pg => pg.some(item => item.id === q.id))
        : 0;
      if (typeof flushV2ExamApis === 'function') flushV2ExamApis();
      state.examCurrentPage = targetPage >= 0 ? targetPage : 0;
      renderApp();
      requestAnimationFrame(() => requestAnimationFrame(() => scrollExamCardIntoView(q.id)));
      return;
    }
    const targetPage = Array.isArray(state.examPages)
      ? state.examPages.findIndex(pg => pg.some(item => item.id === q.id))
      : -1;
    if (targetPage === state.examCurrentPage) {
      scrollExamCardIntoView(q.id);
      return;
    }
    if (targetPage >= 0) {
      examGoToPage(targetPage - state.examCurrentPage, q.id);
    }
    return;
  }
  if (state.v2Attempt) navigateV2Question(index, true);
  else goToLegacyQuestion(index);
}

const _adminHardPending = new Set();

function isEffectiveQuestionHard(q, entry = null) {
  if (!q) return false;
  const fallbackBucket = entry?.scope?.bucket || entry?.bucket || '';
  if (typeof window !== 'undefined' && typeof window.isQuestionHardEffective === 'function') {
    return window.isQuestionHardEffective(state.currentSubject, q, fallbackBucket);
  }
  return Boolean(q.hard === true || q.difficulty === 'hard' || fallbackBucket === 'targetHard');
}

async function toggleAdminQuestionHard(questionId) {
  const qId = String(questionId || '').trim();
  const moduleKey = state.currentSubject;
  if (!qId || !moduleKey || typeof isAdmin !== 'function' || !isAdmin()) return;
  if (_adminHardPending.has(qId)) return;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    if (typeof showAuthToast === 'function') showAuthToast('Connect to the internet to update question difficulty.', 'warning');
    return;
  }
  const q = (state.questions || []).find(item => item?.id === qId) || null;
  const qEntry = q ? (state.v2Entry?.entryFor?.(q) || state.v2Entry) : null;
  const currentHard = isEffectiveQuestionHard(q || { id: qId }, qEntry);
  const nextHard = !currentHard;
  const syncHardUI = () => {
    const host = document.getElementById('app');
    const mounted = window.MoraStudyUI?.isMounted?.(host, 'question-player');
    if (state.v2Attempt && mounted) {
      if (state.screen === 'examQuiz') {
        window.MoraStudyUI?.syncExamMeta?.(v2ExamProgressSnapshot());
      } else {
        const activeQ = state.questions?.[state.current];
        const activeEntry = activeQ ? (state.v2Entry?.entryFor?.(activeQ) || state.v2Entry) : null;
        if (activeQ?.id === qId) {
          window.MoraStudyUI?.refreshV2Nav?.({
            isHard: isEffectiveQuestionHard(activeQ, activeEntry),
            adminHardPending: _adminHardPending.has(qId)
          });
        }
      }
    } else if (['quiz', 'examQuiz'].includes(state.screen)) {
      renderApp();
    }
  };
  _adminHardPending.add(qId);
  syncHardUI();
  try {
    if (typeof window.dbSetQuestionDifficulty !== 'function') throw new Error('DIFFICULTY_RPC_UNAVAILABLE');
    await window.dbSetQuestionDifficulty(moduleKey, qId, nextHard);
    if (typeof showAuthToast === 'function') {
      showAuthToast(nextHard ? 'Marked question as Hard' : 'Set question to Normal', 'info');
    }
  } catch (err) {
    const code = String(err?.message || err?.code || '');
    const msg = code.includes('ADMIN_MFA_REQUIRED')
      ? 'Complete admin MFA verification before changing difficulty.'
      : code.includes('ADMIN_REQUIRED')
        ? 'Admin sign-in is required to change question difficulty.'
        : 'Could not update difficulty right now. Check connection and try again.';
    if (typeof showAuthToast === 'function') showAuthToast(msg, 'warning');
  } finally {
    _adminHardPending.delete(qId);
    syncHardUI();
  }
}

function buildLegacyQuizProps() {
  const q = state.questions[state.current];
  const modeMeta = getQuizModeMeta();
  const isTargetMode = !!modeMeta.isTarget;
  const _qOffset = state.resumeOffset || 0;
  const displayNum = _qOffset + state.current + 1;
  const displayTotal = _qOffset + state.questions.length;
  const step = getPracticeStepNeighbors();
  const pct = step.flaggedOnly
    ? ((step.flaggedPos + 1) / Math.max(1, step.flaggedCount)) * 100
    : ((_qOffset + state.current + 1) / Math.max(1, displayTotal)) * 100;
  const headerMeta = getStudioHeaderMeta(
    state.appMode === 'fullpaper' && state.topics.length === 1
      ? String(state.topics[0])
      : (state.pathAttempt?.label || (isTargetMode ? modeMeta.label : (q?.unit ? unitTag(q.unit) : 'Practice')))
  );
  if (state.devBlockFixture) {
    window._appSettings = window._appSettings || {};
    window._appSettings.block_renderer_enabled = true;
    window.MoraDevBlockFixtureActive = true;
  }
  const blockRenderPlan = window.MoraQuestionRenderBridge?.prepareActiveQuestion?.(q) || {};
  const figureHtml = renderStudyFigure(q);
  const flatBody = `${(typeof visibleQuestionContext==='function'?visibleQuestionContext(q):q.context) ? `<div class="q-context mora-question-source"><pre>${renderLegacyHTML(cleanDisplayText((typeof visibleQuestionContext==='function'?visibleQuestionContext(q):q.context)))}</pre></div>` : ''}<div class="q-text">${formatQuestionText(q.text)}</div>`;
  const flatExp = renderLegacyHTML(cleanDisplayText(q.exp));
  const prevRow = answerHistory[q.id];
  return {
    kind: 'legacy-practice',
    questionKey: `${q.id || 'q'}:${state.current}:${_qOffset}`,
    subjectCode: headerMeta.subjectCode,
    subjectLabel: headerMeta.subjectLabel,
    sessionTitle: headerMeta.sessionTitle,
    accentColor: headerMeta.accentColor,
    surfaceColor: headerMeta.surfaceColor,
    displayNum,
    displayTotal,
    currentIndex: state.current,
    resumeOffset: _qOffset,
    pct,
    canPrev: step.prevIdx >= 0,
    canNext: step.nextIdx >= 0,
    score: state.score,
    answeredCount: state.results.length,
    timerText: state.countdownLimit > 0 ? formatTime(state.countdownRemaining) : formatTime(state.timerSeconds),
    isLowCountdown: state.countdownLimit > 0 && state.countdownRemaining <= 30,
    paused: !!state.timerPaused,
    flagsEnabled: window._appSettings?.flags_enabled !== false && !state.devBlockFixture,
    flagged: isFlagged(state.currentSubject, q.id),
    flaggedOnlyMode: step.flaggedOnly,
    questionMapItems: buildQuestionMapItems(),
    questionId: q.id,
    isTargetMode,
    modeLabel: modeMeta.label,
    unitTag: unitTag(q.unit),
    unitClass: q.unit ? unitClass(q.unit) : '',
    yearTag: q.year || 'Past Paper',
    isHard: isEffectiveQuestionHard(q),
    adminCanTagHard: typeof isAdmin === 'function' && isAdmin() && !state.devBlockFixture,
    adminHardPending: _adminHardPending.has(q.id),
    onToggleAdminHard: toggleAdminQuestionHard,
    prevAnswer: prevRow && !state.answered ? {
      correct: !!prevRow.correct,
      html: `${prevRow.correct ? '&#10003;' : '&#10007;'} prev: ${renderLegacyHTML(cleanDisplayText(q.opts[savedAnswerIndex(q, prevRow)] ?? 'unavailable (legacy answer)'))}`
    } : null,
    hasFigure: !!q.img,
    hasBlockBody: !!blockRenderPlan.hasBody,
    bodyBlockKey: blockRenderPlan.key || '',
    figureSrc: q.img ? rootAssetPath(q.img) : '',
    figureAlt: q.imgAlt || 'Figure',
    rawQuestionText: cleanDisplayText(q.text),
    questionBodyHtml: blockRenderPlan.hasBody ? `${figureHtml}${flatBody}` : flatBody,
    options: (q.opts || []).map((opt, i) => ({
      letter: letters[i] || String(i + 1),
      html: normalizePlainMathText(opt),
      isWide: estimateOptionVisualLength(opt) > 56 || /\$\$|\\\[|\n|<table|<pre|<code/i.test(String(opt || ''))
    })),
    answered: !!state.answered,
    selected: state.selected,
    correctIndex: q.ans,
    hasBlockExplanation: !!blockRenderPlan.hasExplanation,
    explanationBlockKey: blockRenderPlan.key || '',
    explanationHtml: flatExp,
    hintTotal: typeof getActiveQuestionHintConfig === 'function' ? (getActiveQuestionHintConfig()?.total || 3) : 3,
    nextLabel: step.nextIdx >= 0 ? 'Next →' : 'View Results →',
    onExit: headerMeta.onExit,
    onPrev: () => {
      const s = getPracticeStepNeighbors();
      if (s.prevIdx >= 0 && typeof goToLegacyQuestion === 'function') goToLegacyQuestion(s.prevIdx);
    },
    onHeaderNext: () => {
      const s = getPracticeStepNeighbors();
      if (state.answered) next();
      else if (s.nextIdx >= 0 && typeof goToLegacyQuestion === 'function') goToLegacyQuestion(s.nextIdx);
    },
    onTogglePause: togglePauseTimer,
    onToggleFlag: qId => toggleFlagUI(state.currentSubject, qId),
    onToggleFlagByIndex: idx => toggleQuestionFlagByIndex(idx),
    onJumpQuestion: idx => jumpToQuestionFromMap(idx),
    onToggleFlaggedOnly: nextMode => setQuizFlaggedOnlyMode(nextMode),
    onEnlargeFigure: (src, alt, html) => openImgViewer(src, alt, html),
    onOpenHint: () => window.openJanudaWithHints?.(),
    onCommitAnswer: idx => selectAnswer(idx, true),
    onNext: next
  };
}

function publishedUnitLabel(q, units) {
  const item = Array.isArray(units) ? units.find(u => u?.id === q.unit) : units?.[q.unit];
  const value = q.topic || q.unitLabel || item?.label || item;
  return typeof value === 'string' ? value.trim() : '';
}

function extractV2QuestionMeta(q, displayNum) {
  let printed = '';
  let marks = '';
  const firstText = Array.isArray(q?.body) ? q.body.find(b => b && b.type === 'text') : null;
  const raw = String(firstText?.value ?? firstText?.text ?? '').trim();
  const m = /^([A-Z]\d+[a-z]?)(?:\s+\[([^\]]+)\])?(?:\r?\n+|\s+)/.exec(raw);
  if (m) {
    printed = m[1];
    marks = m[2] || '';
  }
  const qno = String(q?.source?.qno || '').trim();
  if (!printed && qno && !/^\d+$/.test(qno)) printed = qno;
  const isStructured = q?.type === 'structured' || q?.answer?.mode === 'self_mark' || q?.answer?.mode === 'manual';
  return { numberLabel: printed || `Q${displayNum}`, marks, isStructured };
}

function buildV2JumpOptions() {
  if (state.screen === 'examQuiz' || !Array.isArray(state.questions) || state.questions.length <= 1) return [];
  const revealedSet = state._v2RevealedAttempt === state.v2Attempt && state.v2RevealedIds instanceof Set
    ? state.v2RevealedIds : null;
  return state.questions.map((item, idx) => {
    const itemEntry = state.v2Entry?.entryFor?.(item) || state.v2Entry;
    const itemUnits = itemEntry?.manifest?.units || {};
    const itemUnit = publishedUnitLabel(item, itemUnits);
    const meta = extractV2QuestionMeta(item, idx + 1);
    const shortUnit = itemUnit.length > 28 ? `${itemUnit.slice(0, 27).trimEnd()}…` : itemUnit;
    const label = shortUnit ? `${meta.numberLabel} · ${shortUnit}` : meta.numberLabel;
    const done = Boolean(
      state.v2Attempt?.isChecked?.(item.id) ||
      (item?.answer?.mode === 'self_mark' && (revealedSet?.has(item.id) || state.v2ModelRevealedId === item.id))
    );
    return { index: idx, badge: meta.numberLabel, label, done };
  });
}

function resolveV2QuestionPaperLabel(q, qEntry) {
  const sc = qEntry?.scope;
  if (sc && state.v2SourceLabels instanceof Map) {
    const mapped = state.v2SourceLabels.get(`${sc.bucket}:${sc.entryId}`);
    if (mapped) return mapped;
  }
  return String(qEntry?.meta?.title || q?.year || qEntry?.meta?.year || '').trim();
}

function resolveV2SessionTitle(q, qEntry, fallback = '') {
  if (state.v2SessionKind) {
    const paperLabel = resolveV2QuestionPaperLabel(q, qEntry);
    return paperLabel && paperLabel !== state.v2SessionKind
      ? `${state.v2SessionKind} · ${paperLabel}`
      : state.v2SessionKind;
  }
  return state.examPaperTitle || state.pathAttempt?.label || resolveV2QuestionPaperLabel(q, qEntry) || fallback;
}

function buildV2QuizProps() {
  const q = state.questions[state.current];
  const isExam = state.screen === 'examQuiz';
  const total = state.questions.length || 1;
  const checkLabel = q.answer?.mode === 'self_mark' ? 'Show model answer'
    : q.answer?.mode === 'manual' ? 'Submit response' : 'Check';
  const step = getPracticeStepNeighbors();

  const qEntry = state.v2Entry?.entryFor?.(q) || state.v2Entry;
  const unitMap = qEntry?.manifest?.units || {};
  const resolvedUnit = publishedUnitLabel(q, unitMap);
  const resolvedYear = q?.year || qEntry?.meta?.year || '';
  const v2Meta = extractV2QuestionMeta(q, state.current + 1);
  const headerMeta = getStudioHeaderMeta(resolveV2SessionTitle(q, qEntry, resolvedUnit || 'Practice'));
  return {
    kind: 'v2',
    sessionKey: `v2-${isExam ? 'exam' : 'practice'}`,
    subjectCode: headerMeta.subjectCode,
    subjectLabel: headerMeta.subjectLabel,
    sessionTitle: headerMeta.sessionTitle,
    accentColor: headerMeta.accentColor,
    surfaceColor: headerMeta.surfaceColor,
    numberLabel: v2Meta.numberLabel,
    isStructured: v2Meta.isStructured,
    marks: v2Meta.marks,
    unitTag: String(resolvedUnit || ''),
    yearTag: String(resolvedYear || ''),
    questionId: String(q?.id || ''),
    isHard: isEffectiveQuestionHard(q, qEntry),
    adminCanTagHard: typeof isAdmin === 'function' && isAdmin() && Boolean(q?.id),
    adminHardPending: Boolean(q?.id && _adminHardPending.has(q.id)),
    onToggleAdminHard: toggleAdminQuestionHard,
    isExam,
    displayNum: state.current + 1,
    displayTotal: state.questions.length,
    pct: step.flaggedOnly
      ? ((step.flaggedPos + 1) / Math.max(1, step.flaggedCount)) * 100
      : ((state.current + 1) / total) * 100,
    timerText: formatTime(state.countdownLimit > 0 ? state.countdownRemaining : state.timerSeconds || 0),
    isLowCountdown: state.countdownLimit > 0 && state.countdownRemaining <= 30,
    paused: !!state.timerPaused,
    flagsEnabled: window._appSettings?.flags_enabled !== false,
    flaggedOnlyMode: step.flaggedOnly,
    currentIndex: state.current,
    currentFlagged: !!state.v2Attempt?.isFlagged?.(q?.id),
    flagOptions: v2FlagOptionsData(),
    jumpOptions: buildV2JumpOptions(),
    questionMapItems: buildQuestionMapItems(),
    showPrev: step.prevIdx >= 0,
    showNext: step.nextIdx >= 0 && (state.answered || isExam),
    showFinish: (step.nextIdx < 0 && (state.answered || isExam)) || (isExam && !!state.timerPaused && step.nextIdx >= 0),
    showCheck: !isExam && !state.answered,
    checkLabel,
    hintTotal: isExam ? 0 : (typeof getActiveQuestionHintConfig === 'function' ? (getActiveQuestionHintConfig()?.total || 3) : 3),
    onExit: headerMeta.onExit,
    onTogglePause: togglePauseTimer,
    onToggleFlag: idx => toggleQuestionFlagByIndex(idx),
    onToggleFlagByIndex: idx => toggleQuestionFlagByIndex(idx),
    onJumpFlag: idx => jumpToV2Flag({ value: String(idx) }),
    onJumpQuestion: idx => jumpToQuestionFromMap(idx),
    onToggleFlaggedOnly: nextMode => setQuizFlaggedOnlyMode(nextMode),
    onPrev: () => window.prevQuestion(),
    onNext: () => window.nextQuestion(),
    onHeaderNext: () => window.nextQuestion(true),
    onOpenHint: isExam ? undefined : () => window.openJanudaWithHints?.(),
    onCheck: checkV2Answer,
    onFinish: () => requestFinishPracticeAttempt(true)
  };
}

function buildLegacyExamProps() {
  const s = subj();
  const pages = state.examPages;
  const pageIdx = state.examCurrentPage;
  const flaggedIndices = state.flaggedOnlyMode ? getFlaggedQuestionIndices() : [];
  const isFlaggedOnly = Boolean(state.flaggedOnlyMode && flaggedIndices.length > 0);
  if (state.flaggedOnlyMode && !isFlaggedOnly) state.flaggedOnlyMode = false;
  const visibleEntries = isFlaggedOnly
    ? flaggedIndices.map(idx => ({ q: state.questions[idx], globalNum: idx + 1 })).filter(e => e.q)
    : (() => {
        const pg = pages[pageIdx] || [];
        let start = 0;
        for (let i = 0; i < pageIdx; i++) start += pages[i].length;
        return pg.map((q, pi) => ({ q, globalNum: start + pi + 1 }));
      })();
  const page = visibleEntries.map(e => e.q);
  if (page.some(isSyntheticDevQuestion)) enableDevBlockRendering();
  const blockBridge = window.MoraQuestionRenderBridge;
  blockBridge?.clearExamQuestions?.();
  let globalStart = 0;
  for (let i = 0; i < pageIdx; i++) globalStart += pages[i].length;

  const paperLabel = state.appMode === 'fullpaper' && state.topics.length === 1
    ? String(state.topics[0])
    : (state.pathAttempt?.label || (state.appMode === 'fullpaper' ? 'Complete Paper' : 'Exam Paper'));
  const headerMeta = getStudioHeaderMeta(paperLabel);

  // Identify consecutive shared-group runs (length >= 2) on the current visible list
  const runGroupIdByIdx = new Array(page.length).fill('');
  let ri = 0;
  while (ri < page.length) {
    const key = getExamSharedGroupKey(page[ri]);
    let rj = ri + 1;
    while (key && rj < page.length && getExamSharedGroupKey(page[rj]) === key) rj++;
    if (key && rj - ri >= 2) {
      const runKey = `legacy-grp-${isFlaggedOnly ? 'flagged' : pageIdx}-${ri}`;
      for (let k = ri; k < rj; k++) runGroupIdByIdx[k] = runKey;
    }
    ri = rj;
  }

  let runningStart = 0;
  const pagesMeta = pages.map((pg, idx) => {
    const startNum = runningStart + 1;
    const items = pg.map((q, qi) => ({
      id: q.id,
      globalNum: runningStart + qi + 1,
      answered: state.examAnswers[q.id] !== undefined && state.examAnswers[q.id] >= 0,
      flagged: isFlagged(state.currentSubject, q.id)
    }));
    runningStart += pg.length;
    return {
      pageIndex: idx,
      startNum,
      endNum: runningStart,
      items
    };
  });

  return {
    kind: 'legacy-exam',
    pageKey: isFlaggedOnly ? `exam-flagged-${flaggedIndices.join('-')}` : `exam-${pageIdx}`,
    subjectCode: headerMeta.subjectCode,
    subjectLabel: headerMeta.subjectLabel,
    paperLabel,
    accentColor: headerMeta.accentColor,
    surfaceColor: headerMeta.surfaceColor,
    totalAnswered: Object.keys(state.examAnswers).length,
    totalQuestions: state.questions.length,
    timerText: state.countdownLimit > 0 ? formatTime(state.countdownRemaining) : formatTime(state.timerSeconds),
    isLowCountdown: state.countdownLimit > 0 && state.countdownRemaining < 300,
    paused: !!state.timerPaused,
    pageIndex: pageIdx,
    totalPages: pages.length,
    pageStart: globalStart + 1,
    pageEnd: globalStart + (pages[pageIdx]?.length || 0),
    pagesMeta,
    flagsEnabled: window._appSettings?.flags_enabled !== false && !state.devBlockFixture,
    flaggedOnlyMode: isFlaggedOnly,
    questionMapItems: buildQuestionMapItems(),
    questions: visibleEntries.map(({ q, globalNum }, pIdx) => {
      const plan = blockBridge?.prepareExamQuestion?.(q, `exam-${globalNum}-${q.id || 'question'}`) || {};
      const sharedGroupKey = runGroupIdByIdx[pIdx] || '';
      const isGrouped = Boolean(sharedGroupKey);
      const rawCtx = typeof visibleQuestionContext === 'function' ? visibleQuestionContext(q) : q.context;
      const sharedContextHtml = isGrouped && rawCtx ? `<pre>${renderLegacyHTML(cleanDisplayText(rawCtx))}</pre>` : '';
      const figureHtml = isGrouped ? '' : renderStudyFigure(q);
      const flatBody = `${!isGrouped && rawCtx ? `<div class="q-context mora-question-source"><pre>${renderLegacyHTML(cleanDisplayText(rawCtx))}</pre></div>` : ''}<div class="q-text">${formatQuestionText(q.text)}</div>`;
      return {
        id: q.id,
        globalNum,
        unitTag: q.unit ? unitTag(q.unit) : '',
        unitClass: q.unit ? unitClass(q.unit) : '',
        year: q.year || '',
        isHard: !!q.hard,
        flagged: isFlagged(state.currentSubject, q.id),
        selectedOpt: state.examAnswers[q.id] ?? -1,
        hasFigure: isGrouped ? false : !!q.img,
        hasBlockBody: isGrouped ? false : !!plan.hasBody,
        bodyBlockKey: isGrouped ? '' : (plan.key || ''),
        figureSrc: q.img ? rootAssetPath(q.img) : '',
        figureAlt: q.imgAlt || 'Figure',
        rawQuestionText: cleanDisplayText(q.text),
        bodyHtml: (!isGrouped && plan.hasBody) ? `${figureHtml}${flatBody}` : flatBody,
        sharedGroupKey,
        sharedTitle: isGrouped ? (q.img ? 'Shared Figure' : 'Shared Context') : '',
        sharedContextHtml,
        sharedFigureSrc: isGrouped && q.img ? rootAssetPath(q.img) : '',
        sharedFigureAlt: isGrouped && q.img ? (q.imgAlt || 'Shared Figure') : '',
        options: (q.opts || []).map((opt, oi) => ({
          letter: letters[oi] || String(oi + 1),
          html: normalizePlainMathText(opt),
          isWide: estimateOptionVisualLength(opt) > 44 || /\$\$|\\\[|\n|<table|<pre|<code/i.test(String(opt || ''))
        }))
      };
    }),
    onExit: headerMeta.onExit,
    onTogglePause: togglePauseTimer,
    onSubmitConfirm: submitExamConfirm,
    onGoToPage: examGoToPage,
    onSelectAnswer: examSelectAnswer,
    onToggleFlag: qId => toggleFlagUI(state.currentSubject, qId),
    onToggleFlagByIndex: idx => toggleQuestionFlagByIndex(idx),
    onJumpQuestion: idx => jumpToQuestionFromMap(idx),
    onToggleFlaggedOnly: nextMode => setQuizFlaggedOnlyMode(nextMode),
    onExitFlaggedToPage: targetPage => exitExamFlaggedToPage(targetPage),
    onEnlargeFigure: (src, alt, html) => openImgViewer(src, alt, html)
  };
}

function leaveResultsToModule() {
  state.pathAttempt = null;
  state.showReview = false;
  state.screen = 'subjectHome';
  renderApp();
}

function askJanudaAboutResultQuestion(index) {
  if (typeof openJanudaChat === 'function') openJanudaChat({ preferDock: true });
  const item = Array.isArray(state.results) ? state.results[index] : null;
  const input = document.getElementById('chatInput');
  if (!item || !input) return;
  const q = item.question || {};
  const opts = Array.isArray(q.opts) ? q.opts : [];
  const chosen = opts[item.selected] ?? '';
  const correct = opts[q.ans] ?? '';
  const lines = [
    `Explain Question ${index + 1} from my quiz clearly:`,
    '',
    cleanDisplayText(q.text || '')
  ];
  if (!item.correct && chosen) lines.push('', `My answer: ${chosen}`);
  if (correct) lines.push(`Correct answer: ${correct}`);
  lines.push('', 'Walk me through why the correct answer is right and how to avoid mistakes on this concept.');
  input.value = lines.join('\n');
  setTimeout(() => input.focus(), 120);
}

function buildLegacyResultsProps() {
  const pct = Math.round((state.score / Math.max(1, state.questions.length)) * 100) || 0;
  const grade = getGrade(pct);
  const wrong = state.results.filter(r => !r.correct).length;
  const modeMeta = getQuizModeMeta();
  const isTargetMode = !!modeMeta.isTarget;
  const blockBridge = window.MoraQuestionRenderBridge;
  blockBridge?.clearResultReviewQuestions?.();

  const units = subj().units;
  const unitStats = {};
  state.results.forEach(r => {
    const u = r.question?.unit;
    if (!u) return;
    if (!unitStats[u]) unitStats[u] = { correct: 0, total: 0, name: units[u] || ('Unit ' + u) };
    unitStats[u].total++;
    if (r.correct) unitStats[u].correct++;
  });
  const unitBreakdown = Object.keys(unitStats).map(Number).sort((a, b) => a - b).map(u => {
    const st = unitStats[u];
    const p = Math.round((st.correct / st.total) * 100);
    return { unit: u, name: st.name, correct: st.correct, total: st.total, percent: p, tone: p >= 70 ? 'good' : p >= 50 ? 'mid' : 'warn' };
  });

  if (state.results.some(r => isSyntheticDevQuestion(r.question))) enableDevBlockRendering();
  const reviewItems = state.results.map((r, i) => {
    const q = r.question || {};
    const opts = Array.isArray(q.opts) ? q.opts : [];
    const plan = blockBridge?.prepareResultReviewQuestion?.(q, `results-review-${i}-${q.id || 'question'}`) || {};
    const figureImg = q.img ? `<div class="mora-review-figure"><img src="${escapeHTML(rootAssetPath(q.img))}" alt="${escapeHTML(q.imgAlt||'Figure')}"></div>` : '';
    const rawSingle = cleanDisplayText(q.text).replace(/\n/g, ' ');
    const flatBody = `${(typeof visibleQuestionContext==='function'?visibleQuestionContext(q):q.context) ? `<div class="q-context"><pre>${renderLegacyHTML(cleanDisplayText((typeof visibleQuestionContext==='function'?visibleQuestionContext(q):q.context)))}</pre></div>` : ''}${plan.hasBody ? figureImg : ''}<div>${renderLegacyHTML(rawSingle)}</div>`;
    return {
      key: `${q.id || 'item'}-${i}`,
      qId: String(q.id || ''),
      flagged: typeof isFlagged === 'function' ? isFlagged(state.currentSubject, q.id) : false,
      correct: !!r.correct,
      unitName: units[q.unit] || '',
      year: q.year ? String(q.year) : '',
      figureSrc: q.img ? rootAssetPath(q.img) : '',
      figureAlt: q.imgAlt || 'Figure',
      rawTextSingleLine: rawSingle,
      hasBlockBody: !!plan.hasBody,
      blockKey: plan.key || '',
      bodyHtml: flatBody,
      chosenHtml: normalizePlainMathText(opts[r.selected] ?? 'Skipped'),
      correctHtml: normalizePlainMathText(opts[q.ans] ?? ''),
      hasExplanation: !!(q.exp || plan.hasExplanation),
      hasBlockExplanation: !!plan.hasExplanation,
      explanationHtml: renderLegacyHTML(cleanDisplayText(q.exp || ''))
    };
  });

  const s = typeof subj === 'function' ? subj() : null;
  const modInfo = window.MoraCurriculum?.getModuleInfo?.(state.currentSubject);
  const moduleLabel = s?.label || modInfo?.label || 'Module';
  const isSmartPractice = Boolean(state.pathAttempt?.smart || state.mode === 'smart');
  let topicLabel = state.pathAttempt?.label || '';
  if (!topicLabel) {
    if (state.appMode === 'fullpaper') {
      topicLabel = state.topics?.length === 1 ? `${state.topics[0]} Past Paper` : 'Past Paper';
    } else if (state.topics?.length === 1) {
      topicLabel = units?.[state.topics[0]] || String(state.topics[0]);
    } else {
      const uniqueUnits = [...new Set(state.results.map(r => r.question?.unit).filter(Boolean))];
      if (uniqueUnits.length === 1 && units?.[uniqueUnits[0]]) {
        topicLabel = units[uniqueUnits[0]];
      } else {
        topicLabel = isSmartPractice ? 'Smart Practice' : (modeMeta.label || 'Practice');
      }
    }
  }
  const xpEarned = Math.max(10, state.score * 15 + (pct === 100 && state.questions.length > 0 ? 15 : 5));
  const streakDays = Number(typeof _learningSnapshotCache !== 'undefined' ? _learningSnapshotCache?.totals?.currentStreak : 0)
    || parseInt(localStorage.getItem('eq_streak') || '0', 10) || 0;
  const questionDots = state.results.map((r, i) => ({ num: i + 1, correct: !!r.correct }));
  const insightRows = unitBreakdown.length > 0
    ? unitBreakdown
    : [{ unit: 0, name: topicLabel, correct: state.score, total: Math.max(1, state.questions.length), percent: pct, tone: pct >= 70 ? 'good' : pct >= 50 ? 'mid' : 'warn' }];
  const strengths = insightRows.filter(row => row.percent >= 70);
  const needsWork = insightRows.filter(row => row.percent < 70);

  return {
    kind: 'legacy-results',
    moduleLabel,
    topicLabel,
    isSmartPractice,
    xpEarned,
    streakDays,
    questionDots,
    strengths,
    needsWork,
    pct,
    score: state.score,
    total: state.questions.length,
    wrong,
    timeText: state.countdownLimit > 0 && state.countdownRemaining === 0 ? "Time's up!" : formatTime(state.timerSeconds),
    isTimeUp: state.countdownLimit > 0 && state.countdownRemaining === 0,
    gradeLabel: grade.label,
    gradeMsg: grade.msg,
    gradeColor: grade.color,
    isTargetMode,
    pathAttempt: !!state.pathAttempt,
    showReview: !!state.showReview,
    unitBreakdown,
    postQuizInsightsHtml: typeof renderPostQuizInsights === 'function' ? renderPostQuizInsights() : '',
    reviewItems,
    onPrimary: () => {
      if (state.pathAttempt) {
        if (typeof leaveResultsToModule === 'function') leaveResultsToModule();
        else { state.screen = 'subjectHome'; renderApp(); }
      }
      else if (isTargetMode) startTargetQuiz();
      else startQuiz();
    },
    onRetryWrong: () => startQuiz(true),
    onPracticeWeakAreas: () => { state.screen = 'weakAreas'; renderApp(); },
    onBackToModule: () => {
      if (typeof leaveResultsToModule === 'function') leaveResultsToModule();
      else { state.screen = 'subjectHome'; renderApp(); }
    },
    onAskJanuda: () => { if (typeof openJanudaChat === 'function') openJanudaChat({ preferDock: true }); },
    onAskJanudaQuestion: idx => { if (typeof askJanudaAboutResultQuestion === 'function') askJanudaAboutResultQuestion(idx); },
    onReplayCelebration: state._lastCelebrationPayload
      ? () => window.MoraCelebrationController?.showPostQuizCelebration?.({ ...state._lastCelebrationPayload, initialStep: 'complete' })
      : undefined,
    onOpenReviewAt: num => {
      if (!state.showReview) {
        state.showReview = true;
        renderApp();
      }
      setTimeout(() => {
        document.getElementById('mora-review-q-' + num)?.scrollIntoView?.({ behavior: 'smooth', block: 'center' });
      }, 60);
    },
    onToggleReview: () => { state.showReview = !state.showReview; },
    onToggleFlag: qId => { if (qId && typeof toggleFlagUI === 'function') toggleFlagUI(state.currentSubject, qId); },
    onHydrateReview: () => {
      hydrateBlockRenderSurface('hydrateDirectory', document.getElementById('app'));
      setTimeout(renderMath, 40);
    },
    onSaveHtml: saveReviewAsHTML,
    onShare: shareReview,
    onHome: goHome,
    onEnlargeFigure: (src, alt, html) => openImgViewer(src, alt, html)
  };
}

function buildV2ResultsProps() {
  const sum = state.v2Attempt.summary();
  const pct = sum.automaticPercent;
  const grade = pct === null ? null : getGrade(pct);
  const flagsEnabled = window._appSettings?.flags_enabled !== false;
  const s = typeof subj === 'function' ? subj() : null;
  const modInfo = window.MoraCurriculum?.getModuleInfo?.(state.currentSubject);
  const moduleLabel = s?.label || modInfo?.label || 'Module';
  const isSmartPractice = Boolean(state.remoteCatalog?.practiceMode === 'smart' || state.pathAttempt?.smart || state.mode === 'smart');
  const topicLabel = state.pathAttempt?.label
    || (state.appMode === 'fullpaper' ? 'Past Paper' : isSmartPractice ? 'Smart Practice' : 'Practice');
  return {
    kind: 'v2-results',
    moduleLabel,
    topicLabel,
    isSmartPractice,
    assisted: !!state.v2Attempt.assisted?.(),
    gradeLabel: grade?.label ?? null,
    gradeColor: grade?.color ?? null,
    automaticPercent: pct,
    automaticCorrect: sum.automaticCorrect,
    automaticTotal: sum.automaticTotal,
    manualCompleted: sum.manualCompleted,
    manualTotal: sum.manualTotal,
    selfAssessedCorrect: sum.selfAssessedCorrect,
    selfAssessedPartial: sum.selfAssessedPartial,
    selfAssessedIncorrect: sum.selfAssessedIncorrect,
    saveStatus: state.v2SaveStatus || 'idle',
    showReview: !!state.showReview,
    flagsEnabled,
    totalQuestions: state.questions.length,
    flagOptions: flagsEnabled ? v2FlagOptionsData() : [],
    reviewItems: state.showReview ? state.questions.map((q, index) => ({
      index,
      flagged: !!state.v2Attempt?.isFlagged?.(q.id)
    })) : [],
    onToggleReview: () => { state.showReview = !state.showReview; renderApp(); },
    onRetrySave: retryV2Save,
    onContinue: leaveV2Results,
    onAskJanuda: () => { if (typeof openJanudaChat === 'function') openJanudaChat({ preferDock: true }); },
    onReplayCelebration: state._lastCelebrationPayload
      ? () => window.MoraCelebrationController?.showPostQuizCelebration?.({ ...state._lastCelebrationPayload, initialStep: 'complete' })
      : undefined,
    onToggleFlag: toggleV2Flag,
    onJumpFlag: index => jumpToV2Flag({ value: String(index) })
  };
}

function buildAllDoneProps() {
  const s = subj();
  const mode = state.allDoneMode || state.appMode;
  const modeMeta = getQuizModeMeta(mode);
  const isTarget = !!modeMeta.isTarget;
  const pool = isTarget ? targetPoolForSubject(s) : pastPool();
  const totalQ = pool.length;
  const answered = Object.keys(answerHistory).filter(id => pool.some(q => q.id === id));
  const correct = answered.filter(id => answerHistory[id] && answerHistory[id].correct).length;
  const pct = totalQ > 0 ? Math.round((correct / totalQ) * 100) : 0;
  const reviewItems = pool.filter(q => answerHistory[q.id]).map((q, i) => {
    const ah = answerHistory[q.id];
    return {
      key: `${q.id}-${i}`,
      num: i + 1,
      correct: !!ah.correct,
      questionHtml: q.text.replace(/\n/g, '<br>'),
      chosenHtml: q.opts[savedAnswerIndex(q, ah)] ?? 'Unavailable (legacy answer)',
      correctHtml: q.opts[q.ans] ?? '',
      expHtml: q.exp || ''
    };
  });
  return {
    kind: 'all-done',
    subjectLabel: s.label,
    modeQuestionLabel: modeMeta.completionQuestionLabel,
    answeredCount: answered.length,
    correctCount: correct,
    incorrectCount: answered.length - correct,
    percent: pct,
    reviewItems,
    onBackToModule: () => { state.screen = getQuizModeSetupScreen(); renderApp(); }
  };
}

function v2ExamProgressSnapshot() {
  const attempt = state.v2Attempt;
  const pages = Array.isArray(state.examPages) && state.examPages.length ? state.examPages : [state.questions || []];
  let totalAnswered = 0, totalPartial = 0;
  const statuses = new Map();
  let runningStart = 0;
  const flaggedMap = {};
  const hardMap = {};
  const pagesMeta = pages.map((pg, idx) => {
    const startNum = runningStart + 1;
    const items = pg.map((q, qi) => {
      const status = attempt ? window.MoraV2Responses.status(q,attempt.getAnswer(q.id)) : 'blank';
      statuses.set(q,status);
      const answered = status === 'complete';
      if (status === 'partial') totalPartial++;
      const flagged = attempt ? Boolean(attempt.isFlagged(q.id)) : false;
      if (answered) totalAnswered += 1;
      flaggedMap[q.id] = flagged;
      const qEntry = state.v2Entry?.entryFor?.(q) || state.v2Entry;
      hardMap[q.id] = typeof isEffectiveQuestionHard === 'function' ? isEffectiveQuestionHard(q, qEntry) : Boolean(q?.hard === true);
      return { id: q.id, globalNum: runningStart + qi + 1, answered, flagged };
    });
    runningStart += pg.length;
    return { pageIndex: idx, startNum, endNum: runningStart, items };
  });
  return {
    totalAnswered,
    totalPartial,
    pagesMeta,
    flaggedMap,
    hardMap,
    adminHardPendingIds: typeof _adminHardPending !== 'undefined' ? [..._adminHardPending] : [],
    ...(typeof buildQuestionMapItems === 'function' ? { questionMapItems: buildQuestionMapItems(statuses) } : {})
  };
}

function captureV2Draft(attempt, id, value, host) {
  const drafts = state.invalidDrafts ||= new Map();
  let warning = host?.querySelector?.('[data-response-error]');
  try {
    attempt.setAnswer(id, value);
    drafts.delete(id);
    warning?.remove();
    return true;
  } catch (error) {
    if (error.message !== 'INVALID_V2_RESPONSE') throw error;
    // Invalidate the old answer immediately. The raw draft stays in memory
    // only, so a timeout cannot silently submit an earlier valid version.
    attempt.setAnswer(id, null);
    drafts.set(id, value);
    if (host && !warning) {
      warning = document.createElement('p');
      warning.dataset.responseError = '';
      warning.setAttribute('role','alert');
      warning.textContent = 'Shorten this response. Each field allows 10,000 characters, with 100 entries and 16,384 bytes total. Invalid drafts are excluded at timeout.';
      host.append(warning);
    }
    return false;
  }
}

function canSubmitV2Drafts() {
  if (!state.invalidDrafts?.size || (state.countdownLimit > 0 && state.countdownRemaining === 0)) return true;
  const index = state.questions.findIndex(q => state.invalidDrafts.has(q.id));
  alert('Question ' + (index + 1) + ' has an invalid response. Shorten or clear it before submitting.');
  if (!state.timerPaused && index >= 0) {
    if (state.screen === 'quiz') navigateV2Question(index, true);
    else {
      const page = state.examPages.findIndex(items=>items.some(q=>q.id===state.questions[index].id));
      if (page>=0 && page!==state.examCurrentPage) examGoToPage(page-state.examCurrentPage,state.questions[index].id);
    }
  }
  return false;
}

function flushV2ExamApis() {
  const attempt = state.v2Attempt;
  if (!attempt || attempt.state() !== 'active' || !(state.v2ExamApis instanceof Map)) return;
  for (const [qId, api] of state.v2ExamApis.entries()) {
    if (api && typeof api.getAnswer === 'function') {
      const host = document.querySelector?.('[data-v2-exam-qid="' + qId + '"]');
      captureV2Draft(attempt, qId, api.getAnswer(), host);
    }
  }
}

function toggleV2ExamFlag(qId) {
  const attempt = state.v2Attempt;
  if (window._appSettings?.flags_enabled === false || !attempt || !isActiveQuizScreen() || state.timerPaused) return;
  attempt.toggleFlag(qId);
  const wasFlaggedOnly = Boolean(state.flaggedOnlyMode);
  if (wasFlaggedOnly) {
    if (getFlaggedQuestionIndices().length === 0) state.flaggedOnlyMode = false;
    if (typeof flushV2ExamApis === 'function') flushV2ExamApis();
    renderApp();
    return;
  }
  window.MoraStudyUI?.syncExamMeta?.(v2ExamProgressSnapshot());
  window.MoraDesktopShell?.refreshSession?.();
}

function buildV2ExamProps() {
  const attempt = state.v2Attempt;
  const entry = state.v2Entry;
  const pages = Array.isArray(state.examPages) && state.examPages.length ? state.examPages : [state.questions || []];
  const pageIdx = Math.max(0, Math.min(pages.length - 1, state.examCurrentPage || 0));
  const flaggedIndices = state.flaggedOnlyMode ? getFlaggedQuestionIndices() : [];
  const isFlaggedOnly = Boolean(state.flaggedOnlyMode && flaggedIndices.length > 0);
  if (state.flaggedOnlyMode && !isFlaggedOnly) state.flaggedOnlyMode = false;
  const filteredPages = isFlaggedOnly ? flaggedExamPages(flaggedIndices) : [];
  const filteredPage = Math.min(state.flaggedPage||0,filteredPages.length-1);
  const numbers = new Map(flaggedIndices.map(idx=>[state.questions[idx],idx+1]));
  const visibleEntries = isFlaggedOnly
    ? filteredPages[filteredPage].map(q=>({q,globalNum:numbers.get(q)}))
    : (() => {
        const pg = pages[pageIdx] || [];
        let start = 0;
        for (let i = 0; i < pageIdx; i++) start += pages[i].length;
        return pg.map((q, pi) => ({ q, globalNum: start + pi + 1 }));
      })();
  const page = visibleEntries.map(e => e.q);
  const s = typeof subj === 'function' ? subj() : null;
  const headerMeta = getStudioHeaderMeta(state.examPaperTitle || 'Exam Paper');
  const snap = v2ExamProgressSnapshot();

  // Identify consecutive shared-stimulus / shared-figure runs (length >= 2) on current visible list
  const v2RunMetaByIdx = new Array(page.length).fill(null);
  let ri = 0;
  while (ri < page.length) {
    const key = getExamSharedGroupKey(page[ri]);
    let rj = ri + 1;
    while (key && rj < page.length && getExamSharedGroupKey(page[rj]) === key) rj++;
    if (key && rj - ri >= 2) {
      const firstQ = page[ri];
      const qEntry = entry?.entryFor?.(firstQ) || entry;
      const stimObj = firstQ.stimulusId ? qEntry?.stimuli?.[firstQ.stimulusId] : null;
      const sharedAssetId = firstQ.stimulusId ? '' : getV2SingleImageAssetId(firstQ);
      const runKey = `v2-grp-${isFlaggedOnly ? 'flagged' : pageIdx}-${ri}`;
      const sharedTitle = stimObj?.title || (sharedAssetId ? 'Shared Figure' : 'Shared Reference');
      for (let k = ri; k < rj; k++) {
        v2RunMetaByIdx[k] = {
          sharedGroupKey: runKey,
          sharedTitle,
          sharedStimulusId: firstQ.stimulusId || '',
          sharedAssetId
        };
      }
    }
    ri = rj;
  }

  return {
    kind: 'legacy-exam',
    isV2: true,
    pageKey: isFlaggedOnly
      ? `v2-exam-flagged-${visibleEntries.map(e=>e.globalNum).join('-')}-${state.timerPaused ? 'p' : 'a'}`
      : `v2-exam-${pageIdx}-${state.timerPaused ? 'p' : 'a'}`,
    subjectCode: headerMeta.subjectCode,
    subjectLabel: headerMeta.subjectLabel,
    paperLabel: state.examPaperTitle || 'Exam Paper',
    accentColor: headerMeta.accentColor,
    surfaceColor: headerMeta.surfaceColor,
    totalAnswered: snap.totalAnswered,
    totalQuestions: state.questions.length,
    timerText: state.countdownLimit > 0 ? formatTime(state.countdownRemaining) : formatTime(state.timerSeconds || 0),
    isLowCountdown: state.countdownLimit > 0 && state.countdownRemaining < 300,
    paused: !!state.timerPaused,
    pageIndex: isFlaggedOnly ? filteredPage : pageIdx,
    totalPages: isFlaggedOnly ? filteredPages.length : pages.length,
    pageStart: visibleEntries[0]?.globalNum || 1,
    pageEnd: visibleEntries[visibleEntries.length-1]?.globalNum || 1,
    pagesMeta: snap.pagesMeta,
    flagsEnabled: window._appSettings?.flags_enabled !== false && !state.devBlockFixture,
    flaggedOnlyMode: isFlaggedOnly,
    questionMapItems: snap.questionMapItems,
    questions: visibleEntries.map(({ q, globalNum }, pIdx) => {
      const qEntry = entry?.entryFor?.(q) || entry;
      const unitMap = qEntry?.manifest?.units || s?.units || {};
      const resolvedUnit = publishedUnitLabel(q, unitMap);
      const resolvedYear = q.year || qEntry?.meta?.year || '';
      const grpMeta = v2RunMetaByIdx[pIdx];
      const v2Meta = extractV2QuestionMeta(q, globalNum);
      return {
        id: q.id,
        globalNum,
        numberLabel: v2Meta.numberLabel,
        isStructured: v2Meta.isStructured,
        marks: v2Meta.marks,
        unitTag: String(resolvedUnit || ''),
        unitClass: '',
        year: String(resolvedYear || ''),
        isHard: isEffectiveQuestionHard(q, qEntry),
        flagged: attempt ? Boolean(attempt.isFlagged(q.id)) : false,
        selectedOpt: -1,
        hasFigure: false,
        hasBlockBody: false,
        bodyBlockKey: '',
        figureSrc: '',
        figureAlt: '',
        rawQuestionText: '',
        bodyHtml: '',
        sharedGroupKey: grpMeta?.sharedGroupKey || '',
        sharedTitle: grpMeta?.sharedTitle || '',
        sharedStimulusId: grpMeta?.sharedStimulusId || '',
        sharedAssetId: grpMeta?.sharedAssetId || '',
        options: []
      };
    }),
    onExit: headerMeta.onExit,
    onTogglePause: togglePauseTimer,
    onSubmitConfirm: submitExamConfirm,
    onGoToPage: examGoToPage,
    onSelectAnswer: () => {},
    onToggleFlag: toggleV2ExamFlag,
    onToggleFlagByIndex: idx => toggleQuestionFlagByIndex(idx),
    adminCanTagHard: typeof isAdmin === 'function' && isAdmin(),
    adminHardPendingIds: [..._adminHardPending],
    onToggleAdminHard: toggleAdminQuestionHard,
    onJumpQuestion: idx => jumpToQuestionFromMap(idx),
    onToggleFlaggedOnly: nextMode => setQuizFlaggedOnlyMode(nextMode),
    onExitFlaggedToPage: targetPage => exitExamFlaggedToPage(targetPage),
    onEnlargeFigure: (src, alt, html) => openImgViewer(src, alt, html)
  };
}

function mountUnifiedQuestionPlayer(app) {
  if (!app || !window.MoraStudyUI?.mountQuestionPlayer) return false;
  const props = state.v2Attempt
    ? (state.screen === 'examQuiz' && Array.isArray(state.examPages) && state.examPages.length > 0
      ? buildV2ExamProps()
      : buildV2QuizProps())
    : state.screen === 'examQuiz' ? buildLegacyExamProps()
    : buildLegacyQuizProps();
  window.MoraStudyUI.mountQuestionPlayer(app, props);
  return true;
}

function loadExternalScript(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.addEventListener('load', () => resolve(true), { once: true });
    script.addEventListener('error', () => {
      script.remove();
      reject(new Error(`Failed to load script: ${src}`));
    }, { once: true });
    document.head.appendChild(script);
  });
}

let _resultsBundlePromise = null;
function preloadResultsBundle() {
  if (window.MoraResultsUI?.mountResults) return Promise.resolve(window.MoraResultsUI);
  if (_resultsBundlePromise) return _resultsBundlePromise;
  _resultsBundlePromise = (window.MoraReactRuntime ? Promise.resolve() : loadExternalScript('/vendor/react-question/react-runtime.min.js?v=328'))
    .then(() => window.MoraReactRuntime ? loadExternalScript('/vendor/react-question/results.min.js?v=328') : undefined)
    .then(() => window.MoraResultsUI || null)
    .catch(err => {
      console.warn('[Mora] Failed to load results bundle:', err);
      _resultsBundlePromise = null;
      return null;
    });
  return _resultsBundlePromise;
}

let _modulesPagesBundlePromise = null;
function preloadModulesPagesBundle() {
  if (window.MoraModulesPages?.mount) return Promise.resolve(window.MoraModulesPages);
  if (_modulesPagesBundlePromise) return _modulesPagesBundlePromise;
  _modulesPagesBundlePromise = (window.MoraReactRuntime ? Promise.resolve() : loadExternalScript('/vendor/react-question/react-runtime.min.js?v=328'))
    .then(() => window.MoraReactRuntime ? loadExternalScript('/vendor/react-question/modules-pages.min.js?v=328') : undefined)
    .then(() => window.MoraModulesPages || null)
    .catch(err => {
      console.warn('[Mora] Failed to load modules-pages bundle:', err);
      _modulesPagesBundlePromise = null;
      return null;
    });
  return _modulesPagesBundlePromise;
}

let _onboardingTourBundlePromise = null;
function preloadOnboardingTourBundle() {
  if (window.MoraOnboardingTour?.mount) return Promise.resolve(window.MoraOnboardingTour);
  if (_onboardingTourBundlePromise) return _onboardingTourBundlePromise;
  _onboardingTourBundlePromise = (window.MoraReactRuntime ? Promise.resolve() : loadExternalScript('/vendor/react-question/react-runtime.min.js?v=328'))
    .then(() => window.MoraReactRuntime ? loadExternalScript('/vendor/react-question/onboarding-tour.min.js?v=328') : undefined)
    .then(() => window.MoraOnboardingTour || null)
    .catch(err => {
      console.warn('[Mora] Failed to load onboarding-tour bundle:', err);
      _onboardingTourBundlePromise = null;
      return null;
    });
  return _onboardingTourBundlePromise;
}

let _onboardingQuizBundlePromise = null;
function preloadOnboardingQuizBundle() {
  if (window.MoraOnboardingQuiz?.mount) return Promise.resolve(window.MoraOnboardingQuiz);
  if (_onboardingQuizBundlePromise) return _onboardingQuizBundlePromise;
  _onboardingQuizBundlePromise = (window.MoraReactRuntime ? Promise.resolve() : loadExternalScript('/vendor/react-question/react-runtime.min.js?v=328'))
    .then(() => window.MoraReactRuntime ? loadExternalScript('/vendor/react-question/onboarding-quiz.min.js?v=328') : undefined)
    .then(() => window.MoraOnboardingQuiz || null)
    .catch(err => {
      console.warn('[Mora] Failed to load onboarding-quiz bundle:', err);
      _onboardingQuizBundlePromise = null;
      return null;
    });
  return _onboardingQuizBundlePromise;
}

function isPendingId(pending, id) {
  if (!pending || !id) return false;
  return Array.isArray(pending) ? pending.includes(id) : Boolean(pending[id]);
}

function unmountModulesPages(app) {
  const host = app?.querySelector?.('[data-mora-modules-pages-host]');
  if (!host) return;
  window.MoraModulesPages?.unmount?.(host);
  host.remove();
}

function shortSemesterBadge(semester) {
  const m = /^sem(\d+)$/i.exec(String(semester?.id || ''));
  if (m) return `S${m[1]}`;
  const label = String(semester?.label || semester?.id || '');
  const d = /(\d+)/.exec(label);
  return d ? `S${d[1]}` : label.slice(0, 2).toUpperCase() || 'S';
}

function getModuleProgressCounts(moduleKey) {
  if(typeof hasBundledSubjectQuestions==='function' && hasBundledSubjectQuestions(moduleKey)){
    const stats=getSubjectStats(moduleKey);
    return {solvedQs:Math.max(0,stats?.answered||0),totalQs:Math.max(0,subjectTotalCount(moduleKey)||0)};
  }
  return {solvedQs:0,totalQs:0};
}

function moduleHasUnits(mod) {
  if(typeof mod?.hasUnits==='boolean')return mod.hasUnits;
  const authored=window.MoraCurriculum?.getModuleEntries?.(mod.key,mod.placementId);
  if(authored)return authored.units.length>0;
  return Boolean(typeof SUBJECTS!=='undefined' && Object.keys(SUBJECTS[mod.key]?.units||{}).length);
}

async function updateModuleCoverage(host,props){
  if(props.mode!=='modules'||!window.MoraHomeData?.load)return;
  const epoch=_renderEpoch,generation=authGeneration,owner=getUserId();
  const current=()=>epoch===_renderEpoch&&generation===authGeneration&&owner===getUserId()&&host.isConnected;
  const cards=props.myGroups.flatMap(group=>group.modules).filter(card=>card.available);
  const keys=[...new Set(cards.map(card=>card.key))];
  if(!keys.length)return;
  const locations=window.MoraCurriculum?.publicLocations?.()||[];
  const updates=new Map();
  let index=0,partial=false;
  await Promise.all(Array.from({length:Math.min(2,keys.length)},async()=>{
    while(current()&&index<keys.length){
      const key=keys[index++];
      try{
        const detail=await window.MoraHomeData.load({key,locations:locations.filter(loc=>loc.key===key)},current);
        if(detail?.coverage)updates.set(key,{solvedQs:detail.coverage.attempted,totalQs:detail.coverage.total});
        else partial=true;
      }catch(_){partial=true;}
    }
  }));
  if(!current())return;
  const myGroups=props.myGroups.map(group=>({...group,
    modules:group.modules.map(card=>({...card,...updates.get(card.key)}))}));
  window.MoraModulesPages.mount(host,{...props,myGroups,
    notice:props.notice||(partial?'Some module progress could not be loaded.':'')},{concurrent:true});
}

const _semesterBulkPending = new Set();
if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
  window.addEventListener('mora-auth-ready', () => { _semesterBulkPending.clear(); });
}

async function toggleSemesterMembership(semId, join) {
  const owner = typeof getUserId === 'function' ? getUserId() : '';
  if (!owner) {
    if (typeof showAuthModal === 'function') showAuthModal('login');
    return { ok: false, reason: 'SIGN_IN' };
  }
  if (!semId || _semesterBulkPending.has(semId)) return { ok: false, reason: 'PENDING' };
  const source = {
    getSemesters,
    getDepartments,
    getStreams,
    getModules,
    getStatus: () => window.MoraCurriculum?.getStatus?.() || { source: 'bundled', loading: false }
  };
  const semState = window.MoraSemesterEnrollments?.snapshot?.();
  const modState = window.MoraEnrollments?.snapshot?.();
  const model = window.MoraEnrollmentCatalog?.buildSemester?.(
    { semesterId: semId, departmentId: state.enrollmentDepartment, streamId: state.enrollmentStream },
    source,
    semState
  );
  if (!model?.semester || (join && model.departments.length && !model.departmentId)) {
    return { ok: false, reason: 'INVALID' };
  }
  const semesterModuleKeys = [...new Set((model.modules || []).map(item => item.module?.key).filter(Boolean))];
  const reconcile = async result => {
    if (owner !== getUserId()) return {ok:false,reason:'ACCOUNT_CHANGED'};
    if (result?.ok) return result;
    await Promise.allSettled([window.MoraEnrollments?.refresh?.(), window.MoraSemesterEnrollments?.refresh?.()]);
    if (owner !== getUserId()) return {ok:false,reason:'ACCOUNT_CHANGED'};
    const memberships = window.MoraSemesterEnrollments?.snapshot?.();
    const modules = window.MoraEnrollments?.snapshot?.();
    const summary = memberships?.status === 'ready' && modules?.status === 'ready'
      ? 'Semester ' + (memberships.ids.includes(semId) ? 'joined' : 'not joined') + '. ' +
        semesterModuleKeys.filter(key=>modules.ids.includes(key)).length + ' of ' + semesterModuleKeys.length + ' modules joined.'
      : 'Membership could not be confirmed.';
    if (typeof showAuthToast === 'function') showAuthToast(summary + ' Retry to finish the change.', 'danger');
    return result || {ok:false,reason:'FAILED'};
  };
  _semesterBulkPending.add(semId);
  if (typeof renderApp === 'function') renderApp();
  try {
    if (join) {
      if (!semState?.ids?.includes(semId)) {
        const semRes = await window.MoraSemesterEnrollments?.set(semId, true, model.departmentId, model.streamId);
        if (!semRes?.ok || owner !== getUserId()) return await reconcile(semRes);
      }
      if (semesterModuleKeys.length > 0) {
        if (typeof window.MoraEnrollments?.setMany === 'function') {
          return await reconcile(await window.MoraEnrollments.setMany(semesterModuleKeys, true));
        }
        for (const key of semesterModuleKeys) {
          if (owner !== getUserId()) return { ok: false, reason: 'ACCOUNT_CHANGED' };
          const res = await window.MoraEnrollments?.set?.(key, true);
          if (!res?.ok) return await reconcile(res);
        }
      }
      return { ok: true };
    }

    const otherJoinedKeys = new Set();
    for (const rec of (semState?.records || [])) {
      if (!rec?.semester_id || rec.semester_id === semId) continue;
      const otherModel = window.MoraEnrollmentCatalog?.buildSemester?.(
        { semesterId: rec.semester_id, departmentId: rec.department_id || '', streamId: rec.stream_id || '' },
        source,
        semState
      );
      for (const item of (otherModel?.modules || [])) {
        if (item?.module?.key) otherJoinedKeys.add(item.module.key);
      }
    }
    const enrolledSet = new Set(modState?.ids || []);
    const keysToRemove = semesterModuleKeys.filter(k => enrolledSet.has(k) && !otherJoinedKeys.has(k));
    if (keysToRemove.length > 0) {
      let modRes = { ok: true };
      if (typeof window.MoraEnrollments?.setMany === 'function') {
        modRes = await window.MoraEnrollments.setMany(keysToRemove, false);
      } else {
        for (const key of keysToRemove) {
          if (owner !== getUserId()) return { ok: false, reason: 'ACCOUNT_CHANGED' };
          const res = await window.MoraEnrollments?.set?.(key, false);
          if (res && !res.ok) { modRes = res; break; }
        }
      }
      if (!modRes?.ok || owner !== getUserId()) return await reconcile(modRes);
    }
    return await reconcile(await window.MoraSemesterEnrollments?.set(semId, false, model.departmentId, model.streamId));
  } catch (_) {
    return await reconcile({ok:false,reason:'FAILED'});
  } finally {
    _semesterBulkPending.delete(semId);
    if (typeof renderApp === 'function') renderApp();
  }
}

function buildModulesPagesProps(mode) {
  const signedIn = Boolean(typeof getUserId === 'function' && getUserId());
  const enrollment = window.MoraEnrollments?.snapshot?.() || { status: signedIn ? 'ready' : 'guest', ids: [], pending: {} };
  const semesterEnrollment = window.MoraSemesterEnrollments?.snapshot?.() || { status: signedIn ? 'ready' : 'guest', ids: [], pending: {} };
  const catalogStatus = window.MoraCurriculum?.getStatus?.() || { source: 'server', loading: false };
  const source = {
    getSemesters,
    getDepartments,
    getStreams,
    getModules,
    getStatus: () => window.MoraCurriculum?.getStatus?.()
  };

  const activeSemesters = (typeof getSemesters === 'function' ? getSemesters() : [])
    .filter(s => s && s.active !== false);

  // Build My Modules grouped by semester
  const myGroups = [];
  if (signedIn && curriculumHelpersReady() && window.MoraEnrolledDashboard?.build) {
    const builtModules = window.MoraEnrolledDashboard.build(enrollment, source, semesterEnrollment) || [];
    const joinedSemesters = activeSemesters.filter(s => (semesterEnrollment.ids || []).includes(s.id));
    for (const sem of joinedSemesters) {
      const matched = Array.isArray(builtModules)
        ? builtModules.filter(m => Array.isArray(m.locations) && m.locations.some(l => l.semesterId === sem.id))
        : [];
      const items = matched.map(mod => {
        const loc = mod.locations.find(l => l.semesterId === sem.id) || {};
        const { solvedQs, totalQs } = getModuleProgressCounts(mod.key);
        return {
          id: `${sem.id}:${mod.key}:${loc.departmentId || ''}:${loc.streamId || ''}`,
          key: mod.key,
          code: mod.code || '',
          name: mod.label || mod.name || mod.key,
          semesterId: loc.semesterId || sem.id,
          departmentId: loc.departmentId || '',
          streamId: loc.streamId || '',
          streamLabel: loc.streamLabel || '',
          solvedQs,
          totalQs,
          hasUnits: moduleHasUnits(mod),
          available: loc.available !== false,
          enrolled: true,
          pending: isPendingId(enrollment.pending, mod.key)
        };
      });
      if (items.length > 0) {
        myGroups.push({
          id: sem.id,
          short: shortSemesterBadge(sem),
          label: sem.label || sem.id,
          joined: true,
          pending: isPendingId(semesterEnrollment.pending, sem.id),
          modules: items
        });
      }
    }
  }

  // Build Browse Modules state
  const defaultSemId = state.enrollmentSemester && activeSemesters.some(s => s.id === state.enrollmentSemester)
    ? state.enrollmentSemester
    : (activeSemesters[0]?.id || '');
  if (mode === 'browse' && defaultSemId && state.enrollmentSemester !== defaultSemId) {
    state.enrollmentSemester = defaultSemId;
  }

  const browseSemesters = activeSemesters.map(sem => ({
    id: sem.id,
    short: shortSemesterBadge(sem),
    label: sem.label || sem.id,
    joined: Boolean(semesterEnrollment.ids?.includes(sem.id)),
    pending: isPendingId(semesterEnrollment.pending, sem.id) || _semesterBulkPending.has(sem.id)
  }));

  let departments = [];
  let activeDepartmentId = state.enrollmentDepartment || '';
  let streams = [];
  let activeStreamId = state.enrollmentStream || '';
  let browseModules = [];

  if (curriculumHelpersReady() && window.MoraEnrollmentCatalog?.buildSemester && defaultSemId) {
    const model = window.MoraEnrollmentCatalog.buildSemester(
      { semesterId: defaultSemId, departmentId: activeDepartmentId, streamId: activeStreamId },
      source,
      semesterEnrollment
    );
    departments = (model.departments || []).map(d => ({ id: d.id, label: d.label }));
    activeDepartmentId = model.departmentId || '';
    streams = (model.streams || []).map(st => ({ id: st.id, label: st.label }));
    activeStreamId = model.streamId || '';
    browseModules = (model.modules || []).map(item => {
      const mod = item.module;
      const { solvedQs, totalQs } = getModuleProgressCounts(mod.key);
      return {
        id: `${item.semesterId}:${mod.key}:${item.departmentId || ''}:${item.streamId || ''}`,
        key: mod.key,
        code: mod.code || '',
        name: mod.label || mod.name || mod.key,
        semesterId: item.semesterId || defaultSemId,
        departmentId: item.departmentId || '',
        streamId: item.streamId || '',
        streamLabel: item.streamLabel || '',
        solvedQs,
        totalQs,
        hasUnits: moduleHasUnits(mod),
        available: mod.available !== false || Boolean(mod.remoteCandidate),
        enrolled: Boolean(enrollment.ids?.includes(mod.key)),
        pending: isPendingId(enrollment.pending, mod.key) || isPendingId(semesterEnrollment.pending, item.semesterId || defaultSemId) || _semesterBulkPending.has(item.semesterId || defaultSemId)
      };
    });
  }

  const curriculumUnavailable = !['server', 'cache'].includes(catalogStatus?.source) && activeSemesters.length === 0;
  const notice = state.curriculumError || semesterEnrollment.error || enrollment.error || '';

  return {
    mode,
    signedIn,
    enrollmentStatus: enrollment.status || (signedIn ? 'ready' : 'guest'),
    semesterStatus: semesterEnrollment.status || (signedIn ? 'ready' : 'guest'),
    curriculumUnavailable,
    notice,
    myGroups,
    browseSemesters,
    activeSemesterId: defaultSemId,
    activeSemesterJoined: Boolean(semesterEnrollment.ids?.includes(defaultSemId)),
    activeSemesterPending: isPendingId(semesterEnrollment.pending, defaultSemId) || _semesterBulkPending.has(defaultSemId),
    departments,
    activeDepartmentId,
    streams,
    activeStreamId,
    browseModules,
    onOpenModule: mod => {
      if (!mod || !mod.available) return;
      openCurriculumModule(mod.semesterId, mod.departmentId, mod.key, mod.streamId);
    },
    onOpenBrowse: semId => {
      if (semId) state.enrollmentSemester = semId;
      else if (!state.enrollmentSemester && activeSemesters[0]?.id) state.enrollmentSemester = activeSemesters[0].id;
      state.enrollmentDepartment = '';
      state.enrollmentStream = '';
      navigateDesktopPage('enrollmentCatalog');
    },
    onBackToModules: () => {
      navigateDesktopPage('dashboard');
    },
    onSelectSemester: semId => {
      state.enrollmentSemester = semId;
      state.enrollmentDepartment = '';
      state.enrollmentStream = '';
      renderApp();
    },
    onSelectDepartment: deptId => {
      state.enrollmentDepartment = deptId;
      state.enrollmentStream = '';
      renderApp();
    },
    onSelectStream: streamId => {
      state.enrollmentStream = streamId;
      renderApp();
    },
    onToggleSemester: (semId, join) => toggleSemesterMembership(semId, join),
    onToggleModule: (mod, add) => {
      if (!getUserId()) { showAuthModal('login'); return; }
      const semState = window.MoraSemesterEnrollments?.snapshot?.();
      if (add && semState && !semState.ids.includes(mod.semesterId)) {
        const model = window.MoraEnrollmentCatalog?.buildSemester?.(
          { semesterId: mod.semesterId, departmentId: state.enrollmentDepartment, streamId: state.enrollmentStream },
          source,
          semState
        );
        if (!model?.semester || (model.departments.length && !model.departmentId)) return;
        window.MoraSemesterEnrollments?.set(mod.semesterId, true, model.departmentId, model.streamId).then(res => {
          if (res?.ok && mod.key && !window.MoraEnrollments?.snapshot?.().ids.includes(mod.key)) {
            window.MoraEnrollments?.set(mod.key, true);
          }
        });
        return;
      }
      window.MoraEnrollments?.set(mod.key, add);
    },
    onGuestJoinSemester: () => showGuestAccountModal('join-semester'),
    onSignIn: () => showAuthModal('login'),
    onRetry: () => {
      window.MoraEnrollments?.refresh?.();
      window.MoraSemesterEnrollments?.refresh?.();
      window.MoraCurriculum?.refresh?.();
    }
  };
}

function mountModulesPages(app, mode, fallbackRender, animateView = false) {
  if (!app) return false;
  if (window.MoraModulesPages?.mount) {
    window.MoraStudyUI?.unmount?.(app);
    window.MoraResultsUI?.unmount?.(app);
    let host = app.querySelector('[data-mora-modules-pages-host]');
    const freshMount = !host || app.childElementCount !== 1;
    if (freshMount) {
      host = document.createElement('div');
      host.setAttribute('data-mora-modules-pages-host', '');
      app.replaceChildren(host);
    }
    const props=buildModulesPagesProps(mode);
    window.MoraModulesPages.mount(host, props);
    void updateModuleCoverage(host,props);
    finishAppRender(app, Boolean(freshMount && animateView));
    return true;
  }
  showStudyMenuLoading(app, 'modules');
  const epoch = _renderEpoch;
  preloadModulesPagesBundle().then(api => {
    if (epoch !== _renderEpoch) return;
    if (api?.mount && ['dashboard', 'enrollmentCatalog'].includes(state.screen)) {
      renderApp();
    } else if (typeof fallbackRender === 'function' && ['dashboard', 'enrollmentCatalog'].includes(state.screen)) {
      fallbackRender();
    }
  });
  return true;
}

function renderNavBackIconButton(ariaLabel, attrHtml) {
  const safeLabel = escapeHTML(ariaLabel || 'Back');
  return `<button type="button" class="btn-home mora-back-icon-btn" aria-label="${safeLabel}" title="${safeLabel}" ${attrHtml}><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12H4m7-7-7 7 7 7"/></svg></button>`;
}

function mountUnifiedResults(app) {
  if (!app) return false;
  const props = state.screen === 'allDone' ? buildAllDoneProps()
    : state.v2Attempt ? buildV2ResultsProps()
    : buildLegacyResultsProps();
  if (window.MoraResultsUI?.mountResults) {
    window.MoraStudyUI?.unmount?.(app);
    window.MoraResultsUI.mountResults(app, props);
    return true;
  }
  showStudyMenuLoading(app, 'topic', 'Loading breakdown…');
  const epoch = _renderEpoch;
  preloadResultsBundle().then(api => {
    if (epoch !== _renderEpoch) return;
    if (api?.mountResults && ['results', 'allDone'].includes(state.screen)) {
      renderApp();
    } else if (['results', 'allDone'].includes(state.screen)) {
      window.MoraStudyUI?.unmount?.(app);
      app.innerHTML = state.screen === 'allDone'
        ? renderAllDone()
        : (state.v2Attempt ? renderV2Results() : renderResults());
    }
  });
  return true;
}

function needsBundledSubjectData(screen,v2Attempt){
  return screenNeedsSubjectData(screen) &&
    !(v2Attempt && ['quiz','examQuiz','results'].includes(screen));
}

function renderApp() {
  if (typeof studentAccessPending === 'function' && studentAccessPending()) return;
  if(state.screen!=='history'&&typeof releaseV2HistoryEntries==='function')releaseV2HistoryEntries();
  if (state.screen!=='results' && typeof hasUnqueuedResult==='function' && hasUnqueuedResult()) state.screen='results';
  if(state.screen!=='admin' && (typeof _isApplyingRoute==='undefined' || !_isApplyingRoute) && (window.MoraCurriculumAdmin?.canLeave()===false || window.MoraContentUploadAdmin?.canLeave()===false || window.MoraContentStudio?.canLeave?.()===false)){state.screen='admin';return;}
  if (typeof _appTutorialActive !== 'undefined' && _appTutorialActive &&
      _appTutorialPrevState?.owner !== appTutorialStorageKey()) finishAppTutorial(false, false);
  window.MoraCurriculum?.applyPending();
  window.pwaSyncUpdateBanner?.();
  if (state.screen !== 'admin') window.MoraAdminTabs?.close();
  _renderEpoch++;
  if (['subjectHome', 'home', 'pastpaperHome', 'paperHome', 'targetHome', 'quiz', 'examQuiz'].includes(state.screen)) {
    window.MoraCelebrationController?.preload?.();
    if (typeof preloadResultsBundle === 'function') preloadResultsBundle();
  }
  if (!['results', 'quiz', 'examQuiz', 'quizLoading', 'achievements'].includes(state.screen)) {
    window.MoraCelebrationController?.hideAll?.();
  }
  const navigationKey = JSON.stringify([state.screen, state.currentSubject, state.curriculumRoute]);
  if (navigationKey !== _navigationKey) {
    _navigationKey = navigationKey;
    _navigationEpoch++;
  }
  // Debounce: if a render is already queued for this animation frame, skip.
  // This collapses multiple synchronous or near-simultaneous renderApp() calls
  // (e.g. from button handlers or back-to-back state updates) into one paint.
  if (_renderScheduled) return;
  _renderScheduled = true;
  requestAnimationFrame(() => {
    _renderScheduled = false;
    _doRenderApp();
  });
}
function getDesktopSessionState() {
  if (!['quiz','examQuiz','quizLoading'].includes(state.screen)) return null;
  const exam=state.screen==='examQuiz',v2=!!state.v2Attempt;
  const useExamPages=exam&&Array.isArray(state.examPages)&&state.examPages.length>0;
  const index=useExamPages?state.examCurrentPage||0:state.current||0;
  const total=useExamPages?state.examPages.length:state.questions?.length||0;
  const paused=!!state.timerPaused;
  const offset=!exam&&!v2?state.resumeOffset||0:0;
  const step=!useExamPages&&typeof getPracticeStepNeighbors==='function'?getPracticeStepNeighbors():null;
  const flaggedIndices=useExamPages&&state.flaggedOnlyMode&&typeof getFlaggedQuestionIndices==='function'?getFlaggedQuestionIndices():[];
  const examFlaggedOnly=Boolean(useExamPages&&state.flaggedOnlyMode&&flaggedIndices.length>0);
  const flaggedOnly=Boolean(examFlaggedOnly||step?.flaggedOnly);
  let progressPct;
  let countText;
  let previousDisabled;
  let nextDisabled;
  if (useExamPages) {
    const qTotal = state.questions?.length || 0;
    const snap = v2 && typeof v2ExamProgressSnapshot === 'function' ? v2ExamProgressSnapshot() : null;
    const answered = v2 ? (snap?.totalAnswered || 0) : Object.keys(state.examAnswers || {}).length;
    if (examFlaggedOnly) {
      const flaggedItems = snap?.questionMapItems
        ? snap.questionMapItems.filter(it => it.flagged)
        : (typeof buildQuestionMapItems === 'function' ? buildQuestionMapItems().filter(it => it.flagged) : []);
      const fAns = flaggedItems.filter(it => it.answered).length;
      progressPct = flaggedItems.length ? Math.round((fAns / flaggedItems.length) * 100) : 0;
      countText = `${fAns} / ${flaggedItems.length}`;
      const pageCount = v2 ? flaggedExamPages(flaggedIndices).length : 1;
      const activePage = Math.min(state.flaggedPage || 0, pageCount - 1);
      previousDisabled = paused || activePage <= 0;
      nextDisabled = paused || activePage >= pageCount - 1;
    } else {
      progressPct = qTotal ? Math.round((answered / qTotal) * 100) : 0;
      countText = qTotal ? `${answered}/${qTotal}` : 'Loading…';
      previousDisabled = paused || index === 0;
      nextDisabled = paused || index >= total - 1;
    }
  } else if (step?.flaggedOnly) {
    progressPct = step.flaggedCount ? Math.round(((step.flaggedPos + 1) / step.flaggedCount) * 100) : 0;
    countText = `${step.flaggedPos + 1} / ${step.flaggedCount}`;
    previousDisabled = paused || step.prevIdx < 0;
    nextDisabled = paused || step.nextIdx < 0;
  } else {
    const dTotal = total + offset;
    progressPct = dTotal ? Math.round(((index + offset + 1) / dTotal) * 100) : 0;
    countText = dTotal ? `${index + offset + 1} / ${dTotal}` : 'Loading…';
    previousDisabled = paused || index === 0;
    nextDisabled = paused || index >= total - 1;
  }
  return {index:index+offset,total:total+offset,progressPct,countText,flaggedOnly,
    prevLabel:useExamPages?'Previous page':'Previous question',
    nextLabel:useExamPages?'Next page':'Next question',
    previousDisabled,
    nextDisabled,
    previous:()=>{
      if(useExamPages)examGoToPage(-1);
      else if(v2)window.prevQuestion();
      else if(exam)examGoToPage(-1);
      else if(typeof goToLegacyQuestion==='function'){
        const s=typeof getPracticeStepNeighbors==='function'?getPracticeStepNeighbors():null;
        goToLegacyQuestion(s?s.prevIdx:(state.current||0)-1);
      }
    },
    next:()=>{
      if(useExamPages)examGoToPage(1);
      else if(v2)window.nextQuestion(true);
      else if(exam)examGoToPage(1);
      else if(state.answered)next();
      else if(typeof goToLegacyQuestion==='function'){
        const s=typeof getPracticeStepNeighbors==='function'?getPracticeStepNeighbors():null;
        goToLegacyQuestion(s?s.nextIdx:(state.current||0)+1);
      }
    },
    exit:()=>{const button=document.querySelector('#nav-back button');if(button)button.click();else navigateDesktopPage('landing')}};
}

function navigateDesktopPage(screen) {
  if(typeof hasUnqueuedResult==='function' && hasUnqueuedResult()){leaveV2Results();return;}
  if (isActiveQuizScreen()) { requestLeaveActiveQuizToScreen(screen); return; }
  if (_pendingStudyEntry) {
    _pendingStudyEntry = null;
    _subjectEntryEpoch++;
  }
  const changed = state.screen !== screen;
  state.screen = screen;
  renderApp();
  if (changed && typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
    try { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); }
    catch (_) { window.scrollTo(0, 0); }
  }
}
function _doRenderApp() {
  const youScreen = ['analytics','history','stats','profile','weakAreas','achievements','leaderboards'].includes(state.screen);
  if (!youScreen) window.MoraYou?.unmount();
  if(state.screen!=='subjectHome')document.querySelector('.mora-study-setup')?.close();
  const home = state.screen === 'landing';
  if (_pendingStudyEntry?.()) {
    disposeV2QuestionHelp();
    document.body.dataset.studyEntryLoading = '';
    showStudyMenuLoading(document.getElementById('app'), 'topic');
    return;
  }
  _pendingStudyEntry = null;
  delete document.body.dataset.studyEntryLoading;
  // Auth can render before the router owns navigation. Keep the initial shell
  // in place while starting Home reads, and let deep links choose their own view.
  if (home && !_routerReady && canUseAppHistory()) {
    if ('homeStartup' in document.documentElement.dataset) renderLanding();
    return;
  }
  const startup = document.documentElement.dataset.studyStartup;
  if (startup && !_routerReady && canUseAppHistory()) return;
  syncRouteFromState();
  disposeV2QuestionHelp();
  window.MoraDesktopShell?.sync({screen:state.screen, navigate:navigateDesktopPage,
    readAdmin:()=>typeof isAdmin==='function' && isAdmin(),
    readAdminHint:()=>typeof hasAdminTabHint==='function' && hasAdminTabHint(),
    readSession:getDesktopSessionState});
  window.syncChatDockState?.();
  delete document.documentElement.dataset.homeStartup;
  delete document.documentElement.dataset.studyStartup;
  const app = document.getElementById('app');
  const back = document.getElementById('nav-back');
  const viewKey = state.screen === 'subjectHome'
    ? `subjectHome:${state.currentSubject || ''}:${state.curriculumRoute?.placementId || ''}:${state.remoteCatalog?.view || 'home'}`
    : state.screen;
  const animateView = _lastRenderedScreen !== viewKey;
  _lastRenderedScreen = viewKey;
  const studyLayout = window.MoraDesktopShell?.studyMenu?.(state.screen);
  _appHadViewEnter = Boolean(app?.classList?.contains('app-view-enter'));
  if (app && animateView) app.classList.remove('app-view-enter');
  if (state.screen === 'landing' || youScreen || state.screen === 'dashboard' || state.screen === 'enrollmentCatalog') {
    back.innerHTML = '';
  } else if (state.screen === 'curriculumModules') {
    back.innerHTML = renderNavBackIconButton('Back to Semesters', 'onclick="backToCurriculumSemesters()"');
  } else if (['history','stats','profile','analytics','weakAreas','achievements','leaderboards','questionDirectory','admin','categorySubjects'].includes(state.screen)) {
    back.innerHTML = renderNavBackIconButton('Back to Home', 'onclick="state.screen=\'landing\';renderApp()"');
  } else if (state.screen === 'subjectHome') {
    const remoteParent={unitwise:'home',papers:'home',units:'unitwise',targets:'unitwise',targetNormal:'targets',targetHard:'targets'}[state.remoteCatalog?.view];
    back.innerHTML = isRemoteModule()&&remoteParent
      ? renderNavBackIconButton('Back', `data-remote-view="${remoteParent}"`) : state.curriculumRoute
      ? state.catalogModuleOrigin
        ? renderNavBackIconButton('Back to Browse Modules', 'onclick="backToEnrollmentCatalog()"')
        : renderNavBackIconButton('Back to Modules', 'onclick="backToCurriculumModules()"')
      : renderNavBackIconButton('Back to Home', 'onclick="state.screen=\'landing\';renderApp()"');
  } else if (state.screen === 'viewAll') {
    back.innerHTML = renderNavBackIconButton('Back', 'onclick="exitViewAllBrowseState()"');
  } else if (state.screen === 'home' || state.screen === 'targetHome' || state.screen === 'paperHome') {
    const fromCategory = (state.screen === 'home' && state.categoryEntry === 'pastpaper')
      || (state.screen === 'paperHome' && state.categoryEntry === 'pastpaper')
      || (state.screen === 'targetHome' && state.categoryEntry === 'target');
    const backTarget = fromCategory ? 'categorySubjects' : 'subjectHome';
    back.innerHTML = renderNavBackIconButton('Back', `onclick="state.screen='${backTarget}';renderApp()"`);
  } else if (state.screen === 'examQuiz') {
    back.innerHTML = renderNavBackIconButton('Leave Exam', 'onclick="confirmLeaveActiveQuiz()"');
  } else if (state.screen === 'quiz' || state.screen === 'results' || state.screen === 'allDone') {
    const dest = state.v2ReturnScreen==='history'?'history':getQuizModeSetupScreen();
    back.innerHTML = renderNavBackIconButton('Back', `onclick="requestLeaveActiveQuizToScreen('${dest}')"`);
  }

  if (app && needsBundledSubjectData(state.screen,state.v2Attempt) &&
      !isSubjectLoaded(state.currentSubject)) {
    if (getSubjectLoadError(state.currentSubject)) {
      window.MoraStudyUI?.unmount?.(app);
      app.innerHTML = renderSubjectLoading();
    }
    else showStudyMenuLoading(app, studyLayout || 'topic', 'Loading questions…');
    if (getSubjectLoadError(state.currentSubject)) return;
    ensureSubjectData(state.currentSubject)
      .then(() => {
        if (screenNeedsSubjectData(state.screen)) renderApp();
      })
      .catch(() => {
        if (screenNeedsSubjectData(state.screen)) renderApp();
      });
    return;
  }

  if (studyLayout === 'topic') {
    if (state.screen === 'categorySubjects') {
      state.screen = 'dashboard';
      return renderApp();
    }
    if (state.screen === 'subjectHome' && !hasBundledSubjectQuestions(state.currentSubject) && !isSyntheticDevSubject(state.currentSubject)) {
      const hydrated = hydrateSubjectHomePlacement({ triggerCatalog: true, syncUrl: true });
      if (hydrated === 'pending' || hydrated === 'hydrated' || hydrated === 'loading') {
        return showStudyMenuLoading(app, studyLayout);
      }
      if (hydrated === 'error' || hydrated === 'unavailable') {
        return commitStudyMenu(
          app,
          studyLayout,
          renderPageRecovery(
            SUBJECTS[state.currentSubject]?.label || 'Could not load module',
            'Published content could not load right now. Check your connection and try again.',
            'window.MoraCurriculum?.refresh?.()',
            'Retry'
          ),
          animateView
        );
      }
    }
    const remote = state.remoteCatalog;
    if (state.screen === 'subjectHome' && state.curriculumRoute?.placementId &&
        (remote?.placementId !== state.curriculumRoute.placementId || remote.status === 'loading' ||
          (['units','targetNormal','targetHard'].includes(remote.view) && remote.progressStatus === 'loading'))) {
      return showStudyMenuLoading(app, studyLayout);
    }
    return commitStudyMenu(app, studyLayout, renderSubjectHome(), animateView);
  }

  if (studyLayout === 'modules') {
    const mine = state.screen === 'dashboard';
    const services = [window.MoraEnrollments,window.MoraSemesterEnrollments];
    const refreshKey = `${_navigationEpoch}:${authGeneration}`;
    if (_moduleEnrollmentRefreshKey !== refreshKey) {
      _moduleEnrollmentRefreshKey = refreshKey;
      for (const service of services) {
        const status = service?.snapshot()?.status;
        if (status === 'idle' || (mine && status !== 'loading')) service?.refresh({ background: status === 'ready' });
      }
    }
    const catalog = window.MoraCurriculum?.getStatus();
    const alreadyMounted = Boolean(app?.querySelector?.('[data-mora-modules-pages-host]'));
    if (!alreadyMounted && (services.some(enrollmentReadPending) || (catalog?.loading && !['server','cache'].includes(catalog.source)))) {
      return showStudyMenuLoading(app, studyLayout);
    }
    const shouldAnimate = typeof animateView !== 'undefined' && animateView;
    const commit = html => commitStudyMenu(app, studyLayout, html, shouldAnimate);
    if (mine || state.screen === 'curriculumModules') {
      if (typeof isGuest === 'function' && isGuest()) {
        if (typeof mountModulesPages === 'function') {
          return mountModulesPages(app, 'browse', undefined, shouldAnimate);
        }
        return commit(renderEnrollmentCatalog());
      }
      if (typeof mountModulesPages === 'function') {
        return mountModulesPages(app, 'modules', undefined, shouldAnimate);
      }
      return renderAsyncPage(renderDashboard(), commit);
    }
    if (typeof mountModulesPages === 'function') {
      return mountModulesPages(app, 'browse', undefined, shouldAnimate);
    }
    return commit(renderEnrollmentCatalog());
  }

  unmountModulesPages(app);
  if (home) {
    preloadModulesPagesBundle();
    preloadResultsBundle();
    const html = renderLanding();
    if (window.MoraDesktopHome?.mount) window.MoraDesktopHome.mount(app, html);
    else { window.MoraStudyUI?.unmount?.(app); app.innerHTML = html; }
    window.MoraYou?.promptIntake();
  }
  else if (state.screen === 'curriculumModules') { window.MoraStudyUI?.unmount?.(app); app.innerHTML = renderCurriculumModules(); }
  else if (state.screen === 'quiz') {
    if (!mountUnifiedQuestionPlayer(app)) {
      window.MoraStudyUI?.unmount?.(app);
      app.innerHTML = state.v2Attempt ? renderV2Quiz() : renderQuiz();
    }
  }
  else if (state.screen === 'results') {
    if (!mountUnifiedResults(app)) {
      window.MoraStudyUI?.unmount?.(app);
      app.innerHTML = state.v2Attempt ? renderV2Results() : renderResults();
    }
  }
  else if (state.screen === 'allDone') {
    if (!mountUnifiedResults(app)) {
      window.MoraStudyUI?.unmount?.(app);
      app.innerHTML = renderAllDone();
    }
  }
  else if (youScreen) {
    window.MoraStudyUI?.unmount?.(app);
    if (!window.MoraYou?.mount(app, state.screen)) {
      const heading = state.screen === 'profile' ? 'Settings could not load' : 'You could not load';
      app.innerHTML = renderPageRecovery(heading, 'Check your connection and reload this page.', 'location.reload()', 'Reload page');
    }
  }
  else if (state.screen === 'questionDirectory') {
    showStudyMenuLoading(app, 'directory', 'Loading question directory…');
    renderAsyncPage(renderQuestionDirectoryPage(), html => {
      window.MoraStudyUI?.unmount?.(app);
      app.innerHTML = html;
      applyScrollReveal();
      hydrateBlockRenderSurface('hydrateDirectory', app);
      setTimeout(renderMath, 60);
    });
  }
  else if (state.screen === 'admin') {
    showStudyMenuLoading(app, 'admin', 'Loading admin data…');
    renderAsyncPage(renderAdminPage(), html => { window.MoraStudyUI?.unmount?.(app); app.innerHTML = html; window.MoraAdminTabs.mount(); applyScrollReveal(); });
  }
  else if (state.screen === 'examQuiz') {
    if (!mountUnifiedQuestionPlayer(app)) {
      window.MoraStudyUI?.unmount?.(app);
      app.innerHTML = state.v2Attempt ? renderV2Quiz() : renderExamQuiz();
    }
  }
  else if (state.screen === 'quizLoading') {
    if (state._loadingExamMode || state._loadingPracticeOverlay) {
      window.MoraStudyUI?.unmount?.(app);
      app.replaceChildren();
    } else if (!window.MoraCelebrationController?.mountLoadingInto?.(app, currentQuizLoadingCopy())) {
      showStudyMenuLoading(app, 'topic', 'Loading verified questions…');
    }
  }
  else if (state.screen === 'viewAll') { window.MoraStudyUI?.unmount?.(app); app.innerHTML = renderViewAll(); }
  app.querySelectorAll(':scope > [data-curriculum-status-notice], :scope > .study-home-notice').forEach(el => el.remove());
  if (['landing','curriculumModules'].includes(state.screen) && document.body?.dataset?.guestLanding !== 'true') {
    const catalogStatus = window.MoraCurriculum?.getStatus();
    if (catalogStatus?.error) {
      const notice=document.createElement('div');
      notice.className='mora-fallback';
      notice.dataset.curriculumStatusNotice='';
      notice.dataset.tone=window.navigator?.onLine===false?'offline':'unavailable';
      const icon=document.createElement('span');
      icon.className='mora-status-icon';
      icon.setAttribute('aria-hidden','true');
      const copy=document.createElement('span');
      copy.className='mora-status-copy';
      copy.setAttribute('role','status');
      const title=document.createElement('strong');
      title.textContent=catalogStatus.error;
      copy.appendChild(title);
      const retry=document.createElement('button');
      retry.type='button';
      retry.textContent='Retry curriculum';
      retry.addEventListener('click',()=>window.MoraCurriculum.refresh());
      notice.append(icon,copy,retry);
      app.prepend(notice);
    }
    if (state.screen==='landing' && state.curriculumError && !app.querySelector('.study-home-notice')) {
      const notice=document.createElement('div');
      notice.className='mora-fallback study-home-notice';
      notice.dataset.tone='unavailable';
      const icon=document.createElement('span');
      icon.className='mora-status-icon';
      icon.setAttribute('aria-hidden','true');
      const copy=document.createElement('span');
      copy.className='mora-status-copy';
      copy.setAttribute('role','alert');
      copy.textContent=state.curriculumError;
      notice.append(icon,copy);
      app.prepend(notice);
    }
  }
  finishAppRender(app, animateView);
}

function finishAppRender(app, animateView) {
  window.MoraDesktopUI?.mountModulePath?.(app);
  flushHomePractice();
  if (state.v2Attempt && (state.screen === 'quiz' || state.screen === 'examQuiz')) {
    if (state.screen === 'examQuiz' && document.querySelector('#app [data-react-player="v2-exam"]')) {
      hydrateV2ExamPage();
    } else {
      hydrateV2Question();
    }
  }
  if (state.v2Attempt && state.screen === 'results' && state.showReview) hydrateV2Review();
  let blockRenderHydration = null;
  if (state.screen === 'quiz' && window.MoraQuestionRenderBridge?.hydrateActiveQuestion) {
    blockRenderHydration = window.MoraQuestionRenderBridge.hydrateActiveQuestion(app);
  } else if (state.screen === 'viewAll' && window.MoraQuestionRenderBridge?.hydrateViewAll) {
    blockRenderHydration = window.MoraQuestionRenderBridge.hydrateViewAll(app);
  } else if (state.screen === 'results' && window.MoraQuestionRenderBridge?.hydrateResultReview) {
    blockRenderHydration = window.MoraQuestionRenderBridge.hydrateResultReview(app);
  } else if (state.screen === 'questionDirectory' && window.MoraQuestionRenderBridge?.hydrateDirectory) {
    blockRenderHydration = window.MoraQuestionRenderBridge.hydrateDirectory(app);
  } else if (state.screen === 'examQuiz' && window.MoraQuestionRenderBridge?.hydrateExam) {
    blockRenderHydration = window.MoraQuestionRenderBridge.hydrateExam(app);
  }
  // Re-apply body overflow setting after any render (survives innerHTML swap since zoom is on #app)
  if (typeof window._applyAppZoom === 'function' && typeof window._getAppScaler === 'function') {
    if (!window._getAppScaler()) window._applyAppZoom();
  }
  const isSkeletonNow = Boolean(app?.firstElementChild?.matches?.('[data-study-loading],[data-home-loading]'));
  const isGuestLanding = document.body?.dataset?.guestLanding === 'true';
  const hadViewEnter = _appHadViewEnter;
  _appHadViewEnter = false;
  if (animateView && app && !isSkeletonNow && !isGuestLanding) {
    if (!app.dataset.viewAnimBound) {
      app.dataset.viewAnimBound = '1';
      app.addEventListener('animationend', e => {
        if (e.target === app) app.classList.remove('app-view-enter');
      });
    }
    if (!hadViewEnter) {
      app.classList.add('app-view-enter');
    } else if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(() => {
        if (!app.isConnected || app.firstElementChild?.matches?.('[data-study-loading],[data-home-loading]')) return;
        app.classList.add('app-view-enter');
      });
    } else {
      app.classList.add('app-view-enter');
    }
  }
  window.MoraDesktopShell?.mountSessionControls();
  window.MoraDesktopUI?.mountPageBack(state.screen);
  window.MoraDesktopUI?.mountStudySurface();
  applyScrollReveal();
  // Schedule bounded worker math. V2 blocks format
  // themselves during hydration; a second whole-app scan only makes them jump.
  if (state.screen === 'quiz' && !state.v2Attempt) renderMath();
  else if (!(state.v2Attempt && ['quiz','examQuiz'].includes(state.screen))) setTimeout(renderMath, 120);
  settleBlockRenderHydration(blockRenderHydration);
  if (state.screen === 'landing') setTimeout(maybeShowAppTutorial, 450);
}

function appScrollToElement(id, duration = 620) {
  const target = document.getElementById(id);
  if (!target) return;
  const startY = window.scrollY || document.documentElement.scrollTop || 0;
  const nav = document.querySelector('.nav-bar');
  const navH = nav ? nav.getBoundingClientRect().height : 0;
  const targetY = Math.max(0, target.getBoundingClientRect().top + startY - navH - 16);
  const distance = targetY - startY;

  if (Math.abs(distance) < 4) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.scrollTo(0, targetY);
    return;
  }

  const start = performance.now();
  const ease = t => 1 - Math.pow(1 - t, 3);
  function step(now) {
    const progress = Math.min(1, (now - start) / duration);
    window.scrollTo(0, startY + distance * ease(progress));
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

window.appScrollToElement = appScrollToElement;

function initCompactNavOnScroll() {
  const nav = document.querySelector('.nav-bar');
  if (!nav || nav.dataset.compactScrollReady === '1') return;
  nav.dataset.compactScrollReady = '1';
  let scheduled = false;
  let lastCompact = false;
  const update = () => {
    scheduled = false;
    const y = window.scrollY || document.documentElement.scrollTop || 0;
    const compact = lastCompact ? y > 38 : y > 96;
    if (compact === lastCompact) return;
    lastCompact = compact;
    nav.classList.toggle('nav-compact', compact);
    document.body.classList.toggle('nav-is-compact', compact);
  };
  const requestUpdate = () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(update);
  };
  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate, { passive: true });
  update();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCompactNavOnScroll, { once: true });
} else {
  initCompactNavOnScroll();
}

function enterSubject(subjectKey) {
  return enterSubjectMode(subjectKey, 'subjectHome');
}

function enterSubjectMode(subjectKey, destination = 'subjectHome', options = {}) {
  window.MoraCurriculum?.applyPending();
  if (window.MoraCurriculum?.isModuleAvailable(subjectKey) === false && !isSyntheticDevSubject(subjectKey)) {
    state.curriculumError = 'This module is archived or its content is unavailable.';
    state.currentSubject = subjectKey;
    state.screen = 'subjectHome';
    renderApp();
    return;
  }
  const hasBundled = typeof hasBundledSubjectQuestions === 'function' ? hasBundledSubjectQuestions(subjectKey) : true;
  const resolvedRemoteRoute = options.curriculumRoute?.placementId
    ? options.curriculumRoute
    : (!hasBundled && SUBJECTS[subjectKey]
      ? (() => {
          const semId = SUBJECTS[subjectKey].semesterId || 'sem1';
          const placed = window.MoraCurriculum?.getPlacement?.(semId, null, null, subjectKey);
          return placed?.placementId
            ? { semesterId: semId, departmentId: '', streamId: '', moduleKey: subjectKey, dataKey: subjectKey, placementId: placed.placementId }
            : null;
        })()
      : null);
  if (resolvedRemoteRoute?.placementId && !hasBundled && !isSyntheticDevSubject(subjectKey)) {
    state.currentSubject = subjectKey;
    state.curriculumRoute = resolvedRemoteRoute;
    state.remoteCatalog = null;
    state.screen = 'subjectHome';
    state.curriculumError = '';
    renderApp();
    loadRemoteCatalog();
    options.afterEntry?.(subjectKey);
    return;
  }
  // Capture the navigation generation after the placement chosen by the caller
  // has been recorded. The current route owns the shell while the menu loads.
  renderApp();
  const entryEpoch = ++_subjectEntryEpoch, navigationEpoch = _navigationEpoch, generation = authGeneration;
  const entryIsCurrent = () => entryEpoch === _subjectEntryEpoch && navigationEpoch === _navigationEpoch && generation === authGeneration;
  const finish = () => {
    if (!entryIsCurrent()) return;
    _pendingStudyEntry = null;
    if (!SUBJECTS[subjectKey] || subjectTotalCount(subjectKey) === 0) {
      state.curriculumError = 'This module has no available questions yet.';
      renderApp();
      return;
    }
    state.currentSubject = subjectKey;
    state.curriculumRoute = options.curriculumRoute || null;
    state.remoteCatalog = null;
    state.topics = Object.keys(SUBJECTS[subjectKey].units).map(Number);
    state.categoryEntry = destination === 'pastpaper' || destination === 'target' ? destination : '';
    if (destination === 'pastpaper') {
      state.appMode = 'fullpaper';
      state.topics = [];
    } else if (destination === 'target') {
      state.appMode = 'target';
      state.targetHardOnly = false;
    }
    state.screen = 'subjectHome';
    state.curriculumError = '';
    renderApp();
    if(state.screen==='subjectHome'&&state.curriculumRoute?.placementId)loadRemoteCatalog();
    options.afterEntry?.(subjectKey);
  };
  if (isSyntheticDevSubject(subjectKey)) {
    answerHistory = {};
    finish();
    return;
  }
  _pendingStudyEntry = entryIsCurrent;
  const loadData = ensureSubjectData(subjectKey).catch(() => null);
  const loadHistory = dbLoadAnswerHistory(subjectKey)
    .then(h => { if (entryIsCurrent()) answerHistory = h; })
    .catch(() => { if (entryIsCurrent()) answerHistory = {}; });
  if (typeof dbLoadFlags === 'function')       dbLoadFlags(subjectKey).catch(() => {});
  if (typeof dbLoadPerformance === 'function') dbLoadPerformance(subjectKey).catch(() => {});
  Promise.allSettled([loadData, loadHistory]).finally(finish);
}

window.enterSubject = enterSubject;
window.enterSubjectMode = enterSubjectMode;

function openCategorySubjectPicker(mode) {
  state.categoryMode = mode === 'target' ? 'target' : 'pastpaper';
  state.categoryEntry = '';
  state.screen = 'dashboard';
  renderApp();
}

function selectCategorySubject(subjectKey) {
  enterSubjectMode(subjectKey, state.categoryMode === 'target' ? 'target' : 'pastpaper');
}

window.openCategorySubjectPicker = openCategorySubjectPicker;
window.selectCategorySubject = selectCategorySubject;

function curriculumHelpersReady() {
  return typeof getSemesters === 'function'
    && typeof getDepartments === 'function'
    && typeof getModules === 'function'
    && typeof isArchived === 'function'
    && typeof resolveModuleSelection === 'function';
}

function activeCurriculumSemesters() {
  if (!curriculumHelpersReady()) return [];
  return getSemesters().filter(semester => semester && !isArchived(semester.id));
}

function ensureCurriculumHomeSelection() {
  const semesters = activeCurriculumSemesters();
  const selectedSemesterExists = semesters.some(semester => semester.id === state.curriculumSemester);
  if (!selectedSemesterExists) {
    state.curriculumSemester = (semesters[0] || {}).id || '';
  }

  const departments = state.curriculumSemester ? getDepartments(state.curriculumSemester) : null;
  if (departments === null) {
    state.curriculumDepartment = '';
  } else if (Array.isArray(departments)) {
    const selectedDepartmentExists = departments.some(department => department.id === state.curriculumDepartment);
    if (!selectedDepartmentExists) {
      state.curriculumDepartment = (departments[0] || {}).id || '';
    }
  }

  const streams = typeof getStreams==='function' ? getStreams(state.curriculumSemester,state.curriculumDepartment) : [];
  if(!streams.some(s=>s.id===state.curriculumStream))state.curriculumStream='';
  return {
    semesters,
    streams,
    streamId: state.curriculumStream,
    semesterId: state.curriculumSemester,
    departmentId: state.curriculumDepartment,
    departments
  };
}

function writeCurriculumRootState(replace = false) {
  if (!_routerReady || !canUseAppHistory() || !history.pushState) return;
  const method = replace ? 'replaceState' : 'pushState';
  history[method](routePayloadForState(), '', '/');
  _lastRoutePath = '/';
}

function pushCurriculumHomeState() {
  writeCurriculumRootState(false);
}

function selectCurriculumSemester(semesterId) {
  if (!curriculumHelpersReady()) return;
  const semester = getSemesters().find(item => item && item.id === semesterId);
  if (!semester || isArchived(semesterId)) return;
  state.curriculumSemester = semesterId;
  state.curriculumDepartment = '';
  const joined=window.MoraSemesterEnrollments?.snapshot().records.find(r=>r.semester_id===semesterId);
  if(joined){state.curriculumDepartment=joined.department_id||'';state.curriculumStream=joined.stream_id||'';}
  state.curriculumError = '';
  state.curriculumRoute = null;
  state.screen = 'curriculumModules';
  pushCurriculumHomeState();
  renderApp();
}

function selectCurriculumDepartment(departmentId) {
  state.curriculumStream = '';
  if (!curriculumHelpersReady()) return;
  const departments = getDepartments(state.curriculumSemester);
  if (!Array.isArray(departments) || !departments.some(department => department.id === departmentId)) return;
  state.curriculumDepartment = departmentId;
  state.curriculumError = '';
  state.curriculumRoute = null;
  state.screen = 'curriculumModules';
  pushCurriculumHomeState();
  renderApp();
}

function backToCurriculumSemesters() {
  state.curriculumError = '';
  state.curriculumRoute = null;
  state.screen = 'landing';
  writeCurriculumRootState(true);
  renderApp();
}

function backToCurriculumModules() {
  if (state.curriculumRoute) {
    state.curriculumSemester = state.curriculumRoute.semesterId || state.curriculumSemester;
    state.curriculumDepartment = state.curriculumRoute.departmentId || '';
    state.curriculumStream = state.curriculumRoute.streamId || '';
  }
  state.curriculumError = '';
  state.curriculumRoute = null;
  state.screen = 'dashboard';
  writeCurriculumRootState(true);
  renderApp();
}

function openCurriculumModule(semesterId, departmentId, moduleKey, streamId, afterEntry) {
  if (!curriculumHelpersReady()) {
    state.curriculumError = 'Curriculum registry helpers or module adapter unavailable.';
    renderApp();
    return;
  }
  const selectedDepartment = departmentId || null;
  const resolved = resolveModuleSelection({ semesterId, departmentId: selectedDepartment, streamId, moduleKey });
  if (!resolved) {
    state.curriculumError = resolveModuleSelection.lastError || 'Curriculum module selection was refused.';
    console.warn('[Mora Quiz] Curriculum navigation refused module selection:', state.curriculumError);
    renderApp();
    return;
  }

  const curriculumRoute = {
    semesterId,
    departmentId: selectedDepartment || '',
    streamId: streamId || '',
    moduleKey,
    dataKey: resolved.dataKey,
    placementId: resolved.placementId
  };
  state.catalogModuleOrigin = state.screen === 'enrollmentCatalog';
  const path = curriculumPathForSelection(semesterId, selectedDepartment, moduleKey, streamId);
  state.curriculumSemester = semesterId;
  state.curriculumDepartment = selectedDepartment || '';
  state.curriculumStream = streamId || '';
  state.curriculumError = '';
  state.curriculumRoute = curriculumRoute;

  if (path && _routerReady && canUseAppHistory() && history.pushState) {
    const payload = {
      ...routePayloadForState(),
      screen: 'subjectHome',
      subject: resolved.dataKey,
      curriculumRoute
    };
    history.pushState(payload, '', path);
    _lastRoutePath = path;
  }

  const hasBundledTarget = typeof hasBundledSubjectQuestions === 'function' ? hasBundledSubjectQuestions(resolved.dataKey) : !!SUBJECTS[resolved.dataKey];
  if ((resolved.remoteCandidate || resolved.placementId) && !hasBundledTarget) {
    state.currentSubject=resolved.dataKey;
    state.screen='subjectHome';
    state.remoteCatalog=null;
    renderApp();
    loadRemoteCatalog();
    afterEntry?.(resolved.dataKey);
  } else enterSubjectMode(resolved.dataKey, 'subjectHome', { curriculumRoute, afterEntry });
}

window.selectCurriculumSemester = selectCurriculumSemester;
window.selectCurriculumDepartment = selectCurriculumDepartment;
window.openCurriculumModule = openCurriculumModule;
window.backToCurriculumSemesters = backToCurriculumSemesters;
window.backToCurriculumModules = backToCurriculumModules;
function backToEnrollmentCatalog() {
  state.curriculumRoute = null;
  state.screen = 'enrollmentCatalog';
  state.catalogModuleOrigin = false;
  renderApp();
}
window.backToEnrollmentCatalog = backToEnrollmentCatalog;

document.addEventListener('click', event => {
  const remoteView=event.target.closest?.('[data-remote-view]');
  if(remoteView){
    event.preventDefault();
    const view=remoteView.getAttribute('data-remote-view');
    if(!['home','unitwise','papers','units','targets','targetNormal','targetHard'].includes(view)||!state.remoteCatalog)return;
    state.remoteCatalog.view=view;
    if(['units','targetNormal','targetHard'].includes(view)){
      const units=remoteMenuUnits().filter(u=>u.questionCount).map(u=>u.unitKey);
      const unit=Number(remoteView.getAttribute('data-path-unit'));
      state.remoteCatalog.selectedUnitIds=units.includes(unit)?[unit]:units;
      state.remoteCatalog.practiceMode='standard';state.remoteCatalog.practiceCount=20;
      loadRemotePracticeProgress();
    }
    renderApp();return;
  }
  const unitSelect=event.target.closest?.('[data-remote-unit-select]');
  if(unitSelect){
    const catalog=state.remoteCatalog,key=Number(unitSelect.getAttribute('data-remote-unit-select'));
    if(!remoteMenuUnits().some(u=>u.unitKey===key&&u.questionCount))return;
    const prior=catalog.selectedUnitIds||[];
    catalog.selectedUnitIds=prior.includes(key)?prior.filter(id=>id!==key):[...prior,key];
    renderApp();return;
  }
  if(event.target.closest?.('[data-remote-units-all],[data-remote-units-none]')){
    state.remoteCatalog.selectedUnitIds=event.target.closest('[data-remote-units-all]')?
      remoteMenuUnits().filter(u=>u.questionCount).map(u=>u.unitKey):[];renderApp();return;
  }
  const practiceMode=event.target.closest?.('[data-remote-practice-mode]');
  if(practiceMode){
    const mode=practiceMode.getAttribute('data-remote-practice-mode');
    if(!['standard','weak','smart'].includes(mode)||(!remotePracticeState().ready&&mode!=='standard'))return;
    if(mode==='smart'&&(!window.MoraSmart||window.MoraSmart.snapshot(state.currentSubject).status!=='ready')){alert('Smart practice is currently unavailable. Please retry.');return;}
    state.remoteCatalog.practiceMode=mode;renderApp();return;
  }
  const countButton=event.target.closest?.('[data-remote-count]');
  if(countButton){state.remoteCatalog.practiceCount=Number(countButton.getAttribute('data-remote-count'));renderApp();return;}
  if(event.target.closest?.('[data-remote-progress-retry]')){loadRemotePracticeProgress();return;}
  if(event.target.closest?.('[data-remote-flagged-start]')){
    event.preventDefault();startRemoteFlagged();return;
  }
  const browse=event.target.closest?.('[data-remote-browse-unit]');
  if(browse){browseRemoteUnit(Number(browse.getAttribute('data-remote-browse-unit')));return;}
  const saveUnit=event.target.closest?.('[data-remote-save-unit]');
  if(saveUnit){
    const group=remoteMenuUnits().find(u=>u.unitKey===Number(saveUnit.getAttribute('data-remote-save-unit')));
    if(group)saveRemoteUnitSources(group);
    return;
  }
  const unitStart=event.target.closest?.('[data-remote-unit-start]');
  if(unitStart||event.target.closest?.('[data-remote-units-start]')){
    event.preventDefault();
    const p=remotePracticeState();if(!p.eligible||(!p.ready&&(p.mode!=='standard'||state.remoteCatalog.progressStatus==='loading')))return;
    requestRemoteStart(p.rows,unitStart?[Number(unitStart.getAttribute('data-remote-unit-start'))]:state.remoteCatalog?.selectedUnitIds||[]);
    return;
  }
  const retryRemote=event.target.closest?.('[data-remote-retry]');
  if(retryRemote){event.preventDefault();loadRemoteCatalog(true);return;}
  const remoteDownload=event.target.closest?.('[data-remote-download]');
  if(remoteDownload){
    event.preventDefault();
    downloadRemoteEntry(remoteDownload.getAttribute('data-remote-download'),
      remoteDownload.getAttribute('data-remote-bucket'));
    return;
  }
  const remoteUnsave=event.target.closest?.('[data-remote-unsave]');
  if(remoteUnsave){
    event.preventDefault();
    confirmRemoveRemoteEntry(remoteUnsave.getAttribute('data-remote-unsave'),
      remoteUnsave.getAttribute('data-remote-bucket'));
    return;
  }
  const remoteEntry=event.target.closest?.('[data-remote-entry]');
  if(remoteEntry){
    event.preventDefault();
    const entryId=remoteEntry.getAttribute('data-remote-entry');
    const bucket=remoteEntry.getAttribute('data-remote-bucket');
    const entry=state.remoteCatalog?.entries.find(item=>item.id===entryId&&item.bucket===bucket);
    if(!entry)return;
    requestRemoteStart(entry,null,remoteEntry.hasAttribute('data-remote-saved'));
    return;
  }
  const remoteSelect=event.target.closest?.('[data-remote-select]');
  if(remoteSelect){
    const catalog=state.remoteCatalog,id=remoteSelect.getAttribute('data-remote-select');
    if(!catalog?.entries.some(item=>item.id===id&&item.bucket==='pastUnit'))return;
    catalog.selectedUnitIds ||= [];
    catalog.selectedUnitIds=catalog.selectedUnitIds.filter(value=>value!==id);
    if(remoteSelect.checked)catalog.selectedUnitIds.push(id);
    renderApp();return;
  }
  if(event.target.closest?.('[data-remote-start-selected]')){
    const catalog=state.remoteCatalog;
    const selected=catalog?.selectedUnitIds?.map(id=>catalog.entries.find(item=>
      item.id===id&&item.bucket==='pastUnit'))||[];
    if(selected.length<2||selected.some(item=>!item))return;
    state.appMode='pastpaper';
    requestRemoteStart(selected);
    return;
  }
  const catalogFilter = event.target.closest?.('[data-enrollment-department],[data-enrollment-semester],[data-enrollment-stream]');
  if (catalogFilter && state.screen === 'enrollmentCatalog' && window.MoraEnrollmentCatalog && curriculumHelpersReady()) {
    const model=window.MoraEnrollmentCatalog.buildSemester({departmentId:state.enrollmentDepartment,
      semesterId:state.enrollmentSemester,streamId:state.enrollmentStream},
      {getSemesters,getDepartments,getStreams,getModules},window.MoraSemesterEnrollments?.snapshot());
    if(catalogFilter.disabled)return;
    if (catalogFilter.hasAttribute('data-enrollment-department')) {
      const id=catalogFilter.getAttribute('data-enrollment-department')||'';
      if (id && !model.departments.some(d=>d.id===id)) return;
      state.enrollmentDepartment=id;state.enrollmentStream='';
    } else if (catalogFilter.hasAttribute('data-enrollment-semester')) {
      const id=catalogFilter.getAttribute('data-enrollment-semester')||'';
      if (id && !model.semesters.some(s=>s.id===id)) return;
      const isCard=catalogFilter.classList.contains('modules-semester-toggle');
      state.enrollmentSemester=isCard&&id===state.enrollmentSemester?'':id;
      state.enrollmentDepartment='';state.enrollmentStream='';
      writeRouteForCurrentState(true);renderApp();
      if(isCard) [...document.querySelectorAll('.modules-semester-toggle[data-enrollment-semester]')]
        .find(button=>button.dataset.enrollmentSemester===id)?.focus({preventScroll:true});
      return;
    } else {
      const id=catalogFilter.getAttribute('data-enrollment-stream')||'';
      if (id && !model.streams.some(s=>s.id===id)) return;
      state.enrollmentStream=id;
    }
    writeRouteForCurrentState(true);renderApp();return;
  }
  const semesterRetry=event.target.closest?.('[data-semester-retry]');
  if(semesterRetry){event.preventDefault();window.MoraSemesterEnrollments?.refresh();return;}
  const enrollmentRetry=event.target.closest?.('[data-enrollment-retry]');
  if(enrollmentRetry&&['enrollmentCatalog','dashboard'].includes(state.screen)){
    event.preventDefault();window.MoraEnrollments?.refresh();return;
  }
  const semesterAdd=event.target.closest?.('[data-semester-add-modules]');
  if (state.screen==='enrollmentCatalog' && event.target.closest?.('[data-catalog-dashboard]') &&
      !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
    event.preventDefault();
    navigateDesktopPage('dashboard');
    return;
  }
  if (state.screen==='enrollmentCatalog' && event.target.closest?.('[data-catalog-sign-in]')) {
    showAuthModal('login');return;
  }
  if (state.screen==='enrollmentCatalog' && event.target.closest?.('[data-catalog-curriculum-retry]')) {
    window.MoraCurriculum?.refresh();return;
  }
  if(semesterAdd){event.preventDefault();state.enrollmentSemester=semesterAdd.getAttribute('data-semester-add-modules');state.enrollmentDepartment='';state.enrollmentStream='';state.screen='enrollmentCatalog';renderApp();return;}
  const semesterToggle=event.target.closest?.('[data-semester-toggle]');
  if(semesterToggle&&['enrollmentCatalog','dashboard'].includes(state.screen)){
    event.preventDefault();if(semesterToggle.disabled)return;
    if(!getUserId()){showAuthModal('login');return;}
    const id=semesterToggle.getAttribute('data-semester-toggle'),join=semesterToggle.getAttribute('data-semester-action')==='add';
    const model=window.MoraEnrollmentCatalog.buildSemester({semesterId:id,departmentId:state.enrollmentDepartment,streamId:state.enrollmentStream},
      {getSemesters,getDepartments,getStreams,getModules},window.MoraSemesterEnrollments?.snapshot());
    if(!model.semester||join&&(model.departments.length&&!model.departmentId))return;
    if(typeof toggleSemesterMembership==='function')toggleSemesterMembership(id,join);
    else window.MoraSemesterEnrollments?.set(id,join,model.departmentId,model.streamId);return;
  }
  const dashboardAction = event.target.closest?.('[data-dashboard-catalog],[data-dashboard-sign-in],[data-dashboard-enrollment-retry],[data-dashboard-curriculum-retry]');
  if (dashboardAction && state.screen === 'dashboard') {
    event.preventDefault();
    if (dashboardAction.hasAttribute('data-dashboard-catalog')) { state.screen='enrollmentCatalog';renderApp(); }
    else if (dashboardAction.hasAttribute('data-dashboard-sign-in')) showAuthModal('login');
    else if (dashboardAction.hasAttribute('data-dashboard-enrollment-retry')) {
      window.MoraEnrollments?.refresh();
      if (window.MoraSemesterEnrollments?.snapshot().status === 'error') window.MoraSemesterEnrollments.refresh();
    }
    else window.MoraCurriculum?.refresh();
    return;
  }
  const joinAndEnrollBtn = event.target.closest?.('[data-join-and-enroll]');
  if (joinAndEnrollBtn && state.screen === 'enrollmentCatalog' && window.MoraEnrollmentCatalog && curriculumHelpersReady()) {
    event.preventDefault();
    if (!getUserId()) { showAuthModal('login'); return; }
    if (joinAndEnrollBtn.disabled) return;
    const moduleId = joinAndEnrollBtn.getAttribute('data-join-and-enroll') || '';
    const semId = joinAndEnrollBtn.getAttribute('data-join-semester') || state.enrollmentSemester;
    const model = window.MoraEnrollmentCatalog.buildSemester({semesterId:semId,departmentId:state.enrollmentDepartment,streamId:state.enrollmentStream},
      {getSemesters,getDepartments,getStreams,getModules},window.MoraSemesterEnrollments?.snapshot());
    if (!model.semester || (model.departments.length && !model.departmentId)) return;
    joinAndEnrollBtn.disabled = true;
    joinAndEnrollBtn.textContent = 'Joining…';
    window.MoraSemesterEnrollments?.set(semId, true, model.departmentId, model.streamId).then(res => {
      if (res?.ok && moduleId && !window.MoraEnrollments?.snapshot().ids.includes(moduleId)) {
        window.MoraEnrollments?.set(moduleId, true);
      }
    });
    return;
  }
  const enrollmentButton = event.target.closest?.('[data-enrollment-toggle]');
  if (enrollmentButton && ['enrollmentCatalog','dashboard'].includes(state.screen) && window.MoraEnrollmentCatalog && curriculumHelpersReady()) {
    event.preventDefault();
    const moduleId=enrollmentButton.getAttribute('data-enrollment-toggle')||'';
    const model=window.MoraEnrollmentCatalog.buildSemester({departmentId:state.enrollmentDepartment,
      semesterId:state.enrollmentSemester,streamId:state.enrollmentStream},
      {getSemesters,getDepartments,getStreams,getModules},window.MoraSemesterEnrollments?.snapshot());
    const adding=enrollmentButton.getAttribute('data-enrollment-action')==='add';
    const semesterState=window.MoraSemesterEnrollments?.snapshot();
    if(adding&&(!model.modules.some(item=>item.module.key===moduleId)||(semesterState&&(!semesterState.ids.includes(model.semesterId)||semesterState.status!=='ready'))))return;
    if(!adding&&!window.MoraEnrollments?.snapshot().ids.includes(moduleId))return;
    if (!getUserId()) { showAuthModal('login'); return; }
    if (enrollmentButton.disabled) return;
    window.MoraEnrollments?.set(moduleId,adding);
    return;
  }
  const moduleCard = event.target.closest?.('[data-curriculum-module]');
  if (moduleCard) {
    event.preventDefault();
    if (moduleCard.classList.contains('lp-tile-empty') || moduleCard.getAttribute('aria-disabled') === 'true') return;
    openCurriculumModule(
      moduleCard.getAttribute('data-curriculum-semester') || '',
      moduleCard.getAttribute('data-curriculum-department') || '',
      moduleCard.getAttribute('data-curriculum-module') || '',
      moduleCard.getAttribute('data-curriculum-stream') || ''
    );
    return;
  }

  const semesterBtn = event.target.closest?.('[data-curriculum-semester]');
  const streamBtn=event.target.closest?.('[data-curriculum-stream]');
  if(streamBtn){
    const id=streamBtn.getAttribute('data-curriculum-stream')||'';
    if(!id||getStreams(state.curriculumSemester,state.curriculumDepartment).some(s=>s.id===id)){
      state.curriculumStream=id;state.curriculumRoute=null;pushCurriculumHomeState();renderApp();
    }
    return;
  }
  if (semesterBtn) {
    event.preventDefault();
    if (semesterBtn.hasAttribute('disabled') || semesterBtn.getAttribute('aria-disabled') === 'true') return;
    selectCurriculumSemester(semesterBtn.getAttribute('data-curriculum-semester') || '');
    return;
  }

  const departmentBtn = event.target.closest?.('[data-curriculum-department]');
  if (departmentBtn) {
    event.preventDefault();
    if (departmentBtn.hasAttribute('disabled') || departmentBtn.getAttribute('aria-disabled') === 'true') return;
    selectCurriculumDepartment(departmentBtn.getAttribute('data-curriculum-department') || '');
    return;
  }
});
document.addEventListener('change',event=>{
  if(!event.target.matches?.('[data-remote-count-custom]')||!state.remoteCatalog)return;
  const value=Number(event.target.value);
  state.remoteCatalog.practiceCount=Number.isSafeInteger(value)&&value>0?Math.min(5000,value):20;
  renderApp();
});

document.addEventListener('click', event => {
  const nav = event.target.closest?.('#devCurriculumNav');
  if (!nav) return;

  const semesterBtn = event.target.closest?.('[data-dev-curriculum-semester]');
  if (semesterBtn) {
    event.preventDefault();
    state.devCurriculumSemester = semesterBtn.getAttribute('data-dev-curriculum-semester') || '';
    state.devCurriculumDepartment = '';
    state.devCurriculumError = '';
    renderApp();
    return;
  }

  const departmentBtn = event.target.closest?.('[data-dev-curriculum-department]');
  if (departmentBtn) {
    event.preventDefault();
    state.devCurriculumDepartment = departmentBtn.getAttribute('data-dev-curriculum-department') || '';
    state.devCurriculumError = '';
    renderApp();
    return;
  }

  const moduleBtn = event.target.closest?.('[data-dev-curriculum-module]');
  if (moduleBtn) {
    event.preventDefault();
    const moduleKey = moduleBtn.getAttribute('data-dev-curriculum-module');
    const resolved = typeof resolveModuleSelection === 'function'
      ? resolveModuleSelection({
        semesterId: state.devCurriculumSemester,
        departmentId: state.devCurriculumDepartment || null,
        moduleKey
      })
      : null;
    if (!resolved) {
      const error = (typeof resolveModuleSelection === 'function' && resolveModuleSelection.lastError)
        ? resolveModuleSelection.lastError
        : 'Curriculum module adapter is unavailable.';
      state.devCurriculumError = error;
      console.warn('[Mora Quiz] DEV curriculum navigation refused module selection:', error);
      renderApp();
      return;
    }
    state.devCurriculumError = '';
    enterSubject(resolved.dataKey);
  }
});

document.addEventListener('click', event => {
  const tile = event.target.closest?.('[data-subject-key]');
  if (!tile || tile.classList.contains('lp-tile-empty')) return;
  const subjectKey = tile.getAttribute('data-subject-key');
  if (!subjectKey) return;
  event.preventDefault();
  enterSubject(subjectKey);
});

document.addEventListener('click', event => {
  const actionEl = event.target.closest?.('[data-nav-action]');
  if (!actionEl) return;
  const action = actionEl.getAttribute('data-nav-action');
  if (!action) return;
  event.preventDefault();

  if (action === 'pastpaperHome' || action === 'targetHome' || action === 'pastpaperUnits' || action === 'fullPapers') {
    state.categoryEntry = '';
    if (action === 'targetHome') {
      state.appMode = 'target';
      state.targetHardOnly = actionEl.hasAttribute('data-path-hard');
      state.topics = Object.keys(SUBJECTS[state.currentSubject].units).map(Number);
    } else if (action === 'pastpaperUnits') {
      state.appMode = 'pastpaper';
      const units = Object.keys(SUBJECTS[state.currentSubject].units).map(Number);
      const unit = Number(actionEl.getAttribute('data-path-unit'));
      state.topics = units.includes(unit) ? [unit] : units;
    } else if (action === 'fullPapers') {
      state.appMode = 'fullpaper';
      state.topics = [];
    }
    state.screen = 'subjectHome';
  } else if (action === 'questionDirectory') {
    enterQuestionDirectoryBrowseState();
  } else {
    return;
  }

  renderApp();
});

function renderUnitChipPicker({ units, sourcePool, selected, answeredIds, toggleFn, accent, emptyLabel = 'Coming soon' }) {
  const unitIds = Object.keys(units).map(Number).sort((a, b) => {
    const aQ = sourcePool.filter(q => q.unit === a).length;
    const bQ = sourcePool.filter(q => q.unit === b).length;
    if ((aQ === 0) !== (bQ === 0)) return (aQ === 0) - (bQ === 0);
    return a - b;
  });
  return `<div class="unit-chip-grid" style="--unit-accent:${accent};">
    ${unitIds.map(id => {
      const uQs = sourcePool.filter(q => q.unit === id);
      const done = uQs.filter(q => answeredIds.includes(q.id)).length;
      const isEmpty = uQs.length === 0;
      const isSelected = selected.includes(id);
      return `<button type="button"
        class="unit-chip ${isSelected ? 'selected' : ''} ${isEmpty ? 'disabled' : ''}"
        ${isEmpty ? 'disabled' : `onclick="${toggleFn}(${id})"`}
        title="Unit ${String(id).padStart(2, '0')} · ${escapeHTML(units[id])}">
        <span class="unit-chip-code">Unit ${String(id).padStart(2, '0')}</span>
        <span class="unit-chip-title">${escapeHTML(units[id])}</span>
        <span class="unit-chip-meta">${isEmpty ? escapeHTML(emptyLabel) : `${done}/${uQs.length} answered`}</span>
      </button>`;
    }).join('')}
  </div>`;
}

function renderTargetHome() {
  return renderSubjectHome();
}


function buildReviewText() {
  const pct = Math.round((state.score/state.questions.length)*100) || 0;
  const mode = getQuizModeMeta().label;
  const timeStr = state.countdownLimit > 0 && state.countdownRemaining === 0
    ? "Time\'s up!" : formatTime(state.timerSeconds);
  let lines = [
    `${subj().label} Quiz — ${mode}`,
    `Score: ${state.score}/${state.questions.length} (${pct}%)   Time: ${timeStr}`,
    `Date: ${new Date().toLocaleDateString()}`,
    '─'.repeat(48)
  ];
  state.results.forEach((r, i) => {
    const q = r.question;
    lines.push(`\nQ${i+1}. ${q.text.replace(/\n/g,' ')}`);
    lines.push(`   Your answer: ${(q.opts[r.selected] ?? 'Skipped')}  ${r.correct ? '✓' : '✗'}`);
    if (!r.correct) lines.push(`   Correct:     ${q.opts[q.ans]}`);
    lines.push(`   Explanation: ${q.exp}`);
  });
  return lines.join('\n');
}

function buildReviewHTML() {
  const pct = Math.round((state.score/state.questions.length)*100) || 0;
  const grade = getGrade(pct);
  const mode = getQuizModeMeta().label;
  const timeStr = state.countdownLimit > 0 && state.countdownRemaining === 0
    ? "Time's up!" : formatTime(state.timerSeconds);
  const wrong = state.results.filter(r => !r.correct).length;
  const C = (tag, attrs, inner) => '<' + tag + (attrs ? ' ' + attrs : '') + '>' + inner + '</' + tag + '>';
  const statCard = (val, lbl, color) =>
    C('div','style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:0.8rem 1.2rem;text-align:center;"',
      C('div','style="font-size:1.6rem;font-weight:700;color:' + color + ';"', val) +
      C('div','style="font-size:0.78rem;color:#8b90a8;"', lbl));
  const rows = state.results.map((r, i) => {
    const q = r.question;
    const bg = r.correct ? '#0d2b1a' : '#2b0d0d';
    const bdr = r.correct ? '#1a5c35' : '#5c1a1a';
    const icon = r.correct ? '&#10003;' : '&#10007;';
    const iconColor = r.correct ? '#4ade80' : '#f87171';
    const qText = q.text.split('<').join('&lt;').split('\n').join('<br>');
    const wrongLine = !r.correct
      ? C('div','style="font-size:0.85rem;color:#aaa;"','Correct: ' + C('strong','style="color:#4ade80;"', q.opts[q.ans]))
      : '';
    return C('div','style="background:' + bg + ';border:1px solid ' + bdr + ';border-radius:10px;padding:1rem;margin-bottom:10px;"',
      C('div','style="font-weight:600;margin-bottom:6px;font-size:0.93rem;"',
        icon + ' ' + C('span','style="color:' + iconColor + ';"', icon) + ' Q' + (i+1) + '. ' + qText) +
      C('div','style="font-size:0.85rem;color:#aaa;"','Your answer: ' + C('strong','style="color:' + iconColor + ';"', (q.opts[r.selected] ?? 'Skipped'))) +
      wrongLine +
      C('div','style="font-size:0.82rem;color:#888;margin-top:6px;border-top:1px solid #333;padding-top:6px;"', q.exp)
    );
  }).join('');
  const css = 'body{font-family:system-ui,sans-serif;background:#0f1117;color:#e8eaf4;max-width:760px;margin:0 auto;padding:2rem 1rem;}h1{font-size:1.6rem;margin-bottom:0.3rem;}p{color:#8b90a8;}';
  const statsRow = C('div','style="display:flex;gap:16px;margin:1.2rem 0;flex-wrap:wrap;"',
    statCard(pct + '%', 'Score', grade.color) +
    statCard(state.score, 'Correct', '#4ade80') +
    statCard(wrong, 'Incorrect', '#f87171') +
    statCard(timeStr, 'Time', '#8fa6f5'));
  const body = C('h1','','Quiz Review') +
    C('p','', mode + ' &nbsp;-&nbsp; ' + new Date().toLocaleDateString()) +
    statsRow +
    C('h2','style="font-size:1.1rem;margin:1.5rem 0 1rem;"','All Questions') +
    rows;
  return '<!DOCTYPE html>' +
    C('html','',
      C('head','', C('meta','charset="UTF-8"','') + C('title','','Quiz Review \u2014 ' + mode) + C('style','', css)) +
      C('body','', body));
}

function saveReviewAsHTML() {
  const html = buildReviewHTML();
  const blob = new Blob([html], {type:'text/html'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  const mode = getQuizModeMeta().isTarget ? 'target' : 'pastpaper';
  a.download = `quiz-review-${mode}-${new Date().toISOString().slice(0,10)}.html`;
  a.click();
  URL.revokeObjectURL(a.href);
}

function shareReview() {
  const text = buildReviewText();
  if (navigator.share) {
    navigator.share({ title: 'Quiz Review', text }).catch(()=>{});
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => {
      const btn = [...document.querySelectorAll('.results-btns button')].find(b => b.textContent.includes('Share'));
      if (btn) { const orig = btn.textContent; btn.textContent = '✓ Copied!'; setTimeout(()=>btn.textContent=orig, 2000); }
    }).catch(()=>alert('Could not copy to clipboard.'));
  } else {
    alert(text.slice(0, 300) + '\n\n[Open browser console and call buildReviewText() for full text]');
  }
}


// ── Timer Modal ──────────────────────────────────────────────────────────────
let _pendingStartMode = null;

const TIMER_PRESETS = [
  { mins: 5,  label: 'Quick' },
  { mins: 10, label: 'Standard' },
  { mins: 15, label: 'Relaxed' },
  { mins: 20, label: 'Thorough' },
  { mins: 30, label: 'Extended' },
  { mins: 45, label: 'Marathon' }
];

let _selectedTimerMins = null;

function appTutorialStorageKey() {
  let userPart = 'guest';
  try {
    if (typeof getUserId === 'function' && getUserId()) userPart = getUserId();
  } catch(e) {}
  return 'mora_quiz_app_tutorial_v2_seen_' + userPart;
}

const WELCOME_GUIDE_STEP_COUNT = 5;

function persistGuideMetaFlag(key) {
  try {
    if (typeof isGuest === 'function' && isGuest()) return;
    if (typeof authUser !== 'undefined' && authUser) {
      authUser.user_metadata = { ...(authUser.user_metadata || {}), [key]: true };
    }
    if (typeof _sb !== 'undefined' && _sb?.auth?.updateUser) {
      _sb.auth.updateUser({ data: { [key]: true } }).catch(() => {});
    }
  } catch(e) {}
}

function hasSeenAppTutorial() {
  try {
    if (typeof authUser !== 'undefined' && authUser?.user_metadata?.mora_app_tour_seen === true) return true;
    return localStorage.getItem(appTutorialStorageKey()) === '1';
  } catch(e) { return true; }
}

function markAppTutorialSeen() {
  try { localStorage.setItem(appTutorialStorageKey(), '1'); } catch(e) {}
  persistGuideMetaFlag('mora_app_tour_seen');
}

function existingAccountAppTourState() {
  try {
    if (typeof isGuest === 'function' && isGuest()) return 'guest';
    if (typeof answerHistory !== 'undefined' && answerHistory && Object.keys(answerHistory).length > 0) return 'existing';
    const modSnap = window.MoraEnrollments?.snapshot?.();
    const semSnap = window.MoraSemesterEnrollments?.snapshot?.();
    const modIds = Array.isArray(modSnap?.ids) ? modSnap.ids : [];
    const semIds = Array.isArray(semSnap?.ids) ? semSnap.ids : [];
    const semRecords = Array.isArray(semSnap?.records) ? semSnap.records : [];
    if (modIds.length > 0 || semIds.length > 0 || semRecords.length > 0) return 'existing';
    if (modSnap?.status === 'idle' && typeof window.MoraEnrollments?.refresh === 'function') {
      void window.MoraEnrollments.refresh();
    }
    if (semSnap?.status === 'idle' && typeof window.MoraSemesterEnrollments?.refresh === 'function') {
      void window.MoraSemesterEnrollments.refresh();
    }
    const modWaiting = modSnap && !['ready', 'error'].includes(modSnap.status);
    const semWaiting = semSnap && !['ready', 'error'].includes(semSnap.status);
    if (modWaiting || semWaiting) return 'loading';
    return 'new';
  } catch(e) { return 'new'; }
}

function containGuideFocus(host) {
  if (!host?.addEventListener || host.releaseFocus) return;
  const previous = document.activeElement;
  const background = [...document.body.children].filter(el=>el!==host && !el.inert);
  for (const el of background) el.inert = true;
  const root = host.shadowRoot || host;
  const visible = el=>el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden';
  function focusables() {
    const dialog = [...root.querySelectorAll('[role="dialog"]')].filter(visible).at(-1) || root;
    return [...dialog.querySelectorAll('a[href],button,input,select,textarea,[tabindex]')]
      .filter(el=>el.tabIndex>=0 && !el.disabled && !el.closest('[inert],[hidden]') && visible(el));
  }
  function ensureFocus() {
    const controls = focusables();
    if (!controls.includes(root.activeElement || document.activeElement)) controls[0]?.focus({preventScroll:true});
  }
  const trap = event => {
    if (event.key !== 'Tab') return;
    const controls = focusables(), index = controls.indexOf(root.activeElement || document.activeElement);
    event.preventDefault();
    if (controls.length) controls[index < 0 ? 0 : (index + (event.shiftKey ? -1 : 1) + controls.length) % controls.length].focus();
  };
  const observer = new MutationObserver(ensureFocus);
  observer.observe(root,{childList:true,subtree:true});
  host.addEventListener('keydown',trap,true);
  host.releaseFocus = () => {
    observer.disconnect();
    host.removeEventListener('keydown',trap,true);
    for (const el of background) el.inert = false;
    if (previous?.isConnected) previous.focus?.({preventScroll:true});
    delete host.releaseFocus;
  };
  ensureFocus();
}

function lockTutorialInteraction() {
  document.body.classList.add('app-tutorial-locked');
}

function unlockTutorialInteraction() {
  if (!document.getElementById('appTutorialOverlay') && !document.getElementById('profileTutorialOverlay')) {
    document.body.classList.remove('app-tutorial-locked');
  }
}

function maybeShowAppTutorial() {
  if (typeof studentAccessPending === 'function' && studentAccessPending()) return;
  if (_appTutorialActive || hasSeenAppTutorial() || document.getElementById('authModal')) return;
  if (typeof isGuest === 'function' && isGuest()) return;
  if (state.screen !== 'landing') return;
  const accountState = existingAccountAppTourState();
  if (accountState === 'loading') return;
  if (accountState === 'existing') {
    markAppTutorialSeen();
    return;
  }
  startAppTutorial();
}

async function startAppTutorial() {
  if (_appTutorialActive || isActiveQuizScreen()) return;
  _appTutorialActive = true;
  lockTutorialInteraction();
  _appTutorialStep = 0;
  _appTutorialPrevState = {
    owner: appTutorialStorageKey()
  };
  await renderAppTutorialStep();
}

async function renderAppTutorialStep() {
  const generation = ++_appTutorialGeneration;
  const owner = appTutorialStorageKey();
  const isCurrent = () => _appTutorialActive && generation === _appTutorialGeneration && owner === appTutorialStorageKey();
  if (_appTutorialStep >= WELCOME_GUIDE_STEP_COUNT) return finishAppTutorial();
  if (!isCurrent()) return;
  if (!window.MoraOnboardingTour?.mount && typeof loadExternalScript === 'function' && typeof preloadOnboardingTourBundle === 'function') {
    await preloadOnboardingTourBundle();
    if (!isCurrent()) return;
  }
  const hasTour = typeof window.MoraOnboardingTour?.mount === 'function';
  const hasFallback = typeof window.MoraAccount?.mountWelcomeGuide === 'function';
  if (!hasTour && !hasFallback) {
    finishAppTutorial(false);
    return;
  }
  let overlay = document.getElementById('appTutorialOverlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'appTutorialOverlay';
    overlay.className = 'mora-account';
    overlay.style.cssText = 'position:fixed;inset:0;z-index:9600;';
    document.body.appendChild(overlay);
  }
  const displayName = typeof getDisplayName === 'function' ? getDisplayName() : '';
  if (hasTour) {
    window.MoraOnboardingTour.mount(overlay, {
      name: displayName,
      onFinish: () => finishAppTutorial(),
      onSkip: () => skipAppTutorial()
    });
    containGuideFocus(overlay);
    return;
  }
  window.MoraAccount.mountWelcomeGuide(overlay, {
    name: displayName,
    mode: 'app-tour',
    step: _appTutorialStep,
    onStepChange: next => {
      if (!isCurrent()) return;
      _appTutorialStep = Math.max(0, Math.min(WELCOME_GUIDE_STEP_COUNT - 1, next));
      renderAppTutorialStep();
    },
    onFinish: () => finishAppTutorial(),
    onSkip: () => skipAppTutorial()
  });
  containGuideFocus(overlay);
}

function finishAppTutorial(render = false) {
  if (!_appTutorialActive) return;
  if (_appTutorialPrevState?.owner === appTutorialStorageKey()) markAppTutorialSeen();
  ++_appTutorialGeneration;
  const overlay = document.getElementById('appTutorialOverlay');
  if (overlay) {
    overlay.releaseFocus?.();
    window.MoraOnboardingTour?.unmount?.(overlay);
    window.MoraAccount?.unmount?.(overlay);
    overlay.remove();
  }
  _appTutorialActive = false;
  _appTutorialPrevState = null;
  unlockTutorialInteraction();
  if (render) renderApp();
}

function skipAppTutorial() {
  finishAppTutorial();
}

function nextAppTutorialStep() {
  if (!_appTutorialActive) return;
  if (_appTutorialStep >= WELCOME_GUIDE_STEP_COUNT - 1) return finishAppTutorial();
  _appTutorialStep++;
  renderAppTutorialStep();
}

function prevAppTutorialStep() {
  if (!_appTutorialActive) return;
  if (_appTutorialStep <= 0) return;
  _appTutorialStep--;
  renderAppTutorialStep();
}

function closeGuestAccountModal() {
  const el = document.getElementById('guestAccountModal');
  if (!el) return;
  try { window.MoraAccount?.unmount?.(el); } catch {}
  el.remove();
}

function showGuestAccountModal(reason = 'quiz-complete') {
  if (typeof document === 'undefined') return;
  if (typeof isGuest === 'function' && !isGuest()) return;
  if (document.getElementById('authModal')) return;
  closeGuestAccountModal();
  if (typeof window.MoraAccount?.mountGuestAccountModal !== 'function') {
    if (typeof showAuthModal === 'function') showAuthModal('signup');
    return;
  }
  const host = document.createElement('div');
  host.id = 'guestAccountModal';
  host.style.position = 'fixed';
  host.style.inset = '0';
  host.style.zIndex = '9500';
  document.body.appendChild(host);
  window.MoraAccount.mountGuestAccountModal(host, {
    isOpen: true,
    reason: reason === 'join-semester' ? 'join-semester' : 'quiz-complete',
    onClose: closeGuestAccountModal,
    onCreateAccount: () => {
      closeGuestAccountModal();
      if (typeof showAuthModal === 'function') showAuthModal('signup');
    },
    onSignIn: () => {
      closeGuestAccountModal();
      if (typeof showAuthModal === 'function') showAuthModal('login');
    }
  });
}

function closeMoraInfoModal() {
  const el = document.getElementById('moraInfoModal');
  if (!el) return;
  try { window.MoraAccount?.unmount?.(el); } catch {}
  el.remove();
}

function openMoraInfoModal(tab = 'about') {
  if (typeof document === 'undefined') return;
  if (typeof window.MoraAccount?.mountInfoModal !== 'function') return;
  closeMoraInfoModal();
  const host = document.createElement('div');
  host.id = 'moraInfoModal';
  host.style.position = 'fixed';
  host.style.inset = '0';
  host.style.zIndex = '9500';
  document.body.appendChild(host);
  const signedIn = typeof isLoggedIn === 'function' && isLoggedIn();
  const subjectLabel = state.currentSubject
    ? (typeof lpSubjectLabel === 'function' ? lpSubjectLabel(state.currentSubject) : state.currentSubject)
    : '';
  const screenNames = {
    landing: 'Home', dashboard: 'My Modules', enrollmentCatalog: 'Browse Modules',
    subjectHome: 'Module', quiz: 'Quiz', results: 'Results', analytics: 'You',
    leaderboards: 'Leaderboards', profile: 'Settings', admin: 'Admin'
  };
  const screenName = screenNames[state.screen] || state.screen || '';
  const contextLabel = [screenName, subjectLabel].filter(Boolean).join(' · ');
  const installBtn = document.getElementById('pwaInstallNavBtn');
  const canInstall = Boolean(installBtn && installBtn.style.display !== 'none');
  window.MoraAccount.mountInfoModal(host, {
    initialTab: tab === 'help' ? 'help' : 'about',
    signedIn,
    appVersion: 'v322',
    contextLabel,
    canInstall,
    onClose: closeMoraInfoModal,
    onInstall: canInstall ? () => {
      closeMoraInfoModal();
      window.pwaPromptInstall?.();
    } : undefined,
    onReplayTour: (signedIn && !isActiveQuizScreen() && typeof startAppTutorial === 'function') ? () => {
      closeMoraInfoModal();
      startAppTutorial();
    } : undefined,
    onSignIn: () => {
      closeMoraInfoModal();
      if (typeof showAuthModal === 'function') showAuthModal('login');
    },
    onSubmitReport: async ({ category, message }) => {
      if (typeof _sb?.rpc !== 'function') throw Error('Report service is unavailable offline.');
      const { data, error } = await _sb.rpc('submit_student_report', {
        p_category: category,
        p_message: message,
        p_route_path: typeof location !== 'undefined' ? (location.pathname || '/') : '/',
        p_module_key: state.currentSubject || '',
        p_app_version: 'v322'
      });
      if (error) throw Error(error.message || 'Could not send report. Please try again.');
      if (data?.ok === false) {
        if (data.code === 'REPORT_COOLDOWN') {
          throw Error(`Please wait ${data.retryAfter || 60}s before sending another report.`);
        }
        if (data.code === 'REPORT_RATE_LIMITED') {
          throw Error('You have reached the hourly report limit (5/hour). Please try again later.');
        }
        throw Error('Could not send report. Please try again.');
      }
    }
  });
}

window.openMoraInfoModal = openMoraInfoModal;
window.closeMoraInfoModal = closeMoraInfoModal;
window.showGuestAccountModal = showGuestAccountModal;
window.closeGuestAccountModal = closeGuestAccountModal;

function showTimerModal(mode, bypassGuestPrompt = false, previewOnly = false) {
  _timerPreviewOnly = previewOnly;
  const modeMeta = getQuizModeMeta(mode);
  if (!modeMeta.isTarget && mode!=='studyPath') state.appMode = mode;
  _pendingStartMode = previewOnly ? null : mode;
  _selectedTimerMins = null;

  if (!previewOnly && (window._appSettings || {}).timer_enabled === false) {
    state.countdownLimit = 0;
    const startMode = _pendingStartMode;
    const examMode = _pendingExamMode;
    _pendingStartMode = null;
    _pendingExamMode = false;
    beginPendingQuizStart(startMode, examMode);
    return;
  }

  const accent = modeMeta.timerAccent;
  const accentBg = modeMeta.timerAccentBg;
  const modal = document.getElementById('timerModal');
  const box = document.getElementById('timerModalBox');

  // Set CSS vars on modal box
  box.style.setProperty('--tm-accent', accent);
  box.style.setProperty('--tm-accent-bg', accentBg);
  box.style.borderTop = '3px solid ' + accent;

  document.getElementById('timerModalTitle').textContent = modeMeta.timerTitle;
  document.getElementById('timerModalSubtitle').textContent =
    'Pick a preset or enter a custom time. Hit "No Timer" to start without one.';

  // Render preset grid — fullpaper gets longer presets (30 min–3 hr)
  const presets = modeMeta.timerPresetSet === 'fullpaper'
    ? [
        { mins: 30,  label: '30 min' },
        { mins: 45,  label: '45 min' },
        { mins: 60,  label: '1 hr' },
        { mins: 90,  label: '1.5 hr' },
        { mins: 120, label: '2 hr' },
        { mins: 180, label: '3 hr' },
      ]
    : TIMER_PRESETS;
  const grid = document.getElementById('timerOptionGrid');
  grid.innerHTML = presets.map(p => `
    <div class="timer-option" id="topt_${p.mins}" onclick="selectPresetTimer(${p.mins})">
      <span class="to-mins">${p.mins}</span>
      <span class="to-label">${p.label}</span>
    </div>
  `).join('');

  document.getElementById('timerCustomInput').value = '';
  document.getElementById('timerStartBtn').style.background = accent;
  modal.style.display = 'block';
}

function beginPendingQuizStart(startMode, examMode) {
  if (_appTutorialActive || _timerPreviewOnly || !startMode) return;
  maybeShowJanudaIntro(() => {
    if(startMode==='studyPath'){
      const pending=_pathQuizStart;_pathQuizStart=null;
      if(!pending||!currentPathSetup(pending)||pending.exam!==examMode||(examMode&&!pathExamAllowed()))return;
      if(pending.catalog){
        state.appMode=examMode?'exam':'practice';
        startV2Quiz(false,pending.rows,false,pending.unitKeys,{mode:state.appMode,count:pending.count,pathSource:pending.source,
          difficulty:pending.difficulty||'all',selectionMode:pending.smart?'smart':'standard',
          isMixedSetup:pending.isMixedSetup===true,topicLabel:pending.topicLabel||''});
      }else if(examMode)startExamQuiz(pending);
      else if(pending.smart) void startBundledStudySmart(pending);
      else startQuiz(false,pending);
      return;
    }
    if (typeof _remoteQuizStart!=='undefined' && _remoteQuizStart) {
      const pending=_remoteQuizStart;_remoteQuizStart=null;
      if(pending.moduleKey===state.currentSubject){
        if(pending.catalog!==state.remoteCatalog||pending.view!==state.remoteCatalog?.view||pending.owner!==getUserId()||
          pending.generation!==authGeneration||pending.navigation!==_navigationEpoch||state.screen!=='subjectHome')return;
        const options={mode:examMode?'exam':'practice',selectionMode:pending.selectionMode,count:pending.count};
        if(pending.unitKeys)startRemoteUnits(pending.unitKeys,options);
        else startV2Quiz(false,pending.rows,pending.useSaved,null,options);
        return;
      }
    }
    if (startMode === 'target') {
      startTargetQuiz();
    } else if (examMode) {
      startExamQuiz();
    } else {
      startQuiz();
    }
  });
}

function selectPresetTimer(mins) {
  _selectedTimerMins = mins;
  document.querySelectorAll('.timer-option').forEach(el => el.classList.remove('selected'));
  const el = document.getElementById('topt_' + mins);
  if (el) el.classList.add('selected');
  document.getElementById('timerCustomInput').value = '';
}

function clearPresetSelection() {
  _selectedTimerMins = null;
  document.querySelectorAll('.timer-option').forEach(el => el.classList.remove('selected'));
}

function selectCustomTimer(val) {
  const n = parseInt(val);
  _selectedTimerMins = (n > 0 && n <= 180) ? n : null;
  document.querySelectorAll('.timer-option').forEach(el => el.classList.remove('selected'));
}

function closeTimerModal() {
  _pathQuizStart = null;
  _timerPreviewOnly = false;
  const modal = document.getElementById('timerModal');
  if (modal) modal.style.display = 'none';
  _pendingStartMode = null;
  _pendingExamMode = false;
  _selectedTimerMins = null;
}

function janudaIntroStorageKey() {
  let userPart = 'guest';
  try {
    if (typeof getUserId === 'function' && getUserId()) userPart = getUserId();
  } catch(e) {}
  return 'eq_januda_first_quiz_intro_seen_' + userPart;
}

function shouldShowJanudaIntro() {
  try {
    if (typeof authUser !== 'undefined' && authUser?.user_metadata?.mora_quiz_walkthrough_seen === true) return false;
    if (localStorage.getItem(janudaIntroStorageKey()) === '1') return false;
    if (typeof isGuest === 'function' && !isGuest()) {
      const hasLegacyHistory = typeof answerHistory !== 'undefined' && answerHistory && Object.keys(answerHistory).length > 0;
      const hasRemoteProgress = typeof state !== 'undefined' && state?.remoteCatalog?.progressAnswers && Object.keys(state.remoteCatalog.progressAnswers).length > 0;
      if (hasLegacyHistory || hasRemoteProgress) {
        markJanudaIntroSeen();
        return false;
      }
    }
    return true;
  } catch(e) {
    return false;
  }
}

function markJanudaIntroSeen() {
  try {
    localStorage.setItem(janudaIntroStorageKey(), '1');
  } catch(e) {}
  persistGuideMetaFlag('mora_quiz_walkthrough_seen');
}

let _janudaIntroContinue = null;
let _janudaIntroGeneration = 0;

function maybeShowJanudaIntro(onContinue) {
  if (!shouldShowJanudaIntro()) {
    onContinue();
    return;
  }
  _janudaIntroContinue = onContinue;
  showJanudaIntroModal();
}

async function showJanudaIntroModal() {
  const gen = ++_janudaIntroGeneration;
  const existing = document.getElementById('janudaIntroModal');
  if (existing) {
    existing.releaseFocus?.();
    window.MoraOnboardingQuiz?.unmount?.(existing);
    window.MoraAccount?.unmount?.(existing);
    existing.remove();
  }
  if (!window.MoraOnboardingQuiz?.mount && typeof loadExternalScript === 'function' && typeof preloadOnboardingQuizBundle === 'function') {
    await preloadOnboardingQuizBundle();
    if (gen !== _janudaIntroGeneration || !_janudaIntroContinue) return;
  }
  const rawName = (typeof getDisplayName === 'function') ? getDisplayName() : 'Machan';
  if (typeof window.MoraOnboardingQuiz?.mount === 'function') {
    const overlay = document.createElement('div');
    overlay.id = 'janudaIntroModal';
    overlay.className = 'mora-account';
    overlay.style.cssText = 'position:fixed;inset:0;z-index:9600;';
    document.body.appendChild(overlay);
    window.MoraOnboardingQuiz.mount(overlay, {
      name: String(rawName || ''),
      onFinish: () => continueAfterJanudaIntro(),
      onSkip: () => continueAfterJanudaIntro()
    });
    containGuideFocus(overlay);
    return;
  }
  if (typeof window.MoraAccount?.mountWelcomeGuide === 'function') {
    const overlay = document.createElement('div');
    overlay.id = 'janudaIntroModal';
    overlay.className = 'mora-account';
    overlay.style.cssText = 'position:fixed;inset:0;z-index:9600;';
    document.body.appendChild(overlay);
    window.MoraAccount.mountWelcomeGuide(overlay, {
      name: String(rawName || ''),
      mode: 'quiz-walkthrough',
      onFinish: () => continueAfterJanudaIntro(),
      onSkip: () => continueAfterJanudaIntro()
    });
  containGuideFocus(overlay);
    return;
  }
  const name = String(rawName).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  document.body.insertAdjacentHTML('beforeend', `
    <div id="janudaIntroModal" class="januda-intro-overlay">
      <div class="januda-intro-card" role="dialog" aria-modal="true" aria-labelledby="janudaIntroTitle">
        <div class="januda-intro-orb">AI</div>
        <div class="januda-intro-kicker">Before your first quiz</div>
        <h2 id="janudaIntroTitle">Meet Januda Ayya</h2>
        <p class="januda-intro-copy">
          ${name}, why open Gemini to review questions when Januda Ayya is already inside the app?
          Type <strong>explain</strong>, paste a tricky question, or ask why an answer is wrong and he will walk you through it.
        </p>
        <div class="januda-intro-tip">Explaining difficult topics is like cutting through butter for him.</div>
        <div class="januda-intro-actions">
          <button class="januda-intro-secondary" onclick="startJanudaTutorial()">Take me to Januda Ayya</button>
          <button class="januda-intro-primary" onclick="continueAfterJanudaIntro()">Start quiz</button>
        </div>
      </div>
    </div>
  `);
}

function continueAfterJanudaIntro() {
  ++_janudaIntroGeneration;
  markJanudaIntroSeen();
  const introEl = document.getElementById('janudaIntroModal');
  if (introEl) {
    introEl.releaseFocus?.();
    window.MoraOnboardingQuiz?.unmount?.(introEl);
    window.MoraAccount?.unmount?.(introEl);
    introEl.remove();
  }
  document.getElementById('janudaTutorialModal')?.remove();
  const chatWin = document.getElementById('chatWindow');
  if (chatWin) chatWin.style.zIndex = '';
  const cont = _janudaIntroContinue;
  _janudaIntroContinue = null;
  if (cont) cont();
}

function startJanudaTutorial() {
  ++_janudaIntroGeneration;
  markJanudaIntroSeen();
  const introEl = document.getElementById('janudaIntroModal');
  if (introEl) {
    introEl.releaseFocus?.();
    window.MoraOnboardingQuiz?.unmount?.(introEl);
    window.MoraAccount?.unmount?.(introEl);
    introEl.remove();
  }
  openJanudaChat();
  document.getElementById('janudaTutorialModal')?.remove();
  document.body.insertAdjacentHTML('beforeend', `
    <div id="janudaTutorialModal" class="januda-tutorial-overlay">
      <div class="januda-tutorial-card" role="dialog" aria-modal="true" aria-labelledby="janudaTutorialTitle">
        <div class="januda-intro-kicker">Quick tutorial</div>
        <h2 id="janudaTutorialTitle">How to use Januda Ayya</h2>
        <div class="januda-tutorial-steps">
          <div><strong>1. Ask naturally.</strong><span>Type <b>explain</b>, paste a question, or ask why an option is wrong.</span></div>
          <div><strong>2. Send fast.</strong><span>Press <b>Enter</b> or click <b>Send</b>. Januda will answer inside this chat.</span></div>
          <div><strong>3. Choose the kind of help.</strong><span>Pick a hint, explanation, or working check from the Help with menu.</span></div>
        </div>
        <div class="januda-intro-actions">
          <button class="januda-intro-primary" onclick="continueAfterJanudaIntro()">Got it, start quiz</button>
        </div>
      </div>
    </div>
  `);
  setTimeout(() => document.getElementById('chatInput')?.focus(), 120);
}

function confirmTimer(noTimer = false) {
  if (_timerPreviewOnly || _appTutorialActive) {
    finishAppTutorial();
    closeTimerModal();
    return;
  }
  if (noTimer) {
    state.countdownLimit = 0;
  } else {
    const customVal = parseInt(document.getElementById('timerCustomInput').value);
    const mins = _selectedTimerMins || (customVal > 0 ? customVal : 0);
    state.countdownLimit = mins > 0 ? mins * 60 : 0;
  }
  document.getElementById('timerModal').style.display = 'none';
  const startMode = _pendingStartMode;
  const examMode  = _pendingExamMode;
  _pendingStartMode = null;
  _pendingExamMode  = false;
  beginPendingQuizStart(startMode, examMode);
}

// RENDERERS

const MoraAppHelpers = window.MoraHelpers;
if (!MoraAppHelpers) {
  throw new Error('MoraHelpers must load before quiz_app.js');
}

var cleanDisplayText = MoraAppHelpers.cleanDisplayText;
var normalizePlainMathText = MoraAppHelpers.normalizePlainMathText;
var formatQuestionText = MoraAppHelpers.formatQuestionText;
var escapeHTML = MoraAppHelpers.escapeHTML;
var renderTextBlock = MoraAppHelpers.renderTextBlock;
var renderLegacyHTML = MoraAppHelpers.renderLegacyHTML;

function renderQuiz() {
  if (state.v2Attempt) return renderV2Quiz();
  const q = state.questions[state.current];
  const modeMeta = getQuizModeMeta();
  const isTargetMode = !!modeMeta.isTarget;
  const _qOffset     = state.resumeOffset || 0;
  const _qDisplayNum = _qOffset + state.current + 1;
  const _qDisplayTot = _qOffset + state.questions.length;
  const pct = (_qOffset + state.current) / (_qDisplayTot) * 100;
  const answeredInSession = state.results.length;
  const formattedText = formatQuestionText(q.text);
  if (state.devBlockFixture) {
    window._appSettings = window._appSettings || {};
    window._appSettings.block_renderer_enabled = true;
    window.MoraDevBlockFixtureActive = true;
  }
  const blockRenderPlan = window.MoraQuestionRenderBridge?.prepareActiveQuestion?.(q) || {};
  const blockRenderKey = escapeHTML(blockRenderPlan.key || '');
  const figureHtml = renderStudyFigure(q);
  const flatQuestionBodyHtml = `
    ${(typeof visibleQuestionContext==='function'?visibleQuestionContext(q):q.context) ? `<div class="q-context mora-question-source"><pre>${renderLegacyHTML(cleanDisplayText((typeof visibleQuestionContext==='function'?visibleQuestionContext(q):q.context)))}</pre></div>` : ''}
    <div class="q-text">${formattedText}</div>
  `;
  const questionBodyHtml = blockRenderPlan.hasBody
    ? `<div data-mora-block-render="body" data-mora-block-key="${blockRenderKey}">${figureHtml}${flatQuestionBodyHtml}</div>`
    : flatQuestionBodyHtml;
  const flatExplanationHtml = renderLegacyHTML(cleanDisplayText(q.exp));
  const explanationHtml = blockRenderPlan.hasExplanation
    ? `<div data-mora-block-render="explanation" data-mora-block-key="${blockRenderKey}">${flatExplanationHtml}</div>`
    : flatExplanationHtml;
  return `
  <div class="progress-meta">
    <span>Question ${_qDisplayNum} of ${_qDisplayTot}${_qOffset > 0 ? ` <span style="font-size:0.78rem;color:var(--text-muted);margin-left:4px;">(${_qOffset} answered)</span>` : ''}</span>
    <span style="display:flex;gap:8px;align-items:center;">
      <span style="display:inline-flex;align-items:center;gap:7px;background:var(--surface2);border:1px solid var(--border);border-radius:9px;padding:5px 12px;">
        <span style="font-size:1rem;">${state.countdownLimit>0?'Timer':'Timer'}</span>
        <span id="quiz-timer" style="font-family:'DM Mono',monospace;font-size:1rem;font-weight:700;letter-spacing:0.04em;${state.countdownLimit>0&&state.countdownRemaining<=30?'color:#f87171;':'color:var(--accent-light);'}">${state.countdownLimit>0?formatTime(state.countdownRemaining):formatTime(state.timerSeconds)}</span>
        <button id="pauseTimerBtn" onclick="togglePauseTimer()" title="${state.timerPaused?'Resume timer':'Pause timer'}" style="background:${state.timerPaused?'#1e2a5e':'var(--surface)'};border:1px solid ${state.timerPaused?'var(--accent)':'var(--border-hover)'};border-radius:6px;color:${state.timerPaused?'var(--accent-light)':'var(--text-muted)'};cursor:pointer;font-size:0.75rem;padding:3px 10px;line-height:1.5;transition:border-color 0.15s,background 0.15s,color 0.15s,opacity 0.15s;font-weight:600;white-space:nowrap;">${state.timerPaused?'Resume':'Pause'}</button>
      </span>
      <span style="display:inline-flex;align-items:center;gap:5px;background:var(--surface2);border:1px solid var(--border);border-radius:9px;padding:5px 12px;"><span id="quiz-score-value" style="color:var(--correct);font-weight:700;font-family:'DM Mono',monospace;font-size:0.95rem;">${state.score}</span><span id="quiz-answered-value" style="color:var(--accent-light);font-weight:600;font-family:'DM Mono',monospace;font-size:0.95rem;">/ ${answeredInSession}</span></span>
    </span>
  </div>
  <div class="progress-bar-wrap">
    <div class="progress-bar-fill" style="transform:scaleX(${pct/100})"></div>
  </div>
  <div class="q-card mora-math-scope" style="--card-color:${subj().color};--card-shadow:${subj().color}22;">
    <div class="q-meta" style="position:relative;">
      ${isTargetMode ? `<span class="q-tag ${q.unit?unitClass(q.unit):''}">${modeMeta.label}</span>` : `<span class="q-tag ${unitClass(q.unit)}">${unitTag(q.unit)}</span>`}
      ${!isTargetMode ? `<span class="q-tag">${escapeHTML(q.year || 'Past Paper')}</span>` : ''}
      ${q.hard ? `<span class="q-tag" style="background:#2b0808;border-color:#c0392b;color:#f87171;font-weight:700;letter-spacing:0.05em;font-size:0.78rem;">Hard</span>` : ''}
      ${answerHistory[q.id] && !state.answered ? `<span class="q-tag prev-answer-tag" style="background:${answerHistory[q.id].correct?'#0d2b1a':'#2b0d0d'};border-color:${answerHistory[q.id].correct?'#1a5c35':'#5c1a1a'};color:${answerHistory[q.id].correct?'var(--correct)':'var(--wrong)'};">${answerHistory[q.id].correct?'&#10003;':'&#10007;'} prev: ${renderLegacyHTML(cleanDisplayText(q.opts[savedAnswerIndex(q, answerHistory[q.id])] ?? 'unavailable (legacy answer)'))}</span>` : ''}
      ${window._appSettings?.flags_enabled !== false && !state.devBlockFixture ? `<button id="flag-${escapeHTML(q.id)}" class="flag-btn${isFlagged(state.currentSubject,q.id)?' flagged':''}" data-subject="${escapeHTML(state.currentSubject)}" data-question-id="${escapeHTML(q.id)}" onclick="toggleFlagUI(this.dataset.subject,this.dataset.questionId)" title="${isFlagged(state.currentSubject,q.id)?'Remove flag':'Flag for review'}">!</button>` : ''}
    </div>
    <div class="mora-question-layout${q.img&&!blockRenderPlan.hasBody?' mora-question-with-figure':''}">
    ${blockRenderPlan.hasBody?'':figureHtml}
    <div class="mora-question-main">
    ${questionBodyHtml}
    <div class="options">
      ${q.opts.map((opt,i)=>{
        let cls = '';
        if (state.answered) {
          if (i === q.ans) cls = 'correct';
          else if (i === state.selected && i !== q.ans) cls = 'wrong';
        }
        return `<button class="opt-btn ${cls}" onclick="selectAnswer(${i})" ${state.answered?'disabled':''}>
          <span class="opt-letter">${letters[i]}</span><span>${normalizePlainMathText(opt)}</span>
        </button>`;
      }).join('')}
    </div>
    </div></div>
    <div class="explanation" style="${state.answered ? '' : 'display:none;'}">
      <strong>${state.answered ? (state.selected === q.ans ? '&#10003; Correct!' : '&#10007; Incorrect.') : ''}</strong>
      ${explanationHtml}
    </div>
    <button class="next-btn" onclick="next()" style="${state.answered ? '' : 'display:none;'}">${state.current + 1 < state.questions.length ? 'Next →' : 'View Results →'}</button>
    <div style="clear:both"></div>
  </div>
  `;
}

function renderStudyFigure(q) {
  return q.img?`<figure class="mq-image-block mora-legacy-figure">
      <img class="mq-image" src="${escapeHTML(rootAssetPath(q.img))}" alt="${escapeHTML(q.imgAlt||'Figure')}"
        onerror="this.hidden=true;this.nextElementSibling.hidden=false;this.parentElement.querySelector('button').hidden=true">
      <div class="mq-image-unavailable" role="status" hidden>Figure unavailable. You can continue with the question.</div>
      <figcaption>${escapeHTML(q.imgAlt||'Figure')}</figcaption>
      <button class="demo-enlarge-figure" data-demo-enlarge type="button" data-question-html="${escapeHTML(cleanDisplayText(q.text))}"
        onclick="const image=this.parentElement.querySelector('img');openImgViewer(image.currentSrc||image.src,image.alt,this.dataset.questionHtml)">Enlarge figure ↗</button>
    </figure>`:'';
}

function renderResults() {
  if (state.v2Attempt) return renderV2Results();
  const pct = Math.round((state.score/state.questions.length)*100) || 0;
  const grade = getGrade(pct);
  const wrong = state.results.filter(r=>!r.correct).length;
  const modeMeta = getQuizModeMeta();
  const isTargetMode = !!modeMeta.isTarget;
  const blockBridge = window.MoraQuestionRenderBridge;
  blockBridge?.clearResultReviewQuestions?.();
  
  let reviewHtml = '';
  if (state.showReview) {
    if (state.results.some(r => isSyntheticDevQuestion(r.question))) enableDevBlockRendering();
    reviewHtml = `
    <div class="review-list">
      <h3>Review (${state.results.length} questions)</h3>
      ${state.results.map((r, i) => {
        const q = r.question || {};
        const opts = Array.isArray(q.opts) ? q.opts : [];
        const blockRenderPlan = blockBridge?.prepareResultReviewQuestion?.(q, `results-review-${i}-${q.id || 'question'}`) || {};
        const blockRenderKey = escapeHTML(blockRenderPlan.key || '');
        const imageHtml = q.img ? `<div style="margin-bottom:0.5rem;text-align:center;">
            <img src="${escapeHTML(rootAssetPath(q.img))}" alt="${escapeHTML(q.imgAlt||'Figure')}"
              style="max-width:100%;max-height:180px;border-radius:6px;border:1px solid var(--border);background:#fff;padding:4px;cursor:zoom-in;"
              data-question-html="${escapeHTML(cleanDisplayText(q.text).replace(/\n/g,' '))}" onclick="openImgViewer(this.src,this.alt,this.dataset.questionHtml)"
              title="Click to enlarge">
          </div>` : '';
        const flatQuestionBodyHtml = `
          ${(typeof visibleQuestionContext==='function'?visibleQuestionContext(q):q.context) ? `<div class="q-context" style="margin-bottom:0.6rem;"><pre>${renderLegacyHTML(cleanDisplayText((typeof visibleQuestionContext==='function'?visibleQuestionContext(q):q.context)))}</pre></div>` : ''}
          ${imageHtml}
          <div>${renderLegacyHTML(cleanDisplayText(q.text).replace(/\n/g,' '))}</div>
        `;
        const questionBodyHtml = blockRenderPlan.hasBody
          ? `<div class="ri-q" data-mora-block-render="body" data-mora-block-scope="results-review" data-mora-block-key="${blockRenderKey}">${flatQuestionBodyHtml}</div>`
          : `${imageHtml}<div class="ri-q">${renderLegacyHTML(cleanDisplayText(q.text).replace(/\n/g,' '))}</div>`;
        const flatExplanationHtml = renderLegacyHTML(cleanDisplayText(q.exp || ''));
        const explanationBodyHtml = blockRenderPlan.hasExplanation
          ? `<div data-mora-block-render="explanation" data-mora-block-scope="results-review" data-mora-block-key="${blockRenderKey}">${flatExplanationHtml}</div>`
          : flatExplanationHtml;
        const explanationHtml = (q.exp || blockRenderPlan.hasExplanation)
          ? `<div class="ri-exp" style="margin-top:0.55rem;color:var(--text-muted);font-size:0.84rem;line-height:1.55;"><strong style="color:var(--text);">Explanation</strong><br>${explanationBodyHtml}</div>`
          : '';
        return `
        <div class="review-item mora-math-scope ${r.correct?'correct-item':'wrong-item'}">
          ${questionBodyHtml}
          <div class="ri-ans">
            ${r.correct
              ? `<span class="c">&#10003; ${normalizePlainMathText(opts[q.ans])}</span>`
              : `<span class="w">&#10007; You chose: ${normalizePlainMathText(opts[r.selected] ?? 'Skipped')}</span>
                 <span class="c">&#10003; Correct: ${normalizePlainMathText(opts[q.ans])}</span>`
            }
          </div>
          ${explanationHtml}
        </div>
      `;
      }).join('')}
    </div>`;
  }

  return `
  <div class="results">
    <div class="score-circle" style="border-color:${grade.color};box-shadow:0 0 40px ${grade.color}33;">
      <span class="sc-num" style="color:${grade.color};">${pct}%</span>
      <span class="sc-label">${state.score}/${state.questions.length}</span>
    </div>
    <h2 style="color:${grade.color};font-size:${isTargetMode?'2.8rem':'1.8rem'};margin-bottom:0.3rem;">${grade.label}</h2>
    <p>${grade.msg}</p>
    <p class="muted">Device score. After syncing, Quiz History shows the server-regraded score. Time remains self-reported.</p>
    ${isTargetMode ? `
    <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:1rem 0 0.5rem;font-size:0.78rem;">
      <span style="padding:3px 10px;border-radius:100px;background:#fff1f2;border:1px solid #fecdd3;color:#9f1239;">F &lt;35%</span>
      <span style="padding:3px 10px;border-radius:100px;background:#fff7ed;border:1px solid #fed7aa;color:#9a3412;">S 35–50%</span>
      <span style="padding:3px 10px;border-radius:100px;background:#fffbeb;border:1px solid #fde68a;color:#854d0e;">C 50–65%</span>
      <span style="padding:3px 10px;border-radius:100px;background:#f0f9ff;border:1px solid #bae6fd;color:#075985;">B 65–75%</span>
      <span style="padding:3px 10px;border-radius:100px;background:#f0fdf4;border:1px solid #bbf7d0;color:#166534;">A 75%+</span>
    </div>` : ''}
    <div class="results-stats">
      <div class="rs-card good"><div class="rs-val">${state.score}</div><div class="rs-lbl">Correct</div></div>
      <div class="rs-card bad"><div class="rs-val">${wrong}</div><div class="rs-lbl">Incorrect</div></div>
      <div class="rs-card mid"><div class="rs-val">${state.questions.length}</div><div class="rs-lbl">Total</div></div>
      <div class="rs-card mid"><div class="rs-val" style="${state.countdownLimit>0&&state.countdownRemaining===0?'color:#f87171;':''}">${state.countdownLimit>0&&state.countdownRemaining===0?'Time&#39;s up!':formatTime(state.timerSeconds)}</div><div class="rs-lbl">Time</div></div>
    </div>
    ${(() => {
      const unitStats = {};
      const units = subj().units;
      state.results.forEach(r => {
        const u = r.question.unit;
        if (!u) return;
        if (!unitStats[u]) unitStats[u] = { correct: 0, total: 0, name: units[u] || ('Unit ' + u) };
        unitStats[u].total++;
        if (r.correct) unitStats[u].correct++;
      });
      const keys = Object.keys(unitStats).map(Number).sort();
      if (keys.length <= 1) return '';
      return '<div style="margin:1.2rem 0 0.5rem;background:var(--surface2);border:1px solid var(--border);border-radius:14px;overflow:hidden;">'
        + '<div style="padding:10px 14px;font-size:0.75rem;font-weight:700;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.06em;border-bottom:1px solid var(--border);">Per Unit Breakdown</div>'
        + keys.map(u => {
            const st = unitStats[u];
            const p = Math.round(st.correct / st.total * 100);
            const col = p >= 70 ? '#4ade80' : p >= 50 ? '#fbbf24' : '#f87171';
            return '<div style="display:flex;align-items:center;gap:10px;padding:9px 14px;border-top:1px solid var(--border);">'
              + '<div style="font-size:0.8rem;color:var(--text);flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHTML(st.name) + '</div>'
              + '<div style="flex:2;background:var(--surface);border-radius:4px;height:6px;overflow:hidden;">'
              +   '<div style="height:100%;width:' + p + '%;background:' + col + ';border-radius:4px;transition:width 0.8s cubic-bezier(0.4,0,0.2,1);"></div>'
              + '</div>'
              + '<div style="font-size:0.78rem;font-family:\'DM Mono\',monospace;font-weight:700;color:' + col + ';min-width:44px;text-align:right;">' + st.correct + '/' + st.total + '</div>'
              + '</div>';
          }).join('')
        + '</div>';
    })()}
    ${typeof renderPostQuizInsights === 'function' ? renderPostQuizInsights() : ''}
    <div class="results-btns">
      <button class="primary" onclick="${state.pathAttempt?"requestLeaveActiveQuizToScreen('subjectHome')":isTargetMode?'startTargetQuiz()':'startQuiz()'}">${state.pathAttempt?'Back to module':'New Quiz'}</button>
      ${wrong > 0 && !isTargetMode ? `<button class="warning" onclick="startQuiz(true)">Retry Incorrect</button>` : ''}
      <button onclick="state.showReview=!state.showReview;renderApp()">${state.showReview?'Hide':'Show'} Review</button>
      <button onclick="saveReviewAsHTML()" title="Save review as HTML file">💾 Save</button>
      <button onclick="shareReview()" title="Copy results to clipboard">📋 Share</button>
      <button onclick="goHome()">&#127968; Home</button>
    </div>
    ${reviewHtml}
  </div>
  `;
}

function getDevCurriculumSelection(semesters) {
  const selectedSemesterExists = semesters.some(semester => semester.id === state.devCurriculumSemester);
  if (!selectedSemesterExists) {
    const firstActive = semesters.find(semester => !isArchived(semester.id));
    state.devCurriculumSemester = (firstActive || semesters[0] || {}).id || '';
  }

  const departments = state.devCurriculumSemester ? getDepartments(state.devCurriculumSemester) : null;
  if (departments === null) {
    state.devCurriculumDepartment = '';
  } else if (Array.isArray(departments)) {
    const selectedDepartmentExists = departments.some(department => department.id === state.devCurriculumDepartment);
    if (!selectedDepartmentExists) {
      state.devCurriculumDepartment = (departments[0] || {}).id || '';
    }
  }

  return {
    semesterId: state.devCurriculumSemester,
    departmentId: state.devCurriculumDepartment,
    departments
  };
}

function renderDevCurriculumNav() {
  return '';
}

function renderLanding() {
  const home = window.MoraDesktopHome;
  if (!home?.render || !home?.mount) {
    return renderPageRecovery('Home could not load', 'Check your connection and try again.');
  }
  const allSubjects = Object.values(SUBJECTS);
  const signedIn = typeof isLoggedIn === 'function' && isLoggedIn();
  const learningSnapshot = (typeof _learningSnapshotCache !== 'undefined' && signedIn) ? _learningSnapshotCache : null;
  const snapshotStale = learningSnapshot && typeof _learningSnapshotAt !== 'undefined'
    && Date.now() - _learningSnapshotAt >= 60000;
  const progressOwner = signedIn && typeof getUserId === 'function' ? getUserId() : null;
  const progressGeneration = typeof authGeneration !== 'undefined' ? authGeneration : 0;
  let progress = state.landingProgress;
  if (!progress || progress.owner !== progressOwner || progress.generation !== progressGeneration || progress.signedIn !== signedIn) {
    progress = state.landingProgress = {owner:progressOwner,generation:progressGeneration,signedIn,status:'idle'};
  }
  if (learningSnapshot && !snapshotStale) progress.status = 'ready';
  if (signedIn && (!learningSnapshot || snapshotStale) && !['loading','error'].includes(progress.status) && typeof dbLoadLearningSnapshot === 'function') {
    progress.status = 'loading';
    const current = () => state.landingProgress === progress && isLoggedIn()
      && (typeof getUserId !== 'function' || getUserId() === progressOwner)
      && (typeof authGeneration === 'undefined' || authGeneration === progressGeneration);
    Promise.resolve().then(() => current() ? dbLoadLearningSnapshot() : null).then(() => {
      if (!current()) return;
      progress.status = 'ready';
      if (state.screen === 'landing') renderApp();
    }).catch(() => {
      if (!current()) return;
      progress.status = 'error';
      if (state.screen === 'landing') renderApp();
    });
  }
  const progressUnknown = (typeof authReady !== 'undefined' && !authReady) || (signedIn && !learningSnapshot);
  const progressNotice = (progressUnknown || snapshotStale) && progress.status === 'error'
    ? '<div class="mora-fallback study-home-progress-notice"><span class="mora-status-copy" role="alert">'+
      (progressUnknown ? 'Progress is unavailable.' : 'Showing previously loaded progress.')+
      '</span><button type="button" onclick="state.landingProgress.status=\'idle\';renderApp()">Retry progress</button></div>'
    : progressUnknown ? '<p class="study-menu-status" role="status">Loading your progress…</p>'
    : snapshotStale ? '<p class="study-menu-status" role="status">Refreshing your progress…</p>' : '';

  const subjectStats = allSubjects.map(s => {
    let answered = 0, correct = 0;
    const dbSubject = learningSnapshot?.bySubject?.[s.key];
    if (dbSubject) {
      answered = dbSubject.attempted || 0;
      correct = dbSubject.correct || 0;
    } else if (!signedIn) try {
      const raw = localStorage.getItem(s.historyKey);
      const hist = raw ? JSON.parse(raw) : {};
      const entries = Object.values(hist);
      answered = entries.length;
      correct  = entries.filter(e => e.correct).length;
    } catch(e) {}
    const total = subjectTotalCount(s.key);
    const pct   = total > 0 ? Math.round((answered / total) * 100) : 0;
    return { ...s, answered, correct, total, pct };
  });

  const totalAnswered = learningSnapshot?.totals?.totalQuestions ?? subjectStats.reduce((sum, x) => sum + x.answered, 0);
  const totalCorrect  = learningSnapshot?.totals?.totalCorrect ?? subjectStats.reduce((sum, x) => sum + x.correct,  0);
  const globalPct     = progressUnknown ? null : learningSnapshot ? learningSnapshot.totals.accuracy : (totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0);
  const streak        = learningSnapshot?.totals?.currentStreak ?? parseInt(localStorage.getItem('eq_streak') || '0');

  const curriculumReady = curriculumHelpersReady();
  const curriculumStatus = window.MoraCurriculum?.getStatus?.();
  const curriculumBlocking = curriculumStatus?.loading === true && !['server', 'cache'].includes(curriculumStatus?.source);
  const semesterEnrollment = window.MoraSemesterEnrollments?.snapshot();
  const semestersLoading = (typeof authReady !== 'undefined' && !authReady)
    || !semesterEnrollment || ['idle', 'loading'].includes(semesterEnrollment.status)
    || (semesterEnrollment.status === 'guest' && isLoggedIn())
    || curriculumBlocking;

  const moduleEnrollment = window.MoraEnrollments?.snapshot();
  const modulePending = signedIn && moduleEnrollment && ['idle','loading'].includes(moduleEnrollment.status);
  const homeModules = curriculumReady && window.MoraHomeModel && typeof getSemesters==='function'
    ? window.MoraHomeModel.build({enrollment:moduleEnrollment,semesters:semesterEnrollment,
      source:{getSemesters,getDepartments,getStreams,getModules,getStatus:()=>window.MoraCurriculum?.getStatus(),
        getModuleEntries:key=>window.MoraCurriculum?.getModuleEntries(key)},
      subjects:SUBJECTS,learning:learningSnapshot}) : [];
  const homeNavigation=_navigationEpoch;
  const snapTotals = learningSnapshot?.totals;
  const snapFingerprint = learningSnapshot
    ? [
        snapTotals?.totalQuizzes || 0,
        snapTotals?.totalQuestions || 0,
        snapTotals?.totalCorrect || 0,
        snapTotals?.manualCompleted || 0,
        learningSnapshot.sessions?.length || 0,
        learningSnapshot.sessions?.[0]?.completed_at || '',
        learningSnapshot.homePerformance?.complete ? 1 : 0,
        (learningSnapshot.homePerformance?.pendingModules || []).join(',')
      ].join('|')
    : 'none';
  return home.render({
    ownerKey:JSON.stringify([progressGeneration,progressOwner,signedIn]),
    pending:semestersLoading || modulePending || (progressUnknown && progress.status !== 'error'),
    unavailable:progress.status==='error' || semesterEnrollment?.status==='error',
    sessions:learningSnapshot?.sessions||null, modules:homeModules,moduleStatus:moduleEnrollment?.status,
    progressRevision:snapFingerprint+':'+String(curriculumStatus?.revision||''),
    loadModule: async (module,partial) => window.MoraHomeData?.load(module,()=>state.screen==='landing'&&
      progressOwner===getUserId()&&progressGeneration===authGeneration&&homeNavigation===_navigationEpoch,partial),
    signedIn, name:typeof getDisplayName==='function'?getDisplayName():'Student',
    progressUnknown, answered:totalAnswered, accuracy:globalPct, streak, progressNotice,
    manualTotal:learningSnapshot?.totals?.manualTotal||0,
    manualCompleted:learningSnapshot?.totals?.manualCompleted||0,
    semesterStatus:semesterEnrollment?.status, semesterError:semesterEnrollment?.error||'',
    curriculumError:state.curriculumError
  });
}

function renderEnrollmentCatalog() {
  if (!window.MoraEnrollmentCatalog || !curriculumHelpersReady()) {
    return renderPageRecovery('Module catalog is unavailable', 'Reload to check the published modules again.');
  }
  return window.MoraEnrollmentCatalog.renderSemester({departmentId:state.enrollmentDepartment,
    semesterId:state.enrollmentSemester,streamId:state.enrollmentStream},
    {getSemesters,getDepartments,getStreams,getModules,getStatus:()=>window.MoraCurriculum?.getStatus()},
    window.MoraEnrollments?.snapshot(),window.MoraSemesterEnrollments?.snapshot());
}

function renderCurriculumModules() {
  if (!curriculumHelpersReady() || !window.MoraEnrolledDashboard || !window.MoraEnrollments || !window.MoraSemesterEnrollments) {
    return renderPageRecovery('Your modules are unavailable', 'Reload to check your enrolment again.');
  }
  const source = {
    getSemesters:()=>getSemesters().filter(semester=>!state.curriculumSemester||semester.id===state.curriculumSemester),
    getDepartments,getStreams,getModules,getStatus:()=>window.MoraCurriculum?.getStatus()
  };
  return window.MoraEnrolledDashboard.render(window.MoraEnrollments.snapshot(),source,'',
    window.MoraSemesterEnrollments.snapshot(),getUserId());
}

function renderCategorySubjects() {
  return renderEnrollmentCatalog();
}

const studyPathSources = {
  practice:['pastUnit','pastPaper'],
  target:['targetNormal','targetHard'],
  mixed:['pastUnit','pastPaper','targetNormal','targetHard']
};
let _homePracticeStart=null;
function openHomePractice(module,topic){
  const location=module?.locations?.find(l=>l.available);if(!location||!topic)return;
  startYouPractice({...location,moduleKey:module.key},topic);
}
function startYouPractice(location,topic){
  if(!location||!topic)return;
  _homePracticeStart=null;
  const owner=getUserId(),generation=authGeneration;
  openCurriculumModule(location.semesterId,location.departmentId,location.moduleKey,location.streamId,module=>{
    if(owner!==getUserId()||generation!==authGeneration)return;
    _homePracticeStart={module,topic,owner,generation,navigation:_navigationEpoch};
    flushHomePractice();
  });
}
function flushHomePractice(){
  const task=_homePracticeStart;if(!task)return;
  if(task.owner!==getUserId()||task.generation!==authGeneration||task.navigation!==_navigationEpoch){_homePracticeStart=null;return;}
  if(_pendingStudyEntry)return;
  if(state.screen!=='subjectHome'||state.currentSubject!==task.module){_homePracticeStart=null;return;}
  if(isRemoteModule()&&!['ready','offline','error'].includes(state.remoteCatalog?.status))return;
  _homePracticeStart=null;
  if(task.topic.flagged){
    if (window._appSettings?.flags_enabled === false) return;
    const id=task.topic.id;
    if(isRemoteModule()){void startRemoteFlagged(id);return;}
    const flagged=getFlaggedIds(task.module), source=subj();
    const pool=uniquePathQuestions(['pastUnit','pastPaper','allTarget'].flatMap(bucket=>source[bucket]||[]))
      .filter(q=>flagged.has(q.id)&&(!id||q.id===id));
    startFlaggedPool(pool,[...new Set(pool.map(q=>q.unit).filter(Number.isSafeInteger))]);
    return;
  }
  if(task.topic.key==='mixed'){openStudyPathSetup();return;}
  const catalog=isRemoteModule()?state.remoteCatalog:null;
  const topics=studyPathTopics('mixed',catalog),topic=topics.find(t=>t.unitKey===task.topic.unitKey&&t.questionCount);
  if(!topic)return;
  requestStudyPathQuiz({catalog,subject:state.currentSubject,placement:state.curriculumRoute?.placementId,
    owner:getUserId(),generation:authGeneration,navigation:_navigationEpoch,smart:task.topic.smart===true},'mixed',topics,[topic.unitKey],Math.min(20,topic.questionCount));
}
async function startBundledStudySmart(task) {
  try {
    await window.MoraSmart.prepare(task.questions);
    await window.MoraSmart.load(task.subject);
    if (!currentPathSetup(task)) return;
    const questions=buildSmartPool(task.questions,task.subject).slice(0,task.count);
    startQuiz(false,{...task,questions});
  } catch (_) {
    if(currentPathSetup(task))showAuthToast('Smart Practice is unavailable. Try again.', 'warning');
  }
}
let _pathQuizStart = null;

function uniquePathQuestions(questions) {
  const unique=new Map();
  for(const question of questions)if(!unique.has(question.id))unique.set(question.id,question);
  return [...unique.values()];
}

function studyPathDifficultyOverrides() {
  if (typeof window !== 'undefined' && typeof window.getDifficultyOverrides === 'function' && typeof state !== 'undefined' && state?.currentSubject) {
    return window.getDifficultyOverrides(state.currentSubject);
  }
  return null;
}

function studyPathMatchesDifficulty(question, difficulty='all', overrides=null) {
  if (!difficulty || difficulty === 'all') return true;
  if (overrides && typeof overrides.has === 'function' && overrides.has(question?.id)) {
    const hard = Boolean(overrides.get(question.id));
    return difficulty === 'hard' ? hard : !hard;
  }
  const hard = Boolean(question?.hard === true || question?.difficulty === 'hard');
  return difficulty === 'hard' ? hard : !hard;
}

function studyPathTopics(source, catalog, difficulty='all', overrides=undefined) {
  const buckets=studyPathSources[source];
  const resolvedOverrides = overrides === undefined ? studyPathDifficultyOverrides() : overrides;
  if(catalog)return window.MoraPublishedMenu.unitGroups(catalog.entries,catalog.authored,buckets,difficulty,resolvedOverrides);
  const subject=subj();
  // Bundled full papers keep their archive entry. Only existing practice membership enters this path.
  const pool=buckets.filter(bucket=>bucket!=='pastPaper').flatMap(bucket=>(subject[bucket]||[]).map(q=>bucket==='targetHard'&&!q.hard?{...q,hard:true}:q));
  return Object.entries(subject.units).map(([id,label])=>{
    const unitKey=Number(id);
    const questions=uniquePathQuestions(pool.filter(q=>(q.unitKeys||[q.unit]).includes(unitKey)&&studyPathMatchesDifficulty(q,difficulty,resolvedOverrides)));
    return {unitKey,label,questions,questionCount:questions.length};
  });
}

function studyPathSelection(topics, unitKeys, catalog, difficulty='all', overrides=undefined) {
  const selected=topics.filter(topic=>unitKeys.includes(topic.unitKey)&&topic.questionCount);
  const resolvedOverrides = overrides === undefined ? studyPathDifficultyOverrides() : overrides;
  if(catalog){
    const sources=new Set(selected.flatMap(topic=>topic.sources));
    const rows=catalog.entries.filter(row=>sources.has(row));
    return {rows,questionCount:window.MoraPublishedMenu.index(rows,unitKeys,difficulty,resolvedOverrides).length};
  }
  const questions=uniquePathQuestions(selected.flatMap(topic=>topic.questions));
  return {questions,questionCount:questions.length};
}

function pathExamAllowed() {
  const cfg=window._appSettings||{};
  return cfg.exam_mode_enabled!==false&&(cfg.exam_mode_modes??defaultExamModeKeys()).includes('pastpaper');
}

function currentPathSetup(context) {
  return state.screen==='subjectHome'&&context.subject===state.currentSubject&&
    context.placement===state.curriculumRoute?.placementId&&context.owner===getUserId()&&
    context.generation===authGeneration&&context.navigation===_navigationEpoch&&
    context.catalog===(isRemoteModule()?state.remoteCatalog:null);
}

function requestStudyPathQuiz(context, source, topics, unitKeys, count, exam=false, options=null) {
  if(!currentPathSetup(context)||exam&&!pathExamAllowed())return false;
  const difficulty = ['all','normal','hard'].includes(options?.difficulty) ? options.difficulty : 'all';
  const selection=studyPathSelection(topics,unitKeys,context.catalog,difficulty);
  const maxAllowed=options?.isMixedSetup ? 100 : 5000;
  if(!Number.isSafeInteger(count)||count<1||count>Math.min(selection.questionCount,maxAllowed))return false;
  if(selection.rows?.length>(window.MoraPublishedContent?.maxSources||100)){
    alert('This selection uses too many published sources. Choose fewer topics.');
    return false;
  }
  const singleTopicLabel = (!options?.isMixedSetup && unitKeys?.length === 1)
    ? String(topics.find(t => t.unitKey === unitKeys[0])?.label || '').trim()
    : '';
  closeStudyPathSetup();
  _pathQuizStart={...context,...selection,source,difficulty,unitKeys,count,exam,
    smart:Boolean(options?.smart ?? context?.smart),
    isMixedSetup:Boolean(options?.isMixedSetup),topicLabel:singleTopicLabel};
  _remoteQuizStart=null;
  _pendingExamMode=exam;
  if(options?.skipTimerModal){
    const mins=Number(options?.timerMins)||0;
    state.countdownLimit=(mins>0&&mins<=180)?Math.round(mins)*60:0;
    beginPendingQuizStart('studyPath',exam);
    return true;
  }
  showTimerModal('studyPath');
  return true;
}

const MIXED_STUDIO_THEMES = {
  mechanics: { accent: '#D97706', accentDark: '#9A4D04', accentSoft: '#FFF8EB', accentBorder: '#EFC27E' },
  fluid: { accent: '#2563EB', accentDark: '#1D4ED8', accentSoft: '#EFF6FF', accentBorder: '#A3C2FA' },
  'fluid-mechanics': { accent: '#2563EB', accentDark: '#1D4ED8', accentSoft: '#EFF6FF', accentBorder: '#A3C2FA' },
  cs: { accent: '#7C3AED', accentDark: '#5B21B6', accentSoft: '#F6F1FF', accentBorder: '#C5AEFA' },
  'computer-science': { accent: '#7C3AED', accentDark: '#5B21B6', accentSoft: '#F6F1FF', accentBorder: '#C5AEFA' },
  'material-science': { accent: '#15A842', accentDark: '#0F7F31', accentSoft: '#EEFAF2', accentBorder: '#97DEB0' },
  materials: { accent: '#15A842', accentDark: '#0F7F31', accentSoft: '#EEFAF2', accentBorder: '#97DEB0' },
  math: { accent: '#D11D4E', accentDark: '#9E143A', accentSoft: '#FFF2F6', accentBorder: '#EE9FB5' },
  mathematics: { accent: '#D11D4E', accentDark: '#9E143A', accentSoft: '#FFF2F6', accentBorder: '#EE9FB5' },
  electrical: { accent: '#0284C7', accentDark: '#0369A1', accentSoft: '#F0F9FF', accentBorder: '#7DD3FC' },
  'electrical-fundamentals': { accent: '#0284C7', accentDark: '#0369A1', accentSoft: '#F0F9FF', accentBorder: '#7DD3FC' }
};

function resolveMixedStudioTheme(moduleKey, moduleLabel) {
  const k = `${moduleKey || ''} ${moduleLabel || ''}`.toLowerCase();
  if (k.includes('mechanic') && !k.includes('fluid')) return MIXED_STUDIO_THEMES.mechanics;
  if (k.includes('fluid')) return MIXED_STUDIO_THEMES.fluid;
  if (k.includes('computer') || /\bcs\b/.test(k)) return MIXED_STUDIO_THEMES.cs;
  if (k.includes('material')) return MIXED_STUDIO_THEMES['material-science'];
  if (k.includes('math')) return MIXED_STUDIO_THEMES.math;
  if (k.includes('electric')) return MIXED_STUDIO_THEMES.electrical;
  const fallback = window.MoraDesktopUI?.moduleTheme?.(moduleKey, moduleLabel) || ['#3B5BFF', '#253ECC'];
  return {
    accent: fallback[0] || '#3B5BFF',
    accentDark: fallback[1] || '#253ECC',
    accentSoft: '#F4F7FF',
    accentBorder: '#B4C4FF'
  };
}

let _mixedSetupCleanup = null;
function closeStudyPathSetup() {
  if (typeof _mixedSetupCleanup === 'function') {
    const fn = _mixedSetupCleanup;
    _mixedSetupCleanup = null;
    fn();
  }
  document.querySelector('.mora-study-setup')?.close?.();
  document.querySelector('.mora-study-setup')?.remove?.();
}

async function openStudyPathSetup() {
  if(state.screen!=='subjectHome')return;
  const catalog=isRemoteModule()?state.remoteCatalog:null;
  if(isRemoteModule()&&!['ready','offline'].includes(catalog?.status))return;
  const context={catalog,subject:state.currentSubject,placement:state.curriculumRoute?.placementId,
    owner:getUserId(),generation:authGeneration,navigation:_navigationEpoch};
  const baseTopics=studyPathTopics('mixed',catalog,'all').filter(topic=>topic.questionCount);
  if(!baseTopics.length)return;

  if (!window.MoraModulesPages?.mountMixedPracticeModal && typeof preloadModulesPagesBundle === 'function') {
    await preloadModulesPagesBundle();
    if (!currentPathSetup(context)) return;
  }
  if (typeof window.MoraModulesPages?.mountMixedPracticeModal !== 'function') return;

  closeStudyPathSetup();

  const info=window.MoraCurriculum?.getModuleInfo?.(state.currentSubject,state.curriculumRoute?.placementId) ||
    (typeof subj==='function'?subj():null) || {label:'Module'};
  const moduleLabel=info?.label||state.currentSubject||'Module';
  const moduleCode=info?.code||window.MoraDesktopUI?.moduleCode?.(state.currentSubject,moduleLabel)||'';
  const palette=resolveMixedStudioTheme(state.currentSubject,moduleLabel);
  const examAllowed=pathExamAllowed();
  const MIXED_MAX_QUESTIONS=100;
  const sourceMap={past:'practice',target:'target',both:'mixed'};

  const host=document.createElement('div');
  host.id='moraMixedPracticeHost';
  host.setAttribute('data-mora-widget','modal');
  host.style.cssText='position:fixed;inset:0;z-index:9400;';
  document.body.appendChild(host);

  let savingOffline=false;
  let offlineStatus='';
  let revision=0;
  let disposed=false;

  const allEntries=()=>Array.isArray(catalog?.entries)?catalog.entries:[];
  const computeAllSaved=()=>Boolean(allEntries().length && allEntries().every(row=>row.cached));

  const evaluatePool=(sourceId,difficulty,selectedUnitKeys)=>{
    const overrides=studyPathDifficultyOverrides();
    const mappedSource=sourceMap[sourceId]||'mixed';
    const sourceAvailability={
      past:studyPathTopics('practice',catalog,'all',overrides).some(t=>t.questionCount>0),
      target:studyPathTopics('target',catalog,'all',overrides).some(t=>t.questionCount>0),
      both:studyPathTopics('mixed',catalog,'all',overrides).some(t=>t.questionCount>0)
    };
    const difficultyAvailability={
      all:true,
      normal:studyPathTopics(mappedSource,catalog,'normal',overrides).some(t=>t.questionCount>0),
      hard:studyPathTopics(mappedSource,catalog,'hard',overrides).some(t=>t.questionCount>0)
    };
    const groups=studyPathTopics(mappedSource,catalog,difficulty,overrides);
    const topicCounts={};
    for(const t of baseTopics){
      topicCounts[t.unitKey]=groups.find(g=>g.unitKey===t.unitKey)?.questionCount||0;
    }
    const validSelected=selectedUnitKeys.filter(k=>(topicCounts[k]||0)>0);
    const {questionCount}=studyPathSelection(groups,validSelected,catalog,difficulty,overrides);
    return {
      sourceAvailability,
      difficultyAvailability,
      topicCounts,
      availableCount:questionCount,
      maxAllowed:MIXED_MAX_QUESTIONS
    };
  };

  const renderModal=()=>{
    if(disposed||!host.isConnected)return;
    window.MoraModulesPages.mountMixedPracticeModal(host,{
      moduleKey:state.currentSubject||'',
      theme:{code:moduleCode,name:moduleLabel,...palette},
      baseTopics:baseTopics.map(t=>({unitKey:t.unitKey,title:t.label})),
      examAllowed,
      canSaveOffline:Boolean(window.MoraPublishedCache && catalog?.status==='ready' && allEntries().length),
      allPapersSaved:computeAllSaved(),
      savingOffline,
      offlineStatus,
      initialSmartPractice:true,
      revision,
      evaluatePool,
      onSaveAllPapers:async()=>{
        if(!currentPathSetup(context)||savingOffline)return;
        const rows=allEntries().filter(row=>!row.cached);
        if(!rows.length){revision++;renderModal();return;}
        savingOffline=true;
        offlineStatus='Saving all module papers offline…';
        revision++;
        renderModal();
        try{
          await saveRemoteUnitSources({sources:rows});
        }finally{
          savingOffline=false;
          if(!disposed&&currentPathSetup(context)){
            offlineStatus=catalog?.downloadError||(computeAllSaved()?'All papers saved offline.':'Some papers could not be saved. Try again.');
            revision++;
            renderModal();
          }
        }
      },
      onOpenSmartSettings:()=>{
        closeStudyPathSetup();
        window._moraSettingsInitialSection='quiz';
        if(typeof navigateDesktopPage==='function')navigateDesktopPage('profile');
        else{state.screen='profile';renderApp();}
      },
      onLaunch:(payload)=>{
        if(!currentPathSetup(context)){
          offlineStatus='This module changed. Close and open Mixed Practice again.';
          revision++;
          renderModal();
          return;
        }
        const mappedSource=sourceMap[payload.source]||'mixed';
        const overrides=studyPathDifficultyOverrides();
        const groups=studyPathTopics(mappedSource,catalog,payload.difficulty,overrides);
        requestStudyPathQuiz(context,mappedSource,groups,payload.unitKeys,payload.count,payload.mode==='exam',{
          difficulty:payload.difficulty,
          timerMins:payload.timerMins,
          skipTimerModal:true,
          isMixedSetup:true,
          smart:Boolean(payload.smartPractice)
        });
      },
      onClose:()=>closeStudyPathSetup()
    });
  };

  const onDiffChanged=ev=>{
    if(!disposed&&ev?.detail?.moduleKey===context.subject){
      revision++;
      renderModal();
    }
  };
  window.addEventListener('mora-difficulty-changed',onDiffChanged);
  _mixedSetupCleanup=()=>{
    if(disposed)return;
    disposed=true;
    window.removeEventListener('mora-difficulty-changed',onDiffChanged);
    try{window.MoraModulesPages?.unmount?.(host);}catch(_){}
    host.remove();
  };

  renderModal();
}

if (typeof window !== 'undefined') {
  if (typeof preloadModulesPagesBundle === 'function') window.preloadModulesPagesBundle = preloadModulesPagesBundle;
  window.openStudyPathSetup = openStudyPathSetup;
}

document.addEventListener('click',event=>{
  const launch=event.target.closest?.('[data-study-path-start]');
  if(!launch||state.screen!=='subjectHome')return;
  const value=launch.getAttribute('data-study-path-start');
  if(value==='setup'){openStudyPathSetup();return;}
  const catalog=isRemoteModule()?state.remoteCatalog:null;
  const topics=studyPathTopics('mixed',catalog), unit=Number(value);
  const topic=topics.find(item=>item.unitKey===unit&&item.questionCount);
  if(!topic)return;
  requestStudyPathQuiz({catalog,subject:state.currentSubject,placement:state.curriculumRoute?.placementId,
    owner:getUserId(),generation:authGeneration,navigation:_navigationEpoch},'mixed',topics,[unit],Math.min(20,topic.questionCount));
});

function studyPathPlatforms(catalog=null) {
  const topics=studyPathTopics('mixed',catalog).filter(topic=>topic.questionCount);
  const action=(key,label)=>`<button type="button" class="mora-path-action" data-study-path-start="${key}">${label}</button>`;
  return {
    mastery:topics.map(topic=>({key:topic.unitKey,label:topic.label,count:topic.questionCount,
      completed:topic.questions?.every(q=>Object.hasOwn(answerHistory,q.id)),actions:action(topic.unitKey,'Open unit practice')})),
    mixed:topics.length?{key:'mixed-setup',label:'Mixed practice',actions:action('setup','Set up quiz')}:null
  };
}

function renderPaperDockActions(item, catalog, startLabel) {
  const startBtn = `<button type="button" class="mora-path-action" data-remote-entry="${escapeHTML(item.id)}" data-remote-bucket="${escapeHTML(item.bucket)}">${startLabel}</button>`;
  if (!window.MoraPublishedCache) return startBtn;
  const dlSvg = '<svg viewBox="0 0 16 16" width="15" height="15" fill="none" aria-hidden="true"><path d="M8 2.5v7.5m0 0-3-3m3 3 3-3M2.5 12.5h11" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const okSvg = '<svg viewBox="0 0 16 16" width="15" height="15" fill="none" aria-hidden="true"><path d="M3.2 8.4 6.5 11.7 13 4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const rmSvg = '<svg viewBox="0 0 16 16" width="15" height="15" fill="none" aria-hidden="true"><path d="M4.2 4.2l7.6 7.6M11.8 4.2l-7.6 7.6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  if (catalog?.status === 'offline') {
    return `<div class="mora-path-dock-actions">${startBtn}<span class="mora-path-offline-btn is-saved is-offline-locked" aria-label="Saved offline">${okSvg}<span>Saved</span></span></div>`;
  }
  const saved = Boolean(item.cached);
  if (saved && !item.downloading) {
    return `<div class="mora-path-dock-actions">${startBtn}<button type="button" class="mora-path-offline-btn is-saved is-removable" data-remote-unsave="${escapeHTML(item.id)}" data-remote-bucket="${escapeHTML(item.bucket)}" aria-label="Remove offline copy" title="Click to remove offline copy"><span class="mora-offline-state-saved">${okSvg}<span>Saved</span></span><span class="mora-offline-state-remove" aria-hidden="true">${rmSvg}<span>Remove</span></span></button></div>`;
  }
  const label = item.downloading ? 'Saving…' : item.savedVersionId ? 'Update' : 'Save offline';
  const title = item.savedVersionId ? 'Update offline copy' : 'Save paper for offline use';
  const saveBtn = `<button type="button" class="mora-path-offline-btn" data-remote-download="${escapeHTML(item.id)}" data-remote-bucket="${escapeHTML(item.bucket)}"${item.downloading ? ' disabled' : ''} title="${title}">${dlSvg}<span>${label}</span></button>`;
  return `<div class="mora-path-dock-actions">${startBtn}${saveBtn}</div>`;
}

function renderSubjectHome() {
  if (isRemoteModule()) return renderRemoteSubjectHome();
  const s = subj();
  const catalog = state.remoteCatalog;
  const remoteActive = Boolean(state.curriculumRoute?.placementId && state.curriculumRoute.placementId === catalog?.placementId);
  if (remoteActive && catalog?.view === 'papers') return renderRemoteSubjectHome();
  if(window.MoraDesktopUI?.modulePath){
    const key=s.key||state.currentSubject;
    const action=(attributes,label)=>`<button type="button" class="mora-path-action" ${attributes}>${label}</button>`;
    const normalizePaperMatch = value => String(value || '').toLowerCase().replace(/\s+/g, ' ').trim();
    const authoredPaperMap = new Map((catalog?.authored?.papers || []).map(paper => [paper.id, paper]));
    const remoteReady = remoteActive && ['ready', 'offline'].includes(catalog?.status);
    const remotePapers = remoteReady
      ? (catalog.entries || []).filter(item => item.bucket === 'pastPaper').map(item => {
          const authored = authoredPaperMap.get(item.id);
          return {
            key: item.id,
            year: authored?.paper_key || item.label,
            label: item.label,
            count: item.questionCount,
            sortOrder: Number.isInteger(authored?.sort_order) ? authored.sort_order : undefined,
            completed: false,
            actions: renderPaperDockActions(item, catalog, 'Start paper')
          };
        })
      : [];
    const remoteMatchKeys = new Set();
    for (const rp of remotePapers) {
      if (rp.year) remoteMatchKeys.add(normalizePaperMatch(rp.year));
      if (rp.label) remoteMatchKeys.add(normalizePaperMatch(rp.label));
    }
    const legacyPapers = [...new Set(s.pastPaper.map(q=>q.year))]
      .filter(year => !remoteMatchKeys.has(normalizePaperMatch(year)))
      .map(year => {
        const pool = getPastPaperPoolByYear(year, s);
        return {
          key: year,
          year,
          label: year || 'Past paper',
          count: pool.length,
          completed: pool.every(q => Object.hasOwn(answerHistory, q.id)),
          actions: action(`data-paper="${escapeHTML(year)}" onclick="startPaper(this.dataset.paper)"`, 'Start paper')
        };
      });
    const papers = [...remotePapers, ...legacyPapers];
    const localBlocked=window.location?.protocol==='http:'&&(window.location.hostname==='127.0.0.1'||window.location.hostname==='localhost')&&
      typeof SUPABASE_URL==='string'&&/^https:\/\//.test(SUPABASE_URL)&&/[?&]remoteContent=0(?:&|$)/.test(window.location.search||'');
    const nonPaperPublished = remoteReady && (catalog.entries || []).some(item => item.bucket !== 'pastPaper');
    const remoteError = remoteActive && catalog?.status === 'error' && !localBlocked;
    const noticeHtml = (nonPaperPublished
        ? '<details class="mora-path-notice"><summary>Published quizzes</summary>' + renderRemoteCatalogCards('pastUnit') + '</details>'
        : '') +
      (remoteError
        ? '<p class="mora-path-notice" role="status">Published questions could not load right now. <button type="button" data-remote-retry>Retry</button></p>'
        : '');
    const targetPapers = remoteReady
      ? (catalog.entries || []).filter(item => item.bucket === 'targetNormal' || item.bucket === 'targetHard').map(item => {
          const authored = authoredPaperMap.get(item.id) || (catalog?.authored?.units || []).find(u => u.id === item.id);
          const count = item.questionCount;
          return {
            key: `${item.bucket}:${item.id}`,
            year: authored?.paper_key || item.label,
            label: item.label,
            count,
            detail: `${count} ${count === 1 ? 'question' : 'questions'} · ${item.bucket === 'targetHard' ? 'Hard target' : 'Target set'}`,
            sortOrder: Number.isInteger(authored?.sort_order) ? authored.sort_order : undefined,
            completed: false,
            actions: renderPaperDockActions(item, catalog, 'Start target paper')
          };
        })
      : [];
    return window.MoraDesktopUI.modulePath({key,placement:state.curriculumRoute?.placementId,label:s.label,description:s.desc,
      ...studyPathPlatforms(),papers,targetPapers,
      notice:noticeHtml,
      archiveActions:''});
  }
  return renderPageRecovery('This module could not load', 'Reload to open the study path again.');
}

function renderRemoteSubjectHome() {
  const route=state.curriculumRoute;
  const info=window.MoraCurriculum?.getModuleInfo(state.currentSubject,route?.placementId);
  if(!info)return renderPageRecovery('This module is unavailable', 'Reload to check the published module again.');
  const view=state.remoteCatalog?.view;
  const catalog=state.remoteCatalog;
  if(window.MoraDesktopUI?.modulePath&&(!view||view==='home')){
    const entries=Array.isArray(catalog?.entries)?catalog.entries:[];
    const authoredPapers=new Map((catalog?.authored?.papers||[]).map(paper=>[paper.id,paper]));
    const authoredUnits=new Map((catalog?.authored?.units||[]).map(u=>[u.id,u]));
    const papers=entries.filter(item=>item.bucket==='pastPaper').map(item=>{
      const authored=authoredPapers.get(item.id);
      return {key:item.id,
        year:authored?.paper_key,label:item.label,count:item.questionCount,
        sortOrder:Number.isInteger(authored?.sort_order)?authored.sort_order:undefined,
        actions:renderPaperDockActions(item,catalog,'Start paper')};
    });
    const targetPapers=entries.filter(item=>item.bucket==='targetNormal'||item.bucket==='targetHard').map(item=>{
      const authored=authoredPapers.get(item.id)||authoredUnits.get(item.id);
      const count=item.questionCount;
      return {key:`${item.bucket}:${item.id}`,
        year:authored?.paper_key||item.label,label:item.label,count,
        detail:`${count} ${count===1?'question':'questions'} · ${item.bucket==='targetHard'?'Hard target':'Target set'}`,
        sortOrder:Number.isInteger(authored?.sort_order)?authored.sort_order:undefined,
        actions:renderPaperDockActions(item,catalog,'Start target paper')};
    });
    return window.MoraDesktopUI.modulePath({key:state.currentSubject,placement:route?.placementId,label:info.label,description:'',papers,targetPapers,
      ...studyPathPlatforms(catalog),
      notice:remoteSourceNotice(catalog)+(catalog?.status==='offline'?'<p class="mora-path-notice" role="status">Offline: showing saved copies. <button type="button" data-remote-retry>Retry connection</button></p>':'')+
        (catalog?.status==='error'?'<p class="mora-path-notice" role="status">Published questions could not load right now. <button type="button" data-remote-retry>Retry</button></p>':'')+
        (state.v2LoadError?'<p role="alert">'+escapeHTML(state.v2LoadError)+'</p>':'')+
        (!entries.length&&catalog?.status==='ready'?'<p class="mora-path-notice"><button type="button" data-remote-retry>Refresh published content</button></p>':''),
      archiveActions:''});
  }
  const practiceTitle={units:'Past Paper Questions',targetNormal:'Normal Target Questions',targetHard:'Hard Target Questions'}[view];
  if(window.MoraDesktopUI?.modulePage&&!practiceTitle)return window.MoraDesktopUI.modulePage({key:state.currentSubject,label:info.label,description:info.desc||'Choose a paper or practice mode.',cards:remoteSourceNotice(catalog)+renderRemoteModeMenu()});
  const artwork=practiceTitle?'':'<span class="compact-module-art">'+(window.MoraDesktopUI?.moduleArtwork?.(state.currentSubject,info.label)||'')+'</span>';
  return '<div class="header">'+artwork+'<div class="header-badge" style="'+remoteMenuPresentation().style+'color:var(--card-color);border-color:var(--card-color);">'+
    escapeHTML(info.label)+'</div><h1>'+escapeHTML(practiceTitle||info.label)+'</h1><p>'+escapeHTML(practiceTitle?
      'Practice by unit using verified published questions.':info.desc||'')+'</p></div>'+
    remoteSourceNotice(catalog)+renderRemoteModeMenu();
}

function remoteMenuPresentation(kind){
  const info=window.MoraCurriculum?.getModuleInfo(state.currentSubject,state.curriculumRoute?.placementId);
  // Only validated hex colours enter style attributes; labels remain escaped text.
  const moduleColor=/^#[0-9a-f]{6}$/i.test(info?.color||'')?info.color:'#63d7e7';
  const color=kind==='papers'||kind==='pastPaper'?'#7fa3ff':
    kind==='targets'||kind==='targetNormal'?'#43d7ff':kind==='targetHard'?'#f87171':moduleColor;
  const icon={unitwise:'UW',units:'PP',pastUnit:'Unit',papers:'FP',pastPaper:'Paper',
    targets:'TQ',targetNormal:'NT',targetHard:'HT'}[kind]||'Unit';
  return {style:'--card-color:'+color+';--card-shadow:'+color+'22;',icon,color};
}

function remotePracticeState(){
  const catalog=state.remoteCatalog,groups=remoteMenuUnits(),selected=catalog?.selectedUnitIds||[];
  const sources=new Set(groups.filter(u=>selected.includes(u.unitKey)).flatMap(u=>u.sources));
  const rows=(catalog?.entries||[]).filter(e=>sources.has(e));
  const questions=window.MoraPublishedMenu.index(rows,selected);
  const ready=catalog?.progressStatus==='ready'&&catalog.progressOwner===getUserId()&&catalog.progressGeneration===authGeneration;
  const progress=ready?window.MoraPublishedMenu.progress(rows,catalog.progressAnswers,selected):{};
  const done=questions.filter(q=>progress[q.id]?.completed).length;
  const mode=catalog?.practiceMode||'standard';
  const eligible=mode==='weak'?questions.filter(q=>progress[q.id]?.automatic&&progress[q.id].correct===false).length:
    mode==='standard'&&done<questions.length?questions.length-done:mode==='smart'&&ready?
      (window.MoraSmart?questions.length:window.MoraPublishedMenu.selectQuestions(questions,progress,'smart',5000,window._appSettings||{},()=>.5).length):questions.length;
  return {groups,rows,questions,progress,done,ready,mode,eligible};
}

function renderRemotePracticeSetup(){
  const catalog=state.remoteCatalog,p=remotePracticeState(),presentation=remoteMenuPresentation(catalog.view);
  const selected=catalog.selectedUnitIds||[],count=catalog.practiceCount||20;
  const chips=p.groups.map(unit=>{
    const questions=window.MoraPublishedMenu.index(unit.sources,[unit.unitKey]);
    const progress=p.ready?window.MoraPublishedMenu.progress(unit.sources,catalog.progressAnswers,[unit.unitKey]):{};
    const answered=questions.filter(q=>progress[q.id]?.completed).length;
    return '<button type="button" class="unit-chip '+(selected.includes(unit.unitKey)?'selected ':'')+(!unit.questionCount?'disabled':'')+
      '" '+(!unit.questionCount?'disabled':'data-remote-unit-select="'+unit.unitKey+'" aria-pressed="'+selected.includes(unit.unitKey)+'"')+
      '><span class="unit-chip-code">Unit '+String(unit.unitKey).padStart(2,'0')+'</span><span class="unit-chip-title">'+escapeHTML(unit.label)+
      '</span><span class="unit-chip-meta">'+(!unit.questionCount?'Coming soon':p.ready?answered+'/'+unit.questionCount+' answered':unit.questionCount+' questions')+'</span></button>';
  }).join('');
  const presets=[20,50,100].map(n=>'<button type="button" class="question-count-chip '+(count===n?'selected':'')+
    '" data-remote-count="'+n+'">'+n+'</button>').join('');
  const manual=p.questions.filter(q=>['manual','self_mark'].includes(q.grading?.answer?.mode)).length;
  return '<div class="unit-chip-panel published-practice-setup" style="--unit-accent:'+presentation.color+';">'+
    '<div class="published-unit-heading"><h2>Select Units</h2><div><button class="btn-home" data-remote-units-all>Select All</button> '+
    '<button class="btn-home" data-remote-units-none>Deselect All</button></div></div><div class="unit-chip-grid">'+chips+'</div>'+
    '<div class="unit-chip-hint">Select one unit to browse or save its sources offline. Select multiple units for a mixed quiz.</div>'+
    (selected.length===1?'<div class="unit-chip-actions"><button data-remote-browse-unit="'+selected[0]+'">Show Selected Unit</button><button data-remote-save-unit="'+selected[0]+'"'+
      (catalog.status==='offline'||catalog.savingUnit?' disabled':'')+'>'+(catalog.status==='offline'?'Sources saved offline':catalog.savingUnit?'Saving sources…':'Save sources offline')+'</button></div>':'')+'</div>'+
    '<div class="mode-row">'+[['standard','Standard'],['weak','Weak Areas'],['smart','Smart']].map(([mode,label])=>
      '<button type="button" class="mode-btn '+(p.mode===mode?'active':'')+'" data-remote-practice-mode="'+mode+'" aria-pressed="'+(p.mode===mode)+'"'+
      (mode!=='standard'&&!p.ready?' disabled':'')+'>'+label+'</button>').join('')+'</div>'+
    '<p class="published-practice-status" role="status">'+(p.ready?(p.questions.length-p.done)+' unseen of '+p.questions.length+' questions'+
      (p.mode==='weak'?' · '+p.eligible+' wrong automatically marked questions':''):
      catalog.progressStatus==='loading'?'Loading your progress…':'Progress unavailable; Standard uses all selected questions. <button class="btn-home" data-remote-progress-retry>Retry progress</button>')+'</p>'+
    (manual?'<p class="unit-chip-hint">'+manual+' written/self-marked questions; practice credit stays separate from automatic scores.</p>':'')+
    '<div class="question-count-picker" style="--count-accent:'+presentation.color+';"><div class="question-count-head"><strong>Questions</strong><small>'+p.eligible+' available</small></div>'+
    '<div class="question-count-options">'+presets+'<label class="question-count-custom '+(![20,50,100].includes(count)?'selected':'')+'">Custom '+
    '<input type="number" min="1" max="5000" value="'+count+'" data-remote-count-custom aria-label="Custom question count"></label></div></div>'+
    '<button type="button" class="start-btn" style="background:'+presentation.color+';" data-remote-units-start'+
    (!p.eligible||!selected.length||(!p.ready&&(p.mode!=='standard'||catalog.progressStatus==='loading'))?' disabled':'')+'>Start Quiz →</button>';
}

function remoteMenuUnits(){
  const catalog=state.remoteCatalog;
  const bucket=['targetNormal','targetHard'].includes(catalog?.view)?catalog.view:'pastUnit';
  return window.MoraPublishedMenu.unitGroups(catalog?.entries||[],catalog?.authored,bucket);
}

function remoteFlaggedSelection() {
  const catalog=state.remoteCatalog;
  if (window._appSettings?.flags_enabled===false || typeof getFlaggedIds!=='function' ||
      !['ready','offline'].includes(catalog?.status) || catalog.placementId!==state.curriculumRoute?.placementId)
    return {rows:[],count:0};
  const flagged=getFlaggedIds(state.currentSubject), ids=new Set();
  const rows=catalog.entries.filter(row=>{
    const matches=(row.questionIndex||[]).filter(q=>flagged.has(q.id)&&!ids.has(q.id));
    for(const q of matches)ids.add(q.id);
    return matches.length>0;
  });
  return {rows,count:ids.size};
}

function renderRemoteFlaggedAction() {
  const {count}=remoteFlaggedSelection();
  return count ? '<div class="mora-path-notice"><button type="button" class="mora-path-action" '+
    'data-remote-flagged-start>Practice Flagged <span>(' + count + ')</span></button></div>' : '';
}

async function startRemoteFlagged(id) {
  if(state.screen!=='subjectHome')return;
  if(typeof dbLoadFlags==='function' && typeof getFlaggedIds==='function'){
    const cached=getFlaggedIds(state.currentSubject);
    if(!cached.size || (id && !cached.has(id))){
      const generation=authGeneration,navigation=_navigationEpoch;
      await dbLoadFlags(state.currentSubject).catch(()=>{});
      if(generation!==authGeneration||navigation!==_navigationEpoch||state.screen!=='subjectHome')return;
    }
  }
  if(globalThis.navigator?.onLine===false&&state.remoteCatalog?.status==='ready'){
    const generation=authGeneration,navigation=_navigationEpoch;
    await loadRemoteCatalog();
    if(generation!==authGeneration||navigation!==_navigationEpoch||state.screen!=='subjectHome')return;
    if(!remoteFlaggedSelection().count){
      state.v2LoadError='No flagged questions are available in your saved offline copies.';
      renderApp();return;
    }
  }
  const selected=remoteFlaggedSelection();
  const rows=id?selected.rows.filter(row=>row.questionIndex.some(q=>q.id===id)):selected.rows;
  const count=id?(rows.length?1:0):selected.count;
  if(!count)return;
  if(count>5000){
    state.v2LoadError='This module has more than 5,000 available flagged questions. Unflag some before starting.';
    renderApp();return;
  }
  state.appMode='pastpaper';
  await startV2Quiz(false,rows,false,null,{mode:'practice',count,selectionMode:'flagged',flagId:id});
}

function renderRemoteModeMenu(){
  const catalog=state.remoteCatalog;
  if(!['ready','offline'].includes(catalog?.status))return renderRemoteCatalogCards();
  const entries=catalog.entries,view=catalog.view||'home';
  const card=(title,description,dest,count)=>{
    const presentation=remoteMenuPresentation(dest);
    return '<button type="button" class="mode-card quiz-mode-card subject-mode-card published-mode-card'+
      (!count?' coming-soon-card':'')+'" style="'+presentation.style+'"'+
      (!count?' disabled aria-disabled="true"':' data-remote-view="'+dest+'"')+
      '><div class="subject-mode-icon" aria-hidden="true">'+presentation.icon+'</div><h2>'+title+'</h2><p>'+description+
      '</p><div class="subject-mode-meta">'+(count?count+' questions':'Coming soon')+'</div></button>';
  };
  const count=buckets=>window.MoraPublishedMenu.count(entries.filter(e=>buckets.includes(e.bucket)));
  const grid=cards=>'<div class="quiz-mode-grid subject-mode-grid">'+cards+'</div>';
  const notice=catalog.status==='offline'?'<p role="status">Offline: showing verified saved copies.</p>':'';
  if(view==='home')return notice+renderRemoteFlaggedAction()+(state.v2LoadError?'<p role="alert">'+escapeHTML(state.v2LoadError)+'</p>':'')+grid(
    card('Unit-wise Papers','Practice by unit, including target questions.','unitwise',count(['pastUnit','pastPaper','targetNormal','targetHard']))+
    card('Full Past Papers','Attempt complete papers by batch or year.','papers',count(['pastPaper'])));
  if(view==='unitwise')return notice+'<h2>Unit-wise Papers</h2>'+grid(
    card('Past Paper Questions','Choose units from the published past papers.','units',count(['pastUnit','pastPaper']))+
    card('Target Questions','Normal and hard curated unit practice.','targets',count(['targetNormal','targetHard'])));
  if(view==='targets')return notice+'<h2>Target Questions</h2>'+grid(
    card('Normal Target Questions','Choose units from the normal target bank.','targetNormal',count(['targetNormal']))+
    card('Hard Target Questions','Choose units from the hard target bank.','targetHard',count(['targetHard'])));
  if(view==='papers')return notice+'<h2>Full Past Papers</h2>'+renderRemoteCatalogCards('pastPaper');
  // Download the original immutable sources, not a duplicated unit bank.
  const sources=entries.filter(e=>view==='units'?['pastUnit','pastPaper'].includes(e.bucket):e.bucket===view);
  return notice+renderRemotePracticeSetup()+
    '<details><summary>Source papers and offline downloads</summary>'+sources.map(e=>renderRemoteCatalogCards(e.bucket,e.id)).join('')+'</details>'+
    (state.v2LoadError?'<p role="alert">'+escapeHTML(state.v2LoadError)+'</p>':'');
}

async function startRemoteUnits(unitKeys,options=null){
  const catalog=state.remoteCatalog,groups=remoteMenuUnits();
  if(!unitKeys.length||unitKeys.some(key=>!groups.some(u=>u.unitKey===key&&u.questionCount)))return;
  const wanted=new Set(unitKeys),sources=new Set(groups.filter(u=>wanted.has(u.unitKey)).flatMap(u=>u.sources));
  const rows=catalog.entries.filter(row=>sources.has(row));
  if(rows.length>(window.MoraPublishedContent.maxSources||100)){
    state.v2LoadError='This selection exceeds the supported catalog size. Refresh the module or open its papers individually.';
    renderApp();return;
  }
  state.appMode=['targetNormal','targetHard'].includes(catalog.view)?'target':'pastpaper';
  await startV2Quiz(false,rows,false,unitKeys,options);
}

function requestRemoteStart(rows,unitKeys=null,useSaved=false){
  const catalog=state.remoteCatalog;
  if(!catalog||state.screen!=='subjectHome')return;
  const first=Array.isArray(rows)?rows[0]:rows;if(!first)return;
  _remoteQuizStart={catalog,rows,moduleKey:state.currentSubject,unitKeys:unitKeys?.slice(),useSaved,owner:getUserId(),generation:authGeneration,
    navigation:_navigationEpoch,view:catalog.view,selectionMode:catalog.practiceMode||'standard',count:catalog.practiceCount||20};
  state.appMode=unitKeys?(['targetNormal','targetHard'].includes(catalog.view)?'target':'pastpaper'):
    first.bucket==='pastPaper'?'fullpaper':first.bucket.startsWith('target')?'target':'pastpaper';
  _pendingExamMode=false;
  showModePickerModal(state.appMode);
}

async function saveRemoteUnitSources(group){
  const catalog=state.remoteCatalog;
  if(catalog?.savingUnit||catalog?.status!=='ready')return;
  catalog.savingUnit=true;
  try{
    for(const row of group.sources){
      if(state.remoteCatalog!==catalog||state.screen!=='subjectHome')break;
      await downloadRemoteEntry(row.id,row.bucket);
      if(catalog.downloadError)break;
    }
  }finally{catalog.savingUnit=false;if(state.remoteCatalog===catalog)renderApp();}
}

async function browseRemoteUnit(unitKey){
  const catalog=state.remoteCatalog,key=state.currentSubject,generation=authGeneration,owner=getUserId();
  const group=remoteMenuUnits().find(u=>u.unitKey===unitKey&&u.questionCount);
  if(!group)return;
  if(group.sources.length>(window.MoraPublishedContent.maxSources||100)){state.v2LoadError='This unit exceeds the supported catalog size. Refresh the module or open its papers individually.';renderApp();return;}
  const dialog=document.createElement('dialog');dialog.className='published-browse-dialog';
  dialog.setAttribute('aria-label','Selected unit questions');
  const title=document.createElement('h2');title.textContent=group.label;
  const note=document.createElement('p');note.textContent='Browse only — no answers or progress are saved.';
  const close=document.createElement('button');close.className='btn-home';close.textContent='Close';
  const host=document.createElement('div');host.textContent='Loading verified questions…';
  const nav=document.createElement('div');nav.className='published-browse-nav';
  dialog.append(close,title,note,nav,host);document.body.append(dialog);dialog.showModal();
  let entry=null,position=0,mountRequest=0;
  const cleanup=()=>{mountRequest++;entry?.release();entry=null;dialog.remove();window.removeEventListener('popstate',leave);};
  const leave=()=>{dialog.close();cleanup();};
  close.addEventListener('click',leave);dialog.addEventListener('close',cleanup,{once:true});
  window.addEventListener('popstate',leave,{once:true});
  const current=()=>dialog.isConnected&&state.remoteCatalog===catalog&&state.currentSubject===key&&
    generation===authGeneration&&owner===getUserId()&&state.screen==='subjectHome';
  try{
    const loaded=[];
    try{for(const row of group.sources){
      const scope={project:SUPABASE_URL,moduleKey:key,placementId:row.placementId,bucket:row.bucket,entryId:row.id};
      const item=catalog.status==='offline'?await window.MoraPublishedCache.openCached(scope):
        await window.MoraPublishedContent.loadVersion(scope,row.versionId,publishedContentTransport);
      if(!current()){item.release();for(const prior of loaded)prior.release();return;}
      if(item.versionId!==row.versionId){item.release();throw Error('OFFLINE_VERSION_CHANGED');}
      loaded.push(window.MoraPublishedMenu.selectUnits(item,[unitKey]));
    }entry=loaded.length===1?loaded[0]:window.MoraPublishedContent.combineEntries(loaded);
    }catch(error){for(const item of loaded)item.release();throw error;}
    if(!current()){entry.release();entry=null;return;}
    const renderer=await import('/js/question_renderer.js?v=328');
    async function draw(){
      const request=++mountRequest;if(!current()||!entry)return;
      nav.replaceChildren();host.textContent='Loading question…';
      const q=entry.questions[position],own=entry.entryFor?.(q)||entry;
      for(const [label,delta] of [['Previous',-1],['Next',1]]){
        const button=document.createElement('button');button.className='btn-home';button.textContent=label;
        button.disabled=position+delta<0||position+delta>=entry.questions.length;
        button.addEventListener('click',()=>{position+=delta;draw();});nav.append(button);
      }
      const counter=document.createElement('span');counter.textContent=(position+1)+' / '+entry.questions.length;nav.append(counter);
      try{
        const images=Object.fromEntries(await Promise.all(own.questionAssets(q).map(async id=>[id,{...own.images[id],src:await own.image(id)}])));
        if(!current()||request!==mountRequest)return;
        const context={images,stimuli:own.stimuli},options={questionNumber:position+1,locked:true,hideControls:true,disablePlaygrounds:!(typeof isLivePlaygroundsEnabled==='function'&&isLivePlaygroundsEnabled())};
        renderer.renderQuestion(host,q,context,options);
        const reveal=document.createElement('button');reveal.className='btn-home';reveal.textContent='Reveal answer';
        reveal.addEventListener('click',()=>{
          const manual=['manual','self_mark'].includes(q.answer.mode);
          const api=renderer.renderQuestion(host,q,context,{...options,response:manual?undefined:q.answer.value});
          api.showExplanation();
          const answer=document.createElement('p');answer.textContent=manual?'Written response — review the model answer/explanation.':
            q.answer.mode==='matching'?'Correct pairs are displayed above.':'Answer: '+JSON.stringify(q.answer.value);host.append(answer);
        });host.append(reveal);
      }catch(_){if(current()&&request===mountRequest){host.textContent='Could not load this question or its images.';
        const retry=document.createElement('button');retry.className='btn-home';retry.textContent='Retry';retry.addEventListener('click',draw);host.append(retry);}}
    }
    await draw();
  }catch(_){if(current()){host.textContent='Could not load the verified unit. Close and try again.';}else cleanup();}
}

function renderRemoteCatalogCards(){
  const [bucketFilter=null,entryFilter=null]=arguments;
  const catalog=state.remoteCatalog;
  const rows=['ready','offline'].includes(catalog?.status) ? catalog.entries.filter(item=>
    (!bucketFilter||item.bucket===bucketFilter)&&(!entryFilter||item.id===entryFilter)).map(item=>{
    const presentation=remoteMenuPresentation(item.bucket);
    return '<div class="topic-card published-entry-card" style="'+presentation.style+'"><div class="tc-icon" aria-hidden="true">'+
    presentation.icon+'</div><strong>'+escapeHTML(item.label)+'</strong><span class="subject-mode-meta">'+
    (item.bucket==='pastPaper'?'Full paper':'Unit practice')+
    (Number.isSafeInteger(item.questionCount)?' · '+item.questionCount+' questions':'')+'</span><div class="published-entry-actions">'+
    (item.bucket==='pastUnit'&&!bucketFilter?'<label><input type="checkbox" data-remote-select="'+escapeHTML(item.id)+
      '"'+(catalog.selectedUnitIds?.includes(item.id)?' checked':'')+'> Select for mixed practice</label> ':'')+
    '<button type="button" class="btn-home" data-remote-entry="'+escapeHTML(item.id)+
    '" data-remote-bucket="'+escapeHTML(item.bucket)+'">Start</button> '+
    (catalog?.status==='offline' ? '<span>Saved offline</span>' :
      '<button type="button" class="btn-home" data-remote-download="'+escapeHTML(item.id)+
      '" data-remote-bucket="'+escapeHTML(item.bucket)+'"'+
      (item.downloading?' disabled':'')+'>'+
      (item.downloading?'Saving…':item.cached?'Saved offline':item.savedVersionId?'Update offline':'Save offline')+'</button>'+
      (item.savedVersionId?' <button type="button" class="btn-home" data-remote-entry="'+escapeHTML(item.id)+
        '" data-remote-bucket="'+escapeHTML(item.bucket)+
        '" data-remote-saved>Open saved '+(item.cached?'copy':'version')+'</button>':'') )+
    '</div></div>';}).join('') : '';
  const notice=catalog?.status==='error'
    ? '<p role="alert">Could not check published content. <button type="button" data-remote-retry>Retry</button></p>'
    : catalog?.status==='loading' || !catalog
      ? '<p role="status">Checking published content…</p>'
      : (catalog?.status==='offline'?'<p role="status">Offline: showing saved copies. <button type="button" data-remote-retry>Retry connection</button></p>':'')+
        (rows || '<p>No free published quizzes are available for this placement yet. <button type="button" data-remote-retry>Refresh</button></p>');
  return remoteSourceNotice(catalog)+(state.v2LoadError?'<p role="alert">'+escapeHTML(state.v2LoadError)+'</p>':'')+
    (catalog?.downloadError?'<p role="alert">'+escapeHTML(catalog.downloadError)+'</p>':'')+
    '<div class="topic-grid">'+notice+'</div>'+
    (!bucketFilter&&['ready','offline'].includes(catalog?.status)&&catalog?.selectedUnitIds?.length>1?'<button type="button" data-remote-start-selected>Start selected units ('+
      catalog.selectedUnitIds.length+')</button>':'');
}

function remoteSourceNotice(catalog){
  if(!catalog?.failed?.length)return '';
  const labels=catalog.failed.map(item=>escapeHTML(item.label)).join(', ');
  return '<p role="status" class="mora-path-notice">Unavailable sources: '+labels+
    '. Related mixed quizzes are paused. <button type="button" data-remote-retry>Retry missing sources</button></p>';
}

function renderPastpaperHome() {
  return renderSubjectHome();
}

function renderPaperHome() {
  const s = subj();
  // Sort: in-progress first, then not started, then completed
  const allPapers = [...new Set(s.pastPaper.map(q => q.year))].sort().sort((a, b) => {
    const aQs = s.pastPaper.filter(q => q.year === a);
    const bQs = s.pastPaper.filter(q => q.year === b);
    const aD  = aQs.filter(q => Object.keys(answerHistory).includes(q.id)).length;
    const bD  = bQs.filter(q => Object.keys(answerHistory).includes(q.id)).length;
    const aComplete = aQs.length > 0 && aD === aQs.length;
    const bComplete = bQs.length > 0 && bD === bQs.length;
    const aProgress = aD > 0 && !aComplete;
    const bProgress = bD > 0 && !bComplete;
    if (aComplete !== bComplete) return aComplete ? 1 : -1;
    if (aProgress !== bProgress) return aProgress ? -1 : 1;
    return String(a).localeCompare(String(b));
  });
  const answered = Object.keys(answerHistory);
  const paperCards = allPapers.length === 0
    ? '<p style="color:var(--text-muted);text-align:center;padding:2rem;">No full past papers loaded yet. Use quiz_manager.py to import questions.</p>'
    : allPapers.map(yr => {
        const yQs  = s.pastPaper.filter(q => q.year === yr);
        const done = yQs.filter(q => answered.includes(q.id)).length;
        const pct  = yQs.length > 0 ? Math.round((done / yQs.length) * 100) : 0;
        const allDone = done === yQs.length && yQs.length > 0;
        const statusColor = allDone ? 'var(--correct)' : (done > 0 ? 'var(--accent-light)' : 'var(--text-muted)');
        const statusText  = allDone ? '&#10003; Completed' : (done > 0 ? done + ' answered' : 'Not started');
        const yrSafe  = escapeHTML(yr);
        const yrTitle = yr + ' Past Paper';
        // Wrapper: card on top, "Show Full Paper" button below — completely separate, no event conflict
        return '<div style="display:flex;flex-direction:column;gap:6px;">'
          + '<div class="topic-card full-paper-card" data-paper="' + yrSafe + '" onclick="startPaper(this.dataset.paper)" style="cursor:pointer;--card-color:' + s.color + ';--card-shadow:' + s.color + '22;margin-bottom:0;">'
          +   '<span class="tc-count">' + done + '/' + yQs.length + '</span>'
          +   '<div class="tc-icon">Paper</div>'
          +   '<h3>' + yrSafe + '</h3>'
          +   '<div class="paper-card-meta">' + yQs.length + ' questions</div>'
          +   '<div class="paper-card-progress">'
          +     '<div style="width:' + pct + '%;background:' + (allDone ? 'var(--correct)' : 'var(--accent)') + ';"></div>'
          +   '</div>'
          +   '<div class="paper-card-status" style="color:' + statusColor + ';">' + statusText + '</div>'
          + '</div>'
          + (done > 0
              ? '<button data-paper="' + yrSafe + '" data-label="' + escapeHTML(yrTitle) + '" onclick="confirmResetProgress(\'paper\',this.dataset.paper,this.dataset.label)"'
              +   ' style="width:100%;background:transparent;border:1px solid var(--border);border-radius:10px;color:var(--text-muted);font-size:0.78rem;padding:7px 0;cursor:pointer;font-family:inherit;display:flex;align-items:center;justify-content:center;gap:5px;transition:background 0.15s,border-color 0.15s,color 0.15s;"'
              +   ' onmouseover="this.style.background=\'var(--surface)\';this.style.borderColor=\'#f87171\';this.style.color=\'#f87171\'"'
              +   ' onmouseout="this.style.background=\'transparent\';this.style.borderColor=\'var(--border)\';this.style.color=\'var(--text-muted)\'">Reset Progress</button>'
              : '')
          + '<div class="paper-card-actions">'
          + '<button data-token="pastPaper_year_' + yrSafe + '" data-title="' + escapeHTML(yrTitle) + '" data-back="paperHome"'
          +   ' onclick="showViewAllConfirm(this.dataset.token,this.dataset.title,this.dataset.back)"'
          +   ' class="paper-secondary-action"'
          +   ' onmouseover="this.style.background=\'var(--surface)\';this.style.borderColor=\'' + s.color + '\';this.style.color=\'' + s.color + '\'"'
          +   ' onmouseout="this.style.background=\'var(--surface2)\';this.style.borderColor=\'var(--border)\';this.style.color=\'var(--text-muted)\'">'
          +   '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="3"/></svg>'
          +   ' Show Full Paper'
          + '</button>'
          + _offlineBtn('paper', s.key, yr)
          + '</div>'
          + '</div>';
      }).join('');

  return window.MoraDesktopUI?.paperPage({key:s.key||state.currentSubject,label:s.label,cards:paperCards})
    || renderPageRecovery('Past papers could not load', 'Reload to check the paper archive again.');
}

function renderAllDone() {
  const s = subj();
  const mode = state.allDoneMode || state.appMode;
  const modeMeta = getQuizModeMeta(mode);
  const isTarget = !!modeMeta.isTarget;
  const totalQ = isTarget ? targetPoolForSubject(s).length : pastPool().length;
  const answered = Object.keys(answerHistory).filter(id => {
    const pool = isTarget ? targetPoolForSubject(s) : pastPool();
    return pool.some(q => q.id === id);
  });
  const correct = answered.filter(id => answerHistory[id] && answerHistory[id].correct).length;
  const pct = totalQ > 0 ? Math.round((correct/totalQ)*100) : 0;

  // Build full review of all answered questions
  const pool = isTarget ? targetPoolForSubject(s) : pastPool();
  const reviewItems = pool.filter(q => answerHistory[q.id]).map((q,i) => {
    const ah = answerHistory[q.id];
    const isCorrect = ah.correct;
    const bg = isCorrect ? 'var(--correct-bg)' : 'var(--wrong-bg)';
    const bdr = isCorrect ? 'var(--correct-border)' : 'var(--wrong-border)';
    const icon = isCorrect ? '✓' : '✗';
    const ic = isCorrect ? 'var(--correct)' : 'var(--wrong)';
    return `<div style="background:${bg};border:1px solid ${bdr};border-radius:12px;padding:1rem 1.2rem;margin-bottom:8px;font-size:0.86rem;">
      <div style="font-weight:600;margin-bottom:5px;color:${ic};">${icon} Q${i+1}. ${q.text.replace(/\n/g,'<br>')}</div>
      <div style="color:var(--text-muted);">Your answer: <strong style="color:${ic};">${q.opts[savedAnswerIndex(q, ah)] ?? 'Unavailable (legacy answer)'}</strong></div>
      ${!isCorrect ? `<div style="color:var(--text-muted);">Correct: <strong style="color:var(--correct);">${q.opts[q.ans]}</strong></div>` : ''}
      <div style="font-size:0.8rem;color:#888;margin-top:6px;border-top:1px solid #333;padding-top:6px;">${q.exp}</div>
    </div>`;
  }).join('');

  return `
  <div style="text-align:center;padding:2rem 0 1rem;">
    <div style="font-size:3.5rem;margin-bottom:1rem;">🏆</div>
    <h1 style="margin-bottom:0.5rem;color:${s.color};">All Questions Completed!</h1>
    <p style="color:var(--text-muted);margin-bottom:1.5rem;">You've answered every ${modeMeta.completionQuestionLabel} question in <strong style="color:${s.color};">${escapeHTML(s.label)}</strong>. Here's your complete record.</p>
    <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-bottom:1.5rem;">
      <div style="background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:1rem 1.5rem;min-width:100px;">
        <div style="font-size:1.8rem;font-weight:700;color:${s.color};font-family:'DM Mono',monospace;">${answered.length}</div>
        <div style="font-size:0.75rem;color:var(--text-muted);">Answered</div>
      </div>
      <div style="background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:1rem 1.5rem;min-width:100px;">
        <div style="font-size:1.8rem;font-weight:700;color:var(--correct);font-family:'DM Mono',monospace;">${correct}</div>
        <div style="font-size:0.75rem;color:var(--text-muted);">Correct</div>
      </div>
      <div style="background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:1rem 1.5rem;min-width:100px;">
        <div style="font-size:1.8rem;font-weight:700;color:var(--wrong);font-family:'DM Mono',monospace;">${answered.length - correct}</div>
        <div style="font-size:0.75rem;color:var(--text-muted);">Incorrect</div>
      </div>
      <div style="background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:1rem 1.5rem;min-width:100px;">
        <div style="font-size:1.8rem;font-weight:700;color:#fbbf24;font-family:'DM Mono',monospace;">${pct}%</div>
        <div style="font-size:0.75rem;color:var(--text-muted);">Overall Score</div>
      </div>
    </div>
    <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-bottom:2rem;">
      <button onclick="state.screen='${getQuizModeSetupScreen()}';renderApp()" style="background:var(--surface2);border:1px solid var(--border);border-radius:10px;color:var(--text);padding:0.7rem 1.3rem;cursor:pointer;">← Back to module</button>
    </div>
  </div>
  <div style="text-align:left;">
    <h2 style="font-size:1.1rem;margin-bottom:1rem;color:var(--text-muted);">Complete Review</h2>
    ${reviewItems || '<p style="color:var(--text-muted);text-align:center;">No answers recorded yet.</p>'}
  </div>`;
}


// ── Question Directory ───────────────────────────────────────────────────────
const MoraDirectoryData = window.MoraDirectoryData;
if (!MoraDirectoryData) {
  throw new Error('MoraDirectoryData must load before quiz_app.js');
}
var ensureDirectoryDataLoaded = MoraDirectoryData.ensureDirectoryDataLoaded;
var directoryRecords = MoraDirectoryData.directoryRecords;

function filteredDirectoryRecords() {
  const query = String(state.directoryQuery || '').trim().toLowerCase();
  return directoryRecords().filter(row => {
    if (state.directorySubject !== 'all' && row.subjectKey !== state.directorySubject) return false;
    if (state.directorySource !== 'all' && row.source !== state.directorySource) return false;
    if (!query) return true;
    const q = row.q;
    const haystack = [
      row.subjectLabel, row.sourceLabel, row.unitLabel, row.year, q.id, cleanDisplayText(q.text), cleanDisplayText(q.exp),
      ...(Array.isArray(q.opts) ? q.opts.map(cleanDisplayText) : [])
    ].join(' ').toLowerCase();
    return haystack.includes(query);
  });
}

function renderDirectoryResults() {
  const allRows = filteredDirectoryRecords();
  const rows = allRows.slice(0, 120);
  const total = allRows.length;
  const blockBridge = window.MoraQuestionRenderBridge;
  blockBridge?.clearDirectoryQuestions?.();
  if (rows.some(row => isSyntheticDevQuestion(row.q))) enableDevBlockRendering();
  if (!rows.length) return '<div class="directory-empty">No matching questions found.</div>';
  return rows.map((row, rowIndex) => {
    const q = row.q;
    const open = state.directoryOpenId === row.id;
    const renderBody = row.published ? escapeHTML : renderTextBlock;
    const blockRenderPlan = open && !row.published
      ? (blockBridge?.prepareDirectoryQuestion?.(q, `directory-${rowIndex}-${row.id}`) || {})
      : {};
    const blockRenderKey = escapeHTML(blockRenderPlan.key || '');
    const meta = [
      row.subjectLabel,
      row.sourceLabel,
      row.unit ? `Unit ${String(row.unit).padStart(2, '0')}` : '',
      row.year || ''
    ].filter(Boolean).join(' · ');
    const imageButtonHtml = q.img
      ? `<button class="directory-image-btn" data-image="${escapeHTML(rootAssetPath(q.img))}" onclick="openImgViewer(this.dataset.image)">Open image</button>`
      : '';
    const flatQuestionBodyHtml = `
      ${(typeof visibleQuestionContext==='function'?visibleQuestionContext(q):q.context) ? `<div class="q-context" style="margin-bottom:0.6rem;"><pre>${renderLegacyHTML(cleanDisplayText((typeof visibleQuestionContext==='function'?visibleQuestionContext(q):q.context)))}</pre></div>` : ''}
      ${imageButtonHtml}
      <div>${renderBody(q.text)}</div>
    `;
    const questionBodyHtml = blockRenderPlan.hasBody
      ? `<div class="directory-question" data-mora-block-render="body" data-mora-block-scope="directory" data-mora-block-key="${blockRenderKey}">${flatQuestionBodyHtml}</div>`
      : `${imageButtonHtml}<div class="directory-question">${renderBody(q.text)}</div>`;
    const flatExplanationHtml = renderBody(q.exp || '');
    const explanationBodyHtml = blockRenderPlan.hasExplanation
      ? `<div data-mora-block-render="explanation" data-mora-block-scope="directory" data-mora-block-key="${blockRenderKey}">${flatExplanationHtml}</div>`
      : flatExplanationHtml;
    const explanationHtml = (q.exp || blockRenderPlan.hasExplanation)
      ? `<div class="directory-exp"><strong>Explanation</strong><br>${explanationBodyHtml}</div>`
      : '';
    return `<article class="directory-row mora-math-scope ${open ? 'open' : ''}" style="--row-accent:${row.color};">
      <button class="directory-row-head" data-record-id="${escapeHTML(row.id)}" onclick="toggleDirectoryQuestion(this.dataset.recordId)">
        <span class="directory-meta">${escapeHTML(meta)}</span>
        <strong>${escapeHTML(cleanDisplayText(q.text).slice(0,260))}${String(q.text || '').length > 260 ? '...' : ''}</strong>
      </button>
      ${open ? `<div class="directory-detail">
        ${questionBodyHtml}
        ${Array.isArray(q.opts) ? `<div class="directory-options">${q.opts.map((opt, i) =>
          `<div class="${i === q.ans ? 'correct' : ''}"><span>${String.fromCharCode(65+i)}</span>${renderBody(opt)}</div>`
        ).join('')}</div>` : ''}
        ${explanationHtml}
        <button class="directory-ask" data-record-id="${escapeHTML(row.id)}" onclick="askJanudaFromDirectory(this.dataset.recordId)">Ask Januda Ayya</button>
      </div>` : ''}
    </article>`;
  }).join('') + (total > rows.length ? `<div class="directory-empty">Showing first ${rows.length} of ${total}. Narrow the search to see more.</div>` : '');
}

function toggleDirectoryQuestion(recordId) {
  state.directoryOpenId = state.directoryOpenId === recordId ? '' : recordId;
  renderApp();
}

function askJanudaFromDirectory(recordId) {
  const row = directoryRecords().find(r => r.id === recordId);
  if (!row) return;
  openJanudaChat();
  const input = document.getElementById('chatInput');
  if (input) {
    const q = row.q;
    input.value = `Explain this ${row.sourceLabel} question clearly:\n\n${q.text}\n\nOptions:\n${(q.opts || []).map((o, i) => `${String.fromCharCode(65+i)}. ${o}`).join('\n')}`;
    input.focus();
  }
}

function updateDirectoryFilter(key, value) {
  state[key] = value;
  state.directoryOpenId = '';
  const results = document.getElementById('directoryResults');
  if (results) {
    const rows = filteredDirectoryRecords();
    const count = document.querySelector('.directory-count');
    if (count) count.textContent = `${rows.length} matching question${rows.length === 1 ? '' : 's'}`;
    results.innerHTML = renderDirectoryResults();
    hydrateBlockRenderSurface('hydrateDirectory', results);
    setTimeout(renderMath, 40);
  } else {
    renderApp();
  }
}

async function renderQuestionDirectoryPage() {
  const epoch=_renderEpoch,generation=authGeneration;
  const result=await ensureDirectoryDataLoaded(()=>epoch===_renderEpoch && generation===authGeneration);
  const subjects=new Map(Object.entries(SUBJECTS));
  for(const row of directoryRecords())if(row.published)subjects.set(row.subjectKey,{label:row.subjectLabel});
  const rows = filteredDirectoryRecords();
  return `
  <div class="header" style="padding:2rem 0 1.2rem;">
    <div class="header-badge" style="background:var(--pill-bg);border-color:var(--border);color:var(--accent-light);">QD - Search</div>
    <h1 style="margin-bottom:0.5rem;">Question Directory</h1>
    <p>Search questions, answers, explanations, units, and papers without starting a quiz.</p>
  </div>
  <div class="directory-shell">
      ${result?.incomplete?'<p role="status">Some published questions are unavailable. Results may be incomplete.</p>':''}
    <div class="directory-controls">
      <input class="directory-search" value="${escapeHTML(state.directoryQuery)}" placeholder="Search questions, formulas, years, units..."
        oninput="updateDirectoryFilter('directoryQuery', this.value)">
      <select onchange="updateDirectoryFilter('directorySubject', this.value)">
        <option value="all" ${state.directorySubject === 'all' ? 'selected' : ''}>All subjects</option>
        ${[...subjects].map(([key, s]) => `<option value="${escapeHTML(key)}" ${state.directorySubject === key ? 'selected' : ''}>${escapeHTML(s.label)}</option>`).join('')}
      </select>
      <select onchange="updateDirectoryFilter('directorySource', this.value)">
        <option value="all" ${state.directorySource === 'all' ? 'selected' : ''}>All banks</option>
        <option value="pastUnit" ${state.directorySource === 'pastUnit' ? 'selected' : ''}>Unit-wise Past Paper</option>
        <option value="pastPaper" ${state.directorySource === 'pastPaper' ? 'selected' : ''}>Full Past Paper</option>
        <option value="targetNormal" ${state.directorySource === 'targetNormal' ? 'selected' : ''}>Normal Target</option>
        <option value="targetHard" ${state.directorySource === 'targetHard' ? 'selected' : ''}>Hard Target</option>
      </select>
    </div>
    <div class="directory-count">${rows.length} matching question${rows.length === 1 ? '' : 's'}</div>
    <div id="directoryResults">${renderDirectoryResults()}</div>
  </div>`;
}

// ── Admin Page ────────────────────────────────────────────────────────────────
function lookupQuestion(questionId) {
  for (const key of Object.keys(SUBJECTS)) {
    const s = SUBJECTS[key];
    for (const pool of [s.pastUnit, s.pastPaper, s.targetNormal, s.targetHard]) {
      const q = pool.find(q => q.id === questionId);
      if (q) return q;
    }
  }
  return null;
}

function _adminToggle(key, currentVal, label, hint) {
  const on = currentVal === true || currentVal === 'true';
  return `
  <div class="admin-setting-row admin-setting-switch-row">
    <div>
      <div class="admin-setting-label">${label}</div>
      ${hint ? `<div class="admin-setting-hint">${hint}</div>` : ''}
    </div>
    <button type="button" class="mora-admin-switch" role="switch" aria-label="${label}" aria-checked="${on}" onclick="adminToggleSetting('${key}',${!on})">
      <span aria-hidden="true"></span>
    </button>
  </div>`;
}

function _adminCheckboxGroup(key, currentArr, options, label, hint) {
  const arr = Array.isArray(currentArr) ? currentArr : [];
  const checks = options.map(([val, lbl]) => `
    <label>
      <input type="checkbox" ${arr.includes(val)?'checked':''} onchange="adminToggleArraySetting('${key}','${val}',this.checked)">
      ${lbl}
    </label>`).join('');
  return `
  <fieldset class="admin-setting-row admin-setting-options">
    <legend class="admin-setting-label">${label}</legend>
    ${hint ? `<div class="admin-setting-hint">${hint}</div>` : ''}
    <div>${checks}</div>
  </fieldset>`;
}

function _adminWeightInput(key, val, label) {
  return `<div class="admin-setting-card" style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:8px 10px;">
    <div class="admin-setting-hint" style="font-size:0.74rem;color:var(--text-muted);margin-bottom:4px;">${label}</div>
    <input type="number" min="0" max="10" step="1" value="${Number(val)}"
      onchange="adminSaveNumberSetting('${key}',this.value)"
      style="width:100%;background:transparent;border:none;color:var(--text);font-size:1.1rem;font-weight:700;font-family:'DM Mono',monospace;text-align:center;outline:none;">
  </div>`;
}

async function adminSaveNumberSetting(key, rawVal) {
  const val = Math.max(0, Math.min(10, Math.round(Number(rawVal))));
  await dbSaveAppSetting(key, val);
}
window.adminSaveNumberSetting = adminSaveNumberSetting;

function renderAdminSettings() {
  const cfg = window._appSettings || {};
  return `
  <section class="mora-admin-settings">
    <h2 class="mora-admin-page-title">Settings</h2>
    <p class="mora-admin-description">Changes apply immediately for all users.</p>
    <div class="mora-admin-grid admin-settings-grid">
    <section class="mora-admin-card"><h3>Quiz experience</h3>
      ${_adminToggle('exam_mode_enabled', cfg.exam_mode_enabled ?? true,
          'Exam Mode',
          'Show the Practice / Exam mode picker before starting a past paper quiz')}
      ${_adminCheckboxGroup('exam_mode_modes', cfg.exam_mode_modes ?? defaultExamModeKeys(),
          quizModeAdminOptions(defaultExamModeKeys()),
          'Exam Mode applies to',
          'Which quiz types offer the Exam option')}
      ${_adminToggle('timer_enabled', cfg.timer_enabled ?? true,
          'Timer Setup',
          'Show the timer picker before quiz starts. Disable this for instant quiz starts.')}
      ${_adminToggle('flags_enabled', cfg.flags_enabled ?? true,
          'Question Flags',
          'Allow users to flag questions for later review')}
    </section><div class="mora-admin-stack"><section class="mora-admin-card"><h3>Leaderboard</h3>
      ${_adminToggle('leaderboard_public', cfg.leaderboard_public ?? true,
          'Public Leaderboard',
          'Show leaderboard to all users (including guests)')}
      ${_adminCheckboxGroup('leaderboard_modes', cfg.leaderboard_modes ?? ['pastpaper','target'],
          quizModeAdminOptions(['pastpaper','target','fullpaper']),
          'Overall leaderboard counts',
          'Full Papers are excluded by default. The separate Past Paper Accuracy board always uses unit-wise past paper quizzes.')}

      </section><section class="mora-admin-card">
        <div class="mora-admin-card-heading"><h3>Smart Practice</h3><span class="mora-admin-status">Read-only</span></div>
        <p>Wrong answers add 2 difficulty points, up to 10. Correct answers reduce difficulty by 30%.
        Priority is 1 + difficulty; unseen questions have priority 5. Mistake history is retained.</p>
      </section></div>
    </div>
  </section>`;
}

function adminConfirmResetHistory(userId, displayName) {
  document.getElementById('adminResetDlg')?.remove();
  document.body.insertAdjacentHTML('beforeend', `
    <div id="adminResetDlg" class="guest-auth-overlay" onclick="if(event.target===this)document.getElementById('adminResetDlg')?.remove()">
      <div class="mora-admin-modal-card">
        <button type="button" class="auth-close mora-admin-modal-close" aria-label="Close" onclick="document.getElementById('adminResetDlg')?.remove()">×</button>
        <span class="mora-admin-status is-blocked">Destructive action</span>
        <h2 class="mora-admin-modal-title">Reset history for ${lpEscape(displayName)}?</h2>
        <p class="mora-admin-modal-copy">
          This permanently deletes all quiz sessions, answer history, performance data, achievements, and flags for this account.
          <strong>This cannot be undone.</strong>
        </p>
        <div class="guest-auth-actions mora-admin-modal-actions">
          <button type="button" id="adminResetConfirmBtn" class="mora-admin-danger-btn">Yes, Reset Everything</button>
          <button type="button" class="mora-admin-cancel-btn" onclick="document.getElementById('adminResetDlg')?.remove()">Cancel</button>
        </div>
      </div>
    </div>
  `);
  document.getElementById('adminResetConfirmBtn')?.addEventListener('click', () => {
    adminDoResetHistory(userId, displayName);
  }, { once: true });
}
window.adminConfirmResetHistory = adminConfirmResetHistory;
document.addEventListener('click', event => {
  const button = event.target.closest?.('[data-admin-reset-user]');
  if (!button) return;
  adminConfirmResetHistory(button.dataset.adminResetUser, button.dataset.adminResetName);
});

async function adminDoResetHistory(userId, displayName) {
  document.getElementById('adminResetDlg')?.remove();
  try {
    await dbAdminResetUserHistory(userId);
    // Show toast
    showAuthToast(`History reset for ${displayName}`);
    // Refresh admin page
    const app = document.getElementById('app');
    if (app) {
      app.innerHTML = '<div style="text-align:center;padding:3rem;color:var(--text-muted);">Refreshing…</div>';
      renderAsyncPage(renderAdminPage(), html => { app.innerHTML = html; window.MoraAdminTabs.mount(); applyScrollReveal(); });
    }
  } catch(e) {
    alert('Reset failed: ' + (e.message || e));
  }
}
window.adminDoResetHistory = adminDoResetHistory;

async function adminToggleSetting(key, value) {
  await dbSaveAppSetting(key, value);
  // Re-render admin page to reflect new state
  const app = document.getElementById('app');
  if (app) {
    app.innerHTML = '<div style="text-align:center;padding:3rem;color:var(--text-muted);">Saving…</div>';
    renderAsyncPage(renderAdminPage(), html => { app.innerHTML = html; window.MoraAdminTabs.mount(); });
  }
}
window.adminToggleSetting = adminToggleSetting;

async function adminToggleArraySetting(key, val, checked) {
  const arr = Array.isArray(window._appSettings?.[key]) ? [...window._appSettings[key]] : [];
  if (checked && !arr.includes(val)) arr.push(val);
  if (!checked) { const i = arr.indexOf(val); if (i >= 0) arr.splice(i, 1); }
  await dbSaveAppSetting(key, arr);
  const app = document.getElementById('app');
  if (app) {
    app.innerHTML = '<div style="text-align:center;padding:3rem;color:var(--text-muted);">Saving…</div>';
    renderAsyncPage(renderAdminPage(), html => { app.innerHTML = html; window.MoraAdminTabs.mount(); });
  }
}
window.adminToggleArraySetting = adminToggleArraySetting;

async function renderAdminPage() {
  return window.MoraAdminTabs.render();
}

async function renderAdminStatistics() {
  if (!isAdmin()) return '<div style="text-align:center;padding:4rem;color:#f87171;">Access denied.</div>';

  let overview, users, missed, activity, guests;
  try {
    await ensureAllSubjectData();
    [overview, users, missed, activity, guests] = await Promise.all([
      dbAdminOverview(),
      dbAdminUserStats(),
      dbAdminMostMissed(15),
      dbAdminDailyActivity(),
      dbAdminGuestStats().catch(() => ({}))
    ]);
  } catch(e) { throw e; }

  const globalAcc = overview.total_questions > 0
    ? Math.round(overview.total_correct / overview.total_questions * 100) : 0;

  function statCard(val, lbl, tone = 'neutral') {
    return `<div class="admin-metric" data-tone="${tone}">
      <div class="admin-metric-top">
        <div class="admin-metric-label">${lbl}</div>
        <span class="admin-metric-dot" aria-hidden="true"></span>
      </div>
      <div class="admin-metric-value">${val}</div>
    </div>`;
  }

  // User rows
  const userRows = users.map((u) => {
    const accTone = !u.total_q ? '' : u.accuracy >= 70 ? 'is-ready' : u.accuracy >= 50 ? 'is-pending' : 'is-blocked';
    const lastActive = u.last_active ? new Date(u.last_active).toLocaleDateString() : '—';
    const safeName = lpEscape(u.display_name || 'this user');
    const safeId   = lpEscape(u.user_id);
    return `<tr>
      <td class="admin-cell-strong">${lpEscape(u.display_name || '—')}</td>
      <td class="admin-cell-muted">${lpEscape(u.email || '—')}</td>
      <td class="admin-cell-num">${u.quizzes}</td>
      <td class="admin-cell-num">${u.total_q}</td>
      <td class="admin-cell-num">${u.total_q ? `<span class="mora-admin-status ${accTone}">${u.accuracy}%</span>` : '<span class="admin-cell-muted">—</span>'}</td>
      <td class="admin-cell-right admin-cell-muted">${lastActive}</td>
      <td class="admin-cell-actions">
        <button type="button" data-admin-reset-user="${safeId}" data-admin-reset-name="${safeName}"
          title="Reset all quiz history for this user">Reset</button>
        <button type="button" data-admin-intake-user="${safeId}" data-admin-intake-name="${safeName}">Correct batch</button>
      </td>
    </tr>`;
  }).join('');

  // Activity bar chart (last 14 days)
  const activityDays = activity.slice(0, 14).reverse();
  const maxQ = Math.max(...activityDays.map(d => Number(d.questions)), 1);
  const activityBars = activityDays.map(d => {
    const h = Math.round(Number(d.questions) / maxQ * 72);
    const label = new Date(d.day).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    return `<div class="admin-activity-col">
      <div class="admin-activity-count">${d.quizzes}</div>
      <div class="admin-activity-track">
        <div class="admin-activity-fill" style="height:${h}px;"></div>
      </div>
      <div class="admin-activity-day">${label}</div>
    </div>`;
  }).join('');

  return `
  <section class="admin-statistics">
  <div class="admin-stats-tabs">
    <button onclick="window.switchAdminStatsTab('overview')" type="button" aria-pressed="true" id="tab-btn-overview">Overview</button>
    <button onclick="window.switchAdminStatsTab('users')" type="button" aria-pressed="false" id="tab-btn-users">Users</button>
    <button onclick="window.switchAdminStatsTab('missed')" type="button" aria-pressed="false" id="tab-btn-missed">Most Missed</button>
    <button onclick="window.switchAdminStatsTab('guests')" type="button" aria-pressed="false" id="tab-btn-guests">Guests</button>
  </div>

  <div id="stats-panel-overview" class="stats-panel" style="display:block;">
    <div class="admin-metric-grid">
      ${statCard(overview.total_users, 'Total Users', 'neutral')}
      ${statCard(overview.active_7d, 'Active (7d)', 'emerald')}
      ${statCard(overview.active_30d, 'Active (30d)', 'violet')}
      ${statCard(overview.total_quizzes, 'Total Quizzes', 'amber')}
      ${statCard(globalAcc + '%', 'Overall Accuracy', globalAcc >= 60 ? 'emerald' : 'danger')}
      ${statCard(overview.quizzes_today, 'Today', 'neutral')}
    </div>
    ${activityDays.length > 0 ? `
    <div class="admin-surface admin-activity-card">
      <div class="admin-surface-head">
        <div>
          <h3>Quiz activity</h3>
          <p class="admin-surface-sub">Questions volume and completed quizzes per day</p>
        </div>
        <span class="admin-pill-tag">Last 14 days</span>
      </div>
      <div class="admin-activity-bars">${activityBars}</div>
      <div class="admin-surface-foot">Numbers above bars show quizzes completed that day</div>
    </div>` : ''}
  </div>

  <div id="stats-panel-users" class="stats-panel" style="display:none;">
    ${users.length > 0 ? `
    <div class="admin-surface admin-table-card">
      <div class="admin-surface-head">
        <div>
          <h3>All users</h3>
          <p class="admin-surface-sub">Registered learners and intake actions</p>
        </div>
        <span class="admin-pill-tag">${users.length} registered</span>
      </div>
      <div class="admin-table-scroll">
        <table class="admin-table">
          <thead><tr>
            <th>Name</th>
            <th>Email</th>
            <th class="is-center">Quizzes</th>
            <th class="is-center">Questions</th>
            <th class="is-center">Accuracy</th>
            <th class="is-right">Last Active</th>
            <th class="is-center">Actions</th>
          </tr></thead>
          <tbody>${userRows}</tbody>
        </table>
      </div>
    </div>` : '<div class="admin-surface admin-empty-box">No users yet.</div>'}
  </div>

  <div id="stats-panel-missed" class="stats-panel" style="display:none;">
    ${missed.length > 0 ? `
    <div class="admin-surface admin-table-card">
      <div class="admin-surface-head">
        <div>
          <h3>Most missed questions</h3>
          <p class="admin-surface-sub">Globally lowest accuracy (min. 2 attempts)</p>
        </div>
      </div>
      <div class="admin-table-scroll">
        <table class="admin-table admin-table-fixed">
          <thead><tr>
            <th style="width:110px;">ID</th>
            <th>Question Preview</th>
            <th class="is-center" style="width:92px;">Attempts</th>
            <th class="is-center" style="width:96px;">Accuracy</th>
          </tr></thead>
          <tbody>
            ${missed.map(r => {
              const q = lookupQuestion(r.question_id);
              const preview = (q ? q.text || q.id : r.question_id) || '';
              const previewStr = String(preview).replace(/\n/g, ' ');
              const accTone = r.accuracy < 30 ? 'is-blocked' : r.accuracy < 50 ? 'is-pending' : 'is-ready';
              return `<tr>
                <td class="admin-cell-mono admin-cell-ellipsis" title="${lpEscape(r.question_id)}">${lpEscape(r.question_id)}</td>
                <td class="admin-cell-ellipsis" title="${lpEscape(previewStr)}">${lpEscape(previewStr)}</td>
                <td class="admin-cell-num">${r.total_attempts}</td>
                <td class="admin-cell-num"><span class="mora-admin-status ${accTone}">${r.accuracy}%</span></td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>` : '<div class="admin-surface admin-empty-box">No missed questions data available yet.</div>'}
  </div>

  <div id="stats-panel-guests" class="stats-panel" style="display:none;">
    ${(() => {
      const gAcc = guests.total_questions > 0 ? Math.round(guests.total_correct / guests.total_questions * 100) : 0;
      const convRate = guests.total_guests > 0 ? Math.round(guests.converted / guests.total_guests * 100) : 0;
      return guests.total_guests > 0 ? `
      <div class="admin-surface admin-table-card">
        <div class="admin-surface-head">
          <div>
            <h3>Guest users</h3>
            <p class="admin-surface-sub">Unregistered visitors</p>
          </div>
          <span class="admin-pill-tag">${guests.total_questions ?? 0} questions answered</span>
        </div>
        <div class="admin-metric-grid admin-guest-metrics">
          ${statCard(guests.total_guests,    'Unique Guests',    'neutral')}
          ${statCard(guests.active_7d,       'Active (7d)',      'emerald')}
          ${statCard(guests.active_30d,      'Active (30d)',     'violet')}
          ${statCard(guests.total_quizzes,   'Guest Quizzes',    'amber')}
          ${statCard(gAcc + '%',             'Avg Accuracy',     gAcc >= 60 ? 'emerald' : 'danger')}
          ${statCard(convRate + '%',         'Conversion Rate',  convRate >= 20 ? 'emerald' : 'amber')}
        </div>
        <div class="admin-surface-foot">
          Conversion rate measures guests who later created an account.
        </div>
      </div>` : '<div class="admin-surface admin-empty-box">No guest statistics available.</div>';
    })()}
  </div></section>
  `;
}

// ── View All Questions (browse mode) ─────────────────────────────────────────
// Answers are hidden by default; each question has a per-question reveal toggle.
function _vaReveal(idx) {
  const ans  = document.getElementById('va-ans-'  + idx);
  const btn  = document.getElementById('va-btn-'  + idx);
  if (!ans || !btn) return;
  const showing = ans.style.display !== 'none';
  ans.style.display  = showing ? 'none' : 'block';
  btn.innerHTML = showing
    ? '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:4px;"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="3"/></svg>Reveal Answer'
    : '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:4px;"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>Hide Answer';
}
window._vaReveal = _vaReveal;

function renderExamQuiz() {
  const s        = subj();
  const pages    = state.examPages;
  const pageIdx  = state.examCurrentPage;
  const page     = pages[pageIdx] || [];
  if (page.some(isSyntheticDevQuestion)) enableDevBlockRendering();
  const blockBridge = window.MoraQuestionRenderBridge;
  blockBridge?.clearExamQuestions?.();

  // Global index of first question on this page
  let globalStart = 0;
  for (let i = 0; i < pageIdx; i++) globalStart += pages[i].length;

  const totalAnswered = Object.keys(state.examAnswers).length;
  const total         = state.questions.length;
  const isFirst       = pageIdx === 0;
  const isLast        = pageIdx === pages.length - 1;
  const pageStart     = globalStart + 1;
  const pageEnd       = globalStart + page.length;

  const timerVal = state.countdownLimit > 0
    ? formatTime(state.countdownRemaining)
    : formatTime(state.timerSeconds);
  const timerColor = state.countdownLimit > 0 && state.countdownRemaining < 300
    ? '#f87171' : '#a0a8c8';

  const qCards = page.map((q, pIdx) => {
    const globalNum  = globalStart + pIdx + 1;
    const selectedOpt = state.examAnswers[q.id] ?? -1;
    const blockRenderPlan = blockBridge?.prepareExamQuestion?.(q, `exam-${globalNum}-${q.id || 'question'}`) || {};
    const blockRenderKey = escapeHTML(blockRenderPlan.key || '');
    const figureHtml = renderStudyFigure(q);
    const flatQuestionBodyHtml = `
      ${(typeof visibleQuestionContext==='function'?visibleQuestionContext(q):q.context) ? `<div class="q-context mora-question-source"><pre>${renderLegacyHTML(cleanDisplayText((typeof visibleQuestionContext==='function'?visibleQuestionContext(q):q.context)))}</pre></div>` : ''}
      <div class="q-text">${formatQuestionText(q.text)}</div>
    `;
    const questionBodyHtml = blockRenderPlan.hasBody
      ? `<div class="q-text" data-mora-block-render="body" data-mora-block-scope="exam" data-mora-block-key="${blockRenderKey}">${figureHtml}${flatQuestionBodyHtml}</div>`
      : flatQuestionBodyHtml;
    const opts = q.opts.map((opt, oi) => {
      const sel = oi === selectedOpt;
      return `<button class="exam-opt${sel?' exam-selected':''}" data-question-id="${escapeHTML(q.id)}" onclick="examSelectAnswer(this.dataset.questionId,${oi})">
        <span class="exam-opt-letter${sel?' sel':''}"> ${letters[oi]}</span>
        <span>${normalizePlainMathText(opt)}</span>
      </button>`;
    }).join('');

    return `
    <div class="exam-q-card mora-math-scope" id="eq-${escapeHTML(q.id)}">
      <div class="exam-q-meta">
        <span class="exam-q-num">Q${globalNum}</span>
        ${q.unit ? `<span class="q-tag ${unitClass(q.unit)}" style="font-size:0.7rem;">${unitTag(q.unit)}</span>` : ''}
        ${q.year ? `<span class="q-tag" style="font-size:0.7rem;">${escapeHTML(q.year)}</span>` : ''}
        ${q.hard ? `<span class="q-tag" style="background:#fff1f2;border-color:#fecdd3;color:#9f1239;font-size:0.7rem;">Hard</span>` : ''}
        ${selectedOpt >= 0 ? `<span style="margin-left:auto;background:var(--pill-bg);border:1px solid var(--border);color:var(--accent-light);border-radius:6px;font-size:0.7rem;padding:2px 8px;font-family:inherit;">✓ ${letters[selectedOpt]}</span>` : ''}
        ${window._appSettings?.flags_enabled !== false && !state.devBlockFixture ? `<button id="eflag-${escapeHTML(q.id)}" class="flag-btn${isFlagged(state.currentSubject,q.id)?' flagged':''}" data-subject="${escapeHTML(state.currentSubject)}" data-question-id="${escapeHTML(q.id)}" onclick="toggleFlagUI(this.dataset.subject,this.dataset.questionId)" title="Flag for review" style="margin-left:${selectedOpt>=0?'4px':'auto'};">!</button>` : ''}
      </div>
      <div class="mora-question-layout${q.img&&!blockRenderPlan.hasBody?' mora-question-with-figure':''}">
        ${blockRenderPlan.hasBody?'':figureHtml}
        <div class="mora-question-main">${questionBodyHtml}<div class="exam-opts">${opts}</div></div>
      </div>
    </div>`;
  }).join('');

  // Page dots — show up to 12 dots, collapse to numbers beyond that
  const dotNav = pages.length <= 12
    ? pages.map((_, i) => `<span class="exam-dot${i===pageIdx?' active':''}" onclick="examGoToPage(${i - pageIdx})" title="Page ${i+1}"></span>`).join('')
    : `<span style="font-size:0.78rem;color:var(--text-muted);font-family:'DM Mono',monospace;">${pageIdx+1} / ${pages.length}</span>`;

  return `
  <div class="exam-wrap">

    <div class="exam-header">
      <div class="exam-header-left">
        <span class="exam-badge">EXAM</span>
        <span class="exam-subject">${escapeHTML(s.label)}</span>
      </div>
      <div class="exam-header-right">
        <span class="exam-progress">${totalAnswered} / ${total} answered</span>
        <span style="font-family:'DM Mono',monospace;font-size:0.88rem;color:${timerColor};">${timerVal}</span>
        <button class="exam-submit-btn" onclick="submitExamConfirm()">Submit Paper</button>
      </div>
    </div>

    <div class="exam-page-indicator">
      Page ${pageIdx+1} of ${pages.length} &nbsp;·&nbsp; Questions ${pageStart}–${pageEnd}
    </div>

    <div class="exam-questions">${qCards}</div>

    <div class="exam-page-nav">
      <button class="exam-nav-btn" onclick="examGoToPage(-1)" ${isFirst?'disabled':''}>← Prev</button>
      <div class="exam-page-dots">${dotNav}</div>
      ${isLast
        ? `<button class="exam-nav-btn exam-nav-submit" onclick="submitExamConfirm()">Submit →</button>`
        : `<button class="exam-nav-btn" onclick="examGoToPage(1)">Next →</button>`}
    </div>

  </div>`;
}

function renderViewAll() {
  const s  = subj();
  const qs = state.viewAllQuestions;
  if (!qs || qs.length === 0) {
    return `<div style="text-align:center;padding:4rem 1rem;color:var(--text-muted);">No questions found.</div>`;
  }
  const title = state.viewAllTitle;

  const eyeIcon = `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:4px;"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="3"/></svg>`;
  if (qs.some(isSyntheticDevQuestion)) enableDevBlockRendering();
  const blockBridge = window.MoraQuestionRenderBridge;
  blockBridge?.clearViewAllQuestions?.();

  const items = qs.map((q, i) => {
    const prevAns = answerHistory[q.id];
    const blockRenderPlan = blockBridge?.prepareViewAllQuestion?.(q, `view-all-${i}-${q.id || 'question'}`) || {};
    const blockRenderKey = escapeHTML(blockRenderPlan.key || '');
    const flatQuestionBodyHtml = `
      ${(typeof visibleQuestionContext==='function'?visibleQuestionContext(q):q.context) ? `<div class="q-context" style="margin-bottom:0.7rem;"><pre>${renderLegacyHTML(cleanDisplayText((typeof visibleQuestionContext==='function'?visibleQuestionContext(q):q.context)))}</pre></div>` : ''}
      ${q.img ? `<div style="margin-bottom:0.8rem;text-align:center;">
        <img src="${escapeHTML(rootAssetPath(q.img))}" alt="${escapeHTML(q.imgAlt||'Figure')}"
          style="max-width:100%;max-height:220px;border-radius:8px;border:1px solid var(--border);background:#fff;padding:6px;cursor:zoom-in;"
          onclick="openImgViewer(this.src,this.alt,'')" title="Click to enlarge">
      </div>` : ''}
      <div class="q-text" style="margin-bottom:0.9rem;font-size:0.9rem;line-height:1.6;">${formatQuestionText(q.text)}</div>
    `;
    const questionBodyHtml = blockRenderPlan.hasBody
      ? `<div data-mora-block-render="body" data-mora-block-scope="view-all" data-mora-block-key="${blockRenderKey}">${flatQuestionBodyHtml}</div>`
      : flatQuestionBodyHtml;

    // Plain options — no highlighting (answers hidden until revealed)
    const optRows = q.opts.map((opt, oi) =>
      `<div style="display:flex;align-items:flex-start;gap:10px;padding:9px 12px;border-radius:10px;border:1px solid var(--border);background:var(--surface2);margin-bottom:6px;">
        <span style="min-width:22px;height:22px;border-radius:50%;background:var(--border);display:inline-flex;align-items:center;justify-content:center;font-size:0.72rem;font-weight:700;color:var(--text-muted);flex-shrink:0;">${letters[oi]}</span>
        <span style="color:var(--text);font-size:0.875rem;line-height:1.45;">${normalizePlainMathText(opt)}</span>
      </div>`
    ).join('');

    // Revealed answer section — correct option highlighted + explanation
    const revealRows = q.opts.map((opt, oi) => {
      const isCorrect = oi === q.ans;
      const wasPicked = prevAns && savedAnswerIndex(q, prevAns) === oi;
      const bg     = isCorrect ? 'var(--correct-bg)'  : (wasPicked ? 'var(--wrong-bg)'    : 'var(--surface2)');
      const border = isCorrect ? 'var(--correct-border)' : (wasPicked ? 'var(--wrong-border)' : 'var(--border)');
      const color  = isCorrect ? 'var(--correct)'     : (wasPicked ? 'var(--wrong)'       : 'var(--text-muted)');
      const weight = isCorrect ? '600' : '400';
      return `<div style="display:flex;align-items:flex-start;gap:10px;padding:9px 12px;border-radius:10px;border:1px solid ${border};background:${bg};margin-bottom:6px;">
        <span style="min-width:22px;height:22px;border-radius:50%;background:${isCorrect?'var(--correct)':'var(--border)'};display:inline-flex;align-items:center;justify-content:center;font-size:0.72rem;font-weight:700;color:${isCorrect?'#000':'var(--text-muted)'};flex-shrink:0;">${letters[oi]}</span>
        <span style="color:${color};font-weight:${weight};font-size:0.875rem;line-height:1.45;">${normalizePlainMathText(opt)}</span>
        ${isCorrect  ? `<span style="margin-left:auto;font-size:0.75rem;color:var(--correct);font-weight:700;flex-shrink:0;white-space:nowrap;">✓ Correct</span>` : ''}
        ${wasPicked && !isCorrect ? `<span style="margin-left:auto;font-size:0.75rem;color:var(--wrong);font-weight:700;flex-shrink:0;white-space:nowrap;">Your answer</span>` : ''}
      </div>`;
    }).join('');

    const flatExplanationHtml = renderLegacyHTML(cleanDisplayText(q.exp || ''));
    const explanationBodyHtml = blockRenderPlan.hasExplanation
      ? `<div data-mora-block-render="explanation" data-mora-block-scope="view-all" data-mora-block-key="${blockRenderKey}">${flatExplanationHtml}</div>`
      : flatExplanationHtml;
    const explanationHtml = (q.exp || blockRenderPlan.hasExplanation)
      ? `<div class="explanation" style="margin-top:8px;"><strong>Explanation</strong> ${explanationBodyHtml}</div>`
      : '';

    const seenBadge = prevAns
      ? `<span style="background:${prevAns.correct?'#0d2b1a':'#2b0d0d'};border:1px solid ${prevAns.correct?'#1a5c35':'#5c1a1a'};color:${prevAns.correct?'var(--correct)':'var(--wrong)'};border-radius:100px;font-size:0.7rem;font-weight:700;padding:2px 9px;">${prevAns.correct?'✓ Answered correctly':'✗ Answered incorrectly'}</span>`
      : '';

    return `
    <div class="mora-math-scope" style="background:var(--surface);border:1.5px solid var(--border);border-radius:16px;padding:1.3rem 1.4rem;margin-bottom:14px;">
      <div style="display:flex;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:0.8rem;">
        <span style="background:var(--surface2);border:1px solid var(--border);border-radius:6px;font-size:0.7rem;color:var(--text-muted);font-family:'DM Mono',monospace;padding:2px 8px;font-weight:600;">${i+1}</span>
        ${q.unit ? `<span class="q-tag ${unitClass(q.unit)}" style="font-size:0.7rem;">${unitTag(q.unit)}</span>` : ''}
        ${q.year ? `<span class="q-tag" style="font-size:0.7rem;">${escapeHTML(q.year)}</span>` : ''}
        ${q.hard ? `<span class="q-tag" style="background:#2b0808;border-color:#c0392b;color:#f87171;font-size:0.7rem;">Hard</span>` : ''}
        ${seenBadge}
      </div>
      ${questionBodyHtml}
      ${optRows}
      <button id="va-btn-${i}" onclick="_vaReveal(${i})"
        style="margin-top:10px;display:inline-flex;align-items:center;background:var(--surface2);border:1px solid var(--border);border-radius:9px;color:var(--text-muted);font-size:0.78rem;padding:6px 14px;cursor:pointer;font-family:inherit;transition:border-color 0.15s,color 0.15s;"
        onmouseover="this.style.borderColor='${s.color}';this.style.color='${s.color}'"
        onmouseout="this.style.borderColor='var(--border)';this.style.color='var(--text-muted)'"
      >${eyeIcon}Reveal Answer</button>
      <div id="va-ans-${i}" style="display:none;margin-top:10px;">
        ${revealRows}
        ${explanationHtml}
      </div>
    </div>`;
  }).join('');

  const canStart = !!state.viewAllToken;

  return `
  <div class="header" style="padding:1.8rem 0 1rem;">
    <div class="header-badge" style="background:${s.colorBg};border-color:${s.color}44;color:${s.color};">${escapeHTML(s.icon)} ${escapeHTML(s.label)}</div>
    <h1 style="margin-bottom:0.3rem;">${escapeHTML(title)}</h1>
    <p style="color:var(--text-muted);font-size:0.85rem;margin-bottom:${canStart?'1rem':'0'};">${qs.length} question${qs.length!==1?'s':''} · tap <strong style="color:var(--text);">Show Answer</strong> to reveal</p>
    ${canStart ? `<button onclick="startViewAllQuiz()"
      style="background:${s.color};color:#fff;border:none;border-radius:12px;padding:0.7rem 1.6rem;font-size:0.92rem;font-weight:700;cursor:pointer;font-family:inherit;display:inline-flex;align-items:center;gap:8px;transition:opacity 0.15s;"
      onmouseover="this.style.opacity='0.85'" onmouseout="this.style.opacity='1'">
      <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg>
      Start Quiz
    </button>` : ''}
  </div>
  <div style="margin-bottom:5rem;">${items}</div>
  ${canStart ? `
  <div style="position:sticky;bottom:1.2rem;text-align:center;">
    <button onclick="startViewAllQuiz()"
      style="background:${s.color};color:#fff;border:none;border-radius:100px;padding:0.75rem 2.2rem;font-size:0.95rem;font-weight:700;cursor:pointer;font-family:inherit;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 24px ${s.color}55;transition:opacity 0.15s;"
      onmouseover="this.style.opacity='0.85'" onmouseout="this.style.opacity='1'">
      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg>
      Start Quiz
    </button>
  </div>` : ''}`;
}

function renderHome() {
  return renderSubjectHome();
}

// GEMINI CHAT INTEGRATION
// ── Onboarding tooltip ───────────────────────────────────────────────────────
function markJanudaUsed() {
  try {
    localStorage.setItem('eq_januda_used', '1');
    localStorage.setItem('eq_januda_unused_answer_count', '0');
  } catch(e) {}
}

function hasUsedJanuda() {
  try {
    if (localStorage.getItem('eq_januda_used') === '1') return true;
  } catch(e) {}
  return chatState.messages.some(m => m.role === 'user');
}

function maybeNudgeJanuda() {
  let unansweredCount = 0;
  try {
    unansweredCount = parseInt(localStorage.getItem('eq_januda_unused_answer_count') || '0', 10) || 0;
    unansweredCount += 1;
    localStorage.setItem('eq_januda_unused_answer_count', String(unansweredCount));
  } catch(e) {
    unansweredCount = state.results.length;
  }
  if (unansweredCount < 20 || unansweredCount % 20 !== 0 || sessionStorage.getItem('janudaNudgeSeen_' + unansweredCount)) return;
  sessionStorage.setItem('janudaNudgeSeen_' + unansweredCount, '1');
  document.getElementById('janudaNudge')?.remove();
  document.body.insertAdjacentHTML('beforeend', `
    <div id="janudaNudge" class="januda-nudge">
      <div>
        <strong>20 questions in. Need a hand?</strong>
        <span>Ask Januda Ayya to explain any tricky question or option.</span>
      </div>
      <button onclick="openJanudaChat();document.getElementById('janudaNudge')?.remove()">Ask Januda</button>
      <button class="januda-nudge-close" onclick="document.getElementById('janudaNudge')?.remove()">×</button>
    </div>
  `);
  setTimeout(() => document.getElementById('janudaNudge')?.remove(), 9000);
}

function toggleChat() {
  syncJanudaOwner();
  chatState.isOpen = !chatState.isOpen;
  document.querySelector('.mora-mascot-launcher')?.setAttribute('aria-expanded',String(chatState.isOpen));
  const win = document.getElementById('chatWindow');
  if (!win) return;
  if (chatState.isOpen) {
    if (typeof v2ReactHelp !== 'undefined') v2ReactHelp?.close?.();
    win.style.display = 'flex';
    win.classList.add('open');
    window.syncChatDockState?.();
    document.getElementById('chatInput')?.focus();
    renderChatMessages();
    window.MoraChatMascot?.opened(chatState.isTyping);
  } else {
    // Release docked rail immediately so the question card glides wider in sync with Januda sliding out
    document.body?.classList?.remove?.('mora-chat-rail-open');
    // Full reset — strip all snap/maximize classes and all inline geometry
    const finishClose=()=>{
    if(chatState.isOpen)return;
    win.classList.remove('open', 'maximized', 'split-left', 'split-right', 'mora-chat-docked');
    document.body?.classList?.remove?.('mora-chat-rail-open');
    // Clear every inline style so CSS defaults (bottom:90px right:24px 360×500) take over
    ['top','left','right','bottom','width','height','maxHeight','borderRadius','overflow','transform','transition'].forEach(p => win.style[p] = '');
    // Restore app panel if it was shifted for split
    const app = document.getElementById('app');
    if (app) { app.style.marginLeft = ''; app.style.marginRight = ''; app.style.maxWidth = ''; app.style.zoom = ''; }
    // Reset zoom
    if (typeof window._chatResetZoom === 'function') window._chatResetZoom();
    // Sync internal window-management state to normal
    if (typeof window._chatWinForceNormal === 'function') window._chatWinForceNormal();
    win.style.display = 'none';
    window.MoraChatMascot?.closed();
    };
    if(window.MoraChatMascot?.closing)window.MoraChatMascot.closing().then(ok=>{if(ok)finishClose();});
    else finishClose();
  }
}

// ── Chat window resize ───────────────────────────────────────────────────────
function openJanudaChat(opts) {
  const win = document.getElementById('chatWindow');
  if (!win) return;
  if (typeof v2ReactHelp !== 'undefined') v2ReactHelp?.close?.();
  if (opts && opts.preferDock && win.dataset && win.dataset.chatPopout !== '1') {
    win.dataset.chatPopout = '0';
  }
  if (!chatState.isOpen) {
    toggleChat();
    return;
  }
  win.style.display = 'flex';
  win.classList.add('open');
  window.syncChatDockState?.();
  renderChatMessages();
  setTimeout(() => document.getElementById('chatInput')?.focus(), 100);
}

// Resize/geometry controls live in js/app_chat_controls.js.

function markdownToHTML(text) {
  // Step 1: Extract and protect LaTeX blocks with placeholders
  const latexTokens = [];
  let safe = String(text || '');
  // display math $$...$$
  safe = safe.replace(/\$\$([\s\S]+?)\$\$/g, (_, inner) => {
    latexTokens.push({ type: 'display', src: '$$' + inner + '$$' });
    return `%%LATEX${latexTokens.length - 1}%%`;
  });
  // inline math $...$  (not preceded by another $)
  safe = safe.replace(/(?<!\$)\$([^\$\n]+?)\$(?!\$)/g, (_, inner) => {
    latexTokens.push({ type: 'inline', src: '$' + inner + '$' });
    return `%%LATEX${latexTokens.length - 1}%%`;
  });
  // \(...\) inline
  safe = safe.replace(/\\\(([\s\S]+?)\\\)/g, (_, inner) => {
    latexTokens.push({ type: 'inline', src: '\\(' + inner + '\\)' });
    return `%%LATEX${latexTokens.length - 1}%%`;
  });
  // \[...\] display
  safe = safe.replace(/\\\[([\s\S]+?)\\\]/g, (_, inner) => {
    latexTokens.push({ type: 'display', src: '\\[' + inner + '\\]' });
    return `%%LATEX${latexTokens.length - 1}%%`;
  });

  // Step 2: Standard markdown processing on LaTeX-free text
  let html = safe
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    .replace(/```[\s\S]*?```/g, m => `<pre style="background:var(--bg);border:1px solid var(--border);border-radius:6px;padding:8px 10px;font-family:'DM Mono',monospace;font-size:0.8rem;overflow-x:auto;margin:4px 0;">${m.slice(3,-3).replace(/^[a-z]+\n/,'')}</pre>`)
    .replace(/`([^`]+)`/g,'<code style="background:var(--bg);border:1px solid var(--border);border-radius:4px;padding:1px 5px;font-family:\'DM Mono\',monospace;font-size:0.85em;">$1</code>')
    .replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')
    .replace(/\*(.+?)\*/g,'<em>$1</em>')
    .replace(/^### (.+)$/gm,'<div style="font-size:0.95rem;font-weight:700;color:var(--text);margin:10px 0 4px;">$1</div>')
    .replace(/^## (.+)$/gm,'<div style="font-size:1rem;font-weight:700;color:var(--text);margin:10px 0 4px;">$1</div>')
    .replace(/^---+$/gm,'<hr style="border:none;border-top:1px solid var(--border);margin:8px 0;">')
    .split('\n').map(line => line.trim() === '' ? '<br>' : `<p style="margin:3px 0;line-height:1.6;">${line}</p>`)
    .join('');

  // Restore as escaped text; HTML parsing decodes entities before KaTeX reads it.
  latexTokens.forEach((tok, i) => {
    html = html.replace(`%%LATEX${i}%%`, () => lpEscape(tok.src));
  });
  return html;
}

function stripHtmlToPlainText(html) {
  return String(html || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function janudaNodeHasMath(el) {
  if (!el) return false;
  const txt = el.textContent || '';
  return /(\$|\\\(|\\\[)/.test(txt) || Boolean(el.querySelector?.('.mora-math-scope, .mq-math-display, .mq-math-inline'));
}

function buildJanudaHintMessageEl(m) {
  const bulbSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>';
  const wrap = document.createElement('div');
  wrap.className = 'chat-msg-wrap chat-hint-wrap';
  wrap.dataset.hintKey = m.hintKey || '';
  wrap.dataset.hintStep = String(m.step || 1);
  wrap.dataset.hintTotal = String(m.total || 1);

  const kicker = document.createElement('div');
  kicker.className = 'chat-hint-kicker';
  kicker.innerHTML = `${bulbSvg}<span>Januda Ayya &middot; Hint</span>`;

  const card = document.createElement('div');
  card.className = 'chat-hint-card';
  const stepNum = Math.max(1, Number(m.step) || 1);
  const total = Math.max(stepNum, Number(m.total) || stepNum);
  card.dataset.hintStep = String(stepNum);
  card.dataset.hintTotal = String(total);

  const head = document.createElement('div');
  head.className = 'chat-hint-head';
  const headLeft = document.createElement('div');
  headLeft.className = 'chat-hint-head-left';

  const iconBox = document.createElement('span');
  iconBox.className = 'chat-hint-icon';
  iconBox.innerHTML = bulbSvg;

  const title = document.createElement('span');
  title.className = 'chat-hint-title';
  title.textContent = `Hint ${Math.min(stepNum, total)} of ${total}`;

  const dots = document.createElement('span');
  dots.className = 'chat-hint-dots';
  dots.setAttribute('aria-hidden', 'true');
  const activeIdx = Math.min(total, stepNum) - 1;
  for (let d = 0; d < total; d++) {
    const dot = document.createElement('span');
    dot.className = 'chat-hint-dot' + (d === activeIdx ? ' is-current' : d < activeIdx ? ' is-done' : '');
    dots.appendChild(dot);
  }
  headLeft.append(iconBox, title, dots);
  head.append(headLeft);

  const cardBody = document.createElement('div');
  cardBody.className = 'chat-hint-body';

  if (m.loading) {
    const step = document.createElement('div');
    step.className = 'chat-hint-step';
    const num = document.createElement('span');
    num.className = 'chat-hint-num';
    num.textContent = String(stepNum);
    const loading = document.createElement('div');
    loading.className = 'chat-hint-loading';
    loading.innerHTML = `<span>Thinking of hint ${stepNum} of ${total}</span><span class="chat-hint-loading-dots" aria-hidden="true"><span></span><span></span><span></span></span>`;
    step.append(num, loading);
    cardBody.appendChild(step);
  } else if (m.error) {
    const errWrap = document.createElement('div');
    errWrap.className = 'chat-hint-error';
    const errText = document.createElement('span');
    errText.textContent = m.error;
    const actionBtn = document.createElement('button');
    actionBtn.type = 'button';
    actionBtn.className = 'chat-hint-action-btn';
    if (m.needsSignIn) {
      actionBtn.textContent = 'Sign in';
      actionBtn.onclick = () => {
        if (typeof showAuthModal === 'function') showAuthModal('login');
      };
    } else {
      actionBtn.textContent = 'Try again';
      actionBtn.onclick = () => unlockNextJanudaHint();
    }
    errWrap.append(errText, actionBtn);
    cardBody.appendChild(errWrap);
  } else {
    const step = document.createElement('div');
    step.className = 'chat-hint-step';
    const num = document.createElement('span');
    num.className = 'chat-hint-num';
    num.textContent = String(stepNum);
    const content = document.createElement('div');
    content.className = 'chat-hint-step-content';
    if (m.title) {
      const hTitle = document.createElement('div');
      hTitle.className = 'chat-hint-step-title';
      hTitle.textContent = m.title;
      content.appendChild(hTitle);
    }
    const hText = document.createElement('div');
    hText.className = 'chat-hint-step-text mora-math-scope';
    const rendered = markdownToHTML(m.body || '');
    hText.innerHTML = typeof DOMPurify !== 'undefined' && DOMPurify.sanitize ? DOMPurify.sanitize(rendered) : rendered;
    content.appendChild(hText);
    step.append(num, content);
    cardBody.appendChild(step);
  }

  const foot = document.createElement('div');
  foot.className = 'chat-hint-foot';
  card.append(head, cardBody, foot);
  wrap.append(kicker, card);
  return wrap;
}

function buildJanudaExplanationMessageEl(m) {
  const wrap = document.createElement('div');
  wrap.className = 'chat-msg-wrap chat-walkthrough-wrap';

  const card = document.createElement('div');
  card.className = 'chat-walkthrough-card';
  card.dataset.questionKey = m.questionKey || '';

  const head = document.createElement('div');
  head.className = 'chat-walkthrough-head';
  const kicker = document.createElement('span');
  kicker.className = 'chat-walkthrough-kicker';
  kicker.textContent = 'Official Walkthrough';
  head.appendChild(kicker);
  if (m.correctLetter) {
    const badge = document.createElement('span');
    badge.className = 'chat-walkthrough-badge';
    badge.textContent = `Correct: ${m.correctLetter}`;
    head.appendChild(badge);
  } else if (m.isStructured) {
    const badge = document.createElement('span');
    badge.className = 'chat-walkthrough-badge mora-walkthrough-model-badge';
    badge.textContent = 'Model Solution';
    head.appendChild(badge);
  }

  const content = document.createElement('div');
  content.className = 'chat-walkthrough-body mora-math-scope';
  const rawHtml = String(m.explanationHtml || '<p>Review the explanation steps above.</p>');
  content.innerHTML = typeof DOMPurify !== 'undefined' && DOMPurify.sanitize ? DOMPurify.sanitize(rawHtml) : rawHtml;

  card.append(head, content);
  wrap.appendChild(card);
  return wrap;
}

function buildJanudaTextMessageEl(m, idx) {
  const isModel = m.role === 'model';
  const wrap = document.createElement('div');
  wrap.className = `chat-msg-wrap ${m.role === 'user' ? 'user-wrap' : ''}`;
  wrap.oncontextmenu = e => showChatContextMenu(e, Number(wrap.dataset.msgIndex ?? idx));

  const bubble = document.createElement('div');
  bubble.className = `chat-msg ${m.role}`;
  bubble.id = `chat-msg-${idx}`;
  bubble.innerHTML = markdownToHTML(m.text);
  wrap.appendChild(bubble);

  if (isModel) {
    const copyBtn = document.createElement('button');
    copyBtn.className = 'chat-copy-btn';
    copyBtn.type = 'button';
    copyBtn.title = 'Copy message';
    copyBtn.innerHTML = `
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
      </svg>
      Copy`;
    copyBtn.onclick = () => copyChatMsg(copyBtn, Number(wrap.dataset.msgIndex ?? idx));
    wrap.appendChild(copyBtn);
  }
  return wrap;
}

function buildJanudaMessageElement(m, idx) {
  let el;
  if (m.kind === 'hint') el = buildJanudaHintMessageEl(m);
  else if (m.kind === 'explanation') el = buildJanudaExplanationMessageEl(m);
  else el = buildJanudaTextMessageEl(m, idx);
  el.dataset.msgId = m.id;
  el.dataset.msgRev = String(m.rev || 1);
  el.dataset.msgKind = m.kind || 'text';
  el.dataset.msgIndex = String(idx);
  return el;
}

function syncJanudaHintFooters(body) {
  if (!body) return;
  const canUnlockMore = Boolean(typeof canUsePracticeHints === 'function' && canUsePracticeHints());
  const hintWraps = [...body.querySelectorAll(':scope > [data-msg-kind="hint"]')];
  const latestHintWrap = hintWraps.length ? hintWraps[hintWraps.length - 1] : null;
  for (const wrap of hintWraps) {
    const foot = wrap.querySelector('.chat-hint-foot');
    if (!foot) continue;
    const msg = chatState.messages.find(row => row.id === wrap.dataset.msgId);
    if (!msg) continue;
    const isLatest = wrap === latestHintWrap;
    const stepNum = Math.max(1, Number(msg.step) || 1);
    const total = Math.max(stepNum, Number(msg.total) || stepNum);
    const hasMore = Boolean(_activeHints && _activeHints.questionKey === msg.hintKey && _activeHints.revealed.length < _activeHints.total);
    if (!isLatest) {
      foot.hidden = true;
      foot.replaceChildren();
      continue;
    }
    foot.hidden = false;
    foot.replaceChildren();
    const footNote = document.createElement('span');
    footNote.className = 'chat-hint-foot-note';
    if (msg.loading) {
      footNote.textContent = 'Preparing your clue…';
    } else if (msg.error) {
      footNote.textContent = msg.needsSignIn ? 'Sign in to unlock hints' : 'Tap Try again above';
    } else if (hasMore && canUnlockMore) {
      footNote.textContent = stepNum <= 1 ? 'Need another nudge?' : 'Still stuck? Unlock the next step.';
    } else if (stepNum >= total && (_activeHints?.v2Attempt?.assisted?.() || msg.assisted)) {
      footNote.textContent = 'All hints unlocked · Assisted attempt';
    } else if (stepNum >= total) {
      footNote.textContent = 'All hints unlocked — give it a try!';
    } else {
      footNote.textContent = `Hint ${stepNum} of ${total} unlocked`;
    }
    foot.appendChild(footNote);
    if (!msg.loading && !msg.error && hasMore && !_activeHints?.loading && !msg.needsSignIn && canUnlockMore) {
      const nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'chat-hint-next-btn';
      nextBtn.setAttribute('data-januda-next-hint', '');
      nextBtn.textContent = 'Next hint ›';
      nextBtn.onclick = () => unlockNextJanudaHint();
      foot.appendChild(nextBtn);
    }
  }
}

function scrollJanudaBody(body, behavior = 'smooth', targetId = null) {
  if (!body) return;
  const scrollToBottom = () => {
    if (typeof body.scrollTo === 'function') {
      body.scrollTo({ top: body.scrollHeight, behavior });
    } else {
      body.scrollTop = body.scrollHeight;
    }
  };
  if (chatState.isTyping) {
    scrollToBottom();
    return;
  }
  const activeId = targetId || _janudaScrollTargetId;
  if (activeId) {
    const targetEl = [...body.children].find(node => node.dataset?.msgId === activeId);
    if (targetEl) {
      if (targetEl.dataset.msgKind === 'explanation') {
        const offsetInsideBody = targetEl.offsetParent === body
          ? targetEl.offsetTop
          : Math.max(0, targetEl.offsetTop - body.offsetTop);
        const padTop = parseFloat(typeof getComputedStyle === 'function' ? getComputedStyle(body).paddingTop : '') || 16;
        const topPos = Math.max(0, Math.round(offsetInsideBody - padTop));
        if (typeof body.scrollTo === 'function') body.scrollTo({ top: topPos, behavior });
        else body.scrollTop = topPos;
        return;
      }
      scrollToBottom();
      return;
    }
  }
  scrollToBottom();
}

function renderChatMessages() {
  const body = document.getElementById('chatBody');
  if (!body) return;
  const msgs = chatState.messages;
  const validIds = new Set();
  for (const m of msgs) {
    if (!m.id) m.id = nextJanudaMsgId();
    if (!m.rev) m.rev = 1;
    validIds.add(m.id);
  }

  // Remove stale message nodes and transient typing bubble without disturbing unchanged messages.
  const existingById = new Map();
  for (const child of [...body.children]) {
    const cid = child.dataset?.msgId;
    if (!cid || !validIds.has(cid)) {
      child.remove();
    } else {
      existingById.set(cid, child);
    }
  }

  const newlyMounted = [];
  let cursor = body.firstElementChild;
  for (let i = 0; i < msgs.length; i++) {
    const m = msgs[i];
    const existing = existingById.get(m.id);
    const sameRev = existing && Number(existing.dataset.msgRev) === m.rev;
    if (sameRev) {
      existing.dataset.msgIndex = String(i);
      const bubble = existing.querySelector('.chat-msg');
      if (bubble) bubble.id = `chat-msg-${i}`;
      if (existing !== cursor) body.insertBefore(existing, cursor || null);
      else cursor = cursor.nextElementSibling;
      continue;
    }
    const freshEl = buildJanudaMessageElement(m, i);
    const needsMath = janudaNodeHasMath(freshEl) && typeof window.MoraFormatting?.renderMath === 'function';
    if (needsMath) freshEl.classList.add('chat-msg-math-pending');
    else if (i > 0) freshEl.classList.add('chat-msg-enter');
    if (existing) {
      if (existing === cursor) cursor = cursor.nextElementSibling;
      existing.replaceWith(freshEl);
    } else {
      body.insertBefore(freshEl, cursor || null);
    }
    newlyMounted.push({ el: freshEl, needsMath, animateIn: i > 0 });
  }

  syncJanudaHintFooters(body);
  if (typeof syncChatWalkthroughChrome === 'function') syncChatWalkthroughChrome(body);
  if (typeof syncChatHintChrome === 'function') syncChatHintChrome(body);

  if (chatState.isTyping) {
    const typingWrap = document.createElement('div');
    typingWrap.className = 'chat-msg-wrap chat-typing-wrap';
    typingWrap.id = 'chatTypingWrap';
    typingWrap.innerHTML = `
      <div class="chat-msg model" style="padding: 12px 14px;">
        <div class="typing-indicator">
          <div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>
        </div>
      </div>`;
    body.appendChild(typingWrap);
  }

  const shouldScroll = Boolean(chatState.isTyping || _janudaScrollPending || newlyMounted.length > 0);
  const targetId = _janudaScrollTargetId;
  _janudaScrollPending = false;

  const settleScroll = behavior => {
    if (!shouldScroll) return;
    scrollJanudaBody(body, behavior, targetId);
  };

  if (newlyMounted.length > 0) {
    const mathPromises = [];
    for (const item of newlyMounted) {
      if (!item.needsMath) continue;
      const reveal = () => {
        if (!item.el.classList.contains('chat-msg-math-pending')) return;
        item.el.classList.remove('chat-msg-math-pending');
        if (item.animateIn) item.el.classList.add('chat-msg-enter');
      };
      const fallbackTimer = setTimeout(reveal, 160);
      const p = Promise.resolve(window.MoraFormatting.renderMath(item.el))
        .catch(() => false)
        .finally(() => {
          clearTimeout(fallbackTimer);
          reveal();
        });
      mathPromises.push(p);
    }
    if (mathPromises.length > 0) {
      Promise.all(mathPromises).then(() => {
        requestAnimationFrame(() => {
          settleScroll('smooth');
          _janudaScrollTargetId = null;
        });
      });
    } else {
      requestAnimationFrame(() => {
        settleScroll('smooth');
        _janudaScrollTargetId = null;
      });
    }
  } else if (shouldScroll) {
    requestAnimationFrame(() => {
      settleScroll('smooth');
      if (!chatState.isTyping) _janudaScrollTargetId = null;
    });
  }
}

let _activeWalkthrough = null;

function clearActiveWalkthrough() {
  _activeWalkthrough = null;
  const sub = document.getElementById('chatSubtitle');
  if (sub) sub.textContent = 'Study tutor';
  const chips = document.getElementById('chatQuickChips');
  if (chips) {
    chips.hidden = true;
    chips.replaceChildren();
  }
}

function resetAndCloseJanudaForNextQuestion() {
  clearActiveWalkthrough();
  if (typeof clearActiveHints === 'function') clearActiveHints();
  if (typeof _janudaScrollTargetId !== 'undefined') _janudaScrollTargetId = null;
  if (typeof _janudaScrollPending !== 'undefined') _janudaScrollPending = false;
  if (typeof chatState !== 'undefined' && Array.isArray(chatState.messages)) {
    chatState.messages = chatState.messages.slice(0, 1);
    chatState.isTyping = false;
    chatState.isOpen = false;
  }
  if (typeof janudaGeneration === 'number') janudaGeneration++;
  if (typeof setJanudaBusy === 'function') setJanudaBusy(false);
  const input = document.getElementById('chatInput');
  if (input) input.value = '';
  document.querySelector('.mora-mascot-launcher')?.setAttribute('aria-expanded', 'false');
  const win = document.getElementById('chatWindow');
  if (win) {
    win.classList.remove('open', 'maximized', 'split-left', 'split-right', 'mora-chat-docked');
    if (win.dataset) win.dataset.chatPopout = '0';
    ['top', 'left', 'right', 'bottom', 'width', 'height', 'maxHeight', 'borderRadius', 'overflow', 'transform', 'transition']
      .forEach(p => { if (win.style) win.style[p] = ''; });
    if (win.style) win.style.display = 'none';
  }
  document.body?.classList?.remove?.('mora-chat-rail-open');
  const app = document.getElementById('app');
  if (app && app.style) {
    app.style.marginLeft = '';
    app.style.marginRight = '';
    app.style.maxWidth = '';
    app.style.zoom = '';
  }
  if (typeof window._chatResetZoom === 'function') window._chatResetZoom();
  if (typeof window._chatWinForceNormal === 'function') window._chatWinForceNormal();
  window.syncChatDockState?.();
  window.MoraChatMascot?.closed?.();
  window.MoraChatMascot?.reset?.();
  if (document.getElementById('chatBody') && typeof renderChatMessages === 'function') {
    renderChatMessages();
  }
}

window.openJanudaWithExplanation = function(info) {
  _activeWalkthrough = info && typeof info === 'object' ? info : null;
  if (_activeWalkthrough && typeof chatState !== 'undefined' && Array.isArray(chatState.messages)) {
    const qKey = String(_activeWalkthrough.questionKey || '');
    const rawHtml = String(_activeWalkthrough.explanationHtml || '<p>Review the explanation steps above.</p>');
    const existing = chatState.messages.find(m => m.kind === 'explanation' && m.questionKey === qKey && qKey !== '');
    if (existing) {
      if (existing.explanationHtml !== rawHtml || existing.correctLetter !== (_activeWalkthrough.correctLetter || '')) {
        existing.explanationHtml = rawHtml;
        existing.correctLetter = _activeWalkthrough.correctLetter || '';
        existing.isStructured = Boolean(_activeWalkthrough.isStructured);
        existing.text = typeof stripHtmlToPlainText === 'function' ? stripHtmlToPlainText(rawHtml) : rawHtml;
        existing.rev = (existing.rev || 1) + 1;
      }
      if (typeof _janudaScrollTargetId !== 'undefined') _janudaScrollTargetId = existing.id;
      if (typeof _janudaScrollPending !== 'undefined') _janudaScrollPending = true;
    } else {
      const msgId = typeof nextJanudaMsgId === 'function' ? nextJanudaMsgId() : ('jmsg-exp-' + Date.now());
      chatState.messages.push({
        id: msgId,
        rev: 1,
        role: 'model',
        kind: 'explanation',
        questionKey: qKey,
        unitLabel: _activeWalkthrough.unitLabel || '',
        displayNum: _activeWalkthrough.displayNum || '',
        isCorrect: Boolean(_activeWalkthrough.isCorrect),
        isStructured: Boolean(_activeWalkthrough.isStructured),
        correctLetter: _activeWalkthrough.correctLetter || '',
        explanationHtml: rawHtml,
        text: typeof stripHtmlToPlainText === 'function' ? stripHtmlToPlainText(rawHtml) : rawHtml
      });
      if (typeof _janudaScrollTargetId !== 'undefined') _janudaScrollTargetId = msgId;
      if (typeof _janudaScrollPending !== 'undefined') _janudaScrollPending = true;
    }
  }
  const intentEl = document.getElementById('chatIntent');
  if (intentEl && (_hintAutoSelectedIntent || intentEl.value === 'hint')) {
    intentEl.value = 'chat';
  }
  _hintAutoSelectedIntent = false;
  const win = document.getElementById('chatWindow');
  if (win && win.dataset && win.dataset.chatPopout !== '1') win.dataset.chatPopout = '0';
  openJanudaChat();
};

function syncChatWalkthroughChrome() {
  const sub = document.getElementById('chatSubtitle');
  const chips = document.getElementById('chatQuickChips');
  const active = Boolean(_activeWalkthrough && typeof isActiveQuizScreen === 'function' && isActiveQuizScreen());
  if (!active) {
    if (sub) sub.textContent = 'Study tutor';
    if (chips) {
      chips.hidden = true;
      chips.replaceChildren();
    }
    return;
  }
  if (sub) {
    const bits = [_activeWalkthrough.unitLabel, _activeWalkthrough.displayNum ? `Q${_activeWalkthrough.displayNum}` : ''].filter(Boolean);
    sub.textContent = bits.join(' · ') || 'Official Walkthrough';
  }
  if (chips) {
    const quick = _activeWalkthrough.isStructured
      ? ['Explain step 1', 'Explain simpler', 'Key exam takeaway']
      : _activeWalkthrough.isCorrect
        ? ['Explain simpler', 'Quick exam shortcut']
        : [
            _activeWalkthrough.correctLetter ? `Why is ${_activeWalkthrough.correctLetter} correct?` : 'Why is this correct?',
            'Explain simpler',
            'Why not my choice?'
          ];
    chips.replaceChildren(...quick.map(text => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chat-quick-chip';
      btn.textContent = text;
      btn.onclick = () => {
        const input = document.getElementById('chatInput');
        if (!input) return;
        input.value = text;
        sendChatMessage();
      };
      return btn;
    }));
    chips.hidden = false;
  }
}

// ── Warm-gold progressive Hint card inside Januda Ayya ──────────────────────
const JANUDA_AI_HINT_TOTAL = 3;
let _activeHints = null;
let _hintAutoSelectedIntent = false;

function canUsePracticeHints() {
  return !state.timerPaused && state.screen === 'quiz' && (!state.answered || Boolean(window._moraPracticeRetryActive));
}

function parseHintEntry(raw, stepNum) {
  const defaultTitles = ['Starting nudge', 'Next step', 'Final clue'];
  const fallbackTitle = defaultTitles[stepNum - 1] || `Hint ${stepNum}`;
  if (raw && typeof raw === 'object') {
    return {
      title: String(raw.title || fallbackTitle).trim() || fallbackTitle,
      body: String(raw.body || raw.text || '').trim()
    };
  }
  const text = String(raw || '').trim();
  const boldLine = /^\*\*([^*\n]{2,70})\*\*\s*(?:[:—–-]\s*|\n+)([\s\S]+)$/.exec(text);
  if (boldLine) {
    return { title: boldLine[1].trim(), body: boldLine[2].trim() };
  }
  const colonLine = /^([A-Za-z][^:\n]{2,56}):\s*\n+([\s\S]+)$/.exec(text);
  if (colonLine) {
    return { title: colonLine[1].trim(), body: colonLine[2].trim() };
  }
  return { title: fallbackTitle, body: text };
}

function getActiveQuestionHintConfig() {
  if (state.screen !== 'quiz') return null;
  const q = state.questions?.[state.current];
  if (!q) return null;
  if (state.v2Attempt) {
    const questionEntry = state.v2Entry?.entryFor?.(q) || state.v2Entry;
    const authored = questionEntry?.manifest?.questionHints?.[q.id];
    const questionKey = `v2:${q.id || 'q'}:${state.current}`;
    if (Array.isArray(authored) && authored.length > 0) {
      return {
        questionKey,
        source: 'authored',
        total: authored.length,
        authoredItems: authored.map((v, i) => parseHintEntry(v, i + 1)),
        v2Attempt: state.v2Attempt,
        v2QuestionId: q.id
      };
    }
    return {
      questionKey,
      source: 'ai',
      total: JANUDA_AI_HINT_TOTAL,
      authoredItems: [],
      v2Attempt: state.v2Attempt,
      v2QuestionId: q.id
    };
  }
  const questionKey = `${q.id || 'q'}:${state.current}:${state.resumeOffset || 0}`;
  const authored = Array.isArray(q.hints) && q.hints.length > 0 ? q.hints : null;
  if (authored) {
    return {
      questionKey,
      source: 'authored',
      total: authored.length,
      authoredItems: authored.map((v, i) => parseHintEntry(v, i + 1)),
      v2Attempt: null,
      v2QuestionId: null
    };
  }
  return {
    questionKey,
    source: 'ai',
    total: JANUDA_AI_HINT_TOTAL,
    authoredItems: [],
    v2Attempt: null,
    v2QuestionId: null
  };
}

function getHintButtonSnapshot() {
  const cfg = getActiveQuestionHintConfig();
  if (_activeHints && (!cfg || _activeHints.questionKey === cfg.questionKey)) {
    return {
      questionKey: _activeHints.questionKey,
      revealedCount: _activeHints.revealed.length,
      total: _activeHints.total,
      loading: Boolean(_activeHints.loading),
      open: Boolean(_activeHints.open)
    };
  }
  return {
    questionKey: cfg?.questionKey || '',
    revealedCount: 0,
    total: cfg?.total || JANUDA_AI_HINT_TOTAL,
    loading: false,
    open: false
  };
}

function emitHintState() {
  if (typeof window === 'undefined') return;
  try {
    window.dispatchEvent(new CustomEvent('mora-hint-state', { detail: getHintButtonSnapshot() }));
  } catch (_) {}
}

function clearActiveHints() {
  _activeHints = null;
  const input = document.getElementById('chatInput');
  if (input && input.placeholder === 'Ask for another clue...') {
    input.placeholder = 'Ask Januda Ayya anything…';
  }
  const intentEl = document.getElementById('chatIntent');
  if (intentEl && (_hintAutoSelectedIntent || intentEl.value === 'hint')) {
    intentEl.value = 'chat';
  }
  _hintAutoSelectedIntent = false;
  emitHintState();
}

function dismissJanudaHintCard() {
  if (!_activeHints) return;
  _activeHints.open = false;
  const intentEl = document.getElementById('chatIntent');
  if (intentEl && _hintAutoSelectedIntent && intentEl.value === 'hint') {
    intentEl.value = 'chat';
  }
  _hintAutoSelectedIntent = false;
  emitHintState();
  renderChatMessages();
}

function upsertJanudaHintMessage(hintObj, payload) {
  if (typeof chatState === 'undefined' || !Array.isArray(chatState.messages)) return null;
  const hintKey = hintObj?.questionKey || '';
  const step = Math.max(1, Number(payload.step) || 1);
  const total = Math.max(step, Number(payload.total) || hintObj?.total || step);
  const existing = chatState.messages.find(m => m.kind === 'hint' && m.hintKey === hintKey && m.step === step);
  const plainText = payload.body
    ? `Hint ${step} of ${total}: ${payload.title ? payload.title + ' — ' : ''}${payload.body}`
    : (payload.error || `Hint ${step} of ${total}`);
  if (existing) {
    existing.total = total;
    existing.title = payload.title || '';
    existing.body = payload.body || '';
    existing.loading = Boolean(payload.loading);
    existing.error = payload.error || '';
    existing.needsSignIn = Boolean(payload.needsSignIn);
    existing.assisted = Boolean(payload.assisted);
    existing.text = plainText;
    existing.rev = (existing.rev || 1) + 1;
    if (typeof _janudaScrollTargetId !== 'undefined') _janudaScrollTargetId = existing.id;
    if (typeof _janudaScrollPending !== 'undefined') _janudaScrollPending = true;
    return existing;
  }
  const msg = {
    id: typeof nextJanudaMsgId === 'function' ? nextJanudaMsgId() : ('jmsg-hint-' + Date.now() + '-' + step),
    rev: 1,
    role: 'model',
    kind: 'hint',
    hintKey,
    step,
    total,
    title: payload.title || '',
    body: payload.body || '',
    loading: Boolean(payload.loading),
    error: payload.error || '',
    needsSignIn: Boolean(payload.needsSignIn),
    assisted: Boolean(payload.assisted),
    text: plainText
  };
  chatState.messages.push(msg);
  if (typeof _janudaScrollTargetId !== 'undefined') _janudaScrollTargetId = msg.id;
  if (typeof _janudaScrollPending !== 'undefined') _janudaScrollPending = true;
  return msg;
}

function removeJanudaHintMessage(hintKey, step, id) {
  if (typeof chatState === 'undefined' || !Array.isArray(chatState.messages)) return;
  const idx = chatState.messages.findIndex(m => m.kind === 'hint' && m.hintKey === hintKey && m.step === step && id && m.id===id && (m.loading || m.error));
  if (idx !== -1) chatState.messages.splice(idx, 1);
}

async function unlockNextJanudaHint() {
  if (!_activeHints || _activeHints.loading || !canUsePracticeHints()) return;
  if (_activeHints.revealed.length >= _activeHints.total) return;
  const nextStep = _activeHints.revealed.length + 1;

  if (_activeHints.source === 'authored') {
    const item = _activeHints.authoredItems[nextStep - 1];
    if (!item?.body || !_activeHints.open) return;
    if (_activeHints.v2Attempt && _activeHints.v2QuestionId) {
      const currentLevel = _activeHints.v2Attempt.hintLevel?.(_activeHints.v2QuestionId) || 0;
      if (nextStep > currentLevel) {
        try { _activeHints.v2Attempt.revealHint(_activeHints.v2QuestionId, nextStep); } catch (_) {}
      }
    }
    _activeHints.revealed.push(item);
    _activeHints.error = '';
    _activeHints.needsSignIn = false;
    if (typeof upsertJanudaHintMessage === 'function') {
      upsertJanudaHintMessage(_activeHints, {
        step: nextStep,
        total: _activeHints.total,
        title: item.title,
        body: item.body,
        loading: false,
        assisted: Boolean(_activeHints.v2Attempt?.assisted?.())
      });
    }
    emitHintState();
    renderChatMessages();
    return;
  }

  const owner = typeof getUserId === 'function' ? getUserId() : '';
  if (!owner) {
    _activeHints.needsSignIn = true;
    _activeHints.error = 'Sign in with your verified UoM account to unlock Januda Ayya hints.';
    if (typeof upsertJanudaHintMessage === 'function') {
      upsertJanudaHintMessage(_activeHints, {
        step: nextStep,
        total: _activeHints.total,
        loading: false,
        error: _activeHints.error,
        needsSignIn: true
      });
    }
    emitHintState();
    renderChatMessages();
    return;
  }

  let pendingHint;
  _activeHints.loading = true;
  _activeHints.error = '';
  _activeHints.needsSignIn = false;
  if (typeof upsertJanudaHintMessage === 'function') {
    pendingHint=upsertJanudaHintMessage(_activeHints, {
      step: nextStep,
      total: _activeHints.total,
      loading: true
    });
  }
  emitHintState();
  renderChatMessages();

  const generation = janudaGeneration;
  const requestHints = _activeHints;
  const current = () => generation === janudaGeneration && owner === getUserId() &&
    _activeHints === requestHints && requestHints.open && canUsePracticeHints() &&
    getActiveQuestionHintConfig()?.questionKey === requestHints.questionKey &&
    (state.v2Attempt || null) === requestHints.v2Attempt;
  const inputContext = janudaContext();
  const history = _activeHints.revealed.slice(-4).map((h, i) => ({
    role: 'assistant',
    text: (`Hint ${i + 1}: ${h.title} — ${h.body}`).slice(0, 800)
  }));
  const prompts = [
    'Give Hint 1 of 3: a short starting nudge only (do NOT reveal the final answer or option letter). Start the first line with a short 2-5 word bold title like **Recognise the pattern**, then 1-2 concise sentences.',
    'Give Hint 2 of 3: the next concrete working step building on Hint 1 (do NOT reveal the final answer or option letter). Start the first line with a short 2-5 word bold title, then 1-2 concise sentences.',
    'Give Hint 3 of 3: a clear final clue that guides the student right up to the final calculation without stating the answer or option letter. Start the first line with a short 2-5 word bold title, then 1-2 concise sentences.'
  ];
  const stepPrompt = prompts[nextStep - 1] || prompts[prompts.length - 1];
  const mascotRequest = window.MoraChatMascot?.thinking?.();

  try {
    const { text } = await fetchJanudaProxy({
      requestId: crypto.randomUUID(),
      intent: 'hint',
      message: stepPrompt,
      history,
      ...inputContext
    }, owner);
    if (typeof text !== 'string' || !text.trim()) {
      throw Error('Januda Ayya couldn’t generate a hint this time. Try again.');
    }
    if (!current()) {
      if (typeof removeJanudaHintMessage === 'function') removeJanudaHintMessage(requestHints.questionKey, nextStep, pendingHint?.id);
      window.MoraChatMascot?.failed?.(mascotRequest);
      return;
    }
    markJanudaUsed();
    const item = parseHintEntry(text, nextStep);
    if (!item.body) throw Error('No hint was returned. Try again.');
    requestHints.v2Attempt?.revealAiHint(requestHints.v2QuestionId, nextStep);
    requestHints.revealed.push(item);
    _activeHints.loading = false;
    _activeHints.error = '';
    if (typeof upsertJanudaHintMessage === 'function') {
      upsertJanudaHintMessage(_activeHints, {
        step: nextStep,
        total: _activeHints.total,
        title: item.title,
        body: item.body,
        loading: false,
        assisted: Boolean(_activeHints.v2Attempt?.assisted?.())
      });
    }
    window.MoraChatMascot?.answered?.(mascotRequest);
    emitHintState();
    renderChatMessages();
  } catch (error) {
    if (!current()) {
      if (typeof removeJanudaHintMessage === 'function') removeJanudaHintMessage(requestHints.questionKey, nextStep, pendingHint?.id);
      window.MoraChatMascot?.failed?.(mascotRequest);
      return;
    }
    _activeHints.loading = false;
    _activeHints.error = error?.message || 'Januda Ayya could not load a hint right now.';
    if (typeof upsertJanudaHintMessage === 'function') {
      upsertJanudaHintMessage(_activeHints, {
        step: nextStep,
        total: _activeHints.total,
        loading: false,
        error: _activeHints.error
      });
    }
    window.MoraChatMascot?.failed?.(mascotRequest);
    emitHintState();
    renderChatMessages();
  } finally {
    if (requestHints.loading) {
      requestHints.loading = false;
      if (_activeHints === requestHints) {
        if (typeof removeJanudaHintMessage === 'function') removeJanudaHintMessage(requestHints.questionKey, nextStep, pendingHint?.id);
        emitHintState();
        renderChatMessages();
      }
    }
  }
}

function openJanudaWithHints() {
  if (!canUsePracticeHints()) return;
  const cfg = getActiveQuestionHintConfig();
  if (!cfg) return;

  if (!_activeHints || _activeHints.questionKey !== cfg.questionKey || _activeHints.v2Attempt !== cfg.v2Attempt) {
    const preRevealed = [];
    if(cfg.source!=='authored' && cfg.v2Attempt && typeof chatState!=='undefined'){
      for(const msg of chatState.messages){
        if(msg.kind==='hint' && msg.hintKey===cfg.questionKey && msg.body && !msg.loading && !msg.error)
          preRevealed.push({title:msg.title,body:msg.body});
      }
    }
    if (cfg.source === 'authored' && cfg.v2Attempt && cfg.v2QuestionId) {
      const level = cfg.v2Attempt.hintLevel?.(cfg.v2QuestionId) || 0;
      for (let i = 0; i < Math.min(level, cfg.authoredItems.length); i++) {
        preRevealed.push(cfg.authoredItems[i]);
      }
    }
    _activeHints = {
      questionKey: cfg.questionKey,
      source: cfg.source,
      total: cfg.total,
      authoredItems: cfg.authoredItems,
      revealed: preRevealed,
      open: true,
      loading: false,
      error: '',
      needsSignIn: false,
      v2Attempt: cfg.v2Attempt,
      v2QuestionId: cfg.v2QuestionId
    };
    preRevealed.forEach((item, idx) => {
      upsertJanudaHintMessage(_activeHints, {
        step: idx + 1,
        total: cfg.total,
        title: item.title,
        body: item.body,
        loading: false,
        assisted: Boolean(cfg.v2Attempt?.assisted?.())
      });
    });
  } else {
    _activeHints.open = true;
  }

  const wasOpen = Boolean(chatState.isOpen);
  const win = document.getElementById('chatWindow');
  if (win && win.dataset && win.dataset.chatPopout !== '1') win.dataset.chatPopout = '0';
  emitHintState();
  openJanudaChat({ preferDock: true });

  if (_activeHints.revealed.length === 0) {
    unlockNextJanudaHint();
  } else if (wasOpen && _activeHints.revealed.length < _activeHints.total && !_activeHints.loading) {
    unlockNextJanudaHint();
  } else if (typeof chatState !== 'undefined' && Array.isArray(chatState.messages)) {
    const latestHint = [...chatState.messages].reverse().find(m => m.kind === 'hint' && m.hintKey === _activeHints.questionKey);
    if (latestHint) {
      _janudaScrollTargetId = latestHint.id;
      _janudaScrollPending = true;
      renderChatMessages();
    }
  }
}

function syncChatHintChrome() {
  const canUnlockMore = Boolean(typeof canUsePracticeHints === 'function' && canUsePracticeHints());
  const hasRevealed = Boolean(_activeHints && Array.isArray(_activeHints.revealed) && _activeHints.revealed.length > 0);
  const active = Boolean(_activeHints && _activeHints.open && (canUnlockMore || (state.screen === 'quiz' && hasRevealed)));
  const input = document.getElementById('chatInput');
  const intentEl = document.getElementById('chatIntent');
  if (!active || !canUnlockMore) {
    if (input && input.placeholder === 'Ask for another clue...') {
      input.placeholder = 'Ask Januda Ayya anything…';
    }
    if (intentEl && _hintAutoSelectedIntent && intentEl.value === 'hint') {
      intentEl.value = 'chat';
    }
    _hintAutoSelectedIntent = false;
  } else {
    if (input) input.placeholder = 'Ask for another clue...';
    if (intentEl && intentEl.value !== 'hint') {
      intentEl.value = 'hint';
      _hintAutoSelectedIntent = true;
    }
  }
}

window.openJanudaWithHints = openJanudaWithHints;
window.unlockNextJanudaHint = unlockNextJanudaHint;
window.dismissJanudaHintCard = dismissJanudaHintCard;
window.getMoraHintState = getHintButtonSnapshot;
if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
  window.addEventListener('mora-practice-retry-change', () => {
    if (chatState.isOpen && _activeHints) renderChatMessages();
  });
}

// ── Chat context menu ───────────────────────────────────────────────────────
let _ctxMenu = null;

function showChatContextMenu(e, idx) {
  e.preventDefault();
  closeContextMenu();

  const msgs = chatState.messages;
  const isUser = msgs[idx] && msgs[idx].role === 'user';

  const menu = document.createElement('div');
  menu.className = 'chat-context-menu';
  menu.id = 'chatCtxMenu';
  menu.innerHTML = `
    <button onclick="copyChatMsgById(${idx});closeContextMenu();">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
      </svg>
      Copy message
    </button>
    ${isUser ? `
    <button onclick="retryChatMsg(${idx});closeContextMenu();">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="1 4 1 10 7 10"></polyline>
        <path d="M3.51 15a9 9 0 1 0 .49-3.5"></path>
      </svg>
      Retry
    </button>` : ''}
  `;

  // Position near cursor, keep within viewport
  const x = Math.min(e.clientX, window.innerWidth - 180);
  const y = Math.min(e.clientY, window.innerHeight - 80);
  menu.style.left = x + 'px';
  menu.style.top  = y + 'px';
  document.body.appendChild(menu);
  _ctxMenu = menu;

  // Close on next click anywhere
  setTimeout(() => document.addEventListener('click', closeContextMenu, { once: true }), 0);
}

function closeContextMenu() {
  if (_ctxMenu) { _ctxMenu.remove(); _ctxMenu = null; }
}

async function retryChatMsg(idx) {
  syncJanudaOwner();
  const message = chatState.messages[idx];
  if (chatState.isTyping || message?.role !== 'user') return;
  if (JSON.stringify(message.context) !== JSON.stringify(janudaContext())) return;
  chatState.messages = chatState.messages.slice(0, idx + 1);
  await runJanudaTurn(message);
}

// Copy by message index (used by both the hover button and context menu)
function copyChatMsgById(idx) {
  const msgs = chatState.messages;
  if (!msgs[idx]) return;
  const text = msgs[idx].text;
  const doFallback = () => {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0;';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  };
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).catch(doFallback);
  } else {
    doFallback();
  }
}

function copyChatMsg(btn, idx) {
  const msgs = chatState.messages;
  if (!msgs[idx]) return;
  const text = msgs[idx].text;
  const doFallback = () => {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0;';
    document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta);
    flashCopyBtn(btn);
  };
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => flashCopyBtn(btn)).catch(doFallback);
  } else { doFallback(); }
}

function flashCopyBtn(btn) {
  btn.classList.add('copied');
  btn.innerHTML = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg> Copied!`;
  setTimeout(() => {
    btn.classList.remove('copied');
    btn.innerHTML = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg> Copy`;
  }, 2000);
}

let janudaQuestionHistory = new WeakMap();
let janudaOwner;
let janudaGeneration = 0;

function syncJanudaOwner() {
  const owner = getUserId();
  if (janudaOwner !== undefined && janudaOwner !== owner) {
    janudaQuestionHistory=new WeakMap();
    chatState.messages = chatState.messages.slice(0, 1);
    chatState.isTyping = false;
    janudaGeneration++;
    renderChatMessages();
    setJanudaBusy(false);
    window.MoraChatMascot?.reset?.();
  }
  janudaOwner = owner;
}
window.addEventListener('mora-auth-ready', syncJanudaOwner);

function janudaContext() {
  if (state.screen === 'examQuiz') return {exam:true};
  const q = state.screen === 'quiz' ? state.questions?.[state.current] : null;
  if (!q?.id) return {};
  if (state.v2Attempt) {
    const entry = state.v2Entry?.entryFor?.(q) || state.v2Entry;
    if (!entry?.versionId || !entry.scope) return {};
    return {question:{kind:'published',...entry.scope,versionId:entry.versionId,questionId:q.id}};
  }
  return {question:{kind:'bundled',moduleKey:state.currentSubject,questionId:q.id}};
}

async function fetchJanudaProxy(payload, owner = getUserId()) {
  if (!navigator.onLine) throw Error('Januda Ayya needs internet. Your loaded quiz can continue offline.');
  const {data} = await _sb.auth.getSession();
  const token = data?.session?.access_token;
  if (!token || !owner || owner!==getUserId() || data.session.user?.id!==owner) throw Error('Sign in to ask Januda Ayya.');
  const response = await fetch('/api/januda',{
    method:'POST', headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},
    body:JSON.stringify(payload)
  });
  const json = await response.json().catch(()=>null);
  if (!response.ok || !json) {
    const sameOriginError = typeof json?.code==='string'&&typeof json?.error==='string';
    if (sameOriginError) throw Object.assign(Error(json.error),{code:json.code});
    if (response.status===404) {
      throw Object.assign(Error('Januda Ayya’s API is unavailable on this server.'),{code:'JANUDA_API_MISSING'});
    }
    throw Error('Januda Ayya is unavailable right now. Try again later.');
  }
  return json;
}

function setJanudaBusy(busy) {
  for (const id of ['chatInput','chatSendBtn','chatIntent']) {
    const control = document.getElementById(id);
    if (control) control.disabled = busy;
  }
}

async function runJanudaTurn(message) {
  const generation = janudaGeneration, owner = getUserId();
  const inputContext = message.context;
  const scope = JSON.stringify(inputContext);
  const chatHistory = chatState.messages.slice(1,-1).filter(row=>!row.failed&&(!row.kind||row.kind==='text')&&
    JSON.stringify(row.context)===scope).slice(-4).map(row=>({
    role:row.role==='model'?'assistant':'user',text:String(row.text||'').slice(0,800)
  }));
  const revealedHints = Array.isArray(_activeHints?.revealed) ? _activeHints.revealed : [];
  let history = chatHistory;
  if (revealedHints.length > 0) {
    if (chatHistory.length > 0) {
      const hintSummary = revealedHints
        .map((h, i) => `Hint ${i + 1}: ${h.title} — ${h.body}`)
        .join('\n')
        .slice(0, 800);
      history = [{ role: 'assistant', text: hintSummary }, ...chatHistory.slice(-3)].slice(-4);
    } else {
      history = revealedHints.slice(-4).map((h, i) => ({
        role: 'assistant',
        text: (`Hint ${i + 1}: ${h.title} — ${h.body}`).slice(0, 800)
      }));
    }
  }
  const stillCurrent = () => generation===janudaGeneration&&owner===getUserId();
  const acceptReply = () => stillCurrent()&&scope===JSON.stringify(janudaContext());
  chatState.isTyping = true;
  setJanudaBusy(true);
  renderChatMessages();
  const mascotRequest = window.MoraChatMascot?.thinking();
  try {
    const {text} = await fetchJanudaProxy({
      requestId:crypto.randomUUID(),intent:message.intent,message:message.text,history,...inputContext
    }, owner);
    if (typeof text!=='string'||!text.trim()) throw Error('Januda Ayya couldn’t answer this time. Try again shortly.');
    if (!acceptReply()) { window.MoraChatMascot?.failed(mascotRequest); return; }
    const replyMsg = {id:nextJanudaMsgId(),rev:1,role:'model',kind:'text',text,context:inputContext};
    chatState.messages.push(replyMsg);
    _janudaScrollTargetId = replyMsg.id;
    _janudaScrollPending = true;
    window.MoraChatMascot?.answered(mascotRequest);
  } catch (error) {
    if (!acceptReply()) { window.MoraChatMascot?.failed(mascotRequest); return; }
    const errMsg = {id:nextJanudaMsgId(),rev:1,role:'model',kind:'text',text:error.message||'Januda Ayya is unavailable.',context:inputContext,failed:true};
    chatState.messages.push(errMsg);
    _janudaScrollTargetId = errMsg.id;
    _janudaScrollPending = true;
    window.MoraChatMascot?.failed(mascotRequest);
  } finally {
    if (stillCurrent()) {
      chatState.isTyping = false;
      setJanudaBusy(false);
      if (chatState.isOpen) document.getElementById('chatInput')?.focus();
      renderChatMessages();
    }
  }
}

async function sendChatMessage() {
  syncJanudaOwner();
  const input = document.getElementById('chatInput');
  const intent = document.getElementById('chatIntent')?.value || 'chat';
  const context = janudaContext();
  const shortcuts = {
    hint:'Give me a hint.',explain:'Explain this question.',steps:'Walk me through the steps.',
    alternative:'Show me another way to understand this.',diagram:'Explain this diagram.'
  };
  const text = input.value.trim() || (context.question ? shortcuts[intent] : '');
  if (!text || chatState.isTyping) return;
  markJanudaUsed();
  input.value = '';
  const message = {id:nextJanudaMsgId(),rev:1,role:'user',kind:'text',text,intent,context};
  _janudaScrollTargetId = message.id;
  _janudaScrollPending = true;
  chatState.messages.push(message);
  await runJanudaTurn(message);
}


// Answer history: starts empty — loaded from Supabase after login (or stays empty for guests)
let answerHistory = {};



// ── Image Viewer Lightbox ─────────────────────────────────────────────────────
(function() {
  let _scale = 1, _tx = 0, _ty = 0;
  let _dragging = false, _lastX = 0, _lastY = 0;
  let _downX = 0, _downY = 0, _moved = false, _downOnControls = false, _pointerDown = false;
  let _hintTimer = null;
  let _qVisible = false;
  let _lastTouchDist = null;

  function clampTranslate(tx, ty, scale) {
    const img = document.getElementById('imgViewerImg');
    if (!img) return [tx, ty];
    const maxX = Math.max(0, (img.naturalWidth  * scale - window.innerWidth)  / 2);
    const maxY = Math.max(0, (img.naturalHeight * scale - window.innerHeight * 0.8) / 2);
    return [
      Math.max(-maxX, Math.min(maxX, tx)),
      Math.max(-maxY, Math.min(maxY, ty))
    ];
  }

  function applyTransform(animate) {
    const img = document.getElementById('imgViewerImg');
    if (!img) return;
    img.style.transition = animate ? 'transform 0.15s ease-out' : 'none';
    img.style.transform = `translate(${_tx}px, ${_ty}px) scale(${_scale})`;
    img.classList.toggle('is-zoomed', _scale > 1.02);
  }

  function hideHint() {
    const h = document.getElementById('imgViewerZoomHint');
    if (h) h.style.opacity = '0';
  }

  // ── Event handlers (only active while viewer is open) ─────────────────────

  function onWheel(e) {
    if (e.target.closest('#imgViewerQPanel')) return;
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.12 : 0.9;
    const newScale = Math.max(0.5, Math.min(12, _scale * factor));
    const rect = document.getElementById('imgViewerImg').getBoundingClientRect();
    _tx += (e.clientX - (rect.left + rect.width  / 2)) * (1 - factor);
    _ty += (e.clientY - (rect.top  + rect.height / 2)) * (1 - factor);
    _scale = newScale;
    [_tx, _ty] = clampTranslate(_tx, _ty, _scale);
    applyTransform(false);
    hideHint();
  }

  function onMouseDown(e) {
    if (e.button !== 0) return;
    if (e.target.closest('#imgViewerBottomBar, #imgViewerQPanel, #imgViewerClose')) {
      _downOnControls = true;
      _pointerDown = false;
      return;
    }
    _downOnControls = false;
    _pointerDown = true;
    _downX = e.clientX; _downY = e.clientY;
    _lastX = e.clientX; _lastY = e.clientY;
    _moved = false;
    if (e.target.closest('#imgViewerImg') && _scale > 1.02) {
      _dragging = true;
      e.target.classList.add('dragging');
      e.preventDefault();
    }
  }

  function onMouseMove(e) {
    if (!_pointerDown && !_dragging) return;
    if (Math.hypot(e.clientX - _downX, e.clientY - _downY) > 6) _moved = true;
    if (!_dragging) return;
    _tx += e.clientX - _lastX;
    _ty += e.clientY - _lastY;
    _lastX = e.clientX; _lastY = e.clientY;
    [_tx, _ty] = clampTranslate(_tx, _ty, _scale);
    applyTransform(false);
  }

  function onMouseUp(e) {
    const wasDown = _pointerDown;
    const wasMoved = _moved;
    const onControls = _downOnControls;
    _pointerDown = false;
    _downOnControls = false;
    if (_dragging) {
      _dragging = false;
      const img = document.getElementById('imgViewerImg');
      if (img) img.classList.remove('dragging');
    }
    if (wasDown && !onControls && !wasMoved && !e.target?.closest?.('#imgViewerBottomBar, #imgViewerQPanel, #imgViewerClose')) {
      window.closeImgViewer();
    }
  }

  function onDblClick(e) {
    if (!e.target.closest('#imgViewerImg')) return;
    _scale = 1; _tx = 0; _ty = 0;
    applyTransform(true);
  }

  function onTouchStart(e) {
    if (e.target.closest('#imgViewerBottomBar, #imgViewerQPanel, #imgViewerClose')) {
      _downOnControls = true;
      return;
    }
    _downOnControls = false;
    if (e.touches.length === 2) {
      _moved = true;
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      _lastTouchDist = Math.hypot(dx, dy);
    } else if (e.touches.length === 1) {
      _downX = e.touches[0].clientX; _downY = e.touches[0].clientY;
      _lastX = e.touches[0].clientX; _lastY = e.touches[0].clientY;
      _moved = false;
    }
    e.preventDefault();
  }

  function onTouchMove(e) {
    if (_downOnControls) return;
    if (e.touches.length === 2 && _lastTouchDist) {
      _moved = true;
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.hypot(dx, dy);
      _scale = Math.max(0.5, Math.min(12, _scale * (dist / _lastTouchDist)));
      _lastTouchDist = dist;
    } else if (e.touches.length === 1) {
      if (Math.hypot(e.touches[0].clientX - _downX, e.touches[0].clientY - _downY) > 8) _moved = true;
      if (_scale > 1.02) {
        _tx += e.touches[0].clientX - _lastX;
        _ty += e.touches[0].clientY - _lastY;
      }
      _lastX = e.touches[0].clientX; _lastY = e.touches[0].clientY;
    }
    [_tx, _ty] = clampTranslate(_tx, _ty, _scale);
    applyTransform(false);
    e.preventDefault();
  }

  function onTouchEnd(e) {
    _lastTouchDist = null;
    if (!_downOnControls && !_moved && e.touches.length === 0) {
      e.preventDefault();
      window.closeImgViewer();
    }
    if (e.touches.length === 0) _downOnControls = false;
  }

  function onKeyDown(e) { if (e.key === 'Escape') window.closeImgViewer(); }

  function attachListeners() {
    const viewer = document.getElementById('imgViewer');
    viewer.addEventListener('wheel',      onWheel,      { passive: false });
    viewer.addEventListener('mousedown',  onMouseDown);
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup',   onMouseUp);
    viewer.addEventListener('dblclick',   onDblClick);
    viewer.addEventListener('touchstart', onTouchStart, { passive: false });
    viewer.addEventListener('touchmove',  onTouchMove,  { passive: false });
    viewer.addEventListener('touchend',   onTouchEnd);
    document.addEventListener('keydown',  onKeyDown);
  }

  function detachListeners() {
    const viewer = document.getElementById('imgViewer');
    viewer.removeEventListener('wheel',      onWheel);
    viewer.removeEventListener('mousedown',  onMouseDown);
    document.removeEventListener('mousemove', onMouseMove);
    document.removeEventListener('mouseup',   onMouseUp);
    viewer.removeEventListener('dblclick',   onDblClick);
    viewer.removeEventListener('touchstart', onTouchStart);
    viewer.removeEventListener('touchmove',  onTouchMove);
    viewer.removeEventListener('touchend',   onTouchEnd);
    document.removeEventListener('keydown',  onKeyDown);
  }

  // ── Public API ────────────────────────────────────────────────────────────

  window.openImgViewer = function(src, alt, questionHTML) {
    const viewer   = document.getElementById('imgViewer');
    const img      = document.getElementById('imgViewerImg');
    const qPanel   = document.getElementById('imgViewerQPanel');
    const eyeLabel = document.getElementById('imgViewerEyeLabel');
    const eyeIcon  = document.getElementById('imgViewerEyeIcon');

    img.src = src;
    img.alt = alt || 'Figure';
    qPanel.innerHTML = window.MoraFormatting ? window.MoraFormatting.html(questionHTML || '',true) : escapeHTML(questionHTML || '');
    window.MoraFormatting?.renderMath(qPanel);

    _scale = 1; _tx = 0; _ty = 0; _qVisible = false;
    qPanel.style.display = 'none';
    eyeLabel.textContent = 'Show question';
    eyeIcon.textContent  = '👁';
    applyTransform(false);

    viewer.style.display = 'flex';
    viewer.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    attachListeners();

    const h = document.getElementById('imgViewerZoomHint');
    if (h) {
      h.textContent = 'Click anywhere to close · Scroll to zoom';
      h.style.opacity = '1';
    }
    clearTimeout(_hintTimer);
    _hintTimer = setTimeout(hideHint, 2200);
  };

  window.closeImgViewer = function() {
    const viewer = document.getElementById('imgViewer');
    if (viewer) {
      viewer.classList.remove('is-open');
      viewer.style.display = 'none';
    }
    document.body.style.overflow = '';
    detachListeners();
  };

  window.toggleImgViewerQuestion = function() {
    const qPanel   = document.getElementById('imgViewerQPanel');
    const eyeLabel = document.getElementById('imgViewerEyeLabel');
    const eyeIcon  = document.getElementById('imgViewerEyeIcon');
    _qVisible = !_qVisible;
    qPanel.style.display = _qVisible ? 'block' : 'none';
    eyeLabel.textContent = _qVisible ? 'Hide question' : 'Show question';
    eyeIcon.textContent  = _qVisible ? '👁‍🗨' : '👁';
  };

  window.openReferenceViewer = function(sourceEl, titleText) {
    if (!sourceEl || typeof document === 'undefined') return;
    document.querySelector('dialog.mora-ref-viewer')?.remove();
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const dialog = document.createElement('dialog');
    dialog.className = 'mora-ref-viewer';
    dialog.setAttribute('aria-labelledby', 'mora-ref-viewer-title');

    const closeSvg = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>';
    const head = document.createElement('div');
    head.className = 'mora-ref-viewer-head';
    const titleEl = document.createElement('h3');
    titleEl.id = 'mora-ref-viewer-title';
    titleEl.textContent = String(titleText || 'Reference');
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'mora-ref-viewer-close';
    closeBtn.setAttribute('aria-label', 'Close expanded view');
    closeBtn.innerHTML = closeSvg;
    head.append(titleEl, closeBtn);

    const body = document.createElement('div');
    body.className = 'mora-ref-viewer-body mora-math-scope';
    const clone = sourceEl.cloneNode(true);
    if (clone instanceof HTMLElement) {
      clone.querySelectorAll('.mq-stimulus-header, .mq-table-bar, .mq-expand-btn').forEach(el => el.remove());
      body.appendChild(clone);
    }

    dialog.append(head, body);
    document.body.appendChild(dialog);

    let closing = false;
    const closeSmoothly = () => {
      if (closing || !dialog.open) return;
      closing = true;
      const reduced = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) { dialog.close(); return; }
      dialog.classList.add('is-closing');
      window.setTimeout(() => { if (dialog.open) dialog.close(); }, 175);
    };
    closeBtn.addEventListener('click', closeSmoothly);
    dialog.addEventListener('click', ev => { if (ev.target === dialog) closeSmoothly(); });
    dialog.addEventListener('cancel', ev => { ev.preventDefault(); closeSmoothly(); });
    dialog.addEventListener('close', () => {
      dialog.remove();
      if (opener && opener.isConnected) opener.focus({ preventScroll: true });
    }, { once: true });

    dialog.showModal();
  };
})();


// ── Boot ──────────────────────────────────────────────────────────────────────
function exposeAppGlobals() {
  Object.assign(window, {
    state,
    SUBJECTS,
    SUBJECT_COUNTS,
    ensureSubjectData,
    ensureAllSubjectData,
    renderApp,
    goHome,
    stopTimer,
    splitZoomApp,
    appScrollToElement,
    enterSubject,
    enterSubjectMode,
    openCategorySubjectPicker,
    selectCategorySubject,
    toggleTopic,
    toggleTargetTopic,
    selectAllTopics,
    deselectAllTopics,
    selectAllTargetTopics,
    deselectAllTargetTopics,
    setQuestionCount,
    setMode,
    startQuiz,
    startTargetQuiz,
    startPaper,
    startAllPapers,
    showTimerModal,
    closeTimerModal,
    selectPresetTimer,
    clearPresetSelection,
    selectCustomTimer,
    confirmTimer,
    selectAnswer,
    next,
    togglePauseTimer,
    saveReviewAsHTML,
    shareReview,
    toggleChat,
    openJanudaChat,
    sendChatMessage,
    copyChatMsg,
    copyChatMsgById,
    retryChatMsg,
    closeContextMenu,
    chatWinMinimize,
    chatWinMaximize,
    chatSnapHover,
    chatSnapLeave,
    chatSnapClick,
    chatMaxHover,
    chatMaxLeave,
    startJanudaTutorial,
    continueAfterJanudaIntro,
    updateDirectoryFilter,
    toggleDirectoryQuestion,
    askJanudaFromDirectory,
    requestLeaveActiveQuizToScreen,
    confirmRouteLeaveQuiz,
    cancelRouteLeaveQuiz,
    startAppTutorial,
    skipAppTutorial,
    nextAppTutorialStep,
    prevAppTutorialStep,
    showViewAllConfirm,
    showModePickerModal,
    _pickQuizMode,
    examSelectAnswer,
    examGoToPage,
    submitExamConfirm,
    submitExamPaper
  });
}

exposeAppGlobals();

function resolveSubjectHomePlacement(subjectKey, preferredRoute = null) {
  if (!subjectKey) return null;
  const status = window.MoraCurriculum?.getStatus?.();
  if (status?.source === 'bundled') return null;
  if (preferredRoute?.placementId && preferredRoute.moduleKey === subjectKey) {
    const info = window.MoraCurriculum?.getModuleInfo?.(subjectKey, preferredRoute.placementId);
    if (info?.placementId === preferredRoute.placementId) {
      return {
        semesterId: preferredRoute.semesterId || SUBJECTS[subjectKey]?.semesterId || 'sem1',
        departmentId: preferredRoute.departmentId || '',
        streamId: preferredRoute.streamId || '',
        moduleKey: subjectKey,
        dataKey: subjectKey,
        placementId: preferredRoute.placementId
      };
    }
  }
  if (preferredRoute?.semesterId && typeof resolveModuleSelection === 'function') {
    const resolved = resolveModuleSelection({
      semesterId: preferredRoute.semesterId,
      departmentId: preferredRoute.departmentId || null,
      streamId: preferredRoute.streamId || null,
      moduleKey: subjectKey
    });
    if (resolved?.placementId) {
      return {
        semesterId: preferredRoute.semesterId,
        departmentId: preferredRoute.departmentId || '',
        streamId: preferredRoute.streamId || '',
        moduleKey: subjectKey,
        dataKey: resolved.dataKey,
        placementId: resolved.placementId
      };
    }
  }
  if(preferredRoute?.semesterId)return null;
  const found = window.MoraCurriculum?.findPlacementForModule?.(subjectKey);
  if (found?.placementId) return found;
  const semId = SUBJECTS[subjectKey]?.semesterId || 'sem1';
  const placed = window.MoraCurriculum?.getPlacement?.(semId, null, null, subjectKey);
  if (placed?.placementId) {
    return {
      semesterId: semId,
      departmentId: '',
      streamId: '',
      moduleKey: subjectKey,
      dataKey: subjectKey,
      placementId: placed.placementId
    };
  }
  return null;
}

let _subjectHomeCurriculumRefreshEpoch = -1;
function hydrateSubjectHomePlacement({ triggerCatalog = true, syncUrl = true } = {}) {
  if (state.screen !== 'subjectHome' || !state.currentSubject) return 'noop';
  if (hasBundledSubjectQuestions(state.currentSubject) || isSyntheticDevSubject(state.currentSubject)) return 'noop';
  if (!state.curriculumRoute?.placementId) {
    const resolved = resolveSubjectHomePlacement(state.currentSubject, state.curriculumRoute);
    if (resolved?.placementId) {
      _subjectHomeCurriculumRefreshEpoch = -1;
      state.curriculumRoute = resolved;
      state.curriculumSemester = resolved.semesterId;
      state.curriculumDepartment = resolved.departmentId || '';
      state.curriculumStream = resolved.streamId || '';
      if (syncUrl) syncRouteFromState(true);
      // Advance _navigationEpoch before starting loadRemoteCatalog() so its current() guard matches.
      renderApp();
      if (triggerCatalog && state.remoteCatalog?.placementId !== resolved.placementId) {
        loadRemoteCatalog();
      }
      return 'hydrated';
    }
    const status = window.MoraCurriculum?.getStatus?.();
    if (status?.source === 'bundled') {
      if (status.error && !status.loading) return 'error';
      if ((!status.loading || _subjectHomeCurriculumRefreshEpoch !== _navigationEpoch) &&
          typeof window.MoraCurriculum?.refresh === 'function') {
        _subjectHomeCurriculumRefreshEpoch = _navigationEpoch;
        window.MoraCurriculum.refresh().catch(() => {});
      }
      return 'pending';
    }
    return 'unavailable';
  }
  const live=window.MoraCurriculum?.getStatus?.();
  if(live?.source==='bundled')return live.error&&!live.loading?'error':'pending';
  if(window.MoraCurriculum?.getModuleInfo &&
      window.MoraCurriculum.getModuleInfo(state.currentSubject,state.curriculumRoute.placementId)?.placementId!==state.curriculumRoute.placementId)
    return 'unavailable';
  if (triggerCatalog && (state.remoteCatalog?.placementId !== state.curriculumRoute.placementId ||
      state.remoteCatalog?.catalogRevision !== live?.revision)) {
    loadRemoteCatalog();
    return 'loading';
  }
  return 'ready';
}

// Auth initialises first, then renders the app/router.
// Start Modules bundle fetch in parallel with auth when booting directly on /dashboard or /catalog.
if (typeof document !== 'undefined' && document.documentElement?.dataset?.studyStartup === 'modules' && typeof preloadModulesPagesBundle === 'function') {
  preloadModulesPagesBundle();
}
bootAuth().catch(() => {
  showAuthUnavailable();
  return false;
}).then(async ready => {
  if (ready === false) return;
  await window.MoraCurriculum.initialize({
    deferCachedRefresh:true,
    project:SUPABASE_URL, rpc:(name,args)=>_sb.rpc(name,args),
    accountGeneration:()=>authGeneration, navigationGeneration:()=>_navigationEpoch,
    isBusy:()=>isActiveQuizScreen(),
    onChange:()=>{
      publishedContentTransport.clearCache?.();
      if(!_routerReady)return;
      if(state.screen==='subjectHome'){
        hydrateSubjectHomePlacement({triggerCatalog:true,syncUrl:true});
        renderApp();
        return;
      }
      if(['landing','curriculumModules','enrollmentCatalog','dashboard'].includes(state.screen))renderApp();
    }
  });
  window.MoraEnrollments?.configure({
    client:_sb,userId:getUserId,accountGeneration:()=>authGeneration,
    onChange:()=>{if(_routerReady && ['landing','curriculumModules','enrollmentCatalog','dashboard'].includes(state.screen))renderApp();}
  });
  window.MoraSemesterEnrollments?.configure({client:_sb,userId:getUserId,accountGeneration:()=>authGeneration,
    onJoined:()=>window.MoraEnrollments?.refresh(),
    onChange:()=>{if(_routerReady&&['landing','curriculumModules','enrollmentCatalog','dashboard'].includes(state.screen))renderApp();}});
  initRouter();
  if(window.MoraCurriculum.getStatus().source==='cache')void window.MoraCurriculum.refresh();
  renderChatMessages();
});

let _remoteCatalogRequest=0;
let _remoteQuizStart=null;
let _remoteProgressRequest=0;
async function loadRemotePracticeProgress(){
  const catalog=state.remoteCatalog,key=state.currentSubject,owner=getUserId(),generation=authGeneration;
  if(!catalog||!['ready','offline'].includes(catalog.status))return;
  const request=++_remoteProgressRequest;
  catalog.progressStatus='loading';catalog.progressAnswers=[];
  catalog.progressOwner=owner;catalog.progressGeneration=generation;
  const current=()=>request===_remoteProgressRequest&&catalog===state.remoteCatalog&&key===state.currentSubject&&
    owner===getUserId()&&generation===authGeneration;
  renderApp();
  try{
    if(typeof window.dbLoadV2History!=='function')throw Error('PRACTICE_HISTORY_UNAVAILABLE');
    const history=await window.dbLoadV2History(key);
    if(!current())return;
    if(!Array.isArray(history.answers)||(!history.complete&&history.answers.length>=5000))throw Error('PRACTICE_HISTORY_INCOMPLETE');
    if(window.MoraSmart)await window.MoraSmart.load(key);
    if(!current())return;
    catalog.progressAnswers=history.answers;catalog.progressStatus='ready';
  }catch(_){if(!current())return;catalog.progressStatus='error';}
  if(state.screen==='subjectHome')renderApp();
}
window.addEventListener?.('mora-progress-queued',()=>{
  if(state.screen==='subjectHome'&&state.remoteCatalog)loadRemotePracticeProgress();
});
let _remoteAttemptRequest=0;
async function publishedContentTransport(action,req) {
  if(typeof window._devV2Transport==='function'){
    let timer;
    try{return await Promise.race([
      (async()=>window._devV2Transport(action,req))(),
      new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('PUBLISHED_CONTENT_TIMEOUT')),30000);})
    ]);}finally{clearTimeout(timer);}
  }
  if(window.location?.protocol==='http:'&&(window.location.hostname==='127.0.0.1'||window.location.hostname==='localhost')&&
    typeof SUPABASE_URL==='string'&&/^https:\/\//.test(SUPABASE_URL)&&/[?&]remoteContent=0(?:&|$)/.test(window.location.search||'')){
    throw Error('PUBLISHED_CONTENT_UNAVAILABLE');
  }
  const url=new URL(SUPABASE_URL+'/functions/v1/content-delivery');
  url.searchParams.set('action',action);
  for(const [key,value] of Object.entries(req)){
    if(key==='moduleKey'||value==null)continue;
    url.searchParams.set(key==='packId'||key==='assetId'?'itemId':key,value);
  }
  const cacheKey=url.toString();
  const isJson=action==='head'||action==='list'||action==='listAll'||action==='version';
  const inFlight=publishedContentTransport._inFlight||(publishedContentTransport._inFlight=new Map());
  const listCache=publishedContentTransport._listCache||(publishedContentTransport._listCache=new Map());
  if(action==='list'||action==='listAll'){
    const cached=listCache.get(cacheKey);
    if(cached&&Date.now()-cached.at<45000){
      return typeof structuredClone==='function'?structuredClone(cached.data):JSON.parse(JSON.stringify(cached.data));
    }
    if(cached)listCache.delete(cacheKey);
  }
  let entry=inFlight.get(cacheKey);
  if(!entry){
    const controller=new AbortController();let timer;
    const promise=Promise.race([(async()=>{
      const response=await fetch(cacheKey,{signal:controller.signal});
      if(!response.ok){const err=Error('PUBLISHED_CONTENT_UNAVAILABLE');err.status=response.status;throw err;}
      const payload=isJson?await response.json():new Uint8Array(await response.arrayBuffer());
      if(action==='list'||action==='listAll'){
        if(listCache.size>=100){
          const oldest=listCache.keys().next().value;
          if(oldest!==undefined)listCache.delete(oldest);
        }
        listCache.set(cacheKey,{at:Date.now(),data:payload});
      }
      return payload;
    })(),new Promise((_,reject)=>{
      // Include response-body reads; headers arriving alone do not finish delivery.
      timer=setTimeout(()=>{reject(Error('PUBLISHED_CONTENT_TIMEOUT'));controller.abort();},30000);
    })]).finally(()=>{
      clearTimeout(timer);
      if(inFlight.get(cacheKey)===entry)inFlight.delete(cacheKey);
    });
    entry={promise,waiters:0};
    inFlight.set(cacheKey,entry);
  }
  entry.waiters++;
  const result=await entry.promise;
  const needsClone=action==='list'||action==='listAll'||entry.waiters>1;
  if(!needsClone)return result;
  if(isJson)return typeof structuredClone==='function'?structuredClone(result):JSON.parse(JSON.stringify(result));
  return result instanceof Uint8Array?result.slice():new Uint8Array(result);
}
window.MoraPublishedContentTransport=publishedContentTransport;
publishedContentTransport.clearCache=()=>{publishedContentTransport._listCache?.clear();};
publishedContentTransport.listPlacement=async(placementId,buckets)=>{
  const listEach=()=>Promise.all(buckets.map(bucket=>publishedContentTransport('list',{placementId,bucket})));
  if(typeof window._devV2Transport==='function')return listEach();
  const flagKey=typeof SUPABASE_URL==='string'&&SUPABASE_URL&&typeof sessionStorage!=='undefined'
    ?'mora_unapplied_list_all_v1:'+SUPABASE_URL:'';
  let unapplied=false;
  if(flagKey){try{unapplied=sessionStorage.getItem(flagKey)==='1';}catch(_){}}
  if(unapplied)return listEach();
  try{
    const all=await publishedContentTransport('listAll',{placementId});
    if(all?.placementId!==placementId||typeof all?.moduleKey!=='string'||!all?.buckets||typeof all.buckets!=='object'){
      throw Error('INVALID_PUBLISHED_LIST');
    }
    const listCache=publishedContentTransport._listCache;
    const now=Date.now();
    return buckets.map(bucket=>{
      const group={placementId:all.placementId,moduleKey:all.moduleKey,
        entries:Array.isArray(all.buckets[bucket])?all.buckets[bucket]:[]};
      if(listCache&&typeof SUPABASE_URL==='string'){
        try{
          const u=new URL(SUPABASE_URL+'/functions/v1/content-delivery');
          u.searchParams.set('action','list');u.searchParams.set('placementId',placementId);u.searchParams.set('bucket',bucket);
          listCache.set(u.toString(),{at:now,data:group});
        }catch(_){}
      }
      return group;
    });
  }catch(error){
    if(error?.status===400){
      if(flagKey){try{sessionStorage.setItem(flagKey,'1');}catch(_){}}
      return listEach();
    }
    throw error;
  }
};

async function loadRemoteCatalog(retryFailed = false) {
  const route=state.curriculumRoute,key=state.currentSubject;
  if(!route?.placementId)return;
  if(retryFailed)publishedContentTransport.clearCache?.();
  const catalogRevision=window.MoraCurriculum?.getStatus?.()?.revision;
  const serial=++_remoteCatalogRequest,generation=authGeneration,navigation=_navigationEpoch;
  const current=()=>serial===_remoteCatalogRequest&&generation===authGeneration&&
    navigation===_navigationEpoch&&state.currentSubject===key&&
    state.curriculumRoute?.placementId===route.placementId&&state.screen==='subjectHome';
  const previous=state.remoteCatalog;
  const reusable=retryFailed && previous?.placementId===route.placementId && previous?.failed?.length &&
    previous.status==='ready' ? previous.entries : [];
  const previousView=state.remoteCatalog?.placementId===route.placementId?state.remoteCatalog.view:'home';
  const previousSetup=state.remoteCatalog?.placementId===route.placementId?{
    selectedUnitIds:state.remoteCatalog.selectedUnitIds?.slice(),practiceMode:state.remoteCatalog.practiceMode,
    practiceCount:state.remoteCatalog.practiceCount}:{};
  state.remoteCatalog={catalogRevision,status:'loading',placementId:route.placementId,entries:[],view:previousView};
  renderApp();
  try{
    const authored=window.MoraCurriculum?.getModuleEntries(key,route.placementId);
    if(!authored)throw Error('CATALOG_UNAVAILABLE');
    const unitRows=new Map(authored.units.map(row=>[row.id,row.label]));
    const allowed={pastUnit:unitRows,targetNormal:unitRows,targetHard:unitRows,
      pastPaper:new Map(authored.papers.map(row=>[row.id,row.label]))};
    const buckets=window.MoraPublishedMenu?.buckets||['pastUnit','pastPaper'];
    const failed=[];
    let groups=null;
    if(typeof publishedContentTransport.listPlacement==='function'&&typeof window._devV2Transport!=='function'){
      try{groups=await publishedContentTransport.listPlacement(route.placementId,buckets);}
      catch(_){groups=null;}
    }
    if(!groups){
      groups=await Promise.all(buckets.map(async bucket=>{
        try{return await publishedContentTransport('list',{placementId:route.placementId,bucket});}
        catch(_){failed.push({bucket,label:bucket});return null;}
      }));
    }
    if(groups.every(group=>!group))throw Error('CATALOG_UNAVAILABLE');
    if(!current())return;
    const entries=[];
    for(let i=0;i<groups.length;i++){
      const bucket=buckets[i],group=groups[i];
      if(group===null)continue;
      if(group?.placementId!==route.placementId||group.moduleKey!==key||!Array.isArray(group.entries)||group.entries.length>100)
        throw Error('INVALID_PUBLISHED_LIST');
      for(const item of group.entries){
        if(item.bucket!==bucket||!allowed[bucket].has(item.entryId)||
          typeof item.versionId!=='string'||!Number.isSafeInteger(item.revision)||item.revision<1)
          throw Error('INVALID_PUBLISHED_LIST');
        entries.push({id:item.entryId,bucket,label:allowed[bucket].get(item.entryId),
          placementId:route.placementId,versionId:item.versionId});
      }
    }
    const authoredById=new Map([...authored.units,...authored.papers].map(row=>[row.id,row]));
    entries.sort((a,b)=>buckets.indexOf(a.bucket)-buckets.indexOf(b.bucket)||
      (authoredById.get(a.id)?.sort_order||0)-(authoredById.get(b.id)?.sort_order||0)||
      String(authoredById.get(a.id)?.paper_key||authoredById.get(a.id)?.unit_key||a.id).localeCompare(
        String(authoredById.get(b.id)?.paper_key||authoredById.get(b.id)?.unit_key||b.id),undefined,{numeric:true}));
    if(window.MoraPublishedMenu){
      if(entries.length>100)throw Error('PUBLISHED_MENU_TOO_LARGE');
      // Verify unit membership/counts without loading any images. Bound concurrency.
      let next=0;
      await Promise.all(Array.from({length:Math.min(3,entries.length)},async()=>{
        while(next<entries.length){
          const item=entries[next++];
          if(!current())return;
          const prior=reusable.find(row=>row.bucket===item.bucket&&row.id===item.id&&row.versionId===item.versionId);
          if(prior?.questionIndex){
            item.questionCount=prior.questionCount;
            item.questionIndex=prior.questionIndex;
            continue;
          }
          try{
            const scope={project:typeof SUPABASE_URL==='undefined'?undefined:SUPABASE_URL,moduleKey:key,
              placementId:route.placementId,bucket:item.bucket,entryId:item.id};
            if(typeof window.MoraPublishedMenu?.loadVersionSummary==='function'){
              const summary=await window.MoraPublishedMenu.loadVersionSummary(scope,item.versionId,publishedContentTransport);
              item.questionCount=summary.questionCount;
              item.questionIndex=summary.questionIndex;
            }else{
              const verified=await window.MoraPublishedContent.loadVersion(scope,item.versionId,publishedContentTransport);
              try{Object.assign(item,window.MoraPublishedMenu.summarize(verified));}finally{verified.release();}
            }
          }catch(_){failed.push(item);}
        }
      }));
      if(!current())return;
    }
    if(failed.length){
      for(let i=entries.length-1;i>=0;i--)if(failed.includes(entries[i]))entries.splice(i,1);
      if(!entries.length)throw Error('CATALOG_UNAVAILABLE');
    }
    if(window.MoraPublishedCache){
      try{
        const saved=await window.MoraPublishedCache.listReady({project:SUPABASE_URL,
          placementId:route.placementId,moduleKey:key});
        if(!current())return;
        for(const item of entries){
          const copy=saved.find(row=>row.bucket===item.bucket&&row.entryId===item.id);
          item.savedVersionId=copy?.versionId||null;
          item.cached=item.savedVersionId===item.versionId;
        }
      }catch(_){/* Online catalog still works when offline storage is unavailable. */}
    }
    state.remoteCatalog={catalogRevision,status:'ready',placementId:route.placementId,entries,failed,authored,view:previousView,...previousSetup};
    if(typeof window.dbLoadDifficultyOverrides==='function')void window.dbLoadDifficultyOverrides(key).catch(()=>{});
    if(['units','targetNormal','targetHard'].includes(previousView)){
      const available=remoteMenuUnits().filter(u=>u.questionCount).map(u=>u.unitKey);
      state.remoteCatalog.selectedUnitIds=previousSetup.selectedUnitIds?.filter(id=>available.includes(id))||available;
    }
    await loadRemotePracticeProgress();
    if (state.screen !== 'subjectHome') renderApp();
  }catch(error){
    if(current()){
      const entries=[],failed=[];
      try{
        const authored=window.MoraCurriculum?.getModuleEntries(key,route.placementId);
        const saved=await window.MoraPublishedCache?.listReady({project:SUPABASE_URL,
          placementId:route.placementId,moduleKey:key})||[];
        if(!current())return;
        for(const row of saved){
          const source=['pastUnit','targetNormal','targetHard'].includes(row.bucket)?authored?.units:row.bucket==='pastPaper'?authored?.papers:[];
          const match=source?.find(item=>item.id===row.entryId);
          if(match){
            const item={id:row.entryId,bucket:row.bucket,label:match.label,
              placementId:route.placementId,versionId:row.versionId,savedVersionId:row.versionId,cached:true};
            if(window.MoraPublishedMenu){
              try{
                const verified=await window.MoraPublishedCache.openCached({...row,moduleKey:key,
                  placementId:route.placementId,project:SUPABASE_URL});
                try{Object.assign(item,window.MoraPublishedMenu.summarize(verified));}finally{verified.release();}
              }catch(_){failed.push(item);continue;}
            }
            entries.push(item);
          }
        }
      }catch(_){/* Keep the explicit retry state. */}
      if(!current())return;
      state.remoteCatalog={catalogRevision,status:entries.length?'offline':'error',placementId:route.placementId,entries,failed,
        authored:window.MoraCurriculum?.getModuleEntries(key,route.placementId),view:previousView,...previousSetup};
      if(entries.length&&['units','targetNormal','targetHard'].includes(previousView)){
        const available=remoteMenuUnits().filter(u=>u.questionCount).map(u=>u.unitKey);
        state.remoteCatalog.selectedUnitIds=previousSetup.selectedUnitIds?.filter(id=>available.includes(id))||available;
      }
      if(entries.length)await loadRemotePracticeProgress();
      if(!entries.length || state.screen !== 'subjectHome') renderApp();
    }
  }
}

async function downloadRemoteEntry(entryId,bucket){
  const catalog=state.remoteCatalog,route=state.curriculumRoute,key=state.currentSubject;
  const item=catalog?.status==='ready'&&catalog.entries.find(row=>row.id===entryId&&row.bucket===bucket);
  if(!item||item.downloading||!window.MoraPublishedCache)return;
  const generation=authGeneration,navigation=_navigationEpoch;
  const current=()=>generation===authGeneration&&navigation===_navigationEpoch&&
    state.remoteCatalog===catalog&&state.curriculumRoute?.placementId===route?.placementId;
  item.downloading=true;catalog.downloadError='';renderApp();
  try{
    const saved=await window.MoraPublishedCache.download({project:SUPABASE_URL,moduleKey:key,
      placementId:route.placementId,bucket,entryId},publishedContentTransport,
      ()=>window.MoraOfflineCache?.verifyAppShell?.()||Promise.reject(Error('OFFLINE_RUNTIME_UNAVAILABLE')));
    if(current()){
      item.savedVersionId=saved.versionId;
      item.cached=saved.versionId===item.versionId;
    }
  }catch(error){
    if(current())catalog.downloadError='Offline copy failed verification or storage. Your previous copy was kept.';
  }finally{
    if(current()){item.downloading=false;renderApp();}
  }
}

async function removeRemoteEntry(entryId,bucket){
  const catalog=state.remoteCatalog,route=state.curriculumRoute,key=state.currentSubject;
  const item=catalog?.status==='ready'&&catalog.entries.find(row=>row.id===entryId&&row.bucket===bucket);
  if(!item||item.downloading||!window.MoraPublishedCache?.remove)return;
  const generation=authGeneration,navigation=_navigationEpoch;
  const current=()=>generation===authGeneration&&navigation===_navigationEpoch&&
    state.remoteCatalog===catalog&&state.curriculumRoute?.placementId===route?.placementId;
  item.downloading=true;catalog.downloadError='';renderApp();
  try{
    await window.MoraPublishedCache.remove({project:SUPABASE_URL,moduleKey:key,
      placementId:route.placementId,bucket,entryId});
    if(current()){
      item.savedVersionId=null;
      item.cached=false;
    }
  }catch(error){
    if(current())catalog.downloadError='Could not remove the offline copy. Please try again.';
  }finally{
    if(current()){item.downloading=false;renderApp();}
  }
}

function confirmRemoveRemoteEntry(entryId,bucket){
  const catalog=state.remoteCatalog;
  const item=catalog?.status==='ready'&&catalog.entries.find(row=>row.id===entryId&&row.bucket===bucket);
  if(!item||item.downloading||!item.cached)return;
  document.getElementById('moraOfflineRemoveDlg')?.remove();
  const dialog=document.createElement('dialog');
  dialog.id='moraOfflineRemoveDlg';
  dialog.className='mora-offline-remove-dlg';
  dialog.setAttribute('aria-labelledby','mora-offline-remove-title');
  dialog.innerHTML=`<form method="dialog" novalidate class="mora-offline-remove-card">
    <div class="mora-offline-remove-icon" aria-hidden="true">
      <svg viewBox="0 0 20 20" width="20" height="20" fill="none"><path d="M3.5 5.5h13M7.5 5.5V4a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v1.5m-7 0 .8 10.2a1.5 1.5 0 0 0 1.5 1.3h4.4a1.5 1.5 0 0 0 1.5-1.3l.8-10.2" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </div>
    <h3 id="mora-offline-remove-title">Remove offline copy?</h3>
    <p><strong>${escapeHTML(item.label||'This paper')}</strong> will be deleted from this device&rsquo;s offline storage. Your saved quiz progress is kept, and you can download it again anytime while online.</p>
    <div class="mora-offline-remove-actions">
      <button type="button" class="mora-offline-remove-cancel" data-offline-cancel>Cancel</button>
      <button type="button" class="mora-offline-remove-confirm" data-offline-confirm>Remove</button>
    </div>
  </form>`;
  document.body.appendChild(dialog);
  let closing=false;
  const closeSmoothly=()=>{
    if(closing||!dialog.open)return;
    closing=true;
    const reduced=typeof window.matchMedia==='function'&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(reduced){dialog.close();return;}
    dialog.classList.add('is-closing');
    window.setTimeout(()=>{if(dialog.open)dialog.close();},160);
  };
  const cancelBtn=dialog.querySelector('[data-offline-cancel]');
  if(cancelBtn)cancelBtn.setAttribute('data-mora-suppress-ring','1');
  dialog.addEventListener('keydown',()=>{
    dialog.querySelectorAll('[data-mora-suppress-ring]').forEach(el=>el.removeAttribute('data-mora-suppress-ring'));
  },{once:true});
  cancelBtn?.addEventListener('click',closeSmoothly);
  dialog.querySelector('[data-offline-confirm]')?.addEventListener('click',()=>{
    closeSmoothly();
    void removeRemoteEntry(entryId,bucket);
  });
  dialog.addEventListener('click',ev=>{if(ev.target===dialog)closeSmoothly();});
  dialog.addEventListener('cancel',ev=>{ev.preventDefault();closeSmoothly();});
  dialog.addEventListener('close',()=>dialog.remove(),{once:true});
  dialog.showModal();
}

function v2AttemptSources(entry,scope){
  return (entry.entries||[entry]).map(item=>({placementId:item.scope?.placementId||scope.placementId,
    bucket:item.scope?.bucket||scope.bucket,entryId:item.scope?.entryId||scope.entryId,
    versionId:item.versionId}));
}
function v2QuestionVersions(entry,questions){
  if(!entry.entryFor)return null;
  return Object.fromEntries(questions.map(question=>{
    const owner=entry.entryFor(question);
    if(!owner)throw Error('PUBLISHED_QUESTION_SOURCE_MISSING');
    return [question.id,owner.versionId];
  }));
}
function v2FlagStore(moduleKey) {
  if(typeof isFlagged!=='function' || typeof toggleFlag!=='function')return null;
  const owner=getUserId(), generation=authGeneration;
  const current=()=>owner===getUserId()&&generation===authGeneration;
  if(typeof dbLoadFlags==='function')dbLoadFlags(moduleKey).catch(()=>{});
  return {has:id=>current()&&isFlagged(moduleKey,id),toggle:id=>current()&&toggleFlag(moduleKey,id)};
}

async function startV2Quiz(onlyWrong = false,remoteSelection = null,useSaved = false,unitKeys = null,practiceOptions = null) {
  state.v2LoadError='';
  const s=isRemoteModule()?null:subj();
  const isPaper = state.appMode === 'fullpaper';
  const isExam=practiceOptions?practiceOptions.mode==='exam':onlyWrong&&state.v2Attempt?
    state.v2Attempt.complete().mode==='exam':isPaper;
  const selectionMode=practiceOptions?.selectionMode||'standard',questionCount=practiceOptions?.count||20;
  const flaggedOnly=selectionMode==='flagged';
  if(practiceOptions&&(!['practice','exam'].includes(practiceOptions.mode)||
    !['standard','weak','smart','flagged'].includes(selectionMode)||!Number.isSafeInteger(questionCount)||questionCount<1||questionCount>5000))return;
  const bucket = isPaper ? 'pastPaper' : 'pastUnit';
  const selectedRemote=onlyWrong&&state.v2Attempt?state.v2Scope:remoteSelection;
  const selectedRows=Array.isArray(selectedRemote)?selectedRemote:[selectedRemote].filter(Boolean);
  if(remoteSelection&&(selectedRows.length>(window.MoraPublishedContent.maxSources||100)||selectedRows.some(row=>
    !state.remoteCatalog?.entries.includes(row))))return;
  if(flaggedOnly&&(isPaper||isExam||unitKeys||!selectedRows.length||
    window._appSettings?.flags_enabled===false||typeof getFlaggedIds!=='function'))return;
  if(unitKeys&&(!window.MoraPublishedMenu||!Array.isArray(unitKeys)||!unitKeys.length||
    unitKeys.some(key=>!Number.isSafeInteger(key)||key<1)))return;
  const pathSource=practiceOptions?.pathSource;
  const allowedBuckets=pathSource&&Object.hasOwn(studyPathSources,pathSource)?studyPathSources[pathSource]:null;
  const missing=state.remoteCatalog?.failed||[];
  const relevant=allowedBuckets || (state.appMode==='target'?[state.remoteCatalog?.view]:['pastPaper','pastUnit']);
  if(!onlyWrong&&missing.some(row=>flaggedOnly||((unitKeys||selectedRows.length>1)&&relevant.includes(row.bucket)))){
    state.v2LoadError='Retry the missing sources before starting this mixed quiz.';
    renderApp();
    return;
  }
  if(pathSource&&(!allowedBuckets||!unitKeys||!selectedRows.length))return;
  if(unitKeys&&selectedRows.some(row=>allowedBuckets ? !allowedBuckets.includes(row.bucket) : state.appMode==='target'
    ? row.bucket!==state.remoteCatalog?.view : !['pastUnit','pastPaper'].includes(row.bucket)))return;
  if(selectedRows.length>1&&(isPaper||selectedRows.some(row=>(!unitKeys&&!flaggedOnly&&row.bucket!=='pastUnit')||
    row.placementId!==selectedRows[0].placementId)||
    new Set(selectedRows.map(row=>row.bucket+'|'+row.id)).size!==selectedRows.length))return;
  if(useSaved&&!remoteSelection?.savedVersionId)return;
  
  if (!selectedRows.length&&state.topics.length === 0) { alert('Please select at least one item.'); return; }
  if (!selectedRows.length&&state.topics.length > 1) { alert('Choose published units from their cards to start mixed practice.'); return; }
  
  const selectedKey = selectedRows[0]?.entryId||selectedRows[0]?.id||state.topics[0];
  const list = isRemoteModule() ? (state.remoteCatalog?.entries||[]) : (isPaper ? s.pastPaper : s.pastUnit);
  const match = selectedRows[0] || (isRemoteModule()
    ? list.find(x=>x.id===selectedKey&&x.bucket===bucket&&x.placementId===state.curriculumRoute.placementId)
    : list.find(x => (isPaper ? x.year : x.unit) === selectedKey));
  if (!match) { alert('Entry not found.'); return; }
  
  const scope = {
    moduleKey: state.currentSubject,
    placementId: match.placementId || 'unknown',
    bucket:match.bucket||bucket,
    entryId: match.entryId || match.id
  };
  const scopes=selectedRows.length>1?selectedRows.map(row=>({moduleKey:scope.moduleKey,
    placementId:row.placementId,bucket:row.bucket,entryId:row.entryId||row.id})):[scope];

  if (onlyWrong && state.v2Attempt && state.v2Entry) {
    const wrongIds = [];
    for (const q of state.questions) {
      const fb = state.v2Attempt.feedback(q.id);
      if (fb?.automatic && !fb.correct) wrongIds.push(q.id);
    }
    if (wrongIds.length === 0) { alert('No wrong questions to retry!'); return; }
    
    const ownerId = getUserId();
    const mode = isExam ? 'exam' : 'practice';
    const retryEntry = state.v2Entry;
    const retryQuestions = retryEntry.questions.filter(q => wrongIds.includes(q.id));
    state.v2Entry = null; // Keep verified assets alive across the new attempt.
    resetQuizAttemptState();
    state.v2Entry = retryEntry;
    state.v2Scope = scope;
    state.v2Attempt = window.MoraV2Attempt.create({
      moduleKey: scope.moduleKey,
      contentVersionId: state.v2Entry.versionId,
      sources:scope.placementId==='unknown'?[]:v2AttemptSources(retryEntry,scope),
      questionVersions:v2QuestionVersions(retryEntry,retryQuestions),
      ownerId: ownerId === 'guest' ? null : ownerId,
      questions: retryQuestions,
      mode,
      flagStore: v2FlagStore(scope.moduleKey),
      enqueueBatch: window.MoraProgressOutbox?.enqueueBatch,
      saveAnswer: window.dbSaveV2Answer, 
      saveSession: window.dbSaveV2Session,
      saveSmart:window.MoraSmart?window.MoraSmart.record:null,
      saveRegrade:window.MoraRegrading?.published||null
    });
    
    state.questions = retryQuestions;
    state.current = 0;
    state.answered = false;
    state.score = 0;
    state.quizStartTime = Date.now();
    state.quizPausedTotalMs = 0;
    state.quizLastPausedAt = 0;
    if (isExam) {
      state.examPages = typeof buildExamPages === 'function' ? buildExamPages(retryQuestions) : [retryQuestions];
      state.examCurrentPage = 0;
      state.examPaperTitle = String(match?.title || match?.year || 'Exam Paper');
      state.v2ExamApis = new Map();
    }
    state.screen = isExam ? 'examQuiz' : 'quiz';
    if (isExam) document.body.classList.add('exam-active');
    startTimer();
    if (isExam && typeof showExamTransition === 'function') {
      showExamTransition({
        mode: 'exam',
        isReady: true,
        paperLabel: String(match?.title || match?.year || 'Exam Paper'),
        questionCount: retryQuestions.length
      }, () => renderApp());
    } else {
      renderApp();
      window.MoraCelebrationController?.showLoadingOverlay?.({
        ...(typeof currentQuizLoadingCopy === 'function' ? currentQuizLoadingCopy() : {}),
        ready: true,
        minDurationMs: 1750
      });
    }
    return;
  }
  
  resetQuizAttemptState();
  if (typeof snapshotPreQuizCelebrationBaseline === 'function') snapshotPreQuizCelebrationBaseline();
  state._loadingExamMode = isExam;
  state._loadingPracticeOverlay = !isExam;
  const examPaperTitle = String(
    match?.title ||
    match?.label ||
    (match?.year ? `${match.year} Exam Paper` : '') ||
    state.pathAttempt?.label ||
    (isExam ? 'Exam Paper' : '')
  ).trim();
  const examLaunch = (isExam && typeof showExamTransition === 'function') ? showExamTransition({
    mode: 'exam',
    isReady: false,
    allowSkip: false,
    paperLabel: examPaperTitle,
    questionCount: Number(match?.questionCount) || 0
  }) : null;
  const practiceLoader = (!isExam && window.MoraCelebrationController?.showLoadingOverlay)
    ? window.MoraCelebrationController.showLoadingOverlay({
        ...(typeof currentQuizLoadingCopy === 'function' ? currentQuizLoadingCopy() : {}),
        ready: false,
        minDurationMs: 1750
      })
    : null;
  if (!practiceLoader) state._loadingPracticeOverlay = false;
  state.screen = 'quizLoading';
  renderApp();
  const request=++_remoteAttemptRequest,generation=authGeneration,navigation=_navigationEpoch;
  const ownerAtStart=getUserId();
  const current=()=>request===_remoteAttemptRequest&&generation===authGeneration&&
    navigation===_navigationEpoch&&ownerAtStart===getUserId()&&state.screen==='quizLoading'&&
    state.currentSubject===scope.moduleKey&&(!isRemoteModule()||state.curriculumRoute?.placementId===scope.placementId);
  
  let entry=null;
  try {
    const offline=(useSaved||state.remoteCatalog?.status==='offline')&&window.MoraPublishedCache;
    if(unitKeys||flaggedOnly){
      const loaded=[];
      try{
        for(let i=0;i<scopes.length;i++){
          const item=offline?await window.MoraPublishedCache.openCached({...scopes[i],project:SUPABASE_URL}):
            await window.MoraPublishedContent.loadVersion(scopes[i],selectedRows[i].versionId,publishedContentTransport);
          if(!current()){item.release();for(const prior of loaded)prior.release();state._loadingExamMode=false;state._loadingPracticeOverlay=false;examLaunch?.cancel?.();practiceLoader?.cancel?.();return;}
          if(item.versionId!==selectedRows[i].versionId){item.release();throw Error('OFFLINE_VERSION_CHANGED');}
          try{loaded.push(unitKeys?window.MoraPublishedMenu.selectUnits(item,unitKeys):item);}catch(error){item.release();throw error;}
        }
        entry=loaded.length===1?loaded[0]:window.MoraPublishedContent.combineEntries(loaded);
      }catch(error){for(const item of loaded)item.release();throw error;}
    }else if(scopes.length>1){
      if(offline){
        const loaded=[];
        try{
          for(const item of scopes)loaded.push(await window.MoraPublishedCache.openCached({...item,project:SUPABASE_URL}));
          entry=window.MoraPublishedContent.combineEntries(loaded);
        }catch(error){for(const item of loaded)item.release();throw error;}
      }else entry=await window.MoraPublishedContent.loadEntries(scopes,publishedContentTransport);
    }else entry = offline
      ? await window.MoraPublishedCache.openCached({...scope,project:SUPABASE_URL})
      : await window.MoraPublishedContent.loadEntry(scope, publishedContentTransport);
    if(!current()){entry.release();state._loadingExamMode=false;state._loadingPracticeOverlay=false;examLaunch?.cancel?.();practiceLoader?.cancel?.();return;}
    if(useSaved&&entry.versionId!==remoteSelection.savedVersionId){entry.release();throw Error('OFFLINE_VERSION_CHANGED');}
    
    let attemptQuestions=entry.questions;
    if(flaggedOnly){
      const flagged=getFlaggedIds(scope.moduleKey);
      attemptQuestions=attemptQuestions.filter(q=>flagged.has(q.id)&&(!practiceOptions.flagId||q.id===practiceOptions.flagId));
      if(!attemptQuestions.length)throw Error('NO_FLAGGED_QUESTIONS');
    }else if(practiceOptions&&!isPaper){
      const difficulty = ['all','normal','hard'].includes(practiceOptions.difficulty) ? practiceOptions.difficulty : 'all';
      const overrides = typeof window.getDifficultyOverrides === 'function' ? window.getDifficultyOverrides(scope.moduleKey) : null;
      const difficultyPool = difficulty === 'all'
        ? entry.questions
        : entry.questions.filter(q => {
            const qEntry = entry.entryFor?.(q) || entry;
            const bucketHard = qEntry?.scope?.bucket === 'targetHard';
            const candidate = bucketHard && !q.hard ? { ...q, hard: true } : q;
            return window.MoraPublishedMenu?.matchesDifficulty
              ? window.MoraPublishedMenu.matchesDifficulty(candidate, difficulty, overrides)
              : (difficulty === 'hard' ? Boolean(candidate.hard) : !candidate.hard);
          });
      if(!difficultyPool.length)throw Error('NO_DIFFICULTY_QUESTIONS');
      let history;
      try{if(typeof window.dbLoadV2History!=='function')throw Error('PRACTICE_HISTORY_UNAVAILABLE');
        history=await window.dbLoadV2History(scope.moduleKey);
        if(!Array.isArray(history.answers)||(!history.complete&&history.answers.length>=5000))throw Error('PRACTICE_HISTORY_INCOMPLETE');
      }catch(error){if(selectionMode!=='standard')throw error;history={answers:[]};}
      if(!current()){entry.release();state._loadingExamMode=false;state._loadingPracticeOverlay=false;examLaunch?.cancel?.();practiceLoader?.cancel?.();return;}
      const metadata=entry.entries?entry.entries.map(item=>({...window.MoraPublishedMenu.summarize(item),versionId:item.versionId})):
        [{...window.MoraPublishedMenu.summarize(entry),versionId:entry.versionId}];
      const progress=window.MoraPublishedMenu.progress(metadata,history.answers);
      if(selectionMode==='smart'){
        if(!window.MoraSmart)throw Error('Smart practice is currently unavailable. Please retry.');
        await window.MoraSmart.load(scope.moduleKey);
        if(!current()){entry.release();state._loadingExamMode=false;state._loadingPracticeOverlay=false;examLaunch?.cancel?.();practiceLoader?.cancel?.();return;}
        const versions=v2QuestionVersions(entry,difficultyPool);
        attemptQuestions=window.MoraSmart.select(scope.moduleKey,difficultyPool,progress,questionCount,q=>versions?.[q.id]||entry.versionId);
      }else attemptQuestions=window.MoraPublishedMenu.selectQuestions(difficultyPool,progress,selectionMode,questionCount,window._appSettings||{});
      if(!attemptQuestions.length)throw Error('NO_WEAK_QUESTIONS');
    }
    if(attemptQuestions.length>5000)throw Error('ATTEMPT_QUESTION_LIMIT');
    const mode = isExam ? 'exam' : 'practice';
    state.v2Attempt = window.MoraV2Attempt.create({
      moduleKey: scope.moduleKey,
      contentVersionId: entry.versionId,
      sources:scope.placementId==='unknown'?[]:v2AttemptSources(entry,scope),
      questionVersions:v2QuestionVersions(entry,attemptQuestions),
      ownerId: ownerAtStart === 'guest' ? null : ownerAtStart,
      questions: attemptQuestions,
      fullPaper: isPaper && !unitKeys && !onlyWrong && !flaggedOnly && scope.bucket==='pastPaper' &&
        scopes.length===1 && attemptQuestions.length===entry.questions.length,
      mode,
      flagStore: v2FlagStore(scope.moduleKey),
      enqueueBatch: window.MoraProgressOutbox?.enqueueBatch,
      saveAnswer: window.dbSaveV2Answer,
      saveSession: window.dbSaveV2Session,
      saveSmart:window.MoraSmart?window.MoraSmart.record:null,
      saveRegrade:window.MoraRegrading?.published||null
    });
    state.v2Scope = scope;
    state.v2Entry = entry;
    
    state.questions = attemptQuestions;
    state.current = 0;
    state.answered = false;
    state.score = 0;
    state.results = [];
    state.quizStartTime = Date.now();
    state.quizPausedTotalMs = 0;
    state.quizLastPausedAt = 0;
    state._loadingExamMode = false;
    const sourceLabels = new Map();
    for (const row of [...(state.remoteCatalog?.entries || []), ...selectedRows]) {
      if (row?.id && row?.bucket) {
        const lbl = String(row.label || row.title || '').trim();
        if (lbl) sourceLabels.set(`${row.bucket}:${row.id}`, lbl);
      }
    }
    state.v2SourceLabels = sourceLabels;
    const isMultiSourceSession = Boolean(flaggedOnly || unitKeys?.length || practiceOptions?.pathSource || scopes.length > 1);
    let sessionKind = '';
    if (flaggedOnly) {
      sessionKind = 'Flagged Review';
    } else if (practiceOptions?.isMixedSetup || (practiceOptions?.pathSource && (!unitKeys || unitKeys.length !== 1))) {
      sessionKind = practiceOptions?.difficulty === 'hard'
        ? 'Mixed Practice · Hard'
        : practiceOptions?.difficulty === 'normal'
          ? 'Mixed Practice · Normal'
          : 'Mixed Practice';
    } else if (unitKeys?.length === 1) {
      const rawUnit = entry?.manifest?.units?.[unitKeys[0]];
      const unitName = typeof rawUnit === 'string'
        ? rawUnit
        : (rawUnit && typeof rawUnit.label === 'string' ? rawUnit.label : '');
      const uLabel = String(practiceOptions?.topicLabel || unitName || '').trim();
      sessionKind = uLabel || 'Topic Practice';
    } else if (isMultiSourceSession) {
      sessionKind = 'Mixed Practice';
    }
    state.v2SessionKind = sessionKind;
    const resolvedV2Title = String(
      sessionKind ||
      match?.title ||
      match?.label ||
      entry?.meta?.title ||
      (match?.year ? `${match.year} Exam Paper` : '') ||
      state.pathAttempt?.label ||
      (isExam ? 'Exam Paper' : '')
    ).trim();
    state.examPaperTitle = resolvedV2Title || (isExam ? 'Exam Paper' : '');
    if (isExam) {
      state.examPages = typeof buildExamPages === 'function' ? buildExamPages(attemptQuestions) : [attemptQuestions];
      state.examCurrentPage = 0;
      state.v2ExamApis = new Map();
    }
    state.screen = isExam ? 'examQuiz' : 'quiz';
    if (isExam) document.body.classList.add('exam-active');
    if(!isExam&&!practiceOptions)state.countdownLimit=0;
    startTimer();
    if (isExam) {
      if (examLaunch && !examLaunch.finished && typeof examLaunch.setReady === 'function') {
        examLaunch.setReady({
          paperLabel: examPaperTitle,
          questionCount: attemptQuestions.length,
          allowSkip: true,
          onSwap: () => renderApp()
        });
      } else {
        renderApp();
      }
    } else {
      state._loadingPracticeOverlay = false;
      renderApp();
      practiceLoader?.setReady?.(typeof currentQuizLoadingCopy === 'function' ? currentQuizLoadingCopy() : {});
    }
  } catch (err) {
    if(state.v2Entry!==entry)entry?.release?.();
    state._loadingExamMode = false;
    state._loadingPracticeOverlay = false;
    examLaunch?.cancel?.();
    practiceLoader?.cancel?.();
    if(!current())return;
    console.error('V2 Attempt failed', err);
    state.v2LoadError=err.message==='ATTEMPT_QUESTION_LIMIT'?'This attempt exceeds 5,000 questions. Choose a smaller question count in practice setup.':
      err.message==='NO_FLAGGED_QUESTIONS'?'No saved flags are available in this module.':
      err.message==='NO_DIFFICULTY_QUESTIONS'?'No questions match the selected difficulty filter in these topics.':
      err.message==='NO_WEAK_QUESTIONS'?'No automatically wrong questions remain in this selection. Refresh progress or choose Standard.':
      ['PRACTICE_HISTORY_UNAVAILABLE','PRACTICE_HISTORY_INCOMPLETE'].includes(err.message)?
      'Progress could not be verified. Retry progress or choose Standard.':'Could not load verified content. Select the quiz again to retry.';
    state.screen = 'subjectHome';
    renderApp();
  }
}

async function startV2HistoryRetry(detail){
  if(state.screen!=='history'||!detail||typeof detail.moduleKey!=='string'||
    !Array.isArray(detail.answers)||!detail.answers.length||detail.answers.length>100||
    !Array.isArray(detail.sources)||!detail.sources.length||detail.sources.length>(window.MoraPublishedContent.maxSources||100)||
    detail.sources.some(source=>typeof source.versionId!=='string'))return;
  const source=detail.sources[0],scope={moduleKey:detail.moduleKey,
    placementId:source.placementId,bucket:source.bucket,entryId:source.entryId};
  const ownerAtStart=getUserId(),generation=authGeneration;
  state.screen='quizLoading';renderApp();
  const request=++_remoteAttemptRequest,navigation=_navigationEpoch;
  const current=()=>request===_remoteAttemptRequest&&generation===authGeneration&&
    ownerAtStart===getUserId()&&navigation===_navigationEpoch&&state.screen==='quizLoading';
  let entry=null;
  try{
    const loaded=[];
    try{
      for(const item of detail.sources){
        const verified=await window.MoraPublishedContent.loadVersion({
          moduleKey:detail.moduleKey,placementId:item.placementId,bucket:item.bucket,
          entryId:item.entryId},item.versionId,publishedContentTransport);
        if(!current()){verified.release();for(const prior of loaded)prior.release();return;}
        loaded.push(verified);
      }
      entry=loaded.length===1?loaded[0]:window.MoraPublishedContent.combineEntries(loaded);
    }catch(error){for(const item of loaded)item.release();throw error;}
    if(!current()){entry.release();return;}
    const byId=new Map(entry.questions.map(q=>[q.id,q]));
    const wrong=new Set();
    for(const item of detail.answers){
      const question=byId.get(item.response?.questionId);
      const owner=entry.entryFor?.(question)||entry;
      if(!question||item.response.contentVersionId!==owner.versionId)throw Error('RETRY_SOURCE_MISMATCH');
      const mark=window.MoraV2Responses.mark(question,item.response,owner.versionId,
        item.selfAssessment||null);
      if(mark.automatic&&!mark.correct)wrong.add(question.id);
    }
    const questions=entry.questions.filter(q=>wrong.has(q.id));
    if(!questions.length)throw Error('RETRY_NOT_AVAILABLE');
    resetQuizAttemptState();
    state.currentSubject=scope.moduleKey;
    state.appMode='pastpaper';
    state.v2Scope=scope;
    state.v2Entry=entry;
    state.v2Attempt=window.MoraV2Attempt.create({moduleKey:scope.moduleKey,
      contentVersionId:entry.versionId,sources:v2AttemptSources(entry,scope),
      questionVersions:v2QuestionVersions(entry,questions),
      ownerId:ownerAtStart==='guest'?null:ownerAtStart,questions,mode:'practice',
      flagStore:v2FlagStore(scope.moduleKey),
      enqueueBatch: window.MoraProgressOutbox?.enqueueBatch,
      saveAnswer:window.dbSaveV2Answer,saveSession:window.dbSaveV2Session,
      saveRegrade:window.MoraRegrading?.published||null});
    state.v2ReturnScreen='history';
    state.questions=questions;
    state.quizStartTime=Date.now();
    state.quizPausedTotalMs=0;
    state.quizLastPausedAt=0;
    state.countdownLimit=0;
    state.countdownRemaining=0;
    state.timerSeconds=0;
    state.screen='quiz';
    if(typeof startTimer==='function')startTimer();
    renderApp();
  }catch(error){
    if(state.v2Entry===entry)resetQuizAttemptState();
    else entry?.release?.();
    if(!current())return;
    state.screen='history';renderApp();
    alert('Could not load the original published questions for retry. Your saved attempt is unchanged.');
  }
}
document.addEventListener('mora-v2-history-retry',event=>startV2HistoryRetry(event.detail));

function renderV2Quiz() {
  const q = state.questions[state.current];
  const _qDisplayNum = state.current + 1;
  const _qDisplayTot = state.questions.length;
  const pct = (state.current) / (_qDisplayTot) * 100;
  const isExam = state.screen === 'examQuiz';

  const navigationDisabled = state.timerPaused ? ' disabled' : '';
  const finishButton = '<button class="btn-check v2-finish-attempt" onclick="requestFinishPracticeAttempt(true)">Finish Attempt</button>';
  let navButtons = '';
  if (state.current > 0) {
    navButtons += '<button class="nav-btn prev" onclick="prevQuestion()"' + navigationDisabled + '>&larr; Previous</button>';
  }
  if (state.current < state.questions.length - 1) {
    if (state.answered || isExam) {
      navButtons += '<button class="nav-btn next" onclick="nextQuestion()"' + navigationDisabled + '>Next &rarr;</button>';
    }
  } else {
    if (state.answered || isExam) {
      navButtons += finishButton;
    }
  }
  if (isExam && state.timerPaused && state.current < state.questions.length - 1) navButtons += finishButton;

  // We use a check button globally for practice mode
  const checkLabel = q.answer?.mode === 'self_mark' ? 'Show model answer' :
    q.answer?.mode === 'manual' ? 'Submit response' : 'Check';
  const checkBtn = !isExam && !state.answered
    ? `<button id="btnCheck" class="btn-check" onclick="checkV2Answer()" disabled>${checkLabel}</button>` : '';

  const html = `
    <section class="v2-player">
    <div class="q-header">
      <div class="q-progress-bar"><div class="q-progress-fill" style="width: ` + pct + `%"></div></div>
      <div class="q-meta">
        <span class="q-count">Question ` + _qDisplayNum + ` of ` + _qDisplayTot + `</span>
        <div class="v2-timer-controls">
          <span class="q-timer" id="quiz-timer">` + formatTime(state.countdownLimit>0?state.countdownRemaining:state.timerSeconds||0) + `</span>
          <button id="pauseTimerBtn" class="v2-pause-btn" type="button" aria-pressed="${state.timerPaused?'true':'false'}" onclick="togglePauseTimer();document.getElementById('pauseTimerBtn')?.focus()">${state.timerPaused?'Resume':'Pause'}</button>
        </div>
        ${window._appSettings?.flags_enabled !== false ? `<div class="v2-flag-actions">
          ${renderV2FlagPicker()}
          ${renderV2FlagButton(state.current)}
        </div>` : ''}
      </div>
      ${state.timerPaused?'<p class="v2-pause-status" role="status">Paused. Answers and question navigation are locked.</p>':''}
    </div>
    <div class="v2-player-workspace">
      <div class="q-body v2-player-content">
        <div id="v2-question-host" data-mora-block-render></div>
        <aside id="v2-question-visual" class="v2-question-visual" aria-label="Question visual" hidden></aside>
      </div>
      <aside id="v2-question-guide" class="v2-react-help" data-mora-block-render aria-label="Januda Ayya guide"></aside>
    </div>
    <footer class="q-nav v2-question-nav">
      <div id="v2-help-action"></div>
      ` + navButtons + `
      ` + checkBtn + `
    </footer>
    </section>
  `;
  
  // Hydration will happen in renderApp
  return html;
}

function renderV2FlagButton(index, review = false) {
  const flagged = !!state.v2Attempt?.isFlagged?.(state.questions[index].id);
  const label = review ? `Flag question ${index + 1} for review` : 'Flag question for review';
  return `<button ${review ? '' : 'id="v2-flag-current"'} class="v2-flag-toggle" type="button" data-flag-question="${index}"
    aria-label="${label}" aria-pressed="${flagged}" title="${label}" onclick="toggleV2Flag(${index},this)"
    ${!review && state.timerPaused ? 'disabled' : ''}>
    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21V4m0 1c5-5 9 4 14 0v11c-5 4-9-5-14 0"/></svg>
    <span>${flagged ? 'Flagged' : 'Flag'}</span>
  </button>`;
}

window.addEventListener('mora-flags-changed', event=>{
  if(event.detail?.subject!==state.currentSubject)return;
  if(state.screen==='subjectHome'&&state.remoteCatalog){renderApp();return;}
  if(!state.v2Attempt)return;
  if(window.MoraStudyUI?.isMounted?.(document.getElementById('app'),'question-player')){
    if (document.querySelector('#app [data-react-player="v2-exam"]') && typeof v2ExamProgressSnapshot === 'function') {
      window.MoraStudyUI.syncExamMeta?.(v2ExamProgressSnapshot());
      return;
    }
    window.MoraStudyUI.refreshV2Nav({
      currentFlagged: !!state.v2Attempt.isFlagged(state.questions[state.current]?.id),
      flagOptions: v2FlagOptionsData(),
      questionMapItems: typeof buildQuestionMapItems === 'function' ? buildQuestionMapItems() : []
    });
    window.MoraDesktopShell?.refreshSession?.();
    return;
  }
  for(const button of document.querySelectorAll('.v2-flag-toggle[data-flag-question]')){
    const question=state.questions[Number(button.dataset.flagQuestion)];
    if(!question)continue;
    const flagged=state.v2Attempt.isFlagged(question.id);
    button.setAttribute('aria-pressed',String(flagged));
    button.querySelector('span').textContent=flagged?'Flagged':'Flag';
  }
  refreshV2FlagPicker();
});

function v2FlagOptions() {
  const active = state.screen !== 'results';
  return state.questions.flatMap((question, index) => {
    if (!state.v2Attempt?.isFlagged?.(question.id)) return [];
    const current = active && index === state.current;
    const locked = state.screen === 'quiz' && index > state.current && !state.answered;
    return `<option value="${index}"${current || locked ? ' disabled' : ''}>Question ${index + 1}${current ? ' (current)' : ''}</option>`;
  }).join('');
}

function renderV2FlagPicker() {
  const options = v2FlagOptions();
  return `<select id="v2-flag-jump" class="v2-flag-jump" aria-label="Go to flagged question"
    onchange="jumpToV2Flag(this)"${options ? '' : ' hidden'}${state.screen !== 'results' && state.timerPaused ? ' disabled' : ''}>
    <option value="">Flagged questions</option>${options}
  </select>`;
}

function refreshV2FlagPicker() {
  if (window.MoraStudyUI?.isMounted?.(document.getElementById('app'), 'question-player')) {
    window.MoraStudyUI.refreshV2Nav({
      flagOptions: v2FlagOptionsData(),
      ...(typeof buildQuestionMapItems === 'function' ? { questionMapItems: buildQuestionMapItems() } : {})
    });
    return;
  }
  const picker = document.getElementById('v2-flag-jump');
  if (!picker) return;
  const options = v2FlagOptions();
  picker.innerHTML = '<option value="">Flagged questions</option>' + options;
  picker.hidden = !options;
}

function toggleV2Flag(index, button) {
  const attempt = state.v2Attempt;
  const question = state.questions[index];
  const review = state.screen === 'results' && state.showReview;
  if (window._appSettings?.flags_enabled === false || !attempt || !question ||
      (!review && (!isActiveQuizScreen() || state.timerPaused || index !== state.current))) return;
  const flagged = attempt.toggleFlag(question.id);
  if (!review && window.MoraStudyUI?.isMounted?.(document.getElementById('app'), 'question-player')) {
    window.MoraStudyUI.refreshV2Nav({
      currentFlagged: flagged,
      flagOptions: v2FlagOptionsData(),
      ...(typeof buildQuestionMapItems === 'function' ? { questionMapItems: buildQuestionMapItems() } : {})
    });
    return;
  }
  if (review && window.MoraStudyUI?.isMounted?.(document.getElementById('app'), 'results')) {
    mountUnifiedResults(document.getElementById('app'));
    return;
  }
  button.setAttribute('aria-pressed', String(flagged));
  button.querySelector('span').textContent = flagged ? 'Flagged' : 'Flag';
  refreshV2FlagPicker();
}

function jumpToV2Flag(picker) {
  const selected = picker.value;
  picker.value = '';
  if (window._appSettings?.flags_enabled === false || selected === '') return;
  const index = Number(selected);
  const attempt = state.v2Attempt;
  const question = state.questions[index];
  if (!question || !attempt?.isFlagged(question.id)) return;
  if (state.screen === 'results' && state.showReview) {
    const row = document.getElementById('v2-review-question-' + index);
    row?.focus({preventScroll:true});
    row?.scrollIntoView({block:'start'});
  } else if (navigateV2Question(index, true)) {
    requestAnimationFrame(() => {
      if (state.v2Attempt === attempt && state.current === index && isActiveQuizScreen())
        document.getElementById('v2-flag-current')?.focus({preventScroll:true});
    });
  }
}

function revealV2Navigation() {
  const verdict = arguments[0] || null;
  const nav = document.querySelector('#app .v2-question-nav');
  if (!nav || (state.screen !== 'quiz' && state.screen !== 'examQuiz')) return false;
  if (window.MoraStudyUI?.isMounted?.(document.getElementById('app'), 'question-player')) {
    const step = typeof getPracticeStepNeighbors === 'function' ? getPracticeStepNeighbors() : null;
    window.MoraStudyUI.refreshV2Nav({
      answered: true,
      paused: !!state.timerPaused,
      currentIndex: state.current,
      total: state.questions.length,
      isExam: state.screen === 'examQuiz',
      flagOptions: v2FlagOptionsData(),
      ...(typeof buildV2JumpOptions === 'function' ? { jumpOptions: buildV2JumpOptions() } : {}),
      ...(typeof buildQuestionMapItems === 'function' ? { questionMapItems: buildQuestionMapItems() } : {}),
      ...(step ? { flaggedOnlyMode: step.flaggedOnly, showPrev: step.prevIdx >= 0, showNext: step.nextIdx >= 0 } : {}),
      ...(verdict ? { verdict } : {})
    });
    window.MoraDesktopUI?.mountStudySurface();
    window.MoraDesktopShell?.refreshSession();
    window.MoraDesktopShell?.mountSessionControls();
    return true;
  }
  nav.querySelector('#btnCheck')?.remove();
  refreshV2FlagPicker();
  window.MoraDesktopUI?.mountStudySurface();
  if (nav.querySelector('.next, .v2-finish-attempt')) return true;
  const button = document.createElement('button');
  if (state.current < state.questions.length - 1) {
    button.className = 'nav-btn next';
    button.textContent = 'Next →';
    button.addEventListener('click', () => window.nextQuestion());
  } else {
    button.className = 'btn-check v2-finish-attempt';
    button.textContent = 'Finish Attempt';
    button.addEventListener('click', () => requestFinishPracticeAttempt(true));
  }
  nav.append(button);
  window.MoraDesktopShell?.refreshSession();
  window.MoraDesktopShell?.mountSessionControls();
  return true;
}

function checkV2Answer() {
  const q = state.questions[state.current];
  if (state.screen !== 'quiz' || state.answered || state.timerPaused || !state.v2ResponseApi ||
      state.v2RenderedQuestionId !== q?.id || !state.v2ResponseApi.canCheck()) return;
  if (state.invalidDrafts?.has(q.id)) return;
  const val = state.v2ResponseApi.checkAnswer();
  state.v2Attempt.setAnswer(q.id, val.value);
  if (q.answer?.mode === 'self_mark') {
    state.v2ModelRevealedId = q.id;
    if (state._v2RevealedAttempt !== state.v2Attempt || !(state.v2RevealedIds instanceof Set)) {
      state._v2RevealedAttempt = state.v2Attempt;
      state.v2RevealedIds = new Set();
    }
    state.v2RevealedIds.add(q.id);
    document.getElementById('btnCheck')?.setAttribute('hidden', '');
    const useInlineSolution = Boolean(typeof window.openJanudaWithExplanation === 'function' && q.explanation?.length);
    if (useInlineSolution) {
      state.v2ResponseApi.showExplanation?.();
      if (_activeHints?.open && typeof dismissJanudaHintCard === 'function') dismissJanudaHintCard();
      v2ReactHelp?.refresh({ checked: true, paused: false });
      const inlineCard = document.querySelector('#v2-question-host .mora-inline-solution-card');
      if (inlineCard && typeof inlineCard.scrollIntoView === 'function') {
        const reduced = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
        inlineCard.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest' });
      }
    } else {
      if (typeof chatState !== 'undefined' && chatState.isOpen && typeof toggleChat === 'function') {
        toggleChat();
      }
      v2ReactHelp?.refresh({ checked: true, paused: false, revealModel: true });
    }
    if (typeof syncV2VisualSlot === 'function') syncV2VisualSlot();
    if (window.MoraStudyUI?.isMounted?.(document.getElementById('app'), 'question-player')) {
      const step = typeof getPracticeStepNeighbors === 'function' ? getPracticeStepNeighbors() : null;
      window.MoraStudyUI.refreshV2Nav({
        answered: true,
        paused: !!state.timerPaused,
        currentIndex: state.current,
        total: state.questions.length,
        isExam: false,
        flagOptions: typeof v2FlagOptionsData === 'function' ? v2FlagOptionsData() : [],
        ...(typeof buildV2JumpOptions === 'function' ? { jumpOptions: buildV2JumpOptions() } : {}),
        ...(typeof buildQuestionMapItems === 'function' ? { questionMapItems: buildQuestionMapItems() } : {}),
        ...(step ? { flaggedOnlyMode: step.flaggedOnly, showPrev: step.prevIdx >= 0, showNext: step.nextIdx >= 0 } : {})
      });
      window.MoraDesktopUI?.mountStudySurface?.();
      window.MoraDesktopShell?.refreshSession?.();
      window.MoraDesktopShell?.mountSessionControls?.();
    }
    return;
  }
  const verdict = val?.isCorrect === true ? 'correct' : val?.isCorrect === false ? 'wrong' : null;
  if (verdict === 'correct') {
    window.MoraSoundEffects?.playCorrect?.();
    if (!state.devBlockFixture) window.MoraCelebrationController?.popXpBurst?.(15);
  }
  else if (verdict === 'wrong') window.MoraSoundEffects?.playWrong?.();
  state.v2Attempt.markChecked(q.id);
  state.answered = true;
  if (typeof chatState !== 'undefined' && chatState.isOpen && _activeHints?.open && typeof renderChatMessages === 'function') {
    renderChatMessages();
  }
  if (typeof syncV2VisualSlot === 'function') syncV2VisualSlot();
  if (!revealV2Navigation(verdict)) {
    renderApp();
    return;
  }
  try {
    v2ReactHelp?.refresh({ checked: true, paused: state.timerPaused });
  } catch {
    renderApp();
  }
}

// Intercept checkAnswer for legacy to not break
const _legacyCheckAnswer = window.checkAnswer;
window.checkAnswer = function() {
  if (state.v2Attempt) return checkV2Answer();
  if (_legacyCheckAnswer) return _legacyCheckAnswer();
};

window.nextQuestion = function() {
  const allowSkip = arguments[0] === true;
  if (state.screen !== 'quiz' && state.screen !== 'examQuiz') return;
  if (state.timerPaused) return;
  const activeQ = state.questions?.[state.current];
  const revealedSelfMark = activeQ?.answer?.mode === 'self_mark' && state.v2ModelRevealedId === activeQ?.id;
  if (!allowSkip && !state.answered && !revealedSelfMark && state.screen !== 'examQuiz') return;
  const step = typeof getPracticeStepNeighbors === 'function' ? getPracticeStepNeighbors() : null;
  const targetIdx = step ? step.nextIdx : (state.current + 1 < state.questions.length ? state.current + 1 : -1);
  if (targetIdx < 0) {
    if (allowSkip && step?.flaggedOnly) return;
    if (state.screen === 'quiz') {
      if (typeof requestFinishPracticeAttempt === 'function') return requestFinishPracticeAttempt(true);
    }
    return finishQuizAttempt(true);
  }
  navigateV2Question(targetIdx, Boolean(allowSkip || revealedSelfMark));
};

window.prevQuestion = function() {
  const step = typeof getPracticeStepNeighbors === 'function' ? getPracticeStepNeighbors() : null;
  const targetIdx = step ? step.prevIdx : (state.current - 1);
  if (targetIdx >= 0) navigateV2Question(targetIdx, true);
};

function navigateV2Question(index, allowSkip = false) {
  const exam = state.screen === 'examQuiz';
  const curQ = state.questions?.[state.current];
  const canLeaveCurrent = allowSkip || state.answered || (curQ?.answer?.mode === 'self_mark' && state.v2ModelRevealedId === curQ?.id);
  if (!state.v2Attempt || (!exam && state.screen !== 'quiz') || state.timerPaused ||
      !Number.isInteger(index) || index < 0 || index >= state.questions.length || index === state.current ||
      (!exam && !canLeaveCurrent && index > state.current)) return false;
  let history;
  if(!exam && typeof chatState!=='undefined' && Array.isArray(chatState.messages)){
    history=janudaQuestionHistory.get(state.v2Attempt);
    if(!history){history=new Map();janudaQuestionHistory.set(state.v2Attempt,history);}
    history.set(curQ.id,chatState.messages.filter(m=>!m.loading && !m.error));
  }
  if (typeof resetAndCloseJanudaForNextQuestion === 'function') resetAndCloseJanudaForNextQuestion();
  else if (typeof clearActiveWalkthrough === 'function') clearActiveWalkthrough();
  if (exam && state.v2ResponseApi && state.v2RenderedQuestionId === state.questions[state.current].id)
    captureV2Draft(state.v2Attempt,state.questions[state.current].id,state.v2ResponseApi.getAnswer(),document.getElementById('v2-question-host'));
  if (state.v2ResponseApi) {
    try { state._prevV2ResponseApi?.dispose?.(); } catch (_) {}
    state._prevV2ResponseApi = state.v2ResponseApi;
  }
  state.v2ResponseApi = null;
  state.v2ModelRevealedId = null;
  state.v2ExamApis?.forEach?.(api => { try { api?.dispose?.(); } catch (_) {} });
  state.v2ExamApis = null;
  state.v2RenderedQuestionId = null;
  state.current = index;
  const questionId = state.questions[index].id;
  if(history?.has(questionId)){
    chatState.messages=history.get(questionId).slice();
    renderChatMessages();
  }
  state.answered = exam ? state.v2Attempt.getAnswer(questionId) !== null : state.v2Attempt.isChecked(questionId);
  renderApp();
  return true;
}

let v2QuestionRenderer = null;
let v2ReactHelp = null;
let v2ReactHelpLoading = null;
const v2AssetUrlCache = typeof WeakMap === 'function' ? new WeakMap() : null;
const v2AttemptTokens = typeof WeakMap === 'function' ? new WeakMap() : null;
let v2AttemptTokenCounter = 0;
let v2StagingEl = null;
let v2HydrateSeq = 0;

function getV2AttemptToken(attempt) {
  if (!v2AttemptTokens || !attempt || typeof attempt !== 'object') return '';
  let tok = v2AttemptTokens.get(attempt);
  if (!tok) {
    tok = `att-${++v2AttemptTokenCounter}`;
    v2AttemptTokens.set(attempt, tok);
  }
  return tok;
}

function getV2CachedAssetMap(questionEntry) {
  if (!v2AssetUrlCache || !questionEntry || typeof questionEntry !== 'object') return null;
  let map = v2AssetUrlCache.get(questionEntry);
  if (!map) {
    map = new Map();
    v2AssetUrlCache.set(questionEntry, map);
  }
  return map;
}

function tryResolveSyncV2Assets(questionEntry, assetIds) {
  if (!Array.isArray(assetIds) || !assetIds.length) return [];
  const cacheMap = getV2CachedAssetMap(questionEntry);
  const pairs = [];
  for (const id of assetIds) {
    const url = (typeof questionEntry?.cachedImage === 'function' && questionEntry.cachedImage(id)) || cacheMap?.get(id) || null;
    if (!url) return null;
    pairs.push([id, url]);
  }
  return pairs;
}

async function resolveAsyncV2Asset(questionEntry, id) {
  const url = await questionEntry.image(id);
  getV2CachedAssetMap(questionEntry)?.set(id, url);
  return [id, url];
}

function getV2OffscreenStage() {
  if (typeof document === 'undefined' || typeof document.createElement !== 'function' ||
      !document.body || typeof document.body.appendChild !== 'function') return null;
  if (!v2StagingEl || !v2StagingEl.isConnected) {
    v2StagingEl = document.createElement('div');
    v2StagingEl.setAttribute('aria-hidden', 'true');
    v2StagingEl.setAttribute('inert', '');
    v2StagingEl.style.cssText = 'position:fixed;left:-9999px;top:0;width:760px;height:1px;overflow:hidden;visibility:hidden;pointer-events:none;contain:layout style;';
    document.body.appendChild(v2StagingEl);
  }
  return v2StagingEl;
}

function nodeNeedsMathFormatting(node) {
  if (!node) return false;
  if (typeof node.querySelector === 'function' && node.querySelector('.mq-math-display, .mq-math-inline')) return true;
  const txt = String(node.textContent || '');
  return txt.includes('$') || txt.includes('\\(') || txt.includes('\\[');
}

function disposePersistedStimuli(container, exceptNode = null) {
  if (!container || typeof container.querySelectorAll !== 'function') return;
  for (const stim of container.querySelectorAll('.mq-stimulus')) {
    if (stim === exceptNode) continue;
    if (stim.dataset) delete stim.dataset.moraPersisted;
    const fns = stim._moraStimulusCleanups;
    if (Array.isArray(fns)) {
      while (fns.length) {
        try { fns.pop()?.(); } catch (_) {}
      }
    }
  }
}
function disposeV2QuestionHelp() {
  v2ReactHelp?.dispose();
  v2ReactHelp = null;
}

function loadV2QuestionHelp() {
  if (window.MoraReactQuestionHelp) return Promise.resolve(window.MoraReactQuestionHelp);
  if (!v2ReactHelpLoading) {
    const loadScript = src => new Promise(resolve => {
      const script = document.createElement('script');
      script.src = src;
      const done = () => {
        script.remove();
        resolve();
      };
      script.addEventListener('load', done, { once: true });
      script.addEventListener('error', done, { once: true });
      document.head.append(script);
    });
    v2ReactHelpLoading = (window.MoraReactRuntime ? Promise.resolve() : loadScript('/vendor/react-question/react-runtime.min.js?v=328'))
      .then(() => window.MoraReactRuntime ? loadScript('/vendor/react-question/question-help.min.js?v=328') : undefined)
      .then(() => window.MoraReactQuestionHelp || null)
      .finally(() => { v2ReactHelpLoading = null; });
  }
  return v2ReactHelpLoading;
}

function buildV2WalkthroughInfo(explanationEl) {
  const q = state.questions?.[state.current];
  const qEntry = state.v2Entry?.entryFor?.(q) || state.v2Entry;
  const unitMap = qEntry?.manifest?.units || {};
  const unitLabel = String(publishedUnitLabel(q, unitMap)).trim();
  const fb = q && state.v2Attempt?.feedback?.(q.id);
  const isCorrect = Boolean(fb?.automatic && fb?.correct);
  let correctLetter = '';
  if (q?.answer?.mode === 'single' && Array.isArray(q.options)) {
    const idx = q.options.findIndex((opt, i) => String(opt?.id ?? opt?.label ?? letters[i] ?? i + 1) === String(q.answer.value));
    if (idx >= 0) correctLetter = String(q.options[idx]?.label ?? letters[idx] ?? idx + 1).toUpperCase();
  }
  let explanationHtml = '';
  if (explanationEl) {
    const clone = explanationEl.cloneNode(true);
    clone.removeAttribute?.('hidden');
    clone.querySelector?.('.mq-explanation-title')?.remove?.();
    clone.querySelector?.('.mora-inline-sol-head')?.remove?.();
    clone.querySelectorAll?.('.mora-sol-step-ask, .mora-inline-sol-hide-btn')?.forEach?.(el => el.remove());
    explanationHtml = clone.innerHTML || '';
  }
  return {
    questionKey: String(q?.id || `v2:${state.current}`),
    displayNum: (state.current || 0) + 1,
    unitLabel,
    isCorrect,
    isStructured: Boolean(q?.answer?.mode === 'self_mark' || q?.type === 'structured'),
    correctLetter,
    explanationHtml: explanationHtml || '<p>Review the explanation steps with Januda Ayya.</p>'
  };
}

function openJanudaForCurrentV2Solution() {
  if (typeof window.openJanudaWithExplanation !== 'function') return;
  const explanationEl = document.querySelector('#v2-question-host .mq-explanation');
  window.openJanudaWithExplanation(buildV2WalkthroughInfo(explanationEl));
}

function askJanudaAboutV2Step(stepInfo) {
  if (typeof window.openJanudaWithExplanation !== 'function') return;
  const explanationEl = document.querySelector('#v2-question-host .mq-explanation');
  window.openJanudaWithExplanation(buildV2WalkthroughInfo(explanationEl));
  const q = state.questions?.[state.current];
  const v2Meta = typeof extractV2QuestionMeta === 'function' ? extractV2QuestionMeta(q, (state.current || 0) + 1) : null;
  const qLabel = v2Meta?.numberLabel || `Q${(state.current || 0) + 1}`;
  const cleanExcerpt = String(stepInfo?.text || '').replace(/\s+/g, ' ').trim().slice(0, 100);
  const prompt = cleanExcerpt
    ? `Explain Step ${stepInfo?.stepNum || 1} of ${qLabel}: "${cleanExcerpt}"`
    : `Explain Step ${stepInfo?.stepNum || 1} of ${qLabel}.`;
  setTimeout(() => {
    const input = document.getElementById('chatInput');
    if (!input) return;
    input.value = prompt;
    if (typeof getUserId === 'function' && getUserId() && typeof sendChatMessage === 'function') {
      sendChatMessage();
    } else {
      input.focus();
    }
  }, 60);
}

function enhanceV2QuestionHelp(host, hints, explanation, isCurrent, sourceExplanationEl = explanation) {
  if (!hints && !explanation) return;
  const expSource = sourceExplanationEl || explanation;
  const hasExplanation = () => state.answered || Boolean(expSource && !expSource.hidden);
  const checkedAtLoad = hasExplanation();
  loadV2QuestionHelp().then(player => {
    if (!player || !isCurrent() || host.contains(document.activeElement) ||
        hasExplanation() !== checkedAtLoad) return;
    const hintParent = hints?.parentNode;
    const explanationParent = explanation?.parentNode;
    const helpHost = document.getElementById('v2-question-guide');
    const action = document.getElementById('v2-help-action');
    const visualRegion = document.getElementById('v2-question-visual');
    if (!helpHost || !action || !visualRegion) return;
    const openWalkthrough = typeof window.openJanudaWithExplanation === 'function'
      ? () => window.openJanudaWithExplanation(buildV2WalkthroughInfo(expSource))
      : undefined;
    const onOpenExplanation = openWalkthrough;
    const onAskJanuda = undefined;
    try {
      v2ReactHelp = player.mount(helpHost, { hints, explanation, action, visualRegion, onOpenExplanation, onAskJanuda }, {
        checked: checkedAtLoad, paused: state.timerPaused
      });
      if (explanation && explanation === expSource) explanation.hidden = false;
      if (typeof syncV2VisualSlot === 'function') syncV2VisualSlot();
    } catch {
      if (hints) hintParent?.append(hints);
      if (explanation && explanation === expSource) {
        explanation.hidden = !checkedAtLoad;
        explanationParent?.append(explanation);
      }
    }
  });
}

function syncV2VisualSlot() {
  const host = typeof document !== 'undefined' && typeof document.getElementById === 'function'
    ? document.getElementById('v2-question-host') : null;
  const visualRegion = typeof document !== 'undefined' && typeof document.getElementById === 'function'
    ? document.getElementById('v2-question-visual') : null;
  if (!host || !visualRegion || host === visualRegion || typeof visualRegion.append !== 'function') return;
  const contentWrap = typeof visualRegion.closest === 'function' ? visualRegion.closest('.v2-player-content') : null;
  const isAnsweredPractice = state.screen === 'quiz' && state.answered;
  if (!(typeof isLivePlaygroundsEnabled === 'function' && isLivePlaygroundsEnabled()) || !isAnsweredPractice) {
    visualRegion.hidden = true;
    contentWrap?.removeAttribute?.('data-has-visual');
    return;
  }
  const guideHost = document.getElementById('v2-question-guide');
  const hostBlocks = typeof host.querySelectorAll === 'function'
    ? [...host.querySelectorAll('.mq-explanation .mq-playground-block')] : [];
  const guideBlocks = guideHost && typeof guideHost.querySelectorAll === 'function'
    ? [...guideHost.querySelectorAll('.mq-explanation .mq-playground-block')] : [];
  for (const block of [...hostBlocks, ...guideBlocks]) {
    if (block.parentElement !== visualRegion) visualRegion.append(block);
  }
  const hasVisual = Boolean(visualRegion.children?.length);
  visualRegion.hidden = !hasVisual;
  if (hasVisual) contentWrap?.setAttribute?.('data-has-visual', 'true');
  else contentWrap?.removeAttribute?.('data-has-visual');
}

function hydrateV2ExamPage() {
  const attempt = state.v2Attempt;
  const entry = state.v2Entry;
  const pages = Array.isArray(state.examPages) ? state.examPages : [];
  const pageIdx = state.examCurrentPage || 0;
  const flaggedOnly = Boolean(state.flaggedOnlyMode);
  const page = typeof getActiveExamVisibleQuestions === 'function' ? getActiveExamVisibleQuestions() : (pages[pageIdx] || []);
  if (!attempt || !entry || !page.length) return;

  state.v2ExamApis?.forEach?.(api => { try { api?.dispose?.(); } catch (_) {} });
  const apis = new Map();
  apis.loading=true;
  state.v2ExamApis = apis;
  const filteredPage=state.flaggedPage;

  const isCurrent = () => state.v2Attempt === attempt && state.v2Entry === entry &&
    state.screen === 'examQuiz' && state.examCurrentPage === pageIdx &&
    Boolean(state.flaggedOnlyMode) === flaggedOnly && state.v2ExamApis === apis && state.flaggedPage===filteredPage;
  const scrollEl = document.querySelector('#app .mora-exam-scroll');
  let userInteractedScroll = false;
  if (scrollEl) {
    const markUserScroll = () => { userInteractedScroll = true; };
    scrollEl.addEventListener('wheel', markUserScroll, { once: true, passive: true });
    scrollEl.addEventListener('touchstart', markUserScroll, { once: true, passive: true });
    scrollEl.addEventListener('pointerdown', markUserScroll, { once: true, passive: true });
    scrollEl.scrollTop = 0;
  }
  const keepTopBeforeInteraction = () => {
    if (scrollEl && !userInteractedScroll && scrollEl.scrollTop > 0) {
      scrollEl.scrollTop = 0;
    }
  };

  const rendererPromise = v2QuestionRenderer
    ? Promise.resolve(v2QuestionRenderer)
    : import('/js/question_renderer.js?v=328').then(module => (v2QuestionRenderer = module));

  // Hydrate sticky shared-reference hosts (2+ consecutive questions sharing a stimulus or single figure)
  const sharedHosts = document.querySelectorAll('#app .mora-v2-shared-ref-host[data-v2-shared-group]');
  const answerHosts=Array.from(document.querySelectorAll('#app .mora-v2-exam-host[data-v2-exam-qid]'));
  for(const host of answerHosts)host.inert=true;
  let outstanding=sharedHosts.length+page.length;
  const ready=()=>{
    if(!isCurrent() || --outstanding!==0)return;
    apis.loading=false;
    for(const host of answerHosts)host.inert=!!state.timerPaused;
    state.clockReady?.();
  };
  const failed=host=>{
    if(!isCurrent() || !host?.isConnected)return;
    host.inert=false;
    const message=document.createElement('p'),retry=document.createElement('button');
    message.setAttribute('role','alert');
    message.textContent='Could not load this question or its images.';
    retry.type='button';
    retry.textContent='Retry';
    retry.addEventListener('click',()=>{if(isCurrent())renderApp();});
    host.replaceChildren(message,retry);
  };
  for (const sHost of sharedHosts) {
    const stimId = sHost.getAttribute('data-v2-shared-stimulus') || '';
    const sharedAssetId = sHost.getAttribute('data-v2-shared-asset') || '';
    const firstQid = sHost.getAttribute('data-v2-shared-first-qid') || '';
    const sampleQ = page.find(item => item.id === firstQid) || page[0];
    if (!sampleQ) continue;
    const questionEntry = entry.entryFor?.(sampleQ) || entry;
    const stimObj = stimId ? questionEntry?.stimuli?.[stimId] : null;
    const refAssets = [];
    if (stimObj) {
      if (Array.isArray(stimObj.body)) {
        for (const b of stimObj.body) if (b?.type === 'image' && b.assetId && !refAssets.includes(b.assetId)) refAssets.push(b.assetId);
      }
      if (Array.isArray(stimObj.images)) {
        for (const id of stimObj.images) if (id && !refAssets.includes(id)) refAssets.push(id);
      }
    } else if (sharedAssetId) {
      refAssets.push(sharedAssetId);
    }
    const mountShared = (renderer, pairs) => {
      if (!isCurrent() || !sHost.isConnected) return;
      const images = Object.fromEntries(pairs.map(([id, src]) => [id, { ...questionEntry.images[id], src }]));
      const stage = window.MoraFormatting?.renderMath ? getV2OffscreenStage() : null;
      const target = stage ? document.createElement('div') : sHost;
      if (stage) stage.appendChild(target);
      const handle = typeof renderer.renderSharedReference === 'function'
        ? renderer.renderSharedReference(target, { stimulus: stimObj, assetId: sharedAssetId }, { images, stimuli: questionEntry.stimuli }, {
          studyPlayer: true,
          disablePlaygrounds: !(typeof isLivePlaygroundsEnabled === 'function' && isLivePlaygroundsEnabled())
        })
        : { dispose() {} };
      const commitShared = () => {
        if (!isCurrent() || !sHost.isConnected) {
          try { handle?.dispose?.(); } catch (_) {}
          target.remove?.();
          return;
        }
        if (target !== sHost) {
          sHost.replaceChildren(...target.childNodes);
          target.remove();
        }
        apis.set(`shared:${sHost.getAttribute('data-v2-shared-group')}`, {
          dispose() {
            try { handle?.dispose?.(); } catch (_) {}
            sHost.replaceChildren();
          }
        });
        window.MoraDesktopUI?.mountFigures?.(sHost);
        ready();
      };
      if (stage && nodeNeedsMathFormatting(target)) {
        Promise.race([
          window.MoraFormatting.renderMath(target).catch(() => false),
          new Promise(resolve => setTimeout(resolve, 180))
        ]).then(commitShared).catch(()=>failed(sHost));
      } else {
        commitShared();
      }
    };
    const syncSharedPairs = v2QuestionRenderer ? tryResolveSyncV2Assets(questionEntry, refAssets) : null;
    if (v2QuestionRenderer && syncSharedPairs) {
      try { mountShared(v2QuestionRenderer, syncSharedPairs); } catch (_) { failed(sHost); }
    } else {
      Promise.all([
        rendererPromise,
        ...refAssets.map(id => resolveAsyncV2Asset(questionEntry, id))
      ]).then(([renderer, ...pairs]) => mountShared(renderer, pairs)).catch(() => failed(sHost));
    }
  }

  for (const q of page) {
    const host = document.querySelector(`#app .mora-v2-exam-host[data-v2-exam-qid="${CSS.escape(q.id)}"]`);
    if (!host) { failed(scrollEl?.querySelector?.('.mora-exam-card') || scrollEl); continue; }
    const suppressStimulus = host.getAttribute('data-v2-suppress-stimulus') === '1';
    const suppressAssetId = host.getAttribute('data-v2-suppress-asset') || '';
    const questionEntry = entry.entryFor?.(q) || entry;
    const assetIds = questionEntry.questionAssets(q).filter(id => !suppressAssetId || id !== suppressAssetId);

    const mountOne = (renderer, pairs) => {
      if (!isCurrent() || !host.isConnected) return;
      const images = Object.fromEntries(pairs.map(([id, src]) => [id, { ...questionEntry.images[id], src }]));
      const stage = window.MoraFormatting?.renderMath ? getV2OffscreenStage() : null;
      const target = stage ? document.createElement('div') : host;
      if (stage) stage.appendChild(target);
      else host.innerHTML = '';
      const api = renderer.renderQuestion(target, q, {
        images, stimuli: questionEntry.stimuli
      }, {
        studyLayout: true,
        studyPlayer: true,
        mode: 'exam',
        hideControls: true,
        suppressStimulus,
        suppressAssetId,
        disablePlaygrounds: !(typeof isLivePlaygroundsEnabled === 'function' && isLivePlaygroundsEnabled()),
        locked: !!state.timerPaused,
        response: state.invalidDrafts?.get(q.id) ?? attempt.getAnswer(q.id),
        onChange: () => {
          if (attempt.state() === 'active' && isCurrent()) {
            const prior=window.MoraV2Responses.status(q,attempt.getAnswer(q.id));
            captureV2Draft(attempt,q.id,api.getAnswer(),host);
            if(prior===window.MoraV2Responses.status(q,attempt.getAnswer(q.id)))return;
            window.MoraStudyUI?.syncExamMeta?.(v2ExamProgressSnapshot());
            window.MoraDesktopShell?.refreshSession?.();
          }
        }
      });
      const commitOne = () => {
        if (!isCurrent() || !host.isConnected) {
          try { api?.dispose?.(); } catch (_) {}
          target.remove?.();
          return;
        }
        if (target !== host) {
          host.replaceChildren(api.root);
          target.remove();
        }
        if (!state.timerPaused && state.invalidDrafts?.has(q.id)) captureV2Draft(attempt,q.id,api.getAnswer(),host);
        apis.set(q.id, api);
        ready();
        window.MoraDesktopUI?.mountFigures?.(host);
        keepTopBeforeInteraction();
        if (state.timerPaused) {
          for (const control of host.querySelectorAll('input,select,textarea,button')) control.disabled = true;
        }
      };
      if (stage && nodeNeedsMathFormatting(target)) {
        Promise.race([
          window.MoraFormatting.renderMath(target).catch(() => false),
          new Promise(resolve => setTimeout(resolve, 180))
        ]).then(commitOne).catch(()=>failed(host));
      } else {
        commitOne();
      }
    };

    const showErr = () => failed(host);

    const syncExamPairs = v2QuestionRenderer ? tryResolveSyncV2Assets(questionEntry, assetIds) : null;
    if (v2QuestionRenderer && syncExamPairs) {
      try { mountOne(v2QuestionRenderer, syncExamPairs); } catch { showErr(); }
    } else {
      host.innerHTML = renderQuestionSkeletonHtml(assetIds.length ? 'Loading images…' : 'Loading question…');
      Promise.all([
        rendererPromise,
        ...assetIds.map(id => resolveAsyncV2Asset(questionEntry, id))
      ])
        .then(([renderer, ...pairs]) => mountOne(renderer, pairs))
        .catch(showErr);
    }
  }
  window.MoraDesktopUI?.mountStudySurface?.();
}

function hydrateV2Question() {
  const host = document.getElementById('v2-question-host');
  if (!host) return;
  disposeV2QuestionHelp();
  const q = state.questions[state.current];
  const attempt = state.v2Attempt;
  const entry = state.v2Entry;
  const questionEntry=entry.entryFor?.(q)||entry;
  const mode = state.screen === 'examQuiz' ? 'exam' : 'practice';
  const authoredHints=questionEntry.manifest?.questionHints?.[q.id];
  const seq = ++v2HydrateSeq;
  const attemptToken = getV2AttemptToken(attempt);
  if (attemptToken && host.dataset && host.dataset.v2AttemptToken !== attemptToken) {
    disposePersistedStimuli(host, null);
    if (typeof host.replaceChildren === 'function') host.replaceChildren();
    else host.innerHTML = '';
    host.dataset.v2AttemptToken = attemptToken;
  }

  const assetIds = questionEntry.questionAssets(q);
  const isCurrent = () => v2HydrateSeq === seq && state.v2Attempt === attempt && state.v2Entry === entry &&
    state.questions[state.current] === q && document.getElementById('v2-question-host') === host;

  const mount = (renderer, pairs) => {
    if (!isCurrent()) return;
    const stageRoot = (window.MoraFormatting?.renderMath &&
      typeof host.replaceChildren === 'function' &&
      typeof host.querySelector === 'function' &&
      host.isConnected !== false) ? getV2OffscreenStage() : null;
    const canStage = Boolean(stageRoot);

    const liveRoot = canStage ? host.querySelector(':scope > .mq-question') : null;
    const liveLayout = liveRoot?.querySelector?.(':scope > .mora-question-layout.mora-question-with-stimulus') || null;
    const liveStimulus = (canStage && mode === 'practice' && q.stimulusId && liveLayout)
      ? liveLayout.querySelector(':scope > .mq-stimulus')
      : null;
    const reuseStimulus = Boolean(
      liveStimulus &&
      liveStimulus.dataset?.stimulusId === String(q.stimulusId) &&
      !liveStimulus.querySelector('.mq-render-warning')
    );
    if (reuseStimulus && liveStimulus.dataset) liveStimulus.dataset.moraPersisted = '1';

    const renderTarget = canStage ? document.createElement('div') : host;
    if (canStage) stageRoot.appendChild(renderTarget);
    else host.innerHTML = '';

    const images = Object.fromEntries(pairs.map(([id,src])=>
      [id,{...questionEntry.images[id],src}]));
    const updateCheck = () => {
      const checkButton = document.getElementById('btnCheck');
      if (checkButton && state.v2ResponseApi) {
        checkButton.disabled = state.timerPaused || state.invalidDrafts?.has(q.id) || !state.v2ResponseApi.canCheck();
      }
    };
    const v2Meta = typeof extractV2QuestionMeta === 'function' ? extractV2QuestionMeta(q, state.current + 1) : null;
    const unitMap = questionEntry?.manifest?.units || {};
    const resolvedUnit = typeof publishedUnitLabel === 'function' ? publishedUnitLabel(q, unitMap) : '';
    const resolvedYear = q?.year || questionEntry?.meta?.year || '';
    const headerMeta = typeof getStudioHeaderMeta === 'function' ? getStudioHeaderMeta(
      typeof resolveV2SessionTitle === 'function'
        ? resolveV2SessionTitle(q, questionEntry, resolvedUnit || 'Practice')
        : (state.examPaperTitle || state.pathAttempt?.label || questionEntry?.meta?.title || resolvedUnit || 'Practice')
    ) : null;

    const inlineModelSolution = Boolean(
      mode === 'practice' &&
      q?.answer?.mode === 'self_mark' &&
      q?.explanation?.length &&
      typeof window.openJanudaWithExplanation === 'function'
    );
    let api;
    try {
      api = renderer.renderQuestion(renderTarget, q, {
        images, stimuli: questionEntry.stimuli, subjectCode: headerMeta?.subjectCode || ''
      }, {
        questionNumber: state.current + 1,
        ...(v2Meta ? {
          metaBar: {
            numberLabel: v2Meta.numberLabel,
            isStructured: v2Meta.isStructured,
            marks: v2Meta.marks,
            unitTag: String(resolvedUnit || ''),
            yearTag: String(resolvedYear || ''),
            isHard: !!(q?.hard || q?.difficulty === 'hard'),
            subjectCode: headerMeta?.subjectCode || ''
          }
        } : {}),
        externalStimulus: reuseStimulus,
        studyLayout: true,
        studyPlayer: true,
        inlineModelSolution,
        onAskJanuda: inlineModelSolution ? () => openJanudaForCurrentV2Solution() : undefined,
        onAskStep: inlineModelSolution ? (stepInfo) => askJanudaAboutV2Step(stepInfo) : undefined,
        mode,
        hideControls: true,
        deferExplanation: mode === 'practice',
        disablePlaygrounds: !(typeof isLivePlaygroundsEnabled === 'function' && isLivePlaygroundsEnabled()),
        locked: state.timerPaused || (mode === 'practice' && state.answered),
        response: state.invalidDrafts?.get(q.id) ?? attempt.getAnswer(q.id),
        assessment: mode === 'practice' && state.answered && q.answer.mode === 'self_mark'
          ? attempt.feedback(q.id).selfAssessment : null,
        onChange: () => {
          if (!state.answered && attempt.state() === 'active' && isCurrent()) {
            const prior=window.MoraV2Responses.status(q,attempt.getAnswer(q.id));
            captureV2Draft(attempt,q.id,state.v2ResponseApi.getAnswer(),host);
            updateCheck();
            if(prior===window.MoraV2Responses.status(q,attempt.getAnswer(q.id)))return;
            if (window.MoraStudyUI?.isMounted?.(document.getElementById('app'), 'question-player')) {
              window.MoraStudyUI.refreshV2Nav({ questionMapItems: buildQuestionMapItems() });
            }
          }
        },
        onSelfMark: assessment => {
          if (!isCurrent() || state.screen !== 'quiz' || state.timerPaused) return;
          attempt.setAnswer(q.id, state.v2ResponseApi.getAnswer());
          attempt.selfAssess(q.id, assessment);
          attempt.markChecked(q.id);
          state.answered = true;
          if (!revealV2Navigation()) renderApp();
        }
      });
    } catch (err) {
      if (canStage) renderTarget.remove();
      throw err;
    }

    const commitMount = () => {
      if (!isCurrent()) {
        try { api?.dispose?.(); } catch (_) {}
        if (canStage) renderTarget.remove();
        return;
      }
      try { state._prevV2ResponseApi?.dispose?.(); } catch (_) {}
      state._prevV2ResponseApi = null;

      if (canStage) {
        const stillLiveStimulus = reuseStimulus && liveStimulus?.isConnected && host.contains(liveStimulus)
          ? liveStimulus : null;
        const newMain = stillLiveStimulus ? api.root.querySelector('.mora-question-main') : null;
        const oldMain = stillLiveStimulus ? liveLayout?.querySelector(':scope > .mora-question-main') : null;
        if (stillLiveStimulus && newMain && oldMain && liveRoot) {
          disposePersistedStimuli(host, stillLiveStimulus);
          newMain.classList.add('mora-q-swap-enter');
          oldMain.replaceWith(newMain);
          const newExp = api.root.querySelector(':scope > .mq-explanation');
          const oldExp = liveRoot.querySelector(':scope > .mq-explanation');
          if (newExp && oldExp) oldExp.replaceWith(newExp);
          else if (newExp) liveRoot.appendChild(newExp);
          else oldExp?.remove();
          for (const stalePanel of host.querySelectorAll(':scope > .v2-hint-panel')) stalePanel.remove();
        } else {
          disposePersistedStimuli(host, null);
          api.root.classList.add('mora-q-swap-enter');
          host.replaceChildren(api.root);
        }
        renderTarget.remove();
        const scroller = host.closest?.('.v2-player-content');
        if (scroller && typeof scroller.scrollTo === 'function') scroller.scrollTo(0, 0);
        else if (scroller) scroller.scrollTop = 0;
      }

      state.v2ResponseApi = api;
      if (!state.timerPaused && state.invalidDrafts?.has(q.id)) captureV2Draft(attempt,q.id,state.v2ResponseApi.getAnswer(),host);
      updateCheck();
      state.v2RenderedQuestionId = q.id;
      try { window.dispatchEvent(new CustomEvent('mora-v2-host-mounted')); } catch (_) {}
      state.clockReady?.();
      let hintPanel = null;
      const useUnifiedJanudaHints = mode === 'practice' && typeof window.openJanudaWithHints === 'function';
      if (!useUnifiedJanudaHints && Array.isArray(authoredHints) && authoredHints.length === 2) {
        const panel=document.createElement('aside');
        hintPanel = panel;
        panel.className='v2-hint-panel mora-math-scope';
        panel.setAttribute('aria-label','Question hints');
        const controls=document.createElement('div');
        controls.className='v2-hint-controls';
        const hintText=document.createElement('div');
        hintText.className='v2-hint-text';
        const hintLines=authoredHints.map((value,index)=>{
          const line=document.createElement('p');
          line.textContent=value;
          line.setAttribute('data-hint-level',String(index+1));
          hintText.append(line);
          return line;
        });
        const status=document.createElement('p');
        status.className='v2-hint-status';
        status.setAttribute('role','status');
        const buttons=[1,2].map(level=>{
          const button=document.createElement('button');
          button.type='button';button.textContent='Hint '+level;
          button.addEventListener('click',()=>{
            if(state.v2Attempt!==attempt||state.questions[state.current]!==q||state.timerPaused)return;
            try{attempt.revealHint(q.id,level);}catch{return;}
            showHint();
          });
          controls.append(button);
          return button;
        });
        function showHint(){
          const level=attempt.hintLevel(q.id);
          buttons[0].disabled=state.timerPaused||level>0;
          buttons[1].hidden=level===0;
          buttons[1].disabled=state.timerPaused||level>1;
          hintText.hidden=level===0;
          hintLines.forEach((line,index)=>{line.hidden=index>=level;});
          status.textContent=attempt.assisted()?'Assisted attempt · score unchanged':'Revealing a hint marks this attempt Assisted.';
          if(level)window.MoraFormatting?.renderMath(hintText);
        }
        panel.append(controls,hintText,status);
        host.append(panel);
        showHint();
      }
      window.MoraDesktopUI?.mountFigures(host);
      if (state.answered && mode === 'practice') {
        const val = state.v2ResponseApi.checkAnswer();
        if (typeof syncV2VisualSlot === 'function') syncV2VisualSlot();
        const verdict = val?.isCorrect === true ? 'correct' : val?.isCorrect === false ? 'wrong' : null;
        if (verdict && window.MoraStudyUI?.isMounted?.(document.getElementById('app'), 'question-player')) {
          window.MoraStudyUI.refreshV2Nav({ verdict });
        }
      } else if (typeof syncV2VisualSlot === 'function') {
        syncV2VisualSlot();
      }
      window.MoraDesktopUI?.mountStudySurface();
      if (state.timerPaused) for (const control of host.querySelectorAll('input,select,textarea,button')) control.disabled = true;
      const explanation = mode === 'practice' && q.answer.mode !== 'manual' && q.explanation?.length
        ? host.querySelector('.mq-explanation') : null;
      if (inlineModelSolution && explanation) {
        const guideProxy = document.createElement('div');
        guideProxy.className = 'mora-inline-help-proxy';
        enhanceV2QuestionHelp(host, hintPanel, guideProxy, isCurrent, explanation);
      } else {
        enhanceV2QuestionHelp(host, hintPanel, explanation, isCurrent);
      }
    };

    if (canStage && nodeNeedsMathFormatting(renderTarget)) {
      Promise.race([
        window.MoraFormatting.renderMath(renderTarget).catch(() => false),
        new Promise(resolve => setTimeout(resolve, 180))
      ]).then(commitMount);
    } else {
      commitMount();
    }
  };

  const showError = () => {
    if (!isCurrent()) return;
    disposePersistedStimuli(host, null);
    host.replaceChildren();
    const message=document.createElement('p');message.textContent='Could not load this question or its images.';
    const retry=document.createElement('button');retry.type='button';retry.textContent='Retry';retry.addEventListener('click',hydrateV2Question);
    host.append(message,retry);
  };

  // Synchronously resolve when renderer and any question images are already cached in memory.
  const syncPairs = v2QuestionRenderer ? tryResolveSyncV2Assets(questionEntry, assetIds) : null;
  if (v2QuestionRenderer && syncPairs) {
    try { mount(v2QuestionRenderer, syncPairs); } catch { showError(); }
    return;
  }

  let loadingTimer = null;
  const hasExistingQuestion = Boolean(host.children ? host.children.length > 0 : host.innerHTML);
  const paintLoading = () => {
    if (!isCurrent()) return;
    disposePersistedStimuli(host, null);
    host.innerHTML = renderQuestionSkeletonHtml(assetIds.length ? 'Loading images…' : 'Loading question…');
  };
  if (!hasExistingQuestion) paintLoading();
  else loadingTimer = setTimeout(paintLoading, 160);

  Promise.all([
    v2QuestionRenderer ? Promise.resolve(v2QuestionRenderer) : import('/js/question_renderer.js?v=328').then(module => (v2QuestionRenderer = module)),
    ...assetIds.map(id => resolveAsyncV2Asset(questionEntry, id))
  ])
    .then(([renderer, ...pairs]) => {
      if (loadingTimer) clearTimeout(loadingTimer);
      mount(renderer, pairs);
    })
    .catch(() => {
      if (loadingTimer) clearTimeout(loadingTimer);
      showError();
    });
}
function renderV2Results() {
  const sum = state.v2Attempt.summary();
  const pct = sum.automaticPercent;
  const grade = pct === null ? null : getGrade(pct);
  
  const autoScore = pct === null ? '<p>No automatic score for this attempt.</p>'
    : `<p>Automatic Score: ` + sum.automaticCorrect + ` / ` + sum.automaticTotal + ` (` + pct + `%)</p>`;
  const manualScore = sum.manualTotal > 0 ? `<p>Manual/Self-Assessed: ` + sum.manualCompleted + ` / ` + sum.manualTotal + ` completed</p>` : '';
  const selfAssessedTotal = sum.selfAssessedCorrect + sum.selfAssessedPartial + sum.selfAssessedIncorrect;
  const selfMarkScore = selfAssessedTotal > 0 ? `<p>Self-Assessed Results: ` + sum.selfAssessedCorrect + ` correct, ` + sum.selfAssessedPartial + ` partial, ` + sum.selfAssessedIncorrect + ` incorrect</p>` : '';
  
  let reviewHtml = '';
  if (state.showReview) {
    const flagsEnabled = window._appSettings?.flags_enabled !== false;
    reviewHtml = `
      <div class="review-list">
        <div class="v2-review-toolbar"><h3>Review (${state.questions.length} questions)</h3>
          ${flagsEnabled ? renderV2FlagPicker() : ''}
        </div>
        ` + state.questions.map((q, i) => `
          <div id="v2-review-question-${i}" class="review-item v2-review-question" tabindex="-1" role="group" aria-label="Question ${i + 1}"
            style="padding:1rem;margin-bottom:1rem;background:var(--surface);border:1px solid var(--border);border-radius:12px;">
            ${flagsEnabled ? `<div class="v2-flag-actions">${renderV2FlagButton(i, true)}</div>` : ''}
            <div id="v2-review-item-` + i + `" data-mora-block-render>${renderQuestionSkeletonHtml('Loading review…')}</div>
          </div>
        `).join('') + `
      </div>
    `;
  }
  
  return `
    <div class="res-card">
      <div class="res-title">Quiz Complete</div>
      ${state.v2Attempt.assisted?.()?'<p class="v2-assisted-result">Assisted · hints used. Your score is unchanged.</p>':''}
      <p>Device score. After syncing, Quiz History shows the server-regraded score. Manual work and time remain self-reported.</p>
      ` + (grade ? `<div class="res-grade" style="color: ${grade.color}">${grade.label}</div>` : '') + `
      ` + autoScore + `
      ` + manualScore + `
      ` + selfMarkScore + `
      <p role="status">${state.v2SaveStatus==='failed'?'Save was not queued. Retry before leaving.':state.v2SaveStatus==='pending'?'Queuing progress…':state.v2SaveStatus==='queued'?'Progress queued for sync.':''}</p>
    </div>
    <div class="v2-result-actions" style="display:flex;justify-content:center;gap:1rem;margin-bottom:2rem;">
      <button class="btn-check" onclick="state.showReview=!state.showReview;renderApp()">${state.showReview?'Hide review':'Review answers'}</button>
      ${state.v2SaveStatus==='failed'?'<button class="btn-check" onclick="retryV2Save()">Retry save</button>':''}
      <button class="btn-check" style="background:var(--accent);color:#fff;" onclick="leaveV2Results()">Continue</button>
    </div>
    ` + reviewHtml + `
  `;
}
function leaveV2Results() {
  if (state.v2SaveStatus==='failed' || state.v2SaveStatus==='pending') {
    alert('Progress has not been safely queued. Retry the save before leaving.');
    return;
  }
  const returnScreen=state.v2ReturnScreen;
  resetQuizAttemptState();
  state.screen = returnScreen==='history'?'history':'subjectHome';
  if(state.screen==='subjectHome'&&state.remoteCatalog)loadRemotePracticeProgress();
  renderApp();
}
function retryV2Save() {
  const attempt = state.v2Attempt;
  if (!attempt || state.v2SaveStatus === 'pending') return;
  state.v2SaveStatus = 'pending';
  renderApp();
  attempt.persist().then(() => {
    if (state.v2Attempt === attempt) { state.v2SaveStatus = 'queued'; renderApp(); }
  }).catch(error => {
    if (state.v2Attempt === attempt) { state.v2SaveStatus = 'failed'; renderApp(); }
    reportSaveFailure(error);
  });
}
function hydrateV2Review() {
  const attempt = state.v2Attempt;
  const entry = state.v2Entry;
  state.questions.forEach((q, i) => {
    const host = document.getElementById('v2-review-item-' + i);
    if (!host) return;
    
    const questionEntry=entry.entryFor?.(q)||entry;
    const assetIds = questionEntry.questionAssets(q);
    Promise.all([import('/js/question_renderer.js?v=328'),
      ...assetIds.map(async id => [id, await questionEntry.image(id)])])
      .then(([renderer, ...pairs]) => {
        if (state.screen !== 'results' || state.v2Attempt !== attempt ||
            document.getElementById('v2-review-item-' + i) !== host) return;
        host.innerHTML = '';
        const images = Object.fromEntries(pairs.map(([id,src])=>
          [id,{...questionEntry.images[id],src}]));
        const api = renderer.renderQuestion(host, q, {
          images, stimuli: questionEntry.stimuli
        }, {
          questionNumber: i + 1,
          mode: 'practice',
          hideControls: true,
          disablePlaygrounds: !(typeof isLivePlaygroundsEnabled === 'function' && isLivePlaygroundsEnabled()),
          locked: true,
          response: attempt.getAnswer(q.id),
          onSelfMark: assessment => {
            if (state.v2Attempt !== attempt) return;
            attempt.selfAssess(q.id, assessment);
            retryV2Save();
          }
        });
        
        // For practice mode with locked=true, we still want to show correct/incorrect state.
        // checkAnswer() will apply standard visual correct/wrong markers to options if auto-graded.
        api.checkAnswer();
        api.showExplanation();
        if (state.invalidDrafts?.has(q.id)) {
          const draft = document.createElement('textarea');
          draft.readOnly = true;
          draft.setAttribute('aria-label','Unsubmitted draft');
          const raw = state.invalidDrafts.get(q.id);
          draft.value = typeof raw === 'string' ? raw : JSON.stringify(raw);
          const message = document.createElement('p');
          message.textContent = 'This draft exceeded the response limit at timeout. Copy it before leaving this review.';
          host.prepend(message,draft);
        }
        const status = window.MoraV2Responses.status(q, attempt.getAnswer(q.id));
        if (status !== 'complete' || (attempt.isPractice() && !attempt.isChecked(q.id))) {
          const label = document.createElement('strong');
          label.textContent = status === 'blank' ? 'Blank' : status === 'partial' ? 'Incomplete' : 'Unchecked';
          host.prepend(label);
        }
        window.MoraDesktopUI?.mountFigures(host);
      })
      .catch(err => {
        if (state.screen === 'results' && document.getElementById('v2-review-item-' + i) === host)
          host.textContent = 'Could not load this answer for review.';
      });
  });
}
