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
    id: 'modules',
    title: 'Choose your modules',
    description:
      'Enroll in your semester subjects from Modules, or spin the Home carousel to jump straight into your next topic.',
    badge: 'Modules · Enroll · Home',
    Icon: Compass
  },
  {
    id: 'paths',
    title: 'Practise topics or full papers',
    description:
      "Pick any platform on a module's Topic Mastery path for focused practice, or switch to Exam Archives for timed past papers.",
    badge: 'Topic Mastery · Exam Archives',
    Icon: Layers
  },
  {
    id: 'check',
    title: 'Check answers & get unstuck',
    description:
      'Select an option and press Check. Stuck on a step? Open Get help for progressive hints or ask Januda Ayya to walk through it.',
    badge: 'Select · Check · Get help',
    Icon: Lightbulb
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

  function goTo(next: number) {
    const target = clamp(next);
    setInternalStep(target);
    onStepChange?.(target);
  }

  return (
    <div
      ref={cardRef}
      tabIndex={-1}
      className="w-full max-w-[440px] rounded-[20px] border border-[#E5E5E5] bg-white p-6 sm:p-7 text-[#191919] shadow-[0_20px_48px_rgba(15,23,42,0.16)] outline-none"
    >
      <div className="flex items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-3 min-w-0">
          <img
            src="/assets/mascot/v1/mascot.svg"
            alt=""
            width={40}
            height={40}
            className="w-10 h-10 rounded-xl bg-[#EEF2FF] p-1.5 shrink-0"
          />
          <span className="text-[11px] leading-[14px] font-bold tracking-[0.06em] uppercase text-[#3B5BFF]">
            Quick guide · {current + 1} of {WELCOME_SLIDES.length}
          </span>
        </div>
        <button
          type="button"
          onClick={onSkip}
          className="min-h-[40px] px-3 rounded-lg text-[14px] leading-[20px] font-medium text-[#666666] hover:bg-[#F7F7F8] hover:text-[#191919] transition-colors shrink-0 cursor-pointer"
        >
          Skip
        </button>
      </div>

      <div className="rounded-2xl border border-[#E5E5E5] bg-[#F7F7F8] p-4 mb-5">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white border border-[#E5E5E5] text-[#3B5BFF] shrink-0">
            <SlideIcon className="w-5 h-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#E5E5E5] px-3 py-1 text-[12px] leading-[16px] font-semibold text-[#191919]">
              {isLast && <CheckCircle2 className="w-3.5 h-3.5 text-[#28CC75] shrink-0" aria-hidden="true" />}
              <span>{slide.badge}</span>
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
        <div className="flex items-center gap-2" role="tablist" aria-label="Quick guide steps">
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
