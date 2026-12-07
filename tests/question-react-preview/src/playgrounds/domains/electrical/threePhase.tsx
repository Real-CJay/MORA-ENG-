import { useEffect, useId, useMemo, useState } from 'react';
import { PlaygroundPills, PlaygroundSlider, PlaygroundStatRow, PlaygroundToggle } from '../../PlaygroundShell';
import type { PlaygroundDefinition, PlaygroundReveal } from '../../types';
import { asObj, clampNum, degToRad, fmt, prefersReducedMotion, radToDeg } from '../shared';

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
function rotateCpx(c: Cpx, deg: number): Cpx {
  const r = degToRad(deg);
  return {
    re: c.re * Math.cos(r) - c.im * Math.sin(r),
    im: c.re * Math.sin(r) + c.im * Math.cos(r)
  };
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
      Iab: Ia, Ibc: Ib, Ica: Ic,
      Ia, Ib, Ic, In,
      vLineMag: mag(Vab),
      vLineAng: angDeg(Vab),
      iPhaseMag: mag(Ia),
      iLineMag: mag(Ia),
      iNeutralMag: mag(In),
      pW: sTot.re,
      qVAr: sTot.im,
      sVA: mag(sTot)
    };
  }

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
    Iab, Ibc, Ica,
    Ia, Ib, Ic, In,
    vLineMag: mag(Va),
    vLineAng: angDeg(Va),
    iPhaseMag: mag(Iab),
    iLineMag: mag(Ia),
    iNeutralMag: 0,
    pW: sTot.re,
    qVAr: sTot.im,
    sVA: mag(sTot)
  };
}

function ThreePhaseWidget(props: ThreePhaseConfig & { reveal?: PlaygroundReveal }) {
  const isSetup = props.reveal === 'setup-only';
  const uid = useId().replace(/:/g, '');
  const [connection, setConnection] = useState<ThreePhaseConnection>(props.connection);
  const [sequence, setSequence] = useState<PhaseSequence>(props.sequence);
  const [zAngleDeg, setZAngleDeg] = useState(props.zAngleDeg);
  const [unbalanceB, setUnbalanceB] = useState(props.unbalanceB);
  const [showConstruction, setShowConstruction] = useState(true);
  const [rotDeg, setRotDeg] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing || isSetup || prefersReducedMotion() || typeof requestAnimationFrame !== 'function') return;
    let raf = 0;
    let last = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setRotDeg(prev => (prev + dt * 55) % 360);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, isSetup]);

  const cfg = useMemo<ThreePhaseConfig>(
    () => ({ ...props, connection, sequence, zAngleDeg, unbalanceB }),
    [props, connection, sequence, zAngleDeg, unbalanceB]
  );
  const info = useMemo(() => analyzeThreePhase(cfg), [cfg]);

  const cx = 148;
  const cy = 132;
  const rBase = 52;
  const scaleV = rBase / Math.max(1, cfg.vPhase);
  const vecEnd = (c: Cpx, s: number) => {
    const r = rotateCpx(c, rotDeg);
    return { x: cx + r.re * s, y: cy - r.im * s };
  };
  const pVa = vecEnd(info.Va, scaleV);
  const pVb = vecEnd(info.Vb, scaleV);
  const pVc = vecEnd(info.Vc, scaleV);
  const pVab = vecEnd(info.Vab, scaleV);
  const scaleI = 48 / Math.max(1, info.iLineMag, info.iPhaseMag, info.iNeutralMag);
  const pIab = vecEnd(info.Iab, scaleI);
  const pIa = vecEnd(info.Ia, scaleI);
  const pIn = vecEnd(info.In, scaleI);

  const markerColors: [string, string][] = [
    ['R', '#DC2626'],
    ['Y', '#D97706'],
    ['B', '#2563EB'],
    ['V', '#7C3AED'],
    ['G', '#059669']
  ];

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
          <PlaygroundToggle
            label={connection === 'star' ? 'Show √3 Voltage Triangle' : 'Show √3 Current Shift'}
            pressed={showConstruction}
            onChange={setShowConstruction}
          />
          <button type="button" className="mora-pg-pill" onClick={() => setPlaying(p => !p)}>
            {playing ? 'Pause' : 'Rotate'}
          </button>
        </div>
      )}

      <div className="mora-pg-split">
        {/* Left SVG: Distinct Star (Y) vs Delta (Δ) Circuit Schematic */}
        <svg className="mora-pg-svg" viewBox="0 0 280 256" role="img" aria-label={connection === 'star' ? 'Star Y circuit schematic' : 'Delta circuit schematic'}>
          <text x="12" y="20" fontSize="11.5" fontWeight="700" fill="#1E293B">
            {connection === 'star' ? 'Star (Y) Circuit' : 'Delta (Δ) Circuit'} · {sequence}
          </text>
          {connection === 'star' ? (
            <g>
              {/* Star Y windings from neutral N(130, 138) */}
              <line x1="130" y1="138" x2="130" y2="54" stroke="#DC2626" strokeWidth="3.2" strokeLinecap="round" />
              <line x1="130" y1="138" x2="62" y2="188" stroke="#D97706" strokeWidth="3.2" strokeLinecap="round" />
              <line x1="130" y1="138" x2="198" y2="188" stroke="#2563EB" strokeWidth="3.2" strokeLinecap="round" />
              {/* Phase impedance boxes */}
              <rect x="120" y="76" width="20" height="32" rx="4" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.6" />
              <rect x="78" y="152" width="26" height="18" rx="4" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.6" transform="rotate(-36 91 161)" />
              <rect x="156" y="152" width="26" height="18" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.6" transform="rotate(36 169 161)" />
              {/* Neutral return wire */}
              <line
                x1="130"
                y1="138"
                x2="252"
                y2="138"
                stroke={!isSetup && info.iNeutralMag > 0.05 ? '#059669' : '#94A3B8'}
                strokeWidth={!isSetup && info.iNeutralMag > 0.05 ? '2.8' : '1.6'}
                strokeDasharray="6 4"
                className={!isSetup && info.iNeutralMag > 0.05 ? 'mora-flow-dash' : undefined}
              />
              <circle cx="130" cy="138" r="6" fill="#0F172A" />
              <text x="130" y="128" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F172A">N</text>
              <text x="248" y="130" textAnchor="end" fontSize="10" fontWeight="700" fill={!isSetup && info.iNeutralMag > 0.05 ? '#059669' : '#64748B'}>
                Neutral wire
              </text>
              <circle cx="130" cy="54" r="5" fill="#DC2626" />
              <text x="142" y="58" fontSize="11" fontWeight="700" fill="#DC2626">A</text>
              <circle cx="62" cy="188" r="5" fill="#D97706" />
              <text x="48" y="192" fontSize="11" fontWeight="700" fill="#D97706">B</text>
              <circle cx="198" cy="188" r="5" fill="#2563EB" />
              <text x="208" y="192" fontSize="11" fontWeight="700" fill="#2563EB">C</text>
              {!isSetup && (
                <text x="140" y="236" textAnchor="middle" fontSize="11" fontWeight="650" fill="#5B21B6">
                  V_L = √3·V_p (±30°) · I_L = I_p
                </text>
              )}
            </g>
          ) : (
            <g>
              {/* Closed Delta triangle A(140,56) - B(64,188) - C(216,188) */}
              <polygon points="140,56 64,188 216,188" fill="#F5F3FF" fillOpacity="0.45" stroke="#7C3AED" strokeWidth="2.8" />
              <line x1="140" y1="56" x2="64" y2="188" stroke="#DC2626" strokeWidth="3" />
              <line x1="64" y1="188" x2="216" y2="188" stroke="#D97706" strokeWidth="3" />
              <line x1="216" y1="188" x2="140" y2="56" stroke="#2563EB" strokeWidth="3" />
              {/* External line feeds */}
              <line x1="140" y1="28" x2="140" y2="56" stroke="#1E293B" strokeWidth="2.4" />
              <line x1="36" y1="204" x2="64" y2="188" stroke="#1E293B" strokeWidth="2.4" />
              <line x1="244" y1="204" x2="216" y2="188" stroke="#1E293B" strokeWidth="2.4" />
              <circle cx="140" cy="56" r="5.5" fill="#DC2626" />
              <text x="152" y="54" fontSize="11" fontWeight="700" fill="#DC2626">A</text>
              <circle cx="64" cy="188" r="5.5" fill="#D97706" />
              <text x="50" y="182" fontSize="11" fontWeight="700" fill="#D97706">B</text>
              <circle cx="216" cy="188" r="5.5" fill="#2563EB" />
              <text x="224" y="182" fontSize="11" fontWeight="700" fill="#2563EB">C</text>
              <text x="140" y="148" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#64748B">
                No neutral wire
              </text>
              {!isSetup && (
                <text x="140" y="236" textAnchor="middle" fontSize="11" fontWeight="650" fill="#5B21B6">
                  V_L = V_p · I_L = √3·I_p (∓30°)
                </text>
              )}
            </g>
          )}
        </svg>

        {/* Right SVG: Polished Phasor Compass with Arrowheads & Construction */}
        <svg className="mora-pg-svg" viewBox="0 0 296 256" role="img" aria-label="Three-phase phasor compass">
          <defs>
            {markerColors.map(([code, col]) => (
              <marker key={code} id={`m3p-${code}-${uid}`} viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0,1 L9,5 L0,9 Z" fill={col} />
              </marker>
            ))}
          </defs>
          <circle cx={cx} cy={cy} r={rBase} fill="none" stroke="#E2E8F0" strokeWidth="1.2" />
          {!isSetup && connection === 'star' && (
            <circle cx={cx} cy={cy} r={rBase * Math.sqrt(3)} fill="none" stroke="#EDE9FE" strokeWidth="1.2" strokeDasharray="4 4" />
          )}

          {/* Phase voltages */}
          <line x1={cx} y1={cy} x2={pVa.x} y2={pVa.y} stroke="#DC2626" strokeWidth="2.4" markerEnd={`url(#m3p-R-${uid})`} />
          <line x1={cx} y1={cy} x2={pVb.x} y2={pVb.y} stroke="#D97706" strokeWidth="2.4" markerEnd={`url(#m3p-Y-${uid})`} />
          <line x1={cx} y1={cy} x2={pVc.x} y2={pVc.y} stroke="#2563EB" strokeWidth="2.4" markerEnd={`url(#m3p-B-${uid})`} />
          <text x={pVa.x + 6} y={pVa.y + 4} fontSize="10.5" fontWeight="700" fill="#DC2626">{connection === 'star' ? 'Va' : 'Vab'}</text>
          <text x={pVb.x - 16} y={pVb.y + 12} fontSize="10.5" fontWeight="700" fill="#D97706">{connection === 'star' ? 'Vb' : 'Vbc'}</text>
          <text x={pVc.x - 16} y={pVc.y - 6} fontSize="10.5" fontWeight="700" fill="#2563EB">{connection === 'star' ? 'Vc' : 'Vca'}</text>

          {/* Star √3 line-to-line construction */}
          {!isSetup && showConstruction && connection === 'star' && (
            <g>
              <line x1={pVa.x} y1={pVa.y} x2={pVab.x} y2={pVab.y} stroke="#D97706" strokeWidth="1.4" strokeDasharray="4 3" />
              <line x1={cx} y1={cy} x2={pVab.x} y2={pVab.y} stroke="#7C3AED" strokeWidth="2.6" markerEnd={`url(#m3p-V-${uid})`} />
              <text x={pVab.x + 6} y={pVab.y} fontSize="10.5" fontWeight="700" fill="#7C3AED">V_ab (√3)</text>
            </g>
          )}

          {/* Delta closed voltage triangle + √3 line current shift */}
          {!isSetup && showConstruction && connection === 'delta' && (
            <g>
              <polygon points={`${fmt(pVa.x, 1)},${fmt(pVa.y, 1)} ${fmt(pVb.x, 1)},${fmt(pVb.y, 1)} ${fmt(pVc.x, 1)},${fmt(pVc.y, 1)}`} fill="#F5F3FF" fillOpacity="0.25" stroke="#A78BFA" strokeWidth="1.2" strokeDasharray="3 3" />
              <line x1={cx} y1={cy} x2={pIab.x} y2={pIab.y} stroke="#059669" strokeWidth="2" strokeDasharray="4 3" markerEnd={`url(#m3p-G-${uid})`} />
              <line x1={cx} y1={cy} x2={pIa.x} y2={pIa.y} stroke="#7C3AED" strokeWidth="2.6" markerEnd={`url(#m3p-V-${uid})`} />
              <text x={pIa.x + 6} y={pIa.y + 4} fontSize="10.5" fontWeight="700" fill="#7C3AED">I_a (√3·I_p)</text>
            </g>
          )}

          {/* Neutral current I_N in Star */}
          {!isSetup && connection === 'star' && info.iNeutralMag > 0.05 && (
            <g>
              <line x1={cx} y1={cy} x2={pIn.x} y2={pIn.y} stroke="#059669" strokeWidth="2.8" markerEnd={`url(#m3p-G-${uid})`} />
              <text x={pIn.x + 6} y={pIn.y + 4} fontSize="10.5" fontWeight="700" fill="#059669">I_N</text>
            </g>
          )}

          <text x="12" y="20" fontSize="11" fontWeight="650" fill="#475569">
            Phasor Compass · V_p = {fmt(cfg.vPhase, 1)} V
          </text>
        </svg>
      </div>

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
  summary: 'Side-by-side Star (Y) vs Delta (Δ) circuit schematic and arrowhead phasor compass with √3 construction and neutral current I_N.',
  defaultReveal: { prompt: 'setup-only', explanation: 'explore' },
  validate: validateThreePhaseConfig,
  Component: ThreePhaseWidget
};
