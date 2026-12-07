import type { PlaygroundDefinition } from '../types';
import { registerDomainPlaygrounds } from './registerDomain';
import { CRYSTAL_LATTICE_DEF } from './materials/crystal';
import { TENSILE_CURVE_DEF } from './materials/tensile';

export { validateCrystalConfig, analyzeCrystalLattice } from './materials/crystal';
export { validateTensileConfig, evaluateTensileStress, analyzeTensile } from './materials/tensile';

export const MATERIALS_PLAYGROUNDS: readonly PlaygroundDefinition<any>[] = [
  CRYSTAL_LATTICE_DEF,
  TENSILE_CURVE_DEF
];

registerDomainPlaygrounds(MATERIALS_PLAYGROUNDS);
