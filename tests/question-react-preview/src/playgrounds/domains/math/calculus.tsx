import { useMemo, useState } from 'react';
import { PlaygroundPills, PlaygroundSlider, PlaygroundStatRow } from '../../PlaygroundShell';
import type { PlaygroundDefinition, PlaygroundReveal } from '../../types';
import { asObj, clampNum, fmt } from './shared';

export type CalculusMode = 'derivative' | 'riemann' | 'darboux' | 'limit' | 'series';
export type CalculusFnId = 'x^2' | 'x^3-3x' | 'sin(x)' | 'cos(x)' | 'exp(x)' | 'ln(x)' | '1/x' | 'sqrt(x)' | 'poly';
export type CalculusSample = 'left' | 'midpoint' | 'right' | 'upper' | 'lower' | 'both';
export type SeriesType = 'p-series' | 'geometric' | 'alternating-p';

export interface CalculusConfig {
  mode: CalculusMode;
  fn: CalculusFnId;
  coeffs: [number, number, number, number];
  domain: [number, number];
  x0: number;
  h: number;
  a: number;
  b: number;
  n: number;
  sample: CalculusSample;
  epsilon: number;
  delta: number;
  seriesType: SeriesType;
  seriesParam: number;
  seriesN: number;
}

const VALID_FN_IDS: readonly CalculusFnId[] = ['x^2', 'x^3-3x', 'sin(x)', 'cos(x)', 'exp(x)', 'ln(x)', '1/x', 'sqrt(x)', 'poly'];
const VALID_SAMPLES: readonly CalculusSample[] = ['left', 'midpoint', 'right', 'upper', 'lower', 'both'];

export function evaluateFn(
  fn: CalculusFnId,
  x: number,
  coeffs: readonly [number, number, number, number] = [0, 1, 0, 0]
): { y: number; dy: number } {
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
    obj.mode === 'derivative' ||
    obj.mode === 'riemann' ||
    obj.mode === 'darboux' ||
    obj.mode === 'limit' ||
    obj.mode === 'series'
      ? obj.mode
      : 'derivative';
  const fn: CalculusFnId = VALID_FN_IDS.includes(obj.fn as CalculusFnId) ? (obj.fn as CalculusFnId) : 'x^2';
  const coeffs: [number, number, number, number] =
    Array.isArray(obj.coeffs) && obj.coeffs.length >= 4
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
  const n = Math.round(clampNum(obj.n, 2, 100, mode === 'darboux' ? 12 : 8));
  const sample: CalculusSample = VALID_SAMPLES.includes(obj.sample as CalculusSample)
    ? (obj.sample as CalculusSample)
    : mode === 'darboux'
      ? 'both'
      : 'both';
  const epsilon = clampNum(obj.epsilon, 0.1, 2.5, 0.8);
  const delta = clampNum(obj.delta, 0.05, 2.0, 0.4);
  const seriesType: SeriesType =
    obj.seriesType === 'geometric' || obj.seriesType === 'alternating-p' || obj.seriesType === 'p-series'
      ? obj.seriesType
      : 'p-series';
  const seriesParam =
    seriesType === 'geometric'
      ? clampNum(obj.seriesParam, -1.2, 1.2, 0.6)
      : clampNum(obj.seriesParam, -0.5, 4.0, 1.5);
  const seriesN = Math.round(clampNum(obj.seriesN, 5, 100, 24));

  return {
    mode,
    fn,
    coeffs,
    domain: [dMin, dMax],
    x0,
    h,
    a,
    b,
    n,
    sample,
    epsilon,
    delta,
    seriesType,
    seriesParam,
    seriesN
  };
}

export interface PartitionInterval {
  xL: number;
  xR: number;
  yMin: number;
  yMax: number;
  ySample: number;
}

export interface CalculusSummary {
  riemannSum: number;
  lowerDarboux: number;
  upperDarboux: number;
  exactIntegral: number;
  partitions: PartitionInterval[];
  fX0: number;
  exactSlope: number;
  secantSlope: number;
  limitValid: boolean;
  firstBreachX: number | null;
  firstBreachY: number | null;
}

export function computeCalculusSummary(cfg: CalculusConfig): CalculusSummary {
  const { fn, coeffs, a, b, n, sample, x0, h, epsilon, delta } = cfg;
  const evalY = (x: number) => evaluateFn(fn, x, coeffs).y;

  const M = 240;
  const stepS = (b - a) / M;
  let simp = evalY(a) + evalY(b);
  for (let i = 1; i < M; i++) {
    const x = a + i * stepS;
    const y = evalY(x);
    simp += (Number.isFinite(y) ? y : 0) * (i % 2 === 0 ? 2 : 4);
  }
  const exactIntegral = (simp * stepS) / 3;

  const dx = (b - a) / n;
  let riemannSum = 0;
  let lowerDarboux = 0;
  let upperDarboux = 0;
  const partitions: PartitionInterval[] = [];
  const innerSamples = n > 50 ? 6 : 12;

  for (let i = 0; i < n; i++) {
    const xL = a + i * dx;
    const xR = xL + dx;
    const xs = sample === 'left' ? xL : sample === 'right' ? xR : (xL + xR) / 2;
    const ys = evalY(xs);
    riemannSum += (Number.isFinite(ys) ? ys : 0) * dx;
    let mn = Infinity;
    let mx = -Infinity;
    for (let k = 0; k <= innerSamples; k++) {
      const yk = evalY(xL + (dx * k) / innerSamples);
      if (!Number.isFinite(yk)) continue;
      if (yk < mn) mn = yk;
      if (yk > mx) mx = yk;
    }
    const yMinSafe = Number.isFinite(mn) ? mn : 0;
    const yMaxSafe = Number.isFinite(mx) ? mx : 0;
    lowerDarboux += yMinSafe * dx;
    upperDarboux += yMaxSafe * dx;
    partitions.push({
      xL,
      xR,
      yMin: yMinSafe,
      yMax: yMaxSafe,
      ySample: Number.isFinite(ys) ? ys : 0
    });
  }

  const p0 = evaluateFn(fn, x0, coeffs);
  const y1 = evalY(x0 + h);
  const secantSlope = Number.isFinite(p0.y) && Number.isFinite(y1) ? (y1 - p0.y) / h : NaN;

  let limitValid = Number.isFinite(p0.y);
  let firstBreachX: number | null = null;
  let firstBreachY: number | null = null;
  if (limitValid) {
    let bestDist = Infinity;
    for (let i = -120; i <= 120; i++) {
      if (i === 0) continue;
      const x = x0 + (i / 120) * delta;
      const y = evalY(x);
      if (!Number.isFinite(y) || Math.abs(y - p0.y) >= epsilon) {
        limitValid = false;
        const d = Math.abs(x - x0);
        if (d < bestDist) {
          bestDist = d;
          firstBreachX = x;
          firstBreachY = y;
        }
      }
    }
  }

  return {
    riemannSum,
    lowerDarboux,
    upperDarboux,
    exactIntegral,
    partitions,
    fX0: p0.y,
    exactSlope: p0.dy,
    secantSlope,
    limitValid,
    firstBreachX,
    firstBreachY
  };
}

export interface SeriesAnalysis {
  verdict: 'Convergent' | 'Absolutely Convergent' | 'Conditionally Convergent' | 'Divergent';
  tone: 'ok' | 'warn' | 'danger';
  partialSums: number[];
  absSums: number[];
  terms: number[];
  lastTerm: number;
  limitNote: string;
  exactOrBound: string;
}

export function analyzeSeries(type: SeriesType, param: number, N: number): SeriesAnalysis {
  const partialSums: number[] = [];
  const absSums: number[] = [];
  const terms: number[] = [];
  let s = 0;
  let sa = 0;

  for (let k = 1; k <= N; k++) {
    let term = 0;
    if (type === 'p-series') term = 1 / Math.pow(k, param);
    else if (type === 'geometric') term = Math.pow(param, k - 1);
    else term = ((k % 2 === 1 ? 1 : -1) / Math.pow(k, param));

    terms.push(term);
    s += term;
    sa += Math.abs(term);
    partialSums.push(s);
    absSums.push(sa);
  }

  const lastTerm = terms[terms.length - 1] ?? 0;

  if (type === 'p-series') {
    if (param > 1 + 1e-6) {
      const bound = 1 + 1 / (param - 1);
      return {
        verdict: 'Convergent',
        tone: 'ok',
        partialSums,
        absSums,
        terms,
        lastTerm,
        limitNote: `p = ${fmt(param)} > 1: ∫₁^∞ x⁻ᵖ dx = ${fmt(1 / (param - 1), 3)} converges.`,
        exactOrBound: `S ≤ ${fmt(bound, 3)}`
      };
    }
    return {
      verdict: 'Divergent',
      tone: 'danger',
      partialSums,
      absSums,
      terms,
      lastTerm,
      limitNote: `p = ${fmt(param)} ≤ 1: ∫₁^∞ x⁻ᵖ dx diverges (harmonic boundary p = 1).`,
      exactOrBound: '→ +∞'
    };
  }

  if (type === 'geometric') {
    if (Math.abs(param) < 1 - 1e-6) {
      return {
        verdict: 'Convergent',
        tone: 'ok',
        partialSums,
        absSums,
        terms,
        lastTerm,
        limitNote: `|r| = ${fmt(Math.abs(param))} < 1: converges to 1 / (1 − r).`,
        exactOrBound: `L = ${fmt(1 / (1 - param), 4)}`
      };
    }
    return {
      verdict: 'Divergent',
      tone: 'danger',
      partialSums,
      absSums,
      terms,
      lastTerm,
      limitNote: `|r| = ${fmt(Math.abs(param))} ≥ 1: aₙ ↛ 0, so n-th term test fails.`,
      exactOrBound: 'Diverges'
    };
  }

  if (param > 1 + 1e-6) {
    return {
      verdict: 'Absolutely Convergent',
      tone: 'ok',
      partialSums,
      absSums,
      terms,
      lastTerm,
      limitNote: `p = ${fmt(param)} > 1: both ∑aₙ and ∑|aₙ| converge.`,
      exactOrBound: `∑|aₙ| ≤ ${fmt(1 + 1 / (param - 1), 3)}`
    };
  }
  if (param > 1e-6) {
    return {
      verdict: 'Conditionally Convergent',
      tone: 'warn',
      partialSums,
      absSums,
      terms,
      lastTerm,
      limitNote: `0 < p = ${fmt(param)} ≤ 1: alternating ∑aₙ converges by Leibniz, but ∑|aₙ| diverges!`,
      exactOrBound: 'Conditional'
    };
  }
  return {
    verdict: 'Divergent',
    tone: 'danger',
    partialSums,
    absSums,
    terms,
    lastTerm,
    limitNote: `p = ${fmt(param)} ≤ 0: terms fail lim aₙ = 0.`,
    exactOrBound: 'Diverges'
  };
}

function buildStepPolygonPath(
  parts: PartitionInterval[],
  pick: (p: PartitionInterval) => number,
  px: (x: number) => number,
  py: (y: number) => number
): string {
  if (!parts.length) return '';
  const baseY = py(0).toFixed(1);
  let d = `M ${px(parts[0].xL).toFixed(1)},${baseY} `;
  for (const p of parts) {
    const yStr = py(pick(p)).toFixed(1);
    d += `L ${px(p.xL).toFixed(1)},${yStr} L ${px(p.xR).toFixed(1)},${yStr} `;
  }
  d += `L ${px(parts[parts.length - 1].xR).toFixed(1)},${baseY} Z`;
  return d;
}

function SeriesExplorerSubView({
  seriesType,
  seriesParam,
  seriesN,
  setSeriesType,
  setSeriesParam,
  setSeriesN,
  reveal
}: {
  seriesType: SeriesType;
  seriesParam: number;
  seriesN: number;
  setSeriesType: (t: SeriesType) => void;
  setSeriesParam: (v: number) => void;
  setSeriesN: (v: number) => void;
  reveal: PlaygroundReveal;
}) {
  const safeParam =
    seriesType === 'geometric' ? clampNum(seriesParam, -1.2, 1.2, 0.6) : clampNum(seriesParam, -0.5, 4, 1.5);
  const analysis = useMemo(() => analyzeSeries(seriesType, safeParam, seriesN), [seriesType, safeParam, seriesN]);

  const W = 640;
  const H = 250;
  const padX = 52;
  const padY = 26;
  const allVals = [0, ...analysis.partialSums, ...(seriesType === 'alternating-p' ? analysis.absSums : [])];
  const minY = Math.min(...allVals);
  const maxY = Math.max(1.2, ...allVals);
  const rangeY = Math.max(0.5, maxY - minY);
  const px = (k: number) => padX + ((k - 1) / Math.max(1, seriesN - 1)) * (W - 2 * padX);
  const py = (y: number) => H - padY - ((y - minY) / rangeY) * (H - 2 * padY);

  const partialPath = analysis.partialSums
    .map((v, idx) => `${idx === 0 ? 'M' : 'L'} ${px(idx + 1).toFixed(1)},${py(v).toFixed(1)}`)
    .join(' ');
  const absPath = analysis.absSums
    .map((v, idx) => `${idx === 0 ? 'M' : 'L'} ${px(idx + 1).toFixed(1)},${py(v).toFixed(1)}`)
    .join(' ');

  return (
    <div className="mora-pg-stack">
      <svg className="mora-pg-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Infinite series partial sums and integral test plot">
        <rect x="0" y="0" width={W} height={H} rx="14" fill="#FFFFFF" />
        <line x1={padX} y1={py(0)} x2={W - padX} y2={py(0)} stroke="#CBD5E1" strokeWidth="1.4" />
        <line x1={padX} y1={padY} x2={padX} y2={H - padY} stroke="#CBD5E1" strokeWidth="1.4" />

        {reveal === 'explore' && (
          <>
            {seriesType === 'alternating-p' && (
              <path d={absPath} fill="none" stroke="#F59E0B" strokeWidth="2" strokeDasharray="5 4" />
            )}
            <path d={partialPath} fill="none" stroke={analysis.tone === 'danger' ? '#DC2626' : '#2563EB'} strokeWidth="2.6" />
            {seriesN <= 35 &&
              analysis.partialSums.map((v, idx) => (
                <circle
                  key={`sn-${idx}`}
                  cx={px(idx + 1)}
                  cy={py(v)}
                  r="3.2"
                  fill={analysis.tone === 'danger' ? '#DC2626' : '#2563EB'}
                />
              ))}
          </>
        )}
        <text x={padX + 8} y="20" fontSize="11" fontWeight="700" fill="#475569">
          {seriesType === 'p-series'
            ? `∑ 1 / k^(${fmt(safeParam)}) (N = ${seriesN})`
            : seriesType === 'geometric'
              ? `∑ (${fmt(safeParam)})^k (N = ${seriesN})`
              : `∑ (−1)^(k−1) / k^(${fmt(safeParam)}) (N = ${seriesN})`}
        </text>
      </svg>

      {reveal === 'explore' ? (
        <>
          <div className="mora-pg-alert" role="status" data-tone={analysis.tone}>
            <strong>{analysis.verdict}:</strong> {analysis.limitNote}
          </div>
          <div className="mora-pg-controls">
            <div className="mora-pg-row">
              <PlaygroundPills
                label="Series family"
                value={seriesType}
                onChange={nextType => {
                  setSeriesType(nextType);
                  setSeriesParam(nextType === 'geometric' ? 0.6 : 1.2);
                }}
                options={[
                  { value: 'p-series', label: 'p-Series ∑1/kᵖ' },
                  { value: 'geometric', label: 'Geometric ∑rᵏ' },
                  { value: 'alternating-p', label: 'Alternating (−1)ᵏ⁻¹/kᵖ' }
                ]}
              />
            </div>
            <PlaygroundSlider
              label={seriesType === 'geometric' ? 'Ratio r' : 'Exponent p'}
              min={seriesType === 'geometric' ? -1.15 : -0.4}
              max={seriesType === 'geometric' ? 1.15 : 3.5}
              step={0.05}
              value={safeParam}
              formatValue={v => fmt(v)}
              onChange={setSeriesParam}
            />
            <PlaygroundSlider
              label="Terms N"
              min={5}
              max={100}
              step={1}
              value={seriesN}
              formatValue={v => String(v)}
              onChange={setSeriesN}
            />
          </div>
          <PlaygroundStatRow
            items={[
              { label: `Partial Sum S_${seriesN}`, value: fmt(analysis.partialSums[seriesN - 1] ?? 0, 4), tone: 'accent' },
              { label: `a_${seriesN}`, value: fmt(analysis.lastTerm, 5), tone: 'neutral' },
              { label: 'Bound / Limit', value: analysis.exactOrBound, tone: analysis.tone }
            ]}
          />
        </>
      ) : (
        <p className="mora-pg-note">Inspect the series terms and test convergence criteria before checking.</p>
      )}
    </div>
  );
}

export function CalculusExplorerView(props: CalculusConfig & { reveal?: PlaygroundReveal }) {
  const reveal: PlaygroundReveal = props.reveal === 'setup-only' ? 'setup-only' : 'explore';
  const [mode, setMode] = useState<CalculusMode>(props.mode);
  const [fn, setFn] = useState<CalculusFnId>(props.fn);
  const [x0, setX0] = useState(props.x0);
  const [h, setH] = useState(props.h);
  const [n, setN] = useState(props.n);
  const [sample, setSample] = useState<CalculusSample>(props.sample);
  const [epsilon, setEpsilon] = useState(props.epsilon);
  const [delta, setDelta] = useState(props.delta);
  const [seriesType, setSeriesType] = useState<SeriesType>(props.seriesType);
  const [seriesParam, setSeriesParam] = useState(props.seriesParam);
  const [seriesN, setSeriesN] = useState(props.seriesN);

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
            delta,
            seriesType,
            seriesParam,
            seriesN
          },
    [props, reveal, mode, fn, x0, h, n, sample, epsilon, delta, seriesType, seriesParam, seriesN]
  );

  const summary = useMemo(() => computeCalculusSummary(cfg), [cfg]);

  const W = 640;
  const H = 260;
  const padX = 48;
  const padY = 26;
  const [xMin, xMax] = cfg.domain;

  const curvePts = useMemo(() => {
    const pts: { x: number; y: number }[] = [];
    for (let i = 0; i <= 200; i++) {
      const x = xMin + ((xMax - xMin) * i) / 200;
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

  const isSumMode = cfg.mode === 'riemann' || cfg.mode === 'darboux';
  const showUpper = cfg.sample === 'upper' || cfg.sample === 'both';
  const showLower = cfg.sample === 'lower' || cfg.sample === 'both';
  const showSample = cfg.sample === 'left' || cfg.sample === 'midpoint' || cfg.sample === 'right';

  // Escaping curve segments inside delta strip for limit breach feedback
  const breachSegmentPath = useMemo(() => {
    if (reveal !== 'explore' || cfg.mode !== 'limit' || summary.limitValid || !Number.isFinite(summary.fX0)) return '';
    let d = '';
    let penUp = true;
    for (let i = 0; i <= 120; i++) {
      const x = cfg.x0 - cfg.delta + (2 * cfg.delta * i) / 120;
      const y = evaluateFn(cfg.fn, x, cfg.coeffs).y;
      const out = !Number.isFinite(y) || Math.abs(y - summary.fX0) >= cfg.epsilon;
      if (!out || !Number.isFinite(y)) {
        penUp = true;
        continue;
      }
      d += `${penUp ? 'M' : 'L'} ${px(x).toFixed(1)},${py(y).toFixed(1)} `;
      penUp = false;
    }
    return d;
  }, [reveal, cfg, summary, xMin, xMax, yMin, yMax]);

  if (cfg.mode === 'series') {
    return (
      <div className="mora-pg-stack">
        {reveal === 'explore' && (
          <div className="mora-pg-row">
            <PlaygroundPills
              label="Calculus mode"
              value={mode}
              onChange={setMode}
              options={[
                { value: 'derivative', label: 'Derivative' },
                { value: 'darboux', label: 'Upper/Lower Sums' },
                { value: 'limit', label: 'ε–δ Limit' },
                { value: 'series', label: 'Series & Integral Test' }
              ]}
            />
          </div>
        )}
        <SeriesExplorerSubView
          seriesType={seriesType}
          seriesParam={seriesParam}
          seriesN={seriesN}
          setSeriesType={setSeriesType}
          setSeriesParam={setSeriesParam}
          setSeriesN={setSeriesN}
          reveal={reveal}
        />
      </div>
    );
  }

  return (
    <div className="mora-pg-stack">
      <svg className="mora-pg-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Calculus curve explorer">
        <rect x="0" y="0" width={W} height={H} rx="14" fill="#FFFFFF" />

        {yMin <= 0 && yMax >= 0 && (
          <line x1={padX} y1={py(0)} x2={W - padX} y2={py(0)} stroke="#CBD5E1" strokeWidth="1.5" />
        )}
        {xMin <= 0 && xMax >= 0 && (
          <line x1={px(0)} y1={padY} x2={px(0)} y2={H - padY} stroke="#CBD5E1" strokeWidth="1.5" />
        )}

        {/* Riemann & Darboux sums (uses fast step polygon when n > 40) */}
        {reveal === 'explore' && isSumMode && (
          <>
            {showUpper &&
              (cfg.n > 40 ? (
                <path
                  d={buildStepPolygonPath(summary.partitions, p => p.yMax, px, py)}
                  fill="rgba(245, 158, 11, 0.22)"
                  stroke="#D97706"
                  strokeWidth="0.9"
                />
              ) : (
                summary.partitions.map((p, i) => (
                  <rect
                    key={`u-${i}`}
                    x={px(p.xL)}
                    y={Math.min(py(0), py(p.yMax))}
                    width={Math.max(1, px(p.xR) - px(p.xL))}
                    height={Math.abs(py(p.yMax) - py(0))}
                    fill="rgba(245, 158, 11, 0.18)"
                    stroke="#D97706"
                    strokeWidth="1"
                  />
                ))
              ))}
            {showLower &&
              (cfg.n > 40 ? (
                <path
                  d={buildStepPolygonPath(summary.partitions, p => p.yMin, px, py)}
                  fill="rgba(22, 163, 74, 0.24)"
                  stroke="#16A34A"
                  strokeWidth="0.9"
                />
              ) : (
                summary.partitions.map((p, i) => (
                  <rect
                    key={`l-${i}`}
                    x={px(p.xL)}
                    y={Math.min(py(0), py(p.yMin))}
                    width={Math.max(1, px(p.xR) - px(p.xL))}
                    height={Math.abs(py(p.yMin) - py(0))}
                    fill="rgba(22, 163, 74, 0.2)"
                    stroke="#16A34A"
                    strokeWidth="1"
                  />
                ))
              ))}
            {showSample &&
              (cfg.n > 40 ? (
                <path
                  d={buildStepPolygonPath(summary.partitions, p => p.ySample, px, py)}
                  fill="rgba(59, 91, 255, 0.2)"
                  stroke="#3B5BFF"
                  strokeWidth="0.9"
                />
              ) : (
                summary.partitions.map((p, i) => (
                  <rect
                    key={`s-${i}`}
                    x={px(p.xL)}
                    y={Math.min(py(0), py(p.ySample))}
                    width={Math.max(1, px(p.xR) - px(p.xL))}
                    height={Math.abs(py(p.ySample) - py(0))}
                    fill="rgba(59, 91, 255, 0.18)"
                    stroke="#3B5BFF"
                    strokeWidth="1"
                  />
                ))
              ))}
          </>
        )}

        {/* Epsilon-delta limit box + breach animation */}
        {reveal === 'explore' && cfg.mode === 'limit' && Number.isFinite(summary.fX0) && (
          <>
            <rect
              x={padX}
              y={py(summary.fX0 + cfg.epsilon)}
              width={W - 2 * padX}
              height={Math.max(2, py(summary.fX0 - cfg.epsilon) - py(summary.fX0 + cfg.epsilon))}
              fill={summary.limitValid ? 'rgba(34, 197, 94, 0.14)' : 'rgba(239, 68, 68, 0.12)'}
            />
            <rect
              x={px(cfg.x0 - cfg.delta)}
              y={padY}
              width={Math.max(2, px(cfg.x0 + cfg.delta) - px(cfg.x0 - cfg.delta))}
              height={H - 2 * padY}
              fill="rgba(59, 130, 246, 0.11)"
            />
            <rect
              className={summary.limitValid ? undefined : 'mora-pg-box-breach'}
              x={px(cfg.x0 - cfg.delta)}
              y={py(summary.fX0 + cfg.epsilon)}
              width={Math.max(2, px(cfg.x0 + cfg.delta) - px(cfg.x0 - cfg.delta))}
              height={Math.max(2, py(summary.fX0 - cfg.epsilon) - py(summary.fX0 + cfg.epsilon))}
              fill="none"
              stroke={summary.limitValid ? '#16A34A' : '#DC2626'}
              strokeWidth="2"
              strokeDasharray={summary.limitValid ? undefined : '5 3'}
            />
          </>
        )}

        <path d={curvePath} fill="none" stroke="#140404" strokeWidth="2.6" strokeLinecap="round" />

        {breachSegmentPath && <path d={breachSegmentPath} fill="none" stroke="#DC2626" strokeWidth="3.6" strokeLinecap="round" />}
        {reveal === 'explore' &&
          cfg.mode === 'limit' &&
          !summary.limitValid &&
          summary.firstBreachX !== null &&
          summary.firstBreachY !== null &&
          Number.isFinite(summary.firstBreachY) && (
            <circle
              className="mora-pg-breach-dot"
              cx={px(summary.firstBreachX)}
              cy={py(summary.firstBreachY)}
              r="6"
              fill="#DC2626"
              stroke="#FFFFFF"
              strokeWidth="2"
            />
          )}

        {(cfg.mode === 'derivative' || cfg.mode === 'limit') && Number.isFinite(summary.fX0) && (
          <circle cx={px(cfg.x0)} cy={py(summary.fX0)} r="5" fill="#7C3AED" stroke="#FFFFFF" strokeWidth="1.5" />
        )}
        {isSumMode && (
          <>
            <line x1={px(cfg.a)} y1={padY} x2={px(cfg.a)} y2={H - padY} stroke="#64748B" strokeDasharray="3 3" strokeWidth="1.2" />
            <line x1={px(cfg.b)} y1={padY} x2={px(cfg.b)} y2={H - padY} stroke="#64748B" strokeDasharray="3 3" strokeWidth="1.2" />
          </>
        )}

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
          {cfg.mode === 'limit' && (
            <div className="mora-pg-alert" role="status" data-tone={summary.limitValid ? 'ok' : 'danger'}>
              {summary.limitValid
                ? `Inside ε-box ✓ Every x within ±${fmt(cfg.delta)} of x₀ stays inside ε = ±${fmt(cfg.epsilon)}.`
                : `Escapes ε-box at x = ${fmt(summary.firstBreachX ?? cfg.x0)}! Shrink δ to bring the red curve back inside the ε-band.`}
            </div>
          )}

          <div className="mora-pg-controls">
            <div className="mora-pg-row">
              <PlaygroundPills
                label="Calculus mode"
                value={mode}
                onChange={setMode}
                options={[
                  { value: 'derivative', label: 'Derivative' },
                  { value: 'darboux', label: 'Upper/Lower Sums' },
                  { value: 'limit', label: 'ε–δ Limit' },
                  { value: 'series', label: 'Series & Integral Test' }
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
                <PlaygroundSlider label="Partitions n" min={2} max={100} step={1} value={n} formatValue={v => String(v)} onChange={setN} />
                <PlaygroundPills
                  label="Partition view"
                  value={sample}
                  onChange={setSample}
                  options={[
                    { value: 'both', label: 'Upper & Lower' },
                    { value: 'upper', label: 'Upper U' },
                    { value: 'lower', label: 'Lower L' },
                    { value: 'midpoint', label: 'Midpoint' }
                  ]}
                />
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
          {isSumMode && (
            <PlaygroundStatRow
              items={[
                { label: 'Lower L(f,P)', value: fmt(summary.lowerDarboux, 3), tone: 'ok' },
                { label: 'Upper U(f,P)', value: fmt(summary.upperDarboux, 3), tone: 'warn' },
                { label: 'Gap U − L', value: fmt(summary.upperDarboux - summary.lowerDarboux, 4), tone: summary.upperDarboux - summary.lowerDarboux < 0.15 ? 'ok' : 'accent' },
                { label: 'Exact ∫f(x)dx', value: fmt(summary.exactIntegral, 3), tone: 'neutral' }
              ]}
            />
          )}
          {mode === 'limit' && (
            <PlaygroundStatRow
              items={[
                { label: 'Target f(x₀)', value: fmt(summary.fX0, 3), tone: 'neutral' },
                { label: 'δ check', value: summary.limitValid ? 'Inside ε-box ✓' : 'Out of box ✗', tone: summary.limitValid ? 'ok' : 'danger' }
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

export const CALCULUS_PLAYGROUND_DEF: PlaygroundDefinition<CalculusConfig> = {
  kind: 'calculus-explorer',
  title: 'Calculus, Limits & Series Explorer',
  domain: 'math',
  summary: 'Explore secant/tangent derivatives, Upper/Lower Darboux sums up to n=100, ε–δ bounds, and infinite series convergence.',
  defaultReveal: { prompt: 'setup-only', explanation: 'explore' },
  validate: validateCalculusConfig,
  Component: CalculusExplorerView
};
