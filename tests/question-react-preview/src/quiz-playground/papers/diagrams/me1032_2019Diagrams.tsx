import type { DiagramComponentProps } from '../../types';

function heightClass(size: DiagramComponentProps['size']) {
  if (size === 'large') return 'max-h-[72vh] w-auto max-w-full';
  if (size === 'compact') return 'max-h-[230px] w-auto max-w-full';
  if (size === 'option') return 'max-h-[115px] w-auto max-w-full';
  return 'max-h-[340px] w-auto max-w-full';
}

function ArrowHead({
  x,
  y,
  angleDeg,
  color = '#140404',
  len = 7,
  halfW = 3.2
}: {
  x: number;
  y: number;
  angleDeg: number;
  color?: string;
  len?: number;
  halfW?: number;
}) {
  return (
    <polygon
      points={`0,0 ${-len},${-halfW} ${-len},${halfW}`}
      fill={color}
      transform={`translate(${x},${y}) rotate(${angleDeg})`}
    />
  );
}

function DimLine({
  x1,
  y1,
  x2,
  y2,
  label,
  labelDx = 0,
  labelDy = 14,
  color = '#475569'
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label: string;
  labelDx?: number;
  labelDy?: number;
  color?: string;
}) {
  const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  const mx = (x1 + x2) / 2 + labelDx;
  const my = (y1 + y2) / 2 + labelDy;
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="1.2" />
      <ArrowHead x={x1} y={y1} angleDeg={angle + 180} color={color} len={6} halfW={2.6} />
      <ArrowHead x={x2} y={y2} angleDeg={angle} color={color} len={6} halfW={2.6} />
      <text x={mx} y={my} textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="600">
        {label}
      </text>
    </g>
  );
}

function GroundHatch({
  x1,
  x2,
  y,
  dir = 1
}: {
  x1: number;
  x2: number;
  y: number;
  dir?: 1 | -1;
}) {
  const ticks: number[] = [];
  for (let x = x1 + 3; x <= x2 - 2; x += 7) ticks.push(x);
  return (
    <g>
      <line x1={x1} y1={y} x2={x2} y2={y} stroke="#140404" strokeWidth="1.6" />
      {ticks.map((x) => (
        <line
          key={x}
          x1={x}
          y1={y}
          x2={x - 5}
          y2={y + 6 * dir}
          stroke="#475569"
          strokeWidth="1.1"
        />
      ))}
    </g>
  );
}

function VertWallHatch({
  x,
  y1,
  y2,
  side = -1
}: {
  x: number;
  y1: number;
  y2: number;
  side?: -1 | 1;
}) {
  const ticks: number[] = [];
  for (let y = y1 + 3; y <= y2 - 2; y += 7) ticks.push(y);
  return (
    <g>
      <line x1={x} y1={y1} x2={x} y2={y2} stroke="#140404" strokeWidth="1.7" />
      {ticks.map((y) => (
        <line
          key={y}
          x1={x}
          y1={y}
          x2={x + 7 * side}
          y2={y + 5}
          stroke="#475569"
          strokeWidth="1.1"
        />
      ))}
    </g>
  );
}

function PinSupport({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <polygon
        points={`${x},${y} ${x - 10},${y + 16} ${x + 10},${y + 16}`}
        fill="#E2E8F0"
        stroke="#140404"
        strokeWidth="1.5"
      />
      <circle cx={x} cy={y} r="2.6" fill="#140404" />
      <GroundHatch x1={x - 14} x2={x + 14} y={y + 16} dir={1} />
    </g>
  );
}

function RollerSupport({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <polygon
        points={`${x},${y} ${x - 10},${y + 13} ${x + 10},${y + 13}`}
        fill="#E2E8F0"
        stroke="#140404"
        strokeWidth="1.5"
      />
      <circle cx={x} cy={y} r="2.6" fill="#140404" />
      <circle cx={x - 5} cy={y + 16.5} r="3.2" fill="#FFFFFF" stroke="#140404" strokeWidth="1.3" />
      <circle cx={x + 5} cy={y + 16.5} r="3.2" fill="#FFFFFF" stroke="#140404" strokeWidth="1.3" />
      <GroundHatch x1={x - 14} x2={x + 14} y={y + 20} dir={1} />
    </g>
  );
}

export function Me1032_2019Diagram({ id, size = 'question' }: DiagramComponentProps) {
  const cls = `mx-auto ${heightClass(size)}`;

  // ---------------------------------------------------------------------------
  // Figure Q.1 — Doubly Symmetric I-Section (150 × 20 flanges, 200 × 20 web)
  // ---------------------------------------------------------------------------
  if (id === 'me18-q1') {
    return (
      <svg
        viewBox="0 0 380 286"
        className={cls}
        fill="none"
        role="img"
        aria-label="Doubly symmetric I-section with 150 mm by 20 mm top and bottom flanges, 200 mm high by 20 mm thick web, and centroidal axes X-X and Y-Y"
      >
        {/* I-section shape: scale 0.8 px/mm -> flanges 120×16, web 16×160 */}
        <path
          d="M126 52 H246 V68 H194 V228 H246 V244 H126 V228 H178 V68 H126 Z"
          fill="#E2E8F0"
          stroke="#140404"
          strokeWidth="2"
          strokeLinejoin="miter"
        />

        {/* Centroidal axis X-X */}
        <line x1="112" y1="148" x2="260" y2="148" stroke="#0284C7" strokeWidth="1.4" strokeDasharray="6 3 2 3" />
        <text x="102" y="152" textAnchor="end" fill="#0284C7" fontSize="13" fontWeight="700">X</text>
        <text x="268" y="152" fill="#0284C7" fontSize="13" fontWeight="700">X</text>

        {/* Centroidal axis Y-Y */}
        <line x1="186" y1="38" x2="186" y2="262" stroke="#0284C7" strokeWidth="1.4" strokeDasharray="6 3 2 3" />
        <text x="196" y="42" textAnchor="start" fill="#0284C7" fontSize="13" fontWeight="700">Y</text>
        <text x="186" y="276" textAnchor="middle" fill="#0284C7" fontSize="13" fontWeight="700">Y</text>

        {/* Top width 150 */}
        <line x1="126" y1="52" x2="126" y2="14" stroke="#64748B" strokeWidth="1" />
        <line x1="246" y1="52" x2="246" y2="14" stroke="#64748B" strokeWidth="1" />
        <DimLine x1={126} y1={20} x2={246} y2={20} label="150" labelDy={-6} />

        {/* Top flange thickness 20 */}
        <line x1="126" y1="52" x2="88" y2="52" stroke="#64748B" strokeWidth="1" />
        <line x1="126" y1="68" x2="88" y2="68" stroke="#64748B" strokeWidth="1" />
        <line x1="98" y1="34" x2="98" y2="50" stroke="#475569" strokeWidth="1.2" />
        <ArrowHead x={98} y={52} angleDeg={90} color="#475569" len={5.5} halfW={2.4} />
        <line x1="98" y1="86" x2="98" y2="70" stroke="#475569" strokeWidth="1.2" />
        <ArrowHead x={98} y={68} angleDeg={-90} color="#475569" len={5.5} halfW={2.4} />
        <text x="86" y="96" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="600">20</text>

        {/* Bottom flange thickness 20 */}
        <line x1="126" y1="228" x2="88" y2="228" stroke="#64748B" strokeWidth="1" />
        <line x1="126" y1="244" x2="88" y2="244" stroke="#64748B" strokeWidth="1" />
        <line x1="98" y1="210" x2="98" y2="226" stroke="#475569" strokeWidth="1.2" />
        <ArrowHead x={98} y={228} angleDeg={90} color="#475569" len={5.5} halfW={2.4} />
        <line x1="98" y1="262" x2="98" y2="246" stroke="#475569" strokeWidth="1.2" />
        <ArrowHead x={98} y={244} angleDeg={-90} color="#475569" len={5.5} halfW={2.4} />
        <text x="98" y="274" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="600">20</text>

        {/* Web thickness 20 */}
        <line x1="156" y1="104" x2="176" y2="104" stroke="#475569" strokeWidth="1.2" />
        <ArrowHead x={178} y={104} angleDeg={0} color="#475569" len={5.5} halfW={2.4} />
        <line x1="214" y1="104" x2="196" y2="104" stroke="#475569" strokeWidth="1.2" />
        <ArrowHead x={194} y={104} angleDeg={180} color="#475569" len={5.5} halfW={2.4} />
        <text x="148" y="108" textAnchor="end" fill="#140404" fontSize="11.5" fontWeight="600">20</text>

        {/* Web height 200 */}
        <line x1="246" y1="68" x2="292" y2="68" stroke="#64748B" strokeWidth="1" />
        <line x1="246" y1="228" x2="292" y2="228" stroke="#64748B" strokeWidth="1" />
        <DimLine x1={284} y1={68} x2={284} y2={228} label="200" labelDx={20} labelDy={4} />

        {/* Units note */}
        <text x="314" y="270" textAnchor="middle" fill="#475569" fontSize="10.5" fontWeight="500">
          (All dimensions in mm)
        </text>
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q.2-3 — Unsymmetric I-Beam (Top 150×50, Web 50×250, Bottom 250×50)
  // ---------------------------------------------------------------------------
  if (id === 'me18-q2-3') {
    // Scale 0.56 px/mm -> Total H = 350 -> 196 px; topW=84, webW=28, botW=140, flgH=28, webH=140
    // Center x = 186; top y = 44; bottom base B-B y = 240; centroid ybar=151.92 mm -> y = 240 - 85.1 = 154.9
    return (
      <svg
        viewBox="0 0 400 296"
        className={cls}
        fill="none"
        role="img"
        aria-label="Unsymmetric I-beam cross section with 150 mm by 50 mm top flange, 50 mm by 250 mm web, 250 mm by 50 mm bottom flange, base B-B, and centroid C"
      >
        <path
          d="M144 44 H228 V72 H200 V212 H256 V240 H116 V212 H172 V72 H144 Z"
          fill="#E2E8F0"
          stroke="#140404"
          strokeWidth="2"
          strokeLinejoin="miter"
        />

        {/* Base line B-B */}
        <line x1="88" y1="240" x2="288" y2="240" stroke="#B45309" strokeWidth="1.5" strokeDasharray="5 3" />
        <text x="78" y="244" textAnchor="end" fill="#B45309" fontSize="12.5" fontWeight="700">B</text>
        <text x="296" y="244" fill="#B45309" fontSize="12.5" fontWeight="700">B</text>

        {/* Centroidal axes X-X and Y-Y */}
        <line x1="126" y1="155" x2="246" y2="155" stroke="#0284C7" strokeWidth="1.4" strokeDasharray="6 3 2 3" />
        <text x="116" y="159" textAnchor="end" fill="#0284C7" fontSize="12.5" fontWeight="700">X</text>
        <text x="254" y="159" fill="#0284C7" fontSize="12.5" fontWeight="700">X</text>

        <line x1="186" y1="32" x2="186" y2="256" stroke="#0284C7" strokeWidth="1.4" strokeDasharray="6 3 2 3" />
        <text x="196" y="38" textAnchor="start" fill="#0284C7" fontSize="12.5" fontWeight="700">Y</text>
        <text x="186" y="268" textAnchor="middle" fill="#0284C7" fontSize="12.5" fontWeight="700">Y</text>

        {/* Centroid dot C */}
        <circle cx="186" cy="155" r="3.4" fill="#140404" />
        <text x="206" y="170" fill="#140404" fontSize="12.5" fontWeight="700">C</text>

        {/* Top width 150 */}
        <line x1="144" y1="44" x2="144" y2="12" stroke="#64748B" strokeWidth="1" />
        <line x1="228" y1="44" x2="228" y2="12" stroke="#64748B" strokeWidth="1" />
        <DimLine x1={144} y1={18} x2={228} y2={18} label="150" labelDy={-5} />

        {/* Bottom width 250 */}
        <line x1="116" y1="240" x2="116" y2="284" stroke="#64748B" strokeWidth="1" />
        <line x1="256" y1="240" x2="256" y2="284" stroke="#64748B" strokeWidth="1" />
        <DimLine x1={116} y1={276} x2={256} y2={276} label="250" labelDy={14} />

        {/* Top flange thickness 50 */}
        <line x1="144" y1="44" x2="104" y2="44" stroke="#64748B" strokeWidth="1" />
        <line x1="144" y1="72" x2="104" y2="72" stroke="#64748B" strokeWidth="1" />
        <DimLine x1={112} y1={44} x2={112} y2={72} label="50" labelDx={-16} labelDy={4} />

        {/* Bottom flange thickness 50 */}
        <line x1="116" y1="212" x2="84" y2="212" stroke="#64748B" strokeWidth="1" />
        <line x1="92" y1="194" x2="92" y2="210" stroke="#475569" strokeWidth="1.2" />
        <ArrowHead x={92} y={212} angleDeg={90} color="#475569" len={5.5} halfW={2.4} />
        <line x1="92" y1="258" x2="92" y2="242" stroke="#475569" strokeWidth="1.2" />
        <ArrowHead x={92} y={240} angleDeg={-90} color="#475569" len={5.5} halfW={2.4} />
        <text x="92" y="271" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="600">50</text>

        {/* Web thickness 50 */}
        <line x1="146" y1="106" x2="170" y2="106" stroke="#475569" strokeWidth="1.2" />
        <ArrowHead x={172} y={106} angleDeg={0} color="#475569" len={5.5} halfW={2.4} />
        <line x1="224" y1="106" x2="202" y2="106" stroke="#475569" strokeWidth="1.2" />
        <ArrowHead x={200} y={106} angleDeg={180} color="#475569" len={5.5} halfW={2.4} />
        <text x="139" y="110" textAnchor="end" fill="#140404" fontSize="11.5" fontWeight="600">50</text>

        {/* Web height 250 */}
        <line x1="228" y1="72" x2="294" y2="72" stroke="#64748B" strokeWidth="1" />
        <line x1="256" y1="212" x2="294" y2="212" stroke="#64748B" strokeWidth="1" />
        <DimLine x1={284} y1={72} x2={284} y2={212} label="250" labelDx={20} labelDy={4} />

        {/* Units */}
        <text x="336" y="282" textAnchor="middle" fill="#475569" fontSize="10.5" fontWeight="500">
          (All dimensions in mm)
        </text>
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q.4 — Z-Section (100×20 top right, 200×20 web, 100×20 bottom left)
  // ---------------------------------------------------------------------------
  if (id === 'me18-q4') {
    // Scale 0.78 px/mm -> web width 15.6 (~16), web height 156, flange width 78, flange thick 16
    // Center C at (186, 146); web x in [178, 194], y in [68, 224]
    // Top flange: x in [178, 256], y in [52, 68]; Bottom flange: x in [116, 194], y in [224, 240]
    return (
      <svg
        viewBox="0 0 388 286"
        className={cls}
        fill="none"
        role="img"
        aria-label="Z-section plane area with 100 mm by 20 mm top flange extending right, 20 mm by 200 mm vertical web, 100 mm by 20 mm bottom flange extending left, and centroidal axes X and Y through C"
      >
        <path
          d="M178 52 H256 V68 H194 V240 H116 V224 H178 Z"
          fill="#E2E8F0"
          stroke="#140404"
          strokeWidth="2"
          strokeLinejoin="miter"
        />

        {/* Centroid C and +X, +Y axes */}
        <circle cx="186" cy="146" r="3.4" fill="#140404" />
        <text x="171" y="160" textAnchor="end" fill="#140404" fontSize="13" fontWeight="700">C</text>

        <line x1="186" y1="146" x2="246" y2="146" stroke="#0284C7" strokeWidth="1.9" />
        <ArrowHead x={249} y={146} angleDeg={0} color="#0284C7" />
        <text x="257" y="150" fill="#0284C7" fontSize="13.5" fontWeight="700">X</text>

        <line x1="186" y1="146" x2="186" y2="86" stroke="#0284C7" strokeWidth="1.9" />
        <ArrowHead x={186} y={83} angleDeg={-90} color="#0284C7" />
        <text x="172" y="96" textAnchor="end" fill="#0284C7" fontSize="13.5" fontWeight="700">Y</text>

        {/* Top width 100 */}
        <line x1="178" y1="52" x2="178" y2="20" stroke="#64748B" strokeWidth="1" />
        <line x1="256" y1="52" x2="256" y2="20" stroke="#64748B" strokeWidth="1" />
        <DimLine x1={178} y1={28} x2={256} y2={28} label="100" labelDy={-6} />

        {/* Bottom width 100 */}
        <line x1="116" y1="240" x2="116" y2="270" stroke="#64748B" strokeWidth="1" />
        <line x1="194" y1="240" x2="194" y2="270" stroke="#64748B" strokeWidth="1" />
        <DimLine x1={116} y1={262} x2={194} y2={262} label="100" labelDy={15} />

        {/* Top flange thickness 20 */}
        <line x1="178" y1="52" x2="138" y2="52" stroke="#64748B" strokeWidth="1" />
        <line x1="178" y1="68" x2="138" y2="68" stroke="#64748B" strokeWidth="1" />
        <line x1="148" y1="34" x2="148" y2="50" stroke="#475569" strokeWidth="1.2" />
        <ArrowHead x={148} y={52} angleDeg={90} color="#475569" len={5.5} halfW={2.4} />
        <line x1="148" y1="86" x2="148" y2="70" stroke="#475569" strokeWidth="1.2" />
        <ArrowHead x={148} y={68} angleDeg={-90} color="#475569" len={5.5} halfW={2.4} />
        <text x="148" y="99" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="600">20</text>

        {/* Bottom flange thickness 20 */}
        <line x1="116" y1="224" x2="78" y2="224" stroke="#64748B" strokeWidth="1" />
        <line x1="116" y1="240" x2="78" y2="240" stroke="#64748B" strokeWidth="1" />
        <line x1="88" y1="206" x2="88" y2="222" stroke="#475569" strokeWidth="1.2" />
        <ArrowHead x={88} y={224} angleDeg={90} color="#475569" len={5.5} halfW={2.4} />
        <line x1="88" y1="258" x2="88" y2="242" stroke="#475569" strokeWidth="1.2" />
        <ArrowHead x={88} y={240} angleDeg={-90} color="#475569" len={5.5} halfW={2.4} />
        <text x="88" y="271" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="600">20</text>

        {/* Web thickness 20 */}
        <line x1="154" y1="192" x2="176" y2="192" stroke="#475569" strokeWidth="1.2" />
        <ArrowHead x={178} y={192} angleDeg={0} color="#475569" len={5.5} halfW={2.4} />
        <line x1="216" y1="192" x2="196" y2="192" stroke="#475569" strokeWidth="1.2" />
        <ArrowHead x={194} y={192} angleDeg={180} color="#475569" len={5.5} halfW={2.4} />
        <text x="148" y="196" textAnchor="end" fill="#140404" fontSize="11.5" fontWeight="600">20</text>

        {/* Web height 200 */}
        <line x1="256" y1="68" x2="300" y2="68" stroke="#64748B" strokeWidth="1" />
        <line x1="194" y1="224" x2="300" y2="224" stroke="#64748B" strokeWidth="1" />
        <DimLine x1={290} y1={68} x2={290} y2={224} label="200" labelDx={20} labelDy={4} />

        <text x="322" y="274" textAnchor="middle" fill="#475569" fontSize="10.5" fontWeight="500">
          (All dimensions in mm)
        </text>
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q.5 — Shaded Triangle (150 × 120 mm) with 20 × 40 mm Rectangular Hole
  // ---------------------------------------------------------------------------
  if (id === 'me18-q5') {
    // Scale 1.45 px/mm -> base = 217.5 (~218), height = 174 (58 + 58 + 58), hole = 29 × 58
    // Center x = 164; base y = 212; apex = (164, 38)
    // Hole: x in [149.5, 178.5], y in [96, 154]
    return (
      <svg
        viewBox="0 0 380 264"
        className={cls}
        fill="none"
        role="img"
        aria-label="Shaded triangular section of base 150 mm and height 120 mm with a central 20 mm wide by 40 mm high rectangular cutout located 40 mm above the base"
      >
        <defs>
          <pattern id="me18-q5-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="7" stroke="#94A3B8" strokeWidth="1.2" />
          </pattern>
        </defs>

        {/* Shaded Triangle */}
        <polygon points="55,212 273,212 164,38" fill="#FEF3C7" stroke="#140404" strokeWidth="2" strokeLinejoin="round" />
        <polygon points="55,212 273,212 164,38" fill="url(#me18-q5-hatch)" />

        {/* White Rectangular Hole */}
        <rect x="149.5" y="96" width="29" height="58" fill="#FFFFFF" stroke="#140404" strokeWidth="1.8" />

        {/* Vertical centerline */}
        <line x1="164" y1="24" x2="164" y2="222" stroke="#64748B" strokeWidth="1.1" strokeDasharray="5 3" />

        {/* Hole width 20 */}
        <line x1="128" y1="125" x2="147.5" y2="125" stroke="#475569" strokeWidth="1.2" />
        <ArrowHead x={149.5} y={125} angleDeg={0} color="#475569" len={5} halfW={2.2} />
        <line x1="200" y1="125" x2="180.5" y2="125" stroke="#475569" strokeWidth="1.2" />
        <ArrowHead x={178.5} y={125} angleDeg={180} color="#475569" len={5} halfW={2.2} />
        <rect x="154" y="135" width="20" height="14" rx="2" fill="#FFFFFF" />
        <text x="164" y="146" textAnchor="middle" fill="#140404" fontSize="11" fontWeight="700">20</text>

        {/* Base width 150 */}
        <line x1="55" y1="212" x2="55" y2="244" stroke="#64748B" strokeWidth="1" />
        <line x1="273" y1="212" x2="273" y2="244" stroke="#64748B" strokeWidth="1" />
        <DimLine x1={55} y1={236} x2={273} y2={236} label="150" labelDy={15} />

        {/* Right vertical stacked dimensions: 40, 40, 40 */}
        <line x1="164" y1="38" x2="318" y2="38" stroke="#64748B" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="178.5" y1="96" x2="318" y2="96" stroke="#64748B" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="178.5" y1="154" x2="318" y2="154" stroke="#64748B" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="273" y1="212" x2="318" y2="212" stroke="#64748B" strokeWidth="1" />

        <DimLine x1={308} y1={38} x2={308} y2={96} label="40" labelDx={16} labelDy={4} />
        <DimLine x1={308} y1={96} x2={308} y2={154} label="40" labelDx={16} labelDy={4} />
        <DimLine x1={308} y1={154} x2={308} y2={212} label="40" labelDx={16} labelDy={4} />

        <text x="316" y="254" textAnchor="middle" fill="#475569" fontSize="10.5" fontWeight="500">
          (All dimensions in mm)
        </text>
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q.7 — Rectangle (80 × 100 mm) minus Two Semicircular Cutouts (D = 60 mm)
  // ---------------------------------------------------------------------------
  if (id === 'me18-q7') {
    // Scale 1.8 px/mm -> rect width 144 (x: 108..252), total height 180 (y: 48..228)
    // Top/bottom bands: 36 px each (y: 48..84 and 192..228); Semicircles: radius 54 px, centers (108,138) & (252,138)
    // Neck between semicircles: 108+54=162 to 252-54=198 -> width = 36 px = 20 mm!
    return (
      <svg
        viewBox="0 0 384 268"
        className={cls}
        fill="none"
        role="img"
        aria-label="Shaded rectangular section of width 80 mm and total height 100 mm with two semicircular cutouts of diameter 60 mm removed from left and right sides leaving a 20 mm central neck along axis X-X"
      >
        <defs>
          <pattern id="me18-q7-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
            <line x1="0" y1="0" x2="0" y2="7" stroke="#94A3B8" strokeWidth="1.2" />
          </pattern>
        </defs>

        {/* Exact shaded shape */}
        <path
          d="M108 48 H252 V84 A54 54 0 0 0 252 192 V228 H108 V192 A54 54 0 0 0 108 84 Z"
          fill="#E2E8F0"
          stroke="#140404"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M108 48 H252 V84 A54 54 0 0 0 252 192 V228 H108 V192 A54 54 0 0 0 108 84 Z"
          fill="url(#me18-q7-hatch)"
        />

        {/* Dashed outer semicircle chords to emphasize rectangle outline */}
        <line x1="108" y1="84" x2="108" y2="192" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="4 3" />
        <line x1="252" y1="84" x2="252" y2="192" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="4 3" />

        {/* Centroidal axis X-X */}
        <line x1="74" y1="138" x2="286" y2="138" stroke="#0284C7" strokeWidth="1.5" strokeDasharray="6 3 2 3" />
        <text x="64" y="142" textAnchor="end" fill="#0284C7" fontSize="13" fontWeight="700">X</text>
        <text x="294" y="142" fill="#0284C7" fontSize="13" fontWeight="700">X</text>

        {/* Vertical centerline */}
        <line x1="180" y1="36" x2="180" y2="242" stroke="#64748B" strokeWidth="1.1" strokeDasharray="5 3" />

        {/* Top width 80 */}
        <line x1="108" y1="48" x2="108" y2="16" stroke="#64748B" strokeWidth="1" />
        <line x1="252" y1="48" x2="252" y2="16" stroke="#64748B" strokeWidth="1" />
        <DimLine x1={108} y1={24} x2={252} y2={24} label="80" labelDy={-6} />

        {/* Neck width 20 */}
        <line x1="140" y1="168" x2="160" y2="168" stroke="#475569" strokeWidth="1.2" />
        <ArrowHead x={162} y={168} angleDeg={0} color="#475569" len={5.5} halfW={2.4} />
        <line x1="220" y1="168" x2="200" y2="168" stroke="#475569" strokeWidth="1.2" />
        <ArrowHead x={198} y={168} angleDeg={180} color="#475569" len={5.5} halfW={2.4} />
        <rect x="169" y="160" width="22" height="15" rx="3" fill="#FFFFFF" />
        <text x="180" y="172" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="700">20</text>

        {/* Right vertical dimensions: 20, 60, 20 */}
        <line x1="252" y1="48" x2="326" y2="48" stroke="#64748B" strokeWidth="1" />
        <line x1="252" y1="84" x2="326" y2="84" stroke="#64748B" strokeWidth="1" />
        <line x1="252" y1="192" x2="326" y2="192" stroke="#64748B" strokeWidth="1" />
        <line x1="252" y1="228" x2="326" y2="228" stroke="#64748B" strokeWidth="1" />

        <DimLine x1={316} y1={48} x2={316} y2={84} label="20" labelDx={16} labelDy={4} />
        <DimLine x1={316} y1={84} x2={316} y2={192} label="60" labelDx={16} labelDy={4} />
        <DimLine x1={316} y1={192} x2={316} y2={228} label="20" labelDx={16} labelDy={4} />

        <text x="318" y="256" textAnchor="middle" fill="#475569" fontSize="10.5" fontWeight="500">
          (All dimensions in mm)
        </text>
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q.8 — Shear Force Diagram (+5 kN over 3 m, -5 kN over 2 m)
  // ---------------------------------------------------------------------------
  if (id === 'me18-q8') {
    return (
      <svg
        viewBox="0 0 410 176"
        className={cls}
        fill="none"
        role="img"
        aria-label="Shear force diagram of a 5 m beam showing constant positive 5 kN shear over the left 3 m and constant negative 5 kN shear over the right 2 m"
      >
        <defs>
          <pattern id="me18-q8-hatch" width="8" height="8" patternUnits="userSpaceOnUse">
            <line x1="4" y1="0" x2="4" y2="8" stroke="#0284C7" strokeWidth="1" />
          </pattern>
        </defs>

        {/* Positive left block (3 m × 5 kN) */}
        <rect x="86" y="42" width="144" height="42" fill="#E0F2FE" stroke="#140404" strokeWidth="1.8" />
        <rect x="86" y="42" width="144" height="42" fill="url(#me18-q8-hatch)" />

        {/* Negative right block (2 m × 5 kN) */}
        <rect x="230" y="84" width="96" height="42" fill="#FEE2E2" stroke="#140404" strokeWidth="1.8" />
        <rect x="230" y="84" width="96" height="42" fill="url(#me18-q8-hatch)" />

        {/* Baseline */}
        <line x1="74" y1="84" x2="340" y2="84" stroke="#140404" strokeWidth="2" />

        {/* Plus/Minus labels */}
        <rect x="148" y="54" width="20" height="17" rx="3" fill="#FFFFFF" fillOpacity="0.9" />
        <text x="158" y="67" textAnchor="middle" fill="#0369A1" fontSize="12" fontWeight="700">+</text>
        <rect x="268" y="96" width="20" height="17" rx="3" fill="#FFFFFF" fillOpacity="0.9" />
        <text x="278" y="109" textAnchor="middle" fill="#DC2626" fontSize="12" fontWeight="700">−</text>

        {/* Height dimensions: 5 kN on left, 5 kN on right */}
        <line x1="86" y1="42" x2="54" y2="42" stroke="#64748B" strokeWidth="1" />
        <line x1="86" y1="84" x2="54" y2="84" stroke="#64748B" strokeWidth="1" />
        <DimLine x1={62} y1={42} x2={62} y2={84} label="5 kN" labelDx={-24} labelDy={4} />

        <line x1="326" y1="84" x2="358" y2="84" stroke="#64748B" strokeWidth="1" />
        <line x1="326" y1="126" x2="358" y2="126" stroke="#64748B" strokeWidth="1" />
        <DimLine x1={350} y1={84} x2={350} y2={126} label="5 kN" labelDx={24} labelDy={4} />

        {/* Span dimensions: 3 m and 2 m */}
        <line x1="86" y1="84" x2="86" y2="156" stroke="#94A3B8" strokeWidth="1" />
        <line x1="230" y1="126" x2="230" y2="156" stroke="#94A3B8" strokeWidth="1" />
        <line x1="326" y1="126" x2="326" y2="156" stroke="#94A3B8" strokeWidth="1" />
        <DimLine x1={86} y1={148} x2={230} y2={148} label="3 m" labelDy={16} />
        <DimLine x1={230} y1={148} x2={326} y2={148} label="2 m" labelDy={16} />

        <text x="205" y="22" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="700">
          Shear Force Diagram
        </text>
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q.10-11 — Simply Supported 4 m Beam with 12 kN Load at 3 m / 1 m
  // ---------------------------------------------------------------------------
  if (id === 'me18-q10-11') {
    return (
      <svg
        viewBox="0 0 410 176"
        className={cls}
        fill="none"
        role="img"
        aria-label="Simply supported 4 m beam with pin at left, roller at right, and a 12 kN downward concentrated load at 3 m from left support and 1 m from right support"
      >
        {/* Concentrated load 12 kN at x=272 (3 m from left x=68, 1 m from right x=340) */}
        <line x1="272" y1="28" x2="272" y2="79" stroke="#DC2626" strokeWidth="2.4" />
        <ArrowHead x={272} y={83} angleDeg={90} color="#DC2626" len={8} halfW={3.8} />
        <text x="272" y="20" textAnchor="middle" fill="#DC2626" fontSize="13.5" fontWeight="700">
          12 kN
        </text>

        {/* Beam */}
        <rect x="64" y="84" width="280" height="8" rx="2" fill="#140404" />

        {/* Supports */}
        <PinSupport x={68} y={92} />
        <RollerSupport x={340} y={92} />

        {/* Witness lines & span dimensions */}
        <line x1="68" y1="116" x2="68" y2="150" stroke="#94A3B8" strokeWidth="1" />
        <line x1="272" y1="92" x2="272" y2="150" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="340" y1="120" x2="340" y2="150" stroke="#94A3B8" strokeWidth="1" />
        <DimLine x1={68} y1={142} x2={272} y2={142} label="3 m" labelDy={16} />
        <DimLine x1={272} y1={142} x2={340} y2={142} label="1 m" labelDy={16} />
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q.12 — Overhanging Beam A-B-C-D with Equal Hogging End Moments M0
  // ---------------------------------------------------------------------------
  if (id === 'me18-q12') {
    return (
      <svg
        viewBox="0 0 420 162"
        className={cls}
        fill="none"
        role="img"
        aria-label="Overhanging beam A-B-C-D supported at interior supports B and C, subjected to equal hogging moments M0 at ends A (counter-clockwise) and D (clockwise)"
      >
        {/* Beam A(78) to D(342) */}
        <rect x="78" y="76" width="264" height="8" rx="2" fill="#140404" />

        {/* Supports at B(148) and C(272) */}
        <PinSupport x={148} y={84} />
        <RollerSupport x={272} y={84} />

        {/* Left end couple M0 (counter-clockwise -> hogging at A) */}
        <path d="M68 106 A27 27 0 1 0 68 54" stroke="#DC2626" strokeWidth="2.1" fill="none" />
        <ArrowHead x={65} y={53} angleDeg={198} color="#DC2626" len={7} halfW={3.2} />
        <text x="58" y="36" textAnchor="middle" fill="#DC2626" fontSize="13.5" fontWeight="700">
          M<tspan dy="3" fontSize="10">0</tspan>
        </text>

        {/* Right end couple M0 (clockwise -> hogging at D) */}
        <path d="M352 106 A27 27 0 1 1 352 54" stroke="#DC2626" strokeWidth="2.1" fill="none" />
        <ArrowHead x={355} y={53} angleDeg={-18} color="#DC2626" len={7} halfW={3.2} />
        <text x="362" y="36" textAnchor="middle" fill="#DC2626" fontSize="13.5" fontWeight="700">
          M<tspan dy="3" fontSize="10">0</tspan>
        </text>

        {/* Labels A, B, C, D */}
        <text x="78" y="66" textAnchor="middle" fill="#140404" fontSize="13.5" fontWeight="700">A</text>
        <text x="148" y="66" textAnchor="middle" fill="#140404" fontSize="13.5" fontWeight="700">B</text>
        <text x="272" y="66" textAnchor="middle" fill="#140404" fontSize="13.5" fontWeight="700">C</text>
        <text x="342" y="66" textAnchor="middle" fill="#140404" fontSize="13.5" fontWeight="700">D</text>
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q.13-14 — Simply Supported 9 m Beam with Triangular UVL (0 to 5 kN/m)
  // ---------------------------------------------------------------------------
  if (id === 'me18-q13-14') {
    const xs = [110, 146, 182, 218, 254, 290, 326];
    return (
      <svg
        viewBox="0 0 416 184"
        className={cls}
        fill="none"
        role="img"
        aria-label="Simply supported 9 m beam carrying a uniformly varying triangular load rising linearly from zero at the left end to 5 kN/m at the right end"
      >
        {/* Triangular load wedge */}
        <polygon points="74,98 326,98 326,30" fill="#FFFBEB" stroke="#D7A613" strokeWidth="1.8" />
        {xs.map((x) => {
          const yTop = 98 - ((x - 74) / (326 - 74)) * 68;
          return (
            <g key={x}>
              <line x1={x} y1={yTop + 2} x2={x} y2="94" stroke="#D7A613" strokeWidth="1.4" />
              <ArrowHead x={x} y={97} angleDeg={90} color="#D7A613" len={5.5} halfW={2.4} />
            </g>
          );
        })}
        <text x="340" y="66" fill="#B45309" fontSize="13" fontWeight="700">
          5 kN/m
        </text>

        {/* Beam */}
        <rect x="70" y="98" width="260" height="8" rx="2" fill="#140404" />

        {/* Upward support arrows at left and right ends */}
        <line x1="74" y1="146" x2="74" y2="110" stroke="#140404" strokeWidth="2.1" />
        <ArrowHead x={74} y={107} angleDeg={-90} />
        <line x1="326" y1="146" x2="326" y2="110" stroke="#140404" strokeWidth="2.1" />
        <ArrowHead x={326} y={107} angleDeg={-90} />

        {/* Span dimension 9 m */}
        <line x1="74" y1="150" x2="74" y2="168" stroke="#94A3B8" strokeWidth="1" />
        <line x1="326" y1="150" x2="326" y2="168" stroke="#94A3B8" strokeWidth="1" />
        <DimLine x1={74} y1={160} x2={326} y2={160} label="9 m" labelDy={16} />
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q.15 — Determinate Truss with 4 Zero-Force Members
  // ---------------------------------------------------------------------------
  if (id === 'me18-q15') {
    // Scale L = 104 px, L/2 = 52 px
    // Bottom y = 172; Mid y = 120; Top apex y = 68
    // x: left=102, mid=206, right=310
    const pts = {
      A: { x: 102, y: 172 },
      B: { x: 206, y: 172 },
      C: { x: 310, y: 172 },
      D: { x: 102, y: 120 },
      E: { x: 206, y: 120 },
      F: { x: 310, y: 68 }
    };
    return (
      <svg
        viewBox="0 0 400 256"
        className={cls}
        fill="none"
        role="img"
        aria-label="Pin-jointed truss pinned to a vertical wall on the left and roller-supported on horizontal ground at the middle bottom joint, loaded by downward force W at the bottom-right joint"
      >
        {/* Left wall pin support at D(102, 120) */}
        <VertWallHatch x={74} y1={100} y2={140} side={-1} />
        <polygon points="74,111 102,120 74,129" fill="#E2E8F0" stroke="#140404" strokeWidth="1.5" />

        {/* Bottom roller support at B(206, 172) */}
        <RollerSupport x={206} y={172} />

        {/* Truss members (9 members) */}
        <g stroke="#140404" strokeWidth="2.1" strokeLinecap="round">
          <line x1={pts.A.x} y1={pts.A.y} x2={pts.D.x} y2={pts.D.y} /> {/* AD */}
          <line x1={pts.A.x} y1={pts.A.y} x2={pts.B.x} y2={pts.B.y} /> {/* AB */}
          <line x1={pts.B.x} y1={pts.B.y} x2={pts.C.x} y2={pts.C.y} /> {/* BC */}
          <line x1={pts.D.x} y1={pts.D.y} x2={pts.E.x} y2={pts.E.y} /> {/* DE */}
          <line x1={pts.D.x} y1={pts.D.y} x2={pts.B.x} y2={pts.B.y} /> {/* DB */}
          <line x1={pts.E.x} y1={pts.E.y} x2={pts.B.x} y2={pts.B.y} /> {/* EB */}
          <line x1={pts.E.x} y1={pts.E.y} x2={pts.C.x} y2={pts.C.y} /> {/* EC */}
          <line x1={pts.E.x} y1={pts.E.y} x2={pts.F.x} y2={pts.F.y} /> {/* EF */}
          <line x1={pts.F.x} y1={pts.F.y} x2={pts.C.x} y2={pts.C.y} /> {/* FC */}
        </g>

        {/* Joint pins */}
        {Object.values(pts).map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="3.4" fill="#140404" />
        ))}

        {/* Downward load W at C(310, 172) */}
        <line x1="310" y1="175" x2="310" y2="228" stroke="#DC2626" strokeWidth="2.2" />
        <ArrowHead x={310} y={232} angleDeg={90} color="#DC2626" />
        <text x="310" y="248" textAnchor="middle" fill="#DC2626" fontSize="13.5" fontWeight="700">W</text>

        {/* Top horizontal dimensions: L and L */}
        <line x1="102" y1="120" x2="102" y2="30" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="206" y1="120" x2="206" y2="30" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="310" y1="68" x2="310" y2="30" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
        <DimLine x1={102} y1={38} x2={206} y2={38} label="L" labelDy={-6} />
        <DimLine x1={206} y1={38} x2={310} y2={38} label="L" labelDy={-6} />

        {/* Left height L/2 */}
        <line x1="102" y1="120" x2="40" y2="120" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="102" y1="172" x2="40" y2="172" stroke="#94A3B8" strokeWidth="1" />
        <DimLine x1={48} y1={120} x2={48} y2={172} label="L/2" labelDx={-18} labelDy={4} />

        {/* Right height L */}
        <line x1="310" y1="68" x2="358" y2="68" stroke="#94A3B8" strokeWidth="1" />
        <line x1="310" y1="172" x2="358" y2="172" stroke="#94A3B8" strokeWidth="1" />
        <DimLine x1={348} y1={68} x2={348} y2={172} label="L" labelDx={16} labelDy={4} />
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q.16 — Loaded Overhanging Beam A-B-C-D-E (UDL 4 kN/m & 8 kNm Couple)
  // ---------------------------------------------------------------------------
  if (id === 'me18-q16') {
    // 1 m = 60 px: A=64, B=124, C=184, D=244, E=364
    const udlXs = [70, 86, 102, 118, 134, 150, 166, 180];
    return (
      <svg
        viewBox="0 0 436 184"
        className={cls}
        fill="none"
        role="img"
        aria-label="Overhanging beam A-B-C-D-E carrying 4 kN/m UDL over 2 m from A to C, upward reaction RB = 6 kN at B, clockwise 8 kNm couple at D, and upward reaction RE = 2 kN at E"
      >
        {/* UDL 4 kN/m over A-C (64 to 184) */}
        <rect x="64" y="42" width="120" height="32" fill="#FFFBEB" stroke="#D7A613" strokeWidth="1.5" />
        {udlXs.map((x) => (
          <g key={x}>
            <line x1={x} y1="42" x2={x} y2="71" stroke="#D7A613" strokeWidth="1.35" />
            <ArrowHead x={x} y={74} angleDeg={90} color="#D7A613" len={5} halfW={2.3} />
          </g>
        ))}
        <text x="124" y="30" textAnchor="middle" fill="#B45309" fontSize="13" fontWeight="700">
          4 kN/m
        </text>

        {/* Beam A-E */}
        <rect x="62" y="75" width="304" height="7" rx="2" fill="#140404" />

        {/* Clockwise 8 kNm couple at D(244) */}
        <path d="M244 102 A23 23 0 1 1 259 59" stroke="#DC2626" strokeWidth="2.1" fill="none" />
        <ArrowHead x={262} y={61} angleDeg={32} color="#DC2626" len={7} halfW={3.2} />
        <text x="276" y="46" fill="#DC2626" fontSize="13" fontWeight="700">
          8 kNm
        </text>

        {/* Upward reactions RB = 6 kN at B(124) and RE = 2 kN at E(364) */}
        <line x1="124" y1="126" x2="124" y2="87" stroke="#0284C7" strokeWidth="2.1" />
        <ArrowHead x={124} y={84} angleDeg={-90} color="#0284C7" />
        <text x="132" y="124" fill="#0284C7" fontSize="12" fontWeight="700">
          R<tspan dy="3" fontSize="9">B</tspan><tspan dy="-3"> = 6 kN</tspan>
        </text>

        <line x1="364" y1="126" x2="364" y2="87" stroke="#0284C7" strokeWidth="2.1" />
        <ArrowHead x={364} y={84} angleDeg={-90} color="#0284C7" />
        <text x="372" y="124" fill="#0284C7" fontSize="12" fontWeight="700">
          R<tspan dy="3" fontSize="9">E</tspan><tspan dy="-3"> = 2 kN</tspan>
        </text>

        {/* Joint labels A, B, C, D, E */}
        <text x="54" y="83" textAnchor="end" fill="#140404" fontSize="13" fontWeight="700">A</text>
        <text x="115" y="96" textAnchor="end" fill="#140404" fontSize="13" fontWeight="700">B</text>
        <text x="184" y="96" textAnchor="middle" fill="#140404" fontSize="13" fontWeight="700">C</text>
        <text x="255" y="96" fill="#140404" fontSize="13" fontWeight="700">D</text>
        <text x="364" y="66" textAnchor="middle" fill="#140404" fontSize="13" fontWeight="700">E</text>

        {/* Span dimensions */}
        <line x1="64" y1="82" x2="64" y2="162" stroke="#94A3B8" strokeWidth="1" />
        <line x1="124" y1="130" x2="124" y2="162" stroke="#94A3B8" strokeWidth="1" />
        <line x1="184" y1="100" x2="184" y2="162" stroke="#94A3B8" strokeWidth="1" />
        <line x1="244" y1="105" x2="244" y2="162" stroke="#94A3B8" strokeWidth="1" />
        <line x1="364" y1="130" x2="364" y2="162" stroke="#94A3B8" strokeWidth="1" />

        <DimLine x1={64} y1={154} x2={124} y2={154} label="1 m" labelDy={16} />
        <DimLine x1={124} y1={154} x2={184} y2={154} label="1 m" labelDy={16} />
        <DimLine x1={184} y1={154} x2={244} y2={154} label="1 m" labelDy={16} />
        <DimLine x1={244} y1={154} x2={364} y2={154} label="2 m" labelDy={16} />
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Q.16 Option Diagrams (A)–(D) — Hogging Drawn ABOVE Baseline
  // x: A=22, B=64, C=106, D=148, E=232; baseline y=52; scale 7.5 px/kNm
  // ---------------------------------------------------------------------------
  if (id === 'me18-q16-a' || id === 'me18-q16-b' || id === 'me18-q16-c' || id === 'me18-q16-d') {
    const hatchId = `me18-q16-hatch-${id.slice(-1)}`;
    const guides = (
      <g stroke="#CBD5E1" strokeWidth="1" strokeDasharray="3 3">
        <line x1="22" y1="12" x2="22" y2="96" />
        <line x1="64" y1="12" x2="64" y2="96" />
        <line x1="106" y1="12" x2="106" y2="96" />
        <line x1="148" y1="12" x2="148" y2="96" />
        <line x1="232" y1="12" x2="232" y2="96" />
      </g>
    );

    if (id === 'me18-q16-a') {
      return (
        <svg viewBox="0 0 254 106" className={cls} fill="none" role="img" aria-label="Option A bending moment diagram">
          <defs>
            <pattern id={hatchId} width="7" height="7" patternUnits="userSpaceOnUse">
              <line x1="3.5" y1="0" x2="3.5" y2="7" stroke="#64748B" strokeWidth="0.9" />
            </pattern>
          </defs>
          {guides}
          {/* AB negative parabola to -2 */}
          <path d="M22 52 Q43 52 64 67 V52 Z" fill="#FEE2E2" stroke="#140404" strokeWidth="1.6" />
          <path d="M22 52 Q43 52 64 67 V52 Z" fill={`url(#${hatchId})`} />
          {/* BC flat +2, CD linear +2 to +4 */}
          <path d="M64 52 V37 H106 L148 22 V52 Z" fill="#E0F2FE" stroke="#140404" strokeWidth="1.6" />
          <path d="M64 52 V37 H106 L148 22 V52 Z" fill={`url(#${hatchId})`} />
          {/* DE linear -4 to 0 */}
          <path d="M148 52 V82 L232 52 Z" fill="#FEE2E2" stroke="#140404" strokeWidth="1.6" />
          <path d="M148 52 V82 L232 52 Z" fill={`url(#${hatchId})`} />
          <line x1="16" y1="52" x2="238" y2="52" stroke="#140404" strokeWidth="1.7" />
          <text x="64" y="32" textAnchor="middle" fill="#140404" fontSize="9.5" fontWeight="700">2 kNm</text>
          <text x="72" y="77" fill="#DC2626" fontSize="9.5" fontWeight="700">-2 kNm</text>
          <text x="106" y="32" textAnchor="middle" fill="#140404" fontSize="9.5" fontWeight="700">2 kNm</text>
          <text x="153" y="20" fill="#140404" fontSize="9.5" fontWeight="700">4 kNm</text>
          <text x="153" y="92" fill="#DC2626" fontSize="9.5" fontWeight="700">-4 kNm</text>
          <text x="85" y="48" textAnchor="middle" fill="#0369A1" fontSize="9" fontWeight="700">(+)</text>
          <text x="180" y="64" textAnchor="middle" fill="#DC2626" fontSize="9" fontWeight="700">(−)</text>
        </svg>
      );
    }

    if (id === 'me18-q16-b') {
      return (
        <svg viewBox="0 0 254 106" className={cls} fill="none" role="img" aria-label="Option B bending moment diagram">
          <defs>
            <pattern id={hatchId} width="7" height="7" patternUnits="userSpaceOnUse">
              <line x1="3.5" y1="0" x2="3.5" y2="7" stroke="#64748B" strokeWidth="0.9" />
            </pattern>
          </defs>
          {guides}
          {/* AB parabola +2, BC flat +2, CD linear +2 to +4 */}
          <path d="M22 52 Q43 52 64 37 H106 L148 22 V52 Z" fill="#E0F2FE" stroke="#140404" strokeWidth="1.6" />
          <path d="M22 52 Q43 52 64 37 H106 L148 22 V52 Z" fill={`url(#${hatchId})`} />
          {/* DE linear -4 to 0 */}
          <path d="M148 52 V82 L232 52 Z" fill="#FEE2E2" stroke="#140404" strokeWidth="1.6" />
          <path d="M148 52 V82 L232 52 Z" fill={`url(#${hatchId})`} />
          <line x1="16" y1="52" x2="238" y2="52" stroke="#140404" strokeWidth="1.7" />
          <text x="64" y="31" textAnchor="middle" fill="#140404" fontSize="9.5" fontWeight="700">2 kNm</text>
          <text x="106" y="31" textAnchor="middle" fill="#140404" fontSize="9.5" fontWeight="700">2 kNm</text>
          <text x="153" y="20" fill="#140404" fontSize="9.5" fontWeight="700">4 kNm</text>
          <text x="153" y="92" fill="#DC2626" fontSize="9.5" fontWeight="700">-4 kNm</text>
          <text x="122" y="47" textAnchor="middle" fill="#0369A1" fontSize="9" fontWeight="700">(+)</text>
          <text x="180" y="64" textAnchor="middle" fill="#DC2626" fontSize="9" fontWeight="700">(−)</text>
        </svg>
      );
    }

    if (id === 'me18-q16-c') {
      return (
        <svg viewBox="0 0 254 106" className={cls} fill="none" role="img" aria-label="Option C bending moment diagram">
          <defs>
            <pattern id={hatchId} width="7" height="7" patternUnits="userSpaceOnUse">
              <line x1="3.5" y1="0" x2="3.5" y2="7" stroke="#64748B" strokeWidth="0.9" />
            </pattern>
          </defs>
          {guides}
          {/* Exact M_hog: AB 2x^2 -> Q43 52 64 37; BC 2x^2-6x+6 dipping to 1.5 -> Q85 44.5 106 37; CD linear to 4 -> L148 22 */}
          <path d="M22 52 Q43 52 64 37 Q85 44.5 106 37 L148 22 V52 Z" fill="#E0F2FE" stroke="#140404" strokeWidth="1.6" />
          <path d="M22 52 Q43 52 64 37 Q85 44.5 106 37 L148 22 V52 Z" fill={`url(#${hatchId})`} />
          {/* DE linear -4 to 0 */}
          <path d="M148 52 V82 L232 52 Z" fill="#FEE2E2" stroke="#140404" strokeWidth="1.6" />
          <path d="M148 52 V82 L232 52 Z" fill={`url(#${hatchId})`} />
          <line x1="16" y1="52" x2="238" y2="52" stroke="#140404" strokeWidth="1.7" />
          <text x="64" y="31" textAnchor="middle" fill="#140404" fontSize="9.2" fontWeight="700">2 kNm</text>
          <line x1="85" y1="22" x2="85" y2="40" stroke="#475569" strokeWidth="0.9" strokeDasharray="2 2" />
          <text x="85" y="19" textAnchor="middle" fill="#0369A1" fontSize="8.8" fontWeight="700">1.5 kNm</text>
          <text x="106" y="31" textAnchor="middle" fill="#140404" fontSize="9.2" fontWeight="700">2 kNm</text>
          <text x="153" y="20" fill="#140404" fontSize="9.5" fontWeight="700">4 kNm</text>
          <text x="153" y="92" fill="#DC2626" fontSize="9.5" fontWeight="700">-4 kNm</text>
          <text x="128" y="47" textAnchor="middle" fill="#0369A1" fontSize="9" fontWeight="700">(+)</text>
          <text x="180" y="64" textAnchor="middle" fill="#DC2626" fontSize="9" fontWeight="700">(−)</text>
        </svg>
      );
    }

    // me18-q16-d
    return (
      <svg viewBox="0 0 254 106" className={cls} fill="none" role="img" aria-label="Option D bending moment diagram">
        <defs>
          <pattern id={hatchId} width="7" height="7" patternUnits="userSpaceOnUse">
            <line x1="3.5" y1="0" x2="3.5" y2="7" stroke="#64748B" strokeWidth="0.9" />
          </pattern>
        </defs>
        {guides}
        {/* AB +2, BC dip 1.5 to +2, CD drops linearly from +2 (y=37) crossing baseline at x=120 to -4 (y=82) */}
        <path d="M22 52 Q43 52 64 37 Q85 44.5 106 37 L120 52 Z" fill="#E0F2FE" stroke="#140404" strokeWidth="1.6" />
        <path d="M22 52 Q43 52 64 37 Q85 44.5 106 37 L120 52 Z" fill={`url(#${hatchId})`} />
        <path d="M120 52 L148 82 V52 Z" fill="#FEE2E2" stroke="#140404" strokeWidth="1.6" />
        <path d="M120 52 L148 82 V52 Z" fill={`url(#${hatchId})`} />
        {/* DE jumps up to +4 and goes linearly to 0 */}
        <path d="M148 52 V22 L232 52 Z" fill="#E0F2FE" stroke="#140404" strokeWidth="1.6" />
        <path d="M148 52 V22 L232 52 Z" fill={`url(#${hatchId})`} />
        <line x1="16" y1="52" x2="238" y2="52" stroke="#140404" strokeWidth="1.7" />
        <text x="64" y="31" textAnchor="middle" fill="#140404" fontSize="9.2" fontWeight="700">2 kNm</text>
        <line x1="85" y1="22" x2="85" y2="40" stroke="#475569" strokeWidth="0.9" strokeDasharray="2 2" />
        <text x="85" y="19" textAnchor="middle" fill="#0369A1" fontSize="8.8" fontWeight="700">1.5 kNm</text>
        <text x="106" y="31" textAnchor="middle" fill="#140404" fontSize="9.2" fontWeight="700">2 kNm</text>
        <text x="153" y="20" fill="#140404" fontSize="9.5" fontWeight="700">4 kNm</text>
        <text x="153" y="92" fill="#DC2626" fontSize="9.5" fontWeight="700">-4 kNm</text>
        <text x="137" y="64" textAnchor="middle" fill="#DC2626" fontSize="9" fontWeight="700">(−)</text>
        <text x="176" y="45" textAnchor="middle" fill="#0369A1" fontSize="9" fontWeight="700">(+)</text>
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q.17-19 — 4-Bay Howe Bridge Truss (Top A-E, Bottom J-F)
  // ---------------------------------------------------------------------------
  if (id === 'me18-q17-19') {
    const bay = 72;
    const x0 = 64;
    const topY = 86;
    const botY = 158;
    const xs = [x0, x0 + bay, x0 + 2 * bay, x0 + 3 * bay, x0 + 4 * bay];
    const topLabels = ['A', 'B', 'C', 'D', 'E'];
    const botLabels = ['J', 'I', 'H', 'G', 'F'];
    const topLoads: Array<{ idx: number; label: string }> = [
      { idx: 1, label: '4W' },
      { idx: 2, label: '2W' },
      { idx: 3, label: '2W' },
      { idx: 4, label: '3W' }
    ];

    return (
      <svg
        viewBox="0 0 432 232"
        className={cls}
        fill="none"
        role="img"
        aria-label="Four-bay bridge truss supported by pin at J and roller at F, with top chord A-B-C-D-E, bottom chord J-I-H-G-F, bay width L, height L, Howe diagonals JB, IC, CG, DF, and downward top loads 4W, 2W, 2W, 3W"
      >
        {/* Top point loads */}
        {topLoads.map((ld) => (
          <g key={ld.idx}>
            <line x1={xs[ld.idx]} y1="36" x2={xs[ld.idx]} y2={topY - 6} stroke="#DC2626" strokeWidth="2.1" />
            <ArrowHead x={xs[ld.idx]} y={topY - 2} angleDeg={90} color="#DC2626" />
            <text x={xs[ld.idx]} y="26" textAnchor="middle" fill="#DC2626" fontSize="13" fontWeight="700">
              {ld.label}
            </text>
          </g>
        ))}

        {/* Truss members */}
        <g stroke="#140404" strokeWidth="2.1" strokeLinecap="round">
          <line x1={xs[0]} y1={topY} x2={xs[4]} y2={topY} />
          <line x1={xs[0]} y1={botY} x2={xs[4]} y2={botY} />
          {xs.map((x) => (
            <line key={x} x1={x} y1={topY} x2={x} y2={botY} />
          ))}
          {/* Diagonals: JB, IC, CG, DF */}
          <line x1={xs[0]} y1={botY} x2={xs[1]} y2={topY} />
          <line x1={xs[1]} y1={botY} x2={xs[2]} y2={topY} />
          <line x1={xs[2]} y1={topY} x2={xs[3]} y2={botY} />
          <line x1={xs[3]} y1={topY} x2={xs[4]} y2={botY} />
        </g>

        {/* Supports at J and F */}
        <PinSupport x={xs[0]} y={botY} />
        <RollerSupport x={xs[4]} y={botY} />

        {/* Joint pins & labels */}
        {xs.map((x, i) => (
          <g key={i}>
            <circle cx={x} cy={topY} r="3.2" fill="#140404" />
            <circle cx={x} cy={botY} r="3.2" fill="#140404" />
            <text
              x={i === 0 ? x - 10 : i === 4 ? x + 12 : x + 11}
              y={topY - 8}
              textAnchor="middle"
              fill="#140404"
              fontSize="12.5"
              fontWeight="700"
            >
              {topLabels[i]}
            </text>
            <text
              x={i === 0 ? x - 14 : i === 4 ? x + 15 : x}
              y={i === 0 || i === 4 ? botY + 4 : botY + 18}
              textAnchor="middle"
              fill="#140404"
              fontSize="12.5"
              fontWeight="700"
            >
              {botLabels[i]}
            </text>
          </g>
        ))}

        {/* Height L */}
        <line x1={xs[4]} y1={topY} x2={xs[4] + 44} y2={topY} stroke="#94A3B8" strokeWidth="1" />
        <line x1={xs[4]} y1={botY} x2={xs[4] + 44} y2={botY} stroke="#94A3B8" strokeWidth="1" />
        <DimLine x1={xs[4] + 34} y1={topY} x2={xs[4] + 34} y2={botY} label="L" labelDx={14} labelDy={4} />

        {/* Bay width dimensions L */}
        {xs.map((x, i) => (
          <line key={i} x1={x} y1={botY + 22} x2={x} y2={212} stroke="#94A3B8" strokeWidth="1" />
        ))}
        {[0, 1, 2, 3].map((i) => (
          <DimLine key={i} x1={xs[i]} y1={204} x2={xs[i + 1]} y2={204} label="L" labelDy={15} />
        ))}
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q.20 — Truss Joint B with Collinear Members AB-BC, Vertical BD & Load W
  // ---------------------------------------------------------------------------
  if (id === 'me18-q20') {
    // Joint B at (170, 114); angle 30° from vertical -> dx = r*sin(30°) = 0.5r, dy = r*cos(30°) = 0.866r
    // C at (170 + 48, 114 - 83) = (218, 31); A at (170 - 48, 114 + 83) = (122, 197); D at (170, 212)
    return (
      <svg
        viewBox="0 0 340 236"
        className={cls}
        fill="none"
        role="img"
        aria-label="Truss joint B where collinear inclined members AB and BC make 30 degrees with the vertical, vertical member BD extends downward, and vertical downward load W acts at B"
      >
        {/* Collinear members A-B-C */}
        <line x1="122" y1="197" x2="218" y2="31" stroke="#140404" strokeWidth="2.3" strokeLinecap="round" />

        {/* Vertical member B-D */}
        <line x1="170" y1="114" x2="170" y2="210" stroke="#140404" strokeWidth="2.3" strokeLinecap="round" />

        {/* Vertical downward load W acting onto joint B */}
        <line x1="170" y1="32" x2="170" y2="104" stroke="#DC2626" strokeWidth="2.4" />
        <ArrowHead x={170} y={108} angleDeg={90} color="#DC2626" len={8} halfW={3.6} />
        <text x="170" y="22" textAnchor="middle" fill="#DC2626" fontSize="14" fontWeight="700">W</text>

        {/* 30° angle arc between vertical load line and BC */}
        <path d="M170 68 A46 46 0 0 1 193 74.2" stroke="#B45309" strokeWidth="1.6" fill="none" />
        <text x="184" y="61" fill="#B45309" fontSize="12.5" fontWeight="700">30°</text>

        {/* Pin joint B */}
        <circle cx="170" cy="114" r="5" fill="#FFFFFF" stroke="#140404" strokeWidth="2" />
        <circle cx="170" cy="114" r="1.8" fill="#140404" />

        {/* Labels A, B, C, D */}
        <text x="110" y="204" textAnchor="end" fill="#140404" fontSize="13.5" fontWeight="700">A</text>
        <text x="184" y="120" fill="#140404" fontSize="13.5" fontWeight="700">B</text>
        <text x="228" y="34" fill="#140404" fontSize="13.5" fontWeight="700">C</text>
        <text x="170" y="226" textAnchor="middle" fill="#140404" fontSize="13.5" fontWeight="700">D</text>
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q21-(a) — Toggle Mechanism (Pinion 2, Gear+Arm 3, Links 4,5,6, Slider 7)
  // ---------------------------------------------------------------------------
  if (id === 'me18-q21a') {
    // Pinion 2: (146, 108) r=26; Gear 3: (196, 70) r=36 (dist = sqrt(50^2+38^2)=62.8 ~ 62)
    // Arm 3 tip pin: (238, 108); Common toggle pin (4-5-6): (194, 232)
    // Fixed pivot of link 5: (102, 272); Slider 7 pin: (332, 290)
    return (
      <svg
        viewBox="0 0 448 346"
        className={cls}
        fill="none"
        role="img"
        aria-label="Toggle mechanism with fixed frame 1, pinion wheel 2 meshing with gear wheel and rigid arm 3, pivoted links 4, 5, and 6 meeting at a common pin, and sliding element 7 inside fixed horizontal guide 1"
      >
        {/* Fixed horizontal guideway (1) for slider 7 */}
        <rect x="296" y="266" width="84" height="8" fill="#E2E8F0" stroke="#140404" strokeWidth="1.5" />
        <GroundHatch x1={296} x2={380} y={266} dir={-1} />
        <rect x="296" y="306" width="84" height="8" fill="#E2E8F0" stroke="#140404" strokeWidth="1.5" />
        <GroundHatch x1={296} x2={380} y={314} dir={1} />
        <text x="342" y="334" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="700">1</text>

        {/* Sliding element (7) */}
        <rect x="308" y="274" width="54" height="32" rx="3" fill="#CBD5E1" stroke="#140404" strokeWidth="1.8" />
        <line x1="274" y1="290" x2="386" y2="290" stroke="#64748B" strokeWidth="1.1" strokeDasharray="5 3 2 3" />
        <text x="351" y="287" fill="#140404" fontSize="12" fontWeight="700">7</text>

        {/* Gear wheel (3) and rigidly fitted Arm (3) */}
        {/* Rigid arm extending down-right from gear center */}
        <line x1="196" y1="70" x2="238" y2="108" stroke="#140404" strokeWidth="14" strokeLinecap="round" />
        <line x1="196" y1="70" x2="238" y2="108" stroke="#E2E8F0" strokeWidth="10" strokeLinecap="round" />

        {/* Gear wheel circle (3) */}
        <circle cx="196" cy="70" r="36" fill="#F1F5F9" stroke="#140404" strokeWidth="2" />
        <circle cx="196" cy="70" r="30" stroke="#64748B" strokeWidth="1.1" strokeDasharray="4 3" />
        <text x="208" y="56" fill="#140404" fontSize="12.5" fontWeight="700">3</text>
        <text x="228" y="102" fill="#140404" fontSize="12" fontWeight="700">3</text>

        {/* Fixed bearing (1) on gear 3 */}
        <polygon points="196,70 185,82 207,82" fill="#FFFFFF" stroke="#140404" strokeWidth="1.4" />
        <GroundHatch x1={179} x2={213} y={82} dir={1} />
        <circle cx="196" cy="70" r="4.5" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <circle cx="196" cy="70" r="1.8" fill="#140404" />
        <text x="196" y="99" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="700">1</text>

        {/* Pinion wheel (2) */}
        <circle cx="146" cy="108" r="26" fill="#FEF3C7" stroke="#140404" strokeWidth="2" />
        <circle cx="146" cy="108" r="21" stroke="#B45309" strokeWidth="1.1" strokeDasharray="3 3" />
        <text x="132" y="99" fill="#140404" fontSize="12.5" fontWeight="700">2</text>

        {/* Fixed bearing (1) on pinion 2 */}
        <polygon points="146,108 136,119 156,119" fill="#FFFFFF" stroke="#140404" strokeWidth="1.4" />
        <GroundHatch x1={131} x2={161} y={119} dir={1} />
        <circle cx="146" cy="108" r="4.5" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <circle cx="146" cy="108" r="1.8" fill="#140404" />
        <text x="142" y="133" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="700">1</text>

        {/* Fixed pivot (1) for link 5 at (102, 272) */}
        <polygon points="102,272 90,286 114,286" fill="#E2E8F0" stroke="#140404" strokeWidth="1.5" />
        <GroundHatch x1={82} x2={122} y={286} dir={1} />
        <text x="96" y="305" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="700">1</text>

        {/* Links 4, 5, 6 drawn as rounded engineering bars */}
        {/* Link 4: (238,108) -> (194,232) */}
        <line x1="238" y1="108" x2="194" y2="232" stroke="#140404" strokeWidth="12" strokeLinecap="round" />
        <line x1="238" y1="108" x2="194" y2="232" stroke="#F8FAFC" strokeWidth="8.5" strokeLinecap="round" />
        <text x="202" y="174" fill="#140404" fontSize="12.5" fontWeight="700">4</text>

        {/* Link 5: (102,272) -> (194,232) */}
        <line x1="102" y1="272" x2="194" y2="232" stroke="#140404" strokeWidth="12" strokeLinecap="round" />
        <line x1="102" y1="272" x2="194" y2="232" stroke="#F8FAFC" strokeWidth="8.5" strokeLinecap="round" />
        <text x="142" y="242" fill="#140404" fontSize="12.5" fontWeight="700">5</text>

        {/* Link 6: (194,232) -> (332,290) */}
        <line x1="194" y1="232" x2="332" y2="290" stroke="#140404" strokeWidth="12" strokeLinecap="round" />
        <line x1="194" y1="232" x2="332" y2="290" stroke="#F8FAFC" strokeWidth="8.5" strokeLinecap="round" />
        <text x="268" y="251" fill="#140404" fontSize="12.5" fontWeight="700">6</text>

        {/* Revolute Pin Joints */}
        {[
          { x: 238, y: 108 },
          { x: 194, y: 232 },
          { x: 102, y: 272 },
          { x: 332, y: 290 }
        ].map((p, i) => (
          <g key={i}>
            <circle cx={p.x} cy={p.y} r="5.5" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
            <circle cx={p.x} cy={p.y} r="2.5" fill="#140404" />
          </g>
        ))}

        {/* Descriptive Callouts */}
        <text x="42" y="102" fill="#140404" fontSize="12" fontWeight="600">Pinion wheel</text>
        <text x="242" y="42" fill="#140404" fontSize="12" fontWeight="600">Gear wheel</text>
        <text x="248" y="88" fill="#140404" fontSize="12" fontWeight="600">Arm</text>
        <text x="194" y="332" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="700">
          Toggle mechanism
        </text>
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q21-(b) — Rotating Crank-Cylinder Actuator with Sliding Piston Rod AB
  // ---------------------------------------------------------------------------
  if (id === 'me18-q21b') {
    // Exact geometry (800 px/m): O=(236, 232), B=(236, 72), A=(166.7, 192)
    // Angle AOB = 60°, Angle OBA = 30°, Angle OAB = 90°!
    // Vector O->A = (-69.28, -40); Vector A->B = (+69.28, -120)
    return (
      <svg
        viewBox="0 0 396 296"
        className={cls}
        fill="none"
        role="img"
        aria-label="Crank OA of length 100 mm rotating clockwise at 4 rad/s about fixed pivot O with rigidly attached perpendicular cylinder and piston rod AB sliding outwards at 0.1 m/s; OB is vertical, angle AOB is 60 degrees, and AB makes 30 degrees with vertical"
      >
        {/* Fixed pivot base under O(236, 232) */}
        <polygon points="236,232 214,264 258,264" fill="#CBD5E1" stroke="#140404" strokeWidth="1.7" />
        <GroundHatch x1={194} x2={278} y={264} dir={1} />

        {/* Vertical centerline O-B */}
        <line x1="236" y1="36" x2="236" y2="274" stroke="#64748B" strokeWidth="1.3" strokeDasharray="6 3 2 3" />

        {/* Rigid Crank OA + Cylinder body (drawn along local frame at A(166.7, 192)) */}
        {/* Crank arm O(236,232) to A(166.7,192) */}
        <g transform="translate(236, 232) rotate(-150)">
          <rect x="0" y="-13" width="84" height="26" rx="10" fill="#CBD5E1" stroke="#140404" strokeWidth="1.8" />
        </g>

        {/* Cylinder shell attached rigidly at 90° to OA along AB (angle -60° from +x) */}
        <g transform="translate(166.7, 192) rotate(-60)">
          {/* Outer cylinder barrel extending from -26 to +98 along AB */}
          <rect x="-28" y="-16" width="124" height="32" rx="10" fill="#E2E8F0" stroke="#140404" strokeWidth="1.8" />
          {/* Inner cylinder cavity */}
          <rect x="-18" y="-10" width="114" height="20" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.3" />
          {/* Piston head inside cylinder at A (x=0) */}
          <rect x="-12" y="-9.5" width="18" height="19" rx="2" fill="#94A3B8" stroke="#140404" strokeWidth="1.4" />
          {/* Piston rod extending from A (x=0) to B (x=138.6) */}
          <rect x="6" y="-4" width="132.6" height="8" fill="#CBD5E1" stroke="#140404" strokeWidth="1.5" />
          {/* End cap / collar at B */}
          <rect x="131" y="-11" width="12" height="22" rx="3" fill="#94A3B8" stroke="#140404" strokeWidth="1.5" />
        </g>

        {/* Centerlines of OA and AB */}
        <line x1="126" y1="168.5" x2="274" y2="254" stroke="#64748B" strokeWidth="1.1" strokeDasharray="5 3 2 3" />
        <line x1="148" y1="224" x2="252" y2="44" stroke="#64748B" strokeWidth="1.1" strokeDasharray="5 3 2 3" />

        {/* Pivot hub O */}
        <circle cx="236" cy="232" r="19" fill="#CBD5E1" stroke="#140404" strokeWidth="1.8" />
        <circle cx="236" cy="232" r="8" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <circle cx="236" cy="232" r="2.5" fill="#140404" />
        <text x="262" y="238" fill="#140404" fontSize="13.5" fontWeight="700">O</text>

        {/* Points A and B */}
        <circle cx="166.7" cy="192" r="3.5" fill="#140404" />
        <text x="140" y="198" textAnchor="end" fill="#140404" fontSize="13" fontWeight="700">A</text>

        <circle cx="236" cy="72" r="3.5" fill="#140404" />
        <text x="252" y="68" fill="#140404" fontSize="13.5" fontWeight="700">B</text>

        {/* Angle 60° between OA and vertical OB */}
        <path d="M236 184 A48 48 0 0 0 194.4 208" stroke="#B45309" strokeWidth="1.5" fill="none" />
        <text x="212" y="191" textAnchor="end" fill="#B45309" fontSize="12" fontWeight="700">60°</text>

        {/* Angle 30° between AB and vertical OB at B */}
        <path d="M236 122 A50 50 0 0 1 211 115.3" stroke="#B45309" strokeWidth="1.5" fill="none" />
        <text x="225" y="136" textAnchor="start" fill="#B45309" fontSize="12" fontWeight="700">30°</text>

        {/* Clockwise 4 rad/s rotation arrow about O */}
        <path d="M214 196 A44 44 0 0 1 273 212" stroke="#DC2626" strokeWidth="1.9" fill="none" />
        <ArrowHead x={275} y={215} angleDeg={64} color="#DC2626" len={6.5} halfW={3} />
        <text x="284" y="216" fill="#DC2626" fontSize="12.5" fontWeight="700">4 rad/s</text>

        {/* Outward sliding velocity arrow 0.1 m/s parallel to piston rod AB */}
        <line x1="184" y1="114" x2="210" y2="69" stroke="#2563EB" strokeWidth="2" />
        <ArrowHead x={212} y={66} angleDeg={-60} color="#2563EB" len={6.5} halfW={3} />
        <text x="180" y="88" textAnchor="end" fill="#2563EB" fontSize="12" fontWeight="700">
          0.1 m/s
        </text>

        {/* Callouts */}
        <text x="136" y="132" textAnchor="end" fill="#140404" fontSize="11.5" fontWeight="600">Piston rod</text>
        <line x1="140" y1="128" x2="196" y2="128" stroke="#475569" strokeWidth="1.1" />

        <text x="128" y="168" textAnchor="end" fill="#140404" fontSize="11.5" fontWeight="600">Cylinder</text>
        <line x1="132" y1="165" x2="164" y2="165" stroke="#475569" strokeWidth="1.1" />

        <text x="182" y="244" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="600">Crank</text>
        <line x1="186" y1="232" x2="196" y2="214" stroke="#475569" strokeWidth="1.1" />

        <rect x="28" y="252" width="102" height="26" rx="6" fill="#FAFAFA" stroke="rgba(0,0,0,0.14)" strokeWidth="1.2" />
        <text x="79" y="269" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="700">
          OA = 100 mm
        </text>
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q22 — Slotted Lever OA (at 45°, 2 rad/s CW) Driving 20 kg Slider with Force P = 2 kN
  // ---------------------------------------------------------------------------
  // Pivot O at (276, 232); Pin Q at 45° up-left: Q = (276 - 120, 232 - 120) = (156, 112)
  // Lever end A extends beyond Q to (112, 68)
  return (
    <svg
      viewBox="0 0 436 286"
      className={cls}
      fill="none"
      role="img"
      aria-label="Slotted lever OA inclined at 45 degrees up-left from fixed pivot O rotating clockwise at 2 rad/s, engaging pin Q on a 20 kg slider inside a horizontal fixed guide with opposing leftward horizontal force P = 2 kN and OQ = 2 m"
    >
      {/* Horizontal fixed guide walls */}
      <rect x="92" y="92" width="134" height="6" fill="#E2E8F0" stroke="#140404" strokeWidth="1.4" />
      <GroundHatch x1={92} x2={226} y={92} dir={-1} />
      <rect x="92" y="126" width="134" height="6" fill="#E2E8F0" stroke="#140404" strokeWidth="1.4" />
      <GroundHatch x1={92} x2={226} y={132} dir={1} />

      {/* Horizontal guide centerline */}
      <line x1="80" y1="112" x2="348" y2="112" stroke="#64748B" strokeWidth="1.1" strokeDasharray="6 3 2 3" />

      {/* Slider block (mass = 20 kg) centered at Q(156, 112) */}
      <rect x="128" y="98" width="56" height="28" rx="3" fill="#CBD5E1" stroke="#140404" strokeWidth="1.8" />

      {/* Fixed base support under pivot O(276, 232) */}
      <polygon points="276,232 256,256 296,256" fill="#E2E8F0" stroke="#140404" strokeWidth="1.6" />
      <GroundHatch x1={236} x2={316} y={256} dir={1} />

      {/* Slotted lever OA at 45° up-left (-135° from +x) */}
      <g transform="translate(276, 232) rotate(-135)">
        <path
          d="M0 -13 H226 A13 13 0 0 1 226 13 H0 A13 13 0 0 1 0 -13 Z"
          fill="#E2E8F0"
          fillOpacity="0.82"
          stroke="#140404"
          strokeWidth="1.8"
        />
        <rect x="36" y="-5.5" width="184" height="11" rx="5.5" fill="#FFFFFF" stroke="#140404" strokeWidth="1.4" />
      </g>

      {/* Lever centerline */}
      <line x1="292" y1="248" x2="104" y2="60" stroke="#64748B" strokeWidth="1.1" strokeDasharray="6 3 2 3" />

      {/* Vertical centerline through O */}
      <line x1="276" y1="146" x2="276" y2="262" stroke="#64748B" strokeWidth="1.2" strokeDasharray="6 3 2 3" />

      {/* Pivot hub O */}
      <circle cx="276" cy="232" r="14" fill="#F8FAFC" stroke="#140404" strokeWidth="1.8" />
      <circle cx="276" cy="232" r="4" fill="#140404" />
      <text x="254" y="246" textAnchor="end" fill="#140404" fontSize="13.5" fontWeight="700">O</text>
      <text x="98" y="60" textAnchor="end" fill="#140404" fontSize="13.5" fontWeight="700">A</text>

      {/* Pin Q */}
      <circle cx="156" cy="112" r="5.5" fill="#140404" />
      <text x="142" y="148" textAnchor="end" fill="#140404" fontSize="13" fontWeight="700">Q</text>

      {/* Horizontal opposing force P = 2 kN (pointing LEFT onto right face of slider) */}
      <line x1="290" y1="112" x2="190" y2="112" stroke="#DC2626" strokeWidth="2.3" />
      <ArrowHead x={186} y={112} angleDeg={180} color="#DC2626" len={7.5} halfW={3.5} />
      <text x="260" y="102" textAnchor="middle" fill="#DC2626" fontSize="12.5" fontWeight="700">
        P = 2 kN
      </text>

      {/* 45° angle arc between lever OA and vertical through O */}
      <path d="M276 182 A50 50 0 0 0 240.6 196.6" stroke="#B45309" strokeWidth="1.6" fill="none" />
      <text x="262" y="176" textAnchor="end" fill="#B45309" fontSize="12" fontWeight="700">45°</text>

      {/* Clockwise angular speed arrow 2 rad/s */}
      <path d="M238 172 A64 64 0 0 1 304 174" stroke="#2563EB" strokeWidth="1.9" fill="none" />
      <ArrowHead x={307} y={176} angleDeg={32} color="#2563EB" len={6.5} halfW={3} />
      <text x="316" y="180" fill="#2563EB" fontSize="12.5" fontWeight="700">2 rad/s</text>

      {/* Callouts */}
      <text x="236" y="42" fill="#140404" fontSize="12" fontWeight="700">Slider</text>
      <text x="236" y="57" fill="#475569" fontSize="11.5" fontWeight="600">mass = 20 kg</text>
      <line x1="230" y1="48" x2="176" y2="98" stroke="#475569" strokeWidth="1.2" />
      <ArrowHead x={174} y={100} angleDeg={135} color="#475569" len={5.5} halfW={2.4} />

      <text x="166" y="64" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="600">Pin Q</text>
      <line x1="166" y1="69" x2="158" y2="104" stroke="#475569" strokeWidth="1.1" />
      <ArrowHead x={157} y={106} angleDeg={103} color="#475569" len={5} halfW={2.2} />

      {/* Given OQ = 2 m badge */}
      <rect x="86" y="200" width="90" height="26" rx="7" fill="#FAFAFA" stroke="rgba(0,0,0,0.14)" strokeWidth="1.2" />
      <text x="131" y="217" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
        OQ = 2 m
      </text>
    </svg>
  );
}
