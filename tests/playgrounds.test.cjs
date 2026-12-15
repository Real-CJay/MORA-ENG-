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

    // Phase P1: Load real mechanics.min.js and math.min.js bundles and verify reveal policy + benchmark math
    const realLoader = async src => {
      const cleanRel = src.split('?')[0].replace(/^\/+/, '');
      const code = fs.readFileSync(path.join(root, cleanRel), 'utf8');
      vm.runInContext(code, dom.getInternalVMContext(), { filename: cleanRel });
    };
    assert.equal(await window.MoraPlaygrounds.load('beam-sfd-bmd', { assetVersion: '232', loadScript: realLoader }), true);
    assert.equal(await window.MoraPlaygrounds.load('calculus-explorer', { assetVersion: '232', loadScript: realLoader }), true);

    for (const kind of ['beam-sfd-bmd', 'truss-2d', 'calculus-explorer', 'matrix-plane', 'complex-lab']) {
      assert.equal(window.MoraPlaygrounds.has(kind), true, `Expected loaded P1 playground ${kind}`);
    }

    const p1Rendered = renderer.renderQuestion(host, {
      id: 'q_p1_all',
      type: 'numeric',
      unit: 1,
      body: [
        { type: 'playground', kind: 'beam-sfd-bmd', config: { length: 8, supports: [0, 8], loads: [{ type: 'point', x: 4, P: 20 }] } },
        { type: 'playground', kind: 'truss-2d', config: { nodes: [{ id: 'A', x: 0, y: 0, support: 'pin' }, { id: 'B', x: 4, y: 0, support: 'roller-y' }, { id: 'C', x: 2, y: 2 }], members: [[0, 1], [0, 2], [1, 2]], loads: [{ node: 'C', fx: 0, fy: -20 }] } },
        { type: 'playground', kind: 'calculus-explorer', config: { mode: 'derivative', fn: 'x^2', x0: 2 } },
        { type: 'playground', kind: 'matrix-plane', config: { matrix: [[2, 1], [0, 3]], vector: [1, 1] } },
        { type: 'playground', kind: 'complex-lab', config: { mode: 'roots', z1: [4, 0], n: 2 } }
      ],
      explanation: [
        { type: 'playground', kind: 'beam-sfd-bmd', config: { length: 8, supports: [0, 8], cursorX: 4, loads: [{ type: 'point', x: 4, P: 20 }] } },
        { type: 'playground', kind: 'beam-sfd-bmd', config: { length: 4, supportType: 'cantilever-left', cursorX: 0, loads: [{ type: 'udl', x1: 0, x2: 4, w: 6 }] } },
        { type: 'playground', kind: 'truss-2d', config: { nodes: [{ id: 'A', x: 0, y: 0, support: 'pin' }, { id: 'B', x: 4, y: 0, support: 'roller-y' }, { id: 'C', x: 2, y: 2 }], members: [[0, 1], [0, 2], [1, 2]], loads: [{ node: 'C', fx: 0, fy: -20 }] } },
        { type: 'playground', kind: 'calculus-explorer', config: { mode: 'derivative', fn: 'x^2', x0: 2, h: 1 } },
        { type: 'playground', kind: 'matrix-plane', config: { matrix: [[2, 1], [0, 3]], vector: [1, 1] } },
        { type: 'playground', kind: 'complex-lab', config: { mode: 'roots', z1: [3, 4], n: 2 } }
      ],
      answer: { mode: 'numeric', value: 40, tolerance: 0 }
    });

    await new Promise(resolve => setTimeout(resolve, 80));

    // Setup-only prompt guards (no solutions/SFD/BMD/eigenvalues leaked in body)
    for (const kind of ['beam-sfd-bmd', 'truss-2d', 'calculus-explorer', 'matrix-plane', 'complex-lab']) {
      const promptEl = host.querySelector(`.mq-question-body [data-playground-kind="${kind}"] .mora-playground-card`);
      assert.ok(promptEl, `Prompt card should mount for ${kind}`);
      assert.equal(promptEl.getAttribute('data-reveal'), 'setup-only');
    }
    const promptBeam = host.querySelector('.mq-question-body [data-playground-kind="beam-sfd-bmd"]');
    assert.doesNotMatch(promptBeam.textContent, /Shear Force|Bending Moment|kN·m/);
    const promptTruss = host.querySelector('.mq-question-body [data-playground-kind="truss-2d"]');
    assert.doesNotMatch(promptTruss.textContent, /Tension|Compression|Reaction/);

    // Explanation explore benchmarks
    const expBeams = host.querySelectorAll('.mq-explanation [data-playground-kind="beam-sfd-bmd"]');
    assert.equal(expBeams.length, 2);
    assert.match(expBeams[0].textContent, /40 kN·m/); // SS central point load P=20, L=8 -> Mmax=40
    assert.match(expBeams[0].textContent, /RA = 10 kN/);
    assert.match(expBeams[1].textContent, /R = 24 kN · Mwall = 48 kN·m/); // Cantilever UDL w=6, L=4

    const expTruss = host.querySelector('.mq-explanation [data-playground-kind="truss-2d"]');
    assert.match(expTruss.textContent, /10 kN/); // Symmetric vertical reactions 10 kN
    assert.match(expTruss.textContent, /Tension|Compression/);

    const expCalc = host.querySelector('.mq-explanation [data-playground-kind="calculus-explorer"]');
    assert.match(expCalc.textContent, /Exact f'\(x₀\)4/); // d/dx(x^2) at x=2 is 4

    const expMat = host.querySelector('.mq-explanation [data-playground-kind="matrix-plane"]');
    assert.match(expMat.textContent, /det\(A\)6/);
    assert.match(expMat.textContent, /\(3, 3\)/); // [[2,1],[0,3]] * [1,1] = (3,3)

    const expComplex = host.querySelector('.mq-explanation [data-playground-kind="complex-lab"]');
    assert.match(expComplex.textContent, /\|z₁\|5/); // |3 + 4i| = 5

    p1Rendered.dispose();

    // Phase P1.5 benchmarks: Darboux n=100, epsilon-delta breach, Series convergence, Truss cut check, 4x4 RREF + Rank, Complex subtract/snap
    const p15Rendered = renderer.renderQuestion(host, {
      id: 'q_p15_all',
      type: 'numeric',
      unit: 1,
      body: [
        {
          type: 'playground',
          kind: 'matrix-plane',
          config: {
            matrix: [
              [1, 2, -1, 0],
              [2, 4, 1, 3],
              [-1, -2, 4, 3],
              [3, 6, 0, 3]
            ],
            view: 'rref'
          }
        }
      ],
      explanation: [
        { type: 'playground', kind: 'calculus-explorer', config: { mode: 'darboux', fn: 'x^2', domain: [0, 3], a: 0, b: 3, n: 100, sample: 'both' } },
        { type: 'playground', kind: 'calculus-explorer', config: { mode: 'limit', fn: 'x^2', domain: [0, 3], x0: 1.5, epsilon: 0.4, delta: 0.8 } },
        { type: 'playground', kind: 'calculus-explorer', config: { mode: 'series', seriesType: 'p-series', seriesParam: 1.5, seriesN: 40 } },
        { type: 'playground', kind: 'calculus-explorer', config: { mode: 'series', seriesType: 'alternating-p', seriesParam: 0.5, seriesN: 30 } },
        {
          type: 'playground',
          kind: 'truss-2d',
          config: {
            nodes: [
              { id: 'A', x: 0, y: 0, support: 'pin' },
              { id: 'B', x: 4, y: 0 },
              { id: 'C', x: 8, y: 0, support: 'roller-y' },
              { id: 'D', x: 2, y: 3 },
              { id: 'E', x: 6, y: 3 }
            ],
            members: [[0, 1], [1, 2], [0, 3], [1, 3], [1, 4], [2, 4], [3, 4]],
            loads: [{ node: 'D', fx: 0, fy: -20 }, { node: 'E', fx: 0, fy: -30 }],
            sectionCut: { x1: 4.9, y1: -0.6, x2: 4.9, y2: 3.6 }
          }
        },
        {
          type: 'playground',
          kind: 'matrix-plane',
          config: {
            matrix: [
              [1, 2, -1, 0],
              [2, 4, 1, 3],
              [-1, -2, 4, 3],
              [3, 6, 0, 3]
            ],
            rhs: [3, 9, 6, 9],
            view: 'rref'
          }
        },
        {
          type: 'playground',
          kind: 'matrix-plane',
          config: {
            matrix: [
              [1, 0, 0],
              [0, 2, 0],
              [0, 0, 3]
            ],
            view: 'visual'
          }
        },
        {
          type: 'playground',
          kind: 'complex-lab',
          config: { mode: 'polar', z1: [3, 4], z2: [1, 1], operation: 'subtract', snapTargets: [[3, 4]] }
        }
      ],
      answer: { mode: 'numeric', value: 2, tolerance: 0 }
    });

    await new Promise(resolve => setTimeout(resolve, 90));

    // 4x4 matrix in body must stay setup-only without leaking Rank
    const bodyMat4 = host.querySelector('.mq-question-body [data-playground-kind="matrix-plane"]');
    assert.doesNotMatch(bodyMat4.textContent, /Rank\(A\)|RREF/);

    const expCalcs = host.querySelectorAll('.mq-explanation [data-playground-kind="calculus-explorer"]');
    assert.equal(expCalcs.length, 4);
    assert.match(expCalcs[0].textContent, /Lower L\(f,P\)/);
    assert.match(expCalcs[0].textContent, /Upper U\(f,P\)/);
    assert.match(expCalcs[1].textContent, /Escapes ε-box/);
    assert.match(expCalcs[2].textContent, /Convergent:/);
    assert.match(expCalcs[3].textContent, /Conditionally Convergent:/);

    const expTrussCut = host.querySelector('.mq-explanation [data-playground-kind="truss-2d"]');
    assert.match(expTrussCut.textContent, /Valid cut \(3 unknowns\)/);
    // Slide section cut onto joint B (x = 4) -> invalid cut through joint B
    const cutSlider = expTrussCut.querySelector('input[aria-label="Section cut X"]');
    assert.ok(cutSlider, 'Section cut X slider should render in explore mode');
    const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
    nativeSetter.call(cutSlider, '4');
    cutSlider.dispatchEvent(new window.Event('input', { bubbles: true }));
    await new Promise(resolve => setTimeout(resolve, 25));
    assert.match(expTrussCut.textContent, /Cut passes through joint B/);

    const expMats = host.querySelectorAll('.mq-explanation [data-playground-kind="matrix-plane"]');
    assert.equal(expMats.length, 2);
    // 4x4 rank-2/3 matrix: columns 2=2*c1, c4=c1+c3 => Rank = 2
    assert.match(expMats[0].textContent, /Rank\(A\)2/);
    assert.match(expMats[0].textContent, /Step 1 \//);
    const nextStepBtn = [...expMats[0].querySelectorAll('button')].find(b => b.textContent === 'Next →');
    assert.ok(nextStepBtn);
    nextStepBtn.click();
    await new Promise(resolve => setTimeout(resolve, 20));
    assert.match(expMats[0].textContent, /Step 2 \//);

    // 3x3 cube shows det = 6 and Volume scale 6x
    assert.match(expMats[1].textContent, /det\(A₃\)6/);

    const expComplexSub = host.querySelector('.mq-explanation [data-playground-kind="complex-lab"]');
    assert.match(expComplexSub.textContent, /Result w2 \+ 3i/); // (3+4i) - (1+i) = 2 + 3i

    p15Rendered.dispose();

    // Phase P2: Load materials.min.js, fluids.min.js, electrical.min.js, cs.min.js and verify reveal policy + all 11 engines
    assert.equal(await window.MoraPlaygrounds.load('crystal-lattice-3d', { assetVersion: '232', loadScript: realLoader }), true);
    assert.equal(await window.MoraPlaygrounds.load('metacentric-stability', { assetVersion: '232', loadScript: realLoader }), true);
    assert.equal(await window.MoraPlaygrounds.load('ac-phasor-scope', { assetVersion: '232', loadScript: realLoader }), true);
    assert.equal(await window.MoraPlaygrounds.load('cs-execution-lab', { assetVersion: '232', loadScript: realLoader }), true);

    const p2Kinds = [
      'crystal-lattice-3d',
      'tensile-curve',
      'metacentric-stability',
      'siphon-bernoulli',
      'fluid-free-surface',
      'pump-system-curve',
      'ac-phasor-scope',
      'three-phase-compass',
      'waveform-rms',
      'cs-execution-lab',
      'circular-buffer-ring'
    ];
    for (const kind of p2Kinds) {
      assert.equal(window.MoraPlaygrounds.has(kind), true, `Expected loaded P2 playground ${kind}`);
    }

    const p2Rendered = renderer.renderQuestion(host, {
      id: 'q_p2_all',
      type: 'numeric',
      unit: 1,
      body: [
        { type: 'playground', kind: 'crystal-lattice-3d', config: { lattice: 'FCC', miller: [1, 1, 1] } },
        { type: 'playground', kind: 'tensile-curve', config: { material: 'mild-steel' } },
        { type: 'playground', kind: 'metacentric-stability', config: { planform: 'rectangular', breadth: 6, draft: 2, kg: 2.1 } },
        { type: 'playground', kind: 'siphon-bernoulli', config: { z1: 6, zCrest: 16.5, z2: 0 } },
        { type: 'playground', kind: 'ac-phasor-scope', config: { topology: 'series', vRms: 100, freq: 50, R: 30, L: 127.32, C: 0 } },
        { type: 'playground', kind: 'waveform-rms', config: { wave: 'pulse', amplitude: 10, duty: 0.25, loadR: 10 } },
        { type: 'playground', kind: 'cs-execution-lab', config: { preset: 'factorial-stack', n: 4 } }
      ],
      explanation: [
        { type: 'playground', kind: 'crystal-lattice-3d', config: { lattice: 'FCC', miller: [1, 1, 1], fullSizeAtoms: false } },
        { type: 'playground', kind: 'crystal-lattice-3d', config: { lattice: 'HCP', miller: [0, 0, 1], fullSizeAtoms: true } },
        { type: 'playground', kind: 'tensile-curve', config: { material: 'mild-steel' } },
        { type: 'playground', kind: 'metacentric-stability', config: { planform: 'rectangular', breadth: 6, length: 12, height: 4, draft: 2, kg: 2.1 } },
        { type: 'playground', kind: 'metacentric-stability', config: { planform: 'elliptical', breadth: 6, length: 12, height: 4, draft: 2, kg: 2.1 } },
        { type: 'playground', kind: 'siphon-bernoulli', config: { z1: 6, zCrest: 16.5, z2: 0 } },
        { type: 'playground', kind: 'fluid-free-surface', config: { mode: 'linear', width: 2, height: 1.5, depth: 0.9, ax: 9.81, az: 0 } },
        { type: 'playground', kind: 'pump-system-curve', config: { shutoffHead: 40, pumpCoeff: 0.04, staticHead: 12, frictionCoeff: 0.03, arrangement: 'single' } },
        { type: 'playground', kind: 'ac-phasor-scope', config: { topology: 'series', vRms: 100, freq: 50, R: 30, L: 127.32395, C: 0 } },
        { type: 'playground', kind: 'three-phase-compass', config: { connection: 'star', sequence: 'ABC', vPhase: 230, zMag: 23, zAngleDeg: 30, unbalanceB: 1.5 } },
        { type: 'playground', kind: 'three-phase-compass', config: { connection: 'delta', sequence: 'ABC', vPhase: 400, zMag: 40, zAngleDeg: 25, unbalanceB: 1.0 } },
        { type: 'playground', kind: 'waveform-rms', config: { wave: 'pulse', amplitude: 10, dcOffset: 0, duty: 0.25, loadR: 10 } },
        { type: 'playground', kind: 'cs-execution-lab', config: { preset: 'factorial-stack', n: 4 } },
        { type: 'playground', kind: 'circular-buffer-ring', config: { capacity: 4, initialItems: ['A', 'B', 'C'], head: 0, policy: 'drop-on-full' } }
      ],
      answer: { mode: 'numeric', value: 24, tolerance: 0 }
    });

    await new Promise(resolve => setTimeout(resolve, 100));

    // Setup-only prompt guards (no solutions leaked in body)
    assert.doesNotMatch(host.querySelector('.mq-question-body [data-playground-kind="crystal-lattice-3d"]').textContent, /APF|Planar Density|0\.740/);
    assert.doesNotMatch(host.querySelector('.mq-question-body [data-playground-kind="tensile-curve"]').textContent, /UTS|0\.2% Proof|Resilience/);
    assert.doesNotMatch(host.querySelector('.mq-question-body [data-playground-kind="metacentric-stability"]').textContent, /BM = I\/V|Stable equilibrium/);
    assert.doesNotMatch(host.querySelector('.mq-question-body [data-playground-kind="siphon-bernoulli"]').textContent, /Cavitation at crest|No cavitation|Flow rate Q/);
    assert.doesNotMatch(host.querySelector('.mq-question-body [data-playground-kind="ac-phasor-scope"]').textContent, /Impedance \|Z\||Current I_rms/);
    assert.doesNotMatch(host.querySelector('.mq-question-body [data-playground-kind="waveform-rms"]').textContent, /RMS V_rms|Avg Power/);
    assert.doesNotMatch(host.querySelector('.mq-question-body [data-playground-kind="cs-execution-lab"]').textContent, /Final Output|24/);

    // Explanation explore benchmarks for all 11 P2 engines (+ P2.5 HCP, Pump Compare, Star vs Delta)
    const expCrystals = host.querySelectorAll('.mq-explanation [data-playground-kind="crystal-lattice-3d"]');
    assert.equal(expCrystals.length, 2);
    const expCrystal = expCrystals[0];
    assert.match(expCrystal.textContent, /APF0\.740/);
    assert.match(expCrystal.textContent, /0\.289 \/ R²/);
    assert.match(expCrystal.textContent, /Close-packed structure/);
    const fullSizeToggle = [...expCrystal.querySelectorAll('button')].find(b => b.textContent === 'Full-size touching atoms');
    assert.ok(fullSizeToggle);
    assert.equal(fullSizeToggle.getAttribute('aria-pressed'), 'false');
    fullSizeToggle.click();
    await new Promise(resolve => setTimeout(resolve, 20));
    assert.equal(fullSizeToggle.getAttribute('aria-pressed'), 'true');
    const nbToggle = [...expCrystal.querySelectorAll('button')].find(b => b.textContent === 'Highlight touching neighbors');
    assert.ok(nbToggle);
    nbToggle.click();
    await new Promise(resolve => setTimeout(resolve, 20));
    assert.equal(nbToggle.getAttribute('aria-pressed'), 'true');

    const expHcp = expCrystals[1];
    assert.ok(expHcp.querySelector('clipPath'), 'HCP full-size unit cell should render clipPath');
    assert.doesNotMatch(expHcp.textContent, /Plane does not intersect unit cell/);
    assert.match(expHcp.textContent, /APF0\.740/);
    assert.match(expHcp.textContent, /0\.289 \/ R²/);

    const expTensile = host.querySelector('.mq-explanation [data-playground-kind="tensile-curve"]');
    assert.match(expTensile.textContent, /200 GPa/);
    assert.match(expTensile.textContent, /420 MPa/);

    const expMeta = host.querySelectorAll('.mq-explanation [data-playground-kind="metacentric-stability"]');
    assert.equal(expMeta.length, 2);
    assert.match(expMeta[0].textContent, /BM = I\/V1\.5 m/);
    assert.match(expMeta[0].textContent, /Stable equilibrium/);
    assert.match(expMeta[1].textContent, /BM = I\/V1\.125 m/);

    const expSiphon = host.querySelector('.mq-explanation [data-playground-kind="siphon-bernoulli"]');
    assert.match(expSiphon.textContent, /Cavitation at crest!/);

    const expFree = host.querySelector('.mq-explanation [data-playground-kind="fluid-free-surface"]');
    assert.match(expFree.textContent, /Surface Angle θ45°/);

    const expPump = host.querySelector('.mq-explanation [data-playground-kind="pump-system-curve"]');
    assert.match(expPump.textContent, /Duty Flow Q\*20 L\/s/);
    assert.match(expPump.textContent, /Duty Head H\*24 m/);
    assert.match(expPump.textContent, /Compare vs Single/);

    const expAc = host.querySelector('.mq-explanation [data-playground-kind="ac-phasor-scope"]');
    assert.match(expAc.textContent, /Impedance \|Z\|50 Ω/);
    assert.match(expAc.textContent, /Current I_rms2 A/);

    const exp3ps = host.querySelectorAll('.mq-explanation [data-playground-kind="three-phase-compass"]');
    assert.equal(exp3ps.length, 2);
    assert.match(exp3ps[0].textContent, /Star \(Y\) Circuit/);
    assert.match(exp3ps[0].textContent, /Line Voltage V_L398\.37 V/);
    assert.doesNotMatch(exp3ps[0].textContent, /Neutral I_N0 A/);
    assert.match(exp3ps[1].textContent, /Delta \(Δ\) Circuit/);
    assert.match(exp3ps[1].textContent, /No neutral wire/);

    const expWave = host.querySelector('.mq-explanation [data-playground-kind="waveform-rms"]');
    assert.match(expWave.textContent, /Average V_avg2\.5 V/);
    assert.match(expWave.textContent, /RMS V_rms5 V/);
    assert.match(expWave.textContent, /Avg Power P_avg2\.5 W/);

    const expCs = host.querySelector('.mq-explanation [data-playground-kind="cs-execution-lab"]');
    assert.match(expCs.textContent, /Final Output24/);

    const expRing = host.querySelector('.mq-explanation [data-playground-kind="circular-buffer-ring"]');
    const enqBtn = [...expRing.querySelectorAll('button')].find(b => b.textContent === '+ Enqueue');
    assert.ok(enqBtn);
    enqBtn.click();
    await new Promise(resolve => setTimeout(resolve, 20));
    assert.match(expRing.textContent, /\(3 \+ 1\) % 4 = 0 \(wrapped!\)/);

    p2Rendered.dispose();
  } finally {
    delete globalThis.window;
    delete globalThis.document;
    delete globalThis.Node;
    delete globalThis.MutationObserver;
    dom.window.close();
  }
});

test('live playground gate silently omits playground blocks without loading bundles when disabled', async () => {
  const dom = new JSDOM('<!doctype html><html><body><div id="host"></div></body></html>', {
    url: 'http://127.0.0.1:4173/'
  });
  const { window } = dom;
  globalThis.window = window;
  globalThis.document = window.document;
  globalThis.Node = window.Node;
  globalThis.MutationObserver = window.MutationObserver;

  try {
    const renderer = await import(pathToFileURL(path.join(root, 'js/question_renderer.js')).href);
    const host = window.document.getElementById('host');
    const sampleQuestion = {
      id: 'q_pg_gated',
      type: 'numeric',
      unit: 1,
      body: [
        { type: 'text', value: 'Compute the synthetic value.' },
        { type: 'playground', kind: 'quadratic', config: { constant: 4 }, caption: 'Hidden body visual' }
      ],
      explanation: [
        { type: 'text', value: 'Synthetic explanation text.' },
        { type: 'playground', kind: 'quadratic', config: { constant: 4 }, caption: 'Hidden explanation visual' }
      ],
      answer: { mode: 'numeric', value: 2, tolerance: 0 }
    };

    // 1. Explicit disablePlaygrounds option
    const api1 = renderer.renderQuestion(host, sampleQuestion, {}, { disablePlaygrounds: true });
    api1.showExplanation();
    assert.equal(host.querySelectorAll('.mq-playground-block').length, 0);
    assert.equal(window.document.querySelectorAll('script[src*="playgrounds"]').length, 0);
    assert.match(host.textContent, /Compute the synthetic value\./);
    assert.match(host.textContent, /Synthetic explanation text\./);
    api1.dispose();

    // 2. Global window.MORA_PLAYGROUNDS_ENABLED === false gate
    window.MORA_PLAYGROUNDS_ENABLED = false;
    const api2 = renderer.renderQuestion(host, sampleQuestion, {}, {});
    api2.showExplanation();
    assert.equal(host.querySelectorAll('.mq-playground-block').length, 0);
    assert.equal(window.document.querySelectorAll('script[src*="playgrounds"]').length, 0);
    api2.dispose();

    // 3. Service worker precache does not include playground bundles during v1 launch
    const sw = fs.readFileSync(path.join(root, 'service-worker.js'), 'utf8');
    assert.doesNotMatch(sw, /versionedAppAsset\('\/vendor\/react-question\/playgrounds/);
  } finally {
    delete globalThis.window;
    delete globalThis.document;
    delete globalThis.Node;
    delete globalThis.MutationObserver;
    dom.window.close();
  }
});
