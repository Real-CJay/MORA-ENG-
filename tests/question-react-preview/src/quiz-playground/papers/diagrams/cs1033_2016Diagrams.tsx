import type { DiagramComponentProps } from '../../types';

function heightClass(size: DiagramComponentProps['size']) {
  if (size === 'large') return 'max-h-[72vh] w-auto max-w-full';
  if (size === 'compact') return 'max-h-[260px] w-auto max-w-full';
  if (size === 'option') return 'max-h-[110px] w-auto max-w-full';
  return 'max-h-[420px] w-auto max-w-full';
}

export function Cs1033_2016Diagram({ id, size = 'question' }: DiagramComponentProps) {
  const cls = `mx-auto ${heightClass(size)}`;

  if (id === 'cs16-fig1') {
    return (
      <svg
        viewBox="0 0 380 460"
        className={cls}
        fill="none"
        role="img"
        aria-label="Fig. 1 flowchart: sums non-zero elements of array A for index k from 0 to 6 and outputs M"
      >
        <defs>
          <marker
            id="cs16-arrow"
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
        <line x1="190" y1="42" x2="190" y2="58" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs16-arrow)" />

        {/* k <- 0, M <- 0 */}
        <rect x="115" y="60" width="150" height="34" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="190" y="81" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="500">
          k ← 0, M ← 0
        </text>
        <line x1="190" y1="94" x2="190" y2="122" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs16-arrow)" />

        {/* Is k > 6 ? */}
        <polygon
          points="190,124 268,154 190,184 112,154"
          fill="#FFFFFF"
          stroke="#140404"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <text x="190" y="158" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="500">
          Is k &gt; 6 ?
        </text>

        {/* N branch down to Is A[k] = 0 ? */}
        <line x1="190" y1="184" x2="190" y2="210" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs16-arrow)" />
        <text x="202" y="201" fill="#140404" fontSize="11.5" fontWeight="600">
          N
        </text>

        {/* Is A[k] = 0 ? */}
        <polygon
          points="190,212 280,244 190,276 100,244"
          fill="#FFFFFF"
          stroke="#140404"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <text x="190" y="248" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="500">
          Is A[k] = 0 ?
        </text>

        {/* N branch down to M <- M + A[k] */}
        <line x1="190" y1="276" x2="190" y2="300" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs16-arrow)" />
        <text x="202" y="292" fill="#140404" fontSize="11.5" fontWeight="600">
          N
        </text>

        {/* M <- M + A[k] */}
        <rect x="122" y="302" width="136" height="34" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="190" y="323" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="500">
          M ← M + A[k]
        </text>

        {/* k <- k + 1 on the right */}
        <rect x="284" y="182" width="84" height="34" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="326" y="203" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="500">
          k ← k + 1
        </text>

        {/* Y branch from Is A[k] = 0 ? to k <- k + 1 */}
        <polyline
          points="280,244 326,244 326,218"
          stroke="#140404"
          strokeWidth="1.6"
          markerEnd="url(#cs16-arrow)"
        />
        <text x="296" y="238" fill="#140404" fontSize="11.5" fontWeight="600">
          Y
        </text>

        {/* From M <- M + A[k] right and up to join k <- k + 1 */}
        <polyline points="258,319 326,319 326,244" stroke="#140404" strokeWidth="1.6" />

        {/* Loop back from k <- k + 1 to above Is k > 6 ? */}
        <polyline
          points="326,182 326,108 192,108"
          stroke="#140404"
          strokeWidth="1.6"
          markerEnd="url(#cs16-arrow)"
        />

        {/* Y branch from Is k > 6 ? down to Output M */}
        <polyline
          points="112,154 58,154 58,370 120,370"
          stroke="#140404"
          strokeWidth="1.6"
          markerEnd="url(#cs16-arrow)"
        />
        <text x="84" y="148" fill="#140404" fontSize="11.5" fontWeight="600">
          Y
        </text>

        {/* Output M */}
        <polygon
          points="132,354 260,354 244,386 116,386"
          fill="#F8F8FA"
          stroke="#140404"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <text x="188" y="374" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="500">
          Output M
        </text>
        <line x1="188" y1="386" x2="188" y2="408" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs16-arrow)" />

        {/* Stop */}
        <rect x="143" y="410" width="90" height="32" rx="16" fill="#140404" />
        <text x="188" y="430" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="600">
          Stop
        </text>

        {/* Fig. 1 caption */}
        <text x="326" y="428" textAnchor="middle" fill="#140404" fontSize="13" fontWeight="700">
          Fig. 1
        </text>
      </svg>
    );
  }

  return null;
}
