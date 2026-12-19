import type { DiagramComponentProps } from '../../types';

function heightClass(size: DiagramComponentProps['size']) {
  if (size === 'large') return 'max-h-[72vh] w-auto max-w-full';
  if (size === 'compact') return 'max-h-[260px] w-auto max-w-full';
  if (size === 'option') return 'max-h-[110px] w-auto max-w-full';
  return 'max-h-[420px] w-auto max-w-full';
}

export function Cs1033_2017Diagram({ id, size = 'question' }: DiagramComponentProps) {
  const cls = `mx-auto ${heightClass(size)}`;

  if (id === 'cs17-fig1') {
    return (
      <svg
        viewBox="0 0 360 560"
        className={cls}
        fill="none"
        role="img"
        aria-label="Fig. 1 flowchart: finds the largest element in array A of 500 positive numbers with blanks (P) and (Q)"
      >
        <defs>
          <marker
            id="cs17-arrow"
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
        <line x1="180" y1="42" x2="180" y2="58" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs17-arrow)" />

        {/* Input array A */}
        <polygon
          points="105,60 275,60 255,90 85,90"
          fill="#F8F8FA"
          stroke="#140404"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <text x="180" y="79" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="500">
          Input array <tspan fontStyle="italic">A</tspan>
        </text>
        <line x1="180" y1="90" x2="180" y2="108" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs17-arrow)" />

        {/* k <- 0, M <- 0 */}
        <rect x="115" y="110" width="130" height="32" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="180" y="130" textAnchor="middle" fill="#140404" fontSize="12">
          k ← 0, M ← 0
        </text>
        <line x1="180" y1="142" x2="180" y2="176" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs17-arrow)" />

        {/* Decision: Is A[k] > M ? */}
        <polygon
          points="180,178 268,208 180,238 92,208"
          fill="#FFFFFF"
          stroke="#140404"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <text x="180" y="212" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="500">
          Is A[k] &gt; M ?
        </text>

        {/* Y branch to (P) */}
        <line x1="180" y1="238" x2="180" y2="262" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs17-arrow)" />
        <text x="190" y="254" fill="#140404" fontSize="11" fontWeight="600">
          Y
        </text>

        {/* Blank (P) */}
        <rect x="118" y="264" width="124" height="32" rx="4" fill="#F5F0FF" stroke="#7C3AED" strokeWidth="1.7" />
        <text x="180" y="284" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="600">
          …..(P)…..
        </text>
        <line x1="180" y1="296" x2="180" y2="322" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs17-arrow)" />

        {/* N branch from Is A[k] > M ? around left to k <- k + 1 */}
        <text x="76" y="202" fill="#140404" fontSize="11" fontWeight="600">
          N
        </text>
        <polyline
          points="92,208 54,208 54,340 124,340"
          stroke="#140404"
          strokeWidth="1.6"
          markerEnd="url(#cs17-arrow)"
        />

        {/* k <- k + 1 */}
        <rect x="126" y="324" width="108" height="32" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="180" y="344" textAnchor="middle" fill="#140404" fontSize="12">
          k ← k + 1
        </text>
        <line x1="180" y1="356" x2="180" y2="376" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs17-arrow)" />

        {/* Decision (Q) */}
        <polygon
          points="180,378 268,408 180,438 92,408"
          fill="#F5F0FF"
          stroke="#7C3AED"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <text x="180" y="412" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="600">
          …..(Q)…..
        </text>

        {/* N branch from (Q) looping back up to before Is A[k] > M ? */}
        <text x="276" y="402" fill="#140404" fontSize="11" fontWeight="600">
          N
        </text>
        <polyline
          points="268,408 312,408 312,160 182,160"
          stroke="#140404"
          strokeWidth="1.6"
          markerEnd="url(#cs17-arrow)"
        />

        {/* Y branch to Output M */}
        <line x1="180" y1="438" x2="180" y2="462" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs17-arrow)" />
        <text x="190" y="454" fill="#140404" fontSize="11" fontWeight="600">
          Y
        </text>

        {/* Output M */}
        <polygon
          points="115,464 265,464 245,494 95,494"
          fill="#F8F8FA"
          stroke="#140404"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <text x="180" y="483" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="500">
          Output <tspan fontStyle="italic">M</tspan>
        </text>
        <line x1="180" y1="494" x2="180" y2="514" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs17-arrow)" />

        {/* Stop */}
        <rect x="135" y="516" width="90" height="32" rx="16" fill="#140404" />
        <text x="180" y="536" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="600">
          Stop
        </text>
      </svg>
    );
  }

  return null;
}
