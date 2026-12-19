import type { DiagramComponentProps } from '../../types';

function heightClass(size: DiagramComponentProps['size']) {
  if (size === 'large') return 'max-h-[72vh] w-auto max-w-full';
  if (size === 'compact') return 'max-h-[260px] w-auto max-w-full';
  if (size === 'option') return 'max-h-[110px] w-auto max-w-full';
  return 'max-h-[420px] w-auto max-w-full';
}

export function Cs1033_2020Diagram({ id, size = 'question' }: DiagramComponentProps) {
  const cls = `mx-auto ${heightClass(size)}`;

  if (id === 'cs20-fig1') {
    return (
      <svg
        viewBox="0 0 360 595"
        className={cls}
        fill="none"
        role="img"
        aria-label="Fig. 1 flowchart: reads integer X and M integers Y one-by-one, counting how many Y are greater than X, with blanks (P) and (Q)"
      >
        <defs>
          <marker
            id="cs20-arrow"
            viewBox="0 0 10 10"
            refX="8.5"
            refY="5"
            markerWidth="6.5"
            markerHeight="6.5"
            orient="auto-start-reverse"
          >
            <path d="M1 1.5 L9 5 L1 8.5 Z" fill="#140404" />
          </marker>
        </defs>

        {/* Start */}
        <rect x="135" y="10" width="90" height="32" rx="16" fill="#140404" />
        <text x="180" y="30" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="600">
          Start
        </text>
        <line x1="180" y1="42" x2="180" y2="58" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs20-arrow)" />

        {/* Input X */}
        <polygon
          points="115,60 260,60 245,88 100,88"
          fill="#F8F8FA"
          stroke="#140404"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <text x="180" y="78" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="500">
          Input <tspan fontStyle="italic">X</tspan>
        </text>
        <line x1="180" y1="88" x2="180" y2="104" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs20-arrow)" />

        {/* k <- 0, count <- 0 */}
        <rect x="98" y="106" width="164" height="34" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="180" y="127" textAnchor="middle" fill="#140404" fontSize="12">
          <tspan fontStyle="italic">k</tspan> ← 0, &nbsp;count ← 0
        </text>
        <line x1="180" y1="140" x2="180" y2="168" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs20-arrow)" />

        {/* Decision 1: Is k = M ? */}
        <polygon
          points="180,170 264,200 180,230 96,200"
          fill="#F5F0FF"
          stroke="#7C3AED"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <text x="180" y="204" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="600">
          Is <tspan fontStyle="italic">k</tspan> = <tspan fontStyle="italic">M</tspan> ?
        </text>

        {/* N branch down to Input Y */}
        <line x1="180" y1="230" x2="180" y2="250" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs20-arrow)" />
        <text x="192" y="244" fill="#140404" fontSize="11.5" fontWeight="700">
          N
        </text>

        {/* Input Y */}
        <polygon
          points="115,252 260,252 245,280 100,280"
          fill="#F8F8FA"
          stroke="#140404"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <text x="180" y="270" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="500">
          Input <tspan fontStyle="italic">Y</tspan>
        </text>
        <line x1="180" y1="280" x2="180" y2="298" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs20-arrow)" />

        {/* Blank (P) */}
        <rect x="115" y="300" width="130" height="32" rx="4" fill="#FFFBEB" stroke="#B45309" strokeWidth="1.6" />
        <text x="180" y="320" textAnchor="middle" fill="#92400E" fontSize="12.5" fontWeight="700">
          ...(P)...
        </text>
        <line x1="180" y1="332" x2="180" y2="352" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs20-arrow)" />

        {/* Decision 2: Is Y > X ? */}
        <polygon
          points="180,354 264,384 180,414 96,384"
          fill="#F5F0FF"
          stroke="#7C3AED"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <text x="180" y="388" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="600">
          Is <tspan fontStyle="italic">Y</tspan> &gt; <tspan fontStyle="italic">X</tspan> ?
        </text>

        {/* Y branch down to Blank (Q) */}
        <line x1="180" y1="414" x2="180" y2="434" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs20-arrow)" />
        <text x="192" y="428" fill="#140404" fontSize="11.5" fontWeight="700">
          Y
        </text>

        {/* Blank (Q) */}
        <rect x="115" y="436" width="130" height="32" rx="4" fill="#FFFBEB" stroke="#B45309" strokeWidth="1.6" />
        <text x="180" y="456" textAnchor="middle" fill="#92400E" fontSize="12.5" fontWeight="700">
          ...(Q)...
        </text>

        {/* Right loop-back rail from (Q) and Decision 2 (N) back to above Decision 1 */}
        <line x1="245" y1="452" x2="312" y2="452" stroke="#140404" strokeWidth="1.6" />
        <line x1="264" y1="384" x2="312" y2="384" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs20-arrow)" />
        <text x="276" y="376" fill="#140404" fontSize="11.5" fontWeight="700">
          N
        </text>
        <polyline
          points="312,452 312,155 184,155"
          stroke="#140404"
          strokeWidth="1.6"
          fill="none"
          markerEnd="url(#cs20-arrow)"
        />

        {/* Y branch from Decision 1 left and down to Output count */}
        <polyline
          points="96,200 44,200 44,504 108,504"
          stroke="#140404"
          strokeWidth="1.6"
          fill="none"
          markerEnd="url(#cs20-arrow)"
        />
        <text x="64" y="216" fill="#140404" fontSize="11.5" fontWeight="700">
          Y
        </text>

        {/* Output count */}
        <polygon
          points="115,490 260,490 245,518 100,518"
          fill="#F8F8FA"
          stroke="#140404"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <text x="180" y="508" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="500">
          Output count
        </text>
        <line x1="180" y1="518" x2="180" y2="540" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs20-arrow)" />

        {/* Stop */}
        <rect x="135" y="542" width="90" height="32" rx="16" fill="#140404" />
        <text x="180" y="562" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="600">
          Stop
        </text>

        {/* Figure caption */}
        <text x="292" y="562" textAnchor="middle" fill="#140404" fontSize="13" fontWeight="700">
          Fig. 1
        </text>
      </svg>
    );
  }

  return null;
}
