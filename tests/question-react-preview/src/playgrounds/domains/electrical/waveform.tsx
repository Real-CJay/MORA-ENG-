import { useMemo, useState } from 'react';
import { PlaygroundPills, PlaygroundSlider, PlaygroundStatRow, PlaygroundToggle } from '../../PlaygroundShell';
import type { PlaygroundDefinition, PlaygroundReveal } from '../../types';
import { asObj, clampNum, fmt } from '../shared';

export type WaveformKind = 'square' | 'pulse' | 'sawtooth' | 'triangle' | 'half-wave' | 'full-wave' | 'sine';

export interface WaveformRmsConfig {
  wave: WaveformKind;
  amplitude: number; // Vm
  dcOffset: number; // Vdc
  duty: number; // 0.05..0.95
  periodMs: number; // ms
  loadR: number; // Ohm
  showSquared: boolean;
}

export function validateWaveformConfig(raw: unknown): WaveformRmsConfig {
  const o = asObj(raw);
  const validWaves: WaveformKind[] = ['square', 'pulse', 'sawtooth', 'triangle', 'half-wave', 'full-wave', 'sine'];
  const wave: WaveformKind = validWaves.includes(o.wave as WaveformKind) ? (o.wave as WaveformKind) : 'pulse';
  return {
    wave,
    amplitude: clampNum(o.amplitude, 0.5, 500, 10),
    dcOffset: clampNum(o.dcOffset, -200, 200, 0),
    duty: clampNum(o.duty, 0.05, 0.95, 0.25),
    periodMs: clampNum(o.periodMs, 1, 100, 10),
    loadR: clampNum(o.loadR, 1, 1000, 10),
    showSquared: o.showSquared !== false
  };
}

export function sampleWaveform(cfg: WaveformRmsConfig, uRaw: number): number {
  const u = ((uRaw % 1) + 1) % 1;
  const Vm = cfg.amplitude;
  let base = 0;
  if (cfg.wave === 'square') base = u < 0.5 ? Vm : -Vm;
  else if (cfg.wave === 'pulse') base = u < cfg.duty ? Vm : 0;
  else if (cfg.wave === 'sawtooth') base = Vm * (2 * u - 1);
  else if (cfg.wave === 'triangle') base = u < 0.25 ? 4 * Vm * u : u < 0.75 ? Vm * (2 - 4 * u) : Vm * (4 * u - 4);
  else if (cfg.wave === 'half-wave') base = Math.max(0, Vm * Math.sin(2 * Math.PI * u));
  else if (cfg.wave === 'full-wave') base = Math.abs(Vm * Math.sin(2 * Math.PI * u));
  else base = Vm * Math.sin(2 * Math.PI * u);
  return base + cfg.dcOffset;
}

export function analyzeWaveform(cfg: WaveformRmsConfig) {
  const Vm = cfg.amplitude;
  const D = cfg.duty;
  let avg0 = 0;
  let rms0 = Vm;
  if (cfg.wave === 'square') {
    avg0 = 0;
    rms0 = Vm;
  } else if (cfg.wave === 'pulse') {
    avg0 = Vm * D;
    rms0 = Vm * Math.sqrt(D);
  } else if (cfg.wave === 'sawtooth' || cfg.wave === 'triangle') {
    avg0 = 0;
    rms0 = Vm / Math.sqrt(3);
  } else if (cfg.wave === 'half-wave') {
    avg0 = Vm / Math.PI;
    rms0 = Vm / 2;
  } else if (cfg.wave === 'full-wave') {
    avg0 = (2 * Vm) / Math.PI;
    rms0 = Vm / Math.SQRT2;
  } else {
    avg0 = 0;
    rms0 = Vm / Math.SQRT2;
  }
  const vAvg = avg0 + cfg.dcOffset;
  const vRms = Math.sqrt(Math.max(0, rms0 * rms0 + 2 * cfg.dcOffset * avg0 + cfg.dcOffset * cfg.dcOffset));
  const vPeak = Math.max(Math.abs(Vm + cfg.dcOffset), Math.abs(-Vm + cfg.dcOffset), Math.abs(cfg.dcOffset));
  const formFactor = Math.abs(vAvg) > 1e-6 ? vRms / Math.abs(vAvg) : Infinity;
  const crestFactor = vRms > 1e-6 ? vPeak / vRms : Infinity;
  const avgPowerW = (vRms * vRms) / cfg.loadR;
  return { vAvg, vRms, vPeak, formFactor, crestFactor, avgPowerW };
}

function WaveformRmsWidget(props: WaveformRmsConfig & { reveal?: PlaygroundReveal }) {
  const isSetup = props.reveal === 'setup-only';
  const [wave, setWave] = useState<WaveformKind>(props.wave);
  const [amplitude, setAmplitude] = useState(props.amplitude);
  const [dcOffset, setDcOffset] = useState(props.dcOffset);
  const [duty, setDuty] = useState(props.duty);
  const [showSquared, setShowSquared] = useState(props.showSquared);

  const cfg = useMemo<WaveformRmsConfig>(
    () => ({ ...props, wave, amplitude, dcOffset, duty, showSquared }),
    [props, wave, amplitude, dcOffset, duty, showSquared]
  );
  const info = useMemo(() => analyzeWaveform(cfg), [cfg]);

  const W = 520;
  const H = 230;
  const padL = 46;
  const padR = 18;
  const padT = 18;
  const padB = 28;
  const maxV = Math.max(2, info.vPeak * 1.2);
  const toX = (t: number) => padL + (t / 2) * (W - padL - padR);
  const toY = (v: number) => padT + ((maxV - v) / (2 * maxV)) * (H - padT - padB);
  const zeroY = toY(0);

  const wavePath = useMemo(() => {
    const pts: string[] = [];
    const N = 240;
    for (let i = 0; i <= N; i++) {
      const t = (i / N) * 2;
      const v = sampleWaveform(cfg, t);
      pts.push(`${i === 0 ? 'M' : 'L'}${fmt(toX(t), 1)},${fmt(toY(v), 1)}`);
    }
    return pts.join(' ');
  }, [cfg, maxV]);

  const sqAreaPath = useMemo(() => {
    if (!showSquared || isSetup) return '';
    const pts: string[] = [`M${fmt(toX(0), 1)},${fmt(zeroY, 1)}`];
    const N = 200;
    for (let i = 0; i <= N; i++) {
      const t = (i / N) * 2;
      const v = sampleWaveform(cfg, t);
      const scaled = (v * v) / Math.max(1e-6, info.vPeak);
      pts.push(`L${fmt(toX(t), 1)},${fmt(toY(scaled), 1)}`);
    }
    pts.push(`L${fmt(toX(2), 1)},${fmt(zeroY, 1)} Z`);
    return pts.join(' ');
  }, [cfg, showSquared, isSetup, maxV, info.vPeak]);

  return (
    <div className="mora-pg-controls">
      {!isSetup && (
        <div className="mora-pg-row">
          <PlaygroundPills
            label="Waveform shape"
            value={wave}
            onChange={setWave}
            options={[
              { value: 'pulse', label: 'Pulse' },
              { value: 'square', label: 'Square' },
              { value: 'sawtooth', label: 'Sawtooth' },
              { value: 'triangle', label: 'Triangle' },
              { value: 'half-wave', label: 'Half-Wave' },
              { value: 'full-wave', label: 'Full-Wave' },
              { value: 'sine', label: 'Sine' }
            ]}
          />
          <PlaygroundToggle label="Show v²(t) power area" pressed={showSquared} onChange={setShowSquared} />
        </div>
      )}

      <svg className="mora-pg-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Periodic waveform RMS analyzer">
        <line x1={padL} y1={padT} x2={padL} y2={H - padB} stroke="#64748B" strokeWidth="1.3" />
        <line x1={padL} y1={zeroY} x2={W - padR} y2={zeroY} stroke="#94A3B8" strokeWidth="1.2" />
        {sqAreaPath && <path d={sqAreaPath} fill="#FDE68A" fillOpacity="0.45" />}
        <path d={wavePath} fill="none" stroke="#7C3AED" strokeWidth="2.4" />
        {!isSetup && (
          <>
            <line x1={padL} y1={toY(info.vRms)} x2={W - padR} y2={toY(info.vRms)} stroke="#DC2626" strokeWidth="1.7" strokeDasharray="5 3" />
            <line x1={padL} y1={toY(info.vAvg)} x2={W - padR} y2={toY(info.vAvg)} stroke="#059669" strokeWidth="1.7" strokeDasharray="3 3" />
          </>
        )}
        <text x={padL + 6} y="15" fontSize="11" fontWeight="650" fill="#475569">
          V_m = {fmt(cfg.amplitude, 1)} V · T = {fmt(cfg.periodMs, 1)} ms{wave === 'pulse' ? ` · D = ${(cfg.duty * 100).toFixed(0)}%` : ''}
        </text>
      </svg>

      {!isSetup && (
        <>
          <div className="visual-sliders">
            <PlaygroundSlider label="Amplitude V_m" min={1} max={50} step={1} value={amplitude} unit="V" onChange={setAmplitude} />
            <PlaygroundSlider label="DC offset" min={-20} max={20} step={1} value={dcOffset} unit="V" onChange={setDcOffset} />
            {wave === 'pulse' && (
              <PlaygroundSlider label="Duty cycle D" min={0.1} max={0.9} step={0.05} value={duty} formatValue={v => `${Math.round(v * 100)}%`} onChange={setDuty} />
            )}
          </div>

          <PlaygroundStatRow
            items={[
              { label: 'Average V_avg', value: `${fmt(info.vAvg, 2)} V` },
              { label: 'RMS V_rms', value: `${fmt(info.vRms, 2)} V`, tone: 'accent' },
              { label: 'Avg Power P_avg', value: `${fmt(info.avgPowerW, 2)} W`, tone: 'ok' },
              { label: 'Form Factor FF', value: Number.isFinite(info.formFactor) ? fmt(info.formFactor, 2) : '∞' }
            ]}
          />
        </>
      )}
    </div>
  );
}

export const WAVEFORM_RMS_DEF: PlaygroundDefinition<WaveformRmsConfig> = {
  kind: 'waveform-rms',
  title: 'Periodic Waveform RMS & Power Lab',
  domain: 'electrical',
  summary: 'Exact RMS, DC average, form factor, and average load power for square, pulse, sawtooth, triangle, and rectified waves.',
  defaultReveal: { prompt: 'setup-only', explanation: 'explore' },
  validate: validateWaveformConfig,
  Component: WaveformRmsWidget
};
