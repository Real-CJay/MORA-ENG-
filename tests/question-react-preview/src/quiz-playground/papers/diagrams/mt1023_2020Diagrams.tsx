import type { DiagramComponentProps } from '../../types';

function heightClass(size: DiagramComponentProps['size']) {
  if (size === 'large') return 'max-h-[74vh] w-auto max-w-full';
  if (size === 'compact') return 'max-h-[230px] w-auto max-w-full';
  if (size === 'option') return 'max-h-[112px] w-auto max-w-full';
  return 'max-h-[360px] w-auto max-w-full';
}

// Flat-topped graphene honeycomb lattice generator for Figure 3 (Q60)
// 5 tall even columns (cols 0, 2, 4, 6, 8 -> 5 hexes each) and 4 odd columns (cols 1, 3, 5, 7 -> 4 hexes each)
const G_B = 26; // C-C bond length in SVG px
const G_H = G_B * Math.sqrt(3); // Full hexagon height (~45.033 px)
const G_COL_DX = 1.5 * G_B; // Column horizontal spacing (39 px)
const G_X0 = 96; // Center x of Column 0
const G_Y0 = 32; // Top flat edge y of Column 0, Row 0

interface HexCenter {
  cx: number;
  cy: number;
}

const FIG3_HEX_CENTERS: HexCenter[] = (() => {
  const list: HexCenter[] = [];
  for (let col = 0; col <= 8; col++) {
    const isEven = col % 2 === 0;
    const count = isEven ? 5 : 4;
    const cx = G_X0 + col * G_COL_DX;
    for (let row = 0; row < count; row++) {
      const cy = G_Y0 + (row + (isEven ? 0.5 : 1.0)) * G_H;
      list.push({ cx, cy });
    }
  }
  return list;
})();

const FIG3_GRAPHENE = (() => {
  const edgeMap = new Map<string, [number, number, number, number]>();
  const nodeMap = new Map<string, [number, number]>();

  const keyOf = (x: number, y: number) => `${Math.round(x * 10)}_${Math.round(y * 10)}`;

  for (const { cx, cy } of FIG3_HEX_CENTERS) {
    // 6 vertices of a flat-topped hexagon clockwise from top-left
    const verts: Array<[number, number]> = [
      [cx - G_B / 2, cy - G_H / 2],
      [cx + G_B / 2, cy - G_H / 2],
      [cx + G_B, cy],
      [cx + G_B / 2, cy + G_H / 2],
      [cx - G_B / 2, cy + G_H / 2],
      [cx - G_B, cy]
    ];

    for (let i = 0; i < 6; i++) {
      const [x1, y1] = verts[i];
      const [x2, y2] = verts[(i + 1) % 6];
      const k1 = keyOf(x1, y1);
      const k2 = keyOf(x2, y2);
      if (!nodeMap.has(k1)) nodeMap.set(k1, [x1, y1]);
      const ek = k1 < k2 ? `${k1}|${k2}` : `${k2}|${k1}`;
      if (!edgeMap.has(ek)) edgeMap.set(ek, [x1, y1, x2, y2]);
    }
  }

  return {
    edges: Array.from(edgeMap.values()),
    nodes: Array.from(nodeMap.values())
  };
})();

// Exact chiral vector endpoints on the flat-topped lattice (sublattice L: left vertex of horizontal bonds)
// Point A: left vertex of top edge of Col 1, Row 0 -> (col=1, y=0.5*G_H)
// Point B: left vertex of bottom edge of Col 1, Row 3 -> (col=1, y=4.5*G_H) => (4, 0)
// Point C: left vertex of bottom edge of Col 3, Row 3 -> (col=3, y=4.5*G_H) => (3, 2)
// Point D: left vertex of edge between Row 2 and Row 3 of Col 8 -> (col=8, y=3.0*G_H) => (6, 1)
function leftVertex(col: number, yHex: number): [number, number] {
  return [G_X0 + col * G_COL_DX - G_B / 2, G_Y0 + yHex * G_H];
}

export function Mt1023_2020Diagram({ id, size = 'question' }: DiagramComponentProps) {
  const cls = `mx-auto ${heightClass(size)}`;

  // ============================================================================
  // FIGURE 1: Stress vs. Strain Curves (Steels, Cast Iron, Plastic) [Q17–Q24]
  // ============================================================================
  if (id === 'mt19-fig1') {
    const fractureMark = (x: number, y: number) => (
      <g key={`fx-${x}-${y}`} stroke="#140404" strokeWidth="2.1" strokeLinecap="round">
        <line x1={x - 5} y1={y - 5} x2={x + 5} y2={y + 5} />
        <line x1={x + 5} y1={y - 5} x2={x - 5} y2={y + 5} />
      </g>
    );

    return (
      <svg
        viewBox="0 0 440 374"
        className={cls}
        fill="none"
        role="img"
        aria-label="Figure 1: Stress versus strain curves starting from the origin for High Carbon Steel, Medium Carbon Steel, Low Carbon Steel, Cast Iron, and Plastic. All three steels share the same steep initial linear elastic slope; High Carbon Steel is strongest and brittle; Medium Carbon Steel has the largest area under the curve; Low Carbon Steel has the greatest fracture strain; Cast Iron has an intermediate slope and fractures brittlely; Plastic has the lowest slope and a flat low-stress plateau."
      >
        <defs>
          <marker
            id="mt19-fig1-arrow"
            viewBox="0 0 10 10"
            refX="8.5"
            refY="5"
            markerWidth="6.5"
            markerHeight="6.5"
            orient="auto"
          >
            <path d="M 0 1.4 L 9 5 L 0 8.6 L 2.2 5 Z" fill="#140404" />
          </marker>
        </defs>

        {/* Outer card border */}
        <rect x="6" y="6" width="428" height="362" rx="10" fill="#FFFFFF" stroke="rgba(20,4,4,0.14)" strokeWidth="1.2" />

        {/* Subtle reference grid inside plot region */}
        <g stroke="rgba(20,4,4,0.06)" strokeWidth="1">
          <line x1="72" y1="86" x2="404" y2="86" />
          <line x1="72" y1="142" x2="404" y2="142" />
          <line x1="72" y1="198" x2="404" y2="198" />
          <line x1="72" y1="254" x2="404" y2="254" />
          <line x1="155" y1="40" x2="155" y2="306" />
          <line x1="238" y1="40" x2="238" y2="306" />
          <line x1="321" y1="40" x2="321" y2="306" />
        </g>

        {/* Axes (Origin at (72, 306)) */}
        <line x1="72" y1="306" x2="72" y2="46" stroke="#140404" strokeWidth="2.1" strokeLinecap="round" />
        <line x1="72" y1="306" x2="406" y2="306" stroke="#140404" strokeWidth="2.1" strokeLinecap="round" />

        {/* High Carbon Steel: shares common steep steel elastic line (72,306)->(118,107), bends to brittle fracture at (164, 46) */}
        <path
          d="M 72 306 L 118 107 C 127 72 141 50 164 46"
          stroke="#140404"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {fractureMark(164, 46)}

        {/* Medium Carbon Steel: branches off the EXACT same steel elastic line at (102,176), mild yield plateau, high UTS arch, fracture at (334, 108) */}
        <path
          d="M 72 306 L 102 176 C 107 180 116 173 128 167 C 142 161 154 168 166 160 C 194 134 232 90 272 86 C 302 84 322 94 334 108"
          stroke="#140404"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {fractureMark(334, 108)}

        {/* Low Carbon Steel: branches off the EXACT same steel elastic line at (94,211), upper/lower yield dip, smooth strain hardening & necking to farthest-right fracture at (362, 152) */}
        <path
          d="M 72 306 L 94 211 C 102 208 110 206 122 213 C 134 220 148 218 168 202 C 204 172 246 128 286 124 C 318 122 344 134 362 152"
          stroke="#140404"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {fractureMark(362, 152)}

        {/* Cast Iron: clearly shallower slope than the 3 steels, steeper than Plastic, fractures brittlely at (244, 210) */}
        <path
          d="M 72 306 C 98 274 128 238 164 221 C 192 208 220 207 244 210"
          stroke="#140404"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {fractureMark(244, 210)}

        {/* Plastic: shallowest initial slope (most flexible), curves early into long flat low-stress plateau to (330, 260) */}
        <path
          d="M 72 306 C 96 286 116 266 142 261 C 154 259 166 260 330 260"
          stroke="#140404"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {fractureMark(330, 260)}

        {/* Curve labels matching printed positions */}
        <g fontSize="12.5" fontWeight="700" fill="#140404">
          <text x="174" y="34">High Carbon</text>
          <text x="196" y="50">Steel</text>

          <text x="192" y="122" textAnchor="middle" transform="rotate(-31 192 122)">
            Medium Carbon Steel
          </text>

          <text x="200" y="162" textAnchor="middle" transform="rotate(-31 200 162)">
            Low Carbon Steel
          </text>

          <text x="256" y="214">Cast Iron</text>
          <text x="236" y="250" textAnchor="middle">Plastic</text>
        </g>

        {/* Y-axis label "Stress" + upward arrow */}
        <text
          x="44"
          y="224"
          textAnchor="middle"
          fill="#140404"
          fontSize="13.5"
          fontWeight="700"
          transform="rotate(-90 44 224)"
        >
          Stress
        </text>
        <line x1="40" y1="184" x2="40" y2="142" stroke="#140404" strokeWidth="1.6" markerEnd="url(#mt19-fig1-arrow)" />

        {/* X-axis label "Strain" + rightward arrow */}
        <text x="282" y="328" textAnchor="middle" fill="#140404" fontSize="13.5" fontWeight="700">
          Strain
        </text>
        <line x1="316" y1="324" x2="362" y2="324" stroke="#140404" strokeWidth="1.6" markerEnd="url(#mt19-fig1-arrow)" />

        {/* Caption */}
        <text x="220" y="356" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#140404">
          Figure 1
        </text>
      </svg>
    );
  }

  // ============================================================================
  // FIGURE 2: Cubic Unit Cell OABCDEFG with X, Y, Z Axes [Q46–Q52]
  // ============================================================================
  if (id === 'mt19-fig2') {
    // Back face (x = 0):  E(146, 62), D(256, 62), C(256, 172), O(146, 172) [Origin]
    // Front face (x = 1): F(94, 110), G(204, 110), B(204, 220), A(94, 220)
    return (
      <svg
        viewBox="0 0 364 282"
        className={cls}
        fill="none"
        role="img"
        aria-label="Figure 2: Cubic unit cell OABCDEFG with origin at O, X-axis along OA, Y-axis along OC, and Z-axis along OE; back face vertices are O, C, D, E and front face vertices are A, B, G, F."
      >
        <defs>
          <marker
            id="mt19-fig2-arrow"
            viewBox="0 0 10 10"
            refX="8.6"
            refY="5"
            markerWidth="6.5"
            markerHeight="6.5"
            orient="auto"
          >
            <path d="M 0 1.4 L 9 5 L 0 8.6 L 2.2 5 Z" fill="#140404" />
          </marker>
        </defs>

        <rect x="6" y="6" width="352" height="270" rx="10" fill="#FFFFFF" stroke="rgba(20,4,4,0.14)" strokeWidth="1.2" />

        {/* Coordinate axes extending beyond cube edges from origin O(146, 172) */}
        <line x1="146" y1="62" x2="146" y2="20" stroke="#140404" strokeWidth="2.1" markerEnd="url(#mt19-fig2-arrow)" />
        <line x1="256" y1="172" x2="328" y2="172" stroke="#140404" strokeWidth="2.1" markerEnd="url(#mt19-fig2-arrow)" />
        <line x1="94" y1="220" x2="48" y2="262.5" stroke="#140404" strokeWidth="2.1" markerEnd="url(#mt19-fig2-arrow)" />

        {/* Cube edges from Origin O (OE, OC, OA) */}
        <line x1="146" y1="62" x2="146" y2="172" stroke="#140404" strokeWidth="2.2" />
        <line x1="146" y1="172" x2="256" y2="172" stroke="#140404" strokeWidth="2.2" />
        <line x1="146" y1="172" x2="94" y2="220" stroke="#140404" strokeWidth="2.2" />

        {/* Back & connecting edges */}
        <line x1="146" y1="62" x2="256" y2="62" stroke="#140404" strokeWidth="2.2" />
        <line x1="256" y1="62" x2="256" y2="172" stroke="#140404" strokeWidth="2.2" />
        <line x1="146" y1="62" x2="94" y2="110" stroke="#140404" strokeWidth="2.2" />
        <line x1="256" y1="62" x2="204" y2="110" stroke="#140404" strokeWidth="2.2" />
        <line x1="256" y1="172" x2="204" y2="220" stroke="#140404" strokeWidth="2.2" />

        {/* Front face ABGF */}
        <rect x="94" y="110" width="110" height="110" stroke="#140404" strokeWidth="2.3" fill="none" />

        {/* Origin & vertex dots */}
        <circle cx="146" cy="172" r="3.4" fill="#140404" />
        {[
          [146, 62],
          [256, 62],
          [256, 172],
          [94, 110],
          [204, 110],
          [204, 220],
          [94, 220]
        ].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="2.5" fill="#140404" />
        ))}

        {/* Axis labels */}
        <g fontSize="14.5" fontWeight="700" fill="#140404">
          <text x="156" y="29">Z</text>
          <text x="335" y="177">Y</text>
          <text x="31" y="266">X</text>
        </g>

        {/* Vertex labels matching Figure 2 verbatim */}
        <g fontSize="14" fontWeight="700" fill="#140404">
          <text x="130" y="64">E</text>
          <text x="262" y="59">D</text>
          <text x="78" y="114">F</text>
          <text x="192" y="103">G</text>
          <text x="128" y="172">O</text>
          <text x="261" y="188">C</text>
          <text x="77" y="222">A</text>
          <text x="188" y="213">B</text>
        </g>

        {/* Caption */}
        <text x="150" y="246" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#140404">
          Figure 2
        </text>
      </svg>
    );
  }

  // ============================================================================
  // FIGURE 3: Graphene Honeycomb Sheet with Chiral Vectors AB, AC, AD [Q60]
  // ============================================================================
  if (id === 'mt19-fig3') {
    const [ax, ay] = leftVertex(1, 0.5);
    const [bx, by] = leftVertex(1, 4.5);
    const [cx, cy] = leftVertex(3, 4.5);
    const [dx, dy] = leftVertex(8, 3.0);

    return (
      <svg
        viewBox="0 0 504 304"
        className={cls}
        fill="none"
        role="img"
        aria-label="Figure 3: Flat-topped graphene honeycomb lattice showing three chiral vectors originating from vertex A: vector AB pointing straight down 4 lattice steps corresponding to (4,0), vector AC pointing down-right corresponding to (3,2), and vector AD pointing across to the rightmost column corresponding to (6,1)."
      >
        <defs>
          <marker
            id="mt19-fig3-arrow"
            viewBox="0 0 10 10"
            refX="8.8"
            refY="5"
            markerWidth="6.8"
            markerHeight="6.8"
            orient="auto"
          >
            <path d="M 0 1.2 L 9.2 5 L 0 8.8 L 2.2 5 Z" fill="#140404" />
          </marker>
        </defs>

        <rect x="6" y="6" width="492" height="292" rx="10" fill="#FFFFFF" stroke="rgba(20,4,4,0.14)" strokeWidth="1.2" />

        {/* Honeycomb bond network */}
        <g stroke="#140404" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          {FIG3_GRAPHENE.edges.map(([x1, y1, x2, y2], idx) => (
            <line key={idx} x1={x1.toFixed(2)} y1={y1.toFixed(2)} x2={x2.toFixed(2)} y2={y2.toFixed(2)} />
          ))}
        </g>

        {/* Carbon atom vertices */}
        <g fill="#140404">
          {FIG3_GRAPHENE.nodes.map(([nx, ny], idx) => (
            <circle key={idx} cx={nx.toFixed(2)} cy={ny.toFixed(2)} r="3.1" />
          ))}
        </g>

        {/* Chiral Vector AB = (4, 0) */}
        <line
          x1={ax.toFixed(2)}
          y1={ay.toFixed(2)}
          x2={bx.toFixed(2)}
          y2={(by - 2).toFixed(2)}
          stroke="#15803D"
          strokeWidth="2.3"
          markerEnd="url(#mt19-fig3-arrow)"
        />

        {/* Chiral Vector AC = (3, 2) */}
        <line
          x1={ax.toFixed(2)}
          y1={ay.toFixed(2)}
          x2={(cx - 1).toFixed(2)}
          y2={(cy - 2).toFixed(2)}
          stroke="#15803D"
          strokeWidth="2.3"
          markerEnd="url(#mt19-fig3-arrow)"
        />

        {/* Chiral Vector AD = (6, 1) */}
        <line
          x1={ax.toFixed(2)}
          y1={ay.toFixed(2)}
          x2={(dx - 2).toFixed(2)}
          y2={(dy - 1).toFixed(2)}
          stroke="#15803D"
          strokeWidth="2.3"
          markerEnd="url(#mt19-fig3-arrow)"
        />

        {/* Highlighted origin & endpoint dots */}
        <circle cx={ax.toFixed(2)} cy={ay.toFixed(2)} r="4.2" fill="#15803D" stroke="#FFFFFF" strokeWidth="1.1" />
        <circle cx={bx.toFixed(2)} cy={by.toFixed(2)} r="3.6" fill="#140404" />
        <circle cx={cx.toFixed(2)} cy={cy.toFixed(2)} r="3.6" fill="#140404" />
        <circle cx={dx.toFixed(2)} cy={dy.toFixed(2)} r="3.6" fill="#140404" />

        {/* Point labels A, B, C, D matching printed positions */}
        <g fontSize="14.5" fontWeight="700" fill="#140404">
          <rect x={(ax - 23).toFixed(1)} y={(ay - 11).toFixed(1)} width="16" height="17" rx="3" fill="#FFFFFF" fillOpacity="0.92" />
          <text x={(ax - 15).toFixed(1)} y={(ay + 3).toFixed(1)} textAnchor="middle">A</text>

          <rect x={(bx + 3).toFixed(1)} y={(by + 6).toFixed(1)} width="16" height="17" rx="3" fill="#FFFFFF" fillOpacity="0.92" />
          <text x={(bx + 11).toFixed(1)} y={(by + 20).toFixed(1)} textAnchor="middle">B</text>

          <rect x={(cx + 4).toFixed(1)} y={(cy + 6).toFixed(1)} width="16" height="17" rx="3" fill="#FFFFFF" fillOpacity="0.92" />
          <text x={(cx + 12).toFixed(1)} y={(cy + 20).toFixed(1)} textAnchor="middle">C</text>

          <rect x={(dx + 5).toFixed(1)} y={(dy + 5).toFixed(1)} width="16" height="17" rx="3" fill="#FFFFFF" fillOpacity="0.92" />
          <text x={(dx + 13).toFixed(1)} y={(dy + 19).toFixed(1)} textAnchor="middle">D</text>
        </g>

        {/* Caption */}
        <text x="252" y="286" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#140404">
          Figure 3
        </text>
      </svg>
    );
  }

  return null;
}
