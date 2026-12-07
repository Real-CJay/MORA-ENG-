import { useMemo, useState } from 'react';
import { PlaygroundPills, PlaygroundSlider, PlaygroundStatRow } from '../../PlaygroundShell';
import type { PlaygroundDefinition, PlaygroundReveal } from '../../types';
import { asObj, clampNum, fmt, radToDeg } from '../shared';

export type FreeSurfaceMode = 'linear' | 'vortex';

export interface FreeSurfaceConfig {
  mode: FreeSurfaceMode;
  width: number; // L (or 2R in vortex) (m)
  height: number; // H (m)
  depth: number; // h0 (m)
  ax: number; // m/s^2
  az: number; // m/s^2
  omega: number; // rad/s
  rho: number; // kg/m^3
}

export function validateFreeSurfaceConfig(raw: unknown): FreeSurfaceConfig {
  const o = asObj(raw);
  const mode: FreeSurfaceMode = o.mode === 'vortex' ? 'vortex' : 'linear';
  const height = clampNum(o.height, 0.4, 6, 1.5);
  return {
    mode,
    width: clampNum(o.width, 0.4, 6, 2.0),
    height,
    depth: clampNum(o.depth, 0.1, height * 0.95, Math.min(0.9, height * 0.65)),
    ax: clampNum(o.ax, -15, 15, 4.905),
    az: clampNum(o.az, -6, 10, 0),
    omega: clampNum(o.omega, 0, 20, 6),
    rho: clampNum(o.rho, 600, 1400, 1000)
  };
}

export function analyzeFreeSurface(cfg: FreeSurfaceConfig) {
  const g = 9.81;
  if (cfg.mode === 'linear') {
    const gEff = Math.max(0.5, g + cfg.az);
    const slope = cfg.ax / gEff;
    const angleDeg = radToDeg(Math.atan(slope));
    const hLeft = cfg.depth + (cfg.width / 2) * slope;
    const hRight = cfg.depth - (cfg.width / 2) * slope;
    const spills = Math.max(hLeft, hRight) > cfg.height + 1e-4;
    const bottomExposed = Math.min(hLeft, hRight) < -1e-4;
    const maxDepth = Math.min(cfg.height, Math.max(0, Math.max(hLeft, hRight)));
    const pMaxKPa = (cfg.rho * gEff * maxDepth) / 1000;
    return {
      slope,
      angleDeg,
      hLeft: Math.max(0, Math.min(cfg.height, hLeft)),
      hRight: Math.max(0, Math.min(cfg.height, hRight)),
      spills,
      bottomExposed,
      pMaxKPa,
      deltaZ: Math.abs(hLeft - hRight),
      zCenter: cfg.depth,
      zRim: cfg.depth
    };
  }
  const R = cfg.width / 2;
  const deltaZ = (cfg.omega * cfg.omega * R * R) / (2 * g);
  const zCenterRaw = cfg.depth - deltaZ / 2;
  const zRimRaw = cfg.depth + deltaZ / 2;
  const spills = zRimRaw > cfg.height + 1e-4;
  const dryCenter = zCenterRaw < -1e-4;
  const zRim = Math.min(cfg.height, Math.max(0, zRimRaw));
  const zCenter = Math.max(0, Math.min(cfg.height, zCenterRaw));
  const pMaxKPa = (cfg.rho * g * zRim) / 1000;
  return {
    slope: 0,
    angleDeg: 0,
    hLeft: zRim,
    hRight: zRim,
    spills,
    bottomExposed: dryCenter,
    pMaxKPa,
    deltaZ,
    zCenter,
    zRim
  };
}

function FreeSurfaceWidget(props: FreeSurfaceConfig & { reveal?: PlaygroundReveal }) {
  const isSetup = props.reveal === 'setup-only';
  const [mode, setMode] = useState<FreeSurfaceMode>(props.mode);
  const [ax, setAx] = useState(props.ax);
  const [az, setAz] = useState(props.az);
  const [omega, setOmega] = useState(props.omega);

  const cfg = useMemo<FreeSurfaceConfig>(
    () => ({ ...props, mode, ax, az, omega }),
    [props, mode, ax, az, omega]
  );
  const info = useMemo(() => analyzeFreeSurface(cfg), [cfg]);

  const W = 500;
  const H = 240;
  const tankX = 95;
  const tankW = 310;
  const tankBottom = 208;
  const tankH = 148;
  const mapY = (z: number) => tankBottom - (Math.max(0, Math.min(cfg.height, z)) / cfg.height) * tankH;

  const fluidPath = useMemo(() => {
    if (isSetup) {
      const y0 = mapY(cfg.depth);
      return `M${tankX},${tankBottom} L${tankX},${fmt(y0, 1)} L${tankX + tankW},${fmt(y0, 1)} L${tankX + tankW},${tankBottom} Z`;
    }
    if (mode === 'linear') {
      const yL = mapY(info.hLeft);
      const yR = mapY(info.hRight);
      return `M${tankX},${tankBottom} L${tankX},${fmt(yL, 1)} L${tankX + tankW},${fmt(yR, 1)} L${tankX + tankW},${tankBottom} Z`;
    }
    const pts: string[] = [`M${tankX},${tankBottom}`];
    const N = 40;
    const R = cfg.width / 2;
    for (let i = 0; i <= N; i++) {
      const u = i / N;
      const r = (u * 2 - 1) * R;
      const z = info.zCenter + ((cfg.omega * cfg.omega * r * r) / (2 * 9.81));
      pts.push(`L${fmt(tankX + u * tankW, 1)},${fmt(mapY(z), 1)}`);
    }
    pts.push(`L${tankX + tankW},${tankBottom} Z`);
    return pts.join(' ');
  }, [isSetup, mode, cfg, info]);

  return (
    <div className="mora-pg-controls">
      {!isSetup && (
        <PlaygroundPills
          label="Acceleration mode"
          value={mode}
          onChange={setMode}
          options={[
            { value: 'linear', label: 'Linear Acceleration (aₓ)' },
            { value: 'vortex', label: 'Forced Vortex (ω)' }
          ]}
        />
      )}

      <svg className="mora-pg-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Rigid-body fluid free surface">
        <path d={fluidPath} fill="#93C5FD" fillOpacity="0.65" stroke="#2563EB" strokeWidth="2" />
        <polyline
          points={`${tankX},${tankBottom - tankH} ${tankX},${tankBottom} ${tankX + tankW},${tankBottom} ${tankX + tankW},${tankBottom - tankH}`}
          fill="none"
          stroke="#1E293B"
          strokeWidth="3"
        />
        <line
          x1={tankX}
          y1={mapY(cfg.depth)}
          x2={tankX + tankW}
          y2={mapY(cfg.depth)}
          stroke="#64748B"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />
        <text x={W / 2} y="24" textAnchor="middle" fontSize="12" fontWeight="650" fill="#334155">
          {mode === 'linear'
            ? `aₓ = ${fmt(cfg.ax, 2)} m/s² →  (L = ${fmt(cfg.width, 1)} m, H = ${fmt(cfg.height, 1)} m)`
            : `ω = ${fmt(cfg.omega, 1)} rad/s ↻  (R = ${fmt(cfg.width / 2, 2)} m, H = ${fmt(cfg.height, 1)} m)`}
        </text>
      </svg>

      {!isSetup && (
        <>
          {(info.spills || info.bottomExposed) && (
            <div className="mora-pg-alert" data-tone="warn">
              {info.spills ? 'Liquid spills over the rim! ' : ''}
              {info.bottomExposed ? (mode === 'vortex' ? 'Dry center exposed on tank bottom.' : 'Tank floor partially uncovered.') : ''}
            </div>
          )}

          <div className="visual-sliders">
            {mode === 'linear' ? (
              <>
                <PlaygroundSlider label="Horizontal aₓ" min={-12} max={12} step={0.5} value={ax} unit="m/s²" onChange={setAx} />
                <PlaygroundSlider label="Vertical a_z" min={-4} max={8} step={0.5} value={az} unit="m/s²" onChange={setAz} />
              </>
            ) : (
              <PlaygroundSlider label="Angular speed ω" min={0} max={15} step={0.5} value={omega} unit="rad/s" onChange={setOmega} />
            )}
          </div>

          <PlaygroundStatRow
            items={
              mode === 'linear'
                ? [
                    { label: 'Surface Angle θ', value: `${fmt(info.angleDeg, 1)}°`, tone: 'accent' },
                    { label: 'tan θ = aₓ/(g+a_z)', value: fmt(info.slope, 3) },
                    { label: 'Left / Right depth', value: `${fmt(info.hLeft, 2)} / ${fmt(info.hRight, 2)} m` },
                    { label: 'Max bottom P', value: `${fmt(info.pMaxKPa, 2)} kPa`, tone: 'ok' }
                  ]
                : [
                    { label: 'Parabolic Δz', value: `${fmt(info.deltaZ, 2)} m`, tone: 'accent' },
                    { label: 'Center depth z₀', value: `${fmt(info.zCenter, 2)} m` },
                    { label: 'Rim depth z_R', value: `${fmt(info.zRim, 2)} m` },
                    { label: 'Rim bottom P', value: `${fmt(info.pMaxKPa, 2)} kPa`, tone: 'ok' }
                  ]
            }
          />
        </>
      )}
    </div>
  );
}

export const FREE_SURFACE_DEF: PlaygroundDefinition<FreeSurfaceConfig> = {
  kind: 'fluid-free-surface',
  title: 'Rigid-Body Fluid Free Surface Lab',
  domain: 'fluids',
  summary: 'Linearly accelerating tank tilt and forced-vortex parabolic free surface with spill and dry-bottom detection.',
  defaultReveal: { prompt: 'setup-only', explanation: 'explore' },
  validate: validateFreeSurfaceConfig,
  Component: FreeSurfaceWidget
};
