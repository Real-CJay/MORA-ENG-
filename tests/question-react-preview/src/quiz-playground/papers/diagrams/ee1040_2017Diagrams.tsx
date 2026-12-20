import type { DiagramComponentProps } from '../../types';

function heightClass(size: DiagramComponentProps['size']) {
  if (size === 'large') return 'max-h-[72vh] w-auto max-w-full';
  if (size === 'compact') return 'max-h-[230px] w-auto max-w-full';
  if (size === 'option') return 'max-h-[110px] w-auto max-w-full';
  return 'max-h-[340px] w-auto max-w-full';
}

function HorizResistor({ x, y }: { x: number; y: number }) {
  return (
    <path
      d={`M${x} ${y} l4 -7 7 14 7 -14 7 14 7 -14 4 7`}
      stroke="#140404"
      strokeWidth="1.8"
      strokeLinejoin="round"
      fill="none"
    />
  );
}

function VertResistor({ x, y }: { x: number; y: number }) {
  return (
    <path
      d={`M${x} ${y} l7 4 -14 6 14 6 -14 6 14 6 -7 4`}
      stroke="#140404"
      strokeWidth="1.8"
      strokeLinejoin="round"
      fill="none"
    />
  );
}

function VertInductor({ x, y }: { x: number; y: number }) {
  return (
    <path
      d={`M${x} ${y} c11 0 11 10 0 10 c-4 0 -4 -3 0 -3 c11 0 11 10 0 10 c-4 0 -4 -3 0 -3 c11 0 11 10 0 10 c-4 0 -4 -3 0 -3 c11 0 11 10 0 10`}
      stroke="#140404"
      strokeWidth="1.8"
      fill="none"
    />
  );
}

function HorizInductor({ x, y }: { x: number; y: number }) {
  return (
    <path
      d={`M${x} ${y} c0 -11 12 -11 12 0 c0 -11 12 -11 12 0 c0 -11 12 -11 12 0`}
      stroke="#140404"
      strokeWidth="1.8"
      fill="none"
    />
  );
}

function VertCapacitor({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <line x1={x - 13} y1={y} x2={x + 13} y2={y} stroke="#140404" strokeWidth="2.4" />
      <line x1={x - 13} y1={y + 8} x2={x + 13} y2={y + 8} stroke="#140404" strokeWidth="2.4" />
    </g>
  );
}

function AcVoltageSource({ cx, cy, r = 18 }: { cx: number; cy: number; r?: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.8" />
      <path
        d={`M${cx - 10} ${cy} c2.5 -8 7.5 -8 10 0 c2.5 8 7.5 8 10 0`}
        stroke="#140404"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  );
}

function sinePath(xStart: number, xEnd: number, yMid: number, amp: number, period: number, phaseRad: number) {
  const pts: string[] = [];
  const steps = 160;
  for (let i = 0; i <= steps; i++) {
    const x = xStart + ((xEnd - xStart) * i) / steps;
    const theta = ((x - xStart) / period) * 2 * Math.PI + phaseRad;
    const y = yMid - amp * Math.sin(theta);
    pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

export function Ee1040_2017Diagram({ id, size = 'question' }: DiagramComponentProps) {
  const cls = `${heightClass(size)} mx-auto block select-none`;

  switch (id) {
    case 'ee17-q7a-waves': {
      const x0 = 78;
      const xEnd = 450;
      const yMid = 112;
      const amp = 56;
      const period = 148;
      // A: reference sin(wt), B: leading sin(wt + 45 deg), C: lagging sin(wt - 45 deg)
      const pathA = sinePath(x0, xEnd, yMid, amp, period, 0);
      const pathB = sinePath(x0, xEnd, yMid, amp, period, Math.PI / 4);
      const pathC = sinePath(x0, xEnd, yMid, amp, period, -Math.PI / 4);
      // Trough x positions: sin(theta) = -1 => theta = 3pi/2
      const troughA = x0 + 0.75 * period; // 189
      const troughB = x0 + (0.75 - 0.125) * period; // 170.5
      const troughC = x0 + (0.75 + 0.125) * period; // 207.5

      return (
        <svg viewBox="0 0 490 235" className={cls} role="img" aria-label="Three sinusoidal voltage waveforms A, B, and C">
          <defs>
            <marker id="ee17-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0 1 L10 5 L0 9 Z" fill="#140404" />
            </marker>
          </defs>
          <rect x="0" y="0" width="490" height="235" rx="10" fill="#FFFFFF" />

          {/* Axes */}
          <line x1="42" y1={yMid} x2="468" y2={yMid} stroke="#140404" strokeWidth="1.6" markerEnd="url(#ee17-arr)" />
          <line x1={x0} y1="186" x2={x0} y2="22" stroke="#140404" strokeWidth="1.6" markerEnd="url(#ee17-arr)" />

          {/* Peak ticks */}
          <line x1={x0 - 6} y1={yMid - amp} x2={x0} y2={yMid - amp} stroke="#140404" strokeWidth="1.4" />
          <line x1={x0 - 6} y1={yMid + amp} x2={x0} y2={yMid + amp} stroke="#140404" strokeWidth="1.4" />
          <text x={x0 - 11} y={yMid - amp + 5} textAnchor="end" fontSize="13" fontWeight="600" fill="#140404">
            V<tspan dy="3" fontSize="10">m</tspan>
          </text>
          <text x={x0 - 11} y={yMid + amp + 5} textAnchor="end" fontSize="13" fontWeight="600" fill="#140404">
            −V<tspan dy="3" fontSize="10">m</tspan>
          </text>
          <text x={x0 - 10} y="24" textAnchor="end" fontSize="14" fontWeight="700" fill="#140404">v(t)</text>
          <text x="466" y={yMid + 18} textAnchor="end" fontSize="14" fontWeight="700" fill="#140404">t</text>

          {/* Waveforms */}
          <path d={pathB} stroke="#0284C7" strokeWidth="2.1" strokeDasharray="6 4" fill="none" />
          <path d={pathA} stroke="#140404" strokeWidth="2.3" fill="none" />
          <path d={pathC} stroke="#D97706" strokeWidth="2.3" strokeDasharray="2.5 3.5" fill="none" />

          {/* Pointer arrows to troughs B, A, C */}
          <line x1={troughB - 14} y1="205" x2={troughB - 2} y2={yMid + amp + 4} stroke="#0284C7" strokeWidth="1.5" markerEnd="url(#ee17-arr)" />
          <line x1={troughA} y1="205" x2={troughA} y2={yMid + amp + 4} stroke="#140404" strokeWidth="1.5" markerEnd="url(#ee17-arr)" />
          <line x1={troughC + 14} y1="205" x2={troughC + 2} y2={yMid + amp + 4} stroke="#D97706" strokeWidth="1.5" markerEnd="url(#ee17-arr)" />

          <text x={troughB - 18} y="222" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0284C7">B</text>
          <text x={troughA} y="222" textAnchor="middle" fontSize="15" fontWeight="700" fill="#140404">A</text>
          <text x={troughC + 18} y="222" textAnchor="middle" fontSize="15" fontWeight="700" fill="#D97706">C</text>
        </svg>
      );
    }

    case 'ee17-q7b-tri': {
      // x: 0 -> 80, scale 50px per us; y: 0 -> 96, +22 -> 52, -44.5 -> 185
      const x0 = 80;
      const y0 = 96;
      const sx = 52;
      return (
        <svg viewBox="0 0 430 220" className={cls} role="img" aria-label="Piecewise triangular alternating waveform over 5 microseconds">
          <defs>
            <marker id="ee17-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0 1 L10 5 L0 9 Z" fill="#140404" />
            </marker>
          </defs>
          <rect x="0" y="0" width="430" height="220" rx="10" fill="#FFFFFF" />

          {/* Shaded areas */}
          <polygon points={`${x0},${y0} ${x0 + 2 * sx},52 ${x0 + 2 * sx},${y0}`} fill="#DBEAFE" opacity="0.7" />
          <polygon points={`${x0 + 4 * sx},${y0} ${x0 + 4 * sx},185 ${x0 + 5 * sx},${y0}`} fill="#FEE2E2" opacity="0.7" />

          {/* Axes */}
          <line x1="56" y1={y0} x2="395" y2={y0} stroke="#140404" strokeWidth="1.6" markerEnd="url(#ee17-arr2)" />
          <line x1={x0} y1="204" x2={x0} y2="20" stroke="#140404" strokeWidth="1.6" markerEnd="url(#ee17-arr2)" />

          {/* Dashed reference lines */}
          <line x1={x0} y1="52" x2={x0 + 2 * sx} y2="52" stroke="#9CA3AF" strokeWidth="1" strokeDasharray="4 4" />
          <line x1={x0} y1="185" x2={x0 + 4 * sx} y2="185" stroke="#9CA3AF" strokeWidth="1" strokeDasharray="4 4" />

          {/* Waveform */}
          <polyline
            points={`${x0},${y0} ${x0 + 2 * sx},52 ${x0 + 2 * sx},${y0} ${x0 + 4 * sx},${y0} ${x0 + 4 * sx},185 ${x0 + 5 * sx},${y0}`}
            fill="none"
            stroke="#0F172A"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {/* Labels */}
          <text x={x0 + 10} y="24" fontSize="13" fontWeight="700" fill="#140404">v(t) (V)</text>
          <text x="394" y={y0 + 18} textAnchor="end" fontSize="13" fontWeight="700" fill="#140404">t (μs)</text>

          <text x={x0 - 10} y="56" textAnchor="end" fontSize="13" fontWeight="600" fill="#1D4ED8">22</text>
          <text x={x0 - 10} y={y0 + 4} textAnchor="end" fontSize="12" fill="#374151">0</text>
          <text x={x0 - 10} y="189" textAnchor="end" fontSize="13" fontWeight="600" fill="#DC2626">−44.5</text>

          <text x={x0 + 2 * sx} y={y0 + 17} textAnchor="middle" fontSize="13" fontWeight="600" fill="#140404">2</text>
          <text x={x0 + 4 * sx - 10} y={y0 - 8} textAnchor="middle" fontSize="13" fontWeight="600" fill="#140404">4</text>
          <text x={x0 + 5 * sx} y={y0 + 17} textAnchor="middle" fontSize="13" fontWeight="600" fill="#140404">5</text>
        </svg>
      );
    }

    case 'ee17-q11-parallel': {
      const bx1 = 200;
      const bx2 = 315;
      const bx3 = 430;
      return (
        <svg viewBox="0 0 510 250" className={cls} role="img" aria-label="Three parallel-connected AC load branches across 45 angle 10 degree V supply">
          <defs>
            <marker id="ee17-arr3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0 1 L10 5 L0 9 Z" fill="#0284C7" />
            </marker>
          </defs>
          <rect x="0" y="0" width="510" height="250" rx="10" fill="#FFFFFF" />

          {/* Top & bottom rails */}
          <line x1="100" y1="36" x2={bx3} y2="36" stroke="#140404" strokeWidth="2" />
          <line x1="100" y1="212" x2={bx3} y2="212" stroke="#140404" strokeWidth="2" />

          {/* Source branch */}
          <line x1="100" y1="36" x2="100" y2="106" stroke="#140404" strokeWidth="2" />
          <AcVoltageSource cx={100} cy={124} r={18} />
          <line x1="100" y1="142" x2="100" y2="212" stroke="#140404" strokeWidth="2" />
          <text x="74" y="128" textAnchor="end" fontSize="13" fontWeight="700" fill="#0F172A">V = 45∠10° V</text>

          {/* Total current I arrow */}
          <line x1="126" y1="36" x2="162" y2="36" stroke="#0284C7" strokeWidth="2.2" markerEnd="url(#ee17-arr3)" />
          <text x="144" y="25" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0284C7">I</text>

          {/* Branch 1: 3 Ohm R + 4 Ohm C */}
          <circle cx={bx1} cy="36" r="3.2" fill="#140404" />
          <circle cx={bx1} cy="212" r="3.2" fill="#140404" />
          <line x1={bx1} y1="36" x2={bx1} y2="74" stroke="#140404" strokeWidth="1.9" />
          <line x1={bx1} y1="46" x2={bx1} y2="66" stroke="#0284C7" strokeWidth="2" markerEnd="url(#ee17-arr3)" />
          <text x={bx1 + 14} y="62" fontSize="12" fontWeight="700" fill="#0284C7">I₁</text>
          <VertResistor x={bx1} y={74} />
          <text x={bx1 + 16} y="96" fontSize="13" fontWeight="600" fill="#140404">3 Ω</text>
          <line x1={bx1} y1="106" x2={bx1} y2="146" stroke="#140404" strokeWidth="1.9" />
          <VertCapacitor x={bx1} y={146} />
          <text x={bx1 + 18} y="155" fontSize="13" fontWeight="600" fill="#140404">4 Ω</text>
          <line x1={bx1} y1="154" x2={bx1} y2="212" stroke="#140404" strokeWidth="1.9" />
          <circle cx={bx1 - 24} cy="190" r="11" fill="#F1F5F9" stroke="#334155" strokeWidth="1.5" />
          <text x={bx1 - 24} y="194" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">1</text>

          {/* Branch 2: 10 Ohm L + 5 Ohm C */}
          <circle cx={bx2} cy="36" r="3.2" fill="#140404" />
          <circle cx={bx2} cy="212" r="3.2" fill="#140404" />
          <line x1={bx2} y1="36" x2={bx2} y2="74" stroke="#140404" strokeWidth="1.9" />
          <line x1={bx2} y1="46" x2={bx2} y2="66" stroke="#0284C7" strokeWidth="2" markerEnd="url(#ee17-arr3)" />
          <text x={bx2 + 14} y="62" fontSize="12" fontWeight="700" fill="#0284C7">I₂</text>
          <VertInductor x={bx2} y={74} />
          <text x={bx2 + 16} y="96" fontSize="13" fontWeight="600" fill="#140404">10 Ω</text>
          <line x1={bx2} y1="105" x2={bx2} y2="146" stroke="#140404" strokeWidth="1.9" />
          <VertCapacitor x={bx2} y={146} />
          <text x={bx2 + 18} y="155" fontSize="13" fontWeight="600" fill="#140404">5 Ω</text>
          <line x1={bx2} y1="154" x2={bx2} y2="212" stroke="#140404" strokeWidth="1.9" />
          <circle cx={bx2 - 24} cy="190" r="11" fill="#F1F5F9" stroke="#334155" strokeWidth="1.5" />
          <text x={bx2 - 24} y="194" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">2</text>

          {/* Branch 3: 8 Ohm L + 6 Ohm R */}
          <line x1={bx3} y1="36" x2={bx3} y2="74" stroke="#140404" strokeWidth="1.9" />
          <line x1={bx3} y1="46" x2={bx3} y2="66" stroke="#0284C7" strokeWidth="2" markerEnd="url(#ee17-arr3)" />
          <text x={bx3 + 14} y="62" fontSize="12" fontWeight="700" fill="#0284C7">I₃</text>
          <VertInductor x={bx3} y={74} />
          <text x={bx3 + 16} y="96" fontSize="13" fontWeight="600" fill="#140404">8 Ω</text>
          <line x1={bx3} y1="105" x2={bx3} y2="142" stroke="#140404" strokeWidth="1.9" />
          <VertResistor x={bx3} y={142} />
          <text x={bx3 + 16} y="162" fontSize="13" fontWeight="600" fill="#140404">6 Ω</text>
          <line x1={bx3} y1="174" x2={bx3} y2="212" stroke="#140404" strokeWidth="1.9" />
          <circle cx={bx3 - 24} cy="190" r="11" fill="#F1F5F9" stroke="#334155" strokeWidth="1.5" />
          <text x={bx3 - 24} y="194" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">3</text>
        </svg>
      );
    }

    case 'ee17-q13-bridge': {
      // Diamond nodes: Top(200,30), Right(300,115), Bottom(200,200), Left(100,115)
      return (
        <svg viewBox="0 0 400 265" className={cls} role="img" aria-label="AC impedance bridge circuit with Z1, Z2, Z3, Z4 and null detector D">
          <rect x="0" y="0" width="400" height="265" rx="10" fill="#FFFFFF" />

          {/* Bridge diamond wires */}
          <line x1="200" y1="30" x2="100" y2="115" stroke="#140404" strokeWidth="2" />
          <line x1="100" y1="115" x2="200" y2="200" stroke="#140404" strokeWidth="2" />
          <line x1="200" y1="30" x2="300" y2="115" stroke="#140404" strokeWidth="2" />
          <line x1="300" y1="115" x2="200" y2="200" stroke="#140404" strokeWidth="2" />

          {/* Impedance boxes rotated along arms */}
          <g transform="translate(150,72.5) rotate(-40.4)">
            <rect x="-22" y="-10" width="44" height="20" rx="3" fill="#FEF3C7" stroke="#140404" strokeWidth="1.7" />
          </g>
          <g transform="translate(150,157.5) rotate(40.4)">
            <rect x="-22" y="-10" width="44" height="20" rx="3" fill="#FEF3C7" stroke="#140404" strokeWidth="1.7" />
          </g>
          <g transform="translate(250,72.5) rotate(40.4)">
            <rect x="-22" y="-10" width="44" height="20" rx="3" fill="#FEF3C7" stroke="#140404" strokeWidth="1.7" />
          </g>
          <g transform="translate(250,157.5) rotate(-40.4)">
            <rect x="-22" y="-10" width="44" height="20" rx="3" fill="#FEF3C7" stroke="#140404" strokeWidth="1.7" />
          </g>

          {/* Labels */}
          <text x="122" y="58" textAnchor="end" fontSize="14" fontWeight="700" fill="#140404">Z₁</text>
          <text x="122" y="180" textAnchor="end" fontSize="14" fontWeight="700" fill="#140404">Z₂</text>
          <text x="278" y="58" textAnchor="start" fontSize="14" fontWeight="700" fill="#140404">Z₃</text>
          <text x="278" y="180" textAnchor="start" fontSize="14" fontWeight="700" fill="#140404">Z₄</text>

          {/* Detector branch (top to bottom) */}
          <line x1="200" y1="30" x2="200" y2="97" stroke="#140404" strokeWidth="1.9" />
          <line x1="200" y1="133" x2="200" y2="200" stroke="#140404" strokeWidth="1.9" />
          <circle cx="200" cy="115" r="18" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
          <text x="200" y="120" textAnchor="middle" fontSize="15" fontWeight="700" fill="#065F46">D</text>

          {/* AC supply loop (left to right via bottom) */}
          <polyline points="100,115 58,115 58,236 182,236" fill="none" stroke="#140404" strokeWidth="1.9" />
          <polyline points="300,115 342,115 342,236 218,236" fill="none" stroke="#140404" strokeWidth="1.9" />
          <AcVoltageSource cx={200} cy={236} r={18} />

          {/* Node dots */}
          <circle cx="200" cy="30" r="3.5" fill="#140404" />
          <circle cx="200" cy="200" r="3.5" fill="#140404" />
          <circle cx="100" cy="115" r="3.5" fill="#140404" />
          <circle cx="300" cy="115" r="3.5" fill="#140404" />
        </svg>
      );
    }

    case 'ee17-q15-wattmeter': {
      return (
        <svg viewBox="0 0 470 215" className={cls} role="img" aria-label="Wattmeter connection with pressure coil on supply side and current coil in series with load R">
          <defs>
            <marker id="ee17-arr4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0 1 L10 5 L0 9 Z" fill="#140404" />
            </marker>
          </defs>
          <rect x="0" y="0" width="470" height="215" rx="10" fill="#FFFFFF" />

          {/* Supply voltage V arrow */}
          <line x1="68" y1="176" x2="68" y2="54" stroke="#0284C7" strokeWidth="1.8" markerEnd="url(#ee17-arr4)" />
          <text x="52" y="120" textAnchor="end" fontSize="15" fontWeight="700" fill="#0284C7">V</text>

          {/* Top line: supply -> current coil -> r_c -> load */}
          <line x1="68" y1="48" x2="150" y2="48" stroke="#140404" strokeWidth="2" />
          <HorizInductor x={150} y={48} />
          <line x1="186" y1="48" x2="216" y2="48" stroke="#140404" strokeWidth="2" />
          <HorizResistor x={216} y={48} />
          <text x="234" y="30" textAnchor="middle" fontSize="13" fontWeight="700" fill="#140404">
            r<tspan dy="3" fontSize="10">c</tspan>
          </text>
          <line x1="252" y1="48" x2="386" y2="48" stroke="#140404" strokeWidth="2" />

          {/* Current arrow I */}
          <line x1="285" y1="48" x2="322" y2="48" stroke="#0284C7" strokeWidth="2.2" markerEnd="url(#ee17-arr4)" />
          <text x="308" y="68" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0284C7">I</text>

          {/* Pressure coil branch (connected on supply side before current coil) */}
          <circle cx="116" cy="48" r="3.4" fill="#140404" />
          <polyline points="116,48 116,86 150,86" fill="none" stroke="#140404" strokeWidth="1.9" />
          <HorizInductor x={150} y={86} />
          <polyline points="186,86 226,86 226,112" fill="none" stroke="#140404" strokeWidth="1.9" />
          <VertResistor x={226} y={112} />
          <text x="244" y="132" fontSize="13" fontWeight="700" fill="#140404">
            R<tspan dy="3" fontSize="10">p</tspan>
          </text>
          <line x1="226" y1="144" x2="226" y2="180" stroke="#140404" strokeWidth="1.9" />
          <circle cx="226" cy="180" r="3.4" fill="#140404" />

          {/* Load R */}
          <line x1="386" y1="48" x2="386" y2="86" stroke="#140404" strokeWidth="2" />
          <rect x="374" y="86" width="24" height="58" rx="3" fill="#F8FAFC" stroke="#140404" strokeWidth="2" />
          <text x="412" y="120" fontSize="15" fontWeight="700" fill="#140404">R</text>
          <line x1="386" y1="144" x2="386" y2="180" stroke="#140404" strokeWidth="2" />

          {/* Bottom return rail */}
          <line x1="68" y1="180" x2="386" y2="180" stroke="#140404" strokeWidth="2" />
        </svg>
      );
    }

    default:
      return null;
  }
}
