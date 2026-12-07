import { useMemo, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { PlaygroundPills, PlaygroundSlider, PlaygroundStatRow, PlaygroundToggle } from '../../PlaygroundShell';
import type { PlaygroundDefinition, PlaygroundReveal } from '../../types';
import { asObj, clampNum, degToRad, fmt } from '../shared';

export type LatticeKind = 'SC' | 'BCC' | 'FCC' | 'HCP';
export type PlaneMode = 'miller' | 'points';

export interface CrystalLatticeConfig {
  lattice: LatticeKind;
  miller: [number, number, number];
  planeMode: PlaneMode;
  customPlanePoints: [[number, number, number], [number, number, number], [number, number, number]];
  fullSizeAtoms: boolean;
  yaw: number;
  pitch: number;
}

type Vec3 = [number, number, number];

function clampMiller(raw: unknown, fallback: [number, number, number]): [number, number, number] {
  if (!Array.isArray(raw) || raw.length < 3) return fallback;
  const h = Math.round(clampNum(raw[0], -2, 2, fallback[0]));
  const k = Math.round(clampNum(raw[1], -2, 2, fallback[1]));
  const l = Math.round(clampNum(raw[2], -2, 2, fallback[2]));
  if (h === 0 && k === 0 && l === 0) return fallback;
  return [h, k, l];
}

function clampPoints(
  raw: unknown
): [[number, number, number], [number, number, number], [number, number, number]] {
  const def: [Vec3, Vec3, Vec3] = [
    [0, 0, 0],
    [1, 0, 0.5],
    [0, 1, 0.5]
  ];
  if (!Array.isArray(raw) || raw.length < 3) return def;
  const pts: Vec3[] = [];
  for (let i = 0; i < 3; i++) {
    const p = raw[i];
    if (!Array.isArray(p) || p.length < 3) return def;
    pts.push([
      clampNum(p[0], 0, 1, def[i][0]),
      clampNum(p[1], 0, 1, def[i][1]),
      clampNum(p[2], 0, 1, def[i][2])
    ]);
  }
  return [pts[0], pts[1], pts[2]];
}

export function validateCrystalConfig(raw: unknown): CrystalLatticeConfig {
  const o = asObj(raw);
  const lattice: LatticeKind =
    o.lattice === 'SC' || o.lattice === 'BCC' || o.lattice === 'FCC' || o.lattice === 'HCP'
      ? o.lattice
      : 'FCC';
  const planeMode: PlaneMode = o.planeMode === 'points' ? 'points' : 'miller';
  return {
    lattice,
    miller: clampMiller(o.miller, [1, 1, 1]),
    planeMode,
    customPlanePoints: clampPoints(o.customPlanePoints),
    fullSizeAtoms: Boolean(o.fullSizeAtoms),
    yaw: clampNum(o.yaw, -180, 180, 32),
    pitch: clampNum(o.pitch, -80, 80, 22)
  };
}

function sub3(a: Vec3, b: Vec3): Vec3 {
  return [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
}
function dot3(a: Vec3, b: Vec3): number {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}
function cross3(a: Vec3, b: Vec3): Vec3 {
  return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
}
function len3(a: Vec3): number {
  return Math.hypot(a[0], a[1], a[2]);
}
function norm3(a: Vec3): Vec3 {
  const L = len3(a);
  return L > 1e-9 ? [a[0] / L, a[1] / L, a[2] / L] : [0, 0, 1];
}

function getUnitCellGeometry(lattice: LatticeKind): {
  atoms: { pos: Vec3; kind: 'corner' | 'body' | 'face' | 'mid' }[];
  edges: [Vec3, Vec3][];
  rOverA: number;
  atomsPerCell: number;
  coordinationNumber: number;
  apf: number;
  aRelation: string;
} {
  if (lattice === 'HCP') {
    const cOverA = Math.sqrt(8 / 3); // ~1.633
    const atoms: { pos: Vec3; kind: 'corner' | 'body' | 'face' | 'mid' }[] = [];
    const ring: Vec3[] = [];
    for (let i = 0; i < 6; i++) {
      const ang = (i * Math.PI) / 3;
      ring.push([0.5 + 0.5 * Math.cos(ang), 0.5 + 0.5 * Math.sin(ang), 0]);
    }
    for (const p of ring) {
      atoms.push({ pos: [p[0], p[1], 0], kind: 'corner' });
      atoms.push({ pos: [p[0], p[1], cOverA * 0.5], kind: 'corner' });
    }
    atoms.push({ pos: [0.5, 0.5, 0], kind: 'face' });
    atoms.push({ pos: [0.5, 0.5, cOverA * 0.5], kind: 'face' });
    for (let i = 0; i < 3; i++) {
      const ang = (i * 2 * Math.PI) / 3 + Math.PI / 6;
      const rMid = 0.5 / Math.sqrt(3);
      atoms.push({
        pos: [0.5 + rMid * Math.cos(ang), 0.5 + rMid * Math.sin(ang), cOverA * 0.25],
        kind: 'mid'
      });
    }
    const edges: [Vec3, Vec3][] = [];
    const zTop = cOverA * 0.5;
    for (let i = 0; i < 6; i++) {
      const a = ring[i];
      const b = ring[(i + 1) % 6];
      edges.push([[a[0], a[1], 0], [b[0], b[1], 0]]);
      edges.push([[a[0], a[1], zTop], [b[0], b[1], zTop]]);
      edges.push([[a[0], a[1], 0], [a[0], a[1], zTop]]);
    }
    return {
      atoms,
      edges,
      rOverA: 0.25, // scaled by 0.5 in visual prism (a = 0.5)
      atomsPerCell: 6,
      coordinationNumber: 12,
      apf: (Math.SQRT2 * Math.PI) / 6,
      aRelation: 'a = 2R, c = 1.633a'
    };
  }

  const corners: Vec3[] = [
    [0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0],
    [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]
  ];
  const edges: [Vec3, Vec3][] = [
    [corners[0], corners[1]], [corners[1], corners[2]], [corners[2], corners[3]], [corners[3], corners[0]],
    [corners[4], corners[5]], [corners[5], corners[6]], [corners[6], corners[7]], [corners[7], corners[4]],
    [corners[0], corners[4]], [corners[1], corners[5]], [corners[2], corners[6]], [corners[3], corners[7]]
  ];
  const atoms: { pos: Vec3; kind: 'corner' | 'body' | 'face' | 'mid' }[] = corners.map(pos => ({
    pos,
    kind: 'corner'
  }));
  if (lattice === 'BCC') {
    atoms.push({ pos: [0.5, 0.5, 0.5], kind: 'body' });
    return {
      atoms,
      edges,
      rOverA: Math.sqrt(3) / 4,
      atomsPerCell: 2,
      coordinationNumber: 8,
      apf: (Math.sqrt(3) * Math.PI) / 8,
      aRelation: 'a = 4R / √3'
    };
  }
  if (lattice === 'FCC') {
    const faces: Vec3[] = [
      [0.5, 0.5, 0], [0.5, 0.5, 1],
      [0.5, 0, 0.5], [0.5, 1, 0.5],
      [0, 0.5, 0.5], [1, 0.5, 0.5]
    ];
    for (const pos of faces) atoms.push({ pos, kind: 'face' });
    return {
      atoms,
      edges,
      rOverA: Math.SQRT2 / 4,
      atomsPerCell: 4,
      coordinationNumber: 12,
      apf: (Math.SQRT2 * Math.PI) / 6,
      aRelation: 'a = 4R / √2'
    };
  }
  return {
    atoms,
    edges,
    rOverA: 0.5,
    atomsPerCell: 1,
    coordinationNumber: 6,
    apf: Math.PI / 6,
    aRelation: 'a = 2R'
  };
}

function getPlaneEquation(cfg: CrystalLatticeConfig): { normal: Vec3; d: number; label: string } {
  if (cfg.planeMode === 'points') {
    const [p1, p2, p3] = cfg.customPlanePoints;
    const rawN = cross3(sub3(p2, p1), sub3(p3, p1));
    if (len3(rawN) > 1e-6) {
      const normal = norm3(rawN);
      return { normal, d: dot3(normal, p1), label: '3-Point Plane' };
    }
  }
  const [h, k, l] = cfg.miller;
  // Shift origin for negative Miller indices so plane always intersects [0,1]^3
  const ox = h < 0 ? 1 : 0;
  const oy = k < 0 ? 1 : 0;
  const oz = l < 0 ? 1 : 0;
  const rawN: Vec3 = [h, k, l];
  const L = len3(rawN);
  const normal: Vec3 = [h / L, k / L, l / L];
  const d = (1 + h * ox + k * oy + l * oz) / L;
  const fmtIdx = (n: number) => (n < 0 ? `${Math.abs(n)}̄` : String(n));
  return { normal, d, label: `(${fmtIdx(h)}${fmtIdx(k)}${fmtIdx(l)})` };
}

function sliceCellWithPlane(
  edges: [Vec3, Vec3][],
  normal: Vec3,
  d: number
): { poly3D: Vec3[]; poly2D: [number, number][]; basisU: Vec3; basisV: Vec3; origin: Vec3; area: number } {
  const pts: Vec3[] = [];
  const addUnique = (p: Vec3) => {
    if (!pts.some(q => len3(sub3(p, q)) < 1e-4)) pts.push(p);
  };
  for (const [a, b] of edges) {
    const fa = dot3(normal, a) - d;
    const fb = dot3(normal, b) - d;
    if (Math.abs(fa) < 1e-5) addUnique(a);
    if (Math.abs(fb) < 1e-5) addUnique(b);
    if ((fa < -1e-5 && fb > 1e-5) || (fa > 1e-5 && fb < -1e-5)) {
      const t = fa / (fa - fb);
      addUnique([a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1]), a[2] + t * (b[2] - a[2])]);
    }
  }
  if (pts.length < 3) {
    return { poly3D: [], poly2D: [], basisU: [1, 0, 0], basisV: [0, 1, 0], origin: [0, 0, 0], area: 0 };
  }
  const centroid: Vec3 = [
    pts.reduce((s, p) => s + p[0], 0) / pts.length,
    pts.reduce((s, p) => s + p[1], 0) / pts.length,
    pts.reduce((s, p) => s + p[2], 0) / pts.length
  ];
  const ref: Vec3 = Math.abs(normal[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0];
  const basisU = norm3(cross3(ref, normal));
  const basisV = norm3(cross3(normal, basisU));
  const withAngles = pts.map(p => {
    const rel = sub3(p, centroid);
    const u = dot3(rel, basisU);
    const v = dot3(rel, basisV);
    return { p, u, v, ang: Math.atan2(v, u) };
  });
  withAngles.sort((a, b) => a.ang - b.ang);
  const poly3D = withAngles.map(w => w.p);
  const poly2D: [number, number][] = withAngles.map(w => [w.u, w.v]);
  let area2 = 0;
  for (let i = 0; i < poly2D.length; i++) {
    const [x1, y1] = poly2D[i];
    const [x2, y2] = poly2D[(i + 1) % poly2D.length];
    area2 += x1 * y2 - x2 * y1;
  }
  return { poly3D, poly2D, basisU, basisV, origin: centroid, area: Math.abs(area2) * 0.5 };
}

function atomFractionInPolygon(pt: [number, number], poly: [number, number][]): number {
  const n = poly.length;
  if (n < 3) return 0;
  // Check vertex match
  for (let i = 0; i < n; i++) {
    if (Math.hypot(pt[0] - poly[i][0], pt[1] - poly[i][1]) < 1e-3) {
      const prev = poly[(i - 1 + n) % n];
      const next = poly[(i + 1) % n];
      const v1: [number, number] = [prev[0] - poly[i][0], prev[1] - poly[i][1]];
      const v2: [number, number] = [next[0] - poly[i][0], next[1] - poly[i][1]];
      const cosA = (v1[0] * v2[0] + v1[1] * v2[1]) / (Math.hypot(v1[0], v1[1]) * Math.hypot(v2[0], v2[1]) || 1);
      const angle = Math.acos(Math.max(-1, Math.min(1, cosA)));
      return angle / (2 * Math.PI);
    }
  }
  // Check edge match
  for (let i = 0; i < n; i++) {
    const a = poly[i];
    const b = poly[(i + 1) % n];
    const abx = b[0] - a[0];
    const aby = b[1] - a[1];
    const apx = pt[0] - a[0];
    const apy = pt[1] - a[1];
    const len = Math.hypot(abx, aby) || 1;
    const cross = Math.abs(abx * apy - aby * apx) / len;
    const dot = (abx * apx + aby * apy) / (len * len);
    if (cross < 1e-3 && dot > 1e-3 && dot < 1 - 1e-3) {
      return 0.5;
    }
  }
  // Point-in-convex-polygon check
  let inside = true;
  for (let i = 0; i < n; i++) {
    const a = poly[i];
    const b = poly[(i + 1) % n];
    const cross = (b[0] - a[0]) * (pt[1] - a[1]) - (b[1] - a[1]) * (pt[0] - a[0]);
    if (cross < -1e-4) {
      inside = false;
      break;
    }
  }
  return inside ? 1 : 0;
}

export interface CrystalAnalysis {
  atomsPerCell: number;
  coordinationNumber: number;
  apf: number;
  aRelation: string;
  rOverA: number;
  planeLabel: string;
  planeAreaA2: number;
  planeAtoms: number;
  planarDensityA2: number;
  planarDensityR2: number;
  poly3D: Vec3[];
  poly2D: [number, number][];
  sectionAtoms: { u: number; v: number; frac: number; kind: string }[];
}

export function analyzeCrystalLattice(cfg: CrystalLatticeConfig): CrystalAnalysis {
  const geom = getUnitCellGeometry(cfg.lattice);
  const plane = getPlaneEquation(cfg);
  const slice = sliceCellWithPlane(geom.edges, plane.normal, plane.d);
  const sectionAtoms: { u: number; v: number; frac: number; kind: string }[] = [];
  let planeAtoms = 0;
  if (slice.poly2D.length >= 3) {
    for (const atom of geom.atoms) {
      const dist = Math.abs(dot3(plane.normal, atom.pos) - plane.d);
      if (dist < 1e-3) {
        const rel = sub3(atom.pos, slice.origin);
        const u = dot3(rel, slice.basisU);
        const v = dot3(rel, slice.basisV);
        const frac = atomFractionInPolygon([u, v], slice.poly2D);
        if (frac > 1e-4) {
          sectionAtoms.push({ u, v, frac, kind: atom.kind });
          planeAtoms += frac;
        }
      }
    }
  }
  const planarDensityA2 = slice.area > 1e-5 ? planeAtoms / slice.area : 0;
  // Convert 1/a² to 1/R²: since R = rOverA * a, a² = R² / rOverA², so PD(1/R²) = PD(1/a²) * rOverA²
  const planarDensityR2 = planarDensityA2 * geom.rOverA * geom.rOverA;
  return {
    atomsPerCell: geom.atomsPerCell,
    coordinationNumber: geom.coordinationNumber,
    apf: geom.apf,
    aRelation: geom.aRelation,
    rOverA: geom.rOverA,
    planeLabel: plane.label,
    planeAreaA2: slice.area,
    planeAtoms,
    planarDensityA2,
    planarDensityR2,
    poly3D: slice.poly3D,
    poly2D: slice.poly2D,
    sectionAtoms
  };
}

function CrystalLattice3DWidget(props: CrystalLatticeConfig & { reveal?: PlaygroundReveal }) {
  const isSetup = props.reveal === 'setup-only';
  const [lattice, setLattice] = useState<LatticeKind>(props.lattice);
  const [miller, setMiller] = useState<[number, number, number]>(props.miller);
  const [planeMode, setPlaneMode] = useState<PlaneMode>(props.planeMode);
  const [fullSizeAtoms, setFullSizeAtoms] = useState<boolean>(props.fullSizeAtoms);
  const [yaw, setYaw] = useState<number>(props.yaw);
  const [pitch, setPitch] = useState<number>(props.pitch);
  const dragRef = useRef<{ x: number; y: number; yaw: number; pitch: number } | null>(null);

  const cfg: CrystalLatticeConfig = useMemo(
    () => ({
      lattice,
      miller,
      planeMode,
      customPlanePoints: props.customPlanePoints,
      fullSizeAtoms,
      yaw,
      pitch
    }),
    [lattice, miller, planeMode, props.customPlanePoints, fullSizeAtoms, yaw, pitch]
  );

  const geom = useMemo(() => getUnitCellGeometry(lattice), [lattice]);
  const analysis = useMemo(() => analyzeCrystalLattice(cfg), [cfg]);

  const project3D = (p: Vec3) => {
    const cx = 0.5;
    const cy = 0.5;
    const cz = lattice === 'HCP' ? Math.sqrt(8 / 3) * 0.25 : 0.5;
    const x = p[0] - cx;
    const y = p[1] - cy;
    const z = p[2] - cz;
    const ry = degToRad(yaw);
    const rp = degToRad(pitch);
    const x1 = x * Math.cos(ry) - y * Math.sin(ry);
    const y1 = x * Math.sin(ry) + y * Math.cos(ry);
    const z2 = z * Math.cos(rp) - y1 * Math.sin(rp);
    const y2 = z * Math.sin(rp) + y1 * Math.cos(rp);
    const scale = 128;
    const persp = 3.2 / (3.2 - y2 * 0.45);
    return {
      sx: 160 + x1 * scale * persp,
      sy: 138 - z2 * scale * persp,
      depth: y2,
      scale: scale * persp
    };
  };

  const handlePointerDown = (e: PointerEvent<SVGSVGElement>) => {
    e.currentTarget.setPointerCapture?.(e.pointerId);
    dragRef.current = { x: e.clientX, y: e.clientY, yaw, pitch };
  };
  const handlePointerMove = (e: PointerEvent<SVGSVGElement>) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.x;
    const dy = e.clientY - dragRef.current.y;
    setYaw(Math.max(-180, Math.min(180, dragRef.current.yaw + dx * 0.6)));
    setPitch(Math.max(-80, Math.min(80, dragRef.current.pitch + dy * 0.5)));
  };
  const handlePointerUp = () => {
    dragRef.current = null;
  };

  const sortedAtoms = useMemo(() => {
    return geom.atoms
      .map((a, idx) => ({ ...a, idx, proj: project3D(a.pos) }))
      .sort((a, b) => a.proj.depth - b.proj.depth);
  }, [geom.atoms, yaw, pitch, lattice]);

  const poly3DPoints = analysis.poly3D
    .map(p => {
      const pr = project3D(p);
      return `${fmt(pr.sx, 1)},${fmt(pr.sy, 1)}`;
    })
    .join(' ');

  // 2D cross-section bounds
  const sec2D = useMemo(() => {
    if (analysis.poly2D.length < 3) return null;
    let minU = Infinity;
    let maxU = -Infinity;
    let minV = Infinity;
    let maxV = -Infinity;
    for (const [u, v] of analysis.poly2D) {
      if (u < minU) minU = u;
      if (u > maxU) maxU = u;
      if (v < minV) minV = v;
      if (v > maxV) maxV = v;
    }
    const span = Math.max(maxU - minU, maxV - minV, 0.5);
    const scale = 155 / span;
    const midU = (minU + maxU) / 2;
    const midV = (minV + maxV) / 2;
    const mapPt = (u: number, v: number): [number, number] => [130 + (u - midU) * scale, 128 - (v - midV) * scale];
    return {
      scale,
      polyStr: analysis.poly2D.map(([u, v]) => mapPt(u, v).map(n => fmt(n, 1)).join(',')).join(' '),
      atoms: analysis.sectionAtoms.map(a => {
        const [x, y] = mapPt(a.u, a.v);
        return { ...a, x, y };
      })
    };
  }, [analysis]);

  const atomColor = (kind: string) => {
    if (kind === 'body') return '#7C3AED';
    if (kind === 'face') return '#2563EB';
    if (kind === 'mid') return '#059669';
    return '#475569';
  };

  return (
    <div className="mora-pg-controls">
      <div className="mora-pg-row">
        {!isSetup && (
          <PlaygroundPills
            label="Crystal lattice"
            value={lattice}
            onChange={setLattice}
            options={[
              { value: 'SC', label: 'SC' },
              { value: 'BCC', label: 'BCC' },
              { value: 'FCC', label: 'FCC' },
              { value: 'HCP', label: 'HCP' }
            ]}
          />
        )}
        <PlaygroundToggle
          label="Full-size touching atoms"
          pressed={fullSizeAtoms}
          onChange={setFullSizeAtoms}
        />
      </div>

      <div className={isSetup ? '' : 'mora-pg-split'}>
        <svg
          className="mora-pg-svg"
          viewBox="0 0 320 264"
          role="img"
          aria-label={`${lattice} unit cell 3D projection`}
          style={{ touchAction: 'none', cursor: 'grab' }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
        >
          <defs>
            <radialGradient id="moraAtomGrad" cx="35%" cy="32%" r="65%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0.18" />
            </radialGradient>
          </defs>
          {geom.edges.map(([a, b], i) => {
            const pa = project3D(a);
            const pb = project3D(b);
            return (
              <line
                key={i}
                x1={pa.sx}
                y1={pa.sy}
                x2={pb.sx}
                y2={pb.sy}
                stroke="#CBD5E1"
                strokeWidth="1.5"
              />
            );
          })}
          {poly3DPoints && (
            <polygon
              points={poly3DPoints}
              fill="#8B5CF6"
              fillOpacity="0.22"
              stroke="#7C3AED"
              strokeWidth="2"
            />
          )}
          {sortedAtoms.map(a => {
            const radius = (fullSizeAtoms ? geom.rOverA : 0.125) * a.proj.scale;
            return (
              <g key={a.idx}>
                <circle
                  cx={a.proj.sx}
                  cy={a.proj.sy}
                  r={Math.max(4, radius)}
                  fill={atomColor(a.kind)}
                  fillOpacity={fullSizeAtoms ? 0.68 : 0.94}
                  stroke="#FFFFFF"
                  strokeWidth="1.3"
                />
                <circle
                  cx={a.proj.sx}
                  cy={a.proj.sy}
                  r={Math.max(4, radius)}
                  fill="url(#moraAtomGrad)"
                  pointerEvents="none"
                />
              </g>
            );
          })}
          <text x="12" y="20" fontSize="11.5" fontWeight="650" fill="#475569">
            {lattice} · Plane {analysis.planeLabel} (drag to rotate)
          </text>
        </svg>

        {!isSetup && (
          <svg
            className="mora-pg-svg"
            viewBox="0 0 260 264"
            role="img"
            aria-label={`2D atomic cross-section of plane ${analysis.planeLabel}`}
          >
            <text x="12" y="20" fontSize="11.5" fontWeight="650" fill="#475569">
              2D Cross-Section · {analysis.planeLabel}
            </text>
            {sec2D ? (
              <g>
                <polygon
                  points={sec2D.polyStr}
                  fill="#F5F3FF"
                  stroke="#7C3AED"
                  strokeWidth="2"
                />
                {sec2D.atoms.map((a, idx) => (
                  <g key={idx}>
                    <circle
                      cx={a.x}
                      cy={a.y}
                      r={(fullSizeAtoms ? geom.rOverA : 0.14) * sec2D.scale}
                      fill={atomColor(a.kind)}
                      fillOpacity={fullSizeAtoms ? 0.45 : 0.85}
                      stroke="#1E293B"
                      strokeWidth="1.2"
                    />
                    <text
                      x={a.x}
                      y={a.y + 4}
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="700"
                      fill="#0F172A"
                    >
                      {fmt(a.frac, 2)}
                    </text>
                  </g>
                ))}
              </g>
            ) : (
              <text x="130" y="132" textAnchor="middle" fontSize="12" fill="#64748B">
                Plane does not intersect unit cell
              </text>
            )}
          </svg>
        )}
      </div>

      <div className="mora-pg-row">
        <button type="button" className="mora-pg-pill" onClick={() => { setYaw(32); setPitch(22); }}>Iso</button>
        <button type="button" className="mora-pg-pill" onClick={() => { setYaw(0); setPitch(0); }}>[100]</button>
        <button type="button" className="mora-pg-pill" onClick={() => { setYaw(45); setPitch(0); }}>[110]</button>
        <button type="button" className="mora-pg-pill" onClick={() => { setYaw(45); setPitch(35); }}>[111]</button>
        {!isSetup && (
          <>
            <button type="button" className="mora-pg-pill" onClick={() => { setPlaneMode('miller'); setMiller([1, 0, 0]); }}>(100)</button>
            <button type="button" className="mora-pg-pill" onClick={() => { setPlaneMode('miller'); setMiller([1, 1, 0]); }}>(110)</button>
            <button type="button" className="mora-pg-pill" onClick={() => { setPlaneMode('miller'); setMiller([1, 1, 1]); }}>(111)</button>
          </>
        )}
      </div>

      {!isSetup && (
        <>
          <div className="visual-sliders">
            <PlaygroundSlider
              label="Miller h"
              min={-2}
              max={2}
              step={1}
              value={miller[0]}
              onChange={v => {
                if (v === 0 && miller[1] === 0 && miller[2] === 0) return;
                setPlaneMode('miller');
                setMiller([v, miller[1], miller[2]]);
              }}
            />
            <PlaygroundSlider
              label="Miller k"
              min={-2}
              max={2}
              step={1}
              value={miller[1]}
              onChange={v => {
                if (miller[0] === 0 && v === 0 && miller[2] === 0) return;
                setPlaneMode('miller');
                setMiller([miller[0], v, miller[2]]);
              }}
            />
            <PlaygroundSlider
              label="Miller l"
              min={-2}
              max={2}
              step={1}
              value={miller[2]}
              onChange={v => {
                if (miller[0] === 0 && miller[1] === 0 && v === 0) return;
                setPlaneMode('miller');
                setMiller([miller[0], miller[1], v]);
              }}
            />
          </div>
          <PlaygroundStatRow
            items={[
              { label: 'Atoms / cell', value: String(analysis.atomsPerCell), tone: 'accent' },
              { label: 'CN', value: String(analysis.coordinationNumber) },
              { label: 'APF', value: analysis.apf.toFixed(3), tone: 'ok' },
              { label: 'Lattice a(R)', value: analysis.aRelation },
              { label: 'Atoms on plane', value: fmt(analysis.planeAtoms, 2) },
              { label: 'Planar Density', value: `${analysis.planarDensityR2.toFixed(3)} / R²`, tone: 'accent' }
            ]}
          />
        </>
      )}
    </div>
  );
}

export const CRYSTAL_LATTICE_DEF: PlaygroundDefinition<CrystalLatticeConfig> = {
  kind: 'crystal-lattice-3d',
  title: '3D Crystal Lattice & Miller Plane Slicer',
  domain: 'materials',
  summary: 'Rotatable SC/BCC/FCC/HCP unit cell with Miller/3-point plane slicing, 2D atomic cross-section, and touching-sphere toggle.',
  defaultReveal: { prompt: 'setup-only', explanation: 'explore' },
  validate: validateCrystalConfig,
  Component: CrystalLattice3DWidget
};
