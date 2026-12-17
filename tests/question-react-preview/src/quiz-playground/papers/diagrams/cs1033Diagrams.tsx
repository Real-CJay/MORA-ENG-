import type { DiagramComponentProps } from '../../types';

function heightClass(size: DiagramComponentProps['size']) {
  if (size === 'large') return 'max-h-[72vh] w-auto max-w-full';
  if (size === 'compact') return 'max-h-[260px] w-auto max-w-full';
  if (size === 'option') return 'max-h-[110px] w-auto max-w-full';
  return 'max-h-[420px] w-auto max-w-full';
}

export function Cs1033Diagram({ id, size = 'question' }: DiagramComponentProps) {
  const cls = `mx-auto ${heightClass(size)}`;

  if (id === 'cs23-fig1') {
    return (
      <svg
        viewBox="0 0 380 640"
        className={cls}
        fill="none"
        role="img"
        aria-label="Fig. 1 flowchart: scans lower-triangular entries j <= i of an N x N matrix A and counts elements strictly greater than N"
      >
        <defs>
          <marker
            id="cs23-arrow"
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
        <rect x="140" y="10" width="90" height="32" rx="16" fill="#140404" />
        <text x="185" y="30" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="600">
          Start
        </text>
        <line x1="185" y1="42" x2="185" y2="56" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs23-arrow)" />

        {/* Input N x N matrix A */}
        <polygon
          points="90,58 300,58 280,86 70,86"
          fill="#F8F8FA"
          stroke="#140404"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <text x="185" y="76" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="500">
          Input <tspan fontStyle="italic">N</tspan> × <tspan fontStyle="italic">N</tspan> matrix{' '}
          <tspan fontStyle="italic">A</tspan>
        </text>
        <line x1="185" y1="86" x2="185" y2="100" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs23-arrow)" />

        {/* count <- 0 ; i <- 0 */}
        <rect x="125" y="102" width="120" height="40" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="185" y="119" textAnchor="middle" fill="#140404" fontSize="12">
          count ← 0
        </text>
        <text x="185" y="135" textAnchor="middle" fill="#140404" fontSize="12">
          <tspan fontStyle="italic">i</tspan> ← 0
        </text>
        <line x1="185" y1="142" x2="185" y2="154" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs23-arrow)" />

        {/* Outer loop junction circle */}
        <circle cx="185" cy="161" r="4.5" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <line x1="185" y1="165.5" x2="185" y2="178" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs23-arrow)" />

        {/* Decision 1: Is i < N ? */}
        <polygon
          points="185,180 258,206 185,232 112,206"
          fill="#F5F0FF"
          stroke="#7C3AED"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <text x="185" y="210" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="600">
          Is <tspan fontStyle="italic">i</tspan> &lt; <tspan fontStyle="italic">N</tspan> ?
        </text>
        <text x="90" y="198" textAnchor="middle" fill="#B91C1C" fontSize="11" fontWeight="600">
          No
        </text>
        <text x="206" y="245" fill="#15803D" fontSize="11" fontWeight="600">
          Yes
        </text>

        {/* Decision 1 -> Yes -> j <- 0 */}
        <line x1="185" y1="232" x2="185" y2="248" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs23-arrow)" />
        <rect x="145" y="250" width="80" height="28" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="185" y="268" textAnchor="middle" fill="#140404" fontSize="12">
          <tspan fontStyle="italic">j</tspan> ← 0
        </text>
        <line x1="185" y1="278" x2="185" y2="288.5" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs23-arrow)" />

        {/* Inner loop junction circle */}
        <circle cx="185" cy="295" r="4.5" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <line x1="185" y1="299.5" x2="185" y2="312" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs23-arrow)" />

        {/* Decision 2: Is j <= i ? */}
        <polygon
          points="185,314 256,340 185,366 114,340"
          fill="#F5F0FF"
          stroke="#7C3AED"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <text x="185" y="344" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="600">
          Is <tspan fontStyle="italic">j</tspan> ≤ <tspan fontStyle="italic">i</tspan> ?
        </text>
        <text x="92" y="332" textAnchor="middle" fill="#B91C1C" fontSize="11" fontWeight="600">
          No
        </text>
        <text x="206" y="379" fill="#15803D" fontSize="11" fontWeight="600">
          Yes
        </text>

        {/* Decision 2 -> Yes -> Decision 3 */}
        <line x1="185" y1="366" x2="185" y2="388" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs23-arrow)" />

        {/* Decision 3: Is A[i][j] > N ? */}
        <polygon
          points="185,390 266,418 185,446 104,418"
          fill="#FFFCF4"
          stroke="#D97706"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <text x="185" y="422" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="600">
          Is <tspan fontStyle="italic">A</tspan>[<tspan fontStyle="italic">i</tspan>][
          <tspan fontStyle="italic">j</tspan>] &gt; <tspan fontStyle="italic">N</tspan> ?
        </text>
        <text x="275" y="410" textAnchor="middle" fill="#B91C1C" fontSize="11" fontWeight="600">
          No
        </text>
        <text x="206" y="459" fill="#15803D" fontSize="11" fontWeight="600">
          Yes
        </text>

        {/* Decision 3 -> Yes -> count <- count + 1 */}
        <line x1="185" y1="446" x2="185" y2="462" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs23-arrow)" />
        <rect x="120" y="464" width="130" height="28" rx="4" fill="#EAFAEE" stroke="#15803D" strokeWidth="1.6" />
        <text x="185" y="482" textAnchor="middle" fill="#140404" fontSize="12">
          count ← count + 1
        </text>

        {/* Right-side j <- j + 1 box */}
        <rect x="256" y="352" width="76" height="28" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="294" y="370" textAnchor="middle" fill="#140404" fontSize="12">
          <tspan fontStyle="italic">j</tspan> ← <tspan fontStyle="italic">j</tspan> + 1
        </text>

        {/* Decision 3 -> No -> j <- j + 1 */}
        <path
          d="M266 418 H286 V382"
          stroke="#140404"
          strokeWidth="1.5"
          fill="none"
          markerEnd="url(#cs23-arrow)"
        />

        {/* count <- count + 1 -> j <- j + 1 */}
        <path
          d="M250 478 H314 V382"
          stroke="#140404"
          strokeWidth="1.5"
          fill="none"
          markerEnd="url(#cs23-arrow)"
        />

        {/* j <- j + 1 -> inner junction circle */}
        <path
          d="M294 352 V295 H191.5"
          stroke="#140404"
          strokeWidth="1.5"
          fill="none"
          markerEnd="url(#cs23-arrow)"
        />

        {/* i <- i + 1 */}
        <rect x="139" y="508" width="92" height="28" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="185" y="526" textAnchor="middle" fill="#140404" fontSize="12">
          <tspan fontStyle="italic">i</tspan> ← <tspan fontStyle="italic">i</tspan> + 1
        </text>

        {/* Decision 2 -> No -> i <- i + 1 */}
        <path
          d="M114 340 H68 V522 H137"
          stroke="#140404"
          strokeWidth="1.5"
          fill="none"
          markerEnd="url(#cs23-arrow)"
        />

        {/* i <- i + 1 -> outer junction circle */}
        <path
          d="M231 522 H354 V161 H191.5"
          stroke="#140404"
          strokeWidth="1.5"
          fill="none"
          markerEnd="url(#cs23-arrow)"
        />

        {/* Output count */}
        <polygon
          points="114,552 276,552 256,580 94,580"
          fill="#F8F8FA"
          stroke="#140404"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <text x="185" y="570" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="500">
          Output count
        </text>

        {/* Decision 1 -> No -> Output count */}
        <path
          d="M112 206 H32 V566 H102"
          stroke="#140404"
          strokeWidth="1.5"
          fill="none"
          markerEnd="url(#cs23-arrow)"
        />

        {/* Output count -> Stop */}
        <line x1="185" y1="580" x2="185" y2="594" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs23-arrow)" />

        {/* Stop */}
        <rect x="140" y="596" width="90" height="32" rx="16" fill="#140404" />
        <text x="185" y="616" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="600">
          Stop
        </text>

        <text x="292" y="617" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
          Fig. 1
        </text>
      </svg>
    );
  }

  return null;
}
