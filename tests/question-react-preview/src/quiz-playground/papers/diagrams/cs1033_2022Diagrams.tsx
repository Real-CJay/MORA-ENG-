import type { DiagramComponentProps } from '../../types';

function heightClass(size: DiagramComponentProps['size']) {
  if (size === 'large') return 'max-h-[72vh] w-auto max-w-full';
  if (size === 'compact') return 'max-h-[260px] w-auto max-w-full';
  if (size === 'option') return 'max-h-[110px] w-auto max-w-full';
  return 'max-h-[420px] w-auto max-w-full';
}

export function Cs1033_2022Diagram({ id, size = 'question' }: DiagramComponentProps) {
  const cls = `mx-auto ${heightClass(size)}`;

  if (id === 'cs22-fig1') {
    return (
      <svg
        viewBox="0 0 380 650"
        className={cls}
        fill="none"
        role="img"
        aria-label="Fig. 1 flowchart: finds the minimum and maximum elements in list L of length N with blanks (A), (B), and (C)"
      >
        <defs>
          <marker
            id="cs22-arrow"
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
        <line x1="190" y1="42" x2="190" y2="56" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs22-arrow)" />

        {/* Input list L, N */}
        <polygon
          points="105,58 295,58 275,86 85,86"
          fill="#F8F8FA"
          stroke="#140404"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <text x="190" y="76" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="500">
          Input list <tspan fontStyle="italic">L</tspan>, <tspan fontStyle="italic">N</tspan>
        </text>
        <line x1="190" y1="86" x2="190" y2="100" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs22-arrow)" />

        {/* Init min, max, x */}
        <rect x="122" y="102" width="136" height="54" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="190" y="118" textAnchor="middle" fill="#140404" fontSize="11.5">
          min ← L[0]
        </text>
        <text x="190" y="134" textAnchor="middle" fill="#140404" fontSize="11.5">
          max ← L[0]
        </text>
        <text x="190" y="150" textAnchor="middle" fill="#140404" fontSize="11.5">
          x ← 1
        </text>
        <line x1="190" y1="156" x2="190" y2="170" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs22-arrow)" />

        {/* Loop top junction */}
        <circle cx="190" cy="177" r="4.5" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <line x1="190" y1="181.5" x2="190" y2="195" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs22-arrow)" />

        {/* Decision (A) */}
        <polygon
          points="190,197 272,225 190,253 108,225"
          fill="#F5F0FF"
          stroke="#7C3AED"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <text x="190" y="229" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="600">
          Is …. (A) ….?
        </text>

        {/* Yes branch of (A) */}
        <text x="282" y="218" fill="#140404" fontSize="11" fontWeight="600">
          Yes
        </text>
        <polyline
          points="272,225 320,225 320,244"
          stroke="#140404"
          strokeWidth="1.6"
          markerEnd="url(#cs22-arrow)"
        />
        <rect x="274" y="246" width="92" height="28" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="320" y="264" textAnchor="middle" fill="#140404" fontSize="11.5">
          min ← L[x]
        </text>
        <polyline
          points="320,274 320,290 195,290"
          stroke="#140404"
          strokeWidth="1.6"
          markerEnd="url(#cs22-arrow)"
        />

        {/* No branch of (A) */}
        <text x="172" y="272" fill="#140404" fontSize="11" fontWeight="600">
          No
        </text>
        <line x1="190" y1="253" x2="190" y2="284" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs22-arrow)" />

        {/* Junction after (A) */}
        <circle cx="190" cy="290" r="4.5" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <line x1="190" y1="294.5" x2="190" y2="309" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs22-arrow)" />

        {/* Decision: Is max < L[x]? */}
        <polygon
          points="190,311 272,339 190,367 108,339"
          fill="#F5F0FF"
          stroke="#7C3AED"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <text x="190" y="343" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="600">
          Is max &lt; L[x]?
        </text>

        {/* Yes branch of max */}
        <text x="282" y="332" fill="#140404" fontSize="11" fontWeight="600">
          Yes
        </text>
        <polyline
          points="272,339 320,339 320,358"
          stroke="#140404"
          strokeWidth="1.6"
          markerEnd="url(#cs22-arrow)"
        />
        <rect x="274" y="360" width="92" height="28" rx="4" fill="#F5F0FF" stroke="#7C3AED" strokeWidth="1.6" />
        <text x="320" y="378" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="600">
          …. (B) ….
        </text>
        <polyline
          points="320,388 320,404 195,404"
          stroke="#140404"
          strokeWidth="1.6"
          markerEnd="url(#cs22-arrow)"
        />

        {/* No branch of max */}
        <text x="172" y="386" fill="#140404" fontSize="11" fontWeight="600">
          No
        </text>
        <line x1="190" y1="367" x2="190" y2="398" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs22-arrow)" />

        {/* Junction after max */}
        <circle cx="190" cy="404" r="4.5" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <line x1="190" y1="408.5" x2="190" y2="424" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs22-arrow)" />

        {/* x <- x + 1 */}
        <rect x="142" y="426" width="96" height="28" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="190" y="444" textAnchor="middle" fill="#140404" fontSize="12">
          x ← x + 1
        </text>
        <line x1="190" y1="454" x2="190" y2="468" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs22-arrow)" />

        {/* Decision (C) */}
        <polygon
          points="190,470 272,498 190,526 108,498"
          fill="#F5F0FF"
          stroke="#7C3AED"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <text x="190" y="502" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="600">
          Is …. (C) ….?
        </text>

        {/* Yes loop-back of (C) */}
        <text x="84" y="514" fill="#140404" fontSize="11" fontWeight="600">
          Yes
        </text>
        <polyline
          points="108,498 46,498 46,177 184,177"
          stroke="#140404"
          strokeWidth="1.6"
          markerEnd="url(#cs22-arrow)"
        />

        {/* No branch of (C) */}
        <text x="200" y="542" fill="#140404" fontSize="11" fontWeight="600">
          No
        </text>
        <line x1="190" y1="526" x2="190" y2="548" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs22-arrow)" />

        {/* Output min, max */}
        <polygon
          points="115,550 285,550 265,578 95,578"
          fill="#F8F8FA"
          stroke="#140404"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <text x="190" y="568" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="500">
          Output min, max
        </text>
        <line x1="190" y1="578" x2="190" y2="596" stroke="#140404" strokeWidth="1.6" markerEnd="url(#cs22-arrow)" />

        {/* Stop */}
        <rect x="145" y="598" width="90" height="32" rx="16" fill="#140404" />
        <text x="190" y="618" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="600">
          Stop
        </text>

        <text x="315" y="622" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="700">
          Fig. 1
        </text>
      </svg>
    );
  }

  if (id === 'cs22-btree') {
    const nodes = [
      { id: 1, x: 180, y: 34, label: '1' },
      { id: 3, x: 112, y: 94, label: '3' },
      { id: 5, x: 248, y: 94, label: '5' },
      { id: 7, x: 74, y: 162, label: '7' },
      { id: 11, x: 150, y: 162, label: '11' },
      { id: 13, x: 210, y: 162, label: '13' },
      { id: 17, x: 286, y: 162, label: '17' },
      { id: 19, x: 112, y: 230, label: '19' },
      { id: 23, x: 188, y: 230, label: '23' },
    ];
    const edges: Array<[number, number]> = [
      [1, 3],
      [1, 5],
      [3, 7],
      [3, 11],
      [5, 13],
      [5, 17],
      [11, 19],
      [11, 23],
    ];
    const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

    return (
      <svg
        viewBox="0 0 360 264"
        className={cls}
        fill="none"
        role="img"
        aria-label="Binary tree with root 1, children 3 and 5, grandchildren 7, 11, 13, 17, and children of 11 being 19 and 23 (total value 99)"
      >
        <defs>
          <marker
            id="cs22-tree-arrow"
            viewBox="0 0 10 10"
            refX="8.5"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M1 1.5 L9 5 L1 8.5 Z" fill="#140404" />
          </marker>
        </defs>

        {edges.map(([u, v]) => {
          const a = byId[u];
          const b = byId[v];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy);
          const r = 19;
          const x1 = a.x + (dx / dist) * r;
          const y1 = a.y + (dy / dist) * r;
          const x2 = b.x - (dx / dist) * (r + 2);
          const y2 = b.y - (dy / dist) * (r + 2);
          return (
            <line
              key={`${u}-${v}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#140404"
              strokeWidth="1.6"
              markerEnd="url(#cs22-tree-arrow)"
            />
          );
        })}

        {nodes.map((n) => (
          <g key={n.id}>
            <circle cx={n.x} cy={n.y} r="19" fill="#FFFFFF" stroke="#140404" strokeWidth="1.7" />
            <text
              x={n.x}
              y={n.y + 4.5}
              textAnchor="middle"
              fill="#140404"
              fontSize="13"
              fontWeight="600"
            >
              {n.label}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  if (id === 'cs22-cpu-alu') {
    return (
      <svg
        viewBox="0 0 420 310"
        className={cls}
        fill="none"
        role="img"
        aria-label="CPU internal datapath diagram showing Register B and Register C bidirectionally connected to a vertical bus, the bus feeding Register D and the right ALU input, Register D feeding the left ALU input, ALU feeding Accumulator (A), and Accumulator (A) feeding Register D"
      >
        <defs>
          <marker
            id="cs22-bus-arrow"
            viewBox="0 0 10 10"
            refX="8.5"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M1 1.5 L9 5 L1 8.5 Z" fill="#5A9A3A" />
          </marker>
        </defs>

        {/* Main vertical bus on the right-center */}
        <line
          x1="250"
          y1="14"
          x2="250"
          y2="164"
          stroke="#5A9A3A"
          strokeWidth="2"
          markerStart="url(#cs22-bus-arrow)"
          markerEnd="url(#cs22-bus-arrow)"
        />

        {/* Register B */}
        <rect x="282" y="42" width="112" height="28" rx="2" fill="#FFFFFF" stroke="#140404" strokeWidth="1.5" />
        <text x="338" y="60" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="500">
          Register B
        </text>
        <line
          x1="253"
          y1="56"
          x2="280"
          y2="56"
          stroke="#5A9A3A"
          strokeWidth="1.8"
          markerStart="url(#cs22-bus-arrow)"
          markerEnd="url(#cs22-bus-arrow)"
        />

        {/* Register C */}
        <rect x="282" y="84" width="112" height="28" rx="2" fill="#FFFFFF" stroke="#140404" strokeWidth="1.5" />
        <text x="338" y="102" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="500">
          Register C
        </text>
        <line
          x1="253"
          y1="98"
          x2="280"
          y2="98"
          stroke="#5A9A3A"
          strokeWidth="1.8"
          markerStart="url(#cs22-bus-arrow)"
          markerEnd="url(#cs22-bus-arrow)"
        />

        {/* Register D */}
        <rect x="114" y="122" width="112" height="28" rx="2" fill="#FFFFFF" stroke="#140404" strokeWidth="1.5" />
        <text x="170" y="140" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="500">
          Register D
        </text>
        {/* Bus -> Register D */}
        <line
          x1="250"
          y1="136"
          x2="229"
          y2="136"
          stroke="#5A9A3A"
          strokeWidth="1.8"
          markerEnd="url(#cs22-bus-arrow)"
        />
        {/* Register D -> ALU left input */}
        <line
          x1="170"
          y1="150"
          x2="170"
          y2="164"
          stroke="#5A9A3A"
          strokeWidth="1.8"
          markerEnd="url(#cs22-bus-arrow)"
        />

        {/* ALU trapezoid with V-notch */}
        <polygon
          points="130,168 198,168 210,192 222,168 290,168 262,240 158,240"
          fill="#F8F8FA"
          stroke="#140404"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <text x="210" y="206" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="500">
          Arithmetic &amp; Logic
        </text>
        <text x="210" y="220" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="500">
          Unit
        </text>
        <text x="210" y="233" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="500">
          (ALU)
        </text>

        {/* ALU -> Accumulator (A) */}
        <line
          x1="210"
          y1="240"
          x2="210"
          y2="262"
          stroke="#5A9A3A"
          strokeWidth="1.8"
          markerEnd="url(#cs22-bus-arrow)"
        />

        {/* Accumulator (A) */}
        <rect x="154" y="266" width="112" height="28" rx="2" fill="#FFFFFF" stroke="#140404" strokeWidth="1.5" />
        <text x="210" y="284" textAnchor="middle" fill="#140404" fontSize="12.5" fontWeight="500">
          Accumulator (A)
        </text>

        {/* Accumulator (A) -> Register D feedback path */}
        <polyline
          points="154,280 70,280 70,136 111,136"
          stroke="#5A9A3A"
          strokeWidth="2"
          markerEnd="url(#cs22-bus-arrow)"
        />
      </svg>
    );
  }

  return null;
}
