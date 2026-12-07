import type { PlaygroundDefinition } from '../types';
import { registerDomainPlaygrounds } from './registerDomain';
import { CS_EXECUTION_DEF } from './cs/executionLab';
import { CIRCULAR_BUFFER_DEF } from './cs/ringBuffer';

export { validateCsExecutionConfig, buildExecutionTrace } from './cs/executionLab';
export { validateCircularBufferConfig, stepEnqueue, stepDequeue } from './cs/ringBuffer';

export const CS_PLAYGROUNDS: readonly PlaygroundDefinition<any>[] = [
  CS_EXECUTION_DEF,
  CIRCULAR_BUFFER_DEF
];

registerDomainPlaygrounds(CS_PLAYGROUNDS);
