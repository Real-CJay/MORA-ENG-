import { useMemo, useState } from 'react';
import { PlaygroundPills, PlaygroundSlider, PlaygroundStatRow, PlaygroundToggle } from '../../PlaygroundShell';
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
  const [compareAll, setCompareAll] = useState<boolean>(true);
  const [staticHead, setStaticHead] = useState(props.staticHead);
  const [frictionCoeff, setFrictionCoeff] = useState(props.frictionCoeff);
  const [speedRatio, setSpeedRatio] = useState(props.speedRatio);

  const baseCfg = useMemo<PumpCurveConfig>(
    () => ({ ...props, arrangement, staticHead, frictionCoeff, speedRatio }),
    [props, arrangement, staticHead, frictionCoeff, speedRatio]
  );

  const singleInfo = useMemo(() => analyzePumpSystem({ ...baseCfg, arrangement: 'single' }), [baseCfg]);
  const parallelInfo = useMemo(() => analyzePumpSystem({ ...baseCfg, arrangement: 'parallel' }), [baseCfg]);
  const seriesInfo = useMemo(() => analyzePumpSystem({ ...baseCfg, arrangement: 'series' }), [baseCfg]);
  const info = arrangement === 'parallel' ? parallelInfo : arrangement === 'series' ? seriesInfo : singleInfo;

  const W = 520;
  const H = 260;
  const padL = 50;
  const padR = 24;
  const padT = 22;
  const padB = 34;

  const maxQ = Math.max(
    35,
    (compareAll && !isSetup ? parallelInfo.qMax : info.qMax) * 1.12
  );
  const maxH = Math.max(
    55,
    (compareAll && !isSetup ? seriesInfo.h0Eff : info.h0Eff) * 1.12,
    baseCfg.staticHead * 1.25
  );
  const toX = (q: number) => padL + (q / maxQ) * (W - padL - padR);
  const toY = (h: number) => H - padB - (h / maxH) * (H - padT - padB);

  const buildPumpPath = (res: ReturnType<typeof analyzePumpSystem>) => {
    const pts: string[] = [];
    for (let i = 0; i <= 60; i++) {
      const q = (i / 60) * res.qMax;
      const h = Math.max(0, res.h0Eff - res.aEff * q * q);
      pts.push(`${i === 0 ? 'M' : 'L'}${fmt(toX(q), 1)},${fmt(toY(h), 1)}`);
    }
    return pts.join(' ');
  };

  const sysPath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 60; i++) {
      const q = (i / 60) * maxQ;
      const h = baseCfg.staticHead + baseCfg.frictionCoeff * q * q;
      if (h > maxH) break;
      pts.push(`${i === 0 ? 'M' : 'L'}${fmt(toX(q), 1)},${fmt(toY(h), 1)}`);
    }
    return pts.join(' ');
  }, [baseCfg, maxQ, maxH]);

  const effPath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 60; i++) {
      const q = (i / 60) * info.qMax;
      const eH = info.effAt(q) * maxH;
      pts.push(`${i === 0 ? 'M' : 'L'}${fmt(toX(q), 1)},${fmt(toY(eH), 1)}`);
    }
    return pts.join(' ');
  }, [info, maxQ, maxH]);

  const pctGain = (val: number, ref: number) =>
    ref > 1e-4 ? `${val >= ref ? '+' : ''}${(((val - ref) / ref) * 100).toFixed(1)}%` : '—';

  return (
    <div className="mora-pg-controls">
      {!isSetup && (
        <div className="mora-pg-row">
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
          <PlaygroundToggle label="Compare all 3" pressed={compareAll} onChange={setCompareAll} />
        </div>
      )}

      <svg className="mora-pg-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Pump characteristic and system curve">
        {/* Subtle horizontal & vertical grid ticks */}
        {[0.25, 0.5, 0.75, 1].map(f => (
          <g key={`h-${f}`}>
            <line x1={padL} y1={toY(maxH * f)} x2={W - padR} y2={toY(maxH * f)} stroke="#F1F5F9" strokeWidth="1" />
            <text x={padL - 6} y={toY(maxH * f) + 3.5} textAnchor="end" fontSize="9.5" fill="#64748B">
              {Math.round(maxH * f)}
            </text>
          </g>
        ))}
        {[0.25, 0.5, 0.75, 1].map(f => (
          <text key={`q-${f}`} x={toX(maxQ * f)} y={H - padB + 14} textAnchor="middle" fontSize="9.5" fill="#64748B">
            {Math.round(maxQ * f)}
          </text>
        ))}

        <line x1={padL} y1={padT} x2={padL} y2={H - padB} stroke="#64748B" strokeWidth="1.4" />
        <line x1={padL} y1={H - padB} x2={W - padR} y2={H - padB} stroke="#64748B" strokeWidth="1.4" />

        {/* Compare ghost curves */}
        {!isSetup && compareAll && (
          <>
            <path
              d={buildPumpPath(singleInfo)}
              fill="none"
              stroke="#7C3AED"
              strokeWidth={arrangement === 'single' ? 3 : 1.5}
              strokeDasharray={arrangement === 'single' ? undefined : '5 4'}
              strokeOpacity={arrangement === 'single' ? 1 : 0.6}
            />
            <path
              d={buildPumpPath(parallelInfo)}
              fill="none"
              stroke="#059669"
              strokeWidth={arrangement === 'parallel' ? 3 : 1.5}
              strokeDasharray={arrangement === 'parallel' ? undefined : '5 4'}
              strokeOpacity={arrangement === 'parallel' ? 1 : 0.6}
            />
            <path
              d={buildPumpPath(seriesInfo)}
              fill="none"
              stroke="#D97706"
              strokeWidth={arrangement === 'series' ? 3 : 1.5}
              strokeDasharray={arrangement === 'series' ? undefined : '5 4'}
              strokeOpacity={arrangement === 'series' ? 1 : 0.6}
            />
          </>
        )}

        {(isSetup || !compareAll) && (
          <path d={buildPumpPath(info)} fill="none" stroke="#7C3AED" strokeWidth="2.6" />
        )}

        <path d={sysPath} fill="none" stroke="#2563EB" strokeWidth="2.4" />
        {!isSetup && !compareAll && <path d={effPath} fill="none" stroke="#059669" strokeWidth="1.8" strokeDasharray="4 4" />}

        {/* Comparison duty points */}
        {!isSetup && compareAll && [
          { tag: '1×', res: singleInfo, color: '#7C3AED', active: arrangement === 'single' },
          { tag: '2∥', res: parallelInfo, color: '#059669', active: arrangement === 'parallel' },
          { tag: '2S', res: seriesInfo, color: '#D97706', active: arrangement === 'series' }
        ].map(pt =>
          !pt.res.noFlow ? (
            <g key={pt.tag}>
              <circle
                cx={toX(pt.res.qStar)}
                cy={toY(pt.res.hStar)}
                r={pt.active ? 5.5 : 3.8}
                fill={pt.color}
                stroke="#FFFFFF"
                strokeWidth="1.6"
              />
              <text
                x={toX(pt.res.qStar) + 7}
                y={toY(pt.res.hStar) - 5}
                fontSize="10"
                fontWeight="700"
                fill={pt.color}
              >
                {pt.tag}
              </text>
            </g>
          ) : null
        )}

        {!isSetup && !info.noFlow && (
          <g>
            <line x1={toX(info.qStar)} y1={toY(info.hStar)} x2={toX(info.qStar)} y2={H - padB} stroke="#DC2626" strokeWidth="1.2" strokeDasharray="3 3" />
            <line x1={padL} y1={toY(info.hStar)} x2={toX(info.qStar)} y2={toY(info.hStar)} stroke="#DC2626" strokeWidth="1.2" strokeDasharray="3 3" />
          </g>
        )}

        {!isSetup && compareAll && (
          <g fontSize="10" fontWeight="650">
            <text x={padL + 8} y="15" fill="#7C3AED">● Single (1×)</text>
            <text x={padL + 92} y="15" fill="#059669">● Parallel (2∥)</text>
            <text x={padL + 186} y="15" fill="#D97706">● Series (2S)</text>
            <text x={padL + 272} y="15" fill="#2563EB">● System</text>
          </g>
        )}

        <text x={W / 2} y={H - 6} textAnchor="middle" fontSize="11.5" fill="#475569">
          Flow Rate Q (L/s)
        </text>
        <text x="15" y={H / 2} textAnchor="middle" fontSize="11.5" fill="#475569" transform={`rotate(-90 15 ${H / 2})`}>
          Head H (m)
        </text>
      </svg>

      {!isSetup && (
        <>
          {info.noFlow ? (
            <div className="mora-pg-alert" data-tone="danger">
              Shut-off condition: static lift ({fmt(baseCfg.staticHead, 1)} m) ≥ pump shut-off head ({fmt(info.h0Eff, 1)} m). Zero flow.
            </div>
          ) : compareAll ? (
            <div className="mora-pg-alert" data-tone="accent">
              {arrangement === 'single'
                ? `Compare vs Single (${fmt(singleInfo.qStar, 1)} L/s): Parallel gives ${fmt(parallelInfo.qStar, 1)} L/s (${pctGain(parallelInfo.qStar, singleInfo.qStar)}), Series gives ${fmt(seriesInfo.qStar, 1)} L/s (${pctGain(seriesInfo.qStar, singleInfo.qStar)}).`
                : `${arrangement === 'parallel' ? '2 in Parallel' : '2 in Series'} vs Single Pump: Flow ${pctGain(info.qStar, singleInfo.qStar)} (${fmt(singleInfo.qStar, 1)} → ${fmt(info.qStar, 1)} L/s), Head ${pctGain(info.hStar, singleInfo.hStar)} (${fmt(singleInfo.hStar, 1)} → ${fmt(info.hStar, 1)} m).`}
            </div>
          ) : null}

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
  summary: 'Centrifugal pump characteristic vs system curve, affinity speed scaling, and side-by-side Single/Parallel/Series comparison.',
  defaultReveal: { prompt: 'setup-only', explanation: 'explore' },
  validate: validatePumpConfig,
  Component: PumpCurveWidget
};
