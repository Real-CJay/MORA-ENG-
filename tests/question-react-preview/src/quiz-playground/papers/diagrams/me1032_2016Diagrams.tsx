import type { DiagramComponentProps } from '../../types';

function heightClass(size: DiagramComponentProps['size']) {
  if (size === 'large') return 'max-h-[72vh] w-auto max-w-full';
  if (size === 'compact') return 'max-h-[230px] w-auto max-w-full';
  if (size === 'option') return 'max-h-[120px] w-auto max-w-full';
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
  color = '#475569',
  fontSize = 11.5
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label: string;
  labelDx?: number;
  labelDy?: number;
  color?: string;
  fontSize?: number;
}) {
  const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  const mx = (x1 + x2) / 2 + labelDx;
  const my = (y1 + y2) / 2 + labelDy;
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="1.2" />
      <ArrowHead x={x1} y={y1} angleDeg={angle + 180} color={color} len={6} halfW={2.6} />
      <ArrowHead x={x2} y={y2} angleDeg={angle} color={color} len={6} halfW={2.6} />
      <text x={mx} y={my} textAnchor="middle" fill="#140404" fontSize={fontSize} fontWeight="600">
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

export function Me1032_2016Diagram({ id, size = 'question' }: DiagramComponentProps) {
  const cls = `mx-auto ${heightClass(size)}`;

  // ---------------------------------------------------------------------------
  // Figure Q.1 — L-shaped plane area (60 mm × 80 mm, 20 mm thick) in X-Y plane
  // ---------------------------------------------------------------------------
  if (id === 'me15-q1') {
    // Scale: 1 mm = 2.4 px -> 80 mm = 192 px, 60 mm = 144 px, 20 mm = 48 px
    // Origin O at (90, 202)
    return (
      <svg
        viewBox="0 0 390 255"
        className={cls}
        fill="none"
        role="img"
        aria-label="L-shaped plane area in the first quadrant with vertical leg 60 mm high by 20 mm wide and horizontal leg 80 mm wide by 20 mm high"
      >
        <defs>
          <pattern id="me15-q1-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="7" stroke="#94A3B8" strokeWidth="1.1" />
          </pattern>
        </defs>

        {/* L-section fill & hatch */}
        <path
          d="M90 58 H138 V154 H282 V202 H90 Z"
          fill="#FEF3C7"
          stroke="#140404"
          strokeWidth="2"
          strokeLinejoin="miter"
        />
        <path d="M90 58 H138 V154 H282 V202 H90 Z" fill="url(#me15-q1-hatch)" />
        {/* Faint subdivision guide */}
        <line x1="138" y1="154" x2="138" y2="202" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />

        {/* Coordinate axes X and Y */}
        <line x1="90" y1="202" x2="340" y2="202" stroke="#140404" strokeWidth="1.7" />
        <ArrowHead x={343} y={202} angleDeg={0} />
        <text x="352" y="206" fill="#140404" fontSize="13.5" fontWeight="700">X</text>

        <line x1="90" y1="202" x2="90" y2="24" stroke="#140404" strokeWidth="1.7" />
        <ArrowHead x={90} y={21} angleDeg={-90} />
        <text x="74" y="28" fill="#140404" fontSize="13.5" fontWeight="700">Y</text>

        <circle cx="90" cy="202" r="3" fill="#140404" />
        <text x="74" y="216" fill="#140404" fontSize="13" fontWeight="700">O</text>

        {/* Dimensions */}
        <DimLine x1={62} y1={58} x2={62} y2={202} label="60" labelDx={-16} labelDy={4} />
        <DimLine x1={90} y1={42} x2={138} y2={42} label="20" labelDy={-8} />
        <DimLine x1={90} y1={226} x2={282} y2={226} label="80" labelDy={16} />
        <DimLine x1={302} y1={154} x2={302} y2={202} label="20" labelDx={16} labelDy={4} />

        {/* Units note */}
        <text x="278" y="88" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="600">
          (All dimensions are in mm)
        </text>
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q.2 — Cantilever beam AB (4 m + 2 m) with CCW 20 kNm at C & 4 kN at B
  // ---------------------------------------------------------------------------
  if (id === 'me15-q2') {
    return (
      <svg
        viewBox="0 0 430 198"
        className={cls}
        fill="none"
        role="img"
        aria-label="Cantilever beam AB fixed at A, length 6 m, with a 20 kNm counter-clockwise couple at C (4 m from A) and a 4 kN downward point load at free end B"
      >
        {/* Fixed wall at A */}
        <VertWallHatch x={72} y1={56} y2={140} side={-1} />
        <text x="48" y="104" fill="#140404" fontSize="13.5" fontWeight="700">A</text>

        {/* Cantilever beam AB */}
        <rect x="72" y="95" width="276" height="8" rx="1.5" fill="#CBD5E1" stroke="#140404" strokeWidth="1.8" />

        {/* Point C at x = 72 + 184 = 256 (4 m) */}
        <circle cx="256" cy="99" r="3" fill="#140404" />
        <text x="242" y="124" fill="#140404" fontSize="13.5" fontWeight="700">C</text>

        {/* Counter-clockwise 20 kNm couple at C (exact arrow sense as Figure Q.2) */}
        <path
          d="M258 124 A25 25 0 1 0 250 74"
          stroke="#DC2626"
          strokeWidth="2.1"
          fill="none"
        />
        <ArrowHead x={246} y={74} angleDeg={175} color="#DC2626" len={7.5} halfW={3.4} />
        <text x="244" y="54" textAnchor="middle" fill="#DC2626" fontSize="13" fontWeight="700">
          20 kNm
        </text>

        {/* Downward 4 kN point load at free end B (x = 348) */}
        <line x1="348" y1="46" x2="348" y2="91" stroke="#DC2626" strokeWidth="2.2" />
        <ArrowHead x={348} y={94} angleDeg={90} color="#DC2626" len={7.5} halfW={3.4} />
        <text x="348" y="36" textAnchor="middle" fill="#DC2626" fontSize="13" fontWeight="700">
          4 kN
        </text>
        <text x="362" y="104" fill="#140404" fontSize="13.5" fontWeight="700">B</text>

        {/* Witness lines & span dimensions */}
        <line x1="72" y1="142" x2="72" y2="170" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="3 3" />
        <line x1="256" y1="130" x2="256" y2="170" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="3 3" />
        <line x1="348" y1="106" x2="348" y2="170" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="3 3" />

        <DimLine x1={72} y1={160} x2={256} y2={160} label="4 m" labelDy={16} />
        <DimLine x1={256} y1={160} x2={348} y2={160} label="2 m" labelDy={16} />
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q.4 — Regular hexagonal plane area of side a with centroidal X & Y axes
  // ---------------------------------------------------------------------------
  if (id === 'me15-q4') {
    // Center C=(180, 126), circumradius R = 74 px -> flat top & bottom edges of length 74 px
    // Vertices: (254,126), (217,61.9), (143,61.9), (106,126), (143,190.1), (217,190.1)
    return (
      <svg
        viewBox="0 0 360 250"
        className={cls}
        fill="none"
        role="img"
        aria-label="Regular hexagonal plane area of side a with centroid C and orthogonal centroidal axes X and Y"
      >
        <defs>
          <pattern id="me15-q4-dots" width="8" height="8" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="0.9" fill="#94A3B8" />
            <circle cx="6" cy="6" r="0.9" fill="#94A3B8" />
          </pattern>
        </defs>

        <polygon
          points="254,126 217,61.9 143,61.9 106,126 143,190.1 217,190.1"
          fill="#FEF3C7"
          stroke="#140404"
          strokeWidth="2"
          strokeLinejoin="miter"
        />
        <polygon
          points="254,126 217,61.9 143,61.9 106,126 143,190.1 217,190.1"
          fill="url(#me15-q4-dots)"
        />

        {/* Centroidal X-axis */}
        <line x1="76" y1="126" x2="296" y2="126" stroke="#0284C7" strokeWidth="1.7" strokeDasharray="6 3" />
        <ArrowHead x={299} y={126} angleDeg={0} color="#0284C7" />
        <text x="308" y="130" fill="#0284C7" fontSize="13.5" fontWeight="700">X</text>

        {/* Centroidal Y-axis */}
        <line x1="180" y1="212" x2="180" y2="28" stroke="#0284C7" strokeWidth="1.7" strokeDasharray="6 3" />
        <ArrowHead x={180} y={25} angleDeg={-90} color="#0284C7" />
        <text x="164" y="31" fill="#0284C7" fontSize="13.5" fontWeight="700">Y</text>

        {/* Centroid C */}
        <circle cx="180" cy="126" r="3.6" fill="#140404" />
        <text x="165" y="143" fill="#140404" fontSize="13" fontWeight="700">C</text>

        {/* Side dimension a */}
        <line x1="143" y1="194" x2="143" y2="220" stroke="#94A3B8" strokeWidth="1" />
        <line x1="217" y1="194" x2="217" y2="220" stroke="#94A3B8" strokeWidth="1" />
        <DimLine x1={143} y1={212} x2={217} y2={212} label="a" labelDy={16} />
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q.5 — Symmetric Trapezoid (top 4 cm, base 3+4+3 = 10 cm, height 6 cm)
  // ---------------------------------------------------------------------------
  if (id === 'me15-q5') {
    // Scale: 1 cm = 22 px -> base = 220 px (x=90..310), top = 88 px (x=156..244), height = 132 px (y=58..190)
    return (
      <svg
        viewBox="0 0 420 245"
        className={cls}
        fill="none"
        role="img"
        aria-label="Symmetric trapezoid of top width 4 cm, bottom width 10 cm (3 cm + 4 cm + 3 cm), and height 6 cm resting on base B-B"
      >
        <defs>
          <pattern id="me15-q5-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#94A3B8" strokeWidth="1.1" />
          </pattern>
        </defs>

        <polygon
          points="156,58 244,58 310,190 90,190"
          fill="#E2E8F0"
          stroke="#140404"
          strokeWidth="2"
          strokeLinejoin="miter"
        />
        <polygon points="156,58 244,58 310,190 90,190" fill="url(#me15-q5-hatch)" />

        {/* Vertical dashed construction lines showing 3 + 4 + 3 breakdown */}
        <line x1="156" y1="58" x2="156" y2="218" stroke="#64748B" strokeWidth="1.1" strokeDasharray="4 3" />
        <line x1="244" y1="58" x2="244" y2="218" stroke="#64748B" strokeWidth="1.1" strokeDasharray="4 3" />

        {/* Base line B-B */}
        <line x1="50" y1="190" x2="352" y2="190" stroke="#B45309" strokeWidth="1.6" strokeDasharray="6 4" />
        <text x="36" y="194" fill="#B45309" fontSize="13.5" fontWeight="700">B</text>
        <text x="360" y="194" fill="#B45309" fontSize="13.5" fontWeight="700">B</text>

        {/* Top width 4 cm */}
        <DimLine x1={156} y1={38} x2={244} y2={38} label="4 cm" labelDy={-8} />

        {/* Height 6 cm */}
        <line x1="248" y1="58" x2="348" y2="58" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="3 3" />
        <DimLine x1={336} y1={58} x2={336} y2={190} label="6 cm" labelDx={24} labelDy={4} />

        {/* Bottom dimensions 3 cm, 4 cm, 3 cm */}
        <line x1="90" y1="194" x2="90" y2="218" stroke="#94A3B8" strokeWidth="1" />
        <line x1="310" y1="194" x2="310" y2="218" stroke="#94A3B8" strokeWidth="1" />
        <DimLine x1={90} y1={212} x2={156} y2={212} label="3 cm" labelDy={16} />
        <DimLine x1={156} y1={212} x2={244} y2={212} label="4 cm" labelDy={16} />
        <DimLine x1={244} y1={212} x2={310} y2={212} label="3 cm" labelDy={16} />
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Q.6 Option Diagrams (A)–(E) — Four 10 mm × 150 mm Welded Steel Plates
  // ---------------------------------------------------------------------------
  if (id === 'me15-q6-a') {
    return (
      <svg viewBox="0 0 180 120" className={cls} fill="none" role="img" aria-label="Option A: Two vertical side plates with two horizontal web plates spaced symmetrically apart across centroidal axis X-X">
        {/* Two vertical plates (10x150 scaled to 9x84) */}
        <rect x="38" y="18" width="9" height="84" fill="#CBD5E1" stroke="#140404" strokeWidth="1.5" />
        <rect x="133" y="18" width="9" height="84" fill="#CBD5E1" stroke="#140404" strokeWidth="1.5" />
        {/* Two horizontal plates spaced apart symmetrically about y=60 */}
        <rect x="47" y="42" width="86" height="9" fill="#CBD5E1" stroke="#140404" strokeWidth="1.5" />
        <rect x="47" y="69" width="86" height="9" fill="#CBD5E1" stroke="#140404" strokeWidth="1.5" />
        {/* Centroidal axis X-X */}
        <line x1="18" y1="60" x2="162" y2="60" stroke="#0284C7" strokeWidth="1.3" strokeDasharray="4 3" />
        <text x="10" y="64" fill="#0284C7" fontSize="11" fontWeight="700">X</text>
        <text x="166" y="64" fill="#0284C7" fontSize="11" fontWeight="700">X</text>
      </svg>
    );
  }

  if (id === 'me15-q6-b') {
    return (
      <svg viewBox="0 0 180 120" className={cls} fill="none" role="img" aria-label="Option B: Two vertical side plates with two horizontal web plates welded directly touching along centroidal axis X-X">
        <rect x="38" y="18" width="9" height="84" fill="#CBD5E1" stroke="#140404" strokeWidth="1.5" />
        <rect x="133" y="18" width="9" height="84" fill="#CBD5E1" stroke="#140404" strokeWidth="1.5" />
        {/* Two horizontal plates touching directly along y=60 */}
        <rect x="47" y="51" width="86" height="9" fill="#CBD5E1" stroke="#140404" strokeWidth="1.5" />
        <rect x="47" y="60" width="86" height="9" fill="#CBD5E1" stroke="#140404" strokeWidth="1.5" />
        <line x1="18" y1="60" x2="162" y2="60" stroke="#0284C7" strokeWidth="1.3" strokeDasharray="4 3" />
        <text x="10" y="64" fill="#0284C7" fontSize="11" fontWeight="700">X</text>
        <text x="166" y="64" fill="#0284C7" fontSize="11" fontWeight="700">X</text>
      </svg>
    );
  }

  if (id === 'me15-q6-c') {
    return (
      <svg viewBox="0 0 180 120" className={cls} fill="none" role="img" aria-label="Option C: Closed box section with two horizontal plates fitted flush between the top and bottom edges of the two vertical side plates">
        <rect x="38" y="18" width="9" height="84" fill="#CBD5E1" stroke="#140404" strokeWidth="1.5" />
        <rect x="133" y="18" width="9" height="84" fill="#CBD5E1" stroke="#140404" strokeWidth="1.5" />
        <rect x="47" y="18" width="86" height="9" fill="#CBD5E1" stroke="#140404" strokeWidth="1.5" />
        <rect x="47" y="93" width="86" height="9" fill="#CBD5E1" stroke="#140404" strokeWidth="1.5" />
        <line x1="18" y1="60" x2="162" y2="60" stroke="#0284C7" strokeWidth="1.3" strokeDasharray="4 3" />
        <text x="10" y="64" fill="#0284C7" fontSize="11" fontWeight="700">X</text>
        <text x="166" y="64" fill="#0284C7" fontSize="11" fontWeight="700">X</text>
      </svg>
    );
  }

  if (id === 'me15-q6-d') {
    return (
      <svg viewBox="0 0 180 120" className={cls} fill="none" role="img" aria-label="Option D: Closed box section with two horizontal plates welded completely outside the top and bottom ends of the two vertical plates">
        <rect x="44" y="18" width="9" height="84" fill="#CBD5E1" stroke="#140404" strokeWidth="1.5" />
        <rect x="127" y="18" width="9" height="84" fill="#CBD5E1" stroke="#140404" strokeWidth="1.5" />
        <rect x="44" y="9" width="92" height="9" fill="#CBD5E1" stroke="#140404" strokeWidth="1.5" />
        <rect x="44" y="102" width="92" height="9" fill="#CBD5E1" stroke="#140404" strokeWidth="1.5" />
        <line x1="18" y1="60" x2="162" y2="60" stroke="#0284C7" strokeWidth="1.3" strokeDasharray="4 3" />
        <text x="10" y="64" fill="#0284C7" fontSize="11" fontWeight="700">X</text>
        <text x="166" y="64" fill="#0284C7" fontSize="11" fontWeight="700">X</text>
      </svg>
    );
  }

  if (id === 'me15-q6-e') {
    return (
      <svg viewBox="0 0 180 120" className={cls} fill="none" role="img" aria-label="Option E: Double-web I-section with two closely spaced vertical webs welded between overhanging top and bottom horizontal flange plates">
        <rect x="74" y="18" width="9" height="84" fill="#CBD5E1" stroke="#140404" strokeWidth="1.5" />
        <rect x="97" y="18" width="9" height="84" fill="#CBD5E1" stroke="#140404" strokeWidth="1.5" />
        <rect x="44" y="9" width="92" height="9" fill="#CBD5E1" stroke="#140404" strokeWidth="1.5" />
        <rect x="44" y="102" width="92" height="9" fill="#CBD5E1" stroke="#140404" strokeWidth="1.5" />
        <line x1="18" y1="60" x2="162" y2="60" stroke="#0284C7" strokeWidth="1.3" strokeDasharray="4 3" />
        <text x="10" y="64" fill="#0284C7" fontSize="11" fontWeight="700">X</text>
        <text x="166" y="64" fill="#0284C7" fontSize="11" fontWeight="700">X</text>
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q.7-9 — L-shaped plane area (5 cm × 3 cm, 1 cm thick) & Centroid C
  // ---------------------------------------------------------------------------
  if (id === 'me15-q7-9') {
    // Scale: 1 cm = 36 px -> height 5 cm = 180 px, width 3 cm = 108 px, thick 1 cm = 36 px
    // Origin at (96, 224) -> top at y=44, right at x=204
    // Centroid C(0.93, 1.93) -> (96 + 33.5, 224 - 69.5) = (129.5, 154.5); placed cleanly at (146, 154) with callout matching paper
    return (
      <svg
        viewBox="0 0 385 268"
        className={cls}
        fill="none"
        role="img"
        aria-label="L-shaped plane area 5 cm high by 3 cm wide with 1 cm leg thickness along X and Y axes, showing centroid C at (0.93, 1.93) and centroidal axes X' and Y'"
      >
        <defs>
          <pattern id="me15-q7-dots" width="7" height="7" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="0.9" fill="#94A3B8" />
            <circle cx="5.5" cy="5.5" r="0.9" fill="#94A3B8" />
          </pattern>
        </defs>

        {/* L-section */}
        <path
          d="M96 44 H132 V188 H204 V224 H96 Z"
          fill="#FEF3C7"
          stroke="#140404"
          strokeWidth="2"
          strokeLinejoin="miter"
        />
        <path d="M96 44 H132 V188 H204 V224 H96 Z" fill="url(#me15-q7-dots)" />
        <line x1="132" y1="188" x2="132" y2="224" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />

        {/* X and Y axes */}
        <line x1="96" y1="224" x2="292" y2="224" stroke="#140404" strokeWidth="1.7" />
        <ArrowHead x={295} y={224} angleDeg={0} />
        <text x="303" y="228" fill="#140404" fontSize="13.5" fontWeight="700">X</text>

        <line x1="96" y1="224" x2="96" y2="18" stroke="#140404" strokeWidth="1.7" />
        <ArrowHead x={96} y={15} angleDeg={-90} />
        <text x="80" y="22" fill="#140404" fontSize="13.5" fontWeight="700">Y</text>

        {/* Centroid C(0.93, 1.93) and centroidal X', Y' axes */}
        <circle cx="129.5" cy="154.5" r="3.6" fill="#0284C7" />
        <line x1="129.5" y1="154.5" x2="212" y2="154.5" stroke="#0284C7" strokeWidth="1.6" />
        <ArrowHead x={215} y={154.5} angleDeg={0} color="#0284C7" len={6} halfW={2.8} />
        <text x="222" y="158" fill="#0284C7" fontSize="13" fontWeight="700">X&apos;</text>

        <line x1="129.5" y1="154.5" x2="129.5" y2="86" stroke="#0284C7" strokeWidth="1.6" />
        <ArrowHead x={129.5} y={83} angleDeg={-90} color="#0284C7" len={6} halfW={2.8} />
        <text x="138" y="88" fill="#0284C7" fontSize="13" fontWeight="700">Y&apos;</text>

        <text x="142" y="172" fill="#0369A1" fontSize="12" fontWeight="700">C (0.93, 1.93)</text>

        {/* Dimensions */}
        <DimLine x1={68} y1={44} x2={68} y2={224} label="5" labelDx={-14} labelDy={4} />
        <DimLine x1={96} y1={30} x2={132} y2={30} label="1" labelDy={-8} />
        <DimLine x1={96} y1={244} x2={204} y2={244} label="3" labelDy={16} />
        <DimLine x1={222} y1={188} x2={222} y2={224} label="1" labelDx={14} labelDy={4} />

        {/* Units note */}
        <text x="295" y="102" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="600">
          (All dimensions are in cm)
        </text>
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q.11-12 — Shear Force Diagram (8 m beam: +420 to +220, drop to -80 to -560 N)
  // ---------------------------------------------------------------------------
  if (id === 'me15-q11-12') {
    // Baseline y = 112; scale: 1 N = 0.165 px -> +420 -> y=42.7, +220 -> y=75.7, -80 -> y=125.2, -560 -> y=204.4
    // Span x = 76 to 356 (midspan x = 216, each 4 m = 140 px)
    return (
      <svg
        viewBox="0 0 440 265"
        className={cls}
        fill="none"
        role="img"
        aria-label="Shear force diagram of an 8 m simply supported beam decreasing linearly from 420 N to 220 N over the left 4 m, dropping vertically to -80 N at midspan, and decreasing linearly to -560 N at the right end"
      >
        <defs>
          <pattern id="me15-q11-vert" width="6" height="8" patternUnits="userSpaceOnUse">
            <line x1="3" y1="0" x2="3" y2="8" stroke="#64748B" strokeWidth="1" />
          </pattern>
        </defs>

        {/* Left positive SFD region (+420 to +220) */}
        <polygon
          points="76,112 76,43 216,76 216,112"
          fill="#DBEAFE"
          stroke="#140404"
          strokeWidth="1.9"
          strokeLinejoin="miter"
        />
        <polygon points="76,112 76,43 216,76 216,112" fill="url(#me15-q11-vert)" />

        {/* Right negative SFD region (-80 to -560) */}
        <polygon
          points="216,112 216,125 356,204 356,112"
          fill="#FEE2E2"
          stroke="#140404"
          strokeWidth="1.9"
          strokeLinejoin="miter"
        />
        <polygon points="216,112 216,125 356,204 356,112" fill="url(#me15-q11-vert)" />

        {/* Zero baseline */}
        <line x1="62" y1="112" x2="372" y2="112" stroke="#140404" strokeWidth="1.9" />

        {/* Shear force value labels */}
        <text x="68" y="46" textAnchor="end" fill="#1D4ED8" fontSize="12.5" fontWeight="700">420 N</text>
        <text x="224" y="76" fill="#1D4ED8" fontSize="12.5" fontWeight="700">220 N</text>
        <text x="208" y="136" textAnchor="end" fill="#DC2626" fontSize="12.5" fontWeight="700">-80 N</text>
        <text x="364" y="208" fill="#DC2626" fontSize="12.5" fontWeight="700">-560 N</text>

        {/* Key dots */}
        <circle cx="76" cy="43" r="3" fill="#1D4ED8" />
        <circle cx="216" cy="76" r="3" fill="#1D4ED8" />
        <circle cx="216" cy="125" r="3" fill="#DC2626" />
        <circle cx="356" cy="204" r="3" fill="#DC2626" />

        {/* Span dimensions */}
        <line x1="76" y1="116" x2="76" y2="232" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="216" y1="132" x2="216" y2="232" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="356" y1="208" x2="356" y2="232" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
        <DimLine x1={76} y1={226} x2={216} y2={226} label="4 m" labelDy={15} />
        <DimLine x1={216} y1={226} x2={356} y2={226} label="4 m" labelDy={15} />

        {/* Subtitle */}
        <text x="216" y="258" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700" textDecoration="underline">
          Shear Force Diagram
        </text>
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q.13-14 — Symmetrically overhanging beam of length L with 3 loads P
  // ---------------------------------------------------------------------------
  if (id === 'me15-q13-14') {
    return (
      <svg
        viewBox="0 0 430 198"
        className={cls}
        fill="none"
        role="img"
        aria-label="Symmetrically loaded beam of total length L resting on two supports at distance a from each end, carrying three equal downward point loads P at the left end, midspan, and right end"
      >
        {/* Beam */}
        <rect x="64" y="88" width="302" height="10" rx="1.5" fill="#E2E8F0" stroke="#140404" strokeWidth="1.9" />

        {/* Three downward point loads P at x=64, 215, 366 */}
        {[64, 215, 366].map((x) => (
          <g key={x}>
            <line x1={x} y1="36" x2={x} y2="83" stroke="#DC2626" strokeWidth="2.1" />
            <ArrowHead x={x} y={86} angleDeg={90} color="#DC2626" len={7.5} halfW={3.3} />
            <text x={x} y="27" textAnchor="middle" fill="#DC2626" fontSize="13.5" fontWeight="700">P</text>
          </g>
        ))}

        {/* Two symmetric triangle supports at x = 116 and x = 314 (a = 52 px) */}
        {[116, 314].map((x) => (
          <g key={x}>
            <polygon
              points={`${x},98 ${x - 10},118 ${x + 10},118`}
              fill="#CBD5E1"
              stroke="#140404"
              strokeWidth="1.6"
            />
            <GroundHatch x1={x - 14} x2={x + 14} y={118} dir={1} />
          </g>
        ))}

        {/* Overhang dimensions a */}
        <line x1="64" y1="100" x2="64" y2="174" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="3 3" />
        <line x1="116" y1="124" x2="116" y2="148" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="3 3" />
        <line x1="314" y1="124" x2="314" y2="148" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="3 3" />
        <line x1="366" y1="100" x2="366" y2="174" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="3 3" />

        <DimLine x1={64} y1={140} x2={116} y2={140} label="a" labelDy={-7} />
        <DimLine x1={314} y1={140} x2={366} y2={140} label="a" labelDy={-7} />

        {/* Total length L */}
        <DimLine x1={64} y1={168} x2={366} y2={168} label="L" labelDy={16} />
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q.15-18 — Fink Roof Truss (36 m span, 30° pitch, asymmetric loading)
  // ---------------------------------------------------------------------------
  if (id === 'me15-q15-18') {
    // Scale 12 px/m: A(44,186), F(116,186), G(188,186), H(332,186), I(404,186), J(476,186)
    // Top chord (30°): B(98,154.8), C(152,123.6), D(206,92.5), E(260,61.3),
    //                  Dp(314,92.5), Cp(368,123.6), K(422,154.8)
    // Interior midpoints of EG and EH: M(224,123.6), Mp(296,123.6)
    const doubleTick = (x1: number, y1: number, x2: number, y2: number) => {
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2;
      const dx = x2 - x1;
      const dy = y2 - y1;
      const len = Math.hypot(dx, dy);
      const ux = dx / len;
      const uy = dy / len;
      const nx = -uy;
      const ny = ux;
      const gap = 2.4;
      const half = 5.2;
      return (
        <g stroke="#475569" strokeWidth="1.3">
          <line
            x1={mx - gap * ux - half * nx}
            y1={my - gap * uy - half * ny}
            x2={mx - gap * ux + half * nx}
            y2={my - gap * uy + half * ny}
          />
          <line
            x1={mx + gap * ux - half * nx}
            y1={my + gap * uy - half * ny}
            x2={mx + gap * ux + half * nx}
            y2={my + gap * uy + half * ny}
          />
        </g>
      );
    };

    const rightAngleMark = (vx: number, vy: number, ax: number, ay: number, bx: number, by: number, sz = 7.5) => {
      const la = Math.hypot(ax - vx, ay - vy);
      const lb = Math.hypot(bx - vx, by - vy);
      const uax = ((ax - vx) / la) * sz;
      const uay = ((ay - vy) / la) * sz;
      const ubx = ((bx - vx) / lb) * sz;
      const uby = ((by - vy) / lb) * sz;
      return (
        <polyline
          points={`${vx + uax},${vy + uay} ${vx + uax + ubx},${vy + uay + uby} ${vx + ubx},${vy + uby}`}
          stroke="#0284C7"
          strokeWidth="1.2"
          fill="none"
        />
      );
    };

    return (
      <svg
        viewBox="0 0 520 278"
        className={cls}
        fill="none"
        role="img"
        aria-label="Fink roof truss of 36 m span (6+6+12+6+6 m) with 30 degree roof pitch, 8 equal top-chord segments, five 2 kN top loads, and three 5 kN bottom loads at F, G, and H"
      >
        {/* Truss members */}
        <g stroke="#140404" strokeWidth="2" strokeLinecap="round">
          {/* Bottom chord AJ */}
          <line x1="44" y1="186" x2="476" y2="186" />
          {/* Top chords AE & EJ */}
          <line x1="44" y1="186" x2="260" y2="61.3" />
          <line x1="260" y1="61.3" x2="476" y2="186" />
          {/* Central 60° equilateral legs EG & EH */}
          <line x1="260" y1="61.3" x2="188" y2="186" />
          <line x1="260" y1="61.3" x2="332" y2="186" />
          {/* Left Fink web: BF, FC, CG, CM, DM */}
          <line x1="98" y1="154.8" x2="116" y2="186" />
          <line x1="116" y1="186" x2="152" y2="123.6" />
          <line x1="152" y1="123.6" x2="188" y2="186" />
          <line x1="152" y1="123.6" x2="224" y2="123.6" />
          <line x1="206" y1="92.5" x2="224" y2="123.6" />
          {/* Right Fink web: KI, IC', C'H, C'M', D'M' */}
          <line x1="422" y1="154.8" x2="404" y2="186" />
          <line x1="404" y1="186" x2="368" y2="123.6" />
          <line x1="368" y1="123.6" x2="332" y2="186" />
          <line x1="368" y1="123.6" x2="296" y2="123.6" />
          <line x1="314" y1="92.5" x2="296" y2="123.6" />
        </g>

        {/* 8 equal top-chord double tick marks */}
        {doubleTick(44, 186, 98, 154.8)}
        {doubleTick(98, 154.8, 152, 123.6)}
        {doubleTick(152, 123.6, 206, 92.5)}
        {doubleTick(206, 92.5, 260, 61.3)}
        {doubleTick(260, 61.3, 314, 92.5)}
        {doubleTick(314, 92.5, 368, 123.6)}
        {doubleTick(368, 123.6, 422, 154.8)}
        {doubleTick(422, 154.8, 476, 186)}

        {/* Right-angle markers at B, D, D', K */}
        {rightAngleMark(98, 154.8, 44, 186, 116, 186)}
        {rightAngleMark(206, 92.5, 260, 61.3, 224, 123.6)}
        {rightAngleMark(314, 92.5, 260, 61.3, 296, 123.6)}
        {rightAngleMark(422, 154.8, 476, 186, 404, 186)}

        {/* Top 2 kN downward loads at C, D, E, D', C' */}
        {[
          { x: 152, y: 123.6, topY: 78 },
          { x: 206, y: 92.5, topY: 48 },
          { x: 260, y: 61.3, topY: 22 },
          { x: 314, y: 92.5, topY: 48 },
          { x: 368, y: 123.6, topY: 78 }
        ].map((ld, i) => (
          <g key={i}>
            <line x1={ld.x} y1={ld.topY} x2={ld.x} y2={ld.y - 5} stroke="#DC2626" strokeWidth="1.9" />
            <ArrowHead x={ld.x} y={ld.y - 2} angleDeg={90} color="#DC2626" len={6} halfW={2.8} />
            <text x={ld.x} y={ld.topY - 5} textAnchor="middle" fill="#DC2626" fontSize="11" fontWeight="700">
              2 kN
            </text>
          </g>
        ))}

        {/* Bottom 5 kN downward loads at F, G, H ONLY (asymmetric — none at I!) */}
        {[116, 188, 332].map((x) => (
          <g key={x}>
            <line x1={x} y1="188" x2={x} y2="232" stroke="#DC2626" strokeWidth="1.9" />
            <ArrowHead x={x} y={235} angleDeg={90} color="#DC2626" len={6} halfW={2.8} />
            <text x={x} y="248" textAnchor="middle" fill="#DC2626" fontSize="11" fontWeight="700">
              5 kN
            </text>
          </g>
        ))}

        {/* Pin support at A */}
        <polygon points="44,186 34,204 54,204" fill="#E2E8F0" stroke="#140404" strokeWidth="1.5" />
        <GroundHatch x1={28} x2={60} y={204} dir={1} />

        {/* Roller support at J */}
        <polygon points="476,186 466,202 486,202" fill="#E2E8F0" stroke="#140404" strokeWidth="1.5" />
        <circle cx="471" cy="206" r="3.6" fill="#FFFFFF" stroke="#140404" strokeWidth="1.4" />
        <circle cx="481" cy="206" r="3.6" fill="#FFFFFF" stroke="#140404" strokeWidth="1.4" />
        <line x1="462" y1="210" x2="490" y2="210" stroke="#140404" strokeWidth="1.5" />

        {/* Angles: 30° at A and J, 60° at G and H */}
        <text x="74" y="182" fill="#B45309" fontSize="10.5" fontWeight="700">30°</text>
        <text x="442" y="182" textAnchor="end" fill="#B45309" fontSize="10.5" fontWeight="700">30°</text>
        <text x="206" y="181" fill="#B45309" fontSize="10.5" fontWeight="700">60°</text>
        <text x="314" y="181" textAnchor="end" fill="#B45309" fontSize="10.5" fontWeight="700">60°</text>

        {/* Joint dots & labels */}
        {[
          { id: 'A', x: 44, y: 186, lx: 31, ly: 182 },
          { id: 'B', x: 98, y: 154.8, lx: 88, ly: 146 },
          { id: 'C', x: 152, y: 123.6, lx: 138, ly: 118 },
          { id: 'D', x: 206, y: 92.5, lx: 192, ly: 86 },
          { id: 'E', x: 260, y: 61.3, lx: 247, ly: 54 },
          { id: 'K', x: 422, y: 154.8, lx: 432, ly: 146 },
          { id: 'J', x: 476, y: 186, lx: 492, ly: 184 },
          { id: 'F', x: 116, y: 186, lx: 126, ly: 200 },
          { id: 'G', x: 188, y: 186, lx: 198, ly: 200 },
          { id: 'H', x: 332, y: 186, lx: 342, ly: 200 },
          { id: 'I', x: 404, y: 186, lx: 404, ly: 202 }
        ].map((n) => (
          <g key={n.id}>
            <circle cx={n.x} cy={n.y} r="2.8" fill="#140404" />
            <text x={n.lx} y={n.ly} textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="700">
              {n.id}
            </text>
          </g>
        ))}

        {/* Bottom chord bay dimensions: 6 m, 6 m, 12 m, 6 m, 6 m */}
        <DimLine x1={44} y1={262} x2={116} y2={262} label="6 m" labelDy={13} fontSize={10.5} />
        <DimLine x1={116} y1={262} x2={188} y2={262} label="6 m" labelDy={13} fontSize={10.5} />
        <DimLine x1={188} y1={262} x2={332} y2={262} label="12 m" labelDy={13} fontSize={10.5} />
        <DimLine x1={332} y1={262} x2={404} y2={262} label="6 m" labelDy={13} fontSize={10.5} />
        <DimLine x1={404} y1={262} x2={476} y2={262} label="6 m" labelDy={13} fontSize={10.5} />
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q.19 — Statically Indeterminate 3-Bar Open Truss J-KLM
  // ---------------------------------------------------------------------------
  if (id === 'me15-q19') {
    // J=(160, 74), height h=124 px -> L=(160, 198)
    // K=(160 - 124*tan30, 198) = (88.4, 198), M=(160 + 124*tan45, 198) = (284, 198)
    return (
      <svg
        viewBox="0 0 380 245"
        className={cls}
        fill="none"
        role="img"
        aria-label="Statically indeterminate 3-bar open truss with joint J carrying vertical load W supported by vertical member JL, member JK at 30 degrees, and member JM at 45 degrees"
      >
        {/* Fixed horizontal support line KLM */}
        <GroundHatch x1={54} x2={324} y={198} dir={1} />

        {/* Three truss bars JK, JL, JM */}
        <g stroke="#140404" strokeWidth="2.2" strokeLinecap="round">
          <line x1="160" y1="74" x2="88.4" y2="198" />
          <line x1="160" y1="74" x2="160" y2="198" />
          <line x1="160" y1="74" x2="284" y2="198" />
        </g>

        {/* Angle arcs 30° and 45° at J */}
        <path d="M141 107 A38 38 0 0 0 160 112" stroke="#B45309" strokeWidth="1.5" fill="none" />
        <text x="152" y="130" textAnchor="end" fill="#B45309" fontSize="12" fontWeight="700">30°</text>

        <path d="M160 112 A38 38 0 0 0 187 101" stroke="#B45309" strokeWidth="1.5" fill="none" />
        <text x="174" y="128" fill="#B45309" fontSize="12" fontWeight="700">45°</text>

        {/* Downward load W at J */}
        <line x1="160" y1="22" x2="160" y2="66" stroke="#DC2626" strokeWidth="2.2" />
        <ArrowHead x={160} y={69} angleDeg={90} color="#DC2626" len={7.5} halfW={3.3} />
        <text x="174" y="34" fill="#DC2626" fontSize="14" fontWeight="700">W</text>

        {/* Pin joints J, K, L, M */}
        {[
          { id: 'J', x: 160, y: 74, lx: 174, ly: 72 },
          { id: 'K', x: 88.4, y: 198, lx: 88, ly: 224 },
          { id: 'L', x: 160, y: 198, lx: 160, ly: 224 },
          { id: 'M', x: 284, y: 198, lx: 284, ly: 224 }
        ].map((p) => (
          <g key={p.id}>
            <circle cx={p.x} cy={p.y} r="5.5" fill="#FFFFFF" stroke="#140404" strokeWidth="1.8" />
            <circle cx={p.x} cy={p.y} r="2" fill="#140404" />
            <text x={p.lx} y={p.ly} textAnchor="middle" fill="#140404" fontSize="13.5" fontWeight="700">
              {p.id}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q.20 — Open truss supported off a vertical wall (3 wall pins, 3 free joints, 6 members)
  // ---------------------------------------------------------------------------
  if (id === 'me15-q20') {
    return (
      <svg
        viewBox="0 0 410 226"
        className={cls}
        fill="none"
        role="img"
        aria-label="Open truss supported off a vertical wall with 3 fixed wall pins, 3 free joints, and 6 members including an upper rectangular bay, a right-hand triangle, and a lower diagonal brace to the third wall pin"
      >
        {/* Vertical wall */}
        <VertWallHatch x={132} y1={24} y2={208} side={-1} />

        {/* Vertical wall callout box */}
        <rect x="22" y="70" width="76" height="44" rx="5" fill="#FFFFFF" stroke="#140404" strokeWidth="1.4" />
        <text x="60" y="89" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="600">Vertical</text>
        <text x="60" y="105" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="600">wall</text>
        <line x1="98" y1="92" x2="127" y2="92" stroke="#140404" strokeWidth="1.3" />
        <ArrowHead x={130} y={92} angleDeg={0} len={6} halfW={2.6} />

        {/* 6 Truss members */}
        <g stroke="#140404" strokeWidth="2.2" strokeLinecap="round">
          <line x1="132" y1="48" x2="256" y2="48" /> {/* Top horizontal */}
          <line x1="132" y1="122" x2="256" y2="122" /> {/* Middle horizontal */}
          <line x1="132" y1="194" x2="256" y2="122" /> {/* Lower diagonal brace to 3rd wall pin */}
          <line x1="256" y1="48" x2="256" y2="122" /> {/* Vertical */}
          <line x1="256" y1="48" x2="364" y2="122" /> {/* Right top chord */}
          <line x1="256" y1="122" x2="364" y2="122" /> {/* Right bottom chord */}
        </g>

        {/* 3 Fixed wall pins (solid black dots) */}
        {[48, 122, 194].map((y) => (
          <circle key={y} cx="132" cy={y} r="5.2" fill="#140404" />
        ))}

        {/* 3 Free joints (open circles) */}
        {[
          { x: 256, y: 48 },
          { x: 256, y: 122 },
          { x: 364, y: 122 }
        ].map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="6.2" fill="#FFFFFF" stroke="#140404" strokeWidth="2" />
        ))}

        {/* Legend badges */}
        <g transform="translate(236, 174)">
          <circle cx="8" cy="0" r="4.2" fill="#140404" />
          <text x="18" y="4" fill="#475569" fontSize="11" fontWeight="600">Fixed wall pin</text>
          <circle cx="8" cy="20" r="4.8" fill="#FFFFFF" stroke="#140404" strokeWidth="1.7" />
          <text x="18" y="24" fill="#475569" fontSize="11" fontWeight="600">Free joint</text>
        </g>
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q21 — Rotating Cylinder & Sliding Piston-Rod AB (45°, ω = 10 rad/s CW)
  // ---------------------------------------------------------------------------
  if (id === 'me15-q21') {
    // O=(115, 222), cylinder & rod along 45° up-right
    // A = (156, 181), B = (262, 75)
    return (
      <svg
        viewBox="0 0 440 282"
        className={cls}
        fill="none"
        role="img"
        aria-label="Piston-rod AB sliding inward at 1 m/s inside a cylinder inclined at 45 degrees rotating clockwise at 10 rad/s about fixed pivot O, with OA = 100 mm and OB = 373.2 mm"
      >
        {/* Fixed pivot pedestal at O(115, 222) */}
        <path d="M97 222 A18 18 0 0 1 133 222 V248 H97 Z" fill="#CBD5E1" stroke="#140404" strokeWidth="1.7" />
        <GroundHatch x1={74} x2={156} y={248} dir={1} />

        {/* Horizontal dashed reference line through O */}
        <line x1="58" y1="222" x2="294" y2="222" stroke="#64748B" strokeWidth="1.3" strokeDasharray="6 3 2 3" />

        {/* Rotating cylinder + piston + piston-rod rotated -45° about O(115, 222) */}
        <g transform="translate(115, 222) rotate(-45)">
          {/* Outer cylinder body */}
          <rect x="-12" y="-20" width="154" height="40" rx="10" fill="#E2E8F0" stroke="#140404" strokeWidth="2" />
          {/* Inner cylinder bore */}
          <rect x="16" y="-12" width="114" height="24" rx="3" fill="#FFFFFF" stroke="#140404" strokeWidth="1.5" />
          {/* End opening for piston-rod */}
          <rect x="130" y="-4" width="14" height="8" fill="#FFFFFF" stroke="none" />
          {/* Piston head centered at A (x=58) */}
          <rect x="44" y="-11" width="28" height="22" rx="1.5" fill="#FEF3C7" stroke="#140404" strokeWidth="1.7" />
          {/* Piston-rod from piston (x=72) to tip B (x=208) */}
          <rect x="72" y="-3.5" width="136" height="7" fill="#CBD5E1" stroke="#140404" strokeWidth="1.6" />
          {/* Centerline O-A-B */}
          <line x1="-22" y1="0" x2="224" y2="0" stroke="#64748B" strokeWidth="1.1" strokeDasharray="8 3 2 3" />
        </g>

        {/* Key Points O, A, B */}
        <circle cx="115" cy="222" r="4" fill="#140404" />
        <text x="86" y="238" fill="#140404" fontSize="13.5" fontWeight="700">O</text>

        <circle cx="156" cy="181" r="3.4" fill="#140404" />
        <text x="176" y="206" fill="#140404" fontSize="13" fontWeight="700">A</text>

        <circle cx="262.1" cy="74.9" r="3.8" fill="#140404" />
        <text x="260" y="62" fill="#140404" fontSize="13.5" fontWeight="700">B</text>

        {/* 45° angle arc */}
        <path d="M225 222 A110 110 0 0 0 193 144" stroke="#B45309" strokeWidth="1.5" fill="none" />
        <ArrowHead x={225} y={222} angleDeg={90} color="#B45309" len={6} halfW={2.6} />
        <ArrowHead x={193} y={144} angleDeg={-135} color="#B45309" len={6} halfW={2.6} />
        <text x="200" y="205" fill="#B45309" fontSize="12.5" fontWeight="700">45°</text>

        {/* Clockwise angular velocity ω = 10 rad/s around O */}
        <path d="M71.2 218.2 A44 44 0 0 1 154.9 240.6" stroke="#DC2626" strokeWidth="1.9" fill="none" />
        <ArrowHead x={154.9} y={240.6} angleDeg={115} color="#DC2626" len={6.5} halfW={3} />
        <text x="14" y="168" fill="#DC2626" fontSize="12.5" fontWeight="700">ω = 10 rad/s</text>

        {/* Sliding velocity v_s = 1 m/s (downward/inward relative to cylinder) */}
        <line x1="274" y1="88" x2="232" y2="130" stroke="#2563EB" strokeWidth="2.1" />
        <ArrowHead x={229} y={133} angleDeg={135} color="#2563EB" len={7} halfW={3.2} />
        <text x="266" y="120" fill="#2563EB" fontSize="12.5" fontWeight="700">
          v<tspan dy="3" fontSize="9">s</tspan><tspan dy="-3"> = 1 m/s</tspan>
        </text>
        <text x="266" y="137" fill="#475569" fontSize="11" fontWeight="600">(Relative to the cylinder)</text>

        {/* Callouts */}
        <text x="176" y="54" fill="#140404" fontSize="12" fontWeight="600" fontStyle="italic">Piston-rod</text>
        <line x1="224" y1="58" x2="236" y2="92" stroke="#140404" strokeWidth="1.1" />

        <text x="108" y="106" fill="#140404" fontSize="12" fontWeight="600" fontStyle="italic">Cylinder</text>
        <line x1="152" y1="108" x2="174" y2="132" stroke="#140404" strokeWidth="1.1" />

        {/* Given dimensions box */}
        <rect x="292" y="182" width="132" height="54" rx="8" fill="#FAFAFA" stroke="rgba(0,0,0,0.14)" strokeWidth="1.2" />
        <text x="304" y="204" fill="#140404" fontSize="12.5" fontWeight="700">OA = 100 mm</text>
        <text x="304" y="224" fill="#140404" fontSize="12.5" fontWeight="700">OB = 373.2 mm</text>
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q22 — Whitworth Quick-Return Mechanism (OA=0.2 m @ 60°, OA ⊥ AQ, GQ=0.3 m)
  // ---------------------------------------------------------------------------
  if (id === 'me15-q22') {
    // Scale 660 px/m: O=(116, 224), Q=(380, 224) (OQ = 0.4 m = 264 px)
    // A = (116 + 66, 224 - 114.3) = (182, 109.7) (OA = 0.2 m = 132 px @ 60°)
    // AQ = 0.3464 m = 228.6 px @ 150° from Q; GQ = 0.3 m = 198 px -> G = (208.5, 125.0)
    return (
      <svg
        viewBox="0 0 475 275"
        className={cls}
        fill="none"
        role="img"
        aria-label="Whitworth quick-return mechanism with crank OA = 0.2 m at 60 degrees rotating clockwise at 10 rad/s driving a slider inside slotted lever AQ perpendicular to OA, with centre of mass G at GQ = 0.3 m"
      >
        {/* Fixed horizontal baseline O-Q */}
        <line x1="48" y1="224" x2="438" y2="224" stroke="#64748B" strokeWidth="1.3" strokeDasharray="6 3 2 3" />

        {/* Fixed pedestal supports at O(116,224) and Q(380,224) */}
        <path d="M100 224 A16 16 0 0 1 132 224 V246 H100 Z" fill="#E2E8F0" stroke="#140404" strokeWidth="1.6" />
        <GroundHatch x1={82} x2={150} y={246} dir={1} />

        <path d="M364 224 A16 16 0 0 1 396 224 V246 H364 Z" fill="#E2E8F0" stroke="#140404" strokeWidth="1.6" />
        <GroundHatch x1={346} x2={414} y={246} dir={1} />

        {/* Slotted lever AQ rotated around Q(380, 224) by -150° (local +x goes from Q toward A!) */}
        <g transform="translate(380, 224) rotate(-150)">
          {/* Outer slotted lever body extending past A */}
          <path
            d="M0 -18 H282 A18 18 0 0 1 282 18 H0 A18 18 0 0 1 0 -18 Z"
            fill="#E2E8F0"
            fillOpacity="0.82"
            stroke="#140404"
            strokeWidth="1.9"
          />
          {/* Inner slot */}
          <rect x="34" y="-9" width="242" height="18" rx="9" fill="#FFFFFF" stroke="#140404" strokeWidth="1.4" />
          {/* Slider block centered at A (local x = 228.6) */}
          <rect x="216.6" y="-9" width="24" height="18" rx="1.5" fill="#FEF3C7" stroke="#140404" strokeWidth="1.7" />
          {/* Lever centerline */}
          <line x1="-22" y1="0" x2="312" y2="0" stroke="#64748B" strokeWidth="1.1" strokeDasharray="7 3 2 3" />
          {/* Right-angle marker at A (local x=228.6, crank lies along local -y!) */}
          <polyline points="219.6,0 219.6,-9 228.6,-9" stroke="#0284C7" strokeWidth="1.3" fill="none" />
          {/* Transverse dashed marker at G (local x = 198) */}
          <line x1="198" y1="-26" x2="198" y2="26" stroke="#64748B" strokeWidth="1.1" strokeDasharray="4 3" />
        </g>

        {/* Crank OA drawn cleanly from O(116, 224) to A(182, 109.7) */}
        <line x1="116" y1="224" x2="182" y2="109.7" stroke="#140404" strokeWidth="14" strokeLinecap="round" />
        <line x1="116" y1="224" x2="182" y2="109.7" stroke="#F8FAFC" strokeWidth="10.5" strokeLinecap="round" />
        <line x1="116" y1="224" x2="196" y2="85.4" stroke="#64748B" strokeWidth="1.1" strokeDasharray="6 3 2 3" />

        {/* Pins at O, A, Q and Centre of mass dot G */}
        <circle cx="116" cy="224" r="7" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <circle cx="116" cy="224" r="3" fill="#140404" />
        <text x="90" y="218" fill="#140404" fontSize="13.5" fontWeight="700" fontStyle="italic">O</text>

        <circle cx="182" cy="109.7" r="6" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <circle cx="182" cy="109.7" r="2.6" fill="#140404" />
        <text x="195" y="92" fill="#140404" fontSize="13.5" fontWeight="700" fontStyle="italic">A</text>

        <circle cx="208.5" cy="125.0" r="3.6" fill="#B45309" />
        <text x="234" y="106" fill="#B45309" fontSize="13.5" fontWeight="700" fontStyle="italic">G</text>

        <circle cx="380" cy="224" r="7" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <circle cx="380" cy="224" r="3" fill="#140404" />
        <text x="394" y="198" fill="#140404" fontSize="13.5" fontWeight="700" fontStyle="italic">Q</text>

        {/* 60° angle arc at O */}
        <path d="M158 224 A42 42 0 0 0 137 187.6" stroke="#B45309" strokeWidth="1.5" fill="none" />
        <text x="162" y="210" fill="#B45309" fontSize="12.5" fontWeight="700">60°</text>

        {/* Clockwise ω_OA = 10 rad/s arrow */}
        <path d="M108 176 A50 50 0 0 1 174 176" stroke="#DC2626" strokeWidth="1.8" fill="none" />
        <ArrowHead x={176} y={179} angleDeg={55} color="#DC2626" len={6.5} halfW={3} />
        <text x="16" y="164" fill="#DC2626" fontSize="12.5" fontWeight="700">
          ω<tspan dy="3" fontSize="9">OA</tspan><tspan dy="-3"> = 10 rad/s</tspan>
        </text>

        {/* Callouts */}
        <text x="128" y="48" fill="#140404" fontSize="12" fontWeight="600" fontStyle="italic">Slider</text>
        <line x1="150" y1="53" x2="174" y2="96" stroke="#140404" strokeWidth="1.1" />

        <text x="58" y="198" fill="#140404" fontSize="12" fontWeight="600" fontStyle="italic">Crank</text>

        <text x="312" y="138" fill="#140404" fontSize="12" fontWeight="700" fontStyle="italic">Slotted lever</text>
        <text x="304" y="154" fill="#475569" fontSize="11.5" fontWeight="600">
          (m = 10 kg, k<tspan dy="3" fontSize="8.5">G</tspan><tspan dy="-3"> = 0.2 m)</tspan>
        </text>
        <line x1="306" y1="146" x2="290" y2="164" stroke="#140404" strokeWidth="1.1" />

        {/* Given dimensions box */}
        <rect x="316" y="22" width="122" height="52" rx="8" fill="#FAFAFA" stroke="rgba(0,0,0,0.14)" strokeWidth="1.2" />
        <text x="328" y="43" fill="#140404" fontSize="12.5" fontWeight="700">OA = 0.2 m</text>
        <text x="328" y="63" fill="#140404" fontSize="12.5" fontWeight="700">GQ = 0.3 m</text>
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q23 — Robot Arm OA with Torsional Spring-Damper Suspension Unit at O
  // ---------------------------------------------------------------------------
  return (
    <svg
      viewBox="0 0 470 250"
      className={cls}
      fill="none"
      role="img"
      aria-label="Robot arm OA of length L = 0.5 m and inertia I_O = 1.2 kgm^2 supported at O by a torsional spring k_t = 1 kNm/rad and damper c_t, holding load M = 6 kg at A with small angular displacement theta from horizontal equilibrium"
    >
      {/* Fixed support base under O(126, 122) */}
      <rect x="108" y="122" width="36" height="46" fill="#E2E8F0" stroke="#140404" strokeWidth="1.7" />
      <GroundHatch x1={82} x2={170} y={168} dir={1} />

      {/* Counterweight tail & arm body from O(126,122) to A(342,122) */}
      <rect x="74" y="108" width="52" height="28" rx="12" fill="#F1F5F9" stroke="#140404" strokeWidth="1.8" />
      <polygon
        points="126,110 306,115 306,129 126,134"
        fill="#E2E8F0"
        stroke="#140404"
        strokeWidth="1.8"
      />
      {/* End-effector gripper collar */}
      <rect x="306" y="110" width="12" height="24" rx="2" fill="#CBD5E1" stroke="#140404" strokeWidth="1.6" />
      {/* Gripper jaws holding load M */}
      <path d="M318 110 H352 V104 H322 V140 H352 V134 H318" fill="#CBD5E1" stroke="#140404" strokeWidth="1.5" />

      {/* Concentrated load M = 6 kg centered at A(342, 122) */}
      <rect x="328" y="106" width="28" height="32" rx="3" fill="#FEF3C7" stroke="#140404" strokeWidth="1.9" />
      <circle cx="342" cy="122" r="2.8" fill="#140404" />
      <text x="342" y="96" textAnchor="middle" fill="#140404" fontSize="13.5" fontWeight="700" fontStyle="italic">A</text>

      {/* Torsional spring-damper unit hub at O(126, 122) */}
      <circle cx="126" cy="122" r="22" fill="#FFFFFF" stroke="#140404" strokeWidth="1.9" />
      {/* Spiral torsional spring inside hub */}
      <path
        d="M126 122 m0 -5 a5 5 0 1 1 -5 5 a9 9 0 1 1 9 9 a13 13 0 1 1 -13 -13"
        stroke="#0284C7"
        strokeWidth="1.5"
        fill="none"
      />
      <circle cx="126" cy="122" r="4" fill="#140404" />
      <text x="95" y="156" textAnchor="end" fill="#140404" fontSize="13.5" fontWeight="700" fontStyle="italic">O</text>

      {/* Equilibrium horizontal centerline */}
      <line x1="60" y1="122" x2="404" y2="122" stroke="#475569" strokeWidth="1.3" strokeDasharray="6 3 2 3" />

      {/* Displaced angular position dashed line at θ below horizontal */}
      <line x1="126" y1="122" x2="328" y2="162" stroke="#DC2626" strokeWidth="1.5" strokeDasharray="5 4" />
      <path d="M242 122 A116 116 0 0 1 239.8 144.6" stroke="#DC2626" strokeWidth="1.6" fill="none" />
      <ArrowHead x={239.5} y={146} angleDeg={100} color="#DC2626" len={6} halfW={2.6} />
      <text x="252" y="142" fill="#DC2626" fontSize="13.5" fontWeight="700" fontStyle="italic">θ</text>

      {/* Effective length L = 0.5 m */}
      <line x1="126" y1="172" x2="126" y2="218" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="3 3" />
      <line x1="342" y1="142" x2="342" y2="218" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="3 3" />
      <DimLine x1={126} y1={208} x2={342} y2={208} label="L = 0.5 m" labelDy={16} />

      {/* Callouts */}
      <text x="18" y="26" fill="#0369A1" fontSize="11.5" fontWeight="700" fontStyle="italic">Torsional damper and spring</text>
      <text x="18" y="40" fill="#0369A1" fontSize="11.5" fontWeight="700" fontStyle="italic">suspension unit</text>
      <text x="18" y="56" fill="#140404" fontSize="11" fontWeight="600">
        (Damping constant, c<tspan dy="3" fontSize="8">t</tspan><tspan dy="-3">)</tspan>
      </text>
      <text x="18" y="72" fill="#140404" fontSize="11" fontWeight="600">
        Spring stiffness, k<tspan dy="3" fontSize="8">t</tspan><tspan dy="-3"> = 1 kNm/rad</tspan>
      </text>
      <line x1="88" y1="78" x2="112" y2="104" stroke="#0369A1" strokeWidth="1.2" />

      <text x="242" y="54" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="700" fontStyle="italic">Robot arm</text>
      <text x="242" y="70" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="600">
        I<tspan dy="3" fontSize="8.5">O</tspan><tspan dy="-3"> = 1.2 kgm²</tspan>
      </text>
      <line x1="230" y1="76" x2="214" y2="112" stroke="#140404" strokeWidth="1.1" />

      <text x="410" y="78" textAnchor="middle" fill="#B45309" fontSize="12" fontWeight="700" fontStyle="italic">Load</text>
      <text x="410" y="94" textAnchor="middle" fill="#B45309" fontSize="12" fontWeight="700">M = 6 kg</text>
      <line x1="382" y1="90" x2="358" y2="112" stroke="#B45309" strokeWidth="1.1" />

      <text x="412" y="156" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="600">Equilibrium level</text>
      <text x="412" y="170" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="600">(With the load)</text>
      <line x1="398" y1="144" x2="386" y2="124" stroke="#475569" strokeWidth="1.1" />
    </svg>
  );
}
