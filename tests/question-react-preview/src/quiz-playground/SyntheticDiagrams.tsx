import type { DiagramId } from './syntheticBank';

interface DiagramProps {
  id: DiagramId;
  size?: 'question' | 'compact' | 'large';
}

export function SyntheticDiagram({ id, size = 'question' }: DiagramProps) {
  const heightCls =
    size === 'large'
      ? 'max-h-[72vh] w-auto max-w-full'
      : size === 'compact'
        ? 'max-h-[230px] w-auto max-w-full'
        : 'max-h-[340px] w-auto max-w-full';

  if (id === 'cs-matrix-flowchart') {
    return (
      <svg viewBox="0 0 280 410" className={`mx-auto ${heightCls}`} fill="none" role="img" aria-label="Grid threshold scan flowchart">
        <rect x="95" y="8" width="90" height="28" rx="14" fill="#140404" />
        <text x="140" y="26" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="600">Start</text>
        <line x1="140" y1="36" x2="140" y2="54" stroke="#140404" strokeWidth="1.6" />

        <polygon points="56,54 234,54 222,80 44,80" fill="#F8F8F8" stroke="#140404" strokeWidth="1.6" />
        <text x="140" y="71" textAnchor="middle" fill="#140404" fontSize="10.5" fontWeight="500">Input M × M grid G, T</text>
        <line x1="140" y1="80" x2="140" y2="96" stroke="#140404" strokeWidth="1.6" />

        <rect x="85" y="96" width="110" height="32" rx="5" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="140" y="110" textAnchor="middle" fill="#140404" fontSize="10">hits ← 0</text>
        <text x="140" y="123" textAnchor="middle" fill="#140404" fontSize="10">i ← 0</text>
        <line x1="140" y1="128" x2="140" y2="146" stroke="#140404" strokeWidth="1.6" />

        <polygon points="140,146 192,168 140,190 88,168" fill="#F5F0FF" stroke="#9D62FF" strokeWidth="1.7" />
        <text x="140" y="172" textAnchor="middle" fill="#140404" fontSize="10.5" fontWeight="600">Is i &lt; M ?</text>
        <text x="150" y="201" fill="#009B2B" fontSize="9.5" fontWeight="600">Yes</text>
        <text x="64" y="162" fill="#C43939" fontSize="9.5" fontWeight="600">No</text>

        <line x1="140" y1="190" x2="140" y2="206" stroke="#140404" strokeWidth="1.6" />
        <rect x="95" y="206" width="90" height="24" rx="5" fill="#FFFFFF" stroke="#140404" strokeWidth="1.6" />
        <text x="140" y="222" textAnchor="middle" fill="#140404" fontSize="10.5">j ← 0</text>
        <line x1="140" y1="230" x2="140" y2="246" stroke="#140404" strokeWidth="1.6" />

        <polygon points="140,246 192,268 140,290 88,268" fill="#EAFAEE" stroke="#2ac852" strokeWidth="1.7" />
        <text x="140" y="272" textAnchor="middle" fill="#140404" fontSize="10.5" fontWeight="600">Is j ≤ i ?</text>
        <line x1="140" y1="290" x2="140" y2="306" stroke="#140404" strokeWidth="1.6" />

        <rect x="46" y="306" width="188" height="28" rx="6" fill="#FFFCF4" stroke="#D7A613" strokeWidth="1.6" />
        <text x="140" y="324" textAnchor="middle" fill="#140404" fontSize="10" fontWeight="500">if G[i][j] &gt; T: hits++ ; j++</text>

        <path d="M88 168 H24 V358 H95" stroke="#140404" strokeWidth="1.4" strokeDasharray="3 2" fill="none" />
        <path d="M234 320 H254 V268 H192" stroke="#2ac852" strokeWidth="1.4" strokeDasharray="3 2" fill="none" />
        <path d="M88 268 H42 V137 H140" stroke="#9D62FF" strokeWidth="1.4" strokeDasharray="3 2" fill="none" />

        <polygon points="82,348 206,348 196,370 72,370" fill="#F8F8F8" stroke="#140404" strokeWidth="1.5" />
        <text x="140" y="363" textAnchor="middle" fill="#140404" fontSize="10" fontWeight="500">Output hits</text>
        <line x1="140" y1="370" x2="140" y2="380" stroke="#140404" strokeWidth="1.5" />

        <rect x="95" y="380" width="90" height="24" rx="12" fill="#140404" />
        <text x="140" y="396" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600">Stop</text>
      </svg>
    );
  }

  if (id === 'me-beam-udl') {
    return (
      <svg viewBox="0 0 380 200" className={`mx-auto ${heightCls}`} fill="none" role="img" aria-label="Simply supported beam with partial UDL">
        <rect x="48" y="42" width="142" height="28" rx="4" fill="#FFFBEB" stroke="#D7A613" strokeWidth="1.6" />
        {[64, 92, 120, 148, 176].map((x) => (
          <g key={x}>
            <line x1={x} y1="70" x2={x} y2="104" stroke="#D7A613" strokeWidth="1.6" />
            <path d={`M${x - 4} 98 L${x} 105 L${x + 4} 98`} stroke="#D7A613" strokeWidth="1.6" fill="none" />
          </g>
        ))}
        <text x="119" y="60" textAnchor="middle" fill="#92400E" fontSize="11" fontWeight="600">w = 12 kN/m</text>
        <rect x="44" y="106" width="292" height="12" rx="4" fill="#140404" />
        <polygon points="52,118 40,142 64,142" fill="#F5F5F5" stroke="#140404" strokeWidth="1.7" />
        <circle cx="328" cy="128" r="10" fill="#F5F5F5" stroke="#140404" strokeWidth="1.7" />
        <line x1="34" y1="142" x2="70" y2="142" stroke="#140404" strokeWidth="1.8" />
        <line x1="310" y1="139" x2="346" y2="139" stroke="#140404" strokeWidth="1.8" />
        <text x="52" y="160" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="700">A</text>
        <text x="328" y="160" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="700">B</text>
        <line x1="52" y1="176" x2="190" y2="176" stroke="#64748B" strokeWidth="1.2" />
        <line x1="190" y1="176" x2="328" y2="176" stroke="#64748B" strokeWidth="1.2" strokeDasharray="3 3" />
        <text x="121" y="191" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="600">3.0 m</text>
        <text x="259" y="191" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="600">3.0 m</text>
      </svg>
    );
  }

  if (id === 'me-angle-section') {
    return (
      <svg viewBox="0 0 280 240" className={`mx-auto ${heightCls}`} fill="none" role="img" aria-label="Equal-leg angle section">
        <path d="M72 34 H100 V174 H212 V202 H72 Z" fill="#F5F5F7" stroke="#140404" strokeWidth="2" />
        <line x1="38" y1="144" x2="244" y2="144" stroke="#9D62FF" strokeWidth="1.4" strokeDasharray="4 3" />
        <line x1="130" y1="22" x2="130" y2="224" stroke="#9D62FF" strokeWidth="1.4" strokeDasharray="4 3" />
        <line x1="56" y1="218" x2="212" y2="62" stroke="#D7A613" strokeWidth="1.5" strokeDasharray="5 3" />
        <line x1="72" y1="86" x2="196" y2="210" stroke="#D7A613" strokeWidth="1.5" strokeDasharray="5 3" />
        <circle cx="130" cy="144" r="4.5" fill="#140404" />
        <text x="139" y="138" fill="#140404" fontSize="11" fontWeight="700">C</text>
        <text x="234" y="138" fill="#7C3AED" fontSize="11" fontWeight="600">X–X</text>
        <text x="136" y="34" fill="#7C3AED" fontSize="11" fontWeight="600">Y–Y</text>
        <text x="206" y="58" fill="#B45309" fontSize="11" fontWeight="600">U–U</text>
        <text x="196" y="218" fill="#B45309" fontSize="11" fontWeight="600">V–V</text>
      </svg>
    );
  }

  if (id === 'ce-inclined-manometer') {
    return (
      <svg viewBox="0 0 360 200" className={`mx-auto ${heightCls}`} fill="none" role="img" aria-label="Inclined piezometer tube">
        <circle cx="72" cy="142" r="28" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <circle cx="72" cy="142" r="3.5" fill="#140404" />
        <text x="72" y="185" textAnchor="middle" fill="#140404" fontSize="11" fontWeight="600">Water Pipe</text>
        <line x1="94" y1="129" x2="296" y2="38" stroke="#140404" strokeWidth="12" strokeLinecap="round" />
        <line x1="94" y1="129" x2="296" y2="38" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
        <line x1="94" y1="129" x2="236" y2="65" stroke="#3B82F6" strokeWidth="8" strokeLinecap="round" />
        <line x1="94" y1="142" x2="288" y2="142" stroke="#64748B" strokeWidth="1.2" strokeDasharray="4 3" />
        <line x1="236" y1="65" x2="236" y2="142" stroke="#2563EB" strokeWidth="1.4" strokeDasharray="3 3" />
        <text x="248" y="108" fill="#1D4ED8" fontSize="11.5" fontWeight="700">h</text>
        <text x="158" y="84" fill="#140404" fontSize="11.5" fontWeight="600">L = 0.80 m</text>
        <text x="148" y="135" fill="#475569" fontSize="11" fontWeight="600">θ = 30°</text>
      </svg>
    );
  }

  if (id === 'mt-stress-strain') {
    return (
      <svg viewBox="0 0 340 220" className={`mx-auto ${heightCls}`} fill="none" role="img" aria-label="Engineering stress-strain curve">
        <line x1="48" y1="184" x2="312" y2="184" stroke="#140404" strokeWidth="1.8" />
        <line x1="48" y1="184" x2="48" y2="24" stroke="#140404" strokeWidth="1.8" />
        <path d="M48 184 L96 88 Q120 72 178 48 Q232 34 278 74" stroke="#15B441" strokeWidth="2.6" fill="none" />
        <line x1="96" y1="88" x2="48" y2="88" stroke="#64748B" strokeWidth="1.2" strokeDasharray="3 3" />
        <line x1="96" y1="88" x2="96" y2="184" stroke="#64748B" strokeWidth="1.2" strokeDasharray="3 3" />
        <circle cx="96" cy="88" r="4" fill="#15B441" />
        <circle cx="198" cy="44" r="4" fill="#140404" />
        <text x="18" y="34" fill="#140404" fontSize="11" fontWeight="600">σ (MPa)</text>
        <text x="280" y="204" fill="#140404" fontSize="11" fontWeight="600">Strain ε</text>
        <text x="56" y="83" fill="#15803D" fontSize="10.5" fontWeight="600">240 MPa</text>
        <text x="198" y="35" textAnchor="middle" fill="#140404" fontSize="10.5" fontWeight="600">UTS = 410 MPa</text>
        <text x="96" y="200" textAnchor="middle" fill="#475569" fontSize="10.5">0.002</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 360 200" className={`mx-auto ${heightCls}`} fill="none" role="img" aria-label="Series-parallel DC circuit">
      <path d="M56 156 V48 H118 M174 48 H288 V76 M288 126 V156 H56 M216 48 V76 M216 126 V156" stroke="#140404" strokeWidth="2" />
      <circle cx="56" cy="102" r="22" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
      <text x="56" y="106" textAnchor="middle" fill="#0369A1" fontSize="11" fontWeight="700">12 V</text>
      <rect x="118" y="36" width="56" height="24" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.8" />
      <text x="146" y="52" textAnchor="middle" fill="#140404" fontSize="11" fontWeight="600">R₁ = 2 Ω</text>
      <rect x="200" y="76" width="32" height="50" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.8" />
      <text x="184" y="105" textAnchor="end" fill="#140404" fontSize="11" fontWeight="600">R₂ = 6 Ω</text>
      <rect x="272" y="76" width="32" height="50" rx="4" fill="#FFFFFF" stroke="#140404" strokeWidth="1.8" />
      <text x="312" y="105" fill="#140404" fontSize="11" fontWeight="600">R₃ = 3 Ω</text>
    </svg>
  );
}
