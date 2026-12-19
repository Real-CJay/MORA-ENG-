import type { DiagramComponentProps } from '../../types';

function heightClass(size: DiagramComponentProps['size']) {
  if (size === 'large') return 'max-h-[72vh] w-auto max-w-full';
  if (size === 'compact') return 'max-h-[260px] w-auto max-w-full';
  if (size === 'option') return 'max-h-[110px] w-auto max-w-full';
  return 'max-h-[420px] w-auto max-w-full';
}

export function Cs1033_2022_b21Diagram({ id, size = 'question' }: DiagramComponentProps) {
  const cls = `mx-auto ${heightClass(size)}`;

  if (id === 'cs22b21-fig1') {
    return (
      <svg
        viewBox="0 0 420 710"
        className={cls}
        fill="none"
        role="img"
        aria-label="Fig. 1 flowchart: nested loops over lists L1 and L2 counting matching pairs L1[i] = L2[j]"
      >
        <defs>
          <marker
            id="cs22b21-arrow"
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
        <rect x="160" y="10" width="90" height="32" rx="16" fill="#140404" />
        <text x="205" y="30" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="600">
          Start
        </text>
        <line x1="205" y1="42" x2="205" y2="56" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs22b21-arrow)" />

        {/* Input lists L1, L2 */}
        <polygon
          points="115,58 315,58 295,86 95,86"
          fill="#F8F8FA"
          stroke="#140404"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <text x="205" y="76" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="500">
          Input lists L1, L2
        </text>
        <line x1="205" y1="86" x2="205" y2="100" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs22b21-arrow)" />

        {/* Init box */}
        <rect x="135" y="102" width="140" height="72" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="205" y="119" textAnchor="middle" fill="#140404" fontSize="11.5">
          N1 ← len(L1)
        </text>
        <text x="205" y="135" textAnchor="middle" fill="#140404" fontSize="11.5">
          N2 ← len(L2)
        </text>
        <text x="205" y="151" textAnchor="middle" fill="#140404" fontSize="11.5">
          count ← 0
        </text>
        <text x="205" y="167" textAnchor="middle" fill="#140404" fontSize="11.5">
          i ← 0
        </text>
        <line x1="205" y1="174" x2="205" y2="188" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs22b21-arrow)" />

        {/* Outer loop junction */}
        <circle cx="205" cy="195" r="4.5" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <line x1="205" y1="199.5" x2="205" y2="212" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs22b21-arrow)" />

        {/* j <- 0 */}
        <rect x="155" y="214" width="100" height="28" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="205" y="232" textAnchor="middle" fill="#140404" fontSize="12">
          j ← 0
        </text>
        <line x1="205" y1="242" x2="205" y2="255" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs22b21-arrow)" />

        {/* Inner loop junction */}
        <circle cx="205" cy="262" r="4.5" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <line x1="205" y1="266.5" x2="205" y2="279" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs22b21-arrow)" />

        {/* Decision: Is L1[i] = L2[j]? */}
        <polygon
          points="205,281 305,313 205,345 105,313"
          fill="#F5F0FF"
          stroke="#7C3AED"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <text x="205" y="317" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="600">
          Is L1[i] = L2[j]?
        </text>

        {/* Yes branch -> count <- count + 1 */}
        <path d="M305 313 L332 313 L332 332" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs22b21-arrow)" />
        <text x="319" y="307" textAnchor="middle" fill="#140404" fontSize="11" fontWeight="600">
          Yes
        </text>
        <rect x="272" y="334" width="120" height="30" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="332" y="353" textAnchor="middle" fill="#140404" fontSize="11.5">
          count ← count + 1
        </text>

        {/* No branch -> j <- j + 1 */}
        <line x1="205" y1="345" x2="205" y2="376" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs22b21-arrow)" />
        <text x="190" y="363" textAnchor="end" fill="#140404" fontSize="11" fontWeight="600">
          No
        </text>

        {/* Merge from count <- count + 1 into j <- j + 1 */}
        <path d="M332 364 L332 392 L262 392" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs22b21-arrow)" />

        {/* j <- j + 1 */}
        <rect x="155" y="378" width="105" height="28" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="207" y="396" textAnchor="middle" fill="#140404" fontSize="12">
          j ← j + 1
        </text>
        <line x1="205" y1="406" x2="205" y2="420" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs22b21-arrow)" />

        {/* Decision: Is j = N2? */}
        <polygon
          points="205,422 290,450 205,478 120,450"
          fill="#F5F0FF"
          stroke="#7C3AED"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <text x="205" y="454" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="600">
          Is j = N2?
        </text>

        {/* Inner loop No branch -> back to inner loop junction */}
        <path d="M290 450 L404 450 L404 262 L212 262" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs22b21-arrow)" />
        <text x="306" y="444" textAnchor="start" fill="#140404" fontSize="11" fontWeight="600">
          No
        </text>

        {/* Inner loop Yes branch -> i <- i + 1 */}
        <line x1="205" y1="478" x2="205" y2="498" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs22b21-arrow)" />
        <text x="218" y="492" textAnchor="start" fill="#140404" fontSize="11" fontWeight="600">
          Yes
        </text>

        {/* i <- i + 1 */}
        <rect x="155" y="500" width="100" height="28" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="205" y="518" textAnchor="middle" fill="#140404" fontSize="12">
          i ← i + 1
        </text>
        <line x1="205" y1="528" x2="205" y2="542" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs22b21-arrow)" />

        {/* Decision: Is i = N1? */}
        <polygon
          points="205,544 290,572 205,600 120,572"
          fill="#F5F0FF"
          stroke="#7C3AED"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <text x="205" y="576" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="600">
          Is i = N1?
        </text>

        {/* Outer loop No branch -> back to outer loop junction */}
        <path d="M120 572 L36 572 L36 195 L198 195" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs22b21-arrow)" />
        <text x="108" y="566" textAnchor="end" fill="#140404" fontSize="11" fontWeight="600">
          No
        </text>

        {/* Outer loop Yes branch -> Output count */}
        <line x1="205" y1="600" x2="205" y2="618" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs22b21-arrow)" />
        <text x="218" y="613" textAnchor="start" fill="#140404" fontSize="11" fontWeight="600">
          Yes
        </text>

        {/* Output count */}
        <polygon
          points="130,620 295,620 275,648 110,648"
          fill="#F8F8FA"
          stroke="#140404"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <text x="205" y="638" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="500">
          Output count
        </text>
        <line x1="205" y1="648" x2="205" y2="664" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs22b21-arrow)" />

        {/* Stop */}
        <rect x="160" y="666" width="90" height="32" rx="16" fill="#140404" />
        <text x="205" y="686" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="600">
          Stop
        </text>
      </svg>
    );
  }

  return null;
}
