import type { DiagramComponentProps } from '../../types';

function heightClass(size: DiagramComponentProps['size']) {
  if (size === 'large') return 'max-h-[74vh] w-auto max-w-full';
  if (size === 'compact') return 'max-h-[230px] w-auto max-w-full';
  if (size === 'option') return 'max-h-[112px] w-auto max-w-full';
  return 'max-h-[360px] w-auto max-w-full';
}

// ============================================================================
// FIGURE 1 HELPERS · Tensile Stress-Strain Plot (Origin at x=86, y=334)
// x = 86 + 2000 * strain  (0.05 -> 100 px, 0.20 -> 400 px)
// y = 334 - 0.42 * stress (100 MPa -> 42 px, 700 MPa -> 294 px)
// ============================================================================
const FIG1_Y_MAJOR = [0, 100, 200, 300, 400, 500, 600, 700];
const FIG1_Y_MINOR = Array.from({ length: 71 }, (_, i) => i * 10);
const FIG1_X_TICKS = Array.from({ length: 22 }, (_, i) => i); // 0.00 to 0.21

// ============================================================================
// FIGURE 4 HELPERS · Graphene Honeycomb Sheet (b = 28 px, a = b*sqrt(3) = 48.4974 px)
// 5 main columns (c=0..4) x 5 main rows (r=0..4) + 4 interleaved bridge columns
// ============================================================================
const B4 = 28;
const H4 = (B4 * Math.sqrt(3)) / 2; // 24.2487
const A4 = 2 * H4; // 48.4974
const X0_4 = 64;
const Y0_4 = 44;

interface HexData {
  key: string;
  points: string;
  verts: Array<[number, number]>;
}

const FIG4_HEXES: HexData[] = [];
for (let c = 0; c < 5; c++) {
  for (let r = 0; r < 5; r++) {
    const xL = X0_4 + c * 3 * B4;
    const xR = xL + B4;
    const yT = Y0_4 + r * A4;
    const yM = yT + H4;
    const yB = yT + A4;
    const verts: Array<[number, number]> = [
      [xL, yT],
      [xR, yT],
      [xR + B4 / 2, yM],
      [xR, yB],
      [xL, yB],
      [xL - B4 / 2, yM]
    ];
    FIG4_HEXES.push({
      key: `h-${c}-${r}`,
      points: verts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' '),
      verts
    });
  }
}

const FIG4_BRIDGES: Array<{ key: string; x1: number; x2: number; y: number }> = [];
for (let c = 0; c < 4; c++) {
  const x1 = X0_4 + c * 3 * B4 + 1.5 * B4;
  const x2 = x1 + B4;
  for (let r = 0; r < 5; r++) {
    const y = Y0_4 + (r + 0.5) * A4;
    FIG4_BRIDGES.push({ key: `br-${c}-${r}`, x1, x2, y });
  }
}

// Unique carbon atom vertex coordinates for lattice dots
const FIG4_ATOM_MAP = new Map<string, [number, number]>();
for (const hex of FIG4_HEXES) {
  for (const [x, y] of hex.verts) {
    const k = `${Math.round(x * 2)},${Math.round(y * 2)}`;
    if (!FIG4_ATOM_MAP.has(k)) FIG4_ATOM_MAP.set(k, [x, y]);
  }
}
const FIG4_ATOMS = Array.from(FIG4_ATOM_MAP.entries());

export function Mt1023_2024Diagram({ id, size = 'question' }: DiagramComponentProps) {
  const cls = `mx-auto ${heightClass(size)}`;

  // ============================================================================
  // FIGURE 1: Engineering Stress (MPa) vs. Strain Diagram  [Q7–Q15]
  // ============================================================================
  if (id === 'mt23-fig1') {
    const xOf = (eps: number) => 86 + eps * 2000;
    const yOf = (sig: number) => 334 - sig * 0.42;

    // Faithful smooth stress-strain curve matching all exam readings:
    // (0,0) -> linear elastic knee (0.005, 420) [E = 84 GPa]
    // -> (0.0105, 460) [0.5% proof] -> (0.026, 500) [unloads to 0.02]
    // -> UTS (0.13, 610) -> fracture (0.189, 460) [permanent EL ~18%]
    const curvePath = [
      `M ${xOf(0).toFixed(1)} ${yOf(0).toFixed(1)}`,
      `L ${xOf(0.005).toFixed(1)} ${yOf(420).toFixed(1)}`,
      `C ${xOf(0.0062).toFixed(1)} ${yOf(438).toFixed(1)}, ${xOf(0.0085).toFixed(1)} ${yOf(452).toFixed(1)}, ${xOf(0.0105).toFixed(1)} ${yOf(460).toFixed(1)}`,
      `C ${xOf(0.0155).toFixed(1)} ${yOf(478).toFixed(1)}, ${xOf(0.021).toFixed(1)} ${yOf(491).toFixed(1)}, ${xOf(0.026).toFixed(1)} ${yOf(500).toFixed(1)}`,
      `C ${xOf(0.036).toFixed(1)} ${yOf(520).toFixed(1)}, ${xOf(0.044).toFixed(1)} ${yOf(534).toFixed(1)}, ${xOf(0.05).toFixed(1)} ${yOf(543).toFixed(1)}`,
      `C ${xOf(0.072).toFixed(1)} ${yOf(572).toFixed(1)}, ${xOf(0.102).toFixed(1)} ${yOf(606).toFixed(1)}, ${xOf(0.13).toFixed(1)} ${yOf(610).toFixed(1)}`,
      `C ${xOf(0.152).toFixed(1)} ${yOf(611).toFixed(1)}, ${xOf(0.168).toFixed(1)} ${yOf(590).toFixed(1)}, ${xOf(0.178).toFixed(1)} ${yOf(550).toFixed(1)}`,
      `C ${xOf(0.1835).toFixed(1)} ${yOf(524).toFixed(1)}, ${xOf(0.187).toFixed(1)} ${yOf(494).toFixed(1)}, ${xOf(0.189).toFixed(1)} ${yOf(460).toFixed(1)}`
    ].join(' ');

    return (
      <svg
        viewBox="0 0 560 400"
        className={cls}
        fill="none"
        role="img"
        aria-label="Figure 1: Tensile stress-strain diagram of a metal sample plotting Stress from 0 to 700 MPa against Strain from 0 to 0.20, yielding linearly to 420 MPa at strain 0.005, peaking at 610 MPa at strain 0.13, and fracturing at 460 MPa near strain 0.19"
      >
        {/* Outer card border */}
        <rect x="6" y="6" width="548" height="388" rx="10" fill="#FFFFFF" stroke="rgba(20,4,4,0.14)" strokeWidth="1.2" />

        {/* Subtle reference gridlines */}
        {FIG1_Y_MAJOR.filter((s) => s > 0).map((s) => (
          <line
            key={`gy-${s}`}
            x1="86"
            y1={yOf(s)}
            x2="514"
            y2={yOf(s)}
            stroke="rgba(20,4,4,0.08)"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
        ))}
        {[0.05, 0.1, 0.15, 0.2].map((eps) => (
          <line
            key={`gx-${eps}`}
            x1={xOf(eps)}
            y1="34"
            x2={xOf(eps)}
            y2="334"
            stroke="rgba(20,4,4,0.08)"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
        ))}

        {/* Y-axis with arrowhead */}
        <line x1="86" y1="334" x2="86" y2="22" stroke="#140404" strokeWidth="1.8" />
        <polygon points="86,16 81.5,25 90.5,25" fill="#140404" />

        {/* X-axis with arrowhead */}
        <line x1="86" y1="334" x2="526" y2="334" stroke="#140404" strokeWidth="1.8" />
        <polygon points="532,334 523,329.5 523,338.5" fill="#140404" />

        {/* Y-axis minor (10 MPa) and major (100 MPa) ticks */}
        {FIG1_Y_MINOR.map((s) => {
          const isMajor = s % 100 === 0;
          const isHalf = s % 50 === 0 && !isMajor;
          const len = isMajor ? 8 : isHalf ? 5.5 : 3.5;
          return (
            <line
              key={`yt-${s}`}
              x1={86 - len}
              y1={yOf(s)}
              x2="86"
              y2={yOf(s)}
              stroke="#140404"
              strokeWidth={isMajor ? '1.5' : '0.9'}
            />
          );
        })}

        {/* Y-axis labels */}
        <g fontSize="11.5" fontWeight="600" fill="#140404" textAnchor="end">
          {FIG1_Y_MAJOR.map((s) => (
            <text key={`yl-${s}`} x="73" y={yOf(s) + 4}>
              {s}
            </text>
          ))}
        </g>

        {/* X-axis ticks (every 0.01) & major labels (0, 0.05, 0.10, 0.15, 0.20) */}
        {FIG1_X_TICKS.map((k) => {
          const eps = k * 0.01;
          const isMajor = k % 5 === 0;
          return (
            <line
              key={`xt-${k}`}
              x1={xOf(eps)}
              y1="334"
              x2={xOf(eps)}
              y2={334 + (isMajor ? 8 : 5.5)}
              stroke="#140404"
              strokeWidth={isMajor ? '1.5' : '1.1'}
            />
          );
        })}
        <g fontSize="11.5" fontWeight="600" fill="#140404" textAnchor="middle">
          <text x={xOf(0)} y="357">0</text>
          <text x={xOf(0.05)} y="357">0.05</text>
          <text x={xOf(0.1)} y="357">0.10</text>
          <text x={xOf(0.15)} y="357">0.15</text>
          <text x={xOf(0.2)} y="357">0.20</text>
        </g>

        {/* Axis titles */}
        <text
          x="26"
          y="182"
          textAnchor="middle"
          fill="#140404"
          fontSize="13"
          fontWeight="700"
          transform="rotate(-90 26 182)"
        >
          Stress (MPa)
        </text>
        <text x="304" y="382" textAnchor="middle" fill="#140404" fontSize="13" fontWeight="700">
          Strain
        </text>

        {/* Tensile Stress-Strain Curve */}
        <path
          d={curvePath}
          stroke="#140404"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    );
  }

  // ============================================================================
  // FIGURE 2: Two Impact-Tested Specimens A (Ductile) and B (Brittle)  [Q18]
  // ============================================================================
  if (id === 'mt23-fig2') {
    return (
      <svg
        viewBox="0 0 560 218"
        className={cls}
        fill="none"
        role="img"
        aria-label="Figure 2: Two Charpy impact-tested bar specimens A and B. Specimen A shows heavy plastic bending, lateral expansion, rounded shear lips, and a rough fibrous ductile fracture surface. Specimen B shows sharp undeformed rectangular edges and a flat, granular brittle cleavage fracture surface."
      >
        <defs>
          <linearGradient id="mt23-fig2-topA" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#525860" />
            <stop offset="100%" stopColor="#3B4048" />
          </linearGradient>
          <linearGradient id="mt23-fig2-sideA" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6D747E" />
            <stop offset="100%" stopColor="#464C54" />
          </linearGradient>
          <linearGradient id="mt23-fig2-fracA" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8E96A0" />
            <stop offset="55%" stopColor="#5C636C" />
            <stop offset="100%" stopColor="#3B4149" />
          </linearGradient>
          <linearGradient id="mt23-fig2-topB" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#464B52" />
            <stop offset="100%" stopColor="#2F3338" />
          </linearGradient>
          <linearGradient id="mt23-fig2-fracB" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#CBD5E1" />
            <stop offset="50%" stopColor="#94A3B8" />
            <stop offset="100%" stopColor="#64748B" />
          </linearGradient>
        </defs>

        {/* Neutral photographic backdrop matching exam figure */}
        <rect x="8" y="8" width="544" height="202" rx="10" fill="#ECEFF3" stroke="rgba(20,4,4,0.14)" strokeWidth="1.2" />

        {/* Subtle ground shadows under both bars */}
        <ellipse cx="148" cy="176" rx="116" ry="18" fill="rgba(15,23,42,0.13)" />
        <ellipse cx="412" cy="176" rx="116" ry="18" fill="rgba(15,23,42,0.13)" />

        {/* ==================== SPECIMEN A (LEFT · DUCTILE) ==================== */}
        <g>
          {/* Left half of Specimen A (bent forward-left) */}
          {/* Top face */}
          <path
            d="M 28 74 L 74 58 L 166 101 C 158 108 150 116 144 124 L 28 74 Z"
            fill="url(#mt23-fig2-topA)"
            stroke="#1F242B"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          {/* Front-left vertical side face with lateral bulging near fracture */}
          <path
            d="M 28 74 L 144 124 C 148 134 156 154 150 175 L 136 180 L 28 131 Z"
            fill="url(#mt23-fig2-sideA)"
            stroke="#1F242B"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          {/* Pronounced bright curved shear lip on left half (plastic necking/tearing) */}
          <path
            d="M 144 124 C 154 114 166 102 174 108 C 181 114 176 128 166 135 C 156 142 146 136 144 124 Z"
            fill="#CBD5E1"
            stroke="#475569"
            strokeWidth="1.1"
          />
          {/* Rough fibrous torn ductile fracture core (left half) */}
          <path
            d="M 150 175 C 156 156 152 142 165 135 C 173 130 177 121 177 113 L 185 124 L 182 152 L 169 175 Z"
            fill="url(#mt23-fig2-fracA)"
            stroke="#1F242B"
            strokeWidth="1.2"
          />

          {/* Right half of Specimen A (angled up-right, heavily torn face) */}
          {/* Top face */}
          <path
            d="M 176 104 L 222 36 L 266 44 L 222 119 C 210 118 192 113 176 104 Z"
            fill="url(#mt23-fig2-topA)"
            stroke="#1F242B"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          {/* Outer right side face */}
          <path
            d="M 266 44 L 266 96 L 222 172 L 222 119 Z"
            fill="#373C44"
            stroke="#1F242B"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          {/* Heavily distorted, rough fibrous ductile fracture face on right half */}
          <path
            d="M 176 104 C 190 112 206 117 222 119 L 222 172 C 206 177 190 172 179 162 L 176 138 Z"
            fill="url(#mt23-fig2-fracA)"
            stroke="#1F242B"
            strokeWidth="1.3"
          />
          {/* Fibrous shear-tear ridges & ductile dimple strokes inside fracture A */}
          <path
            d="M 183 116 C 189 130 185 148 193 163 M 196 119 C 202 135 198 152 205 166 M 209 122 C 214 136 211 154 216 167"
            stroke="#272C33"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.72"
          />
          <path
            d="M 186 128 C 198 124 206 132 216 129 M 184 146 C 195 142 205 151 215 147"
            stroke="#CBD5E1"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.65"
          />
          {/* Curved lateral expansion lip at bottom of Specimen A */}
          <path
            d="M 149 175 C 161 182 173 176 181 164"
            stroke="#E2E8F0"
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          <text x="150" y="64" textAnchor="middle" fill="#140404" fontSize="18" fontWeight="700">
            A
          </text>
        </g>

        {/* ==================== SPECIMEN B (RIGHT · BRITTLE) ==================== */}
        <g>
          {/* Left half of Specimen B (cleanly fractured, razor-sharp 90 deg corners) */}
          {/* Top face */}
          <polygon
            points="296,52 340,36 420,111 372,126"
            fill="url(#mt23-fig2-topB)"
            stroke="#1F242B"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          {/* Outer left vertical face */}
          <polygon
            points="296,52 372,126 372,180 296,108"
            fill="#434952"
            stroke="#1F242B"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          {/* Flat planar cleavage fracture surface (left half) */}
          <polygon
            points="372,126 420,111 420,166 372,180"
            fill="url(#mt23-fig2-fracB)"
            stroke="#1F242B"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />

          {/* Right half of Specimen B (clean straight prism, sharp corners) */}
          {/* Top face */}
          <polygon
            points="423,111 488,43 534,54 470,129"
            fill="url(#mt23-fig2-topB)"
            stroke="#1F242B"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          {/* Outer right vertical face */}
          <polygon
            points="534,54 534,106 470,182 470,129"
            fill="#343940"
            stroke="#1F242B"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          {/* Flat planar cleavage fracture surface (right half) */}
          <polygon
            points="423,111 470,129 470,182 423,166"
            fill="url(#mt23-fig2-fracB)"
            stroke="#1F242B"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />

          {/* Bright crystalline/granular cleavage facet stipples on Specimen B */}
          <g fill="#F8FAFC" opacity="0.72">
            <rect x="380" y="132" width="4" height="3" />
            <rect x="394" y="125" width="3.5" height="3.5" />
            <rect x="406" y="136" width="4" height="3" />
            <rect x="386" y="148" width="3.5" height="3.5" />
            <rect x="401" y="154" width="4" height="3" />
            <rect x="379" y="164" width="4" height="3" />
            <rect x="431" y="124" width="4" height="3" />
            <rect x="444" y="132" width="3.5" height="3.5" />
            <rect x="456" y="142" width="4" height="3" />
            <rect x="436" y="148" width="3.5" height="3.5" />
            <rect x="450" y="159" width="4" height="3" />
            <rect x="433" y="162" width="3.5" height="3" />
          </g>
          <g fill="#475569" opacity="0.55">
            <circle cx="388" cy="138" r="1.4" />
            <circle cx="403" cy="129" r="1.4" />
            <circle cx="412" cy="147" r="1.5" />
            <circle cx="395" cy="161" r="1.4" />
            <circle cx="438" cy="136" r="1.4" />
            <circle cx="452" cy="135" r="1.5" />
            <circle cx="445" cy="152" r="1.4" />
            <circle cx="461" cy="164" r="1.5" />
          </g>
          {/* Crisp V-notch intersection line between the two flat brittle halves */}
          <line x1="421.5" y1="111" x2="421.5" y2="166" stroke="#1E293B" strokeWidth="1.8" />

          <text x="415" y="64" textAnchor="middle" fill="#140404" fontSize="18" fontWeight="700">
            B
          </text>
        </g>
      </svg>
    );
  }

  // ============================================================================
  // FIGURE 3: Cubic Unit Cell ABCDEFGH with Midpoints P, Q, R, S  [Q26–Q35]
  // ============================================================================
  if (id === 'mt23-fig3') {
    return (
      <svg
        viewBox="0 0 360 256"
        className={cls}
        fill="none"
        role="img"
        aria-label="Figure 3: Cubic unit cell ABCDEFGH with origin at H, x-axis along HA, y-axis along HC, z-axis along HE, and midpoints P on EF, Q on DG, R on CB, and S on HA"
      >
        {/* Coordinate axis direction accents from origin H */}
        <line x1="150" y1="166" x2="66" y2="235.5" stroke="#15B441" strokeWidth="1.3" strokeDasharray="3 3" />
        <polygon points="62,239 71,237 65,230" fill="#15B441" />
        <text x="54" y="246" fill="#15803D" fontSize="12" fontWeight="700" fontStyle="italic">x</text>

        <line x1="150" y1="166" x2="314" y2="166" stroke="#2563EB" strokeWidth="1.3" strokeDasharray="3 3" />
        <polygon points="320,166 312,162 312,170" fill="#2563EB" />
        <text x="326" y="170" fill="#1D4ED8" fontSize="12" fontWeight="700" fontStyle="italic">y</text>

        <line x1="150" y1="166" x2="150" y2="16" stroke="#7C3AED" strokeWidth="1.3" strokeDasharray="3 3" />
        <polygon points="150,11 146,19 154,19" fill="#7C3AED" />
        <text x="158" y="21" fill="#6D28D9" fontSize="12" fontWeight="700" fontStyle="italic">z</text>

        {/* Back edges (HE, HC, HA) */}
        <line x1="150" y1="46" x2="150" y2="166" stroke="#140404" strokeWidth="2.1" />
        <line x1="150" y1="166" x2="270" y2="166" stroke="#140404" strokeWidth="2.1" />
        <line x1="150" y1="166" x2="92" y2="214" stroke="#140404" strokeWidth="2.1" />

        {/* Outer/remaining cube edges */}
        <line x1="150" y1="46" x2="270" y2="46" stroke="#140404" strokeWidth="2.1" />
        <line x1="270" y1="46" x2="270" y2="166" stroke="#140404" strokeWidth="2.1" />
        <line x1="150" y1="46" x2="92" y2="94" stroke="#140404" strokeWidth="2.1" />
        <line x1="270" y1="46" x2="212" y2="94" stroke="#140404" strokeWidth="2.1" />
        <line x1="270" y1="166" x2="212" y2="214" stroke="#140404" strokeWidth="2.1" />

        {/* Front face ABGF */}
        <rect x="92" y="94" width="120" height="120" stroke="#140404" strokeWidth="2.2" fill="none" />

        {/* Origin marker H */}
        <circle cx="150" cy="166" r="3.6" fill="#140404" />

        {/* Midpoint markers P, Q, R, S */}
        <circle cx="121" cy="70" r="3.4" fill="#15B441" stroke="#FFFFFF" strokeWidth="1" />
        <circle cx="241" cy="70" r="3.4" fill="#15B441" stroke="#FFFFFF" strokeWidth="1" />
        <circle cx="241" cy="190" r="3.4" fill="#15B441" stroke="#FFFFFF" strokeWidth="1" />
        <circle cx="121" cy="190" r="3.4" fill="#15B441" stroke="#FFFFFF" strokeWidth="1" />

        {/* Vertex labels */}
        <g fontSize="14" fontWeight="700" fill="#140404">
          <text x="134" y="47">E</text>
          <text x="276" y="42">D</text>
          <text x="76" y="98">F</text>
          <text x="196" y="87">G</text>
          <text x="132" y="166">H</text>
          <text x="277" y="177">C</text>
          <text x="74" y="218">A</text>
          <text x="195" y="207">B</text>
        </g>

        {/* Midpoint labels P, Q, R, S */}
        <g fontSize="13.5" fontWeight="700" fill="#15803D">
          <text x="106" y="68">P</text>
          <text x="225" y="68">Q</text>
          <text x="252" y="201">R</text>
          <text x="130" y="202">S</text>
        </g>
      </svg>
    );
  }

  // ============================================================================
  // Q26 OPTION DIAGRAMS: Atomic Cross-Sections on Square Plane PQRS  [mt23-q26-opt1..5]
  // ============================================================================
  if (id === 'mt23-q26-opt1') {
    return (
      <svg viewBox="0 0 120 120" className={cls} fill="none" role="img" aria-label="Option (i): Square with one large centered circle">
        <rect x="10" y="10" width="100" height="100" fill="#FFFFFF" stroke="#140404" strokeWidth="2.2" />
        <circle cx="60" cy="60" r="43.3" fill="#EAFAEE" stroke="#140404" strokeWidth="2" />
      </svg>
    );
  }

  if (id === 'mt23-q26-opt2') {
    return (
      <svg viewBox="0 0 120 120" className={cls} fill="none" role="img" aria-label="Option (ii): Square with four tangent semicircles centered at the four edge midpoints">
        <defs>
          <clipPath id="mt23-q26-opt2-clip">
            <rect x="10" y="10" width="100" height="100" />
          </clipPath>
        </defs>
        <rect x="10" y="10" width="100" height="100" fill="#FFFFFF" />
        <g clipPath="url(#mt23-q26-opt2-clip)">
          <circle cx="60" cy="10" r="35.36" fill="#EAFAEE" stroke="#140404" strokeWidth="2" />
          <circle cx="60" cy="110" r="35.36" fill="#EAFAEE" stroke="#140404" strokeWidth="2" />
          <circle cx="10" cy="60" r="35.36" fill="#EAFAEE" stroke="#140404" strokeWidth="2" />
          <circle cx="110" cy="60" r="35.36" fill="#EAFAEE" stroke="#140404" strokeWidth="2" />
        </g>
        <rect x="10" y="10" width="100" height="100" stroke="#140404" strokeWidth="2.2" fill="none" />
      </svg>
    );
  }

  if (id === 'mt23-q26-opt3') {
    return (
      <svg viewBox="0 0 120 120" className={cls} fill="none" role="img" aria-label="Option (iii): Square with four quarter-circles at corners touching at edge midpoints">
        <defs>
          <clipPath id="mt23-q26-opt3-clip">
            <rect x="10" y="10" width="100" height="100" />
          </clipPath>
        </defs>
        <rect x="10" y="10" width="100" height="100" fill="#FFFFFF" />
        <g clipPath="url(#mt23-q26-opt3-clip)">
          <circle cx="10" cy="10" r="50" fill="#EAFAEE" stroke="#140404" strokeWidth="2" />
          <circle cx="110" cy="10" r="50" fill="#EAFAEE" stroke="#140404" strokeWidth="2" />
          <circle cx="10" cy="110" r="50" fill="#EAFAEE" stroke="#140404" strokeWidth="2" />
          <circle cx="110" cy="110" r="50" fill="#EAFAEE" stroke="#140404" strokeWidth="2" />
        </g>
        <rect x="10" y="10" width="100" height="100" stroke="#140404" strokeWidth="2.2" fill="none" />
      </svg>
    );
  }

  if (id === 'mt23-q26-opt4') {
    return (
      <svg viewBox="0 0 120 120" className={cls} fill="none" role="img" aria-label="Option (iv): Empty square with no intersected atomic cross-sections">
        <rect x="10" y="10" width="100" height="100" fill="#FFFFFF" stroke="#140404" strokeWidth="2.2" />
      </svg>
    );
  }

  if (id === 'mt23-q26-opt5') {
    return (
      <svg viewBox="0 0 120 120" className={cls} fill="none" role="img" aria-label="Option (v): Square with one center circle tangent to four corner quarter-circles">
        <defs>
          <clipPath id="mt23-q26-opt5-clip">
            <rect x="10" y="10" width="100" height="100" />
          </clipPath>
        </defs>
        <rect x="10" y="10" width="100" height="100" fill="#FFFFFF" />
        <g clipPath="url(#mt23-q26-opt5-clip)">
          <circle cx="60" cy="60" r="35.36" fill="#EAFAEE" stroke="#140404" strokeWidth="2" />
          <circle cx="10" cy="10" r="35.36" fill="#EAFAEE" stroke="#140404" strokeWidth="2" />
          <circle cx="110" cy="10" r="35.36" fill="#EAFAEE" stroke="#140404" strokeWidth="2" />
          <circle cx="10" cy="110" r="35.36" fill="#EAFAEE" stroke="#140404" strokeWidth="2" />
          <circle cx="110" cy="110" r="35.36" fill="#EAFAEE" stroke="#140404" strokeWidth="2" />
        </g>
        <rect x="10" y="10" width="100" height="100" stroke="#140404" strokeWidth="2.2" fill="none" />
      </svg>
    );
  }

  // ============================================================================
  // FIGURE 4: Graphene Honeycomb Sheet with Chiral Vectors A, B, C, D  [Q51–Q55]
  // Exact lattice vectors:
  //   A = (4,4) armchair horizontal along top row: (64, 44) -> (400, 44)
  //   B = (4,0) zigzag at +30 deg: (92, 189.5) -> (260, 92.5)
  //   C = (4,3) chiral: (106, 213.7) -> (400, 189.5)
  //   D = (5,0) zigzag vertical along right edge: (428, 286.5) -> (428, 44)
  // ============================================================================
  if (id === 'mt23-fig4') {
    const aStart: [number, number] = [X0_4, Y0_4];
    const aEnd: [number, number] = [X0_4 + 4 * 3 * B4, Y0_4];

    const bStart: [number, number] = [X0_4 + B4, Y0_4 + 3 * A4];
    const bEnd: [number, number] = [X0_4 + 2 * 3 * B4 + B4, Y0_4 + 1 * A4];

    const cStart: [number, number] = [X0_4 + 1.5 * B4, Y0_4 + 3.5 * A4];
    const cEnd: [number, number] = [X0_4 + 4 * 3 * B4, Y0_4 + 3 * A4];

    const dStart: [number, number] = [X0_4 + 4 * 3 * B4 + B4, Y0_4 + 5 * A4];
    const dEnd: [number, number] = [X0_4 + 4 * 3 * B4 + B4, Y0_4];

    // Shorten line endpoint slightly so arrowhead tip lands cleanly at the exact lattice vertex
    const pullBack = (p1: [number, number], p2: [number, number], dist = 8): [number, number] => {
      const dx = p2[0] - p1[0];
      const dy = p2[1] - p1[1];
      const len = Math.hypot(dx, dy);
      return [p2[0] - (dx / len) * dist, p2[1] - (dy / len) * dist];
    };

    const aTip = pullBack(aStart, aEnd, 9);
    const bTip = pullBack(bStart, bEnd, 9);
    const cTip = pullBack(cStart, cEnd, 9);
    const dTip = pullBack(dStart, dEnd, 9);

    return (
      <svg
        viewBox="0 0 492 318"
        className={cls}
        fill="none"
        role="img"
        aria-label="Figure 4: Graphene honeycomb lattice displaying four carbon nanotube chiral vector arrows A (4,4 armchair horizontal), B (4,0 zigzag at 30 degrees), C (4,3 chiral), and D (5,0 zigzag vertical)"
      >
        <defs>
          <marker
            id="mt23-fig4-arrow-a"
            viewBox="0 0 10 10"
            refX="1"
            refY="5"
            markerWidth="6.5"
            markerHeight="6.5"
            orient="auto"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#15803D" />
          </marker>
          <marker
            id="mt23-fig4-arrow-b"
            viewBox="0 0 10 10"
            refX="1"
            refY="5"
            markerWidth="6.5"
            markerHeight="6.5"
            orient="auto"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB" />
          </marker>
          <marker
            id="mt23-fig4-arrow-c"
            viewBox="0 0 10 10"
            refX="1"
            refY="5"
            markerWidth="6.5"
            markerHeight="6.5"
            orient="auto"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#B45309" />
          </marker>
          <marker
            id="mt23-fig4-arrow-d"
            viewBox="0 0 10 10"
            refX="1"
            refY="5"
            markerWidth="6.5"
            markerHeight="6.5"
            orient="auto"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#7C3AED" />
          </marker>
        </defs>

        {/* Outer card border */}
        <rect x="6" y="6" width="480" height="306" rx="10" fill="#FFFFFF" stroke="rgba(20,4,4,0.14)" strokeWidth="1.2" />

        {/* Graphene hexagonal lattice bonds */}
        <g stroke="#334155" strokeWidth="1.6" strokeLinejoin="round">
          {FIG4_HEXES.map((hex) => (
            <polygon key={hex.key} points={hex.points} fill="none" />
          ))}
          {FIG4_BRIDGES.map((br) => (
            <line key={br.key} x1={br.x1} y1={br.y} x2={br.x2} y2={br.y} />
          ))}
        </g>

        {/* Carbon atom lattice vertices */}
        <g fill="#1E293B">
          {FIG4_ATOMS.map(([key, [cx, cy]]) => (
            <circle key={key} cx={cx} cy={cy} r="2.7" />
          ))}
        </g>

        {/* Chiral Vector A: (4,4) horizontal armchair */}
        <line
          x1={aStart[0]}
          y1={aStart[1]}
          x2={aTip[0]}
          y2={aTip[1]}
          stroke="#15803D"
          strokeWidth="2.8"
          markerEnd="url(#mt23-fig4-arrow-a)"
        />
        <text x="232" y="33" textAnchor="middle" fill="#15803D" fontSize="15" fontWeight="700">
          A
        </text>

        {/* Chiral Vector B: (4,0) zigzag at 30 deg */}
        <line
          x1={bStart[0]}
          y1={bStart[1]}
          x2={bTip[0]}
          y2={bTip[1]}
          stroke="#2563EB"
          strokeWidth="2.8"
          markerEnd="url(#mt23-fig4-arrow-b)"
        />
        <rect x="160" y="121" width="18" height="18" rx="4" fill="#FFFFFF" fillOpacity="0.88" />
        <text x="169" y="135" textAnchor="middle" fill="#2563EB" fontSize="15" fontWeight="700">
          B
        </text>

        {/* Chiral Vector C: (4,3) chiral */}
        <line
          x1={cStart[0]}
          y1={cStart[1]}
          x2={cTip[0]}
          y2={cTip[1]}
          stroke="#B45309"
          strokeWidth="2.8"
          markerEnd="url(#mt23-fig4-arrow-c)"
        />
        <rect x="276" y="177" width="18" height="18" rx="4" fill="#FFFFFF" fillOpacity="0.88" />
        <text x="285" y="191" textAnchor="middle" fill="#B45309" fontSize="15" fontWeight="700">
          C
        </text>

        {/* Chiral Vector D: (5,0) vertical zigzag */}
        <line
          x1={dStart[0]}
          y1={dStart[1]}
          x2={dTip[0]}
          y2={dTip[1]}
          stroke="#7C3AED"
          strokeWidth="2.8"
          markerEnd="url(#mt23-fig4-arrow-d)"
        />
        <rect x="446" y="156" width="18" height="18" rx="4" fill="#FFFFFF" fillOpacity="0.92" />
        <text x="455" y="170" textAnchor="middle" fill="#7C3AED" fontSize="15" fontWeight="700">
          D
        </text>
      </svg>
    );
  }

  return null;
}
