import type { PlaygroundDomain } from './types';

export const PLAYGROUND_DOMAIN_MAP: Readonly<Record<string, Exclude<PlaygroundDomain, 'core'>>> = Object.freeze({
  'beam-sfd-bmd': 'mechanics',
  'truss-2d': 'mechanics',
  'calculus-explorer': 'math',
  'matrix-plane': 'math',
  'complex-lab': 'math',
  'crystal-lattice-3d': 'materials',
  'tensile-curve': 'materials',
  'metacentric-stability': 'fluids',
  'siphon-bernoulli': 'fluids',
  'fluid-free-surface': 'fluids',
  'pump-system-curve': 'fluids',
  'ac-phasor-scope': 'electrical',
  'three-phase-compass': 'electrical',
  'waveform-rms': 'electrical',
  'cs-execution-lab': 'cs',
  'circular-buffer-ring': 'cs'
});

export function getDomainForKind(kind: string): PlaygroundDomain | null {
  if (Object.hasOwn(PLAYGROUND_DOMAIN_MAP, kind)) {
    return PLAYGROUND_DOMAIN_MAP[kind];
  }
  return null;
}

export function domainBundlePath(
  domain: Exclude<PlaygroundDomain, 'core'>,
  assetVersion = '225'
): string {
  return `/vendor/react-question/playgrounds/${domain}.min.js?v=${assetVersion}`;
}
