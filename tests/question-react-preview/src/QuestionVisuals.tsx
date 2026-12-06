import { useId } from 'react';
import { CrystalLattice } from './CrystalLattice';
import { FlowchartTrace } from './ExplanationTools';
import { RegisterAddition } from './RegisterAddition';
import { EpsilonDeltaPlot, QuadraticPlot, RiemannSumPlot } from './PlotVisuals';
import type { Sampling } from './PlotVisuals';
type Visual =
  | { id: 'quadratic'; constant: number }
  | { id: 'epsilon-delta'; center: number; offset: number; epsilon: number; delta: number }
  | { id: 'riemann-sum'; partitions: number; sample: Sampling }
  | { id: 'crystal-lattice'; structure: 'bcc' }
  | { id: 'flowchart-trace'; input: number }
  | { id: 'register-addition'; left: number; right: number };

function between(value: unknown, min: number, max: number): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= min && value <= max;
}

export function readVisual(value: unknown): Visual | undefined {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return;
  const spec = value as Record<string, unknown>;
  const { id } = spec;
  switch (id) {
    case 'quadratic': {
      const { constant } = spec;
      if (between(constant, 1, 9)) return { id, constant };
      break;
    }
    case 'epsilon-delta': {
      const { center, offset, epsilon, delta } = spec;
      if (between(center, -10, 10) && between(offset, -10, 10) &&
          between(epsilon, .1, 2) && between(delta, .1, 2)) return { id, center, offset, epsilon, delta };
      break;
    }
    case 'riemann-sum': {
      const { partitions, sample } = spec;
      if (between(partitions, 2, 24) && Number.isInteger(partitions) &&
          (sample === 'left' || sample === 'midpoint' || sample === 'right')) return { id, partitions, sample };
      break;
    }
    case 'crystal-lattice':
      if (spec.structure === 'bcc') return { id, structure: spec.structure };
      break;
    case 'flowchart-trace': {
      const { input } = spec;
      if (between(input, 1, 8) && Number.isInteger(input)) return { id, input };
      break;
    }
    case 'register-addition': {
      const { left, right } = spec;
      if (between(left, -128, 127) && between(right, -128, 127) &&
          Number.isInteger(left) && Number.isInteger(right)) return { id, left, right };
      break;
    }
  }
}

const titles: Record<Visual['id'], string> = {
  quadratic: 'Quadratic graph',
  'epsilon-delta': 'Epsilon and delta',
  'riemann-sum': 'Riemann sum explorer',
  'crystal-lattice': 'Crystal lattice',
  'flowchart-trace': 'Flowchart trace',
  'register-addition': 'Register sandbox'
};

function VisualContent({ visual }: { visual: Visual }) {
  switch (visual.id) {
    case 'quadratic': return <QuadraticPlot constant={visual.constant} />;
    case 'epsilon-delta': return <EpsilonDeltaPlot {...visual} />;
    case 'riemann-sum': return <RiemannSumPlot {...visual} />;
    case 'crystal-lattice': return <CrystalLattice structure={visual.structure} />;
    case 'flowchart-trace': return <FlowchartTrace input={visual.input} />;
    case 'register-addition': return <RegisterAddition left={visual.left} right={visual.right} />;
  }
}

export function QuestionVisual({ visual, paused }: { visual: Visual; paused: boolean }) {
  const title = useId();
  return <aside className="question-visual" aria-labelledby={title} data-visual={visual.id}>
    <h2 id={title}>{titles[visual.id]}</h2>
    <div className="visual-body" inert={paused}><VisualContent visual={visual} /></div>
  </aside>;
}
