import type { PlaygroundDefinition } from '../types';

export function registerDomainPlaygrounds(defs: readonly PlaygroundDefinition<any>[]): void {
  const g = typeof window !== 'undefined' ? (window as unknown as Record<string, any>) : null;
  if (!g) return;
  if (g.MoraPlaygrounds && typeof g.MoraPlaygrounds.register === 'function') {
    for (const def of defs) {
      g.MoraPlaygrounds.register(def);
    }
    return;
  }
  if (!Array.isArray(g.__MORA_PLAYGROUND_QUEUE__)) {
    g.__MORA_PLAYGROUND_QUEUE__ = [];
  }
  g.__MORA_PLAYGROUND_QUEUE__.push(...defs);
}
