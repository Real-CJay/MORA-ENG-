import type { DiagramComponentProps } from '../../types';

function heightClass(size: DiagramComponentProps['size']) {
  if (size === 'large') return 'max-h-[74vh] w-auto max-w-full';
  if (size === 'compact') return 'max-h-[230px] w-auto max-w-full';
  if (size === 'option') return 'max-h-[112px] w-auto max-w-full';
  return 'max-h-[340px] w-auto max-w-full';
}

export function Mt1023_2014Diagram({ id, size = 'question' }: DiagramComponentProps) {
  const cls = `mx-auto ${heightClass(size)}`;

  // ============================================================================
  // Q14 OPTION (i): Square plane with center atom + 4 corner quarter-atoms (FCC 100)
  // ============================================================================
  if (id === 'mt13-q14-i') {
    const r = 35.35; // 100 * sqrt(2) / 4
    return (
      <svg viewBox="0 0 120 120" className={cls} fill="none" role="img" aria-label="Option (i): Square atomic plane with four corner quarter-atoms touching a central atom along the diagonals">
        <defs>
          <clipPath id="mt13-q14-i-clip">
            <rect x="10" y="10" width="100" height="100" />
          </clipPath>
          <radialGradient id="mt13-q14-i-grad" cx="38%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#94A3B8" />
            <stop offset="100%" stopColor="#334155" />
          </radialGradient>
        </defs>
        <rect x="10" y="10" width="100" height="100" fill="#FFFFFF" />
        <g clipPath="url(#mt13-q14-i-clip)">
          <circle cx="10" cy="10" r={r} fill="url(#mt13-q14-i-grad)" stroke="#0F172A" strokeWidth="1.4" />
          <circle cx="110" cy="10" r={r} fill="url(#mt13-q14-i-grad)" stroke="#0F172A" strokeWidth="1.4" />
          <circle cx="10" cy="110" r={r} fill="url(#mt13-q14-i-grad)" stroke="#0F172A" strokeWidth="1.4" />
          <circle cx="110" cy="110" r={r} fill="url(#mt13-q14-i-grad)" stroke="#0F172A" strokeWidth="1.4" />
          <circle cx="60" cy="60" r={r} fill="url(#mt13-q14-i-grad)" stroke="#0F172A" strokeWidth="1.4" />
        </g>
        <rect x="10" y="10" width="100" height="100" stroke="#0F172A" strokeWidth="2" />
      </svg>
    );
  }

  // ============================================================================
  // Q14 OPTION (ii): Square plane with 4 non-touching corner quarter-atoms (BCC 100)
  // ============================================================================
  if (id === 'mt13-q14-ii') {
    const r = 43.3; // 100 * sqrt(3) / 4
    return (
      <svg viewBox="0 0 120 120" className={cls} fill="none" role="img" aria-label="Option (ii): Square atomic plane with four corner quarter-atoms separated by small gaps along the edges">
        <defs>
          <clipPath id="mt13-q14-ii-clip">
            <rect x="10" y="10" width="100" height="100" />
          </clipPath>
          <radialGradient id="mt13-q14-ii-grad" cx="38%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#94A3B8" />
            <stop offset="100%" stopColor="#334155" />
          </radialGradient>
        </defs>
        <rect x="10" y="10" width="100" height="100" fill="#FFFFFF" />
        <g clipPath="url(#mt13-q14-ii-clip)">
          <circle cx="10" cy="10" r={r} fill="url(#mt13-q14-ii-grad)" stroke="#0F172A" strokeWidth="1.4" />
          <circle cx="110" cy="10" r={r} fill="url(#mt13-q14-ii-grad)" stroke="#0F172A" strokeWidth="1.4" />
          <circle cx="10" cy="110" r={r} fill="url(#mt13-q14-ii-grad)" stroke="#0F172A" strokeWidth="1.4" />
          <circle cx="110" cy="110" r={r} fill="url(#mt13-q14-ii-grad)" stroke="#0F172A" strokeWidth="1.4" />
        </g>
        <rect x="10" y="10" width="100" height="100" stroke="#0F172A" strokeWidth="2" />
      </svg>
    );
  }

  // ============================================================================
  // Q14 OPTION (iii): Square plane with 4 corner quarter-atoms touching along edges (SC 100)
  // ============================================================================
  if (id === 'mt13-q14-iii') {
    const r = 50;
    return (
      <svg viewBox="0 0 120 120" className={cls} fill="none" role="img" aria-label="Option (iii): Square atomic plane with four corner quarter-atoms touching along all four edges">
        <defs>
          <clipPath id="mt13-q14-iii-clip">
            <rect x="10" y="10" width="100" height="100" />
          </clipPath>
          <radialGradient id="mt13-q14-iii-grad" cx="38%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#94A3B8" />
            <stop offset="100%" stopColor="#334155" />
          </radialGradient>
        </defs>
        <rect x="10" y="10" width="100" height="100" fill="#FFFFFF" />
        <g clipPath="url(#mt13-q14-iii-clip)">
          <circle cx="10" cy="10" r={r} fill="url(#mt13-q14-iii-grad)" stroke="#0F172A" strokeWidth="1.4" />
          <circle cx="110" cy="10" r={r} fill="url(#mt13-q14-iii-grad)" stroke="#0F172A" strokeWidth="1.4" />
          <circle cx="10" cy="110" r={r} fill="url(#mt13-q14-iii-grad)" stroke="#0F172A" strokeWidth="1.4" />
          <circle cx="110" cy="110" r={r} fill="url(#mt13-q14-iii-grad)" stroke="#0F172A" strokeWidth="1.4" />
        </g>
        <rect x="10" y="10" width="100" height="100" stroke="#0F172A" strokeWidth="2" />
      </svg>
    );
  }

  // ============================================================================
  // Q14 OPTION (iv): Text box — All of the above are close packed
  // ============================================================================
  if (id === 'mt13-q14-iv') {
    return (
      <svg viewBox="0 0 140 100" className={cls} fill="none" role="img" aria-label="Option (iv): All of the above are close packed">
        <rect x="8" y="14" width="124" height="72" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.8" />
        <text x="70" y="42" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="600" fontFamily="system-ui, sans-serif">
          All of the
        </text>
        <text x="70" y="58" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="600" fontFamily="system-ui, sans-serif">
          above are
        </text>
        <text x="70" y="74" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="600" fontFamily="system-ui, sans-serif">
          close packed
        </text>
      </svg>
    );
  }

  // ============================================================================
  // Q14 OPTION (v): Text box — None of the above are close packed
  // ============================================================================
  if (id === 'mt13-q14-v') {
    return (
      <svg viewBox="0 0 140 100" className={cls} fill="none" role="img" aria-label="Option (v): None of the above are close packed">
        <rect x="8" y="14" width="124" height="72" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.8" />
        <text x="70" y="42" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="600" fontFamily="system-ui, sans-serif">
          None of the
        </text>
        <text x="70" y="58" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="600" fontFamily="system-ui, sans-serif">
          above are close
        </text>
        <text x="70" y="74" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="600" fontFamily="system-ui, sans-serif">
          packed
        </text>
      </svg>
    );
  }

  // ============================================================================
  // Q18: Vickers Hardness Testing Indenter (136° pyramid) & Square Impression
  // ============================================================================
  if (id === 'mt13-q18') {
    return (
      <svg
        viewBox="0 0 460 150"
        className={cls}
        fill="none"
        role="img"
        aria-label="Hardness testing diagram showing a diamond pyramid indenter with 136 degree face angle on the left and a square indentation with diagonals d1 and d'1 on the right"
      >
        <defs>
          <marker id="mt13-q18-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F172A" />
          </marker>
        </defs>

        <rect x="6" y="6" width="448" height="138" rx="8" fill="#FFFFFF" stroke="rgba(20,4,4,0.16)" strokeWidth="1.4" />

        {/* Left: Side view of 136° diamond pyramid indenter */}
        {/* Specimen surface */}
        <line x1="56" y1="114" x2="234" y2="114" stroke="#64748B" strokeWidth="1.4" strokeDasharray="4 3" />

        {/* Indenter body */}
        <polygon points="106,56 184,56 184,96 145,112 106,96" fill="#475569" stroke="#0F172A" strokeWidth="1.6" />
        {/* Extended angle lines */}
        <line x1="145" y1="112" x2="54" y2="74" stroke="#0F172A" strokeWidth="1.5" />
        <line x1="145" y1="112" x2="236" y2="74" stroke="#0F172A" strokeWidth="1.5" />

        {/* 136° angle arc */}
        <path d="M 86 78 A 68 68 0 0 1 124 38" stroke="#0F172A" strokeWidth="1.3" markerStart="url(#mt13-q18-arrow)" />
        <path d="M 166 38 A 68 68 0 0 1 204 78" stroke="#0F172A" strokeWidth="1.3" markerEnd="url(#mt13-q18-arrow)" />
        <text x="145" y="42" textAnchor="middle" fill="#0F172A" fontSize="15" fontWeight="700" fontFamily="system-ui, sans-serif">
          136°
        </text>

        {/* Right: Top view of square indentation with diagonals d1 and d'1 */}
        <g transform="translate(345, 86)">
          {/* Square indentation */}
          <rect x="-20" y="-20" width="40" height="40" fill="#1E293B" stroke="#0F172A" strokeWidth="1.5" />
          {/* Pyramid ridges inside square */}
          <line x1="-20" y1="-20" x2="20" y2="20" stroke="#94A3B8" strokeWidth="1" />
          <line x1="20" y1="-20" x2="-20" y2="20" stroke="#94A3B8" strokeWidth="1" />

          {/* Diagonal d1 dimension (top-left to bottom-right) */}
          <line x1="-42" y1="-16" x2="-16" y2="-42" stroke="#0F172A" strokeWidth="1.2" />
          <line x1="16" y1="42" x2="42" y2="16" stroke="#0F172A" strokeWidth="1.2" />
          <line x1="-36" y1="-22" x2="-22" y2="-36" stroke="#0F172A" strokeWidth="1.2" />
          <line x1="-32" y1="-26" x2="26" y2="32" stroke="#0F172A" strokeWidth="1.2" markerStart="url(#mt13-q18-arrow)" markerEnd="url(#mt13-q18-arrow)" />

          {/* Diagonal d'1 dimension (top-right to bottom-left) */}
          <line x1="16" y1="-42" x2="42" y2="-16" stroke="#0F172A" strokeWidth="1.2" />
          <line x1="-42" y1="16" x2="-16" y2="42" stroke="#0F172A" strokeWidth="1.2" />
          <line x1="32" y1="-26" x2="-26" y2="32" stroke="#0F172A" strokeWidth="1.2" markerStart="url(#mt13-q18-arrow)" markerEnd="url(#mt13-q18-arrow)" />

          <text x="-44" y="-34" textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="700" fontFamily="system-ui, sans-serif">
            d₁
          </text>
          <text x="44" y="-34" textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="700" fontFamily="system-ui, sans-serif">
            d′₁
          </text>
        </g>
      </svg>
    );
  }

  // ============================================================================
  // Q26–Q30: Fe–Cu Electrochemical Cell (0.780 V)
  // ============================================================================
  if (id === 'mt13-q26-cell') {
    return (
      <svg
        viewBox="0 0 420 300"
        className={cls}
        fill="none"
        role="img"
        aria-label="Electrochemical cell with an Fe electrode in 1.0 M Fe2+ solution on the left and a Cu electrode in 1.0 M Cu2+ solution on the right, separated by a membrane, connected to a voltmeter reading 0.780 V"
      >
        <defs>
          <marker id="mt13-q26-cell-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F172A" />
          </marker>
        </defs>

        <rect x="6" y="6" width="408" height="288" rx="10" fill="#FFFFFF" stroke="rgba(20,4,4,0.14)" strokeWidth="1.4" />

        {/* Voltmeter at top */}
        <text x="210" y="30" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="700" fontFamily="system-ui, sans-serif">
          0.780 V
        </text>
        <circle cx="210" cy="54" r="18" fill="#F8FAFC" stroke="#0F172A" strokeWidth="1.8" />
        <line x1="201" y1="62" x2="219" y2="46" stroke="#0F172A" strokeWidth="1.6" markerEnd="url(#mt13-q26-cell-arrow)" />
        <text x="210" y="85" textAnchor="middle" fill="#334155" fontSize="11.5" fontWeight="600" fontFamily="system-ui, sans-serif">
          Voltmeter
        </text>

        {/* External wires */}
        <polyline points="122,120 122,54 192,54" stroke="#0F172A" strokeWidth="1.8" />
        <polyline points="228,54 298,54 298,120" stroke="#0F172A" strokeWidth="1.8" />

        {/* Polarity signs and electron flow arrows */}
        <text x="166" y="48" textAnchor="middle" fill="#0F172A" fontSize="16" fontWeight="700" fontFamily="system-ui, sans-serif">
          −
        </text>
        <text x="254" y="48" textAnchor="middle" fill="#0F172A" fontSize="16" fontWeight="700" fontFamily="system-ui, sans-serif">
          +
        </text>
        <line x1="152" y1="64" x2="178" y2="64" stroke="#0F172A" strokeWidth="1.5" markerEnd="url(#mt13-q26-cell-arrow)" />
        <line x1="242" y1="64" x2="268" y2="64" stroke="#0F172A" strokeWidth="1.5" markerEnd="url(#mt13-q26-cell-arrow)" />

        {/* Beaker / Cell container */}
        <rect x="52" y="106" width="316" height="150" fill="#EFF6FF" fillOpacity="0.55" stroke="none" />
        <polyline points="52,96 52,256 368,256 368,96" stroke="#0F172A" strokeWidth="2" />
        {/* Solution surface */}
        <line x1="52" y1="106" x2="368" y2="106" stroke="#3B82F6" strokeWidth="1.4" />

        {/* Membrane divider */}
        <line x1="210" y1="96" x2="210" y2="256" stroke="#0F172A" strokeWidth="2" strokeDasharray="5 4" />
        <line x1="210" y1="274" x2="210" y2="259" stroke="#0F172A" strokeWidth="1.3" markerEnd="url(#mt13-q26-cell-arrow)" />
        <text x="210" y="287" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="600" fontFamily="system-ui, sans-serif">
          Membrane
        </text>

        {/* Left electrode: Fe */}
        <rect x="102" y="120" width="40" height="84" rx="2" fill="#475569" stroke="#0F172A" strokeWidth="1.8" />
        <text x="122" y="166" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="700" fontFamily="system-ui, sans-serif">
          Fe
        </text>
        {/* Oxidation arrow Fe -> Fe2+ */}
        <line x1="142" y1="158" x2="168" y2="158" stroke="#0F172A" strokeWidth="1.5" markerEnd="url(#mt13-q26-cell-arrow)" />
        <text x="184" y="162" textAnchor="middle" fill="#0F172A" fontSize="12.5" fontWeight="700" fontFamily="system-ui, sans-serif">
          Fe²⁺
        </text>
        <text x="126" y="228" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="600" fontFamily="system-ui, sans-serif">
          Fe²⁺ solution,
        </text>
        <text x="126" y="244" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="600" fontFamily="system-ui, sans-serif">
          1.0 M
        </text>

        {/* Right electrode: Cu */}
        <rect x="278" y="120" width="40" height="84" rx="2" fill="#92400E" stroke="#0F172A" strokeWidth="1.8" />
        <text x="298" y="166" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="700" fontFamily="system-ui, sans-serif">
          Cu
        </text>
        {/* Reduction arrow Cu2+ -> Cu */}
        <line x1="344" y1="158" x2="320" y2="158" stroke="#0F172A" strokeWidth="1.5" markerEnd="url(#mt13-q26-cell-arrow)" />
        <text x="354" y="152" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="700" fontFamily="system-ui, sans-serif">
          Cu²⁺
        </text>
        <text x="294" y="228" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="600" fontFamily="system-ui, sans-serif">
          Cu²⁺ solution,
        </text>
        <text x="294" y="244" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="600" fontFamily="system-ui, sans-serif">
          1.0 M
        </text>
      </svg>
    );
  }

  return null;
}
