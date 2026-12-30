import { useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import type { DiagramKind } from './syntheticData';

export function KatexFormula({ latex, display = false }: { latex: string; display?: boolean }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode: display,
        throwOnError: false,
        strict: false,
        trust: false
      });
    } catch {
      return latex;
    }
  }, [latex, display]);

  return (
    <span
      className={display ? 'proto-math-display' : 'proto-math-inline'}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export function EngineeringDiagram({ kind, caption }: { kind: DiagramKind; caption?: string }) {
  return (
    <figure className="proto-figure">
      {kind === 'beam' && (
        <svg viewBox="0 0 420 150" role="img" aria-label="Simply supported beam carrying central point load P equals 24 kilonewtons over 6 meters">
          <defs>
            <marker id="proto-arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#3B5BFF" />
            </marker>
          </defs>
          {/* Central load P */}
          <line x1="210" y1="16" x2="210" y2="62" stroke="#3B5BFF" strokeWidth="2.5" markerEnd="url(#proto-arrow)" />
          <text x="220" y="34" fontSize="13" fontWeight="700" fill="#1E3A8A">P = 24 kN</text>
          {/* Beam body */}
          <rect x="52" y="68" width="316" height="14" rx="3" fill="#E2E8F0" stroke="#191919" strokeWidth="2" />
          {/* Left pin support */}
          <polygon points="58,82 46,104 70,104" fill="#FFFFFF" stroke="#191919" strokeWidth="2" />
          <line x1="40" y1="104" x2="76" y2="104" stroke="#64748B" strokeWidth="2" />
          {/* Right roller support */}
          <polygon points="362,82 350,100 374,100" fill="#FFFFFF" stroke="#191919" strokeWidth="2" />
          <circle cx="355" cy="105" r="4" fill="#FFFFFF" stroke="#191919" strokeWidth="1.8" />
          <circle cx="369" cy="105" r="4" fill="#FFFFFF" stroke="#191919" strokeWidth="1.8" />
          <line x1="344" y1="110" x2="380" y2="110" stroke="#64748B" strokeWidth="2" />
          {/* Span dimension */}
          <line x1="58" y1="128" x2="362" y2="128" stroke="#64748B" strokeWidth="1.4" strokeDasharray="4 3" />
          <line x1="58" y1="122" x2="58" y2="134" stroke="#64748B" strokeWidth="1.5" />
          <line x1="210" y1="122" x2="210" y2="134" stroke="#64748B" strokeWidth="1.5" />
          <line x1="362" y1="122" x2="362" y2="134" stroke="#64748B" strokeWidth="1.5" />
          <text x="134" y="143" textAnchor="middle" fontSize="11.5" fill="#475569">L/2 = 3 m</text>
          <text x="286" y="143" textAnchor="middle" fontSize="11.5" fill="#475569">L/2 = 3 m</text>
        </svg>
      )}
      {kind === 'bridge' && (
        <svg viewBox="0 0 380 185" role="img" aria-label="Balanced Wheatstone bridge circuit">
          {/* Diamond loop */}
          <polygon points="190,22 304,92 190,162 76,92" fill="none" stroke="#191919" strokeWidth="2" />
          {/* Galvanometer center */}
          <line x1="76" y1="92" x2="168" y2="92" stroke="#3B5BFF" strokeWidth="2" />
          <line x1="212" y1="92" x2="304" y2="92" stroke="#3B5BFF" strokeWidth="2" />
          <circle cx="190" cy="92" r="22" fill="#EEF2FF" stroke="#3B5BFF" strokeWidth="2" />
          <text x="190" y="96" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1E3A8A">G = 0</text>
          {/* Resistor pills */}
          <rect x="108" y="42" width="48" height="20" rx="5" fill="#FFFFFF" stroke="#191919" strokeWidth="1.8" />
          <text x="132" y="56" textAnchor="middle" fontSize="11" fontWeight="700" fill="#191919">R₁</text>
          <text x="86" y="37" fontSize="11" fill="#475569">120 Ω</text>

          <rect x="224" y="42" width="48" height="20" rx="5" fill="#FFFFFF" stroke="#191919" strokeWidth="1.8" />
          <text x="248" y="56" textAnchor="middle" fontSize="11" fontWeight="700" fill="#191919">R₂</text>
          <text x="266" y="37" fontSize="11" fill="#475569">300 Ω</text>

          <rect x="108" y="122" width="48" height="20" rx="5" fill="#FFFFFF" stroke="#191919" strokeWidth="1.8" />
          <text x="132" y="136" textAnchor="middle" fontSize="11" fontWeight="700" fill="#191919">R₃</text>
          <text x="88" y="156" fontSize="11" fill="#475569">80 Ω</text>

          <rect x="224" y="122" width="48" height="20" rx="5" fill="#FFF8E5" stroke="#D97706" strokeWidth="2" />
          <text x="248" y="136" textAnchor="middle" fontSize="11" fontWeight="700" fill="#92400E">Rₓ ?</text>
          {/* Nodes */}
          <circle cx="190" cy="22" r="4" fill="#191919" />
          <circle cx="190" cy="162" r="4" fill="#191919" />
          <circle cx="76" cy="92" r="4" fill="#3B5BFF" />
          <circle cx="304" cy="92" r="4" fill="#3B5BFF" />
        </svg>
      )}
      {kind === 'fcc' && (
        <svg viewBox="0 0 320 185" role="img" aria-label="Face-centered cubic crystal unit cell">
          {/* Back cube */}
          <rect x="116" y="24" width="108" height="108" fill="none" stroke="#94A3B8" strokeWidth="1.6" strokeDasharray="4 4" />
          {/* Connecting edges */}
          <line x1="76" y1="54" x2="116" y2="24" stroke="#64748B" strokeWidth="1.6" />
          <line x1="184" y1="54" x2="224" y2="24" stroke="#64748B" strokeWidth="1.6" />
          <line x1="76" y1="162" x2="116" y2="132" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="184" y1="162" x2="224" y2="132" stroke="#64748B" strokeWidth="1.6" />
          {/* Front cube */}
          <rect x="76" y="54" width="108" height="108" fill="none" stroke="#191919" strokeWidth="2" />
          {/* Corner atoms */}
          {[
            [116, 24], [224, 24], [116, 132], [224, 132],
            [76, 54], [184, 54], [76, 162], [184, 162]
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r={idx < 4 ? 6.5 : 8} fill={idx < 4 ? '#94A3B8' : '#191919'} stroke="#FFFFFF" strokeWidth="2" />
          ))}
          {/* 6 Face-centered atoms */}
          {[
            [130, 108], [170, 78], [150, 39], [150, 147], [96, 93], [204, 93]
          ].map(([cx, cy], idx) => (
            <circle key={`f-${idx}`} cx={cx} cy={cy} r="8.5" fill="#3B5BFF" stroke="#FFFFFF" strokeWidth="2" />
          ))}
          <text x="244" y="54" fontSize="11" fontWeight="600" fill="#191919">● 8 corners</text>
          <text x="244" y="74" fontSize="11" fontWeight="600" fill="#3B5BFF">● 6 faces</text>
        </svg>
      )}
      {kind === 'stress-strain' && (
        <svg viewBox="0 0 400 175" role="img" aria-label="Engineering stress-strain curve showing points O, A, B, and C">
          {/* Axes */}
          <line x1="50" y1="145" x2="368" y2="145" stroke="#191919" strokeWidth="2" />
          <line x1="50" y1="145" x2="50" y2="18" stroke="#191919" strokeWidth="2" />
          {/* Highlight region A->B */}
          <path d="M 102 88 C 142 62, 200 34, 248 34 L 248 145 L 102 145 Z" fill="#EEF2FF" opacity="0.85" />
          {/* Curve */}
          <path d="M 50 145 L 102 88 C 142 62, 200 34, 248 34 C 288 34, 314 54, 336 74" fill="none" stroke="#3B5BFF" strokeWidth="3" strokeLinecap="round" />
          {/* Points */}
          <circle cx="50" cy="145" r="4" fill="#191919" />
          <circle cx="102" cy="88" r="5" fill="#191919" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="248" cy="34" r="5" fill="#3B5BFF" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="336" cy="74" r="5" fill="#B91C1C" stroke="#FFFFFF" strokeWidth="2" />
          {/* Labels */}
          <text x="38" y="28" fontSize="12" fontWeight="700" fill="#191919">σ</text>
          <text x="358" y="162" fontSize="12" fontWeight="700" fill="#191919">ε</text>
          <text x="42" y="160" fontSize="11" fill="#475569">O</text>
          <text x="92" y="77" fontSize="11.5" fontWeight="700" fill="#191919">A (Yield)</text>
          <text x="248" y="22" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1E3A8A">B (UTS)</text>
          <text x="336" y="94" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#B91C1C">C (Fracture)</text>
        </svg>
      )}
      {caption && <figcaption className="proto-figcaption">{caption}</figcaption>}
    </figure>
  );
}
