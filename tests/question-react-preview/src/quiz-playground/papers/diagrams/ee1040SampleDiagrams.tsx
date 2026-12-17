import type { DiagramComponentProps } from '../../types';

function heightClass(size: DiagramComponentProps['size']) {
  if (size === 'large') return 'max-h-[72vh] w-auto max-w-full';
  if (size === 'compact') return 'max-h-[230px] w-auto max-w-full';
  if (size === 'option') return 'max-h-[110px] w-auto max-w-full';
  return 'max-h-[340px] w-auto max-w-full';
}

function HorizInductor({ x, y }: { x: number; y: number }) {
  return (
    <path
      d={`M${x} ${y} c0 -12 12 -12 12 0 c0 6 -4 6 -4 0 c0 -12 12 -12 12 0 c0 6 -4 6 -4 0 c0 -12 12 -12 12 0 c0 6 -4 6 -4 0 c0 -12 12 -12 12 0`}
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
      strokeWidth="1.7"
      strokeLinejoin="round"
      fill="none"
    />
  );
}

export function Ee1040SampleDiagram({ id, size = 'question' }: DiagramComponentProps) {
  const cls = `mx-auto ${heightClass(size)}`;

  if (id === 'ee23s-fig1') {
    return (
      <svg viewBox="0 0 400 200" className={cls} fill="none" role="img" aria-label="Inductor ladder network across nodes A and B">
        <line x1="48" y1="36" x2="88" y2="36" stroke="#140404" strokeWidth="1.8" />
        <HorizInductor x={88} y={36} />
        <line x1="124" y1="36" x2="344" y2="36" stroke="#140404" strokeWidth="1.8" />
        <line x1="48" y1="176" x2="344" y2="176" stroke="#140404" strokeWidth="1.8" />

        {/* Branch 1: two inductors in series */}
        <line x1="184" y1="36" x2="184" y2="56" stroke="#140404" strokeWidth="1.8" />
        <VertInductor x={184} y={56} />
        <line x1="184" y1="88" x2="184" y2="112" stroke="#140404" strokeWidth="1.8" />
        <VertInductor x={184} y={112} />
        <line x1="184" y1="144" x2="184" y2="176" stroke="#140404" strokeWidth="1.8" />

        {/* Branch 2: single inductor */}
        <line x1="264" y1="36" x2="264" y2="86" stroke="#140404" strokeWidth="1.8" />
        <VertInductor x={264} y={86} />
        <line x1="264" y1="118" x2="264" y2="176" stroke="#140404" strokeWidth="1.8" />

        {/* Branch 3: single inductor */}
        <line x1="344" y1="36" x2="344" y2="86" stroke="#140404" strokeWidth="1.8" />
        <VertInductor x={344} y={86} />
        <line x1="344" y1="118" x2="344" y2="176" stroke="#140404" strokeWidth="1.8" />

        <circle cx="48" cy="36" r="3.5" fill="#0284C7" />
        <circle cx="48" cy="176" r="3.5" fill="#0284C7" />
        <text x="28" y="40" fill="#140404" fontSize="13" fontWeight="700">A</text>
        <text x="28" y="180" fill="#140404" fontSize="13" fontWeight="700">B</text>
        <text x="106" y="18" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="600">L</text>
        <text x="206" y="76" fill="#140404" fontSize="12" fontWeight="600">L</text>
        <text x="206" y="132" fill="#140404" fontSize="12" fontWeight="600">L</text>
        <text x="286" y="106" fill="#140404" fontSize="12" fontWeight="600">L</text>
        <text x="366" y="106" fill="#140404" fontSize="12" fontWeight="600">L</text>
      </svg>
    );
  }

  if (id === 'ee23s-fig2') {
    return (
      <svg viewBox="0 0 380 185" className={cls} fill="none" role="img" aria-label="10 V source with 10 ohm series resistor, 5 ohm shunt resistor, and 1 A current source">
        <line x1="78" y1="40" x2="124" y2="40" stroke="#140404" strokeWidth="1.8" />
        <HorizResistor x={124} y={40} />
        <line x1="160" y1="40" x2="330" y2="40" stroke="#140404" strokeWidth="1.8" />
        <line x1="78" y1="154" x2="330" y2="154" stroke="#140404" strokeWidth="1.8" />

        {/* 10 V Voltage Source */}
        <line x1="78" y1="40" x2="78" y2="78" stroke="#140404" strokeWidth="1.8" />
        <circle cx="78" cy="96" r="18" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.8" />
        <text x="78" y="92" textAnchor="middle" fill="#140404" fontSize="13" fontWeight="700">+</text>
        <text x="78" y="108" textAnchor="middle" fill="#140404" fontSize="14" fontWeight="700">−</text>
        <line x1="78" y1="114" x2="78" y2="154" stroke="#140404" strokeWidth="1.8" />
        <text x="24" y="101" fill="#140404" fontSize="12.5" fontWeight="600">10 V</text>

        {/* 5 ohm Resistor */}
        <line x1="196" y1="40" x2="196" y2="80" stroke="#140404" strokeWidth="1.8" />
        <VertResistor x={196} y={80} />
        <line x1="196" y1="112" x2="196" y2="154" stroke="#140404" strokeWidth="1.8" />
        <text x="212" y="101" fill="#140404" fontSize="12.5" fontWeight="600">5 Ω</text>

        {/* 1 A Current Source */}
        <line x1="274" y1="40" x2="274" y2="78" stroke="#140404" strokeWidth="1.8" />
        <circle cx="274" cy="96" r="18" fill="#EAFAEE" stroke="#15B441" strokeWidth="1.8" />
        <line x1="274" y1="107" x2="274" y2="85" stroke="#140404" strokeWidth="1.8" />
        <path d="M269 91 L274 84 L279 91" stroke="#140404" strokeWidth="1.8" fill="none" />
        <line x1="274" y1="114" x2="274" y2="154" stroke="#140404" strokeWidth="1.8" />
        <text x="300" y="101" fill="#140404" fontSize="12.5" fontWeight="600">1 A</text>

        <text x="142" y="24" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="600">10 Ω</text>
        <circle cx="330" cy="40" r="3.5" fill="#0284C7" />
        <circle cx="330" cy="154" r="3.5" fill="#0284C7" />
        <text x="342" y="45" fill="#140404" fontSize="13.5" fontWeight="700">A</text>
        <text x="342" y="159" fill="#140404" fontSize="13.5" fontWeight="700">B</text>
      </svg>
    );
  }

  if (id === 'ee23s-fig3') {
    return (
      <svg viewBox="0 0 540 310" className={cls} fill="none" role="img" aria-label="Four DC resistor topologies Cases (a), (b), (c), and (d)">
        {/* Case (a): 4 resistors in series */}
        <g transform="translate(14, 16)">
          <rect x="0" y="0" width="112" height="278" rx="12" fill="#FAFAFA" stroke="rgba(0,0,0,0.08)" />
          <line x1="34" y1="36" x2="80" y2="36" stroke="#140404" strokeWidth="1.6" />
          <line x1="34" y1="242" x2="80" y2="242" stroke="#140404" strokeWidth="1.6" />
          <line x1="34" y1="36" x2="34" y2="122" stroke="#140404" strokeWidth="1.6" />
          <circle cx="34" cy="138" r="14" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.6" />
          <text x="34" y="135" textAnchor="middle" fill="#140404" fontSize="10" fontWeight="700">+</text>
          <text x="34" y="147" textAnchor="middle" fill="#140404" fontSize="11" fontWeight="700">−</text>
          <text x="12" y="142" fill="#140404" fontSize="11" fontWeight="600">E</text>
          <line x1="34" y1="152" x2="34" y2="242" stroke="#140404" strokeWidth="1.6" />

          <line x1="80" y1="36" x2="80" y2="52" stroke="#140404" strokeWidth="1.6" />
          {[52, 98, 144, 190].map((y, idx) => (
            <g key={idx}>
              <VertResistor x={80} y={y} />
              <text x="93" y={y + 20} fill="#140404" fontSize="10.5" fontWeight="600">R</text>
              <line x1="80" y1={y + 32} x2="80" y2={y + 46} stroke="#140404" strokeWidth="1.6" />
            </g>
          ))}
          <line x1="80" y1="222" x2="80" y2="242" stroke="#140404" strokeWidth="1.6" />
          {/* Current arrow I1 */}
          <line x1="44" y1="24" x2="72" y2="24" stroke="#0284C7" strokeWidth="1.5" />
          <path d="M67 20 L73 24 L67 28" stroke="#0284C7" strokeWidth="1.5" fill="none" />
          <text x="56" y="49" textAnchor="middle" fill="#0284C7" fontSize="11" fontWeight="700">I₁</text>
          <text x="56" y="266" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="700">Case (a)</text>
        </g>

        {/* Case (b): 4 resistors in parallel */}
        <g transform="translate(142, 16)">
          <rect x="0" y="0" width="212" height="128" rx="12" fill="#FAFAFA" stroke="rgba(0,0,0,0.08)" />
          <line x1="34" y1="30" x2="192" y2="30" stroke="#140404" strokeWidth="1.6" />
          <line x1="34" y1="98" x2="192" y2="98" stroke="#140404" strokeWidth="1.6" />
          <line x1="34" y1="30" x2="34" y2="50" stroke="#140404" strokeWidth="1.6" />
          <circle cx="34" cy="64" r="13" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.6" />
          <text x="34" y="61" textAnchor="middle" fill="#140404" fontSize="10" fontWeight="700">+</text>
          <text x="34" y="72" textAnchor="middle" fill="#140404" fontSize="11" fontWeight="700">−</text>
          <text x="12" y="68" fill="#140404" fontSize="11" fontWeight="600">E</text>
          <line x1="34" y1="77" x2="34" y2="98" stroke="#140404" strokeWidth="1.6" />
          {[82, 118, 155, 192].map((x) => (
            <g key={x}>
              <line x1={x} y1="30" x2={x} y2="48" stroke="#140404" strokeWidth="1.6" />
              <VertResistor x={x} y={48} />
              <line x1={x} y1="80" x2={x} y2="98" stroke="#140404" strokeWidth="1.6" />
              <text x={x - 16} y="68" fill="#140404" fontSize="10" fontWeight="600">R</text>
            </g>
          ))}
          <line x1="46" y1="19" x2="72" y2="19" stroke="#0284C7" strokeWidth="1.5" />
          <path d="M67 15 L73 19 L67 23" stroke="#0284C7" strokeWidth="1.5" fill="none" />
          <text x="58" y="44" textAnchor="middle" fill="#0284C7" fontSize="11" fontWeight="700">I₂</text>
          <text x="106" y="118" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="700">Case (b)</text>
        </g>

        {/* Case (c): R || (R+R) || R */}
        <g transform="translate(142, 156)">
          <rect x="0" y="0" width="212" height="138" rx="12" fill="#FAFAFA" stroke="rgba(0,0,0,0.08)" />
          <line x1="34" y1="26" x2="180" y2="26" stroke="#140404" strokeWidth="1.6" />
          <line x1="34" y1="112" x2="180" y2="112" stroke="#140404" strokeWidth="1.6" />
          <line x1="34" y1="26" x2="34" y2="55" stroke="#140404" strokeWidth="1.6" />
          <circle cx="34" cy="68" r="13" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.6" />
          <text x="34" y="65" textAnchor="middle" fill="#140404" fontSize="10" fontWeight="700">+</text>
          <text x="34" y="76" textAnchor="middle" fill="#140404" fontSize="11" fontWeight="700">−</text>
          <text x="12" y="72" fill="#140404" fontSize="11" fontWeight="600">E</text>
          <line x1="34" y1="81" x2="34" y2="112" stroke="#140404" strokeWidth="1.6" />

          {/* Branch 1: R */}
          <line x1="84" y1="26" x2="84" y2="52" stroke="#140404" strokeWidth="1.6" />
          <VertResistor x={84} y={52} />
          <line x1="84" y1="84" x2="84" y2="112" stroke="#140404" strokeWidth="1.6" />
          <text x="68" y="72" fill="#140404" fontSize="10" fontWeight="600">R</text>

          {/* Branch 2: R + R */}
          <line x1="132" y1="26" x2="132" y2="32" stroke="#140404" strokeWidth="1.6" />
          <VertResistor x={132} y={32} />
          <line x1="132" y1="64" x2="132" y2="72" stroke="#140404" strokeWidth="1.6" />
          <VertResistor x={132} y={72} />
          <line x1="132" y1="104" x2="132" y2="112" stroke="#140404" strokeWidth="1.6" />
          <text x="114" y="51" fill="#140404" fontSize="10" fontWeight="600">R</text>
          <text x="114" y="92" fill="#140404" fontSize="10" fontWeight="600">R</text>

          {/* Branch 3: R */}
          <line x1="180" y1="26" x2="180" y2="52" stroke="#140404" strokeWidth="1.6" />
          <VertResistor x={180} y={52} />
          <line x1="180" y1="84" x2="180" y2="112" stroke="#140404" strokeWidth="1.6" />
          <text x="164" y="72" fill="#140404" fontSize="10" fontWeight="600">R</text>

          <line x1="46" y1="15" x2="72" y2="15" stroke="#0284C7" strokeWidth="1.5" />
          <path d="M67 11 L73 15 L67 19" stroke="#0284C7" strokeWidth="1.5" fill="none" />
          <text x="58" y="40" textAnchor="middle" fill="#0284C7" fontSize="11" fontWeight="700">I₃</text>
          <text x="106" y="130" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="700">Case (c)</text>
        </g>

        {/* Case (d): R || ((R || R) + R) */}
        <g transform="translate(368, 76)">
          <rect x="0" y="0" width="158" height="162" rx="12" fill="#FAFAFA" stroke="rgba(0,0,0,0.08)" />
          <line x1="30" y1="28" x2="122" y2="28" stroke="#140404" strokeWidth="1.6" />
          <line x1="30" y1="134" x2="122" y2="134" stroke="#140404" strokeWidth="1.6" />
          <line x1="30" y1="28" x2="30" y2="66" stroke="#140404" strokeWidth="1.6" />
          <circle cx="30" cy="80" r="13" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.6" />
          <text x="30" y="77" textAnchor="middle" fill="#140404" fontSize="10" fontWeight="700">+</text>
          <text x="30" y="88" textAnchor="middle" fill="#140404" fontSize="11" fontWeight="700">−</text>
          <text x="10" y="84" fill="#140404" fontSize="11" fontWeight="600">E</text>
          <line x1="30" y1="93" x2="30" y2="134" stroke="#140404" strokeWidth="1.6" />

          {/* Left parallel branch R */}
          <line x1="72" y1="28" x2="72" y2="64" stroke="#140404" strokeWidth="1.6" />
          <VertResistor x={72} y={64} />
          <line x1="72" y1="96" x2="72" y2="134" stroke="#140404" strokeWidth="1.6" />
          <text x="56" y="84" fill="#140404" fontSize="10" fontWeight="600">R</text>

          {/* Right branch: top R || R in series with bottom R */}
          <line x1="122" y1="28" x2="122" y2="38" stroke="#140404" strokeWidth="1.6" />
          <line x1="102" y1="38" x2="142" y2="38" stroke="#140404" strokeWidth="1.6" />
          <VertResistor x={102} y={40} />
          <VertResistor x={142} y={40} />
          <text x="88" y="60" fill="#140404" fontSize="10" fontWeight="600">R</text>
          <text x="150" y="60" fill="#140404" fontSize="10" fontWeight="600">R</text>
          <line x1="102" y1="72" x2="102" y2="80" stroke="#140404" strokeWidth="1.6" />
          <line x1="142" y1="72" x2="142" y2="80" stroke="#140404" strokeWidth="1.6" />
          <line x1="102" y1="80" x2="142" y2="80" stroke="#140404" strokeWidth="1.6" />
          <line x1="122" y1="80" x2="122" y2="90" stroke="#140404" strokeWidth="1.6" />
          <VertResistor x={122} y={90} />
          <line x1="122" y1="122" x2="122" y2="134" stroke="#140404" strokeWidth="1.6" />
          <text x="134" y="110" fill="#140404" fontSize="10" fontWeight="600">R</text>

          <line x1="40" y1="17" x2="64" y2="17" stroke="#0284C7" strokeWidth="1.5" />
          <path d="M59 13 L65 17 L59 21" stroke="#0284C7" strokeWidth="1.5" fill="none" />
          <text x="52" y="42" textAnchor="middle" fill="#0284C7" fontSize="11" fontWeight="700">I₄</text>
          <text x="79" y="152" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="700">Case (d)</text>
        </g>
      </svg>
    );
  }

  // ee23s-fig4
  return (
    <svg viewBox="0 0 420 205" className={cls} fill="none" role="img" aria-label="Nodal analysis circuit with 4 A current source and nodes V1 and V2">
      <line x1="74" y1="44" x2="190" y2="44" stroke="#140404" strokeWidth="1.8" />
      <HorizResistor x={190} y={44} />
      <line x1="226" y1="44" x2="296" y2="44" stroke="#140404" strokeWidth="1.8" />
      <HorizResistor x={296} y={44} />
      <line x1="332" y1="44" x2="366" y2="44" stroke="#140404" strokeWidth="1.8" />
      <line x1="74" y1="158" x2="366" y2="158" stroke="#140404" strokeWidth="1.8" />

      {/* 4 A Current Source */}
      <line x1="74" y1="44" x2="74" y2="82" stroke="#140404" strokeWidth="1.8" />
      <circle cx="74" cy="100" r="18" fill="#EAFAEE" stroke="#15B441" strokeWidth="1.8" />
      <line x1="74" y1="111" x2="74" y2="89" stroke="#140404" strokeWidth="1.8" />
      <path d="M69 95 L74 88 L79 95" stroke="#140404" strokeWidth="1.8" fill="none" />
      <line x1="74" y1="118" x2="74" y2="158" stroke="#140404" strokeWidth="1.8" />
      <text x="26" y="105" fill="#140404" fontSize="12.5" fontWeight="600">4 A</text>

      {/* 3 ohm resistor at V1 */}
      <line x1="168" y1="44" x2="168" y2="84" stroke="#140404" strokeWidth="1.8" />
      <VertResistor x={168} y={84} />
      <line x1="168" y1="116" x2="168" y2="158" stroke="#140404" strokeWidth="1.8" />
      <text x="183" y="105" fill="#140404" fontSize="12.5" fontWeight="600">3 Ω</text>

      {/* 2 ohm resistor at V2 */}
      <line x1="264" y1="44" x2="264" y2="84" stroke="#140404" strokeWidth="1.8" />
      <VertResistor x={264} y={84} />
      <line x1="264" y1="116" x2="264" y2="158" stroke="#140404" strokeWidth="1.8" />
      <text x="279" y="105" fill="#140404" fontSize="12.5" fontWeight="600">2 Ω</text>

      {/* 1 ohm resistor on right */}
      <line x1="366" y1="44" x2="366" y2="84" stroke="#140404" strokeWidth="1.8" />
      <VertResistor x={366} y={84} />
      <line x1="366" y1="116" x2="366" y2="158" stroke="#140404" strokeWidth="1.8" />
      <text x="380" y="105" fill="#140404" fontSize="12.5" fontWeight="600">1 Ω</text>

      {/* Node markers */}
      <circle cx="168" cy="44" r="3.5" fill="#0284C7" />
      <circle cx="264" cy="44" r="3.5" fill="#0284C7" />
      <text x="168" y="26" textAnchor="middle" fill="#0284C7" fontSize="13" fontWeight="700">V₁</text>
      <text x="208" y="26" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="600">1 Ω</text>
      <text x="264" y="26" textAnchor="middle" fill="#0284C7" fontSize="13" fontWeight="700">V₂</text>
      <text x="314" y="26" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="600">1 Ω</text>

      {/* Ground symbol */}
      <line x1="216" y1="158" x2="216" y2="176" stroke="#140404" strokeWidth="1.8" />
      <line x1="200" y1="176" x2="232" y2="176" stroke="#140404" strokeWidth="1.8" />
      <line x1="206" y1="183" x2="226" y2="183" stroke="#140404" strokeWidth="1.8" />
      <line x1="211" y1="190" x2="221" y2="190" stroke="#140404" strokeWidth="1.8" />
    </svg>
  );
}
