import type { DiagramComponentProps } from '../../types';

function heightClass(size: DiagramComponentProps['size']) {
  if (size === 'large') return 'max-h-[72vh] w-auto max-w-full';
  if (size === 'compact') return 'max-h-[230px] w-auto max-w-full';
  if (size === 'option') return 'max-h-[110px] w-auto max-w-full';
  return 'max-h-[340px] w-auto max-w-full';
}

const FIG4_HEAD_POINTS =
  '80.0,210.0 90.0,210.1 100.0,210.2 110.0,210.3 120.0,210.5 130.0,210.7 140.0,210.9 150.0,211.1 160.0,211.4 170.0,211.8 180.0,212.3 190.0,212.8 200.0,213.5 210.0,214.2 220.0,215.0 230.0,215.9 240.0,217.0 250.0,218.1 260.0,219.3 270.0,220.6 280.0,222.0 290.0,223.5 300.0,225.1 310.0,226.8 320.0,228.6 330.0,230.4 340.0,232.2 350.0,234.0 360.0,235.9 370.0,237.9 380.0,239.9 390.0,241.9 400.0,244.1 410.0,246.4 420.0,248.7 430.0,251.2 440.0,253.7 450.0,256.2 460.0,258.8 470.0,261.4 480.0,264.0';

const FIG4_EFF_POINTS =
  '80.0,342.0 90.0,323.9 100.0,306.0 110.0,288.4 120.0,271.5 130.0,255.3 140.0,240.0 150.0,225.4 160.0,211.5 170.0,198.4 180.0,186.0 190.0,174.4 200.0,163.5 210.0,153.4 220.0,144.0 230.0,135.3 240.0,127.5 250.0,120.5 260.0,114.3 270.0,109.2 280.0,105.0 290.0,101.7 300.0,98.5 310.0,95.7 320.0,94.2 330.0,94.4 340.0,96.1 350.0,99.0 360.0,102.6 370.0,106.6 380.0,111.0 390.0,115.7 400.0,120.6 410.0,125.8 420.0,131.2 430.0,136.8 440.0,142.5 450.0,148.4 460.0,154.4 470.0,160.4 480.0,166.5';

export function Ce1023_2015Diagram({ id, size = 'question' }: DiagramComponentProps) {
  const cls = `mx-auto ${heightClass(size)}`;

  if (id === 'ce14-fig1') {
    return (
      <svg
        viewBox="0 0 400 278"
        className={cls}
        fill="none"
        role="img"
        aria-label="Rectangular tank 4 m by 2 m filled with 0.8 m of oil above 0.7 m of water"
      >
        <defs>
          <marker id="ce14-f1-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M8 1.5 L2 5 L8 8.5 Z" fill="#140404" />
          </marker>
          <marker id="ce14-f1-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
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
          markerStart="url(#ce14-f1-s)"
          markerEnd="url(#ce14-f1-e)"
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
          markerStart="url(#ce14-f1-s)"
          markerEnd="url(#ce14-f1-e)"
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
          markerStart="url(#ce14-f1-s)"
          markerEnd="url(#ce14-f1-e)"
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
          markerStart="url(#ce14-f1-s)"
          markerEnd="url(#ce14-f1-e)"
        />
        <text x="344" y="149" fill="#140404" fontSize="12" fontWeight="700">
          0.7 m
        </text>
      </svg>
    );
  }

  if (id === 'ce14-fig2') {
    return (
      <svg
        viewBox="0 0 430 264"
        className={cls}
        fill="none"
        role="img"
        aria-label="45 degree circular sector gate of radius 4.2 m hinged at the water surface level on a dam spillway"
      >
        <defs>
          <pattern id="ce14-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="7" stroke="#475569" strokeWidth="1.5" />
          </pattern>
          <marker id="ce14-f2-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M8 1.5 L2 5 L8 8.5 Z" fill="#140404" />
          </marker>
          <marker id="ce14-f2-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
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
        <rect x="206.9" y="179.1" width="42" height="63" fill="url(#ce14-hatch)" stroke="#140404" strokeWidth="1.8" />

        {/* 45 degree angle arc inside sector near hinge */}
        <path
          d="M276 66 A44 44 0 0 0 288.9 97.1"
          stroke="#140404"
          strokeWidth="1.4"
          markerStart="url(#ce14-f2-s)"
          markerEnd="url(#ce14-f2-e)"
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
          markerStart="url(#ce14-f2-s)"
          markerEnd="url(#ce14-f2-e)"
        />
        <rect x="218" y="27" width="44" height="19" fill="#FFFFFF" />
        <text x="240" y="42" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
          4.2 m
        </text>
      </svg>
    );
  }

  if (id === 'ce14-fig3') {
    return (
      <svg
        viewBox="0 0 462 224"
        className={cls}
        fill="none"
        role="img"
        aria-label="Rectangular plan view of floating tank 20 m by 6 m with axes X-X and Y-Y, center O, point A at 2 m along Y, and point B at 6 m along X"
      >
        <defs>
          <marker id="ce14-f3-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M8 1.5 L2 5 L8 8.5 Z" fill="#140404" />
          </marker>
          <marker id="ce14-f3-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M2 1.5 L8 5 L2 8.5 Z" fill="#140404" />
          </marker>
        </defs>

        {/* Rectangular waterplane area (20 m x 6 m) */}
        <rect x="66" y="72" width="280" height="96" fill="#EFF6FF" stroke="#140404" strokeWidth="2" />

        {/* Principal axes X-X and Y-Y */}
        <line x1="40" y1="120" x2="424" y2="120" stroke="#140404" strokeWidth="1.3" strokeDasharray="4 3" />
        <line x1="206" y1="28" x2="206" y2="196" stroke="#140404" strokeWidth="1.3" strokeDasharray="4 3" />
        <text x="27" y="124" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
          X
        </text>
        <text x="437" y="124" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
          X
        </text>
        <text x="206" y="20" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
          Y
        </text>
        <text x="206" y="212" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
          Y
        </text>

        {/* Top half-length dimensions: 10 m and 10 m */}
        <line x1="66" y1="70" x2="66" y2="42" stroke="#64748B" strokeWidth="1.1" />
        <line x1="346" y1="70" x2="346" y2="42" stroke="#64748B" strokeWidth="1.1" />
        <line
          x1="69"
          y1="48"
          x2="203"
          y2="48"
          stroke="#140404"
          strokeWidth="1.3"
          markerStart="url(#ce14-f3-s)"
          markerEnd="url(#ce14-f3-e)"
        />
        <text x="136" y="40" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="700">
          10 m
        </text>
        <line
          x1="209"
          y1="48"
          x2="343"
          y2="48"
          stroke="#140404"
          strokeWidth="1.3"
          markerStart="url(#ce14-f3-s)"
          markerEnd="url(#ce14-f3-e)"
        />
        <text x="276" y="40" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="700">
          10 m
        </text>

        {/* Right half-width dimensions: 3 m and 3 m */}
        <line x1="348" y1="72" x2="390" y2="72" stroke="#64748B" strokeWidth="1.1" />
        <line x1="348" y1="168" x2="390" y2="168" stroke="#64748B" strokeWidth="1.1" />
        <line
          x1="380"
          y1="75"
          x2="380"
          y2="117"
          stroke="#140404"
          strokeWidth="1.3"
          markerStart="url(#ce14-f3-s)"
          markerEnd="url(#ce14-f3-e)"
        />
        <text x="390" y="100" fill="#140404" fontSize="12" fontWeight="700">
          3 m
        </text>
        <line
          x1="380"
          y1="123"
          x2="380"
          y2="165"
          stroke="#140404"
          strokeWidth="1.3"
          markerStart="url(#ce14-f3-s)"
          markerEnd="url(#ce14-f3-e)"
        />
        <text x="390" y="148" fill="#140404" fontSize="12" fontWeight="700">
          3 m
        </text>

        {/* Points O, A (2 m above O), B (6 m right of O) */}
        <circle cx="206" cy="120" r="3.5" fill="#140404" />
        <text x="194" y="136" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="700">
          O
        </text>

        <circle cx="206" cy="88" r="4" fill="#2563EB" />
        <text x="218" y="92" fill="#1D4ED8" fontSize="12" fontWeight="700">
          A
        </text>
        <line x1="184" y1="88" x2="206" y2="88" stroke="#64748B" strokeWidth="1" />
        <line
          x1="190"
          y1="91"
          x2="190"
          y2="117"
          stroke="#2563EB"
          strokeWidth="1.3"
          markerStart="url(#ce14-f3-s)"
          markerEnd="url(#ce14-f3-e)"
        />
        <text x="171" y="108" textAnchor="middle" fill="#1D4ED8" fontSize="11.5" fontWeight="700">
          2 m
        </text>

        <circle cx="290" cy="120" r="4" fill="#DC2626" />
        <text x="290" y="110" textAnchor="middle" fill="#B91C1C" fontSize="12" fontWeight="700">
          B
        </text>
        <line x1="290" y1="120" x2="290" y2="150" stroke="#64748B" strokeWidth="1" />
        <line
          x1="209"
          y1="144"
          x2="287"
          y2="144"
          stroke="#DC2626"
          strokeWidth="1.3"
          markerStart="url(#ce14-f3-s)"
          markerEnd="url(#ce14-f3-e)"
        />
        <text x="248" y="139" textAnchor="middle" fill="#B91C1C" fontSize="11.5" fontWeight="700">
          6 m
        </text>
      </svg>
    );
  }

  // ce14-fig4: Centrifugal pump characteristic curves (Head & Efficiency vs Flow Rate)
  const majorXs = [0, 0.04, 0.08, 0.12, 0.16, 0.2];
  const minorXs = Array.from({ length: 51 }, (_, i) => i * 0.004);
  const majorHeads = [0, 25, 50, 75, 100, 125, 150, 175, 200, 225, 250];
  const minorHeads = Array.from({ length: 51 }, (_, i) => i * 5);

  const sx = (q: number) => 80 + (q / 0.2) * 400;
  const syH = (h: number) => 342 - (h / 250) * 300;

  return (
    <svg
      viewBox="0 0 564 396"
      className={cls}
      fill="none"
      role="img"
      aria-label="Pump Characteristic Curves plotting Head (m) from 110 m at 0 m3/s down to 65 m at 0.20 m3/s, and Efficiency (%) peaking at about 82.6% at 0.12 m3/s"
    >
      {/* Chart title */}
      <text x="280" y="24" textAnchor="middle" fill="#140404" fontSize="14" fontWeight="700">
        Pump Characteristic Curves
      </text>

      {/* Plot frame background */}
      <rect x="80" y="42" width="400" height="300" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />

      {/* Vertical gridlines */}
      {minorXs.map((q, idx) => (
        <line
          key={`mx-${idx}`}
          x1={sx(q)}
          y1="42"
          x2={sx(q)}
          y2="342"
          stroke={idx % 10 === 0 ? '#64748B' : idx % 5 === 0 ? '#94A3B8' : '#CBD5E1'}
          strokeWidth={idx % 10 === 0 ? '0.95' : idx % 5 === 0 ? '0.75' : '0.5'}
        />
      ))}

      {/* Horizontal gridlines */}
      {minorHeads.map((h, idx) => (
        <line
          key={`my-${idx}`}
          x1="80"
          y1={syH(h)}
          x2="480"
          y2={syH(h)}
          stroke={idx % 5 === 0 ? '#64748B' : '#CBD5E1'}
          strokeWidth={idx % 5 === 0 ? '0.95' : '0.5'}
        />
      ))}

      {/* Outer axes box */}
      <rect x="80" y="42" width="400" height="300" fill="none" stroke="#140404" strokeWidth="1.6" />

      {/* Major tick labels: X-axis Flow Rate */}
      {majorXs.map((q) => (
        <g key={`tx-${q}`}>
          <line x1={sx(q)} y1="342" x2={sx(q)} y2="337" stroke="#140404" strokeWidth="1.2" />
          <text x={sx(q)} y="359" textAnchor="middle" fill="#140404" fontSize="11" fontWeight="600">
            {q === 0 ? '0' : q === 0.2 ? '0.2' : q.toFixed(2)}
          </text>
        </g>
      ))}
      <text x="280" y="382" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
        Flow Rate in m³/s
      </text>

      {/* Major tick labels: Left Y-axis Head (m) & Right Y-axis Efficiency (%) */}
      {majorHeads.map((h, idx) => {
        const eff = idx * 10;
        const y = syH(h);
        return (
          <g key={`ty-${h}`}>
            <line x1="80" y1={y} x2="85" y2={y} stroke="#140404" strokeWidth="1.2" />
            <text x="72" y={y + 4} textAnchor="end" fill="#140404" fontSize="11" fontWeight="600">
              {h}
            </text>
            <line x1="475" y1={y} x2="480" y2={y} stroke="#140404" strokeWidth="1.2" />
            <text x="488" y={y + 4} textAnchor="start" fill="#140404" fontSize="11" fontWeight="600">
              {eff}
            </text>
          </g>
        );
      })}

      <text
        x="22"
        y="192"
        textAnchor="middle"
        fill="#1D4ED8"
        fontSize="12.5"
        fontWeight="700"
        transform="rotate(-90 22 192)"
      >
        Head (m)
      </text>
      <text
        x="542"
        y="192"
        textAnchor="middle"
        fill="#047857"
        fontSize="12.5"
        fontWeight="700"
        transform="rotate(-90 542 192)"
      >
        Efficiency (%)
      </text>

      {/* Pump Characteristic Curves */}
      <polyline
        points={FIG4_HEAD_POINTS}
        fill="none"
        stroke="#1D4ED8"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polyline
        points={FIG4_EFF_POINTS}
        fill="none"
        stroke="#059669"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Compact legend inside top-left empty grid space */}
      <rect x="92" y="52" width="116" height="44" rx="6" fill="#FFFFFF" fillOpacity="0.94" stroke="#CBD5E1" strokeWidth="1" />
      <line x1="102" y1="67" x2="124" y2="67" stroke="#1D4ED8" strokeWidth="2.4" />
      <text x="130" y="71" fill="#140404" fontSize="10.5" fontWeight="600">
        Head (m)
      </text>
      <line x1="102" y1="85" x2="124" y2="85" stroke="#059669" strokeWidth="2.4" />
      <text x="130" y="89" fill="#140404" fontSize="10.5" fontWeight="600">
        Efficiency (%)
      </text>
    </svg>
  );
}
