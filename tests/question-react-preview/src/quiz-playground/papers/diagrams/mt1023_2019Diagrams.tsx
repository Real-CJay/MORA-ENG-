import type { DiagramComponentProps } from '../../types';

function heightClass(size: DiagramComponentProps['size']) {
  if (size === 'large') return 'max-h-[74vh] w-auto max-w-full';
  if (size === 'compact') return 'max-h-[230px] w-auto max-w-full';
  if (size === 'option') return 'max-h-[112px] w-auto max-w-full';
  return 'max-h-[360px] w-auto max-w-full';
}

export function Mt1023_2019Diagram({ id, size = 'question' }: DiagramComponentProps) {
  const cls = `mx-auto ${heightClass(size)}`;

  // ============================================================================
  // FIGURE 1: Stress (σ) vs Strain (ε) curves for Polymers [Q16–Q20]
  // ============================================================================
  if (id === 'mt18-fig1') {
    return (
      <svg
        viewBox="0 0 540 330"
        className={cls}
        fill="none"
        role="img"
        aria-label="Figure 1: Stress (sigma) versus Strain (epsilon) curves for fibre, Rigid Plastic, flexible plastic, and elastomer"
      >
        <defs>
          <marker
            id="mt18-fig1-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#140404" />
          </marker>
        </defs>

        <rect x="6" y="6" width="528" height="318" rx="10" fill="#FFFFFF" stroke="rgba(20,4,4,0.14)" strokeWidth="1.2" />

        {/* Axes */}
        <line x1="92" y1="274" x2="92" y2="30" stroke="#140404" strokeWidth="1.8" markerEnd="url(#mt18-fig1-arrow)" />
        <line x1="92" y1="274" x2="496" y2="274" stroke="#140404" strokeWidth="1.8" markerEnd="url(#mt18-fig1-arrow)" />

        {/* Axis labels */}
        <text x="82" y="74" textAnchor="end" fontSize="14" fontWeight="700" fill="#140404">
          Stress (σ)
        </text>
        <text x="456" y="302" textAnchor="middle" fontSize="14" fontWeight="700" fill="#140404">
          Strain (ε)
        </text>

        {/* Fibre curve: steep, highest stress, brittle fracture */}
        <path d="M 92 274 L 140 50" stroke="#1D4ED8" strokeWidth="2.2" />
        <text x="140" y="54" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1D4ED8">
          ×
        </text>
        <text x="150" y="52" fontSize="13" fontStyle="italic" fontWeight="600" fill="#1D4ED8">
          fibre
        </text>

        {/* Rigid Plastic curve: steep, lower fracture stress, brittle */}
        <path d="M 92 274 L 106 112" stroke="#B91C1C" strokeWidth="2.2" />
        <text x="106" y="116" textAnchor="middle" fontSize="13" fontWeight="700" fill="#B91C1C">
          ×
        </text>
        <text x="115" y="118" fontSize="13" fontStyle="italic" fontWeight="600" fill="#B91C1C">
          Rigid Plastic
        </text>

        {/* Flexible plastic curve: yields, necks (drop), then draws to fracture */}
        <path
          d="M 92 274 C 102 215 118 154 146 144 C 166 138 182 158 214 166 C 258 174 328 174 374 168 C 386 166 392 161 396 156"
          stroke="#0F766E"
          strokeWidth="2.2"
        />
        <text x="396" y="160" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0F766E">
          ×
        </text>
        <text x="396" y="142" textAnchor="middle" fontSize="13" fontStyle="italic" fontWeight="600" fill="#0F766E">
          flexible plastic
        </text>

        {/* Elastomer curve: low modulus, very large nonlinear elastic strain */}
        <path
          d="M 92 274 C 185 273 305 268 395 256 C 440 248 468 238 486 226"
          stroke="#7C3AED"
          strokeWidth="2.2"
        />
        <text x="486" y="230" textAnchor="middle" fontSize="13" fontWeight="700" fill="#7C3AED">
          ×
        </text>
        <text x="458" y="216" textAnchor="middle" fontSize="13" fontStyle="italic" fontWeight="600" fill="#7C3AED">
          elastomer
        </text>

        {/* Figure caption */}
        <text x="270" y="314" textAnchor="middle" fontSize="13" fontWeight="700" fill="#140404">
          Figure 1
        </text>
      </svg>
    );
  }

  // ============================================================================
  // FIGURE 2: Fe–Cu Galvanic Cell with Voltmeter [Q37–Q39]
  // ============================================================================
  if (id === 'mt18-fig2') {
    return (
      <svg
        viewBox="0 0 520 350"
        className={cls}
        fill="none"
        role="img"
        aria-label="Figure 2: Galvanic cell with Fe electrode in 1.0 M Fe2+ solution on the left and Cu electrode in 1.0 M Cu2+ solution on the right, connected through a voltmeter reading 0.780 V with electrons flowing from Fe to Cu"
      >
        <defs>
          <marker
            id="mt18-fig2-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#140404" />
          </marker>
        </defs>

        <rect x="6" y="6" width="508" height="338" rx="10" fill="#FFFFFF" stroke="rgba(20,4,4,0.14)" strokeWidth="1.2" />

        {/* Voltmeter reading & circle */}
        <text x="260" y="32" textAnchor="middle" fontSize="14" fontWeight="700" fill="#140404">
          0.780 V
        </text>
        <circle cx="260" cy="60" r="22" fill="#F8FAFC" stroke="#140404" strokeWidth="1.8" />
        <line x1="252" y1="68" x2="269" y2="50" stroke="#140404" strokeWidth="1.6" markerEnd="url(#mt18-fig2-arrow)" />
        <text x="264" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill="#140404">
          V
        </text>
        <text x="260" y="96" textAnchor="middle" fontSize="12" fontWeight="600" fill="#334155">
          Voltmeter
        </text>

        {/* External wires */}
        <path d="M 176 146 L 176 60 L 238 60" stroke="#140404" strokeWidth="1.8" />
        <path d="M 282 60 L 344 60 L 344 146" stroke="#140404" strokeWidth="1.8" />

        {/* Polarity & electron flow arrows */}
        <text x="206" y="54" textAnchor="middle" fontSize="15" fontWeight="700" fill="#B91C1C">
          −
        </text>
        <text x="314" y="54" textAnchor="middle" fontSize="15" fontWeight="700" fill="#1D4ED8">
          +
        </text>
        <line x1="196" y1="72" x2="220" y2="72" stroke="#140404" strokeWidth="1.4" markerEnd="url(#mt18-fig2-arrow)" />
        <text x="208" y="86" textAnchor="middle" fontSize="12" fontStyle="italic" fill="#140404">
          e⁻
        </text>
        <line x1="298" y1="72" x2="322" y2="72" stroke="#140404" strokeWidth="1.4" markerEnd="url(#mt18-fig2-arrow)" />
        <text x="310" y="86" textAnchor="middle" fontSize="12" fontStyle="italic" fill="#140404">
          e⁻
        </text>

        {/* Cell beaker */}
        <rect x="96" y="132" width="328" height="170" fill="#EFF6FF" fillOpacity="0.45" />
        <path d="M 96 116 L 96 302 L 424 302 L 424 116" stroke="#140404" strokeWidth="2" />
        <line x1="96" y1="132" x2="424" y2="132" stroke="#140404" strokeWidth="1.5" />

        {/* Porous membrane divider */}
        <line x1="260" y1="132" x2="260" y2="302" stroke="#475569" strokeWidth="1.8" strokeDasharray="6 4" />

        {/* Fe electrode (left) */}
        <rect x="150" y="146" width="52" height="106" fill="#CBD5E1" stroke="#140404" strokeWidth="1.6" />
        <text x="176" y="196" textAnchor="middle" fontSize="13" fontWeight="700" fill="#140404">
          Fe
        </text>
        <line x1="192" y1="192" x2="218" y2="192" stroke="#B91C1C" strokeWidth="1.5" markerEnd="url(#mt18-fig2-arrow)" />
        <text x="236" y="196" textAnchor="middle" fontSize="12" fontWeight="600" fill="#B91C1C">
          Fe²⁺
        </text>

        {/* Cu electrode (right) */}
        <rect x="318" y="146" width="52" height="106" fill="#FDBA74" stroke="#140404" strokeWidth="1.6" />
        <text x="344" y="196" textAnchor="middle" fontSize="13" fontWeight="700" fill="#140404">
          Cu
        </text>
        <line x1="388" y1="192" x2="362" y2="192" stroke="#1D4ED8" strokeWidth="1.5" markerEnd="url(#mt18-fig2-arrow)" />
        <text x="404" y="196" textAnchor="middle" fontSize="12" fontWeight="600" fill="#1D4ED8">
          Cu²⁺
        </text>

        {/* Solution labels */}
        <text x="176" y="274" textAnchor="middle" fontSize="12" fontWeight="600" fill="#140404">
          Fe²⁺ solution,
        </text>
        <text x="176" y="290" textAnchor="middle" fontSize="12" fontStyle="italic" fill="#140404">
          1.0 M
        </text>
        <text x="344" y="274" textAnchor="middle" fontSize="12" fontWeight="600" fill="#140404">
          Cu²⁺ solution,
        </text>
        <text x="344" y="290" textAnchor="middle" fontSize="12" fontStyle="italic" fill="#140404">
          1.0 M
        </text>

        <text x="260" y="330" textAnchor="middle" fontSize="13" fontWeight="700" fill="#140404">
          Figure 2
        </text>
      </svg>
    );
  }

  // ============================================================================
  // FIGURE 3: Crevice Corrosion Schematic [Q40–Q41]
  // ============================================================================
  if (id === 'mt18-fig3') {
    return (
      <svg
        viewBox="0 0 540 290"
        className={cls}
        fill="none"
        role="img"
        aria-label="Figure 3: Schematic of crevice corrosion showing salt water electrolyte, high oxygen area (Cathode) on the left, low oxygen area (Anode) inside a crevice on the right, and corrosion product at the crevice mouth"
      >
        <rect x="6" y="6" width="528" height="278" rx="10" fill="#FFFFFF" stroke="rgba(20,4,4,0.14)" strokeWidth="1.2" />

        {/* Outer frame */}
        <rect x="34" y="24" width="472" height="224" fill="#EFF6FF" fillOpacity="0.45" stroke="#140404" strokeWidth="1.6" />

        {/* Metal substrate with corrosion pit under crevice */}
        <path
          d="M 34 148 L 284 148 C 296 154 304 184 316 192 C 328 198 338 184 348 148 L 506 148 L 506 248 L 34 248 Z"
          fill="#E2E8F0"
          stroke="#140404"
          strokeWidth="1.6"
        />

        {/* Crevice cover / plate on the right */}
        <path d="M 314 58 L 314 140 L 506 140" stroke="#140404" strokeWidth="2" />
        <rect x="314" y="58" width="192" height="82" fill="#FFFFFF" fillOpacity="0.92" stroke="#140404" strokeWidth="1.4" />

        {/* Corrosion product mound at crevice mouth */}
        <circle cx="304" cy="142" r="7" fill="#D97706" fillOpacity="0.45" stroke="#92400E" strokeWidth="1.4" />
        <circle cx="312" cy="144" r="5" fill="#D97706" fillOpacity="0.45" stroke="#92400E" strokeWidth="1.4" />

        {/* Labels */}
        <text x="200" y="48" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F172A">
          Salt water electrolyte
        </text>
        <text x="112" y="138" textAnchor="middle" fontSize="13" fontWeight="600" fill="#1D4ED8">
          High oxygen area
        </text>
        <text x="150" y="172" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1D4ED8">
          Cathode
        </text>
        <text x="234" y="122" textAnchor="middle" fontSize="12" fontWeight="600" fill="#92400E">
          Corrosion product
        </text>
        <text x="410" y="102" textAnchor="middle" fontSize="13" fontWeight="700" fill="#B91C1C">
          Low oxygen
        </text>
        <text x="410" y="120" textAnchor="middle" fontSize="13" fontWeight="700" fill="#B91C1C">
          area
        </text>
        <text x="380" y="182" textAnchor="middle" fontSize="13" fontWeight="700" fill="#B91C1C">
          Anode
        </text>
        <text x="260" y="232" textAnchor="middle" fontSize="13" fontWeight="700" fill="#140404">
          Metal
        </text>

        <text x="270" y="274" textAnchor="middle" fontSize="13" fontWeight="700" fill="#140404">
          Figure 3
        </text>
      </svg>
    );
  }

  // ============================================================================
  // FIGURE 4: BCC Unit Cell [Q43–Q47]
  // ============================================================================
  if (id === 'mt18-fig4') {
    const corners = [
      { x: 165, y: 112 }, // front-top-left
      { x: 295, y: 112 }, // front-top-right
      { x: 295, y: 242 }, // front-bottom-right
      { x: 165, y: 242 }, // front-bottom-left
      { x: 215, y: 74 },  // back-top-left
      { x: 345, y: 74 },  // back-top-right
      { x: 345, y: 204 }, // back-bottom-right
      { x: 215, y: 204 }  // back-bottom-left
    ];
    return (
      <svg
        viewBox="0 0 460 300"
        className={cls}
        fill="none"
        role="img"
        aria-label="Figure 4: Body-centered cubic (BCC) unit cell with eight corner atoms and one body-center atom labeled A"
      >
        <defs>
          <marker
            id="mt18-fig4-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#140404" />
          </marker>
        </defs>

        <rect x="6" y="6" width="448" height="288" rx="10" fill="#FFFFFF" stroke="rgba(20,4,4,0.14)" strokeWidth="1.2" />

        {/* Back edges */}
        <line x1="215" y1="74" x2="345" y2="74" stroke="#64748B" strokeWidth="1.5" />
        <line x1="345" y1="74" x2="345" y2="204" stroke="#64748B" strokeWidth="1.5" />
        <line x1="215" y1="74" x2="215" y2="204" stroke="#64748B" strokeWidth="1.5" strokeDasharray="5 4" />
        <line x1="215" y1="204" x2="345" y2="204" stroke="#64748B" strokeWidth="1.5" strokeDasharray="5 4" />

        {/* Connecting edges */}
        <line x1="165" y1="112" x2="215" y2="74" stroke="#140404" strokeWidth="1.6" />
        <line x1="295" y1="112" x2="345" y2="74" stroke="#140404" strokeWidth="1.6" />
        <line x1="295" y1="242" x2="345" y2="204" stroke="#140404" strokeWidth="1.6" />
        <line x1="165" y1="242" x2="215" y2="204" stroke="#64748B" strokeWidth="1.5" strokeDasharray="5 4" />

        {/* Front face */}
        <rect x="165" y="112" width="130" height="130" stroke="#140404" strokeWidth="1.8" />

        {/* Corner atoms */}
        {corners.map((c, idx) => (
          <circle key={idx} cx={c.x} cy={c.y} r="8" fill="#140404" />
        ))}

        {/* Body-center atom A */}
        <circle cx="255" cy="158" r="9.5" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="1.5" />
        <text x="272" y="152" fontSize="14" fontWeight="700" fill="#1D4ED8">
          A
        </text>

        {/* Callout: atom in the middle */}
        <text x="92" y="54" textAnchor="middle" fontSize="12" fontWeight="600" fill="#140404">
          atom in the middle
        </text>
        <line x1="126" y1="62" x2="244" y2="149" stroke="#140404" strokeWidth="1.3" markerEnd="url(#mt18-fig4-arrow)" />

        {/* Callout: atoms at the corner */}
        <text x="310" y="274" textAnchor="middle" fontSize="12" fontWeight="600" fill="#140404">
          atoms at the corner
        </text>
        <line x1="250" y1="268" x2="176" y2="248" stroke="#140404" strokeWidth="1.3" markerEnd="url(#mt18-fig4-arrow)" />

        <text x="230" y="288" textAnchor="middle" fontSize="13" fontWeight="700" fill="#140404">
          Figure 4
        </text>
      </svg>
    );
  }

  // ============================================================================
  // FIGURE 5: Cubic Unit Cell with Axes X, Y, Z and Corners O–G [Q48–Q52]
  // ============================================================================
  if (id === 'mt18-fig5') {
    // O(0,0,0) = (210, 195), A(1,0,0) = (150, 245), C(0,1,0) = (325, 195), B(1,1,0) = (265, 245)
    // E(0,0,1) = (210, 90),  F(1,0,1) = (150, 140), D(0,1,1) = (325, 90),  G(1,1,1) = (265, 140)
    return (
      <svg
        viewBox="0 0 460 330"
        className={cls}
        fill="none"
        role="img"
        aria-label="Figure 5: Cubic unit cell with origin O, X-axis through A, Y-axis through C, Z-axis through E, and corners O, A, B, C, D, E, F, G"
      >
        <defs>
          <marker
            id="mt18-fig5-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#140404" />
          </marker>
        </defs>

        <rect x="6" y="6" width="448" height="318" rx="10" fill="#FFFFFF" stroke="rgba(20,4,4,0.14)" strokeWidth="1.2" />

        {/* Coordinate axes extending beyond O */}
        <line x1="210" y1="195" x2="210" y2="28" stroke="#140404" strokeWidth="1.8" markerEnd="url(#mt18-fig5-arrow)" />
        <line x1="210" y1="195" x2="412" y2="195" stroke="#140404" strokeWidth="1.8" markerEnd="url(#mt18-fig5-arrow)" />
        <line x1="210" y1="195" x2="92" y2="293" stroke="#140404" strokeWidth="1.8" markerEnd="url(#mt18-fig5-arrow)" />

        {/* Cube edges */}
        {/* Back/top/right visible edges */}
        <line x1="210" y1="90" x2="325" y2="90" stroke="#140404" strokeWidth="1.8" />
        <line x1="325" y1="90" x2="325" y2="195" stroke="#140404" strokeWidth="1.8" />
        <line x1="210" y1="90" x2="150" y2="140" stroke="#140404" strokeWidth="1.8" />
        <line x1="325" y1="90" x2="265" y2="140" stroke="#140404" strokeWidth="1.8" />
        <line x1="325" y1="195" x2="265" y2="245" stroke="#140404" strokeWidth="1.8" />

        {/* Front face AFGB */}
        <polygon points="150,140 265,140 265,245 150,245" stroke="#140404" strokeWidth="1.8" fill="none" />

        {/* Axis labels */}
        <text x="220" y="34" fontSize="14" fontWeight="700" fill="#140404">
          Z
        </text>
        <text x="422" y="200" fontSize="14" fontWeight="700" fill="#140404">
          Y
        </text>
        <text x="78" y="302" fontSize="14" fontWeight="700" fill="#140404">
          X
        </text>

        {/* Corner labels */}
        <text x="196" y="190" textAnchor="end" fontSize="13" fontWeight="700" fill="#140404">
          O
        </text>
        <text x="138" y="246" textAnchor="end" fontSize="13" fontWeight="700" fill="#140404">
          A
        </text>
        <text x="274" y="256" fontSize="13" fontWeight="700" fill="#140404">
          B
        </text>
        <text x="334" y="212" fontSize="13" fontWeight="700" fill="#140404">
          C
        </text>
        <text x="334" y="88" fontSize="13" fontWeight="700" fill="#140404">
          D
        </text>
        <text x="198" y="88" textAnchor="end" fontSize="13" fontWeight="700" fill="#140404">
          E
        </text>
        <text x="138" y="144" textAnchor="end" fontSize="13" fontWeight="700" fill="#140404">
          F
        </text>
        <text x="256" y="132" textAnchor="end" fontSize="13" fontWeight="700" fill="#140404">
          G
        </text>

        <text x="230" y="314" textAnchor="middle" fontSize="13" fontWeight="700" fill="#140404">
          Figure 5
        </text>
      </svg>
    );
  }

  return null;
}
