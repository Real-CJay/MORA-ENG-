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

function HorizCapacitor({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <line x1={x} y1={y - 12} x2={x} y2={y + 12} stroke="#140404" strokeWidth="2.4" />
      <line x1={x + 8} y1={y - 12} x2={x + 8} y2={y + 12} stroke="#140404" strokeWidth="2.4" />
    </g>
  );
}

function VertCapacitor({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <line x1={x - 13} y1={y} x2={x + 13} y2={y} stroke="#140404" strokeWidth="2.4" />
      <line x1={x - 13} y1={y + 8} x2={x + 13} y2={y + 8} stroke="#140404" strokeWidth="2.4" />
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

function CurrentSource({ cx, cy, dir, r = 18 }: { cx: number; cy: number; dir: 'up' | 'down'; r?: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#EAFAEE" stroke="#15B441" strokeWidth="1.8" />
      {dir === 'up' ? (
        <>
          <line x1={cx} y1={cy + 10} x2={cx} y2={cy - 9} stroke="#140404" strokeWidth="1.9" />
          <path d={`M${cx - 5} ${cy - 3} L${cx} ${cy - 10} L${cx + 5} ${cy - 3}`} stroke="#140404" strokeWidth="1.9" fill="none" />
        </>
      ) : (
        <>
          <line x1={cx} y1={cy - 10} x2={cx} y2={cy + 9} stroke="#140404" strokeWidth="1.9" />
          <path d={`M${cx - 5} ${cy + 3} L${cx} ${cy + 10} L${cx + 5} ${cy + 3}`} stroke="#140404" strokeWidth="1.9" fill="none" />
        </>
      )}
    </g>
  );
}

export function Ee1040ModelDiagram({ id, size = 'question' }: DiagramComponentProps) {
  const cls = `mx-auto ${heightClass(size)}`;

  // Figure 1 · Q6: Capacitive Wheatstone bridge with switch + outer series loop
  if (id === 'eemod-fig1') {
    return (
      <svg
        viewBox="0 0 430 294"
        className={cls}
        fill="none"
        role="img"
        aria-label="Capacitor network across terminals A and B with an outer 6 microfarad and 12 microfarad loop, an inner bridge of 12, 6, 6, and 3 microfarad capacitors with non-touching diagonal crossover, and a right-side switch"
      >
        {/* Terminal leads A and B */}
        <line x1="36" y1="76" x2="96" y2="76" stroke="#140404" strokeWidth="1.8" />
        <line x1="36" y1="204" x2="96" y2="204" stroke="#140404" strokeWidth="1.8" />

        {/* Outer loop: 6 uF top + 12 uF bottom */}
        <polyline points="96,76 96,26 222,26" stroke="#140404" strokeWidth="1.8" fill="none" />
        <HorizCapacitor x={222} y={26} />
        <polyline points="230,26 378,26 378,254 230,254" stroke="#140404" strokeWidth="1.8" fill="none" />
        <HorizCapacitor x={222} y={254} />
        <polyline points="222,254 96,254 96,204" stroke="#140404" strokeWidth="1.8" fill="none" />

        {/* Inner top branch: 12 uF (J_A to X) */}
        <line x1="96" y1="76" x2="172" y2="76" stroke="#140404" strokeWidth="1.8" />
        <HorizCapacitor x={172} y={76} />
        <line x1="180" y1="76" x2="256" y2="76" stroke="#140404" strokeWidth="1.8" />

        {/* Inner bottom branch: 3 uF (J_B to Y) */}
        <line x1="96" y1="204" x2="172" y2="204" stroke="#140404" strokeWidth="1.8" />
        <HorizCapacitor x={172} y={204} />
        <line x1="180" y1="204" x2="256" y2="204" stroke="#140404" strokeWidth="1.8" />

        {/* Diagonal 1 (J_A to Y) with tilted 6 uF capacitor */}
        <line x1="96" y1="76" x2="137.7" y2="109.3" stroke="#140404" strokeWidth="1.8" />
        <line x1="143.9" y1="114.3" x2="256" y2="204" stroke="#140404" strokeWidth="1.8" />
        {/* Tilted capacitor plates perpendicular to J_A -> Y */}
        <line x1="130.8" y1="117.9" x2="144.6" y2="100.7" stroke="#140404" strokeWidth="2.4" />
        <line x1="137.0" y1="122.9" x2="150.8" y2="105.7" stroke="#140404" strokeWidth="2.4" />

        {/* Diagonal 2 (J_B to X) with tilted 6 uF capacitor and crossover bridge arc */}
        <line x1="96" y1="204" x2="137.7" y2="170.7" stroke="#140404" strokeWidth="1.8" />
        <line x1="143.9" y1="165.7" x2="168.2" y2="146.2" stroke="#140404" strokeWidth="1.8" />
        <path d="M168.2 146.2 A 10 10 0 0 1 183.8 133.8" stroke="#140404" strokeWidth="1.8" fill="none" />
        <line x1="183.8" y1="133.8" x2="256" y2="76" stroke="#140404" strokeWidth="1.8" />
        {/* Tilted capacitor plates perpendicular to J_B -> X */}
        <line x1="130.8" y1="162.1" x2="144.6" y2="179.3" stroke="#140404" strokeWidth="2.4" />
        <line x1="137.0" y1="157.1" x2="150.8" y2="174.3" stroke="#140404" strokeWidth="2.4" />

        {/* Switch branch connecting X (256,76) and Y (256,204) */}
        <polyline points="256,76 318,76 318,124" stroke="#140404" strokeWidth="1.8" fill="none" />
        <polyline points="318,156 318,204 256,204" stroke="#140404" strokeWidth="1.8" fill="none" />
        {/* Open switch blade */}
        <line x1="318" y1="156" x2="342" y2="130" stroke="#140404" strokeWidth="2" />
        {/* Curved closing action arrow */}
        <path d="M336 151 A 26 26 0 0 0 310 132" stroke="#0284C7" strokeWidth="1.5" fill="none" />
        <polygon points="307,132 315,128 313,136" fill="#0284C7" />

        {/* Terminal & junction dots */}
        <circle cx="36" cy="76" r="3.6" fill="#0284C7" />
        <circle cx="36" cy="204" r="3.6" fill="#0284C7" />
        <circle cx="96" cy="76" r="3.4" fill="#140404" />
        <circle cx="96" cy="204" r="3.4" fill="#140404" />
        <circle cx="256" cy="76" r="3.4" fill="#140404" />
        <circle cx="256" cy="204" r="3.4" fill="#140404" />

        {/* Labels */}
        <text x="20" y="96" fill="#140404" fontSize="14" fontWeight="700">A</text>
        <text x="20" y="192" fill="#140404" fontSize="14" fontWeight="700">B</text>
        <text x="226" y="54" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="600">6 µF</text>
        <text x="176" y="104" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="600">12 µF</text>
        <text x="114" y="128" textAnchor="end" fill="#140404" fontSize="12.5" fontWeight="600">6 µF</text>
        <text x="114" y="164" textAnchor="end" fill="#140404" fontSize="12.5" fontWeight="600">6 µF</text>
        <text x="176" y="232" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="600">3 µF</text>
        <text x="226" y="278" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="600">12 µF</text>
      </svg>
    );
  }

  // Figure 2 · Q8: Seven parallel branches with current sources and resistors
  if (id === 'eemod-fig2') {
    return (
      <svg
        viewBox="0 0 598 186"
        className={cls}
        fill="none"
        role="img"
        aria-label="Parallel circuit with 18 kilohm resistor, 1 milliamp upward source, 9 kilohm resistor, 4 milliamp downward source, 12 kilohm resistor, 2 milliamp upward source, and 12 kilohm load resistor carrying current I_L"
      >
        {/* Top and bottom buses */}
        <line x1="68" y1="40" x2="494" y2="40" stroke="#140404" strokeWidth="1.9" />
        <line x1="68" y1="158" x2="494" y2="158" stroke="#140404" strokeWidth="1.9" />

        {/* Branch 1: 18 kΩ */}
        <line x1="68" y1="40" x2="68" y2="83" stroke="#140404" strokeWidth="1.8" />
        <VertResistor x={68} y={83} />
        <line x1="68" y1="115" x2="68" y2="158" stroke="#140404" strokeWidth="1.8" />
        <text x="54" y="103" textAnchor="end" fill="#140404" fontSize="12" fontWeight="600">18 kΩ</text>

        {/* Branch 2: 1 mA UP */}
        <line x1="139" y1="40" x2="139" y2="81" stroke="#140404" strokeWidth="1.8" />
        <CurrentSource cx={139} cy={99} dir="up" />
        <line x1="139" y1="117" x2="139" y2="158" stroke="#140404" strokeWidth="1.8" />
        <text x="152" y="74" fill="#140404" fontSize="12" fontWeight="600">1 mA</text>

        {/* Branch 3: 9 kΩ */}
        <line x1="210" y1="40" x2="210" y2="83" stroke="#140404" strokeWidth="1.8" />
        <VertResistor x={210} y={83} />
        <line x1="210" y1="115" x2="210" y2="158" stroke="#140404" strokeWidth="1.8" />
        <text x="196" y="103" textAnchor="end" fill="#140404" fontSize="12" fontWeight="600">9 kΩ</text>

        {/* Branch 4: 4 mA DOWN */}
        <line x1="281" y1="40" x2="281" y2="81" stroke="#140404" strokeWidth="1.8" />
        <CurrentSource cx={281} cy={99} dir="down" />
        <line x1="281" y1="117" x2="281" y2="158" stroke="#140404" strokeWidth="1.8" />
        <text x="294" y="74" fill="#140404" fontSize="12" fontWeight="600">4 mA</text>

        {/* Branch 5: 12 kΩ */}
        <line x1="352" y1="40" x2="352" y2="83" stroke="#140404" strokeWidth="1.8" />
        <VertResistor x={352} y={83} />
        <line x1="352" y1="115" x2="352" y2="158" stroke="#140404" strokeWidth="1.8" />
        <text x="338" y="103" textAnchor="end" fill="#140404" fontSize="12" fontWeight="600">12 kΩ</text>

        {/* Branch 6: 2 mA UP */}
        <line x1="423" y1="40" x2="423" y2="81" stroke="#140404" strokeWidth="1.8" />
        <CurrentSource cx={423} cy={99} dir="up" />
        <line x1="423" y1="117" x2="423" y2="158" stroke="#140404" strokeWidth="1.8" />
        <text x="436" y="74" fill="#140404" fontSize="12" fontWeight="600">2 mA</text>

        {/* Branch 7: Load resistor R_L = 12 kΩ */}
        <line x1="494" y1="40" x2="494" y2="83" stroke="#140404" strokeWidth="1.8" />
        <VertResistor x={494} y={83} />
        <line x1="494" y1="115" x2="494" y2="158" stroke="#140404" strokeWidth="1.8" />
        <text x="508" y="103" fill="#140404" fontSize="12" fontWeight="600">
          R<tspan dy="3" fontSize="9.5">L</tspan>
          <tspan dy="-3"> = 12 kΩ</tspan>
        </text>

        {/* Current arrow I_L entering R_L branch */}
        <polygon points="492,40 481,34.5 481,45.5" fill="#0284C7" />
        <line x1="448" y1="40" x2="484" y2="40" stroke="#0284C7" strokeWidth="2.2" />
        <text x="502" y="26" fill="#0284C7" fontSize="14" fontWeight="700" fontStyle="italic">
          I<tspan dy="3" fontSize="10" fontStyle="normal">L</tspan>
        </text>
      </svg>
    );
  }

  // Figure 3 · Q10: Inductive ignition/spark circuit with switch S, R_S, L, and Electrode Pair
  if (id === 'eemod-fig3') {
    return (
      <svg
        viewBox="0 0 482 190"
        className={cls}
        fill="none"
        role="img"
        aria-label="DC battery V_S in series with switch S and resistor R_S feeding a parallel inductor L and air-gap electrode pair"
      >
        {/* Top rail with switch S and resistor R_S */}
        <line x1="80" y1="46" x2="122" y2="46" stroke="#140404" strokeWidth="1.8" />
        <line x1="122" y1="46" x2="148" y2="27" stroke="#140404" strokeWidth="2" />
        <circle cx="122" cy="46" r="2.6" fill="#140404" />
        <line x1="152" y1="46" x2="194" y2="46" stroke="#140404" strokeWidth="1.8" />
        <HorizResistor x={194} y={46} />
        <line x1="230" y1="46" x2="352" y2="46" stroke="#140404" strokeWidth="1.8" />

        {/* Bottom rail */}
        <line x1="80" y1="164" x2="352" y2="164" stroke="#140404" strokeWidth="1.8" />

        {/* Battery V_S on left */}
        <line x1="80" y1="46" x2="80" y2="92" stroke="#140404" strokeWidth="1.8" />
        <line x1="60" y1="92" x2="100" y2="92" stroke="#140404" strokeWidth="2" />
        <line x1="69" y1="100" x2="91" y2="100" stroke="#140404" strokeWidth="3.2" />
        <line x1="60" y1="108" x2="100" y2="108" stroke="#140404" strokeWidth="2" />
        <line x1="69" y1="116" x2="91" y2="116" stroke="#140404" strokeWidth="3.2" />
        <line x1="80" y1="116" x2="80" y2="164" stroke="#140404" strokeWidth="1.8" />
        <text x="52" y="109" textAnchor="end" fill="#140404" fontSize="13" fontWeight="600">
          V<tspan dy="3" fontSize="9.5">S</tspan>
        </text>
        <text x="98" y="86" fill="#0284C7" fontSize="12" fontWeight="700">+</text>
        <text x="98" y="129" fill="#0284C7" fontSize="13" fontWeight="700">−</text>

        {/* Inductor L branch */}
        <line x1="274" y1="46" x2="274" y2="86" stroke="#140404" strokeWidth="1.8" />
        <VertInductor x={274} y={86} />
        <line x1="274" y1="118" x2="274" y2="164" stroke="#140404" strokeWidth="1.8" />
        <text x="256" y="107" textAnchor="end" fill="#140404" fontSize="13" fontWeight="600">L</text>

        {/* Electrode Pair branch */}
        <line x1="352" y1="46" x2="352" y2="91" stroke="#140404" strokeWidth="1.8" />
        <circle cx="352" cy="91" r="5" fill="#140404" />
        <circle cx="352" cy="117" r="5" fill="#140404" />
        <line x1="352" y1="117" x2="352" y2="164" stroke="#140404" strokeWidth="1.8" />
        <text x="368" y="109" fill="#140404" fontSize="13" fontWeight="600">Electrode Pair</text>

        {/* Component labels */}
        <text x="135" y="20" textAnchor="middle" fill="#140404" fontSize="13" fontWeight="600">S</text>
        <text x="212" y="28" textAnchor="middle" fill="#140404" fontSize="13" fontWeight="600">
          R<tspan dy="3" fontSize="9.5">S</tspan>
        </text>
      </svg>
    );
  }

  // Figure 4 · Q12: Periodic sawtooth voltage waveform (±10 V, T = 0.4 s)
  if (id === 'eemod-fig4') {
    return (
      <svg
        viewBox="0 0 515 215"
        className={cls}
        fill="none"
        role="img"
        aria-label="Periodic sawtooth voltage waveform oscillating between -10 V and +10 V with vertical drops at 0.2, 0.6, 1.0, and 1.4 seconds and zero crossings at 0, 0.4, 0.8, and 1.2 seconds"
      >
        {/* Dashed ±10 V bounds */}
        <line x1="60" y1="54" x2="424" y2="54" stroke="#64748B" strokeWidth="1.3" strokeDasharray="6 5" />
        <line x1="60" y1="170" x2="424" y2="170" stroke="#64748B" strokeWidth="1.3" strokeDasharray="6 5" />

        {/* Axes */}
        <line x1="68" y1="194" x2="68" y2="28" stroke="#140404" strokeWidth="1.7" />
        <polygon points="68,22 63.5,31 72.5,31" fill="#140404" />
        <line x1="56" y1="112" x2="432" y2="112" stroke="#140404" strokeWidth="1.7" />
        <polygon points="438,112 429,107.5 429,116.5" fill="#140404" />

        {/* Sawtooth waveform trace */}
        <polyline
          points="68,112 116,54 116,170 212,54 212,170 308,54 308,170 404,54 404,170"
          stroke="#0284C7"
          strokeWidth="2.2"
          strokeLinejoin="round"
          fill="none"
        />

        {/* Axis titles */}
        <text x="68" y="15" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="600">Voltage, (V)</text>
        <text x="444" y="116" fill="#140404" fontSize="12.5" fontWeight="600">Time (s)</text>

        {/* Y-axis values */}
        <text x="54" y="58" textAnchor="end" fill="#140404" fontSize="12" fontWeight="600">10</text>
        <text x="54" y="174" textAnchor="end" fill="#140404" fontSize="12" fontWeight="600">-10</text>

        {/* X-axis time ticks */}
        <text x="108" y="129" textAnchor="end" fill="#140404" fontSize="11.5" fontWeight="600">0.2</text>
        <text x="172" y="129" fill="#140404" fontSize="11.5" fontWeight="600">0.4</text>
        <text x="220" y="129" fill="#140404" fontSize="11.5" fontWeight="600">0.6</text>
        <text x="268" y="129" fill="#140404" fontSize="11.5" fontWeight="600">0.8</text>
        <text x="316" y="129" fill="#140404" fontSize="11.5" fontWeight="600">1.0</text>
        <text x="364" y="129" fill="#140404" fontSize="11.5" fontWeight="600">1.2</text>
        <text x="411" y="129" fill="#140404" fontSize="11.5" fontWeight="600">1.4</text>
      </svg>
    );
  }

  // Figure 5 · Q16: AC phasor circuit (24∠60° V, 4 Ω, j6 Ω || (8 Ω - j4 Ω))
  if (id === 'eemod-fig5') {
    return (
      <svg
        viewBox="0 0 430 190"
        className={cls}
        fill="none"
        role="img"
        aria-label="AC source 24 angle 60 degrees volts feeding 4 ohm resistor with current I_1 into parallel j6 ohm inductor and series 8 ohm resistor with -j4 ohm capacitor"
      >
        {/* Top wire with 4 ohm and 8 ohm resistors */}
        <line x1="118" y1="42" x2="156" y2="42" stroke="#140404" strokeWidth="1.8" />
        <HorizResistor x={156} y={42} />
        <line x1="192" y1="42" x2="290" y2="42" stroke="#140404" strokeWidth="1.8" />
        <HorizResistor x={290} y={42} />
        <line x1="326" y1="42" x2="380" y2="42" stroke="#140404" strokeWidth="1.8" />

        {/* Bottom wire */}
        <line x1="118" y1="162" x2="380" y2="162" stroke="#140404" strokeWidth="1.8" />

        {/* AC voltage source on left */}
        <line x1="118" y1="42" x2="118" y2="84" stroke="#140404" strokeWidth="1.8" />
        <AcVoltageSource cx={118} cy={102} />
        <line x1="118" y1="120" x2="118" y2="162" stroke="#140404" strokeWidth="1.8" />
        <text x="90" y="106" textAnchor="end" fill="#140404" fontSize="12.5" fontWeight="600">24∠(60)° V</text>

        {/* Current arrow I_1 */}
        <line x1="124" y1="42" x2="146" y2="42" stroke="#0284C7" strokeWidth="2.2" />
        <polygon points="151,42 142,37 142,47" fill="#0284C7" />
        <text x="136" y="65" textAnchor="middle" fill="#0284C7" fontSize="12.5" fontWeight="700" fontStyle="italic">
          I<tspan dy="3" fontSize="9.5" fontStyle="normal">1</tspan>
        </text>

        {/* Middle branch: j6 Ω inductor */}
        <line x1="242" y1="42" x2="242" y2="86" stroke="#140404" strokeWidth="1.8" />
        <VertInductor x={242} y={86} />
        <line x1="242" y1="118" x2="242" y2="162" stroke="#140404" strokeWidth="1.8" />
        <text x="226" y="106" textAnchor="end" fill="#140404" fontSize="12.5" fontWeight="600">j6 Ω</text>

        {/* Right branch: -j4 Ω capacitor */}
        <line x1="380" y1="42" x2="380" y2="98" stroke="#140404" strokeWidth="1.8" />
        <VertCapacitor x={380} y={98} />
        <line x1="380" y1="106" x2="380" y2="162" stroke="#140404" strokeWidth="1.8" />
        <text x="358" y="106" textAnchor="end" fill="#140404" fontSize="12.5" fontWeight="600">-j4 Ω</text>

        {/* Resistor labels */}
        <text x="174" y="66" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="600">4 Ω</text>
        <text x="308" y="66" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="600">8 Ω</text>
      </svg>
    );
  }

  // Figure 6 · Q18: Parallel RLC circuit (100 V 50 Hz, 100 µF, 10 mH, 100 Ω)
  if (id === 'eemod-fig6') {
    return (
      <svg
        viewBox="0 0 460 185"
        className={cls}
        fill="none"
        role="img"
        aria-label="100 V 50 Hz AC source connected in parallel with a 100 microfarad capacitor, a 10 millihenry inductor, and a 100 ohm resistor"
      >
        {/* Top and bottom rails */}
        <line x1="94" y1="34" x2="388" y2="34" stroke="#140404" strokeWidth="1.8" />
        <line x1="94" y1="156" x2="388" y2="156" stroke="#140404" strokeWidth="1.8" />

        {/* AC source */}
        <line x1="94" y1="34" x2="94" y2="77" stroke="#140404" strokeWidth="1.8" />
        <AcVoltageSource cx={94} cy={95} />
        <line x1="94" y1="113" x2="94" y2="156" stroke="#140404" strokeWidth="1.8" />
        <text x="66" y="91" textAnchor="end" fill="#140404" fontSize="12" fontWeight="600">100 V</text>
        <text x="66" y="108" textAnchor="end" fill="#140404" fontSize="12" fontWeight="600">50 Hz</text>

        {/* 100 uF capacitor */}
        <line x1="192" y1="34" x2="192" y2="91" stroke="#140404" strokeWidth="1.8" />
        <VertCapacitor x={192} y={91} />
        <line x1="192" y1="99" x2="192" y2="156" stroke="#140404" strokeWidth="1.8" />
        <text x="171" y="100" textAnchor="end" fill="#140404" fontSize="12.5" fontWeight="600">100 µF</text>

        {/* 10 mH inductor */}
        <line x1="290" y1="34" x2="290" y2="79" stroke="#140404" strokeWidth="1.8" />
        <VertInductor x={290} y={79} />
        <line x1="290" y1="111" x2="290" y2="156" stroke="#140404" strokeWidth="1.8" />
        <text x="309" y="100" fill="#140404" fontSize="12.5" fontWeight="600">10 mH</text>

        {/* 100 Ω resistor */}
        <line x1="388" y1="34" x2="388" y2="79" stroke="#140404" strokeWidth="1.8" />
        <VertResistor x={388} y={79} />
        <line x1="388" y1="111" x2="388" y2="156" stroke="#140404" strokeWidth="1.8" />
        <text x="403" y="100" fill="#140404" fontSize="12.5" fontWeight="600">100 Ω</text>
      </svg>
    );
  }

  // Figure 7 · Q24: AC source V with current I feeding (8 Ω + j6 Ω) || (-j6 Ω)
  if (id === 'eemod-fig7') {
    return (
      <svg
        viewBox="0 0 420 212"
        className={cls}
        fill="none"
        role="img"
        aria-label="AC voltage source V supplying total current I to a parallel combination of an 8 ohm resistor in series with a j6 ohm inductor and a -j6 ohm capacitor"
      >
        {/* Top and bottom rails */}
        <line x1="82" y1="32" x2="334" y2="32" stroke="#140404" strokeWidth="1.8" />
        <line x1="82" y1="190" x2="334" y2="190" stroke="#140404" strokeWidth="1.8" />

        {/* AC source V */}
        <line x1="82" y1="32" x2="82" y2="94" stroke="#140404" strokeWidth="1.8" />
        <AcVoltageSource cx={82} cy={112} />
        <line x1="82" y1="130" x2="82" y2="190" stroke="#140404" strokeWidth="1.8" />
        <text x="54" y="117" textAnchor="end" fill="#140404" fontSize="13.5" fontWeight="600">V</text>

        {/* Total current arrow I */}
        <line x1="116" y1="45" x2="162" y2="45" stroke="#0284C7" strokeWidth="1.9" />
        <polygon points="168,45 159,40.5 159,49.5" fill="#0284C7" />
        <text x="142" y="64" textAnchor="middle" fill="#0284C7" fontSize="13" fontWeight="700">I</text>

        {/* Middle branch: 8 Ω resistor in series with j6 Ω inductor */}
        <line x1="208" y1="32" x2="208" y2="58" stroke="#140404" strokeWidth="1.8" />
        <VertResistor x={208} y={58} />
        <line x1="208" y1="90" x2="208" y2="122" stroke="#140404" strokeWidth="1.8" />
        <VertInductor x={208} y={122} />
        <line x1="208" y1="154" x2="208" y2="190" stroke="#140404" strokeWidth="1.8" />
        <text x="224" y="79" fill="#140404" fontSize="12.5" fontWeight="600">8 Ω</text>
        <text x="228" y="143" fill="#140404" fontSize="12.5" fontWeight="600">j6 Ω</text>

        {/* Right branch: -j6 Ω capacitor */}
        <line x1="334" y1="32" x2="334" y2="108" stroke="#140404" strokeWidth="1.8" />
        <VertCapacitor x={334} y={108} />
        <line x1="334" y1="116" x2="334" y2="190" stroke="#140404" strokeWidth="1.8" />
        <text x="355" y="117" fill="#140404" fontSize="12.5" fontWeight="600">-j6 Ω</text>
      </svg>
    );
  }

  // Figure 8 · Q31: Alternating rectangular current pulse waveform (±4 A, 50% duty, T = 8 s)
  if (id === 'eemod-fig8') {
    return (
      <svg
        viewBox="0 0 515 215"
        className={cls}
        fill="none"
        role="img"
        aria-label="Alternating rectangular current waveform with period 8 seconds: +4 A from 0 to 2 s, 0 A from 2 to 4 s, -4 A from 4 to 6 s, 0 A from 6 to 8 s, repeating up to 14 s"
      >
        {/* Dashed guide line for -4 A */}
        <line x1="68" y1="168" x2="164" y2="168" stroke="#64748B" strokeWidth="1.4" strokeDasharray="6 5" />

        {/* Axes */}
        <line x1="68" y1="194" x2="68" y2="28" stroke="#140404" strokeWidth="1.7" />
        <polygon points="68,22 63.5,31 72.5,31" fill="#140404" />
        <line x1="56" y1="112" x2="432" y2="112" stroke="#140404" strokeWidth="1.7" />
        <polygon points="438,112 429,107.5 429,116.5" fill="#140404" />

        {/* Rectangular current pulse waveform */}
        <polyline
          points="68,112 68,56 116,56 116,112 164,112 164,168 212,168 212,112 260,112 260,56 308,56 308,112 356,112 356,168 404,168 404,112"
          stroke="#0284C7"
          strokeWidth="2.2"
          strokeLinejoin="miter"
          fill="none"
        />

        {/* Axis labels */}
        <text x="68" y="15" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="600">Current, (A)</text>
        <text x="444" y="116" fill="#140404" fontSize="12.5" fontWeight="600">Time (s)</text>

        {/* Y-axis ticks */}
        <text x="56" y="60" textAnchor="end" fill="#140404" fontSize="12" fontWeight="600">4</text>
        <text x="56" y="172" textAnchor="end" fill="#140404" fontSize="12" fontWeight="600">-4</text>

        {/* X-axis ticks */}
        <text x="76" y="129" fill="#140404" fontSize="11.5" fontWeight="600">0</text>
        <text x="116" y="129" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="600">2</text>
        <text x="164" y="102" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="600">4</text>
        <text x="212" y="102" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="600">6</text>
        <text x="260" y="129" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="600">8</text>
        <text x="308" y="129" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="600">10</text>
        <text x="356" y="102" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="600">12</text>
        <text x="404" y="102" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="600">14</text>
      </svg>
    );
  }

  return null;
}
