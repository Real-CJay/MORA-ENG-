const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { pathToFileURL } = require('node:url');
const { JSDOM } = require('jsdom');

const root = path.resolve(__dirname, '..');
const schema = require('../js/content_schema.js');

function validPack(body) {
  return {
    schemaVersion: 2,
    subject: 'synthetic_math',
    bucket: 'pastUnit',
    questions: [
      {
        id: 'synth_pg_q1',
        type: 'numeric',
        unit: 1,
        body,
        answer: { mode: 'numeric', value: 2, tolerance: 0 },
        explanation: [{ type: 'text', value: 'Synthetic check' }],
        source: { pdf: 'synthetic', page: 1, qno: 1, order: 1 },
        status: 'draft'
      }
    ]
  };
}

test('MoraContentSchema validates playground blocks and rejects malformed fields', () => {
  assert.doesNotThrow(() =>
    schema.validate(validPack([{ type: 'playground', kind: 'quadratic', config: { constant: 4, reveal: 'explore' }, caption: 'Curve preview' }]))
  );
  assert.doesNotThrow(() =>
    schema.validate(validPack([{ type: 'playground', kind: 'quadratic', config: { reveal: 'setup-only' } }]))
  );
  assert.throws(() => schema.validate(validPack([{ type: 'playground', kind: 'quadratic', config: { reveal: 'invalid-mode' } }])), /INVALID_PLAYGROUND_BLOCK/);
  assert.throws(() => schema.validate(validPack([{ type: 'playground', kind: '__proto__' }])), /INVALID_PLAYGROUND_BLOCK/);
  assert.throws(() => schema.validate(validPack([{ type: 'playground', kind: 'quadratic', extra: true }])), /INVALID_PLAYGROUND_BLOCK/);
  assert.throws(() => schema.validate(validPack([{ type: 'playground', kind: 'quadratic', config: 'bad' }])), /INVALID_PLAYGROUND_BLOCK/);
});

test('playgrounds bundle executes against shared MoraReactRuntime and integrates with question_renderer.js', async () => {
  const dom = new JSDOM('<!doctype html><html><body><div id="host"></div></body></html>', {
    url: 'http://127.0.0.1:4173/',
    runScripts: 'outside-only'
  });
  const { window } = dom;
  globalThis.window = window;
  globalThis.document = window.document;
  globalThis.Node = window.Node;
  globalThis.MutationObserver = window.MutationObserver;

  try {
    for (const file of ['react-runtime.min.js', 'playgrounds.min.js']) {
      const code = fs.readFileSync(path.join(root, 'vendor/react-question', file), 'utf8');
      vm.runInContext(code, dom.getInternalVMContext(), { filename: file });
    }

    assert.ok(window.MoraPlaygrounds, 'MoraPlaygrounds must be attached to window');
    assert.ok(Object.isFrozen(window.MoraPlaygrounds), 'MoraPlaygrounds should be frozen');
    assert.ok(window.MoraPlaygroundsShell && Object.isFrozen(window.MoraPlaygroundsShell), 'MoraPlaygroundsShell should be frozen');
    for (const method of ['mount', 'has', 'knows', 'load', 'register', 'list', 'catalog', 'resolveReveal']) {
      assert.equal(typeof window.MoraPlaygrounds[method], 'function', `Expected MoraPlaygrounds.${method}`);
    }
    for (const kind of ['quadratic', 'epsilon-delta', 'riemann-sum', 'flowchart-trace', 'register-addition', 'complex-plane']) {
      assert.equal(window.MoraPlaygrounds.has(kind), true, `Expected built-in playground ${kind}`);
      assert.equal(await window.MoraPlaygrounds.load(kind), true, `Built-in ${kind} should load immediately`);
    }
    assert.equal(window.MoraPlaygrounds.has('nonexistent_kind'), false);
    assert.equal(await window.MoraPlaygrounds.load('nonexistent_kind'), false);
    assert.equal(window.MoraPlaygrounds.knows('beam-sfd-bmd'), true);

    const loadedSrcs = [];
    await assert.doesNotReject(() =>
      window.MoraPlaygrounds.load('beam-sfd-bmd', {
        assetVersion: '999',
        loadScript: async src => { loadedSrcs.push(src); }
      })
    );
    assert.deepEqual(loadedSrcs, ['/vendor/react-question/playgrounds/mechanics.min.js?v=999']);

    const catalog = window.MoraPlaygrounds.catalog();
    assert.ok(catalog.some(entry => entry.kind === 'crystal-lattice-3d' && entry.domain === 'materials' && entry.loaded === false));

    const solverHost = window.document.createElement('div');
    window.document.body.appendChild(solverHost);
    const React = window.MoraReactRuntime.React;
    window.MoraPlaygrounds.register({
      kind: 'synthetic-solver-test',
      title: 'Synthetic Solver',
      domain: 'core',
      defaultReveal: { prompt: 'setup-only', explanation: 'explore' },
      validate: raw => ({ val: Number(raw?.val ?? 1) }),
      Component: ({ reveal, val }) => React.createElement('div', { 'data-widget-reveal': reveal }, `val=${val}`)
    });

    const renderer = await import(pathToFileURL(path.join(root, 'js/question_renderer.js')).href);
    const host = window.document.getElementById('host');
    const rendered = renderer.renderQuestion(host, {
      id: 'q_pg_1',
      type: 'numeric',
      unit: 1,
      body: [
        { type: 'text', value: 'Explore the quadratic curve.' },
        { type: 'playground', kind: 'quadratic', config: { constant: 4 }, caption: 'Quadratic widget' },
        { type: 'playground', kind: 'synthetic-solver-test', config: { val: 2 } },
        { type: 'playground', kind: 'synthetic-solver-test', config: { val: 3, reveal: 'explore' } },
        { type: 'playground', kind: 'unknown_kind_xyz' }
      ],
      explanation: [
        { type: 'playground', kind: 'synthetic-solver-test', config: { val: 5 } }
      ],
      answer: { mode: 'numeric', value: 2, tolerance: 0 }
    });

    await new Promise(resolve => setTimeout(resolve, 60));

    const mountedCard = host.querySelector('[data-playground-kind="quadratic"] .mora-playground-card');
    assert.ok(mountedCard, 'Registered playground should mount interactively');
    assert.ok(mountedCard.querySelector('svg.question-plot'), 'Quadratic playground should render interactive SVG');
    assert.equal(host.querySelector('[data-playground-kind="quadratic"] .mq-playground-caption')?.textContent, 'Quadratic widget');

    const promptSolverNodes = host.querySelectorAll('.mq-question-body [data-playground-kind="synthetic-solver-test"] .mora-playground-card');
    assert.equal(promptSolverNodes.length, 2);
    assert.equal(promptSolverNodes[0].getAttribute('data-reveal'), 'setup-only');
    assert.equal(promptSolverNodes[1].getAttribute('data-reveal'), 'explore');

    const explanationSolverNode = host.querySelector('.mq-explanation [data-playground-kind="synthetic-solver-test"] .mora-playground-card');
    assert.ok(explanationSolverNode, 'Explanation playground should mount');
    assert.equal(explanationSolverNode.getAttribute('data-reveal'), 'explore');

    const fallbackMsg = host.querySelector('[data-playground-kind="unknown_kind_xyz"] .mq-playground-status')?.textContent;
    assert.match(fallbackMsg || '', /Interactive visual "unknown_kind_xyz" is unavailable/);

    rendered.dispose();
    assert.equal(host.querySelector('[data-playground-kind="quadratic"] .mora-playground-card'), null);
  } finally {
    delete globalThis.window;
    delete globalThis.document;
    delete globalThis.Node;
    delete globalThis.MutationObserver;
    dom.window.close();
  }
});
