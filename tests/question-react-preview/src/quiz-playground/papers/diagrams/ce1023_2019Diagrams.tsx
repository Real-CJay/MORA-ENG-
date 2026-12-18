import type { DiagramComponentProps } from '../../types';

function heightClass(size: DiagramComponentProps['size']) {
  if (size === 'large') return 'max-h-[72vh] w-auto max-w-full';
  if (size === 'compact') return 'max-h-[230px] w-auto max-w-full';
  if (size === 'option') return 'max-h-[110px] w-auto max-w-full';
  return 'max-h-[340px] w-auto max-w-full';
}

const FIGH_HEAD_POINTS =
  '68.0,50.4 74.0,50.5 80.0,50.7 86.0,51.1 92.0,51.6 98.0,52.3 104.0,53.0 110.0,53.8 116.0,54.7 122.0,55.6 128.0,56.6 134.0,57.7 140.0,59.2 146.0,61.1 152.0,63.1 158.0,65.4 164.0,67.9 170.0,70.5 176.0,73.1 182.0,75.8 188.0,78.4 194.0,81.2 200.0,84.2 206.0,87.4 212.0,90.6 218.0,93.9 224.0,97.0 230.0,100.1 236.0,103.0 242.0,106.1 248.0,109.2 254.0,112.5 260.0,115.8 266.0,119.3 272.0,122.7 278.0,126.3 284.0,129.9 290.0,133.6 296.0,137.3 302.0,141.0 308.0,144.8 314.0,148.6 320.0,152.5 326.0,156.7 332.0,161.0 338.0,165.5 344.0,170.2 350.0,175.0 356.0,180.0 362.0,185.1 368.0,190.4 374.0,195.8 380.0,201.5 386.0,207.2 392.0,213.1 398.0,219.2 404.0,225.5 410.0,231.9 416.0,238.4 422.0,245.1 428.0,252.0';

const FIGH_EFF_POINTS =
  '68.0,308.0 74.0,293.6 80.0,279.6 86.0,266.0 92.0,252.9 98.0,240.2 104.0,228.0 110.0,216.3 116.0,205.2 122.0,194.7 128.0,184.8 134.0,175.3 140.0,166.0 146.0,157.0 152.0,148.3 158.0,139.9 164.0,132.1 170.0,124.7 176.0,118.0 182.0,111.8 188.0,106.4 194.0,101.5 200.0,97.0 206.0,93.3 212.0,90.4 218.0,88.2 224.0,86.0 230.0,84.0 236.0,82.3 242.0,81.0 248.0,80.1 254.0,79.8 260.0,80.1 266.0,81.1 272.0,82.6 278.0,84.6 284.0,87.0 290.0,89.7 296.0,92.5 302.0,95.5 308.0,98.6 314.0,102.3 320.0,107.0 326.0,112.0 332.0,117.1 338.0,122.5 344.0,128.2 350.0,134.0 356.0,140.1 362.0,146.3 368.0,152.6 374.0,159.0 380.0,165.6 386.0,172.4 392.0,179.3 398.0,186.3 404.0,193.6 410.0,200.9 416.0,208.5 422.0,216.2 428.0,224.0';

export function Ce1023_2019Diagram({ id, size = 'question' }: DiagramComponentProps) {
  const cls = `mx-auto ${heightClass(size)}`;

  if (id === 'ce18-figA') {
    return (
      <svg
        viewBox="0 0 420 302"
        className={cls}
        fill="none"
        role="img"
        aria-label="Closed tank containing gas at pressure pA above 100 cm of oil (RD 0.65) and water, connected to an open U-tube mercury manometer showing 175 cm from gas-oil interface to left mercury surface and 10 cm mercury level difference"
      >
        <defs>
          <marker id="ce18-fA-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M8 1.5 L2 5 L8 8.5 Z" fill="#140404" />
          </marker>
          <marker id="ce18-fA-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M2 1.5 L8 5 L2 8.5 Z" fill="#140404" />
          </marker>
        </defs>

        {/* Closed tank fluid zones */}
        <rect x="194" y="24" width="128" height="52" fill="#F8FAFC" />
        <rect x="194" y="76" width="128" height="96" fill="#FEF3C7" />
        <rect x="194" y="172" width="128" height="54" fill="#DBEAFE" />

        {/* Horizontal tapping and right manometer water column */}
        <path d="M194 210 H166 V262 H174 V218 H194 Z" fill="#DBEAFE" />

        {/* Mercury column inside U-tube (left leg up to y=224, right leg down to y=262) */}
        <path d="M108 224 H116 V270 H166 V262 H174 V278 H108 Z" fill="#94A3B8" />

        {/* Closed tank border & layer dividers */}
        <line x1="194" y1="24" x2="322" y2="24" stroke="#140404" strokeWidth="1.9" />
        <line x1="322" y1="24" x2="322" y2="226" stroke="#140404" strokeWidth="1.9" />
        <line x1="194" y1="226" x2="322" y2="226" stroke="#140404" strokeWidth="1.9" />
        <line x1="194" y1="24" x2="194" y2="210" stroke="#140404" strokeWidth="1.9" />
        <line x1="194" y1="218" x2="194" y2="226" stroke="#140404" strokeWidth="1.9" />

        {/* Fluid interfaces inside tank */}
        <line x1="194" y1="76" x2="322" y2="76" stroke="#140404" strokeWidth="1.4" />
        <line x1="194" y1="172" x2="322" y2="172" stroke="#140404" strokeWidth="1.4" />

        {/* U-tube manometer walls */}
        <polyline points="108,52 108,278 174,278 174,218 194,218" stroke="#140404" strokeWidth="1.7" fill="none" />
        <polyline points="116,52 116,270 166,270 166,210 194,210" stroke="#140404" strokeWidth="1.7" fill="none" />

        {/* Mercury interface lines */}
        <line x1="108" y1="224" x2="116" y2="224" stroke="#140404" strokeWidth="1.5" />
        <line x1="166" y1="262" x2="174" y2="262" stroke="#140404" strokeWidth="1.5" />

        {/* Tank compartment labels */}
        <text x="258" y="46" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
          Gas
        </text>
        <text x="258" y="64" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700" fontStyle="italic">
          pₐ
        </text>

        <text x="258" y="118" textAnchor="middle" fill="#92400E" fontSize="12.5" fontWeight="700">
          Oil
        </text>
        <text x="258" y="137" textAnchor="middle" fill="#92400E" fontSize="12" fontWeight="700">
          RD* = 0.65
        </text>

        <text x="258" y="203" textAnchor="middle" fill="#1E40AF" fontSize="12.5" fontWeight="700">
          Water
        </text>

        {/* Right dimension: 100 cm oil depth */}
        <line x1="322" y1="76" x2="352" y2="76" stroke="#64748B" strokeWidth="1.1" />
        <line x1="322" y1="172" x2="352" y2="172" stroke="#64748B" strokeWidth="1.1" />
        <line
          x1="344"
          y1="79"
          x2="344"
          y2="169"
          stroke="#140404"
          strokeWidth="1.3"
          markerStart="url(#ce18-fA-s)"
          markerEnd="url(#ce18-fA-e)"
        />
        <text x="354" y="128" fill="#140404" fontSize="12" fontWeight="700">
          100 cm
        </text>

        {/* Left dimensions between open tube and right leg: 175 cm and 10 cm */}
        <line x1="142" y1="76" x2="190" y2="76" stroke="#64748B" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="116" y1="224" x2="162" y2="224" stroke="#64748B" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="142" y1="262" x2="166" y2="262" stroke="#64748B" strokeWidth="1" strokeDasharray="3 3" />

        <line
          x1="150"
          y1="79"
          x2="150"
          y2="221"
          stroke="#140404"
          strokeWidth="1.3"
          markerStart="url(#ce18-fA-s)"
          markerEnd="url(#ce18-fA-e)"
        />
        <text
          x="138"
          y="150"
          textAnchor="middle"
          fill="#140404"
          fontSize="11.5"
          fontWeight="700"
          transform="rotate(-90 138 150)"
        >
          175 cm
        </text>

        <line
          x1="150"
          y1="227"
          x2="150"
          y2="259"
          stroke="#140404"
          strokeWidth="1.3"
          markerStart="url(#ce18-fA-s)"
          markerEnd="url(#ce18-fA-e)"
        />
        <text
          x="138"
          y="244"
          textAnchor="middle"
          fill="#140404"
          fontSize="10.5"
          fontWeight="700"
          transform="rotate(-90 138 244)"
        >
          10 cm
        </text>

        {/* Open Tube callout */}
        <text x="58" y="88" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="700">
          Open
        </text>
        <text x="58" y="103" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="700">
          Tube
        </text>
        <line x1="78" y1="100" x2="105" y2="122" stroke="#140404" strokeWidth="1.3" markerEnd="url(#ce18-fA-e)" />

        {/* Mercury callout */}
        <line x1="216" y1="264" x2="177" y2="271" stroke="#140404" strokeWidth="1.3" markerEnd="url(#ce18-fA-e)" />
        <text x="222" y="268" fill="#334155" fontSize="12" fontWeight="700">
          Mercury
        </text>
      </svg>
    );
  }

  if (id === 'ce18-figB') {
    return (
      <svg
        viewBox="0 0 430 282"
        className={cls}
        fill="none"
        role="img"
        aria-label="Cross-section of a dam with a parabolic upstream face of height 50 m and top width 12.5 m from the vertical axis of parabola through O to M, with horizontal base O to P"
      >
        <defs>
          <marker id="ce18-fB-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M8 1.5 L2 5 L8 8.5 Z" fill="#140404" />
          </marker>
          <marker id="ce18-fB-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M2 1.5 L8 5 L2 8.5 Z" fill="#140404" />
          </marker>
        </defs>

        {/* Water body to the left of the parabolic dam face */}
        <path d="M68 58 L248 58 Q208 246 168 246 L68 246 Z" fill="#DBEAFE" fillOpacity="0.8" />

        {/* Parabolic dam cross-section */}
        <path
          d="M248 58 L280 58 L338 246 L168 246 Q208 246 248 58 Z"
          fill="#F1F5F9"
          stroke="#140404"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />

        {/* Free water surface line + symbol */}
        <line x1="68" y1="58" x2="248" y2="58" stroke="#1D4ED8" strokeWidth="1.7" />
        <polygon points="118,58 112,48 124,48" fill="#1D4ED8" />
        <line x1="110" y1="63" x2="126" y2="63" stroke="#1D4ED8" strokeWidth="1.3" />
        <line x1="113" y1="67" x2="123" y2="67" stroke="#1D4ED8" strokeWidth="1.1" />

        {/* Base line O-P (solid on water side, dashed under dam) */}
        <line x1="68" y1="246" x2="168" y2="246" stroke="#140404" strokeWidth="1.6" />
        <line x1="168" y1="246" x2="344" y2="246" stroke="#140404" strokeWidth="1.5" strokeDasharray="5 4" />

        {/* Vertical dashed axis of parabola L-O */}
        <line x1="168" y1="58" x2="168" y2="246" stroke="#140404" strokeWidth="1.4" strokeDasharray="5 4" />
        <text
          x="156"
          y="156"
          textAnchor="middle"
          fill="#140404"
          fontSize="11.5"
          fontWeight="600"
          transform="rotate(-90 156 156)"
        >
          Axis of parabola
        </text>

        {/* Dam label */}
        <text x="274" y="168" textAnchor="middle" fill="#140404" fontSize="13.5" fontWeight="700">
          DAM
        </text>

        {/* Point labels L, M, O, P */}
        <circle cx="168" cy="58" r="2.6" fill="#140404" />
        <text x="163" y="51" textAnchor="end" fill="#140404" fontSize="12.5" fontWeight="700">
          L
        </text>
        <circle cx="248" cy="58" r="2.6" fill="#140404" />
        <text x="255" y="51" textAnchor="start" fill="#140404" fontSize="12.5" fontWeight="700">
          M
        </text>
        <circle cx="168" cy="246" r="2.6" fill="#140404" />
        <text x="168" y="264" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
          O
        </text>
        <circle cx="338" cy="246" r="2.6" fill="#140404" />
        <text x="350" y="251" textAnchor="start" fill="#140404" fontSize="12.5" fontWeight="700">
          P
        </text>

        {/* Dimension: 12.5 m between L and M */}
        <line x1="168" y1="54" x2="168" y2="26" stroke="#64748B" strokeWidth="1.1" />
        <line x1="248" y1="54" x2="248" y2="26" stroke="#64748B" strokeWidth="1.1" />
        <line
          x1="171"
          y1="34"
          x2="245"
          y2="34"
          stroke="#140404"
          strokeWidth="1.3"
          markerStart="url(#ce18-fB-s)"
          markerEnd="url(#ce18-fB-e)"
        />
        <text x="208" y="24" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
          12.5 m
        </text>

        {/* Dimension: h = 50 m on the left */}
        <line x1="68" y1="58" x2="54" y2="58" stroke="#64748B" strokeWidth="1.1" />
        <line x1="68" y1="246" x2="54" y2="246" stroke="#64748B" strokeWidth="1.1" />
        <line
          x1="60"
          y1="61"
          x2="60"
          y2="243"
          stroke="#140404"
          strokeWidth="1.3"
          markerStart="url(#ce18-fB-s)"
          markerEnd="url(#ce18-fB-e)"
        />
        <text
          x="44"
          y="152"
          textAnchor="middle"
          fill="#140404"
          fontSize="12.5"
          fontWeight="700"
          transform="rotate(-90 44 152)"
        >
          h = 50 m
        </text>
      </svg>
    );
  }

  if (id === 'ce18-figC') {
    return (
      <svg
        viewBox="0 0 430 220"
        className={cls}
        fill="none"
        role="img"
        aria-label="Plan view of a lock channel 8 m wide with two mitre gates meeting at the centreline at an angle of 120 degrees"
      >
        <defs>
          <marker id="ce18-fC-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M8 1.5 L2 5 L8 8.5 Z" fill="#140404" />
          </marker>
          <marker id="ce18-fC-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M2 1.5 L8 5 L2 8.5 Z" fill="#140404" />
          </marker>
        </defs>

        {/* Upstream (deep) and downstream (shallow) water shading in plan */}
        <polygon points="48,38 220,38 178.4,110 220,182 48,182" fill="#DBEAFE" fillOpacity="0.7" />
        <polygon points="220,38 380,38 380,182 220,182 178.4,110" fill="#EFF6FF" fillOpacity="0.65" />

        {/* Lock walls */}
        <line x1="48" y1="38" x2="380" y2="38" stroke="#140404" strokeWidth="2.1" />
        <line x1="48" y1="182" x2="380" y2="182" stroke="#140404" strokeWidth="2.1" />

        {/* Horizontal dashed centreline */}
        <line x1="48" y1="110" x2="380" y2="110" stroke="#475569" strokeWidth="1.3" strokeDasharray="5 4" />

        {/* Two mitre gates forming an exact 120° angle */}
        <polyline
          points="220,38 178.4,110 220,182"
          stroke="#140404"
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Hinge points on walls */}
        <circle cx="220" cy="38" r="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <circle cx="220" cy="182" r="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />

        {/* 120° angle arc between the two gates */}
        <path
          d="M194.4 82.3 A32 32 0 0 1 194.4 137.7"
          stroke="#140404"
          strokeWidth="1.4"
          markerStart="url(#ce18-fC-s)"
          markerEnd="url(#ce18-fC-e)"
        />
        <rect x="214" y="99" width="38" height="22" rx="4" fill="#EFF6FF" />
        <text x="233" y="114" textAnchor="middle" fill="#140404" fontSize="13" fontWeight="700">
          120°
        </text>

        {/* Channel width 8 m dimension */}
        <line
          x1="322"
          y1="42"
          x2="322"
          y2="178"
          stroke="#140404"
          strokeWidth="1.4"
          markerStart="url(#ce18-fC-s)"
          markerEnd="url(#ce18-fC-e)"
        />
        <rect x="304" y="99" width="36" height="22" rx="4" fill="#EFF6FF" />
        <text x="322" y="114" textAnchor="middle" fill="#140404" fontSize="13" fontWeight="700">
          8 m
        </text>
      </svg>
    );
  }

  if (id === 'ce18-figD') {
    const emitXs = [158, 173, 188, 203, 218, 233, 248, 263, 278, 293, 308];
    return (
      <svg
        viewBox="0 0 460 198"
        className={cls}
        fill="none"
        role="img"
        aria-label="Circular pipe of diameter 10 cm with a 4 m porous middle section emitting liquid uniformly at exit velocity ve, inlet velocity v1, outlet velocity v2"
      >
        <defs>
          <marker id="ce18-fD-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M8 1.5 L2 5 L8 8.5 Z" fill="#140404" />
          </marker>
          <marker id="ce18-fD-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M2 1.5 L8 5 L2 8.5 Z" fill="#140404" />
          </marker>
          <marker id="ce18-fD-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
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
        <line x1="92" y1="96" x2="140" y2="96" stroke="#140404" strokeWidth="1.7" markerEnd="url(#ce18-fD-e)" />
        <text x="115" y="90" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
          v₁
        </text>

        <line x1="326" y1="96" x2="374" y2="96" stroke="#140404" strokeWidth="1.7" markerEnd="url(#ce18-fD-e)" />
        <text x="349" y="90" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
          v₂
        </text>

        {/* Porous emission arrows (top and bottom) */}
        {emitXs.map((x) => (
          <g key={x}>
            <line x1={x} y1="72" x2={x} y2="42" stroke="#2563EB" strokeWidth="1.35" markerEnd="url(#ce18-fD-blue)" />
            <line x1={x} y1="120" x2={x} y2="150" stroke="#2563EB" strokeWidth="1.35" markerEnd="url(#ce18-fD-blue)" />
          </g>
        ))}
        <text x="233" y="30" textAnchor="middle" fill="#1D4ED8" fontSize="13" fontWeight="700">
          vₑ
        </text>
        <text x="233" y="167" textAnchor="middle" fill="#1D4ED8" fontSize="13" fontWeight="700">
          vₑ
        </text>

        {/* Diameter 10 cm dimension at left */}
        <line x1="56" y1="76" x2="72" y2="76" stroke="#64748B" strokeWidth="1.1" />
        <line x1="56" y1="116" x2="72" y2="116" stroke="#64748B" strokeWidth="1.1" />
        <line x1="60" y1="48" x2="60" y2="73" stroke="#140404" strokeWidth="1.3" markerEnd="url(#ce18-fD-e)" />
        <line x1="60" y1="144" x2="60" y2="119" stroke="#140404" strokeWidth="1.3" markerEnd="url(#ce18-fD-e)" />
        <text x="34" y="100" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="700">
          10 cm
        </text>

        {/* Porous length 4 m dimension at bottom */}
        <line
          x1="150"
          y1="184"
          x2="316"
          y2="184"
          stroke="#140404"
          strokeWidth="1.3"
          markerStart="url(#ce18-fD-s)"
          markerEnd="url(#ce18-fD-e)"
        />
        <rect x="217" y="174" width="32" height="17" fill="#FFFFFF" />
        <text x="233" y="188" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
          4 m
        </text>
      </svg>
    );
  }

  if (id === 'ce18-figE') {
    return (
      <svg
        viewBox="0 0 420 278"
        className={cls}
        fill="none"
        role="img"
        aria-label="Water pumped from a reservoir through a 20 cm horizontal pipe containing point A at 3 m below the reservoir surface, into a pump and up a 15 cm vertical pipe containing point B at 1 m above the reservoir surface"
      >
        <defs>
          <pattern id="ce18-fE-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="7" stroke="#475569" strokeWidth="1.4" />
          </pattern>
          <marker id="ce18-fE-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M8 1.5 L2 5 L8 8.5 Z" fill="#140404" />
          </marker>
          <marker id="ce18-fE-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M2 1.5 L8 5 L2 8.5 Z" fill="#140404" />
          </marker>
        </defs>

        {/* Reservoir water */}
        <rect x="36" y="88" width="114" height="162" fill="#DBEAFE" fillOpacity="0.7" />
        {/* Water inside horizontal & vertical pipes */}
        <rect x="150" y="190" width="98" height="28" fill="#EFF6FF" />
        <rect x="266" y="24" width="20" height="148" fill="#EFF6FF" />

        {/* Vertical hatched reservoir wall (upper and lower segments) */}
        <rect x="150" y="22" width="10" height="168" fill="url(#ce18-fE-hatch)" stroke="#140404" strokeWidth="1.6" />
        <rect x="150" y="218" width="10" height="40" fill="url(#ce18-fE-hatch)" stroke="#140404" strokeWidth="1.6" />

        {/* Reservoir water surface line + free surface symbol */}
        <line x1="36" y1="88" x2="150" y2="88" stroke="#1D4ED8" strokeWidth="1.8" />
        <polygon points="82,88 76,78 88,78" fill="#1D4ED8" />
        <line x1="74" y1="93" x2="90" y2="93" stroke="#1D4ED8" strokeWidth="1.3" />
        <line x1="77" y1="97" x2="87" y2="97" stroke="#1D4ED8" strokeWidth="1.1" />

        {/* Horizontal 20 cm suction pipe walls */}
        <line x1="150" y1="190" x2="246" y2="190" stroke="#140404" strokeWidth="1.8" />
        <line x1="150" y1="218" x2="246" y2="218" stroke="#140404" strokeWidth="1.8" />
        {/* Suction pipe centreline */}
        <line x1="150" y1="204" x2="244" y2="204" stroke="#64748B" strokeWidth="1.1" strokeDasharray="4 3" />

        {/* Vertical 15 cm delivery pipe walls */}
        <line x1="266" y1="24" x2="266" y2="173" stroke="#140404" strokeWidth="1.8" />
        <line x1="286" y1="24" x2="286" y2="173" stroke="#140404" strokeWidth="1.8" />
        {/* Wavy top break line on delivery pipe */}
        <path d="M266 24 Q271 20 276 24 T286 24" stroke="#140404" strokeWidth="1.5" fill="none" />

        {/* Circular pump body */}
        <circle cx="276" cy="204" r="32" fill="#F8FAFC" stroke="#140404" strokeWidth="2" />
        <text x="276" y="208" textAnchor="middle" fill="#140404" fontSize="13" fontWeight="700">
          Pump
        </text>

        {/* Point A on suction pipe */}
        <circle cx="228" cy="204" r="3.6" fill="#140404" />
        <text x="228" y="183" textAnchor="middle" fill="#140404" fontSize="13" fontWeight="700">
          A
        </text>

        {/* Point B on vertical delivery pipe */}
        <circle cx="276" cy="52" r="3.6" fill="#140404" />
        <text x="276" y="72" textAnchor="middle" fill="#140404" fontSize="13" fontWeight="700">
          B
        </text>

        {/* Elevation witness lines for 1 m and 3 m */}
        <line x1="192" y1="52" x2="220" y2="52" stroke="#64748B" strokeWidth="1.1" />
        <line x1="192" y1="88" x2="220" y2="88" stroke="#64748B" strokeWidth="1.1" />
        <line x1="160" y1="88" x2="192" y2="88" stroke="#64748B" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="220" y1="52" x2="264" y2="52" stroke="#64748B" strokeWidth="1" strokeDasharray="3 3" />

        {/* 1 m dimension arrow */}
        <line
          x1="208"
          y1="55"
          x2="208"
          y2="85"
          stroke="#140404"
          strokeWidth="1.3"
          markerStart="url(#ce18-fE-s)"
          markerEnd="url(#ce18-fE-e)"
        />
        <text x="196" y="74" textAnchor="end" fill="#140404" fontSize="12.5" fontWeight="700">
          1 m
        </text>

        {/* 3 m dimension arrow */}
        <line
          x1="208"
          y1="91"
          x2="208"
          y2="201"
          stroke="#140404"
          strokeWidth="1.3"
          markerStart="url(#ce18-fE-s)"
          markerEnd="url(#ce18-fE-e)"
        />
        <text x="196" y="150" textAnchor="end" fill="#140404" fontSize="12.5" fontWeight="700">
          3 m
        </text>

        {/* 20 cm suction pipe diameter callout */}
        <line x1="120" y1="190" x2="146" y2="190" stroke="#64748B" strokeWidth="1.1" />
        <line x1="120" y1="218" x2="146" y2="218" stroke="#64748B" strokeWidth="1.1" />
        <line x1="126" y1="162" x2="126" y2="187" stroke="#140404" strokeWidth="1.3" markerEnd="url(#ce18-fE-e)" />
        <line x1="126" y1="246" x2="126" y2="221" stroke="#140404" strokeWidth="1.3" markerEnd="url(#ce18-fE-e)" />
        <rect x="74" y="195" width="44" height="19" rx="4" fill="#DBEAFE" />
        <text x="96" y="209" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="700">
          20 cm
        </text>

        {/* 15 cm delivery pipe diameter callout */}
        <line x1="238" y1="36" x2="263" y2="36" stroke="#140404" strokeWidth="1.3" markerEnd="url(#ce18-fE-e)" />
        <line x1="314" y1="36" x2="289" y2="36" stroke="#140404" strokeWidth="1.3" markerEnd="url(#ce18-fE-e)" />
        <text x="322" y="40" fill="#140404" fontSize="12" fontWeight="700">
          15 cm
        </text>
      </svg>
    );
  }

  if (id === 'ce18-figF') {
    return (
      <svg
        viewBox="0 0 460 242"
        className={cls}
        fill="none"
        role="img"
        aria-label="Inclined steel pipe sloping upward from point A to point B over a pipe length of 600 m and vertical elevation rise h = 12 m"
      >
        <defs>
          <marker id="ce18-fF-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M8 1.5 L2 5 L8 8.5 Z" fill="#140404" />
          </marker>
          <marker id="ce18-fF-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M2 1.5 L8 5 L2 8.5 Z" fill="#140404" />
          </marker>
          <marker id="ce18-fF-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M2 1.5 L8 5 L2 8.5 Z" fill="#1D4ED8" />
          </marker>
        </defs>

        {/* Inclined pipe fluid fill */}
        <polygon points="58,172 385,60 398,98 71,210" fill="#EFF6FF" />

        {/* Pipe top & bottom solid walls */}
        <line x1="58" y1="172" x2="385" y2="60" stroke="#140404" strokeWidth="1.9" />
        <line x1="71" y1="210" x2="398" y2="98" stroke="#140404" strokeWidth="1.9" />

        {/* Curved pipe cut ends */}
        <path d="M58 172 Q68 190 71 210" stroke="#140404" strokeWidth="1.6" fill="none" />
        <path d="M58 172 Q53 192 71 210" stroke="#140404" strokeWidth="1.4" fill="none" />
        <path d="M385 60 Q402 77 398 98" stroke="#140404" strokeWidth="1.6" fill="none" />

        {/* Pipe dash-dot centreline */}
        <line x1="74" y1="188" x2="380" y2="83" stroke="#475569" strokeWidth="1.2" strokeDasharray="8 4 2 4" />

        {/* Perpendicular section lines at A (102, 178) and B (348, 94) */}
        <line x1="82" y1="120" x2="115" y2="216" stroke="#64748B" strokeWidth="1.1" strokeDasharray="4 3" />
        <line x1="328" y1="36" x2="361" y2="132" stroke="#64748B" strokeWidth="1.1" strokeDasharray="4 3" />

        {/* Points A and B */}
        <circle cx="102" cy="178" r="4.2" fill="#140404" />
        <text x="86" y="188" textAnchor="middle" fill="#140404" fontSize="13.5" fontWeight="700">
          A
        </text>

        <circle cx="348" cy="94" r="4.2" fill="#140404" />
        <text x="364" y="92" textAnchor="start" fill="#140404" fontSize="13.5" fontWeight="700">
          B
        </text>

        {/* Flow direction arrow and label */}
        <line
          x1="150"
          y1="158"
          x2="218"
          y2="135"
          stroke="#1D4ED8"
          strokeWidth="1.8"
          markerEnd="url(#ce18-fF-blue)"
        />
        <text
          x="178"
          y="123"
          textAnchor="middle"
          fill="#1D4ED8"
          fontSize="11"
          fontWeight="700"
          transform="rotate(-18.9 178 123)"
        >
          flow direction
        </text>

        {/* Parallel length dimension: 600 m */}
        <line
          x1="88"
          y1="128"
          x2="328"
          y2="46"
          stroke="#140404"
          strokeWidth="1.35"
          markerStart="url(#ce18-fF-s)"
          markerEnd="url(#ce18-fF-e)"
        />
        <text
          x="204"
          y="78"
          textAnchor="middle"
          fill="#140404"
          fontSize="13"
          fontWeight="700"
          transform="rotate(-18.9 204 78)"
        >
          600 m
        </text>

        {/* Horizontal dashed datum line from A to below B */}
        <line x1="106" y1="178" x2="372" y2="178" stroke="#140404" strokeWidth="1.2" strokeDasharray="4 3" />

        {/* Vertical elevation rise dimension: h = 12 m */}
        <line
          x1="348"
          y1="100"
          x2="348"
          y2="175"
          stroke="#140404"
          strokeWidth="1.4"
          markerStart="url(#ce18-fF-s)"
          markerEnd="url(#ce18-fF-e)"
        />
        <text x="360" y="143" fill="#140404" fontSize="13" fontWeight="700">
          h = 12 m
        </text>
      </svg>
    );
  }

  if (id === 'ce18-figG') {
    return (
      <svg
        viewBox="0 0 420 296"
        className={cls}
        fill="none"
        role="img"
        aria-label="Pipe junction with vertical inlet section 1 (10 cm diameter, velocity v1), vertical outlet section 2 (8 cm diameter, velocity v2), and side branch section 3 (6 cm diameter, velocity v3) inclined at 60 degrees above horizontal"
      >
        <defs>
          <marker id="ce18-fG-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M2 1.5 L8 5 L2 8.5 Z" fill="#140404" />
          </marker>
          <marker id="ce18-fG-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M2 1.5 L8 5 L2 8.5 Z" fill="#1D4ED8" />
          </marker>
        </defs>

        {/* Pipe junction water fill */}
        <polygon
          points="148,272 148,218 156,78 156,36 204,36 204,104 233,54 262,71 204,172 204,272"
          fill="#EFF6FF"
        />

        {/* Main pipe walls and 60° branch walls */}
        <polyline points="148,272 148,218 156,78 156,36" stroke="#140404" strokeWidth="1.9" fill="none" />
        <polyline points="204,272 204,172 262,71" stroke="#140404" strokeWidth="1.9" fill="none" />
        <polyline points="204,36 204,104 233,54" stroke="#140404" strokeWidth="1.9" fill="none" />

        {/* Section 1-1 dashed line and labels */}
        <line x1="138" y1="248" x2="214" y2="248" stroke="#475569" strokeWidth="1.2" strokeDasharray="4 3" />
        <text x="130" y="252" textAnchor="end" fill="#140404" fontSize="12" fontWeight="700">
          1
        </text>
        <text x="220" y="252" textAnchor="start" fill="#140404" fontSize="12" fontWeight="700">
          1
        </text>

        {/* Section 2-2 dashed line and labels */}
        <line x1="146" y1="50" x2="211" y2="50" stroke="#475569" strokeWidth="1.2" strokeDasharray="4 3" />
        <text x="138" y="54" textAnchor="end" fill="#140404" fontSize="12" fontWeight="700">
          2
        </text>
        <text x="216" y="54" textAnchor="start" fill="#140404" fontSize="12" fontWeight="700">
          2
        </text>

        {/* Section 3-3 dashed line perpendicular to branch and labels */}
        <line x1="215" y1="80" x2="258" y2="105" stroke="#475569" strokeWidth="1.2" strokeDasharray="4 3" />
        <text x="211" y="76" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="700">
          3
        </text>
        <text x="263" y="112" textAnchor="start" fill="#140404" fontSize="12" fontWeight="700">
          3
        </text>

        {/* Velocity arrows v1, v2, v3 */}
        <line x1="176" y1="266" x2="176" y2="226" stroke="#1D4ED8" strokeWidth="1.8" markerEnd="url(#ce18-fG-blue)" />
        <text x="176" y="284" textAnchor="middle" fill="#1D4ED8" fontSize="12.5" fontWeight="700">
          v₁
        </text>

        <line x1="180" y1="78" x2="180" y2="38" stroke="#1D4ED8" strokeWidth="1.8" markerEnd="url(#ce18-fG-blue)" />
        <text x="180" y="26" textAnchor="middle" fill="#1D4ED8" fontSize="12.5" fontWeight="700">
          v₂
        </text>

        <line x1="229" y1="95" x2="250" y2="59" stroke="#1D4ED8" strokeWidth="1.8" markerEnd="url(#ce18-fG-blue)" />
        <text x="256" y="51" textAnchor="start" fill="#1D4ED8" fontSize="12.5" fontWeight="700">
          v₃
        </text>

        {/* Horizontal dashed reference line & 60° angle arc at branch */}
        <line x1="204" y1="172" x2="284" y2="172" stroke="#140404" strokeWidth="1.2" strokeDasharray="3 3" />
        <path d="M236 172 A32 32 0 0 0 220 144.3" stroke="#140404" strokeWidth="1.3" fill="none" />
        <text x="242" y="164" fill="#140404" fontSize="12" fontWeight="700">
          60°
        </text>

        {/* Pipe diameter callouts */}
        <line x1="118" y1="214" x2="146" y2="226" stroke="#140404" strokeWidth="1.2" markerEnd="url(#ce18-fG-e)" />
        <text x="114" y="216" textAnchor="end" fill="#140404" fontSize="12" fontWeight="700">
          10 cm DIA.
        </text>

        <line x1="120" y1="90" x2="152" y2="104" stroke="#140404" strokeWidth="1.2" markerEnd="url(#ce18-fG-e)" />
        <text x="116" y="92" textAnchor="end" fill="#140404" fontSize="12" fontWeight="700">
          8 cm DIA.
        </text>

        <line x1="266" y1="134" x2="236" y2="120" stroke="#140404" strokeWidth="1.2" markerEnd="url(#ce18-fG-e)" />
        <text x="272" y="139" textAnchor="start" fill="#140404" fontSize="12" fontWeight="700">
          6 cm DIA.
        </text>
      </svg>
    );
  }

  // ce18-figH: Centrifugal pump Head (m) and Efficiency (%) vs Flow rate (m³/s)
  const majorXs = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7];
  const minorXs = Array.from({ length: 36 }, (_, i) => i * 0.02);
  const majorYs = [0, 20, 40, 60, 80, 100];
  const minorYs = Array.from({ length: 21 }, (_, i) => i * 5);

  const sx = (q: number) => 68 + (q / 0.7) * 420;
  const sy = (v: number) => 308 - (v / 100) * 280;

  return (
    <svg
      viewBox="0 0 564 366"
      className={cls}
      fill="none"
      role="img"
      aria-label="Centrifugal pump performance curves plotting Head (m) from 92 m at 0 m3/s to 20 m at 0.6 m3/s, and Efficiency (%) peaking near 81.5% at 0.31 m3/s and ending at 30% at 0.6 m3/s"
    >
      {/* Plot frame background */}
      <rect x="68" y="28" width="420" height="280" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />

      {/* Vertical gridlines (major every 0.1, minor every 0.02) */}
      {minorXs.map((q, idx) => (
        <line
          key={`ce18-mx-${idx}`}
          x1={sx(q)}
          y1="28"
          x2={sx(q)}
          y2="308"
          stroke={idx % 5 === 0 ? '#94A3B8' : '#CBD5E1'}
          strokeWidth={idx % 5 === 0 ? '0.95' : '0.6'}
          strokeDasharray={idx % 5 === 0 ? undefined : '2 2'}
        />
      ))}

      {/* Horizontal gridlines (major every 20, minor every 5) */}
      {minorYs.map((v, idx) => (
        <line
          key={`ce18-my-${idx}`}
          x1="68"
          y1={sy(v)}
          x2="488"
          y2={sy(v)}
          stroke={idx % 4 === 0 ? '#94A3B8' : '#CBD5E1'}
          strokeWidth={idx % 4 === 0 ? '0.95' : '0.6'}
          strokeDasharray={idx % 4 === 0 ? undefined : '2 2'}
        />
      ))}

      {/* Outer axes box */}
      <rect x="68" y="28" width="420" height="280" fill="none" stroke="#140404" strokeWidth="1.6" />

      {/* Major tick labels: X-axis Flow rate */}
      {majorXs.map((q) => (
        <g key={`ce18-tx-${q}`}>
          <line x1={sx(q)} y1="308" x2={sx(q)} y2="303" stroke="#140404" strokeWidth="1.2" />
          <text x={sx(q)} y="325" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="600">
            {q === 0 ? '0' : q.toFixed(1)}
          </text>
        </g>
      ))}
      <text x="278" y="350" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
        Flow rate (m³/s)
      </text>

      {/* Major tick labels: Left Y-axis Head (m) */}
      {majorYs.map((v) => (
        <g key={`ce18-tyl-${v}`}>
          <line x1="68" y1={sy(v)} x2="73" y2={sy(v)} stroke="#140404" strokeWidth="1.2" />
          <text x="60" y={sy(v) + 4} textAnchor="end" fill="#140404" fontSize="11.5" fontWeight="600">
            {v}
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
        <g key={`ce18-tyr-${v}`}>
          <line x1="483" y1={sy(v)} x2="488" y2={sy(v)} stroke="#140404" strokeWidth="1.2" />
          <text x="496" y={sy(v) + 4} textAnchor="start" fill="#140404" fontSize="11.5" fontWeight="600">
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
        points={FIGH_HEAD_POINTS}
        fill="none"
        stroke="#1D4ED8"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polyline
        points={FIGH_EFF_POINTS}
        fill="none"
        stroke="#059669"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Compact legend inside top-right unobstructed grid space */}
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
