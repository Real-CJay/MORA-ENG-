import { useMemo, useState } from 'react';
import { PlaygroundPills, PlaygroundSlider, PlaygroundStatRow } from '../../PlaygroundShell';
import type { PlaygroundDefinition, PlaygroundReveal } from '../../types';
import { asObj, clampNum, fmt } from '../shared';

export type PumpArrangement = 'single' | 'parallel' | 'series';

export interface PumpCurveConfig {
  shutoffHead: number; // H0 (m)
  pumpCoeff: number; // a (m / (L/s)^2)
  staticHead: number; // H_static (m)
  frictionCoeff: number; // k (m / (L/s)^2)
  speedRatio: number; // N / N0
  arrangement: PumpArrangement;
  peakEff: number; // 0..1
  rho: number; // kg/m^3
}

export function validatePumpConfig(raw: unknown): PumpCurveConfig {
  const o = asObj(raw);
  const arrangement: PumpArrangement =
    o.arrangement === 'parallel' || o.arrangement === 'series' ? o.arrangement : 'single';
  return {
    shutoffHead: clampNum(o.shutoffHead, 5, 150, 40),
    pumpCoeff: clampNum(o.pumpCoeff, 0.001, 2, 0.04),
    staticHead: clampNum(o.staticHead, 0, 120, 12),
    frictionCoeff: clampNum(o.frictionCoeff, 0.001, 2, 0.03),
    speedRatio: clampNum(o.speedRatio, 0.5, 1.4, 1.0),
    arrangement,
    peakEff: clampNum(o.peakEff, 0.3, 0.95, 0.78),
    rho: clampNum(o.rho, 600, 1400, 1000)
  };
}

export function analyzePumpSystem(cfg: PumpCurveConfig) {
  const s2 = cfg.speedRatio * cfg.speedRatio;
  let h0Eff = cfg.shutoffHead * s2;
  let aEff = cfg.pumpCoeff;
  if (cfg.arrangement === 'series') {
    h0Eff = 2 * cfg.shutoffHead * s2;
    aEff = 2 * cfg.pumpCoeff;
  } else if (cfg.arrangement === 'parallel') {
    h0Eff = cfg.shutoffHead * s2;
    aEff = cfg.pumpCoeff / 4;
  }
  const qMax = Math.sqrt(h0Eff / Math.max(1e-6, aEff));
  const noFlow = cfg.staticHead >= h0Eff;
  const qStar = noFlow ? 0 : Math.sqrt((h0Eff - cfg.staticHead) / (aEff + cfg.frictionCoeff));
  const hStar = noFlow ? cfg.staticHead : cfg.staticHead + cfg.frictionCoeff * qStar * qStar;
  const qBep = 0.65 * qMax;
  const effAt = (q: number) => {
    if (q <= 0 || q >= qMax) return 0;
    const rel = (q - qBep) / Math.max(1e-5, qBep);
    return Math.max(0.05, cfg.peakEff * (1 - 0.65 * rel * rel));
  };
  const effStar = noFlow ? 0 : effAt(qStar);
  const hydraulicKW = (cfg.rho * 9.81 * (qStar / 1000) * hStar) / 1000;
  const shaftKW = effStar > 0 ? hydraulicKW / effStar : 0;
  return {
    h0Eff,
    aEff,
    qMax,
    noFlow,
    qStar,
    hStar,
    effStar,
    hydraulicKW,
    shaftKW,
    effAt
  };
}

function PumpCurveWidget(props: PumpCurveConfig & { reveal?: PlaygroundReveal }) {
  const isSetup = props.reveal === 'setup-only';
  const [arrangement, setArrangement] = useState<PumpArrangement>(props.arrangement);
  const [staticHead, setStaticHead] = useState(props.staticHead);
  const [frictionCoeff, setFrictionCoeff] = useState(props.frictionCoeff);
  const [speedRatio, setSpeedRatio] = useState(props.speedRatio);

  const cfg = useMemo<PumpCurveConfig>(
    () => ({ ...props, arrangement, staticHead, frictionCoeff, speedRatio }),
    [props, arrangement, staticHead, frictionCoeff, speedRatio]
  );
  const info = useMemo(() => analyzePumpSystem(cfg), [cfg]);

  const W = 520;
  const H = 250;
  const padL = 50;
  const padR = 24;
  const padT = 18;
  const padB = 34;
  const maxQ = Math.max(35, info.qMax * 1.15);
  const maxH = Math.max(55, info.h0Eff * 1.15, cfg.staticHead * 1.25);
  const toX = (q: number) => padL + (q / maxQ) * (W - padL - padR);
  const toY = (h: number) => H - padB - (h / maxH) * (H - padT - padB);

  const pumpPath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 60; i++) {
      const q = (i / 60) * info.qMax;
      const h = Math.max(0, info.h0Eff - info.aEff * q * q);
      pts.push(`${i === 0 ? 'M' : 'L'}${fmt(toX(q), 1)},${fmt(toY(h), 1)}`);
    }
    return pts.join(' ');
  }, [info, maxQ, maxH]);

  const sysPath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 60; i++) {
      const q = (i / 60) * maxQ;
      const h = cfg.staticHead + cfg.frictionCoeff * q * q;
      if (h > maxH) break;
      pts.push(`${i === 0 ? 'M' : 'L'}${fmt(toX(q), 1)},${fmt(toY(h), 1)}`);
    }
    return pts.join(' ');
  }, [cfg, maxQ, maxH]);

  const effPath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 60; i++) {
      const q = (i / 60) * info.qMax;
      const eH = info.effAt(q) * maxH;
      pts.push(`${i === 0 ? 'M' : 'L'}${fmt(toX(q), 1)},${fmt(toY(eH), 1)}`);
    }
    return pts.join(' ');
  }, [info, maxQ, maxH]);

  return (
    <div className="mora-pg-controls">
      {!isSetup && (
        <PlaygroundPills
          label="Pump arrangement"
          value={arrangement}
          onChange={setArrangement}
          options={[
            { value: 'single', label: 'Single Pump' },
            { value: 'parallel', label: '2 in Parallel' },
            { value: 'series', label: '2 in Series' }
          ]}
        />
      )}

      <svg className="mora-pg-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Pump characteristic and system curve">
        <line x1={padL} y1={padT} x2={padL} y2={H - padB} stroke="#64748B" strokeWidth="1.4" />
        <line x1={padL} y1={H - padB} x2={W - padR} y2={H - padB} stroke="#64748B" strokeWidth="1.4" />

        <path d={pumpPath} fill="none" stroke="#7C3AED" strokeWidth="2.5" />
        <path d={sysPath} fill="none" stroke="#2563EB" strokeWidth="2.4" />
        {!isSetup && <path d={effPath} fill="none" stroke="#059669" strokeWidth="1.8" strokeDasharray="4 4" />}

        {!isSetup && !info.noFlow && (
          <g>
            <line x1={toX(info.qStar)} y1={toY(info.hStar)} x2={toX(info.qStar)} y2={H - padB} stroke="#DC2626" strokeWidth="1.3" strokeDasharray="3 3" />
            <line x1={padL} y1={toY(info.hStar)} x2={toX(info.qStar)} y2={toY(info.hStar)} stroke="#DC2626" strokeWidth="1.3" strokeDasharray="3 3" />
            <circle cx={toX(info.qStar)} cy={toY(info.hStar)} r="5.5" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1.8" />
          </g>
        )}

        <text x={W / 2} y={H - 8} textAnchor="middle" fontSize="11.5" fill="#475569">
          Flow Rate Q (L/s)
        </text>
        <text x="16" y={H / 2} textAnchor="middle" fontSize="11.5" fill="#475569" transform={`rotate(-90 16 ${H / 2})`}>
          Head H (m)
        </text>
      </svg>

      {!isSetup && (
        <>
          {info.noFlow && (
            <div className="mora-pg-alert" data-tone="danger">
              Shut-off condition: static lift ({fmt(cfg.staticHead, 1)} m) ≥ pump shut-off head ({fmt(info.h0Eff, 1)} m). Zero flow.
            </div>
          )}

          <div className="visual-sliders">
            <PlaygroundSlider label="Static head H_st" min={0} max={60} step={1} value={staticHead} unit="m" onChange={setStaticHead} />
            <PlaygroundSlider label="System friction k" min={0.005} max={0.12} step={0.005} value={frictionCoeff} onChange={setFrictionCoeff} />
            <PlaygroundSlider label="Speed ratio N/N₀" min={0.6} max={1.3} step={0.05} value={speedRatio} onChange={setSpeedRatio} />
          </div>

          <PlaygroundStatRow
            items={[
              { label: 'Duty Flow Q*', value: `${fmt(info.qStar, 2)} L/s`, tone: 'accent' },
              { label: 'Duty Head H*', value: `${fmt(info.hStar, 2)} m` },
              { label: 'Efficiency η', value: `${(info.effStar * 100).toFixed(1)}%`, tone: 'ok' },
              { label: 'Shaft Power P_s', value: `${fmt(info.shaftKW, 2)} kW` }
            ]}
          />
        </>
      )}
    </div>
  );
}

export const PUMP_CURVE_DEF: PlaygroundDefinition<PumpCurveConfig> = {
  kind: 'pump-system-curve',
  title: 'Pump & System Operating Point Lab',
  domain: 'fluids',
  summary: 'Centrifugal pump characteristic vs system curve, affinity speed scaling, and series/parallel duty-point solver.',
  defaultReveal: { prompt: 'setup-only', explanation: 'explore' },
  validate: validatePumpConfig,
  Component: PumpCurveWidget
};
