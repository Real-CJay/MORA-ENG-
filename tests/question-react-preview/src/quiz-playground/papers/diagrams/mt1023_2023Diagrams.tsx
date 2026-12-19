import type { DiagramComponentProps } from '../../types';

function heightClass(size: DiagramComponentProps['size']) {
  if (size === 'large') return 'max-h-[74vh] w-auto max-w-full';
  if (size === 'compact') return 'max-h-[230px] w-auto max-w-full';
  if (size === 'option') return 'max-h-[112px] w-auto max-w-full';
  return 'max-h-[360px] w-auto max-w-full';
}

export function Mt1023_2023Diagram({ id, size = 'question' }: DiagramComponentProps) {
  const cls = `mx-auto ${heightClass(size)}`;

  // ============================================================================
  // FIGURE 1: Tensile Stress-Strain Diagram of a Metal Sample  [Q8–Q15]
  // ============================================================================
  if (id === 'mt22-fig1') {
    // Geometry (exact parallel slope = -2.0 in SVG coordinates):
    // O(78,256), A(138,136) -> linear elastic line OA
    // P(96,256), B(179.6,88.8) -> 0.2% offset line PB parallel to OA
    // G(138,256) -> vertical projection from A
    // C(276,56) -> Ultimate Tensile Strength (peak)
    // D(384,108) -> fracture point, E(384,256) -> vertical projection from D
    // F(310,256) -> elastic unloading line DF parallel to OA
    return (
      <svg
        viewBox="0 0 460 318"
        className={cls}
        fill="none"
        role="img"
        aria-label="Figure 1: Tensile stress-strain diagram of a metal sample showing linear elastic region OA, offset line PB parallel to OA, peak C, fracture point D, unloading line DF parallel to OA, and strain axis projections O, P, G, F, and E"
      >
        <rect x="6" y="6" width="448" height="306" rx="10" fill="#FFFFFF" stroke="rgba(20,4,4,0.14)" strokeWidth="1.2" />

        {/* Coordinate axes */}
        <line x1="78" y1="256" x2="78" y2="28" stroke="#140404" strokeWidth="2.1" />
        <polygon points="78,20 73,32 83,32" fill="#140404" />

        <line x1="78" y1="256" x2="424" y2="256" stroke="#140404" strokeWidth="2.1" />
        <polygon points="432,256 420,251 420,261" fill="#140404" />

        {/* Vertical dashed projections AG and DE */}
        <line x1="138" y1="136" x2="138" y2="256" stroke="#475569" strokeWidth="1.5" strokeDasharray="5 4" />
        <line x1="384" y1="108" x2="384" y2="256" stroke="#475569" strokeWidth="1.5" strokeDasharray="5 4" />

        {/* 0.2% offset line PB (parallel to OA) */}
        <line x1="96" y1="256" x2="179.6" y2="88.8" stroke="#140404" strokeWidth="1.7" />

        {/* Elastic unloading line DF (dashed, parallel to OA) */}
        <line x1="310" y1="256" x2="384" y2="108" stroke="#140404" strokeWidth="1.7" strokeDasharray="6 4" />

        {/* Stress-strain curve O -> A -> B -> C -> D */}
        <path
          d="M 78 256 L 138 136 C 162 88, 224 56, 276 56 C 324 56, 360 72, 384 108"
          stroke="#140404"
          strokeWidth="2.3"
          strokeLinecap="round"
        />

        {/* Parallel-line arrowheads on OA, PB, and FD */}
        <polygon points="111.1,189.7 110.2,203.8 100.4,198.9" fill="#140404" />
        <polygon points="153.5,141.0 152.6,155.1 142.8,150.2" fill="#140404" />
        <polygon points="350.1,175.7 349.2,189.8 339.4,184.9" fill="#140404" />

        {/* Key curve & axis markers A, B, C, D, F */}
        <circle cx="138" cy="136" r="4.2" fill="#140404" />
        <circle cx="179.6" cy="88.8" r="4.2" fill="#140404" />
        <circle cx="276" cy="56" r="4.2" fill="#140404" />
        <circle cx="384" cy="108" r="4.2" fill="#140404" />
        <circle cx="310" cy="256" r="4.2" fill="#140404" />

        {/* Point labels */}
        <g fontSize="14" fontWeight="700" fill="#140404">
          <text x="122" y="136">A</text>
          <text x="165" y="82">B</text>
          <text x="276" y="44" textAnchor="middle">C</text>
          <text x="394" y="106">D</text>

          <text x="64" y="272">O</text>
          <text x="96" y="275" textAnchor="middle">P</text>
          <text x="138" y="275" textAnchor="middle">G</text>
          <text x="322" y="246">F</text>
          <text x="384" y="275" textAnchor="middle">E</text>
        </g>

        {/* Axis titles & Figure caption */}
        <text
          x="52"
          y="148"
          textAnchor="middle"
          fill="#140404"
          fontSize="13"
          fontWeight="600"
          transform="rotate(-90 52 148)"
        >
          Engineering stress
        </text>
        <text x="242" y="280" textAnchor="middle" fill="#140404" fontSize="13" fontWeight="600">
          Engineering strain
        </text>
        <text x="242" y="301" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="700" letterSpacing="0.04em">
          FIGURE 1
        </text>
      </svg>
    );
  }

  // ============================================================================
  // FIGURE 2: Cubic Unit Cell ABCDEFGH with Midpoints P, Q, R, S  [Q26–Q35]
  // ============================================================================
  if (id === 'mt22-fig2') {
    // Vertices:
    // Back face:  E(150,46), D(270,46), C(270,166), H(150,166) [Origin]
    // Front face: F(92,94),  G(212,94), B(212,214), A(92,214)
    // Midpoints:  P(121,70) on EF, Q(241,70) on DG, R(241,190) on CB, S(121,190) on HA
    return (
      <svg
        viewBox="0 0 360 256"
        className={cls}
        fill="none"
        role="img"
        aria-label="Figure 2: Cubic unit cell ABCDEFGH with origin at H, x-axis along HA, y-axis along HC, z-axis along HE, and midpoints P on EF, Q on DG, R on CB, and S on HA"
      >
        {/* Subtle coordinate axis direction accents from origin H */}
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

        {/* Vertex labels matching Figure 2 verbatim */}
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
  // Q26–Q28 OPTION DIAGRAMS: Atomic Cross-Sections on Plane PQRS [mt22-plane-opt1..5]
  // ============================================================================
  if (id === 'mt22-plane-opt1') {
    // (i) Single large centered circle (r = 0.433a -> 43.3 px inside 100x100 square)
    return (
      <svg viewBox="0 0 120 120" className={cls} fill="none" role="img" aria-label="Option (i): Square with one large centered circle">
        <rect x="10" y="10" width="100" height="100" fill="#FFFFFF" stroke="#140404" strokeWidth="2.2" />
        <circle cx="60" cy="60" r="43.3" fill="#EAFAEE" stroke="#140404" strokeWidth="2" />
      </svg>
    );
  }

  if (id === 'mt22-plane-opt2') {
    // (ii) Four tangent semicircles centered at the 4 edge midpoints (r = sqrt(2)/4 * a = 35.36 px)
    return (
      <svg viewBox="0 0 120 120" className={cls} fill="none" role="img" aria-label="Option (ii): Square with four tangent semicircles centered at the four edge midpoints">
        <defs>
          <clipPath id="mt22-plane-opt2-clip">
            <rect x="10" y="10" width="100" height="100" />
          </clipPath>
        </defs>
        <rect x="10" y="10" width="100" height="100" fill="#FFFFFF" />
        <g clipPath="url(#mt22-plane-opt2-clip)">
          <circle cx="60" cy="10" r="35.36" fill="#EAFAEE" stroke="#140404" strokeWidth="2" />
          <circle cx="60" cy="110" r="35.36" fill="#EAFAEE" stroke="#140404" strokeWidth="2" />
          <circle cx="10" cy="60" r="35.36" fill="#EAFAEE" stroke="#140404" strokeWidth="2" />
          <circle cx="110" cy="60" r="35.36" fill="#EAFAEE" stroke="#140404" strokeWidth="2" />
        </g>
        <rect x="10" y="10" width="100" height="100" stroke="#140404" strokeWidth="2.2" fill="none" />
      </svg>
    );
  }

  if (id === 'mt22-plane-opt3') {
    // (iii) Four quarter-circles centered at corners touching at edge midpoints (r = 0.5a = 50 px)
    return (
      <svg viewBox="0 0 120 120" className={cls} fill="none" role="img" aria-label="Option (iii): Square with four quarter-circles at corners touching at edge midpoints">
        <defs>
          <clipPath id="mt22-plane-opt3-clip">
            <rect x="10" y="10" width="100" height="100" />
          </clipPath>
        </defs>
        <rect x="10" y="10" width="100" height="100" fill="#FFFFFF" />
        <g clipPath="url(#mt22-plane-opt3-clip)">
          <circle cx="10" cy="10" r="50" fill="#EAFAEE" stroke="#140404" strokeWidth="2" />
          <circle cx="110" cy="10" r="50" fill="#EAFAEE" stroke="#140404" strokeWidth="2" />
          <circle cx="10" cy="110" r="50" fill="#EAFAEE" stroke="#140404" strokeWidth="2" />
          <circle cx="110" cy="110" r="50" fill="#EAFAEE" stroke="#140404" strokeWidth="2" />
        </g>
        <rect x="10" y="10" width="100" height="100" stroke="#140404" strokeWidth="2.2" fill="none" />
      </svg>
    );
  }

  if (id === 'mt22-plane-opt4') {
    // (iv) Empty square — no atoms intersected on plane PQRS of Simple Cubic
    return (
      <svg viewBox="0 0 120 120" className={cls} fill="none" role="img" aria-label="Option (iv): Empty square with no intersected atomic cross-sections">
        <rect x="10" y="10" width="100" height="100" fill="#FFFFFF" stroke="#140404" strokeWidth="2.2" />
      </svg>
    );
  }

  if (id === 'mt22-plane-opt5') {
    // (v) Center circle touching four corner quarter-circles (FCC {100}, r = sqrt(2)/4 * a = 35.36 px)
    return (
      <svg viewBox="0 0 120 120" className={cls} fill="none" role="img" aria-label="Option (v): Square with one center circle tangent to four corner quarter-circles">
        <defs>
          <clipPath id="mt22-plane-opt5-clip">
            <rect x="10" y="10" width="100" height="100" />
          </clipPath>
        </defs>
        <rect x="10" y="10" width="100" height="100" fill="#FFFFFF" />
        <g clipPath="url(#mt22-plane-opt5-clip)">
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

  return null;
}
