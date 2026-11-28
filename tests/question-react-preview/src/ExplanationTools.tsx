import { useState } from 'react';
import type { ReactNode } from 'react';
import { BranchingFlowchart } from './BranchingFlowchart';
import type { FlowchartNode } from './BranchingFlowchart';

function StepWalkthrough<Step extends { label: string; note: string }>({
  steps, renderStep, describeStep
}: {
  steps: readonly [Step, ...Step[]];
  renderStep: (step: Step) => ReactNode;
  describeStep?: (step: Step) => string;
}) {
  const [index, setIndex] = useState(0);
  const step = steps[index];
  const first = index === 0;
  const last = index === steps.length - 1;

  return <div className="step-walkthrough">
    <div className="step-controls" role="group" aria-label="Walkthrough controls">
      <button type="button" className="pill" aria-disabled={first} aria-label="Previous step"
        onClick={() => setIndex(current => Math.max(0, current - 1))}>Back</button>
      <button type="button" className="pill" aria-disabled={last} aria-label="Next step"
        onClick={() => setIndex(current => Math.min(steps.length - 1, current + 1))}>Next</button>
      <button type="button" className="pill" aria-disabled={first} aria-label="Restart walkthrough"
        onClick={() => setIndex(0)}>Restart</button>
    </div>
    <p className="step-position">Step {index + 1} of {steps.length}</p>
    <p className="step-name">{step.label}</p>
    <p>{step.note}</p>
    <span className="sr-only" aria-live="polite" aria-atomic="true">
      Step {index + 1} of {steps.length}. {step.label}. {step.note} {describeStep?.(step)}
    </span>
    {renderStep(step)}
  </div>;
}

type TraceState = { n: number | null; i: number | null; total: number | null };
type TraceStep = TraceState & { node: FlowchartNode; label: string; note: string };

function trace(input: number) {
  let state: TraceState = { n: null, i: null, total: null };
  const steps: [TraceStep, ...TraceStep[]] = [
    { ...state, node: 'start', label: 'Start', note: 'The values have not been set yet.' }
  ];
  const addStep = (node: FlowchartNode, label: string, note: string) => steps.push({ ...state, node, label, note });
  state = { ...state, n: input };
  addStep('input', 'Enter n', `Read ${input} as the input.`);
  state = { n: input, i: 1, total: 0 };
  addStep('initialize', 'Initialize the values', 'Set total to 0 and i to 1.');
  addStep('resume', 'Connector A', 'Continue to the decision box.');
  let total = 0;
  for (let i = 1; i <= input; i++) {
    addStep('decision', 'Decision · Yes', `${i} ≤ ${input}, so take the Yes branch.`);
    const previousTotal = total;
    total += i;
    state = { ...state, total };
    addStep('add', 'Add i to total', `${previousTotal} + ${i} = ${total}.`);
    state = { ...state, i: i + 1 };
    addStep('increment', 'Increment i', `Increase i from ${i} to ${i + 1}.`);
    addStep('repeat', 'Return to A', 'Follow the matching connector back to the decision.');
    addStep('resume', 'Connector A', 'Test the updated value of i.');
  }
  addStep('decision', 'Decision · No', `${input + 1} is greater than ${input}, so exit the loop.`);
  addStep('output', 'Print total', `The output is ${total}.`);
  addStep('end', 'End', 'The flowchart is complete.');
  return steps;
}

export function FlowchartTrace({ input }: { input: number }) {
  return <StepWalkthrough steps={trace(input)}
    describeStep={({ n, i, total }) => `n: ${n ?? 'unset'}, i: ${i ?? 'unset'}, total: ${total ?? 'unset'}.`}
    renderStep={({ node, n, i, total }) => <>
      <dl className="trace-values" aria-label="Current values">
        <div><dt>n</dt><dd>{n ?? '—'}</dd></div>
        <div><dt>i</dt><dd>{i ?? '—'}</dd></div>
        <div><dt>total</dt><dd>{total ?? '—'}</dd></div>
      </dl>
      <BranchingFlowchart active={node} />
    </>} />;
}
