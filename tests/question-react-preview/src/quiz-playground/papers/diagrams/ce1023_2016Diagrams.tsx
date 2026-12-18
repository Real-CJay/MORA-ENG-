import type { DiagramComponentProps } from '../../types';

function heightClass(size: DiagramComponentProps['size']) {
  if (size === 'large') return 'max-h-[72vh] w-auto max-w-full';
  if (size === 'compact') return 'max-h-[230px] w-auto max-w-full';
  if (size === 'option') return 'max-h-[110px] w-auto max-w-full';
  return 'max-h-[340px] w-auto max-w-full';
}

const FIG3_HEAD_POINTS =
  '76.0,198.8 86.5,198.8 97.0,198.8 107.5,198.8 118.0,198.8 128.5,198.8 139.0,199.0 149.5,199.2 160.0,199.4 170.5,199.7 181.0,200.1 191.5,200.7 202.0,201.3 212.5,201.9 223.0,202.6 233.5,203.5 244.0,204.4 254.5,205.5 265.0,206.9 275.5,208.4 286.0,210.0 296.5,211.7 307.0,213.4 317.5,215.3 328.0,217.2 338.5,219.0 349.0,220.9 359.5,222.9 370.0,224.8 380.5,226.7 391.0,228.5 401.5,230.4 412.0,232.4 422.5,234.5 433.0,236.7 443.5,239.0 454.0,241.4 464.5,243.8 475.0,246.3 485.5,248.8 496.0,251.4';

const FIG3_EFF_POINTS =
  '76.0,322.0 86.5,305.6 97.0,289.5 107.5,273.7 118.0,258.2 128.5,242.6 139.0,227.1 149.5,212.2 160.0,198.8 170.5,186.7 181.0,175.6 191.5,165.2 202.0,155.4 212.5,146.1 223.0,137.3 233.5,129.2 244.0,121.8 254.5,114.7 265.0,107.9 275.5,102.1 286.0,98.0 296.5,95.1 307.0,92.6 317.5,90.8 328.0,90.2 338.5,90.9 349.0,92.7 359.5,95.2 370.0,98.0 380.5,101.5 391.0,106.0 401.5,111.1 412.0,116.2 422.5,121.2 433.0,126.4 443.5,131.8 454.0,137.2 464.5,142.7 475.0,148.2 485.5,153.9 496.0,159.6';

export function Ce1023_2016Diagram({ id, size = 'question' }: DiagramComponentProps) {
  const cls = `mx-auto ${heightClass(size)}`;

  if (id === 'ce15-fig1') {
    return (
      <svg
        viewBox="0 0 436 272"
        className={cls}
        fill="none"
        role="img"
        aria-label="Radial spillway gate comparing Option 1 circular arc of radius 6 m with 60 degree central angle (30 degrees above and below centerline) against Option 2 dashed circular arc with 90 degree central angle (45 degrees above and below centerline) holding back 6 m of water"
      >
        <defs>
          <marker id="ce15-f1-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M8 1.5 L2 5 L8 8.5 Z" fill="#140404" />
          </marker>
          <marker id="ce15-f1-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M2 1.5 L8 5 L2 8.5 Z" fill="#140404" />
          </marker>
          <marker id="ce15-f1-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M2 1.5 L8 5 L2 8.5 Z" fill="#1D4ED8" />
          </marker>
          <pattern id="ce15-f1-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#94A3B8" strokeWidth="1.3" />
          </pattern>
        </defs>

        {/* Water region up to Option 2 dashed arc */}
        <path d="M74 42 L162 42 A118.79 118.79 0 0 0 162 210 L74 210 Z" fill="#DBEAFE" />

        {/* Crescent region between Option 2 (dashed) and Option 1 (solid) */}
        <path d="M162 42 A118.79 118.79 0 0 0 162 210 A168 168 0 0 1 162 42 Z" fill="#BFDBFE" fillOpacity="0.6" />

        {/* Spillway concrete crest block under bottom tip */}
        <rect x="132" y="210" width="60" height="44" fill="#F1F5F9" />
        <rect x="132" y="210" width="60" height="44" fill="url(#ce15-f1-hatch)" />
        <polyline points="132,254 132,210 192,210 192,254" stroke="#140404" strokeWidth="2" strokeLinejoin="miter" />

        {/* Horizontal water surface line + surface triangle symbol */}
        <line x1="74" y1="42" x2="162" y2="42" stroke="#1D4ED8" strokeWidth="1.9" />
        <polygon points="104,42 98,35 110,35" fill="#1D4ED8" />
        <line x1="96" y1="46" x2="112" y2="46" stroke="#1D4ED8" strokeWidth="1.1" />
        <line x1="100" y1="49" x2="108" y2="49" stroke="#1D4ED8" strokeWidth="1" />
        <text x="114" y="26" textAnchor="middle" fill="#1E40AF" fontSize="12.5" fontWeight="700">
          Water Level
        </text>

        {/* Reference vertical chord (light dashed) & horizontal centerline */}
        <line x1="162" y1="42" x2="162" y2="210" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="4 4" />
        <line x1="74" y1="126" x2="314" y2="126" stroke="#475569" strokeWidth="1.3" strokeDasharray="5 4" />

        {/* Option 2 (dashed 90 deg arc + dashed radial arms to C2) */}
        <path
          d="M162 42 A118.79 118.79 0 0 0 162 210"
          stroke="#1D4ED8"
          strokeWidth="2.1"
          strokeDasharray="6 4"
        />
        <line x1="162" y1="42" x2="246" y2="126" stroke="#1D4ED8" strokeWidth="1.7" strokeDasharray="5 4" />
        <line x1="162" y1="210" x2="246" y2="126" stroke="#1D4ED8" strokeWidth="1.7" strokeDasharray="5 4" />
        <circle cx="246" cy="126" r="3.4" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.8" />

        {/* Option 1 (solid 60 deg arc + solid radial arms to C1) */}
        <path d="M162 42 A168 168 0 0 0 162 210" stroke="#140404" strokeWidth="2.4" />
        <line x1="162" y1="42" x2="307.5" y2="126" stroke="#140404" strokeWidth="1.9" />
        <line x1="162" y1="210" x2="307.5" y2="126" stroke="#140404" strokeWidth="1.9" />
        <circle cx="307.5" cy="126" r="3.8" fill="#FFFFFF" stroke="#140404" strokeWidth="1.9" />

        {/* Angle arcs & labels at Option 2 center C2 (45 deg / 45 deg) */}
        <path d="M227.6 107.6 A26 26 0 0 0 227.6 144.4" stroke="#1D4ED8" strokeWidth="1.3" />
        <text x="204" y="116" textAnchor="middle" fill="#1D4ED8" fontSize="11.5" fontWeight="700">
          45°
        </text>
        <text x="204" y="145" textAnchor="middle" fill="#1D4ED8" fontSize="11.5" fontWeight="700">
          45°
        </text>

        {/* Angle arcs & labels at Option 1 center C1 (30 deg / 30 deg) */}
        <path d="M281.5 111.0 A30 30 0 0 0 281.5 141.0" stroke="#140404" strokeWidth="1.3" />
        <text x="263" y="118" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="700">
          30°
        </text>
        <text x="263" y="143" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="700">
          30°
        </text>

        {/* Radius 6 m labels on Option 1 arms */}
        <text x="234" y="72" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
          6 m
        </text>
        <text x="266" y="172" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
          6 m
        </text>

        {/* Callout leader: Option 1 */}
        <polyline
          points="342,68 308,68 278,103"
          stroke="#140404"
          strokeWidth="1.4"
          markerEnd="url(#ce15-f1-e)"
        />
        <text x="348" y="72" fill="#140404" fontSize="12.5" fontWeight="700">
          Option 1
        </text>

        {/* Callout leader: Option 2 */}
        <polyline
          points="342,208 242,208 206,172"
          stroke="#1D4ED8"
          strokeWidth="1.4"
          markerEnd="url(#ce15-f1-blue)"
        />
        <text x="348" y="212" fill="#1D4ED8" fontSize="12.5" fontWeight="700">
          Option 2
        </text>

        {/* Left depth dimensions: 3 m (upper) and 3 m (lower) */}
        <line x1="48" y1="42" x2="72" y2="42" stroke="#64748B" strokeWidth="1.1" />
        <line x1="48" y1="126" x2="72" y2="126" stroke="#64748B" strokeWidth="1.1" />
        <line x1="48" y1="210" x2="72" y2="210" stroke="#64748B" strokeWidth="1.1" />

        <line
          x1="56"
          y1="45"
          x2="56"
          y2="123"
          stroke="#140404"
          strokeWidth="1.3"
          markerStart="url(#ce15-f1-s)"
          markerEnd="url(#ce15-f1-e)"
        />
        <text x="32" y="88" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
          3 m
        </text>

        <line
          x1="56"
          y1="129"
          x2="56"
          y2="207"
          stroke="#140404"
          strokeWidth="1.3"
          markerStart="url(#ce15-f1-s)"
          markerEnd="url(#ce15-f1-e)"
        />
        <text x="32" y="172" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
          3 m
        </text>

        {/* Subtle Water label inside blue zone */}
        <text x="102" y="172" textAnchor="middle" fill="#1E40AF" fontSize="11.5" fontWeight="600" opacity="0.85">
          Water
        </text>
      </svg>
    );
  }

  if (id === 'ce15-fig2') {
    return (
      <svg
        viewBox="0 0 460 286"
        className={cls}
        fill="none"
        role="img"
        aria-label="Inclined Venturimeter with upward oil flow from inlet section 1 to throat section 2, pressure gauges P1 and P2 above, and a differential mercury U-tube manometer below showing meniscus height difference h"
      >
        <defs>
          <marker id="ce15-f2-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M8 1.5 L2 5 L8 8.5 Z" fill="#140404" />
          </marker>
          <marker id="ce15-f2-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M2 1.5 L8 5 L2 8.5 Z" fill="#140404" />
          </marker>
        </defs>

        {/* Oil fill inside upper limbs of differential manometer */}
        <rect x="100.5" y="160" width="9" height="56" fill="#FEF3C7" />
        <rect x="183.5" y="122" width="9" height="56" fill="#FEF3C7" />

        {/* Mercury fill in lower U-bend (lower meniscus on left under 1, higher meniscus on right under 2) */}
        <path
          d="M100.5 216 L100.5 222 A46 46 0 0 0 192.5 222 L192.5 178 L183.5 178 L183.5 222 A37 37 0 0 1 109.5 222 L109.5 216 Z"
          fill="#94A3B8"
        />

        {/* Manometer outer & inner glass walls */}
        <path
          d="M100.5 162 L100.5 222 A46 46 0 0 0 192.5 222 L192.5 123"
          stroke="#140404"
          strokeWidth="1.7"
        />
        <path
          d="M109.5 160 L109.5 222 A37 37 0 0 0 183.5 222 L183.5 126"
          stroke="#140404"
          strokeWidth="1.7"
        />

        {/* Crisp mercury meniscus interface lines */}
        <line x1="100.5" y1="216" x2="109.5" y2="216" stroke="#140404" strokeWidth="1.6" />
        <line x1="183.5" y1="178" x2="192.5" y2="178" stroke="#140404" strokeWidth="1.6" />

        {/* Oil fill inside inclined Venturimeter pipe */}
        <polygon
          points="57.6,131.0 92.0,120.4 172.0,108.5 193.0,102.1 384.0,29.1 398.1,75.0 198.9,121.2 177.9,127.6 104.9,162.5 70.4,173.0"
          fill="#FEF3C7"
        />

        {/* Venturimeter pipe walls */}
        <polyline
          points="57.6,131.0 92.0,120.4 172.0,108.5 193.0,102.1 384.0,29.1"
          stroke="#140404"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <polyline
          points="70.4,173.0 104.9,162.5 177.9,127.6 198.9,121.2 398.1,75.0"
          stroke="#140404"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Inlet and outlet end faces */}
        <line x1="57.6" y1="131.0" x2="70.4" y2="173.0" stroke="#140404" strokeWidth="1.4" strokeDasharray="3 3" />
        <line x1="384.0" y1="29.1" x2="398.1" y2="75.0" stroke="#140404" strokeWidth="1.4" strokeDasharray="3 3" />

        {/* Inclined pipe axis centerline */}
        <line x1="48" y1="156.9" x2="404" y2="48.0" stroke="#475569" strokeWidth="1.2" strokeDasharray="6 4" />

        {/* Section 1 center marker 'x' and label */}
        <line x1="95.4" y1="138.5" x2="101.4" y2="144.5" stroke="#140404" strokeWidth="1.6" />
        <line x1="101.4" y1="138.5" x2="95.4" y2="144.5" stroke="#140404" strokeWidth="1.6" />
        <text x="97" y="133" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="700">
          1
        </text>

        {/* Section 2 (throat) center marker 'x' and label */}
        <line x1="182.8" y1="112.2" x2="188.2" y2="117.6" stroke="#140404" strokeWidth="1.6" />
        <line x1="188.2" y1="112.2" x2="182.8" y2="117.6" stroke="#140404" strokeWidth="1.6" />
        <text x="199" y="96" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="700">
          2
        </text>

        {/* Pressure gauge P1 tapped at inlet (1) */}
        <line x1="92" y1="120.4" x2="92" y2="95" stroke="#140404" strokeWidth="1.7" />
        <circle cx="92" cy="80" r="15" fill="#FFFFFF" stroke="#140404" strokeWidth="1.8" />
        <text x="92" y="84.5" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
          P₁
        </text>

        {/* Pressure gauge P2 tapped at throat (2) */}
        <line x1="182.5" y1="105.3" x2="182.5" y2="80" stroke="#140404" strokeWidth="1.7" />
        <circle cx="182.5" cy="65" r="15" fill="#FFFFFF" stroke="#140404" strokeWidth="1.8" />
        <text x="182.5" y="69.5" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
          P₂
        </text>

        {/* Flow direction arrow + label inside diverging diffuser */}
        <g transform="translate(322, 73) rotate(-17)">
          <polygon
            points="-34,-8 14,-8 14,-14 34,0 14,14 14,8 -34,8"
            fill="#FFFFFF"
            stroke="#1D4ED8"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <text x="-4" y="4" textAnchor="middle" fill="#1D4ED8" fontSize="11.5" fontWeight="700">
            Flow
          </text>
        </g>

        {/* Differential manometer reading h dimension */}
        <line x1="112" y1="216" x2="162" y2="216" stroke="#64748B" strokeWidth="1.1" strokeDasharray="3 2" />
        <line x1="142" y1="178" x2="181" y2="178" stroke="#64748B" strokeWidth="1.1" strokeDasharray="3 2" />
        <line
          x1="152"
          y1="181"
          x2="152"
          y2="213"
          stroke="#140404"
          strokeWidth="1.35"
          markerStart="url(#ce15-f2-s)"
          markerEnd="url(#ce15-f2-e)"
        />
        <text x="137" y="201" textAnchor="middle" fill="#140404" fontSize="13" fontWeight="700">
          h
        </text>

        {/* Clean fluid color legend in open bottom-right corner */}
        <rect x="274" y="196" width="154" height="58" rx="7" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.1" />
        <rect x="286" y="209" width="14" height="12" rx="2" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.1" />
        <text x="308" y="219" fill="#92400E" fontSize="11.5" fontWeight="600">
          Oil (SG = 0.8)
        </text>
        <rect x="286" y="230" width="14" height="12" rx="2" fill="#94A3B8" stroke="#475569" strokeWidth="1.1" />
        <text x="308" y="240" fill="#334155" fontSize="11.5" fontWeight="600">
          Mercury (SG = 13.6)
        </text>
      </svg>
    );
  }

  // ce15-fig3: Pump Characteristic Curves (Head & Efficiency vs Flow Rate)
  const majorXs = [0, 0.04, 0.08, 0.12, 0.16, 0.2];
  const minorXs = Array.from({ length: 26 }, (_, i) => i * 0.008);
  const majorHeads = [0, 25, 50, 75, 100, 125, 150, 175, 200, 225, 250];
  const minorHeads = Array.from({ length: 51 }, (_, i) => i * 5);

  const sx = (q: number) => 76 + (q / 0.2) * 420;
  const sy = (h: number) => 322 - (h / 250) * 280;

  return (
    <svg
      viewBox="0 0 580 390"
      className={cls}
      fill="none"
      role="img"
      aria-label="Pump Characteristic Curves plotting Head (m) from 110 m at 0 m3/s to 63 m at 0.20 m3/s and Efficiency (%) rising from 0% to a peak near 83% at 0.12 m3/s and falling to 58% at 0.20 m3/s"
    >
      {/* Chart title */}
      <text x="286" y="24" textAnchor="middle" fill="#140404" fontSize="14" fontWeight="700">
        Pump Characteristic Curves
      </text>

      {/* Plot area background */}
      <rect x="76" y="42" width="420" height="280" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />

      {/* Vertical gridlines (major every 0.04, minor every 0.008) */}
      {minorXs.map((q, idx) => (
        <line
          key={`vx-${idx}`}
          x1={sx(q)}
          y1="42"
          x2={sx(q)}
          y2="322"
          stroke={idx % 5 === 0 ? '#94A3B8' : '#E2E8F0'}
          strokeWidth={idx % 5 === 0 ? '0.95' : '0.6'}
        />
      ))}

      {/* Horizontal gridlines (major every 25 m / 10%, minor every 5 m / 2%) */}
      {minorHeads.map((h, idx) => (
        <line
          key={`hy-${idx}`}
          x1="76"
          y1={sy(h)}
          x2="496"
          y2={sy(h)}
          stroke={idx % 5 === 0 ? '#94A3B8' : '#E2E8F0'}
          strokeWidth={idx % 5 === 0 ? '0.95' : '0.55'}
        />
      ))}

      {/* Outer axes frame */}
      <rect x="76" y="42" width="420" height="280" fill="none" stroke="#140404" strokeWidth="1.6" />

      {/* X-axis major ticks and labels */}
      {majorXs.map((q) => (
        <g key={`tx-${q}`}>
          <line x1={sx(q)} y1="322" x2={sx(q)} y2="317" stroke="#140404" strokeWidth="1.2" />
          <text x={sx(q)} y="340" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="600">
            {q === 0 ? '0' : q === 0.2 ? '0.2' : q.toFixed(2)}
          </text>
        </g>
      ))}
      <text x="286" y="368" textAnchor="middle" fill="#140404" fontSize="13" fontWeight="700">
        Flow Rate (m³/s)
      </text>

      {/* Left Y-axis: Head (m) */}
      {majorHeads.map((h) => (
        <g key={`tyl-${h}`}>
          <line x1="76" y1={sy(h)} x2="81" y2={sy(h)} stroke="#140404" strokeWidth="1.2" />
          <text x="68" y={sy(h) + 4} textAnchor="end" fill="#140404" fontSize="11" fontWeight="600">
            {h}
          </text>
        </g>
      ))}
      <text
        x="22"
        y="182"
        textAnchor="middle"
        fill="#1D4ED8"
        fontSize="13"
        fontWeight="700"
        transform="rotate(-90 22 182)"
      >
        Head (m)
      </text>

      {/* Right Y-axis: Efficiency (%) */}
      {majorHeads.map((h, idx) => {
        const eff = idx * 10;
        return (
          <g key={`tyr-${eff}`}>
            <line x1="491" y1={sy(h)} x2="496" y2={sy(h)} stroke="#140404" strokeWidth="1.2" />
            <text x="504" y={sy(h) + 4} textAnchor="start" fill="#140404" fontSize="11" fontWeight="600">
              {eff}
            </text>
          </g>
        );
      })}
      <text
        x="556"
        y="182"
        textAnchor="middle"
        fill="#047857"
        fontSize="13"
        fontWeight="700"
        transform="rotate(-90 556 182)"
      >
        Efficiency (%)
      </text>

      {/* Pump Characteristic Curves */}
      <polyline
        points={FIG3_HEAD_POINTS}
        fill="none"
        stroke="#1D4ED8"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polyline
        points={FIG3_EFF_POINTS}
        fill="none"
        stroke="#059669"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Compact legend inside upper-left empty grid area */}
      <rect x="86" y="50" width="118" height="44" rx="6" fill="#FFFFFF" fillOpacity="0.95" stroke="#CBD5E1" strokeWidth="1" />
      <line x1="96" y1="65" x2="118" y2="65" stroke="#1D4ED8" strokeWidth="2.5" />
      <text x="124" y="69" fill="#140404" fontSize="11" fontWeight="600">
        Head (m)
      </text>
      <line x1="96" y1="83" x2="118" y2="83" stroke="#059669" strokeWidth="2.5" />
      <text x="124" y="87" fill="#140404" fontSize="11" fontWeight="600">
        Efficiency (%)
      </text>
    </svg>
  );
}
