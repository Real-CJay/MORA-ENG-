import type { DiagramComponentProps } from '../../types';

function heightClass(size: DiagramComponentProps['size']) {
  if (size === 'large') return 'max-h-[72vh] w-auto max-w-full';
  if (size === 'compact') return 'max-h-[230px] w-auto max-w-full';
  if (size === 'option') return 'max-h-[110px] w-auto max-w-full';
  return 'max-h-[340px] w-auto max-w-full';
}

const FIG6_HEAD_POINTS =
  '72.0,140.0 78.5,140.8 85.0,141.6 91.5,142.5 98.0,143.4 104.5,144.4 111.0,145.4 117.5,146.6 124.0,147.8 130.5,149.2 137.0,150.7 143.5,152.3 150.0,154.0 156.5,155.9 163.0,157.8 169.5,159.8 176.0,161.8 182.5,164.0 189.0,166.2 195.5,168.6 202.0,171.0 208.5,173.6 215.0,176.2 221.5,179.1 228.0,182.0 234.5,185.1 241.0,188.4 247.5,191.8 254.0,195.4 260.5,199.2 267.0,203.1 273.5,207.3 280.0,211.7 286.5,216.3 293.0,221.0 299.5,225.9 306.0,231.0 312.5,236.2 319.0,241.4 325.5,246.7 332.0,252.0';

const FIG6_EFF_POINTS =
  '72.0,308.0 78.5,285.8 85.0,264.0 91.5,242.8 98.0,222.6 104.5,203.6 111.0,186.1 117.5,170.0 124.0,155.4 130.5,142.5 137.0,131.1 143.5,121.5 150.0,113.4 156.5,106.9 163.0,101.6 169.5,97.1 176.0,93.0 182.5,88.9 189.0,85.0 195.5,81.2 202.0,77.8 208.5,74.9 215.0,72.5 221.5,70.9 228.0,70.0 234.5,70.0 241.0,70.9 247.5,72.6 254.0,75.0 260.5,78.0 267.0,81.6 273.5,85.7 280.0,90.2 286.5,95.0 293.0,100.2 299.5,105.9 306.0,112.0 312.5,118.6 319.0,125.5 325.5,132.7 332.0,140.0';

export function Ce1023Diagram({ id, size = 'question' }: DiagramComponentProps) {
  const cls = `mx-auto ${heightClass(size)}`;

  if (id === 'ce24-fig1') {
    return (
      <svg
        viewBox="0 0 400 278"
        className={cls}
        fill="none"
        role="img"
        aria-label="Rectangular tank 4 m by 2 m filled with 0.8 m of oil above 0.7 m of water"
      >
        <defs>
          <marker id="ce24-arr-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M8 1.5 L2 5 L8 8.5 Z" fill="#140404" />
          </marker>
          <marker id="ce24-arr-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M2 1.5 L8 5 L2 8.5 Z" fill="#140404" />
          </marker>
        </defs>

        {/* Top open oil surface */}
        <polygon points="68,108 224,34 308,76 152,150" fill="#FFFBEB" stroke="#140404" strokeWidth="1.6" strokeLinejoin="round" />

        {/* Front-left face (2 m x 1.5 m): Oil layer + Water layer */}
        <polygon points="68,108 152,150 152,206 68,164" fill="#FDE68A" stroke="#140404" strokeWidth="1.6" strokeLinejoin="round" />
        <polygon points="68,164 152,206 152,255 68,213" fill="#BFDBFE" stroke="#140404" strokeWidth="1.6" strokeLinejoin="round" />

        {/* Front-right face (4 m x 1.5 m): Oil layer + Water layer */}
        <polygon points="152,150 308,76 308,132 152,206" fill="#FEF3C7" stroke="#140404" strokeWidth="1.6" strokeLinejoin="round" />
        <polygon points="152,206 308,132 308,181 152,255" fill="#DBEAFE" stroke="#140404" strokeWidth="1.6" strokeLinejoin="round" />

        {/* Fluid labels on front-left 2 m face */}
        <text x="110" y="160" textAnchor="middle" fill="#92400E" fontSize="12.5" fontWeight="700">
          Oil
        </text>
        <text x="110" y="213" textAnchor="middle" fill="#1E40AF" fontSize="12.5" fontWeight="700">
          Water
        </text>

        {/* Dimension: 4 m along top-left edge */}
        <line x1="68" y1="108" x2="68" y2="82" stroke="#64748B" strokeWidth="1.1" />
        <line x1="224" y1="34" x2="224" y2="10" stroke="#64748B" strokeWidth="1.1" />
        <line
          x1="71"
          y1="88"
          x2="221"
          y2="17"
          stroke="#140404"
          strokeWidth="1.3"
          markerStart="url(#ce24-arr-s)"
          markerEnd="url(#ce24-arr-e)"
        />
        <text x="135" y="44" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
          4 m
        </text>

        {/* Dimension: 2 m along top-right edge */}
        <line x1="308" y1="76" x2="308" y2="52" stroke="#64748B" strokeWidth="1.1" />
        <line
          x1="227"
          y1="17"
          x2="305"
          y2="56"
          stroke="#140404"
          strokeWidth="1.3"
          markerStart="url(#ce24-arr-s)"
          markerEnd="url(#ce24-arr-e)"
        />
        <text x="278" y="30" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
          2 m
        </text>

        {/* Dimension: 0.8 m oil depth and 0.7 m water depth on right vertical edge */}
        <line x1="308" y1="76" x2="342" y2="60" stroke="#64748B" strokeWidth="1.1" />
        <line x1="308" y1="132" x2="342" y2="116" stroke="#64748B" strokeWidth="1.1" />
        <line x1="308" y1="181" x2="342" y2="165" stroke="#64748B" strokeWidth="1.1" />

        <line
          x1="334"
          y1="66"
          x2="334"
          y2="118"
          stroke="#140404"
          strokeWidth="1.3"
          markerStart="url(#ce24-arr-s)"
          markerEnd="url(#ce24-arr-e)"
        />
        <text x="344" y="96" fill="#140404" fontSize="12" fontWeight="700">
          0.8 m
        </text>

        <line
          x1="334"
          y1="122"
          x2="334"
          y2="167"
          stroke="#140404"
          strokeWidth="1.3"
          markerStart="url(#ce24-arr-s)"
          markerEnd="url(#ce24-arr-e)"
        />
        <text x="344" y="149" fill="#140404" fontSize="12" fontWeight="700">
          0.7 m
        </text>
      </svg>
    );
  }

  if (id === 'ce24-fig2') {
    return (
      <svg
        viewBox="0 0 430 264"
        className={cls}
        fill="none"
        role="img"
        aria-label="45 degree circular sector gate of radius 4.2 m hinged at the water surface level on a dam spillway"
      >
        <defs>
          <pattern id="ce24-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="7" stroke="#475569" strokeWidth="1.5" />
          </pattern>
          <marker id="ce24-f2-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M8 1.5 L2 5 L8 8.5 Z" fill="#140404" />
          </marker>
          <marker id="ce24-f2-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M2 1.5 L8 5 L2 8.5 Z" fill="#140404" />
          </marker>
        </defs>

        {/* Water body to the left of the curved gate */}
        <path
          d="M36 66 L160 66 A160 160 0 0 0 206.9 179.1 L206.9 242 L36 242 Z"
          fill="#DBEAFE"
          fillOpacity="0.65"
        />

        {/* Sector gate interior */}
        <path
          d="M320 66 L160 66 A160 160 0 0 0 206.9 179.1 Z"
          fill="#F8FAFC"
          stroke="#140404"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Water free-surface line extending to the left */}
        <line x1="32" y1="66" x2="160" y2="66" stroke="#1D4ED8" strokeWidth="1.8" />
        {/* Free-surface inverted triangle + ripple bars */}
        <polygon points="94,66 89,58 99,58" fill="#1D4ED8" />
        <line x1="86" y1="71" x2="102" y2="71" stroke="#1D4ED8" strokeWidth="1.3" />
        <line x1="89" y1="75" x2="99" y2="75" stroke="#1D4ED8" strokeWidth="1.1" />
        <text x="86" y="110" textAnchor="middle" fill="#1E40AF" fontSize="13.5" fontWeight="700">
          Water
        </text>

        {/* Spillway dam crest hatched block beneath bottom tip of sector gate */}
        <rect x="206.9" y="179.1" width="42" height="63" fill="url(#ce24-hatch)" stroke="#140404" strokeWidth="1.8" />

        {/* 45 degree angle arc inside sector near hinge */}
        <path
          d="M276 66 A44 44 0 0 0 288.9 97.1"
          stroke="#140404"
          strokeWidth="1.4"
          markerStart="url(#ce24-f2-s)"
          markerEnd="url(#ce24-f2-e)"
        />
        <text x="261" y="92" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
          45°
        </text>

        {/* Hinge circle + dot + callout */}
        <circle cx="320" cy="66" r="10.5" fill="#FFFFFF" stroke="#140404" strokeWidth="1.8" />
        <circle cx="320" cy="66" r="2.6" fill="#140404" />
        <polyline points="326,75 344,104 358,104" stroke="#140404" strokeWidth="1.4" fill="none" />
        <text x="362" y="108" fill="#140404" fontSize="12" fontWeight="700">
          HINGE
        </text>

        {/* Radius 4.2 m dimension above top horizontal arm */}
        <line x1="160" y1="62" x2="160" y2="30" stroke="#64748B" strokeWidth="1.1" />
        <line x1="320" y1="53" x2="320" y2="30" stroke="#64748B" strokeWidth="1.1" />
        <line
          x1="163"
          y1="38"
          x2="317"
          y2="38"
          stroke="#140404"
          strokeWidth="1.3"
          markerStart="url(#ce24-f2-s)"
          markerEnd="url(#ce24-f2-e)"
        />
        <rect x="218" y="27" width="44" height="19" fill="#FFFFFF" />
        <text x="240" y="42" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
          4.2 m
        </text>
      </svg>
    );
  }

  if (id === 'ce24-fig3') {
    return (
      <svg
        viewBox="0 0 460 226"
        className={cls}
        fill="none"
        role="img"
        aria-label="Elliptical plan view of floating vessel with semi-axes a = 10 m and b = 3 m, showing center O, point A at 2 m along Y, and point B at 6 m along X"
      >
        <defs>
          <marker id="ce24-f3-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M8 1.5 L2 5 L8 8.5 Z" fill="#140404" />
          </marker>
          <marker id="ce24-f3-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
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
          markerStart="url(#ce24-f3-s)"
          markerEnd="url(#ce24-f3-e)"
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
          markerStart="url(#ce24-f3-s)"
          markerEnd="url(#ce24-f3-e)"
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
          markerStart="url(#ce24-f3-s)"
          markerEnd="url(#ce24-f3-e)"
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
          markerStart="url(#ce24-f3-s)"
          markerEnd="url(#ce24-f3-e)"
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
          markerStart="url(#ce24-f3-s)"
          markerEnd="url(#ce24-f3-e)"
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
          markerStart="url(#ce24-f3-s)"
          markerEnd="url(#ce24-f3-e)"
        />
        <text x="247" y="138" textAnchor="middle" fill="#B91C1C" fontSize="11.5" fontWeight="700">
          6 m
        </text>
      </svg>
    );
  }

  if (id === 'ce24-fig4') {
    return (
      <svg
        viewBox="0 0 430 264"
        className={cls}
        fill="none"
        role="img"
        aria-label="Horizontal rectangular tank 4 m long and 2.1 m high mounted on a wheeled trolley accelerating up a 10 degree inclined slope"
      >
        <defs>
          <marker id="ce24-f4-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M8 1.5 L2 5 L8 8.5 Z" fill="#140404" />
          </marker>
          <marker id="ce24-f4-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M2 1.5 L8 5 L2 8.5 Z" fill="#140404" />
          </marker>
          <marker id="ce24-f4-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M2 1.5 L8 5 L2 8.5 Z" fill="#2563EB" />
          </marker>
        </defs>

        {/* Tilted water fill inside the horizontal tank */}
        <polygon points="104,48 288,128 288,136 104,136" fill="#DBEAFE" fillOpacity="0.8" />

        {/* Horizontal rectangular tank body */}
        <rect x="104" y="42" width="184" height="94" fill="none" stroke="#140404" strokeWidth="2" />

        {/* Initial still horizontal water level at height d */}
        <line x1="104" y1="88" x2="288" y2="88" stroke="#1D4ED8" strokeWidth="1.4" strokeDasharray="5 3" />
        {/* Tilted free surface under acceleration up the slope */}
        <line x1="104" y1="48" x2="288" y2="128" stroke="#140404" strokeWidth="1.7" />

        {/* Left trolley leg + wheel resting on slope */}
        <line x1="126" y1="136" x2="140" y2="211" stroke="#140404" strokeWidth="1.7" />
        <line x1="154" y1="136" x2="140" y2="211" stroke="#140404" strokeWidth="1.7" />
        <circle cx="140" cy="211" r="14" fill="#F8FAFC" stroke="#140404" strokeWidth="1.8" />
        <circle cx="140" cy="211" r="2.5" fill="#140404" />

        {/* Right trolley leg + wheel resting on slope */}
        <line x1="242" y1="136" x2="253" y2="156" stroke="#140404" strokeWidth="1.7" />
        <line x1="268" y1="136" x2="253" y2="156" stroke="#140404" strokeWidth="1.7" />
        <circle cx="253" cy="156" r="14" fill="#F8FAFC" stroke="#140404" strokeWidth="1.8" />
        <circle cx="253" cy="156" r="2.5" fill="#140404" />

        {/* Horizontal base line & inclined slope line */}
        <line x1="108" y1="242" x2="380" y2="242" stroke="#140404" strokeWidth="1.5" />
        <line x1="108" y1="242" x2="378" y2="110" stroke="#140404" strokeWidth="1.9" />

        {/* Slope angle arc and label */}
        <path d="M214 242 A106 106 0 0 0 203.2 195.4" stroke="#140404" strokeWidth="1.3" fill="none" />
        <text x="176" y="232" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
          θ = 10°
        </text>

        {/* Acceleration vector arrow parallel to slope */}
        <line
          x1="308"
          y1="106"
          x2="366"
          y2="78"
          stroke="#2563EB"
          strokeWidth="1.8"
          markerEnd="url(#ce24-f4-blue)"
        />
        <text x="334" y="84" textAnchor="middle" fill="#1D4ED8" fontSize="13" fontWeight="700">
          aₛ
        </text>

        {/* Top dimension: 4 m */}
        <line x1="104" y1="38" x2="104" y2="20" stroke="#64748B" strokeWidth="1.1" />
        <line x1="288" y1="38" x2="288" y2="20" stroke="#64748B" strokeWidth="1.1" />
        <line
          x1="107"
          y1="26"
          x2="285"
          y2="26"
          stroke="#140404"
          strokeWidth="1.3"
          markerStart="url(#ce24-f4-s)"
          markerEnd="url(#ce24-f4-e)"
        />
        <rect x="180" y="15" width="32" height="17" fill="#FFFFFF" />
        <text x="196" y="29" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
          4 m
        </text>

        {/* Left dimension: 2.1 m */}
        <line x1="99" y1="42" x2="72" y2="42" stroke="#64748B" strokeWidth="1.1" />
        <line x1="99" y1="136" x2="72" y2="136" stroke="#64748B" strokeWidth="1.1" />
        <line
          x1="80"
          y1="45"
          x2="80"
          y2="133"
          stroke="#140404"
          strokeWidth="1.3"
          markerStart="url(#ce24-f4-s)"
          markerEnd="url(#ce24-f4-e)"
        />
        <text x="48" y="94" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
          2.1 m
        </text>

        {/* Right dimension: initial depth d */}
        <line x1="292" y1="88" x2="310" y2="88" stroke="#64748B" strokeWidth="1.1" />
        <line x1="292" y1="136" x2="310" y2="136" stroke="#64748B" strokeWidth="1.1" />
        <line
          x1="302"
          y1="91"
          x2="302"
          y2="133"
          stroke="#140404"
          strokeWidth="1.3"
          markerStart="url(#ce24-f4-s)"
          markerEnd="url(#ce24-f4-e)"
        />
        <text x="316" y="117" fill="#140404" fontSize="12.5" fontWeight="700">
          d
        </text>
      </svg>
    );
  }

  if (id === 'ce24-fig5') {
    const emitXs = [158, 173, 188, 203, 218, 233, 248, 263, 278, 293, 308];
    return (
      <svg
        viewBox="0 0 460 198"
        className={cls}
        fill="none"
        role="img"
        aria-label="Circular pipe of diameter 12 cm with a 4 m porous middle section emitting liquid uniformly at exit velocity ve, inlet velocity v1, outlet velocity v2"
      >
        <defs>
          <marker id="ce24-f5-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M8 1.5 L2 5 L8 8.5 Z" fill="#140404" />
          </marker>
          <marker id="ce24-f5-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M2 1.5 L8 5 L2 8.5 Z" fill="#140404" />
          </marker>
          <marker id="ce24-f5-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M2 1.5 L8 5 L2 8.5 Z" fill="#2563EB" />
          </marker>
        </defs>

        {/* Liquid fill inside pipe */}
        <rect x="78" y="76" width="310" height="40" fill="#EFF6FF" />

        {/* Solid left and right pipe walls */}
        <line x1="78" y1="76" x2="148" y2="76" stroke="#140404" strokeWidth="1.9" />
        <line x1="78" y1="116" x2="148" y2="116" stroke="#140404" strokeWidth="1.9" />
        <line x1="318" y1="76" x2="388" y2="76" stroke="#140404" strokeWidth="1.9" />
        <line x1="318" y1="116" x2="388" y2="116" stroke="#140404" strokeWidth="1.9" />

        {/* Dashed porous pipe walls */}
        <line x1="148" y1="76" x2="318" y2="76" stroke="#140404" strokeWidth="1.9" strokeDasharray="4 4" />
        <line x1="148" y1="116" x2="318" y2="116" stroke="#140404" strokeWidth="1.9" strokeDasharray="4 4" />

        {/* Elliptical end openings */}
        <ellipse cx="78" cy="96" rx="7" ry="20" fill="#DBEAFE" stroke="#140404" strokeWidth="1.8" />
        <ellipse cx="388" cy="96" rx="7" ry="20" fill="#DBEAFE" stroke="#140404" strokeWidth="1.8" />

        {/* Porous pipe text */}
        <text x="233" y="101" textAnchor="middle" fill="#140404" fontSize="13.5" fontWeight="700">
          Porous pipe
        </text>

        {/* Inlet velocity v1 and outlet velocity v2 */}
        <line x1="92" y1="96" x2="140" y2="96" stroke="#140404" strokeWidth="1.7" markerEnd="url(#ce24-f5-e)" />
        <text x="115" y="90" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
          v₁
        </text>

        <line x1="326" y1="96" x2="374" y2="96" stroke="#140404" strokeWidth="1.7" markerEnd="url(#ce24-f5-e)" />
        <text x="349" y="90" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
          v₂
        </text>

        {/* Porous emission arrows (top and bottom) */}
        {emitXs.map((x) => (
          <g key={x}>
            <line x1={x} y1="72" x2={x} y2="42" stroke="#2563EB" strokeWidth="1.35" markerEnd="url(#ce24-f5-blue)" />
            <line x1={x} y1="120" x2={x} y2="150" stroke="#2563EB" strokeWidth="1.35" markerEnd="url(#ce24-f5-blue)" />
          </g>
        ))}
        <text x="233" y="30" textAnchor="middle" fill="#1D4ED8" fontSize="13" fontWeight="700">
          vₑ
        </text>
        <text x="233" y="167" textAnchor="middle" fill="#1D4ED8" fontSize="13" fontWeight="700">
          vₑ
        </text>

        {/* Diameter 12 cm dimension at left */}
        <line x1="56" y1="76" x2="72" y2="76" stroke="#64748B" strokeWidth="1.1" />
        <line x1="56" y1="116" x2="72" y2="116" stroke="#64748B" strokeWidth="1.1" />
        <line x1="60" y1="48" x2="60" y2="73" stroke="#140404" strokeWidth="1.3" markerEnd="url(#ce24-f5-e)" />
        <line x1="60" y1="144" x2="60" y2="119" stroke="#140404" strokeWidth="1.3" markerEnd="url(#ce24-f5-e)" />
        <text x="34" y="100" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="700">
          12 cm
        </text>

        {/* Porous length 4 m dimension at bottom */}
        <line
          x1="150"
          y1="184"
          x2="316"
          y2="184"
          stroke="#140404"
          strokeWidth="1.3"
          markerStart="url(#ce24-f5-s)"
          markerEnd="url(#ce24-f5-e)"
        />
        <rect x="217" y="174" width="32" height="17" fill="#FFFFFF" />
        <text x="233" y="188" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
          4 m
        </text>
      </svg>
    );
  }

  // ce24-fig6: Centrifugal pump characteristic curves (Head & Efficiency vs Flow Rate)
  const majorXs = [0, 0.02, 0.04, 0.06, 0.08, 0.1, 0.12, 0.14, 0.16];
  const minorXs = Array.from({ length: 33 }, (_, i) => i * 0.005);
  const majorYs = [0, 20, 40, 60, 80, 100];
  const minorYs = Array.from({ length: 21 }, (_, i) => i * 5);

  const sx = (q: number) => 72 + (q / 0.16) * 416;
  const sy = (v: number) => 308 - (v / 100) * 280;

  return (
    <svg
      viewBox="0 0 564 366"
      className={cls}
      fill="none"
      role="img"
      aria-label="Centrifugal pump characteristic curves showing Head (m) from 60 m at 0 m3/s to 20 m at 0.10 m3/s, and Efficiency (%) peaking at 85% at 0.06 m3/s"
    >
      {/* Plot frame background */}
      <rect x="72" y="28" width="416" height="280" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />

      {/* Minor gridlines */}
      {minorXs.map((q, idx) => (
        <line
          key={`mx-${idx}`}
          x1={sx(q)}
          y1="28"
          x2={sx(q)}
          y2="308"
          stroke={idx % 4 === 0 ? '#94A3B8' : '#CBD5E1'}
          strokeWidth={idx % 4 === 0 ? '0.9' : '0.6'}
          strokeDasharray={idx % 4 === 0 ? undefined : '2 2'}
        />
      ))}
      {minorYs.map((v, idx) => (
        <line
          key={`my-${idx}`}
          x1="72"
          y1={sy(v)}
          x2="488"
          y2={sy(v)}
          stroke={idx % 4 === 0 ? '#94A3B8' : '#CBD5E1'}
          strokeWidth={idx % 4 === 0 ? '0.9' : '0.6'}
          strokeDasharray={idx % 4 === 0 ? undefined : '2 2'}
        />
      ))}

      {/* Outer axes box */}
      <rect x="72" y="28" width="416" height="280" fill="none" stroke="#140404" strokeWidth="1.6" />

      {/* Major tick labels: X-axis Flow Rate */}
      {majorXs.map((q) => (
        <g key={`tx-${q}`}>
          <line x1={sx(q)} y1="308" x2={sx(q)} y2="303" stroke="#140404" strokeWidth="1.2" />
          <text x={sx(q)} y="325" textAnchor="middle" fill="#140404" fontSize="11" fontWeight="600">
            {q.toFixed(2)}
          </text>
        </g>
      ))}
      <text x="280" y="350" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
        Flow Rate (m³/s)
      </text>

      {/* Major tick labels: Left Y-axis Head (m) */}
      {majorYs.map((v) => (
        <g key={`tyl-${v}`}>
          <line x1="72" y1={sy(v)} x2="77" y2={sy(v)} stroke="#140404" strokeWidth="1.2" />
          <text x="64" y={sy(v) + 4} textAnchor="end" fill="#140404" fontSize="11" fontWeight="600">
            {v.toFixed(1)}
          </text>
        </g>
      ))}
      <text
        x="22"
        y="168"
        textAnchor="middle"
        fill="#1D4ED8"
        fontSize="12.5"
        fontWeight="700"
        transform="rotate(-90 22 168)"
      >
        Head (m)
      </text>

      {/* Major tick labels: Right Y-axis Efficiency (%) */}
      {majorYs.map((v) => (
        <g key={`tyr-${v}`}>
          <line x1="483" y1={sy(v)} x2="488" y2={sy(v)} stroke="#140404" strokeWidth="1.2" />
          <text x="496" y={sy(v) + 4} textAnchor="start" fill="#140404" fontSize="11" fontWeight="600">
            {v}
          </text>
        </g>
      ))}
      <text
        x="544"
        y="168"
        textAnchor="middle"
        fill="#047857"
        fontSize="12.5"
        fontWeight="700"
        transform="rotate(-90 544 168)"
      >
        Efficiency (%)
      </text>

      {/* Pump Characteristic Curves */}
      <polyline
        points={FIG6_HEAD_POINTS}
        fill="none"
        stroke="#1D4ED8"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polyline
        points={FIG6_EFF_POINTS}
        fill="none"
        stroke="#059669"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Compact legend inside top-right empty grid space */}
      <rect x="366" y="38" width="112" height="44" rx="6" fill="#FFFFFF" fillOpacity="0.94" stroke="#CBD5E1" strokeWidth="1" />
      <line x1="376" y1="53" x2="398" y2="53" stroke="#1D4ED8" strokeWidth="2.4" />
      <text x="404" y="57" fill="#140404" fontSize="10.5" fontWeight="600">
        Head (m)
      </text>
      <line x1="376" y1="71" x2="398" y2="71" stroke="#059669" strokeWidth="2.4" />
      <text x="404" y="75" fill="#140404" fontSize="10.5" fontWeight="600">
        Efficiency (%)
      </text>
    </svg>
  );
}
