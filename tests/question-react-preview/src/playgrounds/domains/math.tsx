import { useMemo, useState } from 'react';
import { PlaygroundPills, PlaygroundSlider, PlaygroundStatRow, PlaygroundToggle } from '../PlaygroundShell';
import type { PlaygroundDefinition, PlaygroundReveal } from '../types';
import { registerDomainPlaygrounds } from './registerDomain';

function clampNum(v: unknown, min: number, max: number, fallback: number): number {
  const n = typeof v === 'number' ? v : Number(v);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}

function asObj(raw: unknown): Record<string, unknown> {
  return raw && typeof raw === 'object' && !Array.isArray(raw) ? (raw as Record<string, unknown>) : {};
}

function fmt(n: number, digits = 2): string {
  const rounded = Math.abs(n) < 1e-6 ? 0 : Number(n.toFixed(digits));
  return Object.is(rounded, -0) ? '0' : String(rounded);
}

// ---------------------------------------------------------------------------
// 1. Calculus Explorer (`calculus-explorer`)
// ---------------------------------------------------------------------------

export type CalculusMode = 'derivative' | 'riemann' | 'darboux' | 'limit';
export type CalculusFnId = 'x^2' | 'x^3-3x' | 'sin(x)' | 'cos(x)' | 'exp(x)' | 'ln(x)' | '1/x' | 'sqrt(x)' | 'poly';
export type CalculusSample = 'left' | 'midpoint' | 'right';

export interface CalculusConfig {
  mode: CalculusMode;
  fn: CalculusFnId;
  coeffs: [number, number, number, number]; // a*x^3 + b*x^2 + c*x + d
  domain: [number, number];
  x0: number;
  h: number;
  a: number;
  b: number;
  n: number;
  sample: CalculusSample;
  epsilon: number;
  delta: number;
}

const VALID_FN_IDS: readonly CalculusFnId[] = ['x^2', 'x^3-3x', 'sin(x)', 'cos(x)', 'exp(x)', 'ln(x)', '1/x', 'sqrt(x)', 'poly'];

export function evaluateFn(fn: CalculusFnId, x: number, coeffs: readonly [number, number, number, number] = [0, 1, 0, 0]): { y: number; dy: number } {
  switch (fn) {
    case 'x^2':
      return { y: x * x, dy: 2 * x };
    case 'x^3-3x':
      return { y: x * x * x - 3 * x, dy: 3 * x * x - 3 };
    case 'sin(x)':
      return { y: Math.sin(x), dy: Math.cos(x) };
    case 'cos(x)':
      return { y: Math.cos(x), dy: -Math.sin(x) };
    case 'exp(x)':
      return { y: Math.exp(x), dy: Math.exp(x) };
    case 'ln(x)':
      return x > 1e-5 ? { y: Math.log(x), dy: 1 / x } : { y: NaN, dy: NaN };
    case '1/x':
      return Math.abs(x) > 1e-5 ? { y: 1 / x, dy: -1 / (x * x) } : { y: NaN, dy: NaN };
    case 'sqrt(x)':
      return x >= 0 ? { y: Math.sqrt(x), dy: x > 1e-5 ? 0.5 / Math.sqrt(x) : NaN } : { y: NaN, dy: NaN };
    case 'poly': {
      const [a, b, c, d] = coeffs;
      return {
        y: ((a * x + b) * x + c) * x + d,
        dy: (3 * a * x + 2 * b) * x + c
      };
    }
  }
}

export function validateCalculusConfig(raw: unknown): CalculusConfig {
  const obj = asObj(raw);
  const mode: CalculusMode =
    obj.mode === 'derivative' || obj.mode === 'riemann' || obj.mode === 'darboux' || obj.mode === 'limit'
      ? obj.mode
      : 'derivative';
  const fn: CalculusFnId = VALID_FN_IDS.includes(obj.fn as CalculusFnId) ? (obj.fn as CalculusFnId) : 'x^2';
  const coeffs: [number, number, number, number] = Array.isArray(obj.coeffs) && obj.coeffs.length >= 4
    ? [
        clampNum(obj.coeffs[0], -5, 5, 0),
        clampNum(obj.coeffs[1], -5, 5, 1),
        clampNum(obj.coeffs[2], -10, 10, 0),
        clampNum(obj.coeffs[3], -10, 10, 0)
      ]
    : [0, 1, 0, 0];

  const minFloor = fn === 'ln(x)' ? 0.15 : fn === 'sqrt(x)' ? 0 : fn === '1/x' ? 0.25 : -8;
  const defMin = fn === 'ln(x)' || fn === '1/x' ? 0.4 : fn === 'sqrt(x)' ? 0 : -2.5;
  const defMax = fn === 'sin(x)' || fn === 'cos(x)' ? 3.5 : 3.2;

  let dMin = defMin;
  let dMax = defMax;
  if (Array.isArray(obj.domain) && obj.domain.length >= 2) {
    dMin = clampNum(obj.domain[0], minFloor, 8, defMin);
    dMax = clampNum(obj.domain[1], dMin + 0.5, 12, Math.max(dMin + 1, defMax));
  }
  const a = clampNum(obj.a, dMin, dMax - 0.2, Math.max(dMin, 0.5));
  const b = clampNum(obj.b, a + 0.2, dMax, Math.min(dMax, a + 2));
  const x0 = clampNum(obj.x0, dMin + 0.1, dMax - 0.1, Math.max(dMin + 0.2, (dMin + dMax) / 2));
  const h = clampNum(obj.h, 0.05, 2.5, 0.8);
  const n = Math.round(clampNum(obj.n, 2, 32, 6));
  const sample: CalculusSample = obj.sample === 'left' || obj.sample === 'midpoint' || obj.sample === 'right' ? obj.sample : 'midpoint';
  const epsilon = clampNum(obj.epsilon, 0.1, 2.5, 0.8);
  const delta = clampNum(obj.delta, 0.05, 2.0, 0.4);

  return { mode, fn, coeffs, domain: [dMin, dMax], x0, h, a, b, n, sample, epsilon, delta };
}

export interface CalculusSummary {
  riemannSum: number;
  lowerDarboux: number;
  upperDarboux: number;
  exactIntegral: number;
  fX0: number;
  exactSlope: number;
  secantSlope: number;
  limitValid: boolean;
}

export function computeCalculusSummary(cfg: CalculusConfig): CalculusSummary {
  const { fn, coeffs, a, b, n, sample, x0, h, epsilon, delta } = cfg;
  const evalY = (x: number) => evaluateFn(fn, x, coeffs).y;

  // Simpson's rule exact integral on [a, b]
  const M = 200;
  const stepS = (b - a) / M;
  let simp = evalY(a) + evalY(b);
  for (let i = 1; i < M; i++) {
    const x = a + i * stepS;
    const y = evalY(x);
    simp += (Number.isFinite(y) ? y : 0) * (i % 2 === 0 ? 2 : 4);
  }
  const exactIntegral = (simp * stepS) / 3;

  // Riemann + Darboux sums
  const dx = (b - a) / n;
  let riemannSum = 0;
  let lowerDarboux = 0;
  let upperDarboux = 0;
  for (let i = 0; i < n; i++) {
    const xL = a + i * dx;
    const xR = xL + dx;
    const xs = sample === 'left' ? xL : sample === 'right' ? xR : (xL + xR) / 2;
    const ys = evalY(xs);
    riemannSum += (Number.isFinite(ys) ? ys : 0) * dx;
    let mn = Infinity;
    let mx = -Infinity;
    for (let k = 0; k <= 12; k++) {
      const yk = evalY(xL + (dx * k) / 12);
      if (!Number.isFinite(yk)) continue;
      if (yk < mn) mn = yk;
      if (yk > mx) mx = yk;
    }
    lowerDarboux += (Number.isFinite(mn) ? mn : 0) * dx;
    upperDarboux += (Number.isFinite(mx) ? mx : 0) * dx;
  }

  const p0 = evaluateFn(fn, x0, coeffs);
  const y1 = evalY(x0 + h);
  const secantSlope = Number.isFinite(p0.y) && Number.isFinite(y1) ? (y1 - p0.y) / h : NaN;

  let limitValid = Number.isFinite(p0.y);
  if (limitValid) {
    for (let i = -120; i <= 120; i++) {
      if (i === 0) continue;
      const x = x0 + (i / 120) * delta;
      const y = evalY(x);
      if (!Number.isFinite(y) || Math.abs(y - p0.y) >= epsilon) {
        limitValid = false;
        break;
      }
    }
  }

  return {
    riemannSum,
    lowerDarboux,
    upperDarboux,
    exactIntegral,
    fX0: p0.y,
    exactSlope: p0.dy,
    secantSlope,
    limitValid
  };
}

function CalculusExplorerView(props: CalculusConfig & { reveal?: PlaygroundReveal }) {
  const reveal: PlaygroundReveal = props.reveal === 'setup-only' ? 'setup-only' : 'explore';
  const [mode, setMode] = useState<CalculusMode>(props.mode);
  const [fn, setFn] = useState<CalculusFnId>(props.fn);
  const [x0, setX0] = useState(props.x0);
  const [h, setH] = useState(props.h);
  const [n, setN] = useState(props.n);
  const [sample, setSample] = useState<CalculusSample>(props.sample);
  const [epsilon, setEpsilon] = useState(props.epsilon);
  const [delta, setDelta] = useState(props.delta);

  const cfg = useMemo<CalculusConfig>(
    () =>
      reveal === 'setup-only'
        ? props
        : {
            ...props,
            mode,
            fn,
            x0: clampNum(x0, props.domain[0], props.domain[1], props.x0),
            h,
            n,
            sample,
            epsilon,
            delta
          },
    [props, reveal, mode, fn, x0, h, n, sample, epsilon, delta]
  );

  const summary = useMemo(() => computeCalculusSummary(cfg), [cfg]);

  const W = 640;
  const H = 260;
  const padX = 48;
  const padY = 26;
  const [xMin, xMax] = cfg.domain;

  const curvePts = useMemo(() => {
    const pts: { x: number; y: number }[] = [];
    for (let i = 0; i <= 180; i++) {
      const x = xMin + ((xMax - xMin) * i) / 180;
      const y = evaluateFn(cfg.fn, x, cfg.coeffs).y;
      if (Number.isFinite(y) && Math.abs(y) < 30) pts.push({ x, y });
    }
    return pts;
  }, [cfg.fn, cfg.coeffs, xMin, xMax]);

  const ys = curvePts.map(p => p.y);
  const rawMinY = Math.min(0, ...ys);
  const rawMaxY = Math.max(1, ...ys);
  const padVal = Math.max(0.4, (rawMaxY - rawMinY) * 0.14);
  const yMin = rawMinY - padVal;
  const yMax = rawMaxY + padVal;

  const px = (x: number) => padX + ((x - xMin) / (xMax - xMin)) * (W - 2 * padX);
  const py = (y: number) => H - padY - ((y - yMin) / (yMax - yMin)) * (H - 2 * padY);

  const curvePath = curvePts.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${px(p.x).toFixed(1)},${py(p.y).toFixed(1)}`).join(' ');
  const dx = (cfg.b - cfg.a) / cfg.n;

  return (
    <div className="mora-pg-stack">
      <svg className="mora-pg-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Calculus curve explorer">
        <rect x="0" y="0" width={W} height={H} rx="14" fill="#FFFFFF" />

        {/* Axes */}
        {yMin <= 0 && yMax >= 0 && (
          <line x1={padX} y1={py(0)} x2={W - padX} y2={py(0)} stroke="#CBD5E1" strokeWidth="1.5" />
        )}
        {xMin <= 0 && xMax >= 0 && (
          <line x1={px(0)} y1={padY} x2={px(0)} y2={H - padY} stroke="#CBD5E1" strokeWidth="1.5" />
        )}

        {/* Exploration overlays ONLY when reveal === 'explore' */}
        {reveal === 'explore' && cfg.mode === 'riemann' &&
          Array.from({ length: cfg.n }, (_, i) => {
            const xL = cfg.a + i * dx;
            const xR = xL + dx;
            const xs = cfg.sample === 'left' ? xL : cfg.sample === 'right' ? xR : (xL + xR) / 2;
            const y = evaluateFn(cfg.fn, xs, cfg.coeffs).y;
            if (!Number.isFinite(y)) return null;
            const topY = Math.min(py(0), py(y));
            const height = Math.abs(py(y) - py(0));
            return (
              <rect
                key={`r-${i}`}
                x={px(xL)}
                y={topY}
                width={Math.max(1, px(xR) - px(xL))}
                height={height}
                fill="rgba(59, 91, 255, 0.18)"
                stroke="#3B5BFF"
                strokeWidth="1"
              />
            );
          })}

        {reveal === 'explore' && cfg.mode === 'darboux' &&
          Array.from({ length: cfg.n }, (_, i) => {
            const xL = cfg.a + i * dx;
            const xR = xL + dx;
            let mn = Infinity;
            let mx = -Infinity;
            for (let k = 0; k <= 10; k++) {
              const yk = evaluateFn(cfg.fn, xL + (dx * k) / 10, cfg.coeffs).y;
              if (!Number.isFinite(yk)) continue;
              if (yk < mn) mn = yk;
              if (yk > mx) mx = yk;
            }
            if (!Number.isFinite(mn) || !Number.isFinite(mx)) return null;
            return (
              <g key={`d-${i}`}>
                <rect
                  x={px(xL)}
                  y={Math.min(py(0), py(mx))}
                  width={Math.max(1, px(xR) - px(xL))}
                  height={Math.abs(py(mx) - py(0))}
                  fill="rgba(245, 158, 11, 0.16)"
                  stroke="#D97706"
                  strokeWidth="1"
                />
                <rect
                  x={px(xL)}
                  y={Math.min(py(0), py(mn))}
                  width={Math.max(1, px(xR) - px(xL))}
                  height={Math.abs(py(mn) - py(0))}
                  fill="rgba(22, 163, 74, 0.18)"
                  stroke="#16A34A"
                  strokeWidth="1"
                />
              </g>
            );
          })}

        {reveal === 'explore' && cfg.mode === 'limit' && Number.isFinite(summary.fX0) && (
          <>
            <rect
              x={padX}
              y={py(summary.fX0 + cfg.epsilon)}
              width={W - 2 * padX}
              height={Math.max(2, py(summary.fX0 - cfg.epsilon) - py(summary.fX0 + cfg.epsilon))}
              fill={summary.limitValid ? 'rgba(34, 197, 94, 0.14)' : 'rgba(239, 68, 68, 0.14)'}
            />
            <rect
              x={px(cfg.x0 - cfg.delta)}
              y={padY}
              width={Math.max(2, px(cfg.x0 + cfg.delta) - px(cfg.x0 - cfg.delta))}
              height={H - 2 * padY}
              fill="rgba(59, 130, 246, 0.12)"
            />
          </>
        )}

        {/* Function curve */}
        <path d={curvePath} fill="none" stroke="#140404" strokeWidth="2.6" strokeLinecap="round" />

        {/* Setup markers (visible in both setup-only & explore) */}
        {(cfg.mode === 'derivative' || cfg.mode === 'limit') && Number.isFinite(summary.fX0) && (
          <circle cx={px(cfg.x0)} cy={py(summary.fX0)} r="5" fill="#7C3AED" stroke="#FFFFFF" strokeWidth="1.5" />
        )}
        {(cfg.mode === 'riemann' || cfg.mode === 'darboux') && (
          <>
            <line x1={px(cfg.a)} y1={padY} x2={px(cfg.a)} y2={H - padY} stroke="#64748B" strokeDasharray="3 3" strokeWidth="1.2" />
            <line x1={px(cfg.b)} y1={padY} x2={px(cfg.b)} y2={H - padY} stroke="#64748B" strokeDasharray="3 3" strokeWidth="1.2" />
          </>
        )}

        {/* Secant + tangent lines in explore derivative mode */}
        {reveal === 'explore' && cfg.mode === 'derivative' && Number.isFinite(summary.fX0) && (
          <>
            {Number.isFinite(summary.exactSlope) && (
              <line
                x1={px(cfg.x0 - 0.9)}
                y1={py(summary.fX0 - 0.9 * summary.exactSlope)}
                x2={px(cfg.x0 + 0.9)}
                y2={py(summary.fX0 + 0.9 * summary.exactSlope)}
                stroke="#16A34A"
                strokeWidth="2"
                strokeDasharray="5 4"
              />
            )}
            {Number.isFinite(summary.secantSlope) && (
              <>
                <line
                  x1={px(cfg.x0)}
                  y1={py(summary.fX0)}
                  x2={px(cfg.x0 + cfg.h)}
                  y2={py(evaluateFn(cfg.fn, cfg.x0 + cfg.h, cfg.coeffs).y)}
                  stroke="#DC2626"
                  strokeWidth="2.2"
                />
                <circle
                  cx={px(cfg.x0 + cfg.h)}
                  cy={py(evaluateFn(cfg.fn, cfg.x0 + cfg.h, cfg.coeffs).y)}
                  r="4.5"
                  fill="#DC2626"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                />
              </>
            )}
          </>
        )}
      </svg>

      {reveal === 'explore' ? (
        <>
          <div className="mora-pg-controls">
            <div className="mora-pg-row">
              <PlaygroundPills
                label="Calculus mode"
                value={mode}
                onChange={setMode}
                options={[
                  { value: 'derivative', label: 'Derivative' },
                  { value: 'riemann', label: 'Riemann' },
                  { value: 'darboux', label: 'Darboux' },
                  { value: 'limit', label: 'ε–δ Limit' }
                ]}
              />
              <PlaygroundPills
                label="Function"
                value={fn}
                onChange={setFn}
                options={[
                  { value: 'x^2', label: 'x²' },
                  { value: 'x^3-3x', label: 'x³-3x' },
                  { value: 'sin(x)', label: 'sin(x)' },
                  { value: 'exp(x)', label: 'eˣ' }
                ]}
              />
            </div>

            {mode === 'derivative' && (
              <>
                <PlaygroundSlider label="Point x₀" min={xMin + 0.1} max={xMax - 0.1} step={0.1} value={x0} formatValue={v => fmt(v, 1)} onChange={setX0} />
                <PlaygroundSlider label="Step h" min={0.05} max={2.0} step={0.05} value={h} formatValue={v => fmt(v)} onChange={setH} />
              </>
            )}
            {(mode === 'riemann' || mode === 'darboux') && (
              <>
                <PlaygroundSlider label="Partitions n" min={2} max={32} step={1} value={n} formatValue={v => String(v)} onChange={setN} />
                {mode === 'riemann' && (
                  <PlaygroundPills
                    label="Sample rule"
                    value={sample}
                    onChange={setSample}
                    options={[
                      { value: 'left', label: 'Left' },
                      { value: 'midpoint', label: 'Midpoint' },
                      { value: 'right', label: 'Right' }
                    ]}
                  />
                )}
              </>
            )}
            {mode === 'limit' && (
              <>
                <PlaygroundSlider label="ε tolerance" min={0.1} max={2.0} step={0.05} value={epsilon} formatValue={v => fmt(v)} onChange={setEpsilon} />
                <PlaygroundSlider label="δ window" min={0.05} max={1.5} step={0.05} value={delta} formatValue={v => fmt(v)} onChange={setDelta} />
              </>
            )}
          </div>

          {mode === 'derivative' && (
            <PlaygroundStatRow
              items={[
                { label: 'f(x₀)', value: fmt(summary.fX0), tone: 'neutral' },
                { label: 'Secant slope', value: fmt(summary.secantSlope, 3), tone: 'warn' },
                { label: "Exact f'(x₀)", value: fmt(summary.exactSlope, 3), tone: 'ok' }
              ]}
            />
          )}
          {mode === 'riemann' && (
            <PlaygroundStatRow
              items={[
                { label: 'Riemann sum', value: fmt(summary.riemannSum, 3), tone: 'accent' },
                { label: 'Exact ∫f(x)dx', value: fmt(summary.exactIntegral, 3), tone: 'ok' },
                { label: 'Error', value: fmt(Math.abs(summary.riemannSum - summary.exactIntegral), 4), tone: 'neutral' }
              ]}
            />
          )}
          {mode === 'darboux' && (
            <PlaygroundStatRow
              items={[
                { label: 'Lower sum L(f,P)', value: fmt(summary.lowerDarboux, 3), tone: 'ok' },
                { label: 'Exact ∫f(x)dx', value: fmt(summary.exactIntegral, 3), tone: 'neutral' },
                { label: 'Upper sum U(f,P)', value: fmt(summary.upperDarboux, 3), tone: 'warn' }
              ]}
            />
          )}
          {mode === 'limit' && (
            <PlaygroundStatRow
              items={[
                { label: 'Target f(x₀)', value: fmt(summary.fX0, 3), tone: 'neutral' },
                { label: 'δ check', value: summary.limitValid ? 'Inside ε band ✓' : 'Exits ε band ✗', tone: summary.limitValid ? 'ok' : 'danger' }
              ]}
            />
          )}
        </>
      ) : (
        <p className="mora-pg-note">Inspect the curve y = {cfg.fn} before checking the result.</p>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// 2. 2x2 Matrix Plane (`matrix-plane`)
// ---------------------------------------------------------------------------

export interface MatrixConfig {
  matrix: [[number, number], [number, number]];
  vector: [number, number];
  showEigenvectors: boolean;
  showUnitCircle: boolean;
}

export interface MatrixAnalysis {
  det: number;
  trace: number;
  discriminant: number;
  realEigenvalues: [number, number] | null;
  eigenvectors: [number, number][];
  transformedVector: [number, number];
}

export function validateMatrixConfig(raw: unknown): MatrixConfig {
  const obj = asObj(raw);
  const mRaw = Array.isArray(obj.matrix) ? obj.matrix : [[2, 1], [0, 1.5]];
  const r0 = Array.isArray(mRaw[0]) ? mRaw[0] : [2, 1];
  const r1 = Array.isArray(mRaw[1]) ? mRaw[1] : [0, 1.5];
  const matrix: [[number, number], [number, number]] = [
    [clampNum(r0[0], -4, 4, 2), clampNum(r0[1], -4, 4, 1)],
    [clampNum(r1[0], -4, 4, 0), clampNum(r1[1], -4, 4, 1.5)]
  ];
  const vRaw = Array.isArray(obj.vector) ? obj.vector : [1.5, 1];
  const vector: [number, number] = [clampNum(vRaw[0], -4, 4, 1.5), clampNum(vRaw[1], -4, 4, 1)];
  return {
    matrix,
    vector,
    showEigenvectors: obj.showEigenvectors !== false,
    showUnitCircle: obj.showUnitCircle === true
  };
}

export function analyzeMatrix2x2(m: readonly [readonly [number, number], readonly [number, number]], v: readonly [number, number]): MatrixAnalysis {
  const [[a, b], [c, d]] = m;
  const det = a * d - b * c;
  const trace = a + d;
  const discriminant = trace * trace - 4 * det;
  const transformedVector: [number, number] = [a * v[0] + b * v[1], c * v[0] + d * v[1]];

  let realEigenvalues: [number, number] | null = null;
  const eigenvectors: [number, number][] = [];

  if (discriminant >= -1e-9) {
    const sq = Math.sqrt(Math.max(0, discriminant));
    const l1 = (trace + sq) / 2;
    const l2 = (trace - sq) / 2;
    realEigenvalues = [l1, l2];

    const addVec = (lam: number) => {
      let vx = b;
      let vy = lam - a;
      if (Math.hypot(vx, vy) < 1e-6) {
        vx = lam - d;
        vy = c;
      }
      if (Math.hypot(vx, vy) < 1e-6) {
        if (eigenvectors.length === 0) {
          eigenvectors.push([1, 0], [0, 1]);
        }
        return;
      }
      const len = Math.hypot(vx, vy);
      eigenvectors.push([vx / len, vy / len]);
    };
    addVec(l1);
    if (Math.abs(l1 - l2) > 1e-5) addVec(l2);
  }

  return { det, trace, discriminant, realEigenvalues, eigenvectors, transformedVector };
}

function MatrixPlaneView(props: MatrixConfig & { reveal?: PlaygroundReveal }) {
  const reveal: PlaygroundReveal = props.reveal === 'setup-only' ? 'setup-only' : 'explore';
  const [mat, setMat] = useState<[[number, number], [number, number]]>(props.matrix);
  const [morph, setMorph] = useState(1);
  const [showEigen, setShowEigen] = useState(props.showEigenvectors);
  const [showCircle, setShowCircle] = useState(props.showUnitCircle);

  const curMat = useMemo<[[number, number], [number, number]]>(() => {
    if (reveal === 'setup-only') return [[1, 0], [0, 1]];
    const t = morph;
    return [
      [1 + t * (mat[0][0] - 1), t * mat[0][1]],
      [t * mat[1][0], 1 + t * (mat[1][1] - 1)]
    ];
  }, [mat, morph, reveal]);

  const fullAnalysis = useMemo(() => analyzeMatrix2x2(mat, props.vector), [mat, props.vector]);
  const animAnalysis = useMemo(() => analyzeMatrix2x2(curMat, props.vector), [curMat, props.vector]);

  const W = 540;
  const H = 280;
  const cx = W / 2;
  const cy = H / 2;
  const unit = 32;
  const mapPt = (x: number, y: number): [number, number] => [
    cx + (curMat[0][0] * x + curMat[0][1] * y) * unit,
    cy - (curMat[1][0] * x + curMat[1][1] * y) * unit
  ];
  const basePt = (x: number, y: number): [number, number] => [cx + x * unit, cy - y * unit];

  const p0 = mapPt(0, 0);
  const pI = mapPt(1, 0);
  const pIJ = mapPt(1, 1);
  const pJ = mapPt(0, 1);
  const bv = basePt(props.vector[0], props.vector[1]);
  const tv = mapPt(props.vector[0], props.vector[1]);

  return (
    <div className="mora-pg-stack">
      <svg className="mora-pg-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="2D linear transformation plane">
        <rect x="0" y="0" width={W} height={H} rx="14" fill="#FFFFFF" />

        {/* Static background grid */}
        {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map(k => (
          <g key={`bg-${k}`}>
            <line x1={cx + k * unit} y1="12" x2={cx + k * unit} y2={H - 12} stroke="#F1F5F9" strokeWidth="1" />
            <line x1="16" y1={cy - k * unit} x2={W - 16} y2={cy - k * unit} stroke="#F1F5F9" strokeWidth="1" />
          </g>
        ))}

        {/* Transformed coordinate grid in explore mode */}
        {reveal === 'explore' &&
          [-4, -3, -2, -1, 0, 1, 2, 3, 4].map(k => {
            const a = mapPt(k, -5);
            const b = mapPt(k, 5);
            const c = mapPt(-5, k);
            const d = mapPt(5, k);
            return (
              <g key={`tg-${k}`}>
                <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={k === 0 ? '#94A3B8' : '#DBEAFE'} strokeWidth={k === 0 ? 1.5 : 1} />
                <line x1={c[0]} y1={c[1]} x2={d[0]} y2={d[1]} stroke={k === 0 ? '#94A3B8' : '#DBEAFE'} strokeWidth={k === 0 ? 1.5 : 1} />
              </g>
            );
          })}

        {/* Determinant unit parallelogram */}
        <polygon
          points={`${p0[0]},${p0[1]} ${pI[0]},${pI[1]} ${pIJ[0]},${pIJ[1]} ${pJ[0]},${pJ[1]}`}
          fill={
            reveal === 'setup-only'
              ? 'rgba(148, 163, 184, 0.16)'
              : animAnalysis.det > 1e-4
                ? 'rgba(34, 197, 94, 0.2)'
                : animAnalysis.det < -1e-4
                  ? 'rgba(245, 158, 11, 0.22)'
                  : 'rgba(220, 38, 38, 0.2)'
          }
          stroke={reveal === 'setup-only' ? '#64748B' : animAnalysis.det >= 0 ? '#16A34A' : '#D97706'}
          strokeWidth="1.5"
        />

        {/* Unit circle -> ellipse */}
        {reveal === 'explore' && showCircle && (
          <path
            d={Array.from({ length: 49 }, (_, i) => {
              const ang = (i / 48) * Math.PI * 2;
              const [ux, uy] = mapPt(Math.cos(ang), Math.sin(ang));
              return `${i === 0 ? 'M' : 'L'} ${ux.toFixed(1)},${uy.toFixed(1)}`;
            }).join(' ')}
            fill="none"
            stroke="#7C3AED"
            strokeWidth="1.8"
            strokeDasharray="4 3"
          />
        )}

        {/* Real Eigenvector lines */}
        {reveal === 'explore' && showEigen && fullAnalysis.eigenvectors.map((ev, idx) => {
          const e1 = basePt(-ev[0] * 4.5, -ev[1] * 4.5);
          const e2 = basePt(ev[0] * 4.5, ev[1] * 4.5);
          return <line key={`ev-${idx}`} x1={e1[0]} y1={e1[1]} x2={e2[0]} y2={e2[1]} stroke="#EC4899" strokeWidth="1.5" strokeDasharray="5 4" />;
        })}

        {/* Transformed basis vectors */}
        {reveal === 'explore' && (
          <>
            <line x1={p0[0]} y1={p0[1]} x2={pI[0]} y2={pI[1]} stroke="#16A34A" strokeWidth="2.8" />
            <line x1={p0[0]} y1={p0[1]} x2={pJ[0]} y2={pJ[1]} stroke="#EA580C" strokeWidth="2.8" />
          </>
        )}

        {/* Input vector v and transformed A*v */}
        <line x1={cx} y1={cy} x2={bv[0]} y2={bv[1]} stroke="#64748B" strokeWidth="2" strokeDasharray={reveal === 'explore' ? '3 3' : undefined} />
        <circle cx={bv[0]} cy={bv[1]} r="4" fill="#64748B" />
        {reveal === 'explore' && (
          <>
            <line x1={cx} y1={cy} x2={tv[0]} y2={tv[1]} stroke="#2563EB" strokeWidth="2.8" />
            <circle cx={tv[0]} cy={tv[1]} r="5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="1.5" />
          </>
        )}
      </svg>

      {reveal === 'explore' ? (
        <>
          <div className="mora-pg-controls">
            <PlaygroundSlider label="Morph I → A" min={0} max={1} step={0.02} value={morph} formatValue={v => `${Math.round(v * 100)}%`} onChange={setMorph} />
            <div className="mora-pg-row">
              <button type="button" className="mora-pg-pill" onClick={() => { setMat([[1, 1], [0, 1]]); setMorph(1); }}>Shear</button>
              <button type="button" className="mora-pg-pill" onClick={() => { setMat([[0.71, -0.71], [0.71, 0.71]]); setMorph(1); }}>Rotate 45°</button>
              <button type="button" className="mora-pg-pill" onClick={() => { setMat([[1, 0], [0, -1]]); setMorph(1); }}>Reflect X</button>
              <button type="button" className="mora-pg-pill" onClick={() => { setMat([[2, 1], [2, 1]]); setMorph(1); }}>Singular</button>
              <button type="button" className="mora-pg-reset" onClick={() => { setMat(props.matrix); setMorph(1); }}>Reset</button>
            </div>
            <div className="mora-pg-row">
              <PlaygroundToggle label="Eigenvectors" pressed={showEigen} onChange={setShowEigen} />
              <PlaygroundToggle label="Unit ellipse" pressed={showCircle} onChange={setShowCircle} />
            </div>
          </div>

          <PlaygroundStatRow
            items={[
              { label: 'det(A)', value: fmt(fullAnalysis.det), tone: fullAnalysis.det === 0 ? 'danger' : fullAnalysis.det > 0 ? 'ok' : 'warn' },
              { label: 'tr(A)', value: fmt(fullAnalysis.trace), tone: 'neutral' },
              { label: 'A·v', value: `(${fmt(fullAnalysis.transformedVector[0])}, ${fmt(fullAnalysis.transformedVector[1])})`, tone: 'accent' },
              {
                label: 'Eigenvalues λ',
                value: fullAnalysis.realEigenvalues
                  ? `${fmt(fullAnalysis.realEigenvalues[0])}, ${fmt(fullAnalysis.realEigenvalues[1])}`
                  : `${fmt(fullAnalysis.trace / 2)} ± ${fmt(Math.sqrt(-fullAnalysis.discriminant) / 2)}i`,
                tone: 'neutral'
              }
            ]}
          />
        </>
      ) : (
        <PlaygroundStatRow
          items={[
            { label: 'Matrix A', value: `[[${fmt(props.matrix[0][0])}, ${fmt(props.matrix[0][1])}], [${fmt(props.matrix[1][0])}, ${fmt(props.matrix[1][1])}]]`, tone: 'neutral' },
            { label: 'Vector v', value: `(${fmt(props.vector[0])}, ${fmt(props.vector[1])})`, tone: 'neutral' }
          ]}
        />
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// 3. Complex Lab (`complex-lab`)
// ---------------------------------------------------------------------------

export type ComplexMode = 'polar' | 'roots' | 'conformal';
export type ComplexOp = 'single' | 'add' | 'multiply' | 'divide';
export type ConformalFn = 'z^2' | '1/z' | 'exp(z)';

export interface ComplexConfig {
  mode: ComplexMode;
  z1: [number, number];
  z2: [number, number];
  operation: ComplexOp;
  n: number;
  mapFn: ConformalFn;
}

export function validateComplexConfig(raw: unknown): ComplexConfig {
  const obj = asObj(raw);
  const mode: ComplexMode = obj.mode === 'polar' || obj.mode === 'roots' || obj.mode === 'conformal' ? obj.mode : 'polar';
  const z1Raw = Array.isArray(obj.z1) ? obj.z1 : [1.5, 1.5];
  const z2Raw = Array.isArray(obj.z2) ? obj.z2 : [1, 1];
  const operation: ComplexOp =
    obj.operation === 'single' || obj.operation === 'add' || obj.operation === 'multiply' || obj.operation === 'divide'
      ? obj.operation
      : 'multiply';
  const mapFn: ConformalFn = obj.mapFn === 'z^2' || obj.mapFn === '1/z' || obj.mapFn === 'exp(z)' ? obj.mapFn : 'z^2';
  return {
    mode,
    z1: [clampNum(z1Raw[0], -4, 4, 1.5), clampNum(z1Raw[1], -4, 4, 1.5)],
    z2: [clampNum(z2Raw[0], -4, 4, 1), clampNum(z2Raw[1], -4, 4, 1)],
    operation,
    n: Math.round(clampNum(obj.n, 2, 8, 4)),
    mapFn
  };
}

export function computeRoots(z: readonly [number, number], n: number): [number, number][] {
  const r = Math.hypot(z[0], z[1]);
  const theta = Math.atan2(z[1], z[0]);
  const rootR = Math.pow(r, 1 / n);
  const out: [number, number][] = [];
  for (let k = 0; k < n; k++) {
    const ang = (theta + 2 * Math.PI * k) / n;
    out.push([rootR * Math.cos(ang), rootR * Math.sin(ang)]);
  }
  return out;
}

export function analyzeComplex(cfg: ComplexConfig) {
  const [a, b] = cfg.z1;
  const [c, d] = cfg.z2;
  const r1 = Math.hypot(a, b);
  const theta1 = Math.atan2(b, a);
  let result: [number, number] = [a, b];
  if (cfg.operation === 'add') result = [a + c, b + d];
  else if (cfg.operation === 'multiply') result = [a * c - b * d, a * d + b * c];
  else if (cfg.operation === 'divide') {
    const den = c * c + d * d;
    result = den > 1e-9 ? [(a * c + b * d) / den, (b * c - a * d) / den] : [NaN, NaN];
  }
  const roots = computeRoots(cfg.z1, cfg.n);
  return {
    r1,
    theta1Deg: (theta1 * 180) / Math.PI,
    result,
    roots
  };
}

function mapConformal(fn: ConformalFn, x: number, y: number): [number, number] | null {
  if (fn === 'z^2') return [x * x - y * y, 2 * x * y];
  if (fn === '1/z') {
    const r2 = x * x + y * y;
    if (r2 < 0.08) return null;
    return [x / r2, -y / r2];
  }
  const ex = Math.exp(Math.max(-3, Math.min(2, x)));
  return [ex * Math.cos(y), ex * Math.sin(y)];
}

function ComplexLabView(props: ComplexConfig & { reveal?: PlaygroundReveal }) {
  const reveal: PlaygroundReveal = props.reveal === 'setup-only' ? 'setup-only' : 'explore';
  const [mode, setMode] = useState<ComplexMode>(props.mode);
  const [re1, setRe1] = useState(props.z1[0]);
  const [im1, setIm1] = useState(props.z1[1]);
  const [op, setOp] = useState<ComplexOp>(props.operation);
  const [nRoots, setNRoots] = useState(props.n);
  const [mapFn, setMapFn] = useState<ConformalFn>(props.mapFn);

  const cfg = useMemo<ComplexConfig>(
    () => (reveal === 'setup-only' ? props : { ...props, mode, z1: [re1, im1], operation: op, n: nRoots, mapFn }),
    [props, reveal, mode, re1, im1, op, nRoots, mapFn]
  );
  const analysis = useMemo(() => analyzeComplex(cfg), [cfg]);

  if (reveal === 'explore' && cfg.mode === 'conformal') {
    const W = 280;
    const H = 220;
    const cx = W / 2;
    const cy = H / 2;
    const unit = 32;
    const gridVals = [-1.5, -1, -0.5, 0, 0.5, 1, 1.5];

    const buildMappedPath = (fixed: number, varyX: boolean) => {
      let d = '';
      let penUp = true;
      for (let i = 0; i <= 40; i++) {
        const t = -1.6 + (3.2 * i) / 40;
        const pt = mapConformal(cfg.mapFn, varyX ? t : fixed, varyX ? fixed : t);
        if (!pt || Math.hypot(pt[0], pt[1]) > 5.5) {
          penUp = true;
          continue;
        }
        const sx = cx + pt[0] * unit;
        const sy = cy - pt[1] * unit;
        d += `${penUp ? 'M' : 'L'} ${sx.toFixed(1)},${sy.toFixed(1)} `;
        penUp = false;
      }
      return d;
    };

    return (
      <div className="mora-pg-stack">
        <div className="mora-pg-split">
          <svg className="mora-pg-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Domain z plane">
            <rect x="0" y="0" width={W} height={H} rx="12" fill="#F8FAFC" />
            <text x="12" y="18" fontSize="11" fontWeight="700" fill="#475569">z-plane</text>
            <line x1="12" y1={cy} x2={W - 12} y2={cy} stroke="#CBD5E1" />
            <line x1={cx} y1="12" x2={cx} y2={H - 12} stroke="#CBD5E1" />
            {gridVals.map(g => (
              <g key={`zg-${g}`}>
                <line x1={cx + g * unit} y1={cy - 1.6 * unit} x2={cx + g * unit} y2={cy + 1.6 * unit} stroke="#2563EB" opacity="0.65" />
                <line x1={cx - 1.6 * unit} y1={cy - g * unit} x2={cx + 1.6 * unit} y2={cy - g * unit} stroke="#7C3AED" opacity="0.65" />
              </g>
            ))}
          </svg>
          <svg className="mora-pg-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Image w plane">
            <rect x="0" y="0" width={W} height={H} rx="12" fill="#F8FAFC" />
            <text x="12" y="18" fontSize="11" fontWeight="700" fill="#475569">w = {cfg.mapFn}</text>
            <line x1="12" y1={cy} x2={W - 12} y2={cy} stroke="#CBD5E1" />
            <line x1={cx} y1="12" x2={cx} y2={H - 12} stroke="#CBD5E1" />
            {gridVals.map(g => (
              <g key={`wg-${g}`}>
                <path d={buildMappedPath(g, false)} fill="none" stroke="#2563EB" strokeWidth="1.5" />
                <path d={buildMappedPath(g, true)} fill="none" stroke="#7C3AED" strokeWidth="1.5" />
              </g>
            ))}
          </svg>
        </div>

        <div className="mora-pg-controls">
          <div className="mora-pg-row">
            <PlaygroundPills
              label="Complex lab mode"
              value={mode}
              onChange={setMode}
              options={[
                { value: 'polar', label: 'Polar & Ops' },
                { value: 'roots', label: 'n-th Roots' },
                { value: 'conformal', label: 'Conformal Map' }
              ]}
            />
            <PlaygroundPills
              label="Mapping w"
              value={mapFn}
              onChange={setMapFn}
              options={[
                { value: 'z^2', label: 'w = z²' },
                { value: '1/z', label: 'w = 1/z' },
                { value: 'exp(z)', label: 'w = e^z' }
              ]}
            />
          </div>
        </div>
      </div>
    );
  }

  const W = 540;
  const H = 260;
  const cx = W / 2;
  const cy = H / 2;
  const maxVal = Math.max(2.5, Math.abs(cfg.z1[0]), Math.abs(cfg.z1[1]), ...(reveal === 'explore' ? [Math.abs(analysis.result[0] || 0), Math.abs(analysis.result[1] || 0)] : []));
  const unit = Math.min(44, 96 / maxVal);
  const sx = (x: number) => cx + x * unit;
  const sy = (y: number) => cy - y * unit;

  return (
    <div className="mora-pg-stack">
      <svg className="mora-pg-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Argand complex plane">
        <rect x="0" y="0" width={W} height={H} rx="14" fill="#FFFFFF" />
        <line x1="24" y1={cy} x2={W - 24} y2={cy} stroke="#CBD5E1" strokeWidth="1.5" />
        <line x1={cx} y1="16" x2={cx} y2={H - 16} stroke="#CBD5E1" strokeWidth="1.5" />
        <text x={W - 36} y={cy - 6} fontSize="11" fill="#64748B">Re</text>
        <text x={cx + 8} y="24" fontSize="11" fill="#64748B">Im</text>

        {/* Explore overlays */}
        {reveal === 'explore' && cfg.mode === 'polar' && (
          <>
            <circle cx={cx} cy={cy} r={analysis.r1 * unit} fill="none" stroke="#DBEAFE" strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1={cx} y1={cy} x2={sx(cfg.z1[0])} y2={sy(cfg.z1[1])} stroke="#2563EB" strokeWidth="2.5" />
            {cfg.operation !== 'single' && (
              <>
                <line x1={cx} y1={cy} x2={sx(cfg.z2[0])} y2={sy(cfg.z2[1])} stroke="#F59E0B" strokeWidth="2" />
                <circle cx={sx(cfg.z2[0])} cy={sy(cfg.z2[1])} r="4.5" fill="#F59E0B" />
                {Number.isFinite(analysis.result[0]) && Number.isFinite(analysis.result[1]) && (
                  <>
                    <line x1={cx} y1={cy} x2={sx(analysis.result[0])} y2={sy(analysis.result[1])} stroke="#7C3AED" strokeWidth="2.5" />
                    <circle cx={sx(analysis.result[0])} cy={sy(analysis.result[1])} r="5.5" fill="#7C3AED" stroke="#FFFFFF" strokeWidth="1.5" />
                  </>
                )}
              </>
            )}
          </>
        )}

        {reveal === 'explore' && cfg.mode === 'roots' && (
          <>
            <circle cx={cx} cy={cy} r={Math.pow(analysis.r1, 1 / cfg.n) * unit} fill="none" stroke="#CBD5E1" strokeDasharray="4 3" strokeWidth="1.4" />
            <polygon
              points={analysis.roots.map(rt => `${sx(rt[0]).toFixed(1)},${sy(rt[1]).toFixed(1)}`).join(' ')}
              fill="rgba(124, 58, 237, 0.14)"
              stroke="#7C3AED"
              strokeWidth="2"
            />
            {analysis.roots.map((rt, idx) => (
              <circle key={`rt-${idx}`} cx={sx(rt[0])} cy={sy(rt[1])} r="4.5" fill="#7C3AED" stroke="#FFFFFF" strokeWidth="1.4" />
            ))}
          </>
        )}

        {/* Primary z1 marker (visible in both modes) */}
        <circle cx={sx(cfg.z1[0])} cy={sy(cfg.z1[1])} r="5.5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="1.5" />
        <text x={sx(cfg.z1[0]) + 8} y={sy(cfg.z1[1]) - 8} fontSize="11.5" fontWeight="700" fill="#1D4ED8">
          z₁ = {fmt(cfg.z1[0])} {cfg.z1[1] >= 0 ? '+' : '-'} {fmt(Math.abs(cfg.z1[1]))}i
        </text>
      </svg>

      {reveal === 'explore' ? (
        <>
          <div className="mora-pg-controls">
            <div className="mora-pg-row">
              <PlaygroundPills
                label="Complex lab mode"
                value={mode}
                onChange={setMode}
                options={[
                  { value: 'polar', label: 'Polar & Ops' },
                  { value: 'roots', label: 'n-th Roots' },
                  { value: 'conformal', label: 'Conformal Map' }
                ]}
              />
              {mode === 'polar' && (
                <PlaygroundPills
                  label="Complex operation"
                  value={op}
                  onChange={setOp}
                  options={[
                    { value: 'single', label: 'z₁ only' },
                    { value: 'add', label: 'z₁ + z₂' },
                    { value: 'multiply', label: 'z₁ · z₂' },
                    { value: 'divide', label: 'z₁ / z₂' }
                  ]}
                />
              )}
            </div>
            <PlaygroundSlider label="Re(z₁)" min={-3.5} max={3.5} step={0.1} value={re1} formatValue={v => fmt(v, 1)} onChange={setRe1} />
            <PlaygroundSlider label="Im(z₁)" min={-3.5} max={3.5} step={0.1} value={im1} formatValue={v => fmt(v, 1)} onChange={setIm1} />
            {mode === 'roots' && (
              <PlaygroundSlider label="Root degree n" min={2} max={8} step={1} value={nRoots} formatValue={v => String(v)} onChange={setNRoots} />
            )}
          </div>

          <PlaygroundStatRow
            items={[
              { label: '|z₁|', value: fmt(analysis.r1, 3), tone: 'accent' },
              { label: 'arg(z₁)', value: `${fmt(analysis.theta1Deg, 1)}°`, tone: 'neutral' },
              ...(mode === 'roots'
                ? [{ label: 'n-th root |w|', value: fmt(Math.pow(analysis.r1, 1 / cfg.n), 3), tone: 'ok' as const }]
                : cfg.operation !== 'single'
                  ? [{ label: 'Result w', value: `${fmt(analysis.result[0])} ${analysis.result[1] >= 0 ? '+' : '-'} ${fmt(Math.abs(analysis.result[1]))}i`, tone: 'ok' as const }]
                  : [])
            ]}
          />
        </>
      ) : (
        <p className="mora-pg-note">Inspect z₁ on the Argand plane before revealing modulus, angle, or roots.</p>
      )}
    </div>
  );
}

export const MATH_PLAYGROUNDS: readonly PlaygroundDefinition<any>[] = [
  {
    kind: 'calculus-explorer',
    title: 'Calculus Curve Explorer',
    domain: 'math',
    summary: 'Inspect secant-to-tangent derivatives, Riemann/Darboux sums, and epsilon–delta limits.',
    defaultReveal: { prompt: 'setup-only', explanation: 'explore' },
    validate: validateCalculusConfig,
    Component: CalculusExplorerView
  },
  {
    kind: 'matrix-plane',
    title: '2×2 Matrix Transformation Plane',
    domain: 'math',
    summary: 'Morph basis vectors, area determinant, unit circle ellipse, and real eigenvectors.',
    defaultReveal: { prompt: 'setup-only', explanation: 'explore' },
    validate: validateMatrixConfig,
    Component: MatrixPlaneView
  },
  {
    kind: 'complex-lab',
    title: 'Complex Plane & Conformal Lab',
    domain: 'math',
    summary: 'Explore Argand polar arithmetic, n-th roots polygons, and w = f(z) conformal grids.',
    defaultReveal: { prompt: 'setup-only', explanation: 'explore' },
    validate: validateComplexConfig,
    Component: ComplexLabView
  }
];

registerDomainPlaygrounds(MATH_PLAYGROUNDS);
