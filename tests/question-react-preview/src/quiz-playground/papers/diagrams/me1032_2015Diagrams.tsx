import type { DiagramComponentProps } from '../../types';

function heightClass(size: DiagramComponentProps['size']) {
  if (size === 'large') return 'max-h-[72vh] w-auto max-w-full';
  if (size === 'compact') return 'max-h-[230px] w-auto max-w-full';
  if (size === 'option') return 'max-h-[110px] w-auto max-w-full';
  return 'max-h-[340px] w-auto max-w-full';
}

function ArrowHead({
  x,
  y,
  angleDeg,
  color = '#140404',
  len = 7,
  halfW = 3.2
}: {
  x: number;
  y: number;
  angleDeg: number;
  color?: string;
  len?: number;
  halfW?: number;
}) {
  return (
    <polygon
      points={`0,0 ${-len},${-halfW} ${-len},${halfW}`}
      fill={color}
      transform={`translate(${x},${y}) rotate(${angleDeg})`}
    />
  );
}

function DimLine({
  x1,
  y1,
  x2,
  y2,
  label,
  labelDx = 0,
  labelDy = 14,
  color = '#475569',
  fontSize = 11.5
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label: string;
  labelDx?: number;
  labelDy?: number;
  color?: string;
  fontSize?: number;
}) {
  const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  const mx = (x1 + x2) / 2 + labelDx;
  const my = (y1 + y2) / 2 + labelDy;
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="1.2" />
      <ArrowHead x={x1} y={y1} angleDeg={angle + 180} color={color} len={6} halfW={2.6} />
      <ArrowHead x={x2} y={y2} angleDeg={angle} color={color} len={6} halfW={2.6} />
      <text x={mx} y={my} textAnchor="middle" fill="#140404" fontSize={fontSize} fontWeight="600">
        {label}
      </text>
    </g>
  );
}

function GroundHatch({
  x1,
  x2,
  y,
  dir = 1
}: {
  x1: number;
  x2: number;
  y: number;
  dir?: 1 | -1;
}) {
  const ticks: number[] = [];
  for (let x = x1 + 3; x <= x2 - 2; x += 7) ticks.push(x);
  return (
    <g>
      <line x1={x1} y1={y} x2={x2} y2={y} stroke="#140404" strokeWidth="1.6" />
      {ticks.map((x) => (
        <line
          key={x}
          x1={x}
          y1={y}
          x2={x - 5}
          y2={y + 6 * dir}
          stroke="#475569"
          strokeWidth="1.1"
        />
      ))}
    </g>
  );
}

function VertWallHatch({
  x,
  y1,
  y2,
  side = -1
}: {
  x: number;
  y1: number;
  y2: number;
  side?: -1 | 1;
}) {
  const ticks: number[] = [];
  for (let y = y1 + 3; y <= y2 - 2; y += 7) ticks.push(y);
  return (
    <g>
      <line x1={x} y1={y1} x2={x} y2={y2} stroke="#140404" strokeWidth="1.7" />
      {ticks.map((y) => (
        <line
          key={y}
          x1={x}
          y1={y}
          x2={x + 7 * side}
          y2={y + 5}
          stroke="#475569"
          strokeWidth="1.1"
        />
      ))}
    </g>
  );
}

function PinSupport({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <polygon
        points={`${x},${y} ${x - 10},${y + 16} ${x + 10},${y + 16}`}
        fill="#E2E8F0"
        stroke="#140404"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx={x} cy={y} r="2.6" fill="#FFFFFF" stroke="#140404" strokeWidth="1.4" />
      <GroundHatch x1={x - 14} x2={x + 14} y={y + 16} dir={1} />
    </g>
  );
}

function RollerSupport({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <polygon
        points={`${x},${y} ${x - 10},${y + 13} ${x + 10},${y + 13}`}
        fill="#E2E8F0"
        stroke="#140404"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx={x} cy={y} r="2.6" fill="#FFFFFF" stroke="#140404" strokeWidth="1.4" />
      <circle cx={x - 5} cy={y + 16.5} r="3.3" fill="#FFFFFF" stroke="#140404" strokeWidth="1.4" />
      <circle cx={x + 5} cy={y + 16.5} r="3.3" fill="#FFFFFF" stroke="#140404" strokeWidth="1.4" />
      <GroundHatch x1={x - 14} x2={x + 14} y={y + 20} dir={1} />
    </g>
  );
}

function SignConventionBox({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width="174"
        height="46"
        rx="7"
        fill="#FFFBEB"
        stroke="#D97706"
        strokeWidth="1.2"
      />
      <text x={x + 10} y={y + 19} fill="#140404" fontSize="11" fontWeight="600">
        Hogging moments : positive (+)
      </text>
      <text x={x + 10} y={y + 36} fill="#140404" fontSize="11" fontWeight="600">
        Sagging moments : negative (−)
      </text>
    </g>
  );
}

function CoupleArc({
  cx,
  cy,
  cw = true,
  color = '#DC2626'
}: {
  cx: number;
  cy: number;
  cw?: boolean;
  color?: string;
}) {
  // Semi-circular moment arrow spanning above/below the beam at (cx, cy)
  const r = 13;
  if (cw) {
    // Arc on right side sweeping clockwise: from top (cx, cy-r) down around right to bottom (cx, cy+r)
    return (
      <g>
        <path
          d={`M${cx - 4} ${cy - r} A${r} ${r} 0 1 1 ${cx - 4} ${cy + r}`}
          stroke={color}
          strokeWidth="1.8"
          fill="none"
        />
        <ArrowHead x={cx - 6} y={cy + r} angleDeg={175} color={color} len={6} halfW={2.8} />
      </g>
    );
  }
  // Counterclockwise: from bottom (cx, cy+r) up around right to top (cx, cy-r)
  return (
    <g>
      <path
        d={`M${cx - 4} ${cy + r} A${r} ${r} 0 1 0 ${cx - 4} ${cy - r}`}
        stroke={color}
        strokeWidth="1.8"
        fill="none"
      />
      <ArrowHead x={cx - 6} y={cy - r} angleDeg={185} color={color} len={6} halfW={2.8} />
    </g>
  );
}

export function Me1032_2015Diagram({ id, size = 'question' }: DiagramComponentProps) {
  const cls = `mx-auto ${heightClass(size)}`;

  // ---------------------------------------------------------------------------
  // Figure Q1 (Q1–Q2) — Overhanging Beam ABCD (2 m + 3 m + 2 m)
  // ---------------------------------------------------------------------------
  if (id === 'me14-q1-2') {
    const xA = 56;
    const xB = 152;
    const xC = 296;
    const xD = 392;
    const yBeam = 112;
    return (
      <svg
        viewBox="0 0 448 214"
        className={cls}
        fill="none"
        role="img"
        aria-label="Overhanging horizontal beam ABCD supported at B and D with AB = 2 m, BC = 3 m, CD = 2 m, carrying downward loads 20 kN at A and 40 kN at C"
      >
        {/* Beam bar */}
        <rect
          x={xA}
          y={yBeam - 5}
          width={xD - xA}
          height="10"
          rx="2"
          fill="#E2E8F0"
          stroke="#140404"
          strokeWidth="1.9"
        />

        {/* Downward load 20 kN at A */}
        <line x1={xA} y1="42" x2={xA} y2={yBeam - 9} stroke="#DC2626" strokeWidth="2.2" />
        <ArrowHead x={xA} y={yBeam - 6} angleDeg={90} color="#DC2626" len={7.5} halfW={3.5} />
        <text x={xA} y="32" textAnchor="middle" fill="#DC2626" fontSize="13" fontWeight="700">
          20 kN
        </text>

        {/* Downward load 40 kN at C */}
        <line x1={xC} y1="42" x2={xC} y2={yBeam - 9} stroke="#DC2626" strokeWidth="2.2" />
        <ArrowHead x={xC} y={yBeam - 6} angleDeg={90} color="#DC2626" len={7.5} halfW={3.5} />
        <text x={xC} y="32" textAnchor="middle" fill="#DC2626" fontSize="13" fontWeight="700">
          40 kN
        </text>

        {/* Supports at B (pin) and D (roller) */}
        <PinSupport x={xB} y={yBeam + 5} />
        <RollerSupport x={xD} y={yBeam + 5} />

        {/* Node markers & labels A, B, C, D */}
        <circle cx={xA} cy={yBeam} r="2.8" fill="#140404" />
        <circle cx={xC} cy={yBeam} r="2.8" fill="#140404" />
        <text x={xA - 14} y={yBeam + 5} textAnchor="end" fill="#140404" fontSize="13.5" fontWeight="700">
          A
        </text>
        <text x={xB} y={yBeam - 13} textAnchor="middle" fill="#140404" fontSize="13.5" fontWeight="700">
          B
        </text>
        <text x={xC + 12} y={yBeam - 12} fill="#140404" fontSize="13.5" fontWeight="700">
          C
        </text>
        <text x={xD + 14} y={yBeam + 5} fill="#140404" fontSize="13.5" fontWeight="700">
          D
        </text>

        {/* Extension witness lines for dimensions */}
        <line x1={xA} y1={yBeam + 9} x2={xA} y2="180" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
        <line x1={xB} y1={yBeam + 28} x2={xB} y2="180" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
        <line x1={xC} y1={yBeam + 9} x2={xC} y2="180" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
        <line x1={xD} y1={yBeam + 32} x2={xD} y2="180" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />

        {/* Span dimensions */}
        <DimLine x1={xA} y1={174} x2={xB} y2={174} label="2 m" labelDy={16} />
        <DimLine x1={xB} y1={174} x2={xC} y2={174} label="3 m" labelDy={16} />
        <DimLine x1={xC} y1={174} x2={xD} y2={174} label="2 m" labelDy={16} />
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q3 (Q3–Q4) — Cantilever Beam with Triangular Load (0 at A to 2w0 at B)
  // ---------------------------------------------------------------------------
  if (id === 'me14-q3-4') {
    const xA = 74;
    const xB = 342;
    const yBeam = 148;
    const topY = 54;
    const arrowXs = [108, 142, 176, 210, 244, 278, 312, 342];
    return (
      <svg
        viewBox="0 0 462 248"
        className={cls}
        fill="none"
        role="img"
        aria-label="Cantilever beam AB of length L fixed at left wall A carrying a uniformly varying downward triangular load from zero at A to 2w0 per unit length at free end B"
      >
        {/* Fixed wall at A */}
        <VertWallHatch x={xA} y1={86} y2={208} side={-1} />

        {/* Shaded triangular load profile */}
        <polygon
          points={`${xA},${yBeam - 5} ${xB},${topY} ${xB},${yBeam - 5}`}
          fill="#FEE2E2"
          fillOpacity="0.65"
          stroke="#DC2626"
          strokeWidth="1.6"
        />

        {/* Downward load arrows inside triangle */}
        {arrowXs.map((ax) => {
          const frac = (ax - xA) / (xB - xA);
          const ay = yBeam - 5 - frac * (yBeam - 5 - topY);
          return (
            <g key={ax}>
              <line x1={ax} y1={ay} x2={ax} y2={yBeam - 10} stroke="#DC2626" strokeWidth="1.5" />
              <ArrowHead x={ax} y={yBeam - 6} angleDeg={90} color="#DC2626" len={5.5} halfW={2.5} />
            </g>
          );
        })}

        {/* Peak intensity callout */}
        <text x={xB + 8} y={topY + 4} fill="#DC2626" fontSize="12.5" fontWeight="700">
          2w<tspan dy="3" fontSize="9.5">0</tspan>
          <tspan dy="-3"> / unit length</tspan>
        </text>

        {/* Beam body */}
        <rect
          x={xA}
          y={yBeam - 5}
          width={xB - xA}
          height="10"
          fill="#E2E8F0"
          stroke="#140404"
          strokeWidth="2"
        />

        {/* End labels A and B */}
        <text x={xA + 10} y={yBeam + 22} fill="#140404" fontSize="13.5" fontWeight="700">
          A
        </text>
        <text x={xB + 10} y={yBeam + 5} fill="#140404" fontSize="13.5" fontWeight="700">
          B
        </text>

        {/* Length dimension L */}
        <line x1={xB} y1={yBeam + 8} x2={xB} y2={198} stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
        <DimLine x1={xA} y1={190} x2={xB} y2={190} label="L" labelDy={16} />

        {/* Sign convention box */}
        <SignConventionBox x={86} y={14} />
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q6 — Propped Cantilever Beam AB (Fixed at A, Roller at B, Midspan W)
  // ---------------------------------------------------------------------------
  if (id === 'me14-q6') {
    const xA = 78;
    const xM = 216;
    const xB = 354;
    const yBeam = 114;
    return (
      <svg
        viewBox="0 0 426 206"
        className={cls}
        fill="none"
        role="img"
        aria-label="Propped cantilever beam AB fixed to a vertical wall at A and roller supported at B, carrying a downward point load W at mid-span"
      >
        {/* Fixed wall at A */}
        <VertWallHatch x={xA} y1={62} y2={166} side={-1} />

        {/* Beam bar */}
        <rect
          x={xA}
          y={yBeam - 5}
          width={xB - xA}
          height="10"
          fill="#E2E8F0"
          stroke="#140404"
          strokeWidth="2"
        />

        {/* Mid-span point load W */}
        <line x1={xM} y1="40" x2={xM} y2={yBeam - 9} stroke="#DC2626" strokeWidth="2.3" />
        <ArrowHead x={xM} y={yBeam - 6} angleDeg={90} color="#DC2626" len={7.5} halfW={3.5} />
        <text x={xM} y="30" textAnchor="middle" fill="#DC2626" fontSize="14" fontWeight="700">
          W
        </text>

        {/* Roller support at B */}
        <RollerSupport x={xB} y={yBeam + 5} />

        {/* Labels A and B */}
        <text x={xA + 12} y={yBeam - 13} fill="#140404" fontSize="14" fontWeight="700">
          A
        </text>
        <text x={xB + 14} y={yBeam + 4} fill="#140404" fontSize="14" fontWeight="700">
          B
        </text>

        {/* Equal half-span ticks / dimensions */}
        <line x1={xM} y1={yBeam + 8} x2={xM} y2={176} stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
        <line x1={xB} y1={yBeam + 32} x2={xB} y2={176} stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
        <DimLine x1={xA} y1={170} x2={xM} y2={170} label="L/2" labelDy={16} />
        <DimLine x1={xM} y1={170} x2={xB} y2={170} label="L/2" labelDy={16} />
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q7 — Isosceles Right Triangle ABC (90° at A, AB = AC = a)
  // ---------------------------------------------------------------------------
  if (id === 'me14-q7') {
    const ax = 185;
    const ay = 46;
    const bx = 65;
    const by = 166;
    const cx = 305;
    const cy = 166;
    const gy = (ay + by + cy) / 3; // 126
    return (
      <svg
        viewBox="0 0 370 218"
        className={cls}
        fill="none"
        role="img"
        aria-label="Isosceles right triangle ABC with right angle at apex A, equal sides AB = AC = a, horizontal base BC, and centroidal axis parallel to BC"
      >
        <defs>
          <pattern id="me14-q7-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#CBD5E1" strokeWidth="1.2" />
          </pattern>
        </defs>

        {/* Shaded triangle ABC */}
        <polygon
          points={`${ax},${ay} ${bx},${by} ${cx},${cy}`}
          fill="#FEF3C7"
          stroke="#140404"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <polygon points={`${ax},${ay} ${bx},${by} ${cx},${cy}`} fill="url(#me14-q7-hatch)" />

        {/* Right-angle square marker at apex A (sides along 45° and 135°) */}
        <polyline
          points={`${ax - 12},${ay + 12} ${ax},${ay + 24} ${ax + 12},${ay + 12}`}
          stroke="#140404"
          strokeWidth="1.6"
          fill="none"
        />

        {/* Centroidal horizontal axis parallel to BC */}
        <line x1="36" y1={gy} x2="334" y2={gy} stroke="#0284C7" strokeWidth="1.5" strokeDasharray="6 4" />
        <circle cx={ax} cy={gy} r="3.4" fill="#0284C7" />
        <text x={ax + 10} y={gy - 6} fill="#0284C7" fontSize="12" fontWeight="700">
          G
        </text>
        <text x="342" y={gy + 4} fill="#0284C7" fontSize="11" fontWeight="700">
          X&apos;
        </text>

        {/* Side length labels a on AB and AC */}
        <text x="114" y="96" textAnchor="end" fill="#140404" fontSize="14.5" fontWeight="700" fontStyle="italic">
          a
        </text>
        <text x="256" y="96" fill="#140404" fontSize="14.5" fontWeight="700" fontStyle="italic">
          a
        </text>

        {/* Vertex labels */}
        <text x={ax} y={ay - 12} textAnchor="middle" fill="#140404" fontSize="14" fontWeight="700">
          A
        </text>
        <text x={bx - 12} y={by + 16} textAnchor="middle" fill="#140404" fontSize="14" fontWeight="700">
          B
        </text>
        <text x={cx + 12} y={cy + 16} textAnchor="middle" fill="#140404" fontSize="14" fontWeight="700">
          C
        </text>
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q8 — Step Bending Moment Diagram (+10 kNm for 2 m, -5 kNm for 3 m)
  // ---------------------------------------------------------------------------
  if (id === 'me14-q8') {
    const x0 = 54;
    const x1 = 178; // 2 m
    const x2 = 364; // +3 m = 5 m
    const yBase = 140;
    const hPos = 66; // +10 kNm
    const hNeg = 33; // -5 kNm
    return (
      <svg
        viewBox="0 0 436 226"
        className={cls}
        fill="none"
        role="img"
        aria-label="Step bending moment diagram of a 5 m cantilever beam showing constant +10 kNm hogging moment over the left 2 m and constant -5 kNm sagging moment over the right 3 m"
      >
        {/* Positive hogging rectangle (+10 kNm) */}
        <rect
          x={x0}
          y={yBase - hPos}
          width={x1 - x0}
          height={hPos}
          fill="#FEE2E2"
          stroke="#DC2626"
          strokeWidth="2"
        />
        {/* Negative sagging rectangle (-5 kNm) */}
        <rect
          x={x1}
          y={yBase}
          width={x2 - x1}
          height={hNeg}
          fill="#DBEAFE"
          stroke="#2563EB"
          strokeWidth="2"
        />

        {/* Baseline */}
        <line x1={x0 - 16} y1={yBase} x2={x2 + 18} y2={yBase} stroke="#140404" strokeWidth="1.9" />

        {/* Circled + and - symbols */}
        <circle cx={(x0 + x1) / 2} cy={yBase - hPos / 2} r="11" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1.5" />
        <text x={(x0 + x1) / 2} y={yBase - hPos / 2 + 4.5} textAnchor="middle" fill="#DC2626" fontSize="14" fontWeight="700">
          +
        </text>

        <circle cx={(x1 + x2) / 2} cy={yBase + hNeg / 2} r="10.5" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.5" />
        <text x={(x1 + x2) / 2} y={yBase + hNeg / 2 + 4.5} textAnchor="middle" fill="#2563EB" fontSize="14" fontWeight="700">
          −
        </text>

        {/* Moment magnitude labels */}
        <text x={x0} y={yBase - hPos - 10} fill="#DC2626" fontSize="12.5" fontWeight="700">
          10 kNm
        </text>
        <text x={x2 + 6} y={yBase + hNeg + 4} fill="#2563EB" fontSize="12.5" fontWeight="700">
          5 kNm
        </text>

        {/* Length dimensions 2 m and 3 m */}
        <line x1={x0} y1={yBase + 4} x2={x0} y2={204} stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
        <line x1={x1} y1={yBase + hNeg + 4} x2={x1} y2={204} stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
        <line x1={x2} y1={yBase + hNeg + 4} x2={x2} y2={204} stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
        <DimLine x1={x0} y1={196} x2={x1} y2={196} label="2 m" labelDy={16} />
        <DimLine x1={x1} y1={196} x2={x2} y2={196} label="3 m" labelDy={16} />

        {/* Sign convention box */}
        <SignConventionBox x={240} y={14} />
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Q8 Visual Option Diagrams (me14-q8-a through me14-q8-e)
  // ---------------------------------------------------------------------------
  if (
    id === 'me14-q8-a' ||
    id === 'me14-q8-b' ||
    id === 'me14-q8-c' ||
    id === 'me14-q8-d' ||
    id === 'me14-q8-e'
  ) {
    const x0 = 42;
    const x1 = 130; // 2 m
    const x2 = 262; // +3 m
    const yB = 62;
    const fixedWall = id === 'me14-q8-c' || id === 'me14-q8-d' || id === 'me14-q8-e';

    return (
      <svg
        viewBox="0 0 306 116"
        className={cls}
        fill="none"
        role="img"
        aria-label={`Candidate beam loading diagram for Question 8 option ${id.slice(-1).toUpperCase()}`}
      >
        {fixedWall ? <VertWallHatch x={x0} y1={32} y2={92} side={-1} /> : null}

        {/* Beam horizontal line */}
        <rect x={x0} y={yB - 3.5} width={x2 - x0} height="7" fill="#E2E8F0" stroke="#140404" strokeWidth="1.7" />

        {/* Left end load (options A and B only: 10 kN upward) */}
        {(id === 'me14-q8-a' || id === 'me14-q8-b') ? (
          <g>
            <line x1={x0} y1={yB + 32} x2={x0} y2={yB + 7} stroke="#DC2626" strokeWidth="1.9" />
            <ArrowHead x={x0} y={yB + 4} angleDeg={-90} color="#DC2626" len={6} halfW={2.8} />
            <text x={x0 - 4} y={yB + 44} textAnchor="middle" fill="#DC2626" fontSize="10.5" fontWeight="700">
              10 kN
            </text>
          </g>
        ) : null}

        {/* At x = 2 m */}
        {(id === 'me14-q8-a' || id === 'me14-q8-e') ? (
          <g>
            <line x1={x1} y1={22} x2={x1} y2={yB - 7} stroke="#DC2626" strokeWidth="1.9" />
            <ArrowHead x={x1} y={yB - 4} angleDeg={90} color="#DC2626" len={6} halfW={2.8} />
            <text x={x1} y={16} textAnchor="middle" fill="#DC2626" fontSize="11" fontWeight="700">
              15 kN
            </text>
          </g>
        ) : (
          <g>
            <CoupleArc cx={x1} cy={yB} cw={true} color="#DC2626" />
            <text x={x1 + 2} y={yB - 20} textAnchor="middle" fill="#DC2626" fontSize="11" fontWeight="700">
              {id === 'me14-q8-d' ? '15 kNm' : '15 kN'}
            </text>
          </g>
        )}

        {/* At right end x = 5 m */}
        {id === 'me14-q8-d' ? (
          <g>
            <CoupleArc cx={x2} cy={yB} cw={false} color="#2563EB" />
            <text x={x2} y={yB - 20} textAnchor="middle" fill="#2563EB" fontSize="11" fontWeight="700">
              5 kNm
            </text>
          </g>
        ) : (
          <g>
            <line x1={x2} y1={yB + 32} x2={x2} y2={yB + 7} stroke="#DC2626" strokeWidth="1.9" />
            <ArrowHead x={x2} y={yB + 4} angleDeg={-90} color="#DC2626" len={6} halfW={2.8} />
            <text x={x2} y={yB + 44} textAnchor="middle" fill="#DC2626" fontSize="10.5" fontWeight="700">
              5 kN
            </text>
          </g>
        )}

        {/* Compact span labels 2 m and 3 m */}
        <DimLine x1={x0} y1={94} x2={x1} y2={94} label="2 m" labelDy={13} fontSize={10.5} />
        <DimLine x1={x1} y1={94} x2={x2} y2={94} label="3 m" labelDy={13} fontSize={10.5} />
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q9 (Q9–Q12) — Symmetrical Channel Section (100 × 50 × 10 mm)
  // ---------------------------------------------------------------------------
  if (id === 'me14-q9-12') {
    // Scale: 2 px per mm -> width 50 mm = 100 px, height 100 mm = 200 px, thickness 10 mm = 20 px
    // Origin O (bottom-left of channel) = (104, 240)
    // Centroid C: xbar = 16.11 mm -> +32.2 px -> cx = 136.2; ybar = 50 mm -> -100 px -> cy = 140
    const ox = 104;
    const oy = 240;
    const cx = 136.2;
    const cy = 140;
    return (
      <svg
        viewBox="0 0 342 296"
        className={cls}
        fill="none"
        role="img"
        aria-label="Symmetrical C-channel cross section of outer height 100 mm, outer width 50 mm, and uniform thickness 10 mm with reference axes X, Y at bottom-left corner O and centroidal axes X-prime, Y-prime through C"
      >
        <defs>
          <pattern id="me14-q9-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="7" stroke="#94A3B8" strokeWidth="1.2" />
          </pattern>
        </defs>

        {/* Channel C-section polygon */}
        <path
          d={`M${ox} ${oy - 200} H${ox + 100} V${oy - 180} H${ox + 20} V${oy - 20} H${ox + 100} V${oy} H${ox} Z`}
          fill="#E2E8F0"
          stroke="#140404"
          strokeWidth="2"
          strokeLinejoin="miter"
        />
        <path
          d={`M${ox} ${oy - 200} H${ox + 100} V${oy - 180} H${ox + 20} V${oy - 20} H${ox + 100} V${oy} H${ox} Z`}
          fill="url(#me14-q9-hatch)"
        />

        {/* Reference axes Y (along left edge) and X (along bottom edge) */}
        <line x1={ox} y1={oy + 24} x2={ox} y2={20} stroke="#140404" strokeWidth="1.8" />
        <ArrowHead x={ox} y={18} angleDeg={-90} />
        <text x={ox - 12} y={26} textAnchor="end" fill="#140404" fontSize="13.5" fontWeight="700">
          Y
        </text>

        <line x1={ox - 24} y1={oy} x2={266} y2={oy} stroke="#140404" strokeWidth="1.8" />
        <ArrowHead x={268} y={oy} angleDeg={0} />
        <text x={275} y={oy + 5} fill="#140404" fontSize="13.5" fontWeight="700">
          X
        </text>
        <text x={ox - 10} y={oy + 16} textAnchor="end" fill="#140404" fontSize="12.5" fontWeight="700">
          O
        </text>

        {/* Centroidal axes X' and Y' */}
        <line x1={72} y1={cy} x2={252} y2={cy} stroke="#0284C7" strokeWidth="1.5" strokeDasharray="6 4" />
        <ArrowHead x={254} y={cy} angleDeg={0} color="#0284C7" len={6} halfW={2.6} />
        <text x={260} y={cy + 4} fill="#0284C7" fontSize="13" fontWeight="700">
          X&apos;
        </text>

        <line x1={cx} y1={22} x2={cx} y2={oy + 24} stroke="#0284C7" strokeWidth="1.5" strokeDasharray="6 4" />
        <ArrowHead x={cx} y={20} angleDeg={-90} color="#0284C7" len={6} halfW={2.6} />
        <text x={cx + 8} y={26} fill="#0284C7" fontSize="13" fontWeight="700">
          Y&apos;
        </text>

        {/* Centroid dot C */}
        <circle cx={cx} cy={cy} r="3.8" fill="#DC2626" />
        <text x={cx + 8} y={cy - 8} fill="#DC2626" fontSize="13" fontWeight="700">
          C
        </text>

        {/* Outer height 100 mm (left side) */}
        <line x1={ox} y1={oy - 200} x2={52} y2={oy - 200} stroke="#94A3B8" strokeWidth="1" />
        <line x1={ox} y1={oy} x2={52} y2={oy} stroke="#94A3B8" strokeWidth="1" />
        <DimLine x1={58} y1={oy - 200} x2={58} y2={oy} label="100 mm" labelDx={-30} labelDy={4} fontSize={11} />

        {/* Outer width 50 mm (bottom) */}
        <line x1={ox + 100} y1={oy} x2={ox + 100} y2={278} stroke="#94A3B8" strokeWidth="1" />
        <DimLine x1={ox} y1={270} x2={ox + 100} y2={270} label="50 mm" labelDy={16} />

        {/* Top flange thickness 10 mm */}
        <line x1={ox + 100} y1={oy - 200} x2={244} y2={oy - 200} stroke="#94A3B8" strokeWidth="1" />
        <line x1={ox + 100} y1={oy - 180} x2={244} y2={oy - 180} stroke="#94A3B8" strokeWidth="1" />
        <DimLine x1={236} y1={oy - 200} x2={236} y2={oy - 180} label="10 mm" labelDx={28} labelDy={4} fontSize={10.5} />

        {/* Bottom flange thickness 10 mm */}
        <line x1={ox + 100} y1={oy - 20} x2={244} y2={oy - 20} stroke="#94A3B8" strokeWidth="1" />
        <DimLine x1={236} y1={oy - 20} x2={236} y2={oy} label="10 mm" labelDx={28} labelDy={-1} fontSize={10.5} />

        {/* Web thickness 10 mm callout clearly right of Y' */}
        <DimLine x1={ox} y1={84} x2={ox + 20} y2={84} label="10 mm" labelDx={50} labelDy={4} fontSize={10.5} />
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Shared Reference Figure (Q13–Q14) — Circle & Semicircle Properties
  // ---------------------------------------------------------------------------
  if (id === 'me14-q13-14-ref') {
    return (
      <svg
        viewBox="0 0 440 162"
        className={cls}
        fill="none"
        role="img"
        aria-label="Reference properties of plane areas for Questions 13 and 14: solid circle of radius R with polar second moment Izz = pi R^4 / 2, and semicircle of radius R with centroid distance OC = 4R / (3 pi)"
      >
        {/* Left card: Solid Circle */}
        <rect x="8" y="8" width="204" height="146" rx="10" fill="#FAFAFB" stroke="#E4E4E7" strokeWidth="1.2" />
        <circle cx="80" cy="82" r="46" fill="#FEF3C7" stroke="#140404" strokeWidth="1.8" />
        <line x1="26" y1="82" x2="134" y2="82" stroke="#64748B" strokeWidth="1.1" strokeDasharray="4 3" />
        <line x1="80" y1="28" x2="80" y2="136" stroke="#64748B" strokeWidth="1.1" strokeDasharray="4 3" />
        <circle cx="80" cy="82" r="2.8" fill="#140404" />
        <line x1="80" y1="82" x2="112" y2="50" stroke="#0284C7" strokeWidth="1.6" />
        <ArrowHead x={113} y={49} angleDeg={-45} color="#0284C7" len={5.5} halfW={2.4} />
        <text x="90" y="61" fill="#0284C7" fontSize="12" fontWeight="700">R</text>
        <text x="72" y="94" fill="#140404" fontSize="11" fontWeight="700">O</text>
        <text x="169" y="70" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="700">
          I<tspan dy="3" fontSize="9">zz</tspan>
          <tspan dy="-3"> = πR⁴ / 2</tspan>
        </text>
        <text x="169" y="92" textAnchor="middle" fill="#475569" fontSize="10.5" fontWeight="600">
          I<tspan dy="2" fontSize="8.5">xx</tspan>
          <tspan dy="-2"> = I</tspan>
          <tspan dy="2" fontSize="8.5">yy</tspan>
          <tspan dy="-2"> = πR⁴ / 4</tspan>
        </text>
        <text x="110" y="144" textAnchor="middle" fill="#475569" fontSize="10.5" fontWeight="600">
          Solid Circle (radius R)
        </text>

        {/* Right card: Semicircle */}
        <rect x="228" y="8" width="204" height="146" rx="10" fill="#FAFAFB" stroke="#E4E4E7" strokeWidth="1.2" />
        <path
          d="M250 112 A50 50 0 0 1 350 112 Z"
          fill="#DBEAFE"
          stroke="#140404"
          strokeWidth="1.8"
        />
        <line x1="300" y1="48" x2="300" y2="122" stroke="#64748B" strokeWidth="1.1" strokeDasharray="4 3" />
        <circle cx="300" cy="112" r="2.8" fill="#140404" />
        <circle cx="300" cy="91" r="3.2" fill="#DC2626" />
        <text x="292" y="125" fill="#140404" fontSize="11" fontWeight="700">O</text>
        <text x="307" y="94" fill="#DC2626" fontSize="11.5" fontWeight="700">C</text>
        <line x1="300" y1="112" x2="335" y2="77" stroke="#0284C7" strokeWidth="1.5" />
        <ArrowHead x={336} y={76} angleDeg={-45} color="#0284C7" len={5.5} halfW={2.4} />
        <text x="322" y="86" fill="#0284C7" fontSize="11.5" fontWeight="700">R</text>
        <text x="387" y="84" textAnchor="middle" fill="#140404" fontSize="12" fontWeight="700">
          OC = 4R / (3π)
        </text>
        <text x="330" y="144" textAnchor="middle" fill="#475569" fontSize="10.5" fontWeight="600">
          Semicircle (centroid C)
        </text>
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q13 — 15 mm × 10 mm Rectangle with Two Inward R = 5 mm Semicircles
  // ---------------------------------------------------------------------------
  if (id === 'me14-q13') {
    // Scale: 16 px per mm -> width 15 mm = 240 px, height 10 mm = 160 px, R = 5 mm = 80 px
    // Center = (214, 124) -> x in [94, 334], y in [44, 204]
    const xL = 94;
    const xR = 334;
    const yT = 44;
    const yB = 204;
    const cx = 214;
    const cy = 124;
    const r = 80;
    return (
      <svg
        viewBox="0 0 420 256"
        className={cls}
        fill="none"
        role="img"
        aria-label="Shaded plane area formed by a 15 mm wide by 10 mm high rectangle with two inward semicircular cutouts of radius 5 mm centered on its left and right edges, with centroidal axes X and Y"
      >
        <defs>
          <pattern id="me14-q13-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#94A3B8" strokeWidth="1.2" />
          </pattern>
        </defs>

        {/* Outer dashed original rectangle edges on left and right */}
        <line x1={xL} y1={yT} x2={xL} y2={yB} stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="4 3" />
        <line x1={xR} y1={yT} x2={xR} y2={yB} stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="4 3" />

        {/* Shaded hour-glass / double-concave plate */}
        <path
          d={`M${xL} ${yT} H${xR} A${r} ${r} 0 0 0 ${xR} ${yB} H${xL} A${r} ${r} 0 0 0 ${xL} ${yT} Z`}
          fill="#FEF3C7"
          stroke="#140404"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d={`M${xL} ${yT} H${xR} A${r} ${r} 0 0 0 ${xR} ${yB} H${xL} A${r} ${r} 0 0 0 ${xL} ${yT} Z`}
          fill="url(#me14-q13-hatch)"
        />

        {/* Centroidal axes X and Y */}
        <line x1="68" y1={cy} x2="380" y2={cy} stroke="#0284C7" strokeWidth="1.5" strokeDasharray="6 4" />
        <text x="388" y={cy + 4} fill="#0284C7" fontSize="13" fontWeight="700">
          X
        </text>

        <line x1={cx} y1="16" x2={cx} y2="232" stroke="#0284C7" strokeWidth="1.5" strokeDasharray="6 4" />
        <text x={cx + 8} y="24" fill="#0284C7" fontSize="13" fontWeight="700">
          Y
        </text>

        {/* Radius R = 5 mm indicator on right cutout */}
        <circle cx={xR} cy={cy} r="2.8" fill="#140404" />
        <line x1={xR} y1={cy} x2={xR - 56.5} y2={cy - 56.5} stroke="#DC2626" strokeWidth="1.5" />
        <ArrowHead x={xR - 57} y={cy - 57} angleDeg={-135} color="#DC2626" len={6} halfW={2.5} />
        <text x={xR - 46} y={cy + 20} textAnchor="middle" fill="#DC2626" fontSize="11.5" fontWeight="700">
          R = 5 mm
        </text>

        {/* Overall width 15 mm (bottom) */}
        <line x1={xL} y1={yB} x2={xL} y2={236} stroke="#94A3B8" strokeWidth="1" />
        <line x1={xR} y1={yB} x2={xR} y2={236} stroke="#94A3B8" strokeWidth="1" />
        <DimLine x1={xL} y1={228} x2={xR} y2={228} label="15 mm" labelDy={16} />

        {/* Overall height 10 mm (left) */}
        <line x1={xL} y1={yT} x2={52} y2={yT} stroke="#94A3B8" strokeWidth="1" />
        <line x1={xL} y1={yB} x2={52} y2={yB} stroke="#94A3B8" strokeWidth="1" />
        <DimLine x1={58} y1={yT} x2={58} y2={yB} label="10 mm" labelDx={-28} labelDy={4} fontSize={11} />
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q14 — Circular Plate (Radius R) with Four R/8 Holes on 45° Diagonals
  // ---------------------------------------------------------------------------
  if (id === 'me14-q14') {
    const cx = 186;
    const cy = 140;
    const R = 104;
    const rHole = R / 8; // 13
    const dCenter = R / 2; // 52
    const off = dCenter * Math.SQRT1_2; // 36.77
    const holes = [
      { x: cx + off, y: cy - off },
      { x: cx - off, y: cy - off },
      { x: cx - off, y: cy + off },
      { x: cx + off, y: cy + off }
    ];
    return (
      <svg
        viewBox="0 0 372 280"
        className={cls}
        fill="none"
        role="img"
        aria-label="Circular plate of radius R centered at O with four circular holes of radius R/8 located at radial distance R/2 along the four 45-degree diagonals from axes X-X and Y-Y"
      >
        <defs>
          <pattern id="me14-q14-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#CBD5E1" strokeWidth="1.2" />
          </pattern>
        </defs>

        {/* Main circular plate */}
        <circle cx={cx} cy={cy} r={R} fill="#E2E8F0" stroke="#140404" strokeWidth="2.1" />
        <circle cx={cx} cy={cy} r={R} fill="url(#me14-q14-hatch)" />

        {/* Dashed pitch circle of radius R/2 */}
        <circle cx={cx} cy={cy} r={dCenter} stroke="#64748B" strokeWidth="1.1" strokeDasharray="4 3" />

        {/* Axes X-X and Y-Y */}
        <line x1="42" y1={cy} x2="330" y2={cy} stroke="#0284C7" strokeWidth="1.5" strokeDasharray="6 4" />
        <text x="28" y={cy + 4} fill="#0284C7" fontSize="13" fontWeight="700">X</text>
        <text x="338" y={cy + 4} fill="#0284C7" fontSize="13" fontWeight="700">X</text>

        <line x1={cx} y1="18" x2={cx} y2="262" stroke="#0284C7" strokeWidth="1.5" strokeDasharray="6 4" />
        <text x={cx} y="14" textAnchor="middle" fill="#0284C7" fontSize="13" fontWeight="700">Y</text>
        <text x={cx} y="275" textAnchor="middle" fill="#0284C7" fontSize="13" fontWeight="700">Y</text>

        {/* Four 45° diagonal guide lines */}
        <line x1={cx - 66} y1={cy - 66} x2={cx + 66} y2={cy + 66} stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="3 3" />
        <line x1={cx - 66} y1={cy + 66} x2={cx + 66} y2={cy - 66} stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="3 3" />

        {/* Four circular holes */}
        {holes.map((h, idx) => (
          <g key={idx}>
            <circle cx={h.x} cy={h.y} r={rHole} fill="#FFFFFF" stroke="#140404" strokeWidth="1.8" />
            <circle cx={h.x} cy={h.y} r="2" fill="#140404" />
          </g>
        ))}

        {/* 45° angle arc in Quadrant I */}
        <path d={`M${cx + 28} ${cy} A28 28 0 0 0 ${cx + 20} ${cy - 20}`} stroke="#B45309" strokeWidth="1.4" />
        <text x={cx + 31} y={cy - 9} fill="#B45309" fontSize="10.5" fontWeight="700">45°</text>

        {/* Outer radius R arrow */}
        <line x1={cx} y1={cy} x2={cx + R * 0.94} y2={cy + R * 0.34} stroke="#140404" strokeWidth="1.5" />
        <ArrowHead x={cx + R * 0.94} y={cy + R * 0.34} angleDeg={20} len={6} halfW={2.5} />
        <text x={cx + 66} y={cy + 20} fill="#140404" fontSize="12.5" fontWeight="700">R</text>

        {/* R/2 radial callout to Q2 hole */}
        <line x1={cx} y1={cy} x2={holes[1].x} y2={holes[1].y} stroke="#DC2626" strokeWidth="1.6" />
        <ArrowHead x={holes[1].x + 2} y={holes[1].y + 2} angleDeg={-135} color="#DC2626" len={5.5} halfW={2.4} />
        <text x={cx - 32} y={cy - 10} fill="#DC2626" fontSize="11.5" fontWeight="700">R/2</text>

        {/* Hole radius R/8 callout */}
        <line x1={holes[0].x + 9} y1={holes[0].y - 9} x2={holes[0].x + 42} y2={holes[0].y - 36} stroke="#475569" strokeWidth="1.2" />
        <text x={holes[0].x + 45} y={holes[0].y - 34} fill="#140404" fontSize="11.5" fontWeight="700">
          r = R/8
        </text>
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q15 (Q15–Q18) — Wall-Mounted Cantilever Truss ABCDEFGHJ (30° bottom)
  // ---------------------------------------------------------------------------
  if (id === 'me14-q15-18') {
    // 4 bays of 80 px = 320 px; tan(30°) = 0.57735 => AJ = 320 * tan(30°) = 184.75 px
    const xA = 76;
    const bay = 80;
    const yTop = 66;
    const aj = Math.round(4 * bay * Math.tan(Math.PI / 6)); // 185
    const yJ = yTop + aj; // 251
    const xs = [xA, xA + bay, xA + 2 * bay, xA + 3 * bay, xA + 4 * bay];
    const yBot = [
      yJ,
      yTop + Math.round(3 * bay * Math.tan(Math.PI / 6)), // 205 (H)
      yTop + Math.round(2 * bay * Math.tan(Math.PI / 6)), // 158 (G)
      yTop + Math.round(1 * bay * Math.tan(Math.PI / 6)), // 112 (F)
      yTop // 66 (E)
    ];

    const nodes = [
      { id: 'A', x: xs[0], y: yTop, lx: xs[0] + 10, ly: yTop - 10 },
      { id: 'B', x: xs[1], y: yTop, lx: xs[1] + 11, ly: yTop - 10 },
      { id: 'C', x: xs[2], y: yTop, lx: xs[2] + 11, ly: yTop - 10 },
      { id: 'D', x: xs[3], y: yTop, lx: xs[3] + 11, ly: yTop - 10 },
      { id: 'E', x: xs[4], y: yTop, lx: xs[4] + 12, ly: yTop + 4 },
      { id: 'J', x: xs[0], y: yBot[0], lx: xs[0] + 10, ly: yBot[0] + 14 },
      { id: 'H', x: xs[1], y: yBot[1], lx: xs[1] + 12, ly: yBot[1] + 14 },
      { id: 'G', x: xs[2], y: yBot[2], lx: xs[2] + 12, ly: yBot[2] + 14 },
      { id: 'F', x: xs[3], y: yBot[3], lx: xs[3] + 12, ly: yBot[3] + 14 }
    ];

    return (
      <svg
        viewBox="0 0 462 320"
        className={cls}
        fill="none"
        role="img"
        aria-label="Cantilever truss ABCDEFGHJ mounted to a vertical wall with a pin at A and roller at J, four 1 m top horizontal bays, 30-degree inclined bottom chord JE, 1 kN downward loads at B, C, D, E, and 5 kN downward loads at H and G"
      >
        {/* Left vertical support wall */}
        <VertWallHatch x={44} y1={42} y2={278} side={-1} />

        {/* Pin support at A (wall to A) */}
        <polygon
          points={`${xA},${yTop} 44,${yTop - 10} 44,${yTop + 10}`}
          fill="#E2E8F0"
          stroke="#140404"
          strokeWidth="1.5"
        />

        {/* Roller support at J (wall to J) */}
        <polygon
          points={`${xA},${yJ} 53,${yJ - 9} 53,${yJ + 9}`}
          fill="#E2E8F0"
          stroke="#140404"
          strokeWidth="1.5"
        />
        <circle cx="48.5" cy={yJ - 5} r="3.2" fill="#FFFFFF" stroke="#140404" strokeWidth="1.3" />
        <circle cx="48.5" cy={yJ + 5} r="3.2" fill="#FFFFFF" stroke="#140404" strokeWidth="1.3" />

        {/* Truss members */}
        <g stroke="#140404" strokeWidth="2.1" strokeLinecap="round">
          {/* Top chord A-E */}
          <line x1={xs[0]} y1={yTop} x2={xs[4]} y2={yTop} />
          {/* Inclined bottom chord J-E */}
          <line x1={xs[0]} y1={yBot[0]} x2={xs[4]} y2={yTop} />
          {/* Verticals AJ, BH, CG, DF */}
          <line x1={xs[0]} y1={yTop} x2={xs[0]} y2={yBot[0]} />
          <line x1={xs[1]} y1={yTop} x2={xs[1]} y2={yBot[1]} />
          <line x1={xs[2]} y1={yTop} x2={xs[2]} y2={yBot[2]} />
          <line x1={xs[3]} y1={yTop} x2={xs[3]} y2={yBot[3]} />
          {/* Diagonals AH, BG, CF */}
          <line x1={xs[0]} y1={yTop} x2={xs[1]} y2={yBot[1]} />
          <line x1={xs[1]} y1={yTop} x2={xs[2]} y2={yBot[2]} />
          <line x1={xs[2]} y1={yTop} x2={xs[3]} y2={yBot[3]} />
        </g>

        {/* Top 1 kN downward loads at B, C, D, E */}
        {[1, 2, 3, 4].map((i) => (
          <g key={`top-${i}`}>
            <line x1={xs[i]} y1={24} x2={xs[i]} y2={yTop - 7} stroke="#DC2626" strokeWidth="1.9" />
            <ArrowHead x={xs[i]} y={yTop - 3} angleDeg={90} color="#DC2626" len={6.5} halfW={3} />
            <text x={xs[i]} y={16} textAnchor="middle" fill="#DC2626" fontSize="11.5" fontWeight="700">
              1 kN
            </text>
          </g>
        ))}

        {/* Bottom 5 kN downward loads at H and G */}
        {[
          { x: xs[1], y: yBot[1] },
          { x: xs[2], y: yBot[2] }
        ].map((pt, idx) => (
          <g key={`bot-${idx}`}>
            <line x1={pt.x} y1={pt.y + 4} x2={pt.x} y2={pt.y + 44} stroke="#DC2626" strokeWidth="2.1" />
            <ArrowHead x={pt.x} y={pt.y + 48} angleDeg={90} color="#DC2626" len={7} halfW={3.2} />
            <text x={pt.x} y={pt.y + 62} textAnchor="middle" fill="#DC2626" fontSize="12" fontWeight="700">
              5 kN
            </text>
          </g>
        ))}

        {/* 30° angle arc at E */}
        <path
          d={`M${xs[4] - 42} ${yTop} A42 42 0 0 0 ${xs[4] - 36.4} ${yTop + 21}`}
          stroke="#B45309"
          strokeWidth="1.5"
        />
        <text x={xs[4] - 60} y={yTop + 17} fill="#B45309" fontSize="11.5" fontWeight="700">
          30°
        </text>

        {/* Joint dots & labels */}
        {nodes.map((n) => (
          <g key={n.id}>
            <circle cx={n.x} cy={n.y} r="3.3" fill="#140404" />
            <text x={n.lx} y={n.ly} fill="#140404" fontSize="12.5" fontWeight="700">
              {n.id}
            </text>
          </g>
        ))}

        {/* Bay dimensions: 4 × 1 m along bottom */}
        <DimLine x1={xs[0]} y1={296} x2={xs[1]} y2={296} label="1 m" labelDy={15} />
        <DimLine x1={xs[1]} y1={296} x2={xs[2]} y2={296} label="1 m" labelDy={15} />
        <DimLine x1={xs[2]} y1={296} x2={xs[3]} y2={296} label="1 m" labelDy={15} />
        <DimLine x1={xs[3]} y1={296} x2={xs[4]} y2={296} label="1 m" labelDy={15} />
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q20 — 8-Bay Parallel-Chord Trusses Q20(a) Pratt & Q20(b) Howe
  // ---------------------------------------------------------------------------
  if (id === 'me14-q20') {
    const render8BayTruss = (yTop: number, title: string, variant: 'pratt' | 'howe') => {
      const xStart = 54;
      const bay = 44;
      const h = 44;
      const yBot = yTop + h;
      const xs = Array.from({ length: 9 }, (_, i) => xStart + i * bay);
      const loads = ['½', '1', '1', '1', '1', '1', '1', '1', '½'];
      return (
        <g>
          {/* Top nodal loads */}
          {xs.map((x, i) => (
            <g key={`${variant}-ld-${i}`}>
              <line x1={x} y1={yTop - 22} x2={x} y2={yTop - 4} stroke="#DC2626" strokeWidth="1.5" />
              <ArrowHead x={x} y={yTop - 1} angleDeg={90} color="#DC2626" len={5} halfW={2.2} />
              <text x={x} y={yTop - 26} textAnchor="middle" fill="#DC2626" fontSize="10" fontWeight="700">
                {loads[i]}
              </text>
            </g>
          ))}
          <text x={xs[8] + 16} y={yTop - 26} fill="#DC2626" fontSize="10" fontWeight="600">
            (kN)
          </text>

          {/* Chords, verticals, and diagonals */}
          <g stroke="#140404" strokeWidth="1.9" strokeLinecap="round">
            <line x1={xs[0]} y1={yTop} x2={xs[8]} y2={yTop} />
            <line x1={xs[0]} y1={yBot} x2={xs[8]} y2={yBot} />
            {xs.map((x, i) => (
              <line key={`${variant}-v-${i}`} x1={x} y1={yTop} x2={x} y2={yBot} />
            ))}
            {Array.from({ length: 8 }, (_, b) => {
              const leftHalf = b < 4;
              // Pratt (Q20a): diagonals slope DOWN toward center (left half: top-left to bot-right; right half: top-right to bot-left)
              // Howe  (Q20b): diagonals slope UP toward center (left half: bot-left to top-right; right half: bot-right to top-left)
              const topLeftToBotRight = variant === 'pratt' ? leftHalf : !leftHalf;
              return topLeftToBotRight ? (
                <line key={`${variant}-d-${b}`} x1={xs[b]} y1={yTop} x2={xs[b + 1]} y2={yBot} />
              ) : (
                <line key={`${variant}-d-${b}`} x1={xs[b]} y1={yBot} x2={xs[b + 1]} y2={yTop} />
              );
            })}
          </g>

          {/* Pin support bottom-left */}
          <polygon
            points={`${xs[0]},${yBot} ${xs[0] - 8},${yBot + 12} ${xs[0] + 8},${yBot + 12}`}
            fill="#E2E8F0"
            stroke="#140404"
            strokeWidth="1.4"
          />
          <GroundHatch x1={xs[0] - 11} x2={xs[0] + 11} y={yBot + 12} dir={1} />

          {/* Roller support bottom-right */}
          <polygon
            points={`${xs[8]},${yBot} ${xs[8] - 8},${yBot + 10} ${xs[8] + 8},${yBot + 10}`}
            fill="#E2E8F0"
            stroke="#140404"
            strokeWidth="1.4"
          />
          <circle cx={xs[8] - 4} cy={yBot + 13} r="2.8" fill="#FFFFFF" stroke="#140404" strokeWidth="1.2" />
          <circle cx={xs[8] + 4} cy={yBot + 13} r="2.8" fill="#FFFFFF" stroke="#140404" strokeWidth="1.2" />
          <line x1={xs[8] - 11} y1={yBot + 16} x2={xs[8] + 11} y2={yBot + 16} stroke="#140404" strokeWidth="1.4" />

          {/* Height 1 m */}
          <DimLine x1={xs[8] + 22} y1={yTop} x2={xs[8] + 22} y2={yBot} label="1 m" labelDx={18} labelDy={4} fontSize={10.5} />

          {/* Span 1 m × 8 */}
          <DimLine x1={xs[0]} y1={yBot + 30} x2={xs[8]} y2={yBot + 30} label="1 m × 8 = 8 m" labelDy={14} fontSize={11} />

          {/* Title */}
          <text
            x={(xs[0] + xs[8]) / 2}
            y={yBot + 62}
            textAnchor="middle"
            fill="#140404"
            fontSize="12.5"
            fontWeight="700"
          >
            {title}
          </text>
        </g>
      );
    };

    return (
      <svg
        viewBox="0 0 478 308"
        className={cls}
        fill="none"
        role="img"
        aria-label="Comparison of two 8-bay parallel-chord trusses carrying identical top loads: Figure Q20(a) Pratt truss with diagonals sloping downward toward center, and Figure Q20(b) Howe truss with diagonals sloping upward toward center"
      >
        {render8BayTruss(42, 'Figure Q20(a)', 'pratt')}
        {render8BayTruss(192, 'Figure Q20(b)', 'howe')}
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q21 — Sliders A & B, Rods AB & CD, Roller on Concave Surface (1–6)
  // ---------------------------------------------------------------------------
  if (id === 'me14-q21') {
    // Origin O = (108, 254), scale: 36 px/m
    // AB = 4 m at 45° => A = (108, 152), B = (210, 254)
    // Midpoint C = (159, 203), CD = 4 m horizontal => D = (303, 203)
    // Roller radius r = 0.5 m => 18 px; Q along 120° from D at R-r = 4.5 m => 162 px
    // Q = (303 - 81, 203 - 140) = (222, 63)
    // Concave surface centered at Q(222, 63) with radius R = 5 m => 180 px
    const oX = 108;
    const oY = 254;
    const aX = 108;
    const aY = 152;
    const bX = 210;
    const bY = 254;
    const cX = 159;
    const cY = 203;
    const dX = 303;
    const dY = 203;
    const rRoller = 18;
    const qX = 222;
    const qY = 63;
    const rTrack = 180;
    const t1 = (32 * Math.PI) / 180;
    const t2 = (86 * Math.PI) / 180;
    const arcX1 = qX + rTrack * Math.cos(t1);
    const arcY1 = qY + rTrack * Math.sin(t1);
    const arcX2 = qX + rTrack * Math.cos(t2);
    const arcY2 = qY + rTrack * Math.sin(t2);

    return (
      <svg
        viewBox="0 0 472 306"
        className={cls}
        fill="none"
        role="img"
        aria-label="Planar mechanism with fixed frame (1), vertical slider A (2) moving downward at 0.5 m/s, 4 m rod AB (3) at 45 degrees with midpoint C, horizontal slider B (4), horizontal 4 m rod CD (5), and 0.5 m radius roller (6) rolling without slip on a rough 5 m concave cylindrical track centered at Q with QD at 30 degrees to vertical"
      >
        {/* Fixed guide slots (Link 1) */}
        <rect x={oX - 16} y="92" width="32" height="170" fill="#F1F5F9" stroke="#64748B" strokeWidth="1.2" />
        <rect x={oX - 16} y={oY - 14} width="176" height="28" fill="#F1F5F9" stroke="#64748B" strokeWidth="1.2" />
        <VertWallHatch x={oX - 16} y1={92} y2={262} side={-1} />
        <GroundHatch x1={oX - 16} x2={oX + 160} y={oY + 14} dir={1} />

        {/* Guide centre lines & origin O */}
        <line x1={oX} y1="86" x2={oX} y2="274" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="4 3" />
        <line x1="78" y1={oY} x2="286" y2={oY} stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="4 3" />
        <circle cx={oX} cy={oY} r="3" fill="#140404" />
        <text x={oX - 22} y={oY + 24} textAnchor="end" fill="#140404" fontSize="13" fontWeight="700">
          O
        </text>
        <text x={oX - 28} y={118} textAnchor="end" fill="#475569" fontSize="11.5" fontWeight="700">
          (1)
        </text>

        {/* Rough concave cylindrical track centered at Q */}
        <path
          d={`M${arcX1.toFixed(1)} ${arcY1.toFixed(1)} A${rTrack} ${rTrack} 0 0 1 ${arcX2.toFixed(1)} ${arcY2.toFixed(1)}`}
          stroke="#140404"
          strokeWidth="3.2"
          fill="none"
        />
        <path
          d={`M${(arcX1 + 6).toFixed(1)} ${(arcY1 + 5).toFixed(1)} A${rTrack + 8} ${rTrack + 8} 0 0 1 ${(arcX2 + 1).toFixed(1)} ${(arcY2 + 8).toFixed(1)}`}
          stroke="#94A3B8"
          strokeWidth="4"
          strokeDasharray="3 5"
          fill="none"
        />
        <text x="382" y="216" fill="#475569" fontSize="10.5" fontWeight="600">
          Rough track
        </text>
        <text x="382" y="230" fill="#475569" fontSize="10.5" fontWeight="600">
          R = 5 m (1)
        </text>

        {/* Radial line Q-D and vertical reference at Q for 30° */}
        <line x1={qX} y1={qY} x2={qX} y2={qY + 114} stroke="#64748B" strokeWidth="1.2" strokeDasharray="5 4" />
        <line x1={qX} y1={qY} x2={dX + 9} y2={dY + 15.6} stroke="#B45309" strokeWidth="1.4" strokeDasharray="5 3" />
        <circle cx={qX} cy={qY} r="3.4" fill="#140404" />
        <text x={qX - 14} y={qY + 4} fill="#140404" fontSize="13.5" fontWeight="700">
          Q
        </text>
        {/* 30° arc at Q */}
        <path d={`M${qX} ${qY + 48} A48 48 0 0 0 ${qX + 24} ${qY + 41.6}`} stroke="#B45309" strokeWidth="1.5" />
        <text x={qX + 14} y={qY + 64} fill="#B45309" fontSize="12" fontWeight="700">
          30°
        </text>
        <text x={qX + 52} y={qY + 72} fill="#B45309" fontSize="11" fontWeight="600">
          R = 5 m
        </text>

        {/* Sliders A (Link 2) and B (Link 4) */}
        <rect x={aX - 11} y={aY - 15} width="22" height="30" rx="3" fill="#FEF3C7" stroke="#140404" strokeWidth="1.8" />
        <rect x={bX - 15} y={bY - 11} width="30" height="22" rx="3" fill="#FEF3C7" stroke="#140404" strokeWidth="1.8" />

        {/* Rod AB (Link 3) and Horizontal Rod CD (Link 5) */}
        <line x1={aX} y1={aY} x2={bX} y2={bY} stroke="#140404" strokeWidth="4.2" strokeLinecap="round" />
        <line x1={cX} y1={cY} x2={dX} y2={dY} stroke="#140404" strokeWidth="4.2" strokeLinecap="round" />

        {/* Roller at D (Link 6) */}
        <circle cx={dX} cy={dY} r={rRoller} fill="#DBEAFE" stroke="#140404" strokeWidth="1.9" />
        <text x={dX + 14} y={dY - 50} fill="#1E40AF" fontSize="11" fontWeight="700">
          r = 0.5 m (6)
        </text>
        <line x1={dX + 26} y1={dY - 44} x2={dX + 10} y2={dY - 20} stroke="#1E40AF" strokeWidth="1.1" />

        {/* Pin joints A, B, C, D */}
        {[
          { x: aX, y: aY },
          { x: bX, y: bY },
          { x: cX, y: cY },
          { x: dX, y: dY }
        ].map((p, idx) => (
          <circle key={idx} cx={p.x} cy={p.y} r="3.6" fill="#FFFFFF" stroke="#140404" strokeWidth="1.8" />
        ))}

        {/* Velocity vector v_A = 0.5 m/s downward */}
        <line x1={aX - 30} y1={aY - 14} x2={aX - 30} y2={aY + 28} stroke="#2563EB" strokeWidth="2.2" />
        <ArrowHead x={aX - 30} y={aY + 32} angleDeg={90} color="#2563EB" len={7} halfW={3.2} />
        <text x={aX - 36} y={aY + 8} textAnchor="end" fill="#2563EB" fontSize="11" fontWeight="700">
          0.5 m/s
        </text>

        {/* 45° angle arc at B */}
        <path d={`M${bX - 34} ${bY} A34 34 0 0 1 ${bX - 24} ${bY - 24}`} stroke="#B45309" strokeWidth="1.4" />
        <text x={bX - 54} y={bY - 18} fill="#B45309" fontSize="11.5" fontWeight="700">
          45°
        </text>

        {/* Joint & Link Labels */}
        <text x={aX + 16} y={aY - 8} fill="#140404" fontSize="12.5" fontWeight="700">A (2)</text>
        <text x={bX + 10} y={bY - 16} fill="#140404" fontSize="12.5" fontWeight="700">B (4)</text>
        <text x={cX - 18} y={cY + 14} fill="#140404" fontSize="12.5" fontWeight="700">C</text>
        <text x={dX - 28} y={dY - 20} fill="#140404" fontSize="12.5" fontWeight="700">D</text>
        <text x={142} y={176} fill="#140404" fontSize="11" fontWeight="700">2 m</text>
        <text x={188} y={224} fill="#140404" fontSize="11" fontWeight="700">2 m (3)</text>
        <text x={(cX + dX) / 2} y={cY - 10} textAnchor="middle" fill="#140404" fontSize="11.5" fontWeight="700">
          CD = 4 m (5)
        </text>
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // Figure Q22 — Aircraft Nose-Wheel Landing Gear (Strut OA & Cylinder PA)
  // ---------------------------------------------------------------------------
  if (id === 'me14-q22') {
    // Fixed pivots O(274, 56) and P(174, 129)
    // OA = 2 m at 30° left of downward vertical (scale 100 px/m => dx = -100, dy = +173)
    // A = (174, 229) => PA is vertical! PA = 1.0 m = 100 px => P = (174, 129), B = (174, 179)
    const oX = 274;
    const oY = 56;
    const aX = 174;
    const aY = 229;
    const pX = 174;
    const pY = 129;
    const bX = 174;
    const bY = 179;
    const wX = 146;
    const wY = 278;

    return (
      <svg
        viewBox="0 0 416 332"
        className={cls}
        fill="none"
        role="img"
        aria-label="Aircraft nose-wheel landing gear mechanism with main strut OA = 2 m inclined at 30 degrees to vertical pivoted at O, vertical hydraulic cylinder PA = 1 m pivoted at P, and piston B moving downward relative to the cylinder at 0.2 m/s with PB = BA = 0.5 m"
      >
        {/* Fixed aircraft frame supports at O and P */}
        <GroundHatch x1={oX - 24} x2={oX + 24} y={oY - 16} dir={-1} />
        <polygon
          points={`${oX},${oY} ${oX - 11},${oY - 16} ${oX + 11},${oY - 16}`}
          fill="#E2E8F0"
          stroke="#140404"
          strokeWidth="1.5"
        />

        <GroundHatch x1={pX - 22} x2={pX + 22} y={pY - 16} dir={-1} />
        <polygon
          points={`${pX},${pY} ${pX - 10},${pY - 16} ${pX + 10},${pY - 16}`}
          fill="#E2E8F0"
          stroke="#140404"
          strokeWidth="1.5"
        />

        {/* Vertical dashed reference from O & 30° angle */}
        <line x1={oX} y1={oY} x2={oX} y2={oY + 116} stroke="#64748B" strokeWidth="1.3" strokeDasharray="5 4" />
        <path d={`M${oX} ${oY + 56} A56 56 0 0 1 ${oX - 28} ${oY + 48.5}`} stroke="#B45309" strokeWidth="1.6" />
        <text x={oX - 18} y={oY + 74} textAnchor="middle" fill="#B45309" fontSize="12.5" fontWeight="700">
          30°
        </text>

        {/* Main landing strut OA extending to wheel hub */}
        <line x1={oX} y1={oY} x2={wX} y2={wY} stroke="#140404" strokeWidth="5" strokeLinecap="round" />

        {/* Nose wheel */}
        <circle cx={wX} cy={wY} r="32" fill="#E2E8F0" stroke="#140404" strokeWidth="4.5" />
        <circle cx={wX} cy={wY} r="16" fill="#FFFFFF" stroke="#475569" strokeWidth="1.5" />
        <circle cx={wX} cy={wY} r="4" fill="#140404" />
        <text x={wX + 42} y={wY + 5} fill="#475569" fontSize="11.5" fontWeight="600">
          Nose wheel
        </text>

        {/* Hydraulic cylinder barrel (from P down past B) */}
        <rect
          x={pX - 13}
          y={pY + 6}
          width="26"
          height="64"
          rx="3"
          fill="#DBEAFE"
          fillOpacity="0.65"
          stroke="#140404"
          strokeWidth="1.8"
        />
        {/* Piston head at B */}
        <rect x={bX - 11} y={bY - 5} width="22" height="10" fill="#2563EB" stroke="#140404" strokeWidth="1.5" />
        {/* Piston rod B to A */}
        <line x1={bX} y1={bY + 5} x2={aX} y2={aY} stroke="#140404" strokeWidth="3.2" />

        {/* Relative sliding velocity arrow v_s = 0.2 m/s downward */}
        <line x1={bX - 24} y1={bY - 12} x2={bX - 24} y2={bY + 22} stroke="#DC2626" strokeWidth="2.1" />
        <ArrowHead x={bX - 24} y={bY + 26} angleDeg={90} color="#DC2626" len={6.5} halfW={3} />
        <text x={bX - 31} y={bY + 9} textAnchor="end" fill="#DC2626" fontSize="11.5" fontWeight="700">
          0.2 m/s
        </text>

        {/* Pin joints O, P, A */}
        {[
          { x: oX, y: oY },
          { x: pX, y: pY },
          { x: aX, y: aY }
        ].map((pt, idx) => (
          <circle key={idx} cx={pt.x} cy={pt.y} r="3.8" fill="#FFFFFF" stroke="#140404" strokeWidth="1.8" />
        ))}

        {/* Point labels */}
        <text x={oX + 14} y={oY + 5} fill="#140404" fontSize="13.5" fontWeight="700">O</text>
        <text x={pX - 18} y={pY + 5} textAnchor="end" fill="#140404" fontSize="13.5" fontWeight="700">P</text>
        <text x={bX - 18} y={bY - 14} textAnchor="end" fill="#1E40AF" fontSize="12.5" fontWeight="700">B</text>
        <text x={aX + 16} y={aY + 12} fill="#140404" fontSize="13.5" fontWeight="700">A</text>

        {/* Dimensions PB = 0.5 m, BA = 0.5 m (far left with generous clearance) */}
        <line x1={pX - 16} y1={pY} x2={52} y2={pY} stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
        <line x1={bX - 16} y1={bY} x2={52} y2={bY} stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
        <line x1={aX - 12} y1={aY} x2={52} y2={aY} stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
        <DimLine x1={58} y1={pY} x2={58} y2={bY} label="0.5 m" labelDx={-24} labelDy={4} fontSize={10.5} />
        <DimLine x1={58} y1={bY} x2={58} y2={aY} label="0.5 m" labelDx={-24} labelDy={4} fontSize={10.5} />

        {/* OA & Component Labels */}
        <text x={286} y={162} fill="#140404" fontSize="12" fontWeight="700">
          OA = 2 m
        </text>
        <text x={286} y={182} fill="#475569" fontSize="11" fontWeight="600">
          Main strut
        </text>
        <text x={72} y={96} fill="#475569" fontSize="11" fontWeight="600">
          Hydraulic cylinder
        </text>
        <line x1={134} y1={102} x2={pX - 10} y2={pY + 26} stroke="#475569" strokeWidth="1.1" />
      </svg>
    );
  }

  return null;
}
