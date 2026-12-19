import type { DiagramComponentProps } from '../../types';

function heightClass(size: DiagramComponentProps['size']) {
  if (size === 'large') return 'max-h-[72vh] w-auto max-w-full';
  if (size === 'compact') return 'max-h-[260px] w-auto max-w-full';
  if (size === 'option') return 'max-h-[110px] w-auto max-w-full';
  return 'max-h-[420px] w-auto max-w-full';
}

export function Cs1033_2015Diagram({ id, size = 'question' }: DiagramComponentProps) {
  const cls = `mx-auto ${heightClass(size)}`;

  if (id === 'cs15-fig1') {
    return (
      <svg
        viewBox="0 0 360 450"
        className={cls}
        fill="none"
        role="img"
        aria-label="Fig. 1 flowchart: multiplies even elements of array A from index k = 6 down to 2"
      >
        <defs>
          <marker
            id="cs15-arrow"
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
        <line x1="180" y1="42" x2="180" y2="58" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs15-arrow)" />

        {/* k <- 6, M <- 1 */}
        <rect x="108" y="60" width="144" height="32" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="180" y="80" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="500">
          k ← 6, M ← 1
        </text>
        <line x1="180" y1="92" x2="180" y2="122" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs15-arrow)" />

        {/* Decision: Is k < 2 ? */}
        <polygon
          points="180,124 256,154 180,184 104,154"
          fill="#F8F8FA"
          stroke="#140404"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <text x="180" y="158" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="500">
          Is k &lt; 2 ?
        </text>

        {/* Y branch -> Output M */}
        <text x="90" y="148" fill="#140404" fontSize="11.5" fontWeight="600">
          Y
        </text>
        <polyline
          points="104,154 48,154 48,354 128,354"
          stroke="#140404"
          strokeWidth="1.6"
          markerEnd="url(#cs15-arrow)"
        />

        {/* N branch -> Is A[k] even ? */}
        <text x="190" y="198" fill="#140404" fontSize="11.5" fontWeight="600">
          N
        </text>
        <line x1="180" y1="184" x2="180" y2="206" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs15-arrow)" />

        {/* Decision: Is A[k] even ? */}
        <polygon
          points="180,208 264,238 180,268 96,238"
          fill="#F8F8FA"
          stroke="#140404"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <text x="180" y="242" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="500">
          Is A[k] even ?
        </text>

        {/* Y branch -> M <- M * A[k] */}
        <text x="190" y="282" fill="#140404" fontSize="11.5" fontWeight="600">
          Y
        </text>
        <line x1="180" y1="268" x2="180" y2="288" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs15-arrow)" />

        <rect x="116" y="290" width="128" height="32" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="180" y="310" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="500">
          M ← M * A[k]
        </text>

        {/* N branch from Is A[k] even ? -> k <- k - 1 */}
        <text x="272" y="232" fill="#140404" fontSize="11.5" fontWeight="600">
          N
        </text>
        <line x1="264" y1="238" x2="306" y2="238" stroke="#140404" strokeWidth="1.6" />

        {/* From M <- M * A[k] to k <- k - 1 */}
        <polyline
          points="244,306 306,306 306,204"
          stroke="#140404"
          strokeWidth="1.6"
          markerEnd="url(#cs15-arrow)"
        />

        {/* k <- k - 1 */}
        <rect x="264" y="170" width="84" height="32" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="306" y="190" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="500">
          k ← k - 1
        </text>

        {/* Loop back from k <- k - 1 to above Is k < 2 ? */}
        <polyline
          points="306,170 306,108 182,108"
          stroke="#140404"
          strokeWidth="1.6"
          markerEnd="url(#cs15-arrow)"
        />

        {/* Output M */}
        <polygon
          points="138,338 242,338 228,370 124,370"
          fill="#F8F8FA"
          stroke="#140404"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <text x="183" y="358" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="500">
          Output M
        </text>
        <line x1="180" y1="370" x2="180" y2="394" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs15-arrow)" />

        {/* Stop */}
        <rect x="135" y="396" width="90" height="32" rx="16" fill="#140404" />
        <text x="180" y="416" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="600">
          Stop
        </text>

        <text x="290" y="392" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
          Fig. 1
        </text>
      </svg>
    );
  }

  if (id === 'cs15-fig2') {
    return (
      <svg
        viewBox="0 0 430 680"
        className={cls}
        fill="none"
        role="img"
        aria-label="Incomplete bubble sort flowchart with blanks B1, B2, and B3"
      >
        <defs>
          <marker
            id="cs15-arrow2"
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
        <rect x="135" y="8" width="90" height="30" rx="15" fill="#140404" />
        <text x="180" y="27" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="600">
          Start
        </text>
        <line x1="180" y1="38" x2="180" y2="54" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs15-arrow2)" />

        {/* Read input list L */}
        <polygon
          points="100,56 276,56 258,94 82,94"
          fill="#F8F8FA"
          stroke="#140404"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <text x="180" y="72" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="500">
          Read the input list
        </text>
        <text x="180" y="87" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="500">
          of numbers, <tspan fontStyle="italic">L</tspan>
        </text>
        <line x1="180" y1="94" x2="180" y2="110" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs15-arrow2)" />

        {/* Set n = number of elements in the list */}
        <rect x="108" y="112" width="144" height="38" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="180" y="128" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="500">
          Set <tspan fontStyle="italic">n</tspan> = number of
        </text>
        <text x="180" y="143" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="500">
          elements in the list
        </text>
        <line x1="180" y1="150" x2="180" y2="166" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs15-arrow2)" />

        {/* Set swapped = 1 */}
        <rect x="108" y="168" width="144" height="28" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="180" y="186" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="500">
          Set <tspan fontStyle="italic">swapped</tspan> = 1
        </text>
        <line x1="180" y1="196" x2="180" y2="212" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs15-arrow2)" />

        {/* Set k = 0 */}
        <rect x="108" y="214" width="144" height="28" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="180" y="232" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="500">
          Set <tspan fontStyle="italic">k</tspan> = 0
        </text>
        <line x1="180" y1="242" x2="180" y2="258" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs15-arrow2)" />

        {/* Decision B1 */}
        <polygon
          points="180,260 272,290 180,320 88,290"
          fill="#F5F0FF"
          stroke="#7C3AED"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <text x="180" y="294" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="600">
          B1……………?
        </text>

        {/* B1 Yes -> Print the list L -> Finish */}
        <text x="282" y="283" fill="#140404" fontSize="11" fontWeight="600">
          Yes
        </text>
        <polyline
          points="272,290 348,290 348,200"
          stroke="#140404"
          strokeWidth="1.6"
          markerEnd="url(#cs15-arrow2)"
        />
        <polygon
          points="296,162 414,162 396,198 278,198"
          fill="#F8F8FA"
          stroke="#140404"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <text x="346" y="184" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="500">
          Print the list <tspan fontStyle="italic">L</tspan>
        </text>
        <line x1="348" y1="162" x2="348" y2="138" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs15-arrow2)" />
        <rect x="303" y="106" width="90" height="30" rx="15" fill="#140404" />
        <text x="348" y="125" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="600">
          Finish
        </text>

        {/* B1 No -> Set i = 0 */}
        <text x="190" y="334" fill="#140404" fontSize="11" fontWeight="600">
          No
        </text>
        <line x1="180" y1="320" x2="180" y2="342" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs15-arrow2)" />

        <rect x="132" y="344" width="96" height="28" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="180" y="362" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="500">
          Set <tspan fontStyle="italic">i</tspan> = 0
        </text>
        <line x1="180" y1="372" x2="180" y2="388" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs15-arrow2)" />

        {/* Set swapped = 0 */}
        <rect x="114" y="390" width="132" height="28" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="180" y="408" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="500">
          Set <tspan fontStyle="italic">swapped</tspan> = 0
        </text>
        <line x1="180" y1="418" x2="180" y2="434" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs15-arrow2)" />

        {/* Decision: i = n - k */}
        <polygon
          points="180,436 254,464 180,492 106,464"
          fill="#F8F8FA"
          stroke="#140404"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <text x="180" y="468" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="500">
          <tspan fontStyle="italic">i</tspan> = <tspan fontStyle="italic">n</tspan> - <tspan fontStyle="italic">k</tspan>
        </text>

        {/* Yes -> Set k = k + 1 -> loop to B1 */}
        <text x="78" y="456" fill="#140404" fontSize="11" fontWeight="600">
          Yes
        </text>
        <polyline
          points="106,464 56,464 56,374"
          stroke="#140404"
          strokeWidth="1.6"
          markerEnd="url(#cs15-arrow2)"
        />
        <rect x="8" y="344" width="96" height="28" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="56" y="362" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="500">
          Set <tspan fontStyle="italic">k</tspan> = <tspan fontStyle="italic">k</tspan> + 1
        </text>
        <polyline
          points="56,344 56,290 86,290"
          stroke="#140404"
          strokeWidth="1.6"
          markerEnd="url(#cs15-arrow2)"
        />

        {/* No -> B2 */}
        <text x="190" y="506" fill="#140404" fontSize="11" fontWeight="600">
          No
        </text>
        <line x1="180" y1="492" x2="180" y2="514" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs15-arrow2)" />

        {/* Decision B2 */}
        <polygon
          points="180,516 272,544 180,572 88,544"
          fill="#F5F0FF"
          stroke="#7C3AED"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <text x="180" y="548" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="600">
          B2……………?
        </text>

        {/* B2 No -> Set i = i + 1 */}
        <text x="282" y="537" fill="#140404" fontSize="11" fontWeight="600">
          No
        </text>
        <line x1="272" y1="544" x2="314" y2="544" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs15-arrow2)" />

        <rect x="316" y="530" width="96" height="28" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="364" y="548" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="500">
          Set <tspan fontStyle="italic">i</tspan> = <tspan fontStyle="italic">i</tspan>+1
        </text>

        {/* Set i = i+1 loops back to i = n - k */}
        <polyline
          points="364,530 364,464 256,464"
          stroke="#140404"
          strokeWidth="1.6"
          markerEnd="url(#cs15-arrow2)"
        />

        {/* B2 Yes -> Swap L[i] and L[i+1] */}
        <text x="190" y="586" fill="#140404" fontSize="11" fontWeight="600">
          Yes
        </text>
        <line x1="180" y1="572" x2="180" y2="592" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs15-arrow2)" />

        <rect x="108" y="594" width="144" height="28" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="180" y="612" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="500">
          Swap <tspan fontStyle="italic">L</tspan>[<tspan fontStyle="italic">i</tspan>] and <tspan fontStyle="italic">L</tspan>[<tspan fontStyle="italic">i</tspan>+1]
        </text>
        <line x1="180" y1="622" x2="180" y2="638" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs15-arrow2)" />

        {/* B3 */}
        <rect x="108" y="640" width="144" height="28" rx="4" fill="#F5F0FF" stroke="#7C3AED" strokeWidth="1.7" />
        <text x="180" y="658" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="600">
          B3…………….
        </text>

        {/* B3 -> Set i = i+1 */}
        <polyline
          points="252,654 364,654 364,560"
          stroke="#140404"
          strokeWidth="1.6"
          markerEnd="url(#cs15-arrow2)"
        />
      </svg>
    );
  }

  return null;
}
