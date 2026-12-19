import type { DiagramComponentProps } from '../../types';

function heightClass(size: DiagramComponentProps['size']) {
  if (size === 'large') return 'max-h-[72vh] w-auto max-w-full';
  if (size === 'compact') return 'max-h-[260px] w-auto max-w-full';
  if (size === 'option') return 'max-h-[110px] w-auto max-w-full';
  return 'max-h-[420px] w-auto max-w-full';
}

export function Cs1033_2019Diagram({ id, size = 'question' }: DiagramComponentProps) {
  const cls = `mx-auto ${heightClass(size)}`;

  if (id === 'cs19-fig1') {
    return (
      <svg
        viewBox="0 0 360 540"
        className={cls}
        fill="none"
        role="img"
        aria-label="Fig. 1 flowchart: inserts even numbers from 100 inputs into list L with blanks (P) and (Q)"
      >
        <defs>
          <marker
            id="cs19-arrow"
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
        <line x1="180" y1="42" x2="180" y2="58" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs19-arrow)" />

        {/* L <- [], n <- 0 */}
        <rect x="110" y="60" width="140" height="32" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="180" y="80" textAnchor="middle" fill="#140404" fontSize="12">
          L ← [ ], n ← 0
        </text>
        <line x1="180" y1="92" x2="180" y2="112" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs19-arrow)" />

        {/* Input X */}
        <polygon
          points="120,114 260,114 240,144 100,144"
          fill="#F8F8FA"
          stroke="#140404"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <text x="180" y="133" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="500">
          Input X
        </text>
        <line x1="180" y1="144" x2="180" y2="164" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs19-arrow)" />

        {/* Decision: Is ...(P)... ? */}
        <polygon
          points="180,166 266,198 180,230 94,198"
          fill="#F5F0FF"
          stroke="#7C3AED"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <text x="180" y="202" textAnchor="middle" fill="#5B21B6" fontSize="12" fontWeight="600">
          Is ...(P)... ?
        </text>

        {/* Y branch down to (Q) */}
        <line x1="180" y1="230" x2="180" y2="254" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs19-arrow)" />
        <text x="192" y="246" fill="#140404" fontSize="11.5" fontWeight="600">
          Y
        </text>

        {/* Process ...(Q)... */}
        <rect x="115" y="256" width="130" height="32" rx="4" fill="#F5F0FF" stroke="#7C3AED" strokeWidth="1.7" />
        <text x="180" y="276" textAnchor="middle" fill="#5B21B6" fontSize="12" fontWeight="600">
          ...(Q)...
        </text>
        <line x1="180" y1="288" x2="180" y2="306" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs19-arrow)" />

        {/* Process n <- n + 1 */}
        <rect x="120" y="308" width="120" height="32" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="180" y="328" textAnchor="middle" fill="#140404" fontSize="12">
          n ← n + 1
        </text>
        <line x1="180" y1="340" x2="180" y2="366" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs19-arrow)" />

        {/* N branch from (P) bypassing (Q) and n <- n + 1? No, joins before Is n < 100? Wait: check Fig. 1! */}
        {/* In Fig. 1: N branch goes left, down past n <- n + 1, and joins right above Is n < 100? Wait: actually it joins ABOVE n <- n + 1 or BELOW n <- n + 1? */}
        {/* Looking closely at Fig. 1 page 14: N branch goes left, down to the line between n <- n + 1 and Is n < 100! Wait — if N bypasses n <- n + 1, then n only counts even numbers! Let's check! */}
        {/* Oh!! Look at Fig. 1 on page 14: the N line goes from left vertex of Is ...(P)...? down to the arrow BETWEEN n <- n + 1 and Is n < 100! */}
        <polyline
          points="94,198 62,198 62,352 178,352"
          stroke="#140404"
          strokeWidth="1.6"
          fill="none"
          markerEnd="url(#cs19-arrow)"
        />
        <text x="76" y="191" fill="#140404" fontSize="11.5" fontWeight="600">
          N
        </text>

        {/* Decision: Is n < 100 ? */}
        <polygon
          points="180,368 258,398 180,428 102,398"
          fill="#FFFFFF"
          stroke="#140404"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <text x="180" y="402" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="500">
          Is n &lt; 100 ?
        </text>

        {/* Y loop back to above Input X */}
        <polyline
          points="258,398 308,398 308,102 182,102"
          stroke="#140404"
          strokeWidth="1.6"
          fill="none"
          markerEnd="url(#cs19-arrow)"
        />
        <text x="272" y="391" fill="#140404" fontSize="11.5" fontWeight="600">
          Y
        </text>

        {/* N branch down to Output L */}
        <line x1="180" y1="428" x2="180" y2="448" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs19-arrow)" />
        <text x="192" y="442" fill="#140404" fontSize="11.5" fontWeight="600">
          N
        </text>

        {/* Output L */}
        <polygon
          points="120,450 260,450 240,480 100,480"
          fill="#F8F8FA"
          stroke="#140404"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <text x="180" y="469" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="500">
          Output L
        </text>
        <line x1="180" y1="480" x2="180" y2="496" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs19-arrow)" />

        {/* Stop */}
        <rect x="135" y="498" width="90" height="32" rx="16" fill="#140404" />
        <text x="180" y="518" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="600">
          Stop
        </text>
      </svg>
    );
  }

  return null;
}
