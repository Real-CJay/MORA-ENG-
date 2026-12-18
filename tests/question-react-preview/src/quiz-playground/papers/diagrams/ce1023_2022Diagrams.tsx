import type { DiagramComponentProps } from '../../types';

function heightClass(size: DiagramComponentProps['size']) {
  if (size === 'large') return 'max-h-[72vh] w-auto max-w-full';
  if (size === 'compact') return 'max-h-[230px] w-auto max-w-full';
  if (size === 'option') return 'max-h-[110px] w-auto max-w-full';
  return 'max-h-[340px] w-auto max-w-full';
}

const FIG4_HEAD_POINTS =
  '76.0,187.6 116.0,188.4 156.0,189.7 196.0,191.6 236.0,194.3 276.0,198.2 316.0,203.2 356.0,209.4 396.0,216.5 436.0,223.8 476.0,231.3';

const FIG4_EFF_POINTS =
  '76.0,302.0 96.0,270.8 116.0,240.9 136.0,213.6 156.0,189.7 176.0,168.9 196.0,150.7 216.0,134.3 236.0,120.0 256.0,107.5 276.0,97.6 296.0,90.9 316.0,88.3 326.0,88.0 336.0,88.8 356.0,93.5 376.0,100.5 396.0,109.1 416.0,118.4 436.0,128.3 456.0,138.2 476.0,148.6';

export function Ce1023_2022Diagram({ id, size = 'question' }: DiagramComponentProps) {
  const cls = `mx-auto ${heightClass(size)}`;

  if (id === 'ce21-fig1') {
    return (
      <svg
        viewBox="0 0 380 264"
        className={cls}
        fill="none"
        role="img"
        aria-label="Asymmetric U-tube manometer with a wide left reservoir and narrow right limb showing depression delta h below datum and rise h above datum"
      >
        <defs>
          <pattern id="ce21-f1-stipple" width="8" height="8" patternUnits="userSpaceOnUse">
            <rect width="8" height="8" fill="#CBD5E1" />
            <circle cx="2.5" cy="2.5" r="1" fill="#64748B" />
            <circle cx="6.5" cy="6.5" r="1" fill="#64748B" />
          </pattern>
          <marker id="ce21-f1-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M8 1.5 L2 5 L8 8.5 Z" fill="#140404" />
          </marker>
          <marker id="ce21-f1-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M2 1.5 L8 5 L2 8.5 Z" fill="#140404" />
          </marker>
        </defs>

        {/* Manometer liquid continuous fill */}
        <path
          d="M66 138 L188 138 L188 168 L134 168 L134 226 L266 226 L266 56 L280 56 L280 240 L120 240 L120 168 L66 168 Z"
          fill="url(#ce21-f1-stipple)"
        />

        {/* Manometer liquid menisci */}
        <line x1="66" y1="138" x2="188" y2="138" stroke="#140404" strokeWidth="1.6" />
        <line x1="266" y1="56" x2="280" y2="56" stroke="#140404" strokeWidth="1.6" />

        {/* Outer glass wall */}
        <polyline
          points="66,92 66,168 120,168 120,240 280,240 280,28"
          stroke="#140404"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Inner glass wall */}
        <polyline
          points="188,92 188,168 134,168 134,226 266,226 266,28"
          stroke="#140404"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Initial zero-pressure horizontal datum line */}
        <line x1="36" y1="114" x2="324" y2="114" stroke="#140404" strokeWidth="1.4" strokeDasharray="5 4" />

        {/* Left depression delta-h dimension */}
        <line x1="188" y1="138" x2="220" y2="138" stroke="#64748B" strokeWidth="1.1" />
        <line
          x1="208"
          y1="117"
          x2="208"
          y2="135"
          stroke="#140404"
          strokeWidth="1.3"
          markerStart="url(#ce21-f1-s)"
          markerEnd="url(#ce21-f1-e)"
        />
        <text x="220" y="131" fill="#140404" fontSize="13" fontWeight="700" fontStyle="italic">
          Δh
        </text>

        {/* Right rise h dimension */}
        <line x1="280" y1="56" x2="316" y2="56" stroke="#64748B" strokeWidth="1.1" />
        <line
          x1="306"
          y1="59"
          x2="306"
          y2="111"
          stroke="#140404"
          strokeWidth="1.4"
          markerStart="url(#ce21-f1-s)"
          markerEnd="url(#ce21-f1-e)"
        />
        <text x="318" y="90" fill="#140404" fontSize="14" fontWeight="700" fontStyle="italic">
          h
        </text>
      </svg>
    );
  }

  if (id === 'ce21-fig2') {
    return (
      <svg
        viewBox="0 0 340 272"
        className={cls}
        fill="none"
        role="img"
        aria-label="Vertical gate supporting water on its left side to a depth of 7.2 m above a horizontal floor"
      >
        <defs>
          <pattern id="ce21-f2-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="7" stroke="#475569" strokeWidth="1.5" />
          </pattern>
          <marker id="ce21-f2-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M8 1.5 L2 5 L8 8.5 Z" fill="#140404" />
          </marker>
          <marker id="ce21-f2-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M2 1.5 L8 5 L2 8.5 Z" fill="#140404" />
          </marker>
        </defs>

        {/* Water body on left of gate */}
        <rect x="78" y="54" width="166" height="176" fill="#DBEAFE" fillOpacity="0.72" />

        {/* Free water surface line & symbol */}
        <line x1="78" y1="54" x2="244" y2="54" stroke="#1D4ED8" strokeWidth="2" />
        <polygon points="174,54 167,42 181,42" fill="#1D4ED8" />
        <line x1="164" y1="60" x2="236" y2="60" stroke="#1D4ED8" strokeWidth="1.2" strokeDasharray="4 3" />
        <line x1="170" y1="65" x2="232" y2="65" stroke="#1D4ED8" strokeWidth="1.1" strokeDasharray="4 3" />
        <line x1="176" y1="70" x2="228" y2="70" stroke="#1D4ED8" strokeWidth="1" strokeDasharray="3 3" />

        {/* Vertical gate plate */}
        <line x1="244" y1="54" x2="244" y2="230" stroke="#140404" strokeWidth="2.8" />
        <text
          x="231"
          y="148"
          textAnchor="middle"
          fill="#140404"
          fontSize="13.5"
          fontWeight="700"
          transform="rotate(-90 231 148)"
        >
          Gate
        </text>

        {/* Horizontal hatched floor */}
        <rect x="78" y="230" width="170" height="16" fill="url(#ce21-f2-hatch)" />
        <line x1="78" y1="230" x2="248" y2="230" stroke="#140404" strokeWidth="2" />

        {/* Left depth dimension: 7.2 m */}
        <line
          x1="124"
          y1="57"
          x2="124"
          y2="227"
          stroke="#140404"
          strokeWidth="1.4"
          markerStart="url(#ce21-f2-s)"
          markerEnd="url(#ce21-f2-e)"
        />
        <rect x="98" y="132" width="52" height="22" rx="3" fill="#DBEAFE" />
        <text x="124" y="148" textAnchor="middle" fill="#140404" fontSize="13.5" fontWeight="700">
          7.2 m
        </text>
      </svg>
    );
  }

  if (id === 'ce21-fig3') {
    return (
      <svg
        viewBox="0 0 460 250"
        className={cls}
        fill="none"
        role="img"
        aria-label="Cylindrical gate of diameter 2 m resting on a horizontal floor with 2 m depth of water on the left side and 1 m depth of water on the right side"
      >
        <defs>
          <pattern id="ce21-f3-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="7" stroke="#475569" strokeWidth="1.5" />
          </pattern>
          <marker id="ce21-f3-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M8 1.5 L2 5 L8 8.5 Z" fill="#140404" />
          </marker>
          <marker id="ce21-f3-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M2 1.5 L8 5 L2 8.5 Z" fill="#140404" />
          </marker>
        </defs>

        {/* Left water body (depth 2 m up to top of cylinder) */}
        <path
          d="M36 52 L222 52 A74 74 0 0 0 222 200 L36 200 Z"
          fill="#DBEAFE"
          fillOpacity="0.72"
        />

        {/* Right water body (depth 1 m up to mid-height of cylinder) */}
        <path
          d="M296 126 L420 126 L420 200 L222 200 A74 74 0 0 0 296 126 Z"
          fill="#BFDBFE"
          fillOpacity="0.68"
        />

        {/* Cylindrical gate body */}
        <circle cx="222" cy="126" r="74" fill="#F8FAFC" stroke="#140404" strokeWidth="2.2" />
        {/* Vertical centerline inside cylinder */}
        <line x1="222" y1="52" x2="222" y2="200" stroke="#140404" strokeWidth="1.2" />

        {/* Left water free-surface line & ripple symbol */}
        <line x1="36" y1="52" x2="222" y2="52" stroke="#1D4ED8" strokeWidth="2" />
        <polygon points="74,52 67,40 81,40" fill="#1D4ED8" />
        <line x1="40" y1="58" x2="178" y2="58" stroke="#1D4ED8" strokeWidth="1.15" strokeDasharray="4 3" />
        <line x1="40" y1="63" x2="170" y2="63" stroke="#1D4ED8" strokeWidth="1.1" strokeDasharray="4 3" />
        <line x1="40" y1="68" x2="162" y2="68" stroke="#1D4ED8" strokeWidth="1" strokeDasharray="3 3" />

        {/* Right water free-surface line & ripple symbol */}
        <line x1="296" y1="126" x2="420" y2="126" stroke="#1D4ED8" strokeWidth="2" />
        <polygon points="402,126 395,114 409,114" fill="#1D4ED8" />
        <line x1="298" y1="132" x2="416" y2="132" stroke="#1D4ED8" strokeWidth="1.15" strokeDasharray="4 3" />
        <line x1="296" y1="137" x2="416" y2="137" stroke="#1D4ED8" strokeWidth="1.1" strokeDasharray="4 3" />
        <line x1="293" y1="142" x2="416" y2="142" stroke="#1D4ED8" strokeWidth="1" strokeDasharray="3 3" />

        {/* Horizontal hatched floor */}
        <rect x="36" y="200" width="386" height="16" fill="url(#ce21-f3-hatch)" />
        <line x1="36" y1="200" x2="422" y2="200" stroke="#140404" strokeWidth="2" />

        {/* Left depth dimension: 2 m */}
        <line
          x1="92"
          y1="55"
          x2="92"
          y2="197"
          stroke="#140404"
          strokeWidth="1.4"
          markerStart="url(#ce21-f3-s)"
          markerEnd="url(#ce21-f3-e)"
        />
        <rect x="73" y="116" width="38" height="21" rx="3" fill="#DBEAFE" />
        <text x="92" y="131" textAnchor="middle" fill="#140404" fontSize="13.5" fontWeight="700">
          2 m
        </text>

        {/* Right depth dimension: 1 m */}
        <line
          x1="376"
          y1="129"
          x2="376"
          y2="197"
          stroke="#140404"
          strokeWidth="1.4"
          markerStart="url(#ce21-f3-s)"
          markerEnd="url(#ce21-f3-e)"
        />
        <rect x="357" y="153" width="38" height="21" rx="3" fill="#BFDBFE" />
        <text x="376" y="168" textAnchor="middle" fill="#140404" fontSize="13.5" fontWeight="700">
          1 m
        </text>
      </svg>
    );
  }

  if (id === 'ce21-fig4') {
    const majorXs = [0, 0.04, 0.08, 0.12, 0.16, 0.2];
    const minorXs = Array.from({ length: 51 }, (_, i) => i * 0.004);
    const majorHeads = [0, 25, 50, 75, 100, 125, 150, 175, 200, 225, 250];
    const minorHeads = Array.from({ length: 51 }, (_, i) => i * 5);

    const sx = (q: number) => 76 + (q / 0.2) * 400;
    const sy = (h: number) => 302 - (h / 250) * 260;

    return (
      <svg
        viewBox="0 0 564 374"
        className={cls}
        fill="none"
        role="img"
        aria-label="Pump characteristic curves plotting Head (m) from 110 m at 0 m3/s down to 68 m at 0.20 m3/s, and Efficiency (%) peaking at approximately 82 percent near 0.12 m3/s"
      >
        {/* Chart Title */}
        <text x="276" y="24" textAnchor="middle" fill="#140404" fontSize="14.5" fontWeight="700">
          Pump Characteristic Curves
        </text>
        <line x1="184" y1="28" x2="368" y2="28" stroke="#140404" strokeWidth="1.2" />

        {/* Plot frame background */}
        <rect x="76" y="42" width="400" height="260" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />

        {/* Vertical gridlines (50 minor intervals of 0.004 m3/s) */}
        {minorXs.map((q, idx) => {
          const isMajor = idx % 10 === 0;
          const isMid = idx % 5 === 0 && !isMajor;
          return (
            <line
              key={`vx-${idx}`}
              x1={sx(q)}
              y1="42"
              x2={sx(q)}
              y2="302"
              stroke={isMajor ? '#64748B' : isMid ? '#94A3B8' : '#CBD5E1'}
              strokeWidth={isMajor ? '1.1' : isMid ? '0.8' : '0.55'}
            />
          );
        })}

        {/* Horizontal gridlines (50 minor intervals of 5 m head / 2% efficiency) */}
        {minorHeads.map((h, idx) => {
          const isMajor = idx % 5 === 0;
          return (
            <line
              key={`hy-${idx}`}
              x1="76"
              y1={sy(h)}
              x2="476"
              y2={sy(h)}
              stroke={isMajor ? '#64748B' : '#CBD5E1'}
              strokeWidth={isMajor ? '1.1' : '0.55'}
              strokeDasharray={isMajor ? undefined : '2 2'}
            />
          );
        })}

        {/* Outer axes frame */}
        <rect x="76" y="42" width="400" height="260" fill="none" stroke="#140404" strokeWidth="1.6" />

        {/* X-axis tick labels */}
        {majorXs.map((q) => (
          <g key={`tx-${q}`}>
            <line x1={sx(q)} y1="302" x2={sx(q)} y2="308" stroke="#140404" strokeWidth="1.3" />
            <text x={sx(q)} y="324" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="600">
              {q === 0 ? '0' : q === 0.2 ? '0.2' : q.toFixed(2)}
            </text>
          </g>
        ))}
        <text x="276" y="352" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
          Flow Rate in m³/s
        </text>

        {/* Left Y-axis tick labels: Head (m) */}
        {majorHeads.map((h) => (
          <g key={`yl-${h}`}>
            <line x1="71" y1={sy(h)} x2="76" y2={sy(h)} stroke="#140404" strokeWidth="1.2" />
            <text x="66" y={sy(h) + 4} textAnchor="end" fill="#140404" fontSize="11" fontWeight="600">
              {h}
            </text>
          </g>
        ))}
        <text
          x="22"
          y="172"
          textAnchor="middle"
          fill="#1D4ED8"
          fontSize="12.5"
          fontWeight="700"
          transform="rotate(-90 22 172)"
        >
          Head (m)
        </text>

        {/* Right Y-axis tick labels: Efficiency (%) */}
        {majorHeads.map((h) => {
          const eff = (h / 250) * 100;
          return (
            <g key={`yr-${eff}`}>
              <line x1="476" y1={sy(h)} x2="481" y2={sy(h)} stroke="#140404" strokeWidth="1.2" />
              <text x="488" y={sy(h) + 4} textAnchor="start" fill="#140404" fontSize="11" fontWeight="600">
                {eff}
              </text>
            </g>
          );
        })}
        <text
          x="540"
          y="172"
          textAnchor="middle"
          fill="#047857"
          fontSize="12.5"
          fontWeight="700"
          transform="rotate(-90 540 172)"
        >
          Efficiency (%)
        </text>

        {/* Pump curves */}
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

        {/* Compact legend in open top-left region */}
        <rect x="86" y="52" width="114" height="44" rx="6" fill="#FFFFFF" fillOpacity="0.94" stroke="#CBD5E1" strokeWidth="1" />
        <line x1="96" y1="67" x2="118" y2="67" stroke="#1D4ED8" strokeWidth="2.4" />
        <text x="124" y="71" fill="#140404" fontSize="10.5" fontWeight="600">
          Head (m)
        </text>
        <line x1="96" y1="85" x2="118" y2="85" stroke="#059669" strokeWidth="2.4" />
        <text x="124" y="89" fill="#140404" fontSize="10.5" fontWeight="600">
          Efficiency (%)
        </text>
      </svg>
    );
  }

  return null;
}
