import type { DiagramComponentProps } from '../../types';

function heightClass(size: DiagramComponentProps['size']) {
  if (size === 'large') return 'max-h-[74vh] w-auto max-w-full';
  if (size === 'compact') return 'max-h-[230px] w-auto max-w-full';
  if (size === 'option') return 'max-h-[112px] w-auto max-w-full';
  return 'max-h-[360px] w-auto max-w-full';
}

export function Mt1023_2015Diagram({ id, size = 'question' }: DiagramComponentProps) {
  const cls = `mx-auto ${heightClass(size)}`;

  // ============================================================================
  // FIGURE Q 25: Galvanic Ring of Four Metal Pieces A, B, C, D  [Q25–Q26]
  // ============================================================================
  if (id === 'mt14-fig-q25') {
    return (
      <svg
        viewBox="0 0 320 280"
        className={cls}
        fill="none"
        role="img"
        aria-label="Figure Q 25: Circular ring composed of four equal quadrant metal pieces A (top-left), B (top-right), C (bottom-right), and D (bottom-left) meeting at junctions AB, BC, CD, and DA"
      >
        <rect x="6" y="6" width="308" height="268" rx="10" fill="#FFFFFF" stroke="rgba(20,4,4,0.14)" strokeWidth="1.2" />

        {/* Quadrant fills */}
        {/* A: top-left (180° to 270°) */}
        <path
          d="M 160 128 L 72 128 A 88 88 0 0 1 160 40 Z"
          fill="#FEE2E2"
          stroke="#140404"
          strokeWidth="1.6"
        />
        {/* B: top-right (270° to 360°) */}
        <path
          d="M 160 128 L 160 40 A 88 88 0 0 1 248 128 Z"
          fill="#FEF3C7"
          stroke="#140404"
          strokeWidth="1.6"
        />
        {/* C: bottom-right (0° to 90°) */}
        <path
          d="M 160 128 L 248 128 A 88 88 0 0 1 160 216 Z"
          fill="#E0F2FE"
          stroke="#140404"
          strokeWidth="1.6"
        />
        {/* D: bottom-left (90° to 180°) */}
        <path
          d="M 160 128 L 160 216 A 88 88 0 0 1 72 128 Z"
          fill="#DCFCE7"
          stroke="#140404"
          strokeWidth="1.6"
        />

        {/* Inner cutout circle */}
        <circle cx="160" cy="128" r="46" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />

        {/* Labels A, B, C, D */}
        <text x="112" y="88" textAnchor="middle" fill="#140404" fontSize="18" fontWeight="700" fontFamily="ui-sans-serif, system-ui, sans-serif">
          A
        </text>
        <text x="208" y="88" textAnchor="middle" fill="#140404" fontSize="18" fontWeight="700" fontFamily="ui-sans-serif, system-ui, sans-serif">
          B
        </text>
        <text x="208" y="178" textAnchor="middle" fill="#140404" fontSize="18" fontWeight="700" fontFamily="ui-sans-serif, system-ui, sans-serif">
          C
        </text>
        <text x="112" y="178" textAnchor="middle" fill="#140404" fontSize="18" fontWeight="700" fontFamily="ui-sans-serif, system-ui, sans-serif">
          D
        </text>

        {/* Caption box */}
        <rect x="108" y="232" width="104" height="26" rx="4" fill="#F8FAFC" stroke="#140404" strokeWidth="1.1" />
        <text x="160" y="250" textAnchor="middle" fill="#140404" fontSize="13" fontWeight="600" fontFamily="ui-sans-serif, system-ui, sans-serif">
          Figure Q 25
        </text>
      </svg>
    );
  }

  // ============================================================================
  // FIGURE Q 53: Cubic Unit Cell O-A-B-C-E-F-G-D with Face Centers P & Q  [Q53]
  // ============================================================================
  if (id === 'mt14-fig-q53') {
    // 3D oblique projection: O(0,0,0) -> (180, 210), +x -> (-66, 56), +y -> (140, 0), +z -> (0, -136)
    const O = { x: 180, y: 210 };
    const A = { x: 114, y: 266 };
    const C = { x: 320, y: 210 };
    const B = { x: 254, y: 266 };
    const E = { x: 180, y: 74 };
    const F = { x: 114, y: 130 };
    const D = { x: 320, y: 74 };
    const G = { x: 254, y: 130 };
    // P = center of right face BCGD = (0.5, 1, 0.5)
    const P = { x: (B.x + D.x) / 2, y: (B.y + D.y) / 2 };
    // Q = center of top face EFGD = (0.5, 0.5, 1)
    const Q = { x: (E.x + G.x) / 2, y: (E.y + G.y) / 2 };

    return (
      <svg
        viewBox="0 0 430 330"
        className={cls}
        fill="none"
        role="img"
        aria-label="Figure Q 53: Cubic unit cell with origin O, x-axis along OA, y-axis along OC, z-axis along OE, top vertices E, F, G, D, face center P on face BCGD, and face center Q on top face EFGD"
      >
        <defs>
          <marker id="mt14-fig-q53-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#140404" />
          </marker>
        </defs>

        <rect x="6" y="6" width="418" height="318" rx="10" fill="#FFFFFF" stroke="rgba(20,4,4,0.14)" strokeWidth="1.2" />

        {/* Coordinate axes extending beyond O->A (X), O->C (Y), O->E (Z) */}
        <line x1={O.x} y1={O.y} x2={A.x - 36} y2={A.y + 30} stroke="#140404" strokeWidth="1.5" markerEnd="url(#mt14-fig-q53-arrow)" />
        <line x1={O.x} y1={O.y} x2={C.x + 56} y2={C.y} stroke="#140404" strokeWidth="1.5" markerEnd="url(#mt14-fig-q53-arrow)" />
        <line x1={O.x} y1={O.y} x2={E.x} y2={E.y - 42} stroke="#140404" strokeWidth="1.5" markerEnd="url(#mt14-fig-q53-arrow)" />

        {/* Axis labels */}
        <text x={A.x - 46} y={A.y + 44} fill="#140404" fontSize="14" fontWeight="700" fontFamily="ui-sans-serif, system-ui, sans-serif">
          X
        </text>
        <text x={C.x + 64} y={C.y + 5} fill="#140404" fontSize="14" fontWeight="700" fontFamily="ui-sans-serif, system-ui, sans-serif">
          Y
        </text>
        <text x={E.x + 8} y={E.y - 36} fill="#140404" fontSize="14" fontWeight="700" fontFamily="ui-sans-serif, system-ui, sans-serif">
          Z
        </text>

        {/* Cube edges */}
        {/* Back/bottom */}
        <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="#140404" strokeWidth="1.6" />
        <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke="#140404" strokeWidth="1.6" />
        {/* Vertical */}
        <line x1={A.x} y1={A.y} x2={F.x} y2={F.y} stroke="#140404" strokeWidth="1.6" />
        <line x1={B.x} y1={B.y} x2={G.x} y2={G.y} stroke="#140404" strokeWidth="1.6" />
        <line x1={C.x} y1={C.y} x2={D.x} y2={D.y} stroke="#140404" strokeWidth="1.6" />
        {/* Top face */}
        <line x1={E.x} y1={E.y} x2={F.x} y2={F.y} stroke="#140404" strokeWidth="1.6" />
        <line x1={F.x} y1={F.y} x2={G.x} y2={G.y} stroke="#140404" strokeWidth="1.6" />
        <line x1={G.x} y1={G.y} x2={D.x} y2={D.y} stroke="#140404" strokeWidth="1.6" />
        <line x1={D.x} y1={D.y} x2={E.x} y2={E.y} stroke="#140404" strokeWidth="1.6" />

        {/* Dashed face diagonals defining Q (top face EFGD) and P (right face BCGD) */}
        <line x1={E.x} y1={E.y} x2={G.x} y2={G.y} stroke="#2563EB" strokeWidth="1.3" strokeDasharray="5 4" />
        <line x1={F.x} y1={F.y} x2={D.x} y2={D.y} stroke="#2563EB" strokeWidth="1.3" strokeDasharray="5 4" />
        <line x1={B.x} y1={B.y} x2={D.x} y2={D.y} stroke="#DC2626" strokeWidth="1.3" strokeDasharray="5 4" />
        <line x1={G.x} y1={G.y} x2={C.x} y2={C.y} stroke="#DC2626" strokeWidth="1.3" strokeDasharray="5 4" />

        {/* Face-center dots P and Q */}
        <circle cx={Q.x} cy={Q.y} r="4" fill="#2563EB" />
        <circle cx={P.x} cy={P.y} r="4" fill="#DC2626" />

        {/* Vertex & point labels */}
        <text x={O.x - 16} y={O.y - 4} fill="#140404" fontSize="13" fontWeight="700" fontFamily="ui-sans-serif, system-ui, sans-serif">O</text>
        <text x={A.x - 16} y={A.y + 4} fill="#140404" fontSize="13" fontWeight="700" fontFamily="ui-sans-serif, system-ui, sans-serif">A</text>
        <text x={B.x + 8} y={B.y + 14} fill="#140404" fontSize="13" fontWeight="700" fontFamily="ui-sans-serif, system-ui, sans-serif">B</text>
        <text x={C.x + 6} y={C.y + 18} fill="#140404" fontSize="13" fontWeight="700" fontFamily="ui-sans-serif, system-ui, sans-serif">C</text>
        <text x={E.x - 16} y={E.y + 2} fill="#140404" fontSize="13" fontWeight="700" fontFamily="ui-sans-serif, system-ui, sans-serif">E</text>
        <text x={F.x - 16} y={F.y + 4} fill="#140404" fontSize="13" fontWeight="700" fontFamily="ui-sans-serif, system-ui, sans-serif">F</text>
        <text x={G.x - 16} y={G.y + 16} fill="#140404" fontSize="13" fontWeight="700" fontFamily="ui-sans-serif, system-ui, sans-serif">G</text>
        <text x={D.x + 8} y={D.y + 2} fill="#140404" fontSize="13" fontWeight="700" fontFamily="ui-sans-serif, system-ui, sans-serif">D</text>
        <text x={Q.x + 6} y={Q.y - 7} fill="#2563EB" fontSize="13" fontWeight="700" fontFamily="ui-sans-serif, system-ui, sans-serif">Q</text>
        <text x={P.x + 8} y={P.y + 4} fill="#DC2626" fontSize="13" fontWeight="700" fontFamily="ui-sans-serif, system-ui, sans-serif">P</text>

        {/* Caption box */}
        <rect x="290" y="280" width="114" height="26" rx="4" fill="#F8FAFC" stroke="#140404" strokeWidth="1.1" />
        <text x="347" y="298" textAnchor="middle" fill="#140404" fontSize="13" fontWeight="600" fontFamily="ui-sans-serif, system-ui, sans-serif">
          Figure Q 53
        </text>
      </svg>
    );
  }

  return null;
}
