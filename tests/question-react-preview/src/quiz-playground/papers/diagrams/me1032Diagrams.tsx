import type { DiagramComponentProps } from '../../types';

function heightClass(size: DiagramComponentProps['size']) {
  if (size === 'large') return 'max-h-[72vh] w-auto max-w-full';
  if (size === 'compact') return 'max-h-[230px] w-auto max-w-full';
  if (size === 'option') return 'max-h-[110px] w-auto max-w-full';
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

export function Me1032Diagram({ id, size = 'question' }: DiagramComponentProps) {
  const cls = `mx-auto ${heightClass(size)}`;

  // ---------------------------------------------------------------------------
  // Figure Q.1 — Doubly symmetric I-section with centroid G and axes X-X, Y-Y, P-P
  // ---------------------------------------------------------------------------
  if (id === 'me19-q1') {
    return (
      <svg
        viewBox="0 0 360 250"
        className={cls}
        fill="none"
        role="img"
        aria-label="Doubly symmetric I-section with centroid G, symmetry axes X-X and Y-Y, and top flange axis P-P"
      >
        <path
          d="M100 44 H260 V68 H194 V182 H260 V206 H100 V182 H166 V68 H100 Z"
          fill="#F3F4F6"
          stroke="#140404"
          strokeWidth="2"
          strokeLinejoin="miter"
        />
        {/* Axis P-P along top edge */}
        <line x1="56" y1="44" x2="304" y2="44" stroke="#B45309" strokeWidth="1.5" strokeDasharray="5 4" />
        <text x="42" y="48" fill="#B45309" fontSize="13" fontWeight="700">P</text>
        <text x="312" y="48" fill="#B45309" fontSize="13" fontWeight="700">P</text>

        {/* Centroidal axis X-X */}
        <line x1="56" y1="125" x2="304" y2="125" stroke="#0284C7" strokeWidth="1.5" strokeDasharray="5 4" />
        <text x="40" y="129" fill="#0284C7" fontSize="13" fontWeight="700">X</text>
        <text x="312" y="129" fill="#0284C7" fontSize="13" fontWeight="700">X</text>

        {/* Centroidal axis Y-Y */}
        <line x1="180" y1="20" x2="180" y2="232" stroke="#0284C7" strokeWidth="1.5" strokeDasharray="5 4" />
        <text x="180" y="15" textAnchor="middle" fill="#0284C7" fontSize="13" fontWeight="700">Y</text>
        <text x="180" y="245" textAnchor="middle" fill="#0284C7" fontSize="13" fontWeight="700">Y</text>

        {/* Centroid G */}
        <circle cx="180" cy="125" r="3.8" fill="#140404" />
        <text x="197" y="119" fill="#140404" fontSize="13" fontWeight="700">G</text>
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q.2 — Symmetric parabolic cusped area ABC above X-axis
  // ---------------------------------------------------------------------------
  if (id === 'me19-q2') {
    return (
      <svg
        viewBox="0 0 410 245"
        className={cls}
        fill="none"
        role="img"
        aria-label="Parabolic spandrel AB defined by y = b(x/a)^2 and its mirror image BC about vertical axis P-P"
      >
        {/* Shaded shape ABC: exact quadratic Bezier for y = b(x/a)^2 */}
        <path
          d="M126 190 Q173.5 190 221 74 Q268.5 190 316 190 Z"
          fill="#FEF3C7"
          stroke="#140404"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Coordinate axes */}
        <line x1="90" y1="190" x2="378" y2="190" stroke="#140404" strokeWidth="1.7" />
        <ArrowHead x={380} y={190} angleDeg={0} />
        <text x="387" y="194" fill="#140404" fontSize="13" fontWeight="700">X</text>

        <line x1="126" y1="224" x2="126" y2="30" stroke="#140404" strokeWidth="1.7" />
        <ArrowHead x={126} y={28} angleDeg={-90} />
        <text x="112" y="34" fill="#140404" fontSize="13" fontWeight="700">Y</text>

        {/* Vertical mirror axis P-P */}
        <line x1="221" y1="40" x2="221" y2="226" stroke="#B45309" strokeWidth="1.4" strokeDasharray="5 4" />
        <text x="221" y="32" textAnchor="middle" fill="#B45309" fontSize="13" fontWeight="700">P</text>
        <text x="221" y="240" textAnchor="middle" fill="#B45309" fontSize="13" fontWeight="700">P</text>

        {/* Height b dashed reference */}
        <line x1="126" y1="74" x2="221" y2="74" stroke="#64748B" strokeWidth="1.2" strokeDasharray="4 3" />
        <text x="112" y="78" textAnchor="end" fill="#140404" fontSize="13" fontWeight="700">b</text>

        {/* Width a dimension */}
        <DimLine x1={126} y1={210} x2={221} y2={210} label="a" labelDy={15} />

        {/* Vertices A, B, C */}
        <circle cx="126" cy="190" r="3" fill="#140404" />
        <circle cx="221" cy="74" r="3" fill="#140404" />
        <circle cx="316" cy="190" r="3" fill="#140404" />
        <text x="114" y="206" textAnchor="end" fill="#140404" fontSize="13" fontWeight="700">A</text>
        <text x="232" y="72" fill="#140404" fontSize="13" fontWeight="700">B</text>
        <text x="318" y="208" fill="#140404" fontSize="13" fontWeight="700">C</text>

        {/* Equation callout box */}
        <rect x="14" y="102" width="96" height="30" rx="6" fill="#FFFFFF" stroke="#140404" strokeWidth="1.3" />
        <text x="62" y="121" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="600">
          y = b(x/a)²
        </text>
        <line x1="110" y1="122" x2="178" y2="146" stroke="#140404" strokeWidth="1.3" />
        <ArrowHead x={181} y={147} angleDeg={19.4} len={6} halfW={2.8} />
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q.(3-5) — 75 × 75 × 8 mm Equal Angle Section with U-U, V-V, X-X, Y-Y
  // ---------------------------------------------------------------------------
  if (id === 'me19-q3-5') {
    // Scale: 1 cm = 19 px -> 7.5 cm = 142.5 px, t = 15.2 px
    // Heel A = (88, 212); C = (88 + 40.7, 212 - 40.7) = (128.7, 171.3)
    // Top tip = (88, 69.5); Right tip B = (230.5, 212)
    return (
      <svg
        viewBox="0 0 468 278"
        className={cls}
        fill="none"
        role="img"
        aria-label="75 mm by 75 mm by 8 mm equal angle section showing centroid C, heel A, tip B, principal axes U-U and V-V, and section properties"
      >
        <defs>
          <pattern id="me19-q3-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="7" stroke="#94A3B8" strokeWidth="1.2" />
          </pattern>
        </defs>

        {/* Equal-leg L-section with subtle rolled fillets */}
        <path
          d="M88 70 H100 Q104 70 104 74 V191 Q104 197 110 197 H227 Q231 197 231 201 V212 H88 Z"
          fill="#E2E8F0"
          stroke="#140404"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M88 70 H100 Q104 70 104 74 V191 Q104 197 110 197 H227 Q231 197 231 201 V212 H88 Z"
          fill="url(#me19-q3-hatch)"
        />

        {/* Axis X-X through C(129, 171) */}
        <line x1="34" y1="171" x2="246" y2="171" stroke="#7C3AED" strokeWidth="1.4" strokeDasharray="5 3" />
        <text x="24" y="175" fill="#7C3AED" fontSize="12.5" fontWeight="700">X</text>
        <text x="251" y="175" fill="#7C3AED" fontSize="12.5" fontWeight="700">X</text>

        {/* Axis Y-Y through C(129, 171) */}
        <line x1="129" y1="30" x2="129" y2="256" stroke="#7C3AED" strokeWidth="1.4" strokeDasharray="5 3" />
        <text x="129" y="23" textAnchor="middle" fill="#7C3AED" fontSize="12.5" fontWeight="700">Y</text>
        <text x="129" y="270" textAnchor="middle" fill="#7C3AED" fontSize="12.5" fontWeight="700">Y</text>

        {/* Principal axis U-U (45 deg through A(88,212) and C(129,171)) */}
        <line x1="50" y1="250" x2="232" y2="68" stroke="#B45309" strokeWidth="1.5" strokeDasharray="6 3" />
        <text x="38" y="262" fill="#B45309" fontSize="12.5" fontWeight="700">U</text>
        <text x="236" y="64" fill="#B45309" fontSize="12.5" fontWeight="700">U</text>

        {/* Principal axis V-V (perpendicular to U-U through C(129,171)) */}
        <line x1="68" y1="110" x2="188" y2="230" stroke="#0284C7" strokeWidth="1.5" strokeDasharray="6 3" />
        <text x="58" y="106" fill="#0284C7" fontSize="12.5" fontWeight="700">V</text>
        <text x="193" y="239" fill="#0284C7" fontSize="12.5" fontWeight="700">V</text>

        {/* c_u dimension (perpendicular distance from U-U to top tip and to B) */}
        {/* Top tip (88,70) to proj (159,141) shifted up-right along U-U by (+30,-30) */}
        <line x1="88" y1="70" x2="124" y2="34" stroke="#64748B" strokeWidth="1" />
        <line x1="231" y1="212" x2="266" y2="177" stroke="#64748B" strokeWidth="1" />
        {/* Segment 1: top tip witness (119,39) to U-U (190,110) */}
        <line x1="119" y1="39" x2="190" y2="110" stroke="#B45309" strokeWidth="1.2" />
        <ArrowHead x={119} y={39} angleDeg={-135} color="#B45309" len={5.5} halfW={2.5} />
        <ArrowHead x={190} y={110} angleDeg={45} color="#B45309" len={5.5} halfW={2.5} />
        <text x="167" y="68" fill="#B45309" fontSize="12" fontWeight="700">c<tspan dy="3" fontSize="9">u</tspan></text>

        {/* Segment 2: U-U (190,110) to B witness (261,181) */}
        <line x1="190" y1="110" x2="261" y2="181" stroke="#B45309" strokeWidth="1.2" />
        <ArrowHead x={190} y={110} angleDeg={-135} color="#B45309" len={5.5} halfW={2.5} />
        <ArrowHead x={261} y={181} angleDeg={45} color="#B45309" len={5.5} halfW={2.5} />
        <text x="236" y="139" fill="#B45309" fontSize="12" fontWeight="700">c<tspan dy="3" fontSize="9">u</tspan></text>

        {/* c_v dimension (from V-V to heel A, offset up-left) */}
        <line x1="88" y1="212" x2="48" y2="172" stroke="#64748B" strokeWidth="1" />
        <line x1="56" y1="180" x2="97" y2="139" stroke="#0284C7" strokeWidth="1.2" />
        <ArrowHead x={56} y={180} angleDeg={135} color="#0284C7" len={5.5} halfW={2.5} />
        <ArrowHead x={97} y={139} angleDeg={-45} color="#0284C7" len={5.5} halfW={2.5} />
        <text x="64" y="152" fill="#0284C7" fontSize="12" fontWeight="700">c<tspan dy="3" fontSize="9">v</tspan></text>

        {/* c_x and c_y dimensions */}
        <line x1="88" y1="212" x2="54" y2="212" stroke="#64748B" strokeWidth="1" />
        <line x1="60" y1="171" x2="60" y2="212" stroke="#475569" strokeWidth="1.1" />
        <ArrowHead x={60} y={171} angleDeg={-90} color="#475569" len={5} halfW={2.2} />
        <ArrowHead x={60} y={212} angleDeg={90} color="#475569" len={5} halfW={2.2} />
        <text x="48" y="196" textAnchor="end" fill="#140404" fontSize="11.5" fontWeight="600">c<tspan dy="3" fontSize="8.5">x</tspan></text>

        <line x1="88" y1="212" x2="88" y2="244" stroke="#64748B" strokeWidth="1" />
        <line x1="88" y1="238" x2="129" y2="238" stroke="#475569" strokeWidth="1.1" />
        <ArrowHead x={88} y={238} angleDeg={180} color="#475569" len={5} halfW={2.2} />
        <ArrowHead x={129} y={238} angleDeg={0} color="#475569" len={5} halfW={2.2} />
        <text x="108" y="253" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="600">c<tspan dy="3" fontSize="8.5">y</tspan></text>

        {/* Key Points A, B, C */}
        <circle cx="88" cy="212" r="3.5" fill="#140404" />
        <text x="74" y="226" fill="#140404" fontSize="13" fontWeight="700">A</text>

        <circle cx="231" cy="212" r="3.5" fill="#140404" />
        <text x="237" y="226" fill="#140404" fontSize="13" fontWeight="700">B</text>

        <circle cx="129" cy="171" r="4" fill="#140404" />
        <text x="137" y="164" fill="#140404" fontSize="13" fontWeight="700">C</text>

        {/* Properties Summary Card */}
        <rect x="286" y="42" width="166" height="162" rx="10" fill="#FAFAFA" stroke="#140404" strokeWidth="1.4" />
        <text x="300" y="68" fill="#140404" fontSize="12.5" fontWeight="600">
          c<tspan dy="3" fontSize="9">u</tspan><tspan dy="-3"> = 5.30 cm</tspan>
        </text>
        <text x="300" y="92" fill="#140404" fontSize="12.5" fontWeight="600">
          c<tspan dy="3" fontSize="9">v</tspan><tspan dy="-3"> = 3.03 cm</tspan>
        </text>
        <text x="300" y="116" fill="#140404" fontSize="12.5" fontWeight="600">
          c<tspan dy="3" fontSize="9">x</tspan><tspan dy="-3"> = c</tspan><tspan dy="3" fontSize="9">y</tspan><tspan dy="-3"> = 2.14 cm</tspan>
        </text>
        <text x="300" y="142" fill="#140404" fontSize="12.5" fontWeight="600">
          I<tspan dy="3" fontSize="9">uu</tspan><tspan dy="-3"> = 93.6 cm⁴</tspan>
        </text>
        <text x="300" y="166" fill="#140404" fontSize="12.5" fontWeight="600">
          I<tspan dy="3" fontSize="9">vv</tspan><tspan dy="-3"> = 24.4 cm⁴</tspan>
        </text>
        <text x="300" y="190" fill="#140404" fontSize="12.5" fontWeight="600">A = 11.4 cm²</text>
        <text x="369" y="226" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="600">
          75 × 75 × 8 mm Equal Angle
        </text>
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q.6 — Semicircle on top of square of side d, reference axis P-P
  // ---------------------------------------------------------------------------
  if (id === 'me19-q6') {
    return (
      <svg
        viewBox="0 0 320 250"
        className={cls}
        fill="none"
        role="img"
        aria-label="Composite shape formed by a semicircle of diameter d resting on a square of side d with horizontal reference axis P-P along the junction"
      >
        <path
          d="M104 92 A56 56 0 0 1 216 92 V204 H104 Z"
          fill="#F3F4F6"
          stroke="#140404"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Internal diameter line along P-P */}
        <line x1="104" y1="92" x2="216" y2="92" stroke="#140404" strokeWidth="1.4" />

        {/* Reference axis P-P */}
        <line x1="48" y1="92" x2="272" y2="92" stroke="#B45309" strokeWidth="1.5" strokeDasharray="5 4" />
        <text x="34" y="96" fill="#B45309" fontSize="13" fontWeight="700">P</text>
        <text x="280" y="96" fill="#B45309" fontSize="13" fontWeight="700">P</text>

        {/* Dimension d (vertical left) */}
        <DimLine x1={82} y1={92} x2={82} y2={204} label="d" labelDx={-14} labelDy={4} />
        {/* Dimension d (horizontal bottom) */}
        <DimLine x1={104} y1={226} x2={216} y2={226} label="d" labelDy={15} />
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q.(7-9) — Simply supported beam AB (8 m) with UDL over left 4 m
  // ---------------------------------------------------------------------------
  if (id === 'me19-q7-9') {
    return (
      <svg
        viewBox="0 0 420 190"
        className={cls}
        fill="none"
        role="img"
        aria-label="Simply supported beam AB of length 8 m with uniformly distributed load of 8 kN/m over the left 4 m span"
      >
        {/* UDL block over left half (4 m) */}
        <rect x="64" y="46" width="146" height="36" fill="#FFFBEB" stroke="#D7A613" strokeWidth="1.5" />
        {[74, 94, 114, 134, 154, 174, 194].map((x) => (
          <g key={x}>
            <line x1={x} y1="46" x2={x} y2="79" stroke="#D7A613" strokeWidth="1.4" />
            <ArrowHead x={x} y={82} angleDeg={90} color="#D7A613" len={5.5} halfW={2.5} />
          </g>
        ))}
        <text x="137" y="28" textAnchor="middle" fill="#B45309" fontSize="13" fontWeight="700">
          8 kN/m*
        </text>
        <text x="137" y="41" textAnchor="middle" fill="#64748B" fontSize="9.5" fontWeight="500">
          (*hand-corrected on paper from 4 kN/m)
        </text>

        {/* Beam AB */}
        <rect x="60" y="83" width="300" height="8" rx="2" fill="#140404" />

        {/* Upward support reaction arrows at A and B */}
        <line x1="64" y1="132" x2="64" y2="95" stroke="#140404" strokeWidth="2" />
        <ArrowHead x={64} y={92} angleDeg={-90} />
        <text x="48" y="114" fill="#140404" fontSize="13.5" fontWeight="700">A</text>

        <line x1="356" y1="132" x2="356" y2="95" stroke="#140404" strokeWidth="2" />
        <ArrowHead x={356} y={92} angleDeg={-90} />
        <text x="368" y="114" fill="#140404" fontSize="13.5" fontWeight="700">B</text>

        {/* Midpoint dashed witness */}
        <line x1="210" y1="91" x2="210" y2="162" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="3 3" />
        <line x1="64" y1="136" x2="64" y2="162" stroke="#94A3B8" strokeWidth="1.1" />
        <line x1="356" y1="136" x2="356" y2="162" stroke="#94A3B8" strokeWidth="1.1" />

        {/* Span dimensions */}
        <DimLine x1={64} y1={154} x2={210} y2={154} label="4 m" labelDy={16} />
        <DimLine x1={210} y1={154} x2={356} y2={154} label="4 m" labelDy={16} />
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Q.9 Option Diagrams (A)–(E) — Bending Moment Variation Silhouettes
  // ---------------------------------------------------------------------------
  if (id === 'me19-q9-a') {
    return (
      <svg viewBox="0 0 180 76" className={cls} fill="none" role="img" aria-label="Option A: Parabolic curve peaking left of center transitioning smoothly to straight line on right half">
        <path d="M14 18 Q52 74 90 55.3 L166 18 Z" fill="#1E293B" stroke="#140404" strokeWidth="1.5" strokeLinejoin="round" />
        <line x1="10" y1="18" x2="170" y2="18" stroke="#140404" strokeWidth="1.8" />
      </svg>
    );
  }

  if (id === 'me19-q9-b') {
    return (
      <svg viewBox="0 0 180 76" className={cls} fill="none" role="img" aria-label="Option B: Straight line on left half transitioning to parabolic curve peaking right of center">
        <path d="M14 18 L90 55.3 Q128 74 166 18 Z" fill="#1E293B" stroke="#140404" strokeWidth="1.5" strokeLinejoin="round" />
        <line x1="10" y1="18" x2="170" y2="18" stroke="#140404" strokeWidth="1.8" />
      </svg>
    );
  }

  if (id === 'me19-q9-c') {
    return (
      <svg viewBox="0 0 180 76" className={cls} fill="none" role="img" aria-label="Option C: Sign-reversing S-shaped diagram below baseline on left half and above baseline on right half">
        <path d="M14 38 Q52 72 90 38 Z" fill="#1E293B" stroke="#140404" strokeWidth="1.5" />
        <path d="M90 38 Q128 4 166 38 Z" fill="#1E293B" stroke="#140404" strokeWidth="1.5" />
        <line x1="10" y1="38" x2="170" y2="38" stroke="#140404" strokeWidth="1.8" />
      </svg>
    );
  }

  if (id === 'me19-q9-d') {
    return (
      <svg viewBox="0 0 180 76" className={cls} fill="none" role="img" aria-label="Option D: Piecewise linear triangular bending moment diagram with sharp vertex left of center">
        <path d="M14 18 L56 62 L166 18 Z" fill="#1E293B" stroke="#140404" strokeWidth="1.5" strokeLinejoin="miter" />
        <line x1="10" y1="18" x2="170" y2="18" stroke="#140404" strokeWidth="1.8" />
      </svg>
    );
  }

  if (id === 'me19-q9-e') {
    return (
      <svg viewBox="0 0 180 76" className={cls} fill="none" role="img" aria-label="Option E: Concave-inward downward cusp peaking sharply near midspan">
        <path d="M14 18 Q68 24 98 62 Q112 24 166 18 Z" fill="#1E293B" stroke="#140404" strokeWidth="1.5" strokeLinejoin="round" />
        <line x1="10" y1="18" x2="170" y2="18" stroke="#140404" strokeWidth="1.8" />
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q.(10-12) — Reservoir Wall Cross Section (10 m height)
  // ---------------------------------------------------------------------------
  if (id === 'me19-q10-12') {
    return (
      <svg
        viewBox="0 0 385 268"
        className={cls}
        fill="none"
        role="img"
        aria-label="Cross section of a 10 m high reservoir wall pinned to roof at top with reaction RT, fixed at base with reaction RB, holding full-height water on right"
      >
        {/* Hydrostatic water pressure triangle on right side of wall */}
        <polygon points="168,48 168,224 268,224" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.6" />
        {[82, 116, 150, 184, 212].map((y) => {
          const xStart = 168 + ((y - 48) / 176) * 94;
          return (
            <g key={y}>
              <line x1={xStart} y1={y} x2="172" y2={y} stroke="#0284C7" strokeWidth="1.3" />
              <ArrowHead x={169} y={y} angleDeg={180} color="#0284C7" len={5.5} halfW={2.4} />
            </g>
          );
        })}

        {/* Roof slab extending right from top pin */}
        <rect x="168" y="42" width="166" height="10" fill="#F1F5F9" stroke="#140404" strokeWidth="1.5" />

        {/* Floor slab extending right from fixed base */}
        <rect x="168" y="224" width="166" height="13" fill="#F1F5F9" stroke="#140404" strokeWidth="1.5" />

        {/* Vertical Wall */}
        <rect x="156" y="48" width="12" height="176" fill="#CBD5E1" stroke="#140404" strokeWidth="1.8" />

        {/* Top Pin at (162, 48) */}
        <circle cx="162" cy="48" r="5.5" fill="#140404" />

        {/* Fixed base hatch under wall */}
        <GroundHatch x1={134} x2={188} y={224} dir={1} />

        {/* Horizontal reactions RT (top) and RB (bottom) */}
        <line x1="112" y1="48" x2="150" y2="48" stroke="#DC2626" strokeWidth="2" />
        <ArrowHead x={153} y={48} angleDeg={0} color="#DC2626" />
        <text x="104" y="52" textAnchor="end" fill="#DC2626" fontSize="13" fontWeight="700">
          R<tspan dy="3" fontSize="9.5">T</tspan>
        </text>

        <line x1="112" y1="224" x2="150" y2="224" stroke="#DC2626" strokeWidth="2" />
        <ArrowHead x={153} y={224} angleDeg={0} color="#DC2626" />
        <text x="104" y="228" textAnchor="end" fill="#DC2626" fontSize="13" fontWeight="700">
          R<tspan dy="3" fontSize="9.5">B</tspan>
        </text>

        {/* Height dimension 10 m */}
        <DimLine x1={116} y1={56} x2={116} y2={216} label="10 m" labelDx={-22} labelDy={4} />

        {/* Coordinate x measured downward from top */}
        <line x1="36" y1="48" x2="62" y2="48" stroke="#140404" strokeWidth="1.4" />
        <line x1="49" y1="48" x2="49" y2="124" stroke="#140404" strokeWidth="1.7" />
        <ArrowHead x={49} y={127} angleDeg={90} />
        <text x="34" y="92" fill="#140404" fontSize="13" fontWeight="700">x</text>

        {/* Callouts for Water and Wall */}
        <rect x="278" y="106" width="66" height="24" rx="5" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.3" />
        <text x="311" y="122" textAnchor="middle" fill="#0369A1" fontSize="12" fontWeight="700">Water</text>
        <line x1="278" y1="118" x2="218" y2="132" stroke="#0284C7" strokeWidth="1.2" />
        <ArrowHead x={215} y={133} angleDeg={167} color="#0284C7" len={5.5} halfW={2.4} />

        <text x="256" y="186" fill="#140404" fontSize="12.5" fontWeight="700">Wall</text>
        <line x1="252" y1="182" x2="172" y2="182" stroke="#140404" strokeWidth="1.2" />
        <ArrowHead x={170} y={182} angleDeg={180} len={5.5} halfW={2.4} />
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q.13 — Simply supported beam (8 m) with 5 kN/m UDL and CCW end moments
  // ---------------------------------------------------------------------------
  if (id === 'me19-q13') {
    return (
      <svg
        viewBox="0 0 430 198"
        className={cls}
        fill="none"
        role="img"
        aria-label="Simply supported beam AB of span 8 m carrying 5 kN/m UDL with counter-clockwise 60 kNm end moment at A and counter-clockwise 40 kNm end moment at B"
      >
        {/* UDL 5 kN/m */}
        <rect x="92" y="64" width="246" height="34" fill="#FFFBEB" stroke="#D7A613" strokeWidth="1.5" />
        {[106, 134, 162, 190, 218, 246, 274, 302, 324].map((x) => (
          <g key={x}>
            <line x1={x} y1="64" x2={x} y2="95" stroke="#D7A613" strokeWidth="1.35" />
            <ArrowHead x={x} y={98} angleDeg={90} color="#D7A613" len={5} halfW={2.3} />
          </g>
        ))}
        <text x="215" y="54" textAnchor="middle" fill="#B45309" fontSize="12.5" fontWeight="700">
          5 kN/m
        </text>

        {/* Beam AB */}
        <rect x="88" y="99" width="254" height="8" rx="2" fill="#140404" />

        {/* Supports at A and B */}
        <line x1="92" y1="144" x2="92" y2="111" stroke="#140404" strokeWidth="2" />
        <ArrowHead x={92} y={108} angleDeg={-90} />
        <text x="72" y="106" fill="#140404" fontSize="13.5" fontWeight="700">A</text>

        <line x1="338" y1="144" x2="338" y2="111" stroke="#140404" strokeWidth="2" />
        <ArrowHead x={338} y={108} angleDeg={-90} />
        <text x="352" y="106" fill="#140404" fontSize="13.5" fontWeight="700">B</text>

        {/* Left end moment: 60 kNm COUNTER-CLOCKWISE (hogging at A) */}
        <path
          d="M78 134 A31 31 0 1 0 78 72"
          stroke="#DC2626"
          strokeWidth="2.1"
          fill="none"
        />
        <ArrowHead x={75} y={71} angleDeg={198} color="#DC2626" len={7.5} halfW={3.5} />
        <text x="68" y="38" textAnchor="middle" fill="#DC2626" fontSize="13" fontWeight="700">
          60 kNm
        </text>

        {/* Right end moment: 40 kNm COUNTER-CLOCKWISE (sagging at B, exact 180° rotation as printed) */}
        <path
          d="M352 72 A31 31 0 1 0 352 134"
          stroke="#DC2626"
          strokeWidth="2.1"
          fill="none"
        />
        <ArrowHead x={355} y={135} angleDeg={18} color="#DC2626" len={7.5} halfW={3.5} />
        <text x="362" y="38" textAnchor="middle" fill="#DC2626" fontSize="13" fontWeight="700">
          40 kNm
        </text>

        {/* Span dimension 8 m */}
        <DimLine x1={92} y1={164} x2={338} y2={164} label="8 m" labelDy={16} />
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Q.13 Option Diagrams (A)–(E) — Hogging drawn ABOVE baseline
  // ---------------------------------------------------------------------------
  if (id === 'me19-q13-a') {
    return (
      <svg viewBox="0 0 176 92" className={cls} fill="none" role="img" aria-label="Option A: Piecewise linear V-shaped BMD dipping below baseline">
        <path d="M18 48 V14 L70 76 L158 26 V48" fill="#FEF3C7" fillOpacity="0.45" stroke="#140404" strokeWidth="1.9" strokeLinejoin="miter" />
        <line x1="12" y1="48" x2="164" y2="48" stroke="#140404" strokeWidth="1.5" />
      </svg>
    );
  }

  if (id === 'me19-q13-b') {
    // Exact plot of M_hog(x) = 60 - 32.5x + 2.5x^2: +60 at x=0, 0 at x=2.23, -45.6 at x=6.5, -40 at x=8
    return (
      <svg viewBox="0 0 176 92" className={cls} fill="none" role="img" aria-label="Option B: Parabolic BMD starting above baseline at A, crossing below baseline, ending below baseline at B">
        <path d="M18 48 V14.4 Q88 87.2 158 70.4 V48 Z" fill="#FEF3C7" fillOpacity="0.45" />
        <path d="M18 48 V14.4 Q88 87.2 158 70.4 V48" stroke="#140404" strokeWidth="1.9" fill="none" />
        <line x1="12" y1="48" x2="164" y2="48" stroke="#140404" strokeWidth="1.5" />
      </svg>
    );
  }

  if (id === 'me19-q13-c') {
    return (
      <svg viewBox="0 0 176 92" className={cls} fill="none" role="img" aria-label="Option C: Parabolic BMD staying entirely above baseline from +60 to +40">
        <path d="M18 48 V14.4 Q88 64 158 25.6 V48 Z" fill="#FEF3C7" fillOpacity="0.45" stroke="#140404" strokeWidth="1.9" />
        <line x1="12" y1="48" x2="164" y2="48" stroke="#140404" strokeWidth="1.5" />
      </svg>
    );
  }

  if (id === 'me19-q13-d') {
    return (
      <svg viewBox="0 0 176 92" className={cls} fill="none" role="img" aria-label="Option D: Inverted arch starting below baseline, rising above baseline in middle, ending below baseline">
        <path d="M18 48 V78 Q88 4 158 72 V48" fill="#FEF3C7" fillOpacity="0.45" stroke="#140404" strokeWidth="1.9" />
        <line x1="12" y1="48" x2="164" y2="48" stroke="#140404" strokeWidth="1.5" />
      </svg>
    );
  }

  if (id === 'me19-q13-e') {
    return (
      <svg viewBox="0 0 176 92" className={cls} fill="none" role="img" aria-label="Option E: Parabolic BMD starting above baseline at A, dipping below baseline in middle, ending above baseline at B">
        <path d="M18 48 V14.4 Q88 96 158 25.6 V48" fill="#FEF3C7" fillOpacity="0.45" stroke="#140404" strokeWidth="1.9" />
        <line x1="12" y1="48" x2="164" y2="48" stroke="#140404" strokeWidth="1.5" />
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q.14 — Overhanging Beam (8 m + 2 m) with 4 kN/m full-length UDL
  // ---------------------------------------------------------------------------
  if (id === 'me19-q14') {
    return (
      <svg
        viewBox="0 0 420 185"
        className={cls}
        fill="none"
        role="img"
        aria-label="Overhanging beam supported at A and B (8 m apart) with 2 m overhang beyond B carrying 4 kN/m UDL along full 10 m length"
      >
        {/* Full-length UDL 4 kN/m */}
        <rect x="58" y="46" width="300" height="34" fill="#FFFBEB" stroke="#D7A613" strokeWidth="1.5" />
        {[70, 96, 122, 148, 174, 200, 226, 252, 278, 304, 330, 348].map((x) => (
          <g key={x}>
            <line x1={x} y1="46" x2={x} y2="77" stroke="#D7A613" strokeWidth="1.35" />
            <ArrowHead x={x} y={80} angleDeg={90} color="#D7A613" len={5} halfW={2.3} />
          </g>
        ))}
        <text x="208" y="34" textAnchor="middle" fill="#B45309" fontSize="13" fontWeight="700">
          4 kN/m
        </text>

        {/* Beam */}
        <rect x="56" y="81" width="304" height="8" rx="2" fill="#140404" />

        {/* Support A at x=58 */}
        <line x1="58" y1="130" x2="58" y2="93" stroke="#140404" strokeWidth="2" />
        <ArrowHead x={58} y={90} angleDeg={-90} />
        <text x="70" y="106" fill="#140404" fontSize="13.5" fontWeight="700">A</text>

        {/* Support B at x=298 (8 m from A) */}
        <line x1="298" y1="130" x2="298" y2="93" stroke="#140404" strokeWidth="2" />
        <ArrowHead x={298} y={90} angleDeg={-90} />
        <text x="310" y="106" fill="#140404" fontSize="13.5" fontWeight="700">B</text>

        {/* Coordinate arrow x */}
        <line x1="58" y1="126" x2="108" y2="126" stroke="#0284C7" strokeWidth="1.7" />
        <ArrowHead x={111} y={126} angleDeg={0} color="#0284C7" />
        <text x="119" y="130" fill="#0284C7" fontSize="13" fontWeight="700">x</text>

        {/* Witness lines & span dimensions */}
        <line x1="58" y1="134" x2="58" y2="160" stroke="#94A3B8" strokeWidth="1.1" />
        <line x1="298" y1="134" x2="298" y2="160" stroke="#94A3B8" strokeWidth="1.1" />
        <line x1="358" y1="89" x2="358" y2="160" stroke="#94A3B8" strokeWidth="1.1" />

        <DimLine x1={58} y1={152} x2={298} y2={152} label="8 m" labelDy={16} />
        <DimLine x1={298} y1={152} x2={358} y2={152} label="2 m" labelDy={16} />
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q.(16-18) — Symmetrical Roof Truss with exact 5 dashed section cuts
  // ---------------------------------------------------------------------------
  if (id === 'me19-q16-18') {
    // Nodes (36 px/m): A(56,210), H(128,210), G(200,210), F(272,210), E(344,210)
    //                  B(128,138), C(200,66), D(272,138)
    const nodes: Array<{ id: string; x: number; y: number; lx: number; ly: number }> = [
      { id: 'A', x: 56, y: 210, lx: 42, ly: 214 },
      { id: 'H', x: 128, y: 210, lx: 136, ly: 224 },
      { id: 'G', x: 200, y: 210, lx: 188, ly: 224 },
      { id: 'F', x: 272, y: 210, lx: 280, ly: 224 },
      { id: 'E', x: 344, y: 210, lx: 356, ly: 206 },
      { id: 'B', x: 128, y: 138, lx: 113, ly: 134 },
      { id: 'C', x: 200, y: 66, lx: 200, ly: 55 },
      { id: 'D', x: 272, y: 138, lx: 284, ly: 134 }
    ];

    const cutBoxes = [
      { num: '1', bx: 312, by: 128, x1: 322, y1: 152, x2: 322, y2: 226 },
      { num: '2', bx: 298, by: 96, x1: 306, y1: 120, x2: 248, y2: 226 },
      { num: '3', bx: 242, by: 36, x1: 250, y1: 60, x2: 231, y2: 226 },
      { num: '4', bx: 162, by: 24, x1: 174, y1: 48, x2: 222, y2: 226 },
      { num: '5', bx: 126, by: 58, x1: 144, y1: 82, x2: 190, y2: 226 }
    ];

    return (
      <svg
        viewBox="0 0 462 296"
        className={cls}
        fill="none"
        role="img"
        aria-label="Symmetrical roof truss ABCDEFGH of span 8 m and height 4 m with vertical loads W, 2W, W and five dashed section cuts labeled 1 through 5"
      >
        {/* Truss members */}
        <g stroke="#140404" strokeWidth="2.1" strokeLinecap="round">
          {/* Bottom chord */}
          <line x1="56" y1="210" x2="344" y2="210" />
          {/* Top chords */}
          <line x1="56" y1="210" x2="200" y2="66" />
          <line x1="200" y1="66" x2="344" y2="210" />
          {/* Verticals BH, CG, DF */}
          <line x1="128" y1="138" x2="128" y2="210" />
          <line x1="200" y1="66" x2="200" y2="210" />
          <line x1="272" y1="138" x2="272" y2="210" />
          {/* Diagonals BG, DG */}
          <line x1="128" y1="138" x2="200" y2="210" />
          <line x1="272" y1="138" x2="200" y2="210" />
        </g>

        {/* All 5 dashed section cuts */}
        {cutBoxes.map((c) => (
          <g key={c.num}>
            <line
              x1={c.x1}
              y1={c.y1}
              x2={c.x2}
              y2={c.y2}
              stroke="#0284C7"
              strokeWidth="1.6"
              strokeDasharray="6 4"
            />
            <rect x={c.bx} y={c.by} width="20" height="20" rx="4" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.4" />
            <text x={c.bx + 10} y={c.by + 14} textAnchor="middle" fill="#0369A1" fontSize="11.5" fontWeight="700">
              {c.num}
            </text>
          </g>
        ))}

        {/* Upward support reactions at A and E */}
        <line x1="56" y1="252" x2="56" y2="215" stroke="#140404" strokeWidth="2" />
        <ArrowHead x={56} y={212} angleDeg={-90} />
        <line x1="344" y1="252" x2="344" y2="215" stroke="#140404" strokeWidth="2" />
        <ArrowHead x={344} y={212} angleDeg={-90} />

        {/* Downward point loads at H (W), G (2W), F (W) */}
        {[
          { x: 128, label: 'W' },
          { x: 200, label: '2W' },
          { x: 272, label: 'W' }
        ].map((ld) => (
          <g key={ld.x}>
            <line x1={ld.x} y1="212" x2={ld.x} y2="245" stroke="#DC2626" strokeWidth="1.9" />
            <ArrowHead x={ld.x} y={248} angleDeg={90} color="#DC2626" />
            <text x={ld.x} y="262" textAnchor="middle" fill="#DC2626" fontSize="12" fontWeight="700">
              {ld.label}
            </text>
          </g>
        ))}

        {/* Joint dots & labels */}
        {nodes.map((n) => (
          <g key={n.id}>
            <circle cx={n.x} cy={n.y} r="3.2" fill="#140404" />
            <text x={n.lx} y={n.ly} textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
              {n.id}
            </text>
          </g>
        ))}

        {/* Height dimension 4 m on right */}
        <DimLine x1={408} y1={66} x2={408} y2={210} label="4 m" labelDx={22} labelDy={4} />

        {/* Bottom bay dimensions: 4 × 2 m */}
        <DimLine x1={56} y1={276} x2={128} y2={276} label="2 m" labelDy={14} />
        <DimLine x1={128} y1={276} x2={200} y2={276} label="2 m" labelDy={14} />
        <DimLine x1={200} y1={276} x2={272} y2={276} label="2 m" labelDy={14} />
        <DimLine x1={272} y1={276} x2={344} y2={276} label="2 m" labelDy={14} />
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q.19 — Wall-Mounted Truss ABCDEF with 10 kN vertical load at F
  // ---------------------------------------------------------------------------
  if (id === 'me19-q19') {
    // A(96,44) pinned, B(96,140) roller, D(286,44), E(286,198), F(196,198), C(169,103)
    return (
      <svg
        viewBox="0 0 380 280"
        className={cls}
        fill="none"
        role="img"
        aria-label="Wall-mounted truss ABCDEF pinned at A and roller-supported at B with member BF inclined at 30 degrees and a 10 kN downward load at F"
      >
        {/* Wall support at A (pin) */}
        <VertWallHatch x={72} y1={30} y2={62} side={-1} />
        <polygon points="72,38 96,44 72,54" fill="#E2E8F0" stroke="#140404" strokeWidth="1.6" />

        {/* Wall support at B (roller) */}
        <VertWallHatch x={66} y1={124} y2={156} side={-1} />
        <circle cx="71.5" cy="134" r="4.5" fill="#FFFFFF" stroke="#140404" strokeWidth="1.5" />
        <circle cx="71.5" cy="146" r="4.5" fill="#FFFFFF" stroke="#140404" strokeWidth="1.5" />
        <polygon points="76,130 96,140 76,150" fill="#E2E8F0" stroke="#140404" strokeWidth="1.6" />

        {/* Truss members */}
        <g stroke="#140404" strokeWidth="2.1" strokeLinecap="round">
          <line x1="96" y1="44" x2="286" y2="44" /> {/* AD */}
          <line x1="96" y1="44" x2="96" y2="140" /> {/* AB */}
          <line x1="286" y1="44" x2="286" y2="198" /> {/* DE */}
          <line x1="96" y1="44" x2="286" y2="198" /> {/* AE through C */}
          <line x1="96" y1="140" x2="286" y2="44" /> {/* BD through C */}
          <line x1="96" y1="140" x2="196" y2="198" /> {/* BF (exact 30°) */}
          <line x1="196" y1="198" x2="286" y2="198" /> {/* EF */}
        </g>

        {/* Horizontal dashed reference line & 30° arc at F */}
        <line x1="138" y1="198" x2="196" y2="198" stroke="#64748B" strokeWidth="1.3" strokeDasharray="4 3" />
        <path d="M160 198 A36 36 0 0 1 164.8 180" stroke="#B45309" strokeWidth="1.5" fill="none" />
        <text x="148" y="191" textAnchor="end" fill="#B45309" fontSize="12" fontWeight="700">30°</text>

        {/* Vertical 10 kN downward load at F */}
        <line x1="196" y1="201" x2="196" y2="254" stroke="#DC2626" strokeWidth="2.2" />
        <ArrowHead x={196} y={258} angleDeg={90} color="#DC2626" />
        <text x="208" y="254" fill="#DC2626" fontSize="13" fontWeight="700">10 kN</text>

        {/* Joints & labels */}
        {[
          { id: 'A', x: 96, y: 44, lx: 100, ly: 32 },
          { id: 'B', x: 96, y: 140, lx: 92, ly: 158 },
          { id: 'C', x: 169, y: 103, lx: 185, ly: 108 },
          { id: 'D', x: 286, y: 44, lx: 298, ly: 44 },
          { id: 'E', x: 286, y: 198, lx: 298, ly: 198 },
          { id: 'F', x: 196, y: 198, lx: 207, ly: 215 }
        ].map((n) => (
          <g key={n.id}>
            <circle cx={n.x} cy={n.y} r="3.5" fill="#140404" />
            <text x={n.lx} y={n.ly} fill="#140404" fontSize="13" fontWeight="700">{n.id}</text>
          </g>
        ))}
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q.20 — Truss X (Pratt: \ \ / /) & Truss Y (Howe: / / \ \)
  // ---------------------------------------------------------------------------
  if (id === 'me19-q20') {
    const renderTruss = (ox: number, title: string, pattern: 'pratt' | 'howe') => {
      const bay = 46;
      const topY = 66;
      const botY = 112;
      const xs = [ox, ox + bay, ox + 2 * bay, ox + 3 * bay, ox + 4 * bay];
      const loads = ['½ kN', '1 kN', '1 kN', '1 kN', '½ kN'];

      return (
        <g>
          {/* Top loads */}
          {xs.map((x, i) => (
            <g key={i}>
              <line x1={x} y1={34} x2={x} y2={61} stroke="#DC2626" strokeWidth="1.6" />
              <ArrowHead x={x} y={64} angleDeg={90} color="#DC2626" len={5.5} halfW={2.5} />
              <text x={x} y={26} textAnchor="middle" fill="#140404" fontSize="10.5" fontWeight="600">
                {loads[i]}
              </text>
            </g>
          ))}

          {/* Chords & verticals */}
          <g stroke="#140404" strokeWidth="1.9" strokeLinecap="round">
            <line x1={xs[0]} y1={topY} x2={xs[4]} y2={topY} />
            <line x1={xs[0]} y1={botY} x2={xs[4]} y2={botY} />
            {xs.map((x) => (
              <line key={x} x1={x} y1={topY} x2={x} y2={botY} />
            ))}
            {/* Diagonals */}
            {pattern === 'pratt' ? (
              <>
                <line x1={xs[0]} y1={topY} x2={xs[1]} y2={botY} />
                <line x1={xs[1]} y1={topY} x2={xs[2]} y2={botY} />
                <line x1={xs[2]} y1={botY} x2={xs[3]} y2={topY} />
                <line x1={xs[3]} y1={botY} x2={xs[4]} y2={topY} />
              </>
            ) : (
              <>
                <line x1={xs[0]} y1={botY} x2={xs[1]} y2={topY} />
                <line x1={xs[1]} y1={botY} x2={xs[2]} y2={topY} />
                <line x1={xs[2]} y1={topY} x2={xs[3]} y2={botY} />
                <line x1={xs[3]} y1={topY} x2={xs[4]} y2={botY} />
              </>
            )}
          </g>

          {/* Left pin support */}
          <polygon
            points={`${xs[0]},${botY} ${xs[0] - 8},${botY + 13} ${xs[0] + 8},${botY + 13}`}
            fill="#E2E8F0"
            stroke="#140404"
            strokeWidth="1.4"
          />
          <GroundHatch x1={xs[0] - 11} x2={xs[0] + 11} y={botY + 13} dir={1} />

          {/* Right roller support */}
          <polygon
            points={`${xs[4]},${botY} ${xs[4] - 8},${botY + 11} ${xs[4] + 8},${botY + 11}`}
            fill="#E2E8F0"
            stroke="#140404"
            strokeWidth="1.4"
          />
          <circle cx={xs[4] - 4} cy={botY + 14.5} r="3.2" fill="#FFFFFF" stroke="#140404" strokeWidth="1.3" />
          <circle cx={xs[4] + 4} cy={botY + 14.5} r="3.2" fill="#FFFFFF" stroke="#140404" strokeWidth="1.3" />
          <line x1={xs[4] - 11} y1={botY + 18} x2={xs[4] + 11} y2={botY + 18} stroke="#140404" strokeWidth="1.4" />

          {/* Height dimension 1 m */}
          <DimLine x1={xs[4] + 18} y1={topY} x2={xs[4] + 18} y2={botY} label="1 m" labelDx={16} labelDy={4} />

          {/* Span dimension 1 m × 4 */}
          <DimLine x1={xs[0]} y1={154} x2={xs[4]} y2={154} label="1 m × 4" labelDy={16} />

          {/* Title */}
          <text
            x={ox + 2 * bay}
            y={196}
            textAnchor="middle"
            fill="#140404"
            fontSize="13.5"
            fontWeight="700"
            textDecoration="underline"
          >
            {title}
          </text>
        </g>
      );
    };

    return (
      <svg
        viewBox="0 0 546 212"
        className={cls}
        fill="none"
        role="img"
        aria-label="Comparison of Truss X (Pratt diagonals sloping down toward center) and Truss Y (Howe diagonals sloping up toward center), each 4 bays of 1 m by 1 m"
      >
        {renderTruss(34, 'Truss X', 'pratt')}
        {renderTruss(304, 'Truss Y', 'howe')}
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q21-(a) — Cam-and-Rocker Valve Mechanism
  // ---------------------------------------------------------------------------
  if (id === 'me19-q21a') {
    return (
      <svg
        viewBox="0 0 468 298"
        className={cls}
        fill="none"
        role="img"
        aria-label="Valve operating mechanism with fixed frame 1, pinion gear 2, gear wheel fitted with cam 3, rocker arm 4 carrying rollers A and B, and reciprocating valve 5"
      >
        {/* Pinion gear (2) at (126, 224) */}
        <circle cx="126" cy="224" r="21" fill="#FEF3C7" stroke="#140404" strokeWidth="1.8" />
        <circle cx="126" cy="224" r="17" stroke="#64748B" strokeWidth="1.1" strokeDasharray="3 3" />
        <circle cx="126" cy="224" r="5" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <circle cx="126" cy="224" r="2" fill="#140404" />
        <text x="118" y="216" fill="#140404" fontSize="11.5" fontWeight="700">2</text>
        {/* CCW rotation arrow under pinion */}
        <path d="M106 248 A28 28 0 0 0 148 248" stroke="#0284C7" strokeWidth="1.6" fill="none" />
        <ArrowHead x={150} y={246} angleDeg={-38} color="#0284C7" len={5.5} halfW={2.5} />

        {/* Gear wheel fitted with Cam (3) centered at (162, 168) */}
        {/* Gear pitch circle meshing with pinion */}
        <circle cx="162" cy="168" r="46" stroke="#64748B" strokeWidth="1.4" strokeDasharray="5 3" />
        {/* Pear-shaped cam body (3) */}
        <path
          d="M126 178 C118 148 140 120 162 110 C186 98 206 106 210 124 C214 146 200 184 180 200 C158 216 132 204 126 178 Z"
          fill="#F1F5F9"
          stroke="#140404"
          strokeWidth="2"
        />
        {/* Inner gear boss & fixed bearing (1) */}
        <circle cx="162" cy="168" r="25" stroke="#140404" strokeWidth="1.4" />
        <circle cx="162" cy="168" r="6" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <circle cx="162" cy="168" r="2.2" fill="#140404" />
        <GroundHatch x1={144} x2={180} y={178} dir={1} />
        <text x="162" y="194" textAnchor="middle" fill="#140404" fontSize="11" fontWeight="700">1</text>
        <text x="184" y="138" fill="#140404" fontSize="12" fontWeight="700">3</text>
        <text x="148" y="156" fill="#140404" fontSize="11.5" fontWeight="700">3</text>
        {/* CW rotation arrow beside cam */}
        <path d="M222 126 A58 58 0 0 1 218 176" stroke="#0284C7" strokeWidth="1.6" fill="none" />
        <ArrowHead x={217} y={179} angleDeg={110} color="#0284C7" len={5.5} halfW={2.5} />

        {/* Roller A at (186, 97) riding on cam */}
        <circle cx="186" cy="97" r="11" fill="#FFFFFF" stroke="#140404" strokeWidth="1.8" />
        <circle cx="186" cy="97" r="2.5" fill="#140404" />

        {/* Rocker arm (4) arching from Roller A over central pivot (268, 66) to Roller B (350, 102) */}
        <path
          d="M178 90 Q268 38 358 95 L350 107 Q268 58 186 102 Z"
          fill="#E2E8F0"
          stroke="#140404"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <text x="234" y="65" fill="#140404" fontSize="12" fontWeight="700">4</text>

        {/* Central fixed pivot (1) for Rocker arm */}
        <polygon points="268,66 256,88 280,88" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <circle cx="268" cy="66" r="6" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <circle cx="268" cy="66" r="2.2" fill="#140404" />
        <GroundHatch x1={244} x2={292} y={88} dir={1} />
        <text x="256" y="106" fill="#140404" fontSize="11.5" fontWeight="700">1</text>

        {/* Roller B at (350, 102) */}
        <circle cx="350" cy="102" r="13" fill="#FFFFFF" stroke="#140404" strokeWidth="1.8" />
        <circle cx="350" cy="102" r="2.5" fill="#140404" />

        {/* Valve (5) */}
        {/* Tappet head */}
        <rect x="314" y="115" width="72" height="11" rx="2" fill="#CBD5E1" stroke="#140404" strokeWidth="1.8" />
        {/* Stem */}
        <rect x="345" y="126" width="10" height="86" fill="#CBD5E1" stroke="#140404" strokeWidth="1.6" />
        {/* Lower disc */}
        <rect x="322" y="212" width="56" height="10" rx="2" fill="#CBD5E1" stroke="#140404" strokeWidth="1.8" />
        {/* Centerline of valve */}
        <line x1="350" y1="110" x2="350" y2="236" stroke="#64748B" strokeWidth="1.1" strokeDasharray="5 3" />
        <text x="372" y="124" fill="#140404" fontSize="12" fontWeight="700">5</text>

        {/* Fixed Valve Guide Sleeves (1) */}
        <rect x="335" y="138" width="10" height="62" fill="#F8FAFC" stroke="#140404" strokeWidth="1.5" />
        <VertWallHatch x={335} y1={138} y2={200} side={-1} />
        <rect x="355" y="138" width="10" height="62" fill="#F8FAFC" stroke="#140404" strokeWidth="1.5" />
        <VertWallHatch x={365} y1={138} y2={200} side={1} />
        <text x="320" y="174" textAnchor="end" fill="#140404" fontSize="12" fontWeight="700">1</text>

        {/* Reciprocating arrows */}
        <line x1="382" y1="158" x2="382" y2="192" stroke="#0284C7" strokeWidth="1.5" />
        <ArrowHead x={382} y={194} angleDeg={90} color="#0284C7" len={5} halfW={2.3} />
        <line x1="392" y1="192" x2="392" y2="158" stroke="#0284C7" strokeWidth="1.5" />
        <ArrowHead x={392} y={156} angleDeg={-90} color="#0284C7" len={5} halfW={2.3} />

        {/* Text Callouts */}
        <text x="206" y="42" fill="#140404" fontSize="12" fontWeight="700">Rocker arm</text>
        <text x="128" y="96" fill="#140404" fontSize="11.5" fontWeight="600">Roller A</text>
        <text x="372" y="96" fill="#140404" fontSize="11.5" fontWeight="600">Roller B</text>
        <text x="16" y="148" fill="#140404" fontSize="11.5" fontWeight="600">Gear wheel fitted</text>
        <text x="24" y="163" fill="#140404" fontSize="11.5" fontWeight="600">with a Cam</text>
        <text x="22" y="232" fill="#140404" fontSize="11.5" fontWeight="600">Pinion gear</text>
        <text x="282" y="226" fill="#140404" fontSize="12" fontWeight="600">Valve</text>
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q21-(b) — Four-Bar Link Mechanism OABC
  // ---------------------------------------------------------------------------
  if (id === 'me19-q21b') {
    // Exact geometry (240 px/m): O(70,176), C(358,176), A(106,113.6), B(191.7,80)
    return (
      <svg
        viewBox="0 0 446 242"
        className={cls}
        fill="none"
        role="img"
        aria-label="Four-bar link mechanism OABC with fixed base OC = 1.2 m, crank OA = 0.3 m at 60 degrees rotating clockwise at 8 rad/s, and rocker BC = 0.8 m at 30 degrees"
      >
        {/* Fixed baseline OC */}
        <line x1="48" y1="176" x2="394" y2="176" stroke="#64748B" strokeWidth="1.3" strokeDasharray="5 4" />

        {/* Fixed pivots O and C */}
        <polygon points="70,176 58,194 82,194" fill="#E2E8F0" stroke="#140404" strokeWidth="1.6" />
        <GroundHatch x1={50} x2={90} y={194} dir={1} />

        <polygon points="358,176 346,194 370,194" fill="#E2E8F0" stroke="#140404" strokeWidth="1.6" />
        <GroundHatch x1={338} x2={378} y={194} dir={1} />

        {/* Links drawn as sleek rounded bars */}
        <line x1="70" y1="176" x2="106" y2="113.6" stroke="#140404" strokeWidth="11" strokeLinecap="round" />
        <line x1="70" y1="176" x2="106" y2="113.6" stroke="#F8FAFC" strokeWidth="7.5" strokeLinecap="round" />

        <line x1="106" y1="113.6" x2="191.7" y2="80" stroke="#140404" strokeWidth="11" strokeLinecap="round" />
        <line x1="106" y1="113.6" x2="191.7" y2="80" stroke="#F8FAFC" strokeWidth="7.5" strokeLinecap="round" />

        <line x1="191.7" y1="80" x2="358" y2="176" stroke="#140404" strokeWidth="11" strokeLinecap="round" />
        <line x1="191.7" y1="80" x2="358" y2="176" stroke="#F8FAFC" strokeWidth="7.5" strokeLinecap="round" />

        {/* Link centerlines */}
        <line x1="70" y1="176" x2="106" y2="113.6" stroke="#64748B" strokeWidth="1" strokeDasharray="4 3" />
        <line x1="106" y1="113.6" x2="191.7" y2="80" stroke="#64748B" strokeWidth="1" strokeDasharray="4 3" />
        <line x1="191.7" y1="80" x2="358" y2="176" stroke="#64748B" strokeWidth="1" strokeDasharray="4 3" />

        {/* Pin joints */}
        {[
          { id: 'O', x: 70, y: 176, lx: 46, ly: 178 },
          { id: 'A', x: 106, y: 113.6, lx: 96, ly: 98 },
          { id: 'B', x: 191.7, y: 80, lx: 198, ly: 66 },
          { id: 'C', x: 358, y: 176, lx: 374, ly: 168 }
        ].map((p) => (
          <g key={p.id}>
            <circle cx={p.x} cy={p.y} r="3.5" fill="#140404" />
            <text x={p.lx} y={p.ly} fill="#140404" fontSize="13.5" fontWeight="700">{p.id}</text>
          </g>
        ))}

        {/* 60° angle arc at O */}
        <path d="M104 176 A34 34 0 0 0 87 146.5" stroke="#B45309" strokeWidth="1.5" fill="none" />
        <text x="108" y="164" fill="#B45309" fontSize="12" fontWeight="700">60°</text>

        {/* 30° angle arc at C */}
        <path d="M306 176 A52 52 0 0 1 313 150" stroke="#B45309" strokeWidth="1.5" fill="none" />
        <text x="292" y="168" textAnchor="end" fill="#B45309" fontSize="12" fontWeight="700">30°</text>

        {/* Clockwise 8 rad/s rotation arrow on crank OA */}
        <path d="M58 134 A46 46 0 0 1 114 148" stroke="#DC2626" strokeWidth="1.7" fill="none" />
        <ArrowHead x={115} y={151} angleDeg={72} color="#DC2626" len={6} halfW={2.8} />
        <text x="16" y="142" fill="#DC2626" fontSize="12.5" fontWeight="700">8 rad/s</text>

        {/* Dimension OC = 1.2 m */}
        <line x1="70" y1="200" x2="70" y2="226" stroke="#94A3B8" strokeWidth="1.1" />
        <line x1="358" y1="200" x2="358" y2="226" stroke="#94A3B8" strokeWidth="1.1" />
        <DimLine x1={70} y1={218} x2={358} y2={218} label="1.2 m" labelDy={16} />

        {/* Given link lengths legend */}
        <rect x="330" y="22" width="102" height="52" rx="8" fill="#FAFAFA" stroke="rgba(0,0,0,0.14)" strokeWidth="1.2" />
        <text x="342" y="43" fill="#140404" fontSize="12.5" fontWeight="700">OA = 0.3 m</text>
        <text x="342" y="63" fill="#140404" fontSize="12.5" fontWeight="700">BC = 0.8 m</text>
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q22 — Slotted Lever OA & Sliding Block B on Fixed Rod CD
  // ---------------------------------------------------------------------------
  return (
    <svg
      viewBox="0 0 436 296"
      className={cls}
      fill="none"
      role="img"
      aria-label="Slotted lever OA rotating anticlockwise at 8 rad/s at 45 degrees engaging pin Q on sliding block B moving along fixed horizontal rod CD with OQ = 2 m"
    >
      {/* Fixed vertical walls C (left) and D (right) */}
      <VertWallHatch x={64} y1={86} y2={152} side={-1} />
      <VertWallHatch x={374} y1={86} y2={152} side={1} />
      <text x="42" y="122" fill="#140404" fontSize="13.5" fontWeight="700">C</text>
      <text x="394" y="122" fill="#140404" fontSize="13.5" fontWeight="700">D</text>

      {/* Fixed horizontal rod CD */}
      <rect x="64" y="112" width="310" height="12" fill="#F1F5F9" stroke="#140404" strokeWidth="1.6" />

      {/* Sliding Block B centered around pin Q(262, 118) */}
      <rect x="196" y="94" width="128" height="48" rx="4" fill="#FFFFFF" fillOpacity="0.92" stroke="#140404" strokeWidth="1.9" />
      <line x1="196" y1="108" x2="324" y2="108" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="4 3" />
      <line x1="196" y1="128" x2="324" y2="128" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="4 3" />

      {/* Fixed base support under pivot O(156, 224) */}
      <rect x="130" y="224" width="52" height="28" fill="#F1F5F9" stroke="#140404" strokeWidth="1.6" />
      <GroundHatch x1={104} x2={208} y={252} dir={1} />

      {/* Slotted Lever OA at exact 45° from O(156,224) to A(308,72) */}
      <g transform="translate(156, 224) rotate(-45)">
        {/* Outer lever body */}
        <path
          d="M0 -18 H214 A18 18 0 0 1 214 18 H0 A18 18 0 0 1 0 -18 Z"
          fill="#E2E8F0"
          fillOpacity="0.82"
          stroke="#140404"
          strokeWidth="1.9"
        />
        {/* Inner longitudinal slot */}
        <rect x="46" y="-7" width="162" height="14" rx="7" fill="#FFFFFF" stroke="#140404" strokeWidth="1.5" />
      </g>

      {/* Centerline of lever OA */}
      <line x1="138" y1="242" x2="324" y2="56" stroke="#64748B" strokeWidth="1.2" strokeDasharray="6 3 2 3" />

      {/* Pivot hub O */}
      <circle cx="156" cy="224" r="21" fill="#F8FAFC" stroke="#140404" strokeWidth="1.8" />
      <circle cx="156" cy="224" r="4" fill="#140404" />
      <text x="167" y="241" fill="#140404" fontSize="13.5" fontWeight="700">O</text>
      <text x="308" y="48" fill="#140404" fontSize="13.5" fontWeight="700">A</text>

      {/* Pin Q (on slider) & coincident point Q' (on lever) at (262, 118) */}
      <circle cx="262" cy="118" r="6.5" fill="#140404" />
      <text x="242" y="109" fill="#140404" fontSize="12.5" fontWeight="700">Q</text>
      <text x="273" y="136" fill="#B45309" fontSize="12.5" fontWeight="700">Q&apos;</text>

      {/* Horizontal reference dashed line from O & 45° angle arc */}
      <line x1="156" y1="224" x2="292" y2="224" stroke="#64748B" strokeWidth="1.3" strokeDasharray="5 4" />
      <path d="M214 224 A58 58 0 0 0 197 183" stroke="#B45309" strokeWidth="1.6" fill="none" />
      <text x="220" y="210" fill="#B45309" fontSize="12.5" fontWeight="700">45°</text>

      {/* Anticlockwise angular speed arrow 8 rad/s */}
      <path d="M188 188 A48 48 0 0 0 128 184" stroke="#DC2626" strokeWidth="1.8" fill="none" />
      <ArrowHead x={125} y={187} angleDeg={142} color="#DC2626" len={6.5} halfW={3} />
      <text x="72" y="180" fill="#DC2626" fontSize="12.5" fontWeight="700">8 rad/s</text>

      {/* Labels & Callouts */}
      <text x="166" y="64" fill="#140404" fontSize="12" fontWeight="700">Sliding block B</text>
      <line x1="222" y1="69" x2="222" y2="94" stroke="#140404" strokeWidth="1.2" />

      <text x="114" y="156" fill="#140404" fontSize="11.5" fontWeight="600">Slotted lever</text>
      <line x1="184" y1="156" x2="208" y2="168" stroke="#140404" strokeWidth="1.2" />

      <text x="306" y="176" fill="#140404" fontSize="12" fontWeight="600">Pin Q</text>
      <line x1="304" y1="168" x2="269" y2="124" stroke="#140404" strokeWidth="1.2" />
      <ArrowHead x={267} y={122} angleDeg={-128} len={5.5} halfW={2.4} />

      {/* Given OQ = 2 m */}
      <rect x="292" y="236" width="92" height="28" rx="7" fill="#FAFAFA" stroke="rgba(0,0,0,0.14)" strokeWidth="1.2" />
      <text x="338" y="255" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">OQ = 2 m</text>
    </svg>
  );
}
