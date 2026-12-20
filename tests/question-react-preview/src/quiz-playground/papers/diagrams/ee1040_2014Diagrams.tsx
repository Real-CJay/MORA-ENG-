import type { DiagramComponentProps } from '../../types';

function heightClass(size: DiagramComponentProps['size']) {
  if (size === 'large') return 'max-h-[72vh] w-auto max-w-full';
  if (size === 'compact') return 'max-h-[230px] w-auto max-w-full';
  if (size === 'option') return 'max-h-[110px] w-auto max-w-full';
  return 'max-h-[340px] w-auto max-w-full';
}

function HorizResistor({ x, y }: { x: number; y: number }) {
  return (
    <path
      d={`M${x} ${y} l4 -7 7 14 7 -14 7 14 7 -14 4 7`}
      stroke="#140404"
      strokeWidth="1.8"
      strokeLinejoin="round"
      fill="none"
    />
  );
}

function VertResistor({ x, y }: { x: number; y: number }) {
  return (
    <path
      d={`M${x} ${y} l7 4 -14 6 14 6 -14 6 14 6 -7 4`}
      stroke="#140404"
      strokeWidth="1.75"
      strokeLinejoin="round"
      fill="none"
    />
  );
}

function HorizInductor({ x, y }: { x: number; y: number }) {
  return (
    <path
      d={`M${x} ${y} c0 -12 11 -12 11 0 c0 5 -4 5 -4 0 c0 -12 11 -12 11 0 c0 5 -4 5 -4 0 c0 -12 11 -12 11 0 c0 5 -4 5 -4 0 c0 -12 11 -12 11 0`}
      stroke="#140404"
      strokeWidth="1.8"
      fill="none"
    />
  );
}

function VertCapacitor({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <line x1={x - 13} y1={y} x2={x + 13} y2={y} stroke="#140404" strokeWidth="2.4" />
      <path d={`M${x - 13} ${y + 9} Q${x} ${y + 4} ${x + 13} ${y + 9}`} stroke="#140404" strokeWidth="2.2" fill="none" />
    </g>
  );
}

function DcVoltageSource({ cx, cy, r = 16 }: { cx: number; cy: number; r?: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#FEF3C7" stroke="#D97706" strokeWidth="1.8" />
      <text x={cx} y={cy - 3} textAnchor="middle" fontSize="13" fontWeight="700" fill="#140404">+</text>
      <text x={cx} y={cy + 12} textAnchor="middle" fontSize="13" fontWeight="700" fill="#140404">−</text>
    </g>
  );
}

function AcVoltageSource({ cx, cy, r = 16 }: { cx: number; cy: number; r?: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.8" />
      <path
        d={`M${cx - 9} ${cy} c2.2 -7 6.8 -7 9 0 c2.2 7 6.8 7 9 0`}
        stroke="#140404"
        strokeWidth="1.9"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  );
}

export function Ee1040_2014Diagram({ id, size = 'question' }: DiagramComponentProps) {
  const cls = `mx-auto block ${heightClass(size)}`;

  if (id === 'ee14-q1-phasor') {
    return (
      <svg viewBox="0 0 380 220" className={cls} role="img" aria-label="Phasor diagram of VA, VB and VC">
        <defs>
          <marker id="ee14-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
            <path d="M0 1 L10 5 L0 9 z" fill="#140404" />
          </marker>
        </defs>
        <rect x="0" y="0" width="380" height="220" rx="10" fill="#FFFFFF" />
        {/* Origin at (160, 130) */}
        {/* VA = 100 V at 0 deg */}
        <line x1="160" y1="130" x2="315" y2="130" stroke="#140404" strokeWidth="2.2" markerEnd="url(#ee14-arr)" />
        <text x="278" y="116" fontSize="14" fontStyle="italic" fontWeight="600" fill="#140404">|V&#x0303;<tspan dy="4" fontSize="10">A</tspan><tspan dy="-4">| = 100 V</tspan></text>

        {/* VB = 50 V at +90 deg */}
        <line x1="160" y1="130" x2="160" y2="42" stroke="#140404" strokeWidth="2.2" markerEnd="url(#ee14-arr)" />
        <text x="160" y="28" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="600" fill="#140404">|V&#x0303;<tspan dy="4" fontSize="10">B</tspan><tspan dy="-4">| = 50 V</tspan></text>

        {/* Right angle box */}
        <path d="M160 116 L174 116 L174 130" fill="none" stroke="#140404" strokeWidth="1.4" />

        {/* VC = 80 V at -120 deg (240 deg) => dx = -cos(60)*105 = -52.5, dy = +sin(60)*105 = +90.9 */}
        <line x1="160" y1="130" x2="108" y2="205" stroke="#140404" strokeWidth="2.2" markerEnd="url(#ee14-arr)" />
        <text x="122" y="210" fontSize="14" fontStyle="italic" fontWeight="600" fill="#140404">|V&#x0303;<tspan dy="4" fontSize="10">C</tspan><tspan dy="-4">| = 80 V</tspan></text>

        {/* 150 deg arc from VB (+90 deg) CCW to VC (240 deg) */}
        <path d="M160 102 A28 28 0 0 0 144 153" fill="none" stroke="#0284C7" strokeWidth="1.6" />
        <text x="115" y="122" fontSize="13" fontWeight="600" fill="#0284C7">150°</text>
      </svg>
    );
  }

  if (id === 'ee14-q1-grid') {
    const x0 = 56;
    const yMid = 135;
    const dx = 42; // 5 ms per div (8 divs -> 40 ms)
    const dy = 34; // 50 V per div (3 divs up, 3 divs down)
    return (
      <svg viewBox="0 0 460 270" className={cls} role="img" aria-label="Empty voltage versus time grid for sketching waveforms">
        <defs>
          <marker id="ee14-garr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0 1 L10 5 L0 9 z" fill="#140404" />
          </marker>
        </defs>
        <rect x="0" y="0" width="460" height="270" rx="10" fill="#FFFFFF" />
        {/* Horizontal dashed grid lines */}
        {[-3, -2, -1, 1, 2, 3].map((k) => (
          <g key={k}>
            <line
              x1={x0}
              y1={yMid - k * dy}
              x2={x0 + 8.6 * dx}
              y2={yMid - k * dy}
              stroke="#94A3B8"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <text x={x0 - 8} y={yMid - k * dy + 4} textAnchor="end" fontSize="11" fill="#334155">
              {k * 50}
            </text>
          </g>
        ))}
        {/* Vertical dashed grid lines */}
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <g key={i}>
            <line
              x1={x0 + i * dx}
              y1={yMid - 3.3 * dy}
              x2={x0 + i * dx}
              y2={yMid + 3.3 * dy}
              stroke="#94A3B8"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <text x={x0 + i * dx + 3} y={yMid + 15} fontSize="11" fill="#334155">
              {i * 5}
            </text>
          </g>
        ))}
        {/* Axes */}
        <line x1={x0} y1={yMid + 3.4 * dy} x2={x0} y2={yMid - 3.6 * dy} stroke="#140404" strokeWidth="1.8" markerEnd="url(#ee14-garr)" />
        <line x1={x0} y1={yMid} x2={x0 + 8.9 * dx} y2={yMid} stroke="#140404" strokeWidth="1.8" markerEnd="url(#ee14-garr)" />
        <text x={x0} y={16} textAnchor="middle" fontSize="12" fontWeight="600" fill="#140404">Volt</text>
        <text x={x0 + 6} y={yMid + 15} fontSize="11" fill="#334155">0</text>
        <text x={x0 + 8.4 * dx} y={yMid + 22} textAnchor="middle" fontSize="12" fontWeight="600" fill="#140404">Time (ms)</text>
      </svg>
    );
  }

  if (id === 'ee14-q7-lc') {
    return (
      <svg viewBox="0 0 360 150" className={cls} role="img" aria-label="Parallel L and C circuit">
        <defs>
          <marker id="ee14-a7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0 1 L10 5 L0 9 z" fill="#140404" />
          </marker>
        </defs>
        <rect x="0" y="0" width="360" height="150" rx="10" fill="#FFFFFF" />
        {/* Left wire with i(t) */}
        <line x1="40" y1="75" x2="120" y2="75" stroke="#140404" strokeWidth="2" />
        <line x1="65" y1="75" x2="92" y2="75" stroke="#140404" strokeWidth="2" markerEnd="url(#ee14-a7)" />
        <text x="78" y="64" textAnchor="middle" fontSize="13" fontStyle="italic" fill="#140404">i(t)</text>

        {/* Parallel split */}
        <line x1="120" y1="45" x2="120" y2="105" stroke="#140404" strokeWidth="2" />
        <line x1="240" y1="45" x2="240" y2="105" stroke="#140404" strokeWidth="2" />
        <line x1="240" y1="75" x2="315" y2="75" stroke="#140404" strokeWidth="2" />

        {/* Top branch: Inductor L */}
        <line x1="120" y1="45" x2="162" y2="45" stroke="#140404" strokeWidth="2" />
        <HorizInductor x={162} y={45} />
        <line x1="194" y1="45" x2="240" y2="45" stroke="#140404" strokeWidth="2" />
        <text x="178" y="26" textAnchor="middle" fontSize="13" fontWeight="600" fill="#140404">L</text>

        {/* Bottom branch: Capacitor C */}
        <line x1="120" y1="105" x2="174" y2="105" stroke="#140404" strokeWidth="2" />
        <line x1="174" y1="92" x2="174" y2="118" stroke="#140404" strokeWidth="2.4" />
        <path d="M184 92 Q178 105 184 118" stroke="#140404" strokeWidth="2.2" fill="none" />
        <line x1="181" y1="105" x2="240" y2="105" stroke="#140404" strokeWidth="2" />
        <text x="178" y="86" textAnchor="middle" fontSize="13" fontWeight="600" fill="#140404">C</text>

        {/* Voltage arrow v(t) */}
        <line x1="230" y1="128" x2="132" y2="128" stroke="#0284C7" strokeWidth="1.6" markerEnd="url(#ee14-a7)" />
        <text x="180" y="143" textAnchor="middle" fontSize="13" fontStyle="italic" fill="#0284C7">v(t)</text>
      </svg>
    );
  }

  if (id === 'ee14-q8-z1z2') {
    return (
      <svg viewBox="0 0 360 175" className={cls} role="img" aria-label="Series impedances Z1 and Z2 across 200 angle 0 V AC source">
        <defs>
          <marker id="ee14-a8" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0 1 L10 5 L0 9 z" fill="#140404" />
          </marker>
        </defs>
        <rect x="0" y="0" width="360" height="175" rx="10" fill="#FFFFFF" />
        {/* Loop wires */}
        <polyline points="110,74 110,38 175,38" fill="none" stroke="#140404" strokeWidth="2" />
        <polyline points="225,38 290,38 290,68" fill="none" stroke="#140404" strokeWidth="2" />
        <polyline points="290,118 290,145 110,145 110,106" fill="none" stroke="#140404" strokeWidth="2" />

        {/* AC Source */}
        <AcVoltageSource cx={110} cy={90} r={16} />
        <line x1="86" y1="112" x2="86" y2="68" stroke="#0284C7" strokeWidth="1.6" markerEnd="url(#ee14-a8)" />
        <text x="78" y="94" textAnchor="end" fontSize="13" fontWeight="600" fill="#140404">200∠0° V</text>

        {/* Z1 box */}
        <rect x="175" y="24" width="50" height="28" rx="3" fill="#F8FAFC" stroke="#140404" strokeWidth="1.8" />
        <text x="200" y="43" textAnchor="middle" fontSize="14" fontWeight="600" fill="#140404">Z<tspan dy="3" fontSize="10">1</tspan></text>

        {/* Z2 box */}
        <rect x="276" y="68" width="28" height="50" rx="3" fill="#F8FAFC" stroke="#140404" strokeWidth="1.8" />
        <text x="290" y="98" textAnchor="middle" fontSize="14" fontWeight="600" fill="#140404">Z<tspan dy="3" fontSize="10">2</tspan></text>
      </svg>
    );
  }

  if (id === 'ee14-q11-mesh') {
    return (
      <svg viewBox="0 0 420 230" className={cls} role="img" aria-label="Three-mesh DC circuit with 10V source and resistors">
        <defs>
          <marker id="ee14-a11" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0 1 L10 5 L0 9 z" fill="#0284C7" />
          </marker>
        </defs>
        <rect x="0" y="0" width="420" height="230" rx="10" fill="#FFFFFF" />

        {/* Top branch: 3 ohm */}
        <line x1="70" y1="40" x2="188" y2="40" stroke="#140404" strokeWidth="2" />
        <HorizResistor x={188} y={40} />
        <line x1="224" y1="40" x2="340" y2="40" stroke="#140404" strokeWidth="2" />
        <text x="206" y="24" textAnchor="middle" fontSize="13" fontWeight="600" fill="#140404">3 Ω</text>

        {/* Left vertical: upper wire + 1 ohm lower */}
        <line x1="70" y1="40" x2="70" y2="145" stroke="#140404" strokeWidth="2" />
        <VertResistor x={70} y={145} />
        <line x1="70" y1="177" x2="70" y2="200" stroke="#140404" strokeWidth="2" />
        <text x="52" y="166" textAnchor="end" fontSize="13" fontWeight="600" fill="#140404">1 Ω</text>

        {/* Middle horizontal: 2 ohm (left) and 4 ohm (right) */}
        <line x1="70" y1="125" x2="118" y2="125" stroke="#140404" strokeWidth="2" />
        <HorizResistor x={118} y={125} />
        <line x1="154" y1="125" x2="256" y2="125" stroke="#140404" strokeWidth="2" />
        <HorizResistor x={256} y={125} />
        <line x1="292" y1="125" x2="340" y2="125" stroke="#140404" strokeWidth="2" />
        <text x="136" y="110" textAnchor="middle" fontSize="13" fontWeight="600" fill="#140404">2 Ω</text>
        <text x="274" y="110" textAnchor="middle" fontSize="13" fontWeight="600" fill="#140404">4 Ω</text>

        {/* Center vertical: 1 ohm */}
        <line x1="205" y1="125" x2="205" y2="145" stroke="#140404" strokeWidth="2" />
        <VertResistor x={205} y={145} />
        <line x1="205" y1="177" x2="205" y2="200" stroke="#140404" strokeWidth="2" />
        <text x="220" y="166" fontSize="13" fontWeight="600" fill="#140404">1 Ω</text>

        {/* Right vertical: upper wire + 10 V source */}
        <line x1="340" y1="40" x2="340" y2="146" stroke="#140404" strokeWidth="2" />
        <DcVoltageSource cx={340} cy={162} r={16} />
        <line x1="340" y1="178" x2="340" y2="200" stroke="#140404" strokeWidth="2" />
        <text x="364" y="166" fontSize="13" fontWeight="600" fill="#140404">10 V</text>

        {/* Bottom rail */}
        <line x1="70" y1="200" x2="340" y2="200" stroke="#140404" strokeWidth="2" />

        {/* Mesh current arrows (all clockwise) */}
        {/* i3(t) top */}
        <path d="M196 62 A24 22 0 1 1 196 102" fill="none" stroke="#0284C7" strokeWidth="1.6" markerEnd="url(#ee14-a11)" />
        <text x="206" y="86" textAnchor="middle" fontSize="13" fontStyle="italic" fontWeight="600" fill="#0284C7">i<tspan dy="3" fontSize="10">3</tspan><tspan dy="-3">(t)</tspan></text>

        {/* i1(t) bottom-left */}
        <path d="M132 145 A22 20 0 1 1 132 183" fill="none" stroke="#0284C7" strokeWidth="1.6" markerEnd="url(#ee14-a11)" />
        <text x="138" y="168" textAnchor="middle" fontSize="13" fontStyle="italic" fontWeight="600" fill="#0284C7">i<tspan dy="3" fontSize="10">1</tspan><tspan dy="-3">(t)</tspan></text>

        {/* i2(t) bottom-right */}
        <path d="M268 145 A22 20 0 1 1 268 183" fill="none" stroke="#0284C7" strokeWidth="1.6" markerEnd="url(#ee14-a11)" />
        <text x="274" y="168" textAnchor="middle" fontSize="13" fontStyle="italic" fontWeight="600" fill="#0284C7">i<tspan dy="3" fontSize="10">2</tspan><tspan dy="-3">(t)</tspan></text>
      </svg>
    );
  }

  if (id === 'ee14-q12-dc') {
    return (
      <svg viewBox="0 0 420 190" className={cls} role="img" aria-label="12V DC switched R-C-L-R circuit">
        <defs>
          <marker id="ee14-a12" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0 1 L10 5 L0 9 z" fill="#0284C7" />
          </marker>
        </defs>
        <rect x="0" y="0" width="420" height="190" rx="10" fill="#FFFFFF" />

        {/* Left vertical + 12V source */}
        <line x1="65" y1="45" x2="65" y2="92" stroke="#140404" strokeWidth="2" />
        <DcVoltageSource cx={65} cy={108} r={16} />
        <line x1="65" y1="124" x2="65" y2="165" stroke="#140404" strokeWidth="2" />
        <text x="88" y="113" fontSize="13" fontWeight="600" fill="#140404">12 V</text>

        {/* Switch */}
        <line x1="65" y1="45" x2="96" y2="45" stroke="#140404" strokeWidth="2" />
        <line x1="96" y1="45" x2="118" y2="30" stroke="#140404" strokeWidth="2" />
        <path d="M112 32 Q122 44 118 55" fill="none" stroke="#0284C7" strokeWidth="1.4" markerEnd="url(#ee14-a12)" />
        <line x1="122" y1="45" x2="148" y2="45" stroke="#140404" strokeWidth="2" />

        {/* 5 ohm series */}
        <HorizResistor x={148} y={45} />
        <text x="166" y="28" textAnchor="middle" fontSize="13" fontWeight="600" fill="#140404">5 Ω</text>
        <line x1="184" y1="45" x2="280" y2="45" stroke="#140404" strokeWidth="2" />

        {/* Shunt 10 uF capacitor */}
        <line x1="230" y1="45" x2="230" y2="100" stroke="#140404" strokeWidth="2" />
        <VertCapacitor x={230} y={100} />
        <line x1="230" y1="108" x2="230" y2="165" stroke="#140404" strokeWidth="2" />
        <text x="210" y="110" textAnchor="end" fontSize="13" fontWeight="600" fill="#140404">10 μF</text>

        {/* Series 1 H inductor */}
        <HorizInductor x={280} y={45} />
        <text x="296" y="25" textAnchor="middle" fontSize="13" fontWeight="600" fill="#140404">1 H</text>
        <line x1="312" y1="45" x2="365" y2="45" stroke="#140404" strokeWidth="2" />

        {/* Right vertical 5 ohm */}
        <line x1="365" y1="45" x2="365" y2="88" stroke="#140404" strokeWidth="2" />
        <VertResistor x={365} y={88} />
        <line x1="365" y1="120" x2="365" y2="165" stroke="#140404" strokeWidth="2" />
        <text x="348" y="108" textAnchor="end" fontSize="13" fontWeight="600" fill="#140404">5 Ω</text>

        {/* Bottom rail */}
        <line x1="65" y1="165" x2="365" y2="165" stroke="#140404" strokeWidth="2" />
      </svg>
    );
  }

  if (id === 'ee14-q13-rlc') {
    return (
      <svg viewBox="0 0 420 190" className={cls} role="img" aria-label="Series RLC transient circuit with DC source Vs and switch at t=0">
        <defs>
          <marker id="ee14-a13" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0 1 L10 5 L0 9 z" fill="#0284C7" />
          </marker>
        </defs>
        <rect x="0" y="0" width="420" height="190" rx="10" fill="#FFFFFF" />

        {/* Left vertical + Vs */}
        <line x1="75" y1="45" x2="75" y2="90" stroke="#140404" strokeWidth="2" />
        <DcVoltageSource cx={75} cy={106} r={16} />
        <line x1="75" y1="122" x2="75" y2="165" stroke="#140404" strokeWidth="2" />
        <text x="52" y="110" textAnchor="end" fontSize="14" fontWeight="600" fill="#140404">V<tspan dy="3" fontSize="10">s</tspan></text>

        {/* Switch t=0 */}
        <line x1="75" y1="45" x2="105" y2="45" stroke="#140404" strokeWidth="2" />
        <line x1="105" y1="45" x2="128" y2="28" stroke="#140404" strokeWidth="2" />
        <path d="M122 30 Q133 42 128 54" fill="none" stroke="#0284C7" strokeWidth="1.4" markerEnd="url(#ee14-a13)" />
        <text x="128" y="72" textAnchor="middle" fontSize="12" fontStyle="italic" fill="#140404">t = 0</text>
        <line x1="132" y1="45" x2="180" y2="45" stroke="#140404" strokeWidth="2" />

        {/* Inductor L */}
        <HorizInductor x={180} y={45} />
        <text x="196" y="25" textAnchor="middle" fontSize="13" fontWeight="600" fill="#140404">L</text>
        <line x1="212" y1="45" x2="262" y2="45" stroke="#140404" strokeWidth="2" />

        {/* Resistor R */}
        <HorizResistor x={262} y={45} />
        <text x="280" y="25" textAnchor="middle" fontSize="13" fontWeight="600" fill="#140404">R</text>
        <line x1="298" y1="45" x2="355" y2="45" stroke="#140404" strokeWidth="2" />

        {/* Capacitor C */}
        <line x1="355" y1="45" x2="355" y2="100" stroke="#140404" strokeWidth="2" />
        <VertCapacitor x={355} y={100} />
        <line x1="355" y1="108" x2="355" y2="165" stroke="#140404" strokeWidth="2" />
        <text x="376" y="109" fontSize="13" fontWeight="600" fill="#140404">C</text>

        {/* Bottom rail */}
        <line x1="75" y1="165" x2="355" y2="165" stroke="#140404" strokeWidth="2" />

        {/* Clockwise current i(t) */}
        <path d="M215 70 A38 35 0 1 1 215 140" fill="none" stroke="#0284C7" strokeWidth="1.6" markerEnd="url(#ee14-a13)" />
        <text x="225" y="110" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="600" fill="#0284C7">i(t)</text>
      </svg>
    );
  }

  if (id === 'ee14-q13-curves') {
    // Plot exact analytical curves for R = 100 (underdamped), 200 (critical), 300 (overdamped)
    // t in [0, 2.5e-3] s -> x in [60, 420] (width 360)
    // i in [-0.01, 0.06] A -> y in [235, 25] (height 210, 30 px per 0.01 A)
    const xMap = (t: number) => 60 + (t / 0.0025) * 360;
    const yMap = (i: number) => 205 - (i / 0.01) * 30;
    const pts100: string[] = [];
    const pts200: string[] = [];
    const pts300: string[] = [];
    for (let k = 0; k <= 125; k++) {
      const t = (k / 125) * 0.0025;
      const i100 = 0.11547 * Math.exp(-5000 * t) * Math.sin(8660.254 * t);
      const i200 = 1000 * t * Math.exp(-10000 * t);
      const i300 = 0.04472 * (Math.exp(-3819.66 * t) - Math.exp(-26180.34 * t));
      pts100.push(`${xMap(t).toFixed(1)},${yMap(i100).toFixed(1)}`);
      pts200.push(`${xMap(t).toFixed(1)},${yMap(i200).toFixed(1)}`);
      pts300.push(`${xMap(t).toFixed(1)},${yMap(i300).toFixed(1)}`);
    }
    return (
      <svg viewBox="0 0 460 280" className={cls} role="img" aria-label="Series RLC transient current waveforms for R = 100, 200, and 300 ohm">
        <rect x="0" y="0" width="460" height="280" rx="10" fill="#FFFFFF" />
        {/* Frame */}
        <rect x="60" y="25" width="360" height="210" fill="#FFFFFF" stroke="#334155" strokeWidth="1.3" />
        {/* Horizontal grid */}
        {[-0.01, 0, 0.01, 0.02, 0.03, 0.04, 0.05, 0.06].map((val) => (
          <g key={val}>
            <line
              x1="60"
              y1={yMap(val)}
              x2="420"
              y2={yMap(val)}
              stroke={val === 0 ? '#64748B' : '#CBD5E1'}
              strokeWidth={val === 0 ? '1.1' : '0.9'}
              strokeDasharray={val === 0 ? undefined : '3 3'}
            />
            <text x="54" y={yMap(val) + 4} textAnchor="end" fontSize="10.5" fill="#334155">
              {val === 0 ? '0' : val.toFixed(2)}
            </text>
          </g>
        ))}
        {/* Vertical grid */}
        {[0, 0.5, 1, 1.5, 2, 2.5].map((ms) => (
          <g key={ms}>
            <line
              x1={xMap(ms * 1e-3)}
              y1="25"
              x2={xMap(ms * 1e-3)}
              y2="235"
              stroke="#CBD5E1"
              strokeWidth="0.9"
              strokeDasharray="3 3"
            />
            <text x={xMap(ms * 1e-3)} y="250" textAnchor="middle" fontSize="10.5" fill="#334155">
              {ms}
            </text>
          </g>
        ))}
        <text x="415" y="264" textAnchor="end" fontSize="10.5" fill="#334155">× 10⁻³</text>
        <text x="240" y="270" textAnchor="middle" fontSize="12" fontWeight="600" fill="#140404">time, t [s]</text>
        <text x="16" y="130" textAnchor="middle" fontSize="12" fontWeight="600" fill="#140404" transform="rotate(-90 16 130)">current, i(t) [A]</text>

        {/* Curves */}
        <polyline points={pts100.join(' ')} fill="none" stroke="#DC2626" strokeWidth="2.1" />
        <polyline points={pts200.join(' ')} fill="none" stroke="#0284C7" strokeWidth="2.1" strokeDasharray="6 3" />
        <polyline points={pts300.join(' ')} fill="none" stroke="#059669" strokeWidth="2.1" strokeDasharray="2 3" />

        {/* Legend box */}
        <rect x="295" y="34" width="115" height="68" rx="4" fill="#FFFFFF" stroke="#64748B" strokeWidth="1" />
        <line x1="306" y1="50" x2="346" y2="50" stroke="#DC2626" strokeWidth="2.1" />
        <text x="354" y="54" fontSize="11" fontWeight="600" fill="#140404">R = ____</text>
        <line x1="306" y1="68" x2="346" y2="68" stroke="#0284C7" strokeWidth="2.1" strokeDasharray="6 3" />
        <text x="354" y="72" fontSize="11" fontWeight="600" fill="#140404">R = ____</text>
        <line x1="306" y1="86" x2="346" y2="86" stroke="#059669" strokeWidth="2.1" strokeDasharray="2 3" />
        <text x="354" y="90" fontSize="11" fontWeight="600" fill="#140404">R = ____</text>
      </svg>
    );
  }

  if (id === 'ee14-q15a-bridge') {
    return (
      <svg viewBox="0 0 320 180" className={cls} role="img" aria-label="Wheatstone bridge with E, R1, R2, R3, R4 and detector D">
        <rect x="0" y="0" width="320" height="180" rx="10" fill="#FFFFFF" />
        {/* Battery E on left */}
        <polyline points="200,25 65,25 65,84" fill="none" stroke="#140404" strokeWidth="1.9" />
        <line x1="50" y1="84" x2="80" y2="84" stroke="#140404" strokeWidth="2.2" />
        <line x1="57" y1="93" x2="73" y2="93" stroke="#140404" strokeWidth="3.2" />
        <polyline points="65,93 65,155 200,155" fill="none" stroke="#140404" strokeWidth="1.9" />
        <text x="86" y="82" fontSize="13" fontWeight="600" fill="#140404">E</text>

        {/* Bridge diamond: top (200,25), left (135,90), bottom (200,155), right (265,90) */}
        <polygon points="200,25 265,90 200,155 135,90" fill="none" stroke="#140404" strokeWidth="2" />
        {/* Resistor rectangles on sides */}
        <rect x="155" y="47" width="24" height="10" rx="1.5" fill="#F8FAFC" stroke="#140404" strokeWidth="1.5" transform="rotate(-45 167 52)" />
        <rect x="221" y="47" width="24" height="10" rx="1.5" fill="#F8FAFC" stroke="#140404" strokeWidth="1.5" transform="rotate(45 233 52)" />
        <rect x="155" y="123" width="24" height="10" rx="1.5" fill="#F8FAFC" stroke="#140404" strokeWidth="1.5" transform="rotate(45 167 128)" />
        <rect x="221" y="123" width="24" height="10" rx="1.5" fill="#F8FAFC" stroke="#140404" strokeWidth="1.5" transform="rotate(-45 233 128)" />

        <text x="150" y="45" textAnchor="end" fontSize="13" fontWeight="600" fill="#140404">R<tspan dy="3" fontSize="9.5">1</tspan></text>
        <text x="250" y="45" fontSize="13" fontWeight="600" fill="#140404">R<tspan dy="3" fontSize="9.5">3</tspan></text>
        <text x="150" y="142" textAnchor="end" fontSize="13" fontWeight="600" fill="#140404">R<tspan dy="3" fontSize="9.5">2</tspan></text>
        <text x="250" y="142" fontSize="13" fontWeight="600" fill="#140404">R<tspan dy="3" fontSize="9.5">4</tspan></text>

        {/* Detector D */}
        <line x1="135" y1="90" x2="184" y2="90" stroke="#140404" strokeWidth="1.8" />
        <line x1="216" y1="90" x2="265" y2="90" stroke="#140404" strokeWidth="1.8" />
        <circle cx="200" cy="90" r="16" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.8" />
        <text x="200" y="95" textAnchor="middle" fontSize="14" fontWeight="700" fill="#140404">D</text>
      </svg>
    );
  }

  if (id === 'ee14-q15e-wattmeter') {
    return (
      <svg viewBox="0 0 420 195" className={cls} role="img" aria-label="Wattmeter connection with potential coil on load side">
        <defs>
          <marker id="ee14-a15" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0 1 L10 5 L0 9 z" fill="#140404" />
          </marker>
        </defs>
        <rect x="0" y="0" width="420" height="195" rx="10" fill="#FFFFFF" />

        <text x="48" y="110" textAnchor="middle" fontSize="13" fontWeight="600" fill="#140404">Supply</text>
        {/* Top wire: current coil + rc */}
        <line x1="85" y1="52" x2="155" y2="52" stroke="#140404" strokeWidth="2" />
        <line x1="108" y1="52" x2="132" y2="52" stroke="#140404" strokeWidth="2" markerEnd="url(#ee14-a15)" />
        <text x="122" y="42" textAnchor="middle" fontSize="12" fontStyle="italic" fill="#140404">i<tspan dy="3" fontSize="9">c</tspan></text>

        <HorizInductor x={155} y={52} />
        <text x="171" y="22" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#140404">current</text>
        <text x="171" y="34" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#140404">coil</text>

        <line x1="187" y1="52" x2="205" y2="52" stroke="#140404" strokeWidth="2" />
        <HorizResistor x={205} y={52} />
        <text x="223" y="38" textAnchor="middle" fontSize="12" fontStyle="italic" fill="#140404">r<tspan dy="3" fontSize="9">c</tspan></text>

        <line x1="241" y1="52" x2="345" y2="52" stroke="#140404" strokeWidth="2" />
        <circle cx="262" cy="52" r="3" fill="#140404" />

        {/* Potential coil branch (load side of current coil) */}
        <polyline points="262,52 262,82 212,82" fill="none" stroke="#140404" strokeWidth="1.8" />
        <line x1="252" y1="82" x2="230" y2="82" stroke="#140404" strokeWidth="1.8" markerEnd="url(#ee14-a15)" />
        <text x="246" y="74" fontSize="12" fontStyle="italic" fill="#140404">i<tspan dy="3" fontSize="9">p</tspan></text>

        <HorizInductor x={180} y={82} />
        <text x="196" y="103" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#140404">potential</text>
        <text x="196" y="115" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#140404">coil</text>

        <polyline points="180,82 150,82 150,114" fill="none" stroke="#140404" strokeWidth="1.8" />
        <VertResistor x={150} y={114} />
        <text x="166" y="136" fontSize="12" fontStyle="italic" fill="#140404">R<tspan dy="3" fontSize="9">p</tspan></text>
        <line x1="150" y1="146" x2="150" y2="168" stroke="#140404" strokeWidth="1.8" />

        {/* vp arrow */}
        <line x1="262" y1="160" x2="262" y2="96" stroke="#0284C7" strokeWidth="1.5" markerEnd="url(#ee14-a15)" />
        <text x="270" y="132" fontSize="12" fontStyle="italic" fill="#0284C7">v<tspan dy="3" fontSize="9">p</tspan></text>

        {/* Load R */}
        <line x1="345" y1="52" x2="345" y2="88" stroke="#140404" strokeWidth="2" />
        <line x1="345" y1="62" x2="345" y2="78" stroke="#140404" strokeWidth="2" markerEnd="url(#ee14-a15)" />
        <text x="358" y="76" fontSize="12" fontWeight="600" fill="#140404">I</text>

        <rect x="334" y="88" width="22" height="50" rx="2" fill="#F8FAFC" stroke="#140404" strokeWidth="1.8" />
        <text x="325" y="118" textAnchor="end" fontSize="13" fontWeight="600" fill="#140404">R</text>
        <line x1="345" y1="138" x2="345" y2="168" stroke="#140404" strokeWidth="2" />

        {/* V arrow across load */}
        <line x1="378" y1="145" x2="378" y2="85" stroke="#0284C7" strokeWidth="1.5" markerEnd="url(#ee14-a15)" />
        <text x="386" y="118" fontSize="13" fontWeight="600" fill="#0284C7">V</text>
        <text x="378" y="158" textAnchor="middle" fontSize="12" fontWeight="600" fill="#140404">Load</text>

        {/* Bottom rail */}
        <line x1="85" y1="168" x2="345" y2="168" stroke="#140404" strokeWidth="2" />
      </svg>
    );
  }

  if (id === 'ee14-q16c-intake') {
    return (
      <svg viewBox="0 0 460 150" className={cls} role="img" aria-label="Domestic electrical intake circuit with components A, B, C, D and E">
        <rect x="0" y="0" width="460" height="150" rx="10" fill="#FFFFFF" />
        {/* Labels A B C D E */}
        <text x="72" y="34" textAnchor="middle" fontSize="13" fontWeight="700" fill="#140404">A</text>
        <text x="150" y="34" textAnchor="middle" fontSize="13" fontWeight="700" fill="#140404">B</text>
        <text x="228" y="34" textAnchor="middle" fontSize="13" fontWeight="700" fill="#140404">C</text>
        <text x="308" y="34" textAnchor="middle" fontSize="13" fontWeight="700" fill="#140404">D</text>
        <text x="415" y="42" textAnchor="middle" fontSize="13" fontWeight="700" fill="#140404">E</text>

        {/* Incoming L and N */}
        <line x1="20" y1="62" x2="54" y2="62" stroke="#140404" strokeWidth="1.8" />
        <line x1="20" y1="98" x2="122" y2="98" stroke="#140404" strokeWidth="1.8" />

        {/* A: Service Fuse */}
        <rect x="54" y="55" width="36" height="14" fill="#FEF3C7" stroke="#140404" strokeWidth="1.6" />
        <line x1="54" y1="62" x2="90" y2="62" stroke="#140404" strokeWidth="1.5" />
        <line x1="90" y1="62" x2="122" y2="62" stroke="#140404" strokeWidth="1.8" />

        {/* B: Energy Meter (kWh) */}
        <rect x="122" y="46" width="56" height="68" rx="4" fill="#F8FAFC" stroke="#140404" strokeWidth="1.8" />
        <line x1="178" y1="62" x2="205" y2="62" stroke="#140404" strokeWidth="1.8" />
        <line x1="178" y1="98" x2="205" y2="98" stroke="#140404" strokeWidth="1.8" />

        {/* C: Main Switch-Fuse */}
        <line x1="205" y1="62" x2="218" y2="68" stroke="#140404" strokeWidth="1.8" />
        <line x1="205" y1="98" x2="218" y2="104" stroke="#140404" strokeWidth="1.8" />
        <rect x="224" y="55" width="32" height="14" fill="#FEF3C7" stroke="#140404" strokeWidth="1.6" />
        <line x1="224" y1="62" x2="256" y2="62" stroke="#140404" strokeWidth="1.5" />
        <line x1="256" y1="62" x2="290" y2="62" stroke="#140404" strokeWidth="1.8" />
        <line x1="220" y1="98" x2="290" y2="98" stroke="#140404" strokeWidth="1.8" />

        {/* D: RCD (Toroid / Circle) */}
        <circle cx="308" cy="80" r="22" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.8" />
        <line x1="330" y1="62" x2="360" y2="62" stroke="#140404" strokeWidth="1.8" />
        <line x1="330" y1="98" x2="360" y2="98" stroke="#140404" strokeWidth="1.8" />

        {/* E: Consumer Unit (Busbars + MCBs + Earth) */}
        <rect x="360" y="58" width="44" height="6" fill="#140404" />
        <rect x="360" y="95" width="44" height="6" fill="#140404" />
        {/* 3 outgoing MCB/fuse circuits */}
        {[368, 382, 396].map((x) => (
          <g key={x}>
            <line x1={x} y1="58" x2={x} y2="48" stroke="#140404" strokeWidth="1.5" />
            <rect x={x - 5} y="24" width="10" height="24" fill="#FEF3C7" stroke="#140404" strokeWidth="1.4" />
            <line x1={x} y1="24" x2={x} y2="10" stroke="#140404" strokeWidth="1.5" />
          </g>
        ))}
        {/* Earth bar & symbol */}
        <rect x="410" y="70" width="6" height="24" fill="#140404" />
        <polyline points="416,82 432,82 432,118" fill="none" stroke="#140404" strokeWidth="1.6" />
        <line x1="422" y1="118" x2="442" y2="118" stroke="#140404" strokeWidth="1.8" />
        <line x1="426" y1="123" x2="438" y2="123" stroke="#140404" strokeWidth="1.6" />
        <line x1="429" y1="128" x2="435" y2="128" stroke="#140404" strokeWidth="1.4" />
      </svg>
    );
  }

  if (id === 'ee14-q16d-wiring') {
    const Lamp = ({ cx, cy }: { cx: number; cy: number }) => (
      <g>
        <circle cx={cx} cy={cy} r="9" fill="#FEF9C3" stroke="#140404" strokeWidth="1.6" />
        <line x1={cx - 6} y1={cy - 6} x2={cx + 6} y2={cy + 6} stroke="#140404" strokeWidth="1.4" />
        <line x1={cx + 6} y1={cy - 6} x2={cx - 6} y2={cy + 6} stroke="#140404" strokeWidth="1.4" />
      </g>
    );
    const SwitchSym = ({ x, y }: { x: number; y: number }) => (
      <g>
        <circle cx={x} cy={y} r="2" fill="#140404" />
        <circle cx={x} cy={y + 20} r="2" fill="#140404" />
        <line x1={x} y1={y} x2={x + 7} y2={y + 18} stroke="#140404" strokeWidth="1.6" />
      </g>
    );
    return (
      <svg viewBox="0 0 460 190" className={cls} role="img" aria-label="Domestic lighting wiring diagram with 1-gang and 2-gang switches, lamps, and ceiling rose">
        <rect x="0" y="0" width="460" height="190" rx="10" fill="#FFFFFF" />
        {/* L and N terminals */}
        <text x="30" y="34" fontSize="13" fontWeight="700" fill="#DC2626">L</text>
        <line x1="44" y1="30" x2="88" y2="30" stroke="#DC2626" strokeWidth="2" />
        <text x="30" y="164" fontSize="13" fontWeight="700" fill="#0284C7">N</text>
        <line x1="44" y1="160" x2="88" y2="160" stroke="#0284C7" strokeWidth="2" />

        {/* 1-gang switch */}
        <text x="68" y="88" textAnchor="end" fontSize="11.5" fill="#140404">switch</text>
        <rect x="78" y="64" width="24" height="36" fill="none" stroke="#64748B" strokeWidth="1.2" strokeDasharray="3 2" />
        <SwitchSym x={88} y={72} />
        <Lamp cx={90} cy={128} />

        {/* 2-gang switch (middle) */}
        <text x="155" y="80" textAnchor="end" fontSize="11.5" fill="#140404">2-gang</text>
        <text x="155" y="93" textAnchor="end" fontSize="11.5" fill="#140404">switch</text>
        <rect x="162" y="64" width="54" height="36" fill="none" stroke="#64748B" strokeWidth="1.2" strokeDasharray="3 2" />
        <SwitchSym x={174} y={72} />
        <SwitchSym x={202} y={72} />
        <Lamp cx={174} cy={128} />
        <Lamp cx={216} cy={128} />
        <text x="135" y="146" textAnchor="middle" fontSize="11.5" fill="#140404">lamps</text>

        {/* 2-gang switch (right) with ceiling rose */}
        <rect x="275" y="64" width="54" height="36" fill="none" stroke="#64748B" strokeWidth="1.2" strokeDasharray="3 2" />
        <SwitchSym x={287} y={72} />
        <SwitchSym x={315} y={72} />
        <text x="338" y="76" fontSize="11.5" fill="#140404">2-gang</text>
        <text x="338" y="89" fontSize="11.5" fill="#140404">switch</text>

        <Lamp cx={284} cy={128} />
        {/* Ceiling rose */}
        <circle cx={322} cy={128} r="10" fill="#F1F5F9" stroke="#140404" strokeWidth="1.6" />
        <circle cx={322} cy={128} r="2.5" fill="#140404" />
        <text x="322" y="156" textAnchor="middle" fontSize="11" fill="#140404">ceiling</text>
        <text x="322" y="168" textAnchor="middle" fontSize="11" fill="#140404">rose</text>
        <line x1="330" y1="134" x2="354" y2="146" stroke="#140404" strokeWidth="1.4" />
        <Lamp cx={362} cy={150} />
      </svg>
    );
  }

  if (id === 'ee14-q16e-shock') {
    // Log-log chart: x = log10(I_mA) from -1 (0.1) to 4 (10000) -> [65, 425] (72 px per decade)
    // y = log10(t_ms) from 1 (10) to 4 (10000) -> [230, 35] (65 px per decade)
    const lx = (i: number) => 65 + (Math.log10(i) + 1) * 72;
    const ly = (t: number) => 230 - (Math.log10(t) - 1) * 65;
    return (
      <svg viewBox="0 0 460 275" className={cls} role="img" aria-label="IEC 60479-1 AC body current versus time shock zones 1 to 4">
        <rect x="0" y="0" width="460" height="275" rx="10" fill="#FFFFFF" />
        {/* Axes */}
        <line x1="65" y1="35" x2="65" y2="230" stroke="#140404" strokeWidth="1.8" />
        <line x1="65" y1="230" x2="425" y2="230" stroke="#140404" strokeWidth="1.8" />

        {/* X ticks */}
        {[0.1, 1, 10, 100, 1000, 10000].map((v) => (
          <g key={v}>
            <line x1={lx(v)} y1="230" x2={lx(v)} y2="235" stroke="#140404" strokeWidth="1.4" />
            <text x={lx(v)} y="248" textAnchor="middle" fontSize="10.5" fill="#334155">{v}</text>
          </g>
        ))}
        {/* Y ticks */}
        {[10, 100, 1000, 10000].map((v) => (
          <g key={v}>
            <line x1="60" y1={ly(v)} x2="65" y2={ly(v)} stroke="#140404" strokeWidth="1.4" />
            <text x="56" y={ly(v) + 4} textAnchor="end" fontSize="10.5" fill="#334155">{v}</text>
          </g>
        ))}

        {/* Zone 1 / 2 vertical line at 0.5 mA */}
        <line x1={lx(0.5)} y1="35" x2={lx(0.5)} y2="230" stroke="#140404" strokeWidth="1.6" />

        {/* Zone 2 / 3 boundary (curve b: ~10 mA at 10000ms down to ~500 mA at 10ms) */}
        <path
          d={`M${lx(10)} ${ly(10000)} Q${lx(14)} ${ly(1000)} ${lx(40)} ${ly(300)} T${lx(500)} ${ly(15)} L${lx(500)} ${ly(10)}`}
          fill="none"
          stroke="#140404"
          strokeWidth="1.8"
        />

        {/* Zone 3 / 4 boundary (c1 / curve a) */}
        <path
          d={`M${lx(35)} ${ly(10000)} Q${lx(40)} ${ly(1000)} ${lx(150)} ${ly(400)} Q${lx(480)} ${ly(250)} ${lx(500)} ${ly(10)}`}
          fill="none"
          stroke="#DC2626"
          strokeWidth="1.8"
        />
        {/* Curve b (dashed) */}
        <path
          d={`M${lx(55)} ${ly(10000)} Q${lx(65)} ${ly(1000)} ${lx(280)} ${ly(550)} Q${lx(850)} ${ly(350)} ${lx(1000)} ${ly(10)}`}
          fill="none"
          stroke="#DC2626"
          strokeWidth="1.5"
          strokeDasharray="5 3"
        />
        {/* Curve c (dashed) */}
        <path
          d={`M${lx(100)} ${ly(10000)} Q${lx(115)} ${ly(1000)} ${lx(500)} ${ly(700)} Q${lx(1500)} ${ly(450)} ${lx(1700)} ${ly(10)}`}
          fill="none"
          stroke="#DC2626"
          strokeWidth="1.5"
          strokeDasharray="5 3"
        />

        {/* Zone circles */}
        {[
          { n: '1', x: lx(0.22), y: ly(550) },
          { n: '2', x: lx(3.2), y: ly(550) },
          { n: '3', x: lx(55), y: ly(550) },
          { n: '4', x: lx(2500), y: ly(650) },
        ].map((z) => (
          <g key={z.n}>
            <circle cx={z.x} cy={z.y} r="10" fill="#FFFFFF" stroke="#140404" strokeWidth="1.2" />
            <text x={z.x} y={z.y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="#140404">{z.n}</text>
          </g>
        ))}

        {/* Sub-zone labels a, b, c */}
        <text x={lx(650)} y={ly(120)} fontSize="11" fontWeight="600" fill="#DC2626">a</text>
        <text x={lx(1250)} y={ly(120)} fontSize="11" fontWeight="600" fill="#DC2626">b</text>
        <text x={lx(3200)} y={ly(120)} fontSize="11" fontWeight="600" fill="#DC2626">c</text>

        {/* Axis titles */}
        <text x="355" y="266" textAnchor="middle" fontSize="12" fontWeight="600" fill="#140404">body current (mA)</text>
        <text x="18" y="80" textAnchor="middle" fontSize="12" fontWeight="600" fill="#140404" transform="rotate(-90 18 80)">time (ms)</text>
      </svg>
    );
  }

  return null;
}
