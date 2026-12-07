import type { PlaygroundDefinition } from '../types';
import { registerDomainPlaygrounds } from './registerDomain';
import { AC_PHASOR_DEF } from './electrical/phasor';
import { THREE_PHASE_DEF } from './electrical/threePhase';
import { WAVEFORM_RMS_DEF } from './electrical/waveform';

export { validateAcPhasorConfig, analyzeAcPhasor } from './electrical/phasor';
export { validateThreePhaseConfig, analyzeThreePhase } from './electrical/threePhase';
export { validateWaveformConfig, sampleWaveform, analyzeWaveform } from './electrical/waveform';

export const ELECTRICAL_PLAYGROUNDS: readonly PlaygroundDefinition<any>[] = [
  AC_PHASOR_DEF,
  THREE_PHASE_DEF,
  WAVEFORM_RMS_DEF
];

registerDomainPlaygrounds(ELECTRICAL_PLAYGROUNDS);
