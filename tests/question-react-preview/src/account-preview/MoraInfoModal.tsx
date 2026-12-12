import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  ChevronDown,
  Compass,
  Download,
  GraduationCap,
  Keyboard,
  Send,
  ShieldCheck,
  X
} from 'lucide-react';

export type InfoModalTab = 'about' | 'help';
export type ReportCategory = 'wrong_answer' | 'bug' | 'suggestion';

export interface MoraInfoModalProps {
  initialTab?: InfoModalTab;
  signedIn: boolean;
  appVersion: string;
  contextLabel?: string;
  canInstall?: boolean;
  onClose: () => void;
  onInstall?: () => void;
  onReplayTour?: () => void;
  onSignIn?: () => void;
  onSubmitReport?: (payload: { category: ReportCategory; message: string }) => Promise<void>;
}

const HELP_FAQS = [
  {
    id: 'uom-email',
    q: 'Why do I need an @uom.lk email?',
    a: 'Mora is 100% free exclusively for University of Moratuwa undergraduates right now. Verifying your @uom.lk address keeps Batch Leagues fair and prevents bot abuse.'
  },
  {
    id: 'google-link',
    q: 'Can I sign in with my personal Google account?',
    a: 'Yes — either start with Continue with Google and verify your @uom.lk email once with a 6-digit code, or sign in with @uom.lk and link Google anytime under You → Settings.'
  },
  {
    id: 'smart-practice',
    q: 'How does Smart Practice choose questions?',
    a: 'Smart Practice ranks topics where you have missed or flagged questions highest, then gradually lowers priority as you answer them correctly.'
  },
  {
    id: 'leaderboards',
    q: 'How do Batch League & Semester rankings work?',
    a: 'Batch League compares verified students in your intake batch; Semester All-Time spans all batches in a semester’s modules. Accuracy boards require 10+ automatic questions, and visibility is opt-in under You → Settings.'
  },
  {
    id: 'offline',
    q: 'Can I practise offline without mobile data?',
    a: 'Yes. Open any module and download it for offline use. Your answers queue locally and sync automatically the next time you reconnect.'
  },
  {
    id: 'manual-score',
    q: 'Why aren’t written/manual questions counted in my % accuracy?',
    a: 'Self-marked written practice is tracked separately from automatically graded MCQs so your accuracy percentage stays objective and comparable.'
  }
] as const;

const REPORT_CATEGORIES: { id: ReportCategory; label: string }[] = [
  { id: 'wrong_answer', label: 'Wrong answer' },
  { id: 'bug', label: 'Bug' },
  { id: 'suggestion', label: 'Suggestion' }
];

export const MoraInfoModal: React.FC<MoraInfoModalProps> = ({
  initialTab = 'about',
  signedIn,
  appVersion,
  contextLabel,
  canInstall = false,
  onClose,
  onInstall,
  onReplayTour,
  onSignIn,
  onSubmitReport
}) => {
  const mode: InfoModalTab = initialTab === 'help' ? 'help' : 'about';
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const [category, setCategory] = useState<ReportCategory>('wrong_answer');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [reportError, setReportError] = useState<string | null>(null);
  const [reportSuccess, setReportSuccess] = useState<string | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting || !onSubmitReport) return;
    const trimmed = message.trim();
    if (trimmed.length < 5) {
      setReportSuccess(null);
      setReportError('Please enter at least a short description (5+ characters).');
      return;
    }
    setReportError(null);
    setReportSuccess(null);
    setSubmitting(true);
    try {
      await onSubmitReport({ category, message: trimmed });
      setMessage('');
      setReportSuccess('Thanks! Your report was sent to CJay.');
    } catch (err) {
      setReportError(err instanceof Error ? err.message : 'Could not send report. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="mora-backdrop fixed inset-0 z-50 bg-[#140404]/30 backdrop-blur-[5px] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="mora-info-modal-title"
        data-mora-info-modal={mode}
        onClick={(e) => e.stopPropagation()}
        className="mora-modal-pop relative w-full max-w-[640px] max-h-[88vh] overflow-y-auto rounded-[30px] bg-[#FFFFFF] border border-[rgba(20,4,4,0.08)] shadow-[0_24px_64px_rgba(20,4,4,0.14)] px-6 pt-9 pb-7 sm:px-12 sm:pt-10 sm:pb-8 my-auto"
      >
        {/* Minimal Close Button (exact JoinSemesterModal style) */}
        <button
          type="button"
          data-info-close=""
          onClick={onClose}
          aria-label="Close"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white hover:bg-[#F3F4F6] border border-transparent hover:border-[#EFEFF2] flex items-center justify-center text-[rgba(20,4,4,0.45)] hover:text-[#140404] transition-all cursor-pointer"
        >
          <X className="w-4 h-4 stroke-[2.2]" aria-hidden="true" />
        </button>

        {/* Symmetric Centered Content Column */}
        <div className="w-full max-w-[468px] mx-auto flex flex-col items-center">
          {/* Centered Header: Framed Mora Crest Emblem + Emerald Pill + Heading */}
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
              <span>{mode === 'about' ? '100% Free for UoM Undergraduates' : 'Mora Support & Feedback'}</span>
            </span>

            <h2
              id="mora-info-modal-title"
              className="text-[25px] sm:text-[29px] font-semibold tracking-[-0.65px] leading-[1.18] text-[#140404]"
            >
              {mode === 'about' ? 'Built to understand, not just memorise' : 'Help & Feedback'}
            </h2>
          </div>

          {mode === 'about' ? (
            /* ===============================================================
               ABOUT CONTENT
            =============================================================== */
            <div className="my-6 w-full space-y-2.5">
              <div className="rounded-2xl bg-white border border-[#EFEFF2] px-4 py-4 flex items-start gap-3.5 text-left">
                <span
                  className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 border mt-0.5"
                  style={{ backgroundColor: '#F5F1FF', borderColor: '#7C5DFA1F' }}
                >
                  <GraduationCap className="w-4 h-4 stroke-[2.2]" style={{ color: '#7C5DFA' }} aria-hidden="true" />
                </span>
                <div className="space-y-2 text-[13.5px] leading-[1.6] text-[#140404]/90">
                  <p>
                    Hi, I&rsquo;m <strong className="font-semibold text-[#140404]">Janupa Samaranayake (CJay)</strong>, a{' '}
                    <strong className="font-semibold text-[#140404]">Batch 24 Mechanical Engineering (Mechatronics)</strong>{' '}
                    student at the <strong className="font-semibold text-[#140404]">Faculty of Engineering, University of Moratuwa</strong>.
                  </p>
                  <p>
                    I built Mora to help fellow undergrads genuinely grasp the underlying idea behind each topic rather
                    than just memorising past-paper answers &mdash; and to make learning actually fun along the way.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-[#EFEFF2] px-4 py-3.5 flex items-start gap-3.5 text-left">
                <span
                  className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 border mt-0.5"
                  style={{ backgroundColor: '#F0FBF4', borderColor: '#008A5E1F' }}
                >
                  <ShieldCheck className="w-4 h-4 stroke-[2.2]" style={{ color: '#008A5E' }} aria-hidden="true" />
                </span>
                <div className="text-[13px] leading-[1.55] text-[#140404]/85">
                  <div className="font-semibold text-[#140404] mb-0.5">100% for UoM undergraduates &amp; private by default</div>
                  Free for verified <code className="font-mono text-[11.5px] text-[#140404]">@uom.lk</code> students. Your
                  study progress stays private, and leaderboard visibility is completely opt-in under Settings.
                </div>
              </div>

              {/* Action Row */}
              <div className="w-full flex flex-col items-center gap-3 pt-3">
                <div className={`w-full grid gap-2.5 sm:gap-3 ${canInstall && onInstall ? 'grid-cols-1 min-[440px]:grid-cols-2' : 'grid-cols-1'}`}>
                  {canInstall && onInstall ? (
                    <button
                      type="button"
                      onClick={onInstall}
                      className="group w-full py-3.5 px-5 rounded-[54px] bg-[#140404] hover:bg-[#221313] active:scale-[0.99] text-white text-[13.5px] font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shadow-[0_6px_18px_rgba(20,4,4,0.12)] transition-all cursor-pointer"
                    >
                      <Download className="w-4 h-4 text-[#2ac852]" aria-hidden="true" />
                      <span>Install app</span>
                    </button>
                  ) : null}
                  <button
                    type="button"
                    onClick={onClose}
                    className={`w-full py-3.5 px-5 rounded-[54px] text-[13.5px] font-semibold whitespace-nowrap transition-all cursor-pointer ${
                      canInstall && onInstall
                        ? 'bg-white border border-[#E2E4E9] hover:border-[#140404] hover:bg-[#FAFAFB] text-[#140404]'
                        : 'bg-[#140404] hover:bg-[#221313] text-white shadow-[0_6px_18px_rgba(20,4,4,0.12)]'
                    }`}
                  >
                    Got it
                  </button>
                </div>
                <span className="text-[11.5px] font-medium text-[rgba(20,4,4,0.42)] tabular-nums">
                  Mora Quiz &middot; {appVersion}
                </span>
              </div>
            </div>
          ) : (
            /* ===============================================================
               HELP CONTENT
            =============================================================== */
            <div className="my-6 w-full space-y-4 text-left">
              {/* Quick Actions */}
              {(onReplayTour || (canInstall && onInstall)) && (
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {onReplayTour ? (
                    <button
                      type="button"
                      data-help-replay-tour=""
                      onClick={onReplayTour}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[54px] bg-white border border-[#E2E4E9] hover:border-[#140404] text-xs font-medium text-[#140404] transition-colors cursor-pointer"
                    >
                      <Compass className="w-3.5 h-3.5 text-[#008A5E]" aria-hidden="true" />
                      <span>Replay guided tour</span>
                    </button>
                  ) : null}
                  {canInstall && onInstall ? (
                    <button
                      type="button"
                      onClick={onInstall}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[54px] bg-white border border-[#E2E4E9] hover:border-[#140404] text-xs font-medium text-[#140404] transition-colors cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5 text-[#2563EB]" aria-hidden="true" />
                      <span>Install app</span>
                    </button>
                  ) : null}
                </div>
              )}

              {/* In-App Report a Bug / Wrong Answer Form */}
              <section className="rounded-2xl bg-white border border-[#EFEFF2] p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[13.5px] font-semibold text-[#140404]">Report a bug or wrong answer</h3>
                  {contextLabel ? (
                    <span className="px-2.5 py-0.5 rounded-[54px] bg-[#FAFAFB] border border-[#EFEFF2] text-[11px] font-medium text-[rgba(20,4,4,0.55)]">
                      {contextLabel}
                    </span>
                  ) : null}
                </div>

                {signedIn ? (
                  <form onSubmit={handleSubmit} className="space-y-3">
                    <div className="flex flex-wrap gap-1.5">
                      {REPORT_CATEGORIES.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          data-report-category={item.id}
                          aria-pressed={category === item.id}
                          onClick={() => setCategory(item.id)}
                          className={`px-3 py-1.5 rounded-[54px] text-xs font-medium border transition-colors cursor-pointer ${
                            category === item.id
                              ? 'bg-[#140404] border-[#140404] text-white'
                              : 'bg-white border-[#E2E4E9] text-[#454545] hover:border-[#140404]'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>

                    <textarea
                      rows={3}
                      maxLength={1500}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={
                        category === 'wrong_answer'
                          ? 'Mention the module, paper/unit, and question number or wording…'
                          : category === 'bug'
                          ? 'What happened and what did you expect to see?'
                          : 'Share an idea that would make Mora better…'
                      }
                      className="w-full rounded-2xl bg-[#FAFAFB] border border-[#E2E4E9] focus:border-[#15B441] focus:ring-2 focus:ring-[#2ac852]/15 focus:bg-white focus:outline-none px-3.5 py-2.5 text-sm text-[#140404] placeholder:text-[rgba(20,4,4,0.38)] resize-y transition-colors"
                    />

                    {reportError ? (
                      <div role="alert" className="rounded-xl bg-[#FFF1EE] border border-[#E55F45]/30 px-3 py-2 flex items-start gap-2 text-xs text-[#C43939]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{reportError}</span>
                      </div>
                    ) : null}

                    {reportSuccess ? (
                      <div role="status" className="rounded-xl bg-[#F0FBF4] border border-[#D4F5DD] px-3 py-2 flex items-start gap-2 text-xs text-[#008A5E]">
                        <Check className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{reportSuccess}</span>
                      </div>
                    ) : null}

                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] text-[rgba(20,4,4,0.45)] tabular-nums">
                        {message.trim().length}/1500
                      </span>
                      <button
                        type="submit"
                        data-report-submit=""
                        disabled={submitting}
                        className="group inline-flex items-center gap-1.5 px-5 py-2.5 rounded-[54px] bg-[#140404] hover:bg-[#221313] disabled:opacity-60 text-white text-xs font-semibold shadow-[0_6px_18px_rgba(20,4,4,0.12)] transition-all cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5 text-[#2ac852]" aria-hidden="true" />
                        <span>{submitting ? 'Sending…' : 'Send report'}</span>
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[rgba(20,4,4,0.6)]">
                    <span>Sign in with your verified UoM account to submit reports.</span>
                    {onSignIn ? (
                      <button
                        type="button"
                        onClick={onSignIn}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[54px] bg-[#140404] text-white text-xs font-semibold hover:bg-[#221313] cursor-pointer"
                      >
                        <span>Sign in</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#2ac852]" aria-hidden="true" />
                      </button>
                    ) : null}
                  </div>
                )}
              </section>

              {/* Collapsible FAQs */}
              <section className="space-y-2">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[rgba(20,4,4,0.44)] px-1">
                  Common questions
                </h3>
                <div className="space-y-2">
                  {HELP_FAQS.map((item) => {
                    const isOpen = openFaq === item.id;
                    return (
                      <div key={item.id} className="rounded-2xl bg-white border border-[#EFEFF2] overflow-hidden">
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setOpenFaq(isOpen ? null : item.id)}
                          className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 text-[13px] font-medium text-[#140404] hover:bg-[#FAFAFB] transition-colors cursor-pointer"
                        >
                          <span>{item.q}</span>
                          <ChevronDown
                            className={`w-4 h-4 shrink-0 text-[rgba(20,4,4,0.45)] transition-transform duration-150 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                        {isOpen ? (
                          <div className="px-4 pb-3.5 text-xs leading-relaxed text-[rgba(20,4,4,0.62)]">
                            {item.a}
                          </div>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Desktop Keyboard Shortcuts */}
              <div className="hidden sm:flex items-center justify-between gap-3 rounded-2xl bg-white border border-[#EFEFF2] px-4 py-2.5 text-[11.5px] text-[rgba(20,4,4,0.6)]">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#140404]">
                  <Keyboard className="w-3.5 h-3.5 text-[rgba(20,4,4,0.5)]" aria-hidden="true" />
                  <span>Quiz shortcuts</span>
                </span>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span><kbd className="px-1.5 py-0.5 rounded bg-[#FAFAFB] border border-[#E2E4E9] font-mono text-[10px] text-[#140404]">1–4</kbd> Select</span>
                  <span><kbd className="px-1.5 py-0.5 rounded bg-[#FAFAFB] border border-[#E2E4E9] font-mono text-[10px] text-[#140404]">Enter</kbd> Check / Next</span>
                  <span><kbd className="px-1.5 py-0.5 rounded bg-[#FAFAFB] border border-[#E2E4E9] font-mono text-[10px] text-[#140404]">F</kbd> Flag</span>
                  <span><kbd className="px-1.5 py-0.5 rounded bg-[#FAFAFB] border border-[#E2E4E9] font-mono text-[10px] text-[#140404]">P</kbd> Pause</span>
                </div>
              </div>

              <div className="flex justify-center pt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-1.5 rounded-[54px] text-[12.5px] font-medium text-[rgba(20,4,4,0.44)] hover:text-[#140404] transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
