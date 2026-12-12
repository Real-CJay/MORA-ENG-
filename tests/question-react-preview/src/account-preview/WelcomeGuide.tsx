import { MoraFirstTimeDemoHost, type DemoMode } from './FirstTimeDemos';

export interface MoraWelcomeGuideProps {
  name?: string;
  mode?: DemoMode;
  step?: number;
  onStepChange?: (step: number) => void;
  onFinish: () => void;
  onSkip: () => void;
}

export function MoraWelcomeGuide({ name, mode = 'app-tour', onFinish, onSkip }: MoraWelcomeGuideProps) {
  return (
    <MoraFirstTimeDemoHost
      initialMode={mode}
      name={name}
      onFinish={onFinish}
      onSkip={onSkip}
    />
  );
}
