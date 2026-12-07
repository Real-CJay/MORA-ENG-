import type { PlaygroundDefinition } from '../types';
import { registerDomainPlaygrounds } from './registerDomain';
import { METACENTRIC_DEF } from './fluids/metacentric';
import { SIPHON_DEF } from './fluids/siphon';
import { FREE_SURFACE_DEF } from './fluids/freeSurface';
import { PUMP_CURVE_DEF } from './fluids/pump';

export { validateMetacentricConfig, analyzeMetacentric } from './fluids/metacentric';
export { validateSiphonConfig, analyzeSiphon } from './fluids/siphon';
export { validateFreeSurfaceConfig, analyzeFreeSurface } from './fluids/freeSurface';
export { validatePumpConfig, analyzePumpSystem } from './fluids/pump';

export const FLUIDS_PLAYGROUNDS: readonly PlaygroundDefinition<any>[] = [
  METACENTRIC_DEF,
  SIPHON_DEF,
  FREE_SURFACE_DEF,
  PUMP_CURVE_DEF
];

registerDomainPlaygrounds(FLUIDS_PLAYGROUNDS);
