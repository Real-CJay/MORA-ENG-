import { useMemo, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { PlaygroundPills, PlaygroundSlider, PlaygroundStatRow, PlaygroundToggle } from '../../PlaygroundShell';
import type { PlaygroundDefinition, PlaygroundReveal } from '../../types';
import { asObj, clampNum, fmt } from '../shared';

export type TensileMaterial = 'mild-steel' | 'aluminum-6061' | 'titanium' | 'cast-iron' | 'custom';

export interface TensileCurveConfig {
  material: TensileMaterial;
  E: number; // GPa
  yieldStrength: number; // MPa
  uts: number; // MPa
  utsStrain: number;
  fractureStrain: number;
  fractureStress: number; // MPa
  cursorStrain: number;
  showOffset: boolean;
  showTrueCurve: boolean;
  showAreas: boolean;
  showUnload: boolean;
}

const MATERIAL_PRESETS: Record<Exclude<TensileMaterial, 'custom'>, Omit<TensileCurveConfig, 'material' | 'cursorStrain' | 'showOffset' | 'showTrueCurve' | 'showAreas' | 'showUnload'>> = {
  'mild-steel': { E: 200, yieldStrength: 250, uts: 420, utsStrain: 0.18, fractureStrain: 0.28, fractureStress: 340 },
  'aluminum-6061': { E: 69, yieldStrength: 275, uts: 310, utsStrain: 0.12, fractureStrain: 0.17, fractureStress: 270 },
  titanium: { E: 114, yieldStrength: 830, uts: 900, utsStrain: 0.10, fractureStrain: 0.14, fractureStress: 780 },
  'cast-iron': { E: 120, yieldStrength: 210, uts: 220, utsStrain: 0.004, fractureStrain: 0.005, fractureStress: 218 }
};

export function validateTensileConfig(raw: unknown): TensileCurveConfig {
  const o = asObj(raw);
  const material: TensileMaterial =
    o.material === 'mild-steel' ||
    o.material === 'aluminum-6061' ||
    o.material === 'titanium' ||
    o.material === 'cast-iron' ||
    o.material === 'custom'
      ? o.material
      : 'mild-steel';
  const base = material === 'custom' ? MATERIAL_PRESETS['mild-steel'] : MATERIAL_PRESETS[material];
  const E = clampNum(o.E, 1, 500, base.E);
  const yieldStrength = clampNum(o.yieldStrength, 20, 2000, base.yieldStrength);
  const uts = Math.max(yieldStrength, clampNum(o.uts, 20, 2500, base.uts));
  const yieldStrain = yieldStrength / (E * 1000);
  const utsStrain = Math.max(yieldStrain + 0.001, clampNum(o.utsStrain, 0.003, 0.5, base.utsStrain));
  const fractureStrain = Math.max(utsStrain + 0.001, clampNum(o.fractureStrain, 0.004, 0.6, base.fractureStrain));
  const fractureStress = clampNum(o.fractureStress, 10, uts, Math.min(uts, base.fractureStress));
  const cursorStrain = clampNum(o.cursorStrain, 0, fractureStrain, Math.min(fractureStrain * 0.5, utsStrain));
  return {
    material,
    E,
    yieldStrength,
    uts,
    utsStrain,
    fractureStrain,
    fractureStress,
    cursorStrain,
    showOffset: o.showOffset !== false,
    showTrueCurve: Boolean(o.showTrueCurve),
    showAreas: Boolean(o.showAreas),
    showUnload: Boolean(o.showUnload)
  };
}

export function evaluateTensileStress(cfg: TensileCurveConfig, eps: number): number {
  if (eps <= 0) return 0;
  if (eps > cfg.fractureStrain) return 0;
  const epsY = cfg.yieldStrength / (cfg.E * 1000);
  if (eps <= epsY) return eps * cfg.E * 1000;
  if (eps <= cfg.utsStrain) {
    const t = (eps - epsY) / Math.max(1e-6, cfg.utsStrain - epsY);
    // Concave parabolic strain hardening with zero slope at UTS
    return cfg.yieldStrength + (cfg.uts - cfg.yieldStrength) * (2 * t - t * t);
  }
  const t = (eps - cfg.utsStrain) / Math.max(1e-6, cfg.fractureStrain - cfg.utsStrain);
  return cfg.uts - (cfg.uts - cfg.fractureStress) * (t * t);
}

export function analyzeTensile(cfg: TensileCurveConfig) {
  const epsY = cfg.yieldStrength / (cfg.E * 1000);
  // 0.2% offset proof stress via bisection
  let lo = 0.002;
  let hi = cfg.fractureStrain;
  let proofStress02 = cfg.yieldStrength;
  if (hi > lo) {
    for (let i = 0; i < 36; i++) {
      const mid = (lo + hi) * 0.5;
      const line = cfg.E * 1000 * (mid - 0.002);
      const curve = evaluateTensileStress(cfg, mid);
      if (line < curve) lo = mid;
      else hi = mid;
    }
    proofStress02 = evaluateTensileStress(cfg, (lo + hi) * 0.5);
  }
  // Resilience Ur = 0.5 * sy * ey (MPa * dimensionless = MJ/m³)
  const resilienceMJ = 0.5 * cfg.yieldStrength * epsY;
  // Toughness Ut = integral of sigma d(eps) (MJ/m³)
  const steps = 400;
  const de = cfg.fractureStrain / steps;
  let toughnessMJ = 0;
  for (let i = 0; i < steps; i++) {
    const s0 = evaluateTensileStress(cfg, i * de);
    const s1 = evaluateTensileStress(cfg, (i + 1) * de);
    toughnessMJ += 0.5 * (s0 + s1) * de;
  }
  const engStress = evaluateTensileStress(cfg, cfg.cursorStrain);
  const elasticStrain = engStress / (cfg.E * 1000);
  const plasticStrain = Math.max(0, cfg.cursorStrain - elasticStrain);
  const trueStress = cfg.cursorStrain <= cfg.utsStrain ? engStress * (1 + cfg.cursorStrain) : null;
  const trueStrain = cfg.cursorStrain <= cfg.utsStrain ? Math.log(1 + cfg.cursorStrain) : null;
  let regime = 'Elastic';
  if (cfg.cursorStrain >= cfg.fractureStrain - 1e-5) regime = 'Fractured';
  else if (cfg.cursorStrain > cfg.utsStrain) regime = 'Necking';
  else if (cfg.cursorStrain > epsY * 1.15) regime = 'Strain Hardening';
  else if (cfg.cursorStrain > epsY) regime = 'Yielding';

  return {
    epsY,
    proofStress02,
    resilienceMJ,
    toughnessMJ,
    engStress,
    elasticStrain,
    plasticStrain,
    trueStress,
    trueStrain,
    regime
  };
}

function TensileCurveWidget(props: TensileCurveConfig & { reveal?: PlaygroundReveal }) {
  const isSetup = props.reveal === 'setup-only';
  const [material, setMaterial] = useState<TensileMaterial>(props.material);
  const [cursorStrain, setCursorStrain] = useState<number>(props.cursorStrain);
  const [showOffset, setShowOffset] = useState<boolean>(props.showOffset);
  const [showTrueCurve, setShowTrueCurve] = useState<boolean>(props.showTrueCurve);
  const [showAreas, setShowAreas] = useState<boolean>(props.showAreas);
  const [showUnload, setShowUnload] = useState<boolean>(props.showUnload);

  const cfg = useMemo<TensileCurveConfig>(() => {
    const base = material === 'custom' ? props : { ...props, ...MATERIAL_PRESETS[material] };
    return {
      ...base,
      material,
      cursorStrain: Math.min(cursorStrain, base.fractureStrain),
      showOffset,
      showTrueCurve,
      showAreas,
      showUnload
    };
  }, [material, props, cursorStrain, showOffset, showTrueCurve, showAreas, showUnload]);

  const info = useMemo(() => analyzeTensile(cfg), [cfg]);

  const W = 520;
  const H = 250;
  const padL = 52;
  const padR = 20;
  const padT = 18;
  const padB = 34;
  const maxEps = cfg.fractureStrain * 1.12;
  const maxSig = (showTrueCurve && !isSetup ? cfg.uts * (1 + cfg.utsStrain) : cfg.uts) * 1.15;
  const toX = (e: number) => padL + (e / maxEps) * (W - padL - padR);
  const toY = (s: number) => H - padB - (s / maxSig) * (H - padT - padB);

  const engPath = useMemo(() => {
    const pts: string[] = [];
    const N = 160;
    for (let i = 0; i <= N; i++) {
      const e = (i / N) * cfg.fractureStrain;
      const s = evaluateTensileStress(cfg, e);
      pts.push(`${i === 0 ? 'M' : 'L'}${fmt(toX(e), 1)},${fmt(toY(s), 1)}`);
    }
    return pts.join(' ');
  }, [cfg, maxEps, maxSig]);

  const truePath = useMemo(() => {
    if (!showTrueCurve || isSetup) return '';
    const pts: string[] = [];
    const N = 100;
    for (let i = 0; i <= N; i++) {
      const e = (i / N) * cfg.utsStrain;
      const s = evaluateTensileStress(cfg, e);
      const eT = Math.log(1 + e);
      const sT = s * (1 + e);
      pts.push(`${i === 0 ? 'M' : 'L'}${fmt(toX(eT), 1)},${fmt(toY(sT), 1)}`);
    }
    return pts.join(' ');
  }, [cfg, showTrueCurve, isSetup, maxEps, maxSig]);

  const neckFactor =
    cfg.cursorStrain > cfg.utsStrain
      ? Math.min(0.45, ((cfg.cursorStrain - cfg.utsStrain) / Math.max(1e-5, cfg.fractureStrain - cfg.utsStrain)) * 0.45)
      : 0;

  const svgRef = useRef<SVGSVGElement | null>(null);
  const draggingRef = useRef(false);
  const scrubFromClientX = (clientX: number) => {
    const svg = svgRef.current;
    if (!svg || isSetup) return;
    const rect = svg.getBoundingClientRect();
    if (!rect.width) return;
    const vx = ((clientX - rect.left) / rect.width) * W;
    const frac = Math.max(0, Math.min(1, (vx - padL) / (W - padL - padR)));
    setCursorStrain(Math.min(cfg.fractureStrain, frac * maxEps));
  };

  return (
    <div className="mora-pg-controls">
      {!isSetup && (
        <div className="mora-pg-row">
          <PlaygroundPills
            label="Material preset"
            value={material}
            onChange={m => {
              setMaterial(m);
              if (m !== 'custom') setCursorStrain(MATERIAL_PRESETS[m].utsStrain * 0.65);
            }}
            options={[
              { value: 'mild-steel', label: 'Mild Steel' },
              { value: 'aluminum-6061', label: 'Al 6061' },
              { value: 'titanium', label: 'Titanium' },
              { value: 'cast-iron', label: 'Cast Iron' }
            ]}
          />
        </div>
      )}

      <svg
        ref={svgRef}
        className="mora-pg-svg"
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="Engineering stress-strain curve"
        style={isSetup ? undefined : { touchAction: 'none', cursor: 'ew-resize' }}
        onPointerDown={e => {
          if (isSetup) return;
          draggingRef.current = true;
          e.currentTarget.setPointerCapture?.(e.pointerId);
          scrubFromClientX(e.clientX);
        }}
        onPointerMove={e => {
          if (draggingRef.current) scrubFromClientX(e.clientX);
        }}
        onPointerUp={() => { draggingRef.current = false; }}
        onPointerLeave={() => { draggingRef.current = false; }}
      >
        <line x1={padL} y1={padT} x2={padL} y2={H - padB} stroke="#64748B" strokeWidth="1.4" />
        <line x1={padL} y1={H - padB} x2={W - padR} y2={H - padB} stroke="#64748B" strokeWidth="1.4" />
        {[0.25, 0.5, 0.75, 1].map(f => (
          <g key={f}>
            <line x1={padL} y1={toY(maxSig * f)} x2={W - padR} y2={toY(maxSig * f)} stroke="#F1F5F9" strokeWidth="1" />
            <text x={padL - 6} y={toY(maxSig * f) + 3.5} textAnchor="end" fontSize="9.5" fill="#64748B">
              {Math.round(maxSig * f)}
            </text>
          </g>
        ))}

        {!isSetup && showAreas && (
          <>
            <path
              d={`${engPath} L${fmt(toX(cfg.fractureStrain), 1)},${fmt(toY(0), 1)} L${fmt(toX(0), 1)},${fmt(toY(0), 1)} Z`}
              fill="#DDD6FE"
              fillOpacity="0.45"
            />
            <polygon
              points={`${fmt(toX(0), 1)},${fmt(toY(0), 1)} ${fmt(toX(info.epsY), 1)},${fmt(toY(cfg.yieldStrength), 1)} ${fmt(toX(info.epsY), 1)},${fmt(toY(0), 1)}`}
              fill="#86EFAC"
              fillOpacity="0.65"
            />
          </>
        )}

        <path d={engPath} fill="none" stroke="#7C3AED" strokeWidth="2.6" />
        {truePath && <path d={truePath} fill="none" stroke="#2563EB" strokeWidth="2" strokeDasharray="5 4" />}

        {!isSetup && showOffset && (
          <line
            x1={toX(0.002)}
            y1={toY(0)}
            x2={toX(0.002 + maxSig / (cfg.E * 1000))}
            y2={toY(maxSig)}
            stroke="#EA580C"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
        )}

        {!isSetup && showUnload && cfg.cursorStrain > info.epsY && (
          <line
            x1={toX(cfg.cursorStrain)}
            y1={toY(info.engStress)}
            x2={toX(info.plasticStrain)}
            y2={toY(0)}
            stroke="#059669"
            strokeWidth="1.8"
            strokeDasharray="3 3"
          />
        )}

        {!isSetup && (
          <>
            <circle cx={toX(cfg.utsStrain)} cy={toY(cfg.uts)} r="4" fill="#DC2626" />
            <circle cx={toX(cfg.cursorStrain)} cy={toY(info.engStress)} r="5.5" fill="#7C3AED" stroke="#FFFFFF" strokeWidth="1.8" />
          </>
        )}

        <text x={W / 2} y={H - 8} textAnchor="middle" fontSize="11.5" fill="#475569">
          Engineering Strain ε
        </text>
        <text x="15" y={H / 2} textAnchor="middle" fontSize="11.5" fill="#475569" transform={`rotate(-90 15 ${H / 2})`}>
          Stress σ (MPa)
        </text>
      </svg>

      {!isSetup && (
        <>
          <svg className="mora-pg-svg" viewBox="0 0 520 48" role="img" aria-label="Tensile specimen necking preview">
            <rect x="24" y="14" width="54" height="20" rx="4" fill="#CBD5E1" />
            <rect x={442} y="14" width="54" height="20" rx="4" fill="#CBD5E1" />
            <path
              d={`M78,16 Q260,${16 + neckFactor * 16} 442,16 L442,32 Q260,${32 - neckFactor * 16} 78,32 Z`}
              fill="#94A3B8"
              stroke="#475569"
              strokeWidth="1.2"
            />
            {info.regime === 'Fractured' && (
              <line x1="260" y1="10" x2="260" y2="38" stroke="#DC2626" strokeWidth="2.5" />
            )}
            <text x="260" y="12" textAnchor="middle" fontSize="10.5" fontWeight="650" fill="#475569">
              Regime: {info.regime}
            </text>
          </svg>

          <div className="mora-pg-row">
            <PlaygroundToggle label="0.2% Proof Offset" pressed={showOffset} onChange={setShowOffset} />
            <PlaygroundToggle label="True σ–ε Curve" pressed={showTrueCurve} onChange={setShowTrueCurve} />
            <PlaygroundToggle label="Resilience / Toughness" pressed={showAreas} onChange={setShowAreas} />
            <PlaygroundToggle label="Unload Path" pressed={showUnload} onChange={setShowUnload} />
          </div>

          <PlaygroundSlider
            label="Strain cursor ε"
            min={0}
            max={Number(cfg.fractureStrain.toFixed(4))}
            step={Number(Math.max(0.0005, cfg.fractureStrain / 100).toFixed(4))}
            value={cfg.cursorStrain}
            formatValue={v => `${(v * 100).toFixed(2)}%`}
            onChange={setCursorStrain}
          />

          <PlaygroundStatRow
            items={[
              { label: "Young's E", value: `${fmt(cfg.E, 1)} GPa`, tone: 'accent' },
              { label: '0.2% Proof', value: `${fmt(info.proofStress02, 1)} MPa` },
              { label: 'UTS', value: `${fmt(cfg.uts, 1)} MPa`, tone: 'warn' },
              { label: 'Resilience Ur', value: `${fmt(info.resilienceMJ, 3)} MJ/m³`, tone: 'ok' },
              { label: 'Toughness Ut', value: `${fmt(info.toughnessMJ, 2)} MJ/m³` },
              { label: 'Cursor σ / εp', value: `${fmt(info.engStress, 1)} MPa / ${(info.plasticStrain * 100).toFixed(2)}%` }
            ]}
          />
        </>
      )}
    </div>
  );
}

export const TENSILE_CURVE_DEF: PlaygroundDefinition<TensileCurveConfig> = {
  kind: 'tensile-curve',
  title: 'Tensile Stress–Strain Explorer',
  domain: 'materials',
  summary: 'Engineering & true stress–strain curves with 0.2% proof offset, resilience/toughness integration, unloading recovery, and necking.',
  defaultReveal: { prompt: 'setup-only', explanation: 'explore' },
  validate: validateTensileConfig,
  Component: TensileCurveWidget
};
