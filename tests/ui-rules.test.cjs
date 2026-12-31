const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { JSDOM } = require('jsdom');

const ROOT = path.resolve(__dirname, '..');

function walkFiles(dir, exts, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === 'dist' || entry.name === '.git') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, exts, out);
    else if (exts.includes(path.extname(entry.name))) out.push(full);
  }
  return out;
}

/**
 * Strips `@supports not selector(::-webkit-scrollbar) { ... }` blocks (with nested braces)
 * so we can assert zero bare `scrollbar-width: thin` declarations remain outside them.
 */
function stripFirefoxScrollbarFallbackBlocks(css) {
  let result = '';
  let i = 0;
  const marker = /@supports\s+not\s+selector\(\s*::-webkit-scrollbar\s*\)\s*\{/g;
  while (i < css.length) {
    marker.lastIndex = i;
    const match = marker.exec(css);
    if (!match) {
      result += css.slice(i);
      break;
    }
    result += css.slice(i, match.index);
    let depth = 1;
    let j = match.index + match[0].length;
    while (j < css.length && depth > 0) {
      if (css[j] === '{') depth++;
      else if (css[j] === '}') depth--;
      j++;
    }
    i = j;
  }
  return result;
}

test('Permanent Rule: zero bare scrollbar-width: thin outside @supports not selector(::-webkit-scrollbar)', () => {
  const rootCss = fs.readdirSync(ROOT)
    .filter(f => f.endsWith('.css'))
    .map(f => path.join(ROOT, f));
  const reactSrc = walkFiles(path.join(ROOT, 'tests', 'question-react-preview', 'src'), ['.css', '.tsx', '.ts']);
  const violations = [];

  for (const file of [...rootCss, ...reactSrc]) {
    const raw = fs.readFileSync(file, 'utf8');
    const stripped = stripFirefoxScrollbarFallbackBlocks(raw);
    if (/scrollbar-width\s*:\s*thin\b/i.test(stripped)) {
      violations.push(path.relative(ROOT, file));
    }
  }
  assert.deepEqual(
    violations,
    [],
    'Bare scrollbar-width: thin disables ::-webkit-scrollbar in Chromium >= 121 on Windows. Wrap inside @supports not selector(::-webkit-scrollbar): ' + violations.join(', ')
  );
});

test('Permanent Rule: Light DOM and all live Shadow DOM stylesheets define global slim arrowless scrollbars', () => {
  const targets = [
    'desktop_ui.css',
    'tests/question-react-preview/src/account-preview/live-account.css',
    'tests/question-react-preview/src/modules-pages/modules-pages.css',
    'tests/question-react-preview/src/study-ui/results-redesign.css',
    'tests/question-react-preview/src/celebrations/celebrations.css',
    'tests/question-react-preview/src/landing/landing.css',
    'tests/question-react-preview/src/onboarding/onboarding-quiz.css',
    'tests/question-react-preview/src/onboarding/onboarding-tour.css'
  ];
  for (const rel of targets) {
    const css = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    assert.match(css, /\*::-webkit-scrollbar\s*\{[^}]*width\s*:\s*6px/i, `${rel} must define global 6px *::-webkit-scrollbar`);
    assert.match(css, /\*::-webkit-scrollbar-button\s*\{[^}]*display\s*:\s*none/i, `${rel} must hide scrollbar arrows`);
    assert.match(css, /\*::-webkit-scrollbar-thumb\s*\{[^}]*border-radius\s*:\s*999px/i, `${rel} must style slim pill thumb`);
  }
});

test('Permanent Rule: live Shadow DOM React components use MoraSelect instead of raw <select>', () => {
  const liveShadowComponents = [
    'tests/question-react-preview/src/account-preview/LiveYou.tsx',
    'tests/question-react-preview/src/account-preview/MoraSettings.tsx',
    'tests/question-react-preview/src/account-preview/SignInPreview.tsx',
    'tests/question-react-preview/src/account-preview/MoraInfoModal.tsx',
    'tests/question-react-preview/src/account-preview/YouLeaderboards.tsx',
    'tests/question-react-preview/src/modules-pages/MoraModulesPages.tsx',
    'tests/question-react-preview/src/landing/MoraLandingPage.tsx',
    'tests/question-react-preview/src/celebrations/MoraCelebrationViews.tsx'
  ];
  for (const rel of liveShadowComponents) {
    const src = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    assert.doesNotMatch(src, /<select[\s>]/, `${rel} must not use raw OS <select>; use MoraSelect instead`);
  }
});

test('Permanent Rule: Januda Ayya chat cards never collapse, clear mascot height, and update incrementally without wiping existing DOM', async () => {
  const chatCss = fs.readFileSync(path.join(ROOT, 'chat_mascot.css'), 'utf8');
  assert.match(chatCss, /\.chat-walkthrough-card\s*\{[^}]*flex-shrink\s*:\s*0/s, '.chat-walkthrough-card must have flex-shrink: 0');
  assert.match(chatCss, /\.chat-hint-wrap\s*\{[^}]*flex-shrink\s*:\s*0/s, '.chat-hint-wrap must have flex-shrink: 0');
  const bodyPadMatch = chatCss.match(/body\s+\.chat-window\s+\.chat-body\s*\{[^}]*padding\s*:\s*16px\s+16px\s+(\d+)px/s);
  assert.ok(bodyPadMatch && Number(bodyPadMatch[1]) >= 120, '#chatBody desktop bottom padding must be >= 120px to clear the 112px mascot');
  assert.match(chatCss, /body\s+\.chat-window\s+\.chat-body\s*\{[^}]*position\s*:\s*relative/s, '#chatBody must have position: relative so targetEl.offsetTop measures inside #chatBody without .chat-header overshoot');

  const appSrc = fs.readFileSync(path.join(ROOT, 'quiz_app.js'), 'utf8');
  const renderFnStart = appSrc.indexOf('function renderChatMessages()');
  const renderFnEnd = appSrc.indexOf('let _activeWalkthrough = null;');
  const renderSnippet = appSrc.slice(renderFnStart, renderFnEnd);
  assert.doesNotMatch(renderSnippet, /body\.innerHTML\s*=/, 'renderChatMessages must use keyed DOM updates, never body.innerHTML wipe');

  // Execute unified chat stream in JSDOM to verify strict node identity preservation across Hint 1 -> Hint 2 -> Explanation
  const helpersStart = appSrc.indexOf('function stripHtmlToPlainText(');
  const helpersEnd = appSrc.indexOf('window.openJanudaWithHints = openJanudaWithHints;');
  const snippet = appSrc.slice(helpersStart, helpersEnd);

  const dom = new JSDOM(`<!doctype html><body>
    <div id="chatWindow" class="open" style="display:flex">
      <span id="chatSubtitle">Study tutor</span>
      <div id="chatBody"></div>
      <div id="chatQuickChips" hidden></div>
      <input id="chatInput" value="" placeholder="Ask Januda Ayya anything…">
      <select id="chatIntent"><option value="chat">chat</option><option value="hint">hint</option></select>
    </div>
  </body>`);
  try {
    const w = dom.window;
    let seq = 1;
    const renderedTargets = [];
    w.MoraFormatting = {
      renderMath(target) {
        renderedTargets.push(target);
        return Promise.resolve(true);
      }
    };
    const chatState = {
      isOpen: true,
      isTyping: false,
      messages: [{ id: 'jmsg-greeting', rev: 1, role: 'model', kind: 'text', text: 'Hello Machan.' }]
    };
    const state = {
      screen: 'quiz',
      answered: false,
      timerPaused: false,
      current: 0,
      questions: [{ id: 'q1', hints: ['**First nudge**\nStart with $x$.', '**Second step**\nApply $|x| \\ge 0$.'] }]
    };
    const ctx = {
      window: w,
      document: w.document,
      CSS: { escape: s => s },
      requestAnimationFrame: fn => fn(),
      setTimeout,
      clearTimeout,
      DOMPurify: { sanitize: s => s },
      chatState,
      state,
      nextJanudaMsgId: () => 'jmsg-' + (seq++),
      _janudaScrollTargetId: null,
      _janudaScrollPending: false,
      janudaGeneration: 1,
      isActiveQuizScreen: () => true,
      markdownToHTML: t => `<p>${t}</p>`,
      openJanudaChat() { ctx.renderChatMessages(); },
      showChatContextMenu() {},
      copyChatMsg() {},
      sendChatMessage() {},
      setJanudaBusy() {}
    };
    vm.createContext(ctx);
    vm.runInContext(snippet, ctx);

    ctx.renderChatMessages();
    const body = w.document.getElementById('chatBody');
    const greetingNode = body.querySelector('[data-msg-id="jmsg-greeting"]');
    assert.ok(greetingNode, 'Greeting message must mount');

    // Unlock Hint 1
    ctx.openJanudaWithHints();
    assert.equal(chatState.messages.length, 2, 'Hint 1 must be a native message in chatState.messages');
    assert.equal(chatState.messages[1].kind, 'hint');
    const hint1Node = body.querySelector('[data-msg-kind="hint"]');
    assert.ok(hint1Node, 'Hint 1 DOM node must mount');
    assert.strictEqual(body.querySelector('[data-msg-id="jmsg-greeting"]'), greetingNode, 'Greeting DOM node must remain identical');

    // Unlock Hint 2
    await ctx.unlockNextJanudaHint();
    assert.equal(chatState.messages.length, 3, 'Hint 2 must append as its own native message');
    const hintNodes = body.querySelectorAll('[data-msg-kind="hint"]');
    assert.equal(hintNodes.length, 2);
    assert.strictEqual(hintNodes[0], hint1Node, 'Hint 1 DOM node MUST NOT be rebuilt when Hint 2 arrives');
    assert.equal(hintNodes[0].querySelector('.chat-hint-foot').hidden, true, 'Older hint footer hides Next hint cleanly');
    assert.equal(hintNodes[1].querySelector('.chat-hint-foot').hidden, false, 'Latest hint footer remains visible');

    // Open Official Walkthrough explanation
    w.openJanudaWithExplanation({
      questionKey: 'q1',
      displayNum: 1,
      unitLabel: 'Real Analysis',
      correctLetter: 'A',
      explanationHtml: '<p>Step 1: $f(z) = y$.</p>'
    });
    assert.equal(chatState.messages.length, 4, 'Explanation must append as a native message in chatState.messages');
    assert.equal(chatState.messages[3].kind, 'explanation');
    assert.strictEqual(body.querySelectorAll('[data-msg-kind="hint"]')[0], hint1Node, 'Hint 1 DOM node still untouched after Explanation');
    assert.strictEqual(body.querySelectorAll('[data-msg-kind="hint"]')[1], hintNodes[1], 'Hint 2 DOM node still untouched after Explanation');

    // Re-opening same explanation deduplicates instead of duplicating
    w.openJanudaWithExplanation({
      questionKey: 'q1',
      displayNum: 1,
      unitLabel: 'Real Analysis',
      correctLetter: 'A',
      explanationHtml: '<p>Step 1: $f(z) = y$.</p>'
    });
    assert.equal(chatState.messages.length, 4, 'Repeated explanation open for same question must deduplicate');

    // Auto-scroll for explanation aligns top of card inside #chatBody (never overshooting by .chat-header height)
    const expNode = body.querySelector('[data-msg-kind="explanation"]');
    let scrolledTo = null;
    body.scrollTo = opts => { scrolledTo = opts; };
    Object.defineProperty(body, 'offsetTop', { value: 68, configurable: true });
    Object.defineProperty(expNode, 'offsetParent', { value: body, configurable: true });
    Object.defineProperty(expNode, 'offsetTop', { value: 120, configurable: true });
    body.style.paddingTop = '16px';
    ctx.scrollJanudaBody(body, 'smooth', expNode.dataset.msgId);
    assert.equal(scrolledTo?.top, 104, 'Explanation scroll must align card top to #chatBody paddingTop (120 - 16 = 104)');
  } finally {
    dom.window.close();
  }
});

test('Permanent Rule: PWA Update now waits for Practice, Exam and pending saves', async () => {
  const pwaSrc = fs.readFileSync(path.join(ROOT, 'pwa.js'), 'utf8');
  const dom = new JSDOM('<!doctype html><body><div id="updateBanner" style="display:none;"><strong>New version available</strong><button type="button">Update now</button></div></body>', { url: 'http://localhost:4173/' });
  try {
    const w = dom.window;
    let posted = [];
    let reloads = 0;
    let controllerChangeCb = null;
    const waitingWorker = { postMessage: msg => posted.push(msg) };
    const registration = {
      waiting: waitingWorker,
      installing: null,
      addEventListener() {}
    };
    const nav = {
      onLine: true,
      userAgent: 'Test',
      platform: 'Win32',
      maxTouchPoints: 0,
      serviceWorker: {
        controller: {},
        register: async () => registration,
        getRegistration: async () => registration,
        addEventListener(type, cb) { if (type === 'controllerchange') controllerChangeCb = cb; }
      }
    };
    const loc = { protocol: 'http:', hostname: 'localhost', search: '', reload() { reloads++; } };
    const winProxy = new Proxy(w, {
      get(target, prop) {
        if (prop === 'location') return loc;
        if (prop === 'matchMedia') return () => ({ matches: false });
        const val = target[prop];
        return typeof val === 'function' ? val.bind(target) : val;
      },
      set(target, prop, value) {
        target[prop] = value;
        return true;
      }
    });
    const state = { screen: 'quiz' };
    const ctx = {
      window: winProxy,
      document: w.document,
      navigator: nav,
      location: loc,
      localStorage: w.localStorage,
      state,
      setTimeout,
      clearTimeout,
      setInterval,
      clearInterval,
      console: { warn() {} }
    };
    vm.createContext(ctx);
    vm.runInContext(pwaSrc, ctx);
    await new Promise(r => setTimeout(r, 20));

    const banner = w.document.getElementById('updateBanner');
    for (const [screen,save] of [['quiz',''],['examQuiz',''],['quizLoading',''],['results','pending'],['results','failed']]) {
      state.screen=screen;
      state.v2SaveStatus=save;
      w.pwaSyncUpdateBanner();
      assert.equal(banner.style.display,'none');
      await w.pwaApplyUpdate();
      assert.equal(posted.length,0);
    }
    state.screen='landing';
    state.v2SaveStatus='queued';
    w.pwaSyncUpdateBanner();
    assert.equal(banner.style.display,'flex');
    await w.pwaApplyUpdate();
    assert.deepEqual(posted.map(m => m.type), ['SKIP_WAITING'], 'Clicking Update now on Home must post SKIP_WAITING');
    controllerChangeCb();
    assert.equal(reloads, 1, 'controllerchange must reload after explicit Update now click on Home');
  } finally {
    dom.window.close();
  }
});

test('Permanent Rule: Module Study Path does not inject Practice Flagged pill under Topic Mastery / Exam Archives', () => {
  const appSrc = fs.readFileSync(path.join(ROOT, 'quiz_app.js'), 'utf8');
  const s1 = appSrc.slice(appSrc.indexOf('function renderSubjectHome('), appSrc.indexOf('function renderRemoteSubjectHome('));
  const s2 = appSrc.slice(appSrc.indexOf('function renderRemoteSubjectHome('), appSrc.indexOf('function remoteMenuPresentation('));
  assert.doesNotMatch(s1, /renderRemoteFlaggedAction\(/, 'renderSubjectHome Study Path must not render Practice Flagged under the tabs');
  assert.doesNotMatch(s2, /renderRemoteFlaggedAction\(/, 'renderRemoteSubjectHome Study Path must not render Practice Flagged under the tabs');
});

test('Permanent Rule: Smooth bidirectional Practice card transitions, popover z-index over Januda, and clean mode picker modal', () => {
  const desktopCss = fs.readFileSync(path.join(ROOT, 'desktop_ui.css'), 'utf8');
  const shellCss = fs.readFileSync(path.join(ROOT, 'desktop_shell.css'), 'utf8');
  const chatCss = fs.readFileSync(path.join(ROOT, 'chat_mascot.css'), 'utf8');
  const appSrc = fs.readFileSync(path.join(ROOT, 'quiz_app.js'), 'utf8');

  // 1. Practice card uses explicit numeric calc() margins in closed state (no auto/none transition snap)
  const cardMatch = desktopCss.match(/body\.mora-session\[data-desktop-app="true"\]\s+#app\s+\.mora-unified-player\s+\.mora-practice-card\s*\{([^}]+)\}/);
  assert.ok(cardMatch, '.mora-practice-card desktop rule must exist');
  assert.match(cardMatch[1], /margin-left\s*:\s*max\(/, '.mora-practice-card must use explicit numeric margin-left so open/close transitions interpolate smoothly');
  assert.match(cardMatch[1], /margin-right\s*:\s*max\(/, '.mora-practice-card must use explicit numeric margin-right so open/close transitions interpolate smoothly');
  assert.match(cardMatch[1], /transition\s*:[^;]*margin-left[^;]*margin-right/, '.mora-practice-card must transition margin-left and margin-right');

  // 2. Popover & header z-index hierarchy:
  //    docked Januda (40) < idle/docked mascot (120) < sub-header (130) < top session bar (140)
  //    < floating Januda (150) < floating mascot (155) < Question Map popover portal (180) < maximized Januda (2000).
  const appPlayerBlock = desktopCss.match(/body\.mora-session\[data-desktop-app="true"\]\[data-desktop-feedback\]\s+#app:has\(\.mora-unified-player\)\s*\{([^}]+)\}/);
  assert.ok(appPlayerBlock && /position\s*:\s*static\s*!important/.test(appPlayerBlock[1]), '#app:has(.mora-unified-player) must use position: static !important so header popovers layer cleanly above Januda');
  const subHeaderZ = desktopCss.match(/\.mora-studio-header-wrap\s*\{[^}]*z-index\s*:\s*(\d+)/s);
  const navZ = shellCss.match(/#desktopSessionNav:not\(\[hidden\]\)\s*\{[^}]*z-index\s*:\s*(\d+)/s);
  const dockedZ = chatCss.match(/#chatWindow\.mora-chat-docked\s*\{[^}]*z-index\s*:\s*(\d+)/s);
  const floatChatZ = chatCss.match(/body\s+\.chat-window\s*\{[^}]*z-index\s*:\s*(\d+)/s);
  const floatMascotZ = chatCss.match(/body:has\(#chatWindow\.open:not\(\.mora-chat-docked\)\)\s+\.chat-toggle\.mora-mascot-launcher\s*\{[^}]*z-index\s*:\s*(\d+)/s);
  const qmapPopoverZ = desktopCss.match(/\.mora-qmap-popover\s*\{[^}]*z-index\s*:\s*(\d+)/s);
  const maxChatZ = chatCss.match(/#chatWindow\.maximized\s*\{[^}]*z-index\s*:\s*(\d+)/s);
  assert.ok(subHeaderZ && Number(subHeaderZ[1]) > 120, '.mora-studio-header-wrap z-index must exceed idle mascot (120)');
  assert.ok(navZ && Number(navZ[1]) > 120, '#desktopSessionNav z-index must exceed idle mascot (120)');
  assert.ok(dockedZ && Number(dockedZ[1]) < Number(subHeaderZ[1]), 'Docked Januda must stay below header');
  assert.ok(floatChatZ && Number(floatChatZ[1]) > Number(navZ[1]), 'Floating Januda must stay above #desktopSessionNav so x/y counter never overlaps dragged floating Januda');
  assert.ok(floatMascotZ && Number(floatMascotZ[1]) > Number(floatChatZ[1]), 'Mascot perched on floating Januda must stay above floating Januda');
  assert.ok(qmapPopoverZ && Number(qmapPopoverZ[1]) > Number(floatMascotZ[1]), 'Open Question Map popover portal must float cleanly above both docked and floating Januda');
  assert.ok(maxChatZ && Number(maxChatZ[1]) >= 2000, 'Maximized fullscreen Januda must stay above page chrome and popovers');

  // 3. Custom select menu, Question Map popover, and inline solution card animate smoothly
  assert.match(desktopCss, /\.mora-select-menu\s*\{[^}]*animation\s*:\s*moraPopoverIn/s, '.mora-select-menu must animate in with moraPopoverIn');
  assert.match(desktopCss, /\.mora-qmap-popover\s*\{[^}]*animation\s*:\s*moraPopoverIn/s, '.mora-qmap-popover must animate in with moraPopoverIn');
  assert.match(desktopCss, /\.mora-inline-solution-card\s*\{[^}]*animation\s*:\s*moraCardRevealIn/s, '.mora-inline-solution-card must animate in smoothly');

  // 4. Question header uses black minimalist Q# pill, selected options use module-button CSS variables, exam active tab is white
  assert.match(desktopCss, /\.mora-player-tag-qnum,\s*html\s+body\s+#app\s+\.mora-unified-exam\s+\.exam-q-num\s*\{[^}]*background\s*:\s*#140404/s, 'Question Q# pill must use solid black #140404 minimalist style');
  assert.match(desktopCss, /mq-option:has\(input:checked\):not\(\[data-verdict\]\)[^{]*\{[^}]*var\(--mora-select-bg/s, 'Practice selected options must use --mora-select-bg module button color');
  assert.match(desktopCss, /mq-option:has\(>\s*input:checked\)[^{]*\{[^}]*var\(--mora-select-bg/s, 'Exam selected options must use --mora-select-bg module button color');
  assert.match(desktopCss, /\.mora-exam-page-tab\[data-active="true"\]\s*\{[^}]*background\s*:\s*#FFFFFF/s, 'Active Exam mode page tab must be white #FFFFFF');

  // 5. Mode picker modal does not render the unwanted .mora-mode-modal-pill badge
  const modeModalFn = appSrc.slice(appSrc.indexOf('function showModePickerModal('), appSrc.indexOf('function _closeModePickerModal('));
  assert.doesNotMatch(modeModalFn, /mora-mode-modal-pill/, 'showModePickerModal must not render the unwanted .mora-mode-modal-pill badge');

  // 6. Global smooth screen transitions & loading overlay fade-out (never animation:none outside prefers-reduced-motion)
  const shellCssNoReduced = shellCss.replace(/@media\s*\(prefers-reduced-motion\s*:\s*reduce\)\s*\{[^{}]*(?:\{[^{}]*\}[^{}]*)*\}/g, '');
  assert.doesNotMatch(shellCssNoReduced, /#app\.app-view-enter\s*\{\s*animation\s*:\s*none\b/, 'desktop_shell.css must not disable #app.app-view-enter screen transitions');
  assert.match(shellCss, /body:not\(\.mora-session\)\s+#app\.app-view-enter\s*\{\s*animation\s*:\s*moraScreenEnter/, 'desktop_shell.css must animate non-session screen transitions smoothly');
  assert.match(shellCss, /body\.mora-session\s+#app\.app-view-enter\s*\{\s*animation\s*:\s*moraScreenFade/, 'desktop_shell.css must animate session screen transitions smoothly');
  assert.match(desktopCss, /\.mora-celebration-overlay\.is-exiting\s*\{[^}]*opacity\s*:\s*0/s, '.mora-celebration-overlay must fade out smoothly via .is-exiting');
  const celebSrc = fs.readFileSync(path.join(ROOT, 'js', 'app_celebrations.js'), 'utf8');
  assert.match(celebSrc, /is-exiting/, 'app_celebrations.js must fade overlays out via .is-exiting before removing');

  // 7. Simultaneous Check verdict reveal, hover never turns selected options white, and legacy letter boxes have zero glossy bevel
  assert.match(desktopCss, /\.opt-btn:hover:not\(:disabled\):not\(\.demo-selected\):not\(\.correct\):not\(\.wrong\)/, 'Legacy Practice hover must exclude selected/graded options');
  assert.match(desktopCss, /\.exam-opt:hover:not\(:disabled\):not\(\.exam-selected\)/, 'Legacy Exam hover must exclude selected options');
  assert.match(desktopCss, /\.mq-option:hover:not\(:has\(>\s*input:checked\)\)/, 'V2 Exam hover must exclude selected options');
  assert.match(desktopCss, /\.opt-btn\s+\.opt-letter,\s*:is\([^)]+\)\s+#app\s+\.mora-unified-player\s+#v2-question-host\s+\.mq-option-marker\s*\{[^}]*box-shadow\s*:\s*none\s*!important/s, 'Legacy .opt-letter and V2 .mq-option-marker must both clear box-shadow');
  assert.match(desktopCss, /\.exam-opt-letter,\s*:is\([^)]+\)\s+#app\s+\.mora-unified-exam\s+\.mora-v2-exam-host\s+\.mq-option-marker\s*\{[^}]*box-shadow\s*:\s*none\s*!important/s, 'Legacy .exam-opt-letter and V2 exam marker must both clear box-shadow');
  assert.match(desktopCss, /\.mq-option\[data-verdict="correct"\]\s*\{[^}]*transition\s*:\s*none\s*!important/s, 'Check verdict correct option must paint atomically without staggered transition lag');
  assert.match(desktopCss, /\.mq-option\[data-verdict="incorrect"\]\s*\{[^}]*transition\s*:\s*none\s*!important/s, 'Check verdict incorrect option must paint atomically without staggered transition lag');

  // 8. Global Card-Skeleton Loading (zero visible raw text Loading... placeholders in enrolled dashboard, catalog, question hosts, and LiveYou settings)
  const dashSrc = fs.readFileSync(path.join(ROOT, 'js', 'app_enrolled_dashboard.js'), 'utf8');
  const catSrc = fs.readFileSync(path.join(ROOT, 'js', 'app_enrollment_catalog.js'), 'utf8');
  const youSrc = fs.readFileSync(path.join(ROOT, 'tests', 'question-react-preview', 'src', 'account-preview', 'LiveYou.tsx'), 'utf8');
  assert.match(dashSrc, /mora-skel-stack/, 'app_enrolled_dashboard.js must render rounded card skeletons while loading');
  assert.match(catSrc, /mora-skel-stack/, 'app_enrollment_catalog.js must render rounded card skeletons while loading');
  assert.match(appSrc, /renderQuestionSkeletonHtml\(/, 'quiz_app.js must render rounded question skeletons instead of raw Loading text');
  assert.doesNotMatch(youSrc, /<p role="status">Loading settings…<\/p>/, 'LiveYou.tsx settings loader must render card skeletons with sr-only status');

  // 9. Equation boxes match SS 2 warm neutral #F8F8F8 (never cool #f7f8fa), skeleton cards use square round-ended 12px corners (no bubbly 24px/999px ovals),
  //    and commitStudyMenu reuses live StudyPath without forcing double-fade animations
  assert.match(desktopCss, /body\.mora-session\[data-desktop-app=true\]\s+#app\s+\.mora-question-layout\s+\.mq-math-display\s*\{[^}]*background\s*:\s*#F8F8F8\s*!important/s, 'Desktop Practice equation boxes must use warm neutral #F8F8F8 matching statement boxes');
  assert.doesNotMatch(desktopCss, /mq-math-display\s*\{[^}]*background\s*:\s*#f7f8fa/i, 'Display math boxes must never use cool slate #f7f8fa');
  assert.match(desktopCss, /\.study-menu-title-placeholder,\.study-menu-card-placeholder\s*\{[^}]*border-radius\s*:\s*12px/s, 'Study skeleton cards must use square round-ended 12px radius');
  assert.match(desktopCss, /\.mora-skel-card\s*\{[^}]*border-radius\s*:\s*12px/s, '.mora-skel-card must use square round-ended 12px radius');
  assert.match(desktopCss, /body\[data-study-menu=topic\][^}]*\.study-menu-title-placeholder\s*\{[^}]*border-radius\s*:\s*12px/s, 'Desktop topic skeleton card must use square round-ended 12px radius (never a 999px oval)');
  assert.doesNotMatch(youSrc, /you-loading-shape[^\n]*rounded-3xl/, 'LiveYou skeleton cards must use square round-ended rounded-xl instead of bubbly rounded-3xl');
  assert.match(appSrc, /function commitStudyMenu\(app,\s*layout,\s*html,\s*animateView\s*=\s*false\)/, 'commitStudyMenu must respect animateView instead of unconditionally forcing double-fade');
  assert.match(appSrc, /sameLiveStudyPath/, 'commitStudyMenu must update an already-mounted StudyPath in place without unmounting/blinking');

  // 10. Pre-merge safety guards: timer starts cleanly during .is-exiting overlay fade-out, Escape/Backspace respect Question Map & Review Flagged, and all lazy bundle ?v= queries match PRECACHE_ASSET_VERSION
  const startTimerFn = appSrc.slice(appSrc.indexOf('function startTimer('), appSrc.indexOf('function runQuizClock('));
  assert.match(startTimerFn, /!activeOverlay\.classList\?\.contains\?\.\('is-exiting'\)/, 'startTimer must not stay frozen while #moraCelebrationOverlay fades out with .is-exiting');
  const hideAllFn = celebSrc.slice(celebSrc.indexOf('function hideAll('), celebSrc.indexOf('function showLoadingOverlay('));
  assert.match(
    hideAllFn,
    /el\.classList\.add\('is-exiting'\);\s*if\s*\(typeof state !== 'undefined'\)\s*state\.clockReady\?\.\(\)/,
    'hideAll({ fade: true }) must mark overlay .is-exiting before calling state.clockReady()'
  );
  assert.match(
    hideAllFn,
    /el\.remove\(\);\s*if\s*\(typeof state !== 'undefined'\)\s*state\.clockReady\?\.\(\)/,
    'hideAll() must call state.clockReady() after el.remove()'
  );
  const kbdFn = appSrc.slice(appSrc.indexOf("document.addEventListener('keydown'"), appSrc.indexOf('function _maybeNudgeShortcuts('));
  assert.match(kbdFn, /\.mora-qmap-popover/, 'Escape shortcut must ignore open .mora-qmap-popover so closing Question Map never triggers Leave Quiz');
  assert.match(kbdFn, /getPracticeStepNeighbors/, 'Arrow/Backspace Practice navigation must respect Review Flagged filtering');

  const swSrc = fs.readFileSync(path.join(ROOT, 'service-worker.js'), 'utf8');
  const swVer = swSrc.match(/PRECACHE_ASSET_VERSION\s*=\s*'(\d+)'/)?.[1];
  assert.ok(swVer, 'service-worker.js must define PRECACHE_ASSET_VERSION');
  const homeSrc = fs.readFileSync(path.join(ROOT, 'js', 'app_desktop_home.js'), 'utf8');
  const uploadSrc = fs.readFileSync(path.join(ROOT, 'js', 'app_content_upload.js'), 'utf8');
  const rendererSrc = fs.readFileSync(path.join(ROOT, 'js', 'question_renderer.js'), 'utf8');
  assert.ok(celebSrc.includes(`celebrations.min.js?v=${swVer}`), 'app_celebrations.js BUNDLE_URL must match PRECACHE_ASSET_VERSION');
  assert.ok(youSrc.includes(`settings.min.js?v=${swVer}`), 'LiveYou.tsx settings.min.js URL must match PRECACHE_ASSET_VERSION');
  assert.ok(homeSrc.includes(`landing.min.js?v=${swVer}`), 'app_desktop_home.js landing.min.js URL must match PRECACHE_ASSET_VERSION');
  assert.ok(uploadSrc.includes(`question_renderer.js?v=${swVer}`), 'app_content_upload.js question_renderer.js URL must match PRECACHE_ASSET_VERSION');
  assert.ok(rendererSrc.includes(`PLAYGROUND_ASSET_VERSION = '${swVer}'`), 'question_renderer.js PLAYGROUND_ASSET_VERSION must match PRECACHE_ASSET_VERSION');

  // 11. Zero legacy-over-V2 bleed: unified responsive V2 modals, clean focus rings, and V2 Results Review parity
  const quizStyleCss = fs.readFileSync(path.join(ROOT, 'quiz_style.css'), 'utf8');
  assert.doesNotMatch(desktopCss, /button:focus-visible[^{]*\{[^}]*#4e60f7/i, 'desktop_ui.css must not use legacy #4e60f7 blue focus outline on buttons');
  assert.doesNotMatch(shellCss, /#desktopSessionNav\s+button:focus-visible[^}]*#4e60f7/i, 'desktop_shell.css must not use legacy #4e60f7 blue focus outline on session buttons');
  assert.doesNotMatch(desktopCss, /\.mq-option:has\(:focus-visible\)\s*\{[^}]*#7340c5/i, 'V2 .mq-option focus ring must use module accent rather than hardcoded purple #7340c5');
  assert.doesNotMatch(quizStyleCss, /\.mq-option:focus-within\s*\{\s*outline\s*:\s*2px/i, 'quiz_style.css must not apply :focus-within blue ring on mouse-clicked V2 options');
  assert.match(desktopCss, /\[data-mora-suppress-ring="1"\]:focus-visible\s*\{\s*outline\s*:\s*none\s*!important/i, 'Pointer-triggered initial modal/menu focus must suppress focus-visible ring');
  assert.match(desktopCss, /\.guest-auth-overlay\s+\.mora-exit-modal\s*\{/, 'Unified .mora-exit-modal rules must apply to all V2 dialogs on both desktop and mobile (not only #routeLeaveQuizPrompt)');
  assert.doesNotMatch(desktopCss, /\.mora-exit-actions\s+\.primary\s*\{[^}]*box-shadow\s*:\s*0\s+3px\s+0/i, 'Unified V2 modal primary CTA must be flat without a colliding 3px lip shadow');
  assert.doesNotMatch(desktopCss, /#app\s+:is\(\.mq-question-body,\.mq-stimulus\)>\.mq-math-display\s*\{[^}]*background\s*:\s*#fff/i, 'Dead flat-white .mq-math-display override must be removed so V2 Results Review uses #F8F8F8 boxes');
  assert.match(desktopCss, /#app\s+\.v2-review-question\s+\[data-mora-block-render\]\s+\.mq-option\s*>\s*input\s*\{[^}]*opacity\s*:\s*0/s, 'V2 Results Review must hide raw browser radio/checkbox inputs');
  const submitExamFn = appSrc.slice(appSrc.indexOf('function submitExamConfirm('), appSrc.indexOf('function snapshotPreQuizCelebrationBaseline('));
  assert.match(submitExamFn, /mora-exit-modal/, '#examSubmitDlg must use unified .mora-exit-modal styling');
  assert.doesNotMatch(submitExamFn, /#8090c8|class="auth-close"/, '#examSubmitDlg must not retain legacy #8090c8 or .auth-close markup');
  const shortcutsFn = appSrc.slice(appSrc.indexOf('function showShortcutsPanel('), appSrc.indexOf('window.showShortcutsPanel ='));
  assert.match(shortcutsFn, /mora-shortcuts-modal/, '#shortcutsPanel must use unified .mora-shortcuts-modal styling');
  assert.doesNotMatch(shortcutsFn, /class="auth-close"/, '#shortcutsPanel must not retain legacy .auth-close markup');
});

test('Permanent Rule: Math readability, zero phantom option/chip scrollbars, wide-option specificity, and Grey-lead vs Black-prompt hierarchy', () => {
  const desktopCss = fs.readFileSync(path.join(ROOT, 'desktop_ui.css'), 'utf8');
  const quizStyleCss = fs.readFileSync(path.join(ROOT, 'quiz_style.css'), 'utf8');
  const rendererSrc = fs.readFileSync(path.join(ROOT, 'js', 'question_renderer.js'), 'utf8');

  // 1. Never set overflow-x: auto on .mq-option-body or .mora-given-data-chip (Chromium forces overflow-y: auto micro-scrollbars around KaTeX)
  assert.doesNotMatch(desktopCss, /\.mq-option-body\s*\{[^}]*overflow-x\s*:\s*auto/i, '.mq-option-body must not set overflow-x: auto (spawns phantom vertical scrollbars around KaTeX)');
  assert.doesNotMatch(desktopCss, /\.mora-given-data-chip\s*\{[^}]*overflow-x\s*:\s*auto/i, '.mora-given-data-chip must not set overflow-x: auto');
  assert.doesNotMatch(quizStyleCss, /\.mq-option-body\s*\{[^}]*overflow-x\s*:\s*auto/i, 'quiz_style.css .mq-option-body must not set overflow-x: auto');
  assert.doesNotMatch(desktopCss, /\.mora-given-data-chip\s*\{[^}]*display\s*:\s*inline-flex/i, '.mora-given-data-chip must not use inline-flex (strips spaces around inline KaTeX)');

  // 2. .mora-options-wide must never lose specificity to 2-column .mq-options rules
  assert.doesNotMatch(desktopCss, /body\.mora-session\[data-desktop-app=true\]\s+#app\s+\.mq-options\s*\{/, 'Desktop 2-col .mq-options rule must include :not(.mora-options-wide)');
  assert.match(desktopCss, /\.mq-options\.mora-options-wide[^{]*\{[^}]*grid-template-columns\s*:\s*minmax\(0,\s*1fr\)\s*!important/i, '.mq-options.mora-options-wide must force 1-column full width');

  // 3. Wrapped \displaystyle KaTeX segments must have vertical margin-block gap so stacked fractions never touch
  const baseGapMatch = desktopCss.match(/\.mora-math-di\s+\.katex-base\s*\{[^}]*margin-block\s*:\s*(\d+)px/i);
  assert.ok(baseGapMatch && Number(baseGapMatch[1]) >= 4, '.mora-math-di .katex-base must set margin-block >= 4px so wrapped display fractions stay cleanly separated');

  // 4. Multi-block stems must invoke applyBodyTextHierarchy so setup lines render calm grey (.mora-q-lead) and only the final prompt is bold black (.mora-q-prompt)
  assert.match(rendererSrc, /function applyBodyTextHierarchy\(/, 'question_renderer.js must enforce multi-block Grey-lead vs Black-prompt hierarchy');
  assert.match(rendererSrc, /function hasWideMathOption\(/, 'question_renderer.js must classify long/multi-fraction math options into .mora-options-wide');
});

test('Regression Guard: Module reload V2 hydration, Study Path smooth tab scroll memory, Electrical light-blue palette, and You tab V2 flags', () => {
  const appSrc = fs.readFileSync(path.join(ROOT, 'quiz_app.js'), 'utf8');
  const regSrc = fs.readFileSync(path.join(ROOT, 'js', 'curriculum_registry.js'), 'utf8');
  const desktopUiSrc = fs.readFileSync(path.join(ROOT, 'js', 'app_desktop_ui.js'), 'utf8');
  const homeModelSrc = fs.readFileSync(path.join(ROOT, 'js', 'app_home_model.js'), 'utf8');
  const catalogSrc = fs.readFileSync(path.join(ROOT, 'js', 'app_enrollment_catalog.js'), 'utf8');
  const desktopCss = fs.readFileSync(path.join(ROOT, 'desktop_ui.css'), 'utf8');
  const studyPathSrc = fs.readFileSync(path.join(ROOT, 'tests', 'question-react-preview', 'src', 'study-ui', 'StudyPathView.tsx'), 'utf8');
  const youSrc = fs.readFileSync(path.join(ROOT, 'js', 'app_you.js'), 'utf8');

  // 1. Module reload V2 hydration across /semester, /subjects, /quiz routes and MoraCurriculum onChange
  assert.match(regSrc, /function findPlacementForModule\(/, 'curriculum_registry.js must expose findPlacementForModule');
  assert.match(appSrc, /function hydrateSubjectHomePlacement\(/, 'quiz_app.js must define hydrateSubjectHomePlacement for V2 module reloads');
  assert.match(appSrc, /if\(state\.screen==='subjectHome'\)\{[\s\S]*?hydrateSubjectHomePlacement\(/, 'MoraCurriculum onChange must hydrate subjectHome when snapshot arrives');
  assert.match(appSrc, /resolveModuleRouteFallback\(subjectKey,\s*routeState\?\.curriculumRoute\)/, 'applyRoute must restore placementId on /subjects and /quiz reloads');

  // 2. Study Path per-visit tab scroll memory + accelerate/decelerate (easeInOutCubic) smooth scroll
  assert.match(studyPathSrc, /tabScrollRef\s*=\s*useRef/, 'StudyPathView.tsx must remember scroll position per tab during a module visit');
  assert.match(studyPathSrc, /easeInOutCubic/, 'StudyPathView.tsx must use accelerate-then-decelerate easeInOutCubic scrolling on tab switches');
  assert.match(studyPathSrc, /pendingTabScrollRef\.current\s*=\s*firstVisitToTarget \? 0 : saved/, 'First tab switch in a module visit must smoothly scroll to top (0)');
  assert.match(desktopUiSrc, /const tabScroll\s*=\s*Object\.create\(null\)/, 'app_desktop_ui.js fallback must also track per-visit tab scroll offsets');
  assert.match(desktopUiSrc, /easeInOutCubic/, 'app_desktop_ui.js fallback must use easeInOutCubic on tab switches');

  // 3. Electrical Fundamentals unified light sky-blue palette (zero conflicting orange accents)
  assert.match(desktopUiSrc, /electrical:\['#0284c7','#0369a1'\]/, 'pathColors.electrical must use light sky blue #0284c7');
  assert.match(desktopUiSrc, /electrical:\['#0284C7','#0369A1','#F0F9FF'/, 'homeThemes.electrical must use light sky blue #0284C7 / #F0F9FF');
  assert.match(homeModelSrc, /electrical:\['#0284C7','#0369A1','#F0F9FF'\]/, 'app_home_model.js palettes.electrical must use light sky blue');
  assert.match(catalogSrc, /electrical:\s*\['sky',/, 'app_enrollment_catalog.js electrical outline icon must use sky tone');
  assert.match(desktopCss, /\.modules-outline--sky\s*\{[^}]*#0284c7/i, 'desktop_ui.css must define .modules-outline--sky');

  // 4. You tab V2 flagged questions: readable preview (block.value ?? block.text), working Practice action, and retired legacy flag purge
  assert.match(youSrc, /block\.value\s*\?\?\s*block\.text/, 'app_you.js must read V2 block.value for flagged question previews');
  assert.doesNotMatch(youSrc, /!inventory\.subject\s*&&\s*published\.has\(id\)/, 'app_you.js must not block Practice button on V2 core modules that still have empty SUBJECTS metadata');
  assert.match(youSrc, /canPractice:\s*destinations\.has\(id\)/, 'app_you.js must enable Practice for every live published V2 flag');
  assert.doesNotMatch(youSrc.slice(youSrc.indexOf('async function readFlags('), youSrc.indexOf('function readSettingsAccount(')), /toggleFlag\(/, 'Loading You must never remove unresolved flags');

  // 5. Study Path mascot reload safety, GPU-free platform styling, You synced bars + CSS proximity snap, and Home full smooth topic scroll + transparent hover
  const pathMascotSrc = fs.readFileSync(path.join(ROOT, 'js', 'app_path_mascot.js'), 'utf8');
  const liveYouSrc = fs.readFileSync(path.join(ROOT, 'tests', 'question-react-preview', 'src', 'account-preview', 'LiveYou.tsx'), 'utf8');
  const homeViewSrc = fs.readFileSync(path.join(ROOT, 'tests', 'question-react-preview', 'src', 'study-ui', 'HomeView.tsx'), 'utf8');
  const homeCarouselCss = fs.readFileSync(path.join(ROOT, 'home_carousel.css'), 'utf8');
  assert.match(pathMascotSrc, /if\(next===page\)\{/, 'app_path_mascot.js remount must preserve live mascot when re-rendering same Study Path DOM node');
  assert.doesNotMatch(desktopCss, /\.mora-path-node[^\n]*\.mora-path-platform\s*\{[^}]*filter:\s*saturate/i, 'Study Path platforms must not apply per-node CSS filter:saturate() that causes scroll stutter');
  assert.match(desktopCss, /scroll-snap-type:\s*y\s+proximity/, 'You and Modules pages must use lightweight compositor-native CSS scroll-snap-type: y proximity');
  assert.match(liveYouSrc, /Promise\.allSettled\(/, 'LiveYou.tsx must batch module coverage loads so stats & bars fill smoothly together');
  assert.match(liveYouSrc, /you-coverage-bar-fill/, 'LiveYou.tsx coverage bars must use smooth cubic-bezier width transitions');
  assert.match(homeViewSrc, /lastTopicChoiceRef/, 'HomeView.tsx must smoothly scroll to clicked topics without resetting rowHeight or swapping rows');
  assert.match(homeCarouselCss, /\.home-topic-preview>button:is\(\[data-home-hover\],:focus-visible\)\{background:transparent;/, 'Home topic hover must stay transparent without a cut-off grey box');
});

test('Regression Guard: Studio Split Mixed Practice + Smart Practice, Target Empty State, Offline Unsave, and Rebuilt Guides (v321)', () => {
  const appSrc = fs.readFileSync(path.join(ROOT, 'quiz_app.js'), 'utf8');
  const cacheSrc = fs.readFileSync(path.join(ROOT, 'js', 'app_published_cache.js'), 'utf8');
  const desktopCss = fs.readFileSync(path.join(ROOT, 'desktop_ui.css'), 'utf8');
  const mixedSrc = fs.readFileSync(path.join(ROOT, 'tests', 'question-react-preview', 'src', 'modules-pages', 'MixedPracticeStudioModal.tsx'), 'utf8');
  const targetEmptySrc = fs.readFileSync(path.join(ROOT, 'tests', 'question-react-preview', 'src', 'modules-pages', 'TargetPapersEmptyState.tsx'), 'utf8');
  const liveModSrc = fs.readFileSync(path.join(ROOT, 'tests', 'question-react-preview', 'src', 'live-modules-pages.tsx'), 'utf8');
  const studyPathSrc = fs.readFileSync(path.join(ROOT, 'tests', 'question-react-preview', 'src', 'study-ui', 'StudyPathView.tsx'), 'utf8');
  const demoSharedSrc = fs.readFileSync(path.join(ROOT, 'tests', 'question-react-preview', 'src', 'onboarding', 'demoShared.tsx'), 'utf8');
  const tourSrc = fs.readFileSync(path.join(ROOT, 'tests', 'question-react-preview', 'src', 'onboarding', 'AppTourDemo.tsx'), 'utf8');
  const quizGuideSrc = fs.readFileSync(path.join(ROOT, 'tests', 'question-react-preview', 'src', 'onboarding', 'QuizWalkthroughDemo.tsx'), 'utf8');

  // 1. Studio Split Mixed Practice TSX + Smart Practice + Save all papers + Settings route
  assert.match(liveModSrc, /mountMixedPracticeModal/, 'live-modules-pages.tsx must export mountMixedPracticeModal');
  assert.match(liveModSrc, /mountTargetPapersEmpty/, 'live-modules-pages.tsx must export mountTargetPapersEmpty');
  assert.match(mixedSrc, /SmartPracticeSpectrumCard/, 'MixedPracticeStudioModal.tsx must include SmartPracticeSpectrumCard');
  assert.match(mixedSrc, /Save all papers/, 'MixedPracticeStudioModal.tsx must keep Save all papers button');
  assert.match(mixedSrc, /resolveTopicGlyph/, 'MixedPracticeStudioModal.tsx must resolve tailored geometric glyphs for topics');
  assert.match(appSrc, /window\.MoraModulesPages\.mountMixedPracticeModal\(/, 'openStudyPathSetup must mount MixedPracticeStudioModal');
  assert.match(appSrc, /_moraSettingsInitialSection='quiz'/, 'Smart Practice Settings link must route to Quiz & Study settings');

  // 2. Target Papers Empty State verbatim TSX component wired in StudyPathView
  assert.match(targetEmptySrc, /TargetPaperDraftingArt/, 'TargetPapersEmptyState.tsx must render TargetPaperDraftingArt');
  assert.match(targetEmptySrc, /No target papers available yet/, 'TargetPapersEmptyState.tsx must render empty heading');
  assert.match(studyPathSrc, /mountTargetPapersEmpty/, 'StudyPathView.tsx must mount TargetPapersEmptyState when targetArchiveItems is empty');

  // 3. Offline paper unsave API + hover-reveal button + confirmation dialog
  assert.match(cacheSrc, /async function remove\(scope\)/, 'app_published_cache.js must implement remove(scope)');
  assert.match(cacheSrc, /Object\.freeze\(\{download,openCached,listReady,remove\}\)/, 'MoraPublishedCache must export remove');
  assert.match(appSrc, /data-remote-unsave=/, 'Saved offline paper dock button must expose data-remote-unsave when online');
  assert.match(appSrc, /function confirmRemoveRemoteEntry\(/, 'quiz_app.js must confirm via modal before removing offline copy');
  assert.match(desktopCss, /\.mora-path-offline-btn\.is-saved\.is-removable:is\(:hover,:focus-visible\)/, 'Saved dock pill must reveal Remove cue on hover/focus');

  // 4. Cross-device guide suppression for existing accounts
  assert.match(appSrc, /mora_app_tour_seen/, 'App tour persistence must sync via authUser.user_metadata');
  assert.match(appSrc, /mora_quiz_walkthrough_seen/, 'Quiz walkthrough persistence must sync via authUser.user_metadata');
  assert.match(appSrc, /function existingAccountAppTourState\(/, 'App tour must auto-suppress for existing accounts on new devices');

  // 5. Rebuilt App Tour & Quiz Walkthrough (no dark top bar, Electrical included, non-replay mascot, full-screen blur, professional copy)
  assert.doesNotMatch(demoSharedSrc, /data-onboarding-skip=""/, 'MoraOnboardingShell must not render the 48px dark preview top bar');
  assert.match(tourSrc, /const PREVIEW_BAR_H = 0;/, 'AppTourDemo must zero out PREVIEW_BAR_H after removing top bar');
  assert.match(tourSrc, /id:\s*'electrical'[\s\S]*code:\s*'EE1014'/, 'AppTourDemo must include Electrical Fundamentals (EE1014) in Semester 1');
  assert.doesNotMatch(tourSrc, /title="Replay bounce"/, 'Welcome mascot must not replay the welcome card on click');
  assert.match(tourSrc, /IntroSmartPracticeArt/, 'AppTourDemo must keep the Smart Practice slide');
  assert.match(tourSrc, /IntroMixedPracticeArt/, 'AppTourDemo must include the Mixed Practice intro slide');
  assert.match(tourSrc, /spot-target-papers/, 'AppTourDemo must showcase split Past Papers and Target Papers');
  assert.match(tourSrc, /spot-mixed-practice/, 'AppTourDemo must showcase Mixed Practice step');
  assert.match(quizGuideSrc, /const PREVIEW_BAR_H = 0;/, 'QuizWalkthroughDemo must zero out PREVIEW_BAR_H after removing top bar');
  assert.match(quizGuideSrc, /You are ready to begin/, 'QuizWalkthroughDemo must use the professional completion copy');
  assert.match(quizGuideSrc, /aria-label="Guide complete"[\s\S]*?fixed inset-0 z-\[65\]/, 'QuizWalkthroughDemo completion modal must be full-screen centered with backdrop blur over both panes');
  // 6. Enforced reading-pace timing bar lock (Option 2): moving timer genuinely locks Continue & target clicks until complete
  assert.match(tourSrc, /data-pace-lock="true"/, 'AppTourDemo must shield spotlight target clicks while the moving timing bar is filling');
  assert.match(tourSrc, /disabled=\{!pointerReady\}/, 'AppTourDemo Continue buttons must stay disabled while the moving timing bar is filling');
  assert.doesNotMatch(tourSrc, /if\s*\(!pointerReady\)\s*onRevealPointer/, 'Clicking outside in AppTourDemo must not bypass the timing bar');
  assert.match(quizGuideSrc, /if\s*\(isDemo\s*&&\s*\(!guidePointerReady/, 'QuizWalkthroughDemo handlers must block advancing while a step timing bar is active');
  assert.match(quizGuideSrc, /disabled=\{!doneReady\}/, 'QuizWalkthroughDemo Finish pill must stay disabled while the final reading timing bar fills');
  assert.doesNotMatch(quizGuideSrc, /setReadyGuideKey\(activeGuidePaceKey\);[\s\S]{0,60}playMoraSound\('nudge'\)/, 'Nudge handler in QuizWalkthroughDemo must not bypass the step timing bar');
});

test('Permanent Rule: Tailwind v4 transition-property parity, crisp whole-screen fades, capability-gated hover, and workflow gate integrity (v327)', () => {
  // 1. Scan all React TSX sources for Tailwind v4 transition-[...transform...] omitting translate/rotate/scale
  const srcRoot = path.join(ROOT, 'tests', 'question-react-preview', 'src');
  const walkTsx = (dir) => {
    const out = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) out.push(...walkTsx(full));
      else if (entry.name.endsWith('.tsx')) out.push(full);
    }
    return out;
  };
  const mismatches = [];
  for (const file of walkTsx(srcRoot)) {
    const rel = path.relative(ROOT, file).replace(/\\/g, '/');
    const src = fs.readFileSync(file, 'utf8');
    const re = /className=(?:"([^"]*)"|\{`([\s\S]*?)`\})/g;
    let m;
    while ((m = re.exec(src)) !== null) {
      const cls = m[1] ?? m[2] ?? '';
      const transMatch = cls.match(/\btransition-\[([^\]]+)\]/);
      if (!transMatch) continue;
      const props = transMatch[1].split(',').map(p => p.trim().toLowerCase());
      if (!props.includes('transform')) continue;
      const usesTranslate = /(?:^|[\s:])-?translate-[xy0-9[]/.test(cls);
      const usesRotate = /(?:^|[\s:])-?rotate-[0-9[]/.test(cls);
      const usesScale = /(?:^|[\s:])scale-(?:[xy]-)?[0-9[]/.test(cls);
      const missing = [];
      if (usesTranslate && !props.includes('translate')) missing.push('translate');
      if (usesRotate && !props.includes('rotate')) missing.push('rotate');
      if (usesScale && !props.includes('scale')) missing.push('scale');
      if (missing.length) {
        const line = src.slice(0, m.index).split('\n').length;
        mismatches.push(`${rel}:${line} uses ${transMatch[0]} without ${missing.join(', ')}`);
      }
    }
  }
  assert.deepEqual(
    mismatches,
    [],
    `Tailwind v4 compiles translate-*/rotate-*/scale-* to separate CSS properties, not transform:\n${mismatches.join('\n')}`
  );

  // 2. Zero transition: all in hardened CSS & MoraLandingPage.tsx
  const shellCss = fs.readFileSync(path.join(ROOT, 'desktop_shell.css'), 'utf8');
  const desktopCss = fs.readFileSync(path.join(ROOT, 'desktop_ui.css'), 'utf8');
  const quizCss = fs.readFileSync(path.join(ROOT, 'quiz_style.css'), 'utf8');
  const homeCss = fs.readFileSync(path.join(ROOT, 'home_carousel.css'), 'utf8');
  const landingTsx = fs.readFileSync(path.join(srcRoot, 'landing', 'MoraLandingPage.tsx'), 'utf8');
  assert.doesNotMatch(shellCss, /transition\s*:\s*all\b/i, 'desktop_shell.css must not use transition: all');
  assert.doesNotMatch(desktopCss, /transition\s*:\s*all\b/i, 'desktop_ui.css must not use transition: all');
  assert.doesNotMatch(landingTsx, /\btransition-all\b/, 'MoraLandingPage.tsx must not use transition-all');

  // 3. Whole-screen route/title entrance keyframes stay opacity-only (prevents Windows ClearType text blur)
  const extractKeyframes = (src, name) => {
    const start = src.search(new RegExp(`@keyframes\\s+${name}\\b`));
    if (start < 0) return '';
    const open = src.indexOf('{', start);
    if (open < 0) return '';
    let depth = 0;
    for (let i = open; i < src.length; i++) {
      if (src[i] === '{') depth++;
      else if (src[i] === '}') { depth--; if (depth === 0) return src.slice(start, i + 1); }
    }
    return '';
  };
  for (const [label, css, kf] of [
    ['desktop_shell.css', shellCss, 'moraScreenEnter'],
    ['quiz_style.css', quizCss, 'appViewEnter'],
    ['home_carousel.css', homeCss, 'homeTitleIn']
  ]) {
    const block = extractKeyframes(css, kf);
    assert.ok(block, `${label} missing @keyframes ${kf}`);
    assert.doesNotMatch(block, /transform|translate|scale/i, `${label} @keyframes ${kf} must remain opacity-only`);
  }

  // 4. Hardened Tailwind v4 Shadow DOM stylesheets gate hover behind fine-pointer capability
  for (const relCss of [
    'landing/landing.css',
    'modules-pages/modules-pages.css',
    'celebrations/celebrations.css',
    'study-ui/results-redesign.css',
    'account-preview/live-account.css',
    'onboarding/onboarding-tour.css',
    'onboarding/onboarding-quiz.css'
  ]) {
    const css = fs.readFileSync(path.join(srcRoot, relCss), 'utf8');
    assert.doesNotMatch(css, /@custom-variant\s+hover\s*\(&:hover\)\s*;/, `${relCss} must not define ungated @custom-variant hover (&:hover)`);
    assert.match(css, /@media\s*\(hover:\s*hover\)\s*and\s*\(pointer:\s*fine\)/, `${relCss} must gate hover behind (hover: hover) and (pointer: fine)`);
  }

  // 5. Steering-doc drift guard: workflow router & AGENTS.md retain mandatory independent REVIEW.md gate and 4-step Emil loop
  const agentsMd = fs.readFileSync(path.join(ROOT, 'AGENTS.md'), 'utf8');
  const workflowMd = fs.readFileSync(path.join(ROOT, '.agents', 'skills', 'mora-workflow', 'SKILL.md'), 'utf8');
  const planMd = fs.readFileSync(path.join(ROOT, '.agents', 'skills', 'mora-workflow', 'references', 'revamp-plan.md'), 'utf8');
  assert.match(agentsMd, /REVIEW\.md/, 'AGENTS.md must retain the mandatory independent REVIEW.md gate');
  assert.match(agentsMd, /binding engineering law/, 'AGENTS.md must treat active domain skills as binding engineering law');
  assert.match(agentsMd, /Pre-Code Skill Gate/, 'AGENTS.md must enforce the Pre-Code Skill Gate before editing UI/motion code');
  assert.match(agentsMd, /choreograph\/SKILL\.md/, 'AGENTS.md must include choreograph/SKILL.md Hard Rules in independent review for multi-element motion');
  assert.match(agentsMd, /Independent Review Verdict:/, 'AGENTS.md required report format must retain Independent Review Verdict');
  assert.match(workflowMd, /ask-emil/, 'mora-workflow/SKILL.md must retain the integrated ask-emil 4-step loop');
  assert.match(workflowMd, /Pre-Code Skill Gate/, 'mora-workflow/SKILL.md must enforce the Pre-Code Skill Gate (Cast & Cut / Frequency Gate)');
  assert.match(workflowMd, /fresh read-only `research` subagent/, 'mora-workflow/SKILL.md must require an independent review subagent');
  assert.match(workflowMd, /choreograph\/SKILL\.md[\s\S]*Hard Rules/, 'mora-workflow/SKILL.md must require un-blinded choreograph Hard Rules review when 2+ elements move');
  assert.match(workflowMd, /close\/cancel\/back paths/, 'mora-workflow/SKILL.md must require local Playwright verification of close/cancel/back paths');
  assert.match(workflowMd, /contact-sheet PNG/, 'mora-workflow/SKILL.md must require a stitched multi-frame contact-sheet PNG for multi-element transitions');
  assert.match(workflowMd, /translate.*rotate.*scale/, 'mora-workflow/SKILL.md must document the Tailwind v4 translate/rotate/scale transition rule');
  assert.match(workflowMd, /Stationary hit-boxes/, 'mora-workflow/SKILL.md must retain the stationary hit-box rule');
  assert.match(planMd, /Stage 4[\s\S]*REVIEW\.md[\s\S]*Stage 5[\s\S]*REVIEW\.md[\s\S]*Stage 6[\s\S]*REVIEW\.md[\s\S]*Stage 7[\s\S]*REVIEW\.md/, 'revamp-plan.md must include the independent REVIEW.md gate across Stages 4–7');
});

test('Permanent Rule: Stage 5 signature motion, interruptible GPU mascot, zero hover useState churn, and mobile-native baseline (v328)', () => {
  const srcRoot = path.join(ROOT, 'tests', 'question-react-preview', 'src');
  const homeViewSrc = fs.readFileSync(path.join(srcRoot, 'study-ui', 'HomeView.tsx'), 'utf8');
  const studyPathSrc = fs.readFileSync(path.join(srcRoot, 'study-ui', 'StudyPathView.tsx'), 'utf8');
  const homeCss = fs.readFileSync(path.join(ROOT, 'home_carousel.css'), 'utf8');
  const pathMascotJs = fs.readFileSync(path.join(ROOT, 'js', 'app_path_mascot.js'), 'utf8');
  const pathMascotCss = fs.readFileSync(path.join(ROOT, 'path_mascot.css'), 'utf8');
  const shellCss = fs.readFileSync(path.join(ROOT, 'desktop_shell.css'), 'utf8');
  const desktopCss = fs.readFileSync(path.join(ROOT, 'desktop_ui.css'), 'utf8');
  const appJs = fs.readFileSync(path.join(ROOT, 'quiz_app.js'), 'utf8');

  // 1. Home carousel wraparound, zero hover React state, precision trackpad scroll, GPU scaleX meter
  assert.doesNotMatch(homeViewSrc, /\[\s*hoveredModule\s*,/, 'HomeView.tsx must not store module hover state in React useState');
  assert.doesNotMatch(homeViewSrc, /\[\s*hoveredTopic\s*,/, 'HomeView.tsx must not store topic hover state in React useState');
  assert.match(homeViewSrc, /props\.offset\s*-\s*prevOffset\s*!==\s*-props\.step/, 'HomeView.tsx must detect circular carousel wraparounds explicitly');
  assert.match(homeViewSrc, /is-wrapping/, 'HomeView.tsx must suppress backward CSS transitions during carousel wraparounds');
  assert.match(homeViewSrc, /event\.deltaMode\s*===\s*0\s*&&\s*Math\.abs\(event\.deltaY\)\s*<\s*40/, 'HomeView.tsx must let precision trackpad scroll remain native');
  assert.doesNotMatch(homeCss, /\.home-meter\s+i\{[^}]*transition:\s*width/i, 'home_carousel.css must animate .home-meter i with GPU scaleX, not layout width');
  assert.match(homeCss, /\.home-carousel\s*\{[^}]*touch-action:\s*pan-y/, 'home_carousel.css must set touch-action: pan-y on .home-carousel');

  // 2. Study Path zero hover useState + GPU translate3d interruptible mascot
  assert.doesNotMatch(studyPathSrc, /\[\s*hoveredKey\s*,/, 'StudyPathView.tsx must not store platform hover state in React useState');
  assert.doesNotMatch(pathMascotJs, /host\.style,\s*\{\s*left:/, 'app_path_mascot.js must position mascot via GPU transform translate3d, not left/top');
  assert.match(pathMascotJs, /host\.style\.transform\s*=\s*`translate3d\(\$\{x\}px,\$\{y\}px,0\)`/, 'app_path_mascot.js must use integer-snapped translate3d');
  assert.match(pathMascotJs, /travelPhase\s*===\s*'exiting'/, 'app_path_mascot.js must support immediate mid-flight retargeting');
  assert.match(pathMascotCss, /\.mora-path-companion\s*\{[^}]*left:\s*0;\s*top:\s*0;/, 'path_mascot.css must pin companion origin at left:0; top:0 for translate3d');
  assert.match(pathMascotCss, /\.mora-mascot-player\s*\{[^}]*contain:\s*layout\s+style/, 'path_mascot.css must isolate mascot SVG layout via contain: layout style');

  // 3. Mobile-native platform baseline and <620px Modules/You heading clearance
  assert.match(shellCss, /touch-action:\s*manipulation/, 'desktop_shell.css must set touch-action: manipulation on controls');
  assert.match(shellCss, /-webkit-tap-highlight-color:\s*transparent/, 'desktop_shell.css must suppress native tap flash on controls');
  assert.match(shellCss, /\.mora-menu-panel\s*\{[^}]*overscroll-behavior:\s*contain/, 'desktop_shell.css must contain overscroll in .mora-menu-panel');
  assert.match(desktopCss, /scroll-padding-top:\s*calc\(112px\s*\+\s*env\(safe-area-inset-top,\s*0px\)\)/, 'desktop_ui.css must increase scroll-padding-top below 620px to clear the 2-row sticky navbar');
  assert.match(appJs, /function navigateDesktopPage\(screen\)[\s\S]{0,480}window\.scrollTo/, 'navigateDesktopPage must reset scroll position to top when switching screens');
});

test('Permanent Rule: Stage 6 real-UI onboarding guides, compositor spotlight choreography, crisp ClearType text, and zero fake percentage loader (v329)', () => {
  const srcRoot = path.join(ROOT, 'tests', 'question-react-preview', 'src', 'onboarding');
  const sharedSrc = fs.readFileSync(path.join(srcRoot, 'demoShared.tsx'), 'utf8');
  const tourSrc = fs.readFileSync(path.join(srcRoot, 'AppTourDemo.tsx'), 'utf8');
  const quizSrc = fs.readFileSync(path.join(srcRoot, 'QuizWalkthroughDemo.tsx'), 'utf8');
  const tourCss = fs.readFileSync(path.join(srcRoot, 'onboarding-tour.css'), 'utf8');
  const quizCss = fs.readFileSync(path.join(srcRoot, 'onboarding-quiz.css'), 'utf8');

  // 1. Real production components mounted in App Tour & MoraSelect in Quiz Walkthrough
  assert.match(tourSrc, /import\s+\{[^}]*HomeView[^}]*\}\s+from\s+'\.\.\/study-ui\/HomeView'/, 'AppTourDemo must mount real production HomeView');
  assert.match(tourSrc, /import\s+\{[^}]*StudyPathView[^}]*\}\s+from\s+'\.\.\/study-ui\/StudyPathView'/, 'AppTourDemo must mount real production StudyPathView');
  assert.match(tourSrc, /import\s+\{[^}]*MoraModulesPages[^}]*\}\s+from\s+'\.\.\/modules-pages\/MoraModulesPages'/, 'AppTourDemo must mount real production MoraModulesPages');
  assert.match(tourSrc, /import\s+\{[^}]*MixedPracticeStudioModal[^}]*\}\s+from\s+'\.\.\/modules-pages\/MixedPracticeStudioModal'/, 'AppTourDemo must mount real production MixedPracticeStudioModal');
  assert.doesNotMatch(tourSrc, /NextPracticeEmptyCard|DemoStudyPathTrack|DemoPlatformFootprint/, 'AppTourDemo must not retain duplicated mock Home/StudyPath components');
  assert.match(quizSrc, /import\s+\{[^}]*MoraSelect[^}]*\}\s+from\s+'\.\.\/account-preview\/MoraSelect'/, 'QuizWalkthroughDemo must mount real MoraSelect instead of raw <select>');
  assert.doesNotMatch(quizSrc, /<select\b/i, 'QuizWalkthroughDemo must not render a raw OS <select>');

  // 2. Zero easeOutQuint slam, zero SVG <mask>, zero fake percentage loader, zero per-frame offsetHeight reads
  assert.doesNotMatch(tourSrc, /easeOutQuint/, 'AppTourDemo must use canonical easeOutMora instead of easeOutQuint');
  assert.doesNotMatch(quizSrc, /easeOutQuint/, 'QuizWalkthroughDemo must use canonical easeOutMora instead of easeOutQuint');
  assert.match(sharedSrc, /export function easeOutMora\(/, 'demoShared must export canonical easeOutMora cubic-bezier(0.22, 1, 0.36, 1)');
  assert.match(sharedSrc, /export function roundedRectCutoutPath\(/, 'demoShared must build integer-snapped evenodd cutout path instead of SVG <mask>');
  assert.doesNotMatch(tourSrc, /<mask\b/, 'AppTourDemo spotlight must not allocate a full-viewport SVG <mask>');
  assert.doesNotMatch(tourSrc, /\.offsetHeight/, 'AppTourDemo paint() must not read offsetHeight on every rAF frame');
  assert.doesNotMatch(quizSrc, /\.offsetHeight/, 'QuizWalkthroughDemo paint() must not read offsetHeight on every rAF frame');
  assert.doesNotMatch(quizSrc, /setLoadPct|loadPct/, 'QuizWalkthroughDemo must not render the hardcoded fake percentage loader');

  // 3. Crisp Windows ClearType text & compositor-only motion hygiene
  assert.doesNotMatch(tourSrc, /will-change-transform/, 'AppTourDemo must not leave permanent will-change-transform on reading cards');
  assert.doesNotMatch(quizSrc, /will-change-transform/, 'QuizWalkthroughDemo must not leave permanent will-change-transform on reading cards');
  assert.doesNotMatch(tourSrc, /fontFamily:\s*\n?\s*'"Inter",/, 'AppTourDemo portaled overlay must prioritize bundled Mora Inter font');
  assert.doesNotMatch(quizSrc, /fontFamily:\s*\n?\s*'"Inter",/, 'QuizWalkthroughDemo portaled overlay must prioritize bundled Mora Inter font');
  assert.doesNotMatch(tourSrc, /\btransition-all\b/, 'AppTourDemo must not use transition-all');
  assert.doesNotMatch(quizSrc, /\btransition-all\b/, 'QuizWalkthroughDemo must not use transition-all');
  assert.doesNotMatch(sharedSrc, /cubic-bezier\(0\.4,\s*0,\s*1,\s*1\)/, 'demoShared must not use ease-in exits');
  assert.doesNotMatch(sharedSrc, /moraSvgHalo|moraDashFlow|gdArcFlow|moraAddPulse/, 'demoShared must not retain stroke-width/stroke-dashoffset/box-shadow infinite paint loops');
  assert.match(sharedSrc, /@media\s*\(prefers-reduced-motion:\s*reduce\)/, 'demoShared must include prefers-reduced-motion guards');
  assert.match(quizSrc, /submitted\s*\?\s*'[^']*transition-none/, 'QuizWalkthroughDemo Practice Check verdicts must reveal simultaneously on one frame');

  // 4. Mobile-native touch, canonical Tailwind @theme easing, and gentle reduced-motion baseline on onboarding Shadow DOM sheets
  for (const [label, css] of [['onboarding-tour.css', tourCss], ['onboarding-quiz.css', quizCss]]) {
    assert.match(css, /touch-action:\s*manipulation/, `${label} must set touch-action: manipulation`);
    assert.match(css, /-webkit-tap-highlight-color:\s*transparent/, `${label} must suppress native tap flash`);
    assert.match(css, /--ease-out:\s*cubic-bezier\(0\.22,\s*1,\s*0\.36,\s*1\)/, `${label} must override Tailwind --ease-out with Mora's canonical curve`);
    assert.doesNotMatch(css, /animation-duration:\s*0\.01ms/, `${label} must keep gentler reduced-motion opacity fades instead of nuclear 0.01ms zeroing`);
  }
});
