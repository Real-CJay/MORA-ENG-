import { useEffect, useMemo, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { PlaygroundPills, PlaygroundSlider, PlaygroundStatRow, PlaygroundToggle } from '../../PlaygroundShell';
import type { PlaygroundDefinition, PlaygroundReveal } from '../../types';
import { asObj, clampNum, fmt } from './shared';

export type MatrixGrid = number[][];
export type MatrixViewTab = 'visual' | 'rref' | 'ops' | 'inverse';
export type MatrixBinOp = 'mul' | 'add' | 'sub' | 'transpose' | 'scale';

export interface MatrixConfig {
  matrix: MatrixGrid;
  matrixB?: MatrixGrid;
  rhs?: number[];
  vector: [number, number];
  showEigenvectors: boolean;
  showUnitCircle: boolean;
  view?: MatrixViewTab;
}

export interface MatrixAnalysis {
  det: number;
  trace: number;
  discriminant: number;
  realEigenvalues: [number, number] | null;
  eigenvectors: [number, number][];
  transformedVector: [number, number];
}

export interface RowOpStep {
  step: number;
  op: 'init' | 'swap' | 'scale' | 'add' | 'done';
  label: string;
  targetRow: number;
  sourceRow?: number;
  factor?: number;
  pivotCol?: number;
  matrix: MatrixGrid;
  pivots: [number, number][];
}

export interface RowReductionResult {
  steps: RowOpStep[];
  rank: number;
  nullity: number;
  det: number | null;
  invertible: boolean;
  consistency: 'none' | 'unique' | 'infinite' | 'inconsistent';
  solution: number[] | null;
  inverseMatrix: MatrixGrid | null;
  leftCols: number;
}

function parseMatrixGrid(raw: unknown, fallback: MatrixGrid): MatrixGrid {
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > 6) return fallback;
  const cols = Array.isArray(raw[0]) ? raw[0].length : 0;
  if (cols === 0 || cols > 6) return fallback;
  const out: MatrixGrid = [];
  for (let r = 0; r < raw.length; r++) {
    const rowRaw = raw[r];
    if (!Array.isArray(rowRaw) || rowRaw.length !== cols) return fallback;
    const row: number[] = [];
    for (let c = 0; c < cols; c++) {
      row.push(clampNum(rowRaw[c], -50, 50, 0));
    }
    out.push(row);
  }
  return out;
}

export function validateMatrixConfig(raw: unknown): MatrixConfig {
  const obj = asObj(raw);
  const matrix = parseMatrixGrid(obj.matrix, [
    [2, 1],
    [0, 1.5]
  ]);
  const rows = matrix.length;
  const cols = matrix[0].length;
  const matrixB = obj.matrixB ? parseMatrixGrid(obj.matrixB, matrix.map(r => [...r])) : undefined;

  let rhs: number[] | undefined;
  if (Array.isArray(obj.rhs) && obj.rhs.length === rows) {
    rhs = obj.rhs.map(v => clampNum(v, -100, 100, 0));
  }

  const vRaw = Array.isArray(obj.vector) ? obj.vector : [1.5, 1];
  const vector: [number, number] = [clampNum(vRaw[0], -4, 4, 1.5), clampNum(vRaw[1], -4, 4, 1)];
  const defaultView: MatrixViewTab = rows <= 3 && cols <= 3 ? 'visual' : 'rref';
  const view: MatrixViewTab =
    obj.view === 'visual' || obj.view === 'rref' || obj.view === 'ops' || obj.view === 'inverse'
      ? obj.view
      : defaultView;

  return {
    matrix,
    matrixB,
    rhs,
    vector,
    showEigenvectors: obj.showEigenvectors !== false,
    showUnitCircle: obj.showUnitCircle === true,
    view
  };
}

export function analyzeMatrix2x2(
  m: readonly [readonly [number, number], readonly [number, number]],
  v: readonly [number, number]
): MatrixAnalysis {
  const [[a, b], [c, d]] = m;
  const det = a * d - b * c;
  const trace = a + d;
  const discriminant = trace * trace - 4 * det;
  const transformedVector: [number, number] = [a * v[0] + b * v[1], c * v[0] + d * v[1]];

  let realEigenvalues: [number, number] | null = null;
  const eigenvectors: [number, number][] = [];

  if (discriminant >= -1e-9) {
    const sq = Math.sqrt(Math.max(0, discriminant));
    const l1 = (trace + sq) / 2;
    const l2 = (trace - sq) / 2;
    realEigenvalues = [l1, l2];

    const addVec = (lam: number) => {
      let vx = b;
      let vy = lam - a;
      if (Math.hypot(vx, vy) < 1e-6) {
        vx = lam - d;
        vy = c;
      }
      if (Math.hypot(vx, vy) < 1e-6) {
        if (eigenvectors.length === 0) {
          eigenvectors.push([1, 0], [0, 1]);
        }
        return;
      }
      const len = Math.hypot(vx, vy);
      eigenvectors.push([vx / len, vy / len]);
    };
    addVec(l1);
    if (Math.abs(l1 - l2) > 1e-5) addVec(l2);
  }

  return { det, trace, discriminant, realEigenvalues, eigenvectors, transformedVector };
}

function cloneMat(m: MatrixGrid): MatrixGrid {
  return m.map(r => r.map(v => (Math.abs(v) < 1e-10 ? 0 : v)));
}

export function generateRowReductionSteps(
  inputA: MatrixGrid,
  rhs?: readonly number[],
  mode: 'rref' | 'inverse' = 'rref'
): RowReductionResult {
  const rows = inputA.length;
  const cols = inputA[0].length;
  const isSquare = rows === cols;
  const withRhs = mode === 'rref' && Array.isArray(rhs) && rhs.length === rows;
  const withInv = mode === 'inverse' && isSquare;

  const mat: MatrixGrid = inputA.map((row, r) => {
    const base = [...row];
    if (withRhs && rhs) base.push(rhs[r]);
    else if (withInv) {
      for (let c = 0; c < rows; c++) base.push(r === c ? 1 : 0);
    }
    return base;
  });

  const totalCols = mat[0].length;
  const pivots: [number, number][] = [];
  const steps: RowOpStep[] = [
    {
      step: 0,
      op: 'init',
      label: withInv ? 'Start augmented matrix [A | I]' : withRhs ? 'Start augmented system [A | b]' : 'Start matrix A',
      targetRow: -1,
      matrix: cloneMat(mat),
      pivots: []
    }
  ];

  let detAccum = isSquare ? 1 : NaN;
  let pivotRow = 0;

  for (let col = 0; col < cols && pivotRow < rows; col++) {
    let bestRow = pivotRow;
    let bestVal = Math.abs(mat[pivotRow][col]);
    for (let r = pivotRow + 1; r < rows; r++) {
      const v = Math.abs(mat[r][col]);
      if (v > bestVal) {
        bestVal = v;
        bestRow = r;
      }
    }
    if (bestVal < 1e-8) continue;

    if (bestRow !== pivotRow) {
      const tmp = mat[pivotRow];
      mat[pivotRow] = mat[bestRow];
      mat[bestRow] = tmp;
      if (isSquare) detAccum *= -1;
      steps.push({
        step: steps.length,
        op: 'swap',
        label: `R${pivotRow + 1} ↔ R${bestRow + 1}`,
        targetRow: pivotRow,
        sourceRow: bestRow,
        pivotCol: col,
        matrix: cloneMat(mat),
        pivots: [...pivots]
      });
    }

    const scaleDiv = mat[pivotRow][col];
    if (isSquare) detAccum *= scaleDiv;
    if (Math.abs(scaleDiv - 1) > 1e-8) {
      for (let c = 0; c < totalCols; c++) {
        mat[pivotRow][c] /= scaleDiv;
      }
      steps.push({
        step: steps.length,
        op: 'scale',
        label: `R${pivotRow + 1} ← (${fmt(1 / scaleDiv, 3)})·R${pivotRow + 1}`,
        targetRow: pivotRow,
        factor: 1 / scaleDiv,
        pivotCol: col,
        matrix: cloneMat(mat),
        pivots: [...pivots, [pivotRow, col]]
      });
    }

    pivots.push([pivotRow, col]);

    // Eliminate column below AND above for RREF
    for (let r = 0; r < rows; r++) {
      if (r === pivotRow) continue;
      const factor = mat[r][col];
      if (Math.abs(factor) < 1e-8) continue;
      for (let c = 0; c < totalCols; c++) {
        mat[r][c] -= factor * mat[pivotRow][c];
      }
      const signStr = factor > 0 ? `− ${fmt(factor, 3)}` : `+ ${fmt(-factor, 3)}`;
      steps.push({
        step: steps.length,
        op: 'add',
        label: `R${r + 1} ← R${r + 1} ${signStr}·R${pivotRow + 1}`,
        targetRow: r,
        sourceRow: pivotRow,
        factor: -factor,
        pivotCol: col,
        matrix: cloneMat(mat),
        pivots: [...pivots]
      });
    }

    pivotRow++;
  }

  const rank = pivots.length;
  const nullity = cols - rank;
  const det = isSquare ? (rank < rows ? 0 : detAccum) : null;
  const invertible = isSquare && rank === rows;

  let consistency: 'none' | 'unique' | 'infinite' | 'inconsistent' = 'none';
  let solution: number[] | null = null;

  if (withRhs) {
    let inconsistent = false;
    for (let r = 0; r < rows; r++) {
      const allZero = mat[r].slice(0, cols).every(v => Math.abs(v) < 1e-6);
      if (allZero && Math.abs(mat[r][cols]) > 1e-6) {
        inconsistent = true;
        break;
      }
    }
    if (inconsistent) consistency = 'inconsistent';
    else if (rank === cols) {
      consistency = 'unique';
      solution = new Array<number>(cols).fill(0);
      for (const [pr, pc] of pivots) {
        solution[pc] = mat[pr][cols];
      }
    } else {
      consistency = 'infinite';
    }
  }

  const inverseMatrix = withInv && invertible ? mat.map(r => r.slice(cols)) : null;

  steps.push({
    step: steps.length,
    op: 'done',
    label: `RREF complete · Rank = ${rank}, Nullity = ${nullity}`,
    targetRow: -1,
    matrix: cloneMat(mat),
    pivots: [...pivots]
  });

  return {
    steps,
    rank,
    nullity,
    det,
    invertible,
    consistency,
    solution,
    inverseMatrix,
    leftCols: cols
  };
}

function detNxN(m: MatrixGrid): number {
  const n = m.length;
  if (n === 0 || m[0].length !== n) return NaN;
  const res = generateRowReductionSteps(m, undefined, 'rref');
  return res.det ?? NaN;
}

// ---------------------------------------------------------------------------
// Subviews: 2x2 Smooth Canvas, 3x3 Cube, Elementary Row Ops Lab, Matrix Ops Lab
// ---------------------------------------------------------------------------

function Matrix2x2Visual({
  matrix,
  vector,
  showEigenInit,
  showCircleInit
}: {
  matrix: [[number, number], [number, number]];
  vector: [number, number];
  showEigenInit: boolean;
  showCircleInit: boolean;
}) {
  const [targetMat, setTargetMat] = useState<[[number, number], [number, number]]>(matrix);
  const [animMat, setAnimMat] = useState<[[number, number], [number, number]]>(matrix);
  const [vec, setVec] = useState<[number, number]>(vector);
  const [showEigen, setShowEigen] = useState(showEigenInit);
  const [showCircle, setShowCircle] = useState(showCircleInit);
  const [dragTarget, setDragTarget] = useState<'i' | 'j' | 'v' | null>(null);
  const animMatRef = useRef(animMat);
  animMatRef.current = animMat;
  const svgRef = useRef<SVGSVGElement>(null);
  const rafRef = useRef<number | null>(null);

  const animateToMatrix = (nextMat: [[number, number], [number, number]]) => {
    setTargetMat(nextMat);
    if (typeof window === 'undefined' || typeof window.requestAnimationFrame !== 'function') {
      setAnimMat(nextMat);
      return;
    }
    const reduced = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setAnimMat(nextMat);
      return;
    }
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    const startMat = animMatRef.current;
    const t0 = performance.now();
    const dur = 380;
    const step = (now: number) => {
      const u = Math.min(1, (now - t0) / dur);
      const ease = 1 - Math.pow(1 - u, 3);
      const cur: [[number, number], [number, number]] = [
        [startMat[0][0] + (nextMat[0][0] - startMat[0][0]) * ease, startMat[0][1] + (nextMat[0][1] - startMat[0][1]) * ease],
        [startMat[1][0] + (nextMat[1][0] - startMat[1][0]) * ease, startMat[1][1] + (nextMat[1][1] - startMat[1][1]) * ease]
      ];
      setAnimMat(cur);
      if (u < 1) rafRef.current = requestAnimationFrame(step);
      else rafRef.current = null;
    };
    rafRef.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const targetAnalysis = useMemo(() => analyzeMatrix2x2(targetMat, vec), [targetMat, vec]);
  const animAnalysis = useMemo(() => analyzeMatrix2x2(animMat, vec), [animMat, vec]);

  const W = 540;
  const H = 280;
  const cx = W / 2;
  const cy = H / 2;
  const unit = 32;
  const mapPt = (x: number, y: number): [number, number] => [
    cx + (animMat[0][0] * x + animMat[0][1] * y) * unit,
    cy - (animMat[1][0] * x + animMat[1][1] * y) * unit
  ];
  const basePt = (x: number, y: number): [number, number] => [cx + x * unit, cy - y * unit];

  const onSvgMove = (e: PointerEvent<SVGSVGElement>) => {
    if (!dragTarget || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const sx = ((e.clientX - rect.left) / rect.width) * W;
    const sy = ((e.clientY - rect.top) / rect.height) * H;
    const wx = clampNum((sx - cx) / unit, -4, 4, 0);
    const wy = clampNum((cy - sy) / unit, -4, 4, 0);
    if (dragTarget === 'v') {
      setVec([Number(wx.toFixed(2)), Number(wy.toFixed(2))]);
      return;
    }
    const next: [[number, number], [number, number]] =
      dragTarget === 'i'
        ? [
            [Number(wx.toFixed(2)), animMat[0][1]],
            [Number(wy.toFixed(2)), animMat[1][1]]
          ]
        : [
            [animMat[0][0], Number(wx.toFixed(2))],
            [animMat[1][0], Number(wy.toFixed(2))]
          ];
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    setTargetMat(next);
    setAnimMat(next);
  };

  const p0 = mapPt(0, 0);
  const pI = mapPt(1, 0);
  const pIJ = mapPt(1, 1);
  const pJ = mapPt(0, 1);
  const bv = basePt(vec[0], vec[1]);
  const tv = mapPt(vec[0], vec[1]);

  return (
    <div className="mora-pg-stack">
      <svg
        ref={svgRef}
        className="mora-pg-svg"
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="Smooth interactive 2D linear transformation"
        style={{ touchAction: 'none' }}
        onPointerMove={onSvgMove}
        onPointerUp={() => setDragTarget(null)}
        onPointerLeave={() => setDragTarget(null)}
      >
        <rect x="0" y="0" width={W} height={H} rx="14" fill="#FFFFFF" />
        {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map(k => (
          <g key={`bg-${k}`}>
            <line x1={cx + k * unit} y1="12" x2={cx + k * unit} y2={H - 12} stroke="#F1F5F9" strokeWidth="1" />
            <line x1="16" y1={cy - k * unit} x2={W - 16} y2={cy - k * unit} stroke="#F1F5F9" strokeWidth="1" />
          </g>
        ))}

        {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map(k => {
          const a = mapPt(k, -5);
          const b = mapPt(k, 5);
          const c = mapPt(-5, k);
          const d = mapPt(5, k);
          return (
            <g key={`tg-${k}`}>
              <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={k === 0 ? '#94A3B8' : '#DBEAFE'} strokeWidth={k === 0 ? 1.5 : 1} />
              <line x1={c[0]} y1={c[1]} x2={d[0]} y2={d[1]} stroke={k === 0 ? '#94A3B8' : '#DBEAFE'} strokeWidth={k === 0 ? 1.5 : 1} />
            </g>
          );
        })}

        <polygon
          points={`${p0[0]},${p0[1]} ${pI[0]},${pI[1]} ${pIJ[0]},${pIJ[1]} ${pJ[0]},${pJ[1]}`}
          fill={animAnalysis.det > 1e-4 ? 'rgba(34, 197, 94, 0.2)' : animAnalysis.det < -1e-4 ? 'rgba(245, 158, 11, 0.22)' : 'rgba(220, 38, 38, 0.2)'}
          stroke={animAnalysis.det >= 0 ? '#16A34A' : '#D97706'}
          strokeWidth="1.5"
        />

        {showCircle && (
          <path
            d={Array.from({ length: 49 }, (_, i) => {
              const ang = (i / 48) * Math.PI * 2;
              const [ux, uy] = mapPt(Math.cos(ang), Math.sin(ang));
              return `${i === 0 ? 'M' : 'L'} ${ux.toFixed(1)},${uy.toFixed(1)}`;
            }).join(' ')}
            fill="none"
            stroke="#7C3AED"
            strokeWidth="1.8"
            strokeDasharray="4 3"
          />
        )}

        {showEigen &&
          targetAnalysis.eigenvectors.map((ev, idx) => {
            const e1 = basePt(-ev[0] * 4.5, -ev[1] * 4.5);
            const e2 = basePt(ev[0] * 4.5, ev[1] * 4.5);
            return <line key={`ev-${idx}`} x1={e1[0]} y1={e1[1]} x2={e2[0]} y2={e2[1]} stroke="#EC4899" strokeWidth="1.5" strokeDasharray="5 4" />;
          })}

        <line x1={p0[0]} y1={p0[1]} x2={pI[0]} y2={pI[1]} stroke="#16A34A" strokeWidth="2.8" />
        <circle
          cx={pI[0]}
          cy={pI[1]}
          r="6.5"
          fill="#16A34A"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          style={{ cursor: 'grab' }}
          onPointerDown={e => {
            e.currentTarget.setPointerCapture?.(e.pointerId);
            setDragTarget('i');
          }}
        />
        <line x1={p0[0]} y1={p0[1]} x2={pJ[0]} y2={pJ[1]} stroke="#EA580C" strokeWidth="2.8" />
        <circle
          cx={pJ[0]}
          cy={pJ[1]}
          r="6.5"
          fill="#EA580C"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          style={{ cursor: 'grab' }}
          onPointerDown={e => {
            e.currentTarget.setPointerCapture?.(e.pointerId);
            setDragTarget('j');
          }}
        />

        <line x1={cx} y1={cy} x2={bv[0]} y2={bv[1]} stroke="#64748B" strokeWidth="1.8" strokeDasharray="3 3" />
        <circle
          cx={bv[0]}
          cy={bv[1]}
          r="5.5"
          fill="#64748B"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          style={{ cursor: 'grab' }}
          onPointerDown={e => {
            e.currentTarget.setPointerCapture?.(e.pointerId);
            setDragTarget('v');
          }}
        />
        <line x1={cx} y1={cy} x2={tv[0]} y2={tv[1]} stroke="#2563EB" strokeWidth="2.8" />
        <circle cx={tv[0]} cy={tv[1]} r="5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="1.5" />
      </svg>

      <div className="mora-pg-controls">
        <div className="mora-pg-row">
          <button type="button" className="mora-pg-pill" onClick={() => animateToMatrix([[1, 0], [0, 1]])}>Identity</button>
          <button type="button" className="mora-pg-pill" onClick={() => animateToMatrix([[1, 1], [0, 1]])}>Shear</button>
          <button type="button" className="mora-pg-pill" onClick={() => animateToMatrix([[0.71, -0.71], [0.71, 0.71]])}>Rotate 45°</button>
          <button type="button" className="mora-pg-pill" onClick={() => animateToMatrix([[1, 0], [0, -1]])}>Reflect X</button>
          <button type="button" className="mora-pg-pill" onClick={() => animateToMatrix([[2, 1], [2, 1]])}>Singular</button>
          <button type="button" className="mora-pg-reset" onClick={() => animateToMatrix(matrix)}>Reset</button>
        </div>
        <div className="mora-pg-row">
          <PlaygroundToggle label="Eigenvectors" pressed={showEigen} onChange={setShowEigen} />
          <PlaygroundToggle label="Unit ellipse" pressed={showCircle} onChange={setShowCircle} />
        </div>
      </div>

      <PlaygroundStatRow
        items={[
          { label: 'det(A)', value: fmt(targetAnalysis.det), tone: targetAnalysis.det === 0 ? 'danger' : targetAnalysis.det > 0 ? 'ok' : 'warn' },
          { label: 'tr(A)', value: fmt(targetAnalysis.trace), tone: 'neutral' },
          { label: 'A·v', value: `(${fmt(targetAnalysis.transformedVector[0])}, ${fmt(targetAnalysis.transformedVector[1])})`, tone: 'accent' },
          {
            label: 'Eigenvalues λ',
            value: targetAnalysis.realEigenvalues
              ? `${fmt(targetAnalysis.realEigenvalues[0])}, ${fmt(targetAnalysis.realEigenvalues[1])}`
              : `${fmt(targetAnalysis.trace / 2)} ± ${fmt(Math.sqrt(-targetAnalysis.discriminant) / 2)}i`,
            tone: 'neutral'
          }
        ]}
      />
    </div>
  );
}

function Matrix3x3CubeVisual({ matrix }: { matrix: MatrixGrid }) {
  const [morph, setMorph] = useState(1);
  const [yaw, setYaw] = useState(0.55);
  const [pitch, setPitch] = useState(0.38);
  const draggingRef = useRef<{ x: number; y: number } | null>(null);

  const cur = useMemo<MatrixGrid>(() => {
    const id = [
      [1, 0, 0],
      [0, 1, 0],
      [0, 0, 1]
    ];
    return matrix.map((r, i) => r.map((v, j) => id[i][j] + morph * (v - id[i][j])));
  }, [matrix, morph]);

  const W = 540;
  const H = 260;
  const cx = W / 2;
  const cy = H / 2 + 12;
  const scale = 42;
  const cosY = Math.cos(yaw);
  const sinY = Math.sin(yaw);
  const cosP = Math.cos(pitch);
  const sinP = Math.sin(pitch);

  const proj = (x: number, y: number, z: number): [number, number] => {
    const tx = cur[0][0] * x + cur[0][1] * y + cur[0][2] * z;
    const ty = cur[1][0] * x + cur[1][1] * y + cur[1][2] * z;
    const tz = cur[2][0] * x + cur[2][1] * y + cur[2][2] * z;
    const rx = tx * cosY - tz * sinY;
    const rz = tx * sinY + tz * cosY;
    const ry = ty * cosP - rz * sinP;
    return [cx + rx * scale, cy - ry * scale];
  };

  const verts: [number, number, number][] = [
    [0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0],
    [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]
  ];
  const edges: [number, number][] = [
    [0, 1], [1, 2], [2, 3], [3, 0],
    [4, 5], [5, 6], [6, 7], [7, 4],
    [0, 4], [1, 5], [2, 6], [3, 7]
  ];
  const det3 = useMemo(() => detNxN(matrix), [matrix]);
  const o = proj(0, 0, 0);
  const e1 = proj(1, 0, 0);
  const e2 = proj(0, 1, 0);
  const e3 = proj(0, 0, 1);

  return (
    <div className="mora-pg-stack">
      <svg
        className="mora-pg-svg"
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="3D unit cube linear transformation"
        style={{ cursor: 'grab', touchAction: 'none' }}
        onPointerDown={e => {
          e.currentTarget.setPointerCapture?.(e.pointerId);
          draggingRef.current = { x: e.clientX, y: e.clientY };
        }}
        onPointerMove={e => {
          if (!draggingRef.current) return;
          const dx = e.clientX - draggingRef.current.x;
          const dy = e.clientY - draggingRef.current.y;
          draggingRef.current = { x: e.clientX, y: e.clientY };
          setYaw(y => y + dx * 0.01);
          setPitch(p => clampNum(p + dy * 0.01, -1.2, 1.2, p));
        }}
        onPointerUp={() => { draggingRef.current = null; }}
      >
        <rect x="0" y="0" width={W} height={H} rx="14" fill="#FFFFFF" />
        {edges.map(([a, b], idx) => {
          const pA = proj(...verts[a]);
          const pB = proj(...verts[b]);
          return <line key={`ce-${idx}`} x1={pA[0]} y1={pA[1]} x2={pB[0]} y2={pB[1]} stroke="#94A3B8" strokeWidth="1.6" />;
        })}
        <line x1={o[0]} y1={o[1]} x2={e1[0]} y2={e1[1]} stroke="#16A34A" strokeWidth="3" />
        <line x1={o[0]} y1={o[1]} x2={e2[0]} y2={e2[1]} stroke="#EA580C" strokeWidth="3" />
        <line x1={o[0]} y1={o[1]} x2={e3[0]} y2={e3[1]} stroke="#2563EB" strokeWidth="3" />
      </svg>
      <PlaygroundSlider label="Morph I₃ → A₃" min={0} max={1} step={0.02} value={morph} formatValue={v => `${Math.round(v * 100)}%`} onChange={setMorph} />
      <PlaygroundStatRow
        items={[
          { label: 'det(A₃)', value: fmt(det3, 3), tone: Math.abs(det3) < 1e-6 ? 'danger' : 'ok' },
          { label: 'Volume scale', value: `${fmt(Math.abs(det3), 3)}×`, tone: 'accent' }
        ]}
      />
    </div>
  );
}

function MatrixGridHtml({
  matrix,
  sepAt,
  stepData,
  hlRow,
  hlCol
}: {
  matrix: MatrixGrid;
  sepAt?: number;
  stepData?: RowOpStep;
  hlRow?: number;
  hlCol?: number;
}) {
  const pivotSet = new Set((stepData?.pivots || []).map(([r, c]) => `${r}:${c}`));
  return (
    <div className="mora-mat-wrap">
      <div className="mora-mat-bracket" role="table" aria-label="Matrix">
        {matrix.map((row, rIdx) => {
          let rowAnimClass = '';
          if (stepData && stepData.op === 'swap') {
            if (rIdx === stepData.targetRow) rowAnimClass = ' mora-row-swap-up';
            else if (rIdx === stepData.sourceRow) rowAnimClass = ' mora-row-swap-down';
          } else if (stepData && rIdx === stepData.targetRow) {
            if (stepData.op === 'scale') rowAnimClass = ' mora-row-scale';
            else if (stepData.op === 'add') rowAnimClass = ' mora-row-add';
          }
          const isSrc = stepData?.sourceRow === rIdx && stepData.op === 'add';
          const isHlRow = hlRow === rIdx;
          return (
            <div
              key={`${stepData?.step ?? 's'}-r-${rIdx}`}
              className={`mora-mat-row${rowAnimClass}${isSrc ? ' mora-row-source' : ''}${isHlRow ? ' mora-mat-hl-row' : ''}`}
              role="row"
            >
              {row.map((val, cIdx) => (
                <span
                  key={`c-${cIdx}`}
                  role="cell"
                  className={`mora-mat-cell${pivotSet.has(`${rIdx}:${cIdx}`) ? ' mora-mat-pivot' : ''}${sepAt !== undefined && cIdx === sepAt ? ' mora-mat-sep' : ''}${hlCol === cIdx ? ' mora-mat-hl-col' : ''}`}
                >
                  {fmt(val, 2)}
                </span>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function MatrixRowOpsLab({
  matrix,
  rhs,
  mode
}: {
  matrix: MatrixGrid;
  rhs?: readonly number[];
  mode: 'rref' | 'inverse';
}) {
  const reduction = useMemo(() => generateRowReductionSteps(matrix, rhs, mode), [matrix, rhs, mode]);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const safeIdx = Math.min(stepIdx, reduction.steps.length - 1);
  const curStep = reduction.steps[safeIdx] || reduction.steps[0];
  const sepAt = mode === 'inverse' || (Array.isArray(rhs) && rhs.length === matrix.length) ? reduction.leftCols : undefined;

  useEffect(() => {
    setStepIdx(0);
    setPlaying(false);
  }, [matrix, mode]);

  useEffect(() => {
    if (!playing) return;
    if (safeIdx >= reduction.steps.length - 1) {
      setPlaying(false);
      return;
    }
    const id = setTimeout(() => setStepIdx(i => Math.min(reduction.steps.length - 1, i + 1)), 950);
    return () => clearTimeout(id);
  }, [playing, safeIdx, reduction.steps.length]);

  return (
    <div className="mora-pg-stack">
      <div className="mora-pg-alert" role="status" data-tone={curStep.op === 'done' ? 'ok' : 'accent'}>
        <strong>Step {safeIdx + 1} / {reduction.steps.length}:</strong> {curStep.label}
      </div>

      <MatrixGridHtml matrix={curStep.matrix} sepAt={sepAt} stepData={curStep} />

      <div className="mora-pg-controls">
        <div className="mora-pg-row">
          <button
            type="button"
            className="mora-pg-pill"
            aria-pressed={playing}
            onClick={() => {
              if (safeIdx >= reduction.steps.length - 1) setStepIdx(0);
              setPlaying(p => !p);
            }}
          >
            {playing ? 'Pause' : 'Play steps'}
          </button>
          <button type="button" className="mora-pg-pill" disabled={safeIdx <= 0} onClick={() => { setPlaying(false); setStepIdx(i => Math.max(0, i - 1)); }}>
            ← Prev
          </button>
          <button type="button" className="mora-pg-pill" disabled={safeIdx >= reduction.steps.length - 1} onClick={() => { setPlaying(false); setStepIdx(i => Math.min(reduction.steps.length - 1, i + 1)); }}>
            Next →
          </button>
          <button type="button" className="mora-pg-reset" onClick={() => { setPlaying(false); setStepIdx(0); }}>
            Reset
          </button>
        </div>
      </div>

      <PlaygroundStatRow
        items={[
          { label: 'Rank(A)', value: String(reduction.rank), tone: 'accent' },
          { label: 'Nullity', value: String(reduction.nullity), tone: 'neutral' },
          ...(reduction.det !== null
            ? [{ label: 'det(A)', value: fmt(reduction.det, 3), tone: Math.abs(reduction.det) < 1e-6 ? ('danger' as const) : ('ok' as const) }]
            : []),
          ...(mode === 'inverse'
            ? [{ label: 'Invertible', value: reduction.invertible ? 'Yes (A⁻¹ ready)' : 'Singular (no A⁻¹)', tone: reduction.invertible ? ('ok' as const) : ('danger' as const) }]
            : reduction.consistency !== 'none'
              ? [{ label: 'System [A | b]', value: reduction.consistency === 'unique' ? 'Unique solution' : reduction.consistency === 'infinite' ? 'Infinite solutions' : 'Inconsistent', tone: reduction.consistency === 'inconsistent' ? ('danger' as const) : ('ok' as const) }]
              : [])
        ]}
      />
    </div>
  );
}

function MatrixOpsLab({ matrix, matrixB }: { matrix: MatrixGrid; matrixB?: MatrixGrid }) {
  const [op, setOp] = useState<MatrixBinOp>('mul');
  const [scalarK, setScalarK] = useState(2);
  const [activeCell, setActiveCell] = useState<[number, number] | null>([0, 0]);

  const rowsA = matrix.length;
  const colsA = matrix[0].length;
  const defaultB = useMemo<MatrixGrid>(() => {
    if (op === 'mul') {
      if (matrixB && matrixB.length === colsA) return matrixB;
      return Array.from({ length: colsA }, (_, r) => Array.from({ length: colsA }, (__, c) => (r === c ? 1 : r < c ? 1 : 0)));
    }
    if (matrixB && matrixB.length === rowsA && matrixB[0].length === colsA) return matrixB;
    return Array.from({ length: rowsA }, (_, r) => Array.from({ length: colsA }, (__, c) => (r === c ? 1 : 0)));
  }, [op, matrixB, rowsA, colsA]);

  const result = useMemo<MatrixGrid>(() => {
    if (op === 'transpose') {
      return Array.from({ length: colsA }, (_, c) => Array.from({ length: rowsA }, (__, r) => matrix[r][c]));
    }
    if (op === 'scale') {
      return matrix.map(r => r.map(v => v * scalarK));
    }
    if (op === 'add') {
      return matrix.map((r, i) => r.map((v, j) => v + defaultB[i][j]));
    }
    if (op === 'sub') {
      return matrix.map((r, i) => r.map((v, j) => v - defaultB[i][j]));
    }
    const colsB = defaultB[0].length;
    return Array.from({ length: rowsA }, (_, i) =>
      Array.from({ length: colsB }, (__, j) => {
        let sum = 0;
        for (let k = 0; k < colsA; k++) sum += matrix[i][k] * defaultB[k][j];
        return sum;
      })
    );
  }, [op, matrix, defaultB, scalarK, rowsA, colsA]);

  const cellFormula = useMemo(() => {
    if (!activeCell) return '';
    const [ri, cj] = activeCell;
    if (!result[ri] || result[ri][cj] === undefined) return '';
    if (op === 'mul') {
      const terms = Array.from({ length: colsA }, (_, k) => `${fmt(matrix[ri][k])}·${fmt(defaultB[k][cj])}`);
      return `c[${ri + 1},${cj + 1}] = ${terms.join(' + ')} = ${fmt(result[ri][cj], 3)}`;
    }
    if (op === 'add' || op === 'sub') {
      return `c[${ri + 1},${cj + 1}] = ${fmt(matrix[ri][cj])} ${op === 'add' ? '+' : '−'} ${fmt(defaultB[ri][cj])} = ${fmt(result[ri][cj], 3)}`;
    }
    if (op === 'transpose') return `(Aᵀ)[${ri + 1},${cj + 1}] = A[${cj + 1},${ri + 1}] = ${fmt(result[ri][cj], 3)}`;
    return `(${fmt(scalarK)}A)[${ri + 1},${cj + 1}] = ${fmt(result[ri][cj], 3)}`;
  }, [activeCell, result, op, colsA, matrix, defaultB, scalarK]);

  return (
    <div className="mora-pg-stack">
      <PlaygroundPills
        label="Matrix operation"
        value={op}
        onChange={next => {
          setOp(next);
          setActiveCell([0, 0]);
        }}
        options={[
          { value: 'mul', label: 'A × B' },
          { value: 'add', label: 'A + B' },
          { value: 'sub', label: 'A − B' },
          { value: 'transpose', label: 'Aᵀ' },
          { value: 'scale', label: 'k·A' }
        ]}
      />
      {op === 'scale' && (
        <PlaygroundSlider label="Scalar k" min={-4} max={4} step={0.5} value={scalarK} formatValue={v => fmt(v, 1)} onChange={setScalarK} />
      )}
      <div className="mora-pg-ops-grid">
        <div>
          <span className="mora-pg-sublabel">Matrix A ({rowsA}×{colsA})</span>
          <MatrixGridHtml matrix={matrix} hlRow={op === 'transpose' ? activeCell?.[1] : activeCell?.[0]} hlCol={op === 'transpose' ? activeCell?.[0] : undefined} />
        </div>
        {(op === 'mul' || op === 'add' || op === 'sub') && (
          <div>
            <span className="mora-pg-sublabel">Matrix B ({defaultB.length}×{defaultB[0].length})</span>
            <MatrixGridHtml matrix={defaultB} hlRow={op === 'mul' ? undefined : activeCell?.[0]} hlCol={activeCell?.[1]} />
          </div>
        )}
        <div>
          <span className="mora-pg-sublabel">Result (click any cell)</span>
          <div className="mora-mat-wrap">
            <div className="mora-mat-bracket" role="table" aria-label="Result matrix">
              {result.map((row, ri) => (
                <div key={`res-${ri}`} className="mora-mat-row" role="row">
                  {row.map((val, cj) => (
                    <button
                      key={`rc-${cj}`}
                      type="button"
                      className={`mora-mat-cell mora-mat-btn${activeCell?.[0] === ri && activeCell?.[1] === cj ? ' mora-mat-pivot' : ''}`}
                      onClick={() => setActiveCell([ri, cj])}
                    >
                      {fmt(val, 2)}
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {cellFormula && (
        <div className="mora-pg-alert" role="status" data-tone="accent">
          {cellFormula}
        </div>
      )}
    </div>
  );
}

export function MatrixPlaneView(props: MatrixConfig & { reveal?: PlaygroundReveal }) {
  const reveal: PlaygroundReveal = props.reveal === 'setup-only' ? 'setup-only' : 'explore';
  const rows = props.matrix.length;
  const cols = props.matrix[0].length;
  const is2x2 = rows === 2 && cols === 2;
  const is3x3 = rows === 3 && cols === 3;
  const hasVisual = is2x2 || is3x3;
  const isSquare = rows === cols;

  const initialTab: MatrixViewTab =
    props.view === 'visual' && !hasVisual ? 'rref' : props.view === 'inverse' && !isSquare ? 'rref' : props.view || (hasVisual ? 'visual' : 'rref');
  const [tab, setTab] = useState<MatrixViewTab>(initialTab);

  if (reveal === 'setup-only') {
    return (
      <div className="mora-pg-stack">
        <MatrixGridHtml matrix={props.matrix} sepAt={props.rhs ? cols : undefined} />
        <p className="mora-pg-note">
          Input {rows}×{cols} matrix{props.rhs ? ' with RHS vector' : ''} — inspect dimensions and entries before computing.
        </p>
      </div>
    );
  }

  const tabs: { value: MatrixViewTab; label: string }[] = [
    ...(hasVisual ? [{ value: 'visual' as const, label: is2x2 ? '2D Smooth Grid' : '3D Cube' }] : []),
    { value: 'rref', label: 'Row Ops & Rank' },
    { value: 'ops', label: 'A×B / A+B / Aᵀ' },
    ...(isSquare ? [{ value: 'inverse' as const, label: 'Inverse [A|I]' }] : [])
  ];

  return (
    <div className="mora-pg-stack">
      <PlaygroundPills label="Matrix view" value={tab} onChange={setTab} options={tabs} />

      {tab === 'visual' && is2x2 && (
        <Matrix2x2Visual
          matrix={props.matrix as [[number, number], [number, number]]}
          vector={props.vector}
          showEigenInit={props.showEigenvectors}
          showCircleInit={props.showUnitCircle}
        />
      )}
      {tab === 'visual' && is3x3 && <Matrix3x3CubeVisual matrix={props.matrix} />}
      {tab === 'rref' && <MatrixRowOpsLab matrix={props.matrix} rhs={props.rhs} mode="rref" />}
      {tab === 'inverse' && isSquare && <MatrixRowOpsLab matrix={props.matrix} mode="inverse" />}
      {tab === 'ops' && <MatrixOpsLab matrix={props.matrix} matrixB={props.matrixB} />}
    </div>
  );
}

export const MATRIX_PLAYGROUND_DEF: PlaygroundDefinition<MatrixConfig> = {
  kind: 'matrix-plane',
  title: 'Linear Algebra & Row-Ops Matrix Lab',
  domain: 'math',
  summary: 'Smooth 2D/3D transforms plus animated Elementary Row Operations, Rank, Determinant, Inverse, and A×B up to 6×6.',
  defaultReveal: { prompt: 'setup-only', explanation: 'explore' },
  validate: validateMatrixConfig,
  Component: MatrixPlaneView
};
