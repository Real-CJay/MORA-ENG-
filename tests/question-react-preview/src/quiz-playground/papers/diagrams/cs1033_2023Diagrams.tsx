import type { DiagramComponentProps } from '../../types';

function heightClass(size: DiagramComponentProps['size']) {
  if (size === 'large') return 'max-h-[72vh] w-auto max-w-full';
  if (size === 'compact') return 'max-h-[260px] w-auto max-w-full';
  if (size === 'option') return 'max-h-[110px] w-auto max-w-full';
  return 'max-h-[420px] w-auto max-w-full';
}

export function Cs1033_2023Diagram({ id, size = 'question' }: DiagramComponentProps) {
  const cls = `mx-auto ${heightClass(size)}`;

  if (id === 'cs23-2023-fig1') {
    return (
      <svg
        viewBox="0 0 400 660"
        className={cls}
        fill="none"
        role="img"
        aria-label="Fig. 1 flowchart: counts prime numbers in a list L of positive integers greater than 1"
      >
        <defs>
          <marker
            id="cs23-2023-arrow"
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
        <rect x="145" y="10" width="90" height="32" rx="16" fill="#140404" />
        <text x="190" y="30" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="600">
          Start
        </text>
        <line x1="190" y1="42" x2="190" y2="56" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs23-2023-arrow)" />

        {/* Input list L */}
        <polygon
          points="110,58 290,58 270,86 90,86"
          fill="#F8F8FA"
          stroke="#140404"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <text x="190" y="76" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="500">
          Input list <tspan fontStyle="italic">L</tspan>
        </text>
        <line x1="190" y1="86" x2="190" y2="100" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs23-2023-arrow)" />

        {/* N <- len(L); count <- N; i <- 0 */}
        <rect x="125" y="102" width="130" height="54" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="190" y="119" textAnchor="middle" fill="#140404" fontSize="12">
          <tspan fontStyle="italic">N</tspan> ← <tspan fontWeight="600">len</tspan>(<tspan fontStyle="italic">L</tspan>)
        </text>
        <text x="190" y="135" textAnchor="middle" fill="#140404" fontSize="12">
          count ← <tspan fontStyle="italic">N</tspan>
        </text>
        <text x="190" y="150" textAnchor="middle" fill="#140404" fontSize="12">
          <tspan fontStyle="italic">i</tspan> ← 0
        </text>
        <line x1="190" y1="156" x2="190" y2="168" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs23-2023-arrow)" />

        {/* Outer loop junction circle */}
        <circle cx="190" cy="175" r="4.5" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <line x1="190" y1="179.5" x2="190" y2="192" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs23-2023-arrow)" />

        {/* Decision 1: Is i < N? */}
        <polygon
          points="190,194 268,220 190,246 112,220"
          fill="#F5F0FF"
          stroke="#7C3AED"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <text x="190" y="224" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="600">
          Is <tspan fontStyle="italic">i</tspan> &lt; <tspan fontStyle="italic">N</tspan>?
        </text>
        <text x="96" y="213" textAnchor="end" fill="#64748B" fontSize="11" fontWeight="600">
          No
        </text>
        <text x="200" y="257" textAnchor="start" fill="#7C3AED" fontSize="11" fontWeight="600">
          Yes
        </text>
        <line x1="190" y1="246" x2="190" y2="264" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs23-2023-arrow)" />

        {/* x <- L[i]; j <- 2 */}
        <rect x="140" y="266" width="100" height="40" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="190" y="283" textAnchor="middle" fill="#140404" fontSize="12">
          <tspan fontStyle="italic">x</tspan> ← <tspan fontStyle="italic">L</tspan>[<tspan fontStyle="italic">i</tspan>]
        </text>
        <text x="190" y="299" textAnchor="middle" fill="#140404" fontSize="12">
          <tspan fontStyle="italic">j</tspan> ← 2
        </text>
        <line x1="190" y1="306" x2="190" y2="318" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs23-2023-arrow)" />

        {/* Inner loop junction circle */}
        <circle cx="190" cy="325" r="4.5" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <line x1="190" y1="329.5" x2="190" y2="342" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs23-2023-arrow)" />

        {/* Decision 2: Is j < x ? */}
        <polygon
          points="190,344 268,370 190,396 112,370"
          fill="#F5F0FF"
          stroke="#7C3AED"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <text x="190" y="374" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="600">
          Is <tspan fontStyle="italic">j</tspan> &lt; <tspan fontStyle="italic">x</tspan> ?
        </text>
        <text x="96" y="363" textAnchor="end" fill="#64748B" fontSize="11" fontWeight="600">
          No
        </text>
        <text x="200" y="407" textAnchor="start" fill="#7C3AED" fontSize="11" fontWeight="600">
          Yes
        </text>
        <line x1="190" y1="396" x2="190" y2="414" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs23-2023-arrow)" />

        {/* Decision 3: Is x % j = 0? */}
        <polygon
          points="190,416 276,444 190,472 104,444"
          fill="#F5F0FF"
          stroke="#7C3AED"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <text x="190" y="448" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="600">
          Is <tspan fontStyle="italic">x</tspan> % <tspan fontStyle="italic">j</tspan> = 0?
        </text>
        <text x="200" y="484" textAnchor="start" fill="#7C3AED" fontSize="11" fontWeight="600">
          Yes
        </text>
        <text x="284" y="458" textAnchor="start" fill="#64748B" fontSize="11" fontWeight="600">
          No
        </text>
        <line x1="190" y1="472" x2="190" y2="492" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs23-2023-arrow)" />

        {/* count <- count - 1 */}
        <rect x="130" y="494" width="120" height="30" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="190" y="513" textAnchor="middle" fill="#140404" fontSize="12">
          count ← count - 1
        </text>
        <line x1="190" y1="524" x2="190" y2="542" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs23-2023-arrow)" />

        {/* i <- i + 1 */}
        <rect x="145" y="544" width="90" height="28" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="190" y="562" textAnchor="middle" fill="#140404" fontSize="12">
          <tspan fontStyle="italic">i</tspan> ← <tspan fontStyle="italic">i</tspan> + 1
        </text>

        {/* Inner loop No branch: j <- j + 1 */}
        <rect x="266" y="394" width="84" height="28" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="308" y="412" textAnchor="middle" fill="#140404" fontSize="12">
          <tspan fontStyle="italic">j</tspan> ← <tspan fontStyle="italic">j</tspan> + 1
        </text>
        <polyline
          points="276,444 308,444 308,424"
          stroke="#140404"
          strokeWidth="1.6"
          markerEnd="url(#cs23-2023-arrow)"
        />
        <polyline
          points="308,394 308,325 196.5,325"
          stroke="#140404"
          strokeWidth="1.6"
          markerEnd="url(#cs23-2023-arrow)"
        />

        {/* Inner loop exit (Is j < x? -> No) -> i <- i + 1 */}
        <polyline
          points="112,370 76,370 76,558 143,558"
          stroke="#140404"
          strokeWidth="1.6"
          markerEnd="url(#cs23-2023-arrow)"
        />

        {/* Outer loop back edge: i <- i + 1 -> outer junction */}
        <polyline
          points="235,558 372,558 372,175 196.5,175"
          stroke="#140404"
          strokeWidth="1.6"
          markerEnd="url(#cs23-2023-arrow)"
        />

        {/* Outer loop exit (Is i < N? -> No) -> Output count */}
        <polyline
          points="112,220 42,220 42,600 100,600"
          stroke="#140404"
          strokeWidth="1.6"
          markerEnd="url(#cs23-2023-arrow)"
        />

        {/* Output count */}
        <polygon
          points="116,586 284,586 266,614 98,614"
          fill="#F8F8FA"
          stroke="#140404"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <text x="190" y="604" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="500">
          Output count
        </text>
        <line x1="190" y1="614" x2="190" y2="626" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs23-2023-arrow)" />

        {/* Stop */}
        <rect x="145" y="628" width="90" height="28" rx="14" fill="#140404" />
        <text x="190" y="646" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="600">
          Stop
        </text>
      </svg>
    );
  }

  return null;
}
