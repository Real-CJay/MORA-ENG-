import React, { useEffect, useState } from 'react';
import {
  X,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Zap,
  Bookmark
} from 'lucide-react';

export type GuestPromptReason = 'join-semester' | 'quiz-complete' | 'you' | 'settings';

export interface GuestAccountPromptProps {
  /** Controls visibility of the prompt */
  isOpen: boolean;
  /** Context that triggered the prompt */
  reason?: GuestPromptReason;
  /** Optional custom heading override */
  title?: string;
  /** Optional custom subtitle override */
  subtitle?: string;
  /** Optional custom emerald pill badge override */
  badge?: string;
  /** Render the centered card inline (no fixed backdrop, close button, or Maybe later) */
  inline?: boolean;
  /** Invoked when closing via X, backdrop click, Escape, or "Maybe later" */
  onClose?: () => void;
  /** Invoked when clicking the primary "Create free account" CTA */
  onCreateAccount?: () => void;
  /** Invoked when clicking the secondary "Sign in" button */
  onSignIn?: () => void;
}

const MODAL_BENEFITS = [
  {
    id: 'coverage',
    label: 'Save quiz scores, coverage & full past paper history',
    icon: CheckCircle2,
    iconColor: '#008A5E',
    iconBg: '#F0FBF4'
  },
  {
    id: 'smart-practice',
    label: 'Smart Practice targeting your weakest topics first',
    icon: Sparkles,
    iconColor: '#7C5DFA',
    iconBg: '#F5F1FF'
  },
  {
    id: 'streaks',
    label: 'Daily streaks, achievements & Batch League rankings',
    icon: Zap,
    iconColor: '#C2820A',
    iconBg: '#FFFBEB'
  },
  {
    id: 'sync',
    label: 'Sync flagged questions & modules across devices',
    icon: Bookmark,
    iconColor: '#2563EB',
    iconBg: '#EFF6FF'
  }
] as const;

const COPY_BY_REASON: Record<GuestPromptReason, { badge: string; title: string; subtitle: string }> = {
  'join-semester': {
    badge: 'Free for UoM undergraduates',
    title: 'Join your semester on MORA',
    subtitle: 'Create a free account to enrol in semesters and keep all your modules in one place.'
  },
  'quiz-complete': {
    badge: 'Quiz complete',
    title: 'Save your score & unlock full insights',
    subtitle: 'Create a free account to keep your progress — your practice from this session transfers automatically.'
  },
  you: {
    badge: 'Free for UoM undergraduates',
    title: 'Track your progress on MORA',
    subtitle: 'Create a free account to unlock your personal study dashboard and keep everything synced.'
  },
  settings: {
    badge: 'Free for UoM undergraduates',
    title: 'Sign in to manage Settings',
    subtitle: 'Create a free account to unlock your personal study dashboard and keep everything synced.'
  }
};

export const GuestAccountPrompt: React.FC<GuestAccountPromptProps> = ({
  isOpen,
  reason = 'join-semester',
  title,
  subtitle,
  badge,
  inline = false,
  onClose,
  onCreateAccount,
  onSignIn
}) => {
  const [checkedCount, setCheckedCount] = useState<number>(0);

  // Dismiss cleanly when pressing Escape (modal mode only)
  useEffect(() => {
    if (!isOpen || inline || !onClose) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, inline, onClose]);

  // Sequential one-by-one check-off animation when the prompt opens
  useEffect(() => {
    if (!isOpen) {
      setCheckedCount(0);
      return;
    }

    setCheckedCount(0);
    const timers = MODAL_BENEFITS.map((_, idx) =>
      window.setTimeout(() => {
        setCheckedCount(idx + 1);
      }, 850 + idx * 750)
    );

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [isOpen, reason]);

  if (!isOpen) return null;

  const defaults = COPY_BY_REASON[reason] ?? COPY_BY_REASON['join-semester'];
  const resolvedBadge = badge ?? defaults.badge;
  const resolvedTitle = title ?? defaults.title;
  const resolvedSubtitle = subtitle ?? defaults.subtitle;
  const showClose = !inline && Boolean(onClose);

  const card = (
    <div
      role="dialog"
      aria-modal={inline ? 'false' : 'true'}
      aria-labelledby="join-semester-modal-title"
      onClick={(e) => e.stopPropagation()}
      className="mora-modal-pop relative w-full max-w-[640px] rounded-[30px] bg-[#FFFFFF] border border-[rgba(20,4,4,0.08)] shadow-[0_24px_64px_rgba(20,4,4,0.14)] px-6 pt-9 pb-7 sm:px-12 sm:pt-10 sm:pb-8 my-auto"
    >
      {/* Minimal Close Button */}
      {showClose && (
        <button
          type="button"
          data-guest-prompt-close=""
          onClick={onClose}
          aria-label="Close"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white hover:bg-[#F3F4F6] border border-transparent hover:border-[#EFEFF2] flex items-center justify-center text-[rgba(20,4,4,0.45)] hover:text-[#140404] transition-all cursor-pointer"
        >
          <X className="w-4 h-4 stroke-[2.2]" aria-hidden="true" />
        </button>
      )}

      {/* Symmetric Centered Content Column */}
      <div className="w-full max-w-[468px] mx-auto flex flex-col items-center">
        {/* Centered Header: Framed Emblem + Badge + Title */}
        <div className="flex flex-col items-center text-center">
          <div className="mb-4 w-14 h-14 rounded-2xl bg-white border border-[#EFEFF2] shadow-[0_2px_10px_rgba(20,4,4,0.03)] flex items-center justify-center">
            <img
              src="/assets/mora-design/v1/activity-crest.webp"
              alt="MORA"
              width={32}
              height={32}
              className="w-8 h-8 object-contain"
            />
          </div>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[54px] bg-[#F0FBF4] border border-[#D4F5DD] text-[#008A5E] text-[11px] font-semibold tracking-[0.01em] mb-3.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1EA846]" />
            <span>{resolvedBadge}</span>
          </span>

          <h2
            id="join-semester-modal-title"
            className="text-[25px] sm:text-[29px] font-semibold tracking-[-0.65px] leading-[1.18] text-[#140404]"
          >
            {resolvedTitle}
          </h2>

          <p className="mt-2 text-[14px] leading-[1.55] text-[rgba(20,4,4,0.52)] max-w-[410px]">
            {resolvedSubtitle}
          </p>
        </div>

        {/* Centered 4x1 Pure White Benefit Rows with Sequential Check-Off Animation */}
        <ul className="my-6 w-full grid grid-cols-1 gap-2.5">
          {MODAL_BENEFITS.map((item, idx) => {
            const Icon = item.icon;
            const isChecked = idx < checkedCount;

            return (
              <li
                key={item.id}
                className={`rounded-2xl bg-white border border-[#EFEFF2] px-4 py-3 flex items-center justify-between gap-3 text-left transition-colors duration-200 ${
                  isChecked ? 'mora-benefit-checked' : ''
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span
                    className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 border transition-transform duration-300 ${
                      isChecked ? 'scale-100' : 'scale-95 opacity-85'
                    }`}
                    style={{
                      backgroundColor: item.iconBg,
                      borderColor: `${item.iconColor}1F`
                    }}
                  >
                    <Icon
                      className="w-4 h-4 stroke-[2.2]"
                      style={{ color: item.iconColor }}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="text-[13.5px] font-medium text-[#140404]/90 leading-snug">
                    {item.label}
                  </span>
                </div>

                {/* Empty White Circle Initially -> Animated Emerald Check Pop */}
                {isChecked ? (
                  <span className="mora-check-pop w-5 h-5 rounded-full bg-[#1EA846] flex items-center justify-center flex-shrink-0 shadow-[0_2px_6px_rgba(30,168,70,0.28)]">
                    <svg
                      viewBox="0 0 14 14"
                      className="w-3 h-3"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M3.2 7.3L5.8 9.9L10.8 4.4"
                        stroke="#FFFFFF"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="mora-check-draw"
                      />
                    </svg>
                  </span>
                ) : (
                  <span
                    aria-hidden="true"
                    className="w-5 h-5 rounded-full bg-white border border-[#E2E4E9] flex-shrink-0"
                  />
                )}
              </li>
            );
          })}
        </ul>

        {/* Side-by-Side Primary & Secondary Pills */}
        <div className="w-full flex flex-col items-center gap-3 pt-1">
          <div className="w-full grid grid-cols-1 min-[440px]:grid-cols-2 gap-2.5 sm:gap-3">
            <button
              type="button"
              data-guest-prompt-signup=""
              data-you-guest-signup={inline ? '' : undefined}
              onClick={onCreateAccount}
              className="group w-full py-3.5 px-3.5 sm:px-6 rounded-[54px] bg-[#140404] hover:bg-[#221313] active:scale-[0.99] text-white text-[13px] sm:text-[14px] font-semibold inline-flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap shadow-[0_6px_18px_rgba(20,4,4,0.12)] hover:shadow-[0_8px_22px_rgba(20,4,4,0.18)] transition-all cursor-pointer"
            >
              <span>Create free account</span>
              <ArrowRight className="w-4 h-4 text-[#2ac852] flex-shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              data-guest-prompt-signin=""
              data-you-guest-signin={inline ? '' : undefined}
              onClick={onSignIn}
              className="w-full py-3.5 px-3.5 sm:px-6 rounded-[54px] bg-white border border-[#E2E4E9] hover:border-[#140404] hover:bg-[#FAFAFB] active:scale-[0.99] text-[#140404] text-[13px] sm:text-[14px] font-medium whitespace-nowrap transition-all cursor-pointer"
            >
              Sign in
            </button>
          </div>

          {showClose && (
            <button
              type="button"
              data-guest-prompt-close=""
              onClick={onClose}
              className="px-4 py-1.5 rounded-[54px] text-[12.5px] font-medium text-[rgba(20,4,4,0.44)] hover:text-[#140404] transition-colors cursor-pointer"
            >
              Maybe later
            </button>
          )}
        </div>
      </div>
    </div>
  );

  if (inline) return card;

  return (
    <div
      className="mora-backdrop fixed inset-0 z-50 bg-[#140404]/30 backdrop-blur-[5px] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      {card}
    </div>
  );
};
