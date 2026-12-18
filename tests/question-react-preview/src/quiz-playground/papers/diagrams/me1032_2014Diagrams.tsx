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

export function Me1032_2014Diagram({ id, size = 'question' }: DiagramComponentProps) {
  const cls = `mx-auto ${heightClass(size)}`;

  // ---------------------------------------------------------------------------
  // Figure Q.(1-3) — Simply supported beam AB (8 m) with 4 kN/m UDL over left 4 m
  // ---------------------------------------------------------------------------
  if (id === 'me13-q1-3') {
    return (
      <svg
        viewBox="0 0 420 185"
        className={cls}
        fill="none"
        role="img"
        aria-label="Simply supported beam AB of length 8 m with uniformly distributed load of 4 kN/m over the left 4 m span"
      >
        {/* UDL block over left half (4 m) */}
        <rect x="64" y="44" width="146" height="36" fill="#FFFBEB" stroke="#D7A613" strokeWidth="1.5" />
        {[74, 94, 114, 134, 154, 174, 194].map((x) => (
          <g key={x}>
            <line x1={x} y1="44" x2={x} y2="77" stroke="#D7A613" strokeWidth="1.4" />
            <ArrowHead x={x} y={80} angleDeg={90} color="#D7A613" len={5.5} halfW={2.5} />
          </g>
        ))}
        <text x="137" y="32" textAnchor="middle" fill="#B45309" fontSize="13" fontWeight="700">
          4 kN/m
        </text>

        {/* Beam AB */}
        <rect x="60" y="81" width="300" height="8" rx="2" fill="#140404" />

        {/* Support reaction arrows at A and B */}
        <line x1="64" y1="130" x2="64" y2="93" stroke="#140404" strokeWidth="2" />
        <ArrowHead x={64} y={90} angleDeg={-90} />
        <text x="48" y="112" fill="#140404" fontSize="13.5" fontWeight="700">A</text>

        <line x1="356" y1="130" x2="356" y2="93" stroke="#140404" strokeWidth="2" />
        <ArrowHead x={356} y={90} angleDeg={-90} />
        <text x="368" y="112" fill="#140404" fontSize="13.5" fontWeight="700">B</text>

        {/* Witness lines */}
        <line x1="210" y1="89" x2="210" y2="160" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="3 3" />
        <line x1="64" y1="134" x2="64" y2="160" stroke="#94A3B8" strokeWidth="1.1" />
        <line x1="356" y1="134" x2="356" y2="160" stroke="#94A3B8" strokeWidth="1.1" />

        {/* Span dimensions */}
        <DimLine x1={64} y1={152} x2={210} y2={152} label="4 m" labelDy={16} />
        <DimLine x1={210} y1={152} x2={356} y2={152} label="4 m" labelDy={16} />
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Q.3 Option Diagrams (A)–(E) — Bending Moment Variation Silhouettes
  // ---------------------------------------------------------------------------
  if (id === 'me13-q3-a') {
    return (
      <svg
        viewBox="0 0 184 84"
        className={cls}
        fill="none"
        role="img"
        aria-label="Option A: Shaded region between an S-wave above baseline on left and below on right and a lower arch"
      >
        <defs>
          <pattern id="me13-q3-a-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
            <line x1="0" y1="0" x2="0" y2="7" stroke="#334155" strokeWidth="1.1" />
          </pattern>
        </defs>
        <path
          d="M18 32 C46 2 76 12 96 36 C116 60 144 62 166 32 C142 78 50 80 18 32 Z"
          fill="#E2E8F0"
          stroke="#140404"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M18 32 C46 2 76 12 96 36 C116 60 144 62 166 32 C142 78 50 80 18 32 Z"
          fill="url(#me13-q3-a-hatch)"
        />
        <line x1="12" y1="32" x2="172" y2="32" stroke="#140404" strokeWidth="1.8" />
      </svg>
    );
  }

  if (id === 'me13-q3-b') {
    return (
      <svg
        viewBox="0 0 184 84"
        className={cls}
        fill="none"
        role="img"
        aria-label="Option B: Shaded region between an S-wave dipping below baseline on left and rising above on right and a lower arch"
      >
        <defs>
          <pattern id="me13-q3-b-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
            <line x1="0" y1="0" x2="0" y2="7" stroke="#334155" strokeWidth="1.1" />
          </pattern>
        </defs>
        <path
          d="M18 36 C42 62 72 56 96 32 C120 8 148 8 166 36 C140 80 44 80 18 36 Z"
          fill="#E2E8F0"
          stroke="#140404"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M18 36 C42 62 72 56 96 32 C120 8 148 8 166 36 C140 80 44 80 18 36 Z"
          fill="url(#me13-q3-b-hatch)"
        />
        <line x1="12" y1="36" x2="172" y2="36" stroke="#140404" strokeWidth="1.8" />
      </svg>
    );
  }

  if (id === 'me13-q3-c') {
    return (
      <svg
        viewBox="0 0 184 84"
        className={cls}
        fill="none"
        role="img"
        aria-label="Option C: Sign-reversing S-shaped diagram below baseline on left half and above baseline on right half"
      >
        <defs>
          <pattern id="me13-q3-c-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
            <line x1="0" y1="0" x2="0" y2="7" stroke="#334155" strokeWidth="1.1" />
          </pattern>
        </defs>
        <path d="M18 42 Q60 72 102 42 Z" fill="#E2E8F0" stroke="#140404" strokeWidth="1.6" />
        <path d="M18 42 Q60 72 102 42 Z" fill="url(#me13-q3-c-hatch)" />
        <path d="M102 42 Q134 18 166 42 Z" fill="#E2E8F0" stroke="#140404" strokeWidth="1.6" />
        <path d="M102 42 Q134 18 166 42 Z" fill="url(#me13-q3-c-hatch)" />
        <line x1="12" y1="42" x2="172" y2="42" stroke="#140404" strokeWidth="1.8" />
      </svg>
    );
  }

  if (id === 'me13-q3-d') {
    return (
      <svg
        viewBox="0 0 184 84"
        className={cls}
        fill="none"
        role="img"
        aria-label="Option D: Piecewise linear triangular bending moment diagram peaking left of center"
      >
        <defs>
          <pattern id="me13-q3-d-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
            <line x1="0" y1="0" x2="0" y2="7" stroke="#334155" strokeWidth="1.1" />
          </pattern>
        </defs>
        <path d="M16 18 L58 64 L168 18 Z" fill="#E2E8F0" stroke="#140404" strokeWidth="1.6" strokeLinejoin="miter" />
        <path d="M16 18 L58 64 L168 18 Z" fill="url(#me13-q3-d-hatch)" />
        <line x1="10" y1="18" x2="174" y2="18" stroke="#140404" strokeWidth="1.8" />
      </svg>
    );
  }

  if (id === 'me13-q3-e') {
    // Exact M(x) = 12x - 2x^2 on [0,4], M(x) = 4(8-x) on [4,8]; C1 tangent at midspan x=92
    return (
      <svg
        viewBox="0 0 184 84"
        className={cls}
        fill="none"
        role="img"
        aria-label="Option E: Parabolic curve peaking left of center transitioning smoothly into a straight line on the right half"
      >
        <defs>
          <pattern id="me13-q3-e-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
            <line x1="0" y1="0" x2="0" y2="7" stroke="#334155" strokeWidth="1.1" />
          </pattern>
        </defs>
        <path d="M16 18 Q54 82 92 60.67 L168 18 Z" fill="#E2E8F0" stroke="#140404" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M16 18 Q54 82 92 60.67 L168 18 Z" fill="url(#me13-q3-e-hatch)" />
        <line x1="10" y1="18" x2="174" y2="18" stroke="#140404" strokeWidth="1.8" />
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q.4 — Cantilever beam fixed at A, point B at 3 m, 2 kN at 5 m, 2 kNm CCW at D (7 m)
  // ---------------------------------------------------------------------------
  if (id === 'me13-q4') {
    return (
      <svg
        viewBox="0 0 436 188"
        className={cls}
        fill="none"
        role="img"
        aria-label="Cantilever beam fixed at left wall A with point B at 3 m, a 2 kN downward load at 5 m, and a 2 kNm counter-clockwise end couple at free end D (7 m)"
      >
        {/* Fixed vertical wall at A */}
        <VertWallHatch x={64} y1={42} y2={132} side={-1} />
        <text x="44" y="92" textAnchor="end" fill="#140404" fontSize="13.5" fontWeight="700">A</text>

        {/* Cantilever beam AD (7 m = 280 px -> 40 px/m) */}
        <rect x="64" y="83" width="280" height="8" rx="1.5" fill="#140404" />

        {/* Point B at 3 m (x=184) */}
        <circle cx="184" cy="87" r="4" fill="#0284C7" stroke="#FFFFFF" strokeWidth="1.2" />
        <text x="184" y="110" textAnchor="middle" fill="#0284C7" fontSize="13.5" fontWeight="700">B</text>

        {/* Point load 2 kN at 5 m (x=264) */}
        <line x1="264" y1="36" x2="264" y2="78" stroke="#DC2626" strokeWidth="2.2" />
        <ArrowHead x={264} y={81} angleDeg={90} color="#DC2626" />
        <text x="264" y="27" textAnchor="middle" fill="#DC2626" fontSize="13" fontWeight="700">2 kN</text>

        {/* Free end D at 7 m (x=344) */}
        <circle cx="344" cy="87" r="3.2" fill="#140404" />
        <text x="336" y="109" textAnchor="middle" fill="#140404" fontSize="13.5" fontWeight="700">D</text>

        {/* Counter-clockwise couple 2 kNm at D */}
        <path
          d="M354 114 A28 28 0 0 0 354 60"
          stroke="#DC2626"
          strokeWidth="2.1"
          fill="none"
        />
        <ArrowHead x={351} y={59} angleDeg={-152} color="#DC2626" len={7} halfW={3.2} />
        <text x="378" y="91" fill="#DC2626" fontSize="13" fontWeight="700">2 kNm</text>
        <text x="392" y="105" textAnchor="middle" fill="#64748B" fontSize="9.5" fontWeight="500">(CCW)</text>

        {/* Witness lines & Dimensions */}
        <line x1="64" y1="136" x2="64" y2="162" stroke="#94A3B8" strokeWidth="1.1" />
        <line x1="184" y1="115" x2="184" y2="162" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="3 3" />
        <line x1="264" y1="92" x2="264" y2="162" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="3 3" />
        <line x1="344" y1="114" x2="344" y2="162" stroke="#94A3B8" strokeWidth="1.1" />

        <DimLine x1={64} y1={154} x2={184} y2={154} label="3 m" labelDy={16} />
        <DimLine x1={184} y1={154} x2={264} y2={154} label="2 m" labelDy={16} />
        <DimLine x1={264} y1={154} x2={344} y2={154} label="2 m" labelDy={16} />
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q.5 — Beam with equal 1 m overhangs (10 m total), end loads W, central UDL
  // ---------------------------------------------------------------------------
  if (id === 'me13-q5') {
    return (
      <svg
        viewBox="0 0 436 206"
        className={cls}
        fill="none"
        role="img"
        aria-label="Double-overhanging beam of total length 10 m with equal 1 m overhangs carrying downward end loads W and a central uniformly distributed load over the 8 m span"
      >
        {/* Central UDL over 8 m (x=98..338) */}
        <rect x="98" y="44" width="240" height="34" fill="#FFFBEB" stroke="#D7A613" strokeWidth="1.5" />
        {[114, 146, 178, 210, 242, 274, 306, 326].map((x) => (
          <g key={x}>
            <line x1={x} y1="44" x2={x} y2="75" stroke="#D7A613" strokeWidth="1.35" />
            <ArrowHead x={x} y={78} angleDeg={90} color="#D7A613" len={5} halfW={2.3} />
          </g>
        ))}
        <text x="218" y="34" textAnchor="middle" fill="#B45309" fontSize="12.5" fontWeight="700">
          UDL (w = 10 kN/m)
        </text>

        {/* End point loads W at x=68 and x=368 */}
        <line x1="68" y1="36" x2="68" y2="75" stroke="#DC2626" strokeWidth="2.1" />
        <ArrowHead x={68} y={78} angleDeg={90} color="#DC2626" />
        <text x="52" y="54" textAnchor="end" fill="#DC2626" fontSize="13.5" fontWeight="700">W</text>

        <line x1="368" y1="36" x2="368" y2="75" stroke="#DC2626" strokeWidth="2.1" />
        <ArrowHead x={368} y={78} angleDeg={90} color="#DC2626" />
        <text x="382" y="54" fill="#DC2626" fontSize="13.5" fontWeight="700">W</text>

        {/* Beam (10 m = 300 px -> 30 px/m) */}
        <rect x="66" y="80" width="304" height="8" rx="2" fill="#140404" />

        {/* Supports at 1 m from each end (x=98 and x=338) */}
        <polygon points="98,88 89,104 107,104" fill="#E2E8F0" stroke="#140404" strokeWidth="1.5" />
        <GroundHatch x1={85} x2={111} y={104} dir={1} />

        <polygon points="338,88 329,102 347,102" fill="#E2E8F0" stroke="#140404" strokeWidth="1.5" />
        <circle cx="333.5" cy="105.5" r="3" fill="#FFFFFF" stroke="#140404" strokeWidth="1.3" />
        <circle cx="342.5" cy="105.5" r="3" fill="#FFFFFF" stroke="#140404" strokeWidth="1.3" />
        <line x1="325" y1="109" x2="351" y2="109" stroke="#140404" strokeWidth="1.4" />

        {/* Witness lines & Dimensions */}
        <line x1="68" y1="88" x2="68" y2="184" stroke="#94A3B8" strokeWidth="1.1" />
        <line x1="98" y1="112" x2="98" y2="148" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="3 3" />
        <line x1="338" y1="112" x2="338" y2="148" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="3 3" />
        <line x1="368" y1="88" x2="368" y2="184" stroke="#94A3B8" strokeWidth="1.1" />

        <DimLine x1={68} y1={138} x2={98} y2={138} label="1 m" labelDy={16} />
        <DimLine x1={98} y1={138} x2={338} y2={138} label="8 m" labelDy={16} />
        <DimLine x1={338} y1={138} x2={368} y2={138} label="1 m" labelDy={16} />
        <DimLine x1={68} y1={176} x2={368} y2={176} label="10 m" labelDy={16} />
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q.6 — Cantilever Reservoir Wall (10 m water depth, fixed at base, free at top)
  // ---------------------------------------------------------------------------
  if (id === 'me13-q6') {
    return (
      <svg
        viewBox="0 0 385 264"
        className={cls}
        fill="none"
        role="img"
        aria-label="Cross section of a 10 m high cantilever reservoir wall fixed at its base retaining full-height water on the right"
      >
        {/* Water body background */}
        <rect x="164" y="46" width="168" height="172" fill="#EFF6FF" />

        {/* Hydrostatic water pressure triangle */}
        <polygon points="164,46 164,218 264,218" fill="#DBEAFE" stroke="#0284C7" strokeWidth="1.6" />
        {[80, 114, 148, 182, 206].map((y) => {
          const xStart = 164 + ((y - 46) / 172) * 94;
          return (
            <g key={y}>
              <line x1={xStart} y1={y} x2="168" y2={y} stroke="#0284C7" strokeWidth="1.35" />
              <ArrowHead x={165} y={y} angleDeg={180} color="#0284C7" len={5.5} halfW={2.4} />
            </g>
          );
        })}

        {/* Water free surface symbol */}
        <line x1="164" y1="46" x2="332" y2="46" stroke="#0284C7" strokeWidth="1.8" />
        <polygon points="296,46 289,36 303,36" fill="#0284C7" />
        <line x1="286" y1="52" x2="306" y2="52" stroke="#0284C7" strokeWidth="1.2" />
        <line x1="291" y1="56" x2="301" y2="56" stroke="#0284C7" strokeWidth="1.2" />

        {/* Vertical cantilever wall (free top, fixed base) */}
        <rect x="150" y="42" width="14" height="176" fill="#CBD5E1" stroke="#140404" strokeWidth="1.8" />

        {/* Floor slab extending right from fixed base */}
        <rect x="150" y="218" width="182" height="14" fill="#F1F5F9" stroke="#140404" strokeWidth="1.6" />
        <GroundHatch x1={124} x2={204} y={232} dir={1} />

        {/* Height dimension 10 m on left */}
        <line x1="102" y1="46" x2="146" y2="46" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="3 3" />
        <line x1="102" y1="218" x2="146" y2="218" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="3 3" />
        <DimLine x1={110} y1={46} x2={110} y2={218} label="10 m" labelDx={-24} labelDy={4} />

        {/* Labels */}
        <rect x="258" y="96" width="66" height="24" rx="5" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.3" />
        <text x="291" y="112" textAnchor="middle" fill="#0369A1" fontSize="12" fontWeight="700">Water</text>

        <text x="242" y="176" fill="#140404" fontSize="12" fontWeight="700">Fixed base</text>
        <line x1="238" y1="178" x2="169" y2="216" stroke="#140404" strokeWidth="1.2" />
        <ArrowHead x={166} y={218} angleDeg={152} len={5.5} halfW={2.4} />

        <text x="157" y="31" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="600">Free top</text>
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q.7 — Compound (Gerber) beam with supports A, B, C, hinge D, and two 2 kN loads
  // ---------------------------------------------------------------------------
  if (id === 'me13-q7') {
    // 6 m total = 300 px (50 px/m): A=64, P1=114, B=164, D=264, P2=314, C=364
    return (
      <svg
        viewBox="0 0 436 188"
        className={cls}
        fill="none"
        role="img"
        aria-label="Compound beam of length 6 m with supports at A (0 m), B (2 m), C (6 m), internal hinge at D (4 m), and 2 kN downward loads at 1 m and 5 m"
      >
        {/* Downward point loads 2 kN at x=114 and x=314 */}
        <line x1="114" y1="34" x2="114" y2="76" stroke="#DC2626" strokeWidth="2.1" />
        <ArrowHead x={114} y={79} angleDeg={90} color="#DC2626" />
        <text x="114" y="25" textAnchor="middle" fill="#DC2626" fontSize="12.5" fontWeight="700">2 kN</text>

        <line x1="314" y1="34" x2="314" y2="76" stroke="#DC2626" strokeWidth="2.1" />
        <ArrowHead x={314} y={79} angleDeg={90} color="#DC2626" />
        <text x="314" y="25" textAnchor="middle" fill="#DC2626" fontSize="12.5" fontWeight="700">2 kN</text>

        {/* Beam segments AD and DC */}
        <rect x="60" y="81" width="308" height="8" rx="2" fill="#140404" />

        {/* Internal hinge at D (x=264) */}
        <circle cx="264" cy="85" r="5.5" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.2" />
        <text x="264" y="64" textAnchor="middle" fill="#0284C7" fontSize="12.5" fontWeight="700">D</text>
        <text x="264" y="75" textAnchor="middle" fill="#0284C7" fontSize="9.5" fontWeight="600">(hinge)</text>

        {/* Support reaction arrows at A (64), B (164), C (364) */}
        {[
          { x: 64, label: 'A', lx: 48 },
          { x: 164, label: 'B', lx: 178 },
          { x: 364, label: 'C', lx: 380 }
        ].map((s) => (
          <g key={s.label}>
            <line x1={s.x} y1="130" x2={s.x} y2="93" stroke="#140404" strokeWidth="2" />
            <ArrowHead x={s.x} y={90} angleDeg={-90} />
            <text x={s.lx} y="112" textAnchor="middle" fill="#140404" fontSize="13.5" fontWeight="700">
              {s.label}
            </text>
          </g>
        ))}

        {/* Witness lines */}
        {[64, 114, 164, 264, 314, 364].map((x) => (
          <line key={x} x1={x} y1="132" x2={x} y2="162" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
        ))}

        {/* Span dimensions */}
        <DimLine x1={64} y1={154} x2={114} y2={154} label="1 m" labelDy={16} />
        <DimLine x1={114} y1={154} x2={164} y2={154} label="1 m" labelDy={16} />
        <DimLine x1={164} y1={154} x2={264} y2={154} label="2 m" labelDy={16} />
        <DimLine x1={264} y1={154} x2={314} y2={154} label="1 m" labelDy={16} />
        <DimLine x1={314} y1={154} x2={364} y2={154} label="1 m" labelDy={16} />
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q.(8-9) — Simply supported 6 m beam with triangular load (0 to 30 kN/m)
  // ---------------------------------------------------------------------------
  if (id === 'me13-q8-9') {
    return (
      <svg
        viewBox="0 0 432 192"
        className={cls}
        fill="none"
        role="img"
        aria-label="Simply supported 6 m beam carrying a linearly varying triangular downward load from 0 at the left end support to 30 kN/m at the right end support"
      >
        {/* Triangular load (x=72..342, peak height 58 px at right) */}
        <polygon points="72,94 342,94 342,36" fill="#FFFBEB" stroke="#D7A613" strokeWidth="1.6" strokeLinejoin="round" />
        {[112, 152, 192, 232, 272, 308, 336].map((x) => {
          const topY = 94 - ((x - 72) / 270) * 58;
          return (
            <g key={x}>
              <line x1={x} y1={topY + 1} x2={x} y2="91" stroke="#D7A613" strokeWidth="1.35" />
              <ArrowHead x={x} y={94} angleDeg={90} color="#D7A613" len={5} halfW={2.3} />
            </g>
          );
        })}
        <text x="352" y="42" fill="#B45309" fontSize="13" fontWeight="700">30 kN/m</text>
        <text x="64" y="88" textAnchor="end" fill="#64748B" fontSize="11.5" fontWeight="600">0</text>

        {/* Beam */}
        <rect x="68" y="95" width="278" height="8" rx="2" fill="#140404" />

        {/* Left pin support */}
        <polygon points="72,103 62,120 82,120" fill="#E2E8F0" stroke="#140404" strokeWidth="1.5" />
        <GroundHatch x1={58} x2={86} y={120} dir={1} />

        {/* Right roller support */}
        <polygon points="342,103 332,118 352,118" fill="#E2E8F0" stroke="#140404" strokeWidth="1.5" />
        <circle cx="337" cy="121.5" r="3.2" fill="#FFFFFF" stroke="#140404" strokeWidth="1.3" />
        <circle cx="347" cy="121.5" r="3.2" fill="#FFFFFF" stroke="#140404" strokeWidth="1.3" />
        <line x1="328" y1="125" x2="356" y2="125" stroke="#140404" strokeWidth="1.4" />

        {/* Coordinate arrow x from left support */}
        <line x1="72" y1="138" x2="128" y2="138" stroke="#0284C7" strokeWidth="1.7" />
        <ArrowHead x={131} y={138} angleDeg={0} color="#0284C7" />
        <text x="139" y="142" fill="#0284C7" fontSize="13" fontWeight="700">x</text>

        {/* Span dimension 6 m */}
        <line x1="72" y1="142" x2="72" y2="170" stroke="#94A3B8" strokeWidth="1.1" />
        <line x1="342" y1="130" x2="342" y2="170" stroke="#94A3B8" strokeWidth="1.1" />
        <DimLine x1={72} y1={162} x2={342} y2={162} label="6 m" labelDy={16} />
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q.10 — Doubly symmetric I-section with axes X-X, Y-Y, and top flange axis P-P
  // ---------------------------------------------------------------------------
  if (id === 'me13-q10') {
    return (
      <svg
        viewBox="0 0 360 248"
        className={cls}
        fill="none"
        role="img"
        aria-label="Doubly symmetric I-section with centroidal axes of symmetry X-X and Y-Y and parallel top flange axis P-P"
      >
        <path
          d="M100 44 H260 V68 H194 V180 H260 V204 H100 V180 H166 V68 H100 Z"
          fill="#F3F4F6"
          stroke="#140404"
          strokeWidth="2"
          strokeLinejoin="miter"
        />
        {/* Axis P-P along top flange edge */}
        <line x1="56" y1="44" x2="304" y2="44" stroke="#B45309" strokeWidth="1.5" strokeDasharray="5 4" />
        <text x="42" y="48" fill="#B45309" fontSize="13" fontWeight="700">P</text>
        <text x="312" y="48" fill="#B45309" fontSize="13" fontWeight="700">P</text>

        {/* Centroidal axis X-X */}
        <line x1="56" y1="124" x2="304" y2="124" stroke="#0284C7" strokeWidth="1.5" strokeDasharray="5 4" />
        <text x="40" y="128" fill="#0284C7" fontSize="13" fontWeight="700">X</text>
        <text x="312" y="128" fill="#0284C7" fontSize="13" fontWeight="700">X</text>

        {/* Centroidal axis Y-Y */}
        <line x1="180" y1="20" x2="180" y2="230" stroke="#0284C7" strokeWidth="1.5" strokeDasharray="5 4" />
        <text x="180" y="15" textAnchor="middle" fill="#0284C7" fontSize="13" fontWeight="700">Y</text>
        <text x="180" y="243" textAnchor="middle" fill="#0284C7" fontSize="13" fontWeight="700">Y</text>

        {/* Centroid */}
        <circle cx="180" cy="124" r="3.8" fill="#140404" />
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q.11 — Square section (b × b) with horizontal strip dy at height y from x-axis
  // ---------------------------------------------------------------------------
  if (id === 'me13-q11') {
    return (
      <svg
        viewBox="0 0 360 236"
        className={cls}
        fill="none"
        role="img"
        aria-label="Square cross-section of side b with horizontal centroidal axis x, upper and lower halves b/2, and horizontal strip of thickness dy at distance y above axis x"
      >
        <defs>
          <pattern id="me13-q11-strip" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="6" stroke="#B45309" strokeWidth="1.1" />
          </pattern>
        </defs>

        {/* Square section b × b (128 × 128 px) */}
        <rect x="116" y="38" width="128" height="128" fill="#F3F4F6" stroke="#140404" strokeWidth="2" />

        {/* Elemental horizontal strip of thickness dy at height y */}
        <rect x="116" y="64" width="128" height="12" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.4" />
        <rect x="116" y="64" width="128" height="12" fill="url(#me13-q11-strip)" />

        {/* Centroidal horizontal axis x */}
        <line x1="92" y1="102" x2="292" y2="102" stroke="#0284C7" strokeWidth="1.6" />
        <ArrowHead x={295} y={102} angleDeg={0} color="#0284C7" />
        <text x="304" y="106" fill="#0284C7" fontSize="13.5" fontWeight="700">x</text>

        {/* Coordinate y arrow from x-axis to strip */}
        <line x1="172" y1="102" x2="172" y2="79" stroke="#DC2626" strokeWidth="1.6" />
        <ArrowHead x={172} y={76} angleDeg={-90} color="#DC2626" len={5.5} halfW={2.5} />
        <text x="184" y="94" fill="#DC2626" fontSize="13" fontWeight="700">y</text>

        {/* Thickness dy arrows on right */}
        <line x1="258" y1="50" x2="258" y2="61" stroke="#475569" strokeWidth="1.2" />
        <ArrowHead x={258} y={64} angleDeg={90} color="#475569" len={5} halfW={2.2} />
        <line x1="258" y1="90" x2="258" y2="79" stroke="#475569" strokeWidth="1.2" />
        <ArrowHead x={258} y={76} angleDeg={-90} color="#475569" len={5} halfW={2.2} />
        <text x="272" y="75" fill="#140404" fontSize="12.5" fontWeight="700">dy</text>

        {/* Left dimensions b/2 and b/2 */}
        <line x1="80" y1="38" x2="112" y2="38" stroke="#94A3B8" strokeWidth="1" />
        <line x1="80" y1="102" x2="90" y2="102" stroke="#94A3B8" strokeWidth="1" />
        <line x1="80" y1="166" x2="112" y2="166" stroke="#94A3B8" strokeWidth="1" />
        <DimLine x1={86} y1={38} x2={86} y2={102} label="b/2" labelDx={-20} labelDy={4} />
        <DimLine x1={86} y1={102} x2={86} y2={166} label="b/2" labelDx={-20} labelDy={4} />

        {/* Bottom width dimension b */}
        <line x1="116" y1="170" x2="116" y2="198" stroke="#94A3B8" strokeWidth="1" />
        <line x1="244" y1="170" x2="244" y2="198" stroke="#94A3B8" strokeWidth="1" />
        <DimLine x1={116} y1={190} x2={244} y2={190} label="b" labelDy={16} />
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q.12 — Composite area: triangle (height b) atop rectangle (width d, height b) above P-P
  // ---------------------------------------------------------------------------
  if (id === 'me13-q12') {
    return (
      <svg
        viewBox="0 0 340 258"
        className={cls}
        fill="none"
        role="img"
        aria-label="Composite shape formed by a triangle of height b resting directly on top of a rectangle of height b and base width d along horizontal reference axis P-P"
      >
        {/* Composite outline */}
        <polygon
          points="116,116 170,38 224,116 224,194 116,194"
          fill="#F3F4F6"
          stroke="#140404"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Junction line between triangle and rectangle */}
        <line x1="116" y1="116" x2="224" y2="116" stroke="#140404" strokeWidth="1.4" />

        {/* Reference axis P-P along bottom base */}
        <line x1="56" y1="194" x2="286" y2="194" stroke="#B45309" strokeWidth="1.6" strokeDasharray="5 4" />
        <text x="42" y="198" fill="#B45309" fontSize="13" fontWeight="700">P</text>
        <text x="294" y="198" fill="#B45309" fontSize="13" fontWeight="700">P</text>

        {/* Left vertical dimensions b (triangle) and b (rectangle) */}
        <line x1="76" y1="38" x2="166" y2="38" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="76" y1="116" x2="112" y2="116" stroke="#94A3B8" strokeWidth="1" />
        <DimLine x1={84} y1={38} x2={84} y2={116} label="b" labelDx={-14} labelDy={4} />
        <DimLine x1={84} y1={116} x2={84} y2={194} label="b" labelDx={-14} labelDy={4} />

        {/* Bottom width dimension d */}
        <line x1="116" y1="198" x2="116" y2="228" stroke="#94A3B8" strokeWidth="1" />
        <line x1="224" y1="198" x2="224" y2="228" stroke="#94A3B8" strokeWidth="1" />
        <DimLine x1={116} y1={220} x2={224} y2={220} label="d" labelDy={16} />
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q.13 — Parabolic cusped area ABC above X-axis, mirrored about P-P
  // ---------------------------------------------------------------------------
  if (id === 'me13-q13') {
    return (
      <svg
        viewBox="0 0 410 245"
        className={cls}
        fill="none"
        role="img"
        aria-label="Parabolic curve AB given by y = b(x/a)^2 and its mirror image BC about vertical line P-P forming shape ABC above AC"
      >
        {/* Exact quadratic Bezier for y = b(x/a)^2 and its mirror */}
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
        <text x="387" y="194" fill="#140404" fontSize="13" fontWeight="700">x</text>

        <line x1="126" y1="224" x2="126" y2="30" stroke="#140404" strokeWidth="1.7" />
        <ArrowHead x={126} y={28} angleDeg={-90} />
        <text x="112" y="34" fill="#140404" fontSize="13" fontWeight="700">y</text>

        {/* Vertical mirror line P-P */}
        <line x1="221" y1="40" x2="221" y2="226" stroke="#B45309" strokeWidth="1.4" strokeDasharray="5 4" />
        <text x="221" y="32" textAnchor="middle" fill="#B45309" fontSize="13" fontWeight="700">P</text>
        <text x="221" y="240" textAnchor="middle" fill="#B45309" fontSize="13" fontWeight="700">P</text>

        {/* Height b reference */}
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

        {/* Equation callout */}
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
  // Figure Q.(14-15) — Channel section (6 × 10 cm) with 2 cm dia. hole in top flange
  // ---------------------------------------------------------------------------
  if (id === 'me13-q14-15') {
    // Scale: 18 px/cm -> outer 108 × 180 px: x=106..214, y=54..234
    // Web: x=106..142 (2 cm), recess: x=142..214 (4 cm), y=90..198 (6 cm = 3 + 3 cm)
    // Axis P-P at y=144; 2 cm hole in top flange at x=160..196, y=54..90
    return (
      <svg
        viewBox="0 0 368 286"
        className={cls}
        fill="none"
        role="img"
        aria-label="Channel section 6 cm wide by 10 cm tall with 2 cm web and flanges, horizontal mid-height axis P-P, and a 2 cm diameter bolt hole cut through the top flange"
      >
        <defs>
          <pattern id="me13-q14-hole" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="6" stroke="#DC2626" strokeWidth="1.2" />
          </pattern>
        </defs>

        {/* Channel section solid area */}
        <path
          d="M106 54 H214 V90 H142 V198 H214 V234 H106 Z"
          fill="#E2E8F0"
          stroke="#140404"
          strokeWidth="2"
          strokeLinejoin="miter"
        />

        {/* Removed 2 cm × 2 cm cross-section of 2 cm diameter hole in top flange */}
        <rect x="160" y="54" width="36" height="36" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1.7" />
        <rect x="160" y="54" width="36" height="36" fill="url(#me13-q14-hole)" />

        {/* Hole dimension & callout */}
        <line x1="160" y1="36" x2="160" y2="51" stroke="#DC2626" strokeWidth="1" />
        <line x1="196" y1="36" x2="196" y2="51" stroke="#DC2626" strokeWidth="1" />
        <DimLine x1={160} y1={42} x2={196} y2={42} label="" color="#DC2626" />
        <text x="178" y="28" textAnchor="middle" fill="#DC2626" fontSize="12" fontWeight="700">
          2 cm Ø hole
        </text>

        {/* Mid-height reference axis P-P */}
        <line x1="56" y1="144" x2="282" y2="144" stroke="#B45309" strokeWidth="1.5" strokeDasharray="6 4" />
        <text x="42" y="148" fill="#B45309" fontSize="13" fontWeight="700">P</text>
        <text x="290" y="148" fill="#B45309" fontSize="13" fontWeight="700">P</text>

        {/* Right vertical dimensions: 2, 3, 3, 2 cm */}
        <line x1="218" y1="54" x2="250" y2="54" stroke="#94A3B8" strokeWidth="1" />
        <line x1="218" y1="90" x2="250" y2="90" stroke="#94A3B8" strokeWidth="1" />
        <line x1="218" y1="198" x2="250" y2="198" stroke="#94A3B8" strokeWidth="1" />
        <line x1="218" y1="234" x2="250" y2="234" stroke="#94A3B8" strokeWidth="1" />

        <DimLine x1={242} y1={54} x2={242} y2={90} label="2" labelDx={14} labelDy={4} />
        <DimLine x1={242} y1={90} x2={242} y2={144} label="3" labelDx={14} labelDy={4} />
        <DimLine x1={242} y1={144} x2={242} y2={198} label="3" labelDx={14} labelDy={4} />
        <DimLine x1={242} y1={198} x2={242} y2={234} label="2" labelDx={14} labelDy={4} />

        {/* Inner recess width 4 cm */}
        <DimLine x1={142} y1={182} x2={214} y2={182} label="4 cm" labelDy={-7} />

        {/* Overall width 6 cm */}
        <line x1="106" y1="238" x2="106" y2="266" stroke="#94A3B8" strokeWidth="1" />
        <line x1="214" y1="238" x2="214" y2="266" stroke="#94A3B8" strokeWidth="1" />
        <DimLine x1={106} y1={258} x2={214} y2={258} label="6 cm" labelDy={16} />

        <text x="314" y="256" textAnchor="middle" fill="#64748B" fontSize="10.5" fontWeight="600">
          (all dims in cm)
        </text>
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q.(16-17) — Wall-Mounted Open Truss (4 wall pins, 12 members, 60° top chord)
  // ---------------------------------------------------------------------------
  if (id === 'me13-q16-17') {
    // Wall at x=84; horizontal bay=48 px, vertical step=48*tan(60°)=72 px (clean visual 60° aspect)
    // Wait: exact 60° -> 44 px horiz, 76.2 px vert -> total h=228.6 (y=28..256.6), total w=132 (x=84..216)
    const x0 = 84;
    const dx = 46;
    const dy = 74;
    const y0 = 28;
    const y1 = y0 + dy;
    const y2 = y0 + 2 * dy;
    const y3 = y0 + 3 * dy;
    const x1 = x0 + dx;
    const x2 = x0 + 2 * dx;
    const x3 = x0 + 3 * dx;

    return (
      <svg
        viewBox="0 0 388 318"
        className={cls}
        fill="none"
        role="img"
        aria-label="Wall-mounted open truss anchored at 4 wall pin supports with sloping top chord AB inclined at 60 degrees, 6 free joints, 12 members, and 1 kN downward loads at P, Q, and R"
      >
        {/* Fixed vertical wall on left */}
        <VertWallHatch x={x0} y1={16} y2={y3 + 18} side={-1} />

        {/* 12 Truss members */}
        <g stroke="#140404" strokeWidth="2.1" strokeLinecap="round">
          {/* Sloping top chord: A-B, B-N, N-R */}
          <line x1={x0} y1={y0} x2={x3} y2={y3} />
          {/* Horizontal bars */}
          <line x1={x0} y1={y1} x2={x1} y2={y1} />
          <line x1={x0} y1={y2} x2={x2} y2={y2} />
          <line x1={x0} y1={y3} x2={x3} y2={y3} />
          {/* Vertical bars */}
          <line x1={x1} y1={y1} x2={x1} y2={y3} />
          <line x1={x2} y1={y2} x2={x2} y2={y3} />
        </g>

        {/* 4 Wall pin supports */}
        {[y0, y1, y2, y3].map((y) => (
          <circle key={y} cx={x0} cy={y} r="4.2" fill="#FFFFFF" stroke="#140404" strokeWidth="1.8" />
        ))}

        {/* 6 Free joints */}
        {[
          { x: x1, y: y1 },
          { x: x1, y: y2 },
          { x: x1, y: y3 },
          { x: x2, y: y2 },
          { x: x2, y: y3 },
          { x: x3, y: y3 }
        ].map((p, idx) => (
          <circle key={idx} cx={p.x} cy={p.y} r="3.4" fill="#140404" />
        ))}

        {/* Downward 1 kN loads at P, Q, R */}
        {[
          { x: x1, label: 'P' },
          { x: x2, label: 'Q' },
          { x: x3, label: 'R' }
        ].map((ld) => (
          <g key={ld.label}>
            <line x1={ld.x} y1={y3 + 3} x2={ld.x} y2={y3 + 42} stroke="#DC2626" strokeWidth="1.9" />
            <ArrowHead x={ld.x} y={y3 + 45} angleDeg={90} color="#DC2626" />
            <text x={ld.x} y={y3 + 60} textAnchor="middle" fill="#DC2626" fontSize="11.5" fontWeight="700">
              1 kN
            </text>
          </g>
        ))}

        {/* Key Joint Labels */}
        <text x={x0 + 10} y={y0 - 2} fill="#140404" fontSize="13" fontWeight="700">A</text>
        <text x={x1 + 12} y={y1 - 4} fill="#140404" fontSize="13" fontWeight="700">B</text>
        <text x={x1 - 12} y={y3 + 17} fill="#140404" fontSize="12.5" fontWeight="700">P</text>
        <text x={x2 - 12} y={y3 + 17} fill="#140404" fontSize="12.5" fontWeight="700">Q</text>
        <text x={x3 + 12} y={y3 + 5} fill="#140404" fontSize="13" fontWeight="700">R</text>

        {/* Angle 60° arc at R */}
        <path
          d={`M${x3 - 26} ${y3} A26 26 0 0 1 ${x3 - 13.7} ${y3 - 22.1}`}
          stroke="#B45309"
          strokeWidth="1.5"
          fill="none"
        />
        <text x={x3 - 28} y={y3 - 10} textAnchor="end" fill="#B45309" fontSize="11.5" fontWeight="700">
          60°
        </text>
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q.18 — Truss X (Pratt: \ \ / /) & Truss Y (Howe: / / \ \)
  // ---------------------------------------------------------------------------
  if (id === 'me13-q18') {
    const renderTruss = (ox: number, title: string, pattern: 'pratt' | 'howe') => {
      const bay = 46;
      const topY = 66;
      const botY = 112;
      const xs = [ox, ox + bay, ox + 2 * bay, ox + 3 * bay, ox + 4 * bay];
      const loads = ['½ kN', '1 kN', '1 kN', '1 kN', '½ kN'];

      return (
        <g>
          {/* Top nodal loads */}
          {xs.map((x, i) => (
            <g key={i}>
              <line x1={x} y1={34} x2={x} y2={61} stroke="#DC2626" strokeWidth="1.6" />
              <ArrowHead x={x} y={64} angleDeg={90} color="#DC2626" len={5.5} halfW={2.5} />
              <text x={x} y={26} textAnchor="middle" fill="#140404" fontSize="10.5" fontWeight="600">
                {loads[i]}
              </text>
            </g>
          ))}

          {/* Chords, verticals & diagonals */}
          <g stroke="#140404" strokeWidth="1.9" strokeLinecap="round">
            <line x1={xs[0]} y1={topY} x2={xs[4]} y2={topY} />
            <line x1={xs[0]} y1={botY} x2={xs[4]} y2={botY} />
            {xs.map((x) => (
              <line key={x} x1={x} y1={topY} x2={x} y2={botY} />
            ))}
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

          {/* Dimensions */}
          <DimLine x1={xs[4] + 18} y1={topY} x2={xs[4] + 18} y2={botY} label="1 m" labelDx={16} labelDy={4} />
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
  // Figure Q.(19-20) — Symmetrical Roof Truss ABCDEFGH with 5 dashed section cuts
  // ---------------------------------------------------------------------------
  if (id === 'me13-q19-20') {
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
        aria-label="Symmetrical pitched roof truss ABCDEFGH of span 8 m and apex height 4 m with verticals BH, CG, DF, vertical loads W, 2W, W, and five dashed section cuts 1 through 5"
      >
        {/* Truss members */}
        <g stroke="#140404" strokeWidth="2.1" strokeLinecap="round">
          <line x1="56" y1="210" x2="344" y2="210" />
          <line x1="56" y1="210" x2="200" y2="66" />
          <line x1="200" y1="66" x2="344" y2="210" />
          <line x1="128" y1="138" x2="128" y2="210" />
          <line x1="200" y1="66" x2="200" y2="210" />
          <line x1="272" y1="138" x2="272" y2="210" />
          <line x1="128" y1="138" x2="200" y2="210" />
          <line x1="272" y1="138" x2="200" y2="210" />
        </g>

        {/* 5 dashed section cuts */}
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

        {/* Downward loads at H, G, F */}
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

        {/* Joints & labels */}
        {nodes.map((n) => (
          <g key={n.id}>
            <circle cx={n.x} cy={n.y} r="3.2" fill="#140404" />
            <text x={n.lx} y={n.ly} textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
              {n.id}
            </text>
          </g>
        ))}

        {/* Standard 45° roof truss dimensions (4 m height, 4 × 2 m span) */}
        <DimLine x1={408} y1={66} x2={408} y2={210} label="4 m" labelDx={24} labelDy={4} />
        <DimLine x1={56} y1={276} x2={128} y2={276} label="2 m" labelDy={14} />
        <DimLine x1={128} y1={276} x2={200} y2={276} label="2 m" labelDy={14} />
        <DimLine x1={200} y1={276} x2={272} y2={276} label="2 m" labelDy={14} />
        <DimLine x1={272} y1={276} x2={344} y2={276} label="2 m" labelDy={14} />
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Dynamics Q1 (ME13-Q21) — Epicyclic Gear Train (Sun S radius 2a, Planet P radius a, Lever L)
  // ---------------------------------------------------------------------------
  if (id === 'me13-q21') {
    // Sun center O = (182, 190), R_S = 72 px (2a); Planet center A = (182, 82), R_P = 36 px (a)
    // Pitch contact point C = (182, 118)
    return (
      <svg
        viewBox="0 0 388 296"
        className={cls}
        fill="none"
        role="img"
        aria-label="Epicyclic gear train with sun wheel S of radius 2a rotating clockwise at omega S about fixed pivot O, planet wheel P of radius a centered at A, and carrier lever L rotating clockwise at omega L"
      >
        {/* Sun gear S (radius 2a = 72 px) */}
        <circle cx="182" cy="190" r="72" fill="#F1F5F9" stroke="#140404" strokeWidth="2" />
        <circle cx="182" cy="190" r="67" stroke="#64748B" strokeWidth="1.2" strokeDasharray="5 3" />

        {/* Planet gear P (radius a = 36 px) */}
        <circle cx="182" cy="82" r="36" fill="#FEF3C7" stroke="#140404" strokeWidth="2" />
        <circle cx="182" cy="82" r="31.5" stroke="#B45309" strokeWidth="1.1" strokeDasharray="4 3" />

        {/* Pitch contact point C */}
        <circle cx="182" cy="118" r="3.4" fill="#DC2626" />
        <text x="196" y="122" fill="#DC2626" fontSize="11.5" fontWeight="700">C</text>

        {/* Vertical centreline OA */}
        <line x1="182" y1="24" x2="182" y2="276" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="5 4" />

        {/* Carrier lever L connecting O(182,190) to A(182,82) */}
        <rect x="172" y="72" width="20" height="128" rx="10" fill="#FFFFFF" fillOpacity="0.92" stroke="#140404" strokeWidth="1.9" />
        <text x="164" y="146" textAnchor="end" fill="#140404" fontSize="12" fontWeight="700">Lever L</text>

        {/* Fixed support triangle at O */}
        <polygon points="182,190 170,210 194,210" fill="#E2E8F0" stroke="#140404" strokeWidth="1.6" />
        <GroundHatch x1={162} x2={202} y={210} dir={1} />
        <circle cx="182" cy="190" r="4" fill="#140404" />
        <text x="163" y="194" textAnchor="end" fill="#140404" fontSize="13" fontWeight="700">O</text>

        {/* Planet pin A */}
        <circle cx="182" cy="82" r="4" fill="#140404" />
        <text x="198" y="80" fill="#140404" fontSize="13" fontWeight="700">A</text>

        {/* Radius 2a on Sun gear S */}
        <line x1="182" y1="190" x2="112" y2="174" stroke="#475569" strokeWidth="1.4" />
        <ArrowHead x={111} y={174} angleDeg={-167} color="#475569" len={5.5} halfW={2.5} />
        <text x="139" y="176" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="700">2a</text>

        {/* Radius a on Planet gear P */}
        <line x1="182" y1="82" x2="152" y2="62" stroke="#475569" strokeWidth="1.4" />
        <ArrowHead x={150} y={61} angleDeg={-146} color="#475569" len={5.5} halfW={2.5} />
        <text x="168" y="61" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="700">a</text>

        {/* Clockwise ω_L arrow on Lever L */}
        <path d="M168 156 A36 36 0 0 1 214 176" stroke="#DC2626" strokeWidth="1.8" fill="none" />
        <ArrowHead x={215} y={179} angleDeg={72} color="#DC2626" len={6} halfW={2.7} />
        <text x="224" y="168" fill="#DC2626" fontSize="13" fontWeight="700">
          ω<tspan dy="3" fontSize="9.5">L</tspan>
        </text>

        {/* Clockwise ω_S arrow outside Sun gear S */}
        <path d="M262 162 A86 86 0 0 1 262 222" stroke="#2563EB" strokeWidth="1.9" fill="none" />
        <ArrowHead x={261} y={225} angleDeg={110} color="#2563EB" len={6.5} halfW={2.9} />
        <text x="278" y="198" fill="#2563EB" fontSize="13.5" fontWeight="700">
          ω<tspan dy="3" fontSize="9.5">S</tspan>
        </text>

        {/* Component labels */}
        <text x="234" y="62" fill="#140404" fontSize="12.5" fontWeight="700">Planet gear P</text>
        <text x="22" y="182" fill="#140404" fontSize="12.5" fontWeight="700">Sun gear S</text>
        <line x1="90" y1="184" x2="114" y2="196" stroke="#140404" strokeWidth="1.2" />
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Dynamics Q2 (ME13-Q22) — 2-Finger Robot Gripper Mechanism (Links 1–8)
  // ---------------------------------------------------------------------------
  if (id === 'me13-q22') {
    return (
      <svg
        viewBox="0 0 476 318"
        className={cls}
        fill="none"
        role="img"
        aria-label="Schematic diagram of a 2-finger robot gripper mechanism showing fixed frame 1, driver gear 2, driven gears 3 and 6 with rigidly attached extended arms, gripper fingers 4 and 7, and parallel guide links 5 and 8"
      >
        <defs>
          <pattern id="me13-q22-pad" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="5" stroke="#140404" strokeWidth="1.1" />
          </pattern>
        </defs>

        {/* Fixed frame (1) trapezoidal housing + base plate */}
        <path
          d="M92 264 L148 142 H328 L384 264 Z"
          fill="#F1F5F9"
          stroke="#140404"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <rect x="88" y="264" width="300" height="8" rx="1.5" fill="#CBD5E1" stroke="#140404" strokeWidth="1.6" />
        <text x="150" y="252" fill="#140404" fontSize="13.5" fontWeight="700">1</text>

        {/* Left driven gear (6) centered at (198, 206), r=38 */}
        <circle cx="198" cy="206" r="38" fill="#FFFFFF" stroke="#140404" strokeWidth="1.8" />
        <circle cx="198" cy="206" r="33.5" stroke="#64748B" strokeWidth="1.1" strokeDasharray="4 3" />

        {/* Right driven gear (3) centered at (274, 206), r=38 (meshes tangentially at x=236) */}
        <circle cx="274" cy="206" r="38" fill="#FFFFFF" stroke="#140404" strokeWidth="1.8" />
        <circle cx="274" cy="206" r="33.5" stroke="#64748B" strokeWidth="1.1" strokeDasharray="4 3" />

        {/* Driver gear (2) centered at (328, 224), r=19 (meshes tangentially with gear 3) */}
        <circle cx="328" cy="224" r="19" fill="#FEF3C7" stroke="#140404" strokeWidth="1.8" />
        <circle cx="328" cy="224" r="15" stroke="#B45309" strokeWidth="1" strokeDasharray="3 3" />
        <circle cx="328" cy="224" r="3.2" fill="#140404" />
        <text x="328" y="258" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="700">2</text>

        {/* Rigid extended arm of gear 6 from (198,206) to pivot (140,162) */}
        <line x1="198" y1="206" x2="140" y2="162" stroke="#140404" strokeWidth="12" strokeLinecap="round" />
        <line x1="198" y1="206" x2="140" y2="162" stroke="#FFFFFF" strokeWidth="8.5" strokeLinecap="round" />
        <circle cx="198" cy="206" r="4" fill="#140404" />
        <text x="211" y="198" fill="#140404" fontSize="13" fontWeight="700">6</text>

        {/* Rigid extended arm of gear 3 from (274,206) to pivot (332,162) */}
        <line x1="274" y1="206" x2="332" y2="162" stroke="#140404" strokeWidth="12" strokeLinecap="round" />
        <line x1="274" y1="206" x2="332" y2="162" stroke="#FFFFFF" strokeWidth="8.5" strokeLinecap="round" />
        <circle cx="274" cy="206" r="4" fill="#140404" />
        <text x="260" y="198" fill="#140404" fontSize="13" fontWeight="700">3</text>

        {/* Left gripper finger (7) from lower pivot (140,162) via upper pivot (144,122) to jaw pad */}
        <path
          d="M126 164 C124 118 140 58 190 42 L198 58 C164 72 152 114 152 162 C152 174 128 176 126 164 Z"
          fill="#E2E8F0"
          stroke="#140404"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Left jaw gripping pad */}
        <rect x="190" y="38" width="16" height="24" rx="2" fill="#FEF3C7" stroke="#140404" strokeWidth="1.6" />
        <rect x="190" y="38" width="16" height="24" rx="2" fill="url(#me13-q22-pad)" />

        {/* Right gripper finger (4) symmetric mirror */}
        <path
          d="M346 164 C348 118 332 58 282 42 L274 58 C308 72 320 114 320 162 C320 174 344 176 346 164 Z"
          fill="#E2E8F0"
          stroke="#140404"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Right jaw gripping pad */}
        <rect x="266" y="38" width="16" height="24" rx="2" fill="#FEF3C7" stroke="#140404" strokeWidth="1.6" />
        <rect x="266" y="38" width="16" height="24" rx="2" fill="url(#me13-q22-pad)" />

        {/* Left parallel guide link (8): frame pin (176,146) to finger pin (144,122) */}
        <line x1="176" y1="146" x2="144" y2="122" stroke="#140404" strokeWidth="11" strokeLinecap="round" />
        <line x1="176" y1="146" x2="144" y2="122" stroke="#DBEAFE" strokeWidth="7.5" strokeLinecap="round" />
        <circle cx="176" cy="146" r="3.2" fill="#140404" />
        <circle cx="144" cy="122" r="3.2" fill="#140404" />
        <circle cx="140" cy="162" r="3.2" fill="#140404" />
        <text x="168" y="128" textAnchor="start" fill="#140404" fontSize="12" fontWeight="700">8</text>
        <text x="118" y="128" textAnchor="end" fill="#140404" fontSize="13" fontWeight="700">7</text>

        {/* Right parallel guide link (5): frame pin (296,146) to finger pin (328,122) */}
        <line x1="296" y1="146" x2="328" y2="122" stroke="#140404" strokeWidth="11" strokeLinecap="round" />
        <line x1="296" y1="146" x2="328" y2="122" stroke="#DBEAFE" strokeWidth="7.5" strokeLinecap="round" />
        <circle cx="296" cy="146" r="3.2" fill="#140404" />
        <circle cx="328" cy="122" r="3.2" fill="#140404" />
        <circle cx="332" cy="162" r="3.2" fill="#140404" />
        <text x="304" y="128" textAnchor="end" fill="#140404" fontSize="12" fontWeight="700">5</text>
        <text x="356" y="128" fill="#140404" fontSize="13" fontWeight="700">4</text>

        {/* Callout annotations */}
        <text x="16" y="214" fill="#140404" fontSize="11.5" fontWeight="600">Driven gear</text>
        <line x1="86" y1="210" x2="162" y2="210" stroke="#475569" strokeWidth="1.1" />

        <text x="394" y="186" fill="#140404" fontSize="11.5" fontWeight="600">Driven gear</text>
        <line x1="390" y1="184" x2="310" y2="198" stroke="#475569" strokeWidth="1.1" />

        <text x="394" y="232" fill="#140404" fontSize="11.5" fontWeight="600">Driver gear</text>
        <line x1="390" y1="228" x2="348" y2="225" stroke="#475569" strokeWidth="1.1" />

        <text x="132" y="294" fill="#140404" fontSize="12" fontWeight="600">Frame</text>
        <line x1="150" y1="282" x2="156" y2="270" stroke="#475569" strokeWidth="1.1" />

        <text x="238" y="308" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="600">
          Schematic diagram of 2-finger robot gripper
        </text>
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Dynamics Q3 (ME13-Q23) — Rotating Arm OA + Hydraulic Cylinder + Actuator Rod AB
  // ---------------------------------------------------------------------------
  return (
    <svg
      viewBox="0 0 472 264"
      className={cls}
      fill="none"
      role="img"
      aria-label="Vertical arm OA of radius 0.25 m rotating anticlockwise at 0.1 rad/s rigidly carrying a horizontal hydraulic cylinder whose actuator rod AB of length 0.8 m slides inwards to the right at 0.3 m/s relative to the cylinder"
    >
      {/* Fixed clevis support at O(322, 206) */}
      <polygon points="306,226 312,196 332,196 338,226" fill="#E2E8F0" stroke="#140404" strokeWidth="1.6" />
      <GroundHatch x1={276} x2={368} y={226} dir={1} />

      {/* Vertical rotating Arm OA from O(322,206) to A(322,106) */}
      <rect x="308" y="106" width="28" height="106" rx="12" fill="#F8FAFC" stroke="#140404" strokeWidth="1.9" />
      <circle cx="322" cy="206" r="4.2" fill="#140404" />
      <text x="342" y="214" fill="#140404" fontSize="13" fontWeight="700">O</text>

      {/* Horizontal Hydraulic Cylinder rigidly fitted to arm at A(322,106) */}
      <rect x="132" y="84" width="244" height="44" rx="14" fill="#E2E8F0" stroke="#140404" strokeWidth="2" />
      {/* Inner cylinder bore lines */}
      <line x1="132" y1="94" x2="366" y2="94" stroke="#64748B" strokeWidth="1.1" strokeDasharray="4 3" />
      <line x1="132" y1="118" x2="366" y2="118" stroke="#64748B" strokeWidth="1.1" strokeDasharray="4 3" />

      {/* Rigid mounting collar around A */}
      <rect x="298" y="84" width="48" height="44" rx="4" fill="#CBD5E1" stroke="#140404" strokeWidth="1.8" />
      <circle cx="322" cy="106" r="4" fill="#140404" />
      <text x="333" y="103" fill="#140404" fontSize="13" fontWeight="700">A</text>

      {/* Actuator rod AB protruding left from cylinder to B(82, 106) */}
      <rect x="82" y="98" width="50" height="16" rx="2" fill="#FFFFFF" stroke="#140404" strokeWidth="1.9" />
      <line x1="82" y1="106" x2="298" y2="106" stroke="#64748B" strokeWidth="1.1" strokeDasharray="6 3 2 3" />
      <circle cx="82" cy="106" r="3.8" fill="#DC2626" />
      <text x="68" y="110" textAnchor="end" fill="#140404" fontSize="13.5" fontWeight="700">B</text>

      {/* Relative inward sliding velocity arrow (pointing RIGHT toward A) */}
      <line x1="68" y1="138" x2="128" y2="138" stroke="#DC2626" strokeWidth="2.1" />
      <ArrowHead x={131} y={138} angleDeg={0} color="#DC2626" />
      <text x="98" y="156" textAnchor="middle" fill="#DC2626" fontSize="12" fontWeight="700">
        v = 0.3 m/s
      </text>
      <text x="98" y="170" textAnchor="middle" fill="#475569" fontSize="10.5" fontWeight="600">
        (inwards, relative to cylinder)
      </text>

      {/* Anticlockwise angular velocity ω = 0.1 rad/s on Arm OA */}
      <path d="M332 162 A34 34 0 0 0 288 184" stroke="#2563EB" strokeWidth="1.9" fill="none" />
      <ArrowHead x={287} y={187} angleDeg={112} color="#2563EB" len={6.5} halfW={2.8} />
      <text x="278" y="190" textAnchor="end" fill="#2563EB" fontSize="12.5" fontWeight="700">
        ω = 0.1 rad/s
      </text>
      <text x="278" y="204" textAnchor="end" fill="#475569" fontSize="10" fontWeight="600">
        (anticlockwise)
      </text>

      {/* Dimensions: AB = 0.8 m (top) and OA = 0.25 m (right) */}
      <line x1="82" y1="54" x2="82" y2="94" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="3 3" />
      <line x1="322" y1="54" x2="322" y2="82" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="3 3" />
      <DimLine x1={82} y1={62} x2={322} y2={62} label="AB = 0.8 m" labelDy={-8} />

      <line x1="382" y1="106" x2="410" y2="106" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="3 3" />
      <line x1="346" y1="206" x2="410" y2="206" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="3 3" />
      <DimLine x1={402} y1={106} x2={402} y2={206} label="0.25 m" labelDx={28} labelDy={4} />

      {/* Component callouts */}
      <text x="128" y="28" fill="#140404" fontSize="11.5" fontWeight="600">Actuator rod</text>
      <line x1="138" y1="33" x2="106" y2="96" stroke="#475569" strokeWidth="1.1" />

      <text x="292" y="28" fill="#140404" fontSize="11.5" fontWeight="600">Hydraulic cylinder</text>
      <line x1="296" y1="33" x2="254" y2="82" stroke="#475569" strokeWidth="1.1" />

      <text x="366" y="168" fill="#140404" fontSize="11.5" fontWeight="600">Arm</text>
      <line x1="362" y1="164" x2="338" y2="164" stroke="#475569" strokeWidth="1.1" />
    </svg>
  );
}
