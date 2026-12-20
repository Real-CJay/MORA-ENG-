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

function VertInductor({ x, y }: { x: number; y: number }) {
  return (
    <path
      d={`M${x} ${y} c12 0 12 11 0 11 c-5 0 -5 -4 0 -4 c12 0 12 11 0 11 c-5 0 -5 -4 0 -4 c12 0 12 11 0 11 c-5 0 -5 -4 0 -4 c12 0 12 11 0 11`}
      stroke="#140404"
      strokeWidth="1.8"
      fill="none"
    />
  );
}

function VertCapacitor({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <line x1={x - 14} y1={y} x2={x + 14} y2={y} stroke="#140404" strokeWidth="2.4" />
      <line x1={x - 14} y1={y + 8} x2={x + 14} y2={y + 8} stroke="#140404" strokeWidth="2.4" />
    </g>
  );
}

function AcVoltageSource({ cx, cy, r = 18 }: { cx: number; cy: number; r?: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.8" />
      <path
        d={`M${cx - 10} ${cy} c2.5 -8 7.5 -8 10 0 c2.5 8 7.5 8 10 0`}
        stroke="#140404"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  );
}

export function Ee1040_2019Diagram({ id, size = 'question' }: DiagramComponentProps) {
  const cls = `${heightClass(size)} block mx-auto select-none`;

  if (id === 'ee19-q5-waves') {
    const buildSine = (phaseRad: number) => {
      const pts: string[] = [];
      for (let i = 0; i <= 120; i++) {
        const x = 60 + (i / 120) * 320;
        const theta = (i / 120) * (2.6 * Math.PI) + phaseRad;
        const y = 120 - 68 * Math.sin(theta);
        pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`);
      }
      return pts.join(' ');
    };
    const pathB = buildSine(0);
    const pathA = buildSine(Math.PI / 3);
    const pathC = buildSine(-Math.PI / 3);

    return (
      <svg viewBox="0 0 430 250" className={cls} aria-label="Three sinusoidal voltage waveforms A, B, and C">
        <defs>
          <marker id="ee19-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0 1 L10 5 L0 9 Z" fill="#140404" />
          </marker>
        </defs>
        <rect x="6" y="6" width="418" height="238" rx="10" fill="#FFFFFF" stroke="#E5E7EB" />
        {/* Peak guide lines */}
        <line x1="56" y1="52" x2="388" y2="52" stroke="#CBD5E1" strokeWidth="1.2" strokeDasharray="5 4" />
        <line x1="56" y1="188" x2="388" y2="188" stroke="#CBD5E1" strokeWidth="1.2" strokeDasharray="5 4" />
        {/* Axes */}
        <line x1="60" y1="215" x2="60" y2="22" stroke="#140404" strokeWidth="1.8" markerEnd="url(#ee19-arr)" />
        <line x1="46" y1="120" x2="398" y2="120" stroke="#140404" strokeWidth="1.8" markerEnd="url(#ee19-arr)" />
        {/* Waveforms */}
        <path d={pathA} stroke="#0284C7" strokeWidth="1.8" strokeDasharray="6 4" fill="none" />
        <path d={pathB} stroke="#140404" strokeWidth="2.2" fill="none" />
        <path d={pathC} stroke="#EA580C" strokeWidth="1.8" strokeDasharray="6 4" fill="none" />
        {/* Axis labels */}
        <text x="68" y="28" fontSize="13" fontWeight="700" fill="#140404">V(t) / V</text>
        <text x="394" y="140" fontSize="13" fontWeight="700" fill="#140404">t / s</text>
        <text x="34" y="56" fontSize="12" fontWeight="600" fill="#140404">10</text>
        <text x="27" y="192" fontSize="12" fontWeight="600" fill="#140404">-10</text>
        {/* Zero crossings of B: T = 0.02 s -> 1 cycle = 246.15 px, half cycle = 123.08 px */}
        <circle cx="183.1" cy="120" r="3" fill="#140404" />
        <text x="171" y="138" fontSize="11.5" fontWeight="600" fill="#140404">0.01</text>
        <circle cx="306.2" cy="120" r="3" fill="#140404" />
        <text x="294" y="138" fontSize="11.5" fontWeight="600" fill="#140404">0.02</text>
        {/* Arrows to negative peaks A, B, C */}
        <line x1="203" y1="226" x2="203" y2="193" stroke="#0284C7" strokeWidth="1.5" markerEnd="url(#ee19-arr)" />
        <text x="199" y="238" fontSize="13" fontWeight="700" fill="#0284C7">A</text>
        <line x1="244" y1="226" x2="244" y2="193" stroke="#140404" strokeWidth="1.5" markerEnd="url(#ee19-arr)" />
        <text x="240" y="238" fontSize="13" fontWeight="700" fill="#140404">B</text>
        <line x1="286" y1="226" x2="286" y2="193" stroke="#EA580C" strokeWidth="1.5" markerEnd="url(#ee19-arr)" />
        <text x="282" y="238" fontSize="13" fontWeight="700" fill="#EA580C">C</text>
      </svg>
    );
  }

  if (id === 'ee19-q8-rl') {
    return (
      <svg viewBox="0 0 360 190" className={cls} aria-label="AC motor modeled as parallel L and R connected to 240 V 50 Hz source">
        <rect x="6" y="6" width="348" height="178" rx="10" fill="#FFFFFF" stroke="#E5E7EB" />
        {/* Main wires */}
        <path d="M90 77 V38 H240 V58" stroke="#140404" strokeWidth="1.8" fill="none" />
        <path d="M90 113 V152 H240 V132" stroke="#140404" strokeWidth="1.8" fill="none" />
        {/* Parallel branches */}
        <path d="M200 58 H280 M200 132 H280" stroke="#140404" strokeWidth="1.8" fill="none" />
        <line x1="200" y1="58" x2="200" y2="74" stroke="#140404" strokeWidth="1.8" />
        <line x1="200" y1="115" x2="200" y2="132" stroke="#140404" strokeWidth="1.8" />
        <VertInductor x={200} y={74} />
        <line x1="280" y1="58" x2="280" y2="78" stroke="#140404" strokeWidth="1.8" />
        <line x1="280" y1="110" x2="280" y2="132" stroke="#140404" strokeWidth="1.8" />
        <VertResistor x={280} y={78} />
        {/* Source */}
        <AcVoltageSource cx={90} cy={95} r={18} />
        <text x="34" y="88" fontSize="12.5" fontWeight="700" fill="#140404">50 Hz</text>
        <text x="32" y="108" fontSize="12.5" fontWeight="700" fill="#0284C7">240 V</text>
        <text x="176" y="100" fontSize="14" fontWeight="700" fill="#140404">L</text>
        <text x="298" y="100" fontSize="14" fontWeight="700" fill="#140404">R</text>
      </svg>
    );
  }

  if (id === 'ee19-q10-rl') {
    return (
      <svg viewBox="0 0 340 160" className={cls} aria-label="Parallel 9 mH inductor and 4 ohm resistor network">
        <rect x="6" y="6" width="328" height="148" rx="10" fill="#FFFFFF" stroke="#E5E7EB" />
        {/* Input and output leads */}
        <line x1="40" y1="80" x2="100" y2="80" stroke="#140404" strokeWidth="1.8" />
        <line x1="240" y1="80" x2="300" y2="80" stroke="#140404" strokeWidth="1.8" />
        <circle cx="40" cy="80" r="3.5" fill="#FFFFFF" stroke="#140404" strokeWidth="1.8" />
        <circle cx="300" cy="80" r="3.5" fill="#FFFFFF" stroke="#140404" strokeWidth="1.8" />
        {/* Parallel frame */}
        <path d="M100 45 V115 M240 45 V115" stroke="#140404" strokeWidth="1.8" fill="none" />
        {/* Top branch: 9 mH inductor */}
        <line x1="100" y1="45" x2="150" y2="45" stroke="#140404" strokeWidth="1.8" />
        <HorizInductor x={150} y={45} />
        <line x1="191" y1="45" x2="240" y2="45" stroke="#140404" strokeWidth="1.8" />
        <text x="152" y="28" fontSize="13.5" fontWeight="700" fill="#0284C7">9 mH</text>
        {/* Bottom branch: 4 ohm resistor */}
        <line x1="100" y1="115" x2="152" y2="115" stroke="#140404" strokeWidth="1.8" />
        <HorizResistor x={152} y={115} />
        <line x1="188" y1="115" x2="240" y2="115" stroke="#140404" strokeWidth="1.8" />
        <text x="157" y="140" fontSize="13.5" fontWeight="700" fill="#140404">4 Ω</text>
      </svg>
    );
  }

  if (id === 'ee19-q12-rlc') {
    return (
      <svg viewBox="0 0 380 200" className={cls} aria-label="Series RLC circuit with DC source Vs and switch">
        <defs>
          <marker id="ee19-loop" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0 1 L10 5 L0 9 Z" fill="#0284C7" />
          </marker>
        </defs>
        <rect x="6" y="6" width="368" height="188" rx="10" fill="#FFFFFF" stroke="#E5E7EB" />
        {/* Top wire with switch, L, R */}
        <line x1="70" y1="86" x2="70" y2="42" stroke="#140404" strokeWidth="1.8" />
        <line x1="70" y1="42" x2="102" y2="42" stroke="#140404" strokeWidth="1.8" />
        <circle cx="102" cy="42" r="2.8" fill="#140404" />
        <line x1="102" y1="42" x2="128" y2="27" stroke="#140404" strokeWidth="1.8" />
        <circle cx="132" cy="42" r="2.8" fill="#140404" />
        <text x="104" y="23" fontSize="11" fontWeight="600" fill="#475569">t = 0</text>
        <line x1="132" y1="42" x2="165" y2="42" stroke="#140404" strokeWidth="1.8" />
        <HorizInductor x={165} y={42} />
        <text x="180" y="24" fontSize="13.5" fontWeight="700" fill="#140404">L</text>
        <line x1="206" y1="42" x2="245" y2="42" stroke="#140404" strokeWidth="1.8" />
        <HorizResistor x={245} y={42} />
        <text x="258" y="66" fontSize="13.5" fontWeight="700" fill="#140404">R</text>
        <line x1="281" y1="42" x2="320" y2="42" stroke="#140404" strokeWidth="1.8" />
        {/* Right branch: Capacitor C */}
        <line x1="320" y1="42" x2="320" y2="96" stroke="#140404" strokeWidth="1.8" />
        <VertCapacitor x={320} y={96} />
        <line x1="320" y1="104" x2="320" y2="162" stroke="#140404" strokeWidth="1.8" />
        <text x="342" y="106" fontSize="14" fontWeight="700" fill="#140404">C</text>
        {/* Bottom return */}
        <line x1="70" y1="126" x2="70" y2="162" stroke="#140404" strokeWidth="1.8" />
        <line x1="70" y1="162" x2="320" y2="162" stroke="#140404" strokeWidth="1.8" />
        {/* DC Source Vs */}
        <circle cx="70" cy="106" r="20" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.8" />
        <text x="61" y="111" fontSize="13" fontWeight="700" fill="#140404">Vₛ</text>
        <text x="80" y="84" fontSize="13" fontWeight="700" fill="#140404">+</text>
        <text x="82" y="138" fontSize="14" fontWeight="700" fill="#140404">−</text>
        {/* Loop current i(t) */}
        <path d="M168 124 A34 34 0 1 1 208 134" stroke="#0284C7" strokeWidth="1.7" fill="none" markerEnd="url(#ee19-loop)" />
        <text x="182" y="108" fontSize="13.5" fontWeight="700" fill="#0284C7">i(t)</text>
      </svg>
    );
  }

  if (id === 'ee19-q12-curves') {
    return (
      <svg viewBox="0 0 420 245" className={cls} aria-label="Capacitor voltage step response curves for R = 100, 200, and 300 ohms">
        <defs>
          <marker id="ee19-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0 1 L10 5 L0 9 Z" fill="#140404" />
          </marker>
        </defs>
        <rect x="6" y="6" width="408" height="233" rx="10" fill="#FFFFFF" stroke="#E5E7EB" />
        {/* Axes */}
        <line x1="58" y1="212" x2="58" y2="24" stroke="#140404" strokeWidth="1.8" markerEnd="url(#ee19-ax)" />
        <line x1="58" y1="212" x2="390" y2="212" stroke="#140404" strokeWidth="1.8" markerEnd="url(#ee19-ax)" />
        {/* Steady-state asymptote */}
        <line x1="58" y1="86" x2="375" y2="86" stroke="#CBD5E1" strokeWidth="1.2" strokeDasharray="4 4" />
        <text x="34" y="90" fontSize="11.5" fontWeight="600" fill="#64748B">10 V</text>
        {/* Underdamped curve (dashed, overshoot) */}
        <path
          d="M58 212 C95 140 130 42 175 42 C215 42 238 96 275 92 C310 88 335 86 372 86"
          stroke="#0284C7"
          strokeWidth="2.1"
          strokeDasharray="8 5"
          fill="none"
        />
        {/* Critically damped curve (solid) */}
        <path
          d="M58 212 C105 162 155 102 225 90 C275 86 325 86 372 86"
          stroke="#140404"
          strokeWidth="2.1"
          fill="none"
        />
        {/* Overdamped curve (dotted) */}
        <path
          d="M58 212 C120 175 185 128 265 104 C310 92 345 88 372 86"
          stroke="#EA580C"
          strokeWidth="2.1"
          strokeDasharray="2.5 5"
          fill="none"
        />
        {/* Labels */}
        <text x="18" y="130" fontSize="12.5" fontWeight="700" fill="#140404" transform="rotate(-90 18 130)">
          Capacitor voltage Vc(t)
        </text>
        <text x="340" y="232" fontSize="12.5" fontWeight="700" fill="#140404">time (s)</text>
        {/* Legend */}
        <rect x="248" y="132" width="128" height="68" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
        <line x1="258" y1="148" x2="302" y2="148" stroke="#0284C7" strokeWidth="2.1" strokeDasharray="8 5" />
        <text x="310" y="152" fontSize="12.5" fontWeight="700" fill="#140404">R = ___</text>
        <line x1="258" y1="168" x2="302" y2="168" stroke="#140404" strokeWidth="2.1" />
        <text x="310" y="172" fontSize="12.5" fontWeight="700" fill="#140404">R = ___</text>
        <line x1="258" y1="188" x2="302" y2="188" stroke="#EA580C" strokeWidth="2.1" strokeDasharray="2.5 5" />
        <text x="310" y="192" fontSize="12.5" fontWeight="700" fill="#140404">R = ___</text>
      </svg>
    );
  }

  if (id === 'ee19-q13-bridge') {
    return (
      <svg viewBox="0 0 320 230" className={cls} aria-label="AC bridge circuit with impedances Z1, Z2, Z3, Z4 and null detector D">
        <rect x="6" y="6" width="308" height="218" rx="10" fill="#FFFFFF" stroke="#E5E7EB" />
        {/* Diamond bridge wires */}
        <polygon points="160,26 266,115 160,204 54,115" fill="none" stroke="#140404" strokeWidth="1.8" />
        {/* Vertical detector branch */}
        <line x1="160" y1="26" x2="160" y2="95" stroke="#140404" strokeWidth="1.8" />
        <line x1="160" y1="135" x2="160" y2="204" stroke="#140404" strokeWidth="1.8" />
        <circle cx="160" cy="115" r="20" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.8" />
        <text x="154" y="121" fontSize="16" fontWeight="700" fill="#140404">D</text>
        {/* Impedance boxes along the 4 arms */}
        <g transform="translate(107, 70) rotate(-40)">
          <rect x="-22" y="-10" width="44" height="20" rx="3" fill="#FFFFFF" stroke="#140404" strokeWidth="1.8" />
        </g>
        <text x="72" y="54" fontSize="14" fontWeight="700" fill="#140404">Z₁</text>
        <g transform="translate(213, 70) rotate(40)">
          <rect x="-22" y="-10" width="44" height="20" rx="3" fill="#FFFFFF" stroke="#140404" strokeWidth="1.8" />
        </g>
        <text x="234" y="54" fontSize="14" fontWeight="700" fill="#140404">Z₃</text>
        <g transform="translate(107, 160) rotate(40)">
          <rect x="-22" y="-10" width="44" height="20" rx="3" fill="#FFFFFF" stroke="#140404" strokeWidth="1.8" />
        </g>
        <text x="72" y="186" fontSize="14" fontWeight="700" fill="#140404">Z₂</text>
        <g transform="translate(213, 160) rotate(-40)">
          <rect x="-22" y="-10" width="44" height="20" rx="3" fill="#FFFFFF" stroke="#140404" strokeWidth="1.8" />
        </g>
        <text x="234" y="186" fontSize="14" fontWeight="700" fill="#140404">Z₄</text>
      </svg>
    );
  }

  if (id === 'ee19-q13-wattmeter') {
    return (
      <svg viewBox="0 0 380 190" className={cls} aria-label="Wattmeter connection with current coil resistance rc and pressure coil resistance Rp">
        <defs>
          <marker id="ee19-v" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0 1 L10 5 L0 9 Z" fill="#0284C7" />
          </marker>
        </defs>
        <rect x="6" y="6" width="368" height="178" rx="10" fill="#FFFFFF" stroke="#E5E7EB" />
        {/* Top line: supply -> current coil -> rc -> load */}
        <line x1="56" y1="48" x2="108" y2="48" stroke="#140404" strokeWidth="1.8" />
        <HorizInductor x={108} y={48} />
        <line x1="149" y1="48" x2="188" y2="48" stroke="#140404" strokeWidth="1.8" />
        <HorizResistor x={188} y={48} />
        <text x="200" y="32" fontSize="13.5" fontWeight="700" fill="#140404">r꜀</text>
        <line x1="224" y1="48" x2="310" y2="48" stroke="#140404" strokeWidth="1.8" />
        {/* Bottom return line */}
        <line x1="56" y1="152" x2="310" y2="152" stroke="#140404" strokeWidth="1.8" />
        {/* Pressure coil branch connected on supply side */}
        <circle cx="88" cy="48" r="3" fill="#140404" />
        <line x1="88" y1="48" x2="88" y2="86" stroke="#140404" strokeWidth="1.8" />
        <line x1="88" y1="86" x2="112" y2="86" stroke="#140404" strokeWidth="1.8" />
        <HorizInductor x={112} y={86} />
        <line x1="153" y1="86" x2="176" y2="86" stroke="#140404" strokeWidth="1.8" />
        <line x1="176" y1="86" x2="176" y2="102" stroke="#140404" strokeWidth="1.8" />
        <VertResistor x={176} y={102} />
        <line x1="176" y1="134" x2="176" y2="152" stroke="#140404" strokeWidth="1.8" />
        <circle cx="176" cy="152" r="3" fill="#140404" />
        <text x="192" y="122" fontSize="13.5" fontWeight="700" fill="#140404">Rₚ</text>
        {/* Load R */}
        <line x1="310" y1="48" x2="310" y2="76" stroke="#140404" strokeWidth="1.8" />
        <rect x="294" y="76" width="32" height="48" rx="4" fill="#F8FAFC" stroke="#140404" strokeWidth="1.8" />
        <text x="305" y="105" fontSize="14" fontWeight="700" fill="#140404">R</text>
        <line x1="310" y1="124" x2="310" y2="152" stroke="#140404" strokeWidth="1.8" />
        {/* Supply V arrow */}
        <line x1="56" y1="144" x2="56" y2="56" stroke="#0284C7" strokeWidth="1.7" markerEnd="url(#ee19-v)" />
        <text x="34" y="106" fontSize="14" fontWeight="700" fill="#0284C7">V</text>
      </svg>
    );
  }

  return null;
}
