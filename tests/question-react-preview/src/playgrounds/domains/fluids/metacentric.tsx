import { useId, useMemo, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { PlaygroundPills, PlaygroundSlider, PlaygroundStatRow } from '../../PlaygroundShell';
import type { PlaygroundDefinition, PlaygroundReveal } from '../../types';
import { asObj, clampNum, degToRad, fmt, radToDeg } from '../shared';

export type PlanformKind = 'rectangular' | 'elliptical';

export interface MetacentricConfig {
  planform: PlanformKind;
  breadth: number; // B (m)
  length: number; // L (m)
  height: number; // H (m)
  draft: number; // d (m)
  kg: number; // KG (m)
  heelDeg: number; // deg
  shiftMass: number; // tonnes
  shiftX: number; // m
  fluidDensity: number; // kg/m^3
}

export function validateMetacentricConfig(raw: unknown): MetacentricConfig {
  const o = asObj(raw);
  const planform: PlanformKind = o.planform === 'elliptical' ? 'elliptical' : 'rectangular';
  const breadth = clampNum(o.breadth, 1, 30, 6);
  const length = clampNum(o.length, 1, 60, 12);
  const height = clampNum(o.height, 0.5, 15, 4);
  const draft = clampNum(o.draft, 0.2, height * 0.95, Math.min(2, height * 0.6));
  const kg = clampNum(o.kg, 0.1, height, Math.min(2.1, height * 0.65));
  return {
    planform,
    breadth,
    length,
    height,
    draft,
    kg,
    heelDeg: clampNum(o.heelDeg, -25, 25, 10),
    shiftMass: clampNum(o.shiftMass, 0, 50, 0),
    shiftX: clampNum(o.shiftX, -breadth / 2, breadth / 2, 0),
    fluidDensity: clampNum(o.fluidDensity, 600, 1400, 1000)
  };
}

export function analyzeMetacentric(cfg: MetacentricConfig) {
  const g = 9.81;
  const B = cfg.breadth;
  const L = cfg.length;
  const d = cfg.draft;
  const V = cfg.planform === 'elliptical' ? (Math.PI / 4) * B * L * d : B * L * d;
  const I = cfg.planform === 'elliptical' ? (Math.PI * L * B * B * B) / 64 : (L * B * B * B) / 12;
  const kb = d / 2;
  const bm = I / Math.max(1e-6, V);
  const km = kb + bm;
  const gm = km - cfg.kg;
  const dispTonnes = (cfg.fluidDensity * V) / 1000;
  const shiftHeelDeg =
    cfg.shiftMass > 0 && gm > 1e-4
      ? clampNum(radToDeg(Math.atan((cfg.shiftMass * cfg.shiftX) / (dispTonnes * gm))), -25, 25, 0)
      : 0;
  const effectiveHeel = cfg.shiftMass > 0 ? shiftHeelDeg : cfg.heelDeg;
  const rad = degToRad(effectiveHeel);
  const gz = gm * Math.sin(rad);
  const rightingMomentKNm = (cfg.fluidDensity * g * V * gz) / 1000;
  const status: 'stable' | 'neutral' | 'unstable' =
    gm > 1e-3 ? 'stable' : gm < -1e-3 ? 'unstable' : 'neutral';
  return {
    volume: V,
    secondMoment: I,
    kb,
    bm,
    km,
    gm,
    dispTonnes,
    effectiveHeel,
    gz,
    rightingMomentKNm,
    status
  };
}

function MetacentricWidget(props: MetacentricConfig & { reveal?: PlaygroundReveal }) {
  const isSetup = props.reveal === 'setup-only';
  const uid = useId().replace(/:/g, '');
  const [planform, setPlanform] = useState<PlanformKind>(props.planform);
  const [draft, setDraft] = useState<number>(props.draft);
  const [kg, setKg] = useState<number>(props.kg);
  const [heelDeg, setHeelDeg] = useState<number>(props.heelDeg);
  const [shiftX, setShiftX] = useState<number>(props.shiftX);
  const dragRef = useRef<{ x: number; heel: number } | null>(null);

  const cfg = useMemo<MetacentricConfig>(
    () => ({ ...props, planform, draft, kg, heelDeg, shiftX }),
    [props, planform, draft, kg, heelDeg, shiftX]
  );
  const info = useMemo(() => analyzeMetacentric(cfg), [cfg]);

  const W = 500;
  const H = 250;
  const waterY = 148;
  const scale = Math.min(28, 160 / Math.max(cfg.breadth, cfg.height));
  const cx = W / 2;
  const angle = isSetup ? 0 : info.effectiveHeel;
  const hullW = cfg.breadth * scale;
  const hullH = cfg.height * scale;
  const keelY = waterY + cfg.draft * scale;

  const ptLocal = (lx: number, lyFromKeel: number) => {
    const a = degToRad(angle);
    const dx = lx * scale;
    const dy = (cfg.draft - lyFromKeel) * scale;
    return {
      x: cx + dx * Math.cos(a) - dy * Math.sin(a),
      y: waterY + dx * Math.sin(a) + dy * Math.cos(a)
    };
  };

  const pG = ptLocal(0, cfg.kg);
  const pB = ptLocal(0, info.kb);
  const pM = ptLocal(0, info.km);
  const pBShift = ptLocal(info.bm * Math.sin(degToRad(angle)), info.kb);

  return (
    <div className="mora-pg-controls">
      {!isSetup && (
        <div className="mora-pg-row">
          <PlaygroundPills
            label="Waterplane planform"
            value={planform}
            onChange={setPlanform}
            options={[
              { value: 'rectangular', label: 'Rectangular (B²/12d)' },
              { value: 'elliptical', label: 'Elliptical (B²/16d)' }
            ]}
          />
        </div>
      )}

      <svg
        className="mora-pg-svg"
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="Metacentric stability hull cross-section"
        style={isSetup ? undefined : { touchAction: 'none', cursor: 'ew-resize' }}
        onPointerDown={(e: PointerEvent<SVGSVGElement>) => {
          if (isSetup) return;
          e.currentTarget.setPointerCapture?.(e.pointerId);
          dragRef.current = { x: e.clientX, heel: heelDeg };
        }}
        onPointerMove={(e: PointerEvent<SVGSVGElement>) => {
          if (!dragRef.current) return;
          const next = Math.max(-20, Math.min(20, Math.round(dragRef.current.heel + (e.clientX - dragRef.current.x) * 0.15)));
          setHeelDeg(next);
        }}
        onPointerUp={() => { dragRef.current = null; }}
        onPointerLeave={() => { dragRef.current = null; }}
      >
        <defs>
          <marker id={`moraArrR-${uid}`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,1 L9,5 L0,9 Z" fill="#DC2626" />
          </marker>
          <marker id={`moraArrG-${uid}`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,1 L9,5 L0,9 Z" fill="#059669" />
          </marker>
        </defs>
        <rect x="0" y={waterY} width={W} height={H - waterY} fill="#DBEAFE" fillOpacity="0.55" />
        <line x1="0" y1={waterY} x2={W} y2={waterY} stroke="#2563EB" strokeWidth="2" strokeDasharray="6 4" />

        <g transform={`rotate(${fmt(angle, 2)} ${cx} ${waterY})`}>
          <rect
            x={cx - hullW / 2}
            y={keelY - hullH}
            width={hullW}
            height={hullH}
            rx="6"
            fill="#F8FAFC"
            stroke="#1E293B"
            strokeWidth="2.2"
          />
          <line x1={cx} y1={keelY + 12} x2={cx} y2={keelY - hullH - 26} stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="4 3" />
          {cfg.shiftMass > 0 && (
            <rect
              x={cx + cfg.shiftX * scale - 9}
              y={keelY - hullH - 12}
              width="18"
              height="12"
              rx="2"
              fill="#EA580C"
            />
          )}
        </g>

        <circle cx={pG.x} cy={pG.y} r="5" fill="#DC2626" />
        <text x={pG.x + 8} y={pG.y + 4} fontSize="11.5" fontWeight="700" fill="#DC2626">G</text>

        {!isSetup && (
          <>
            <line x1={pG.x} y1={pG.y} x2={pG.x} y2={Math.min(H - 16, pG.y + 42)} stroke="#DC2626" strokeWidth="2.2" markerEnd={`url(#moraArrR-${uid})`} />
            <line x1={pBShift.x} y1={pBShift.y} x2={pBShift.x} y2={Math.max(16, pBShift.y - 46)} stroke="#059669" strokeWidth="2.2" markerEnd={`url(#moraArrG-${uid})`} />
            <line x1={pBShift.x} y1={pBShift.y} x2={pBShift.x} y2={Math.max(16, pM.y - 10)} stroke="#059669" strokeWidth="1.4" strokeDasharray="4 3" />
            <circle cx={pB.x} cy={pB.y} r="4" fill="#94A3B8" />
            <circle cx={pBShift.x} cy={pBShift.y} r="5" fill="#059669" />
            <text x={pBShift.x + 8} y={pBShift.y + 4} fontSize="11.5" fontWeight="700" fill="#059669">B&apos;</text>
            <circle cx={pM.x} cy={Math.max(18, Math.min(H - 18, pM.y))} r="5" fill="#7C3AED" />
            <text x={pM.x + 8} y={Math.max(22, Math.min(H - 14, pM.y + 4))} fontSize="11.5" fontWeight="700" fill="#7C3AED">M</text>
          </>
        )}

        <text x="12" y="20" fontSize="11.5" fontWeight="650" fill="#475569">
          B = {fmt(cfg.breadth, 1)} m · d = {fmt(cfg.draft, 2)} m · KG = {fmt(cfg.kg, 2)} m
        </text>
      </svg>

      {!isSetup && (
        <>
          <div
            className="mora-pg-alert"
            data-tone={info.status === 'stable' ? 'ok' : info.status === 'unstable' ? 'danger' : 'warn'}
          >
            {info.status === 'stable'
              ? `Stable equilibrium (GM = +${fmt(info.gm, 3)} m > 0): restoring couple rights the vessel.`
              : info.status === 'unstable'
                ? `Unstable — Capsizes (GM = ${fmt(info.gm, 3)} m < 0): overturning couple increases tilt.`
                : 'Neutral equilibrium (GM ≈ 0): zero righting arm.'}
          </div>

          <div className="visual-sliders">
            <PlaygroundSlider label="Draft d" min={0.3} max={Number((cfg.height * 0.9).toFixed(2))} step={0.1} value={draft} unit="m" onChange={setDraft} />
            <PlaygroundSlider label="Center of gravity KG" min={0.2} max={cfg.height} step={0.1} value={kg} unit="m" onChange={setKg} />
            <PlaygroundSlider label="Heel angle θ" min={-20} max={20} step={1} value={heelDeg} unit="°" onChange={setHeelDeg} />
            {cfg.shiftMass > 0 && (
              <PlaygroundSlider label="Deck load offset x" min={-cfg.breadth / 2} max={cfg.breadth / 2} step={0.2} value={shiftX} unit="m" onChange={setShiftX} />
            )}
          </div>

          <PlaygroundStatRow
            items={[
              { label: 'KB', value: `${fmt(info.kb, 3)} m` },
              { label: 'BM = I/V', value: `${fmt(info.bm, 3)} m`, tone: 'accent' },
              { label: 'KM', value: `${fmt(info.km, 3)} m` },
              { label: 'GM', value: `${fmt(info.gm, 3)} m`, tone: info.status === 'stable' ? 'ok' : 'danger' },
              { label: 'Righting Arm GZ', value: `${fmt(info.gz, 3)} m` },
              { label: 'Righting Moment', value: `${fmt(info.rightingMomentKNm, 1)} kN·m` }
            ]}
          />
        </>
      )}
    </div>
  );
}

export const METACENTRIC_DEF: PlaygroundDefinition<MetacentricConfig> = {
  kind: 'metacentric-stability',
  title: 'Metacentric Stability & Buoyancy Lab',
  domain: 'fluids',
  summary: 'Rectangular and elliptical floating-body stability (KB, BM, GM, GZ, and load-shift heel).',
  defaultReveal: { prompt: 'setup-only', explanation: 'explore' },
  validate: validateMetacentricConfig,
  Component: MetacentricWidget
};
