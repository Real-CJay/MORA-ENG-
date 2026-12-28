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
