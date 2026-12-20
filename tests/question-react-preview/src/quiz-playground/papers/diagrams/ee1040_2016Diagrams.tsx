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
      d={`M${x} ${y} c0 -11 11 -11 11 0 c0 5 -4 5 -4 0 c0 -11 11 -11 11 0 c0 5 -4 5 -4 0 c0 -11 11 -11 11 0 c0 5 -4 5 -4 0 c0 -11 11 -11 11 0`}
      stroke="#140404"
      strokeWidth="1.8"
      fill="none"
    />
  );
}

function VertInductor({ x, y }: { x: number; y: number }) {
  return (
    <path
      d={`M${x} ${y} c11 0 11 10 0 10 c-4 0 -4 -3.5 0 -3.5 c11 0 11 10 0 10 c-4 0 -4 -3.5 0 -3.5 c11 0 11 10 0 10 c-4 0 -4 -3.5 0 -3.5 c11 0 11 10 0 10`}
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
        d={`M${cx - 9} ${cy} c2.2 -7 6.8 -7 9 0 c2.2 7 6.8 7 9 0`}
        stroke="#140404"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  );
}

export function Ee1040_2016Diagram({ id, size = 'question' }: DiagramComponentProps) {
  const cls = `${heightClass(size)} block mx-auto select-none`;

  switch (id) {
    case 'ee16-q3-rl':
      return (
        <svg viewBox="0 0 600 185" className={cls} role="img" aria-label="Series RL and parallel RL circuits">
          <rect x="6" y="6" width="588" height="173" rx="14" fill="#FFFFFF" stroke="#E2E8F0" />
          <defs>
            <marker id="ee16-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#140404" />
            </marker>
          </defs>

          {/* Left: Series RL */}
          <text x="150" y="28" textAnchor="middle" fontSize="13" fontWeight="700" fill="#475569">
            Series RL Circuit
          </text>
          <line x1="34" y1="86" x2="90" y2="86" stroke="#140404" strokeWidth="1.9" />
          <polygon points="62,81 72,86 62,91" fill="#140404" />
          <text x="64" y="112" textAnchor="middle" fontSize="13" fontWeight="700" fill="#140404">I</text>

          <rect x="90" y="77" width="44" height="18" fill="#FEF3C7" stroke="#140404" strokeWidth="1.8" />
          <text x="112" y="64" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0F172A">
            V<tspan dy="3" fontSize="10">R</tspan>
          </text>
          <text x="112" y="114" textAnchor="middle" fontSize="13" fontWeight="700" fill="#140404">R</text>

          <line x1="134" y1="86" x2="178" y2="86" stroke="#140404" strokeWidth="1.9" />
          <HorizInductor x={178} y={86} />
          <line x1="210" y1="86" x2="262" y2="86" stroke="#140404" strokeWidth="1.9" />
          <text x="194" y="64" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0F172A">
            V<tspan dy="3" fontSize="10">L</tspan>
          </text>
          <text x="194" y="114" textAnchor="middle" fontSize="13" fontWeight="700" fill="#140404">L</text>

          {/* Total voltage V arrow */}
          <line x1="215" y1="142" x2="90" y2="142" stroke="#140404" strokeWidth="1.7" markerEnd="url(#ee16-arr)" />
          <text x="152" y="160" textAnchor="middle" fontSize="13" fontWeight="700" fill="#140404">V</text>

          {/* Divider */}
          <line x1="298" y1="22" x2="298" y2="164" stroke="#E2E8F0" strokeWidth="1.5" strokeDasharray="5 4" />

          {/* Right: Parallel RL */}
          <text x="450" y="28" textAnchor="middle" fontSize="13" fontWeight="700" fill="#475569">
            Parallel RL Circuit
          </text>
          <line x1="326" y1="96" x2="380" y2="96" stroke="#140404" strokeWidth="1.9" />
          <polygon points="350,91 360,96 350,101" fill="#140404" />
          <text x="354" y="122" textAnchor="middle" fontSize="13" fontWeight="700" fill="#140404">I</text>

          {/* Parallel box */}
          <line x1="380" y1="62" x2="380" y2="130" stroke="#140404" strokeWidth="1.9" />
          <line x1="518" y1="62" x2="518" y2="130" stroke="#140404" strokeWidth="1.9" />
          <line x1="518" y1="96" x2="568" y2="96" stroke="#140404" strokeWidth="1.9" />

          {/* Top branch R */}
          <line x1="380" y1="62" x2="430" y2="62" stroke="#140404" strokeWidth="1.9" />
          <polygon points="402,57 412,62 402,67" fill="#140404" />
          <text x="406" y="48" textAnchor="middle" fontSize="13" fontWeight="700" fill="#140404">
            i<tspan dy="3" fontSize="10">R</tspan>
          </text>
          <rect x="430" y="53" width="44" height="18" fill="#FEF3C7" stroke="#140404" strokeWidth="1.8" />
          <line x1="474" y1="62" x2="518" y2="62" stroke="#140404" strokeWidth="1.9" />
          <text x="452" y="90" textAnchor="middle" fontSize="13" fontWeight="700" fill="#140404">R</text>

          {/* Bottom branch L */}
          <line x1="380" y1="130" x2="436" y2="130" stroke="#140404" strokeWidth="1.9" />
          <polygon points="402,125 412,130 402,135" fill="#140404" />
          <text x="406" y="156" textAnchor="middle" fontSize="13" fontWeight="700" fill="#140404">
            i<tspan dy="3" fontSize="10">L</tspan>
          </text>
          <HorizInductor x={436} y={130} />
          <line x1="468" y1="130" x2="518" y2="130" stroke="#140404" strokeWidth="1.9" />
          <text x="452" y="156" textAnchor="middle" fontSize="13" fontWeight="700" fill="#140404">L</text>
        </svg>
      );

    case 'ee16-q5-rc':
      return (
        <svg viewBox="0 0 420 225" className={cls} role="img" aria-label="Series RC transient circuit">
          <rect x="6" y="6" width="408" height="213" rx="14" fill="#FFFFFF" stroke="#E2E8F0" />
          <defs>
            <marker id="ee16-rc-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#140404" />
            </marker>
          </defs>

          {/* Outer loop */}
          <line x1="110" y1="54" x2="110" y2="106" stroke="#140404" strokeWidth="1.9" />
          <line x1="110" y1="142" x2="110" y2="192" stroke="#140404" strokeWidth="1.9" />
          <line x1="110" y1="54" x2="210" y2="54" stroke="#140404" strokeWidth="1.9" />
          <HorizCapacitor x={210} y={54} />
          <line x1="218" y1="54" x2="322" y2="54" stroke="#140404" strokeWidth="1.9" />
          <line x1="322" y1="54" x2="322" y2="108" stroke="#140404" strokeWidth="1.9" />
          <VertResistor x={322} y={108} />
          <line x1="322" y1="140" x2="322" y2="192" stroke="#140404" strokeWidth="1.9" />
          <line x1="110" y1="192" x2="322" y2="192" stroke="#140404" strokeWidth="1.9" />

          {/* DC Source */}
          <circle cx="110" cy="124" r="18" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.8" />
          <text x="110" y="121" textAnchor="middle" fontSize="14" fontWeight="700" fill="#140404">+</text>
          <text x="110" y="135" textAnchor="middle" fontSize="15" fontWeight="700" fill="#140404">−</text>

          {/* e(t) arrow */}
          <line x1="74" y1="172" x2="74" y2="82" stroke="#140404" strokeWidth="1.7" markerEnd="url(#ee16-rc-arr)" />
          <text x="48" y="132" textAnchor="middle" fontSize="13" fontWeight="700" fill="#140404">e(t)</text>

          {/* Capacitor C & V_C */}
          <text x="214" y="34" textAnchor="middle" fontSize="13" fontWeight="700" fill="#140404">C</text>
          <line x1="240" y1="78" x2="190" y2="78" stroke="#140404" strokeWidth="1.6" markerEnd="url(#ee16-rc-arr)" />
          <text x="214" y="96" textAnchor="middle" fontSize="13" fontWeight="700" fill="#140404">
            V<tspan dy="3" fontSize="10">C</tspan>
          </text>

          {/* Current i(t) */}
          <polygon points="266,49 276,54 266,59" fill="#140404" />
          <text x="272" y="36" textAnchor="middle" fontSize="13" fontWeight="700" fill="#140404">i(t)</text>

          {/* Resistor R & V_R */}
          <text x="346" y="128" textAnchor="start" fontSize="13" fontWeight="700" fill="#140404">R</text>
          <line x1="298" y1="158" x2="298" y2="96" stroke="#140404" strokeWidth="1.6" markerEnd="url(#ee16-rc-arr)" />
          <text x="280" y="130" textAnchor="middle" fontSize="13" fontWeight="700" fill="#140404">
            V<tspan dy="3" fontSize="10">R</tspan>
          </text>
        </svg>
      );

    case 'ee16-q12-parallel':
      return (
        <svg viewBox="0 0 430 205" className={cls} role="img" aria-label="Parallel impedances Z1 and Z2 across voltage V">
          <rect x="6" y="6" width="418" height="193" rx="14" fill="#FFFFFF" stroke="#E2E8F0" />
          <defs>
            <marker id="ee16-p12-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#140404" />
            </marker>
          </defs>

          {/* Voltage arrow */}
          <line x1="330" y1="30" x2="100" y2="30" stroke="#140404" strokeWidth="1.7" markerEnd="url(#ee16-p12-arr)" />
          <text x="215" y="52" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0F172A">
            V = 48.68 + j17.36 V
          </text>

          {/* Parallel network */}
          <line x1="56" y1="118" x2="120" y2="118" stroke="#140404" strokeWidth="1.9" />
          <line x1="120" y1="84" x2="120" y2="152" stroke="#140404" strokeWidth="1.9" />
          <line x1="310" y1="84" x2="310" y2="152" stroke="#140404" strokeWidth="1.9" />
          <line x1="310" y1="118" x2="374" y2="118" stroke="#140404" strokeWidth="1.9" />

          {/* Z1 branch */}
          <line x1="120" y1="84" x2="185" y2="84" stroke="#140404" strokeWidth="1.9" />
          <rect x="185" y="74" width="60" height="20" fill="#DBEAFE" stroke="#140404" strokeWidth="1.8" />
          <line x1="245" y1="84" x2="310" y2="84" stroke="#140404" strokeWidth="1.9" />
          <text x="215" y="114" textAnchor="middle" fontSize="13" fontWeight="700" fill="#140404">
            Z<tspan dy="3" fontSize="10">1</tspan><tspan dy="-3"> = 15 + j20 Ω</tspan>
          </text>

          {/* Z2 branch */}
          <line x1="120" y1="152" x2="185" y2="152" stroke="#140404" strokeWidth="1.9" />
          <rect x="185" y="142" width="60" height="20" fill="#DBEAFE" stroke="#140404" strokeWidth="1.8" />
          <line x1="245" y1="152" x2="310" y2="152" stroke="#140404" strokeWidth="1.9" />
          <text x="215" y="184" textAnchor="middle" fontSize="13" fontWeight="700" fill="#140404">
            Z<tspan dy="3" fontSize="10">2</tspan><tspan dy="-3"> = 17.32 + j10 Ω</tspan>
          </text>
        </svg>
      );

    case 'ee16-q13-bridge':
      return (
        <svg viewBox="0 0 430 265" className={cls} role="img" aria-label="AC impedance bridge Z1 Z2 Z3 Z4 with null detector D">
          <rect x="6" y="6" width="418" height="253" rx="14" fill="#FFFFFF" stroke="#E2E8F0" />

          {/* Diamond nodes: Top (215, 36), Left (125, 114), Right (305, 114), Bottom (215, 192) */}
          <line x1="215" y1="36" x2="125" y2="114" stroke="#140404" strokeWidth="1.9" />
          <line x1="215" y1="36" x2="305" y2="114" stroke="#140404" strokeWidth="1.9" />
          <line x1="125" y1="114" x2="215" y2="192" stroke="#140404" strokeWidth="1.9" />
          <line x1="305" y1="114" x2="215" y2="192" stroke="#140404" strokeWidth="1.9" />

          {/* Impedance boxes along edges */}
          <g transform="translate(170,75) rotate(-40.9)">
            <rect x="-22" y="-8" width="44" height="16" fill="#FEF3C7" stroke="#140404" strokeWidth="1.7" />
          </g>
          <g transform="translate(260,75) rotate(40.9)">
            <rect x="-22" y="-8" width="44" height="16" fill="#FEF3C7" stroke="#140404" strokeWidth="1.7" />
          </g>
          <g transform="translate(170,153) rotate(40.9)">
            <rect x="-22" y="-8" width="44" height="16" fill="#FEF3C7" stroke="#140404" strokeWidth="1.7" />
          </g>
          <g transform="translate(260,153) rotate(-40.9)">
            <rect x="-22" y="-8" width="44" height="16" fill="#FEF3C7" stroke="#140404" strokeWidth="1.7" />
          </g>

          {/* Labels */}
          <text x="148" y="64" textAnchor="end" fontSize="13" fontWeight="700" fill="#140404">
            Z<tspan dy="3" fontSize="10">1</tspan>
          </text>
          <text x="282" y="64" textAnchor="start" fontSize="13" fontWeight="700" fill="#140404">
            Z<tspan dy="3" fontSize="10">3</tspan>
          </text>
          <text x="148" y="172" textAnchor="end" fontSize="13" fontWeight="700" fill="#140404">
            Z<tspan dy="3" fontSize="10">2</tspan>
          </text>
          <text x="282" y="172" textAnchor="start" fontSize="13" fontWeight="700" fill="#140404">
            Z<tspan dy="3" fontSize="10">4</tspan>
          </text>

          {/* Center detector D */}
          <line x1="215" y1="36" x2="215" y2="96" stroke="#140404" strokeWidth="1.8" />
          <line x1="215" y1="132" x2="215" y2="192" stroke="#140404" strokeWidth="1.8" />
          <circle cx="215" cy="114" r="18" fill="#F1F5F9" stroke="#140404" strokeWidth="1.8" />
          <text x="215" y="119" textAnchor="middle" fontSize="14" fontWeight="700" fill="#140404">D</text>

          {/* External AC supply */}
          <polyline points="125,114 64,114 64,232 197,232" fill="none" stroke="#140404" strokeWidth="1.9" />
          <polyline points="305,114 366,114 366,232 233,232" fill="none" stroke="#140404" strokeWidth="1.9" />
          <AcVoltageSource cx={215} cy={232} r={16} />
        </svg>
      );

    case 'ee16-q14-parallel3':
      return (
        <svg viewBox="0 0 520 265" className={cls} role="img" aria-label="Three parallel branches across 48 angle 10 degrees V">
          <rect x="6" y="6" width="508" height="253" rx="14" fill="#FFFFFF" stroke="#E2E8F0" />

          {/* Branch numbers */}
          <circle cx="220" cy="28" r="11" fill="#F1F5F9" stroke="#475569" strokeWidth="1.4" />
          <text x="220" y="32" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">1</text>
          <circle cx="330" cy="28" r="11" fill="#F1F5F9" stroke="#475569" strokeWidth="1.4" />
          <text x="330" y="32" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">2</text>
          <circle cx="440" cy="28" r="11" fill="#F1F5F9" stroke="#475569" strokeWidth="1.4" />
          <text x="440" y="32" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">3</text>

          {/* Top & bottom rails */}
          <line x1="115" y1="54" x2="440" y2="54" stroke="#140404" strokeWidth="1.9" />
          <line x1="115" y1="234" x2="440" y2="234" stroke="#140404" strokeWidth="1.9" />

          {/* Source */}
          <line x1="115" y1="54" x2="115" y2="126" stroke="#140404" strokeWidth="1.9" />
          <AcVoltageSource cx={115} cy={144} r={18} />
          <line x1="115" y1="162" x2="115" y2="234" stroke="#140404" strokeWidth="1.9" />
          <text x="58" y="148" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">
            48∠10° V
          </text>

          {/* Total current I */}
          <polygon points="164,49 174,54 164,59" fill="#140404" />
          <text x="168" y="44" textAnchor="middle" fontSize="12" fontWeight="700" fill="#140404">I</text>

          {/* Branch 1: R=8, C=4 */}
          <line x1="220" y1="54" x2="220" y2="96" stroke="#140404" strokeWidth="1.8" />
          <polygon points="215,74 220,84 225,74" fill="#140404" />
          <text x="204" y="82" textAnchor="end" fontSize="12" fontWeight="700" fill="#140404">
            I<tspan dy="3" fontSize="9">1</tspan>
          </text>
          <VertResistor x={220} y={96} />
          <text x="204" y="116" textAnchor="end" fontSize="12" fontWeight="700" fill="#140404">8 Ω</text>
          <line x1="220" y1="128" x2="220" y2="178" stroke="#140404" strokeWidth="1.8" />
          <VertCapacitor x={220} y={178} />
          <text x="200" y="188" textAnchor="end" fontSize="12" fontWeight="700" fill="#140404">4 Ω</text>
          <line x1="220" y1="186" x2="220" y2="234" stroke="#140404" strokeWidth="1.8" />

          {/* Branch 2: L=10, C=5 */}
          <line x1="330" y1="54" x2="330" y2="92" stroke="#140404" strokeWidth="1.8" />
          <polygon points="325,74 330,84 335,74" fill="#140404" />
          <text x="314" y="82" textAnchor="end" fontSize="12" fontWeight="700" fill="#140404">
            I<tspan dy="3" fontSize="9">2</tspan>
          </text>
          <VertInductor x={330} y={92} />
          <text x="314" y="116" textAnchor="end" fontSize="12" fontWeight="700" fill="#140404">10 Ω</text>
          <line x1="330" y1="122" x2="330" y2="178" stroke="#140404" strokeWidth="1.8" />
          <VertCapacitor x={330} y={178} />
          <text x="310" y="188" textAnchor="end" fontSize="12" fontWeight="700" fill="#140404">5 Ω</text>
          <line x1="330" y1="186" x2="330" y2="234" stroke="#140404" strokeWidth="1.8" />

          {/* Branch 3: L=8, R=6 */}
          <line x1="440" y1="54" x2="440" y2="92" stroke="#140404" strokeWidth="1.8" />
          <polygon points="435,74 440,84 445,74" fill="#140404" />
          <text x="424" y="82" textAnchor="end" fontSize="12" fontWeight="700" fill="#140404">
            I<tspan dy="3" fontSize="9">3</tspan>
          </text>
          <VertInductor x={440} y={92} />
          <text x="424" y="116" textAnchor="end" fontSize="12" fontWeight="700" fill="#140404">8 Ω</text>
          <line x1="440" y1="122" x2="440" y2="164" stroke="#140404" strokeWidth="1.8" />
          <VertResistor x={440} y={164} />
          <text x="424" y="186" textAnchor="end" fontSize="12" fontWeight="700" fill="#140404">6 Ω</text>
          <line x1="440" y1="196" x2="440" y2="234" stroke="#140404" strokeWidth="1.8" />
        </svg>
      );

    case 'ee16-q15-wattmeter':
      return (
        <svg viewBox="0 0 460 195" className={cls} role="img" aria-label="Wattmeter connected across a load L">
          <rect x="6" y="6" width="448" height="183" rx="14" fill="#FFFFFF" stroke="#E2E8F0" />

          {/* Top line with current coil (r_c + inductor) */}
          <line x1="46" y1="48" x2="178" y2="48" stroke="#140404" strokeWidth="1.9" />
          <HorizResistor x={178} y={48} />
          <text x="196" y="74" textAnchor="middle" fontSize="13" fontWeight="700" fill="#140404">
            r<tspan dy="3" fontSize="10">c</tspan>
          </text>
          <line x1="214" y1="48" x2="274" y2="48" stroke="#140404" strokeWidth="1.9" />
          <HorizInductor x={274} y={48} />
          <line x1="306" y1="48" x2="366" y2="48" stroke="#140404" strokeWidth="1.9" />

          {/* Voltage/pressure coil branch on supply side */}
          <circle cx="122" cy="48" r="3" fill="#140404" />
          <polyline points="122,48 122,102 178,102" fill="none" stroke="#140404" strokeWidth="1.8" />
          <HorizResistor x={178} y={102} />
          <text x="196" y="128" textAnchor="middle" fontSize="13" fontWeight="700" fill="#140404">
            R<tspan dy="3" fontSize="10">L</tspan>
          </text>
          <polyline points="214,102 288,102 288,118" fill="none" stroke="#140404" strokeWidth="1.8" />
          <VertInductor x={288} y={118} />
          <line x1="288" y1="148" x2="288" y2="164" stroke="#140404" strokeWidth="1.8" />
          <circle cx="288" cy="164" r="3" fill="#140404" />

          {/* Load L */}
          <line x1="366" y1="48" x2="366" y2="86" stroke="#140404" strokeWidth="1.9" />
          <rect x="357" y="86" width="18" height="46" fill="#E2E8F0" stroke="#140404" strokeWidth="1.8" />
          <text x="386" y="114" textAnchor="start" fontSize="13" fontWeight="700" fill="#140404">L</text>
          <line x1="366" y1="132" x2="366" y2="164" stroke="#140404" strokeWidth="1.9" />

          {/* Bottom return line */}
          <line x1="46" y1="164" x2="366" y2="164" stroke="#140404" strokeWidth="1.9" />
        </svg>
      );

    default:
      return null;
  }
}
