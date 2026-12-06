import { useId, useState } from 'react';
import type { ReactNode } from 'react';

export type Sampling = 'left' | 'midpoint' | 'right';

type Project = { x: (value: number) => number; y: (value: number) => number };
type Axis = { domain: [number, number]; ticks: number[]; axis: number; label: string };
const frame = { left: 42, right: 358, top: 16, bottom: 196 };

function Plot({ label, horizontal, vertical, children }: {
  label: string; horizontal: Axis; vertical: Axis; children: (project: Project) => ReactNode;
}) {
  const id = useId();
  const [minX, maxX] = horizontal.domain;
  const [minY, maxY] = vertical.domain;
  const width = frame.right - frame.left;
  const height = frame.bottom - frame.top;
  const x = (value: number) => frame.left + ((value - minX) / (maxX - minX)) * width;
  const y = (value: number) => frame.bottom - ((value - minY) / (maxY - minY)) * height;

  return <svg className="question-plot" viewBox="0 0 380 230" role="img" aria-label={label}>
    <defs><clipPath id={id}><rect x={frame.left} y={frame.top} width={width} height={height} /></clipPath></defs>
    <g className="plot-grid">
      {horizontal.ticks.map(tick => <line key={tick} x1={x(tick)} x2={x(tick)} y1={frame.top} y2={frame.bottom} />)}
      {vertical.ticks.map(tick => <line key={tick} x1={frame.left} x2={frame.right} y1={y(tick)} y2={y(tick)} />)}
    </g>
    <g className="plot-axis">
      <line x1={frame.left} x2={frame.right} y1={y(vertical.axis)} y2={y(vertical.axis)} />
      <line x1={x(horizontal.axis)} x2={x(horizontal.axis)} y1={frame.top} y2={frame.bottom} />
    </g>
    <g clipPath={`url(#${id})`}>{children({ x, y })}</g>
    <g className="plot-ticks">
      {horizontal.ticks.map(tick => <text key={tick} x={x(tick)} y={frame.bottom + 20} textAnchor="middle">{tick}</text>)}
      {vertical.ticks.map(tick => <text key={tick} x={frame.left - 8} y={y(tick)} dy=".35em" textAnchor="end">{tick}</text>)}
      <text x={frame.right + 8} y={frame.bottom - 6}>{horizontal.label}</text>
      <text x={frame.left + 3} y={frame.top - 5}>{vertical.label}</text>
    </g>
  </svg>;
}

function curve({ x, y }: Project, from: number, to: number, f: (value: number) => number) {
  return Array.from({ length: 81 }, (_, index) => {
    const value = from + (to - from) * index / 80;
    return `${index === 0 ? 'M' : 'L'}${x(value)} ${y(f(value))}`;
  }).join(' ');
}

export function Slider({ label, min, max, step, value, onChange }: {
  label: string; min: number; max: number; step: number; value: number; onChange: (value: number) => void;
}) {
  return <label className="visual-slider">
    <span>{label}</span><span className="visual-value" aria-hidden="true">{value}</span>
    <input type="range" aria-label={label} min={min} max={max} step={step} value={value}
      onChange={event => onChange(event.currentTarget.valueAsNumber)} />
  </label>;
}

export function QuadraticPlot({ constant }: { constant: number }) {
  const [point, setPoint] = useState(0);
  const evaluate = (x: number) => x ** 2 - constant;
  return <>
    <Plot label={`Graph of y = x squared minus ${constant}; move the slider to sample the curve`}
      horizontal={{ domain: [-4, 4], ticks: [-4, -2, 0, 2, 4], axis: 0, label: 'x' }}
      vertical={{ domain: [-10, 16], ticks: [-8, -4, 0, 4, 8, 12, 16], axis: 0, label: 'y' }}>
      {project => <>
        <path d={curve(project, -4, 4, evaluate)} className="plot-curve" />
        <line x1={project.x(point)} x2={project.x(point)} y1={project.y(0)} y2={project.y(evaluate(point))} className="plot-guide" />
        <circle cx={project.x(point)} cy={project.y(evaluate(point))} r="5" className="plot-point" />
      </>}
    </Plot>
    <Slider label="x position" min={-4} max={4} step={.1} value={point} onChange={setPoint} />
    <p className="visual-result" aria-live="polite">x = {point.toFixed(1)} · y = {evaluate(point).toFixed(2)}</p>
  </>;
}

export function EpsilonDeltaPlot({ center, offset, epsilon: initialEpsilon, delta: initialDelta }: {
  center: number; offset: number; epsilon: number; delta: number;
}) {
  const [epsilon, setEpsilon] = useState(initialEpsilon);
  const [delta, setDelta] = useState(initialDelta);
  const limit = center + offset;
  return <>
    <Plot label="Epsilon and delta bands around a removable hole in the graph"
      horizontal={{ domain: [center - 2.5, center + 2.5], ticks: [center - 2, center, center + 2], axis: center - 2.5, label: 'x' }}
      vertical={{ domain: [limit - 2.5, limit + 2.5], ticks: [limit - 2, limit, limit + 2], axis: limit - 2.5, label: 'y' }}>
      {({ x, y }) => <>
        <rect x={frame.left} y={y(limit + epsilon)} width={frame.right - frame.left}
          height={y(limit - epsilon) - y(limit + epsilon)} className="plot-epsilon" />
        <rect x={x(center - delta)} y={frame.top} width={x(center + delta) - x(center - delta)}
          height={frame.bottom - frame.top} className="plot-delta" />
        <path d={`M${x(center - 2.5)} ${y(limit - 2.5)}L${x(center + 2.5)} ${y(limit + 2.5)}`} className="plot-curve" />
        <path d={`M${x(center - delta)} ${y(limit - delta)}L${x(center + delta)} ${y(limit + delta)}`} className="plot-selected" />
        <circle cx={x(center)} cy={y(limit)} r="5" className="plot-hole" />
      </>}
    </Plot>
    <div className="visual-sliders">
      <Slider label="ε (y-band)" min={.1} max={2} step={.1} value={epsilon} onChange={setEpsilon} />
      <Slider label="δ (x-window)" min={.1} max={2} step={.1} value={delta} onChange={setDelta} />
    </div>
    <p className="visual-result" aria-live="polite">{delta <= epsilon
      ? 'The highlighted segment stays within the ε band.'
      : 'The highlighted segment extends outside the ε band. Try a smaller δ.'}</p>
  </>;
}

export function RiemannSumPlot({ partitions: initialPartitions, sample: initialSample }: {
  partitions: number; sample: Sampling;
}) {
  const [partitions, setPartitions] = useState(initialPartitions);
  const [sample, setSample] = useState(initialSample);
  const weights: Record<Sampling, number> = { left: 0, midpoint: .5, right: 1 };
  const rectangles = Array.from({ length: partitions }, (_, index) => ({
    left: index / partitions,
    right: (index + 1) / partitions,
    height: ((index + weights[sample]) / partitions) ** 2
  }));
  const area = rectangles.reduce((sum, item) => sum + item.height / partitions, 0);
  return <>
    <Plot label={`Riemann sum for x squared on 0 to 1 with ${partitions} rectangles sampled at ${sample}`}
      horizontal={{ domain: [0, 1], ticks: [0, .25, .5, .75, 1], axis: 0, label: 'x' }}
      vertical={{ domain: [0, 1], ticks: [0, .25, .5, .75, 1], axis: 0, label: 'y' }}>
      {project => <>
        {rectangles.map(({ left, right, height }) => <rect key={left} className="plot-rectangle"
          x={project.x(left)} width={project.x(right) - project.x(left)}
          y={project.y(height)} height={project.y(0) - project.y(height)} />)}
        <path d={curve(project, 0, 1, x => x ** 2)} className="plot-curve" />
      </>}
    </Plot>
    <div className="visual-sliders">
      <Slider label="Rectangles" min={2} max={24} step={1} value={partitions} onChange={setPartitions} />
      <label className="visual-select">Sample point
        <select value={sample} onChange={event => setSample(event.currentTarget.value as Sampling)}>
          <option value="left">Left endpoints</option><option value="midpoint">Midpoints</option><option value="right">Right endpoints</option>
        </select>
      </label>
    </div>
    <p className="visual-result" aria-live="polite">Approximate area {area.toFixed(4)}</p>
  </>;
}
