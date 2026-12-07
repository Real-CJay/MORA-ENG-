import type { PlaygroundDefinition } from '../types';
import { registerDomainPlaygrounds } from './registerDomain';
import { CALCULUS_PLAYGROUND_DEF } from './math/calculus';
import { MATRIX_PLAYGROUND_DEF } from './math/matrix';
import { COMPLEX_PLAYGROUND_DEF } from './math/complex';

export { evaluateFn, validateCalculusConfig, computeCalculusSummary, analyzeSeries } from './math/calculus';
export { validateMatrixConfig, analyzeMatrix2x2, generateRowReductionSteps } from './math/matrix';
export { validateComplexConfig, computeRoots, analyzeComplex } from './math/complex';

export const MATH_PLAYGROUNDS: readonly PlaygroundDefinition<any>[] = [
  CALCULUS_PLAYGROUND_DEF,
  MATRIX_PLAYGROUND_DEF,
  COMPLEX_PLAYGROUND_DEF
];

registerDomainPlaygrounds(MATH_PLAYGROUNDS);
