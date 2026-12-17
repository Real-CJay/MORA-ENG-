import type { DiagramComponentProps } from '../../types';

function heightClass(size: DiagramComponentProps['size']) {
  if (size === 'large') return 'max-h-[74vh] w-auto max-w-full';
  if (size === 'compact') return 'max-h-[230px] w-auto max-w-full';
  if (size === 'option') return 'max-h-[112px] w-auto max-w-full';
  return 'max-h-[360px] w-auto max-w-full';
}

// Log-scale helpers for Ashby charts (plot frame: x ∈ [76, 524], y ∈ [24, 344])
// Density ρ ∈ [100, 30000] kg/m³  -> log10(ρ) ∈ [2, 4.47712]
const X_TICKS = [
  { label: '100', x: 76.0 },
  { label: '300', x: 162.3 },
  { label: '1,000', x: 256.9 },
  { label: '3,000', x: 343.1 },
  { label: '10,000', x: 437.7 },
  { label: '30,000', x: 524.0 }
];

const Y_TICKS_FIG1 = [
  { label: '1,000', y: 24 },
  { label: '100', y: 88 },
  { label: '10', y: 152 },
  { label: '1', y: 216 },
  { label: '0.1', y: 280 },
  { label: '0.01', y: 344 }
];

const Y_TICKS_FIG2 = [
  { label: '10,000', y: 24 },
  { label: '1,000', y: 88 },
  { label: '100', y: 152 },
  { label: '10', y: 216 },
  { label: '1', y: 280 },
  { label: '0.1', y: 344 }
];

export function Mt1023Diagram({ id, size = 'question' }: DiagramComponentProps) {
  const cls = `mx-auto ${heightClass(size)}`;

  // ============================================================================
  // FIGURE 1: Young's Modulus (GPa) vs. Density (kg/m³)  [Q1–Q10]
  // ============================================================================
  if (id === 'mt24-fig1') {
    return (
      <svg
        viewBox="0 0 560 404"
        className={cls}
        fill="none"
        role="img"
        aria-label="Figure 1: Materials selection chart plotting Young's modulus (0.01 to 1,000 GPa) against density (100 to 30,000 kg/m³) for Ceramics, Composites, Metals, Porous Ceramics, Wood, Polymers, and Rubbers"
      >
        <defs>
          <clipPath id="mt24-fig1-plot">
            <rect x="76" y="24" width="448" height="320" />
          </clipPath>
        </defs>

        {/* Outer card border matching exam frame */}
        <rect x="6" y="6" width="548" height="392" rx="10" fill="#FFFFFF" stroke="rgba(20,4,4,0.14)" strokeWidth="1.2" />

        {/* Plot background & log-log gridlines */}
        <rect x="76" y="24" width="448" height="320" fill="#FCFCFD" />
        {X_TICKS.map((t) => (
          <line key={t.label} x1={t.x} y1="24" x2={t.x} y2="344" stroke="rgba(20,4,4,0.10)" strokeWidth="1" />
        ))}
        {Y_TICKS_FIG1.map((t) => (
          <line key={t.label} x1="76" y1={t.y} x2="524" y2={t.y} stroke="rgba(20,4,4,0.10)" strokeWidth="1" />
        ))}

        {/* Clipped Ashby material envelopes */}
        <g clipPath="url(#mt24-fig1-plot)">
          {/* Unlabelled Foams (lower-left corner, faithful to original chart) */}
          <path
            d="M 76 306 C 110 278 168 232 198 236 C 216 240 198 292 142 344 L 76 344 Z"
            fill="#F1F5F9"
            fillOpacity="0.72"
            stroke="#140404"
            strokeWidth="1.4"
          />

          {/* Wood (ρ ≈ 100–1,200 kg/m³, E ≈ 0.08–22 GPa) */}
          <path
            d="M 78 242 C 78 202 84 188 106 174 C 148 148 214 126 248 130 C 266 134 274 166 266 190 C 254 222 162 276 112 288 C 84 292 78 268 78 242 Z"
            fill="#D4D4D8"
            fillOpacity="0.65"
            stroke="#140404"
            strokeWidth="1.5"
          />

          {/* Rubbers (ρ ≈ 950–2,300 kg/m³, E ≈ 0.01–0.09 GPa) */}
          <path
            d="M 254 344 C 255 314 262 288 282 286 C 304 285 326 298 326 312 C 326 324 310 336 292 344 Z"
            fill="#E2E8F0"
            fillOpacity="0.7"
            stroke="#140404"
            strokeWidth="1.5"
          />

          {/* Polymers (ρ ≈ 850–2,300 kg/m³, E ≈ 0.07–9 GPa) */}
          <path
            d="M 244 266 C 242 222 256 164 276 156 C 296 150 326 174 328 200 C 330 226 292 286 262 292 C 248 294 244 282 244 266 Z"
            fill="#CBD5E1"
            fillOpacity="0.68"
            stroke="#140404"
            strokeWidth="1.5"
          />

          {/* Porous Ceramics (ρ ≈ 1,200–3,200 kg/m³, E ≈ 8–70 GPa) */}
          <path
            d="M 274 148 C 268 134 282 114 312 106 C 340 100 358 112 350 132 C 342 150 310 164 286 158 C 278 156 276 152 274 148 Z"
            fill="#F3F4F6"
            fillOpacity="0.78"
            stroke="#140404"
            strokeWidth="1.4"
          />

          {/* Ceramics (ρ ≈ 2,000–13,500 kg/m³, E ≈ 75–1,000 GPa) */}
          <path
            d="M 310 92 C 306 64 330 34 358 24 L 380 24 C 416 34 452 54 468 72 C 452 94 374 118 334 114 C 318 112 312 104 310 92 Z"
            fill="#E5E7EB"
            fillOpacity="0.72"
            stroke="#140404"
            strokeWidth="1.5"
          />

          {/* Composites (ρ ≈ 1,350–2,150 kg/m³, E ≈ 8–240 GPa) */}
          <path
            d="M 276 112 C 276 76 282 64 297 64 C 312 64 318 76 318 112 C 318 144 310 160 297 160 C 284 160 276 144 276 112 Z"
            fill="#9CA3AF"
            fillOpacity="0.82"
            stroke="#140404"
            strokeWidth="1.6"
          />

          {/* Metals (ρ ≈ 1,750–21,000 kg/m³, E ≈ 15–430 GPa; rightmost point at ρ≈21,000, E≈200 GPa -> x=496, y=69) */}
          <path
            d="M 304 106 C 318 82 374 68 432 54 C 464 46 488 44 494 49 C 499 56 498 69 496 80 C 490 108 468 136 446 144 C 424 148 352 134 316 118 C 306 114 302 110 304 106 Z"
            fill="#EAFAEE"
            fillOpacity="0.76"
            stroke="#140404"
            strokeWidth="1.6"
          />
        </g>

        {/* Plot border */}
        <rect x="76" y="24" width="448" height="320" stroke="#140404" strokeWidth="1.6" fill="none" />

        {/* Leader lines & Material Class Labels */}
        <g fontSize="11.5" fontWeight="600" fill="#140404">
          <line x1="126" y1="116" x2="152" y2="154" stroke="#140404" strokeWidth="0.9" />
          <text x="116" y="112" textAnchor="middle">Wood</text>

          <line x1="250" y1="62" x2="288" y2="76" stroke="#140404" strokeWidth="0.9" />
          <text x="244" y="65" textAnchor="end">Composites</text>

          <line x1="446" y1="42" x2="430" y2="52" stroke="#140404" strokeWidth="0.9" />
          <text x="450" y="42">Ceramics</text>

          <line x1="336" y1="146" x2="366" y2="170" stroke="#140404" strokeWidth="0.9" />
          <text x="370" y="176">Porous</text>
          <text x="370" y="190">Ceramics</text>

          <line x1="454" y1="138" x2="464" y2="168" stroke="#140404" strokeWidth="0.9" />
          <text x="470" y="182" textAnchor="middle">Metals</text>

          <line x1="312" y1="234" x2="356" y2="246" stroke="#140404" strokeWidth="0.9" />
          <text x="360" y="250">Polymers</text>

          <line x1="322" y1="312" x2="356" y2="314" stroke="#140404" strokeWidth="0.9" />
          <text x="360" y="318">Rubbers</text>
        </g>

        {/* Y-axis ticks & title */}
        <g fontSize="10.5" fill="#140404" textAnchor="end">
          {Y_TICKS_FIG1.map((t) => (
            <text key={t.label} x="70" y={t.y + 4}>
              {t.label}
            </text>
          ))}
        </g>
        <text
          x="22"
          y="184"
          textAnchor="middle"
          fill="#140404"
          fontSize="11.5"
          fontWeight="700"
          transform="rotate(-90 22 184)"
        >
          YOUNG&apos;S MODULUS (GPa)
        </text>

        {/* X-axis ticks, title, and Light / Heavy arrows */}
        <g fontSize="10.5" fill="#140404" textAnchor="middle">
          {X_TICKS.map((t) => (
            <text key={t.label} x={t.x} y="359">
              {t.label}
            </text>
          ))}
        </g>
        <text x="300" y="382" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="700">
          DENSITY (kg/m³)
        </text>

        {/* Light arrow */}
        <line x1="112" y1="378" x2="80" y2="378" stroke="#140404" strokeWidth="1.2" />
        <polygon points="76,378 83,374.5 83,381.5" fill="#140404" />
        <text x="120" y="382" fill="#475569" fontSize="10.5" fontWeight="600">Light</text>

        {/* Heavy arrow */}
        <text x="480" y="382" textAnchor="end" fill="#475569" fontSize="10.5" fontWeight="600">Heavy</text>
        <line x1="488" y1="378" x2="520" y2="378" stroke="#140404" strokeWidth="1.2" />
        <polygon points="524,378 517,374.5 517,381.5" fill="#140404" />
      </svg>
    );
  }

  // ============================================================================
  // FIGURE 2: Strength (MPa) vs. Density (kg/m³)  [Q1–Q10]
  // ============================================================================
  if (id === 'mt24-fig2') {
    return (
      <svg
        viewBox="0 0 560 404"
        className={cls}
        fill="none"
        role="img"
        aria-label="Figure 2: Materials selection chart plotting Strength (0.1 to 10,000 MPa) against Density (100 to 30,000 kg/m³), with compressive strength shown as dashed regions for ceramics, porous ceramics and glasses, and tensile strength for composites, metals, polymers, woods, and rubbers"
      >
        <defs>
          <clipPath id="mt24-fig2-plot">
            <rect x="76" y="24" width="448" height="320" />
          </clipPath>
        </defs>

        <rect x="6" y="6" width="548" height="392" rx="10" fill="#FFFFFF" stroke="rgba(20,4,4,0.14)" strokeWidth="1.2" />

        {/* Plot background & log-log gridlines */}
        <rect x="76" y="24" width="448" height="320" fill="#FCFCFD" />
        {X_TICKS.map((t) => (
          <line key={t.label} x1={t.x} y1="24" x2={t.x} y2="344" stroke="rgba(20,4,4,0.10)" strokeWidth="1" />
        ))}
        {Y_TICKS_FIG2.map((t) => (
          <line key={t.label} x1="76" y1={t.y} x2="524" y2={t.y} stroke="rgba(20,4,4,0.10)" strokeWidth="1" />
        ))}

        {/* Clipped Ashby strength envelopes */}
        <g clipPath="url(#mt24-fig2-plot)">
          {/* Unlabelled lower-left foams contour */}
          <path
            d="M 76 344 L 160 344 C 186 296 208 242 198 220 C 186 204 128 244 76 286 Z"
            fill="#F1F5F9"
            fillOpacity="0.65"
            stroke="#140404"
            strokeWidth="1.3"
          />

          {/* Woods (ρ ≈ 100–1,000 kg/m³, σ ≈ 0.35–80 MPa) */}
          <path
            d="M 77 254 C 76 204 94 188 134 174 C 184 156 244 154 268 164 C 282 176 270 214 236 248 C 194 288 124 316 94 302 C 80 294 77 276 77 254 Z"
            fill="#D4D4D8"
            fillOpacity="0.66"
            stroke="#140404"
            strokeWidth="1.5"
          />

          {/* Rubbers (ρ ≈ 950–2,300 kg/m³, σ ≈ 2–22 MPa) */}
          <path
            d="M 250 226 C 254 196 282 184 314 196 C 328 202 330 216 314 232 C 296 250 272 266 260 256 C 252 248 249 238 250 226 Z"
            fill="#E2E8F0"
            fillOpacity="0.72"
            stroke="#140404"
            strokeWidth="1.5"
          />

          {/* Metals (ρ ≈ 1,750–21,000 kg/m³, σ ≈ 4–2,400 MPa; rightmost apex sits cleanly at ρ≈21,000, σ=100 MPa -> x=496, y=152) */}
          <path
            d="M 332 196 C 324 148 338 92 374 74 C 414 54 462 60 478 72 C 488 86 496 122 496 152 C 496 184 486 220 468 234 C 446 244 388 232 332 196 Z"
            fill="#EAFAEE"
            fillOpacity="0.75"
            stroke="#140404"
            strokeWidth="1.6"
          />

          {/* Polymers (ρ ≈ 850–2,300 kg/m³, σ ≈ 5–90 MPa) */}
          <path
            d="M 244 218 C 236 188 252 162 280 158 C 312 154 334 160 330 172 C 324 186 284 206 258 234 C 250 240 246 232 244 218 Z"
            fill="#CBD5E1"
            fillOpacity="0.74"
            stroke="#140404"
            strokeWidth="1.5"
          />

          {/* Porous ceramics (dashed contour — compressive strength) */}
          <path
            d="M 272 196 C 266 158 282 114 316 106 C 344 102 356 126 354 166 C 352 198 330 218 296 216 C 280 214 274 206 272 196 Z"
            fill="#F8FAFC"
            fillOpacity="0.48"
            stroke="#140404"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />

          {/* Ceramics (dashed contour — compressive strength, ρ ≈ 2,000–12,500 kg/m³, σ ≈ 650–10,000 MPa) */}
          <path
            d="M 310 82 C 306 58 334 32 356 24 L 386 24 C 414 34 452 52 454 66 C 456 80 416 102 368 102 C 334 102 314 94 310 82 Z"
            fill="#F1F5F9"
            fillOpacity="0.7"
            stroke="#140404"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />

          {/* Glasses (dashed ellipse — compressive strength centered right at 300 MPa -> y=121.5) */}
          <ellipse
            cx="344"
            cy="121.5"
            rx="24"
            ry="11"
            fill="#E2E8F0"
            fillOpacity="0.82"
            stroke="#140404"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />

          {/* Composites (shaded vertical ellipse — tensile strength, ρ ≈ 1,350–2,150 kg/m³, σ ≈ 55–1,600 MPa) */}
          <path
            d="M 278 134 C 278 96 286 74 300 74 C 312 74 318 96 318 134 C 318 158 310 170 298 170 C 286 170 278 158 278 134 Z"
            fill="#9CA3AF"
            fillOpacity="0.86"
            stroke="#140404"
            strokeWidth="1.6"
          />
        </g>

        {/* Plot border */}
        <rect x="76" y="24" width="448" height="320" stroke="#140404" strokeWidth="1.6" fill="none" />

        {/* Inset explanatory note box (verbatim from exam Figure 2) */}
        <rect x="264" y="276" width="256" height="64" rx="4" fill="#FFFFFF" fillOpacity="0.96" stroke="#140404" strokeWidth="1.1" />
        <g fontSize="9.8" fill="#140404">
          <text x="272" y="292">For ceramics, porous ceramics &amp; glasses,</text>
          <text x="272" y="305">chart shows the compressive strength; for</text>
          <text x="272" y="318">other materials it shows the tensile</text>
          <text x="272" y="331">strength.</text>
        </g>

        {/* Leader lines & Labels */}
        <g fontSize="11.2" fontWeight="600" fill="#140404">
          <line x1="126" y1="126" x2="156" y2="178" stroke="#140404" strokeWidth="0.9" />
          <text x="118" y="122" textAnchor="middle">Woods</text>

          <line x1="250" y1="68" x2="294" y2="86" stroke="#140404" strokeWidth="0.9" />
          <text x="244" y="70" textAnchor="end">Composites</text>

          <line x1="330" y1="42" x2="348" y2="42" stroke="#140404" strokeWidth="0.9" />
          <text x="324" y="46" textAnchor="end">Ceramics</text>

          <line x1="242" y1="138" x2="270" y2="164" stroke="#140404" strokeWidth="0.9" />
          <text x="240" y="134" textAnchor="end">Polymers</text>

          <line x1="360" y1="124" x2="380" y2="136" stroke="#140404" strokeWidth="0.9" />
          <text x="383" y="142">Glasses</text>

          <line x1="332" y1="204" x2="352" y2="232" stroke="#140404" strokeWidth="0.9" />
          <text x="356" y="238">Porous</text>
          <text x="356" y="251">ceramics</text>

          <line x1="292" y1="244" x2="306" y2="262" stroke="#140404" strokeWidth="0.9" />
          <text x="314" y="272" textAnchor="middle">Rubbers</text>

          <line x1="464" y1="230" x2="474" y2="250" stroke="#140404" strokeWidth="0.9" />
          <text x="484" y="262" textAnchor="middle">Metals</text>
        </g>

        {/* Y-axis ticks & title */}
        <g fontSize="10.5" fill="#140404" textAnchor="end">
          {Y_TICKS_FIG2.map((t) => (
            <text key={t.label} x="70" y={t.y + 4}>
              {t.label}
            </text>
          ))}
        </g>
        <text
          x="22"
          y="184"
          textAnchor="middle"
          fill="#140404"
          fontSize="11.5"
          fontWeight="700"
          transform="rotate(-90 22 184)"
        >
          STRENGTH (MPa)
        </text>

        {/* X-axis ticks, title & Light / Heavy arrows */}
        <g fontSize="10.5" fill="#140404" textAnchor="middle">
          {X_TICKS.map((t) => (
            <text key={t.label} x={t.x} y="359">
              {t.label}
            </text>
          ))}
        </g>
        <text x="300" y="382" textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="700">
          DENSITY (kg/m³)
        </text>

        <line x1="112" y1="378" x2="80" y2="378" stroke="#140404" strokeWidth="1.2" />
        <polygon points="76,378 83,374.5 83,381.5" fill="#140404" />
        <text x="120" y="382" fill="#475569" fontSize="10.5" fontWeight="600">Light</text>

        <text x="480" y="382" textAnchor="end" fill="#475569" fontSize="10.5" fontWeight="600">Heavy</text>
        <line x1="488" y1="378" x2="520" y2="378" stroke="#140404" strokeWidth="1.2" />
        <polygon points="524,378 517,374.5 517,381.5" fill="#140404" />
      </svg>
    );
  }

  // ============================================================================
  // FIGURE 3: Cubic Unit Cell ABCDEFGH with Midpoints P, Q, R, S  [Q26–Q31]
  // ============================================================================
  if (id === 'mt24-fig3') {
    // Vertices:
    // Back face:  E(150,46), D(270,46), C(270,166), H(150,166) [Origin]
    // Front face: F(92,94),  G(212,94), B(212,214), A(92,214)
    // Midpoints:  P(121,70) on EF, Q(241,70) on DG, R(241,190) on CB, S(121,190) on HA
    return (
      <svg
        viewBox="0 0 360 256"
        className={cls}
        fill="none"
        role="img"
        aria-label="Figure 3: Cubic unit cell ABCDEFGH with origin at H, x-axis along HA, y-axis along HC, z-axis along HE, and midpoints P on EF, Q on DG, R on CB, and S on HA"
      >
        {/* Subtle coordinate axis direction accents from origin H */}
        <line x1="150" y1="166" x2="66" y2="235.5" stroke="#15B441" strokeWidth="1.3" strokeDasharray="3 3" />
        <polygon points="62,239 71,237 65,230" fill="#15B441" />
        <text x="54" y="246" fill="#15803D" fontSize="12" fontWeight="700" fontStyle="italic">x</text>

        <line x1="150" y1="166" x2="314" y2="166" stroke="#2563EB" strokeWidth="1.3" strokeDasharray="3 3" />
        <polygon points="320,166 312,162 312,170" fill="#2563EB" />
        <text x="326" y="170" fill="#1D4ED8" fontSize="12" fontWeight="700" fontStyle="italic">y</text>

        <line x1="150" y1="166" x2="150" y2="16" stroke="#7C3AED" strokeWidth="1.3" strokeDasharray="3 3" />
        <polygon points="150,11 146,19 154,19" fill="#7C3AED" />
        <text x="158" y="21" fill="#6D28D9" fontSize="12" fontWeight="700" fontStyle="italic">z</text>

        {/* Back edges (HE, HC, HA) */}
        <line x1="150" y1="46" x2="150" y2="166" stroke="#140404" strokeWidth="2.1" />
        <line x1="150" y1="166" x2="270" y2="166" stroke="#140404" strokeWidth="2.1" />
        <line x1="150" y1="166" x2="92" y2="214" stroke="#140404" strokeWidth="2.1" />

        {/* Outer/remaining cube edges */}
        <line x1="150" y1="46" x2="270" y2="46" stroke="#140404" strokeWidth="2.1" />
        <line x1="270" y1="46" x2="270" y2="166" stroke="#140404" strokeWidth="2.1" />
        <line x1="150" y1="46" x2="92" y2="94" stroke="#140404" strokeWidth="2.1" />
        <line x1="270" y1="46" x2="212" y2="94" stroke="#140404" strokeWidth="2.1" />
        <line x1="270" y1="166" x2="212" y2="214" stroke="#140404" strokeWidth="2.1" />

        {/* Front face ABGF */}
        <rect x="92" y="94" width="120" height="120" stroke="#140404" strokeWidth="2.2" fill="none" />

        {/* Origin marker H */}
        <circle cx="150" cy="166" r="3.6" fill="#140404" />

        {/* Midpoint markers P, Q, R, S */}
        <circle cx="121" cy="70" r="3.4" fill="#15B441" stroke="#FFFFFF" strokeWidth="1" />
        <circle cx="241" cy="70" r="3.4" fill="#15B441" stroke="#FFFFFF" strokeWidth="1" />
        <circle cx="241" cy="190" r="3.4" fill="#15B441" stroke="#FFFFFF" strokeWidth="1" />
        <circle cx="121" cy="190" r="3.4" fill="#15B441" stroke="#FFFFFF" strokeWidth="1" />

        {/* Vertex labels matching Figure 3 verbatim */}
        <g fontSize="14" fontWeight="700" fill="#140404">
          <text x="134" y="47">E</text>
          <text x="276" y="42">D</text>
          <text x="76" y="98">F</text>
          <text x="196" y="87">G</text>
          <text x="132" y="166">H</text>
          <text x="277" y="177">C</text>
          <text x="74" y="218">A</text>
          <text x="195" y="207">B</text>
        </g>

        {/* Midpoint labels P, Q, R, S */}
        <g fontSize="13.5" fontWeight="700" fill="#15803D">
          <text x="106" y="68">P</text>
          <text x="225" y="68">Q</text>
          <text x="252" y="201">R</text>
          <text x="130" y="202">S</text>
        </g>
      </svg>
    );
  }

  // ============================================================================
  // Q26 OPTION DIAGRAMS: Atomic Cross-Sections on a Square Plane  [mt24-q26-opt1..5]
  // ============================================================================
  if (id === 'mt24-q26-opt1') {
    // (i) Single large centered circle (r = 0.433a -> 43.3 px inside 100x100 square)
    return (
      <svg viewBox="0 0 120 120" className={cls} fill="none" role="img" aria-label="Option (i): Square with one large centered circle">
        <rect x="10" y="10" width="100" height="100" fill="#FFFFFF" stroke="#140404" strokeWidth="2.2" />
        <circle cx="60" cy="60" r="43.3" fill="#EAFAEE" stroke="#140404" strokeWidth="2" />
      </svg>
    );
  }

  if (id === 'mt24-q26-opt2') {
    // (ii) Four tangent semicircles centered at the 4 edge midpoints (r = sqrt(2)/4 * a = 35.36 px)
    return (
      <svg viewBox="0 0 120 120" className={cls} fill="none" role="img" aria-label="Option (ii): Square with four tangent semicircles centered at the four edge midpoints">
        <defs>
          <clipPath id="mt24-q26-opt2-clip">
            <rect x="10" y="10" width="100" height="100" />
          </clipPath>
        </defs>
        <rect x="10" y="10" width="100" height="100" fill="#FFFFFF" />
        <g clipPath="url(#mt24-q26-opt2-clip)">
          <circle cx="60" cy="10" r="35.36" fill="#EAFAEE" stroke="#140404" strokeWidth="2" />
          <circle cx="60" cy="110" r="35.36" fill="#EAFAEE" stroke="#140404" strokeWidth="2" />
          <circle cx="10" cy="60" r="35.36" fill="#EAFAEE" stroke="#140404" strokeWidth="2" />
          <circle cx="110" cy="60" r="35.36" fill="#EAFAEE" stroke="#140404" strokeWidth="2" />
        </g>
        <rect x="10" y="10" width="100" height="100" stroke="#140404" strokeWidth="2.2" fill="none" />
      </svg>
    );
  }

  if (id === 'mt24-q26-opt3') {
    // (iii) Four quarter-circles centered at corners touching at edge midpoints (r = 0.5a = 50 px)
    return (
      <svg viewBox="0 0 120 120" className={cls} fill="none" role="img" aria-label="Option (iii): Square with four quarter-circles at corners touching at edge midpoints">
        <defs>
          <clipPath id="mt24-q26-opt3-clip">
            <rect x="10" y="10" width="100" height="100" />
          </clipPath>
        </defs>
        <rect x="10" y="10" width="100" height="100" fill="#FFFFFF" />
        <g clipPath="url(#mt24-q26-opt3-clip)">
          <circle cx="10" cy="10" r="50" fill="#EAFAEE" stroke="#140404" strokeWidth="2" />
          <circle cx="110" cy="10" r="50" fill="#EAFAEE" stroke="#140404" strokeWidth="2" />
          <circle cx="10" cy="110" r="50" fill="#EAFAEE" stroke="#140404" strokeWidth="2" />
          <circle cx="110" cy="110" r="50" fill="#EAFAEE" stroke="#140404" strokeWidth="2" />
        </g>
        <rect x="10" y="10" width="100" height="100" stroke="#140404" strokeWidth="2.2" fill="none" />
      </svg>
    );
  }

  if (id === 'mt24-q26-opt4') {
    // (iv) Empty square — no atoms intersected on plane PQRS of Simple Cubic
    return (
      <svg viewBox="0 0 120 120" className={cls} fill="none" role="img" aria-label="Option (iv): Empty square with no intersected atomic cross-sections">
        <rect x="10" y="10" width="100" height="100" fill="#FFFFFF" stroke="#140404" strokeWidth="2.2" />
      </svg>
    );
  }

  if (id === 'mt24-q26-opt5') {
    // (v) Center circle touching four corner quarter-circles (FCC {100}, r = sqrt(2)/4 * a = 35.36 px)
    return (
      <svg viewBox="0 0 120 120" className={cls} fill="none" role="img" aria-label="Option (v): Square with one center circle tangent to four corner quarter-circles">
        <defs>
          <clipPath id="mt24-q26-opt5-clip">
            <rect x="10" y="10" width="100" height="100" />
          </clipPath>
        </defs>
        <rect x="10" y="10" width="100" height="100" fill="#FFFFFF" />
        <g clipPath="url(#mt24-q26-opt5-clip)">
          <circle cx="60" cy="60" r="35.36" fill="#EAFAEE" stroke="#140404" strokeWidth="2" />
          <circle cx="10" cy="10" r="35.36" fill="#EAFAEE" stroke="#140404" strokeWidth="2" />
          <circle cx="110" cy="10" r="35.36" fill="#EAFAEE" stroke="#140404" strokeWidth="2" />
          <circle cx="10" cy="110" r="35.36" fill="#EAFAEE" stroke="#140404" strokeWidth="2" />
          <circle cx="110" cy="110" r="35.36" fill="#EAFAEE" stroke="#140404" strokeWidth="2" />
        </g>
        <rect x="10" y="10" width="100" height="100" stroke="#140404" strokeWidth="2.2" fill="none" />
      </svg>
    );
  }

  // ============================================================================
  // Q32 OPTION DIAGRAMS: Bravais Unit Cell Types  [mt24-q32-opt1..5]
  // ============================================================================
  if (id === 'mt24-q32-opt1') {
    // (i) Simple (primitive) tetragonal: tall square-base prism, 8 corner points only
    const corners = [
      [34, 24], [86, 24], [86, 108], [34, 108], // front
      [54, 14], [106, 14], [106, 98], [54, 98]  // back
    ];
    return (
      <svg viewBox="0 0 140 124" className={cls} fill="none" role="img" aria-label="Option (i): Simple tetragonal unit cell with 8 corner lattice points">
        {/* Back / hidden edges */}
        <line x1="54" y1="14" x2="54" y2="98" stroke="#64748B" strokeWidth="1.3" strokeDasharray="3 3" />
        <line x1="54" y1="98" x2="106" y2="98" stroke="#64748B" strokeWidth="1.3" strokeDasharray="3 3" />
        <line x1="54" y1="98" x2="34" y2="108" stroke="#64748B" strokeWidth="1.3" strokeDasharray="3 3" />
        {/* Visible edges */}
        <path d="M34 24 H86 V108 H34 Z M34 24 L54 14 H106 L86 24 M106 14 V98 L86 108" stroke="#140404" strokeWidth="1.8" />
        {corners.map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="3.4" fill="#140404" />
        ))}
      </svg>
    );
  }

  if (id === 'mt24-q32-opt2') {
    // (ii) Base-centered monoclinic: slanted vertical edges + top & bottom face centers
    const corners = [
      [38, 22], [92, 22], [84, 108], [30, 108], // front slanted
      [54, 12], [108, 12], [100, 98], [46, 98]  // back slanted
    ];
    return (
      <svg viewBox="0 0 140 124" className={cls} fill="none" role="img" aria-label="Option (ii): Base-centered monoclinic unit cell with slanted sides and top and bottom face-centered lattice points">
        {/* Back / hidden edges */}
        <line x1="54" y1="12" x2="46" y2="98" stroke="#64748B" strokeWidth="1.3" strokeDasharray="3 3" />
        <line x1="46" y1="98" x2="100" y2="98" stroke="#64748B" strokeWidth="1.3" strokeDasharray="3 3" />
        <line x1="46" y1="98" x2="30" y2="108" stroke="#64748B" strokeWidth="1.3" strokeDasharray="3 3" />
        {/* Visible edges */}
        <path d="M38 22 H92 L84 108 H30 Z M38 22 L54 12 H108 L92 22 M108 12 L100 98 L84 108" stroke="#140404" strokeWidth="1.8" />
        {corners.map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="3.2" fill="#140404" />
        ))}
        {/* Top & bottom base centers */}
        <circle cx="73" cy="17" r="3.8" fill="#15B441" stroke="#140404" strokeWidth="1" />
        <circle cx="65" cy="103" r="3.8" fill="#15B441" stroke="#140404" strokeWidth="1" />
      </svg>
    );
  }

  if (id === 'mt24-q32-opt3') {
    // (iii) Face-centered orthorhombic: wide box, 8 corners + all 6 face centers
    const corners = [
      [22, 30], [102, 30], [102, 106], [22, 106], // front
      [44, 16], [124, 16], [124, 92], [44, 92]    // back
    ];
    return (
      <svg viewBox="0 0 148 124" className={cls} fill="none" role="img" aria-label="Option (iii): Face-centered orthorhombic unit cell with 8 corner points and all 6 face-centered points">
        {/* Back / hidden edges */}
        <line x1="44" y1="16" x2="44" y2="92" stroke="#64748B" strokeWidth="1.3" strokeDasharray="3 3" />
        <line x1="44" y1="92" x2="124" y2="92" stroke="#64748B" strokeWidth="1.3" strokeDasharray="3 3" />
        <line x1="44" y1="92" x2="22" y2="106" stroke="#64748B" strokeWidth="1.3" strokeDasharray="3 3" />
        {/* Visible edges */}
        <path d="M22 30 H102 V106 H22 Z M22 30 L44 16 H124 L102 30 M124 16 V92 L102 106" stroke="#140404" strokeWidth="1.8" />
        {corners.map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="3.1" fill="#140404" />
        ))}
        {/* 6 face centers: top, bottom, left, right, back, front */}
        <circle cx="73" cy="23" r="3.7" fill="#15B441" stroke="#140404" strokeWidth="1" />
        <circle cx="73" cy="99" r="3.7" fill="#15B441" stroke="#140404" strokeWidth="1" />
        <circle cx="33" cy="61" r="3.7" fill="#15B441" stroke="#140404" strokeWidth="1" />
        <circle cx="113" cy="61" r="3.7" fill="#15B441" stroke="#140404" strokeWidth="1" />
        <circle cx="84" cy="54" r="3.7" fill="#15B441" stroke="#140404" strokeWidth="1" />
        <circle cx="62" cy="68" r="3.7" fill="#15B441" stroke="#140404" strokeWidth="1" />
      </svg>
    );
  }

  if (id === 'mt24-q32-opt4') {
    // (iv) Invalid 4-face-centered orthorhombic: 8 corners + ONLY 4 face centers (top, bottom, left, right — NO front/back!)
    const corners = [
      [22, 30], [102, 30], [102, 106], [22, 106],
      [44, 16], [124, 16], [124, 92], [44, 92]
    ];
    return (
      <svg viewBox="0 0 148 124" className={cls} fill="none" role="img" aria-label="Option (iv): Orthorhombic cell with 8 corner points and only 4 face centers (top, bottom, left, right), with front and back faces empty">
        {/* Back / hidden edges */}
        <line x1="44" y1="16" x2="44" y2="92" stroke="#64748B" strokeWidth="1.3" strokeDasharray="3 3" />
        <line x1="44" y1="92" x2="124" y2="92" stroke="#64748B" strokeWidth="1.3" strokeDasharray="3 3" />
        <line x1="44" y1="92" x2="22" y2="106" stroke="#64748B" strokeWidth="1.3" strokeDasharray="3 3" />
        {/* Visible edges */}
        <path d="M22 30 H102 V106 H22 Z M22 30 L44 16 H124 L102 30 M124 16 V92 L102 106" stroke="#140404" strokeWidth="1.8" />
        {corners.map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="3.1" fill="#140404" />
        ))}
        {/* ONLY 4 face centers: top, bottom, left, right */}
        <circle cx="73" cy="23" r="3.7" fill="#15B441" stroke="#140404" strokeWidth="1" />
        <circle cx="73" cy="99" r="3.7" fill="#15B441" stroke="#140404" strokeWidth="1" />
        <circle cx="33" cy="61" r="3.7" fill="#15B441" stroke="#140404" strokeWidth="1" />
        <circle cx="113" cy="61" r="3.7" fill="#15B441" stroke="#140404" strokeWidth="1" />
      </svg>
    );
  }

  // mt24-q32-opt5: (v) Body-centered tetragonal: tall square-base prism + 4 space diagonals + body center
  const corners5 = [
    [34, 24], [86, 24], [86, 108], [34, 108],
    [54, 14], [106, 14], [106, 98], [54, 98]
  ];
  return (
    <svg viewBox="0 0 140 124" className={cls} fill="none" role="img" aria-label="Option (v): Body-centered tetragonal unit cell with 8 corner points and 1 body-centered point at the intersection of space diagonals">
      {/* Back / hidden edges */}
      <line x1="54" y1="14" x2="54" y2="98" stroke="#64748B" strokeWidth="1.3" strokeDasharray="3 3" />
      <line x1="54" y1="98" x2="106" y2="98" stroke="#64748B" strokeWidth="1.3" strokeDasharray="3 3" />
      <line x1="54" y1="98" x2="34" y2="108" stroke="#64748B" strokeWidth="1.3" strokeDasharray="3 3" />
      {/* 4 space diagonals intersecting at body center (70, 61) */}
      <line x1="34" y1="24" x2="106" y2="98" stroke="#64748B" strokeWidth="1.15" />
      <line x1="86" y1="24" x2="54" y2="98" stroke="#64748B" strokeWidth="1.15" />
      <line x1="34" y1="108" x2="106" y2="14" stroke="#64748B" strokeWidth="1.15" />
      <line x1="86" y1="108" x2="54" y2="14" stroke="#64748B" strokeWidth="1.15" />
      {/* Visible edges */}
      <path d="M34 24 H86 V108 H34 Z M34 24 L54 14 H106 L86 24 M106 14 V98 L86 108" stroke="#140404" strokeWidth="1.8" />
      {corners5.map(([cx, cy], idx) => (
        <circle key={idx} cx={cx} cy={cy} r="3.2" fill="#140404" />
      ))}
      {/* Body-centered lattice point */}
      <circle cx="70" cy="61" r="4.2" fill="#15B441" stroke="#140404" strokeWidth="1.1" />
    </svg>
  );
}
