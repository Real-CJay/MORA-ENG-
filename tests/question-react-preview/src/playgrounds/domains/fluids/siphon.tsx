import { useMemo, useState } from 'react';
import { PlaygroundSlider, PlaygroundStatRow } from '../../PlaygroundShell';
import type { PlaygroundDefinition, PlaygroundReveal } from '../../types';
import { asObj, clampNum, fmt } from '../shared';

export interface SiphonConfig {
  z1: number; // reservoir surface (m)
  zCrest: number; // crest elevation (m)
  z2: number; // outlet elevation (m)
  diameter: number; // pipe diameter D (m)
  nozzleDiameter: number; // exit nozzle d (m)
  lengthToCrest: number; // m
  totalLength: number; // m
  frictionFactor: number; // Darcy f
  minorLossK: number; // sum K_L
  atmHead: number; // m of fluid (10.33)
  vaporHead: number; // m of fluid (0.24)
  rho: number; // kg/m^3
}

export function validateSiphonConfig(raw: unknown): SiphonConfig {
  const o = asObj(raw);
  const z1 = clampNum(o.z1, 0, 30, 6);
  const zCrest = clampNum(o.zCrest, z1, 45, Math.max(z1 + 3, 9));
  const z2 = clampNum(o.z2, -10, z1, Math.min(1, z1));
  const diameter = clampNum(o.diameter, 0.02, 1.0, 0.1);
  const nozzleDiameter = clampNum(o.nozzleDiameter, 0.015, diameter, diameter);
  const totalLength = clampNum(o.totalLength, 2, 200, 20);
  const lengthToCrest = clampNum(o.lengthToCrest, 1, totalLength, Math.min(8, totalLength * 0.4));
  return {
    z1,
    zCrest,
    z2,
    diameter,
    nozzleDiameter,
    lengthToCrest,
    totalLength,
    frictionFactor: clampNum(o.frictionFactor, 0, 0.1, 0.02),
    minorLossK: clampNum(o.minorLossK, 0, 10, 0.5),
    atmHead: clampNum(o.atmHead, 5, 15, 10.33),
    vaporHead: clampNum(o.vaporHead, 0.05, 3, 0.24),
    rho: clampNum(o.rho, 600, 1400, 1000)
  };
}

export function analyzeSiphon(cfg: SiphonConfig) {
  const g = 9.81;
  const H = Math.max(0, cfg.z1 - cfg.z2);
  const beta = (cfg.nozzleDiameter / cfg.diameter) ** 2;
  const lossCoeff = cfg.frictionFactor * (cfg.totalLength / cfg.diameter) + cfg.minorLossK;
  const vNozzle = Math.sqrt((2 * g * H) / (1 + beta * beta * lossCoeff));
  const vPipe = beta * vNozzle;
  const areaNozzle = (Math.PI / 4) * cfg.nozzleDiameter * cfg.nozzleDiameter;
  const flowM3s = areaNozzle * vNozzle;
  const flowLs = flowM3s * 1000;
  const velHeadPipe = (vPipe * vPipe) / (2 * g);
  const velHeadNozzle = (vNozzle * vNozzle) / (2 * g);
  const hfCrest = (cfg.frictionFactor * (cfg.lengthToCrest / cfg.diameter) + 0.5 * cfg.minorLossK) * velHeadPipe;
  const hfTotal = lossCoeff * velHeadPipe;
  const crestGaugeHead = cfg.z1 - cfg.zCrest - velHeadPipe - hfCrest;
  const crestAbsHead = cfg.atmHead + crestGaugeHead;
  const crestAbsKPa = (cfg.rho * g * crestAbsHead) / 1000;
  const cavitates = crestAbsHead <= cfg.vaporHead;
  return {
    drivingHead: H,
    vNozzle,
    vPipe,
    flowM3s,
    flowLs,
    velHeadPipe,
    velHeadNozzle,
    hfCrest,
    hfTotal,
    crestGaugeHead,
    crestAbsHead,
    crestAbsKPa,
    cavitates
  };
}

function SiphonWidget(props: SiphonConfig & { reveal?: PlaygroundReveal }) {
  const isSetup = props.reveal === 'setup-only';
  const [zCrest, setZCrest] = useState(props.zCrest);
  const [z2, setZ2] = useState(props.z2);
  const [frictionFactor, setFrictionFactor] = useState(props.frictionFactor);
  const [nozzleDiameter, setNozzleDiameter] = useState(props.nozzleDiameter);

  const cfg = useMemo<SiphonConfig>(
    () => ({ ...props, zCrest, z2, frictionFactor, nozzleDiameter }),
    [props, zCrest, z2, frictionFactor, nozzleDiameter]
  );
  const info = useMemo(() => analyzeSiphon(cfg), [cfg]);

  const W = 520;
  const H = 250;
  const minZ = Math.min(cfg.z2, 0) - 1;
  const maxZ = Math.max(cfg.zCrest, cfg.z1) + 2;
  const mapY = (z: number) => 224 - ((z - minZ) / Math.max(2, maxZ - minZ)) * 190;

  const y1 = mapY(cfg.z1);
  const yC = mapY(cfg.zCrest);
  const y2 = mapY(cfg.z2);
  const eglCrestY = mapY(cfg.z1 - info.hfCrest);
  const hglCrestY = mapY(cfg.z1 - info.hfCrest - info.velHeadPipe);
  const eglExitY = mapY(cfg.z2 + info.velHeadNozzle);

  return (
    <div className="mora-pg-controls">
      <svg className="mora-pg-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Siphon Bernoulli and EGL/HGL diagram">
        {/* Reservoir */}
        <rect x="28" y={y1} width="110" height={Math.max(20, 224 - y1)} fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.5" />
        <line x1="28" y1={y1} x2="138" y2={y1} stroke="#2563EB" strokeWidth="2.5" />
        <text x="83" y={y1 - 6} textAnchor="middle" fontSize="11" fontWeight="650" fill="#1E40AF">
          z₁ = {fmt(cfg.z1, 1)} m
        </text>

        {/* Siphon tube */}
        <path
          d={`M105,${Math.min(212, y1 + 36)} L105,${yC} Q105,${yC - 16} 260,${yC} L435,${yC} L435,${y2}`}
          fill="none"
          stroke={info.cavitates && !isSetup ? '#DC2626' : '#334155'}
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={`M105,${Math.min(212, y1 + 36)} L105,${yC} Q105,${yC - 16} 260,${yC} L435,${yC} L435,${y2}`}
          fill="none"
          stroke="#EFF6FF"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {!isSetup && !info.cavitates && info.vPipe > 0.05 && (
          <path
            className="mora-flow-dash"
            d={`M105,${Math.min(212, y1 + 36)} L105,${yC} Q105,${yC - 16} 260,${yC} L435,${yC} L435,${y2}`}
            fill="none"
            stroke="#2563EB"
            strokeWidth="2.4"
            strokeDasharray="8 10"
            style={{ animationDuration: `${Math.max(0.45, Math.min(2.2, 2.4 / Math.max(0.4, info.vPipe))).toFixed(2)}s` }}
          />
        )}
        {cfg.nozzleDiameter < cfg.diameter * 0.96 && (
          <polygon points={`429,${y2 - 8} 441,${y2 - 8} 438,${y2 + 4} 432,${y2 + 4}`} fill="#334155" />
        )}

        <text x="270" y={Math.max(16, yC - 14)} textAnchor="middle" fontSize="11" fontWeight="650" fill="#334155">
          Crest z_c = {fmt(cfg.zCrest, 1)} m
        </text>
        <text x="448" y={y2 + 4} fontSize="11" fontWeight="650" fill="#334155">
          z₂ = {fmt(cfg.z2, 1)} m
        </text>

        {!isSetup && (
          <>
            {/* EGL */}
            <polyline
              points={`105,${fmt(y1, 1)} 270,${fmt(eglCrestY, 1)} 435,${fmt(eglExitY, 1)}`}
              fill="none"
              stroke="#7C3AED"
              strokeWidth="2"
              strokeDasharray="6 3"
            />
            {/* HGL */}
            <polyline
              points={`105,${fmt(y1, 1)} 270,${fmt(hglCrestY, 1)} 435,${fmt(y2, 1)}`}
              fill="none"
              stroke="#0284C7"
              strokeWidth="2"
              strokeDasharray="3 3"
            />
            {info.cavitates && (
              <g>
                <circle className="mora-bubble-rise" cx="258" cy={yC} r="5" fill="#FCA5A5" stroke="#DC2626" strokeWidth="1.5" />
                <circle className="mora-bubble-rise" cx="272" cy={yC - 2} r="3.5" fill="#FCA5A5" stroke="#DC2626" strokeWidth="1.5" style={{ animationDelay: '0.25s' }} />
                <circle className="mora-bubble-rise" cx="285" cy={yC + 1} r="4.5" fill="#FCA5A5" stroke="#DC2626" strokeWidth="1.5" style={{ animationDelay: '0.5s' }} />
              </g>
            )}
            <text x="16" y="18" fontSize="10.5" fontWeight="650" fill="#7C3AED">--- EGL</text>
            <text x="78" y="18" fontSize="10.5" fontWeight="650" fill="#0284C7">··· HGL</text>
          </>
        )}
      </svg>

      {!isSetup && (
        <>
          <div className="mora-pg-alert" data-tone={info.cavitates ? 'danger' : 'ok'}>
            {info.cavitates
              ? `Cavitation at crest! Absolute head ${fmt(info.crestAbsHead, 2)} m ≤ vapor head ${fmt(cfg.vaporHead, 2)} m — siphon breaks.`
              : `No cavitation: crest absolute head ${fmt(info.crestAbsHead, 2)} m > vapor head ${fmt(cfg.vaporHead, 2)} m.`}
          </div>

          <div className="visual-sliders">
            <PlaygroundSlider label="Crest elevation z_c" min={cfg.z1} max={cfg.z1 + 14} step={0.5} value={zCrest} unit="m" onChange={setZCrest} />
            <PlaygroundSlider label="Outlet elevation z₂" min={-2} max={cfg.z1} step={0.5} value={z2} unit="m" onChange={setZ2} />
            <PlaygroundSlider label="Darcy friction f" min={0} max={0.06} step={0.005} value={frictionFactor} onChange={setFrictionFactor} />
            <PlaygroundSlider label="Nozzle diameter d" min={Number((cfg.diameter * 0.4).toFixed(3))} max={cfg.diameter} step={0.005} value={nozzleDiameter} unit="m" onChange={setNozzleDiameter} />
          </div>

          <PlaygroundStatRow
            items={[
              { label: 'Exit velocity v₂', value: `${fmt(info.vNozzle, 2)} m/s`, tone: 'accent' },
              { label: 'Flow rate Q', value: `${fmt(info.flowLs, 2)} L/s` },
              { label: 'Crest P_abs', value: `${fmt(info.crestAbsKPa, 1)} kPa`, tone: info.cavitates ? 'danger' : 'ok' },
              { label: 'Friction loss h_f', value: `${fmt(info.hfTotal, 2)} m` }
            ]}
          />
        </>
      )}
    </div>
  );
}

export const SIPHON_DEF: PlaygroundDefinition<SiphonConfig> = {
  kind: 'siphon-bernoulli',
  title: 'Siphon Bernoulli, EGL/HGL & Cavitation Lab',
  domain: 'fluids',
  summary: 'Energy/Hydraulic Grade Lines, nozzle contraction, Darcy-Weisbach friction loss, and crest cavitation check.',
  defaultReveal: { prompt: 'setup-only', explanation: 'explore' },
  validate: validateSiphonConfig,
  Component: SiphonWidget
};
