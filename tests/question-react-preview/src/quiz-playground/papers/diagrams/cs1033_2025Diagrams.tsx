import type { DiagramComponentProps } from '../../types';

function heightClass(size: DiagramComponentProps['size']) {
  if (size === 'large') return 'max-h-[72vh] w-auto max-w-full';
  if (size === 'compact') return 'max-h-[260px] w-auto max-w-full';
  if (size === 'option') return 'max-h-[110px] w-auto max-w-full';
  return 'max-h-[420px] w-auto max-w-full';
}

export function Cs1033_2025Diagram({ id, size = 'question' }: DiagramComponentProps) {
  const cls = `mx-auto ${heightClass(size)}`;

  if (id === 'cs25-fig1') {
    return (
      <svg
        viewBox="0 0 380 650"
        className={cls}
        fill="none"
        role="img"
        aria-label="Fig. 1 flowchart: nested loops i from 1 to M and k from 1 to N, outputting i + k whenever i is not equal to k"
      >
        <defs>
          <marker
            id="cs25-arrow"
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
        <line x1="185" y1="42" x2="185" y2="56" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs25-arrow)" />

        {/* Input integers M, N */}
        <polygon
          points="95,58 295,58 275,86 75,86"
          fill="#F8F8FA"
          stroke="#140404"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <text x="185" y="76" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="500">
          Input integers <tspan fontStyle="italic">M</tspan>, <tspan fontStyle="italic">N</tspan>
        </text>
        <line x1="185" y1="86" x2="185" y2="100" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs25-arrow)" />

        {/* i <- 1 */}
        <rect x="135" y="102" width="100" height="32" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="185" y="122" textAnchor="middle" fill="#140404" fontSize="12.5">
          <tspan fontStyle="italic">i</tspan> ← 1
        </text>
        <line x1="185" y1="134" x2="185" y2="147" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs25-arrow)" />

        {/* Outer loop junction circle */}
        <circle cx="185" cy="154" r="4.5" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <line x1="185" y1="158.5" x2="185" y2="172" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs25-arrow)" />

        {/* Decision 1: Is i <= M ? */}
        <polygon
          points="185,174 260,202 185,230 110,202"
          fill="#F5F0FF"
          stroke="#7C3AED"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <text x="185" y="206" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="600">
          Is <tspan fontStyle="italic">i</tspan> ≤ <tspan fontStyle="italic">M</tspan> ?
        </text>

        {/* No branch from Decision 1 -> down left side to Stop */}
        <text x="95" y="195" textAnchor="middle" fill="#525252" fontSize="11" fontWeight="500">
          No
        </text>
        <polyline
          points="110,202 36,202 36,612 138,612"
          stroke="#140404"
          strokeWidth="1.6"
          fill="none"
          markerEnd="url(#cs25-arrow)"
        />

        {/* Yes branch from Decision 1 */}
        <text x="198" y="244" textAnchor="start" fill="#525252" fontSize="11" fontWeight="500">
          Yes
        </text>
        <line x1="185" y1="230" x2="185" y2="252" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs25-arrow)" />

        {/* k <- 1 */}
        <rect x="135" y="254" width="100" height="32" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="185" y="274" textAnchor="middle" fill="#140404" fontSize="12.5">
          <tspan fontStyle="italic">k</tspan> ← 1
        </text>
        <line x1="185" y1="286" x2="185" y2="299" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs25-arrow)" />

        {/* Inner loop junction circle */}
        <circle cx="185" cy="306" r="4.5" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <line x1="185" y1="310.5" x2="185" y2="324" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs25-arrow)" />

        {/* Decision 2: Is k <= N ? */}
        <polygon
          points="185,326 260,354 185,382 110,354"
          fill="#F5F0FF"
          stroke="#7C3AED"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <text x="185" y="358" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="600">
          Is <tspan fontStyle="italic">k</tspan> ≤ <tspan fontStyle="italic">N</tspan> ?
        </text>

        {/* No branch from Decision 2 -> down to i <- i + 1 */}
        <text x="95" y="347" textAnchor="middle" fill="#525252" fontSize="11" fontWeight="500">
          No
        </text>
        <polyline
          points="110,354 74,354 74,552 133,552"
          stroke="#140404"
          strokeWidth="1.6"
          fill="none"
          markerEnd="url(#cs25-arrow)"
        />

        {/* Yes branch from Decision 2 */}
        <text x="172" y="395" textAnchor="end" fill="#525252" fontSize="11" fontWeight="500">
          Yes
        </text>
        <line x1="185" y1="382" x2="185" y2="404" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs25-arrow)" />

        {/* Decision 3: Is i != k ? */}
        <polygon
          points="185,406 260,434 185,462 110,434"
          fill="#F5F0FF"
          stroke="#7C3AED"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <text x="185" y="438" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="600">
          Is <tspan fontStyle="italic">i</tspan> ≠ <tspan fontStyle="italic">k</tspan> ?
        </text>

        {/* Yes branch from Decision 3 -> Output i + k */}
        <text x="198" y="476" textAnchor="start" fill="#525252" fontSize="11" fontWeight="500">
          Yes
        </text>
        <line x1="185" y1="462" x2="185" y2="484" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs25-arrow)" />

        {/* Output i + k */}
        <polygon
          points="115,486 265,486 245,516 95,516"
          fill="#F8F8FA"
          stroke="#140404"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <text x="180" y="505" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="500">
          Output <tspan fontStyle="italic">i</tspan> + <tspan fontStyle="italic">k</tspan>
        </text>

        {/* k <- k + 1 box on the right */}
        <rect x="268" y="370" width="84" height="32" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="310" y="390" textAnchor="middle" fill="#140404" fontSize="12">
          <tspan fontStyle="italic">k</tspan> ← <tspan fontStyle="italic">k</tspan> + 1
        </text>

        {/* No branch from Decision 3 -> up to k <- k + 1 */}
        <text x="275" y="448" textAnchor="middle" fill="#525252" fontSize="11" fontWeight="500">
          No
        </text>
        <polyline
          points="260,434 295,434 295,404"
          stroke="#140404"
          strokeWidth="1.6"
          fill="none"
          markerEnd="url(#cs25-arrow)"
        />

        {/* Output i + k -> right and up to k <- k + 1 */}
        <polyline
          points="255,501 325,501 325,404"
          stroke="#140404"
          strokeWidth="1.6"
          fill="none"
          markerEnd="url(#cs25-arrow)"
        />

        {/* k <- k + 1 -> up and left to inner loop junction circle */}
        <polyline
          points="310,370 310,306 191,306"
          stroke="#140404"
          strokeWidth="1.6"
          fill="none"
          markerEnd="url(#cs25-arrow)"
        />

        {/* i <- i + 1 */}
        <rect x="135" y="536" width="100" height="32" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="185" y="556" textAnchor="middle" fill="#140404" fontSize="12.5">
          <tspan fontStyle="italic">i</tspan> ← <tspan fontStyle="italic">i</tspan> + 1
        </text>

        {/* i <- i + 1 -> right and up to outer loop junction circle */}
        <polyline
          points="235,552 362,552 362,154 191,154"
          stroke="#140404"
          strokeWidth="1.6"
          fill="none"
          markerEnd="url(#cs25-arrow)"
        />

        {/* Stop */}
        <rect x="140" y="596" width="90" height="32" rx="16" fill="#FFFFFF" stroke="#140404" strokeWidth="1.8" />
        <text x="185" y="616" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="600">
          Stop
        </text>

        {/* Fig. 1 caption */}
        <text x="315" y="620" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="700">
          Fig. 1
        </text>
      </svg>
    );
  }

  return null;
}
