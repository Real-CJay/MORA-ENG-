import type { DiagramComponentProps } from '../../types';

function heightClass(size: DiagramComponentProps['size']) {
  if (size === 'large') return 'max-h-[72vh] w-auto max-w-full';
  if (size === 'compact') return 'max-h-[230px] w-auto max-w-full';
  if (size === 'option') return 'max-h-[110px] w-auto max-w-full';
  return 'max-h-[340px] w-auto max-w-full';
}

function HorizInductor({ x, y }: { x: number; y: number }) {
  return (
    <path
      d={`M${x} ${y} c0 -12 12 -12 12 0 c0 5 -4 5 -4 0 c0 -12 12 -12 12 0 c0 5 -4 5 -4 0 c0 -12 12 -12 12 0 c0 5 -4 5 -4 0 c0 -12 12 -12 12 0`}
      stroke="#140404"
      strokeWidth="1.8"
      fill="none"
    />
  );
}

function VertCapacitor({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <line x1={x - 14} y1={y} x2={x + 14} y2={y} stroke="#140404" strokeWidth="2.4" />
      <line x1={x - 14} y1={y + 8} x2={x + 14} y2={y + 8} stroke="#140404" strokeWidth="2.4" />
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

function Q3SawtoothWaveform({ size }: { size?: DiagramComponentProps['size'] }) {
  return (
    <svg viewBox="0 0 420 220" className={heightClass(size)} aria-label="Periodic sawtooth current waveform">
      <rect width="420" height="220" rx="14" fill="#FFFFFF" stroke="#E2E8F0" />
      <defs>
        <marker id="ee15-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1E293B" />
        </marker>
      </defs>

      {/* Axes */}
      <line x1="65" y1="185" x2="65" y2="25" stroke="#1E293B" strokeWidth="1.8" markerEnd="url(#ee15-arrow)" />
      <line x1="55" y1="170" x2="390" y2="170" stroke="#1E293B" strokeWidth="1.8" markerEnd="url(#ee15-arrow)" />

      {/* Dashed peak reference line */}
      <line x1="65" y1="65" x2="355" y2="65" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="5 4" />

      {/* Waveform: 0->2us ramp to 20mA, drop to 0, flat 2->3us, 3->5us ramp to 20mA, drop to 0, flat 5->6us */}
      {/* Scale: 1 us = 45 px; t=0 at x=65; 20 mA at y=65; 0 mA at y=170 */}
      <path
        d="M65 170 L155 65 L155 170 L200 170 L290 65 L290 170 L335 170"
        fill="none"
        stroke="#0284C7"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />

      {/* Shaded area for first cycle */}
      <polygon points="65,170 155,65 155,170" fill="#E0F2FE" fillOpacity="0.45" />
      <polygon points="200,170 290,65 290,170" fill="#E0F2FE" fillOpacity="0.45" />

      {/* Ticks on t-axis */}
      {[1, 2, 3, 4, 5, 6].map((t) => {
        const x = 65 + t * 45;
        return (
          <g key={t}>
            <line x1={x} y1="166" x2={x} y2="174" stroke="#1E293B" strokeWidth="1.5" />
            <text x={x} y="191" textAnchor="middle" fontSize="13" fill="#1E293B" fontWeight="600">
              {t}
            </text>
          </g>
        );
      })}

      {/* Labels */}
      <text x="52" y="186" textAnchor="end" fontSize="13" fill="#1E293B" fontWeight="600">
        0
      </text>
      <text x="57" y="70" textAnchor="end" fontSize="13" fill="#0F172A" fontWeight="700">
        20 mA
      </text>
      <text x="76" y="34" fontSize="14" fill="#0F172A" fontWeight="700" fontStyle="italic">
        i(t)
      </text>
      <text x="385" y="193" textAnchor="end" fontSize="13" fill="#0F172A" fontWeight="700">
        t (μs)
      </text>
    </svg>
  );
}

function Q4RlSwitchCircuit({ size }: { size?: DiagramComponentProps['size'] }) {
  return (
    <svg viewBox="0 0 380 210" className={heightClass(size)} aria-label="Series DC RL transient circuit with switch">
      <rect width="380" height="210" rx="14" fill="#FFFFFF" stroke="#E2E8F0" />

      {/* Left vertical wire + DC Battery (15 V) */}
      <line x1="75" y1="50" x2="75" y2="95" stroke="#140404" strokeWidth="1.8" />
      <line x1="57" y1="95" x2="93" y2="95" stroke="#140404" strokeWidth="2.4" />
      <line x1="65" y1="107" x2="85" y2="107" stroke="#140404" strokeWidth="3.2" />
      <line x1="75" y1="107" x2="75" y2="160" stroke="#140404" strokeWidth="1.8" />
      <text x="48" y="92" textAnchor="end" fontSize="12" fill="#DC2626" fontWeight="700">
        +
      </text>
      <text x="48" y="113" textAnchor="end" fontSize="13" fill="#1E293B" fontWeight="700">
        −
      </text>
      <text x="50" y="138" textAnchor="end" fontSize="13" fill="#0F172A" fontWeight="700">
        15 V
      </text>

      {/* Top wire: Resistor box (5 × 10^3 Ω) + Switch */}
      <line x1="75" y1="50" x2="125" y2="50" stroke="#140404" strokeWidth="1.8" />
      <rect x="125" y="38" width="66" height="24" rx="2" fill="#F8FAFC" stroke="#140404" strokeWidth="1.8" />
      <text x="158" y="80" textAnchor="middle" fontSize="12.5" fill="#0F172A" fontWeight="700">
        5 × 10³ Ω
      </text>

      {/* Wire from resistor to switch */}
      <line x1="191" y1="50" x2="235" y2="50" stroke="#140404" strokeWidth="1.8" />
      <circle cx="235" cy="50" r="3" fill="#140404" />
      <line x1="235" y1="50" x2="270" y2="32" stroke="#0284C7" strokeWidth="2.2" />
      <circle cx="276" cy="50" r="3" fill="#140404" />
      <text x="256" y="25" textAnchor="middle" fontSize="11.5" fill="#0284C7" fontWeight="700">
        t = 0
      </text>

      {/* Right vertical wire */}
      <line x1="276" y1="50" x2="315" y2="50" stroke="#140404" strokeWidth="1.8" />
      <line x1="315" y1="50" x2="315" y2="160" stroke="#140404" strokeWidth="1.8" />

      {/* Bottom wire + Inductor (L = 10 H) */}
      <line x1="75" y1="160" x2="165" y2="160" stroke="#140404" strokeWidth="1.8" />
      <HorizInductor x={165} y={160} />
      <line x1="201" y1="160" x2="315" y2="160" stroke="#140404" strokeWidth="1.8" />
      <text x="183" y="138" textAnchor="middle" fontSize="13" fill="#0F172A" fontWeight="700">
        L = 10 H
      </text>
    </svg>
  );
}

function Q6LrcNetwork({ size }: { size?: DiagramComponentProps['size'] }) {
  return (
    <svg viewBox="0 0 400 215" className={heightClass(size)} aria-label="Series inductor with parallel RC AC network">
      <rect width="400" height="215" rx="14" fill="#FFFFFF" stroke="#E2E8F0" />

      {/* AC Voltage Source */}
      <line x1="75" y1="50" x2="75" y2="92" stroke="#140404" strokeWidth="1.8" />
      <AcVoltageSource cx={75} cy={110} r={18} />
      <line x1="75" y1="128" x2="75" y2="170" stroke="#140404" strokeWidth="1.8" />
      <text x="48" y="114" textAnchor="end" fontSize="13.5" fill="#0F172A" fontWeight="700" fontStyle="italic">
        v(t)
      </text>

      {/* Top wire + Series Inductor (3 mH) */}
      <line x1="75" y1="50" x2="135" y2="50" stroke="#140404" strokeWidth="1.8" />
      <HorizInductor x={135} y={50} />
      <line x1="171" y1="50" x2="315" y2="50" stroke="#140404" strokeWidth="1.8" />
      <text x="153" y="29" textAnchor="middle" fontSize="13" fill="#0F172A" fontWeight="700">
        3 mH
      </text>

      {/* Parallel branch 1: Resistor box (2 Ω) */}
      <circle cx="225" cy="50" r="3.2" fill="#140404" />
      <line x1="225" y1="50" x2="225" y2="82" stroke="#140404" strokeWidth="1.8" />
      <rect x="213" y="82" width="24" height="56" rx="2" fill="#F8FAFC" stroke="#140404" strokeWidth="1.8" />
      <line x1="225" y1="138" x2="225" y2="170" stroke="#140404" strokeWidth="1.8" />
      <circle cx="225" cy="170" r="3.2" fill="#140404" />
      <text x="204" y="115" textAnchor="end" fontSize="13" fill="#0F172A" fontWeight="700">
        2 Ω
      </text>

      {/* Parallel branch 2: Capacitor (250 μF) */}
      <line x1="315" y1="50" x2="315" y2="106" stroke="#140404" strokeWidth="1.8" />
      <VertCapacitor x={315} y={106} />
      <line x1="315" y1="114" x2="315" y2="170" stroke="#140404" strokeWidth="1.8" />
      <text x="336" y="114" textAnchor="start" fontSize="13" fill="#0F172A" fontWeight="700">
        250 μF
      </text>

      {/* Bottom return wire */}
      <line x1="75" y1="170" x2="315" y2="170" stroke="#140404" strokeWidth="1.8" />
    </svg>
  );
}

export function Ee1040_2015Diagram({ id, size }: DiagramComponentProps) {
  switch (id) {
    case 'ee15-q3':
      return <Q3SawtoothWaveform size={size} />;
    case 'ee15-q4':
      return <Q4RlSwitchCircuit size={size} />;
    case 'ee15-q6':
      return <Q6LrcNetwork size={size} />;
    default:
      return null;
  }
}
