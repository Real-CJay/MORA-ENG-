import type { DiagramComponentProps } from '../../types';

function heightClass(size: DiagramComponentProps['size']) {
  if (size === 'large') return 'max-h-[72vh] w-auto max-w-full';
  if (size === 'compact') return 'max-h-[260px] w-auto max-w-full';
  if (size === 'option') return 'max-h-[110px] w-auto max-w-full';
  return 'max-h-[420px] w-auto max-w-full';
}

export function Cs1033_2018Diagram({ id, size = 'question' }: DiagramComponentProps) {
  const cls = `mx-auto ${heightClass(size)}`;

  if (id === 'cs18-fig1') {
    return (
      <svg
        viewBox="0 0 380 510"
        className={cls}
        fill="none"
        role="img"
        aria-label="Fig. 1 flowchart: decides if input N (N > 8) is a prime number by checking divisors k up to square root of N, with blanks (P) and (Q)"
      >
        <defs>
          <marker
            id="cs18-arrow"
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
        <line x1="190" y1="42" x2="190" y2="58" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs18-arrow)" />

        {/* Input N */}
        <polygon
          points="126,60 274,60 256,90 108,90"
          fill="#F8F8FA"
          stroke="#140404"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <text x="190" y="79" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="500">
          Input <tspan fontStyle="italic">N</tspan>
        </text>
        <line x1="190" y1="90" x2="190" y2="106" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs18-arrow)" />

        {/* k <- 2 */}
        <rect x="130" y="108" width="120" height="32" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="190" y="128" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="500">
          <tspan fontStyle="italic">k</tspan> ← 2
        </text>
        <line x1="190" y1="140" x2="190" y2="162" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs18-arrow)" />

        {/* Decision (P) */}
        <polygon
          points="190,164 282,196 190,228 98,196"
          fill="#F5F0FF"
          stroke="#7C3AED"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <text x="190" y="200" textAnchor="middle" fill="#4C1D95" fontSize="12" fontWeight="600">
          Is ...(P)... ?
        </text>

        {/* Y branch left from (P) down to N is not prime */}
        <path
          d="M 98 196 L 64 196 L 64 388 L 106 388"
          stroke="#140404"
          strokeWidth="1.6"
          strokeLinejoin="round"
          markerEnd="url(#cs18-arrow)"
        />
        <text x="82" y="189" textAnchor="middle" fill="#140404" fontSize="11" fontWeight="600">
          Y
        </text>

        {/* N branch down from (P) to (Q) */}
        <line x1="190" y1="228" x2="190" y2="254" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs18-arrow)" />
        <text x="203" y="244" textAnchor="start" fill="#140404" fontSize="11" fontWeight="600">
          N
        </text>

        {/* Process (Q) */}
        <rect x="130" y="256" width="120" height="32" rx="4" fill="#F5F0FF" stroke="#7C3AED" strokeWidth="1.7" />
        <text x="190" y="276" textAnchor="middle" fill="#4C1D95" fontSize="12" fontWeight="600">
          ...(Q)...
        </text>
        <line x1="190" y1="288" x2="190" y2="306" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs18-arrow)" />

        {/* Decision Is k > sqrt(N) ? */}
        <polygon
          points="190,308 282,340 190,372 98,340"
          fill="#FFFFFF"
          stroke="#140404"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <text x="190" y="344" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="500">
          Is <tspan fontStyle="italic">k</tspan> &gt; √<tspan fontStyle="italic">N</tspan> ?
        </text>

        {/* N branch right looping back above (P) */}
        <path
          d="M 282 340 L 326 340 L 326 151 L 192 151"
          stroke="#140404"
          strokeWidth="1.6"
          strokeLinejoin="round"
          markerEnd="url(#cs18-arrow)"
        />
        <text x="302" y="333" textAnchor="middle" fill="#140404" fontSize="11" fontWeight="600">
          N
        </text>

        {/* Y branch down to N is prime */}
        <path
          d="M 190 372 L 190 388 L 266 388 L 266 402"
          stroke="#140404"
          strokeWidth="1.6"
          strokeLinejoin="round"
          markerEnd="url(#cs18-arrow)"
        />
        <text x="203" y="384" textAnchor="start" fill="#140404" fontSize="11" fontWeight="600">
          Y
        </text>

        {/* Output: N is not prime */}
        <polygon
          points="42,404 182,404 166,434 26,434"
          fill="#F8F8FA"
          stroke="#140404"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <text x="104" y="423" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="500">
          <tspan fontStyle="italic">N</tspan> is not prime
        </text>

        {/* Output: N is prime */}
        <polygon
          points="206,404 342,404 326,434 190,434"
          fill="#F8F8FA"
          stroke="#140404"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <text x="266" y="423" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="500">
          <tspan fontStyle="italic">N</tspan> is prime
        </text>

        {/* Merge to Stop */}
        <path
          d="M 104 434 L 104 452 L 266 452 L 266 434"
          stroke="#140404"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <line x1="190" y1="452" x2="190" y2="466" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs18-arrow)" />

        {/* Stop */}
        <rect x="145" y="468" width="90" height="32" rx="16" fill="#140404" />
        <text x="190" y="488" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="600">
          Stop
        </text>

        {/* Figure label */}
        <text x="330" y="492" textAnchor="end" fill="#4B5563" fontSize="12" fontWeight="600">
          Fig. 1
        </text>
      </svg>
    );
  }

  return null;
}
