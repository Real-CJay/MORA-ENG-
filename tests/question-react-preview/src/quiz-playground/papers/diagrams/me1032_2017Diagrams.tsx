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
      <text x={mx} y={my} textAnchor="middle" fill="#140404" fontSize="12" fontWeight="700">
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
  for (let x = x1 + 4; x <= x2 - 2; x += 7) ticks.push(x);
  return (
    <g>
      <line x1={x1} y1={y} x2={x2} y2={y} stroke="#140404" strokeWidth="1.8" />
      {ticks.map((x) => (
        <line
          key={x}
          x1={x}
          y1={y}
          x2={x - 5}
          y2={y + 8 * dir}
          stroke="#475569"
          strokeWidth="1.15"
        />
      ))}
    </g>
  );
}

export function Me1032_2017Diagram({ id, size = 'question' }: DiagramComponentProps) {
  const cls = `mx-auto ${heightClass(size)}`;

  // ---------------------------------------------------------------------------
  // Figure Q21 — Rigid curved rod AB pivoted to rollers A (r=0.2 m) on fixed
  // convex cylindrical surface (R=1.2 m, centre O) and B (r=0.3 m) on fixed
  // horizontal surface at horizontal offset 2 m from O.
  // Exact scale: 140 px/m, O = (76, 232), A = (214.6, 93.4), B = (356, 190)
  // ---------------------------------------------------------------------------
  if (id === 'me16-q21') {
    const ox = 76;
    const oy = 232;
    const R = 168; // 1.2 m * 140 px/m
    const hatchAngles: number[] = [];
    for (let deg = -8; deg <= 70; deg += 3.2) hatchAngles.push(deg);

    return (
      <svg
        viewBox="0 0 508 298"
        className={cls}
        fill="none"
        role="img"
        aria-label="Rigid curved rod AB pivoted to roller A of radius 0.2 m on a fixed convex cylindrical surface of radius 1.2 m at 45 degrees from vertical and roller B of radius 0.3 m rotating clockwise at 5 rad/s on a fixed horizontal surface 2 m from centre O"
      >
        {/* Fixed convex cylindrical surface shaded band & inward radial hatching */}
        <path
          d="M46.8 66.6 A168 168 0 0 1 235.8 180.1 L224.4 183.8 A156 156 0 0 0 48.9 78.4 Z"
          fill="#E2E8F0"
          fillOpacity="0.65"
        />
        {hatchAngles.map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const x1 = ox + R * Math.sin(rad);
          const y1 = oy - R * Math.cos(rad);
          const x2 = ox + (R - 11) * Math.sin(rad - 0.035);
          const y2 = oy - (R - 11) * Math.cos(rad - 0.035);
          return (
            <line
              key={deg}
              x1={x1.toFixed(1)}
              y1={y1.toFixed(1)}
              x2={x2.toFixed(1)}
              y2={y2.toFixed(1)}
              stroke="#475569"
              strokeWidth="1.05"
            />
          );
        })}
        <path
          d="M46.8 66.6 A168 168 0 0 1 235.8 180.1"
          stroke="#140404"
          strokeWidth="2.1"
          fill="none"
        />

        {/* Horizontal datum line through O aligned with fixed horizontal surface */}
        <line
          x1="44"
          y1="232"
          x2="288"
          y2="232"
          stroke="#64748B"
          strokeWidth="1.25"
          strokeDasharray="7 3 2 3"
        />

        {/* Fixed horizontal ground surface under roller B */}
        <GroundHatch x1={288} x2={428} y={232} dir={1} />

        {/* Vertical centerline through O and 2 m witness line */}
        <line
          x1="76"
          y1="142"
          x2="76"
          y2="274"
          stroke="#64748B"
          strokeWidth="1.2"
          strokeDasharray="6 3 2 3"
        />

        {/* Radial line OA (45 deg from vertical) extending slightly past A */}
        <line
          x1="64"
          y1="244"
          x2="241.5"
          y2="66.5"
          stroke="#64748B"
          strokeWidth="1.25"
          strokeDasharray="6 3 2 3"
        />

        {/* 45 degree angle arc at O between vertical and OA */}
        <path d="M76 164 A68 68 0 0 1 124.1 183.9" stroke="#B45309" strokeWidth="1.6" fill="none" />
        <ArrowHead x={76} y={164} angleDeg={180} color="#B45309" len={5.5} halfW={2.4} />
        <ArrowHead x={124.1} y={183.9} angleDeg={45} color="#B45309" len={5.5} halfW={2.4} />
        <text x="98" y="182" textAnchor="middle" fill="#B45309" fontSize="12.5" fontWeight="700">
          45°
        </text>

        {/* Cylinder radius 1.2 m arrow from O to convex surface */}
        <line x1="76" y1="232" x2="225.4" y2="162.3" stroke="#475569" strokeWidth="1.5" />
        <ArrowHead x={228.3} y={161} angleDeg={-25} color="#475569" len={7} halfW={3} />
        <text x="172" y="209" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
          1.2 m
        </text>

        {/* Roller A (radius 0.2 m = 28 px, centered at 214.6, 93.4) */}
        <circle cx="214.6" cy="93.4" r="28" fill="#FEF3C7" stroke="#140404" strokeWidth="1.9" />

        {/* Roller B (radius 0.3 m = 42 px, centered at 356, 190) */}
        <circle cx="356" cy="190" r="42" fill="#FEF3C7" stroke="#140404" strokeWidth="1.9" />

        {/* Centerlines through B (vertical extends down for 2 m dimension) */}
        <line
          x1="356"
          y1="136"
          x2="356"
          y2="274"
          stroke="#64748B"
          strokeWidth="1.2"
          strokeDasharray="6 3 2 3"
        />
        <line
          x1="304"
          y1="190"
          x2="408"
          y2="190"
          stroke="#64748B"
          strokeWidth="1.2"
          strokeDasharray="6 3 2 3"
        />

        {/* Rigid curved rod connecting pivots A(214.6, 93.4) and B(356, 190) */}
        <path
          d="M219.8 86.2 C254 114 274 140 306 154 C328 164 344 172 361.2 182.8 A9.5 9.5 0 0 1 350.8 197.2 C330 185 312 178 292 169 C260 154 240 128 209.4 100.6 A9.5 9.5 0 0 1 219.8 86.2 Z"
          fill="#CBD5E1"
          stroke="#140404"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />

        {/* Pivot dots and labels at O, A, B */}
        <circle cx="76" cy="232" r="3.6" fill="#140404" />
        <text x="58" y="224" textAnchor="middle" fill="#140404" fontSize="13.5" fontWeight="700">
          O
        </text>

        <circle cx="214.6" cy="93.4" r="4.2" fill="#140404" />
        <text x="200" y="84" textAnchor="middle" fill="#140404" fontSize="13.5" fontWeight="700">
          A
        </text>

        <circle cx="356" cy="190" r="4.2" fill="#140404" />
        <text x="372" y="182" textAnchor="middle" fill="#140404" fontSize="13.5" fontWeight="700">
          B
        </text>

        {/* Clockwise angular velocity arrow (5 rad/s) on roller B */}
        <path
          d="M372.4 139.6 A53 53 0 0 1 406.4 206.4"
          stroke="#2563EB"
          strokeWidth="2"
          fill="none"
        />
        <ArrowHead x={406.4} y={206.4} angleDeg={108} color="#2563EB" len={7} halfW={3.1} />
        <text x="415" y="168" fill="#2563EB" fontSize="13" fontWeight="700">
          5 rad/s
        </text>

        {/* Radius callouts for Roller A and Roller B */}
        <text x="218" y="28" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
          Radius = 0.2 m
        </text>
        <line x1="216" y1="34" x2="215" y2="62" stroke="#475569" strokeWidth="1.25" />
        <ArrowHead x={215} y={64} angleDeg={92} color="#475569" len={5.5} halfW={2.4} />

        <text x="412" y="226" fill="#140404" fontSize="12.5" fontWeight="700">
          Radius = 0.3 m
        </text>
        <line x1="409" y1="221" x2="394" y2="213" stroke="#475569" strokeWidth="1.25" />
        <ArrowHead x={392} y={212} angleDeg={-152} color="#475569" len={5.5} halfW={2.4} />

        {/* Horizontal 2 m dimension between O and B */}
        <DimLine x1={76} y1={264} x2={356} y2={264} label="2 m" labelDy={17} />
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q22 — Gear A (Link 2, pivot O) driving Gear B (Link 3, pivot P)
  // at 10 rad/s anticlockwise with rigidly fitted slotted lever engaging Pin Q
  // on vertical Piston (Link 4, mass 6 kg) under 200 N downward load in Fixed
  // vertical cylinder (Link 1). Angle 60 deg from vertical, offset 0.866 m.
  // Exact scale: 140 px/m -> P=(184,186), Q=(305.2,116), O=(109.1,152.6)
  // ---------------------------------------------------------------------------
  return (
    <svg
      viewBox="0 0 530 300"
      className={cls}
      fill="none"
      role="img"
      aria-label="Mechanism with Gear A rotating about O driving Gear B rotating anticlockwise at 10 rad/s about P, carrying a rigidly fitted slotted lever at 60 degrees to vertical engaging pin Q on a 6 kg vertical piston opposing a 200 N downward load inside a fixed vertical cylinder at horizontal offset 0.866 m"
    >
      <defs>
        <pattern
          id="me16-q22-wall-hatch"
          width="7"
          height="7"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line x1="0" y1="0" x2="0" y2="7" stroke="#64748B" strokeWidth="1.35" />
        </pattern>
      </defs>

      {/* Fixed vertical cylinder walls (Link 1) centered at x = 305.2 */}
      <rect
        x="272.2"
        y="56"
        width="11"
        height="156"
        fill="#F1F5F9"
        stroke="#140404"
        strokeWidth="1.6"
      />
      <rect x="272.2" y="56" width="11" height="156" fill="url(#me16-q22-wall-hatch)" />

      <rect
        x="327.2"
        y="56"
        width="11"
        height="156"
        fill="#F1F5F9"
        stroke="#140404"
        strokeWidth="1.6"
      />
      <rect x="327.2" y="56" width="11" height="156" fill="url(#me16-q22-wall-hatch)" />

      {/* Piston (Link 4) sliding inside cylinder bore */}
      <rect
        x="283.7"
        y="80"
        width="43"
        height="94"
        fill="#CBD5E1"
        stroke="#140404"
        strokeWidth="1.8"
      />
      <text x="291" y="96" fill="#140404" fontSize="12.5" fontWeight="700">
        4
      </text>

      {/* Vertical centerline of cylinder and piston (extends down to 0.866 m dim) */}
      <line
        x1="305.2"
        y1="46"
        x2="305.2"
        y2="278"
        stroke="#64748B"
        strokeWidth="1.2"
        strokeDasharray="6 3 2 3"
      />

      {/* Downward 200 N load acting on top of piston */}
      <line x1="305.2" y1="28" x2="305.2" y2="76" stroke="#DC2626" strokeWidth="2.2" />
      <ArrowHead x={305.2} y={79} angleDeg={90} color="#DC2626" len={7.5} halfW={3.4} />
      <text x="305.2" y="21" textAnchor="middle" fill="#DC2626" fontSize="13" fontWeight="700">
        200 N
      </text>

      {/* Slotted lever (rigidly fitted to Gear B, Link 3) at exact -30 deg from P(184, 186) */}
      <g transform="translate(184, 186) rotate(-30)">
        <path
          d="M46 -15 H182 A15 15 0 0 1 182 15 H46 Z"
          fill="#E2E8F0"
          fillOpacity="0.88"
          stroke="#140404"
          strokeWidth="1.9"
        />
        <rect
          x="60"
          y="-7"
          width="116"
          height="14"
          rx="7"
          fill="#FFFFFF"
          stroke="#140404"
          strokeWidth="1.5"
        />
      </g>

      {/* Gear A (Link 2, centered at O(109.1, 152.6), r = 28) */}
      <circle cx="109.1" cy="152.6" r="28" fill="#FEF3C7" stroke="#140404" strokeWidth="1.9" />
      <circle
        cx="109.1"
        cy="152.6"
        r="24"
        stroke="#94A3B8"
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      <line
        x1="84"
        y1="152.6"
        x2="134"
        y2="152.6"
        stroke="#64748B"
        strokeWidth="1.15"
        strokeDasharray="5 3 2 3"
      />
      <line
        x1="109.1"
        y1="128"
        x2="109.1"
        y2="177"
        stroke="#64748B"
        strokeWidth="1.15"
        strokeDasharray="5 3 2 3"
      />
      <circle cx="109.1" cy="152.6" r="3" fill="#140404" />
      <text x="97" y="143" fill="#140404" fontSize="12" fontWeight="700">
        2
      </text>
      <text x="97" y="168" fill="#140404" fontSize="12.5" fontWeight="700">
        O
      </text>

      {/* Clockwise rotation arrow on Gear A */}
      <path
        d="M72.2 155.9 A37 37 0 0 1 93.5 119.1"
        stroke="#2563EB"
        strokeWidth="1.8"
        fill="none"
      />
      <ArrowHead x={93.5} y={119.1} angleDeg={-25} color="#2563EB" len={6} halfW={2.7} />

      {/* Gear B (Link 3, centered at P(184, 186), r = 54) */}
      <circle cx="184" cy="186" r="54" fill="#FEF3C7" stroke="#140404" strokeWidth="1.9" />
      <circle
        cx="184"
        cy="186"
        r="49"
        stroke="#94A3B8"
        strokeWidth="1"
        strokeDasharray="4 3"
      />

      {/* Horizontal and vertical centerlines through P (vertical extends to 0.866 m dim) */}
      <line
        x1="138"
        y1="186"
        x2="246"
        y2="186"
        stroke="#64748B"
        strokeWidth="1.2"
        strokeDasharray="6 3 2 3"
      />
      <line
        x1="184"
        y1="124"
        x2="184"
        y2="278"
        stroke="#64748B"
        strokeWidth="1.2"
        strokeDasharray="6 3 2 3"
      />

      {/* Centerline of slotted lever from P through Q and beyond rounded tip */}
      <line
        x1="168"
        y1="195.2"
        x2="372"
        y2="77.4"
        stroke="#475569"
        strokeWidth="1.25"
        strokeDasharray="7 3 2 3"
      />

      {/* 60 degree angle arc from vertical upward at P to slotted lever centerline */}
      <path d="M184 143 A43 43 0 0 1 221.2 164.5" stroke="#B45309" strokeWidth="1.6" fill="none" />
      <ArrowHead x={184} y={143} angleDeg={180} color="#B45309" len={5} halfW={2.3} />
      <ArrowHead x={221.2} y={164.5} angleDeg={60} color="#B45309" len={5} halfW={2.3} />
      <text x="199" y="164" textAnchor="middle" fill="#B45309" fontSize="11.5" fontWeight="700">
        60°
      </text>

      {/* Pivot P dot & Link 3 label */}
      <circle cx="184" cy="186" r="3.4" fill="#140404" />
      <text x="195" y="202" fill="#140404" fontSize="13" fontWeight="700">
        P
      </text>
      <text x="158" y="168" fill="#140404" fontSize="12.5" fontWeight="700">
        3
      </text>

      {/* Anticlockwise 10 rad/s arrow above Gear B */}
      <path
        d="M224 134.8 A65 65 0 0 0 149.6 130.9"
        stroke="#2563EB"
        strokeWidth="2"
        fill="none"
      />
      <ArrowHead x={149.6} y={130.9} angleDeg={148} color="#2563EB" len={6.8} halfW={3} />
      <text x="186" y="111" textAnchor="middle" fill="#2563EB" fontSize="13" fontWeight="700">
        10 rad/s
      </text>

      {/* Pin Q rigidly attached to Piston at (305.2, 116) */}
      <circle cx="305.2" cy="116" r="6.5" fill="#FDE68A" stroke="#140404" strokeWidth="1.7" />
      <circle cx="305.2" cy="116" r="2.2" fill="#140404" />
      <text
        x="317"
        y="102"
        fill="#140404"
        stroke="#FFFFFF"
        strokeWidth="3.5"
        paintOrder="stroke"
        fontSize="12"
        fontWeight="700"
      >
        Q
      </text>

      {/* Horizontal offset dimension 0.866 m between P and cylinder axis */}
      <DimLine x1={184} y1={266} x2={305.2} y2={266} label="0.866 m" labelDy={17} />

      {/* Crisp engineering callouts */}
      <text x="166" y="47" fill="#140404" fontSize="12" fontWeight="700">
        Fixed cylinder
      </text>
      <line x1="248" y1="45" x2="271" y2="64" stroke="#475569" strokeWidth="1.2" />
      <ArrowHead x={272} y={65} angleDeg={39} color="#475569" len={5.5} halfW={2.4} />

      <text x="366" y="34" fill="#140404" fontSize="12" fontWeight="700">
        Slotted lever
      </text>
      <text x="366" y="48" fill="#475569" fontSize="11" fontWeight="600">
        (Rigidly fitted to Gear B)
      </text>
      <line x1="363" y1="46" x2="346" y2="75" stroke="#475569" strokeWidth="1.2" />
      <ArrowHead x={345} y={77} angleDeg={120} color="#475569" len={5.5} halfW={2.4} />

      <text x="380" y="138" fill="#140404" fontSize="12" fontWeight="700">
        Pin Q
      </text>
      <text x="380" y="152" fill="#475569" fontSize="11" fontWeight="600">
        (Fitted on the Piston)
      </text>
      <line x1="376" y1="138" x2="314" y2="119" stroke="#475569" strokeWidth="1.2" />
      <ArrowHead x={312} y={118.4} angleDeg={-163} color="#475569" len={5.5} halfW={2.4} />

      <text x="380" y="190" fill="#140404" fontSize="12" fontWeight="700">
        Piston
      </text>
      <line x1="376" y1="186" x2="324" y2="162" stroke="#475569" strokeWidth="1.2" />
      <ArrowHead x={322} y={161} angleDeg={-155} color="#475569" len={5.5} halfW={2.4} />

      <text x="22" y="210" fill="#140404" fontSize="12" fontWeight="700">
        Gear A
      </text>
      <line x1="64" y1="204" x2="88" y2="173" stroke="#475569" strokeWidth="1.2" />
      <ArrowHead x={90} y={171} angleDeg={-52} color="#475569" len={5.5} halfW={2.4} />

      <text x="72" y="256" fill="#140404" fontSize="12" fontWeight="700">
        Gear B
      </text>
      <line x1="114" y1="248" x2="144" y2="222" stroke="#475569" strokeWidth="1.2" />
      <ArrowHead x={146} y={220} angleDeg={-41} color="#475569" len={5.5} halfW={2.4} />

      {/* Bottom-right Legend Card */}
      <rect
        x="342"
        y="214"
        width="178"
        height="62"
        rx="8"
        fill="#FAFAFA"
        stroke="rgba(0,0,0,0.14)"
        strokeWidth="1.2"
      />
      <text x="352" y="238" fill="#140404" fontSize="11.5" fontWeight="700">
        Mass (Piston and Pin) = 6 kg
      </text>
      <text x="352" y="261" fill="#475569" fontSize="11.5" fontWeight="700">
        1 ≡ Fixed members
      </text>
    </svg>
  );
}
