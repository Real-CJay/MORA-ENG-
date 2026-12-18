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
  labelDy = 15,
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
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="1.25" />
      <ArrowHead x={x1} y={y1} angleDeg={angle + 180} color={color} len={6} halfW={2.6} />
      <ArrowHead x={x2} y={y2} angleDeg={angle} color={color} len={6} halfW={2.6} />
      <text x={mx} y={my} textAnchor="middle" fill="#140404" fontSize="12" fontWeight="600">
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

function LinkBadge({ x, y, num }: { x: number; y: number; num: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r="9.5" fill="#FFFFFF" stroke="#140404" strokeWidth="1.3" />
      <text x={x} y={y + 4} textAnchor="middle" fill="#140404" fontSize="11" fontWeight="700">
        {num}
      </text>
    </g>
  );
}

export function Me1032_2018Diagram({ id, size = 'question' }: DiagramComponentProps) {
  const cls = `mx-auto ${heightClass(size)}`;

  // ---------------------------------------------------------------------------
  // Question 1 — Epicyclic Annular Wheel (r_A = 4r) & Planet Wheel (r_p = r)
  // ---------------------------------------------------------------------------
  if (id === 'me17-q1') {
    // Exact 4:1 scale: r = 28 px -> r_p = 28, r_L = 3r = 84, r_A = 4r = 112
    // Center O = (176, 152), Planet center G = (176, 68), Contact D = (176, 40)
    return (
      <svg
        viewBox="0 0 472 300"
        className={cls}
        fill="none"
        role="img"
        aria-label="Annular wheel of radius 4r rotating clockwise at omega A containing a planet wheel of radius r rotating clockwise at omega p carried by a radial link rotating clockwise at omega L"
      >
        <defs>
          <pattern
            id="me17-q1-rim-hatch"
            width="6"
            height="6"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <line x1="0" y1="0" x2="0" y2="6" stroke="#94A3B8" strokeWidth="1" />
          </pattern>
        </defs>

        {/* Annular wheel outer casing ring (outer R=121, inner rolling radius r_A=112) */}
        <path
          d="M176 31 A121 121 0 1 0 176 273 A121 121 0 1 0 176 31 Z M176 40 A112 112 0 1 1 176 264 A112 112 0 1 1 176 40 Z"
          fill="#E2E8F0"
          fillRule="evenodd"
        />
        <path
          d="M176 31 A121 121 0 1 0 176 273 A121 121 0 1 0 176 31 Z M176 40 A112 112 0 1 1 176 264 A112 112 0 1 1 176 40 Z"
          fill="url(#me17-q1-rim-hatch)"
          fillRule="evenodd"
          opacity="0.55"
        />
        <circle cx="176" cy="152" r="121" stroke="#475569" strokeWidth="1.2" />
        <circle cx="176" cy="152" r="112" stroke="#140404" strokeWidth="2.1" />

        {/* Vertical dashed centerline through O, G, and contact point */}
        <line x1="176" y1="22" x2="176" y2="282" stroke="#64748B" strokeWidth="1.2" strokeDasharray="5 4" />
        {/* Short horizontal crosshair at O */}
        <line x1="158" y1="152" x2="194" y2="152" stroke="#140404" strokeWidth="1.5" />

        {/* Planet wheel (P) of radius r_p = r = 28 px, tangent to inner annular rim at (176, 40) */}
        <circle cx="176" cy="68" r="28" fill="#FEF3C7" stroke="#140404" strokeWidth="2" />

        {/* Carrier link L from fixed center O(176,152) to planet center G(176,68) */}
        <line x1="176" y1="152" x2="176" y2="68" stroke="#140404" strokeWidth="4.2" strokeLinecap="round" />
        <line x1="176" y1="152" x2="176" y2="68" stroke="#F8FAFC" strokeWidth="1.4" strokeLinecap="round" />

        {/* Pivot hubs at O, G, and contact dot at D */}
        <circle cx="176" cy="152" r="5" fill="#FFFFFF" stroke="#140404" strokeWidth="1.8" />
        <circle cx="176" cy="152" r="2" fill="#140404" />
        <text x="163" y="168" textAnchor="end" fill="#475569" fontSize="12.5" fontWeight="700">
          O
        </text>

        <circle cx="176" cy="68" r="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.7" />
        <circle cx="176" cy="68" r="1.6" fill="#140404" />
        <text x="164" y="72" textAnchor="end" fill="#475569" fontSize="12" fontWeight="700">
          G
        </text>

        <circle cx="176" cy="40" r="2.8" fill="#DC2626" />

        {/* Clockwise angular velocity omega_p around right side of planet wheel */}
        <path d="M204.7 47.9 A35 35 0 0 1 198.5 94.8" stroke="#2563EB" strokeWidth="1.8" fill="none" />
        <ArrowHead x={197} y={96} angleDeg={140} color="#2563EB" len={6} halfW={2.8} />
        <text x="218" y="74" fill="#2563EB" fontSize="13.5" fontWeight="700">
          ω<tspan dy="3" fontSize="9.5">p</tspan>
        </text>

        {/* Clockwise angular velocity omega_L across carrier link */}
        <path d="M152.5 117.2 A42 42 0 0 1 201.9 118.9" stroke="#2563EB" strokeWidth="1.8" fill="none" />
        <ArrowHead x={203.5} y={120.2} angleDeg={38} color="#2563EB" len={6} halfW={2.8} />
        <text x="211" y="131" fill="#2563EB" fontSize="13.5" fontWeight="700">
          ω<tspan dy="3" fontSize="9.5">L</tspan>
        </text>

        {/* Clockwise angular velocity omega_A outside right rim of annular wheel */}
        <path d="M298.2 92.4 A136 136 0 0 1 300.2 207.3" stroke="#2563EB" strokeWidth="1.9" fill="none" />
        <ArrowHead x={299.4} y={209.5} angleDeg={114} color="#2563EB" len={6.5} halfW={3} />
        <text x="319" y="156" fill="#2563EB" fontSize="14" fontWeight="700">
          ω<tspan dy="3" fontSize="10">A</tspan>
        </text>

        {/* Callout: Planet wheel */}
        <text x="268" y="25" fill="#140404" fontSize="13" fontWeight="700">
          Planet wheel (P)
        </text>
        <line x1="262" y1="22" x2="195" y2="42" stroke="#140404" strokeWidth="1.3" />
        <ArrowHead x={192} y={43} angleDeg={163} len={5.5} halfW={2.5} />

        {/* Callout: Annular wheel */}
        <text x="14" y="264" fill="#140404" fontSize="13" fontWeight="700">
          Annular wheel
        </text>
        <line x1="56" y1="248" x2="86" y2="225" stroke="#140404" strokeWidth="1.3" />
        <ArrowHead x={88.5} y={223} angleDeg={-38} len={5.5} halfW={2.5} />

        {/* Given radius specifications card */}
        <rect x="356" y="76" width="102" height="64" rx="9" fill="#FAFAFA" stroke="#CBD5E1" strokeWidth="1.3" />
        <text x="372" y="102" fill="#140404" fontSize="13.5" fontWeight="700">
          r<tspan dy="3" fontSize="9.5">A</tspan>
          <tspan dy="-3"> = 4r</tspan>
        </text>
        <text x="372" y="126" fill="#140404" fontSize="13.5" fontWeight="700">
          r<tspan dy="3" fontSize="9.5">p</tspan>
          <tspan dy="-3"> = r</tspan>
        </text>
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Question 2 — 6-Slot Geneva Indexing Wheel Mechanism (Links 1, 2, 3, 4)
  // ---------------------------------------------------------------------------
  if (id === 'me17-q2') {
    // Exact geometry (560 px/m -> OQ = CQ = 112 px, OC = 194 px):
    // O(180, 196), C(374, 196), Q(277, 140) -> angle QOC = 30 deg, angle QCO = 30 deg
    // Wheel B (link 3) R_B = 124 px; Pinion (link 2) center (70, 295) R_2 = 24 px
    // Indexing wheel A (link 4, 6 slots at -150,-90,-30,30,90,150 deg) R_A = 132 px
    const genevaPath =
      'M 255.67 137.50 L 333.38 182.36 A 8.5 8.5 0 0 0 341.88 167.64 L 264.17 122.78 ' +
      'A 132 132 0 0 1 365.50 64.27 L 365.50 154.00 A 8.5 8.5 0 0 0 382.50 154.00 L 382.50 64.27 ' +
      'A 132 132 0 0 1 483.83 122.78 L 406.12 167.64 A 8.5 8.5 0 0 0 414.62 182.36 L 492.33 137.50 ' +
      'A 132 132 0 0 1 492.33 254.50 L 414.62 209.64 A 8.5 8.5 0 0 0 406.12 224.36 L 483.83 269.22 ' +
      'A 132 132 0 0 1 382.50 327.73 L 382.50 238.00 A 8.5 8.5 0 0 0 365.50 238.00 L 365.50 327.73 ' +
      'A 132 132 0 0 1 264.17 269.22 L 341.88 224.36 A 8.5 8.5 0 0 0 333.38 209.64 L 255.67 254.50 ' +
      'A 132 132 0 0 1 255.67 137.50 Z';

    return (
      <svg
        viewBox="0 0 544 374"
        className={cls}
        fill="none"
        role="img"
        aria-label="Six-slot Geneva indexing wheel mechanism showing driving pinion 2, driver wheel B (link 3) pivoted at O rotating anticlockwise at 10 rad/s, pin Q engaging the upper-left slot of indexing wheel A (link 4) pivoted at C with angles 30 degrees at O and C"
      >
        {/* Driving Pinion (Link 2) at bottom-left, tangent to wheel B */}
        <circle cx="70" cy="295" r="24" fill="#E2E8F0" stroke="#140404" strokeWidth="1.9" />
        <circle cx="70" cy="295" r="19" stroke="#64748B" strokeWidth="1.1" strokeDasharray="3 3" />
        {/* Fixed pivot support (1) for Pinion 2 */}
        <polygon points="70,295 57,323 83,323" fill="#FFFFFF" stroke="#140404" strokeWidth="1.5" />
        <GroundHatch x1={48} x2={92} y={323} dir={1} />
        <circle cx="70" cy="295" r="3.4" fill="#140404" />
        <LinkBadge x={53} y={279} num="2" />
        <text x="41" y="337" fill="#140404" fontSize="11.5" fontWeight="700">
          (1)
        </text>

        {/* Driver Wheel B (Link 3) centered at O(180, 196), radius 124 */}
        <circle cx="180" cy="196" r="124" fill="#FEF3C7" fillOpacity="0.65" stroke="#140404" strokeWidth="2" />
        <circle cx="180" cy="196" r="112" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="4 4" />
        <text x="108" y="138" fill="#140404" fontSize="15" fontWeight="700">
          B
        </text>
        <LinkBadge x={118} y={248} num="3" />

        {/* Indexing Wheel A (Link 4, 6-slot Geneva wheel) centered at C(374, 196) */}
        <path
          d={genevaPath}
          fill="#E2E8F0"
          fillOpacity="0.78"
          stroke="#140404"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <text x="436" y="114" fill="#140404" fontSize="15" fontWeight="700">
          A
        </text>
        <LinkBadge x={330} y={272} num="4" />

        {/* Radial slot centerlines of Geneva wheel A */}
        <g stroke="#64748B" strokeWidth="1.05" strokeDasharray="5 4">
          <line x1="374" y1="62" x2="374" y2="330" />
          <line x1="252" y1="125.6" x2="496" y2="266.4" />
          <line x1="252" y1="266.4" x2="496" y2="125.6" />
        </g>

        {/* Horizontal dashed centerline O-C */}
        <line x1="48" y1="196" x2="516" y2="196" stroke="#475569" strokeWidth="1.2" strokeDasharray="6 4" />
        {/* Vertical short centerline at O */}
        <line x1="180" y1="176" x2="180" y2="226" stroke="#475569" strokeWidth="1.1" strokeDasharray="4 3" />

        {/* Radial crank line OQ */}
        <line x1="180" y1="196" x2="277" y2="140" stroke="#140404" strokeWidth="1.6" strokeDasharray="5 3" />

        {/* Angle 30 deg at O */}
        <path d="M214 196 A34 34 0 0 0 209.4 179" stroke="#B45309" strokeWidth="1.6" fill="none" />
        <text x="217" y="191" fill="#B45309" fontSize="11.5" fontWeight="700">
          30°
        </text>

        {/* Angle 30 deg at C */}
        <path d="M322 196 A52 52 0 0 1 329 170" stroke="#B45309" strokeWidth="1.6" fill="none" />
        <text x="316" y="187" textAnchor="end" fill="#B45309" fontSize="11.5" fontWeight="700">
          30°
        </text>

        {/* Fixed ground pivot O (1) */}
        <polygon points="180,196 168,218 192,218" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <GroundHatch x1={162} x2={198} y={218} dir={1} />
        <circle cx="180" cy="196" r="4" fill="#140404" />
        <text x="160" y="200" textAnchor="end" fill="#140404" fontSize="13.5" fontWeight="700">
          O
        </text>
        <text x="180" y="215" textAnchor="middle" fill="#475569" fontSize="9.5" fontWeight="700">
          1
        </text>

        {/* Fixed ground pivot C (1) */}
        <polygon points="374,196 362,218 386,218" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <GroundHatch x1={356} x2={392} y={218} dir={1} />
        <circle cx="374" cy="196" r="4" fill="#140404" />
        <text x="357" y="207" textAnchor="end" fill="#140404" fontSize="13.5" fontWeight="700">
          C
        </text>
        <text x="374" y="215" textAnchor="middle" fill="#475569" fontSize="9.5" fontWeight="700">
          1
        </text>

        {/* Fixed Pin Q on Wheel B sliding inside slot of Wheel A */}
        <circle cx="277" cy="140" r="6" fill="#DC2626" stroke="#140404" strokeWidth="1.5" />
        <circle cx="277" cy="140" r="2" fill="#FFFFFF" />
        <text x="287" y="125" fill="#DC2626" fontSize="13.5" fontWeight="700">
          Q
        </text>

        {/* Anticlockwise rotation arrow on Wheel B */}
        <path d="M231.7 68 A138 138 0 0 0 115.2 74.2" stroke="#2563EB" strokeWidth="2" fill="none" />
        <ArrowHead x={113} y={75.4} angleDeg={152} color="#2563EB" len={7} halfW={3.2} />
        <text x="174" y="45" textAnchor="middle" fill="#2563EB" fontSize="12.5" fontWeight="700">
          ω = 10 rad/s (CCW)
        </text>

        {/* Geometry & link legend pill */}
        <rect x="386" y="18" width="136" height="26" rx="7" fill="#FAFAFA" stroke="#CBD5E1" strokeWidth="1.2" />
        <text x="454" y="35" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="700">
          OQ = CQ = 0.2 m
        </text>
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Question 3 — Robot Arm with Torsional Suspension Unit & 3 kg Load
  // ---------------------------------------------------------------------------
  if (id === 'me17-q3') {
    return (
      <svg
        viewBox="0 0 472 260"
        className={cls}
        fill="none"
        role="img"
        aria-label="Horizontal robot arm of length L = 1.4 m pivoted on a fixed torsional suspension unit comprising a spring and damper, holding a 3 kg load in a two-jaw gripper, with angular deflection theta"
      >
        {/* Fixed ground hatching under pedestal */}
        <GroundHatch x1={48} x2={166} y={182} dir={1} />

        {/* Rear counterbalance housing to left of pivot */}
        <path
          d="M94 90 H58 C42 90 36 100 36 110 C36 120 42 130 58 130 H94 Z"
          fill="#E2E8F0"
          stroke="#140404"
          strokeWidth="1.9"
        />

        {/* Fixed vertical pedestal supporting pivot O(116, 110) */}
        <path
          d="M92 182 V110 A24 24 0 0 1 140 110 V182 Z"
          fill="#F1F5F9"
          stroke="#140404"
          strokeWidth="1.9"
        />

        {/* Tapered horizontal robot arm extending from pivot hub to wrist collar */}
        <polygon
          points="138,97 340,101 340,119 138,123"
          fill="#E2E8F0"
          stroke="#140404"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        {/* Wrist collar */}
        <rect x="340" y="96" width="12" height="28" rx="2" fill="#CBD5E1" stroke="#140404" strokeWidth="1.7" />

        {/* 3 kg Load held in gripper jaws, centered at (390, 110) */}
        <rect
          x="368"
          y="94"
          width="44"
          height="32"
          rx="4"
          fill="#FEF3C7"
          stroke="#140404"
          strokeWidth="1.8"
        />

        {/* Upper and lower robot gripper jaws */}
        <path
          d="M352 99 L386 79 L422 93 L419 99 L386 87 L361 101 Z"
          fill="#CBD5E1"
          stroke="#140404"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M352 121 L386 141 L422 127 L419 121 L386 133 L361 119 Z"
          fill="#CBD5E1"
          stroke="#140404"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />

        {/* Concentric rings for torsional suspension unit (spring + damper) at pivot O */}
        <circle cx="116" cy="110" r="19" fill="#FFFFFF" stroke="#140404" strokeWidth="1.8" />
        <circle cx="116" cy="110" r="12.5" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.5" strokeDasharray="4 2" />
        <circle cx="116" cy="110" r="5.5" fill="#FFFFFF" stroke="#140404" strokeWidth="1.7" />
        <circle cx="116" cy="110" r="2" fill="#140404" />

        {/* Horizontal equilibrium dashed centerline */}
        <line x1="22" y1="110" x2="444" y2="110" stroke="#64748B" strokeWidth="1.25" strokeDasharray="6 4" />
        {/* Load centroid dot */}
        <circle cx="390" cy="110" r="3" fill="#DC2626" />

        {/* Deflected arm axis dashed line at +24 deg below horizontal */}
        <line x1="116" y1="110" x2="285" y2="185" stroke="#475569" strokeWidth="1.4" strokeDasharray="7 5" />

        {/* Angular displacement arc theta */}
        <path d="M220 110 A104 104 0 0 1 211 152.3" stroke="#2563EB" strokeWidth="1.8" fill="none" />
        <ArrowHead x={210.2} y={154.2} angleDeg={114} color="#2563EB" len={6} halfW={2.8} />
        <text x="227" y="141" fill="#2563EB" fontSize="14" fontWeight="700">
          θ
        </text>

        {/* Vertical witness lines & dimension L = 1.4 m */}
        <line x1="116" y1="110" x2="116" y2="226" stroke="#64748B" strokeWidth="1.15" strokeDasharray="4 3" />
        <line x1="390" y1="86" x2="390" y2="226" stroke="#64748B" strokeWidth="1.15" strokeDasharray="4 3" />
        <DimLine x1={116} y1={216} x2={390} y2={216} label="L = 1.4 m" labelDy={17} />

        {/* Crisp callouts */}
        <text x="24" y="32" fill="#140404" fontSize="12" fontWeight="700">
          Torsional suspension unit
        </text>
        <text x="24" y="47" fill="#475569" fontSize="11" fontWeight="600">
          (k<tspan dy="2.5" fontSize="8.5">t</tspan>
          <tspan dy="-2.5"> = 5 kNm/rad, C</tspan>
          <tspan dy="2.5" fontSize="8.5">t</tspan>
          <tspan dy="-2.5">)</tspan>
        </text>
        <line x1="96" y1="54" x2="110" y2="87" stroke="#140404" strokeWidth="1.2" />
        <ArrowHead x={111} y={90} angleDeg={67} len={5.5} halfW={2.4} />

        <text x="390" y="54" textAnchor="middle" fill="#DC2626" fontSize="12" fontWeight="700">
          3 kg load
        </text>
        <text x="390" y="68" textAnchor="middle" fill="#475569" fontSize="10.5" fontWeight="600">
          (k<tspan dy="2.5" fontSize="8">G</tspan>
          <tspan dy="-2.5"> = 100 mm)</tspan>
        </text>
      </svg>
    );
  }

  return null;
}
