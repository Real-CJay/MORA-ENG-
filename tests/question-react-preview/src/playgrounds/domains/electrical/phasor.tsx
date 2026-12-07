import { useEffect, useId, useMemo, useState } from 'react';
import { PlaygroundPills, PlaygroundSlider, PlaygroundStatRow, PlaygroundToggle } from '../../PlaygroundShell';
import type { PlaygroundDefinition, PlaygroundReveal } from '../../types';
import { asObj, clampNum, degToRad, fmt, prefersReducedMotion, radToDeg } from '../shared';

export type RlcTopology = 'series' | 'parallel';

export interface AcPhasorConfig {
  topology: RlcTopology;
  vRms: number; // V
  freq: number; // Hz
  R: number; // Ohm
  L: number; // mH
  C: number; // uF
  phaseDeg: number; // 0..360
}

export function validateAcPhasorConfig(raw: unknown): AcPhasorConfig {
  const o = asObj(raw);
  return {
    topology: o.topology === 'parallel' ? 'parallel' : 'series',
    vRms: clampNum(o.vRms, 1, 1000, 120),
    freq: clampNum(o.freq, 5, 500, 50),
    R: clampNum(o.R, 1, 1000, 40),
    L: clampNum(o.L, 0, 2000, 150),
    C: clampNum(o.C, 0, 2000, 100),
    phaseDeg: clampNum(o.phaseDeg, 0, 360, 30)
  };
}

export function analyzeAcPhasor(cfg: AcPhasorConfig) {
  const w = 2 * Math.PI * cfg.freq;
  const xL = w * cfg.L * 1e-3;
  const xC = cfg.C > 0 ? 1 / (w * cfg.C * 1e-6) : 0;
  let zMag = cfg.R;
  let phiRad = 0;

  if (cfg.topology === 'series') {
    const xNet = xL - xC;
    zMag = Math.hypot(cfg.R, xNet);
    phiRad = Math.atan2(xNet, cfg.R);
  } else {
    const g = 1 / cfg.R;
    const bL = cfg.L > 0 ? 1 / xL : 0;
    const bC = cfg.C > 0 ? w * cfg.C * 1e-6 : 0;
    const bNet = bC - bL;
    const yMag = Math.hypot(g, bNet);
    zMag = 1 / Math.max(1e-9, yMag);
    phiRad = -Math.atan2(bNet, g);
  }

  const phiDeg = radToDeg(phiRad);
  const iRms = cfg.vRms / Math.max(1e-6, zMag);
  const f0 = cfg.L > 0 && cfg.C > 0 ? 1 / (2 * Math.PI * Math.sqrt(cfg.L * cfg.C * 1e-9)) : null;
  const pf = Math.cos(phiRad);
  const pfKind = Math.abs(phiDeg) < 0.8 ? 'Unity (Resonant)' : phiDeg > 0 ? 'Lagging (Inductive)' : 'Leading (Capacitive)';
  const sVA = cfg.vRms * iRms;
  const pW = sVA * Math.cos(phiRad);
  const qVAr = sVA * Math.sin(phiRad);

  return { xL, xC, zMag, phiRad, phiDeg, iRms, f0, pf, pfKind, sVA, pW, qVAr };
}

function AcPhasorWidget(props: AcPhasorConfig & { reveal?: PlaygroundReveal }) {
  const isSetup = props.reveal === 'setup-only';
  const uid = useId().replace(/:/g, '');
  const [topology, setTopology] = useState<RlcTopology>(props.topology);
  const [freq, setFreq] = useState(props.freq);
  const [R, setR] = useState(props.R);
  const [L, setL] = useState(props.L);
  const [C, setC] = useState(props.C);
  const [phaseDeg, setPhaseDeg] = useState(props.phaseDeg);
  const [playing, setPlaying] = useState(false);
  const [showPower, setShowPower] = useState(false);

  useEffect(() => {
    if (!playing || isSetup || prefersReducedMotion() || typeof requestAnimationFrame !== 'function') return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setPhaseDeg(prev => (prev + dt * 90) % 360);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, isSetup]);

  const cfg = useMemo<AcPhasorConfig>(
    () => ({ ...props, topology, freq, R, L, C, phaseDeg }),
    [props, topology, freq, R, L, C, phaseDeg]
  );
  const info = useMemo(() => analyzeAcPhasor(cfg), [cfg]);

  const wt = degToRad(phaseDeg);
  const cx = 110;
  const cy = 110;
  const rV = 78;
  const rI = 54;
  const vx = cx + rV * Math.cos(wt);
  const vy = cy - rV * Math.sin(wt);
  const ix = cx + rI * Math.cos(wt - info.phiRad);
  const iy = cy - rI * Math.sin(wt - info.phiRad);

  const scopeW = 300;
  const scopeH = 220;
  const midY = 110;
  const buildWave = (ampPx: number, phaseOffset: number, powerMode = false) => {
    const pts: string[] = [];
    for (let i = 0; i <= 90; i++) {
      const u = i / 90;
      const ang = u * 2 * Math.PI;
      const val = powerMode
        ? Math.sin(ang) * Math.sin(ang - info.phiRad)
        : Math.sin(ang - phaseOffset);
      pts.push(`${i === 0 ? 'M' : 'L'}${fmt(16 + u * (scopeW - 32), 1)},${fmt(midY - val * ampPx, 1)}`);
    }
    return pts.join(' ');
  };

  const cursorX = 16 + ((phaseDeg % 360) / 360) * (scopeW - 32);

  return (
    <div className="mora-pg-controls">
      {!isSetup && (
        <div className="mora-pg-row">
          <PlaygroundPills
            label="RLC topology"
            value={topology}
            onChange={setTopology}
            options={[
              { value: 'series', label: 'Series RLC' },
              { value: 'parallel', label: 'Parallel RLC' }
            ]}
          />
          <button type="button" className="mora-pg-pill" onClick={() => setPlaying(p => !p)}>
            {playing ? 'Pause' : 'Play'}
          </button>
          <PlaygroundToggle label="Instantaneous p(t)" pressed={showPower} onChange={setShowPower} />
        </div>
      )}

      <div className={isSetup ? '' : 'mora-pg-split'}>
        {!isSetup && (
          <svg className="mora-pg-svg" viewBox="0 0 220 220" role="img" aria-label="Rotating AC phasor diagram">
            <defs>
              <marker id={`mAcV-${uid}`} viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0,1 L9,5 L0,9 Z" fill="#7C3AED" />
              </marker>
              <marker id={`mAcI-${uid}`} viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0,1 L9,5 L0,9 Z" fill="#2563EB" />
              </marker>
            </defs>
            <circle cx={cx} cy={cy} r={rV} fill="none" stroke="#E2E8F0" strokeWidth="1.4" />
            <line x1="18" y1={cy} x2="202" y2={cy} stroke="#CBD5E1" strokeWidth="1" />
            <line x1={cx} y1="18" x2={cx} y2="202" stroke="#CBD5E1" strokeWidth="1" />
            <line x1={vx} y1={vy} x2="214" y2={vy} stroke="#C4B5FD" strokeWidth="1.2" strokeDasharray="3 3" />
            <line x1={cx} y1={cy} x2={vx} y2={vy} stroke="#7C3AED" strokeWidth="2.8" strokeLinecap="round" markerEnd={`url(#mAcV-${uid})`} />
            <line x1={cx} y1={cy} x2={ix} y2={iy} stroke="#2563EB" strokeWidth="2.6" strokeLinecap="round" markerEnd={`url(#mAcI-${uid})`} />
            <text x="12" y="18" fontSize="11" fontWeight="650" fill="#7C3AED">V</text>
            <text x="28" y="18" fontSize="11" fontWeight="650" fill="#2563EB">I (φ = {fmt(info.phiDeg, 1)}°)</text>
          </svg>
        )}

        <svg className="mora-pg-svg" viewBox={`0 0 ${scopeW} ${scopeH}`} role="img" aria-label="AC oscilloscope waveform">
          <line x1="16" y1={midY} x2={scopeW - 16} y2={midY} stroke="#CBD5E1" strokeWidth="1.2" />
          <path d={buildWave(74, 0)} fill="none" stroke="#7C3AED" strokeWidth="2.4" />
          {!isSetup && <path d={buildWave(52, info.phiRad)} fill="none" stroke="#2563EB" strokeWidth="2.2" />}
          {!isSetup && showPower && <path d={buildWave(44, 0, true)} fill="none" stroke="#059669" strokeWidth="1.8" strokeDasharray="4 3" />}
          {!isSetup && <line x1={cursorX} y1="18" x2={cursorX} y2={scopeH - 18} stroke="#EA580C" strokeWidth="1.4" strokeDasharray="3 3" />}
          <text x="16" y="18" fontSize="11" fontWeight="650" fill="#475569">
            V_rms = {fmt(cfg.vRms, 1)} V · f = {fmt(cfg.freq, 1)} Hz · R = {fmt(cfg.R, 1)} Ω
          </text>
        </svg>
      </div>

      {!isSetup && (
        <>
          <div className="visual-sliders">
            <PlaygroundSlider label="Frequency f" min={10} max={200} step={1} value={freq} unit="Hz" onChange={setFreq} />
            <PlaygroundSlider label="Resistance R" min={5} max={200} step={5} value={R} unit="Ω" onChange={setR} />
            <PlaygroundSlider label="Inductance L" min={0} max={400} step={10} value={L} unit="mH" onChange={setL} />
            <PlaygroundSlider label="Capacitance C" min={0} max={400} step={10} value={C} unit="µF" onChange={setC} />
          </div>

          <PlaygroundStatRow
            items={[
              { label: 'Impedance |Z|', value: `${fmt(info.zMag, 2)} Ω`, tone: 'accent' },
              { label: 'Current I_rms', value: `${fmt(info.iRms, 2)} A` },
              { label: 'Phase φ / PF', value: `${fmt(info.phiDeg, 1)}° · ${fmt(info.pf, 2)} (${info.pfKind})`, tone: 'ok' },
              { label: 'Resonance f₀', value: info.f0 ? `${fmt(info.f0, 1)} Hz` : '—' },
              { label: 'Real Power P', value: `${fmt(info.pW, 1)} W` },
              { label: 'Reactive Q', value: `${fmt(info.qVAr, 1)} VAr` }
            ]}
          />
        </>
      )}
    </div>
  );
}

export const AC_PHASOR_DEF: PlaygroundDefinition<AcPhasorConfig> = {
  kind: 'ac-phasor-scope',
  title: 'AC Phasor & RLC Oscilloscope',
  domain: 'electrical',
  summary: 'Synchronized rotating phasor diagram and time-domain scope for series/parallel RLC circuits.',
  defaultReveal: { prompt: 'setup-only', explanation: 'explore' },
  validate: validateAcPhasorConfig,
  Component: AcPhasorWidget
};
