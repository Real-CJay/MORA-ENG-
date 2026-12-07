import { useMemo, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { PlaygroundPills, PlaygroundSlider, PlaygroundStatRow, PlaygroundToggle } from '../../PlaygroundShell';
import type { PlaygroundDefinition, PlaygroundReveal } from '../../types';
import { asObj, clampNum, fmt } from './shared';

export type ComplexMode = 'polar' | 'roots' | 'conformal';
export type ComplexOp = 'single' | 'add' | 'subtract' | 'multiply' | 'divide' | 'conjugate' | 'reciprocal' | 'power';
export type ConformalFn = 'z^2' | '1/z' | 'exp(z)';

export interface ComplexConfig {
  mode: ComplexMode;
  z1: [number, number];
  z2: [number, number];
  operation: ComplexOp;
  n: number;
  powerK: number;
  mapFn: ConformalFn;
  snapTargets: [number, number][];
  enableSnap: boolean;
}

const VALID_OPS: readonly ComplexOp[] = ['single', 'add', 'subtract', 'multiply', 'divide', 'conjugate', 'reciprocal', 'power'];

export function validateComplexConfig(raw: unknown): ComplexConfig {
  const obj = asObj(raw);
  const mode: ComplexMode = obj.mode === 'polar' || obj.mode === 'roots' || obj.mode === 'conformal' ? obj.mode : 'polar';
  const z1Raw = Array.isArray(obj.z1) ? obj.z1 : [1.5, 1.5];
  const z2Raw = Array.isArray(obj.z2) ? obj.z2 : [1, 1];
  const operation: ComplexOp = VALID_OPS.includes(obj.operation as ComplexOp) ? (obj.operation as ComplexOp) : 'multiply';
  const mapFn: ConformalFn = obj.mapFn === 'z^2' || obj.mapFn === '1/z' || obj.mapFn === 'exp(z)' ? obj.mapFn : 'z^2';

  const snapTargets: [number, number][] = [];
  if (Array.isArray(obj.snapTargets)) {
    for (const item of obj.snapTargets.slice(0, 12)) {
      if (Array.isArray(item) && item.length >= 2) {
        snapTargets.push([clampNum(item[0], -4, 4, 0), clampNum(item[1], -4, 4, 0)]);
      }
    }
  }

  return {
    mode,
    z1: [clampNum(z1Raw[0], -4, 4, 1.5), clampNum(z1Raw[1], -4, 4, 1.5)],
    z2: [clampNum(z2Raw[0], -4, 4, 1), clampNum(z2Raw[1], -4, 4, 1)],
    operation,
    n: Math.round(clampNum(obj.n, 2, 8, 4)),
    powerK: Math.round(clampNum(obj.powerK, 2, 6, 3)),
    mapFn,
    snapTargets,
    enableSnap: obj.enableSnap !== false && snapTargets.length > 0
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
  else if (cfg.operation === 'subtract') result = [a - c, b - d];
  else if (cfg.operation === 'multiply') result = [a * c - b * d, a * d + b * c];
  else if (cfg.operation === 'divide') {
    const den = c * c + d * d;
    result = den > 1e-9 ? [(a * c + b * d) / den, (b * c - a * d) / den] : [NaN, NaN];
  } else if (cfg.operation === 'conjugate') {
    result = [a, -b];
  } else if (cfg.operation === 'reciprocal') {
    const den = a * a + b * b;
    result = den > 1e-9 ? [a / den, -b / den] : [NaN, NaN];
  } else if (cfg.operation === 'power') {
    const rk = Math.pow(r1, cfg.powerK);
    const ak = theta1 * cfg.powerK;
    result = [rk * Math.cos(ak), rk * Math.sin(ak)];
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

export function ComplexLabView(props: ComplexConfig & { reveal?: PlaygroundReveal }) {
  const reveal: PlaygroundReveal = props.reveal === 'setup-only' ? 'setup-only' : 'explore';
  const [mode, setMode] = useState<ComplexMode>(props.mode);
  const [z1, setZ1] = useState<[number, number]>(props.z1);
  const [z2, setZ2] = useState<[number, number]>(props.z2);
  const [op, setOp] = useState<ComplexOp>(props.operation);
  const [nRoots, setNRoots] = useState(props.n);
  const [powerK, setPowerK] = useState(props.powerK);
  const [mapFn, setMapFn] = useState<ConformalFn>(props.mapFn);
  const [snapOn, setSnapOn] = useState(props.enableSnap);
  const [dragWhich, setDragWhich] = useState<'z1' | 'z2' | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const cfg = useMemo<ComplexConfig>(
    () =>
      reveal === 'setup-only'
        ? props
        : {
            ...props,
            mode,
            z1,
            z2,
            operation: op,
            n: nRoots,
            powerK,
            mapFn,
            enableSnap: snapOn
          },
    [props, reveal, mode, z1, z2, op, nRoots, powerK, mapFn, snapOn]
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
  const isBinary = cfg.operation === 'add' || cfg.operation === 'subtract' || cfg.operation === 'multiply' || cfg.operation === 'divide';
  const maxVal = Math.max(
    3,
    Math.abs(cfg.z1[0]),
    Math.abs(cfg.z1[1]),
    ...(reveal === 'explore' ? [Math.abs(cfg.z2[0]), Math.abs(cfg.z2[1]), Math.min(5, Math.abs(analysis.result[0] || 0)), Math.min(5, Math.abs(analysis.result[1] || 0))] : [])
  );
  const unit = Math.min(42, 96 / maxVal);
  const sx = (x: number) => cx + x * unit;
  const sy = (y: number) => cy - y * unit;

  const snapIfNeeded = (x: number, y: number): [number, number] => {
    if (snapOn && cfg.snapTargets.length > 0) {
      for (const [tx, ty] of cfg.snapTargets) {
        if (Math.hypot(x - tx, y - ty) <= 0.18) {
          return [tx, ty];
        }
      }
    }
    return [Number(x.toFixed(2)), Number(y.toFixed(2))];
  };

  const onSvgMove = (e: PointerEvent<SVGSVGElement>) => {
    if (reveal !== 'explore' || !dragWhich || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const pxPos = ((e.clientX - rect.left) / rect.width) * W;
    const pyPos = ((e.clientY - rect.top) / rect.height) * H;
    const wx = clampNum((pxPos - cx) / unit, -4, 4, 0);
    const wy = clampNum((cy - pyPos) / unit, -4, 4, 0);
    const snapped = snapIfNeeded(wx, wy);
    if (dragWhich === 'z1') setZ1(snapped);
    else setZ2(snapped);
  };

  return (
    <div className="mora-pg-stack">
      <svg
        ref={svgRef}
        className="mora-pg-svg"
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="Argand complex plane"
        style={{ touchAction: reveal === 'explore' ? 'none' : undefined }}
        onPointerMove={onSvgMove}
        onPointerUp={() => setDragWhich(null)}
        onPointerLeave={() => setDragWhich(null)}
      >
        <rect x="0" y="0" width={W} height={H} rx="14" fill="#FFFFFF" />
        <line x1="24" y1={cy} x2={W - 24} y2={cy} stroke="#CBD5E1" strokeWidth="1.5" />
        <line x1={cx} y1="16" x2={cx} y2={H - 16} stroke="#CBD5E1" strokeWidth="1.5" />
        <text x={W - 36} y={cy - 6} fontSize="11" fill="#64748B">Re</text>
        <text x={cx + 8} y="24" fontSize="11" fill="#64748B">Im</text>

        {/* Optional snap targets */}
        {reveal === 'explore' &&
          snapOn &&
          cfg.snapTargets.map(([tx, ty], idx) => (
            <circle key={`snap-${idx}`} cx={sx(tx)} cy={sy(ty)} r="8" fill="none" stroke="#94A3B8" strokeDasharray="3 2" strokeWidth="1.3" />
          ))}

        {reveal === 'explore' && cfg.mode === 'polar' && (
          <>
            <circle cx={cx} cy={cy} r={analysis.r1 * unit} fill="none" stroke="#DBEAFE" strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1={cx} y1={cy} x2={sx(cfg.z1[0])} y2={sy(cfg.z1[1])} stroke="#2563EB" strokeWidth="2.5" />
            {isBinary && (
              <>
                <line x1={cx} y1={cy} x2={sx(cfg.z2[0])} y2={sy(cfg.z2[1])} stroke="#F59E0B" strokeWidth="2.2" />
                {cfg.operation === 'add' && (
                  <polygon
                    points={`${sx(0)},${sy(0)} ${sx(cfg.z1[0])},${sy(cfg.z1[1])} ${sx(analysis.result[0])},${sy(analysis.result[1])} ${sx(cfg.z2[0])},${sy(cfg.z2[1])}`}
                    fill="rgba(124, 58, 237, 0.08)"
                    stroke="#CBD5E1"
                    strokeDasharray="3 3"
                  />
                )}
                <circle
                  cx={sx(cfg.z2[0])}
                  cy={sy(cfg.z2[1])}
                  r="6"
                  fill="#F59E0B"
                  stroke="#FFFFFF"
                  strokeWidth="1.6"
                  style={{ cursor: 'grab' }}
                  onPointerDown={e => {
                    e.currentTarget.setPointerCapture?.(e.pointerId);
                    setDragWhich('z2');
                  }}
                />
              </>
            )}
            {cfg.operation !== 'single' && Number.isFinite(analysis.result[0]) && Number.isFinite(analysis.result[1]) && (
              <>
                <line x1={cx} y1={cy} x2={sx(analysis.result[0])} y2={sy(analysis.result[1])} stroke="#7C3AED" strokeWidth="2.5" />
                <circle cx={sx(analysis.result[0])} cy={sy(analysis.result[1])} r="5.5" fill="#7C3AED" stroke="#FFFFFF" strokeWidth="1.5" />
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

        <circle
          cx={sx(cfg.z1[0])}
          cy={sy(cfg.z1[1])}
          r="6.5"
          fill="#2563EB"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          style={{ cursor: reveal === 'explore' ? 'grab' : 'default' }}
          onPointerDown={e => {
            if (reveal !== 'explore') return;
            e.currentTarget.setPointerCapture?.(e.pointerId);
            setDragWhich('z1');
          }}
        />
        <text x={sx(cfg.z1[0]) + 9} y={sy(cfg.z1[1]) - 9} fontSize="11.5" fontWeight="700" fill="#1D4ED8">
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
              {cfg.snapTargets.length > 0 && (
                <PlaygroundToggle label="Snap targets" pressed={snapOn} onChange={setSnapOn} />
              )}
            </div>
            {mode === 'polar' && (
              <PlaygroundPills
                label="Complex operation"
                value={op}
                onChange={setOp}
                options={[
                  { value: 'single', label: 'z₁' },
                  { value: 'add', label: 'z₁ + z₂' },
                  { value: 'subtract', label: 'z₁ − z₂' },
                  { value: 'multiply', label: 'z₁ · z₂' },
                  { value: 'divide', label: 'z₁ / z₂' },
                  { value: 'conjugate', label: 'z̄₁' },
                  { value: 'power', label: 'z₁ᵏ' }
                ]}
              />
            )}
            <PlaygroundSlider
              label="Re(z₁)"
              min={-3.5}
              max={3.5}
              step={0.05}
              value={z1[0]}
              formatValue={v => fmt(v)}
              onChange={v => setZ1(snapIfNeeded(v, z1[1]))}
            />
            <PlaygroundSlider
              label="Im(z₁)"
              min={-3.5}
              max={3.5}
              step={0.05}
              value={z1[1]}
              formatValue={v => fmt(v)}
              onChange={v => setZ1(snapIfNeeded(z1[0], v))}
            />
            {mode === 'roots' && (
              <PlaygroundSlider label="Root degree n" min={2} max={8} step={1} value={nRoots} formatValue={v => String(v)} onChange={setNRoots} />
            )}
            {mode === 'polar' && op === 'power' && (
              <PlaygroundSlider label="Exponent k" min={2} max={6} step={1} value={powerK} formatValue={v => String(v)} onChange={setPowerK} />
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

export const COMPLEX_PLAYGROUND_DEF: PlaygroundDefinition<ComplexConfig> = {
  kind: 'complex-lab',
  title: 'Complex Plane & Conformal Lab',
  domain: 'math',
  summary: 'Continuous Argand dragging with snap targets, full +, −, ×, ÷, z̄, zᵏ ops, n-th roots, and conformal maps.',
  defaultReveal: { prompt: 'setup-only', explanation: 'explore' },
  validate: validateComplexConfig,
  Component: ComplexLabView
};
