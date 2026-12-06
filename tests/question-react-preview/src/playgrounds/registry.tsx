import { FlowchartTrace } from '../ExplanationTools';
import { RegisterAddition } from '../RegisterAddition';
import { EpsilonDeltaPlot, QuadraticPlot, RiemannSumPlot } from '../PlotVisuals';
import type { Sampling } from '../PlotVisuals';
import { ComplexPlane } from './ComplexPlane';
import { PLAYGROUND_DOMAIN_MAP } from './domains';
import type {
  PlaygroundCatalogItem,
  PlaygroundDefinition,
  PlaygroundDomain,
  PlaygroundPlacement,
  PlaygroundReveal
} from './types';

export type {
  PlaygroundCatalogItem,
  PlaygroundContext,
  PlaygroundDefinition,
  PlaygroundDomain,
  PlaygroundMountSpec,
  PlaygroundPlacement,
  PlaygroundReveal
} from './types';

function clampNumber(value: unknown, min: number, max: number, fallback: number): number {
  const num = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(min, Math.min(max, num));
}

function asRecord(raw: unknown): Record<string, unknown> {
  return raw && typeof raw === 'object' && !Array.isArray(raw) ? (raw as Record<string, unknown>) : {};
}

export const PLAYGROUND_REGISTRY = new Map<string, PlaygroundDefinition<any>>();

export function registerPlayground<TConfig>(def: PlaygroundDefinition<TConfig>): void {
  const normalized: PlaygroundDefinition<TConfig> = {
    ...def,
    domain: def.domain || PLAYGROUND_DOMAIN_MAP[def.kind] || 'core'
  };
  PLAYGROUND_REGISTRY.set(normalized.kind, normalized);
}

export function getPlayground(kind: string): PlaygroundDefinition<any> | undefined {
  return PLAYGROUND_REGISTRY.get(kind);
}

export function listPlaygrounds(): string[] {
  return [...PLAYGROUND_REGISTRY.keys()];
}

export function resolveReveal(
  kindOrDef: string | PlaygroundDefinition<any> | undefined,
  rawConfig?: unknown,
  placement: PlaygroundPlacement = 'body'
): PlaygroundReveal {
  const cfg = asRecord(rawConfig);
  if (cfg.reveal === 'setup-only' || cfg.reveal === 'explore') {
    return cfg.reveal;
  }
  const def = typeof kindOrDef === 'string' ? getPlayground(kindOrDef) : kindOrDef;
  if (placement === 'explanation' || placement === 'sandbox') {
    return def?.defaultReveal?.explanation ?? 'explore';
  }
  return def?.defaultReveal?.prompt ?? 'setup-only';
}

export function getCatalog(): PlaygroundCatalogItem[] {
  const items: PlaygroundCatalogItem[] = [];
  const seen = new Set<string>();
  for (const def of PLAYGROUND_REGISTRY.values()) {
    seen.add(def.kind);
    items.push({
      kind: def.kind,
      domain: def.domain,
      loaded: true,
      title: def.title,
      summary: def.summary
    });
  }
  for (const [kind, domain] of Object.entries(PLAYGROUND_DOMAIN_MAP) as [string, PlaygroundDomain][]) {
    if (seen.has(kind)) continue;
    items.push({
      kind,
      domain,
      loaded: false
    });
  }
  return items;
}

registerPlayground({
  kind: 'quadratic',
  title: 'Quadratic Curve Explorer',
  domain: 'core',
  summary: 'Explore y = x^2 - c with an interactive sampling point.',
  defaultReveal: { prompt: 'explore', explanation: 'explore' },
  validate(raw) {
    const obj = asRecord(raw);
    return { constant: clampNumber(obj.constant, 1, 9, 4) };
  },
  Component: QuadraticPlot
});

registerPlayground({
  kind: 'epsilon-delta',
  title: 'Epsilon–Delta Limit Explorer',
  domain: 'core',
  summary: 'Adjust epsilon and delta tolerance bands around a limit point.',
  defaultReveal: { prompt: 'explore', explanation: 'explore' },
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
  domain: 'core',
  summary: 'Vary partition counts and left/midpoint/right rectangle sampling.',
  defaultReveal: { prompt: 'explore', explanation: 'explore' },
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
  domain: 'core',
  summary: 'Step through a branching algorithm with live variable trace values.',
  defaultReveal: { prompt: 'explore', explanation: 'explore' },
  validate(raw) {
    const obj = asRecord(raw);
    return { input: Math.round(clampNumber(obj.input, 1, 8, 3)) };
  },
  Component: FlowchartTrace
});

registerPlayground({
  kind: 'register-addition',
  title: '8-Bit Register Addition Simulator',
  domain: 'core',
  summary: 'Inspect 8-bit signed binary addition, carry propagation, and overflow.',
  defaultReveal: { prompt: 'explore', explanation: 'explore' },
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
  domain: 'core',
  summary: 'Inspect modulus and argument of a complex number on an Argand plane.',
  defaultReveal: { prompt: 'explore', explanation: 'explore' },
  validate(raw) {
    const obj = asRecord(raw);
    return {
      real: clampNumber(obj.real, -4, 4, 2),
      imag: clampNumber(obj.imag, -3, 3, 1.5)
    };
  },
  Component: ComplexPlane
});
