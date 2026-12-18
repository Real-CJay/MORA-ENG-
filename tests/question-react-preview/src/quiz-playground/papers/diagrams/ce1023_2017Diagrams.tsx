import type { DiagramComponentProps } from '../../types';

function heightClass(size: DiagramComponentProps['size']) {
  if (size === 'large') return 'max-h-[72vh] w-auto max-w-full';
  if (size === 'compact') return 'max-h-[230px] w-auto max-w-full';
  if (size === 'option') return 'max-h-[110px] w-auto max-w-full';
  return 'max-h-[340px] w-auto max-w-full';
}

export function Ce1023_2017Diagram({ id, size = 'question' }: DiagramComponentProps) {
  const cls = `mx-auto ${heightClass(size)}`;

  if (id === 'ce16-fig1') {
    return (
      <svg
        viewBox="0 0 420 264"
        className={cls}
        fill="none"
        role="img"
        aria-label="Open U-tube mercury manometer connected to water pipe A with left mercury meniscus 10 cm below pipe center and right mercury meniscus 25 cm above left meniscus"
      >
        <defs>
          <marker id="ce16-f1-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M8 1.5 L2 5 L8 8.5 Z" fill="#140404" />
          </marker>
          <marker id="ce16-f1-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M2 1.5 L8 5 L2 8.5 Z" fill="#140404" />
          </marker>
        </defs>

        {/* Water fill inside horizontal tap and left limb down to left meniscus */}
        <path d="M116 85 L167 85 L167 148 L153 148 L153 99 L116 99 Z" fill="#BFDBFE" />

        {/* Mercury fill from left meniscus around U-bend up to right meniscus */}
        <path
          d="M153 148 L153 186 A50 50 0 0 0 253 186 L253 52 L239 52 L239 186 A36 36 0 0 1 167 186 L167 148 Z"
          fill="#94A3B8"
        />

        {/* Air column in upper open right limb */}
        <rect x="239" y="24" width="14" height="28" fill="#F8FAFC" />

        {/* U-tube outer and inner glass walls */}
        <path
          d="M119 99 L153 99 L153 186 A50 50 0 0 0 253 186 L253 24"
          stroke="#140404"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M119 85 L167 85 L167 186 A36 36 0 0 0 239 186 L239 24"
          stroke="#140404"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Open top rim of right manometer limb */}
        <ellipse cx="246" cy="24" rx="7" ry="2.6" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />

        {/* Meniscus lines */}
        <line x1="153" y1="148" x2="167" y2="148" stroke="#140404" strokeWidth="1.6" />
        <line x1="239" y1="52" x2="253" y2="52" stroke="#140404" strokeWidth="1.6" />

        {/* Pipe A cross section */}
        <circle cx="88" cy="92" r="32" fill="#DBEAFE" stroke="#140404" strokeWidth="2.1" />
        {/* Blend water tap opening into pipe A cleanly */}
        <rect x="117" y="86.2" width="6" height="11.6" fill="#BFDBFE" />
        <text x="88" y="97" textAnchor="middle" fill="#140404" fontSize="14.5" fontWeight="700">
          A
        </text>
        <text x="88" y="141" textAnchor="middle" fill="#1E40AF" fontSize="11.5" fontWeight="600">
          Water
        </text>

        {/* Reference datum lines */}
        <line x1="168" y1="92" x2="200" y2="92" stroke="#64748B" strokeWidth="1.1" strokeDasharray="3 3" />
        <line x1="144" y1="148" x2="306" y2="148" stroke="#64748B" strokeWidth="1.1" strokeDasharray="4 3" />
        <line x1="255" y1="52" x2="306" y2="52" stroke="#64748B" strokeWidth="1.1" />

        {/* Dimension: 10 cm (pipe centerline to left mercury meniscus) */}
        <line
          x1="184"
          y1="95"
          x2="184"
          y2="145"
          stroke="#140404"
          strokeWidth="1.35"
          markerStart="url(#ce16-f1-s)"
          markerEnd="url(#ce16-f1-e)"
        />
        <text x="191" y="124" fill="#140404" fontSize="11.5" fontWeight="700">
          10 cm
        </text>

        {/* Dimension: 25 cm (left mercury meniscus to right mercury meniscus) */}
        <line
          x1="292"
          y1="55"
          x2="292"
          y2="145"
          stroke="#140404"
          strokeWidth="1.35"
          markerStart="url(#ce16-f1-s)"
          markerEnd="url(#ce16-f1-e)"
        />
        <text x="303" y="104" fill="#140404" fontSize="12.5" fontWeight="700">
          25 cm
        </text>

        {/* Mercury callout */}
        <line
          x1="298"
          y1="196"
          x2="259"
          y2="196"
          stroke="#140404"
          strokeWidth="1.35"
          markerEnd="url(#ce16-f1-e)"
        />
        <text x="304" y="200" fill="#140404" fontSize="12.5" fontWeight="700">
          Mercury
        </text>
      </svg>
    );
  }

  if (id === 'ce16-fig2') {
    return (
      <svg
        viewBox="0 0 430 264"
        className={cls}
        fill="none"
        role="img"
        aria-label="Vertical dam opening 0.6 m high closed by a top-hinged gate with water of depth h above hinge on the right and a 1.0 m counterweight lever arm on the left"
      >
        <defs>
          <pattern id="ce16-f2-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="7" stroke="#475569" strokeWidth="1.4" />
          </pattern>
          <marker id="ce16-f2-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M8 1.5 L2 5 L8 8.5 Z" fill="#140404" />
          </marker>
          <marker id="ce16-f2-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M2 1.5 L8 5 L2 8.5 Z" fill="#140404" />
          </marker>
        </defs>

        {/* Water body on the right side of dam and gate */}
        <rect x="224" y="54" width="150" height="170" fill="#DBEAFE" fillOpacity="0.72" />

        {/* Water free-surface line, triangle, and ripple bars */}
        <line x1="224" y1="54" x2="374" y2="54" stroke="#1D4ED8" strokeWidth="1.8" />
        <polygon points="334,54 329,46 339,46" fill="#1D4ED8" />
        <line x1="326" y1="59" x2="342" y2="59" stroke="#1D4ED8" strokeWidth="1.3" />
        <line x1="329" y1="63" x2="339" y2="63" stroke="#1D4ED8" strokeWidth="1.1" />
        <text x="334" y="148" textAnchor="middle" fill="#1E40AF" fontSize="13.5" fontWeight="700">
          Water
        </text>

        {/* Upper vertical dam wall above hinge */}
        <rect x="215" y="24" width="9" height="83" fill="url(#ce16-f2-hatch)" stroke="#140404" strokeWidth="1.8" />

        {/* Hinged rectangular gate (0.6 m vertical height) */}
        <rect x="217" y="114" width="6" height="110" fill="#CBD5E1" stroke="#140404" strokeWidth="1.8" />

        {/* Reservoir floor / dam sill */}
        <rect x="150" y="224" width="224" height="14" fill="url(#ce16-f2-hatch)" />
        <line x1="150" y1="224" x2="374" y2="224" stroke="#140404" strokeWidth="2" />

        {/* Horizontal lever arm extending 1.0 m left from hinge */}
        <line x1="76" y1="114" x2="213" y2="114" stroke="#140404" strokeWidth="2.6" strokeLinecap="round" />

        {/* Counterweight at left end of lever arm */}
        <circle cx="76" cy="114" r="10" fill="#94A3B8" stroke="#140404" strokeWidth="1.8" />
        <circle cx="76" cy="114" r="2.2" fill="#140404" />
        <text x="76" y="141" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="600">
          Counterweight
        </text>

        {/* Top-edge hinge of gate */}
        <circle cx="220" cy="114" r="7.5" fill="#FFFFFF" stroke="#140404" strokeWidth="1.9" />
        <circle cx="220" cy="114" r="2.3" fill="#140404" />
        <polyline points="214,121 194,146 178,146" stroke="#475569" strokeWidth="1.2" fill="none" />
        <text x="174" y="150" textAnchor="end" fill="#334155" fontSize="11.5" fontWeight="600">
          Hinge
        </text>

        {/* Dimension: 1.0 m lever arm length */}
        <line x1="76" y1="101" x2="76" y2="74" stroke="#64748B" strokeWidth="1.1" />
        <line x1="220" y1="104" x2="220" y2="74" stroke="#64748B" strokeWidth="1.1" />
        <line
          x1="79"
          y1="82"
          x2="217"
          y2="82"
          stroke="#140404"
          strokeWidth="1.35"
          markerStart="url(#ce16-f2-s)"
          markerEnd="url(#ce16-f2-e)"
        />
        <text x="148" y="73" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
          1.0 m
        </text>

        {/* Reference extension line at hinge level into water side */}
        <line x1="228" y1="114" x2="274" y2="114" stroke="#64748B" strokeWidth="1.1" strokeDasharray="3 3" />

        {/* Dimension: h above hinge */}
        <line
          x1="256"
          y1="57"
          x2="256"
          y2="111"
          stroke="#140404"
          strokeWidth="1.35"
          markerStart="url(#ce16-f2-s)"
          markerEnd="url(#ce16-f2-e)"
        />
        <text x="268" y="88" fill="#140404" fontSize="13" fontWeight="700" fontStyle="italic">
          h
        </text>

        {/* Dimension: 0.6 m gate height */}
        <line
          x1="256"
          y1="117"
          x2="256"
          y2="221"
          stroke="#140404"
          strokeWidth="1.35"
          markerStart="url(#ce16-f2-s)"
          markerEnd="url(#ce16-f2-e)"
        />
        <text x="268" y="173" fill="#140404" fontSize="12.5" fontWeight="700">
          0.6 m
        </text>
      </svg>
    );
  }

  if (id === 'ce16-fig3') {
    return (
      <svg
        viewBox="0 0 420 226"
        className={cls}
        fill="none"
        role="img"
        aria-label="Horizontal cylindrical barrier of diameter 2.5 m resting on a flat base retaining water up to its top level on the left side"
      >
        <defs>
          <pattern id="ce16-f3-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="7" stroke="#475569" strokeWidth="1.4" />
          </pattern>
          <marker id="ce16-f3-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M8 1.5 L2 5 L8 8.5 Z" fill="#140404" />
          </marker>
          <marker id="ce16-f3-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M2 1.5 L8 5 L2 8.5 Z" fill="#140404" />
          </marker>
        </defs>

        {/* Retained water on the left up to cylinder top */}
        <path d="M62 46 L234 46 A70 70 0 0 0 234 186 L62 186 Z" fill="#DBEAFE" fillOpacity="0.76" />

        {/* Free water surface line, triangle, and ripple bars */}
        <line x1="62" y1="46" x2="234" y2="46" stroke="#1D4ED8" strokeWidth="1.8" />
        <polygon points="116,46 111,38 121,38" fill="#1D4ED8" />
        <line x1="108" y1="51" x2="124" y2="51" stroke="#1D4ED8" strokeWidth="1.3" />
        <line x1="111" y1="55" x2="121" y2="55" stroke="#1D4ED8" strokeWidth="1.1" />
        <text x="116" y="122" textAnchor="middle" fill="#1E40AF" fontSize="14" fontWeight="700">
          Water
        </text>

        {/* Horizontal cylindrical barrier */}
        <circle cx="234" cy="116" r="70" fill="#F8FAFC" stroke="#140404" strokeWidth="2.2" />

        {/* Ground / base line */}
        <rect x="62" y="186" width="296" height="14" fill="url(#ce16-f3-hatch)" />
        <line x1="62" y1="186" x2="358" y2="186" stroke="#140404" strokeWidth="2" />

        {/* Vertical diameter dimension: 2.5 m */}
        <line
          x1="234"
          y1="50"
          x2="234"
          y2="182"
          stroke="#140404"
          strokeWidth="1.4"
          markerStart="url(#ce16-f3-s)"
          markerEnd="url(#ce16-f3-e)"
        />
        <text x="245" y="121" fill="#140404" fontSize="13" fontWeight="700">
          2.5 m
        </text>
      </svg>
    );
  }

  if (id === 'ce16-fig4') {
    return (
      <svg
        viewBox="0 0 460 226"
        className={cls}
        fill="none"
        role="img"
        aria-label="Elliptical plan view of floating vessel with semi-axes a = 10 m along X-X and b = 3 m along Y-Y, showing center O, point A 2 m above O, and point B 6 m right of O"
      >
        <defs>
          <marker id="ce16-f4-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M8 1.5 L2 5 L8 8.5 Z" fill="#140404" />
          </marker>
          <marker id="ce16-f4-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M2 1.5 L8 5 L2 8.5 Z" fill="#140404" />
          </marker>
        </defs>

        {/* Elliptical waterplane area */}
        <ellipse cx="205" cy="122" rx="140" ry="50" fill="#EFF6FF" stroke="#140404" strokeWidth="2" />

        {/* Principal axes X-X and Y-Y */}
        <line x1="36" y1="122" x2="368" y2="122" stroke="#140404" strokeWidth="1.3" strokeDasharray="4 3" />
        <line x1="205" y1="30" x2="205" y2="198" stroke="#140404" strokeWidth="1.3" strokeDasharray="4 3" />
        <text x="24" y="126" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
          X
        </text>
        <text x="380" y="126" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
          X
        </text>
        <text x="205" y="21" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
          Y
        </text>
        <text x="205" y="214" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
          Y
        </text>

        {/* Top semi-major axis dimensions: a = 10 m and a = 10 m */}
        <line x1="65" y1="122" x2="65" y2="42" stroke="#64748B" strokeWidth="1.1" />
        <line x1="345" y1="122" x2="345" y2="42" stroke="#64748B" strokeWidth="1.1" />
        <line
          x1="68"
          y1="48"
          x2="202"
          y2="48"
          stroke="#140404"
          strokeWidth="1.3"
          markerStart="url(#ce16-f4-s)"
          markerEnd="url(#ce16-f4-e)"
        />
        <text x="135" y="40" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="700">
          a = 10 m
        </text>
        <line
          x1="208"
          y1="48"
          x2="342"
          y2="48"
          stroke="#140404"
          strokeWidth="1.3"
          markerStart="url(#ce16-f4-s)"
          markerEnd="url(#ce16-f4-e)"
        />
        <text x="275" y="40" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="700">
          a = 10 m
        </text>

        {/* Right semi-minor axis dimensions: b = 3 m and b = 3 m */}
        <line x1="205" y1="72" x2="404" y2="72" stroke="#64748B" strokeWidth="1.1" />
        <line x1="205" y1="172" x2="404" y2="172" stroke="#64748B" strokeWidth="1.1" />
        <line
          x1="396"
          y1="75"
          x2="396"
          y2="119"
          stroke="#140404"
          strokeWidth="1.3"
          markerStart="url(#ce16-f4-s)"
          markerEnd="url(#ce16-f4-e)"
        />
        <text x="406" y="101" fill="#140404" fontSize="12" fontWeight="700">
          b = 3 m
        </text>
        <line
          x1="396"
          y1="125"
          x2="396"
          y2="169"
          stroke="#140404"
          strokeWidth="1.3"
          markerStart="url(#ce16-f4-s)"
          markerEnd="url(#ce16-f4-e)"
        />
        <text x="406" y="151" fill="#140404" fontSize="12" fontWeight="700">
          b = 3 m
        </text>

        {/* Points O, A (2 m above O), B (6 m right of O) */}
        <circle cx="205" cy="122" r="3.5" fill="#140404" />
        <text x="193" y="137" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="700">
          O
        </text>

        <circle cx="205" cy="89" r="4" fill="#2563EB" />
        <text x="217" y="93" fill="#1D4ED8" fontSize="12" fontWeight="700">
          A
        </text>
        <line x1="186" y1="89" x2="205" y2="89" stroke="#64748B" strokeWidth="1" />
        <line
          x1="191"
          y1="92"
          x2="191"
          y2="119"
          stroke="#2563EB"
          strokeWidth="1.3"
          markerStart="url(#ce16-f4-s)"
          markerEnd="url(#ce16-f4-e)"
        />
        <text x="172" y="110" textAnchor="middle" fill="#1D4ED8" fontSize="11.5" fontWeight="700">
          2 m
        </text>

        <circle cx="289" cy="122" r="4" fill="#DC2626" />
        <text x="289" y="112" textAnchor="middle" fill="#B91C1C" fontSize="12" fontWeight="700">
          B
        </text>
        <line x1="289" y1="122" x2="289" y2="149" stroke="#64748B" strokeWidth="1" />
        <line
          x1="208"
          y1="143"
          x2="286"
          y2="143"
          stroke="#DC2626"
          strokeWidth="1.3"
          markerStart="url(#ce16-f4-s)"
          markerEnd="url(#ce16-f4-e)"
        />
        <text x="247" y="138" textAnchor="middle" fill="#B91C1C" fontSize="11.5" fontWeight="700">
          6 m
        </text>
      </svg>
    );
  }

  if (id === 'ce16-fig5') {
    return (
      <svg
        viewBox="0 0 420 254"
        className={cls}
        fill="none"
        role="img"
        aria-label="45 degree horizontal reducing bend tapering from 0.6 m inlet (p1, u1, A1) along x direction to 0.3 m outlet (p2, u2, A2) deflected by angle theta = 45 degrees"
      >
        <defs>
          <marker id="ce16-f5-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M2 1.5 L8 5 L2 8.5 Z" fill="#140404" />
          </marker>
          <marker id="ce16-f5-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
            <path d="M2 1.5 L8 5 L2 8.5 Z" fill="#2563EB" />
          </marker>
        </defs>

        {/* Water fill inside reducing bend */}
        <path
          d="M124 138 C174 138, 212 122, 240.7 93.5 L264.7 117.5 C228 154, 188 206, 124 206 Z"
          fill="#DBEAFE"
          fillOpacity="0.82"
        />

        {/* Upper and lower smooth curved pipe walls */}
        <path
          d="M112 138 L124 138 C174 138, 212 122, 240.7 93.5 L247 87.2"
          stroke="#140404"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M112 206 L124 206 C188 206, 228 154, 264.7 117.5 L271 111.2"
          stroke="#140404"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Control-volume section lines at inlet (1) and outlet (2) */}
        <line x1="124" y1="120" x2="124" y2="226" stroke="#140404" strokeWidth="1.4" strokeDasharray="4 3" />
        <line x1="224" y1="77" x2="284" y2="137" stroke="#140404" strokeWidth="1.4" strokeDasharray="4 3" />

        {/* Coordinate axes x and y */}
        <line x1="118" y1="90" x2="118" y2="38" stroke="#140404" strokeWidth="1.6" markerEnd="url(#ce16-f5-e)" />
        <line x1="110" y1="82" x2="168" y2="82" stroke="#140404" strokeWidth="1.6" markerEnd="url(#ce16-f5-e)" />
        <text x="128" y="45" fill="#140404" fontSize="13" fontWeight="700" fontStyle="italic">
          y
        </text>
        <text x="175" y="86" fill="#140404" fontSize="13" fontWeight="700" fontStyle="italic">
          x
        </text>

        {/* Inlet flow arrow and labels (p1, u1, A1) */}
        <line
          x1="68"
          y1="172"
          x2="116"
          y2="172"
          stroke="#2563EB"
          strokeWidth="2"
          markerEnd="url(#ce16-f5-blue)"
        />
        <text x="58" y="152" textAnchor="end" fill="#140404" fontSize="12.5" fontWeight="700">
          p₁
        </text>
        <text x="58" y="176" textAnchor="end" fill="#1D4ED8" fontSize="12.5" fontWeight="700">
          u₁
        </text>
        <text x="58" y="198" textAnchor="end" fill="#140404" fontSize="12.5" fontWeight="700">
          A₁
        </text>
        <text x="90" y="222" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="600">
          D₁ = 0.6 m
        </text>

        {/* Outlet flow arrow and labels (p2, u2, A2) */}
        <line
          x1="256"
          y1="102"
          x2="294"
          y2="64"
          stroke="#2563EB"
          strokeWidth="2"
          markerEnd="url(#ce16-f5-blue)"
        />
        <text x="266" y="48" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
          p₂
        </text>
        <text x="294" y="50" textAnchor="start" fill="#1D4ED8" fontSize="12.5" fontWeight="700">
          u₂
        </text>
        <text x="308" y="74" textAnchor="start" fill="#140404" fontSize="12.5" fontWeight="700">
          A₂
        </text>
        <text x="326" y="102" textAnchor="start" fill="#475569" fontSize="11" fontWeight="600">
          D₂ = 0.3 m
        </text>

        {/* Deflection angle theta = 45 deg reference lines and arc */}
        <line x1="274" y1="108" x2="174" y2="208" stroke="#64748B" strokeWidth="1.3" strokeDasharray="4 3" />
        <line x1="186" y1="196" x2="296" y2="196" stroke="#64748B" strokeWidth="1.3" strokeDasharray="4 3" />
        <path d="M224 196 A38 38 0 0 0 213 169" stroke="#140404" strokeWidth="1.4" fill="none" />
        <text x="233" y="187" fill="#140404" fontSize="12.5" fontWeight="700">
          θ = 45°
        </text>
      </svg>
    );
  }

  return null;
}
