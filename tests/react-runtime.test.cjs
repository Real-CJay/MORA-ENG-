const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { JSDOM } = require('jsdom');

const root = path.resolve(__dirname, '..');
const bundleDir = path.join(root, 'vendor/react-question');

test('shared React runtime deduplicates React across live bundles', () => {
  const files = ['react-runtime.min.js', 'account.min.js', 'modules.min.js', 'question-help.min.js'];
  const sizes = Object.fromEntries(files.map(name => {
    const filePath = path.join(bundleDir, name);
    assert.ok(fs.existsSync(filePath), `${name} must exist`);
    return [name, fs.statSync(filePath).size];
  }));
  assert.ok(sizes['modules.min.js'] < 25000, `modules.min.js unexpectedly large (${sizes['modules.min.js']} bytes)`);
  assert.ok(sizes['question-help.min.js'] < 25000, `question-help.min.js unexpectedly large (${sizes['question-help.min.js']} bytes)`);
  const total = Object.values(sizes).reduce((sum, n) => sum + n, 0);
  assert.ok(total < 500000, `combined React bundle size ${total} bytes exceeds 500 KB budget`);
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
    for (const file of ['react-runtime.min.js', 'account.min.js', 'modules.min.js', 'question-help.min.js']) {
      const code = fs.readFileSync(path.join(bundleDir, file), 'utf8');
      vm.runInContext(code, dom.getInternalVMContext(), { filename: file });
    }

    assert.ok(window.MoraReactRuntime, 'MoraReactRuntime missing');
    assert.ok(Object.isFrozen(window.MoraReactRuntime), 'MoraReactRuntime should be frozen');
    assert.ok(window.MoraReactRuntime.React?.createElement, 'React export missing');
    assert.ok(window.MoraReactRuntime.ReactDOMClient?.createRoot, 'ReactDOMClient.createRoot missing');
    assert.ok(window.MoraReactRuntime.ReactJSXRuntime?.jsx, 'ReactJSXRuntime.jsx missing');

    // Verify account bundle (SignIn + WelcomeGuide)
    const authHost = window.document.createElement('div');
    window.document.body.append(authHost);
    window.MoraAccount.mountSignIn(authHost, { onClose() {} });
    await new Promise(resolve => setTimeout(resolve, 25));
    assert.ok(authHost.shadowRoot?.querySelector('dialog'), 'mountSignIn did not render dialog inside shadow root');
    window.MoraAccount.unmount(authHost);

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
    const welcomeDialog = welcomeHost.shadowRoot?.querySelector('dialog');
    assert.ok(welcomeDialog, 'mountWelcomeGuide did not render dialog inside shadow root');
    assert.match(welcomeDialog.textContent, /1 of 3/i);
    assert.match(welcomeDialog.textContent, /Welcome to Mora, C Jay/);
    const findBtn = label => [...welcomeDialog.querySelectorAll('button')].find(b => b.textContent.trim() === label);
    findBtn('Next').click();
    await new Promise(resolve => setTimeout(resolve, 15));
    assert.match(welcomeDialog.textContent, /2 of 3/i);
    findBtn('Next').click();
    await new Promise(resolve => setTimeout(resolve, 15));
    assert.match(welcomeDialog.textContent, /3 of 3/i);
    findBtn('Start learning').click();
    assert.equal(finished, 1);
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
  } finally {
    window.close();
  }
});
