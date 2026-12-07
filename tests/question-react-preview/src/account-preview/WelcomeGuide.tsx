import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Compass, Layers, Lightbulb } from 'lucide-react';

export interface MoraWelcomeGuideProps {
  name?: string;
  step?: number;
  onStepChange?: (step: number) => void;
  onFinish: () => void;
  onSkip: () => void;
}

const WELCOME_SLIDES = [
  {
    id: 'semester',
    title: 'Join your semester & modules',
    description:
      'Open Modules, pick your semester (e.g. Semester 1), and click Join Semester — or tap Join & Enroll on any subject to unlock it in one step.',
    steps: ['Modules', 'Pick Semester', 'Join & Enroll'],
    Icon: Compass
  },
  {
    id: 'paths',
    title: 'Follow Topic Mastery or Exam Archives',
    description:
      'Tap any platform along a module’s Topic Mastery path for focused practice, or switch to Exam Archives for timed past papers.',
    steps: ['Topic Mastery', 'Past Papers', 'Mixed Practice'],
    Icon: Layers
  },
  {
    id: 'walkthroughs',
    title: 'Answer, check & explore visual labs',
    description:
      'Pick an option and press Check for instant feedback. After checking, unlock official step-by-step walkthroughs and interactive simulations.',
    steps: ['Select & Check', 'Official Walkthrough', 'Interactive Labs'],
    Icon: CheckCircle2
  },
  {
    id: 'januda',
    title: 'Meet Januda Ayya, your study tutor',
    description:
      'Stuck on a tricky step? Open Get help or click Januda Ayya for progressive hints, concept breakdowns, and guided explanations.',
    steps: ['Progressive Hints', 'Concept Check', 'Docked Tutor'],
    Icon: Lightbulb
  },
  {
    id: 'smart',
    title: 'Smart Practice — effortless revision',
    description:
      'As you practise, Mora quietly gathers wrong and flagged questions under You → Smart Practice so you can review weak spots whenever you’re ready.',
    steps: ['Flagged Qs', 'Weak Topics', 'You → Smart Practice'],
    Icon: CheckCircle2
  }
] as const;

export function MoraWelcomeGuide({ name, step, onStepChange, onFinish, onSkip }: MoraWelcomeGuideProps) {
  const clamp = (value: number) => Math.max(0, Math.min(WELCOME_SLIDES.length - 1, Math.trunc(value)));
  const [internalStep, setInternalStep] = useState(() => clamp(step ?? 0));
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    cardRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (typeof step === 'number' && Number.isFinite(step)) {
      setInternalStep(clamp(step));
    }
  }, [step]);

  const current = typeof step === 'number' && Number.isFinite(step) ? clamp(step) : internalStep;
  const slide = WELCOME_SLIDES[current];
  const SlideIcon = slide.Icon;
  const cleanName = typeof name === 'string' ? name.trim() : '';
  const heading =
    current === 0 && cleanName && cleanName.toLowerCase() !== 'guest'
      ? `Welcome to Mora, ${cleanName}`
      : slide.title;
  const isLast = current === WELCOME_SLIDES.length - 1;
  const pct = Math.round(((current + 1) / WELCOME_SLIDES.length) * 100);

  function goTo(next: number) {
    const target = clamp(next);
    setInternalStep(target);
    onStepChange?.(target);
  }

  return (
    <div
      ref={cardRef}
      tabIndex={-1}
      className="w-full max-w-[460px] rounded-[20px] border border-[#E5E5E5] bg-white p-6 sm:p-7 text-[#191919] shadow-[0_20px_48px_rgba(15,23,42,0.16)] outline-none"
    >
      {/* Brilliant-style top green progress bar */}
      <div className="h-1.5 w-full rounded-full bg-[#EFEFF1] overflow-hidden mb-4" aria-hidden="true">
        <div
          className="h-full rounded-full bg-[#28CC75] transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="flex items-center justify-between gap-3 mb-4">
        <span className="text-[11px] leading-[14px] font-bold tracking-[0.06em] uppercase text-[#3B5BFF]">
          Januda’s tour · {current + 1} of {WELCOME_SLIDES.length}
        </span>
        <button
          type="button"
          onClick={onSkip}
          className="min-h-[36px] px-3 rounded-lg text-[13px] leading-[18px] font-medium text-[#666666] hover:bg-[#F7F7F8] hover:text-[#191919] transition-colors shrink-0 cursor-pointer"
        >
          Skip
        </button>
      </div>

      {/* Visual workflow stage with Januda peeking beside the card */}
      <div className="rounded-2xl border border-[#E5E5E5] bg-[#F7F7F8] p-4 mb-5">
        <div className="flex items-center gap-3.5">
          <img
            src="/assets/mascot/v1/mascot.svg"
            alt=""
            width={52}
            height={52}
            className="w-[52px] h-[52px] rounded-2xl bg-white border border-[#E5E5E5] p-1.5 shrink-0"
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 text-[12px] font-bold text-[#191919] mb-2">
              <SlideIcon className="w-4 h-4 text-[#3B5BFF] shrink-0" aria-hidden="true" />
              <span>{slide.title}</span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {slide.steps.map((label, idx) => (
                <span
                  key={label}
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold border ${
                    idx === slide.steps.length - 1
                      ? 'bg-[#E9FBF0] border-[#BBF7D0] text-[#14532D]'
                      : 'bg-white border-[#E5E5E5] text-[#475569]'
                  }`}
                >
                  {idx > 0 ? '→ ' : ''}
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <h2 className="text-[22px] leading-[29px] font-bold tracking-[-0.015em] text-[#191919]">
        {heading}
      </h2>
      <p className="text-[15px] leading-[23px] text-[#666666] mt-2">
        {slide.description}
      </p>

      <div className="mt-6 pt-4 border-t border-[#E5E5E5] flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5" role="tablist" aria-label="Quick guide steps">
          {WELCOME_SLIDES.map((item, index) => {
            const active = index === current;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Step ${index + 1}`}
                onClick={() => goTo(index)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  active ? 'w-6 bg-[#3B5BFF]' : 'w-2 bg-[#E5E5E5] hover:bg-[#CCCCCC]'
                }`}
              />
            );
          })}
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          {current > 0 && (
            <button
              type="button"
              onClick={() => goTo(current - 1)}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-xl border border-[#E5E5E5] bg-white text-[14px] leading-[20px] font-semibold text-[#191919] hover:bg-[#F7F7F8] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => (isLast ? onFinish() : goTo(current + 1))}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 rounded-xl bg-[#3B5BFF] border-b-[3px] border-[#253ECC] text-[14px] leading-[20px] font-bold text-white hover:brightness-105 active:translate-y-[1px] transition-all cursor-pointer"
          >
            <span>{isLast ? 'Start learning' : 'Next'}</span>
            {!isLast && <ArrowRight className="w-4 h-4" aria-hidden="true" />}
          </button>
        </div>
      </div>
    </div>
  );
}
