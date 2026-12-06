import type { ComponentType } from 'react';
import { FlowchartTrace } from '../ExplanationTools';
import { RegisterAddition } from '../RegisterAddition';
import { EpsilonDeltaPlot, QuadraticPlot, RiemannSumPlot } from '../PlotVisuals';
import type { Sampling } from '../PlotVisuals';
import { ComplexPlane } from './ComplexPlane';

export interface PlaygroundDefinition<TConfig = Record<string, any>> {
  kind: string;
  title: string;
  validate: (raw: unknown) => TConfig;
  Component: ComponentType<TConfig>;
}

function clampNumber(value: unknown, min: number, max: number, fallback: number): number {
  const num = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(min, Math.min(max, num));
}

function asRecord(raw: unknown): Record<string, unknown> {
  return raw && typeof raw === 'object' && !Array.isArray(raw) ? (raw as Record<string, unknown>) : {};
}

export const PLAYGROUND_REGISTRY = new Map<string, PlaygroundDefinition<any>>();

export function registerPlayground<TConfig>(
  def: PlaygroundDefinition<TConfig>
): void {
  PLAYGROUND_REGISTRY.set(def.kind, def);
}

export function getPlayground(kind: string): PlaygroundDefinition<any> | undefined {
  return PLAYGROUND_REGISTRY.get(kind);
}

export function listPlaygrounds(): string[] {
  return [...PLAYGROUND_REGISTRY.keys()];
}

registerPlayground({
  kind: 'quadratic',
  title: 'Quadratic Curve Explorer',
  validate(raw) {
    const obj = asRecord(raw);
    return { constant: clampNumber(obj.constant, 1, 9, 4) };
  },
  Component: QuadraticPlot
});

registerPlayground({
  kind: 'epsilon-delta',
  title: 'Epsilon–Delta Limit Explorer',
  validate(raw) {
    const obj = asRecord(raw);
    return {
      center: clampNumber(obj.center, -10, 10, 1),
      offset: clampNumber(obj.offset, -10, 10, 1),
      epsilon: clampNumber(obj.epsilon, 0.1, 2, 0.8),
      delta: clampNumber(obj.delta, 0.1, 2, 0.6)
    };
  },
  Component: EpsilonDeltaPlot
});

registerPlayground({
  kind: 'riemann-sum',
  title: 'Riemann Sum Explorer',
  validate(raw) {
    const obj = asRecord(raw);
    const sampleRaw = obj.sample;
    const sample: Sampling =
      sampleRaw === 'left' || sampleRaw === 'right' || sampleRaw === 'midpoint' ? sampleRaw : 'midpoint';
    return {
      partitions: Math.round(clampNumber(obj.partitions, 2, 24, 6)),
      sample
    };
  },
  Component: RiemannSumPlot
});

registerPlayground({
  kind: 'flowchart-trace',
  title: 'Flowchart Execution Stepper',
  validate(raw) {
    const obj = asRecord(raw);
    return { input: Math.round(clampNumber(obj.input, 1, 8, 3)) };
  },
  Component: FlowchartTrace
});

registerPlayground({
  kind: 'register-addition',
  title: '8-Bit Register Addition Simulator',
  validate(raw) {
    const obj = asRecord(raw);
    return {
      left: Math.round(clampNumber(obj.left, -128, 127, 45)),
      right: Math.round(clampNumber(obj.right, -128, 127, 92))
    };
  },
  Component: RegisterAddition
});

registerPlayground({
  kind: 'complex-plane',
  title: 'Complex Plane Explorer',
  validate(raw) {
    const obj = asRecord(raw);
    return {
      real: clampNumber(obj.real, -4, 4, 2),
      imag: clampNumber(obj.imag, -3, 3, 1.5)
    };
  },
  Component: ComplexPlane
});
