import type { DiagramComponentProps } from '../../types';

function heightClass(size: DiagramComponentProps['size']) {
  if (size === 'large') return 'max-h-[74vh] w-auto max-w-full';
  if (size === 'compact') return 'max-h-[230px] w-auto max-w-full';
  if (size === 'option') return 'max-h-[112px] w-auto max-w-full';
  return 'max-h-[340px] w-auto max-w-full';
}

export function Mt1023_2018Diagram({ id, size = 'question' }: DiagramComponentProps) {
  const cls = `mx-auto ${heightClass(size)}`;

  // ============================================================================
  // FIGURE 1: Impressed Current Cathodic Protection (ICCP) Schematic  [Q33]
  // ============================================================================
  if (id === 'mt17-fig1') {
    return (
      <svg
        viewBox="0 0 420 260"
        className={cls}
        fill="none"
        role="img"
        aria-label="Figure 1: Impressed current cathodic protection (ICCP) circuit showing an ICCP rectifier connected to a protected structure (cathode) on the left and an anode on the right, both immersed in water or soil"
      >
        <rect x="6" y="6" width="408" height="248" rx="10" fill="#FFFFFF" stroke="rgba(20,4,4,0.14)" strokeWidth="1.2" />

        {/* Electrolyte / soil-water medium */}
        <rect x="44" y="102" width="332" height="122" rx="6" fill="#E2E8F0" stroke="#334155" strokeWidth="1.6" />
        <text x="210" y="160" textAnchor="middle" fill="#1E293B" fontSize="13" fontWeight="600" fontFamily="system-ui, sans-serif">
          Water
        </text>
        <text x="210" y="178" textAnchor="middle" fill="#1E293B" fontSize="13" fontWeight="600" fontFamily="system-ui, sans-serif">
          or soil
        </text>

        {/* External circuit wires */}
        <polyline points="116,134 116,58 190,58" stroke="#140404" strokeWidth="2.2" fill="none" />
        <polyline points="230,58 314,58 314,132" stroke="#140404" strokeWidth="2.2" fill="none" />

        {/* ICCP Rectifier (DC power source symbol) */}
        <circle cx="210" cy="58" r="20" fill="#FFFFFF" stroke="#140404" strokeWidth="2" />
        {/* Negative (short thick) plate on left, Positive (long thin) plate on right */}
        <line x1="204" y1="50" x2="204" y2="66" stroke="#140404" strokeWidth="3.2" />
        <line x1="215" y1="45" x2="215" y2="71" stroke="#140404" strokeWidth="1.8" />
        <text x="192" y="45" textAnchor="middle" fill="#140404" fontSize="13" fontWeight="700" fontFamily="system-ui, sans-serif">
          −
        </text>
        <text x="228" y="45" textAnchor="middle" fill="#140404" fontSize="13" fontWeight="700" fontFamily="system-ui, sans-serif">
          +
        </text>
        <text x="210" y="28" textAnchor="middle" fill="#140404" fontSize="13" fontWeight="700" fontFamily="system-ui, sans-serif">
          ICCP Rectifier
        </text>

        {/* Protected Structure (cathode) on the left */}
        <rect x="86" y="134" width="60" height="66" rx="4" fill="#64748B" stroke="#0F172A" strokeWidth="1.8" />
        <text x="116" y="164" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700" fontFamily="system-ui, sans-serif">
          Structure
        </text>
        <text x="116" y="180" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600" fontFamily="system-ui, sans-serif">
          (cathode)
        </text>

        {/* Anode on the right */}
        <rect x="304" y="132" width="20" height="70" rx="3" fill="#334155" stroke="#0F172A" strokeWidth="1.8" />
        <text x="344" y="172" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="700" fontFamily="system-ui, sans-serif">
          anode
        </text>

        {/* Figure caption */}
        <text x="210" y="244" textAnchor="middle" fill="#140404" fontSize="13" fontWeight="700" fontFamily="system-ui, sans-serif">
          Figure 1
        </text>
      </svg>
    );
  }

  // ============================================================================
  // FIGURE 2: Body-Centered Cubic (BCC) Unit Cell  [Q38–Q41]
  // ============================================================================
  if (id === 'mt17-fig2') {
    // Back face: (154,54), (274,54), (274,174), (154,174)
    // Front face: (106,96), (226,96), (226,216), (106,216)
    // Center: (190, 135)
    return (
      <svg
        viewBox="0 0 420 272"
        className={cls}
        fill="none"
        role="img"
        aria-label="Figure 2: Body-centered cubic (BCC) unit cell showing eight corner atoms and one central atom in the middle"
      >
        <defs>
          <marker id="mt17-fig2-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#140404" />
          </marker>
        </defs>

        <rect x="6" y="6" width="408" height="260" rx="10" fill="#FFFFFF" stroke="rgba(20,4,4,0.14)" strokeWidth="1.2" />

        {/* Back face & hidden edges */}
        <line x1="154" y1="54" x2="274" y2="54" stroke="#140404" strokeWidth="1.6" />
        <line x1="274" y1="54" x2="274" y2="174" stroke="#140404" strokeWidth="1.6" />
        <line x1="154" y1="54" x2="154" y2="174" stroke="#475569" strokeWidth="1.3" strokeDasharray="4 4" />
        <line x1="154" y1="174" x2="274" y2="174" stroke="#475569" strokeWidth="1.3" strokeDasharray="4 4" />
        <line x1="154" y1="174" x2="106" y2="216" stroke="#475569" strokeWidth="1.3" strokeDasharray="4 4" />

        {/* Visible connecting edges */}
        <line x1="154" y1="54" x2="106" y2="96" stroke="#140404" strokeWidth="1.6" />
        <line x1="274" y1="54" x2="226" y2="96" stroke="#140404" strokeWidth="1.6" />
        <line x1="274" y1="174" x2="226" y2="216" stroke="#140404" strokeWidth="1.6" />

        {/* Front face */}
        <rect x="106" y="96" width="120" height="120" stroke="#140404" strokeWidth="1.8" fill="none" />

        {/* Corner atoms */}
        {[
          [154, 54],
          [274, 54],
          [274, 174],
          [154, 174],
          [106, 96],
          [226, 96],
          [226, 216],
          [106, 216]
        ].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="6.5" fill="#140404" />
        ))}

        {/* Center atom */}
        <circle cx="190" cy="135" r="7.5" fill="#B91C1C" stroke="#FFFFFF" strokeWidth="1.5" />

        {/* Callout: atom in the middle */}
        <line x1="94" y1="42" x2="182" y2="128" stroke="#140404" strokeWidth="1.3" markerEnd="url(#mt17-fig2-arrow)" />
        <text x="26" y="36" fill="#140404" fontSize="12" fontWeight="600" fontFamily="system-ui, sans-serif">
          atom in the middle
        </text>

        {/* Callout: atoms at the corner */}
        <line x1="268" y1="234" x2="232" y2="219" stroke="#140404" strokeWidth="1.3" markerEnd="url(#mt17-fig2-arrow)" />
        <text x="272" y="238" fill="#140404" fontSize="12" fontWeight="600" fontFamily="system-ui, sans-serif">
          atoms at the corner
        </text>

        <text x="210" y="256" textAnchor="middle" fill="#140404" fontSize="13" fontWeight="700" fontFamily="system-ui, sans-serif">
          Figure 2
        </text>
      </svg>
    );
  }

  // ============================================================================
  // FIGURE 3: Cubic Unit Cell with Five Edge Points (i)–(v) at a/4  [Q43–Q46]
  // ============================================================================
  if (id === 'mt17-fig3') {
    // Origin O = (176, 200)
    // X-axis unit vector: (-56, 48) -> A = (120, 248)
    // Y-axis unit vector: (116, 0)  -> C = (292, 200)
    // Z-axis unit vector: (0, -116) -> E = (176, 84)
    // Vertices:
    // O=(176,200), A=(120,248), B=(236,248), C=(292,200)
    // E=(176,84),  F=(120,132), G=(236,132), D=(292,84)
    // Points at a/4 from nearest corner:
    // (i)   = (1, 0, 3/4)   -> (120, 161)
    // (ii)  = (3/4, 0, 1)   -> (134, 120)
    // (iii) = (0, 3/4, 1)   -> (263, 84)
    // (iv)  = (3/4, 1, 1)   -> (250, 120)
    // (v)   = (1, 1, 3/4)   -> (236, 161)
    return (
      <svg
        viewBox="0 0 420 318"
        className={cls}
        fill="none"
        role="img"
        aria-label="Figure 3: Cubic unit cell with X, Y, and Z axes from the origin and five labeled points (i) through (v) located on cube edges at a distance of a/4 from the nearest corner"
      >
        <defs>
          <marker id="mt17-fig3-axis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#140404" />
          </marker>
        </defs>

        <rect x="6" y="6" width="408" height="306" rx="10" fill="#FFFFFF" stroke="rgba(20,4,4,0.14)" strokeWidth="1.2" />

        {/* Coordinate axes extending beyond cube */}
        <line x1="176" y1="200" x2="80" y2="282" stroke="#140404" strokeWidth="1.8" markerEnd="url(#mt17-fig3-axis)" />
        <line x1="176" y1="200" x2="366" y2="200" stroke="#140404" strokeWidth="1.8" markerEnd="url(#mt17-fig3-axis)" />
        <line x1="176" y1="200" x2="176" y2="30" stroke="#140404" strokeWidth="1.8" markerEnd="url(#mt17-fig3-axis)" />

        <text x="68" y="294" fill="#140404" fontSize="14" fontWeight="700" fontFamily="system-ui, sans-serif">
          X
        </text>
        <text x="374" y="205" fill="#140404" fontSize="14" fontWeight="700" fontFamily="system-ui, sans-serif">
          Y
        </text>
        <text x="184" y="34" fill="#140404" fontSize="14" fontWeight="700" fontFamily="system-ui, sans-serif">
          Z
        </text>

        {/* Cube edges */}
        {/* Back/top/right edges */}
        <line x1="176" y1="84" x2="292" y2="84" stroke="#140404" strokeWidth="1.7" />
        <line x1="292" y1="84" x2="292" y2="200" stroke="#140404" strokeWidth="1.7" />
        <line x1="176" y1="84" x2="120" y2="132" stroke="#140404" strokeWidth="1.7" />
        <line x1="292" y1="84" x2="236" y2="132" stroke="#140404" strokeWidth="1.7" />
        <line x1="292" y1="200" x2="236" y2="248" stroke="#140404" strokeWidth="1.7" />

        {/* Front face */}
        <rect x="120" y="132" width="116" height="116" stroke="#140404" strokeWidth="1.8" fill="none" />

        {/* Five points (i)-(v) */}
        <circle cx="120" cy="161" r="5" fill="#B91C1C" />
        <text x="131" y="166" fill="#140404" fontSize="13" fontWeight="700" fontFamily="system-ui, sans-serif">
          (i)
        </text>
        <text x="86" y="152" fill="#475569" fontSize="11.5" fontWeight="600" fontFamily="system-ui, sans-serif">
          a/4
        </text>

        <circle cx="134" cy="120" r="5" fill="#B91C1C" />
        <text x="144" y="124" fill="#140404" fontSize="13" fontWeight="700" fontFamily="system-ui, sans-serif">
          (ii)
        </text>
        <text x="100" y="114" fill="#475569" fontSize="11.5" fontWeight="600" fontFamily="system-ui, sans-serif">
          a/4
        </text>

        <circle cx="263" cy="84" r="5" fill="#B91C1C" />
        <text x="255" y="72" textAnchor="middle" fill="#140404" fontSize="13" fontWeight="700" fontFamily="system-ui, sans-serif">
          (iii)
        </text>
        <text x="278" y="72" fill="#475569" fontSize="11.5" fontWeight="600" fontFamily="system-ui, sans-serif">
          a/4
        </text>

        <circle cx="250" cy="120" r="5" fill="#B91C1C" />
        <text x="234" y="114" textAnchor="end" fill="#140404" fontSize="13" fontWeight="700" fontFamily="system-ui, sans-serif">
          (iv)
        </text>

        <circle cx="236" cy="161" r="5" fill="#B91C1C" />
        <text x="224" y="166" textAnchor="end" fill="#140404" fontSize="13" fontWeight="700" fontFamily="system-ui, sans-serif">
          (v)
        </text>
        <text x="246" y="152" fill="#475569" fontSize="11.5" fontWeight="600" fontFamily="system-ui, sans-serif">
          a/4
        </text>

        <text x="210" y="298" textAnchor="middle" fill="#140404" fontSize="13" fontWeight="700" fontFamily="system-ui, sans-serif">
          Figure 3
        </text>
      </svg>
    );
  }

  // ============================================================================
  // FIGURE 4: Labeled Cubic Unit Cell O–A–B–C–D–E–F–G  [Q47–Q51]
  // ============================================================================
  if (id === 'mt17-fig4') {
    return (
      <svg
        viewBox="0 0 420 318"
        className={cls}
        fill="none"
        role="img"
        aria-label="Figure 4: Cubic unit cell with origin O and vertices A, B, C, D, E, F, G defined along the X, Y, and Z axes"
      >
        <defs>
          <marker id="mt17-fig4-axis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#140404" />
          </marker>
        </defs>

        <rect x="6" y="6" width="408" height="306" rx="10" fill="#FFFFFF" stroke="rgba(20,4,4,0.14)" strokeWidth="1.2" />

        {/* Coordinate axes extending beyond cube */}
        <line x1="176" y1="200" x2="80" y2="282" stroke="#140404" strokeWidth="1.8" markerEnd="url(#mt17-fig4-axis)" />
        <line x1="176" y1="200" x2="366" y2="200" stroke="#140404" strokeWidth="1.8" markerEnd="url(#mt17-fig4-axis)" />
        <line x1="176" y1="200" x2="176" y2="30" stroke="#140404" strokeWidth="1.8" markerEnd="url(#mt17-fig4-axis)" />

        <text x="68" y="294" fill="#140404" fontSize="14" fontWeight="700" fontFamily="system-ui, sans-serif">
          X
        </text>
        <text x="374" y="205" fill="#140404" fontSize="14" fontWeight="700" fontFamily="system-ui, sans-serif">
          Y
        </text>
        <text x="184" y="34" fill="#140404" fontSize="14" fontWeight="700" fontFamily="system-ui, sans-serif">
          Z
        </text>

        {/* Cube edges */}
        <line x1="176" y1="84" x2="292" y2="84" stroke="#140404" strokeWidth="1.7" />
        <line x1="292" y1="84" x2="292" y2="200" stroke="#140404" strokeWidth="1.7" />
        <line x1="176" y1="84" x2="120" y2="132" stroke="#140404" strokeWidth="1.7" />
        <line x1="292" y1="84" x2="236" y2="132" stroke="#140404" strokeWidth="1.7" />
        <line x1="292" y1="200" x2="236" y2="248" stroke="#140404" strokeWidth="1.7" />
        <rect x="120" y="132" width="116" height="116" stroke="#140404" strokeWidth="1.8" fill="none" />

        {/* Vertex labels */}
        <text x="160" y="194" fill="#140404" fontSize="14" fontWeight="700" fontFamily="system-ui, sans-serif">
          O
        </text>
        <text x="102" y="246" fill="#140404" fontSize="14" fontWeight="700" fontFamily="system-ui, sans-serif">
          A
        </text>
        <text x="242" y="264" fill="#140404" fontSize="14" fontWeight="700" fontFamily="system-ui, sans-serif">
          B
        </text>
        <text x="298" y="192" fill="#140404" fontSize="14" fontWeight="700" fontFamily="system-ui, sans-serif">
          C
        </text>
        <text x="298" y="80" fill="#140404" fontSize="14" fontWeight="700" fontFamily="system-ui, sans-serif">
          D
        </text>
        <text x="158" y="80" fill="#140404" fontSize="14" fontWeight="700" fontFamily="system-ui, sans-serif">
          E
        </text>
        <text x="104" y="136" fill="#140404" fontSize="14" fontWeight="700" fontFamily="system-ui, sans-serif">
          F
        </text>
        <text x="244" y="140" fill="#140404" fontSize="14" fontWeight="700" fontFamily="system-ui, sans-serif">
          G
        </text>

        <text x="210" y="298" textAnchor="middle" fill="#140404" fontSize="13" fontWeight="700" fontFamily="system-ui, sans-serif">
          Figure 4
        </text>
      </svg>
    );
  }

  return null;
}
