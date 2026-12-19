import type { DiagramComponentProps } from '../../types';

function heightClass(size: DiagramComponentProps['size']) {
  if (size === 'large') return 'max-h-[74vh] w-auto max-w-full';
  if (size === 'compact') return 'max-h-[230px] w-auto max-w-full';
  if (size === 'option') return 'max-h-[112px] w-auto max-w-full';
  return 'max-h-[360px] w-auto max-w-full';
}

// Honeycomb geometry helpers for Figure 3 (vertical bonds of length b, lattice constant a = sqrt(3)*b)
const HEX_A = 28;
const HEX_B = HEX_A / Math.sqrt(3); // ~16.1658
const HEX_DX = HEX_A / 2; // 14
const HEX_DY = 1.5 * HEX_B; // ~24.2487
const HEX_X0 = 74;
const HEX_Y0 = 324;

function hexU(u: number, v: number): [number, number] {
  return [HEX_X0 + u * HEX_A + v * HEX_DX, HEX_Y0 - v * HEX_DY];
}

function hexD(u: number, v: number): [number, number] {
  const [ux, uy] = hexU(u, v);
  return [ux + HEX_DX, uy + HEX_B / 2];
}

// Precompute graphene lattice bond segments covering viewBox clip region x in [32, 508], y in [18, 344]
const GRAPHENE_BONDS: Array<[number, number, number, number]> = (() => {
  const segs: Array<[number, number, number, number]> = [];
  for (let v = -1; v <= 14; v++) {
    for (let u = -9; u <= 18; u++) {
      const [ux, uy] = hexU(u, v);
      if (ux < 10 || ux > 530 || uy < -10 || uy > 370) continue;
      // 3 bonds radiating from each sublattice-U site: vertical up, down-right, down-left
      segs.push([ux, uy, ux, uy - HEX_B]);
      segs.push([ux, uy, ux + HEX_DX, uy + HEX_B / 2]);
      segs.push([ux, uy, ux - HEX_DX, uy + HEX_B / 2]);
    }
  }
  return segs;
})();

export function Mt1023_2022Diagram({ id, size = 'question' }: DiagramComponentProps) {
  const cls = `mx-auto ${heightClass(size)}`;

  // ============================================================================
  // FIGURE 1: Stress (σ) vs. Strain (ε) Curves for Materials A, B, C, D [Q16–Q21]
  // ============================================================================
  if (id === 'mt20-fig1') {
    return (
      <svg
        viewBox="0 0 360 326"
        className={cls}
        fill="none"
        role="img"
        aria-label="Figure 1: Stress versus strain plot showing four curves starting from the origin: A (steep slope, high stress), B (same steep slope as A, yielding early at low stress), C (gentle slope, extending linearly to high stress and largest strain), and D (same gentle slope as C, yielding early at low stress)"
      >
        {/* Outer card border */}
        <rect x="8" y="8" width="344" height="310" rx="10" fill="#FFFFFF" stroke="rgba(20,4,4,0.14)" strokeWidth="1.2" />

        {/* Inner exam plot frame */}
        <rect x="54" y="24" width="276" height="256" fill="#FCFCFD" stroke="#140404" strokeWidth="1.8" />

        {/* Subtle reference grid */}
        <line x1="54" y1="88" x2="330" y2="88" stroke="rgba(20,4,4,0.06)" strokeWidth="1" />
        <line x1="54" y1="152" x2="330" y2="152" stroke="rgba(20,4,4,0.06)" strokeWidth="1" />
        <line x1="54" y1="216" x2="330" y2="216" stroke="rgba(20,4,4,0.06)" strokeWidth="1" />
        <line x1="123" y1="24" x2="123" y2="280" stroke="rgba(20,4,4,0.06)" strokeWidth="1" />
        <line x1="192" y1="24" x2="192" y2="280" stroke="rgba(20,4,4,0.06)" strokeWidth="1" />
        <line x1="261" y1="24" x2="261" y2="280" stroke="rgba(20,4,4,0.06)" strokeWidth="1" />

        {/* Origin: (54, 280) */}
        {/* Curve A: Stiff & strong — steep initial elastic slope, curves smoothly to high peak (174, 42) */}
        <path
          d="M 54 280 L 96 142 C 114 82 134 45 174 42"
          stroke="#140404"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <circle cx="174" cy="42" r="2.6" fill="#140404" />

        {/* Curve B: Stiff & weak — follows A's steep slope up to ~(76, 208), curves into short flat plateau to (110, 202) */}
        <path
          d="M 54 280 L 72 221 C 78 205 88 202 110 202"
          stroke="#140404"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <circle cx="110" cy="202" r="2.6" fill="#140404" />

        {/* Curve C: Flexible & strong — gentle straight linear slope all the way to (282, 92) */}
        <path
          d="M 54 280 L 282 92"
          stroke="#140404"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <circle cx="282" cy="92" r="2.6" fill="#140404" />

        {/* Curve D: Flexible & weak — follows C's gentle slope then curves to a low plateau ending at (164, 232) */}
        <path
          d="M 54 280 L 114 238 C 128 231 142 231 164 231"
          stroke="#140404"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <circle cx="164" cy="231" r="2.6" fill="#140404" />

        {/* Curve labels A, B, C, D matching printed positions */}
        <g fontSize="14" fontWeight="700" fill="#140404">
          <text x="183" y="46">A</text>
          <text x="118" y="206">B</text>
          <text x="291" y="96">C</text>
          <text x="172" y="236">D</text>
        </g>

        {/* Figure 1 caption inside lower-right of plot */}
        <text x="272" y="266" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#140404">
          Figure 1
        </text>

        {/* Y-axis label: σ Stress */}
        <text
          x="32"
          y="152"
          textAnchor="middle"
          fill="#140404"
          fontSize="13"
          fontWeight="700"
          transform="rotate(-90 32 152)"
        >
          σ  Stress
        </text>

        {/* X-axis label: ε Strain */}
        <text x="192" y="302" textAnchor="middle" fill="#140404" fontSize="13" fontWeight="700">
          ε  Strain
        </text>
      </svg>
    );
  }

  // ============================================================================
  // FIGURE 2: Cubic Unit Cell ABCDEFGH (No fixed origin/axes) [Q36–Q43]
  // ============================================================================
  if (id === 'mt20-fig2') {
    // Vertices matching Figure 2 verbatim:
    // Back face:  E(136,42), D(248,42), C(248,154), H(136,154)
    // Front face: F(78,92),  G(190,92), B(190,204), A(78,204)
    return (
      <svg
        viewBox="0 0 320 250"
        className={cls}
        fill="none"
        role="img"
        aria-label="Figure 2: Cubic unit cell with back face vertices E (top-left), D (top-right), C (bottom-right), H (bottom-left) and front face vertices F (top-left), G (top-right), B (bottom-right), A (bottom-left)"
      >
        <rect x="6" y="6" width="308" height="238" rx="10" fill="#FFFFFF" stroke="rgba(20,4,4,0.14)" strokeWidth="1.2" />

        {/* Back/internal edges (HE, HC, HA) */}
        <line x1="136" y1="42" x2="136" y2="154" stroke="#140404" strokeWidth="2.1" />
        <line x1="136" y1="154" x2="248" y2="154" stroke="#140404" strokeWidth="2.1" />
        <line x1="136" y1="154" x2="78" y2="204" stroke="#140404" strokeWidth="2.1" />

        {/* Outer visible edges */}
        <line x1="136" y1="42" x2="248" y2="42" stroke="#140404" strokeWidth="2.2" />
        <line x1="248" y1="42" x2="248" y2="154" stroke="#140404" strokeWidth="2.2" />
        <line x1="136" y1="42" x2="78" y2="92" stroke="#140404" strokeWidth="2.2" />
        <line x1="248" y1="42" x2="190" y2="92" stroke="#140404" strokeWidth="2.2" />
        <line x1="248" y1="154" x2="190" y2="204" stroke="#140404" strokeWidth="2.2" />

        {/* Front face ABGF */}
        <rect x="78" y="92" width="112" height="112" stroke="#140404" strokeWidth="2.3" fill="none" />

        {/* Vertex dots */}
        {[
          [136, 42],
          [248, 42],
          [248, 154],
          [136, 154],
          [78, 92],
          [190, 92],
          [190, 204],
          [78, 204]
        ].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="2.6" fill="#140404" />
        ))}

        {/* Vertex labels matching printed positions */}
        <g fontSize="14.5" fontWeight="700" fill="#140404">
          <text x="119" y="45">E</text>
          <text x="255" y="40">D</text>
          <text x="61" y="97">F</text>
          <text x="176" y="85">G</text>
          <text x="118" y="156">H</text>
          <text x="255" y="164">C</text>
          <text x="60" y="210">A</text>
          <text x="172" y="198">B</text>
        </g>

        {/* Figure 2 label */}
        <text x="160" y="232" textAnchor="middle" fontSize="13" fontWeight="700" fill="#140404">
          Figure 2
        </text>
      </svg>
    );
  }

  // ============================================================================
  // FIGURE 3: Graphene Honeycomb Lattice with Chiral Vectors A, B, C [Q50–Q51]
  // ============================================================================
  if (id === 'mt20-fig3') {
    const [ax1, ay1] = hexD(-1, 2);
    const [ax2, ay2] = hexD(-1, 12); // A = (10,0) along +60°
    const [bx1, by1] = hexU(-2, 4);
    const [bx2, by2] = hexU(6, 11); // B = (8,7)
    const [cx1, cy1] = hexU(0, 0);
    const [cx2, cy2] = hexU(12, 3); // C = (12,3)

    return (
      <svg
        viewBox="0 0 540 382"
        className={cls}
        fill="none"
        role="img"
        aria-label="Figure 3: Hexagonal graphene sheet with three chiral vectors A, B, and C drawn as arrows between equivalent carbon lattice sites: A spans 10 steps along the +60 degree zigzag direction (10,0); B spans 8 horizontal and 7 angled steps (8,7); C spans 12 horizontal and 3 angled steps (12,3)"
      >
        <defs>
          <clipPath id="mt20-fig3-clip">
            <rect x="26" y="18" width="488" height="328" />
          </clipPath>
          <marker
            id="mt20-fig3-arrow"
            viewBox="0 0 10 10"
            refX="8.6"
            refY="5"
            markerWidth="6.5"
            markerHeight="6.5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.2 L 9.2 5 L 0 8.8 L 2.2 5 Z" fill="#140404" />
          </marker>
        </defs>

        <rect x="6" y="6" width="528" height="370" rx="10" fill="#FFFFFF" stroke="rgba(20,4,4,0.14)" strokeWidth="1.2" />

        {/* Clipped graphene honeycomb sheet */}
        <g clipPath="url(#mt20-fig3-clip)">
          <rect x="26" y="18" width="488" height="328" fill="#FCFCFD" />
          {GRAPHENE_BONDS.map(([x1, y1, x2, y2], idx) => (
            <line
              key={idx}
              x1={x1.toFixed(2)}
              y1={y1.toFixed(2)}
              x2={x2.toFixed(2)}
              y2={y2.toFixed(2)}
              stroke="#475569"
              strokeWidth="1.15"
            />
          ))}

          {/* Chiral Vector A: (10,0) */}
          <line
            x1={ax1.toFixed(2)}
            y1={ay1.toFixed(2)}
            x2={ax2.toFixed(2)}
            y2={ay2.toFixed(2)}
            stroke="#140404"
            strokeWidth="2.4"
            markerEnd="url(#mt20-fig3-arrow)"
          />

          {/* Chiral Vector B: (8,7) */}
          <line
            x1={bx1.toFixed(2)}
            y1={by1.toFixed(2)}
            x2={bx2.toFixed(2)}
            y2={by2.toFixed(2)}
            stroke="#140404"
            strokeWidth="2.4"
            markerEnd="url(#mt20-fig3-arrow)"
          />

          {/* Chiral Vector C: (12,3) */}
          <line
            x1={cx1.toFixed(2)}
            y1={cy1.toFixed(2)}
            x2={cx2.toFixed(2)}
            y2={cy2.toFixed(2)}
            stroke="#140404"
            strokeWidth="2.4"
            markerEnd="url(#mt20-fig3-arrow)"
          />

          {/* Crisp white-backed labels A, B, C matching printed hexagon cells */}
          <rect x="219" y="19" width="18" height="17" rx="3" fill="#FFFFFF" fillOpacity="0.92" />
          <text x="228" y="32" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#140404">
            A
          </text>

          <rect x="401" y="42" width="18" height="17" rx="3" fill="#FFFFFF" fillOpacity="0.92" />
          <text x="410" y="55" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#140404">
            B
          </text>

          <rect x="457" y="236" width="18" height="17" rx="3" fill="#FFFFFF" fillOpacity="0.92" />
          <text x="466" y="249" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#140404">
            C
          </text>
        </g>

        {/* Caption */}
        <text x="270" y="366" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#140404">
          Figure 3
        </text>
      </svg>
    );
  }

  // ============================================================================
  // FIGURE 4: Graphene-Based FET Gas Sensor Schematic [Q58]
  // ============================================================================
  if (id === 'mt20-fig4') {
    return (
      <svg
        viewBox="0 0 460 310"
        className={cls}
        fill="none"
        role="img"
        aria-label="Figure 4: Schematic of a graphene-based field effect transistor gas sensor with Source and Drain electrodes on a SiO2 substrate bridged by a graphene layer, gas molecules adsorbing onto the graphene channel, and an external circuit containing an ammeter A and a DC voltage source"
      >
        <defs>
          <marker
            id="mt20-fig4-arrow"
            viewBox="0 0 10 10"
            refX="8.4"
            refY="5"
            markerWidth="6.2"
            markerHeight="6.2"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.2 L 9.2 5 L 0 8.8 L 2 5 Z" fill="#140404" />
          </marker>
          <pattern id="mt20-fig4-mesh" width="10" height="8" patternUnits="userSpaceOnUse">
            <path d="M 0 4 L 3 0 L 7 0 L 10 4 L 7 8 L 3 8 Z" stroke="#15803D" strokeWidth="0.9" fill="#EAFAEE" />
          </pattern>
        </defs>

        <rect x="6" y="6" width="448" height="298" rx="10" fill="#FFFFFF" stroke="rgba(20,4,4,0.14)" strokeWidth="1.2" />

        {/* Gas molecules above channel */}
        <text x="236" y="32" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#140404">
          Gas molecules
        </text>
        <circle cx="206" cy="54" r="12" fill="#CBD5E1" stroke="#140404" strokeWidth="1.6" />
        <circle cx="258" cy="50" r="12" fill="#E2E8F0" stroke="#140404" strokeWidth="1.6" />
        <circle cx="236" cy="76" r="12" fill="#CBD5E1" stroke="#140404" strokeWidth="1.6" />

        {/* Adsorption arrows pointing toward graphene layer */}
        <line x1="186" y1="68" x2="158" y2="96" stroke="#140404" strokeWidth="2" markerEnd="url(#mt20-fig4-arrow)" />
        <line x1="256" y1="84" x2="286" y2="104" stroke="#140404" strokeWidth="2" markerEnd="url(#mt20-fig4-arrow)" />

        {/* External circuit wires from Source (top x=104) and Drain (top x=344) */}
        <path
          d="M 104 108 L 104 64 L 34 64 L 34 252 L 106 252"
          stroke="#140404"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <line x1="158" y1="252" x2="262" y2="252" stroke="#140404" strokeWidth="2.2" />
        <path
          d="M 274 252 L 424 252 L 424 64 L 344 64 L 344 108"
          stroke="#140404"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Ammeter A */}
        <circle cx="132" cy="252" r="26" fill="#FFFFFF" stroke="#140404" strokeWidth="2.1" />
        <text x="132" y="257" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#140404">
          A
        </text>

        {/* DC Voltage Source (battery plates: short thick left, long thin right) */}
        <line x1="262" y1="242" x2="262" y2="262" stroke="#140404" strokeWidth="3.4" />
        <line x1="274" y1="232" x2="274" y2="272" stroke="#140404" strokeWidth="2.1" />

        {/* SiO2 Substrate block */}
        <rect x="68" y="148" width="312" height="50" fill="#140404" />
        <text x="224" y="178" textAnchor="middle" fontSize="14" fontWeight="700" fill="#FFFFFF">
          SiO₂ Substrate
        </text>

        {/* Source & Drain contact blocks */}
        <rect x="68" y="108" width="72" height="40" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="104" y="133" textAnchor="middle" fontSize="13" fontWeight="600" fill="#140404">
          Source
        </text>

        <rect x="308" y="108" width="72" height="40" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="344" y="133" textAnchor="middle" fontSize="13" fontWeight="600" fill="#140404">
          Drain
        </text>

        {/* Graphene layer strip between Source and Drain */}
        <rect x="140" y="128" width="168" height="20" fill="url(#mt20-fig4-mesh)" stroke="#140404" strokeWidth="1.3" />
        <text x="224" y="122" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#140404">
          Graphene layer
        </text>

        {/* Figure 4 caption */}
        <text x="224" y="290" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#140404">
          Figure 4
        </text>
      </svg>
    );
  }

  return null;
}
