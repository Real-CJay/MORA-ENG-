import { StrictMode, useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '../../../../quiz_style.css';
import '../../../../desktop_shell.css';
import '../../../../desktop_ui.css';
import { PlaygroundPills, PlaygroundShellCard } from './PlaygroundShell';
import { getCatalog, getPlayground, registerPlayground, resolveReveal } from './registry';
import { MECHANICS_PLAYGROUNDS } from './domains/mechanics';
import { MATH_PLAYGROUNDS } from './domains/math';
import { MATERIALS_PLAYGROUNDS } from './domains/materials';
import { FLUIDS_PLAYGROUNDS } from './domains/fluids';
import { ELECTRICAL_PLAYGROUNDS } from './domains/electrical';
import { CS_PLAYGROUNDS } from './domains/cs';
import type { PlaygroundPlacement } from './types';

for (const def of [
  ...MECHANICS_PLAYGROUNDS,
  ...MATH_PLAYGROUNDS,
  ...MATERIALS_PLAYGROUNDS,
  ...FLUIDS_PLAYGROUNDS,
  ...ELECTRICAL_PLAYGROUNDS,
  ...CS_PLAYGROUNDS
]) {
  registerPlayground(def);
}

const DEFAULT_CONFIGS: Record<string, Record<string, unknown>> = {
  quadratic: { constant: 4 },
  'epsilon-delta': { center: 1, offset: 1, epsilon: 0.8, delta: 0.6 },
  'riemann-sum': { partitions: 6, sample: 'midpoint' },
  'flowchart-trace': { input: 3 },
  'register-addition': { left: 45, right: 92 },
  'complex-plane': { real: 2, imag: 1.5 },
  'beam-sfd-bmd': {
    length: 8,
    supportType: 'simply-supported',
    supports: [0, 8],
    loads: [
      { type: 'point', x: 3, P: 20 },
      { type: 'udl', x1: 4, x2: 8, w: 6 }
    ]
  },
  'truss-2d': {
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
  },
  'calculus-explorer': { mode: 'darboux', fn: 'x^2', domain: [-0.5, 3.2], a: 0, b: 3, n: 40, sample: 'both' },
  'matrix-plane': {
    matrix: [
      [1, 2, -1, 0],
      [2, 4, 1, 3],
      [-1, -2, 4, 3],
      [3, 6, 0, 3]
    ],
    rhs: [3, 9, 6, 9],
    view: 'rref'
  },
  'complex-lab': { mode: 'polar', z1: [1.5, 1.5], z2: [1, 1], operation: 'multiply', n: 5, mapFn: 'z^2', snapTargets: [[0, 0], [1, 0], [0, 1], [2, 2]] },
  'crystal-lattice-3d': { lattice: 'FCC', miller: [1, 1, 1], fullSizeAtoms: false },
  'tensile-curve': { material: 'mild-steel', showOffset: true, showTrueCurve: false, showAreas: false, showUnload: true },
  'metacentric-stability': { planform: 'rectangular', breadth: 6, length: 12, height: 4, draft: 2, kg: 2.1, heelDeg: 10 },
  'siphon-bernoulli': { z1: 6, zCrest: 9, z2: 1, diameter: 0.1, nozzleDiameter: 0.1, frictionFactor: 0.02 },
  'fluid-free-surface': { mode: 'linear', width: 2, height: 1.5, depth: 0.9, ax: 4.905, az: 0 },
  'pump-system-curve': { shutoffHead: 40, pumpCoeff: 0.04, staticHead: 12, frictionCoeff: 0.03, speedRatio: 1.0, arrangement: 'single' },
  'ac-phasor-scope': { topology: 'series', vRms: 120, freq: 50, R: 40, L: 150, C: 100 },
  'three-phase-compass': { connection: 'star', sequence: 'ABC', vPhase: 230, zMag: 23, zAngleDeg: 30, unbalanceB: 1.0 },
  'waveform-rms': { wave: 'pulse', amplitude: 10, dcOffset: 0, duty: 0.25, periodMs: 10, loadR: 10, showSquared: true },
  'cs-execution-lab': { preset: 'binary-search', array: [3, 7, 11, 15, 19, 24, 31, 42], target: 24 },
  'circular-buffer-ring': { capacity: 6, initialItems: ['A', 'B', 'C'], head: 0, policy: 'drop-on-full', script: ['ENQ:D', 'ENQ:E', 'DEQ', 'ENQ:F', 'ENQ:G'] }
};

const PRESETS: Record<string, { label: string; config: Record<string, unknown> }[]> = {
  'beam-sfd-bmd': [
    { label: 'SS Point + UDL', config: DEFAULT_CONFIGS['beam-sfd-bmd'] },
    { label: 'Cantilever UVL', config: { length: 5, supportType: 'cantilever-left', cursorX: 0, loads: [{ type: 'uvl', x1: 0, x2: 5, w1: 0, w2: 12 }] } },
    { label: 'Overhanging + Moment', config: { length: 10, supports: [2, 8], cursorX: 5, loads: [{ type: 'point', x: 0, P: 10 }, { type: 'moment', x: 5, M: 25 }, { type: 'udl', x1: 2, x2: 10, w: 4 }] } }
  ],
  'truss-2d': [
    { label: 'Warren Bridge (Cuts)', config: DEFAULT_CONFIGS['truss-2d'] },
    { label: 'Simple Triangle', config: { nodes: [{ id: 'A', x: 0, y: 0, support: 'pin' }, { id: 'B', x: 6, y: 0, support: 'roller-y' }, { id: 'C', x: 3, y: 3 }], members: [[0, 1], [0, 2], [1, 2]], loads: [{ node: 'C', fx: 0, fy: -24 }], sectionCut: { x1: 1.5, y1: -0.5, x2: 1.5, y2: 3.5 } } }
  ],
  'calculus-explorer': [
    { label: 'Darboux n=40', config: DEFAULT_CONFIGS['calculus-explorer'] },
    { label: 'ε–δ Breach', config: { mode: 'limit', fn: 'x^2', domain: [-1, 3.2], x0: 1.5, epsilon: 0.6, delta: 0.9 } },
    { label: 'p-Series (Integral Test)', config: { mode: 'series', seriesType: 'p-series', seriesParam: 1.4, seriesN: 30 } },
    { label: 'Alternating Series', config: { mode: 'series', seriesType: 'alternating-p', seriesParam: 0.7, seriesN: 30 } }
  ],
  'matrix-plane': [
    { label: '4×4 Rank & RREF', config: DEFAULT_CONFIGS['matrix-plane'] },
    { label: '2×2 Smooth Grid', config: { matrix: [[2, 1], [0, 1.5]], vector: [1.5, 1], showEigenvectors: true, showUnitCircle: true, view: 'visual' } },
    { label: '3×3 3D Cube + Inv', config: { matrix: [[1.2, 0.4, 0], [0, 1.1, 0.5], [0.2, 0, 1.3]], view: 'visual' } }
  ],
  'complex-lab': [
    { label: 'Snap + Polar Ops', config: DEFAULT_CONFIGS['complex-lab'] },
    { label: '5th Roots Polygon', config: { mode: 'roots', z1: [2, 2], n: 5 } },
    { label: 'Conformal w = z²', config: { mode: 'conformal', mapFn: 'z^2' } }
  ],
  'crystal-lattice-3d': [
    { label: 'FCC (111)', config: DEFAULT_CONFIGS['crystal-lattice-3d'] },
    { label: 'BCC (110) Touching', config: { lattice: 'BCC', miller: [1, 1, 0], fullSizeAtoms: true } },
    { label: 'HCP Unit Cell', config: { lattice: 'HCP', miller: [0, 0, 1], fullSizeAtoms: true } }
  ],
  'tensile-curve': [
    { label: 'Mild Steel', config: DEFAULT_CONFIGS['tensile-curve'] },
    { label: 'Brittle Cast Iron', config: { material: 'cast-iron', showOffset: true, showAreas: true } }
  ],
  'metacentric-stability': [
    { label: 'Rectangular Stable', config: DEFAULT_CONFIGS['metacentric-stability'] },
    { label: 'Elliptical Hull', config: { planform: 'elliptical', breadth: 6, length: 12, height: 4, draft: 2, kg: 2.1, heelDeg: 10 } },
    { label: 'Unstable High KG', config: { planform: 'rectangular', breadth: 4, length: 10, height: 4, draft: 2, kg: 3.1, heelDeg: 8 } }
  ],
  'siphon-bernoulli': [
    { label: 'Safe Siphon', config: DEFAULT_CONFIGS['siphon-bernoulli'] },
    { label: 'Cavitation Crest', config: { z1: 6, zCrest: 16.5, z2: 0, diameter: 0.1, nozzleDiameter: 0.1, frictionFactor: 0.02 } }
  ],
  'fluid-free-surface': [
    { label: 'Linear 45° Tilt', config: { mode: 'linear', width: 2, height: 1.5, depth: 0.9, ax: 9.81, az: 0 } },
    { label: 'Forced Vortex', config: { mode: 'vortex', width: 2, height: 1.5, depth: 0.9, omega: 7 } }
  ],
  'pump-system-curve': [
    { label: 'Single Pump', config: DEFAULT_CONFIGS['pump-system-curve'] },
    { label: '2 in Parallel', config: { shutoffHead: 40, pumpCoeff: 0.04, staticHead: 12, frictionCoeff: 0.03, arrangement: 'parallel' } },
    { label: '2 in Series', config: { shutoffHead: 40, pumpCoeff: 0.04, staticHead: 25, frictionCoeff: 0.03, arrangement: 'series' } }
  ],
  'ac-phasor-scope': [
    { label: 'Series RLC', config: DEFAULT_CONFIGS['ac-phasor-scope'] },
    { label: 'Parallel RLC', config: { topology: 'parallel', vRms: 120, freq: 50, R: 40, L: 150, C: 100 } }
  ],
  'three-phase-compass': [
    { label: 'Balanced Star (Y)', config: DEFAULT_CONFIGS['three-phase-compass'] },
    { label: 'Unbalanced Star', config: { connection: 'star', sequence: 'ABC', vPhase: 230, zMag: 23, zAngleDeg: 30, unbalanceB: 1.5 } },
    { label: 'Delta (Δ)', config: { connection: 'delta', sequence: 'ABC', vPhase: 400, zMag: 40, zAngleDeg: 25, unbalanceB: 1.0 } }
  ],
  'waveform-rms': [
    { label: '25% Duty Pulse', config: DEFAULT_CONFIGS['waveform-rms'] },
    { label: 'Sawtooth Wave', config: { wave: 'sawtooth', amplitude: 12, dcOffset: 0, loadR: 12, showSquared: true } },
    { label: 'Half-Wave Rectified', config: { wave: 'half-wave', amplitude: 20, dcOffset: 0, loadR: 20, showSquared: true } }
  ],
  'cs-execution-lab': [
    { label: 'Binary Search', config: DEFAULT_CONFIGS['cs-execution-lab'] },
    { label: 'Factorial Call Stack', config: { preset: 'factorial-stack', n: 4 } },
    { label: 'Bubble Sort Pass', config: { preset: 'bubble-pass', array: [9, 4, 7, 2, 5] } }
  ],
  'circular-buffer-ring': [
    { label: 'Wrap-Around Script', config: DEFAULT_CONFIGS['circular-buffer-ring'] },
    { label: 'Overwrite Oldest', config: { capacity: 4, initialItems: ['A', 'B', 'C'], head: 0, policy: 'overwrite-oldest' } }
  ]
};

function PlaygroundSandbox() {
  const catalog = useMemo(() => getCatalog(), []);
  const [selectedKind, setSelectedKind] = useState<string>('quadratic');
  const [placement, setPlacement] = useState<PlaygroundPlacement>('body');
  const [viewportWidth, setViewportWidth] = useState<'720px' | '375px'>('720px');
  const [configText, setConfigText] = useState<string>(() =>
    JSON.stringify(DEFAULT_CONFIGS['quadratic'] || {}, null, 2)
  );
  const [instanceSeed, setInstanceSeed] = useState(0);
  const [showJson, setShowJson] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [fitMetrics, setFitMetrics] = useState<{ scale: number; w: number; h: number }>({ scale: 1, w: 0, h: 0 });

  useEffect(() => {
    const stage = stageRef.current;
    const content = contentRef.current;
    if (!stage || !content) return;
    const measure = () => {
      const availW = Math.max(200, stage.clientWidth - 24);
      const availH = Math.max(200, stage.clientHeight - 24);
      const cw = content.offsetWidth || 1;
      const ch = content.offsetHeight || 1;
      const scale = Math.max(0.45, Math.min(1, availW / cw, availH / ch));
      setFitMetrics(prev =>
        Math.abs(prev.scale - scale) < 0.005 && prev.w === cw && prev.h === ch
          ? prev
          : { scale, w: cw, h: ch }
      );
    };
    measure();
    if (typeof ResizeObserver === 'function') {
      const ro = new ResizeObserver(measure);
      ro.observe(stage);
      ro.observe(content);
      return () => ro.disconnect();
    }
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [selectedKind, placement, viewportWidth, instanceSeed, configText]);

  const selectedEntry = catalog.find(item => item.kind === selectedKind) || catalog[0];
  const def = getPlayground(selectedKind);

  const selectEngine = (kind: string) => {
    setSelectedKind(kind);
    setConfigText(JSON.stringify(DEFAULT_CONFIGS[kind] || {}, null, 2));
    setInstanceSeed(s => s + 1);
  };

  const resetConfig = () => {
    setConfigText(JSON.stringify(DEFAULT_CONFIGS[selectedKind] || {}, null, 2));
    setInstanceSeed(s => s + 1);
  };

  const parsed = useMemo(() => {
    try {
      const value = JSON.parse(configText || '{}');
      if (!value || typeof value !== 'object' || Array.isArray(value)) {
        return { error: 'Config JSON must be an object.', value: null as Record<string, unknown> | null };
      }
      return { error: '', value: value as Record<string, unknown> };
    } catch (err) {
      return { error: (err as Error).message, value: null as Record<string, unknown> | null };
    }
  }, [configText]);

  const resolvedReveal = resolveReveal(def || selectedKind, parsed.value || {}, placement);
  const validatedConfig = useMemo(() => {
    if (!def || !parsed.value) return null;
    return def.validate(parsed.value, { placement, reveal: resolvedReveal });
  }, [def, parsed.value, placement, resolvedReveal]);

  return (
    <main
      style={{
        position: 'relative',
        maxWidth: 1360,
        height: '100vh',
        margin: '0 auto',
        padding: '12px 16px',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        fontFamily: "'Mora Inter', Arial, sans-serif",
        color: '#140404'
      }}
    >
      <header
        style={{
          flexShrink: 0,
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          paddingBottom: 10,
          borderBottom: '1px solid #EBEBEB',
          marginBottom: 12
        }}
      >
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' }}>
          <h1 style={{ margin: 0, fontSize: 18, lineHeight: '24px', fontWeight: 700 }}>
            Interactive Playground Sandbox
          </h1>
          <span style={{ fontSize: 11.5, fontWeight: 650, color: '#666', letterSpacing: '0.04em' }}>
            PHASE P2.5 (POLISHED)
          </span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
          <PlaygroundPills
            label="Placement mode"
            value={placement}
            onChange={setPlacement}
            options={[
              { value: 'body', label: 'Prompt / body' },
              { value: 'explanation', label: 'Explanation' }
            ]}
          />
          <PlaygroundPills
            label="Preview viewport"
            value={viewportWidth}
            onChange={setViewportWidth}
            options={[
              { value: '720px', label: 'Desktop 720px' },
              { value: '375px', label: 'Mobile 375px' }
            ]}
          />
          <button
            type="button"
            className="mora-pg-pill"
            aria-pressed={showJson}
            onClick={() => setShowJson(v => !v)}
          >
            {showJson ? 'Hide JSON' : 'Config JSON'}
          </button>
        </div>
      </header>

      <div
        style={{
          flex: 1,
          minHeight: 0,
          display: 'grid',
          gridTemplateColumns: 'minmax(240px, 290px) minmax(0, 1fr)',
          gap: 24,
          alignItems: 'stretch'
        }}
      >
        <aside
          style={{
            border: '1px solid #EBEBEB',
            borderRadius: 16,
            padding: 14,
            background: '#FFFFFF',
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            minHeight: 0,
            maxHeight: '100%',
            overflow: 'hidden'
          }}
        >
          <div style={{ flexShrink: 0, fontSize: 12, fontWeight: 700, color: '#555', padding: '0 4px' }}>
            Playground Catalog ({catalog.filter(c => c.loaded).length} loaded / {catalog.length} total)
          </div>
          <div
            style={{
              flex: 1,
              minHeight: 0,
              overflowY: 'auto',
              overscrollBehavior: 'contain',
              display: 'grid',
              alignContent: 'start',
              gap: 6,
              paddingRight: 4
            }}
          >
            {catalog.map(item => {
              const active = item.kind === selectedKind;
              return (
                <button
                  key={item.kind}
                  type="button"
                  onClick={() => selectEngine(item.kind)}
                  style={{
                    textAlign: 'left',
                    padding: '9px 11px',
                    borderRadius: 12,
                    border: active ? '1px solid #7C3AED' : '1px solid #EBEBEB',
                    background: active ? '#F5F3FF' : '#FFFFFF',
                    color: '#140404',
                    cursor: 'pointer',
                    display: 'grid',
                    gap: 3
                  }}
                >
                  <span style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                    <strong style={{ fontSize: 13 }}>{item.title || item.kind}</strong>
                    <span
                      style={{
                        fontSize: 10.5,
                        fontWeight: 650,
                        padding: '1px 7px',
                        borderRadius: 999,
                        background: item.loaded ? '#DCFCE7' : '#F3F4F6',
                        color: item.loaded ? '#166534' : '#4B5563'
                      }}
                    >
                      {item.loaded ? item.domain : `${item.domain} · Planned (P1/P2)`}
                    </span>
                  </span>
                  <span style={{ fontSize: 11.5, color: '#666' }}>{item.kind}</span>
                </button>
              );
            })}
          </div>
        </aside>

        <section
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            minWidth: 0,
            minHeight: 0,
            maxHeight: '100%',
            overflow: 'hidden'
          }}
        >
          <div
            style={{
              flex: 1,
              minHeight: 0,
              border: '1px solid #EBEBEB',
              borderRadius: 16,
              padding: 12,
              background: '#FAFAFA',
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              overflow: 'hidden'
            }}
          >
            <div style={{ flexShrink: 0, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <div style={{ fontSize: 12.5, color: '#475569' }}>
                Placement: <strong>{placement}</strong> · Reveal: <strong>{resolvedReveal}</strong>
                {fitMetrics.scale < 0.995 ? ` · Auto-fit ${Math.round(fitMetrics.scale * 100)}%` : ''}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
                {(PRESETS[selectedKind] || []).map(p => (
                  <button
                    key={p.label}
                    type="button"
                    className="mora-pg-pill"
                    onClick={() => {
                      setConfigText(JSON.stringify(p.config, null, 2));
                      setInstanceSeed(s => s + 1);
                    }}
                  >
                    {p.label}
                  </button>
                ))}
                <button type="button" className="mora-pg-reset" onClick={resetConfig}>
                  Reset
                </button>
              </div>
            </div>

            <div
              ref={stageRef}
              style={{
                flex: 1,
                minHeight: 0,
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <div
                style={{
                  width: fitMetrics.w ? fitMetrics.w * fitMetrics.scale : undefined,
                  height: fitMetrics.h ? fitMetrics.h * fitMetrics.scale : undefined,
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'center',
                  flexShrink: 0
                }}
              >
                <div
                  ref={contentRef}
                  style={{
                    width: viewportWidth,
                    maxWidth: viewportWidth,
                    transform: fitMetrics.scale < 0.995 ? `scale(${fitMetrics.scale})` : undefined,
                    transformOrigin: 'top center',
                    transition: 'width 180ms ease'
                  }}
                >
                  {def && validatedConfig ? (
                    <PlaygroundShellCard
                      key={`${selectedKind}-${instanceSeed}-${resolvedReveal}`}
                      kind={selectedKind}
                      title={def.title}
                      reveal={resolvedReveal}
                      placement={placement}
                      onReset={resetConfig}
                    >
                      <def.Component {...validatedConfig} reveal={resolvedReveal} placement={placement} />
                    </PlaygroundShellCard>
                  ) : !def ? (
                    <div className="mora-playground-card question-visual">
                      <div className="mora-pg-head">
                        <h2>{selectedKind}</h2>
                        <span className="mora-pg-badge">Planned (Phase P1/P2)</span>
                      </div>
                      <p className="mq-playground-status">
                        Domain chunk <code>playgrounds/{selectedEntry?.domain}.min.js</code> is scheduled in Phase P1/P2.
                        The Phase P0 domain map and lazy loader already route this kind to{' '}
                        <code>/vendor/react-question/playgrounds/{selectedEntry?.domain}.min.js</code>.
                      </p>
                    </div>
                  ) : (
                    <p className="mq-playground-status" role="status">
                      Fix JSON config syntax to preview.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {showJson && (
            <div
              style={{
                position: 'absolute',
                right: 20,
                bottom: 20,
                width: 'min(480px, 90%)',
                zIndex: 20,
                border: '1px solid #D4D4D4',
                borderRadius: 16,
                padding: 14,
                background: '#FFFFFF',
                boxShadow: '0 16px 40px rgba(15, 23, 42, 0.16)',
                display: 'grid',
                gap: 8
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <label htmlFor="pg-config-json" style={{ fontSize: 13, fontWeight: 700 }}>
                  Config JSON (live validated)
                </label>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 12, color: parsed.error ? '#B91C1C' : '#15803D', fontWeight: 600 }}>
                    {parsed.error ? `Invalid JSON: ${parsed.error}` : 'Valid JSON'}
                  </span>
                  <button type="button" className="mora-pg-reset" onClick={() => setShowJson(false)}>
                    Close
                  </button>
                </div>
              </div>
              <textarea
                id="pg-config-json"
                value={configText}
                onChange={e => setConfigText(e.currentTarget.value)}
                rows={7}
                spellCheck={false}
                style={{
                  width: '100%',
                  boxSizing: 'border-box',
                  padding: 10,
                  borderRadius: 10,
                  border: '1px solid #D4D4D4',
                  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                  fontSize: 12,
                  lineHeight: '17px',
                  background: '#FAFAFA',
                  color: '#140404'
                }}
              />
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PlaygroundSandbox />
  </StrictMode>
);
