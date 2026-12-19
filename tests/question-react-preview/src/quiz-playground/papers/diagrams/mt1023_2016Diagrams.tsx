import type { DiagramComponentProps } from '../../types';

function heightClass(size: DiagramComponentProps['size']) {
  if (size === 'large') return 'max-h-[74vh] w-auto max-w-full';
  if (size === 'compact') return 'max-h-[230px] w-auto max-w-full';
  if (size === 'option') return 'max-h-[112px] w-auto max-w-full';
  return 'max-h-[360px] w-auto max-w-full';
}

export function Mt1023_2016Diagram({ id, size = 'question' }: DiagramComponentProps) {
  const cls = `mx-auto ${heightClass(size)}`;

  // ============================================================================
  // FIGURE 1: Cubic Unit Cell with Points (i)–(v) at a/3 from Corners [Q13–Q15]
  // ============================================================================
  if (id === 'mt15-fig1') {
    // Isometric-like projection matching the printed exam figure:
    // Origin O = (165, 225)
    // x-axis goes down-left: dx = (-66, +66)
    // y-axis goes right:     dy = (+138, +6)
    // z-axis goes up:        dz = (0, -138)
    // Corners:
    // O(0,0,0)   = (165, 225)
    // A(1,0,0)   = (99, 291)
    // B(1,1,0)   = (237, 297)
    // C(0,1,0)   = (303, 231)
    // D(0,0,1)   = (165, 87)
    // E(1,0,1)   = (99, 153)
    // F(1,1,1)   = (237, 159)
    // G(0,1,1)   = (303, 93)
    //
    // Points at a/3 from nearest corners:
    // (i)   (1, 0, 2/3)  = (99, 199)
    // (ii)  (2/3, 0, 1)  = (121, 131)
    // (iii) (0, 2/3, 1)  = (257, 91)
    // (iv)  (2/3, 1, 1)  = (259, 137)
    // (v)   (1, 2/3, 0)  = (191, 295)
    return (
      <svg
        viewBox="0 0 420 365"
        className={cls}
        fill="none"
        role="img"
        aria-label="Figure 1: Cubic unit cell with x, y, and z axes and five points (i) through (v) located on cube edges at distance a/3 from the nearest corner"
      >
        <defs>
          <marker id="mt15-fig1-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#140404" />
          </marker>
        </defs>

        <rect x="6" y="6" width="408" height="353" rx="10" fill="#FFFFFF" stroke="rgba(20,4,4,0.14)" strokeWidth="1.2" />

        {/* Coordinate axes extending from origin O(165, 225) */}
        <line x1="165" y1="225" x2="165" y2="30" stroke="#140404" strokeWidth="1.5" markerEnd="url(#mt15-fig1-arrow)" />
        <line x1="165" y1="225" x2="388" y2="235" stroke="#140404" strokeWidth="1.5" markerEnd="url(#mt15-fig1-arrow)" />
        <line x1="165" y1="225" x2="48" y2="342" stroke="#140404" strokeWidth="1.5" markerEnd="url(#mt15-fig1-arrow)" />

        {/* Axis labels */}
        <text x="174" y="34" fontSize="14" fontWeight="700" fontFamily="serif" fontStyle="italic" fill="#140404">z</text>
        <text x="394" y="239" fontSize="14" fontWeight="700" fontFamily="serif" fontStyle="italic" fill="#140404">y</text>
        <text x="36" y="347" fontSize="14" fontWeight="700" fontFamily="serif" fontStyle="italic" fill="#140404">x</text>

        {/* Cube edges */}
        {/* Back face & hidden-ish edges */}
        <line x1="165" y1="87" x2="303" y2="93" stroke="#140404" strokeWidth="1.6" />
        <line x1="303" y1="93" x2="303" y2="231" stroke="#140404" strokeWidth="1.6" />
        {/* Front face */}
        <polygon points="99,153 237,159 237,297 99,291" fill="rgba(241,245,249,0.28)" stroke="#140404" strokeWidth="1.7" />
        {/* Connecting edges */}
        <line x1="99" y1="153" x2="165" y2="87" stroke="#140404" strokeWidth="1.7" />
        <line x1="237" y1="159" x2="303" y2="93" stroke="#140404" strokeWidth="1.7" />
        <line x1="237" y1="297" x2="303" y2="231" stroke="#140404" strokeWidth="1.7" />

        {/* Dimension callouts (a/3) */}
        {/* (i): vertical bracket from (99,153) to (99,199) */}
        <path d="M 92 154 L 84 154 L 84 198 L 92 198" stroke="#475569" strokeWidth="1.1" fill="none" />
        <text x="61" y="180" fontSize="12" fontWeight="600" fill="#334155">a/3</text>

        {/* (ii): bracket along top-left edge from (99,153) to (121,131) */}
        <path d="M 94 148 L 88 142 L 110 120 L 116 126" stroke="#475569" strokeWidth="1.1" fill="none" />
        <text x="72" y="124" fontSize="12" fontWeight="600" fill="#334155">a/3</text>

        {/* (iii): bracket along top-back edge from (257,91) to (303,93) */}
        <path d="M 257 84 L 257 77 L 303 79 L 303 86" stroke="#475569" strokeWidth="1.1" fill="none" />
        <text x="271" y="71" fontSize="12" fontWeight="600" fill="#334155">a/3</text>

        {/* (iv): bracket along top-right edge from (237,159) to (259,137) */}
        <path d="M 243 163 L 249 169 L 271 147 L 265 141" stroke="#475569" strokeWidth="1.1" fill="none" />
        <text x="266" y="168" fontSize="12" fontWeight="600" fill="#334155">a/3</text>

        {/* Five marked points */}
        <circle cx="99" cy="199" r="5" fill="#140404" />
        <text x="109" y="204" fontSize="13.5" fontWeight="700" fontFamily="serif" fill="#140404">(i)</text>

        <circle cx="121" cy="131" r="5" fill="#140404" />
        <text x="131" y="139" fontSize="13.5" fontWeight="700" fontFamily="serif" fill="#140404">(ii)</text>

        <circle cx="257" cy="91" r="5" fill="#140404" />
        <text x="223" y="83" fontSize="13.5" fontWeight="700" fontFamily="serif" fill="#140404">(iii)</text>

        <circle cx="259" cy="137" r="5" fill="#140404" />
        <text x="218" y="140" fontSize="13.5" fontWeight="700" fontFamily="serif" fill="#140404">(iv)</text>

        <circle cx="191" cy="295" r="5" fill="#140404" />
        <text x="183" y="284" fontSize="13.5" fontWeight="700" fontFamily="serif" fill="#140404">(v)</text>

        {/* Caption */}
        <text x="210" y="346" textAnchor="middle" fontSize="13.5" fontWeight="700" fontFamily="serif" fill="#140404">
          Figure 1
        </text>
      </svg>
    );
  }

  // ============================================================================
  // FIGURE 2: Isotropic Cube Under Tensile Stress σ_z [Q48–Q49]
  // ============================================================================
  if (id === 'mt15-fig2') {
    return (
      <svg
        viewBox="0 0 420 310"
        className={cls}
        fill="none"
        role="img"
        aria-label="Figure 2: Isometric cube of an isotropic material subjected to tensile stress sigma_z along the z-axis, showing lateral contraction and axial elongation"
      >
        <defs>
          <marker id="mt15-fig2-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#140404" />
          </marker>
        </defs>

        <rect x="6" y="6" width="408" height="298" rx="10" fill="#FFFFFF" stroke="rgba(20,4,4,0.14)" strokeWidth="1.2" />

        {/* Original (undeformed) cube — dashed outline (wider laterally, shorter vertically) */}
        <polygon
          points="80,104 176,128 258,104 162,80"
          fill="none"
          stroke="#64748B"
          strokeWidth="1.3"
          strokeDasharray="5 4"
        />
        <line x1="80" y1="104" x2="80" y2="210" stroke="#64748B" strokeWidth="1.3" strokeDasharray="5 4" />
        <line x1="176" y1="128" x2="176" y2="234" stroke="#64748B" strokeWidth="1.3" strokeDasharray="5 4" />
        <line x1="258" y1="104" x2="258" y2="210" stroke="#64748B" strokeWidth="1.3" strokeDasharray="5 4" />
        <polyline
          points="80,210 176,234 258,210"
          fill="none"
          stroke="#64748B"
          strokeWidth="1.3"
          strokeDasharray="5 4"
        />

        {/* Deformed (elongated) cube — solid outline (narrower laterally, taller vertically) */}
        {/* Top face */}
        <polygon points="94,92 174,112 242,92 162,72" fill="#F1F5F9" stroke="#140404" strokeWidth="1.6" />
        {/* Left-front face */}
        <polygon points="94,92 174,112 174,242 94,222" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        {/* Right-front face */}
        <polygon points="174,112 242,92 242,222 174,242" fill="#F8FAFC" stroke="#140404" strokeWidth="1.6" />

        {/* Top tensile stress block arrow (σ_z) */}
        <path
          d="M 157 90 L 157 52 L 146 52 L 168 28 L 190 52 L 179 52 L 179 90 Z"
          fill="#CBD5E1"
          stroke="#140404"
          strokeWidth="1.4"
        />
        <text x="168" y="22" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="serif" fill="#140404">
          σ<tspan dy="3" fontSize="10">z</tspan>
        </text>

        {/* Bottom tensile stress block arrow (σ_z) */}
        <path
          d="M 159 240 L 159 258 L 150 258 L 168 278 L 186 258 L 177 258 L 177 240 Z"
          fill="#CBD5E1"
          stroke="#140404"
          strokeWidth="1.4"
        />
        <text x="168" y="294" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="serif" fill="#140404">
          σ<tspan dy="3" fontSize="10">z</tspan>
        </text>

        {/* Coordinate triad on the right */}
        <g transform="translate(310, 126)">
          <line x1="0" y1="0" x2="0" y2="-62" stroke="#140404" strokeWidth="1.5" markerEnd="url(#mt15-fig2-arrow)" />
          <line x1="0" y1="0" x2="54" y2="-22" stroke="#140404" strokeWidth="1.5" markerEnd="url(#mt15-fig2-arrow)" />
          <line x1="0" y1="0" x2="52" y2="24" stroke="#140404" strokeWidth="1.5" markerEnd="url(#mt15-fig2-arrow)" />
          <text x="-4" y="-68" fontSize="13.5" fontWeight="700" fontFamily="serif" fontStyle="italic" fill="#140404">z</text>
          <text x="60" y="-20" fontSize="13.5" fontWeight="700" fontFamily="serif" fontStyle="italic" fill="#140404">y</text>
          <text x="58" y="30" fontSize="13.5" fontWeight="700" fontFamily="serif" fontStyle="italic" fill="#140404">x</text>
        </g>

        <text x="315" y="286" textAnchor="middle" fontSize="13.5" fontWeight="700" fontFamily="serif" fill="#140404">
          Figure 2
        </text>
      </svg>
    );
  }

  // ============================================================================
  // FIGURE 3: Stress-Strain Diagrams of 5 Different Materials (i)–(v) [Q54–Q59]
  // ============================================================================
  if (id === 'mt15-fig3') {
    return (
      <svg
        viewBox="0 0 520 340"
        className={cls}
        fill="none"
        role="img"
        aria-label="Figure 3: Engineering stress-strain curves for five different materials labeled (i) through (v)"
      >
        <defs>
          <marker id="mt15-fig3-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#140404" />
          </marker>
        </defs>

        <rect x="6" y="6" width="508" height="328" rx="10" fill="#FFFFFF" stroke="rgba(20,4,4,0.14)" strokeWidth="1.2" />

        {/* Axes */}
        <line x1="68" y1="280" x2="68" y2="34" stroke="#140404" strokeWidth="2.2" markerEnd="url(#mt15-fig3-arrow)" />
        <line x1="68" y1="280" x2="470" y2="280" stroke="#140404" strokeWidth="2.2" markerEnd="url(#mt15-fig3-arrow)" />

        {/* Axis labels */}
        <text x="48" y="42" fontSize="20" fontWeight="700" fontFamily="serif" fill="#140404">σ</text>
        <text x="478" y="286" fontSize="20" fontWeight="700" fontFamily="serif" fontStyle="italic" fill="#140404">ε</text>

        {/* Curve (i): Steepest initial slope, highest UTS (strongest), large area (toughest), long necking tail */}
        <path
          d="M 68 280 L 122 106 C 142 66 200 54 274 54 C 316 54 344 74 374 114"
          stroke="#140404"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <text x="386" y="106" fontSize="18" fontWeight="700" fontFamily="serif" fill="#140404">(i)</text>

        {/* Curve (ii): Steep elastic slope, fractures abruptly with almost no plastic deformation (highly brittle) */}
        <path
          d="M 68 280 L 128 134 C 138 118 148 110 156 108"
          stroke="#140404"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <text x="166" y="114" fontSize="18" fontWeight="700" fontFamily="serif" fill="#140404">(ii)</text>

        {/* Curve (iii): Moderate slope, moderate strength, moderate ductility */}
        <path
          d="M 68 280 L 134 156 C 154 142 192 142 214 148 C 228 152 236 160 242 170"
          stroke="#140404"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <text x="252" y="156" fontSize="18" fontWeight="700" fontFamily="serif" fill="#140404">(iii)</text>

        {/* Curve (iv): Lower slope than (iii), lower strength, shorter elongation */}
        <path
          d="M 68 280 L 142 176 C 164 162 188 162 204 172 C 212 178 218 186 222 196"
          stroke="#140404"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <text x="158" y="198" fontSize="18" fontWeight="700" fontFamily="serif" fill="#140404">(iv)</text>

        {/* Curve (v): Lowest slope, lowest necking/UTS point, largest fracture strain (most ductile) */}
        <path
          d="M 68 280 L 146 232 C 194 212 248 202 296 202 C 338 202 374 212 406 220"
          stroke="#140404"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <text x="374" y="256" fontSize="18" fontWeight="700" fontFamily="serif" fill="#140404">(v)</text>

        {/* Caption */}
        <text x="260" y="318" textAnchor="middle" fontSize="14.5" fontWeight="700" fontFamily="serif" fill="#140404">
          Figure 3
        </text>
      </svg>
    );
  }

  return null;
}
