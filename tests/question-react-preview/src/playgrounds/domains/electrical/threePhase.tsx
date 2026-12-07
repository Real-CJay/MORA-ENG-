import { useMemo, useState } from 'react';
import { PlaygroundPills, PlaygroundSlider, PlaygroundStatRow, PlaygroundToggle } from '../../PlaygroundShell';
import type { PlaygroundDefinition, PlaygroundReveal } from '../../types';
import { asObj, clampNum, degToRad, fmt, radToDeg } from '../shared';

export type ThreePhaseConnection = 'star' | 'delta';
export type PhaseSequence = 'ABC' | 'ACB';

export interface ThreePhaseConfig {
  connection: ThreePhaseConnection;
  sequence: PhaseSequence;
  vPhase: number; // V
  zMag: number; // Ohm
  zAngleDeg: number; // deg
  unbalanceB: number; // multiplier on phase B impedance (1.0 = balanced)
}

interface Cpx {
  re: number;
  im: number;
}

function polar(mag: number, deg: number): Cpx {
  const r = degToRad(deg);
  return { re: mag * Math.cos(r), im: mag * Math.sin(r) };
}
function sub(a: Cpx, b: Cpx): Cpx {
  return { re: a.re - b.re, im: a.im - b.im };
}
function add(a: Cpx, b: Cpx): Cpx {
  return { re: a.re + b.re, im: a.im + b.im };
}
function div(a: Cpx, b: Cpx): Cpx {
  const d = b.re * b.re + b.im * b.im || 1e-9;
  return { re: (a.re * b.re + a.im * b.im) / d, im: (a.im * b.re - a.re * b.im) / d };
}
function mag(a: Cpx): number {
  return Math.hypot(a.re, a.im);
}
function angDeg(a: Cpx): number {
  return radToDeg(Math.atan2(a.im, a.re));
}
function mulConj(v: Cpx, i: Cpx): Cpx {
  return { re: v.re * i.re + v.im * i.im, im: v.im * i.re - v.re * i.im };
}

export function validateThreePhaseConfig(raw: unknown): ThreePhaseConfig {
  const o = asObj(raw);
  return {
    connection: o.connection === 'delta' ? 'delta' : 'star',
    sequence: o.sequence === 'ACB' ? 'ACB' : 'ABC',
    vPhase: clampNum(o.vPhase, 10, 1000, 230),
    zMag: clampNum(o.zMag, 1, 500, 23),
    zAngleDeg: clampNum(o.zAngleDeg, -85, 85, 30),
    unbalanceB: clampNum(o.unbalanceB, 0.4, 1.8, 1.0)
  };
}

export function analyzeThreePhase(cfg: ThreePhaseConfig) {
  const angB = cfg.sequence === 'ABC' ? -120 : 120;
  const angC = cfg.sequence === 'ABC' ? 120 : -120;
  const Va = polar(cfg.vPhase, 0);
  const Vb = polar(cfg.vPhase, angB);
  const Vc = polar(cfg.vPhase, angC);

  const Za = polar(cfg.zMag, cfg.zAngleDeg);
  const Zb = polar(cfg.zMag * cfg.unbalanceB, cfg.zAngleDeg);
  const Zc = polar(cfg.zMag, cfg.zAngleDeg);

  if (cfg.connection === 'star') {
    const Vab = sub(Va, Vb);
    const Vbc = sub(Vb, Vc);
    const Vca = sub(Vc, Va);
    const Ia = div(Va, Za);
    const Ib = div(Vb, Zb);
    const Ic = div(Vc, Zc);
    const In = add(add(Ia, Ib), Ic);
    const sTot = add(add(mulConj(Va, Ia), mulConj(Vb, Ib)), mulConj(Vc, Ic));
    return {
      Va, Vb, Vc,
      Vab, Vbc, Vca,
      Ia, Ib, Ic, In,
      vLineMag: mag(Vab),
      vLineAng: angDeg(Vab),
      iLineMag: mag(Ia),
      iNeutralMag: mag(In),
      pW: sTot.re,
      qVAr: sTot.im,
      sVA: mag(sTot)
    };
  }

  // Delta: phase voltages equal line voltages
  const Iab = div(Va, Za);
  const Ibc = div(Vb, Zb);
  const Ica = div(Vc, Zc);
  const Ia = sub(Iab, Ica);
  const Ib = sub(Ibc, Iab);
  const Ic = sub(Ica, Ibc);
  const In = { re: 0, im: 0 };
  const sTot = add(add(mulConj(Va, Iab), mulConj(Vb, Ibc)), mulConj(Vc, Ica));
  return {
    Va, Vb, Vc,
    Vab: Va, Vbc: Vb, Vca: Vc,
    Ia, Ib, Ic, In,
    vLineMag: mag(Va),
    vLineAng: angDeg(Va),
    iLineMag: mag(Ia),
    iNeutralMag: 0,
    pW: sTot.re,
    qVAr: sTot.im,
    sVA: mag(sTot)
  };
}

function ThreePhaseWidget(props: ThreePhaseConfig & { reveal?: PlaygroundReveal }) {
  const isSetup = props.reveal === 'setup-only';
  const [connection, setConnection] = useState<ThreePhaseConnection>(props.connection);
  const [sequence, setSequence] = useState<PhaseSequence>(props.sequence);
  const [zAngleDeg, setZAngleDeg] = useState(props.zAngleDeg);
  const [unbalanceB, setUnbalanceB] = useState(props.unbalanceB);
  const [showLineVectors, setShowLineVectors] = useState(true);

  const cfg = useMemo<ThreePhaseConfig>(
    () => ({ ...props, connection, sequence, zAngleDeg, unbalanceB }),
    [props, connection, sequence, zAngleDeg, unbalanceB]
  );
  const info = useMemo(() => analyzeThreePhase(cfg), [cfg]);

  const cx = 180;
  const cy = 128;
  const scaleV = 54 / Math.max(1, cfg.vPhase);
  const vecEnd = (c: Cpx, s: number) => ({ x: cx + c.re * s, y: cy - c.im * s });
  const pVa = vecEnd(info.Va, scaleV);
  const pVb = vecEnd(info.Vb, scaleV);
  const pVc = vecEnd(info.Vc, scaleV);
  const pVab = vecEnd(info.Vab, scaleV);
  const scaleI = 44 / Math.max(1, info.iLineMag, info.iNeutralMag);
  const pIn = vecEnd(info.In, scaleI);

  return (
    <div className="mora-pg-controls">
      {!isSetup && (
        <div className="mora-pg-row">
          <PlaygroundPills
            label="Connection"
            value={connection}
            onChange={setConnection}
            options={[
              { value: 'star', label: 'Star (Y)' },
              { value: 'delta', label: 'Delta (Δ)' }
            ]}
          />
          <PlaygroundPills
            label="Sequence"
            value={sequence}
            onChange={setSequence}
            options={[
              { value: 'ABC', label: 'ABC (+)' },
              { value: 'ACB', label: 'ACB (−)' }
            ]}
          />
          <PlaygroundToggle label="Line-to-Line V_ab" pressed={showLineVectors} onChange={setShowLineVectors} />
        </div>
      )}

      <svg className="mora-pg-svg" viewBox="0 0 360 256" role="img" aria-label="Three-phase phasor compass">
        <circle cx={cx} cy={cy} r="54" fill="none" stroke="#E2E8F0" strokeWidth="1.2" />
        {!isSetup && connection === 'star' && (
          <circle cx={cx} cy={cy} r={54 * Math.SQRT2 * 1.2247} fill="none" stroke="#EDE9FE" strokeWidth="1.2" strokeDasharray="4 4" />
        )}
        <line x1={cx} y1={cy} x2={pVa.x} y2={pVa.y} stroke="#DC2626" strokeWidth="2.6" />
        <line x1={cx} y1={cy} x2={pVb.x} y2={pVb.y} stroke="#D97706" strokeWidth="2.6" />
        <line x1={cx} y1={cy} x2={pVc.x} y2={pVc.y} stroke="#2563EB" strokeWidth="2.6" />
        <text x={pVa.x + 6} y={pVa.y + 4} fontSize="11" fontWeight="700" fill="#DC2626">Va</text>
        <text x={pVb.x - 14} y={pVb.y + 12} fontSize="11" fontWeight="700" fill="#D97706">Vb</text>
        <text x={pVc.x - 14} y={pVc.y - 6} fontSize="11" fontWeight="700" fill="#2563EB">Vc</text>

        {!isSetup && showLineVectors && connection === 'star' && (
          <>
            <line x1={cx} y1={cy} x2={pVab.x} y2={pVab.y} stroke="#7C3AED" strokeWidth="2.4" strokeDasharray="5 3" />
            <text x={pVab.x + 6} y={pVab.y} fontSize="11" fontWeight="700" fill="#7C3AED">V_ab</text>
          </>
        )}

        {!isSetup && connection === 'star' && info.iNeutralMag > 0.05 && (
          <>
            <line x1={cx} y1={cy} x2={pIn.x} y2={pIn.y} stroke="#059669" strokeWidth="2.8" />
            <text x={pIn.x + 6} y={pIn.y + 4} fontSize="11" fontWeight="700" fill="#059669">I_N</text>
          </>
        )}

        <text x="12" y="18" fontSize="11.5" fontWeight="650" fill="#475569">
          {connection === 'star' ? 'Star (Y)' : 'Delta (Δ)'} · {sequence} · V_p = {fmt(cfg.vPhase, 1)} V
        </text>
      </svg>

      {!isSetup && (
        <>
          <div className="visual-sliders">
            <PlaygroundSlider label="Load angle φ" min={-60} max={60} step={5} value={zAngleDeg} unit="°" onChange={setZAngleDeg} />
            <PlaygroundSlider label="Phase B unbalance" min={0.5} max={1.6} step={0.1} value={unbalanceB} formatValue={v => `${fmt(v, 1)}×Z`} onChange={setUnbalanceB} />
          </div>

          <PlaygroundStatRow
            items={[
              { label: 'Line Voltage V_L', value: `${fmt(info.vLineMag, 2)} V`, tone: 'accent' },
              { label: 'Line Current I_L', value: `${fmt(info.iLineMag, 2)} A` },
              { label: 'Neutral I_N', value: `${fmt(info.iNeutralMag, 2)} A`, tone: info.iNeutralMag > 0.05 ? 'warn' : 'ok' },
              { label: 'Total Power P', value: `${fmt(info.pW / 1000, 2)} kW` }
            ]}
          />
        </>
      )}
    </div>
  );
}

export const THREE_PHASE_DEF: PlaygroundDefinition<ThreePhaseConfig> = {
  kind: 'three-phase-compass',
  title: 'Three-Phase Y/Δ Phasor Compass',
  domain: 'electrical',
  summary: 'Balanced & unbalanced Star/Delta line-to-phase phasors, ABC/ACB sequence, neutral current I_N, and 3-phase power.',
  defaultReveal: { prompt: 'setup-only', explanation: 'explore' },
  validate: validateThreePhaseConfig,
  Component: ThreePhaseWidget
};
