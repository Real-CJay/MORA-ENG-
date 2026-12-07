import { useMemo, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { PlaygroundSlider, PlaygroundStatRow, PlaygroundToggle } from '../PlaygroundShell';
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
// 1. Beam SFD & BMD Solver + Component (`beam-sfd-bmd`)
// ---------------------------------------------------------------------------

export type BeamSupportType = 'simply-supported' | 'cantilever-left' | 'cantilever-right';

export type BeamLoad =
  | { type: 'point'; x: number; P: number }
  | { type: 'udl'; x1: number; x2: number; w: number }
  | { type: 'uvl'; x1: number; x2: number; w1: number; w2: number }
  | { type: 'moment'; x: number; M: number };

export interface BeamConfig {
  length: number;
  supportType: BeamSupportType;
  supports: [number, number];
  loads: BeamLoad[];
  cursorX: number;
  adjustableLoadIndex: number;
}

export interface BeamPointSample {
  x: number;
  V: number;
  M: number;
}

export interface BeamSolution {
  length: number;
  supportType: BeamSupportType;
  supports: [number, number];
  ra: number;
  rb: number;
  mWall: number; // +CCW on cantilever-left, +CW on cantilever-right
  samples: BeamPointSample[];
  vMaxAbs: number;
  vMaxAbsX: number;
  mMaxPos: number;
  mMaxPosX: number;
  mMinNeg: number;
  mMinNegX: number;
}

const DEFAULT_BEAM_LOADS: BeamLoad[] = [
  { type: 'point', x: 3, P: 20 },
  { type: 'udl', x1: 4, x2: 8, w: 6 }
];

export function validateBeamConfig(raw: unknown): BeamConfig {
  const obj = asObj(raw);
  const length = clampNum(obj.length, 1, 30, 8);
  const rawSupport = obj.supportType;
  const supportType: BeamSupportType =
    rawSupport === 'cantilever-left' || rawSupport === 'cantilever-right' || rawSupport === 'simply-supported'
      ? rawSupport
      : 'simply-supported';

  let xA = 0;
  let xB = length;
  if (Array.isArray(obj.supports) && obj.supports.length >= 2) {
    xA = clampNum(obj.supports[0], 0, length - 0.5, 0);
    xB = clampNum(obj.supports[1], xA + 0.5, length, length);
  }

  const rawLoads = Array.isArray(obj.loads) ? obj.loads.slice(0, 12) : DEFAULT_BEAM_LOADS;
  const loads: BeamLoad[] = [];
  for (const item of rawLoads) {
    const l = asObj(item);
    if (l.type === 'point') {
      loads.push({
        type: 'point',
        x: clampNum(l.x, 0, length, length / 2),
        P: clampNum(l.P, -500, 500, 10)
      });
    } else if (l.type === 'udl') {
      const a = clampNum(l.x1, 0, length, 0);
      const b = clampNum(l.x2, 0, length, length);
      const x1 = Math.min(a, b);
      const x2 = Math.max(a, b);
      if (x2 - x1 > 1e-4) {
        loads.push({ type: 'udl', x1, x2, w: clampNum(l.w, -200, 200, 5) });
      }
    } else if (l.type === 'uvl') {
      const a = clampNum(l.x1, 0, length, 0);
      const b = clampNum(l.x2, 0, length, length);
      const x1 = Math.min(a, b);
      const x2 = Math.max(a, b);
      if (x2 - x1 > 1e-4) {
        loads.push({
          type: 'uvl',
          x1,
          x2,
          w1: clampNum(l.w1, -200, 200, 0),
          w2: clampNum(l.w2, -200, 200, 10)
        });
      }
    } else if (l.type === 'moment') {
      loads.push({
        type: 'moment',
        x: clampNum(l.x, 0, length, length / 2),
        M: clampNum(l.M, -1000, 1000, 15)
      });
    }
  }

  const cursorX = clampNum(obj.cursorX, 0, length, length / 2);
  const adjustableLoadIndex =
    loads.length > 0 ? Math.floor(clampNum(obj.adjustableLoadIndex, 0, loads.length - 1, 0)) : 0;

  return { length, supportType, supports: [xA, xB], loads, cursorX, adjustableLoadIndex };
}

function loadResultant(load: BeamLoad): { force: number; momentAboutOriginCW: number } {
  if (load.type === 'point') {
    return { force: load.P, momentAboutOriginCW: load.P * load.x };
  }
  if (load.type === 'udl') {
    const span = load.x2 - load.x1;
    const f = load.w * span;
    const xc = (load.x1 + load.x2) / 2;
    return { force: f, momentAboutOriginCW: f * xc };
  }
  if (load.type === 'uvl') {
    const span = load.x2 - load.x1;
    const fRect = load.w1 * span;
    const fTri = 0.5 * (load.w2 - load.w1) * span;
    const mom = fRect * (load.x1 + span / 2) + fTri * (load.x1 + (2 * span) / 3);
    return { force: fRect + fTri, momentAboutOriginCW: mom };
  }
  return { force: 0, momentAboutOriginCW: load.M };
}

function evalShearAndMomentAt(
  x: number,
  side: 'left' | 'right',
  cfg: BeamConfig,
  ra: number,
  rb: number,
  mWall: number
): { V: number; M: number } {
  const { length, supportType, supports, loads } = cfg;
  const includeAt = (pos: number) => (side === 'right' ? pos <= x + 1e-9 : pos < x - 1e-9);

  let V = 0;
  let M = 0;

  // Support reactions applied up to x
  if (supportType === 'simply-supported') {
    const [xA, xB] = supports;
    if (includeAt(xA)) {
      V += ra;
      M += ra * (x - xA);
    }
    if (includeAt(xB)) {
      V += rb;
      M += rb * (x - xB);
    }
  } else if (supportType === 'cantilever-left') {
    if (includeAt(0)) {
      V += ra;
      M += ra * x - mWall;
    }
  } else {
    // cantilever-right fixed at x = length: wall reaction applies at x = length (x === L, side === 'right')
    if (includeAt(length)) {
      V += ra;
      M += ra * (x - length) + mWall;
    }
  }

  // External downward loads & clockwise moments up to x
  for (const l of loads) {
    if (l.type === 'point') {
      if (includeAt(l.x)) {
        V -= l.P;
        M -= l.P * (x - l.x);
      }
    } else if (l.type === 'moment') {
      if (includeAt(l.x)) {
        M += l.M;
      }
    } else if (l.type === 'udl') {
      const end = Math.min(x, l.x2);
      if (end > l.x1 + 1e-9) {
        const u = end - l.x1;
        const f = l.w * u;
        const xc = l.x1 + u / 2;
        V -= f;
        M -= f * (x - xc);
      }
    } else if (l.type === 'uvl') {
      const end = Math.min(x, l.x2);
      if (end > l.x1 + 1e-9) {
        const span = l.x2 - l.x1;
        const u = end - l.x1;
        const wEnd = l.w1 + ((l.w2 - l.w1) * u) / span;
        const fRect = l.w1 * u;
        const fTri = 0.5 * (wEnd - l.w1) * u;
        V -= fRect + fTri;
        M -= fRect * (x - (l.x1 + u / 2)) + fTri * (x - (l.x1 + (2 * u) / 3));
      }
    }
  }

  return { V, M };
}

export function solveBeam(cfg: BeamConfig): BeamSolution {
  let sumF = 0;
  let sumMCW0 = 0;
  for (const l of cfg.loads) {
    const r = loadResultant(l);
    sumF += r.force;
    sumMCW0 += r.momentAboutOriginCW;
  }

  let ra = 0;
  let rb = 0;
  let mWall = 0;

  if (cfg.supportType === 'simply-supported') {
    const [xA, xB] = cfg.supports;
    const sumMCWA = sumMCW0 - sumF * xA;
    rb = sumMCWA / (xB - xA);
    ra = sumF - rb;
  } else if (cfg.supportType === 'cantilever-left') {
    ra = sumF;
    mWall = sumMCW0; // CCW wall reaction moment balancing external CW moments about x = 0
  } else {
    ra = sumF;
    mWall = sumF * cfg.length - sumMCW0; // CW wall reaction moment at x = L balancing external loads to the left
  }

  // Build exact stations including discontinuities
  const criticalPoints = new Set<number>([0, cfg.length]);
  if (cfg.supportType === 'simply-supported') {
    criticalPoints.add(cfg.supports[0]);
    criticalPoints.add(cfg.supports[1]);
  }
  for (const l of cfg.loads) {
    if (l.type === 'point' || l.type === 'moment') criticalPoints.add(l.x);
    else {
      criticalPoints.add(l.x1);
      criticalPoints.add(l.x2);
    }
  }

  const samples: BeamPointSample[] = [];
  const N = 160;
  const xPoints = new Set<number>();
  for (let i = 0; i <= N; i++) {
    xPoints.add(Number(((cfg.length * i) / N).toFixed(6)));
  }
  for (const cp of criticalPoints) {
    xPoints.add(Number(cp.toFixed(6)));
  }
  const sortedX = [...xPoints].sort((a, b) => a - b);

  for (const x of sortedX) {
    const isCrit = [...criticalPoints].some(cp => Math.abs(cp - x) < 1e-6);
    if (isCrit && x > 1e-6) {
      const left = evalShearAndMomentAt(x, 'left', cfg, ra, rb, mWall);
      samples.push({ x, ...left });
    }
    const rightSide = x >= cfg.length - 1e-6 ? 'left' : 'right';
    const cur = evalShearAndMomentAt(x, rightSide, cfg, ra, rb, mWall);
    samples.push({ x, ...cur });
    if (x >= cfg.length - 1e-6 && isCrit) {
      const endRight = evalShearAndMomentAt(x, 'right', cfg, ra, rb, mWall);
      samples.push({ x, ...endRight });
    }
  }

  let vMaxAbs = 0;
  let vMaxAbsX = 0;
  let mMaxPos = -Infinity;
  let mMaxPosX = 0;
  let mMinNeg = Infinity;
  let mMinNegX = 0;
  for (const s of samples) {
    if (Math.abs(s.V) >= vMaxAbs) {
      vMaxAbs = Math.abs(s.V);
      vMaxAbsX = s.x;
    }
    if (s.M > mMaxPos) {
      mMaxPos = s.M;
      mMaxPosX = s.x;
    }
    if (s.M < mMinNeg) {
      mMinNeg = s.M;
      mMinNegX = s.x;
    }
  }
  if (!Number.isFinite(mMaxPos)) mMaxPos = 0;
  if (!Number.isFinite(mMinNeg)) mMinNeg = 0;

  return {
    length: cfg.length,
    supportType: cfg.supportType,
    supports: cfg.supports,
    ra,
    rb,
    mWall,
    samples,
    vMaxAbs,
    vMaxAbsX,
    mMaxPos,
    mMaxPosX,
    mMinNeg,
    mMinNegX
  };
}

function BeamSfdBmdView(props: BeamConfig & { reveal?: PlaygroundReveal }) {
  const reveal: PlaygroundReveal = props.reveal === 'setup-only' ? 'setup-only' : 'explore';
  const [cursorX, setCursorX] = useState(props.cursorX);
  const [loadScale, setLoadScale] = useState(1);
  const [showSfd, setShowSfd] = useState(true);
  const [showBmd, setShowBmd] = useState(true);
  const [showReactions, setShowReactions] = useState(true);

  const effectiveCfg = useMemo<BeamConfig>(() => {
    const scale = reveal === 'setup-only' ? 1 : loadScale;
    const loads = props.loads.map((l, idx) => {
      if (idx !== props.adjustableLoadIndex || Math.abs(scale - 1) < 1e-4) return l;
      if (l.type === 'point') return { ...l, P: Number((l.P * scale).toFixed(2)) };
      if (l.type === 'udl') return { ...l, w: Number((l.w * scale).toFixed(2)) };
      if (l.type === 'uvl') return { ...l, w1: Number((l.w1 * scale).toFixed(2)), w2: Number((l.w2 * scale).toFixed(2)) };
      return { ...l, M: Number((l.M * scale).toFixed(2)) };
    });
    return { ...props, loads };
  }, [props, loadScale, reveal]);

  const sol = useMemo(() => solveBeam(effectiveCfg), [effectiveCfg]);
  const cursorEval = useMemo(
    () =>
      evalShearAndMomentAt(
        clampNum(cursorX, 0, effectiveCfg.length, 0),
        cursorX >= effectiveCfg.length - 1e-4 ? 'left' : 'right',
        effectiveCfg,
        sol.ra,
        sol.rb,
        sol.mWall
      ),
    [cursorX, effectiveCfg, sol]
  );

  const W = 640;
  const padL = 56;
  const padR = 32;
  const spanPx = W - padL - padR;
  const xPx = (x: number) => padL + (x / effectiveCfg.length) * spanPx;

  const beamH = 185;
  const beamY = 112;

  const vMax = Math.max(1, ...sol.samples.map(s => Math.abs(s.V)));
  const mMax = Math.max(1, ...sol.samples.map(s => Math.abs(s.M)));

  const buildAreaPath = (vals: BeamPointSample[], pick: (s: BeamPointSample) => number, maxAbs: number, cy: number, amp: number) => {
    const coords = vals.map(s => `${xPx(s.x).toFixed(1)},${(cy - (pick(s) / maxAbs) * amp).toFixed(1)}`);
    const startX = xPx(vals[0].x).toFixed(1);
    const endX = xPx(vals[vals.length - 1].x).toFixed(1);
    return {
      line: `M ${coords.join(' L ')}`,
      area: `M ${startX},${cy} L ${coords.join(' L ')} L ${endX},${cy} Z`
    };
  };

  const sfdPaths = useMemo(() => buildAreaPath(sol.samples, s => s.V, vMax, 70, 50), [sol.samples, vMax]);
  const bmdPaths = useMemo(() => buildAreaPath(sol.samples, s => s.M, mMax, 70, 50), [sol.samples, mMax]);

  const adjLoad = effectiveCfg.loads[effectiveCfg.adjustableLoadIndex];
  const adjLabel = adjLoad
    ? adjLoad.type === 'point'
      ? `Load #${effectiveCfg.adjustableLoadIndex + 1} (${fmt(adjLoad.P)} kN)`
      : adjLoad.type === 'moment'
        ? `Moment #${effectiveCfg.adjustableLoadIndex + 1} (${fmt(adjLoad.M)} kN·m)`
        : `Dist. load #${effectiveCfg.adjustableLoadIndex + 1}`
    : 'Primary load scale';

  return (
    <div className="mora-pg-stack">
      <svg className="mora-pg-svg" viewBox={`0 0 ${W} ${beamH}`} role="img" aria-label="Beam loading setup diagram">
        <rect x="0" y="0" width={W} height={beamH} rx="14" fill="#FFFFFF" />

        {/* External loads */}
        {effectiveCfg.loads.map((l, idx) => {
          if (l.type === 'point') {
            const px = xPx(l.x);
            const down = l.P >= 0;
            const y1 = down ? beamY - 56 : beamY + 56;
            const y2 = down ? beamY - 10 : beamY + 10;
            const tip = down ? y2 : y2;
            const dir = down ? -1 : 1;
            return (
              <g key={`l-${idx}`}>
                <line x1={px} y1={y1} x2={px} y2={tip} stroke="#DC2626" strokeWidth="2.5" />
                <polygon
                  points={`${px},${tip} ${px - 5},${tip + dir * 9} ${px + 5},${tip + dir * 9}`}
                  fill="#DC2626"
                />
                <text x={px} y={down ? y1 - 6 : y1 + 14} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#B91C1C">
                  {fmt(Math.abs(l.P))} kN
                </text>
              </g>
            );
          }
          if (l.type === 'udl') {
            const x1 = xPx(l.x1);
            const x2 = xPx(l.x2);
            const count = Math.max(3, Math.min(8, Math.round((x2 - x1) / 34)));
            return (
              <g key={`l-${idx}`}>
                <rect x={x1} y={beamY - 40} width={Math.max(4, x2 - x1)} height="32" fill="#FEF2F2" stroke="#EF4444" strokeWidth="1.5" />
                {Array.from({ length: count + 1 }, (_, j) => {
                  const ax = x1 + ((x2 - x1) * j) / count;
                  return (
                    <g key={j}>
                      <line x1={ax} y1={beamY - 40} x2={ax} y2={beamY - 9} stroke="#DC2626" strokeWidth="1.5" />
                      <polygon points={`${ax},${beamY - 8} ${ax - 3.5},${beamY - 15} ${ax + 3.5},${beamY - 15}`} fill="#DC2626" />
                    </g>
                  );
                })}
                <text x={(x1 + x2) / 2} y={beamY - 46} textAnchor="middle" fontSize="11" fontWeight="700" fill="#B91C1C">
                  {fmt(l.w)} kN/m
                </text>
              </g>
            );
          }
          if (l.type === 'uvl') {
            const x1 = xPx(l.x1);
            const x2 = xPx(l.x2);
            const peak = Math.max(1, Math.abs(l.w1), Math.abs(l.w2));
            const h1 = (Math.abs(l.w1) / peak) * 42;
            const h2 = (Math.abs(l.w2) / peak) * 42;
            return (
              <g key={`l-${idx}`}>
                <polygon
                  points={`${x1},${beamY - 8} ${x1},${beamY - 8 - h1} ${x2},${beamY - 8 - h2} ${x2},${beamY - 8}`}
                  fill="#FEF2F2"
                  stroke="#EF4444"
                  strokeWidth="1.5"
                />
                <text x={(x1 + x2) / 2} y={beamY - Math.max(h1, h2) - 14} textAnchor="middle" fontSize="11" fontWeight="700" fill="#B91C1C">
                  {fmt(l.w1)} → {fmt(l.w2)} kN/m
                </text>
              </g>
            );
          }
          const mx = xPx(l.x);
          const cw = l.M >= 0;
          return (
            <g key={`l-${idx}`}>
              <path
                d={cw ? `M ${mx - 14},${beamY - 14} A 16 16 0 1 1 ${mx + 14},${beamY - 14}` : `M ${mx + 14},${beamY - 14} A 16 16 0 1 0 ${mx - 14},${beamY - 14}`}
                fill="none"
                stroke="#7C3AED"
                strokeWidth="2.2"
              />
              <circle cx={mx} cy={beamY} r="3.5" fill="#7C3AED" />
              <text x={mx} y={beamY - 36} textAnchor="middle" fontSize="11" fontWeight="700" fill="#6D28D9">
                {fmt(Math.abs(l.M))} kN·m {cw ? '↻' : '↺'}
              </text>
            </g>
          );
        })}

        {/* Main beam */}
        <rect x={xPx(0)} y={beamY - 6} width={spanPx} height="12" rx="4" fill="#334155" stroke="#0F172A" strokeWidth="1.5" />

        {/* Supports */}
        {effectiveCfg.supportType === 'simply-supported' && (
          <>
            <g transform={`translate(${xPx(effectiveCfg.supports[0])},${beamY + 6})`}>
              <polygon points="0,0 -11,18 11,18" fill="#E2E8F0" stroke="#1E293B" strokeWidth="1.8" />
              <line x1="-15" y1="18" x2="15" y2="18" stroke="#1E293B" strokeWidth="2" />
            </g>
            <g transform={`translate(${xPx(effectiveCfg.supports[1])},${beamY + 6})`}>
              <circle cx="0" cy="9" r="9" fill="#E2E8F0" stroke="#1E293B" strokeWidth="1.8" />
              <line x1="-14" y1="18" x2="14" y2="18" stroke="#1E293B" strokeWidth="2" />
            </g>
          </>
        )}
        {effectiveCfg.supportType === 'cantilever-left' && (
          <g transform={`translate(${xPx(0)},${beamY})`}>
            <rect x="-12" y="-28" width="12" height="56" fill="#CBD5E1" stroke="#1E293B" strokeWidth="1.8" />
          </g>
        )}
        {effectiveCfg.supportType === 'cantilever-right' && (
          <g transform={`translate(${xPx(effectiveCfg.length)},${beamY})`}>
            <rect x="0" y="-28" width="12" height="56" fill="#CBD5E1" stroke="#1E293B" strokeWidth="1.8" />
          </g>
        )}

        {/* Reaction arrows ONLY in explore mode */}
        {reveal === 'explore' && showReactions && effectiveCfg.supportType === 'simply-supported' && (
          <>
            <g transform={`translate(${xPx(effectiveCfg.supports[0])},${beamY + 30})`}>
              <line x1="0" y1="26" x2="0" y2="0" stroke="#16A34A" strokeWidth="2.4" />
              <polygon points="0,-2 -4.5,6 4.5,6" fill="#16A34A" />
              <text x="0" y="39" textAnchor="middle" fontSize="11" fontWeight="700" fill="#15803D">
                RA = {fmt(sol.ra)} kN
              </text>
            </g>
            <g transform={`translate(${xPx(effectiveCfg.supports[1])},${beamY + 30})`}>
              <line x1="0" y1="26" x2="0" y2="0" stroke="#16A34A" strokeWidth="2.4" />
              <polygon points="0,-2 -4.5,6 4.5,6" fill="#16A34A" />
              <text x="0" y="39" textAnchor="middle" fontSize="11" fontWeight="700" fill="#15803D">
                RB = {fmt(sol.rb)} kN
              </text>
            </g>
          </>
        )}
        {reveal === 'explore' && showReactions && effectiveCfg.supportType !== 'simply-supported' && (
          <g transform={`translate(${xPx(effectiveCfg.supportType === 'cantilever-left' ? 0 : effectiveCfg.length)},${beamY + 34})`}>
            <text x="4" y="10" textAnchor={effectiveCfg.supportType === 'cantilever-left' ? 'start' : 'end'} fontSize="11" fontWeight="700" fill="#15803D">
              R = {fmt(sol.ra)} kN · Mwall = {fmt(Math.abs(sol.mWall))} kN·m
            </text>
          </g>
        )}

        {/* Section cut line in explore mode */}
        {reveal === 'explore' && (
          <line
            x1={xPx(cursorX)}
            y1="14"
            x2={xPx(cursorX)}
            y2={beamY + 26}
            stroke="#0F172A"
            strokeDasharray="4 4"
            strokeWidth="1.5"
            opacity="0.55"
          />
        )}

        {/* Span bar */}
        <g transform={`translate(0,${beamY + 58})`}>
          <line x1={xPx(0)} y1="0" x2={xPx(effectiveCfg.length)} y2="0" stroke="#94A3B8" strokeWidth="1.2" />
          <text x={(xPx(0) + xPx(effectiveCfg.length)) / 2} y="13" textAnchor="middle" fontSize="11" fill="#475569">
            L = {fmt(effectiveCfg.length)} m
          </text>
        </g>
      </svg>

      {reveal === 'explore' ? (
        <>
          {showSfd && (
            <svg className="mora-pg-svg" viewBox={`0 0 ${W} 142`} role="img" aria-label="Shear force diagram V of x">
              <rect x="0" y="0" width={W} height="142" rx="12" fill="#F8FAFC" />
              <text x="14" y="18" fontSize="11.5" fontWeight="700" fill="#1D4ED8">Shear Force V(x) [kN]</text>
              <line x1={padL} y1="70" x2={W - padR} y2="70" stroke="#94A3B8" strokeWidth="1.2" />
              <path d={sfdPaths.area} fill="rgba(37, 99, 235, 0.16)" />
              <path d={sfdPaths.line} fill="none" stroke="#2563EB" strokeWidth="2.4" strokeLinejoin="round" />
              <line x1={xPx(cursorX)} y1="18" x2={xPx(cursorX)} y2="128" stroke="#1E293B" strokeDasharray="4 4" strokeWidth="1.4" />
              <circle
                cx={xPx(cursorX)}
                cy={70 - (cursorEval.V / vMax) * 50}
                r="4.5"
                fill="#1D4ED8"
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
            </svg>
          )}

          {showBmd && (
            <svg className="mora-pg-svg" viewBox={`0 0 ${W} 142`} role="img" aria-label="Bending moment diagram M of x">
              <rect x="0" y="0" width={W} height="142" rx="12" fill="#F8FAFC" />
              <text x="14" y="18" fontSize="11.5" fontWeight="700" fill="#6D28D9">Bending Moment M(x) [kN·m]</text>
              <line x1={padL} y1="70" x2={W - padR} y2="70" stroke="#94A3B8" strokeWidth="1.2" />
              <path d={bmdPaths.area} fill="rgba(124, 58, 237, 0.16)" />
              <path d={bmdPaths.line} fill="none" stroke="#7C3AED" strokeWidth="2.4" strokeLinejoin="round" />
              <line x1={xPx(cursorX)} y1="18" x2={xPx(cursorX)} y2="128" stroke="#1E293B" strokeDasharray="4 4" strokeWidth="1.4" />
              <circle
                cx={xPx(cursorX)}
                cy={70 - (cursorEval.M / mMax) * 50}
                r="4.5"
                fill="#6D28D9"
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
            </svg>
          )}

          <div className="mora-pg-controls">
            <PlaygroundSlider
              label="Section cut x"
              min={0}
              max={effectiveCfg.length}
              step={0.1}
              value={cursorX}
              formatValue={v => `${fmt(v, 1)} m`}
              onChange={setCursorX}
            />
            {effectiveCfg.loads.length > 0 && (
              <PlaygroundSlider
                label={adjLabel}
                min={0.5}
                max={2}
                step={0.1}
                value={loadScale}
                formatValue={v => `${fmt(v, 1)}×`}
                onChange={setLoadScale}
              />
            )}
            <div className="mora-pg-row">
              <PlaygroundToggle label="Show SFD" pressed={showSfd} onChange={setShowSfd} />
              <PlaygroundToggle label="Show BMD" pressed={showBmd} onChange={setShowBmd} />
              <PlaygroundToggle label="Reactions" pressed={showReactions} onChange={setShowReactions} />
              {loadScale !== 1 && (
                <button type="button" className="mora-pg-reset" onClick={() => setLoadScale(1)}>
                  Reset load
                </button>
              )}
            </div>
          </div>

          <PlaygroundStatRow
            items={[
              { label: `V(${fmt(cursorX, 1)}m)`, value: `${fmt(cursorEval.V)} kN`, tone: 'accent' },
              { label: `M(${fmt(cursorX, 1)}m)`, value: `${fmt(cursorEval.M)} kN·m`, tone: 'accent' },
              { label: '|V|max', value: `${fmt(sol.vMaxAbs)} kN`, tone: 'neutral' },
              {
                label: sol.mMaxPos >= Math.abs(sol.mMinNeg) ? 'Mmax (+)' : 'Mmin (-)',
                value: `${fmt(sol.mMaxPos >= Math.abs(sol.mMinNeg) ? sol.mMaxPos : sol.mMinNeg)} kN·m`,
                tone: 'ok'
              }
            ]}
          />
        </>
      ) : (
        <p className="mora-pg-note">Inspect the beam supports and applied loads above, then solve before checking.</p>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// 2. Planar Truss Solver + Component (`truss-2d`)
// ---------------------------------------------------------------------------

export interface TrussNode {
  id: string;
  x: number;
  y: number;
  support?: 'pin' | 'roller-y' | 'roller-x';
}

export interface TrussLoad {
  nodeIndex: number;
  fx: number;
  fy: number;
}

export interface TrussCutPlane {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export interface TrussConfig {
  nodes: TrussNode[];
  members: [number, number][];
  loads: TrussLoad[];
  sectionCut?: TrussCutPlane;
  highlightMember?: number;
}

export interface TrussMemberResult {
  index: number;
  a: number;
  b: number;
  force: number;
  state: 'T' | 'C' | '0';
  cut: boolean;
}

export interface TrussReactionResult {
  nodeIndex: number;
  nodeId: string;
  rx: number;
  ry: number;
}

export interface TrussSolution {
  solvable: boolean;
  reason?: string;
  members: TrussMemberResult[];
  reactions: TrussReactionResult[];
}

const DEFAULT_TRUSS_NODES: TrussNode[] = [
  { id: 'A', x: 0, y: 0, support: 'pin' },
  { id: 'B', x: 4, y: 0 },
  { id: 'C', x: 8, y: 0, support: 'roller-y' },
  { id: 'D', x: 2, y: 3 },
  { id: 'E', x: 6, y: 3 }
];

const DEFAULT_TRUSS_MEMBERS: [number, number][] = [
  [0, 1],
  [1, 2],
  [0, 3],
  [1, 3],
  [1, 4],
  [2, 4],
  [3, 4]
];

const DEFAULT_TRUSS_LOADS: TrussLoad[] = [
  { nodeIndex: 3, fx: 0, fy: -20 },
  { nodeIndex: 4, fx: 0, fy: -30 }
];

export function validateTrussConfig(raw: unknown): TrussConfig {
  const obj = asObj(raw);
  let nodes: TrussNode[] = DEFAULT_TRUSS_NODES;
  if (Array.isArray(obj.nodes) && obj.nodes.length >= 3 && obj.nodes.length <= 16) {
    const parsedNodes: TrussNode[] = [];
    obj.nodes.forEach((n, idx) => {
      const no = asObj(n);
      const id = typeof no.id === 'string' && no.id.trim() ? no.id.trim().slice(0, 6) : String.fromCharCode(65 + idx);
      const support =
        no.support === 'pin' || no.support === 'roller-y' || no.support === 'roller-x' ? no.support : undefined;
      parsedNodes.push({
        id,
        x: clampNum(no.x, -50, 50, idx * 2),
        y: clampNum(no.y, -50, 50, 0),
        support
      });
    });
    nodes = parsedNodes;
  }

  const indexById = new Map<string, number>();
  nodes.forEach((n, idx) => indexById.set(n.id, idx));
  const resolveNode = (ref: unknown): number => {
    if (typeof ref === 'number' && Number.isInteger(ref) && ref >= 0 && ref < nodes.length) return ref;
    if (typeof ref === 'string' && indexById.has(ref)) return indexById.get(ref)!;
    return -1;
  };

  let members: [number, number][] = DEFAULT_TRUSS_MEMBERS;
  if (Array.isArray(obj.members) && obj.members.length >= 3) {
    const parsedMembers: [number, number][] = [];
    for (const pair of obj.members.slice(0, 30)) {
      if (!Array.isArray(pair) || pair.length < 2) continue;
      const a = resolveNode(pair[0]);
      const b = resolveNode(pair[1]);
      if (a >= 0 && b >= 0 && a !== b) {
        parsedMembers.push([a, b]);
      }
    }
    if (parsedMembers.length >= 3) members = parsedMembers;
  }

  let loads: TrussLoad[] = DEFAULT_TRUSS_LOADS;
  if (Array.isArray(obj.loads)) {
    const parsedLoads: TrussLoad[] = [];
    for (const item of obj.loads.slice(0, 16)) {
      const l = asObj(item);
      const ni = resolveNode(l.node ?? l.nodeIndex);
      if (ni >= 0) {
        parsedLoads.push({
          nodeIndex: ni,
          fx: clampNum(l.fx, -1000, 1000, 0),
          fy: clampNum(l.fy, -1000, 1000, -10)
        });
      }
    }
    loads = parsedLoads;
  }

  let sectionCut: TrussCutPlane | undefined;
  const sc = asObj(obj.sectionCut);
  if (typeof sc.x1 === 'number' && typeof sc.y1 === 'number' && typeof sc.x2 === 'number' && typeof sc.y2 === 'number') {
    sectionCut = {
      x1: clampNum(sc.x1, -60, 60, 4),
      y1: clampNum(sc.y1, -60, 60, -1),
      x2: clampNum(sc.x2, -60, 60, 4),
      y2: clampNum(sc.y2, -60, 60, 4)
    };
  } else if (!Array.isArray(obj.nodes)) {
    sectionCut = { x1: 4.9, y1: -0.6, x2: 4.9, y2: 3.6 };
  }

  const highlightMember =
    typeof obj.highlightMember === 'number' && Number.isInteger(obj.highlightMember) && obj.highlightMember >= 0 && obj.highlightMember < members.length
      ? obj.highlightMember
      : undefined;

  return { nodes, members, loads, sectionCut, highlightMember };
}

function segmentsIntersect(ax: number, ay: number, bx: number, by: number, cx: number, cy: number, dx: number, dy: number): boolean {
  const cross = (px: number, py: number, qx: number, qy: number) => px * qy - py * qx;
  const rX = bx - ax;
  const rY = by - ay;
  const sX = dx - cx;
  const sY = dy - cy;
  const denom = cross(rX, rY, sX, sY);
  if (Math.abs(denom) < 1e-9) return false;
  const t = cross(cx - ax, cy - ay, sX, sY) / denom;
  const u = cross(cx - ax, cy - ay, rX, rY) / denom;
  return t > 0.01 && t < 0.99 && u > 0.01 && u < 0.99;
}

function solveLinearSystem(A: number[][], b: number[]): number[] | null {
  const n = b.length;
  const mat = A.map((row, i) => [...row, b[i]]);
  for (let col = 0; col < n; col++) {
    let pivotRow = col;
    let best = Math.abs(mat[col][col]);
    for (let r = col + 1; r < n; r++) {
      const val = Math.abs(mat[r][col]);
      if (val > best) {
        best = val;
        pivotRow = r;
      }
    }
    if (best < 1e-8) return null;
    if (pivotRow !== col) {
      const tmp = mat[col];
      mat[col] = mat[pivotRow];
      mat[pivotRow] = tmp;
    }
    const pivot = mat[col][col];
    for (let r = col + 1; r < n; r++) {
      const factor = mat[r][col] / pivot;
      if (Math.abs(factor) < 1e-12) continue;
      for (let c = col; c <= n; c++) {
        mat[r][c] -= factor * mat[col][c];
      }
    }
  }
  const x = new Array<number>(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let sum = mat[i][n];
    for (let j = i + 1; j < n; j++) {
      sum -= mat[i][j] * x[j];
    }
    x[i] = sum / mat[i][i];
  }
  return x;
}

export function solveTruss(cfg: TrussConfig): TrussSolution {
  const N = cfg.nodes.length;
  const M = cfg.members.length;
  const reactionCols: { nodeIndex: number; dir: 'x' | 'y' }[] = [];
  cfg.nodes.forEach((node, idx) => {
    if (node.support === 'pin') {
      reactionCols.push({ nodeIndex: idx, dir: 'x' }, { nodeIndex: idx, dir: 'y' });
    } else if (node.support === 'roller-y') {
      reactionCols.push({ nodeIndex: idx, dir: 'y' });
    } else if (node.support === 'roller-x') {
      reactionCols.push({ nodeIndex: idx, dir: 'x' });
    }
  });

  const R = reactionCols.length;
  const totalVars = M + R;
  const eqs = 2 * N;

  if (totalVars !== eqs) {
    return {
      solvable: false,
      reason: `Equilibrium mismatch: M + R = ${M} + ${R} != 2N = ${eqs}.`,
      members: [],
      reactions: []
    };
  }

  const A: number[][] = Array.from({ length: eqs }, () => new Array<number>(totalVars).fill(0));
  const b = new Array<number>(eqs).fill(0);

  // Member contributions (tension > 0 pulls node along unit vector away from node)
  cfg.members.forEach(([ia, ib], mIdx) => {
    const na = cfg.nodes[ia];
    const nb = cfg.nodes[ib];
    const dx = nb.x - na.x;
    const dy = nb.y - na.y;
    const len = Math.hypot(dx, dy);
    if (len < 1e-8) return;
    const ux = dx / len;
    const uy = dy / len;
    A[2 * ia][mIdx] += ux;
    A[2 * ia + 1][mIdx] += uy;
    A[2 * ib][mIdx] -= ux;
    A[2 * ib + 1][mIdx] -= uy;
  });

  // Reaction unknowns (+x or +y)
  reactionCols.forEach((rc, rIdx) => {
    const row = 2 * rc.nodeIndex + (rc.dir === 'x' ? 0 : 1);
    A[row][M + rIdx] += 1;
  });

  // External loads go to RHS as -F_ext
  for (const load of cfg.loads) {
    if (load.nodeIndex >= 0 && load.nodeIndex < N) {
      b[2 * load.nodeIndex] -= load.fx;
      b[2 * load.nodeIndex + 1] -= load.fy;
    }
  }

  const solved = solveLinearSystem(A, b);
  if (!solved) {
    return {
      solvable: false,
      reason: 'Truss geometry is unstable or singular.',
      members: [],
      reactions: []
    };
  }

  const members: TrussMemberResult[] = cfg.members.map(([ia, ib], idx) => {
    const f = solved[idx];
    const state: 'T' | 'C' | '0' = Math.abs(f) <= 1e-3 ? '0' : f > 0 ? 'T' : 'C';
    const cut = cfg.sectionCut
      ? segmentsIntersect(
          cfg.nodes[ia].x,
          cfg.nodes[ia].y,
          cfg.nodes[ib].x,
          cfg.nodes[ib].y,
          cfg.sectionCut.x1,
          cfg.sectionCut.y1,
          cfg.sectionCut.x2,
          cfg.sectionCut.y2
        )
      : false;
    return { index: idx, a: ia, b: ib, force: f, state, cut };
  });

  const reactionMap = new Map<number, TrussReactionResult>();
  reactionCols.forEach((rc, rIdx) => {
    const existing = reactionMap.get(rc.nodeIndex) || {
      nodeIndex: rc.nodeIndex,
      nodeId: cfg.nodes[rc.nodeIndex].id,
      rx: 0,
      ry: 0
    };
    if (rc.dir === 'x') existing.rx = solved[M + rIdx];
    else existing.ry = solved[M + rIdx];
    reactionMap.set(rc.nodeIndex, existing);
  });

  return {
    solvable: true,
    members,
    reactions: [...reactionMap.values()]
  };
}

export interface TrussCutAnalysis {
  valid: boolean;
  reason: string;
  cutMembers: number[];
  leftNodeIds: string[];
  rightNodeIds: string[];
}

function pointToSegmentDist(px: number, py: number, ax: number, ay: number, bx: number, by: number): number {
  const vx = bx - ax;
  const vy = by - ay;
  const l2 = vx * vx + vy * vy;
  if (l2 < 1e-9) return Math.hypot(px - ax, py - ay);
  const t = Math.max(0, Math.min(1, ((px - ax) * vx + (py - ay) * vy) / l2));
  return Math.hypot(px - (ax + t * vx), py - (ay + t * vy));
}

function computeMatrixRank3(rows: number[][]): number {
  const mat = rows.map(r => [...r]);
  const m = mat.length;
  const n = 3;
  let rank = 0;
  for (let col = 0; col < n && rank < m; col++) {
    let pivot = rank;
    let best = Math.abs(mat[rank][col]);
    for (let r = rank + 1; r < m; r++) {
      if (Math.abs(mat[r][col]) > best) {
        best = Math.abs(mat[r][col]);
        pivot = r;
      }
    }
    if (best < 1e-6) continue;
    [mat[rank], mat[pivot]] = [mat[pivot], mat[rank]];
    for (let r = rank + 1; r < m; r++) {
      const f = mat[r][col] / mat[rank][col];
      for (let c = col; c < n; c++) mat[r][c] -= f * mat[rank][c];
    }
    rank++;
  }
  return rank;
}

export function analyzeTrussCut(cfg: TrussConfig, sol: TrussSolution, cut: TrussCutPlane): TrussCutAnalysis {
  const xs = cfg.nodes.map(n => n.x);
  const ys = cfg.nodes.map(n => n.y);
  const span = Math.max(1, Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
  const jointTol = Math.max(0.12, span * 0.025);

  for (const n of cfg.nodes) {
    if (pointToSegmentDist(n.x, n.y, cut.x1, cut.y1, cut.x2, cut.y2) < jointTol) {
      return {
        valid: false,
        reason: `Cut passes through joint ${n.id} — place the cut strictly between joints.`,
        cutMembers: [],
        leftNodeIds: [],
        rightNodeIds: []
      };
    }
  }

  const cutMembers: number[] = [];
  const cutSet = new Set<number>();
  cfg.members.forEach(([ia, ib], idx) => {
    if (segmentsIntersect(cfg.nodes[ia].x, cfg.nodes[ia].y, cfg.nodes[ib].x, cfg.nodes[ib].y, cut.x1, cut.y1, cut.x2, cut.y2)) {
      cutMembers.push(idx);
      cutSet.add(idx);
    }
  });

  if (cutMembers.length === 0) {
    return {
      valid: false,
      reason: 'Cut does not cross any truss members.',
      cutMembers: [],
      leftNodeIds: [],
      rightNodeIds: []
    };
  }

  // Verify the cut splits the truss into disconnected bodies
  const adj: number[][] = cfg.nodes.map(() => []);
  cfg.members.forEach(([ia, ib], idx) => {
    if (cutSet.has(idx)) return;
    adj[ia].push(ib);
    adj[ib].push(ia);
  });
  const visited = new Set<number>([0]);
  const q = [0];
  while (q.length > 0) {
    const u = q.shift()!;
    for (const v of adj[u]) {
      if (!visited.has(v)) {
        visited.add(v);
        q.push(v);
      }
    }
  }
  if (visited.size === cfg.nodes.length) {
    return {
      valid: false,
      reason: 'Cut does not split the truss into two separate free bodies.',
      cutMembers,
      leftNodeIds: [],
      rightNodeIds: []
    };
  }

  const leftNodeIds = cfg.nodes.filter((_, idx) => visited.has(idx)).map(n => n.id);
  const rightNodeIds = cfg.nodes.filter((_, idx) => !visited.has(idx)).map(n => n.id);

  if (cutMembers.length > 3) {
    return {
      valid: false,
      reason: `${cutMembers.length} members cut (max 3 unknowns in 2D equilibrium) — cannot solve directly from this cut.`,
      cutMembers,
      leftNodeIds,
      rightNodeIds
    };
  }

  // Check 2D equilibrium linear independence [ux, uy, x*uy - y*ux] of cut members
  const eqCols: number[][] = cutMembers.map(mIdx => {
    const [ia, ib] = cfg.members[mIdx];
    const na = cfg.nodes[ia];
    const nb = cfg.nodes[ib];
    const len = Math.max(1e-8, Math.hypot(nb.x - na.x, nb.y - na.y));
    const ux = (nb.x - na.x) / len;
    const uy = (nb.y - na.y) / len;
    return [ux, uy, na.x * uy - na.y * ux];
  });
  // Transpose into <= 3 rows of length 3 for rank check
  const eqMat: number[][] = [0, 1, 2].map(r => eqCols.map(c => c[r]).concat(new Array(3 - eqCols.length).fill(0)));
  if (computeMatrixRank3(eqMat) < cutMembers.length) {
    return {
      valid: false,
      reason: 'Cut members are concurrent or parallel — equilibrium equations are dependent.',
      cutMembers,
      leftNodeIds,
      rightNodeIds
    };
  }

  const summary = cutMembers
    .map(idx => {
      const [ia, ib] = cfg.members[idx];
      const m = sol.members[idx];
      const name = `${cfg.nodes[ia].id}${cfg.nodes[ib].id}`;
      if (!m || !sol.solvable) return name;
      return `${name} = ${m.state === '0' ? '0' : `${fmt(Math.abs(m.force), 1)} kN (${m.state})`}`;
    })
    .join(' · ');

  return {
    valid: true,
    reason: `Valid cut (${cutMembers.length} unknowns): ${summary}`,
    cutMembers,
    leftNodeIds,
    rightNodeIds
  };
}

function Truss2dView(props: TrussConfig & { reveal?: PlaygroundReveal }) {
  const reveal: PlaygroundReveal = props.reveal === 'setup-only' ? 'setup-only' : 'explore';
  const [scale, setScale] = useState(1);
  const [selectedMember, setSelectedMember] = useState<number | null>(props.highlightMember ?? 0);
  const [showSection, setShowSection] = useState(Boolean(props.sectionCut));

  const xs0 = props.nodes.map(n => n.x);
  const ys0 = props.nodes.map(n => n.y);
  const bMinX = Math.min(...xs0);
  const bMaxX = Math.max(...xs0);
  const bMinY = Math.min(...ys0);
  const bMaxY = Math.max(...ys0);
  const defaultCutX = props.sectionCut ? (props.sectionCut.x1 + props.sectionCut.x2) / 2 : (bMinX + bMaxX) / 2;
  const [cutX, setCutX] = useState(defaultCutX);
  const [cutAngleDeg, setCutAngleDeg] = useState(0);
  const [draggingCut, setDraggingCut] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

  const effectiveCfg = useMemo<TrussConfig>(() => {
    const s = reveal === 'setup-only' ? 1 : scale;
    return {
      ...props,
      loads: props.loads.map(l => ({ ...l, fx: l.fx * s, fy: l.fy * s }))
    };
  }, [props, scale, reveal]);

  const sol = useMemo(() => solveTruss(effectiveCfg), [effectiveCfg]);

  // Fit truss bounding box cleanly in SVG
  const xs = effectiveCfg.nodes.map(n => n.x);
  const ys = effectiveCfg.nodes.map(n => n.y);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const spanX = Math.max(1, maxX - minX);
  const spanY = Math.max(1, maxY - minY);

  const W = 640;
  const H = 270;
  const padX = 76;
  const padY = 58;
  const sFactor = Math.min((W - 2 * padX) / spanX, (H - 2 * padY) / spanY);
  const cxOffset = (W - spanX * sFactor) / 2;
  const cyBottom = H - padY - ((spanY * sFactor) < H - 2 * padY ? 10 : 0);

  const mapX = (x: number) => cxOffset + (x - minX) * sFactor;
  const mapY = (y: number) => cyBottom - (y - minY) * sFactor;
  const unmapX = (px: number) => minX + (px - cxOffset) / sFactor;

  const activeCut = useMemo<TrussCutPlane>(() => {
    const midY = (minY + maxY) / 2;
    const halfH = spanY * 0.72 + 0.6;
    const dx = Math.tan((cutAngleDeg * Math.PI) / 180) * halfH;
    return {
      x1: cutX - dx,
      y1: midY - halfH,
      x2: cutX + dx,
      y2: midY + halfH
    };
  }, [cutX, cutAngleDeg, minY, maxY, spanY]);

  const cutAnalysis = useMemo(
    () => (reveal === 'explore' && showSection ? analyzeTrussCut(effectiveCfg, sol, activeCut) : null),
    [reveal, showSection, effectiveCfg, sol, activeCut]
  );
  const cutSet = useMemo(() => new Set(cutAnalysis?.cutMembers || []), [cutAnalysis]);

  const maxForce = Math.max(1, ...sol.members.map(m => Math.abs(m.force)));
  const activeMember = selectedMember !== null && sol.members[selectedMember] ? sol.members[selectedMember] : null;

  const onSvgPointer = (event: PointerEvent<SVGSVGElement>, isMove = false) => {
    if (reveal !== 'explore' || !showSection) return;
    if (isMove && !draggingCut) return;
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const svgX = ((event.clientX - rect.left) / rect.width) * W;
    const worldX = clampNum(unmapX(svgX), minX, maxX, cutX);
    setCutX(Number(worldX.toFixed(2)));
  };

  return (
    <div className="mora-pg-stack">
      <svg
        ref={svgRef}
        className="mora-pg-svg"
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="2D planar truss diagram"
        style={{ touchAction: reveal === 'explore' && showSection ? 'none' : undefined }}
        onPointerMove={e => onSvgPointer(e, true)}
        onPointerUp={() => setDraggingCut(false)}
        onPointerLeave={() => setDraggingCut(false)}
      >
        <rect x="0" y="0" width={W} height={H} rx="14" fill="#FFFFFF" />

        {/* Members */}
        {effectiveCfg.members.map(([ia, ib], idx) => {
          const na = effectiveCfg.nodes[ia];
          const nb = effectiveCfg.nodes[ib];
          const x1 = mapX(na.x);
          const y1 = mapY(na.y);
          const x2 = mapX(nb.x);
          const y2 = mapY(nb.y);
          const mRes = sol.members[idx];
          const isSelected = reveal === 'explore' && selectedMember === idx;
          const isCutHighlight = reveal === 'explore' && showSection && cutSet.has(idx);

          let stroke = '#334155';
          let strokeWidth = 4;
          let dash: string | undefined;

          if (reveal === 'explore' && sol.solvable && mRes) {
            if (mRes.state === 'T') stroke = '#2563EB';
            else if (mRes.state === 'C') stroke = '#DC2626';
            else {
              stroke = '#94A3B8';
              dash = '5 4';
            }
            strokeWidth = 3 + (Math.abs(mRes.force) / maxForce) * 3.5;
          }

          return (
            <g
              key={`m-${idx}`}
              style={{ cursor: reveal === 'explore' ? 'pointer' : 'default' }}
              onClick={() => reveal === 'explore' && setSelectedMember(idx)}
            >
              {(isSelected || isCutHighlight) && (
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={isCutHighlight ? (cutAnalysis?.valid ? '#16A34A' : '#F59E0B') : '#0F172A'}
                  strokeWidth={strokeWidth + 6}
                  strokeLinecap="round"
                  opacity="0.28"
                />
              )}
              <line
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={stroke}
                strokeWidth={strokeWidth}
                strokeDasharray={dash}
                strokeLinecap="round"
              />
              {reveal === 'explore' && sol.solvable && mRes && (
                <text
                  x={(x1 + x2) / 2}
                  y={(y1 + y2) / 2 - 7}
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="700"
                  fill={mRes.state === 'T' ? '#1D4ED8' : mRes.state === 'C' ? '#B91C1C' : '#64748B'}
                >
                  {mRes.state === '0' ? '0' : `${fmt(Math.abs(mRes.force), 1)} (${mRes.state})`}
                </text>
              )}
            </g>
          );
        })}

        {/* Draggable Section cut plane */}
        {reveal === 'explore' && showSection && (
          <g
            style={{ cursor: 'ew-resize' }}
            onPointerDown={e => {
              e.currentTarget.setPointerCapture?.(e.pointerId);
              setDraggingCut(true);
              onSvgPointer(e as unknown as PointerEvent<SVGSVGElement>, false);
            }}
          >
            <line
              x1={mapX(activeCut.x1)}
              y1={mapY(activeCut.y1)}
              x2={mapX(activeCut.x2)}
              y2={mapY(activeCut.y2)}
              stroke={cutAnalysis?.valid ? '#16A34A' : '#DC2626'}
              strokeWidth="2.5"
              strokeDasharray="6 4"
            />
            <circle
              cx={mapX(cutX)}
              cy={(mapY(activeCut.y1) + mapY(activeCut.y2)) / 2}
              r="8"
              fill={cutAnalysis?.valid ? '#16A34A' : '#DC2626'}
              stroke="#FFFFFF"
              strokeWidth="2"
            />
          </g>
        )}

        {/* External loads */}
        {effectiveCfg.loads.map((load, idx) => {
          const n = effectiveCfg.nodes[load.nodeIndex];
          if (!n) return null;
          const px = mapX(n.x);
          const py = mapY(n.y);
          const mag = Math.hypot(load.fx, load.fy);
          if (mag < 1e-4) return null;
          const ux = load.fx / mag;
          const uy = -load.fy / mag; // SVG y is downward
          const tailX = px - ux * 42;
          const tailY = py - uy * 42;
          return (
            <g key={`tl-${idx}`}>
              <line x1={tailX} y1={tailY} x2={px - ux * 9} y2={py - uy * 9} stroke="#DC2626" strokeWidth="2.5" />
              <circle cx={px - ux * 9} cy={py - uy * 9} r="3.5" fill="#DC2626" />
              <text x={tailX} y={tailY - 6} textAnchor="middle" fontSize="11" fontWeight="700" fill="#B91C1C">
                {fmt(mag, 1)} kN
              </text>
            </g>
          );
        })}

        {/* Supports + Joints */}
        {effectiveCfg.nodes.map((node, idx) => {
          const px = mapX(node.x);
          const py = mapY(node.y);
          return (
            <g key={`n-${node.id}-${idx}`}>
              {node.support === 'pin' && (
                <g transform={`translate(${px},${py + 6})`}>
                  <polygon points="0,0 -10,16 10,16" fill="#E2E8F0" stroke="#1E293B" strokeWidth="1.8" />
                  <line x1="-13" y1="16" x2="13" y2="16" stroke="#1E293B" strokeWidth="2" />
                </g>
              )}
              {node.support === 'roller-y' && (
                <g transform={`translate(${px},${py + 6})`}>
                  <circle cx="0" cy="8" r="8" fill="#E2E8F0" stroke="#1E293B" strokeWidth="1.8" />
                  <line x1="-12" y1="16" x2="12" y2="16" stroke="#1E293B" strokeWidth="2" />
                </g>
              )}
              <circle cx={px} cy={py} r="6.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.4" />
              <text x={px - 12} y={py - 10} fontSize="11.5" fontWeight="700" fill="#0F172A">
                {node.id}
              </text>
            </g>
          );
        })}
      </svg>

      {reveal === 'explore' ? (
        <>
          <div className="mora-pg-controls">
            <PlaygroundSlider
              label="Load scale"
              min={0.5}
              max={2}
              step={0.1}
              value={scale}
              formatValue={v => `${fmt(v, 1)}×`}
              onChange={setScale}
            />
            {showSection && (
              <>
                <PlaygroundSlider
                  label="Section cut X"
                  min={minX}
                  max={maxX}
                  step={0.05}
                  value={cutX}
                  formatValue={v => `${fmt(v, 2)} m`}
                  onChange={setCutX}
                />
                <PlaygroundSlider
                  label="Cut tilt"
                  min={-45}
                  max={45}
                  step={1}
                  value={cutAngleDeg}
                  formatValue={v => `${v}°`}
                  onChange={setCutAngleDeg}
                />
              </>
            )}
            <div className="mora-pg-row">
              <PlaygroundToggle label="Method of Sections cut" pressed={showSection} onChange={setShowSection} />
              {scale !== 1 && (
                <button type="button" className="mora-pg-reset" onClick={() => setScale(1)}>
                  Reset scale
                </button>
              )}
            </div>
          </div>

          {cutAnalysis && (
            <div className="mora-pg-alert" role="status" data-tone={cutAnalysis.valid ? 'ok' : 'danger'}>
              {cutAnalysis.reason}
            </div>
          )}

          {sol.solvable ? (
            <PlaygroundStatRow
              items={[
                ...(activeMember
                  ? [
                      {
                        label: `Member ${effectiveCfg.nodes[activeMember.a].id}${effectiveCfg.nodes[activeMember.b].id}`,
                        value:
                          activeMember.state === '0'
                            ? 'Zero-force (0)'
                            : `${fmt(Math.abs(activeMember.force))} kN (${activeMember.state === 'T' ? 'Tension' : 'Compression'})`,
                        tone: activeMember.state === 'T' ? ('accent' as const) : activeMember.state === 'C' ? ('danger' as const) : ('neutral' as const)
                      }
                    ]
                  : []),
                ...sol.reactions.map(r => ({
                  label: `Reaction ${r.nodeId}`,
                  value: Math.abs(r.rx) > 1e-3 ? `(${fmt(r.rx)}, ${fmt(r.ry)}) kN` : `${fmt(r.ry)} kN ↑`,
                  tone: 'ok' as const
                }))
              ]}
            />
          ) : (
            <p className="mora-pg-note">{sol.reason}</p>
          )}
        </>
      ) : (
        <p className="mora-pg-note">Inspect joints, supports, and external loads before solving member forces.</p>
      )}
    </div>
  );
}

export const MECHANICS_PLAYGROUNDS: readonly PlaygroundDefinition<any>[] = [
  {
    kind: 'beam-sfd-bmd',
    title: 'Beam SFD & BMD Explorer',
    domain: 'mechanics',
    summary: 'Inspect reactions, Shear Force (V), and Bending Moment (M) for point, UDL, UVL, and moment loads.',
    defaultReveal: { prompt: 'setup-only', explanation: 'explore' },
    validate: validateBeamConfig,
    Component: BeamSfdBmdView
  },
  {
    kind: 'truss-2d',
    title: '2D Truss Equilibrium Explorer',
    domain: 'mechanics',
    summary: 'Solve nodal equilibrium with Tension/Compression color coding and Method of Sections.',
    defaultReveal: { prompt: 'setup-only', explanation: 'explore' },
    validate: validateTrussConfig,
    Component: Truss2dView
  }
];

registerDomainPlaygrounds(MECHANICS_PLAYGROUNDS);
