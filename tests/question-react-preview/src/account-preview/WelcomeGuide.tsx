import { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';

export interface MoraWelcomeGuideProps {
  name?: string;
  mode?: 'app-tour' | 'quiz-walkthrough';
  step?: number;
  onStepChange?: (step: number) => void;
  onFinish: () => void;
  onSkip: () => void;
}

/**
 * Lightweight fallback card inside account.min.js if the lazy standalone
 * onboarding bundles (onboarding-tour.min.js / onboarding-quiz.min.js) are
 * unavailable offline. Keeps account.min.js compact for returning users.
 */
export function MoraWelcomeGuide({
  name,
  mode = 'app-tour',
  onFinish,
  onSkip
}: MoraWelcomeGuideProps) {
  const cleanName =
    typeof name === 'string' && name.trim() && name.trim().toLowerCase() !== 'guest'
      ? name.trim()
      : '';
  const isQuiz = mode === 'quiz-walkthrough';

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSkip();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onSkip]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isQuiz ? 'Before your first quiz' : 'Welcome to MORA'}
      className="fixed inset-0 z-50 bg-[#140404]/35 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="relative w-full max-w-[440px] rounded-[28px] bg-white border border-[rgba(20,4,4,0.08)] shadow-2xl p-7 text-center space-y-5">
        <button
          type="button"
          onClick={onSkip}
          aria-label="Close"
          className="absolute top-4 right-4 w-9 h-9 rounded-full hover:bg-[#F3F4F6] flex items-center justify-center text-[rgba(20,4,4,0.48)] hover:text-[#140404] cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex justify-center pt-1">
          <img
            src="/assets/mora-design/v1/mora-crest.webp"
            alt="MORA"
            width={640}
            height={165}
            className="h-7 w-auto object-contain"
          />
        </div>

        <div className="space-y-2">
          <h2 className="text-[24px] font-bold tracking-[-0.5px] text-[#140404]">
            {isQuiz
              ? 'Before your first quiz'
              : cleanName
                ? `Welcome to MORA, ${cleanName}`
                : 'Welcome to MORA'}
          </h2>
          <p className="text-sm leading-relaxed text-[rgba(20,4,4,0.62)]">
            {isQuiz
              ? 'Use the Hint button whenever you get stuck, check answers for instant walkthroughs, and ask Januda Ayya anytime.'
              : 'Pick your semester under Modules, practise past papers by topic or full exam, and let Smart Practice target your weak spots.'}
          </p>
        </div>

        <div className="flex items-center justify-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={onSkip}
            className="px-5 h-11 rounded-[54px] bg-white border border-[#E5E7EB] hover:border-[#140404] text-sm font-medium text-[#140404] cursor-pointer"
          >
            Skip
          </button>
          <button
            type="button"
            onClick={onFinish}
            className="px-6 h-11 rounded-[54px] bg-[#140404] hover:bg-[#221313] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
          >
            <span>{isQuiz ? 'Start quiz' : 'Get started'}</span>
            <ArrowRight className="w-4 h-4 text-[#2ac852]" />
          </button>
        </div>
      </div>
    </div>
  );
}
