import type { DiagramComponentProps } from '../../types';

function heightClass(size: DiagramComponentProps['size']) {
  if (size === 'large') return 'max-h-[74vh] w-auto max-w-full';
  if (size === 'compact') return 'max-h-[230px] w-auto max-w-full';
  if (size === 'option') return 'max-h-[112px] w-auto max-w-full';
  return 'max-h-[360px] w-auto max-w-full';
}

interface GrapheneSheetProps {
  clipId: string;
  n: number;
  m: number;
  mirror?: boolean;
  heightRatio?: number;
  cls: string;
  ariaLabel: string;
}

/**
 * Generates a mathematically exact ripped-off graphene honeycomb sheet for an (n, m) SWCNT.
 * Chiral vector C = n*a1 + m*a2 runs strictly horizontally from top-left to top-right of the
 * rectangular cut frame, with short cut-bond stubs extending slightly beyond the border.
 */
function GrapheneSheetSvg({
  clipId,
  n,
  m,
  mirror = false,
  heightRatio = 0.52,
  cls,
  ariaLabel
}: GrapheneSheetProps) {
  const a = 20;
  const r = a / Math.sqrt(3);
  const Cx = n * a + m * (a / 2);
  const Cy = -m * (a * Math.sqrt(3)) / 2;
  const width = Math.hypot(Cx, Cy);
  const height = Math.max(66, Math.min(82, Math.round(width * heightRatio)));
  const theta = Math.atan2(-Cy, Cx);
  const cosT = Math.cos(theta);
  const sinT = Math.sin(theta);

  const padX = 12;
  const padY = 12;
  const vw = Math.round(width + padX * 2);
  const vh = Math.round(height + padY * 2);

  const transform = (ux: number, uy: number): [number, number] => {
    const rx = ux * cosT - uy * sinT;
    const ry = ux * sinT + uy * cosT;
    return [padX + rx, padY + (mirror ? -ry : ry)];
  };

  // Generate honeycomb bonds covering a generous grid around the cut rectangle
  const bonds: Array<[number, number, number, number]> = [];
  const a1x = a;
  const a1y = 0;
  const a2x = a / 2;
  const a2y = -(a * Math.sqrt(3)) / 2;
  const stub = 4.2;
  const minX = padX - stub - r;
  const maxX = padX + width + stub + r;
  const minY = padY - stub - r;
  const maxY = padY + height + stub + r;

  for (let i = -8; i <= 14; i++) {
    for (let j = -10; j <= 12; j++) {
      const ax = i * a1x + j * a2x;
      const ay = i * a1y + j * a2y;
      const [xA, yA] = transform(ax, ay);
      if (xA < minX - r || xA > maxX + r || yA < minY - r || yA > maxY + r) continue;

      // Three nearest-neighbor bonds from sublattice A(i, j) to sublattice B:
      // B(i, j) = A + (0, +r), B(i, j+1) = A + (+a/2, -r/2), B(i-1, j+1) = A + (-a/2, -r/2)
      const neighbors: Array<[number, number]> = [
        [ax, ay + r],
        [ax + a / 2, ay - r / 2],
        [ax - a / 2, ay - r / 2]
      ];
      for (const [bx, by] of neighbors) {
        const [xB, yB] = transform(bx, by);
        if (
          (xA >= minX && xA <= maxX && yA >= minY && yA <= maxY) ||
          (xB >= minX && xB <= maxX && yB >= minY && yB <= maxY)
        ) {
          bonds.push([xA, yA, xB, yB]);
        }
      }
    }
  }

  return (
    <svg viewBox={`0 0 ${vw} ${vh}`} className={cls} fill="none" role="img" aria-label={ariaLabel}>
      <defs>
        <clipPath id={clipId}>
          <rect x={padX - stub} y={padY - stub} width={width + stub * 2} height={height + stub * 2} />
        </clipPath>
      </defs>

      <rect x={padX} y={padY} width={width} height={height} fill="#FFFFFF" />

      <g clipPath={`url(#${clipId})`} stroke="#140404" strokeWidth="1.25" strokeLinecap="round">
        {bonds.map(([x1, y1, x2, y2], idx) => (
          <line key={idx} x1={x1.toFixed(1)} y1={y1.toFixed(1)} x2={x2.toFixed(1)} y2={y2.toFixed(1)} />
        ))}
      </g>

      <rect x={padX} y={padY} width={width} height={height} stroke="#140404" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

export function Mt1023_2022_b21Diagram({ id, size = 'question' }: DiagramComponentProps) {
  const cls = `mx-auto ${heightClass(size)}`;

  // ============================================================================
  // FIGURE 1: Tensile Engineering Stress–Strain Diagram of a Metal Sample [Q8–Q16]
  // ============================================================================
  if (id === 'mt21-fig1') {
    // Key geometric anchors (slope of OA = PB = FD: dy/dx = -200 / 80 = -2.5)
    // O(72, 276), A(140, 106), B(166, 74), C(286, 36), D(406, 90)
    // Parallel offset line PB: B(166, 74) -> P on y=276: dx = (276-74)/2.5 = 80.8 -> P(85.2, 276)
    // Parallel unloading line FD: D(406, 90) -> F on y=276: dx = (276-90)/2.5 = 74.4 -> F(331.6, 276)
    // Vertical fracture strain line DE: E(406, 276)
    return (
      <svg
        viewBox="0 0 470 330"
        className={cls}
        fill="none"
        role="img"
        aria-label="Figure 1: Tensile engineering stress-strain diagram of a metal sample with origin O, proportional limit A, offset yield point B from offset line PB parallel to OA, ultimate tensile strength C, fracture point D, elastic unloading line DF parallel to OA to plastic strain F, and vertical drop DE to total strain E"
      >
        <rect x="6" y="6" width="458" height="318" rx="10" fill="#FFFFFF" stroke="rgba(20,4,4,0.12)" strokeWidth="1.2" />

        {/* Subtle shaded toughness fill under curve OABCD */}
        <path
          d="M 72 276 L 140 106 C 147 91 156 81 166 74 C 204 49 246 36 286 36 C 334 36 376 56 406 90 L 406 276 Z"
          fill="#EAFAEE"
          fillOpacity="0.45"
        />

        {/* Axes */}
        <line x1="72" y1="276" x2="72" y2="26" stroke="#140404" strokeWidth="2.1" />
        <polygon points="72,18 67,30 77,30" fill="#140404" />
        <line x1="72" y1="276" x2="438" y2="276" stroke="#140404" strokeWidth="2.1" />
        <polygon points="446,276 434,271 434,281" fill="#140404" />

        {/* Dashed parallel offset line PB (0.2% offset yield construction) */}
        <line x1="85.2" y1="276" x2="166" y2="74" stroke="#475569" strokeWidth="1.65" strokeDasharray="5 4" />

        {/* Dashed parallel unloading line FD (elastic recovery from D to F) */}
        <line x1="331.6" y1="276" x2="406" y2="90" stroke="#475569" strokeWidth="1.65" strokeDasharray="5 4" />

        {/* Vertical dashed drop line DE (total strain at fracture) */}
        <line x1="406" y1="90" x2="406" y2="276" stroke="#475569" strokeWidth="1.55" strokeDasharray="5 4" />

        {/* Main engineering stress-strain curve O -> A -> B -> C -> D */}
        <path
          d="M 72 276 L 140 106 C 147 91 156 81 166 74 C 204 49 246 36 286 36 C 334 36 376 56 406 90"
          stroke="#140404"
          strokeWidth="2.3"
          strokeLinecap="round"
        />

        {/* Parallel-line arrowhead markers on OA, PB, and FD (pointing up-right along slope -2.5) */}
        {/* On OA at midpoint (106, 191), angle = atan2(-2.5, 1) = -68.2 deg */}
        <polygon
          points="0,-7 -6,6 6,6"
          fill="#64748B"
          stroke="#140404"
          strokeWidth="1.2"
          transform="translate(106, 191) rotate(21.8)"
        />
        {/* On PB at (125.6, 175) */}
        <polygon
          points="0,-7 -6,6 6,6"
          fill="#64748B"
          stroke="#140404"
          strokeWidth="1.2"
          transform="translate(125.6, 175) rotate(21.8)"
        />
        {/* On FD at (368.8, 183) */}
        <polygon
          points="0,-7 -6,6 6,6"
          fill="#64748B"
          stroke="#140404"
          strokeWidth="1.2"
          transform="translate(368.8, 183) rotate(21.8)"
        />

        {/* Key curve point dots A, B, C, D, F */}
        <circle cx="140" cy="106" r="4.2" fill="#475569" stroke="#140404" strokeWidth="1.4" />
        <circle cx="166" cy="74" r="4.2" fill="#475569" stroke="#140404" strokeWidth="1.4" />
        <circle cx="286" cy="36" r="4.2" fill="#475569" stroke="#140404" strokeWidth="1.4" />
        <circle cx="406" cy="90" r="4.2" fill="#475569" stroke="#140404" strokeWidth="1.4" />
        <circle cx="331.6" cy="276" r="4.2" fill="#475569" stroke="#140404" strokeWidth="1.4" />

        {/* Point labels matching printed Figure 1 */}
        <g fontSize="14.5" fontWeight="700" fill="#140404">
          <text x="58" y="294">O</text>
          <text x="81" y="295">P</text>
          <text x="122" y="106">A</text>
          <text x="150" y="68">B</text>
          <text x="281" y="26">C</text>
          <text x="415" y="88">D</text>
          <text x="339" y="266">F</text>
          <text x="401" y="295">E</text>
        </g>

        {/* Axis titles */}
        <text
          x="36"
          y="154"
          textAnchor="middle"
          fill="#140404"
          fontSize="13.5"
          fontWeight="600"
          transform="rotate(-90 36 154)"
        >
          Engineering stress
        </text>
        <text x="246" y="302" textAnchor="middle" fill="#140404" fontSize="13.5" fontWeight="600">
          Engineering strain
        </text>
        <text x="246" y="319" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="700" letterSpacing="0.06em">
          FIGURE 1
        </text>
      </svg>
    );
  }

  // ============================================================================
  // FIGURE 2: Necking Tensile Testing Specimen in Grips  [Q16]
  // ============================================================================
  if (id === 'mt21-fig2') {
    return (
      <svg
        viewBox="0 0 180 220"
        className={cls}
        fill="none"
        role="img"
        aria-label="Figure 2: Cylindrical tensile testing specimen held between upper and lower grips, showing pronounced localized necking (hourglass constriction) in the center of the gauge length prior to fracture"
      >
        <defs>
          <linearGradient id="mt21-fig2-metal" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#94A3B8" />
            <stop offset="35%" stopColor="#F1F5F9" />
            <stop offset="65%" stopColor="#CBD5E1" />
            <stop offset="100%" stopColor="#64748B" />
          </linearGradient>
          <linearGradient id="mt21-fig2-grip" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#CBD5E1" />
            <stop offset="45%" stopColor="#F8FAFC" />
            <stop offset="100%" stopColor="#94A3B8" />
          </linearGradient>
        </defs>

        <rect x="6" y="6" width="168" height="208" rx="10" fill="#FFFFFF" stroke="rgba(20,4,4,0.14)" strokeWidth="1.2" />

        {/* Upper load direction arrow */}
        <line x1="90" y1="30" x2="90" y2="16" stroke="#15B441" strokeWidth="1.8" />
        <polygon points="90,11 85.5,19 94.5,19" fill="#15B441" />

        {/* Upper grip / fixture */}
        <path d="M 38 34 Q 90 28 142 34 L 142 48 L 38 48 Z" fill="url(#mt21-fig2-grip)" stroke="#140404" strokeWidth="1.6" />
        <rect x="50" y="48" width="80" height="14" fill="url(#mt21-fig2-grip)" stroke="#140404" strokeWidth="1.6" />

        {/* Necking cylindrical tensile specimen (intact, hourglass constriction in middle) */}
        <path
          d="M 62 62 C 68 64 72 68 72 78 C 72 92 81 102 81 112 C 81 122 72 132 72 146 C 72 156 68 160 62 162 L 118 162 C 112 160 108 156 108 146 C 108 132 99 122 99 112 C 99 102 108 92 108 78 C 108 68 112 64 118 62 Z"
          fill="url(#mt21-fig2-metal)"
          stroke="#140404"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />

        {/* Subtle surface shading lines in necked region */}
        <path d="M 84 96 C 86 106 86 118 84 128" stroke="#475569" strokeWidth="0.9" strokeOpacity="0.6" />
        <path d="M 96 96 C 94 106 94 118 96 128" stroke="#475569" strokeWidth="0.9" strokeOpacity="0.6" />

        {/* Lower grip / fixture */}
        <rect x="50" y="162" width="80" height="14" fill="url(#mt21-fig2-grip)" stroke="#140404" strokeWidth="1.6" />
        <rect x="38" y="176" width="104" height="14" fill="url(#mt21-fig2-grip)" stroke="#140404" strokeWidth="1.6" />

        {/* Lower load direction arrow */}
        <line x1="90" y1="192" x2="90" y2="204" stroke="#15B441" strokeWidth="1.8" />
        <polygon points="90,209 85.5,201 94.5,201" fill="#15B441" />

        <text x="140" y="116" fill="#475569" fontSize="10" fontWeight="600">Neck</text>
        <line x1="136" y1="112" x2="103" y2="112" stroke="#475569" strokeWidth="1" strokeDasharray="2 2" />
      </svg>
    );
  }

  // ============================================================================
  // FIGURE 3: Stainless Steel Plate & Bolt Assembly Showing Crevice Corrosion [Q24]
  // ============================================================================
  if (id === 'mt21-fig3') {
    return (
      <svg
        viewBox="0 0 380 230"
        className={cls}
        fill="none"
        role="img"
        aria-label="Figure 3: Stainless steel plate fastened by a stainless steel hexagonal bolt with a washer, showing signs of localized corrosion inside the narrow annular crevice around the bolt head and washer interface"
      >
        <defs>
          <radialGradient id="mt21-fig3-bolt" cx="42%" cy="38%" r="60%">
            <stop offset="0%" stopColor="#F8FAFC" />
            <stop offset="55%" stopColor="#CBD5E1" />
            <stop offset="100%" stopColor="#64748B" />
          </radialGradient>
          <linearGradient id="mt21-fig3-plate" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F1F5F9" />
            <stop offset="50%" stopColor="#E2E8F0" />
            <stop offset="100%" stopColor="#CBD5E1" />
          </linearGradient>
        </defs>

        <rect x="6" y="6" width="368" height="218" rx="10" fill="#FFFFFF" stroke="rgba(20,4,4,0.14)" strokeWidth="1.2" />

        {/* Stainless steel plate */}
        <rect x="122" y="20" width="156" height="176" rx="3" fill="url(#mt21-fig3-plate)" stroke="#475569" strokeWidth="1.5" />

        {/* Subtle brushed-metal speckles/lines on plate */}
        <g stroke="#94A3B8" strokeWidth="0.8" strokeOpacity="0.45">
          <line x1="130" y1="54" x2="270" y2="54" strokeDasharray="4 6 2 8" />
          <line x1="130" y1="74" x2="270" y2="74" strokeDasharray="6 9 3 5" />
          <line x1="130" y1="168" x2="270" y2="168" strokeDasharray="5 7 2 6" />
          <line x1="130" y1="184" x2="270" y2="184" strokeDasharray="7 5 3 8" />
        </g>

        {/* Localized corrosion ring inside the annular crevice under the bolt washer */}
        <circle cx="200" cy="126" r="50" fill="#7C2D12" fillOpacity="0.24" stroke="#9A3412" strokeWidth="3.2" strokeDasharray="9 3 5 2" />
        <path
          d="M 155 106 C 166 84 188 75 212 78 C 228 80 241 90 247 104"
          stroke="#7C2D12"
          strokeWidth="5"
          strokeLinecap="round"
          strokeOpacity="0.72"
        />
        <circle cx="163" cy="96" r="3" fill="#7C2D12" fillOpacity="0.75" />
        <circle cx="177" cy="83" r="3.4" fill="#9A3412" fillOpacity="0.75" />
        <circle cx="154" cy="116" r="2.6" fill="#7C2D12" fillOpacity="0.7" />
        <circle cx="162" cy="152" r="2.8" fill="#9A3412" fillOpacity="0.65" />

        {/* Washer ring */}
        <circle cx="200" cy="126" r="45" fill="#E2E8F0" stroke="#140404" strokeWidth="1.6" />

        {/* Hexagonal stainless steel bolt head */}
        <polygon
          points="200,88 233,107 233,145 200,164 167,145 167,107"
          fill="url(#mt21-fig3-bolt)"
          stroke="#140404"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Chamfered circular crown on top of hex bolt */}
        <circle cx="200" cy="126" r="29" fill="none" stroke="#475569" strokeWidth="1.2" strokeDasharray="5 3" />
        <path d="M 176 112 L 200 94 L 224 112" stroke="#64748B" strokeWidth="1.1" strokeOpacity="0.65" />

        {/* Labels matching printed Figure 3 */}
        <text x="200" y="42" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
          Stainless steel plate
        </text>

        <text x="16" y="90" fill="#140404" fontSize="12" fontWeight="700">
          Signs of corrosion
        </text>
        <line x1="126" y1="86" x2="165" y2="93" stroke="#9A3412" strokeWidth="2.1" />
        <polygon points="172,94.2 162,88.8 161,96.8" fill="#9A3412" />

        <text x="279" y="176" fill="#140404" fontSize="12" fontWeight="700">
          Stainless steel
        </text>
        <text x="279" y="191" fill="#140404" fontSize="12" fontWeight="700">
          bolt
        </text>
        <line x1="275" y1="172" x2="237" y2="146" stroke="#140404" strokeWidth="1.2" />
        <polygon points="232,142.5 237,150 241.5,144.5" fill="#140404" />

        <text x="200" y="213" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="700">
          Figure 3
        </text>
      </svg>
    );
  }

  // ============================================================================
  // FIGURE 4: Cubic Unit Cell ABCDEFGH  [Q26–Q35]
  // ============================================================================
  if (id === 'mt21-fig4') {
    // Vertices matching printed Figure 4 verbatim (no P,Q,R,S midpoints; no handwritten axes):
    // Back face:  E(144,40), D(264,40), C(264,160), H(144,160)
    // Front face: F(86,88),  G(206,88), B(206,208), A(86,208)
    return (
      <svg
        viewBox="0 0 340 248"
        className={cls}
        fill="none"
        role="img"
        aria-label="Figure 4: Cubic unit cell ABCDEFGH with back face EDCH and front face FGBA"
      >
        {/* Back/internal edges HE, HC, HA */}
        <line x1="144" y1="40" x2="144" y2="160" stroke="#140404" strokeWidth="2.1" />
        <line x1="144" y1="160" x2="264" y2="160" stroke="#140404" strokeWidth="2.1" />
        <line x1="144" y1="160" x2="86" y2="208" stroke="#140404" strokeWidth="2.1" />

        {/* Remaining cube edges */}
        <line x1="144" y1="40" x2="264" y2="40" stroke="#140404" strokeWidth="2.1" />
        <line x1="264" y1="40" x2="264" y2="160" stroke="#140404" strokeWidth="2.1" />
        <line x1="144" y1="40" x2="86" y2="88" stroke="#140404" strokeWidth="2.1" />
        <line x1="264" y1="40" x2="206" y2="88" stroke="#140404" strokeWidth="2.1" />
        <line x1="264" y1="160" x2="206" y2="208" stroke="#140404" strokeWidth="2.1" />

        {/* Front face FGBA */}
        <rect x="86" y="88" width="120" height="120" stroke="#140404" strokeWidth="2.2" fill="none" />

        {/* Vertex dots */}
        {[
          [144, 40],
          [264, 40],
          [264, 160],
          [144, 160],
          [86, 88],
          [206, 88],
          [206, 208],
          [86, 208]
        ].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="3" fill="#140404" />
        ))}

        {/* Vertex labels matching Figure 4 */}
        <g fontSize="14.5" fontWeight="700" fill="#140404">
          <text x="126" y="42">E</text>
          <text x="271" y="38">D</text>
          <text x="68" y="92">F</text>
          <text x="190" y="81">G</text>
          <text x="124" y="160">H</text>
          <text x="272" y="172">C</text>
          <text x="68" y="213">A</text>
          <text x="189" y="201">B</text>
        </g>

        <text x="175" y="236" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="700">
          Figure 4
        </text>
      </svg>
    );
  }

  // ============================================================================
  // Q43 OPTION DIAGRAMS: Energy Bandgap Structures (i–v)  [mt21-q43-opt1..5]
  // ============================================================================
  if (id === 'mt21-q43-opt1') {
    // (i) Narrow bandgap with Fermi level Ef in the exact middle (Intrinsic Semiconductor)
    return (
      <svg viewBox="0 0 156 144" className={cls} fill="none" role="img" aria-label="Option (i): Conduction band and valence band separated by a narrow bandgap, with dashed Fermi level Ef centered midway in the gap">
        <rect x="26" y="22" width="84" height="42" fill="#F8FAFC" stroke="#140404" strokeWidth="1.6" />
        <rect x="26" y="78" width="84" height="44" fill="#EAFAEE" stroke="#140404" strokeWidth="1.6" />
        <line x1="26" y1="64" x2="26" y2="78" stroke="#140404" strokeWidth="1.6" />
        <line x1="110" y1="64" x2="110" y2="78" stroke="#140404" strokeWidth="1.6" />
        <line x1="14" y1="71" x2="128" y2="71" stroke="#140404" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="131" y="75" fill="#140404" fontSize="13" fontWeight="700">E<tspan dy="3" fontSize="9.5">f</tspan></text>
        <g fontSize="11.5" fontWeight="600" fill="#140404" textAnchor="middle">
          <text x="68" y="40">Conduction</text>
          <text x="68" y="54">band</text>
          <text x="68" y="97">Valence</text>
          <text x="68" y="111">band</text>
        </g>
      </svg>
    );
  }

  if (id === 'mt21-q43-opt2') {
    // (ii) Overlapping conduction and valence bands with Ef in the overlap region (Metal)
    return (
      <svg viewBox="0 0 156 144" className={cls} fill="none" role="img" aria-label="Option (ii): Overlapping conduction band and valence band with dashed Fermi level Ef passing through the overlap region">
        <rect x="24" y="68" width="84" height="46" fill="#EAFAEE" stroke="#140404" strokeWidth="1.6" />
        <rect x="30" y="26" width="84" height="50" fill="#F8FAFC" fillOpacity="0.62" stroke="#140404" strokeWidth="1.6" />
        <line x1="14" y1="72" x2="128" y2="72" stroke="#140404" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="131" y="76" fill="#140404" fontSize="13" fontWeight="700">E<tspan dy="3" fontSize="9.5">f</tspan></text>
        <g fontSize="11.5" fontWeight="600" fill="#140404" textAnchor="middle">
          <text x="72" y="46">Conduction</text>
          <text x="72" y="60">band</text>
          <text x="66" y="90">Valence</text>
          <text x="66" y="104">band</text>
        </g>
      </svg>
    );
  }

  if (id === 'mt21-q43-opt3') {
    // (iii) Wide bandgap with Ef in the middle (Insulator)
    return (
      <svg viewBox="0 0 156 144" className={cls} fill="none" role="img" aria-label="Option (iii): Conduction band and valence band separated by a wide bandgap, with dashed Fermi level Ef centered midway in the wide gap">
        <rect x="26" y="10" width="84" height="40" fill="#F8FAFC" stroke="#140404" strokeWidth="1.6" />
        <rect x="26" y="92" width="84" height="42" fill="#EAFAEE" stroke="#140404" strokeWidth="1.6" />
        <line x1="26" y1="50" x2="26" y2="92" stroke="#140404" strokeWidth="1.6" />
        <line x1="110" y1="50" x2="110" y2="92" stroke="#140404" strokeWidth="1.6" />
        <line x1="14" y1="71" x2="128" y2="71" stroke="#140404" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="131" y="75" fill="#140404" fontSize="13" fontWeight="700">E<tspan dy="3" fontSize="9.5">f</tspan></text>
        <g fontSize="11.5" fontWeight="600" fill="#140404" textAnchor="middle">
          <text x="68" y="27">Conduction</text>
          <text x="68" y="41">band</text>
          <text x="68" y="110">Valence</text>
          <text x="68" y="124">band</text>
        </g>
      </svg>
    );
  }

  if (id === 'mt21-q43-opt4') {
    // (iv) Narrow/moderate bandgap with Ef just above valence band (p-type semiconductor)
    return (
      <svg viewBox="0 0 156 144" className={cls} fill="none" role="img" aria-label="Option (iv): Conduction band and valence band separated by a narrow bandgap, with dashed Fermi level Ef positioned just above the top edge of the valence band">
        <rect x="26" y="18" width="84" height="42" fill="#F8FAFC" stroke="#140404" strokeWidth="1.6" />
        <rect x="26" y="80" width="84" height="44" fill="#EAFAEE" stroke="#140404" strokeWidth="1.6" />
        <line x1="26" y1="60" x2="26" y2="80" stroke="#140404" strokeWidth="1.6" />
        <line x1="110" y1="60" x2="110" y2="80" stroke="#140404" strokeWidth="1.6" />
        <line x1="14" y1="76" x2="128" y2="76" stroke="#140404" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="131" y="80" fill="#140404" fontSize="13" fontWeight="700">E<tspan dy="3" fontSize="9.5">f</tspan></text>
        <g fontSize="11.5" fontWeight="600" fill="#140404" textAnchor="middle">
          <text x="68" y="36">Conduction</text>
          <text x="68" y="50">band</text>
          <text x="68" y="99">Valence</text>
          <text x="68" y="113">band</text>
        </g>
      </svg>
    );
  }

  if (id === 'mt21-q43-opt5') {
    // (v) Bandgap with Ef just below conduction band (n-type semiconductor)
    return (
      <svg viewBox="0 0 156 144" className={cls} fill="none" role="img" aria-label="Option (v): Conduction band and valence band separated by a bandgap, with dashed Fermi level Ef positioned just below the bottom edge of the conduction band">
        <rect x="26" y="10" width="84" height="42" fill="#F8FAFC" stroke="#140404" strokeWidth="1.6" />
        <rect x="26" y="92" width="84" height="42" fill="#EAFAEE" stroke="#140404" strokeWidth="1.6" />
        <line x1="26" y1="52" x2="26" y2="92" stroke="#140404" strokeWidth="1.6" />
        <line x1="110" y1="52" x2="110" y2="92" stroke="#140404" strokeWidth="1.6" />
        <line x1="14" y1="56.5" x2="128" y2="56.5" stroke="#140404" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="131" y="60.5" fill="#140404" fontSize="13" fontWeight="700">E<tspan dy="3" fontSize="9.5">f</tspan></text>
        <g fontSize="11.5" fontWeight="600" fill="#140404" textAnchor="middle">
          <text x="68" y="28">Conduction</text>
          <text x="68" y="42">band</text>
          <text x="68" y="110">Valence</text>
          <text x="68" y="124">band</text>
        </g>
      </svg>
    );
  }

  // ============================================================================
  // Q55 OPTION DIAGRAMS: Ripped-off Graphene Sheet Configurations [mt21-q55-opt1..5]
  // ============================================================================
  if (id === 'mt21-q55-opt1') {
    // (i) Zigzag (7,0) graphene sheet (7 hexagons horizontally, θ = 0°)
    return (
      <GrapheneSheetSvg
        clipId="mt21-q55-opt1-clip"
        n={7}
        m={0}
        heightRatio={0.48}
        cls={cls}
        ariaLabel="Option (i): Rectangular graphene sheet with unrotated zigzag top edge spanning 7 hexagonal units horizontally"
      />
    );
  }

  if (id === 'mt21-q55-opt2') {
    // (ii) Chiral (6,2) graphene sheet (C = 6a1 + 2a2, θ = 13.9°)
    return (
      <GrapheneSheetSvg
        clipId="mt21-q55-opt2-clip"
        n={6}
        m={2}
        heightRatio={0.46}
        cls={cls}
        ariaLabel="Option (ii): Rectangular chiral graphene sheet whose top edge spans chiral vector 6a1 + 2a2 (tilted at 13.9 degrees)"
      />
    );
  }

  if (id === 'mt21-q55-opt3') {
    // (iii) Armchair (4,4) graphene sheet (θ = 30°, horizontal bonds along top/bottom)
    return (
      <GrapheneSheetSvg
        clipId="mt21-q55-opt3-clip"
        n={4}
        m={4}
        heightRatio={0.56}
        cls={cls}
        ariaLabel="Option (iii): Rectangular armchair graphene sheet oriented at 30 degrees with horizontal carbon-carbon bonds along the top and bottom edges"
      />
    );
  }

  if (id === 'mt21-q55-opt4') {
    // (iv) Chiral (5,2) graphene sheet (C = 5a1 + 2a2, θ = 16.1°, matching exact exam orientation)
    return (
      <GrapheneSheetSvg
        clipId="mt21-q55-opt4-clip"
        n={5}
        m={2}
        mirror={true}
        heightRatio={0.62}
        cls={cls}
        ariaLabel="Option (iv): Rectangular chiral graphene sheet whose top edge spans chiral vector 5a1 + 2a2 (tilted at 16.1 degrees)"
      />
    );
  }

  // mt21-q55-opt5: (v) Zigzag (5,0) graphene sheet (5 hexagons horizontally, θ = 0°)
  return (
    <GrapheneSheetSvg
      clipId="mt21-q55-opt5-clip"
      n={5}
      m={0}
      heightRatio={0.68}
      cls={cls}
      ariaLabel="Option (v): Rectangular graphene sheet with unrotated zigzag top edge spanning 5 hexagonal units horizontally"
    />
  );
}
