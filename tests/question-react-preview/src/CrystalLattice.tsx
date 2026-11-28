import { useId, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import './crystal-lattice.css';

const corners = Array.from({ length: 8 }, (_, i) => ({
  x: i & 1 ? 1 : -1,
  y: i & 2 ? 1 : -1,
  z: i & 4 ? 1 : -1
}));
const edges = corners.flatMap((_, i) =>
  [1, 2, 4].filter((bit) => !(i & bit)).map((bit) => [i, i ^ bit])
);
const initialAngle = 32;

export function CrystalLattice({ structure }: { structure: 'bcc' }) {
  const titleId = useId();
  const [angle, setAngle] = useState(initialAngle);
  const [showCenter, setShowCenter] = useState(true);
  const drag = useRef<{ id: number; x: number; angle: number } | null>(null);
  const yaw = angle * Math.PI / 180;
  const tilt = Math.PI / 7;
  const points = corners.map(({ x, y, z }) => {
    const horizontal = x * Math.cos(yaw) - z * Math.sin(yaw);
    const depth = x * Math.sin(yaw) + z * Math.cos(yaw);
    return {
      x: 160 + 46 * horizontal,
      y: 91 - 46 * (y * Math.cos(tilt) - depth * Math.sin(tilt)),
      depth: y * Math.sin(tilt) + depth * Math.cos(tilt)
    };
  });
  const atoms = points.map((point, index) => ({ ...point, index, center: false }));

  if (showCenter) atoms.push({ x: 160, y: 91, depth: 0, index: 8, center: true });
  atoms.sort((a, b) => a.depth - b.depth);

  function startDrag(event: PointerEvent<SVGSVGElement>) {
    if (event.button !== 0 || drag.current) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { id: event.pointerId, x: event.clientX, angle };
  }

  function moveDrag(event: PointerEvent<SVGSVGElement>) {
    const origin = drag.current;
    if (origin?.id !== event.pointerId) return;
    const nextAngle = Math.round(origin.angle + (event.clientX - origin.x) * 1.3);
    setAngle(((nextAngle % 360) + 360) % 360);
  }

  function stopDrag(event: PointerEvent<SVGSVGElement>) {
    if (drag.current?.id === event.pointerId) drag.current = null;
  }

  return (
    <figure className="lattice" aria-labelledby={titleId}>
      <figcaption className="lab-heading">
        <strong id={titleId}>{structure === 'bcc' && 'Body-centered cubic cell'}</strong>
        <span>Interactive visual</span>
      </figcaption>
      <svg className="lattice-view" viewBox="0 0 320 182" role="img"
        aria-label={showCenter ? 'Cube with eight corner atoms and one center atom' : 'Cube with eight corner atoms'}
        onPointerDown={startDrag} onPointerMove={moveDrag} onLostPointerCapture={stopDrag}>
        {edges.map(([a, b]) => (
          <line key={a * 8 + b} x1={points[a].x} y1={points[a].y} x2={points[b].x} y2={points[b].y}
            className={points[a].depth + points[b].depth < 0 ? 'back-edge' : undefined} />
        ))}
        {atoms.map(({ x, y, index, center }) => (
          <circle key={index} cx={x} cy={y} r={center ? 12 : 9} className={center ? 'center-atom' : 'corner-atom'} />
        ))}
      </svg>
      <div className="lattice-controls">
        <label className="rotation">Rotation <input type="range" min="0" max="359"
          value={angle} onChange={(event) => setAngle(event.currentTarget.valueAsNumber)} /></label>
        <label className="check-label"><input type="checkbox" checked={showCenter}
          onChange={(event) => setShowCenter(event.currentTarget.checked)} /> Center atom</label>
        <button className="quiet-button" type="button" onClick={() => { setAngle(initialAngle); setShowCenter(true); }}>
          Reset view
        </button>
      </div>
    </figure>
  );
}
