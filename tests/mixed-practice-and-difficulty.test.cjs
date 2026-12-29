const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { JSDOM } = require('jsdom');

const ROOT = path.resolve(__dirname, '..');

function loadPublishedMenu() {
  const ctx = { window: {}, globalThis: {}, structuredClone };
  ctx.window = ctx;
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/content_schema.js'), 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/app_v2_responses.js'), 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/app_published_menu.js'), 'utf8'), ctx);
  return ctx.MoraPublishedMenu;
}

test('MoraPublishedMenu difficulty filtering honors All, Normal, Hard and admin live overrides in both directions', () => {
  const menu = loadPublishedMenu();
  const pastEntry = {
    id: 'pp-2025',
    bucket: 'pastPaper',
    versionId: 'v-pp-2025',
    ...menu.summarize({
      scope: { bucket: 'pastPaper' },
      questions: [
        { id: 'q_pp_1', type: 'mcq', unit: 1, unitKeys: [1], body: [], answer: { mode: 'single', choice: 'A' }, options: [{ label: 'A' }] },
        { id: 'q_pp_2', type: 'mcq', unit: 1, unitKeys: [1], body: [], answer: { mode: 'single', choice: 'B' }, options: [{ label: 'B' }] }
      ]
    })
  };
  const targetHardEntry = {
    id: 'th-1',
    bucket: 'targetHard',
    versionId: 'v-th-1',
    ...menu.summarize({
      scope: { bucket: 'targetHard' },
      questions: [
        { id: 'q_th_1', type: 'mcq', unit: 1, unitKeys: [1], hard: true, body: [], answer: { mode: 'single', choice: 'A' }, options: [{ label: 'A' }] },
        { id: 'q_th_2', type: 'mcq', unit: 2, unitKeys: [2], hard: true, body: [], answer: { mode: 'single', choice: 'A' }, options: [{ label: 'A' }] }
      ]
    })
  };
  const authored = {
    units: [
      { id: 'u1', unit_key: 1, label: 'Unit 1', sort_order: 1 },
      { id: 'u2', unit_key: 2, label: 'Unit 2', sort_order: 2 }
    ]
  };
  const entries = [pastEntry, targetHardEntry];

  // Without overrides: pastPaper questions are Normal, targetHard are Hard
  assert.deepEqual(Array.from(menu.index(entries, null, 'normal'), q => q.id), ['q_pp_1', 'q_pp_2']);
  assert.deepEqual(Array.from(menu.index(entries, null, 'hard'), q => q.id), ['q_th_1', 'q_th_2']);
  assert.equal(menu.count(entries, 'all'), 4);

  // Admin live overrides: mark past-paper q_pp_2 as Hard AND undo targetHard q_th_1 back to Normal
  const overrides = new Map([
    ['q_pp_2', true],
    ['q_th_1', false]
  ]);
  assert.deepEqual(Array.from(menu.index(entries, null, 'hard', overrides), q => q.id), ['q_pp_2', 'q_th_2']);
  assert.deepEqual(Array.from(menu.index(entries, null, 'normal', overrides), q => q.id), ['q_pp_1', 'q_th_1']);

  const uHard = menu.unitGroups(entries, authored, ['pastPaper', 'targetHard'], 'hard', overrides);
  assert.deepEqual(Array.from(uHard, u => [u.unitKey, u.questionCount]), [[1, 1], [2, 1]]);
  const uNormal = menu.unitGroups(entries, authored, ['pastPaper'], 'normal', overrides);
  assert.deepEqual(Array.from(uNormal, u => [u.unitKey, u.questionCount]), [[1, 1], [2, 0]]);
});

test('Question difficulty override SQL migration enforces admin MFA session gate and read-only public RLS', () => {
  const sql = fs.readFileSync(
    path.join(ROOT, 'supabase/migrations/20261228190000_question_difficulty_overrides.sql'),
    'utf8'
  );
  assert.match(sql, /create table if not exists public\.question_difficulty_overrides/i);
  assert.match(sql, /alter table public\.question_difficulty_overrides enable row level security/i);
  assert.match(sql, /revoke all on public\.question_difficulty_overrides from public, anon, authenticated, service_role/i);
  assert.match(sql, /grant select on public\.question_difficulty_overrides to anon, authenticated, service_role/i);
  assert.doesNotMatch(sql, /grant (insert|update|delete)[^;]*to (anon|authenticated|public)/i);
  assert.match(sql, /perform mora_private\.require_admin_session\(\)/i);
  assert.match(sql, /create or replace function public\.set_question_difficulty/i);
  assert.match(sql, /INVALID_MODULE_KEY/);
  assert.match(sql, /INVALID_QUESTION_ID/);
});

test('StudyPathView mounts standalone Mod 1 card, morphing Exam Archives split, and zero bottom mixed platform', async () => {
  const dom = new JSDOM('<!doctype html><body><div id="app"></div></body>', { url: 'http://localhost/' });
  try {
    const { window } = dom;
    window.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
    window.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
    window.scrollTo = () => {};
    window.requestAnimationFrame = fn => setTimeout(() => fn(16), 0);
    window.cancelAnimationFrame = id => clearTimeout(id);
    const ctx = {
      window,
      document: window.document,
      HTMLElement: window.HTMLElement,
      Element: window.Element,
      Node: window.Node,
      SVGElement: window.SVGElement,
      Event: window.Event,
      CustomEvent: window.CustomEvent,
      FocusEvent: window.FocusEvent,
      PointerEvent: window.MouseEvent,
      KeyboardEvent: window.KeyboardEvent,
      MutationObserver: window.MutationObserver,
      ResizeObserver: window.ResizeObserver,
      navigator: window.navigator,
      performance: { now: () => 0 },
      requestAnimationFrame: fn => setTimeout(() => fn(16), 0),
      cancelAnimationFrame: id => clearTimeout(id),
      setTimeout,
      clearTimeout,
      console
    };
    vm.createContext(ctx);
    vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/app_desktop_ui.js'), 'utf8'), ctx);
    vm.runInContext(fs.readFileSync(path.join(ROOT, 'vendor/react-question/react-runtime.min.js'), 'utf8'), ctx);
    ctx.MoraReactRuntime = window.MoraReactRuntime;
    vm.runInContext(fs.readFileSync(path.join(ROOT, 'vendor/react-question/study-ui.min.js'), 'utf8'), ctx);

    const app = window.document.getElementById('app');
    window.MoraStudyUI.mountStudyPath(app, {
      moduleKey: 'mechanics',
      placementKey: 'sem1/mechanics',
      label: 'Mechanics',
      description: 'Synthetic mechanics',
      artworkHtml: '<svg></svg>',
      accent: '#D97706',
      deep: '#9A4800',
      topicsCount: 2,
      papersCount: 3,
      noticeHtml: '',
      hasMixedPractice: true,
      masteryItems: [
        { key: '1', label: 'Centroids', count: 10, detail: '10 questions', actionsHtml: '<button type="button">Start</button>' },
        { key: '2', label: 'Trusses', count: 12, detail: '12 questions', actionsHtml: '<button type="button">Start</button>' }
      ],
      archiveItems: [
        { key: 'pp-2025', label: '2025 (24 Batch)', count: 25, detail: '25 questions', actionsHtml: '<button type="button">Start paper</button>' }
      ],
      targetArchiveItems: [
        { key: 'targetNormal:tp-1', label: 'Target Paper 01', count: 20, detail: '20 questions · Target set', actionsHtml: '<button type="button">Start target paper</button>' }
      ],
      archiveActionsHtml: ''
    });

    assert.equal(app.querySelectorAll('[data-path-pane="mastery"] [data-path-node]').length, 2);
    assert.equal(app.querySelector('.mora-path-custom'), null);
    const mixedBtn = app.querySelector('.mora-mixed-card[data-study-path-start="setup"]');
    assert.ok(mixedBtn, 'Mod 1 Mixed Practice card must render in left column');
    assert.ok(mixedBtn.querySelector('.mora-mp-left-breath'), 'Mod 1 card must include Slow Breathing Riffle artwork');

    // Click Exam Archives -> expands into Past Papers | Target Papers
    app.querySelector('[data-path-mode="archives"]').click();
    await new Promise(r => setTimeout(r, 20));
    assert.equal(app.querySelector('.mora-path-modes--morph').classList.contains('is-archives'), true);
    assert.equal(app.querySelector('[data-path-pane="archives"]').hidden, false);
    assert.equal(app.querySelector('[data-archive-sub="past"]').getAttribute('aria-pressed'), 'true');

    // Switch to Target Papers
    app.querySelector('[data-archive-sub="target"]').click();
    await new Promise(r => setTimeout(r, 20));
    assert.equal(app.querySelector('[data-path-pane="targetArchives"]').hidden, false);
    assert.equal(app.querySelector('[data-path-pane="archives"]').hidden, true);
    assert.equal(app.querySelector('[data-archive-sub="target"]').getAttribute('aria-pressed'), 'true');

    // Reset smoothly back to Topic Mastery
    app.querySelector('[data-path-mode="mastery"]').click();
    await new Promise(r => setTimeout(r, 20));
    assert.equal(app.querySelector('.mora-path-modes--morph').classList.contains('is-archives'), false);
    assert.equal(app.querySelector('[data-path-pane="mastery"]').hidden, false);

    // Admin Mark Hard toggle renders ONLY when adminCanTagHard is true
    const toggled = [];
    window.MoraStudyUI.mountQuestionPlayer(app, {
      kind: 'v2',
      sessionKey: 'v2-practice',
      questionId: 'mech_q1',
      isHard: false,
      adminCanTagHard: false,
      isExam: false,
      displayNum: 1,
      displayTotal: 5,
      pct: 20,
      timerText: '0:12',
      isLowCountdown: false,
      paused: false,
      flagsEnabled: true,
      currentIndex: 0,
      currentFlagged: false,
      flagOptions: [],
      showPrev: false,
      showNext: false,
      showFinish: false,
      showCheck: true,
      checkLabel: 'Check',
      onTogglePause() {},
      onToggleFlag() {},
      onJumpFlag() {},
      onPrev() {},
      onNext() {},
      onCheck() {},
      onFinish() {}
    });
    assert.equal(app.querySelector('[data-admin-hard-toggle]'), null, 'Non-admin students must never see Admin Mark Hard toggle');

    window.MoraStudyUI.mountQuestionPlayer(app, {
      kind: 'v2',
      sessionKey: 'v2-practice',
      questionId: 'mech_q1',
      isHard: false,
      adminCanTagHard: true,
      onToggleAdminHard: qId => toggled.push(qId),
      isExam: false,
      displayNum: 1,
      displayTotal: 5,
      pct: 20,
      timerText: '0:12',
      isLowCountdown: false,
      paused: false,
      flagsEnabled: true,
      currentIndex: 0,
      currentFlagged: false,
      flagOptions: [],
      showPrev: false,
      showNext: false,
      showFinish: false,
      showCheck: true,
      checkLabel: 'Check',
      onTogglePause() {},
      onToggleFlag() {},
      onJumpFlag() {},
      onPrev() {},
      onNext() {},
      onCheck() {},
      onFinish() {}
    });
    await new Promise(r => setTimeout(r, 30));
    const adminBtn = app.querySelector('[data-admin-hard-toggle="mech_q1"]');
    assert.ok(adminBtn, 'Admin must see Mark Hard button inside active question');
    assert.match(adminBtn.textContent, /Mark Hard/);
    adminBtn.click();
    assert.deepEqual(toggled, ['mech_q1']);

    window.MoraStudyUI.refreshV2Nav({ isHard: true, adminHardPending: false });
    await new Promise(r => setTimeout(r, 30));
    assert.ok(app.querySelector('.mora-player-tag-hard'), 'Hard badge must appear immediately after refreshV2Nav');
    assert.equal(app.querySelector('[data-admin-hard-toggle="mech_q1"]').getAttribute('aria-pressed'), 'true');
  } finally {
    dom.window.close();
  }
});

test('v319 polish: Home 5-slot topic window, dynamic Mixed Practice header, 100-question cap, table expand button, and dock Save offline', () => {
  // 1. Home 5-slot window: 1 before recent, recent, 2 after recent + Mixed practice = 5 slots
  const dom = new JSDOM('<div id="app"></div>');
  try {
    dom.window.matchMedia = () => ({ matches: true, addEventListener() {} });
    dom.window.requestAnimationFrame = fn => dom.window.setTimeout(fn, 0);
    dom.window.cancelAnimationFrame = id => dom.window.clearTimeout(id);
    const ctx = { window: dom.window, document: dom.window.document, Promise };
    vm.createContext(ctx);
    vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/app_home_model.js'), 'utf8'), ctx);
    vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/app_desktop_home.js'), 'utf8'), ctx);
    const topics = Array.from({ length: 8 }, (_, i) => ({ key: 'u' + (i + 1), unitKey: i + 1, label: 'Topic ' + (i + 1), completed: i < 3 }));
    const data = {
      ownerKey: 's1', signedIn: true, name: 'Synthetic', answered: 20, accuracy: 80, streak: 2,
      semesterStatus: 'ready', semesterCount: 1, sessions: [],
      modules: [{ key: 'materials', label: 'Materials Science', semesterLabels: ['Semester 1'], inventoryLoaded: true, detailReady: true, topics, featuredKey: 'u4', coverage: { attempted: 10, total: 80, percent: 13 } }]
    };
    const app = dom.window.document.getElementById('app');
    ctx.window.MoraDesktopHome.mount(app, ctx.window.MoraDesktopHome.render(data));
    const keys = Array.from(app.querySelectorAll('[data-home-topic]'), el => el.dataset.homeTopic);
    assert.deepEqual(keys, ['u3', 'u4', 'u5', 'u6', 'mixed'], 'Home must show 5 slots: [1 before, recent, 2 after, mixed]');
  } finally {
    dom.window.close();
  }

  // 2. Mixed Practice modal cleanup + 100-question cap + Exam Archives dock offline button + dynamic Mixed header
  const appSrc = fs.readFileSync(path.join(ROOT, 'quiz_app.js'), 'utf8');
  assert.match(appSrc, /const MIXED_MAX_QUESTIONS=100;/);
  assert.doesNotMatch(appSrc, /All paper actions and downloads/, 'Floating All paper actions pill must be removed');
  assert.match(appSrc, /function renderPaperDockActions\(/);
  assert.match(appSrc, /function resolveV2SessionTitle\(/);
  assert.match(appSrc, /window\.openReferenceViewer\s*=/);
  const setupSlice = appSrc.slice(appSrc.indexOf('function openStudyPathSetup()'), appSrc.indexOf('document.addEventListener(\'click\',event=>{', appSrc.indexOf('function openStudyPathSetup()')));
  assert.doesNotMatch(setupSlice, /mora-setup-pill\b/, 'Module pill must be removed from Mixed Practice modal header');
  assert.doesNotMatch(setupSlice, /data-setup-sub/, 'Available-count subtext must be removed from Mixed Practice modal header');

  // 3. Renderer adds Expand button to stimuli and standalone tables
  const rendererSrc = fs.readFileSync(path.join(ROOT, 'js/question_renderer.js'), 'utf8');
  assert.match(rendererSrc, /createExpandRefButton\('Expand reference'/);
  assert.match(rendererSrc, /createExpandRefButton\('Expand table'/);

  // 4. v320 fixes: dock layers above mascot (z-index > 3), platforms stay opaque (no dashed line bleed), Mixed timer ignores old timer_enabled gate
  const cssSrc = fs.readFileSync(path.join(ROOT, 'desktop_ui.css'), 'utf8');
  assert.match(cssSrc, /\.mora-path-dock\s*\{[^}]*z-index\s*:\s*6\b/);
  assert.match(cssSrc, /\.mora-path-dock-slot\s*\{[^}]*z-index\s*:\s*6\b/);
  assert.doesNotMatch(cssSrc, /\.mora-path-platform\s*\{\s*opacity\s*:\s*\.(?:56|76|88)/, 'Unselected platforms must stay opaque so connector lines never bleed through');
  assert.doesNotMatch(setupSlice, /timerEnabled/, 'Mixed Practice modal optional timer strip must always appear even when old timer_enabled popup is disabled');
});
