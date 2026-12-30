const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { JSDOM } = require('jsdom');

const root = path.resolve(__dirname, '..');
const bundleDir = path.join(root, 'vendor/react-question');

test('shared React runtime deduplicates React across live bundles', () => {
  const files = ['react-runtime.min.js', 'account.min.js', 'modules.min.js', 'question-help.min.js', 'study-ui.min.js', 'playgrounds.min.js'];
  const sizes = Object.fromEntries(files.map(name => {
    const filePath = path.join(bundleDir, name);
    assert.ok(fs.existsSync(filePath), `${name} must exist`);
    return [name, fs.statSync(filePath).size];
  }));
  assert.ok(sizes['modules.min.js'] < 25000, `modules.min.js unexpectedly large (${sizes['modules.min.js']} bytes)`);
  assert.ok(sizes['question-help.min.js'] < 25000, `question-help.min.js unexpectedly large (${sizes['question-help.min.js']} bytes)`);
  assert.ok(sizes['study-ui.min.js'] < 105000, `study-ui.min.js unexpectedly large (${sizes['study-ui.min.js']} bytes)`);
  assert.ok(sizes['playgrounds.min.js'] < 35000, `playgrounds.min.js unexpectedly large (${sizes['playgrounds.min.js']} bytes)`);
  const total = Object.values(sizes).reduce((sum, n) => sum + n, 0);
  assert.ok(total < 545000, `combined React bundle size ${total} bytes exceeds 545 KB deduplication budget`);
  for (const lazy of ['onboarding-tour.min.js', 'onboarding-quiz.min.js']) {
    const p = path.join(bundleDir, lazy);
    assert.ok(fs.existsSync(p), `lazy onboarding bundle ${lazy} must exist`);
    assert.ok(fs.statSync(p).size > 20000, `lazy onboarding bundle ${lazy} unexpectedly tiny`);
  }
});

test('account, modules, and question-help bundles execute cleanly against shared MoraReactRuntime', async () => {
  const dom = new JSDOM('<!doctype html><html><body><div id="app"></div></body></html>', {
    url: 'http://127.0.0.1:4173/',
    runScripts: 'outside-only'
  });
  const { window } = dom;
  window.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
  window.requestAnimationFrame = cb => setTimeout(() => cb(Date.now()), 0);
  window.cancelAnimationFrame = id => clearTimeout(id);
  if (window.HTMLDialogElement) {
    window.HTMLDialogElement.prototype.showModal = function showModal() { this.open = true; };
    window.HTMLDialogElement.prototype.close = function close() { this.open = false; };
  }

  try {
    for (const file of ['react-runtime.min.js', 'account.min.js', 'settings.min.js', 'modules.min.js', 'question-help.min.js', 'study-ui.min.js', 'results.min.js']) {
      const code = fs.readFileSync(path.join(bundleDir, file), 'utf8');
      vm.runInContext(code, dom.getInternalVMContext(), { filename: file });
    }
    assert.ok(window.MoraResultsUI?.mountResults, 'MoraResultsUI.mountResults missing');
    assert.ok(window.MoraSettingsUI?.MoraSettings, 'MoraSettingsUI.MoraSettings missing');

    assert.ok(window.MoraReactRuntime, 'MoraReactRuntime missing');
    assert.ok(Object.isFrozen(window.MoraReactRuntime), 'MoraReactRuntime should be frozen');
    assert.ok(window.MoraReactRuntime.React?.createElement, 'React export missing');
    assert.ok(window.MoraReactRuntime.ReactDOMClient?.createRoot, 'ReactDOMClient.createRoot missing');
    assert.ok(window.MoraReactRuntime.ReactJSXRuntime?.jsx, 'ReactJSXRuntime.jsx missing');

    // Verify account bundle (SignIn + passwordless Create Account + Google onboarding + WelcomeGuide)
    const authHost = window.document.createElement('div');
    window.document.body.append(authHost);
    let guestClicks = 0;
    window.MoraAccount.mountSignIn(authHost, { onClose() {}, onGoogleAuth() {}, onContinueGuest() { guestClicks++; } });
    await new Promise(resolve => setTimeout(resolve, 25));
    const authDialog = authHost.shadowRoot?.querySelector('dialog');
    assert.ok(authDialog, 'mountSignIn did not render dialog inside shadow root');
    assert.match(authDialog.textContent, /Continue with Google/);
    const guestBtn = [...authDialog.querySelectorAll('button')].find(b => b.textContent.trim() === 'Continue as guest');
    assert.ok(guestBtn, 'Continue as guest button missing on Sign in');
    guestBtn.click();
    assert.equal(guestClicks, 1);
    const createTab = [...authDialog.querySelectorAll('button')].find(b => b.textContent.trim() === 'Create account');
    assert.ok(createTab, 'Create account tab missing');
    createTab.click();
    await new Promise(resolve => setTimeout(resolve, 25));
    // Normal Create account retains password, confirm password, Google button, Continue as guest, and Already have an account
    assert.match(authDialog.textContent, /Continue with Google/);
    assert.match(authDialog.textContent, /Continue as guest/);
    assert.match(authDialog.textContent, /Already have an account/);
    assert.match(authDialog.textContent, /Confirm password/);
    assert.ok(authDialog.querySelector('input[type="password"]'), 'Normal Create account should retain password field');
    assert.match(authDialog.textContent, /Display name/);
    assert.match(authDialog.textContent, /UoM email/);
    assert.match(authDialog.textContent, /Your intake batch/);
    window.MoraAccount.unmount(authHost);

    // Simplified Google onboarding opens ONLY Display name, UoM email, Intake batch dropdown — no password/Google/guest/Already-have-account
    const onboardHost = window.document.createElement('div');
    window.document.body.append(onboardHost);
    window.MoraAccount.mountSignIn(onboardHost, {
      googleOnboarding: true,
      initialName: 'C Jay',
      connectedEmail: 'student@gmail.com',
      onSignUp: async () => ({ needsCode: true, cooldown: 45 }),
      onVerifySignUpCode: async () => {},
      onSignOutOnboarding: () => {}
    });
    await new Promise(resolve => setTimeout(resolve, 25));
    const onboardDialog = onboardHost.shadowRoot?.querySelector('dialog');
    assert.ok(onboardDialog, 'Google onboarding did not render dialog');
    assert.match(onboardDialog.textContent, /student@gmail\.com/);
    assert.match(onboardDialog.textContent, /Start your study space/);
    assert.doesNotMatch(onboardDialog.textContent, /Continue with Google/);
    assert.doesNotMatch(onboardDialog.textContent, /Continue as guest/);
    assert.doesNotMatch(onboardDialog.textContent, /Already have an account/);
    assert.doesNotMatch(onboardDialog.textContent, /Confirm password/);
    assert.equal(onboardDialog.querySelector('input[type="password"]'), null);
    window.MoraAccount.unmount(onboardHost);

    const welcomeHost = window.document.createElement('div');
    window.document.body.append(welcomeHost);
    let finished = 0;
    let skipped = 0;
    window.MoraAccount.mountWelcomeGuide(welcomeHost, {
      name: 'C Jay',
      onFinish: () => { finished++; },
      onSkip: () => { skipped++; }
    });
    await new Promise(resolve => setTimeout(resolve, 25));
    assert.ok(
      window.document.getElementById('mora-account-tw-properties'),
      'MoraAccount should register Tailwind v4 @property rules in document.head'
    );
    const welcomeDialog = welcomeHost.shadowRoot?.querySelector('[role="dialog"]');
    assert.ok(welcomeDialog, 'mountWelcomeGuide did not render dialog inside shadow root');
    assert.match(welcomeDialog.textContent, /Welcome to MORA, C Jay/);
    assert.match(welcomeDialog.textContent, /Pick your semester under Modules/);
    assert.ok(welcomeDialog.querySelector('img[src="/assets/mora-design/v1/mora-crest.webp"]'), 'Fallback WelcomeGuide must render real Mora crest logo');
    const findBtn = label => [...welcomeDialog.querySelectorAll('button')].find(b => b.textContent.trim() === label);
    assert.equal(findBtn('App Tour'), undefined, 'Production onboarding must not render dev App Tour switcher tab');
    assert.equal(findBtn('First Quiz'), undefined, 'Production onboarding must not render dev First Quiz switcher tab');
    findBtn('Skip').click();
    assert.equal(skipped, 1);
    window.MoraAccount.unmount(welcomeHost);

    // Verify modules bundle (tiles + Study Path platforms)
    const app = window.document.getElementById('app');
    app.innerHTML = `
      <div class="modules-tile">
        <button type="button" class="modules-tile-entry" data-curriculum-module="math" data-curriculum-semester="sem1">
          <span class="modules-outline"></span>
          <span class="modules-tile-copy"><strong>Mathematics</strong><small>8 topics</small></span>
        </button>
      </div>
      <div class="mora-path-host">
        <button type="button" class="mora-path-node" data-path-node="0" data-path-key="1" data-path-title="Topic 1" data-path-detail="4 questions">
          <span class="mora-path-footprint"></span>
        </button>
      </div>
    `;
    window.MoraReactModules.mount(app);
    assert.ok(app.querySelector('.modules-tile')?.hasAttribute('data-react-module'), 'ModuleTile did not mount');
    assert.ok(app.querySelector('[data-react-platform]'), 'Platform did not mount');

    // Verify question-help bundle
    const helpHost = window.document.createElement('div');
    const action = window.document.createElement('div');
    const visualRegion = window.document.createElement('div');
    const hints = window.document.createElement('div');
    hints.textContent = 'Hint 1';
    const explanation = window.document.createElement('div');
    explanation.textContent = 'Explanation text';
    window.document.body.append(helpHost, action, visualRegion);
    const helpHandle = window.MoraReactQuestionHelp.mount(helpHost, { hints, explanation, action, visualRegion }, {
      checked: false,
      paused: false
    });
    assert.ok(action.querySelector('.v2-help-toggle'), 'Get help toggle button did not mount');
    helpHandle.dispose();

    // Verify study-ui bundle (HomeView, StudyPathView, QuestionPlayerView, ResultsView)
    assert.ok(window.MoraStudyUI && Object.isFrozen(window.MoraStudyUI), 'MoraStudyUI export missing or not frozen');
    window.MoraStudyUI.mountHome(app, {
      pending: true, signedIn: false, name: '', streakText: '0', answeredText: '0', accuracyText: '—',
      accuracyRatio: null, progressUnknown: false, offline: false, progressNoticeHtml: '',
      manualTotal: 0, manualCompleted: 0, manualCompletedText: '0', manualTotalText: '0',
      weekDays: [], modules: [], selectedKey: '',
      onSelectModule() {}, onSelectTopic() {}, onPractice() {}, onRoute() {},
      onSignIn() {}, onRetryInventory() {}, onRetryModules() {}, onRetrySemesters() {}
    });
    assert.ok(app.querySelector('[data-home-loading]'), 'HomeView loading placeholder did not render');

    // Stage U4: Guest Home interactive preview showcase
    window.MoraStudyUI.mountHome(app, {
      pending: false, signedIn: false, name: '', streakText: '0', answeredText: '0', accuracyText: '—',
      accuracyRatio: null, progressUnknown: false, offline: false, progressNoticeHtml: '',
      manualTotal: 0, manualCompleted: 0, manualCompletedText: '0', manualTotalText: '0',
      weekDays: [], modules: [], selectedKey: '',
      onSelectModule() {}, onSelectTopic() {}, onPractice() {}, onRoute() {},
      onSignIn() {}, onRetryInventory() {}, onRetryModules() {}, onRetrySemesters() {}
    });
    assert.ok(app.querySelector('.home-guest-showcase'), 'Guest Home should render interactive showcase');
    app.querySelector('[data-demo-opt="1"]').click();
    await new Promise(resolve => setTimeout(resolve, 15));
    app.querySelector('.home-guest-check').click();
    await new Promise(resolve => setTimeout(resolve, 15));
    assert.match(app.querySelector('.home-guest-feedback').textContent, /Correct/);

    const homeEvents = [];
    window.MoraStudyUI.mountHome(app, {
      pending: false, signedIn: true, name: 'C Jay', streakText: '3', answeredText: '12', accuracyText: '75%',
      accuracyRatio: 75, progressUnknown: false, offline: false, progressNoticeHtml: '',
      manualTotal: 0, manualCompleted: 0, manualCompletedText: '0', manualTotalText: '0',
      weekDays: [{ day: 'Monday', done: true }, { day: 'Tuesday', done: false }],
      modules: [
        {
          key: 'math', label: 'Mathematics', iconHtml: '<span class="modules-outline">M</span>',
          palette: ['#DB2777', '#BE185D', '#FDF2F8', '#FBCFE8', '#EC4899', '#DB2777'],
          semesterLabels: ['Semester 1'], topicNumber: 1, mixed: false, chosenTopicKey: 'u1',
          previewTopics: [{ key: 'u1', unitKey: 1, label: 'Vectors', completed: false }],
          hasTopics: true, loadState: 'ready', coverage: { attempted: 3, total: 8, percent: 38 }
        },
        {
          key: 'cs', label: 'Computer Science', iconHtml: '<span class="modules-outline">CS</span>',
          palette: ['#8B5CF6', '#6D28D9', '#F5F3FF', '#DDD6FE', '#8B5CF6', '#7C3AED'],
          semesterLabels: ['Semester 1'], topicNumber: 1, mixed: false, chosenTopicKey: 'mixed',
          previewTopics: [], hasTopics: false, loadState: 'ready', coverage: null
        }
      ],
      selectedKey: 'math',
      onSelectModule: key => homeEvents.push(['mod', key]),
      onSelectTopic: (mod, key) => homeEvents.push(['topic', mod, key]),
      onPractice: key => homeEvents.push(['practice', key]),
      onRoute: r => homeEvents.push(['route', r]),
      onSignIn() {}, onRetryInventory() {}, onRetryModules() {}, onRetrySemesters() {}
    });
    app.querySelector('[data-home-module="cs"]').click();
    app.querySelector('[data-home-topic="mixed"]').click();
    assert.deepEqual(homeEvents, [['mod', 'cs'], ['topic', 'math', 'mixed']]);

    let pathSelections = 0;
    window.MoraStudyUI.mountStudyPath(app, {
      moduleKey: 'math', placementKey: 'sem1/math', label: 'Mathematics', description: 'Synthetic math',
      artworkHtml: '<svg></svg>', accent: '#db2777', deep: '#a51a57', topicsCount: 1, papersCount: 1,
      noticeHtml: '',
      masteryItems: [{ key: '1', label: 'Vectors', count: 4, detail: '4 questions', actionsHtml: '<button type="button">Start</button>' }],
      archiveItems: [{ key: '2025', label: '2025 Paper', count: 10, detail: '10 questions', actionsHtml: '<button type="button">Start paper</button>' }],
      archiveActionsHtml: ''
    });
    const pathEl = app.querySelector('[data-react-study-path]');
    assert.ok(pathEl, 'StudyPathView did not mount');
    pathEl.addEventListener('mora-path-selection', () => { pathSelections++; });
    app.querySelector('[data-path-pane="mastery"] [data-path-key="1"]').click();
    await new Promise(resolve => setTimeout(resolve, 15));
    assert.equal(app.querySelector('[data-path-pane="mastery"] .mora-path-dock').hidden, false);
    app.querySelector('[data-path-mode="archives"]').click();
    await new Promise(resolve => setTimeout(resolve, 15));
    assert.equal(app.querySelector('[data-path-pane="archives"]').hidden, false);
    assert.ok(pathSelections >= 1, 'StudyPathView should dispatch mora-path-selection');

    // Empty Topic Mastery state renders exact copy and switches to Exam Archives
    window.MoraStudyUI.unmount(app);
    window.MoraStudyUI.mountStudyPath(app, {
      moduleKey: 'math', placementKey: 'sem1/math-empty', label: 'Mathematics', description: 'Synthetic math',
      artworkHtml: '<svg></svg>', accent: '#db2777', deep: '#a51a57', topicsCount: 0, papersCount: 1,
      noticeHtml: '',
      masteryItems: [],
      archiveItems: [{ key: '2025', label: '2025 Paper', count: 10, detail: '10 questions', actionsHtml: '<button type="button">Start paper</button>' }],
      archiveActionsHtml: '',
      memory: { mode: 'mastery' }
    });
    const emptyBox = app.querySelector('[data-path-pane="mastery"] .mora-path-empty-mastery');
    assert.ok(emptyBox, 'StudyPathView mastery empty state did not render');
    assert.match(emptyBox.textContent, /No topic practice is available yet\./);
    assert.match(emptyBox.textContent, /Past papers for Mathematics are ready to practise now while topic sets are being prepared\./);
    const goArchivesBtn = emptyBox.querySelector('.mora-path-empty-cta');
    assert.ok(goArchivesBtn, 'Go to Exam Archives CTA missing');
    goArchivesBtn.click();
    await new Promise(resolve => setTimeout(resolve, 15));
    assert.equal(app.querySelector('[data-path-pane="archives"]').hidden, false);

    // Bundled Exam mode (`legacy-exam`) renders sub-header Q1–2 / Q3–4 page tabs, sticky shared-reference groups, and omits the old 1..N pill strip
    const pageNavCalls = [];
    window.MoraStudyUI.mountQuestionPlayer(app, {
      kind: 'legacy-exam',
      pageKey: 'exam-1',
      subjectCode: 'MA1014',
      subjectLabel: 'Mathematics',
      paperLabel: '2024 End-Sem',
      accentColor: '#DB2777',
      surfaceColor: '#FDF2F8',
      totalAnswered: 1,
      totalQuestions: 4,
      timerText: '12:00',
      isLowCountdown: false,
      paused: false,
      pageIndex: 1,
      totalPages: 2,
      pageStart: 3,
      pageEnd: 4,
      pagesMeta: [
        { pageIndex: 0, startNum: 1, endNum: 2, items: [{ id: 'q1', globalNum: 1, answered: true, flagged: false }, { id: 'q2', globalNum: 2, answered: false, flagged: true }] },
        { pageIndex: 1, startNum: 3, endNum: 4, items: [{ id: 'q3', globalNum: 3, answered: false, flagged: false }, { id: 'q4', globalNum: 4, answered: false, flagged: false }] }
      ],
      flagsEnabled: true,
      questions: [
        { id: 'q3', globalNum: 3, unitTag: 'Vectors', unitClass: '', year: '2024', isHard: false, flagged: false, selectedOpt: -1, hasFigure: false, hasBlockBody: false, bodyBlockKey: '', figureSrc: '', figureAlt: '', rawQuestionText: 'Q3?', bodyHtml: '<div class="q-text">Q3?</div>', sharedGroupKey: 'grp-vec', sharedTitle: 'Shared Figure', sharedFigureSrc: '/synthetic.svg', sharedFigureAlt: 'Synthetic', options: [{ letter: 'A', html: '1' }, { letter: 'B', html: '2' }] },
        { id: 'q4', globalNum: 4, unitTag: 'Vectors', unitClass: '', year: '2024', isHard: false, flagged: false, selectedOpt: -1, hasFigure: false, hasBlockBody: false, bodyBlockKey: '', figureSrc: '', figureAlt: '', rawQuestionText: 'Q4?', bodyHtml: '<div class="q-text">Q4?</div>', sharedGroupKey: 'grp-vec', sharedTitle: 'Shared Figure', sharedFigureSrc: '/synthetic.svg', sharedFigureAlt: 'Synthetic', options: [{ letter: 'A', html: '3' }, { letter: 'B', html: '4' }] }
      ],
      onTogglePause() {},
      onSubmitConfirm() {},
      onGoToPage: (delta, qId) => pageNavCalls.push([delta, qId]),
      onSelectAnswer() {},
      onToggleFlag() {},
      onEnlargeFigure() {}
    });
    assert.equal(app.querySelectorAll('.mora-exam-qpill').length, 0, 'Exam mode must not render the old 1..N pill jump strip');
    assert.equal(app.querySelectorAll('.demo-enlarge-figure').length, 0, 'Exam mode must not render Enlarge figure buttons');
    const pageTabs = [...app.querySelectorAll('.mora-exam-page-tab')].map(b => b.textContent.trim());
    assert.deepEqual(pageTabs, ['1–2', '3–4'], 'Sub-header must render compact segmented range page tabs');
    assert.equal(app.querySelector('.mora-exam-page-tab[data-active="true"]')?.textContent.trim(), '3–4');
    assert.equal(app.querySelectorAll('.mora-exam-shared-group').length, 1, 'Consecutive questions with sharedGroupKey must render inside one sticky shared-reference group');
    assert.match(app.querySelector('.mora-studio-subject-pill').textContent, /MA1014 · Mathematics/);
    app.querySelectorAll('.mora-exam-page-tab')[0].click();
    assert.deepEqual(pageNavCalls, [[-1, undefined]], 'Clicking 1–2 tab should navigate to page 1');

    // V2 Exam mode (`v2-exam`) renders dedicated host slots, shared-stimulus host, updates toolbar in-place via syncExamMeta, and locks nav when paused
    window.MoraStudyUI.mountQuestionPlayer(app, {
      kind: 'legacy-exam',
      isV2: true,
      pageKey: 'v2-exam-0-a',
      subjectCode: 'ME1033',
      subjectLabel: 'Mechanics',
      paperLabel: '2025 Past Paper',
      accentColor: '#D97706',
      surfaceColor: '#FFFBEB',
      totalAnswered: 0,
      totalQuestions: 2,
      timerText: '30:00',
      isLowCountdown: false,
      paused: false,
      pageIndex: 0,
      totalPages: 1,
      pageStart: 1,
      pageEnd: 2,
      pagesMeta: [
        { pageIndex: 0, startNum: 1, endNum: 2, items: [{ id: 'vq1', globalNum: 1, answered: false, flagged: false }, { id: 'vq2', globalNum: 2, answered: false, flagged: false }] }
      ],
      flagsEnabled: true,
      questions: [
        { id: 'vq1', globalNum: 1, unitTag: 'Statics', unitClass: '', year: '2025', isHard: false, flagged: false, selectedOpt: -1, hasFigure: false, hasBlockBody: false, bodyBlockKey: '', figureSrc: '', figureAlt: '', rawQuestionText: '', bodyHtml: '', sharedGroupKey: 'v2-grp-0-0', sharedTitle: 'Shared Truss', sharedStimulusId: 'stim_1', options: [] },
        { id: 'vq2', globalNum: 2, unitTag: 'Dynamics', unitClass: '', year: '2025', isHard: true, flagged: false, selectedOpt: -1, hasFigure: false, hasBlockBody: false, bodyBlockKey: '', figureSrc: '', figureAlt: '', rawQuestionText: '', bodyHtml: '', sharedGroupKey: 'v2-grp-0-0', sharedTitle: 'Shared Truss', sharedStimulusId: 'stim_1', options: [] }
      ],
      onTogglePause() {},
      onSubmitConfirm() {},
      onGoToPage() {},
      onSelectAnswer() {},
      onToggleFlag() {},
      onEnlargeFigure() {}
    });
    assert.ok(app.querySelector('[data-react-player="v2-exam"]'), 'V2 Exam player should mount with data-react-player="v2-exam"');
    assert.ok(app.querySelector('.mora-v2-shared-ref-host[data-v2-shared-stimulus="stim_1"]'), 'V2 shared group must render sticky shared stimulus host');
    const v2Host1 = app.querySelector('.mora-v2-exam-host[data-v2-exam-qid="vq1"]');
    assert.ok(v2Host1, 'V2 Exam card must render .mora-v2-exam-host slot');
    assert.equal(v2Host1.getAttribute('data-v2-suppress-stimulus'), '1', 'Grouped V2 exam host must suppress duplicate stimulus');
    v2Host1.innerHTML = '<div class="hydrated-sentinel">keep me</div>';
    assert.equal(window.MoraStudyUI.syncExamMeta({
      totalAnswered: 1,
      pagesMeta: [{ pageIndex: 0, startNum: 1, endNum: 2, items: [{ id: 'vq1', globalNum: 1, answered: true, flagged: true }, { id: 'vq2', globalNum: 2, answered: false, flagged: false }] }],
      flaggedMap: { vq1: true, vq2: false }
    }), true);
    assert.match(app.querySelector('.exam-progress').textContent, /1 \/ 2 answered/);
    assert.equal(app.querySelector('#eflag-vq1')?.getAttribute('aria-pressed'), 'true');
    assert.ok(app.querySelector('.mora-v2-exam-host[data-v2-exam-qid="vq1"] .hydrated-sentinel'), 'syncExamMeta must not wipe hydrated V2 question DOM');
    window.MoraStudyUI.syncPause(true);
    assert.ok(app.querySelector('.v2-pause-status'), 'Paused V2 Exam must show pause status');
    assert.equal(app.querySelector('.exam-submit-btn').disabled, false, 'Submit Paper must remain enabled while paused');
    assert.equal(app.querySelector('#eflag-vq1').disabled, true, 'Flag button must be disabled while paused');
    window.MoraStudyUI.syncPause(false);

    // Celebrations bundle PaperLaunchTransition uses real Mora logo, holds while loading, and unlocks on isReady
    const celCode = fs.readFileSync(path.join(bundleDir, 'celebrations.min.js'), 'utf8');
    vm.runInContext(celCode, dom.getInternalVMContext(), { filename: 'celebrations.min.js' });
    assert.equal(typeof window.MoraCelebrations?.mountPaperLaunch, 'function');
    const launchHost = window.document.createElement('div');
    window.document.body.append(launchHost);
    let swappedCount = 0;
    const baseLaunchProps = {
      mode: 'exam',
      runId: 1,
      moduleName: 'Mathematics',
      moduleCode: 'MA1014',
      paperLabel: '2024 End-Sem',
      questionCount: 20,
      accentColor: '#DB2777',
      surfaceColor: '#FDF2F8',
      isReady: false,
      allowSkip: false,
      onMidpointSwap: () => { swappedCount++; },
      onComplete: () => {}
    };
    window.MoraCelebrations.mountPaperLaunch(launchHost, baseLaunchProps);
    const launchRoot = launchHost.shadowRoot;
    assert.ok(launchRoot?.querySelector('img[src="/assets/mora-design/v1/mora-crest.webp"]'), 'PaperLaunchTransition must use real Mora crest logo');
    const skipWhileLoading = [...launchRoot.querySelectorAll('button')].find(b => b.textContent.trim() === 'Skip');
    assert.equal(skipWhileLoading, undefined, 'Skip button must stay hidden while exam data is still loading');
    window.MoraCelebrations.mountPaperLaunch(launchHost, { ...baseLaunchProps, isReady: true, allowSkip: true });
    const skipLaunchBtn = [...launchRoot.querySelectorAll('button')].find(b => b.textContent.trim() === 'Skip');
    assert.ok(skipLaunchBtn, 'PaperLaunchTransition must reveal Skip once isReady flips to true');
    skipLaunchBtn.click();
    assert.equal(swappedCount, 1, 'Skip must trigger onMidpointSwap once');
    window.MoraCelebrations.unmount(launchHost);
    launchHost.remove();

    const committed = [];
    let hintOpened = 0;
    const basePractice = {
      kind: 'legacy-practice', questionKey: 'q1:0:0', displayNum: 1, displayTotal: 2, resumeOffset: 0,
      pct: 0, score: 0, answeredCount: 0, timerText: '0:05', isLowCountdown: false, paused: false,
      flagsEnabled: true, flagged: false, questionId: 'q1', isTargetMode: false, modeLabel: 'Practice',
      unitTag: 'Unit 1', unitClass: '', yearTag: '2025', isHard: false, prevAnswer: null,
      hasFigure: false, hasBlockBody: false, bodyBlockKey: '', figureSrc: '', figureAlt: '',
      rawQuestionText: '1+1?', questionBodyHtml: '<div class="q-text">1+1?</div>',
      options: [{ letter: 'A', html: '1', isWide: false }, { letter: 'B', html: '2', isWide: false }],
      answered: false, selected: -1, correctIndex: 1,
      hasBlockExplanation: false, explanationBlockKey: '', explanationHtml: 'One plus one is two.',
      hintTotal: 3,
      nextLabel: 'Next →',
      onTogglePause() {}, onToggleFlag() {}, onEnlargeFigure() {},
      onOpenHint: () => { hintOpened++; },
      onCommitAnswer: idx => committed.push(idx), onNext() {}
    };
    window.MoraStudyUI.mountQuestionPlayer(app, basePractice);
    const hintBtn = app.querySelector('#btnHint');
    assert.ok(hintBtn, 'Practice player must render #btnHint beside #btnCheck');
    assert.equal(hintBtn.getAttribute('data-active'), 'false');
    hintBtn.click();
    assert.equal(hintOpened, 1);
    window.dispatchEvent(new window.CustomEvent('mora-hint-state', {
      detail: { questionKey: 'q1:0:0', revealedCount: 1, total: 3, loading: false, open: true }
    }));
    await new Promise(resolve => setTimeout(resolve, 15));
    assert.equal(app.querySelector('#btnHint').getAttribute('data-active'), 'true');
    assert.equal(app.querySelector('#btnHint .mora-hint-count')?.textContent, '1/3');
    assert.equal(app.querySelector('#btnCheck').disabled, true);
    assert.equal(window.MoraStudyUI.chooseLegacyAnswer(1), true);
    assert.equal(app.querySelector('#btnCheck').disabled, false);
    assert.equal(window.MoraStudyUI.commitLegacyAnswer(), true);
    assert.deepEqual(committed, [1]);

    window.MoraStudyUI.mountQuestionPlayer(app, { ...basePractice, answered: true, selected: 1 });
    assert.equal(app.querySelector('#btnHint'), null, '#btnHint should hide after answering');
    assert.match(app.querySelector('.mora-player-feedback').textContent, /Correct/);
    assert.equal(app.querySelector('.q-card').getAttribute('data-verdict'), 'correct');
    app.querySelector('.v2-help-toggle').click();
    await new Promise(resolve => setTimeout(resolve, 15));
    assert.equal(app.querySelector('#legacy-question-guide .help-wrap').getAttribute('data-open'), 'true');

    // Stage U2/U3.3: MoraSoundEffects API + Sound effects popover toggle
    assert.ok(window.MoraSoundEffects && Object.isFrozen(window.MoraSoundEffects));
    for (const method of ['isEnabled', 'setEnabled', 'playCorrect', 'playWrong', 'playTap', 'playComplete']) {
      assert.equal(typeof window.MoraSoundEffects[method], 'function');
    }
    assert.doesNotThrow(() => {
      window.MoraSoundEffects.playCorrect();
      window.MoraSoundEffects.playWrong();
      window.MoraSoundEffects.playTap();
      window.MoraSoundEffects.playComplete();
    });
    const soundBtn = app.querySelector('.mora-studio-sound-btn');
    assert.ok(soundBtn, 'Studio header must render compact sound toggle button');
    assert.equal(soundBtn.getAttribute('aria-pressed'), 'true');
    soundBtn.click();
    await new Promise(resolve => setTimeout(resolve, 15));
    assert.equal(soundBtn.getAttribute('aria-pressed'), 'false');
    assert.equal(window.MoraSoundEffects.isEnabled(), false);

    // Stage U2/U3.1: Wrong answer shake alternates ('a'/'b') and Try again unlocks locally without re-invoking onCommitAnswer
    const commitsBeforeRetry = committed.length;
    window.MoraStudyUI.mountQuestionPlayer(app, { ...basePractice, questionKey: 'q2:0:0', answered: false, selected: -1 });
    window.MoraStudyUI.mountQuestionPlayer(app, { ...basePractice, questionKey: 'q2:0:0', answered: true, selected: 0 });
    assert.equal(app.querySelector('.q-card').getAttribute('data-verdict'), 'wrong');
    assert.equal(app.querySelector('.q-card').getAttribute('data-shake'), 'a');
    assert.equal(app.querySelector('.v2-help-toggle').textContent, 'Get help');
    const retryBtn = app.querySelector('.mora-retry-btn');
    assert.ok(retryBtn, 'Try again button should appear on wrong practice answer');
    retryBtn.click();
    await new Promise(resolve => setTimeout(resolve, 15));
    assert.equal(app.querySelector('.q-card').getAttribute('data-verdict'), null);
    assert.equal(app.querySelector('#btnCheck').disabled, true);
    assert.equal(window._moraPracticeRetryActive, true, 'Try again must expose retry active state so Hint button works');
    assert.ok(app.querySelector('#btnHint'), '#btnHint must remain available during local Try again');
    // Repeated wrong retry increments shake to 'b'
    app.querySelectorAll('.opt-btn')[0].click();
    await new Promise(resolve => setTimeout(resolve, 15));
    app.querySelector('#btnCheck').click();
    await new Promise(resolve => setTimeout(resolve, 15));
    assert.equal(app.querySelector('.q-card').getAttribute('data-verdict'), 'wrong');
    assert.equal(app.querySelector('.q-card').getAttribute('data-shake'), 'b');
    app.querySelector('.mora-retry-btn').click();
    await new Promise(resolve => setTimeout(resolve, 15));
    app.querySelectorAll('.opt-btn')[1].click();
    await new Promise(resolve => setTimeout(resolve, 15));
    app.querySelector('#btnCheck').click();
    await new Promise(resolve => setTimeout(resolve, 15));
    assert.match(app.querySelector('.mora-player-feedback').textContent, /Correct/);
    assert.equal(committed.length, commitsBeforeRetry, 'Try again local check must not double-commit saved attempt');

    // 5-option short math MCQ stays in compact 2-column grid (no mora-options-wide)
    window.MoraStudyUI.mountQuestionPlayer(app, {
      ...basePractice,
      questionKey: 'q5opt:0:0',
      answered: false,
      selected: -1,
      options: [
        { letter: 'A', html: '$\\frac{\\pi}{2}$', isWide: false },
        { letter: 'B', html: '$\\frac{\\pi}{4}$', isWide: false },
        { letter: 'C', html: '$\\frac{\\pi}{6}$', isWide: false },
        { letter: 'D', html: '$\\frac{\\pi}{8}$', isWide: false },
        { letter: 'E', html: 'None of the above', isWide: false }
      ]
    });
    const fiveOptWrap = app.querySelector('.options');
    assert.ok(fiveOptWrap, '5-option MCQ must render .options container');
    assert.equal(fiveOptWrap.classList.contains('mora-options-wide'), false, '5-option short math MCQ must stay in 2-column grid');

    const jumpedFlags = [];
    window.MoraStudyUI.mountQuestionPlayer(app, {
      kind: 'v2', sessionKey: 'v2-practice', isExam: false, displayNum: 1, displayTotal: 2, pct: 0,
      timerText: '0:00', isLowCountdown: false, paused: false, flagsEnabled: true, currentIndex: 0,
      currentFlagged: false,
      flagOptions: [{ index: 1, label: 'Question 2', disabled: false }],
      questionMapItems: [
        { index: 0, id: 'q1', badge: 'Q1', preview: 'First question', answered: false, graded: false, correct: false, wrong: false, flagged: false },
        { index: 1, id: 'q2', badge: 'Q2', preview: 'Second question', answered: false, graded: false, correct: false, wrong: false, flagged: true }
      ],
      showPrev: false, showNext: false, showFinish: false,
      showCheck: true, checkLabel: 'Check',
      onTogglePause() {}, onToggleFlag() {}, onJumpFlag: idx => jumpedFlags.push(idx),
      onJumpQuestion: idx => jumpedFlags.push(idx),
      onPrev() {}, onNext() {}, onCheck() {}, onFinish() {}
    });
    assert.ok(app.querySelector('#v2-question-host') && app.querySelector('#btnCheck'));
    assert.equal(app.querySelector('select#v2-flag-jump'), null, 'Native <select> replaced by Question Map popover');
    assert.ok(app.querySelector('.mora-practice-q-meta #v2-flag-current'), 'Flag button renders on the question badge row');
    app.querySelector('.mora-qmap-split-flag').click();
    await new Promise(resolve => setTimeout(resolve, 15));
    const flaggedJumpBtn = dom.window.document.querySelector('.mora-qmap-popover .mora-qmap-flagged-jump');
    assert.ok(flaggedJumpBtn, 'Clicking split flag button opens Question Map on Flagged tab');
    flaggedJumpBtn.click();
    await new Promise(resolve => setTimeout(resolve, 15));
    assert.deepEqual(jumpedFlags, [1]);
    assert.equal(window.MoraStudyUI.refreshV2Nav({ answered: true, paused: false, currentIndex: 0, total: 2, isExam: false, verdict: 'wrong' }), true);
    assert.equal(app.querySelector('#btnCheck'), null);
    assert.ok(app.querySelector('.nav-btn.next'));
    assert.equal(app.querySelector('.v2-player-content').getAttribute('data-verdict'), 'wrong');

    window.MoraStudyUI.mountResults(app, {
      kind: 'v2-results', assisted: true, gradeLabel: 'Pass', gradeColor: '#28cc75',
      automaticPercent: 80, automaticCorrect: 4, automaticTotal: 5,
      manualCompleted: 0, manualTotal: 0, selfAssessedCorrect: 0, selfAssessedPartial: 0, selfAssessedIncorrect: 0,
      saveStatus: 'failed', showReview: true, flagsEnabled: true, totalQuestions: 1,
      flagOptions: [], reviewItems: [{ index: 0, flagged: false }],
      onToggleReview() {}, onRetrySave() {}, onContinue() {}, onToggleFlag() {}, onJumpFlag() {}
    });
    const resShadow = app.querySelector('[data-results-shadow-host]')?.shadowRoot;
    assert.ok(resShadow, 'ResultsView should render summary inside open Shadow DOM');
    assert.match(resShadow.textContent || '', /Assisted/);
    assert.match(resShadow.textContent || '', /Retry save/);
    assert.ok(app.querySelector('.mora-res-bento'), 'ResultsView should render Bento shell');
    assert.equal(app.querySelector('#v2-review-item-0').textContent, 'Loading...');
    window.MoraStudyUI.unmount(app);
  } finally {
    window.close();
  }
});

test('landing.min.js mounts MoraLandingPage in open Shadow DOM and wires auth callbacks', () => {
  const { window } = new JSDOM('<!doctype html><html><head></head><body><div id="landing-host"></div></body></html>', {
    url: 'https://mora.example/',
    runScripts: 'dangerously'
  });
  try {
    window.eval(fs.readFileSync(path.join(bundleDir, 'react-runtime.min.js'), 'utf8'));
    window.eval(fs.readFileSync(path.join(bundleDir, 'landing.min.js'), 'utf8'));
    assert.ok(window.MoraLanding && typeof window.MoraLanding.mount === 'function');
    const host = window.document.getElementById('landing-host');
    let signInClicks = 0;
    let getStartedClicks = 0;
    window.MoraLanding.mount(host, {
      onSignIn: () => { signInClicks++; },
      onGetStarted: () => { getStartedClicks++; }
    });
    assert.ok(host.shadowRoot, 'MoraLanding should mount into an open Shadow DOM');
    const crestImgs = host.shadowRoot.querySelectorAll('img[src="/assets/mora-design/v1/mora-crest.webp"]');
    assert.ok(crestImgs.length >= 2, 'MoraLanding should render real mora-crest.webp in navbar and footer');
    assert.doesNotMatch(host.shadowRoot.innerHTML, /M18 3L29/, 'MoraLanding must not render fake shield SVG logo');
    const text = host.shadowRoot.textContent || '';
    assert.match(text, /Master every module\./);
    assert.match(text, /Smart Practice/);
    assert.match(text, /Januda Ayya/);
    assert.match(text, /Explore module previews/);
    assert.doesNotMatch(text, /unlock all 6 core modules/);
    assert.ok(
      window.document.head.querySelector('#mora-landing-tw-properties'),
      'MoraLanding should register Tailwind v4 @property rules in document.head for Shadow DOM'
    );
    const buttons = [...host.shadowRoot.querySelectorAll('button')];
    const signInBtn = buttons.find(b => b.textContent.trim() === 'Sign in');
    const getStartedBtn = buttons.find(b => b.textContent.trim() === 'Get started');
    assert.ok(signInBtn && getStartedBtn, 'Navbar Sign in and Get started buttons should be present');
    signInBtn.click();
    getStartedBtn.click();
    assert.equal(signInClicks, 1);
    assert.equal(getStartedClicks, 1);
    window.MoraLanding.unmount(host);
  } finally {
    window.close();
  }
});

test('celebrations.min.js mounts loading and multi-step post-quiz celebration flow in Shadow DOM', async () => {
  const { window } = new JSDOM('<!doctype html><html><head></head><body><div id="cel-host"></div></body></html>', {
    url: 'https://mora.example/',
    runScripts: 'dangerously'
  });
  try {
    window.eval(fs.readFileSync(path.join(bundleDir, 'react-runtime.min.js'), 'utf8'));
    window.eval(fs.readFileSync(path.join(bundleDir, 'celebrations.min.js'), 'utf8'));
    assert.ok(window.MoraCelebrations && typeof window.MoraCelebrations.mountLoading === 'function');
    const host = window.document.getElementById('cel-host');

    window.MoraCelebrations.mountLoading(host, {
      moduleBadge: 'MT1022 · Crystal Structure',
      title: 'Preparing your questions…',
      subtitle: 'Shuffling unit drills & Smart Practice priorities'
    });
    assert.ok(host.shadowRoot, 'MoraCelebrations should mount into open Shadow DOM');
    assert.match(host.shadowRoot.textContent || '', /Preparing your questions/);
    assert.match(host.shadowRoot.textContent || '', /MT1022 · Crystal Structure/);
    assert.ok(
      window.document.head.querySelector('#mora-celebrations-tw-properties'),
      'MoraCelebrations should register Tailwind v4 @property rules in document.head'
    );

    let finishedToReview = 0;
    window.MoraCelebrations.mountPostQuizFlow(host, {
      studentName: 'C Jay',
      moduleCode: 'MT1022',
      moduleLabel: 'Material Science',
      topicLabel: 'Crystal Structure',
      kickerLabel: 'Unit Complete',
      score: 3,
      total: 3,
      percent: 100,
      xpEarned: 50,
      unitPctBefore: 68,
      unitPctAfter: 78,
      solvedBefore: 29,
      solvedAfter: 32,
      solvedTotal: 461,
      newSolvedCount: 3,
      dailyBefore: 22,
      dailyAfter: 25,
      dailyTarget: 25,
      streakDays: 3,
      smartHeadline: 'Weak-area priority cooling ↓',
      smartDetail: 'Crystal Structure mastery is strengthening',
      unlockedBadges: [{ id: 'perfect_score', title: 'First Perfect Score', desc: 'Score 100% on a quiz.' }],
      totalBadgesUnlocked: 5,
      totalBadgesCount: 16,
      onFinishToReview: () => { finishedToReview++; }
    });
    assert.match(host.shadowRoot.textContent || '', /Well done, C Jay!/);
    const clickByText = async (label) => {
      const btn = [...host.shadowRoot.querySelectorAll('button')].find(b => b.textContent.includes(label));
      assert.ok(btn, `Expected button containing "${label}"`);
      btn.click();
      await new Promise(resolve => setTimeout(resolve, 15));
    };
    await clickByText('Continue');
    assert.match(host.shadowRoot.textContent || '', /Streak Extended/);
    await clickByText('Claim unlocked badge');
    assert.match(host.shadowRoot.textContent || '', /New Achievement Unlocked/);
    assert.match(host.shadowRoot.textContent || '', /First Perfect Score/);
    await clickByText('View breakdown');
    assert.equal(finishedToReview, 1);
    window.MoraCelebrations.unmount(host);
  } finally {
    window.close();
  }
});

test('modules-pages.min.js mounts MoraModulesPages in open Shadow DOM for My Modules and Browse Modules', async () => {
  const { window } = new JSDOM('<!doctype html><html><head></head><body><div id="host"></div></body></html>', {
    url: 'https://moraquiz.lk/dashboard',
    runScripts: 'dangerously'
  });
  try {
    window.eval(fs.readFileSync(path.join(bundleDir, 'react-runtime.min.js'), 'utf8'));
    window.eval(fs.readFileSync(path.join(bundleDir, 'modules-pages.min.js'), 'utf8'));
    assert.ok(window.MoraModulesPages && typeof window.MoraModulesPages.mount === 'function');
    const host = window.document.getElementById('host');
    let openedMod = null;
    let browsed = 0;
    let backed = 0;
    let toggledSem = null;
    let toggledMod = null;
    const sampleMod = {
      id: 'sem1:materials::',
      key: 'materials',
      code: 'MT1022',
      name: 'Material Science',
      semesterId: 'sem1',
      departmentId: '',
      streamId: '',
      solvedQs: 45,
      totalQs: 100,
      hasUnits: true,
      available: true,
      enrolled: true
    };
    const baseProps = {
      signedIn: true,
      enrollmentStatus: 'ready',
      semesterStatus: 'ready',
      myGroups: [{ id: 'sem1', short: 'S1', label: 'Semester 1', joined: true, modules: [sampleMod] }],
      browseSemesters: [{ id: 'sem1', short: 'S1', label: 'Semester 1', joined: true }],
      activeSemesterId: 'sem1',
      activeSemesterJoined: true,
      departments: [],
      activeDepartmentId: '',
      streams: [],
      activeStreamId: '',
      browseModules: [sampleMod],
      onOpenModule: (m) => { openedMod = m.key; },
      onOpenBrowse: () => { browsed++; },
      onBackToModules: () => { backed++; },
      onSelectSemester: () => {},
      onSelectDepartment: () => {},
      onSelectStream: () => {},
      onToggleSemester: (id, join) => { toggledSem = { id, join }; },
      onToggleModule: (m, add) => { toggledMod = { key: m.key, add }; },
      onSignIn: () => {},
      onRetry: () => {}
    };

    window.MoraModulesPages.mount(host, { ...baseProps, mode: 'modules' });
    assert.ok(host.shadowRoot, 'MoraModulesPages should mount into an open Shadow DOM');
    assert.ok(
      window.document.getElementById('mora-modules-pages-tw-properties'),
      'MoraModulesPages should register Tailwind v4 @property rules in document.head'
    );
    assert.match(host.shadowRoot.textContent || '', /My Modules/);
    assert.match(host.shadowRoot.textContent || '', /Material Science/);
    assert.match(host.shadowRoot.textContent || '', /MT1022/);
    host.shadowRoot.querySelector('[data-module-card="materials"]').click();
    assert.equal(openedMod, 'materials');
    host.shadowRoot.querySelector('[data-modules-add]').click();
    assert.equal(browsed, 1);

    window.MoraModulesPages.mount(host, { ...baseProps, mode: 'browse' });
    assert.match(host.shadowRoot.textContent || '', /Browse Modules/);
    const browseBackBtn = host.shadowRoot.querySelector('[data-browse-back]');
    assert.ok(browseBackBtn, 'Signed-in Browse Modules must render a back button to My Modules');
    browseBackBtn.click();
    assert.equal(backed, 1);
    // Clicking Leave semester opens a warning confirmation dialog before calling onToggleSemester
    host.shadowRoot.querySelector('[data-browse-toggle-semester="sem1"]').click();
    await new Promise(resolve => setTimeout(resolve, 15));
    assert.equal(toggledSem, null, 'Leave semester must show warning confirmation before leaving');
    const leaveDialog = host.shadowRoot.querySelector('[data-leave-semester-dialog]');
    assert.ok(leaveDialog, 'Leave semester warning dialog must open');
    assert.match(leaveDialog.className, /mora-modal-card-in/, 'Leave semester warning dialog must animate in smoothly');
    assert.match(leaveDialog.textContent || '', /Leave Semester 1\?/);
    assert.match(leaveDialog.textContent || '', /remove all 1 enrolled module/);
    host.shadowRoot.querySelector('[data-leave-semester-cancel]').click();
    await new Promise(resolve => setTimeout(resolve, 15));
    assert.equal(host.shadowRoot.querySelector('[data-leave-semester-dialog]'), null, 'Cancel must close warning dialog');
    assert.equal(toggledSem, null, 'Cancel must not leave semester');

    host.shadowRoot.querySelector('[data-browse-toggle-semester="sem1"]').click();
    await new Promise(resolve => setTimeout(resolve, 15));
    host.shadowRoot.querySelector('[data-leave-semester-confirm]').click();
    await new Promise(resolve => setTimeout(resolve, 15));
    assert.deepEqual(toggledSem, { id: 'sem1', join: false });
    assert.equal(host.shadowRoot.querySelector('[data-leave-semester-dialog]'), null, 'Confirming leave must close warning dialog');

    host.shadowRoot.querySelector('[data-browse-toggle-module="materials"]').click();
    assert.deepEqual(toggledMod, { key: 'materials', add: false });

    // Joined semester with an unenrolled module also offers Join all modules beside Leave semester
    toggledSem = null;
    window.MoraModulesPages.mount(host, {
      ...baseProps,
      mode: 'browse',
      activeSemesterJoined: true,
      browseModules: [
        ...baseProps.browseModules,
        {
          id: 'sem1:math::', key: 'math', code: 'MA1014', name: 'Mathematics',
          semesterId: 'sem1', departmentId: '', streamId: '',
          solvedQs: 0, totalQs: 10, hasUnits: true, available: true, enrolled: false
        }
      ]
    });
    const joinRemainingBtn = host.shadowRoot.querySelector('[data-browse-join-all="sem1"]');
    assert.ok(joinRemainingBtn, 'Joined semester with unenrolled modules should show Join all modules button');
    joinRemainingBtn.click();
    assert.deepEqual(toggledSem, { id: 'sem1', join: true });

    // Unjoined semester uses signature black (#140404) + green (#2ac852) theme; per-module + Add keeps solid green (#1EA846)
    window.MoraModulesPages.mount(host, {
      ...baseProps,
      mode: 'browse',
      activeSemesterJoined: false,
      browseModules: baseProps.browseModules.map(m => ({ ...m, enrolled: false }))
    });
    const joinAllBtn = host.shadowRoot.querySelector('[data-browse-toggle-semester="sem1"]');
    assert.match(joinAllBtn.textContent || '', /Join all modules/);
    assert.match(joinAllBtn.className, /bg-\[#140404\]/, 'Join all modules must use black pill theme');
    assert.doesNotMatch(joinAllBtn.className, /bg-\[#1EA846\]/, 'Join all modules must not use solid green fill');
    const addModBtn = host.shadowRoot.querySelector('[data-browse-toggle-module="materials"]');
    assert.match(addModBtn.textContent || '', /Add/);
    assert.match(addModBtn.className, /bg-\[#1EA846\]/, 'Per-module + Add button must keep solid green pill theme');
    assert.doesNotMatch(addModBtn.className, /bg-\[#140404\]/, 'Per-module + Add button must not use black pill fill');

    // Guest mode always renders Browse Modules (never My Modules), hides + Add buttons, shows Join semester popup, and opens modules on click
    let guestJoined = 0;
    openedMod = null;
    window.MoraModulesPages.mount(host, {
      ...baseProps,
      mode: 'modules',
      signedIn: false,
      enrollmentStatus: 'guest',
      semesterStatus: 'guest',
      onGuestJoinSemester: () => { guestJoined++; }
    });
    assert.ok(host.shadowRoot.querySelector('[data-modules-view="browse"]'), 'Guests must land on Browse Modules');
    assert.equal(host.shadowRoot.querySelector('[data-browse-back]'), null, 'Guest Browse Modules must not render a back button');
    assert.equal(host.shadowRoot.querySelector('[data-browse-toggle-module="materials"]'), null, 'Guest Browse Modules must not render + Add buttons');
    const joinSemBtn = host.shadowRoot.querySelector('[data-browse-toggle-semester="sem1"]');
    assert.ok(joinSemBtn, 'Guest Browse Modules must show Join semester button');
    assert.match(joinSemBtn.textContent || '', /Join semester/);
    joinSemBtn.click();
    assert.equal(guestJoined, 1);
    host.shadowRoot.querySelector('[data-browse-card="materials"]').click();
    assert.equal(openedMod, 'materials');

    window.MoraModulesPages.unmount(host);
  } finally {
    window.close();
  }
});

test('modules-pages.min.js mounts Studio Split Mixed Practice + Smart Practice and Target Papers Empty State in Shadow DOM', async () => {
  const { window } = new JSDOM('<!doctype html><html><head></head><body><div id="mpHost"></div><div id="tpHost"></div></body></html>', {
    url: 'https://moraquiz.lk/subjects/electrical',
    runScripts: 'dangerously'
  });
  try {
    window.eval(fs.readFileSync(path.join(bundleDir, 'react-runtime.min.js'), 'utf8'));
    window.eval(fs.readFileSync(path.join(bundleDir, 'modules-pages.min.js'), 'utf8'));
    const mpHost = window.document.getElementById('mpHost');
    let launched = null;
    let settingsOpened = 0;
    let savedAll = 0;
    window.MoraModulesPages.mountMixedPracticeModal(mpHost, {
      moduleKey: 'electrical',
      theme: { code: 'EE1014', name: 'Electrical Fundamentals', accent: '#0284C7', accentDark: '#0369A1', accentSoft: '#F0F9FF', accentBorder: '#7DD3FC' },
      baseTopics: [{ unitKey: 1, title: 'DC Circuit Theorems' }, { unitKey: 2, title: 'AC Networks & Phasors' }],
      examAllowed: true,
      canSaveOffline: true,
      allPapersSaved: false,
      savingOffline: false,
      initialSmartPractice: true,
      evaluatePool: () => ({
        sourceAvailability: { past: true, target: false, both: true },
        difficultyAvailability: { all: true, normal: true, hard: true },
        topicCounts: { 1: 18, 2: 24 },
        availableCount: 42,
        maxAllowed: 100
      }),
      onSaveAllPapers: () => { savedAll++; },
      onOpenSmartSettings: () => { settingsOpened++; },
      onLaunch: payload => { launched = payload; },
      onClose: () => {}
    });
    const mpShadow = mpHost.shadowRoot;
    assert.ok(mpShadow?.textContent?.includes('Mixed Practice'));
    assert.ok(mpShadow?.textContent?.includes('Smart Practice'));
    assert.ok(mpShadow?.textContent?.includes('Save all papers'));
    [...mpShadow.querySelectorAll('button')].find(b => b.textContent.trim() === 'Settings')?.click();
    assert.equal(settingsOpened, 1);
    [...mpShadow.querySelectorAll('button')].find(b => b.textContent.includes('Save all papers'))?.click();
    assert.equal(savedAll, 1);
    [...mpShadow.querySelectorAll('button')].find(b => b.textContent.trim() === 'Practice')?.click();
    assert.equal(launched?.mode, 'practice');
    assert.equal(launched?.smartPractice, true);
    window.MoraModulesPages.unmount(mpHost);

    const tpHost = window.document.getElementById('tpHost');
    let wentPast = 0;
    let openedMp = 0;
    window.MoraModulesPages.mountTargetPapersEmpty(tpHost, {
      theme: { name: 'Mechanics', topics: 6, papers: 7, accent: '#D97706', accentDark: '#9A4D04', accentSoft: '#FFF8EB', accentBorder: '#EDC17A' },
      hasPastPapers: true,
      hasMixedPractice: true,
      onGoToPastPapers: () => { wentPast++; },
      onOpenMixedPractice: () => { openedMp++; }
    });
    const tpShadow = tpHost.shadowRoot;
    assert.ok(tpShadow?.textContent?.includes('No target papers available yet'));
    assert.ok(tpShadow?.textContent?.includes('In preparation'));
    [...tpShadow.querySelectorAll('button')].find(b => b.textContent.includes('Go to Past Papers'))?.click();
    [...tpShadow.querySelectorAll('button')].find(b => b.textContent.includes('Mixed Practice'))?.click();
    assert.equal(wentPast, 1);
    assert.equal(openedMp, 1);
    window.MoraModulesPages.unmount(tpHost);
  } finally {
    window.close();
  }
});

test('results.min.js renders Quiz Breakdown redesign in open Shadow DOM and keeps review drawer in light DOM', () => {
  const { window } = new JSDOM('<!doctype html><html><head></head><body><div id="host"></div></body></html>', {
    url: 'https://moraquiz.lk/results',
    runScripts: 'dangerously'
  });
  try {
    window.eval(fs.readFileSync(path.join(bundleDir, 'react-runtime.min.js'), 'utf8'));
    window.eval(fs.readFileSync(path.join(bundleDir, 'results.min.js'), 'utf8'));
    assert.ok(window.MoraResultsUI && typeof window.MoraResultsUI.mountResults === 'function');
    const host = window.document.getElementById('host');
    let retried = 0;
    let practicedWeak = 0;
    let backed = 0;
    window.MoraResultsUI.mountResults(host, {
      kind: 'legacy-results',
      moduleLabel: 'Materials Science',
      topicLabel: 'Atomic Bonding',
      isSmartPractice: true,
      xpEarned: 35,
      pct: 13,
      score: 2,
      total: 16,
      wrong: 14,
      timeText: '5:28',
      isTimeUp: false,
      gradeLabel: 'Needs work',
      gradeMsg: '',
      gradeColor: '#d97706',
      isTargetMode: false,
      pathAttempt: false,
      showReview: true,
      unitBreakdown: [],
      postQuizInsightsHtml: '',
      reviewItems: [{
        key: 'q1',
        correct: true,
        figureSrc: '',
        figureAlt: '',
        rawTextSingleLine: 'Q1',
        hasBlockBody: false,
        blockKey: '',
        bodyHtml: 'Sample question',
        chosenHtml: 'A',
        correctHtml: 'A',
        hasExplanation: false,
        hasBlockExplanation: false,
        explanationHtml: ''
      }],
      onPrimary: () => {},
      onRetryWrong: () => { retried++; },
      onPracticeWeakAreas: () => { practicedWeak++; },
      onBackToModule: () => { backed++; },
      onToggleReview: () => {},
      onSaveHtml: () => {},
      onShare: () => {},
      onHome: () => {},
      onEnlargeFigure: () => {}
    });
    const shadowHost = host.querySelector('[data-results-shadow-host]');
    assert.ok(shadowHost && shadowHost.shadowRoot, 'ResultsView should render breakdown summary inside open Shadow DOM');
    assert.ok(
      window.document.getElementById('mora-results-tw-properties'),
      'ResultsView should register Tailwind v4 @property rules in document.head'
    );
    const shadowText = shadowHost.shadowRoot.textContent || '';
    assert.doesNotMatch(shadowText, /Quiz Breakdown/);
    assert.match(shadowText, /Materials Science/);
    assert.match(shadowText, /Atomic Bonding/);
    assert.ok(shadowHost.shadowRoot.querySelector('[data-results-smart-tag]'), 'Smart Practice rainbow tag should render when isSmartPractice is true');
    assert.match(shadowText, /Retry Incorrect \(14\)/);
    assert.match(shadowText, /Practice Weak Areas/);
    assert.match(shadowText, /Question Breakdown/);
    const backBtn = shadowHost.shadowRoot.querySelector('[data-results-back]');
    assert.ok(backBtn, 'ResultsView should render circular icon-only back button');
    assert.equal((backBtn.textContent || '').trim(), '', 'Results back button must have zero visible subtext');
    backBtn.click();
    assert.equal(backed, 1);
    shadowHost.shadowRoot.querySelector('[data-results-retry]').click();
    assert.equal(retried, 1);
    shadowHost.shadowRoot.querySelector('[data-results-practice-weak]').click();
    assert.equal(practicedWeak, 1);
    assert.ok(window.document.getElementById('mora-review-q-1'), 'Review drawer items must stay in light DOM for KaTeX/block hydration');
    assert.ok(window.document.querySelector('[data-review-flag]'), 'Single-question review should render round flag button');
    assert.ok(window.document.querySelector('[data-review-next]'), 'Single-question review should render green Next button');
    assert.ok(window.document.querySelector('[data-review-next-wrong]'), 'Single-question review should render yellow Next wrong button');
    window.MoraResultsUI.unmount(host);
  } finally {
    window.close();
  }
});

test('quiz_app.js defines top-level loadExternalScript and maps array output from MoraEnrolledDashboard.build', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'quiz_app.js'), 'utf8');
  assert.match(src, /^function loadExternalScript\(src\)/m, 'loadExternalScript must be defined at top level');
  assert.match(src, /preloadResultsBundle[\s\S]*loadExternalScript\('\/vendor\/react-question\/results\.min\.js\?v=\d+'\)/);
  assert.match(src, /preloadModulesPagesBundle[\s\S]*loadExternalScript\('\/vendor\/react-question\/modules-pages\.min\.js\?v=\d+'\)/);
  assert.match(src, /preloadOnboardingTourBundle[\s\S]*loadExternalScript\('\/vendor\/react-question\/onboarding-tour\.min\.js\?v=\d+'\)/);
  assert.match(src, /preloadOnboardingQuizBundle[\s\S]*loadExternalScript\('\/vendor\/react-question\/onboarding-quiz\.min\.js\?v=\d+'\)/);
  assert.match(src, /function estimateOptionVisualLength\(opt\)/);
  assert.match(src, /async function toggleSemesterMembership\(semId, join\)/);
  assert.match(src, /window\.MoraEnrollments\.setMany\(semesterModuleKeys, true\)/);
  assert.match(src, /window\.MoraEnrollments\.setMany\(keysToRemove, false\)/);
  assert.match(src, /history = \[\{ role: 'assistant', text: hintSummary \}, \.\.\.chatHistory\.slice\(-3\)\]\.slice\(-4\)/);
  assert.match(src, /const builtModules = window\.MoraEnrolledDashboard\.build\(enrollment, source, semesterEnrollment\) \|\| \[\]/);
  assert.match(src, /function isPendingId\(pending, id\)/);
});

test('MoraAccount.mountGuestAccountModal renders exact JoinSemesterModal with real Mora crest and callbacks', async () => {
  const dom = new JSDOM('<!doctype html><body><div id="guestHost"></div></body>', {
    url: 'http://127.0.0.1:4173/',
    runScripts: 'outside-only'
  });
  const { window } = dom;
  try {
    const ctx = dom.getInternalVMContext();
    vm.runInContext(fs.readFileSync(path.join(bundleDir, 'react-runtime.min.js'), 'utf8'), ctx);
    vm.runInContext(fs.readFileSync(path.join(bundleDir, 'account.min.js'), 'utf8'), ctx);
    assert.equal(typeof window.MoraAccount.mountGuestAccountModal, 'function');

    const host = window.document.getElementById('guestHost');
    const events = [];
    window.MoraAccount.mountGuestAccountModal(host, {
      isOpen: true,
      reason: 'join-semester',
      onClose: () => events.push('close'),
      onCreateAccount: () => events.push('signup'),
      onSignIn: () => events.push('signin')
    });
    await new Promise(resolve => setTimeout(resolve, 25));

    const root = host.shadowRoot;
    assert.ok(root, 'mountGuestAccountModal should render inside open Shadow DOM');
    const crest = root.querySelector('img[src="/assets/mora-design/v1/activity-crest.webp"]');
    assert.ok(crest, 'GuestAccountPrompt must render real Mora crest image');
    assert.match(root.textContent || '', /Join your semester on MORA/);
    assert.match(root.textContent || '', /Free for UoM undergraduates/);
    assert.equal(root.querySelectorAll('ul li').length, 4, 'GuestAccountPrompt should render 4 benefit rows');

    root.querySelector('[data-guest-prompt-signup]').click();
    root.querySelector('[data-guest-prompt-signin]').click();
    root.querySelector('[data-guest-prompt-close]').click();
    assert.deepEqual(events, ['signup', 'signin', 'close']);

    window.MoraAccount.mountGuestAccountModal(host, {
      isOpen: true,
      reason: 'quiz-complete',
      onClose: () => events.push('close2')
    });
    await new Promise(resolve => setTimeout(resolve, 25));
    assert.match(root.textContent || '', /Save your score & unlock full insights/);
    window.MoraAccount.unmount(host);
  } finally {
    window.close();
  }
});

test('MoraAccount.mountYou renders live Batch & Semester Leaderboards podium and switches metrics cleanly', async () => {
  const dom = new JSDOM('<!doctype html><body><div id="youHost"></div></body>', {
    url: 'http://127.0.0.1:4173/',
    runScripts: 'outside-only'
  });
  const { window } = dom;
  try {
    const ctx = dom.getInternalVMContext();
    vm.runInContext(fs.readFileSync(path.join(bundleDir, 'react-runtime.min.js'), 'utf8'), ctx);
    vm.runInContext(fs.readFileSync(path.join(bundleDir, 'account.min.js'), 'utf8'), ctx);
    const host = window.document.getElementById('youHost');
    const calls = [];
    window.MoraAccount.mountYou(host, {
      owner: 'u1',
      screen: 'leaderboards',
      ready: true,
      load: async () => ({
        profile: { display_name: 'Student One', leaderboard_visible: true },
        batch: 25,
        department: null,
        batchAvailable: true,
        sessions: [],
        modules: [],
        flags: [],
        papers: [],
        attempts: [],
        avatars: [],
        milestones: []
      }),
      loadSmart: async () => ({ topics: [], complete: true }),
      loadModule: async () => ({ coverage: null, topics: [] }),
      loadLeaderboard: async params => {
        calls.push(params);
        return {
          ok: true,
          scope: params.scope,
          metric: params.metric,
          batch: 25,
          semesterId: params.scope === 'semester' ? (params.semesterId || 'sem1') : null,
          semesters: [{ id: 'sem1', label: 'Semester 1' }, { id: 'sem2', label: 'Semester 2' }],
          needsBatch: false,
          viewerVisible: true,
          minQuestions: params.metric === 'active' ? 1 : 10,
          viewerQuestions: 20,
          totalRanked: 4,
          entries: [
            { rank: 1, isUser: true, displayName: 'Student One', batch: 25, quizzesCompleted: 2, questionsAnswered: 20, accuracy: 90 },
            { rank: 2, isUser: false, displayName: 'Student Two', batch: 25, quizzesCompleted: 1, questionsAnswered: 20, accuracy: 82.5 },
            { rank: 3, isUser: false, displayName: 'Student Three', batch: 25, quizzesCompleted: 1, questionsAnswered: 15, accuracy: 78 },
            { rank: 4, isUser: false, displayName: 'Student Four', batch: 25, quizzesCompleted: 1, questionsAnswered: 12, accuracy: 70 }
          ],
          viewer: { rank: 1, isUser: true, displayName: 'Student One', batch: 25, quizzesCompleted: 2, questionsAnswered: 20, accuracy: 90, percentile: 25 }
        };
      },
      setBatch: async b => b,
      batchPromptDismissed: true,
      dismissBatchPrompt() {},
      clearFlag() {},
      practiceFlags() {},
      practiceTopic() {},
      openPaper() {},
      showResponses() {},
      takeReview: () => null,
      updateProfile: async p => ({ display_name: 'Student One', ...p }),
      uploadAvatar: async () => undefined,
      exportRecovery() {},
      readSettingsAccount: () => ({ email: 's1.25@uom.lk', googleConnected: false, semester: 'Semester 1' }),
      updateEmail: async () => false,
      requestPasswordSetup: async () => {},
      changePassword: async () => {},
      toggleGoogle: async () => false,
      clearFlags: async () => {},
      signOut: async () => {},
      navigate() {},
      signIn() {}
    });
    await new Promise(resolve => setTimeout(resolve, 80));

    const root = host.shadowRoot;
    const lb = root.querySelector('[data-you-leaderboards]');
    assert.ok(lb, 'YouLeaderboards should mount on leaderboards tab');
    assert.match(lb.textContent || '', /Batch 25 League/);
    assert.match(lb.textContent || '', /Student One \(You\)/);
    assert.match(lb.textContent || '', /90\.0%/);
    assert.equal(lb.querySelectorAll('[data-place]').length, 3, 'Top 3 podium cards should render');
    assert.match(lb.textContent || '', /Student Four/);

    lb.querySelector('[data-lb-scope="semester"]').click();
    await new Promise(resolve => setTimeout(resolve, 60));
    assert.ok(lb.querySelector('[data-lb-semester="sem1"]'), 'Semester selector pills should appear in Semester All-Time');

    lb.querySelector('[data-lb-metric="active"]').click();
    await new Promise(resolve => setTimeout(resolve, 60));
    assert.match(lb.textContent || '', /20 Qs/);
    assert.ok(calls.some(c => c.scope === 'semester' && c.metric === 'active'));
    window.MoraAccount.unmount(host);
  } finally {
    window.close();
  }
});

test('MoraAccount.mountInfoModal renders first-person About copy, Help FAQs, and in-app bug report submission', async () => {
  const dom = new JSDOM('<!doctype html><body><div id="infoHost"></div></body>', {
    url: 'http://127.0.0.1:4173/',
    runScripts: 'outside-only'
  });
  const { window } = dom;
  try {
    const ctx = dom.getInternalVMContext();
    vm.runInContext(fs.readFileSync(path.join(bundleDir, 'react-runtime.min.js'), 'utf8'), ctx);
    vm.runInContext(fs.readFileSync(path.join(bundleDir, 'account.min.js'), 'utf8'), ctx);
    assert.equal(typeof window.MoraAccount.mountInfoModal, 'function');

    const host = window.document.getElementById('infoHost');
    const submitted = [];
    let replayed = 0;
    let closed = 0;
    window.MoraAccount.mountInfoModal(host, {
      initialTab: 'about',
      signedIn: true,
      appVersion: 'v260',
      contextLabel: 'Module · Fluid Mechanics',
      onClose: () => { closed++; },
      onReplayTour: () => { replayed++; },
      onSubmitReport: async payload => { submitted.push(payload); }
    });
    await new Promise(resolve => setTimeout(resolve, 30));

    const root = host.shadowRoot;
    assert.ok(root.querySelector('img[src="/assets/mora-design/v1/mora-crest.webp"]'), 'About must render real Mora crest logo');
    assert.equal(root.querySelector('[data-info-tab]'), null, 'About/Help modal must not render a top tab toggle');
    assert.match(root.textContent || '', /Built to understand, not just memorise\./);
    assert.match(root.textContent || '', /Janupa Samaranayake \(CJay\)/);
    assert.match(root.textContent || '', /Batch 24 Mechanical Engineering \(Mechatronics\)/);
    assert.match(root.textContent || '', /Creator · Batch 24 Mechatronics, UoM/);
    assert.match(root.textContent || '', /MORA · v260/);

    // Switch to Help via footer "Need help?" button and test bug report submission
    const waitFor = async (predicate, timeoutMs = 1200) => {
      const start = Date.now();
      while (Date.now() - start < timeoutMs) {
        if (predicate()) return true;
        await new Promise(resolve => setTimeout(resolve, 15));
      }
      return predicate();
    };
    root.querySelector('[data-info-need-help]').click();
    await waitFor(() => /Help & Feedback/.test(root.textContent || ''));
    assert.equal(root.querySelector('[data-info-tab]'), null, 'Help modal must not render a top tab toggle');
    assert.match(root.textContent || '', /Help & Feedback/);
    assert.match(root.textContent || '', /Quiz shortcuts/);

    root.querySelector('[data-report-category="bug"]').click();
    const textarea = root.querySelector('textarea');
    const setter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value').set;
    setter.call(textarea, 'Progress bar clipped on small screen');
    textarea.dispatchEvent(new window.Event('input', { bubbles: true }));
    await new Promise(resolve => setTimeout(resolve, 20));
    root.querySelector('form').dispatchEvent(new window.Event('submit', { bubbles: true, cancelable: true }));
    await waitFor(() => submitted.length > 0 && /Thanks — your report was submitted\./.test(root.textContent || ''));

    assert.deepEqual(JSON.parse(JSON.stringify(submitted)), [{ category: 'bug', message: 'Progress bar clipped on small screen' }]);
    assert.match(root.textContent || '', /Thanks — your report was submitted\./);

    root.querySelector('[data-info-close]').click();
    assert.equal(closed, 1);
    window.MoraAccount.unmount(host);
  } finally {
    window.close();
  }
});

test('onboarding-tour.min.js and onboarding-quiz.min.js run as standalone lazy Shadow DOM bundles without a dev switcher bar', async () => {
  const dom = new JSDOM('<!doctype html><html><body><div id="tourHost"></div><div id="quizHost"></div></body></html>', {
    url: 'http://127.0.0.1:4173/',
    runScripts: 'outside-only'
  });
  const { window } = dom;
  window.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
  window.requestAnimationFrame = cb => setTimeout(() => cb(Date.now()), 0);
  window.cancelAnimationFrame = id => clearTimeout(id);
  let windowScrollCalls = 0;
  window.scrollTo = () => { windowScrollCalls++; };

  try {
    const ctx = dom.getInternalVMContext();
    for (const file of ['react-runtime.min.js', 'onboarding-tour.min.js', 'onboarding-quiz.min.js']) {
      vm.runInContext(fs.readFileSync(path.join(bundleDir, file), 'utf8'), ctx, { filename: file });
    }
    assert.equal(typeof window.MoraOnboardingTour?.mount, 'function');
    assert.equal(typeof window.MoraOnboardingQuiz?.mount, 'function');

    // Demo 1: Standalone First-Time App Tour
    const tourHost = window.document.getElementById('tourHost');
    let tourSkipped = 0;
    window.MoraOnboardingTour.mount(tourHost, {
      name: 'C Jay',
      onFinish: () => {},
      onSkip: () => { tourSkipped++; }
    });
    await new Promise(resolve => setTimeout(resolve, 40));
    assert.ok(window.document.getElementById('mora-onboarding-tour-tw-properties'), 'Tour bundle must register Tailwind @property rules');
    const tourDialog = tourHost.shadowRoot?.querySelector('[role="dialog"]');
    assert.ok(tourDialog, 'MoraOnboardingTour must mount dialog in shadow root');
    assert.doesNotMatch(tourDialog.textContent || '', /MORA Guided Tour/, 'Tour must not render the removed dark preview top bar');
    assert.match(tourDialog.textContent || '', /Welcome to MORA, C Jay/);
    assert.ok(tourDialog.querySelector('img[src="/assets/mora-design/v1/mora-crest.webp"]'), 'Tour must render real Mora crest logo');
    const tourBtns = [...tourDialog.querySelectorAll('button')];
    assert.equal(tourBtns.find(b => b.textContent.trim() === 'App Tour'), undefined, 'Tour must not render dev switcher tab');
    assert.equal(tourBtns.find(b => b.textContent.trim() === 'First Quiz'), undefined, 'Tour must not render dev switcher tab');
    const tourSkip = tourBtns.find(b => b.textContent.trim() === 'Skip');
    assert.ok(tourSkip, 'Tour Skip button missing');
    tourSkip.click();
    assert.equal(tourSkipped, 1);
    assert.equal(windowScrollCalls, 0, 'Tour must scroll its portal container instead of window.scrollTo');
    window.MoraOnboardingTour.unmount(tourHost);

    // Demo 2: Standalone First Quiz Walkthrough
    const quizHost = window.document.getElementById('quizHost');
    let quizFinished = 0;
    let quizSkipped = 0;
    window.MoraOnboardingQuiz.mount(quizHost, {
      name: 'C Jay',
      onFinish: () => { quizFinished++; },
      onSkip: () => { quizSkipped++; }
    });
    await new Promise(resolve => setTimeout(resolve, 40));
    assert.ok(window.document.getElementById('mora-onboarding-quiz-tw-properties'), 'Quiz walkthrough bundle must register Tailwind @property rules');
    const quizDialog = quizHost.shadowRoot?.querySelector('[role="dialog"]');
    assert.ok(quizDialog, 'MoraOnboardingQuiz must mount dialog in shadow root');
    assert.doesNotMatch(quizDialog.textContent || '', /First Quiz Walkthrough/, 'Quiz guide must not render the removed dark preview top bar');
    assert.match(quizDialog.textContent || '', /Preview the quiz workspace/);
    assert.doesNotMatch(quizDialog.textContent || '', /Take a moment…/, 'Quiz demo must not stall pop-ups with a loading pill');
    const quizBtns = [...quizDialog.querySelectorAll('button')];
    assert.equal(quizBtns.find(b => b.textContent.trim() === 'App Tour'), undefined, 'Quiz walkthrough must not render dev switcher tab');
    assert.equal(quizBtns.find(b => b.textContent.trim() === 'First Quiz'), undefined, 'Quiz walkthrough must not render dev switcher tab');
    const quizSkipBtns = quizBtns.filter(b => b.textContent.trim().startsWith('Skip to quiz'));
    assert.ok(quizSkipBtns.length >= 1, 'Quiz walkthrough Skip to quiz button missing');
    quizSkipBtns[quizSkipBtns.length - 1].click();
    assert.equal(quizFinished + quizSkipped, 1);
    window.MoraOnboardingQuiz.unmount(quizHost);
  } finally {
    window.close();
  }
});

test('Step 1 live player rotating exam pagination, calm module pills, and renderer split/visual/definition cards', async () => {
  const dom = new JSDOM('<!doctype html><html><body><div id="app"></div></body></html>', {
    url: 'http://127.0.0.1:4173/',
    runScripts: 'outside-only'
  });
  const { window } = dom;
  window.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
  window.requestAnimationFrame = cb => setTimeout(() => cb(Date.now()), 0);
  window.cancelAnimationFrame = id => clearTimeout(id);

  try {
    const ctx = dom.getInternalVMContext();
    for (const file of ['react-runtime.min.js', 'study-ui.min.js']) {
      vm.runInContext(fs.readFileSync(path.join(bundleDir, file), 'utf8'), ctx, { filename: file });
    }
    const app = window.document.getElementById('app');
    const pagesMeta9 = Array.from({ length: 9 }, (_, i) => ({
      pageIndex: i,
      startNum: i * 10 + 1,
      endNum: (i + 1) * 10,
      items: [{ id: `q${i + 1}`, globalNum: i * 10 + 1, answered: false, flagged: false }]
    }));
    const navCalls = [];
    const baseExam9 = {
      kind: 'legacy-exam',
      isV2: true,
      pageKey: 'v2-exam-rot',
      subjectCode: 'MT1023',
      subjectLabel: 'Engineering Materials',
      paperLabel: '2025 Synthetic Paper',
      totalAnswered: 0,
      totalQuestions: 90,
      timerText: '60:00',
      isLowCountdown: false,
      paused: false,
      pageIndex: 0,
      totalPages: 9,
      pageStart: 1,
      pageEnd: 10,
      pagesMeta: pagesMeta9,
      flagsEnabled: true,
      questions: [{ id: 'q1', globalNum: 1, unitTag: 'Materials Selection', unitClass: '', year: '2025', isHard: false, flagged: false, selectedOpt: -1, hasFigure: false, hasBlockBody: false, bodyBlockKey: '', figureSrc: '', figureAlt: '', rawQuestionText: '', bodyHtml: '', options: [] }],
      onTogglePause() {},
      onSubmitConfirm() {},
      onGoToPage: delta => navCalls.push(delta),
      onSelectAnswer() {},
      onToggleFlag() {},
      onEnlargeFigure() {}
    };

    // Page 0: 1-10, 11-20, 21-30, 31-40, ..., 81-90
    window.MoraStudyUI.mountQuestionPlayer(app, baseExam9);
    assert.deepEqual([...app.querySelectorAll('.mora-exam-page-tab')].map(b => b.textContent.trim()), ['1–10', '11–20', '21–30', '31–40', '81–90']);
    assert.equal(app.querySelectorAll('.mora-exam-page-ellipsis').length, 1);
    assert.equal(app.querySelectorAll('.mora-exam-page-arrow')[0].disabled, true);
    assert.equal(app.querySelectorAll('.mora-exam-page-arrow')[1].disabled, false);
    assert.equal(app.querySelector('.mora-studio-subject-pill').style.color, 'rgb(22, 101, 52)'); // Soft Mint tintText

    // Page 4 (middle): 1-10, ..., 31-40, 41-50, 51-60, ..., 81-90
    window.MoraStudyUI.mountQuestionPlayer(app, { ...baseExam9, pageIndex: 4, pageKey: 'v2-exam-rot-4' });
    assert.deepEqual([...app.querySelectorAll('.mora-exam-page-tab')].map(b => b.textContent.trim()), ['1–10', '31–40', '41–50', '51–60', '81–90']);
    assert.equal(app.querySelectorAll('.mora-exam-page-ellipsis').length, 2);
    assert.equal(app.querySelector('.mora-exam-page-tab[data-active="true"]').textContent.trim(), '41–50');

    // Page 8 (last): 1-10, ..., 51-60, 61-70, 71-80, 81-90
    window.MoraStudyUI.mountQuestionPlayer(app, { ...baseExam9, pageIndex: 8, pageKey: 'v2-exam-rot-8' });
    assert.deepEqual([...app.querySelectorAll('.mora-exam-page-tab')].map(b => b.textContent.trim()), ['1–10', '51–60', '61–70', '71–80', '81–90']);
    assert.equal(app.querySelectorAll('.mora-exam-page-ellipsis').length, 1);
    assert.equal(app.querySelectorAll('.mora-exam-page-arrow')[1].disabled, true);
    app.querySelectorAll('.mora-exam-page-arrow')[0].click();
    assert.deepEqual(navCalls, [-1]);

    // V2 Practice renders 3B badge strip with Q#, unit pill, year pill
    window.MoraStudyUI.mountQuestionPlayer(app, {
      kind: 'v2', sessionKey: 'v2-p', subjectCode: 'MT1023', subjectLabel: 'Materials',
      unitTag: 'Materials Selection', yearTag: '2025 Synthetic', isHard: false,
      isExam: false, displayNum: 3, displayTotal: 10, pct: 30,
      timerText: '0:12', isLowCountdown: false, paused: false, flagsEnabled: true,
      currentIndex: 2, currentFlagged: false, flagOptions: [],
      showPrev: true, showNext: false, showFinish: false, showCheck: true, checkLabel: 'Check',
      onTogglePause() {}, onToggleFlag() {}, onJumpFlag() {},
      onPrev() {}, onNext() {}, onCheck() {}, onFinish() {}
    });
    const badges = [...app.querySelectorAll('.mora-practice-q-meta .mora-player-tag')].map(el => el.textContent.trim());
    assert.deepEqual(badges, ['Q3', 'Materials Selection', '2025 Synthetic']);

    // question_renderer.js: visual options grid, table split, stimulus split, and numbered theorem definition cards
    const prevDoc = globalThis.document;
    const prevWin = globalThis.window;
    globalThis.document = window.document;
    globalThis.window = window;
    try {
      const renderer = await import(`../js/question_renderer.js?t=${Date.now()}`);
      const host = window.document.createElement('div');
      window.document.body.append(host);

      // 1. Visual diagram options + table split
      renderer.renderQuestion(host, {
        id: 'syn-vis',
        type: 'mcq',
        body: [
          { type: 'table', header: true, rows: [['Property', 'Value'], ['Span', '4 m']] },
          { type: 'text', value: 'Choose the matching synthetic diagram.' }
        ],
        options: [
          { id: 'a', label: 'A', body: [{ type: 'image', assetId: 'fig_a' }] },
          { id: 'b', label: 'B', body: [{ type: 'image', assetId: 'fig_b' }] }
        ],
        answer: { mode: 'single', value: 'a' }
      }, {
        images: {
          fig_a: { src: '/a.svg', alt: 'Option A' },
          fig_b: { src: '/b.svg', alt: 'Option B' }
        }
      }, { studyLayout: true, studyPlayer: true, hideControls: true });

      assert.ok(host.querySelector('.mora-question-layout.mora-question-with-table'), 'Single table block should lift into split left column');
      const optFieldset = host.querySelector('.mq-options');
      assert.ok(optFieldset.classList.contains('mora-options-visual'), 'Image options must use .mora-options-visual grid');
      assert.equal(optFieldset.classList.contains('mora-options-wide'), false, 'Image options must not force 1-column .mora-options-wide');
      assert.equal(host.querySelectorAll('.mq-option.mq-option-visual .mq-opt-zoom-btn').length, 2, 'Visual options must render zoom corner button');

      // 2. Stimulus split + airy numbered theorem definition cards
      renderer.renderQuestion(host, {
        id: 'syn-def',
        type: 'mcq',
        stimulusId: 'stim_math',
        body: [{ type: 'text', value: 'Which identity applies?' }],
        options: [{ id: 'a', label: 'A', body: [{ type: 'text', value: 'Identity 1' }] }],
        answer: { mode: 'single', value: 'a' }
      }, {
        stimuli: {
          stim_math: {
            title: 'Reference Sheet',
            body: [{
              type: 'text',
              value: 'Use the definitions below:\n1. Inner Product :: Defined for vectors $u, v$ as $$\\langle u, v \\rangle = u^T v$$\n2. Norm :: Defined as $$\\|u\\| = \\sqrt{\\langle u, u \\rangle}$$'
            }]
          }
        }
      }, { studyLayout: true, studyPlayer: true, hideControls: true });

      assert.ok(host.querySelector('.mora-question-layout.mora-question-with-stimulus'), 'Stimulus should lift into split left column in studyPlayer');
      assert.equal(host.querySelectorAll('.mora-ref-def-list .mora-ref-def').length, 2, 'Numbered theorem sheet must render 2 airy definition cards');
      assert.deepEqual([...host.querySelectorAll('.mora-ref-def-title')].map(el => el.textContent), ['Inner Product', 'Norm']);
      assert.equal(host.querySelectorAll('.mora-ref-def .mq-math-display').length, 2, 'Display math in definition cards must render inside .mq-math-display boxes');

      // 3. Given Data pill card + inline lowercase Roman statement list
      renderer.renderQuestion(host, {
        id: 'syn-given-stmt',
        type: 'mcq',
        body: [
          { type: 'text', value: 'Given: $\\mu = 45$ · $\\rho = 900$' },
          { type: 'text', value: 'Which statement(s) are correct? i. First claim ii. Second claim iii. Third claim' }
        ],
        options: [{ id: 'a', label: 'A', body: [{ type: 'text', value: 'i only' }] }],
        answer: { mode: 'single', value: 'a' }
      }, {}, { studyLayout: true, studyPlayer: true, hideControls: true });

      assert.equal(host.querySelectorAll('.mora-given-data-box .mora-given-data-chip').length, 2, 'Given: ... · ... must render 2 Given Data chips');
      assert.equal(host.querySelectorAll('.mora-statement-box .mora-statement').length, 3, 'Inline i./ii./iii. statements must render 3 vertical statement rows');

      // 4. Fluid Mechanics resolves to Fluid blue (#234C8A), not Mechanics gold (#7B5A16)
      window.MoraStudyUI.mountQuestionPlayer(app, {
        ...baseExam9,
        subjectCode: 'CE1023',
        subjectLabel: 'Fluid Mechanics'
      });
      await new Promise(resolve => setTimeout(resolve, 15));
      const fluidExamRoot = app.querySelector('.mora-unified-exam');
      assert.ok(fluidExamRoot, 'Fluid Mechanics exam player root should mount');
      assert.equal(fluidExamRoot.style.getPropertyValue('--mora-mod-deep').toUpperCase(), '#234C8A', 'Fluid Mechanics must resolve to Fluid blue #234C8A');
      assert.equal(fluidExamRoot.style.getPropertyValue('--mora-mod-tint-bg').toUpperCase(), '#EFF6FF', 'Fluid Mechanics must resolve to Fluid soft tint #EFF6FF');

      // 5. Persistent externalStimulus + universal host metaBar + "Also show that..." lead/prompt split + immediate self_mark canCheck
      const selfMarkApi = renderer.renderQuestion(host, {
        id: 'syn-ext-stim',
        type: 'written',
        stimulusId: 'stim_shared',
        body: [{
          type: 'text',
          value: 'A3 [20 Marks] Let $f: (a, b) \\to \\mathbb{R}$ be uniformly continuous. Also show that $f$ is bounded on $(a, b)$.'
        }],
        answer: { mode: 'self_mark' }
      }, {
        stimuli: {
          stim_shared: { title: 'Section A · Useful Definitions', body: [{ type: 'text', value: '1. Uniform Continuity :: Definition' }] }
        }
      }, {
        studyLayout: true,
        studyPlayer: true,
        hideControls: true,
        externalStimulus: true,
        metaBar: {
          numberLabel: 'A3',
          isStructured: true,
          marks: '20 Marks',
          unitTag: 'Real Analysis · Continuity',
          yearTag: '24 Batch · July 2025'
        }
      });
      assert.ok(host.querySelector('.mora-question-layout.mora-question-with-stimulus'), 'externalStimulus must preserve .mora-question-with-stimulus grid class');
      assert.equal(host.querySelectorAll('.mq-stimulus').length, 0, 'externalStimulus must skip re-rendering .mq-stimulus when live stimulus is persisted');
      assert.ok(host.querySelector('.mora-question-main > .mora-host-meta'), 'metaBar must render .mora-host-meta inside .mora-question-main');
      assert.ok(host.querySelector('.mora-q-lead')?.textContent.includes('uniformly continuous'), 'Lead context before "Also show that" must render in .mora-q-lead');
      assert.ok(host.querySelector('.mora-q-prompt')?.textContent.startsWith('Also show that'), '"Also show that..." must split into .mora-q-prompt');
      assert.equal(selfMarkApi.canCheck(), true, 'self_mark must allow Show model answer immediately even with empty optional working notes');

      const manualApi = renderer.renderQuestion(host, {
        id: 'syn-manual-blank',
        type: 'written',
        body: [{ type: 'text', value: 'State your experimental assumption.' }],
        answer: { mode: 'manual' }
      }, {}, { studyLayout: true, studyPlayer: true, hideControls: true });
      assert.equal(manualApi.canCheck(), false, 'manual response mode must still require non-empty input before Submit response');

      // 6. Top-bar Question Map Popover (replaces sub-header quick-jump & flagged dropdowns; zero raw <select>)
      const jumpedTo = [];
      let flaggedOnlyCalls = [];
      window.MoraStudyUI.mountQuestionPlayer(app, {
        kind: 'v2', sessionKey: 'v2-qjump', subjectCode: 'MA1014', subjectLabel: 'Mathematics',
        sessionTitle: '24 Batch · July 2025',
        unitTag: 'Real Analysis · Sequences', yearTag: '24 Batch · July 2025', isHard: false,
        isExam: false, displayNum: 1, displayTotal: 3, pct: 0,
        timerText: '0:05', isLowCountdown: false, paused: false, flagsEnabled: true,
        currentIndex: 0, currentFlagged: false, flagOptions: [],
        questionMapItems: [
          { index: 0, id: 'a1', badge: 'A1', preview: 'Real Analysis sequence convergence', answered: true, graded: true, correct: true, wrong: false, flagged: false },
          { index: 1, id: 'a2', badge: 'A2', preview: 'Limits and continuity proof', answered: true, graded: true, correct: false, wrong: true, flagged: true },
          { index: 2, id: 'q7', badge: 'Q7', preview: 'Improper integral evaluation', answered: false, graded: false, correct: false, wrong: false, flagged: false }
        ],
        showPrev: false, showNext: false, showFinish: false, showCheck: true, checkLabel: 'Show model answer',
        onTogglePause() {}, onToggleFlag() {}, onJumpFlag() {},
        onJumpQuestion: idx => jumpedTo.push(idx),
        onToggleFlaggedOnly: next => flaggedOnlyCalls.push(next),
        onPrev() {}, onNext() {}, onCheck() {}, onFinish() {}
      });
      await new Promise(resolve => setTimeout(resolve, 15));
      assert.equal(app.querySelectorAll('select').length, 0, 'Question Map must never render a raw OS <select>');
      assert.equal(app.querySelector('.mora-qjump-btn'), null, 'Legacy sub-header quick-jump dropdown must be removed');
      assert.ok(app.querySelector('#pauseTimerBtn svg.mora-pause-icon'), 'Pause button must include pause icon SVG');
      const mapCountBtn = app.querySelector('.mora-qmap-split-count');
      assert.ok(mapCountBtn, 'Split Question Map trigger pill must render when >= 1 question is flagged');
      mapCountBtn.click();
      await new Promise(resolve => setTimeout(resolve, 15));
      const mapTiles = [...dom.window.document.querySelectorAll('.mora-qmap-popover .mora-qmap-tile')];
      assert.equal(mapTiles.length, 3, 'Question Map popover must list all 3 session questions');
      assert.ok(mapTiles[0].classList.contains('is-correct'), 'Tile 1 must reflect Practice correct state');
      assert.ok(mapTiles[1].classList.contains('is-wrong'), 'Tile 2 must reflect Practice wrong state');
      assert.ok(mapTiles[1].querySelector('.mora-qmap-tile-dot'), 'Flagged tile 2 must show amber flag dot');
      mapTiles[2].click();
      await new Promise(resolve => setTimeout(resolve, 15));
      assert.deepEqual(jumpedTo, [2], 'Clicking Question Map tile must invoke onJumpQuestion with target index');

      // Re-open on Flagged tab and verify zero status subtext + Review Flagged action
      app.querySelector('.mora-qmap-split-flag').click();
      await new Promise(resolve => setTimeout(resolve, 15));
      const flaggedRowText = dom.window.document.querySelector('.mora-qmap-popover .mora-qmap-flagged-row')?.textContent || '';
      assert.doesNotMatch(flaggedRowText, /\b(Unanswered|Answered|Correct|Incorrect|Viewing)\b/, 'Flagged tab rows must omit status subtext');
      dom.window.document.querySelector('.mora-qmap-popover .mora-qmap-action-btn').click();
      await new Promise(resolve => setTimeout(resolve, 15));
      assert.deepEqual(flaggedOnlyCalls, [true], 'Review Flagged button must activate Flagged-only mode');

      // 7. Option 3: Step-by-step explanation formatting (Part headers + inline/cross-block numbered steps)
      renderer.renderQuestion(host, {
        id: 'syn-step-exp',
        type: 'structured',
        body: [{ type: 'text', value: 'Prove convergence of the synthetic sequence.' }],
        answer: { mode: 'self_mark', value: null },
        explanation: [
          { type: 'text', value: 'Part 1 — Proof: Let $\\{x_n\\}$ be Cauchy. Fix any $\\varepsilon > 0$. 1. Since $\\{x_n\\}$ is Cauchy, choose $N_1$. 2. Choose $K$ for the subsequence.' },
          { type: 'math', latex: '|x_n - L| < \\varepsilon' },
          { type: 'text', value: '3. Hence $x_n \\to L$. Part 2 — Counterexample: Take $x_n = (-1)^n$.' }
        ]
      }, {}, { studyLayout: true, studyPlayer: true, hideControls: true });
      assert.deepEqual(
        [...host.querySelectorAll('.mq-explanation .mora-sol-section-badge')].map(el => el.textContent),
        ['Part 1 — Proof', 'Part 2 — Counterexample'],
        'Multi-part proof explanation must render section header badges'
      );
      assert.deepEqual(
        [...host.querySelectorAll('.mq-explanation .mora-sol-step-num')].map(el => el.textContent),
        ['1', '2', '3'],
        'Inline and cross-block numbered steps must render sequential step badges 1, 2, 3'
      );
      assert.ok(host.querySelector('.mq-explanation .mora-sol-prose')?.textContent.includes('Cauchy'), 'Setup prose before step 1 must render in .mora-sol-prose');

      // 8. Option 3: LiveHelp drawer exposes Ask Januda Ayya CTA and close() handle
      if (!window.MoraReactQuestionHelp) {
        vm.runInContext(fs.readFileSync(path.join(bundleDir, 'question-help.min.js'), 'utf8'), dom.getInternalVMContext(), { filename: 'question-help.min.js' });
      }
      const helpHost = window.document.createElement('div');
      const helpAction = window.document.createElement('div');
      const helpVisual = window.document.createElement('div');
      const helpExp = window.document.createElement('section');
      helpExp.textContent = 'Synthetic worked solution.';
      window.document.body.append(helpHost, helpAction, helpVisual);
      let askedJanuda = 0;
      const helpHandle = window.MoraReactQuestionHelp.mount(helpHost, {
        hints: null,
        explanation: helpExp,
        action: helpAction,
        visualRegion: helpVisual,
        onAskJanuda: () => { askedJanuda++; }
      }, { checked: true, paused: false, revealModel: true });
      assert.equal(helpHost.querySelector('.help-wrap')?.getAttribute('data-open'), 'true', 'revealModel must open solution drawer');
      const askBtn = helpHost.querySelector('.mora-sol-ask-januda-btn');
      assert.ok(askBtn, 'Solution drawer must render Ask Januda Ayya CTA when onAskJanuda is provided');
      askBtn.click();
      await new Promise(resolve => setTimeout(resolve, 15));
      assert.equal(askedJanuda, 1, 'Clicking Ask Januda Ayya must invoke onAskJanuda');
      assert.equal(helpHost.querySelector('.help-wrap')?.getAttribute('data-open'), 'false', 'Clicking Ask Januda Ayya must close the slide-over drawer');
      helpHandle.refresh({ checked: true, paused: false, revealModel: true });
      helpHandle.close();
      assert.equal(helpHost.querySelector('.help-wrap')?.getAttribute('data-open'), 'false', 'handle.close() must close the slide-over drawer programmatically');
      helpHandle.dispose();

      // 9. Option 2: Inline Marking Scheme card inside .mora-question-main, attached math, Show/Hide toggle, per-step Ask Januda
      let inlineAskedJanuda = 0;
      const askedSteps = [];
      const inlineApi = renderer.renderQuestion(host, {
        id: 'syn-inline-sol',
        type: 'structured',
        body: [{ type: 'text', value: 'Prove convergence of the synthetic Cauchy sequence.' }],
        answer: { mode: 'self_mark', value: null },
        explanation: [
          { type: 'text', value: 'Part 1 — Proof: Let $\\{x_n\\}$ be Cauchy. 1. **Choose Cauchy bound** — Pick $N_1$. 2. Apply triangle inequality:' },
          { type: 'math', latex: '|x_n - L| < \\varepsilon' },
          { type: 'text', value: 'Hence $x_n \\to L$. Part 2 — Counterexample: Take $x_n = (-1)^n$.' }
        ]
      }, {}, {
        studyLayout: true,
        studyPlayer: true,
        hideControls: true,
        inlineModelSolution: true,
        metaBar: { numberLabel: 'A1', isStructured: true, marks: '20 Marks' },
        onAskJanuda: () => { inlineAskedJanuda++; },
        onAskStep: info => askedSteps.push(info)
      });
      const inlineCard = host.querySelector('.mora-question-main .mora-inline-solution-card');
      assert.ok(inlineCard, 'Inline Marking Scheme card must mount inside .mora-question-main');
      assert.equal(inlineCard.hidden, true, 'Inline Marking Scheme card must start hidden before reveal');
      assert.ok(inlineCard.querySelector('.mora-inline-sol-marks')?.textContent === '20 Marks', 'Marks pill must render in inline header');
      assert.ok(inlineCard.querySelector('.mora-sol-step .mq-math-display'), 'Display math following a step must attach inside the step card');
      assert.ok(inlineCard.querySelector('.mora-sol-step .mora-sol-step-conclusion')?.textContent.includes('Hence'), 'Trailing conclusion must attach inside the step card');
      assert.deepEqual([...inlineCard.querySelectorAll('.mora-sol-part-pill')].map(el => el.textContent), ['(a)', '(b)']);
      assert.equal(inlineCard.querySelector('.mora-sol-section-count')?.textContent, '2 steps');
      inlineApi.checkAnswer();
      assert.equal(inlineCard.hidden, false, 'checkAnswer() must reveal inline Marking Scheme card');
      const toggleBtn = host.querySelector('.mora-sol-toggle-btn');
      assert.ok(toggleBtn && !toggleBtn.disabled, 'Hide/Show model answer toggle must remain enabled even with empty working notes');
      assert.equal(host.querySelector('.mq-self-mark-button')?.disabled, true, 'Self-mark buttons must remain disabled when working notes are empty');
      inlineCard.querySelector('.mora-inline-sol-hide-btn').click();
      assert.equal(inlineCard.hidden, true, 'Clicking Hide must collapse inline Marking Scheme card');
      assert.equal(toggleBtn.textContent, 'Show model answer');
      toggleBtn.click();
      assert.equal(inlineCard.hidden, false, 'Clicking Show model answer must expand inline Marking Scheme card');
      inlineCard.querySelector('.mora-inline-sol-ask-btn').click();
      assert.equal(inlineAskedJanuda, 1, 'Header Ask Januda Ayya button must invoke onAskJanuda');
      inlineCard.querySelector('.mora-sol-step-ask').click();
      assert.equal(askedSteps.length, 1, 'Step Ask Januda Ayya button must invoke onAskStep');
      assert.equal(askedSteps[0].stepNum, 1);

      // 10. Basic Idea callout + multi-line numbered headings + bullet lists + Part (b)(i) pill
      renderer.renderQuestion(host, {
        id: 'syn-idea-and-multiline',
        type: 'structured',
        body: [{ type: 'text', value: 'Test synthetic series convergence.' }],
        answer: { mode: 'self_mark', value: null },
        explanation: [
          { type: 'text', value: 'Basic idea: Check odd and even terms separately, then apply the root test.\n\nPart (b)(i) — Convergence Tests [08 Marks]:\n1. Ratio Test:\nThe ratio alternates between $1/8$ and $2$.\n2. Raabe’s Test:\n• For $n$ odd: $R_n = 7n$.\n• For $n$ even: $R_n = -n/2$.' },
          { type: 'math', latex: 'u_n^{1/n} = \\frac{1}{2}' }
        ]
      }, {}, { studyLayout: true, studyPlayer: true, hideControls: true, inlineModelSolution: true });
      const ideaEl = host.querySelector('.mora-inline-solution-card .mora-sol-idea');
      assert.ok(ideaEl, 'Basic idea: prefix must render .mora-sol-idea callout');
      assert.equal(ideaEl.querySelector('.mora-sol-idea-label')?.textContent, 'Basic Idea');
      assert.equal(host.querySelector('.mora-sol-part-pill')?.textContent, '(b)(i)');
      assert.deepEqual([...host.querySelectorAll('.mora-sol-step-title')].map(el => el.textContent), ['Ratio Test', 'Raabe’s Test']);
      assert.equal(host.querySelectorAll('.mora-sol-step .mora-sol-bullet').length, 2, 'Bullet lines under a numbered heading must attach inside that step card');
      assert.equal(host.querySelector('.mora-sol-bullet-label')?.textContent, 'For $n$ odd:');
      assert.ok(host.querySelector('.mora-sol-step .mq-math-display'), 'Display math following a multi-line heading must attach inside that step card');

      // 11. Interleaved multi-block (i)-(v) statements + inline a)/b)/c) sub-parts + Option B displaystyle markers
      renderer.renderQuestion(host, {
        id: 'syn-multi-stmt-math',
        type: 'mcq',
        body: [
          { type: 'text', value: 'Which of the following are true?\n(i) Synthetic property one.\n(ii) Synthetic property two.\n(iii) Function $f$ is integrable, where,' },
          { type: 'math', latex: 'f(x) = \\begin{cases} n & x = 1/n \\\\ 0 & \\text{else} \\end{cases}' },
          { type: 'text', value: '(iv) Suppose $f_n \\to f$ monotonically. Then' },
          { type: 'math', latex: '\\lim_{n\\to\\infty}\\int_a^b f_n(x)\\,dx = \\int_a^b f(x)\\,dx' },
          { type: 'text', value: '(v) Suppose $\\{f_n\\}$ converges pointwise on $[a,b]$. If $|f_n| \\le M$ for all $n$ and all $x \\in [a,b]$ with an extra long sentence that exceeds one hundred sixty five characters, then' },
          { type: 'math', latex: '\\lim_{n\\to\\infty}\\int_a^b f_n = \\int_a^b f' }
        ],
        options: [
          { id: 'a', label: 'A', body: [{ type: 'text', value: '$\\lim_{z\\to 0}\\frac{1}{z^3}$' }] },
          { id: 'b', label: 'B', body: [{ type: 'text', value: 'None.' }] }
        ],
        answer: { mode: 'single', value: 'a' }
      }, {}, { studyLayout: true, studyPlayer: true, hideControls: true });

      assert.equal(host.querySelectorAll('.mora-statement-box').length, 1, 'Interleaved (i)-(v) blocks must merge into one unified .mora-statement-box');
      assert.equal(host.querySelectorAll('.mora-statement-box .mora-statement').length, 5, 'Unified statement box must contain all 5 items (i)-(v)');
      assert.equal(host.querySelectorAll('.mora-statement-box .mq-math-display').length, 3, 'All 3 interleaved display equations must attach inside their parent statements');
      assert.equal(host.querySelectorAll('.mq-question-body > .mora-q-prompt').length, 0, 'Statement (v) must never be split into a stray bold .mora-q-prompt');
      assert.equal(host.querySelector('.mora-statement-box [data-mora-displaystyle-inline="1"]') !== null, true, 'Option B: statement text must opt into data-mora-displaystyle-inline');
      assert.equal(host.querySelector('.mq-option-body[data-mora-displaystyle-inline="1"]') !== null, true, 'Option B: MCQ option body must opt into data-mora-displaystyle-inline');

      renderer.renderQuestion(host, {
        id: 'syn-inline-alpha-subparts',
        type: 'mcq',
        body: [
          { type: 'text', value: 'Let' },
          { type: 'math', latex: "x^2 y'' - 3xy' + 3y = 2x^4 \\sin(x)" },
          { type: 'text', value: 'Given $x^3$ solves the homogeneous equation. a) Find the second solution b) Find the Wronskian c) Find the general solution Answers to the above questions respectively' }
        ],
        options: [{ id: 'a', label: 'A', body: [{ type: 'text', value: '$\\frac{1}{x}$' }] }],
        answer: { mode: 'single', value: 'a' }
      }, {}, { studyLayout: true, studyPlayer: true, hideControls: true });

      assert.equal(host.querySelectorAll('.mora-statement-box .mora-statement').length, 3, 'Inline a)/b)/c) sub-parts must render 3 structured rows');
      assert.deepEqual([...host.querySelectorAll('.mora-statement-box .mora-stmt-num')].map(el => el.textContent), ['a)', 'b)', 'c)']);
      const alphaLeads = [...host.querySelectorAll('.mora-q-lead')].map(el => el.textContent);
      assert.ok(alphaLeads.some(t => t.includes('Let')), 'Leading "Let" above equation must render calm grey in .mora-q-lead');
      assert.ok(alphaLeads.some(t => t.includes('solves the homogeneous equation')), 'Intro before a) must render in .mora-q-lead');
      assert.equal(host.querySelector('.mora-q-prompt')?.textContent, 'Answers to the above questions respectively', 'Trailing closing prompt must split cleanly below c)');

      // 12. Multi-block Grey-context (.mora-q-lead) vs Black-prompt (.mora-q-prompt) hierarchy & smart 1-col vs 2-col math option classification
      renderer.renderQuestion(host, {
        id: 'syn-multiblock-hierarchy',
        type: 'mcq',
        body: [
          { type: 'text', value: 'Given the differential equation' },
          { type: 'math', latex: "(x^2 - 1)y'' - 2xy' + 2y = x^2 - 1," },
          { type: 'text', value: 'with complementary solution' },
          { type: 'math', latex: 'y_c = c_1 x + c_2(1 + x^2).' },
          { type: 'text', value: 'Using variation of parameters, the particular solution $y_p$ is:' },
          { type: 'text', value: '(Assume $|x| < 1$.)' }
        ],
        options: [
          { id: 'a', label: 'A', body: [{ type: 'text', value: '$y_p = -x^2 + x\\ln\\left|\\frac{1+x}{1-x}\\right| + \\frac{1}{2}(1+x^2)\\ln(1-x^2)$' }] },
          { id: 'b', label: 'B', body: [{ type: 'text', value: '$y_p = x^2 + \\ln(1-x^2)$' }] }
        ],
        answer: { mode: 'single', value: 'a' }
      }, {}, { studyLayout: true, studyPlayer: true, hideControls: true });

      const bodyTexts = [...host.querySelectorAll('.mq-question-body > .mq-text-block')];
      assert.equal(bodyTexts.length, 4);
      assert.ok(bodyTexts[0].classList.contains('mora-q-lead'), 'Setup text 1 must be calm grey .mora-q-lead');
      assert.ok(bodyTexts[1].classList.contains('mora-q-lead'), 'Setup text 2 must be calm grey .mora-q-lead');
      assert.ok(bodyTexts[2].classList.contains('mora-q-prompt'), 'Actual question prompt must be bold black .mora-q-prompt');
      assert.ok(bodyTexts[3].classList.contains('mora-q-lead'), 'Trailing parenthetical note must stay calm grey .mora-q-lead');
      assert.ok(host.querySelector('.mq-options').classList.contains('mora-options-wide'), 'Long multi-fraction math options must use 1-column .mora-options-wide');

      // Short single-fraction / limit options stay in compact 2-column grid (NOT .mora-options-wide)
      renderer.renderQuestion(host, {
        id: 'syn-short-math-2col',
        type: 'mcq',
        body: [{ type: 'text', value: 'Which limit exists?' }],
        options: [
          { id: 'a', label: 'A', body: [{ type: 'text', value: '$h(z) = \\frac{2z}{z^3+z^2-3z}$' }] },
          { id: 'b', label: 'B', body: [{ type: 'text', value: '$k(z) = \\frac{\\bar{z}}{z}$' }] },
          { id: 'c', label: 'C', body: [{ type: 'text', value: '$\\lim_{z\\to 0}\\frac{z+\\bar{z}}{z-\\bar{z}}$' }] },
          { id: 'd', label: 'D', body: [{ type: 'text', value: '$\\lim_{z\\to 0}\\frac{1}{z^3}$' }] },
          { id: 'e', label: 'E', body: [{ type: 'text', value: '$\\lim_{z\\to\\infty}(z^3-z+1)$' }] },
          { id: 'f', label: 'F', body: [{ type: 'text', value: 'None.' }] }
        ],
        answer: { mode: 'single', value: 'f' }
      }, {}, { studyLayout: true, studyPlayer: true, hideControls: true });

      assert.equal(host.querySelector('.mq-question-body > .mq-text-block').classList.contains('mora-q-lead'), false, 'Single-line question stem must stay bold black');
      assert.equal(host.querySelector('.mq-options').classList.contains('mora-options-wide'), false, 'Short 6-option single-fraction/limit sets must remain in clean 2-column grid');
    } finally {
      globalThis.document = prevDoc;
      globalThis.window = prevWin;
    }
  } finally {
    window.close();
  }
});

test('Stage 3a: LiveYou decouples flagged preview hydration and gates loadSmart/loadModule by active screen & tab', async () => {
  const dom = new JSDOM('<!doctype html><html><body><div id="app"></div></body></html>', {
    url: 'http://127.0.0.1:4173/',
    runScripts: 'outside-only'
  });
  const { window } = dom;
  window.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
  window.requestAnimationFrame = cb => setTimeout(() => cb(Date.now()), 0);
  window.cancelAnimationFrame = id => clearTimeout(id);
  try {
    for (const file of ['react-runtime.min.js', 'account.min.js']) {
      vm.runInContext(fs.readFileSync(path.join(bundleDir, file), 'utf8'), dom.getInternalVMContext(), { filename: file });
    }
    const host = window.document.createElement('div');
    window.document.body.append(host);
    let smartCalls = 0, moduleCalls = 0, flagHydrateCalls = 0;
    let resolveFlags;
    const baseData = {
      profile: { display_name: 'Student A', avatar_icon: 'initials' },
      batch: 24, department: 'CSE', batchAvailable: true,
      sessions: [{ completed_at: new Date().toISOString(), score: 8, total: 10, time_taken: 120 }],
      modules: [{ id: 'math', label: 'Mathematics', color: '#DB2777', tint: '#FDF2F8', accuracy: 80, quizzes: 1 }],
      flags: [{ id: 'q1', subject: 'math', module: 'Mathematics', title: '', canPractice: false, previewPending: true }],
      papers: [],
      attempts: [{ id: 'a1', title: 'Mathematics · Practice', date: new Date().toISOString(), score: 80, automatic: '8/10 correct', subject: 'math', color: '#DB2777', tint: '#FDF2F8', review: null, time: 120, manual: '', verification: 'Verified', assisted: false }],
      avatars: [],
      milestones: []
    };
    const makeProps = (screen) => ({
      owner: 'student-a',
      screen,
      ready: true,
      load: async () => baseData,
      loadFlags: () => { flagHydrateCalls++; return new Promise(r => { resolveFlags = r; }); },
      loadSmart: async () => { smartCalls++; return { topics: [], complete: true }; },
      loadModule: async () => { moduleCalls++; return { coverage: { attempted: 1, total: 10 }, topics: [] }; },
      setBatch: async b => b,
      batchPromptDismissed: true, dismissBatchPrompt() {}, clearFlag() {}, practiceFlags() {}, practiceTopic() {},
      openPaper() {}, showResponses() {}, takeReview: () => null,
      updateProfile: async p => ({ display_name: 'Student A', ...p }),
      uploadAvatar: async () => undefined, exportRecovery() {},
      readSettingsAccount: () => ({ email: 'a@uom.lk', googleConnected: false, semester: '' }),
      updateEmail: async () => false, requestPasswordSetup: async () => {}, changePassword: async () => {},
      toggleGoogle: async () => null, clearFlags: async () => {}, signOut: async () => {},
      navigate() {}, signIn() {}
    });

    // 1. Opening History directly must render immediately with ZERO loadFlags, ZERO loadSmart, ZERO loadModule calls
    window.MoraAccount.mountYou(host, makeProps('history'));
    await new Promise(r => setTimeout(r, 40));
    assert.match(host.shadowRoot.textContent, /Quiz history/);
    assert.match(host.shadowRoot.textContent, /Mathematics · Practice/);
    assert.equal(flagHydrateCalls, 0, 'History screen must not trigger flagged pack preview downloads');
    assert.equal(smartCalls, 0, 'History screen must not trigger Smart Practice pack scans');
    assert.equal(moduleCalls, 0, 'History screen must not trigger all-module coverage scans');

    // 2. Switching to Overview hydrates pending flag previews + Smart Practice without blocking and still skips Modules & Papers coverage
    window.MoraAccount.mountYou(host, makeProps('analytics'));
    await new Promise(r => setTimeout(r, 40));
    assert.equal(flagHydrateCalls, 1, 'Overview with pending flag previews must hydrate asynchronously');
    assert.equal(smartCalls, 1, 'Overview must load Smart Practice');
    assert.equal(moduleCalls, 0, 'Overview must not eagerly load Modules & Papers coverage');
    assert.match(host.shadowRoot.textContent, /Flagged questions \(1\)/);
    resolveFlags([{ id: 'q1', subject: 'math', module: 'Mathematics', title: 'Hydrated vector question', canPractice: true, previewPending: false }]);
    await new Promise(r => setTimeout(r, 40));
    assert.match(host.shadowRoot.textContent, /Hydrated vector question/);

    // 3. Clicking Modules & Papers tab triggers batched loadModule
    const tabBtn = [...host.shadowRoot.querySelectorAll('button')].find(b => b.textContent.trim() === 'Modules & Papers');
    assert.ok(tabBtn);
    tabBtn.click();
    await new Promise(r => setTimeout(r, 40));
    assert.equal(moduleCalls, 1, 'Opening Modules & Papers tab must load module coverage');

    window.MoraAccount.unmount(host);
  } finally {
    window.close();
  }
});
