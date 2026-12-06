import { useState } from 'react';
import { Slider } from '../PlotVisuals';

export interface ComplexPlaneConfig {
  real: number;
  imag: number;
}

export function ComplexPlane({ real: initialReal, imag: initialImag }: ComplexPlaneConfig) {
  const [real, setReal] = useState(initialReal);
  const [imag, setImag] = useState(initialImag);

  const cx = 190;
  const cy = 108;
  const scale = 28;
  const px = cx + real * scale;
  const py = cy - imag * scale;
  const r = Math.hypot(real, imag);
  const angleDeg = (Math.atan2(imag, real) * 180) / Math.PI;
  const ringR = Math.max(4, r * scale);

  return (
    <>
      <svg
        className="question-plot"
        viewBox="0 0 380 220"
        role="img"
        aria-label={`Argand diagram plotting z = ${real} + ${imag}i`}
      >
        <g className="plot-grid">
          {[-4, -3, -2, -1, 1, 2, 3, 4].map(n => (
            <line key={`v${n}`} x1={cx + n * scale} x2={cx + n * scale} y1={16} y2={200} />
          ))}
          {[-3, -2, -1, 1, 2, 3].map(n => (
            <line key={`h${n}`} x1={50} x2={330} y1={cy - n * scale} y2={cy - n * scale} />
          ))}
        </g>
        <g className="plot-axis">
          <line x1={50} x2={330} y1={cy} y2={cy} />
          <line x1={cx} x2={cx} y1={16} y2={200} />
        </g>
        <g className="plot-ticks">
          <text x={334} y={cy - 6}>Re</text>
          <text x={cx + 6} y={24}>Im</text>
        </g>
        {r > 0.05 && <circle cx={cx} cy={cy} r={ringR} className="plot-epsilon" fill="none" strokeDasharray="4 4" />}
        <line x1={cx} y1={cy} x2={px} y2={py} className="plot-guide" />
        <circle cx={px} cy={py} r="5.5" className="plot-point" />
        <text x={px + 9} y={py - 6} className="plot-ticks">
          z = {real.toFixed(1)} {imag >= 0 ? '+' : '−'} {Math.abs(imag).toFixed(1)}i
        </text>
      </svg>
      <div className="visual-sliders">
        <Slider label="Re(z)" min={-4} max={4} step={0.5} value={real} onChange={setReal} />
        <Slider label="Im(z)" min={-3} max={3} step={0.5} value={imag} onChange={setImag} />
      </div>
      <p className="visual-result" aria-live="polite">
        |z| = {r.toFixed(2)} · arg(z) = {angleDeg.toFixed(1)}°
      </p>
    </>
  );
}
