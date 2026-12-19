import type { DiagramComponentProps } from '../../types';

function heightClass(size: DiagramComponentProps['size']) {
  if (size === 'large') return 'max-h-[74vh] w-auto max-w-full';
  if (size === 'compact') return 'max-h-[230px] w-auto max-w-full';
  if (size === 'option') return 'max-h-[112px] w-auto max-w-full';
  return 'max-h-[360px] w-auto max-w-full';
}

export function Mt1023_2017Diagram({ id, size = 'question' }: DiagramComponentProps) {
  const cls = `mx-auto ${heightClass(size)}`;

  // ============================================================================
  // FIGURE 1: Cubic Unit Cell with 5 Edge Points (i)–(v) at a/3  [Q13–Q15]
  // ============================================================================
  if (id === 'mt16-fig1') {
    // Isometric-style projection:
    // Origin O(0,0,0) = (175, 215)
    // +x (forward-left): (-62, +52)
    // +y (right):        (+140, 0)
    // +z (up):           (0, -135)
    // Helper coordinates:
    // (0,0,0) = (175, 215)
    // (1,0,0) = (113, 267)
    // (0,1,0) = (315, 215)
    // (1,1,0) = (253, 267)
    // (0,0,1) = (175, 80)
    // (1,0,1) = (113, 132)
    // (0,1,1) = (315, 80)
    // (1,1,1) = (253, 132)
    // Points at a/3 from nearest corner:
    // (i)   = (1, 0, 2/3) = (113, 177)
    // (ii)  = (2/3, 0, 1) = (134, 115)
    // (iii) = (0, 2/3, 1) = (268, 80)
    // (iv)  = (2/3, 1, 1) = (274, 115)
    // (v)   = (1, 1, 1/3) = (253, 222)
    return (
      <svg
        viewBox="0 0 420 345"
        className={cls}
        fill="none"
        role="img"
        aria-label="Figure 1: Cubic unit cell with x, y, and z axes and five edge points (i), (ii), (iii), (iv), and (v) located at distance a/3 from the nearest corner"
      >
        <defs>
          <marker id="mt16-fig1-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#140404" />
          </marker>
        </defs>

        <rect x="6" y="6" width="408" height="333" rx="10" fill="#FFFFFF" stroke="rgba(20,4,4,0.14)" strokeWidth="1.2" />

        {/* Coordinate axes extending beyond unit cell */}
        <line x1="175" y1="215" x2="175" y2="26" stroke="#140404" strokeWidth="1.5" markerEnd="url(#mt16-fig1-arrow)" />
        <line x1="175" y1="215" x2="388" y2="215" stroke="#140404" strokeWidth="1.5" markerEnd="url(#mt16-fig1-arrow)" />
        <line x1="175" y1="215" x2="62" y2="310" stroke="#140404" strokeWidth="1.5" markerEnd="url(#mt16-fig1-arrow)" />

        <text x="184" y="34" fill="#140404" fontSize="14" fontWeight="700" fontStyle="italic">z</text>
        <text x="394" y="219" fill="#140404" fontSize="14" fontWeight="700" fontStyle="italic">y</text>
        <text x="48" y="318" fill="#140404" fontSize="14" fontWeight="700" fontStyle="italic">x</text>

        {/* Back/hidden edges */}
        <line x1="175" y1="80" x2="315" y2="80" stroke="#140404" strokeWidth="1.5" />
        <line x1="315" y1="80" x2="315" y2="215" stroke="#140404" strokeWidth="1.5" />
        <line x1="175" y1="80" x2="113" y2="132" stroke="#140404" strokeWidth="1.5" />

        {/* Front & visible edges */}
        <rect x="113" y="132" width="140" height="135" fill="rgba(59,130,246,0.03)" stroke="#140404" strokeWidth="1.7" />
        <line x1="253" y1="132" x2="315" y2="80" stroke="#140404" strokeWidth="1.7" />
        <line x1="253" y1="267" x2="315" y2="215" stroke="#140404" strokeWidth="1.7" />

        {/* a/3 dimension brackets */}
        {/* (i): a/3 down from (1,0,1) */}
        <path d="M 105 132 L 99 132 L 99 177 L 105 177" stroke="#475569" strokeWidth="1.1" />
        <text x="72" y="159" fill="#334155" fontSize="11.5" fontWeight="600">a/3</text>

        {/* (ii): a/3 from (1,0,1) along top-left edge */}
        <path d="M 110 124 L 105 119 L 128 101 L 133 106" stroke="#475569" strokeWidth="1.1" />
        <text x="86" y="106" fill="#334155" fontSize="11.5" fontWeight="600">a/3</text>

        {/* (iii): a/3 from (0,1,1) along top-back edge */}
        <path d="M 268 72 L 268 66 L 315 66 L 315 72" stroke="#475569" strokeWidth="1.1" />
        <text x="281" y="59" fill="#334155" fontSize="11.5" fontWeight="600">a/3</text>

        {/* (iv): a/3 from (1,1,1) along top-right edge */}
        <path d="M 259 137 L 265 142 L 284 125 L 278 120" stroke="#475569" strokeWidth="1.1" />
        <text x="286" y="144" fill="#334155" fontSize="11.5" fontWeight="600">a/3</text>

        {/* (v): a/3 up from (1,1,0) */}
        <path d="M 261 222 L 267 222 L 267 267 L 261 267" stroke="#475569" strokeWidth="1.1" />
        <text x="272" y="249" fill="#334155" fontSize="11.5" fontWeight="600">a/3</text>

        {/* Five points (i)–(v) */}
        <circle cx="113" cy="177" r="4.5" fill="#140404" />
        <text x="122" y="182" fill="#140404" fontSize="13.5" fontWeight="700">(i)</text>

        <circle cx="134" cy="115" r="4.5" fill="#140404" />
        <text x="142" y="122" fill="#140404" fontSize="13.5" fontWeight="700">(ii)</text>

        <circle cx="268" cy="80" r="4.5" fill="#140404" />
        <text x="234" y="74" fill="#140404" fontSize="13.5" fontWeight="700">(iii)</text>

        <circle cx="274" cy="115" r="4.5" fill="#140404" />
        <text x="239" y="114" fill="#140404" fontSize="13.5" fontWeight="700">(iv)</text>

        <circle cx="253" cy="222" r="4.5" fill="#140404" />
        <text x="225" y="232" fill="#140404" fontSize="13.5" fontWeight="700">(v)</text>

        <text x="210" y="328" textAnchor="middle" fill="#140404" fontSize="13.5" fontWeight="700">
          Figure 1
        </text>
      </svg>
    );
  }

  // ============================================================================
  // FIGURE 2: Isotropic Cube under Uniaxial Tensile Stress σ_z  [Q48–Q49]
  // ============================================================================
  if (id === 'mt16-fig2') {
    return (
      <svg
        viewBox="0 0 430 330"
        className={cls}
        fill="none"
        role="img"
        aria-label="Figure 2: Cube made of an isotropic material subjected to uniaxial tensile stress sigma_z along the z-axis, showing original dashed cube and elongated, laterally contracted solid cube with x, y, and z axes"
      >
        <defs>
          <marker id="mt16-fig2-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#140404" />
          </marker>
        </defs>

        <rect x="6" y="6" width="418" height="318" rx="10" fill="#FFFFFF" stroke="rgba(20,4,4,0.14)" strokeWidth="1.2" />

        {/* Original (undeformed) cube — dashed */}
        {/* Front face: x=92..212, y=102..222; oblique offset (+46, -24) */}
        <polygon points="92,102 212,102 258,78 138,78" stroke="#64748B" strokeWidth="1.3" strokeDasharray="5 4" />
        <rect x="92" y="102" width="120" height="120" stroke="#64748B" strokeWidth="1.3" strokeDasharray="5 4" />
        <line x1="212" y1="222" x2="258" y2="198" stroke="#64748B" strokeWidth="1.3" strokeDasharray="5 4" />
        <line x1="258" y1="78" x2="258" y2="198" stroke="#64748B" strokeWidth="1.3" strokeDasharray="5 4" />

        {/* Deformed cube (elongated in z, contracted in x and y) — solid */}
        {/* Front face: x=104..200, y=82..242; oblique offset (+38, -20) */}
        <polygon points="104,82 200,82 238,62 142,62" fill="#F8FAFC" stroke="#140404" strokeWidth="1.7" />
        <rect x="104" y="82" width="96" height="160" fill="#FFFFFF" stroke="#140404" strokeWidth="1.7" />
        <polygon points="200,82 238,62 238,222 200,242" fill="#F1F5F9" stroke="#140404" strokeWidth="1.7" />

        {/* Top tensile stress block arrow σ_z */}
        <polygon
          points="171,28 187,46 178,46 178,72 164,72 164,46 155,46"
          fill="#64748B"
          stroke="#140404"
          strokeWidth="1.3"
        />
        <text x="171" y="22" textAnchor="middle" fill="#140404" fontSize="13.5" fontWeight="700" fontStyle="italic">
          σ
          <tspan dy="3" fontSize="10" fontStyle="normal">z</tspan>
        </text>

        {/* Bottom tensile stress block arrow σ_z */}
        <polygon
          points="171,290 187,272 178,272 178,242 164,242 164,272 155,272"
          fill="#64748B"
          stroke="#140404"
          strokeWidth="1.3"
        />
        <text x="171" y="307" textAnchor="middle" fill="#140404" fontSize="13.5" fontWeight="700" fontStyle="italic">
          σ
          <tspan dy="3" fontSize="10" fontStyle="normal">z</tspan>
        </text>

        {/* Coordinate triad on the right */}
        <g transform="translate(325, 130)">
          <line x1="0" y1="0" x2="0" y2="-65" stroke="#140404" strokeWidth="1.5" markerEnd="url(#mt16-fig2-arrow)" />
          <line x1="0" y1="0" x2="52" y2="-28" stroke="#140404" strokeWidth="1.5" markerEnd="url(#mt16-fig2-arrow)" />
          <line x1="0" y1="0" x2="54" y2="28" stroke="#140404" strokeWidth="1.5" markerEnd="url(#mt16-fig2-arrow)" />
          <text x="-4" y="-72" fill="#140404" fontSize="13" fontWeight="700" fontStyle="italic">z</text>
          <text x="58" y="-26" fill="#140404" fontSize="13" fontWeight="700" fontStyle="italic">y</text>
          <text x="60" y="34" fill="#140404" fontSize="13" fontWeight="700" fontStyle="italic">x</text>
        </g>

        <text x="330" y="295" textAnchor="middle" fill="#140404" fontSize="13.5" fontWeight="700">
          Figure 2
        </text>
      </svg>
    );
  }

  // ============================================================================
  // FIGURE 3: Stress–Strain Diagrams of 5 Different Materials  [Q54–Q59]
  // ============================================================================
  if (id === 'mt16-fig3') {
    return (
      <svg
        viewBox="0 0 500 340"
        className={cls}
        fill="none"
        role="img"
        aria-label="Figure 3: Stress-strain (sigma vs epsilon) diagrams of five different materials labeled (i) through (v)"
      >
        <defs>
          <marker id="mt16-fig3-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#140404" />
          </marker>
        </defs>

        <rect x="6" y="6" width="488" height="328" rx="10" fill="#FFFFFF" stroke="rgba(20,4,4,0.14)" strokeWidth="1.2" />

        {/* Axes */}
        <line x1="68" y1="276" x2="68" y2="34" stroke="#140404" strokeWidth="2" markerEnd="url(#mt16-fig3-arrow)" />
        <line x1="68" y1="276" x2="462" y2="276" stroke="#140404" strokeWidth="2" markerEnd="url(#mt16-fig3-arrow)" />

        <text x="48" y="42" fill="#140404" fontSize="18" fontWeight="700" fontStyle="italic">σ</text>
        <text x="466" y="294" fill="#140404" fontSize="18" fontWeight="700" fontStyle="italic">ε</text>

        {/* Curve (i): steepest initial slope, highest UTS, large area (toughest & strongest) */}
        <path
          d="M 68 276 L 114 102 C 122 72 150 62 215 62 C 282 62 315 80 356 124"
          stroke="#140404"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <text x="368" y="114" fill="#140404" fontSize="16" fontWeight="700">(i)</text>

        {/* Curve (ii): steep linear elastic slope, abrupt brittle fracture */}
        <path
          d="M 68 276 L 122 140 C 128 126 138 118 148 114"
          stroke="#140404"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <text x="158" y="116" fill="#140404" fontSize="16" fontWeight="700">(ii)</text>

        {/* Curve (iii): medium strength, moderate ductility */}
        <path
          d="M 68 276 L 124 176 C 136 154 166 148 202 150 C 216 152 224 160 230 172"
          stroke="#140404"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <text x="242" y="164" fill="#140404" fontSize="16" fontWeight="700">(iii)</text>

        {/* Curve (iv): lower strength than (iii), small ductility */}
        <path
          d="M 68 276 L 130 202 C 146 184 172 180 190 185 C 198 188 202 198 206 208"
          stroke="#140404"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <text x="148" y="212" fill="#140404" fontSize="16" fontWeight="700">(iv)</text>

        {/* Curve (v): lowest elastic slope, lowest necking point, longest elongation (most ductile) */}
        <path
          d="M 68 276 C 110 250 175 224 265 218 C 318 216 360 226 402 238"
          stroke="#140404"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <text x="364" y="260" fill="#140404" fontSize="16" fontWeight="700">(v)</text>

        <text x="265" y="316" textAnchor="middle" fill="#140404" fontSize="14.5" fontWeight="700">
          Figure 3
        </text>
      </svg>
    );
  }

  return null;
}
