import type { DiagramComponentProps } from '../../types';

function heightClass(size: DiagramComponentProps['size']) {
  if (size === 'large') return 'max-h-[72vh] w-auto max-w-full';
  if (size === 'compact') return 'max-h-[230px] w-auto max-w-full';
  if (size === 'option') return 'max-h-[110px] w-auto max-w-full';
  return 'max-h-[340px] w-auto max-w-full';
}

// Pump characteristic curves for Q21-Q24 (Q in [0, 0.20] m3/s, Head in [0, 250] m, Efficiency in [0, 100] %)
const FIG6_HEAD_POINTS =
  '72.0,191.5 82.4,191.2 92.8,190.9 103.2,190.6 113.6,190.5 124.0,190.3 134.4,190.3 144.8,190.3 155.2,190.4 165.6,190.5 176.0,190.7 186.4,191.0 196.8,191.3 207.2,191.7 217.6,192.1 228.0,192.6 238.4,193.2 248.8,193.8 259.2,194.5 269.6,195.2 280.0,196.1 290.4,196.9 300.8,197.9 311.2,198.9 321.6,199.9 332.0,201.1 342.4,202.2 352.8,203.5 363.2,204.8 373.6,206.2 384.0,207.6 394.4,209.1 404.8,210.6 415.2,212.2 425.6,213.9 436.0,215.7 446.4,217.5 456.8,219.3 467.2,221.2 477.6,223.2 488.0,225.3';

const FIG6_EFF_POINTS =
  '72.0,308.0 82.4,294.1 92.8,280.0 103.2,265.7 113.6,251.4 124.0,237.2 134.4,223.2 144.8,209.4 155.2,196.0 165.6,183.1 176.0,170.6 186.4,158.8 196.8,147.7 207.2,137.2 217.6,127.5 228.0,118.6 238.4,110.6 248.8,103.4 259.2,97.1 269.6,91.8 280.0,87.3 290.4,83.7 300.8,81.1 311.2,79.3 321.6,78.4 332.0,78.4 342.4,79.1 352.8,80.6 363.2,82.9 373.6,85.8 384.0,89.4 394.4,93.5 404.8,98.0 415.2,102.9 425.6,108.2 436.0,113.6 446.4,119.1 456.8,124.7 467.2,130.1 477.6,135.2 488.0,140.0';

export function Ce1023_2014Diagram({ id, size = 'question' }: DiagramComponentProps) {
  const cls = `mx-auto ${heightClass(size)}`;

  if (id === 'ce13-fig1') {
    return (
      <svg
        viewBox="0 0 420 286"
        className={cls}
        fill="none"
        role="img"
        aria-label="Inverted U-tube air-water manometer connected between pipe points 1 and 2 with vertical intervals 0.95 m between menisci, 0.4 m above pipe 2, and 0.15 m elevation difference between pipes 1 and 2"
      >
        <defs>
          <marker id="ce13-f1-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M8 1.5 L2 5 L8 8.5 Z" fill="#140404" />
          </marker>
          <marker id="ce13-f1-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M2 1.5 L8 5 L2 8.5 Z" fill="#140404" />
          </marker>
          <pattern id="ce13-air-pat" width="8" height="6" patternUnits="userSpaceOnUse">
            <line x1="1" y1="3" x2="6" y2="3" stroke="#94A3B8" strokeWidth="1" />
          </pattern>
        </defs>

        {/* Air pocket fill inside inverted U-arch (left meniscus y=66 to right meniscus y=148) */}
        <path
          d="M103 66 A77 50 0 0 1 257 66 L257 148 L239 148 L239 66 A59 34 0 0 0 121 66 Z"
          fill="#F8FAFC"
        />
        <path
          d="M103 66 A77 50 0 0 1 257 66 L257 148 L239 148 L239 66 A59 34 0 0 0 121 66 Z"
          fill="url(#ce13-air-pat)"
          fillOpacity="0.65"
        />

        {/* Water column in left leg (y=66 down to pipe 1) */}
        <rect x="103" y="66" width="18" height="148" fill="#BFDBFE" />
        {/* Water column in right leg (y=148 down to pipe 2) */}
        <rect x="239" y="148" width="18" height="40" fill="#BFDBFE" />

        {/* Pipe cross sections 1 and 2 */}
        <circle cx="112" cy="236" r="28" fill="#DBEAFE" stroke="#140404" strokeWidth="1.9" />
        <circle cx="248" cy="206" r="24" fill="#DBEAFE" stroke="#140404" strokeWidth="1.9" />

        {/* Cover pipe-to-tube seam cleanly */}
        <rect x="104" y="202" width="16" height="14" fill="#BFDBFE" />
        <rect x="240" y="176" width="16" height="14" fill="#BFDBFE" />

        {/* Inverted U-tube outer and inner glass walls */}
        <path
          d="M103 209.5 L103 66 A77 50 0 0 1 257 66 L257 183.7"
          stroke="#140404"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <path
          d="M121 209.5 L121 66 A59 34 0 0 1 239 66 L239 183.7"
          stroke="#140404"
          strokeWidth="1.9"
          strokeLinecap="round"
        />

        {/* Crisp air-water meniscus interfaces */}
        <line x1="103" y1="66" x2="121" y2="66" stroke="#1D4ED8" strokeWidth="2.4" />
        <line x1="239" y1="148" x2="257" y2="148" stroke="#1D4ED8" strokeWidth="2.4" />

        {/* Pipe labels */}
        <text x="112" y="241" textAnchor="middle" fill="#140404" fontSize="14" fontWeight="700">
          1
        </text>
        <text x="248" y="211" textAnchor="middle" fill="#140404" fontSize="14" fontWeight="700">
          2
        </text>

        {/* Fluid labels */}
        <line x1="180" y1="26" x2="180" y2="41" stroke="#475569" strokeWidth="1.2" />
        <text x="180" y="54" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="700">
          Air
        </text>
        <text x="72" y="144" textAnchor="middle" fill="#1E40AF" fontSize="12" fontWeight="700">
          Water
        </text>

        {/* Horizontal dashed datum projection lines */}
        <line x1="121" y1="66" x2="328" y2="66" stroke="#64748B" strokeWidth="1.1" strokeDasharray="4 3" />
        <line x1="257" y1="148" x2="328" y2="148" stroke="#64748B" strokeWidth="1.1" strokeDasharray="4 3" />
        <line x1="248" y1="206" x2="328" y2="206" stroke="#64748B" strokeWidth="1.1" strokeDasharray="4 3" />
        <line x1="140" y1="236" x2="328" y2="236" stroke="#64748B" strokeWidth="1.1" strokeDasharray="4 3" />

        {/* Dimension arrows: 0.95 m, 0.4 m, 0.15 m */}
        <line
          x1="316"
          y1="69"
          x2="316"
          y2="145"
          stroke="#140404"
          strokeWidth="1.3"
          markerStart="url(#ce13-f1-s)"
          markerEnd="url(#ce13-f1-e)"
        />
        <text x="328" y="111" fill="#140404" fontSize="12.5" fontWeight="700">
          0.95 m
        </text>

        <line
          x1="316"
          y1="151"
          x2="316"
          y2="203"
          stroke="#140404"
          strokeWidth="1.3"
          markerStart="url(#ce13-f1-s)"
          markerEnd="url(#ce13-f1-e)"
        />
        <text x="328" y="181" fill="#140404" fontSize="12.5" fontWeight="700">
          0.4 m
        </text>

        <line
          x1="316"
          y1="209"
          x2="316"
          y2="233"
          stroke="#140404"
          strokeWidth="1.3"
          markerStart="url(#ce13-f1-s)"
          markerEnd="url(#ce13-f1-e)"
        />
        <text x="328" y="226" fill="#140404" fontSize="12.5" fontWeight="700">
          0.15 m
        </text>
      </svg>
    );
  }

  if (id === 'ce13-fig2') {
    return (
      <svg
        viewBox="0 0 430 286"
        className={cls}
        fill="none"
        role="img"
        aria-label="Water tank with vertical side wall 2.4 m deep above a circular quadrant corner of radius 1.2 m and length 2 m into the page"
      >
        <defs>
          <marker id="ce13-f2-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M8 1.5 L2 5 L8 8.5 Z" fill="#140404" />
          </marker>
          <marker id="ce13-f2-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M2 1.5 L8 5 L2 8.5 Z" fill="#140404" />
          </marker>
          <pattern id="ce13-f2-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="7" stroke="#64748B" strokeWidth="1.3" />
          </pattern>
        </defs>

        {/* Water body inside tank */}
        <path
          d="M92 54 L310 54 L310 244 L168 244 A76 76 0 0 1 92 168 Z"
          fill="#DBEAFE"
          fillOpacity="0.72"
        />

        {/* Structural hatched wall backing outside left & bottom */}
        <path
          d="M74 44 L92 44 L92 168 A76 76 0 0 0 168 244 L310 244 L310 260 L168 260 A92 92 0 0 1 74 168 Z"
          fill="url(#ce13-f2-hatch)"
          fillOpacity="0.45"
        />

        {/* Free water surface line + inverted triangle & ripple bars */}
        <line x1="92" y1="54" x2="314" y2="54" stroke="#1D4ED8" strokeWidth="1.8" />
        <polygon points="274,54 268,45 280,45" fill="#1D4ED8" />
        <line x1="265" y1="59" x2="283" y2="59" stroke="#1D4ED8" strokeWidth="1.3" />
        <line x1="269" y1="63" x2="279" y2="63" stroke="#1D4ED8" strokeWidth="1.1" />

        {/* Tank inner boundary: vertical wall, circular quadrant arc, horizontal base */}
        <path
          d="M92 42 L92 168 A76 76 0 0 0 168 244 L312 244"
          stroke="#140404"
          strokeWidth="2.3"
          strokeLinecap="round"
        />

        {/* Highlight quadrant endpoints */}
        <circle cx="92" cy="168" r="3" fill="#140404" />
        <circle cx="168" cy="244" r="3" fill="#140404" />
        <circle cx="168" cy="168" r="2.6" fill="#475569" />

        {/* Dashed geometric construction lines */}
        <line x1="168" y1="54" x2="168" y2="244" stroke="#475569" strokeWidth="1.2" strokeDasharray="5 4" />
        <line x1="92" y1="168" x2="256" y2="168" stroke="#475569" strokeWidth="1.2" strokeDasharray="5 4" />

        {/* Top horizontal dimension: 1.2 m */}
        <line x1="92" y1="40" x2="92" y2="20" stroke="#64748B" strokeWidth="1.1" />
        <line x1="168" y1="50" x2="168" y2="20" stroke="#64748B" strokeWidth="1.1" />
        <line
          x1="95"
          y1="27"
          x2="165"
          y2="27"
          stroke="#140404"
          strokeWidth="1.3"
          markerStart="url(#ce13-f2-s)"
          markerEnd="url(#ce13-f2-e)"
        />
        <rect x="111" y="16" width="38" height="17" fill="#FFFFFF" />
        <text x="130" y="29" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
          1.2 m
        </text>

        {/* Vertical dimensions: 2.4 m and 1.2 m */}
        <line x1="218" y1="54" x2="256" y2="54" stroke="#64748B" strokeWidth="1.1" />
        <line x1="218" y1="244" x2="256" y2="244" stroke="#64748B" strokeWidth="1.1" />

        <line
          x1="240"
          y1="57"
          x2="240"
          y2="165"
          stroke="#140404"
          strokeWidth="1.3"
          markerStart="url(#ce13-f2-s)"
          markerEnd="url(#ce13-f2-e)"
        />
        <text x="250" y="115" fill="#140404" fontSize="12.5" fontWeight="700">
          2.4 m
        </text>

        <line
          x1="240"
          y1="171"
          x2="240"
          y2="241"
          stroke="#140404"
          strokeWidth="1.3"
          markerStart="url(#ce13-f2-s)"
          markerEnd="url(#ce13-f2-e)"
        />
        <text x="250" y="210" fill="#140404" fontSize="12.5" fontWeight="700">
          1.2 m
        </text>

        {/* Fluid label */}
        <text x="130" y="115" textAnchor="middle" fill="#1E40AF" fontSize="13.5" fontWeight="700">
          Water
        </text>

        {/* Quadrant callout */}
        <polyline points="116,223 92,268 72,268" stroke="#140404" strokeWidth="1.2" fill="none" />
        <text x="12" y="272" textAnchor="start" fill="#140404" fontSize="11.5" fontWeight="700">
          Quadrant
        </text>

        {/* Perpendicular length callout badge (matching the [2 m] box in the paper) */}
        <rect x="318" y="88" width="96" height="44" rx="6" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.2" />
        <text x="366" y="106" textAnchor="middle" fill="#475569" fontSize="10.5" fontWeight="600">
          Length (width)
        </text>
        <text x="366" y="123" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
          L = 2.0 m
        </text>
      </svg>
    );
  }

  if (id === 'ce13-fig3') {
    return (
      <svg
        viewBox="0 0 420 236"
        className={cls}
        fill="none"
        role="img"
        aria-label="Uniform rectangular stainless steel block floating at the horizontal interface between water above and mercury below, with depth a in water and depth b in mercury"
      >
        <defs>
          <marker id="ce13-f3-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M8 1.5 L2 5 L8 8.5 Z" fill="#140404" />
          </marker>
          <marker id="ce13-f3-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M2 1.5 L8 5 L2 8.5 Z" fill="#140404" />
          </marker>
          <pattern id="ce13-steel-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#94A3B8" strokeWidth="1" />
          </pattern>
        </defs>

        {/* Upper water layer */}
        <rect x="34" y="38" width="352" height="78" fill="#DBEAFE" fillOpacity="0.72" />
        {/* Lower mercury layer */}
        <rect x="34" y="116" width="352" height="92" fill="#CBD5E1" fillOpacity="0.82" />

        {/* Water free surface + symbol */}
        <line x1="34" y1="38" x2="386" y2="38" stroke="#1D4ED8" strokeWidth="1.8" />
        <polygon points="88,38 82,29 94,29" fill="#1D4ED8" />
        <line x1="80" y1="43" x2="96" y2="43" stroke="#1D4ED8" strokeWidth="1.2" />
        <line x1="83" y1="47" x2="93" y2="47" stroke="#1D4ED8" strokeWidth="1" />

        {/* Water-Mercury interface line */}
        <line x1="34" y1="116" x2="386" y2="116" stroke="#334155" strokeWidth="1.8" />

        {/* Container bottom & side edges (subtle) */}
        <polyline points="34,28 34,208 386,208 386,28" stroke="#64748B" strokeWidth="1.4" />

        {/* Stainless steel block straddling interface (a = 48 px, b = 54 px => a/b = 0.889) */}
        <rect x="156" y="68" width="104" height="102" fill="#F8FAFC" stroke="#140404" strokeWidth="2.1" />
        <rect x="156" y="68" width="104" height="102" fill="url(#ce13-steel-hatch)" fillOpacity="0.35" />
        <line x1="156" y1="116" x2="260" y2="116" stroke="#475569" strokeWidth="1.2" strokeDasharray="4 3" />

        {/* Steel block label */}
        <rect x="166" y="96" width="84" height="40" rx="4" fill="#FFFFFF" fillOpacity="0.92" />
        <text x="208" y="112" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="700">
          Steel block
        </text>
        <text x="208" y="128" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="600">
          S = 7.65
        </text>

        {/* Fluid labels on left */}
        <text x="88" y="84" textAnchor="middle" fill="#1E40AF" fontSize="13" fontWeight="700">
          Water
        </text>
        <text x="88" y="154" textAnchor="middle" fill="#1E293B" fontSize="13" fontWeight="700">
          Hg
        </text>
        <text x="88" y="172" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="600">
          (S = 13.55)
        </text>

        {/* Dimension arrows on right for a and b */}
        <line x1="264" y1="68" x2="306" y2="68" stroke="#64748B" strokeWidth="1.1" />
        <line x1="264" y1="116" x2="306" y2="116" stroke="#64748B" strokeWidth="1.1" />
        <line x1="264" y1="170" x2="306" y2="170" stroke="#64748B" strokeWidth="1.1" />

        <line
          x1="294"
          y1="71"
          x2="294"
          y2="113"
          stroke="#140404"
          strokeWidth="1.3"
          markerStart="url(#ce13-f3-s)"
          markerEnd="url(#ce13-f3-e)"
        />
        <text x="310" y="96" fill="#140404" fontSize="13.5" fontWeight="700">
          a
        </text>

        <line
          x1="294"
          y1="119"
          x2="294"
          y2="167"
          stroke="#140404"
          strokeWidth="1.3"
          markerStart="url(#ce13-f3-s)"
          markerEnd="url(#ce13-f3-e)"
        />
        <text x="310" y="147" fill="#140404" fontSize="13.5" fontWeight="700">
          b
        </text>
      </svg>
    );
  }

  if (id === 'ce13-fig4') {
    return (
      <svg
        viewBox="0 0 440 252"
        className={cls}
        fill="none"
        role="img"
        aria-label="Horizontal 45 degree converging reducer pipe bend from 20 cm inlet diameter to 15 cm outlet diameter discharging water to the atmosphere with x and y coordinate axes"
      >
        <defs>
          <marker id="ce13-f4-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M8 1.5 L2 5 L8 8.5 Z" fill="#140404" />
          </marker>
          <marker id="ce13-f4-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M2 1.5 L8 5 L2 8.5 Z" fill="#140404" />
          </marker>
          <marker id="ce13-f4-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M2 1.5 L8 5 L2 8.5 Z" fill="#2563EB" />
          </marker>
        </defs>

        {/* Converging 45-deg reducer bend body (water fill) */}
        <path
          d="M84 146 C158 146 210 124 268 68 L295 95 C228 160 166 198 84 198 Z"
          fill="#DBEAFE"
          fillOpacity="0.82"
          stroke="#140404"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Inlet flange cap lines */}
        <line x1="84" y1="138" x2="84" y2="206" stroke="#140404" strokeWidth="2.4" />

        {/* Centerline curve and angle construction lines */}
        <path
          d="M52 172 L152 172 C192 172 224 140 282 82"
          stroke="#475569"
          strokeWidth="1.2"
          strokeDasharray="5 4"
        />
        {/* Extended horizontal reference + back-extended 45-deg line meeting at (192, 172) */}
        <line x1="152" y1="172" x2="278" y2="172" stroke="#64748B" strokeWidth="1.2" strokeDasharray="4 3" />
        <line x1="156" y1="208" x2="294" y2="70" stroke="#64748B" strokeWidth="1.2" strokeDasharray="4 3" />

        {/* 45 degree deflection angle arc at intersection (192, 172) */}
        <path d="M242 172 A50 50 0 0 0 227.4 136.6" stroke="#140404" strokeWidth="1.4" />
        <text x="255" y="156" fill="#140404" fontSize="12.5" fontWeight="700">
          45°
        </text>

        {/* Inlet flow & pressure arrow */}
        <line x1="28" y1="172" x2="78" y2="172" stroke="#2563EB" strokeWidth="2" markerEnd="url(#ce13-f4-blue)" />
        <text x="14" y="132" textAnchor="start" fill="#1D4ED8" fontSize="11.5" fontWeight="700">
          Q = 0.4 m³/s
        </text>
        <text x="48" y="191" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="700">
          p₁A₁
        </text>

        {/* Outlet atmospheric jet arrow */}
        <line x1="285" y1="78" x2="328" y2="35" stroke="#2563EB" strokeWidth="2" markerEnd="url(#ce13-f4-blue)" />
        <text x="342" y="34" fill="#1D4ED8" fontSize="11.5" fontWeight="700">
          Jet to
        </text>
        <text x="342" y="48" fill="#1D4ED8" fontSize="11.5" fontWeight="700">
          atmosphere
        </text>

        {/* Diameter dimensions: D1 = 20 cm and D2 = 15 cm */}
        <line x1="88" y1="210" x2="88" y2="232" stroke="#64748B" strokeWidth="1" />
        <text x="116" y="226" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="700">
          D₁ = 20 cm
        </text>

        <text x="242" y="54" textAnchor="end" fill="#140404" fontSize="12" fontWeight="700">
          D₂ = 15 cm
        </text>
        <line x1="246" y1="54" x2="265" y2="66" stroke="#64748B" strokeWidth="1.1" />

        {/* Coordinate axes (x, y) in bottom-right */}
        <line x1="342" y1="210" x2="394" y2="210" stroke="#140404" strokeWidth="1.5" markerEnd="url(#ce13-f4-e)" />
        <line x1="342" y1="210" x2="342" y2="162" stroke="#140404" strokeWidth="1.5" markerEnd="url(#ce13-f4-e)" />
        <text x="404" y="214" fill="#140404" fontSize="13" fontWeight="700">
          x
        </text>
        <text x="342" y="153" textAnchor="middle" fill="#140404" fontSize="13" fontWeight="700">
          y
        </text>
      </svg>
    );
  }

  if (id === 'ce13-fig5') {
    return (
      <svg
        viewBox="0 0 460 226"
        className={cls}
        fill="none"
        role="img"
        aria-label="180 degree U-bend pipe of diameter 12 cm connected by bolts at flange B on the lower leg, discharging rightward to atmosphere through a 5 cm nozzle at A on the upper leg"
      >
        <defs>
          <marker id="ce13-f5-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M8 1.5 L2 5 L8 8.5 Z" fill="#140404" />
          </marker>
          <marker id="ce13-f5-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M2 1.5 L8 5 L2 8.5 Z" fill="#140404" />
          </marker>
          <marker id="ce13-f5-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M2 1.5 L8 5 L2 8.5 Z" fill="#2563EB" />
          </marker>
        </defs>

        {/* Main supply pipe continuing right of flange B */}
        <rect x="290" y="144" width="66" height="32" fill="#EFF6FF" />
        <line x1="290" y1="144" x2="356" y2="144" stroke="#140404" strokeWidth="1.8" />
        <line x1="290" y1="176" x2="356" y2="176" stroke="#140404" strokeWidth="1.8" />

        {/* 180-deg U-bend + converging nozzle water fill */}
        <path
          d="M276 176 L132 176 A64 64 0 0 1 132 48 L272 48 L302 57 L320 57 L320 71 L302 71 L272 80 L132 80 A32 32 0 0 0 132 144 L276 144 Z"
          fill="#DBEAFE"
          stroke="#140404"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Bolted flange connection at B */}
        <rect x="275" y="132" width="7" height="56" fill="#E2E8F0" stroke="#140404" strokeWidth="1.6" />
        <rect x="282" y="132" width="7" height="56" fill="#E2E8F0" stroke="#140404" strokeWidth="1.6" />
        {/* Top and bottom bolts across flange */}
        <line x1="269" y1="138" x2="295" y2="138" stroke="#140404" strokeWidth="2.4" />
        <line x1="269" y1="182" x2="295" y2="182" stroke="#140404" strokeWidth="2.4" />

        {/* Flow arrows: entering left at B, exiting right at A */}
        <line x1="346" y1="160" x2="298" y2="160" stroke="#2563EB" strokeWidth="2" markerEnd="url(#ce13-f5-blue)" />
        <text x="328" y="134" textAnchor="middle" fill="#1D4ED8" fontSize="11.5" fontWeight="700">
          Q = 0.12 m³/s
        </text>

        <line x1="324" y1="64" x2="394" y2="64" stroke="#2563EB" strokeWidth="2" markerEnd="url(#ce13-f5-blue)" />
        <text x="392" y="52" textAnchor="middle" fill="#1D4ED8" fontSize="11.5" fontWeight="700">
          Atmosphere
        </text>

        {/* Diameter 12 cm dimension on lower pipe */}
        <line x1="188" y1="118" x2="188" y2="141" stroke="#140404" strokeWidth="1.3" markerEnd="url(#ce13-f5-e)" />
        <line x1="188" y1="202" x2="188" y2="179" stroke="#140404" strokeWidth="1.3" markerEnd="url(#ce13-f5-e)" />
        <text x="188" y="164" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="700">
          12 cm
        </text>

        {/* Diameter 5 cm dimension at nozzle A */}
        <line x1="312" y1="30" x2="312" y2="54" stroke="#140404" strokeWidth="1.3" markerEnd="url(#ce13-f5-e)" />
        <line x1="312" y1="98" x2="312" y2="74" stroke="#140404" strokeWidth="1.3" markerEnd="url(#ce13-f5-e)" />
        <text x="322" y="40" fill="#140404" fontSize="12" fontWeight="700">
          5 cm
        </text>

        {/* Section labels A and B */}
        <text x="300" y="96" textAnchor="middle" fill="#140404" fontSize="13.5" fontWeight="700">
          A
        </text>
        <text x="282" y="208" textAnchor="middle" fill="#140404" fontSize="13.5" fontWeight="700">
          B (Bolts)
        </text>
      </svg>
    );
  }

  // ce13-fig6: Centrifugal pump characteristic curves (Head & Efficiency vs Flow Rate)
  const majorXs = [0, 0.04, 0.08, 0.12, 0.16, 0.2];
  const minorXs = Array.from({ length: 21 }, (_, i) => i * 0.01);
  const majorHeadYs = [0, 25, 50, 75, 100, 125, 150, 175, 200, 225, 250];
  const majorEffYs = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

  const sx = (q: number) => 72 + (q / 0.2) * 416;
  const syH = (h: number) => 308 - (h / 250) * 280;
  const syE = (e: number) => 308 - (e / 100) * 280;

  return (
    <svg
      viewBox="0 0 564 366"
      className={cls}
      fill="none"
      role="img"
      aria-label="Centrifugal pump characteristic curves showing Head (m) on the left axis (0 to 250 m) starting around 104 m and dropping to 74 m at 0.20 m3/s, and Efficiency (%) on the right axis (0 to 100%) peaking at 82% at 0.12 m3/s and ending at 60% at 0.20 m3/s"
    >
      {/* Plot frame background */}
      <rect x="72" y="28" width="416" height="280" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />

      {/* Vertical gridlines (major every 0.04, minor every 0.01) */}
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

      {/* Horizontal gridlines (every 25 m / 10%) */}
      {majorHeadYs.map((h, idx) => (
        <line
          key={`my-${idx}`}
          x1="72"
          y1={syH(h)}
          x2="488"
          y2={syH(h)}
          stroke={idx % 2 === 0 ? '#94A3B8' : '#CBD5E1'}
          strokeWidth={idx % 2 === 0 ? '0.9' : '0.65'}
          strokeDasharray={idx % 2 === 0 ? undefined : '2 2'}
        />
      ))}

      {/* Outer axes box */}
      <rect x="72" y="28" width="416" height="280" fill="none" stroke="#140404" strokeWidth="1.6" />

      {/* X-axis tick labels */}
      {majorXs.map((q) => (
        <g key={`tx-${q}`}>
          <line x1={sx(q)} y1="308" x2={sx(q)} y2="303" stroke="#140404" strokeWidth="1.2" />
          <text x={sx(q)} y="325" textAnchor="middle" fill="#140404" fontSize="11" fontWeight="600">
            {q === 0 ? '0' : q.toFixed(2)}
          </text>
        </g>
      ))}
      <text x="280" y="350" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
        Flow rate (m³/s)
      </text>

      {/* Left Y-axis tick labels: Head (m) */}
      {majorHeadYs.map((h) => (
        <g key={`tyl-${h}`}>
          <line x1="72" y1={syH(h)} x2="77" y2={syH(h)} stroke="#140404" strokeWidth="1.2" />
          <text x="64" y={syH(h) + 4} textAnchor="end" fill="#140404" fontSize="10.5" fontWeight="600">
            {h}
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

      {/* Right Y-axis tick labels: Efficiency (%) */}
      {majorEffYs.map((e) => (
        <g key={`tyr-${e}`}>
          <line x1="483" y1={syE(e)} x2="488" y2={syE(e)} stroke="#140404" strokeWidth="1.2" />
          <text x="496" y={syE(e) + 4} textAnchor="start" fill="#140404" fontSize="10.5" fontWeight="600">
            {e}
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
      <rect x="364" y="36" width="114" height="44" rx="6" fill="#FFFFFF" fillOpacity="0.94" stroke="#CBD5E1" strokeWidth="1" />
      <line x1="374" y1="51" x2="396" y2="51" stroke="#1D4ED8" strokeWidth="2.4" />
      <text x="402" y="55" fill="#140404" fontSize="10.5" fontWeight="600">
        Head (m)
      </text>
      <line x1="374" y1="69" x2="396" y2="69" stroke="#059669" strokeWidth="2.4" />
      <text x="402" y="73" fill="#140404" fontSize="10.5" fontWeight="600">
        Efficiency (%)
      </text>
    </svg>
  );
}
