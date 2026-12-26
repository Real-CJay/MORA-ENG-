import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Flag,
  Keyboard,
  Send,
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

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'uom-email',
    question: 'Why do I need an @uom.lk email?',
    answer:
      'MORA is 100% free exclusively for University of Moratuwa undergraduates right now. Verifying your @uom.lk address keeps Batch Leagues fair and prevents bot abuse.'
  },
  {
    id: 'personal-google',
    question: 'Can I sign in with my personal Google account?',
    answer:
      'Yes — either start with Continue with Google and verify your @uom.lk email once with a 6-digit code, or sign in with @uom.lk and link Google anytime under You → Settings.'
  },
  {
    id: 'smart-practice',
    question: 'How does Smart Practice choose questions?',
    answer:
      'Smart Practice looks at your recent attempts, accuracy, and uncovered topics to surface weak areas and frequently missed concepts first, mixing in quick refreshers over time.'
  },
  {
    id: 'rankings',
    question: 'How do Batch League & Semester rankings work?',
    answer:
      'Batch League compares verified students in your intake batch; Semester All-Time spans enrolled modules across batches. Appearing on public leaderboards is completely opt-in under Settings.'
  },
  {
    id: 'offline',
    question: 'Can I practise offline without mobile data?',
    answer:
      'Yes — download any module for offline practice or install MORA as an app. Your answers queue locally and sync automatically once you reconnect.'
  },
  {
    id: 'written-accuracy',
    question: 'Why aren’t written/manual questions counted in my % accuracy?',
    answer:
      'Because written and structured questions are self-checked rather than auto-graded, only objective auto-verified questions factor into your accuracy percentage and mastery ring.'
  }
];

const QUIZ_SHORTCUTS = [
  { keys: '1–4', label: 'Select' },
  { keys: 'Enter', label: 'Check / Next' },
  { keys: 'F', label: 'Flag' },
  { keys: 'P', label: 'Pause' }
];

const REPORT_CATEGORIES: { id: ReportCategory; label: string }[] = [
  { id: 'wrong_answer', label: 'Wrong answer' },
  { id: 'bug', label: 'Bug' },
  { id: 'suggestion', label: 'Suggestion' }
];

const FounderAvatar: React.FC = () => (
  <div className="w-10 h-10 rounded-full bg-[#EAF4FF] border border-[#E6E8EC] flex items-center justify-center overflow-hidden flex-shrink-0">
    <svg viewBox="0 0 56 56" className="w-10 h-10" fill="none" aria-hidden="true">
      <circle cx="28" cy="28" r="28" fill="#EAF4FF" />
      <path d="M13 52C14.5 39 19 32 28 32C37 32 41.5 39 43 52" fill="#008A5E" />
      <path
        d="M17 31C17 19.5 21.5 13 28 13C34.5 13 39 19.5 39 31L36 37H20L17 31Z"
        fill="#00A86B"
      />
      <ellipse cx="28" cy="26.5" rx="7.5" ry="8.5" fill="#141824" />
      <circle cx="25.2" cy="26" r="1.5" fill="#FFFFFF" />
      <circle cx="30.8" cy="26" r="1.5" fill="#FFFFFF" />
    </svg>
  </div>
);

export const MoraInfoModal: React.FC<MoraInfoModalProps> = ({
  initialTab = 'about',
  signedIn,
  appVersion,
  onClose,
  onSignIn,
  onSubmitReport
}) => {
  const [activeTab, setActiveTab] = useState<InfoModalTab>(initialTab === 'help' ? 'help' : 'about');
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);
  const [reportCategory, setReportCategory] = useState<ReportCategory>('wrong_answer');
  const [reportText, setReportText] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [reportError, setReportError] = useState<string | null>(null);
  const [reportSent, setReportSent] = useState<boolean>(false);

  useEffect(() => {
    setActiveTab(initialTab === 'help' ? 'help' : 'about');
    setReportSent(false);
    setReportError(null);
  }, [initialTab]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const handleReportSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting || !onSubmitReport) return;
    const trimmed = reportText.trim();
    if (trimmed.length < 5) {
      setReportSent(false);
      setReportError('Please enter at least a short description (5+ characters).');
      return;
    }
    setReportError(null);
    setReportSent(false);
    setSubmitting(true);
    try {
      await onSubmitReport({
        category: reportCategory,
        message: trimmed
      });
      setReportText('');
      setReportSent(true);
    } catch (err) {
      setReportError(err instanceof Error ? err.message : 'Could not send report. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="mora-ah-backdrop fixed inset-0 z-50 bg-[#140404]/30 backdrop-blur-[5px] flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes moraAhBackdropIn {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
        @keyframes moraAhModalIn {
          0% { opacity: 0; transform: scale(0.96) translateY(10px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes moraAhTabFade {
          0% { opacity: 0; transform: translateY(4px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .mora-ah-backdrop {
          animation: moraAhBackdropIn 0.22s ease-out both;
        }
        .mora-ah-modal {
          animation: moraAhModalIn 0.28s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .mora-ah-tab-panel {
          animation: moraAhTabFade 0.22s ease-out both;
        }
        .mora-ah-scroll::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        .mora-ah-scroll::-webkit-scrollbar-button {
          display: none;
          width: 0;
          height: 0;
        }
        .mora-ah-scroll::-webkit-scrollbar-track {
          background: transparent;
        }
        .mora-ah-scroll::-webkit-scrollbar-thumb {
          background-color: rgba(15, 23, 42, 0.16);
          border-radius: 9999px;
        }
        .mora-ah-scroll::-webkit-scrollbar-thumb:hover {
          background-color: rgba(15, 23, 42, 0.28);
        }
        @supports not selector(::-webkit-scrollbar) {
          .mora-ah-scroll {
            scrollbar-width: thin;
            scrollbar-color: rgba(15, 23, 42, 0.18) transparent;
          }
        }
      `
        }}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="mora-about-help-title"
        data-mora-info-modal={activeTab}
        onClick={(e) => e.stopPropagation()}
        className="mora-ah-modal relative w-full max-w-[620px] max-h-[86vh] rounded-[28px] bg-[#FFFFFF] border border-[rgba(20,4,4,0.08)] shadow-[0_24px_64px_rgba(20,4,4,0.14)] flex flex-col overflow-hidden"
      >
        {/* Pinned Top-Right Close Button */}
        <button
          type="button"
          data-info-close=""
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 sm:top-5 sm:right-5 z-10 w-9 h-9 rounded-full bg-white/95 hover:bg-[#F3F4F6] border border-transparent hover:border-[#EFEFF2] flex items-center justify-center text-[rgba(20,4,4,0.45)] hover:text-[#140404] transition-all cursor-pointer"
        >
          <X className="w-4 h-4 stroke-[2.2]" aria-hidden="true" />
        </button>

        {/* Smooth Internally Scrollable Body */}
        <div className="mora-ah-scroll flex-1 overflow-y-auto px-5 sm:px-8 py-6 sm:py-7 bg-[#FFFFFF]">
          {activeTab === 'about' ? (
            <div key="about" className="mora-ah-tab-panel space-y-5 py-1">
              {/* Centered Brand Row + Editorial Headline aligned with founder card text */}
              <div className="space-y-6 sm:space-y-7">
                <div className="flex items-center justify-center px-10">
                  <img
                    src="/assets/mora-design/v1/mora-crest.webp"
                    alt="MORA"
                    width={640}
                    height={165}
                    className="h-7 sm:h-8 w-auto object-contain"
                  />
                </div>

                <h2
                  id="mora-about-help-title"
                  className="px-5 sm:px-6 text-[26px] sm:text-[30px] font-semibold tracking-[-0.7px] leading-[1.18] text-[#140404] text-left"
                >
                  Built to understand, not just memorise.
                </h2>
              </div>

              {/* Clean Personal Founder Note */}
              <div className="rounded-2xl bg-[#FFFFFF] border border-[#EFEFF2] p-5 sm:p-6 space-y-5 text-left">
                <div className="space-y-3.5 text-[14px] sm:text-[14.5px] leading-[1.7] text-[rgba(20,4,4,0.72)]">
                  <p>
                    Hi, I&rsquo;m{' '}
                    <span className="font-semibold text-[#140404]">
                      Janupa Samaranayake (CJay)
                    </span>
                    , a{' '}
                    <span className="font-semibold text-[#140404]">
                      Batch 24 Mechanical Engineering (Mechatronics)
                    </span>{' '}
                    student at the{' '}
                    <span className="font-semibold text-[#140404]">
                      Faculty of Engineering, University of Moratuwa
                    </span>
                    .
                  </p>
                  <p>
                    I built Mora to help fellow undergrads genuinely grasp the underlying
                    idea behind each topic rather than just memorising past-paper answers
                    &mdash; and to make learning actually fun along the way.
                  </p>
                </div>

                <div className="pt-4 border-t border-[#F2F3F5] flex items-center gap-3">
                  <FounderAvatar />
                  <div className="min-w-0 leading-tight space-y-0.5">
                    <div className="text-[13.5px] font-semibold text-[#140404] truncate">
                      Janupa Samaranayake (CJay)
                    </div>
                    <div className="text-[12px] text-[rgba(20,4,4,0.48)] truncate">
                      Creator &middot; Batch 24 Mechatronics, UoM
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div key="help" className="mora-ah-tab-panel space-y-6">
              {/* Help Heading (padded on right to clear pinned close button) */}
              <div className="pr-10 space-y-1">
                <h2
                  id="mora-about-help-title"
                  className="text-[24px] sm:text-[26px] font-semibold tracking-[-0.55px] leading-[1.2] text-[#140404]"
                >
                  Help &amp; Feedback
                </h2>
                <p className="text-[13.5px] text-[rgba(20,4,4,0.52)]">
                  Report an issue or browse quick answers below.
                </p>
              </div>

              {/* Report a Bug or Wrong Answer Card */}
              <section className="rounded-2xl bg-[#FFFFFF] border border-[#EFEFF2] p-4 sm:p-5">
                {!signedIn ? (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-[#FFF6F4] text-[#D94B38] flex items-center justify-center flex-shrink-0">
                        <Flag className="w-4 h-4 stroke-[2.1]" aria-hidden="true" />
                      </div>
                      <div className="min-w-0 space-y-0.5">
                        <h3 className="text-[14px] font-semibold text-[#140404]">
                          Report a bug or wrong answer
                        </h3>
                        <p className="text-[12.5px] text-[rgba(20,4,4,0.52)] leading-snug">
                          Sign in with your verified UoM account to submit reports.
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={onSignIn}
                      className="group self-start sm:self-center px-4 py-2 rounded-[54px] bg-[#140404] hover:bg-[#221313] text-white text-[12.5px] font-semibold inline-flex items-center gap-1.5 transition-all cursor-pointer flex-shrink-0 whitespace-nowrap"
                    >
                      <span>Sign in</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#2ac852] transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleReportSubmit} className="space-y-3.5">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-8 h-8 rounded-xl bg-[#FFF6F4] text-[#D94B38] flex items-center justify-center flex-shrink-0">
                        <Flag className="w-4 h-4 stroke-[2.1]" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-[14px] font-semibold text-[#140404] leading-tight">
                          Report a bug or wrong answer
                        </h3>
                        <p className="text-[12px] text-[rgba(20,4,4,0.48)] mt-0.5">
                          Let us know what needs fixing and we&rsquo;ll review it quickly.
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {REPORT_CATEGORIES.map((cat) => {
                        const active = reportCategory === cat.id;
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            data-report-category={cat.id}
                            aria-pressed={active}
                            onClick={() => setReportCategory(cat.id)}
                            className={`px-3 py-1 rounded-[54px] text-[12px] font-medium border transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#140404] border-[#140404] text-white'
                                : 'bg-white border-[#E5E7EB] text-[rgba(20,4,4,0.62)] hover:border-[#140404] hover:text-[#140404]'
                            }`}
                          >
                            {cat.label}
                          </button>
                        );
                      })}
                    </div>

                    <textarea
                      rows={3}
                      maxLength={1500}
                      value={reportText}
                      onChange={(e) => {
                        setReportText(e.target.value);
                        if (reportError) setReportError(null);
                      }}
                      placeholder="Describe the question, expected answer, or bug…"
                      className="w-full rounded-xl bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#15B441] focus:ring-2 focus:ring-[#2ac852]/15 focus:outline-none px-3.5 py-2.5 text-[13px] text-[#140404] placeholder:text-[rgba(20,4,4,0.36)] resize-none transition-all"
                    />

                    <div className="flex items-center justify-between gap-3">
                      <span
                        role={reportError ? 'alert' : 'status'}
                        className={`text-[12px] font-medium min-h-[18px] ${
                          reportError ? 'text-[#C43939]' : 'text-[#008A5E]'
                        }`}
                      >
                        {reportError || (reportSent ? 'Thanks — your report was submitted.' : '')}
                      </span>
                      <button
                        type="submit"
                        data-report-submit=""
                        disabled={submitting || !reportText.trim()}
                        className="px-4 py-2 rounded-[54px] bg-[#140404] hover:bg-[#221313] disabled:opacity-40 text-white text-[12.5px] font-semibold inline-flex items-center gap-1.5 transition-all cursor-pointer disabled:cursor-not-allowed"
                      >
                        <Send className="w-3.5 h-3.5 text-[#2ac852]" aria-hidden="true" />
                        <span>{submitting ? 'Sending…' : 'Send report'}</span>
                      </button>
                    </div>
                  </form>
                )}
              </section>

              {/* Common Questions Accordion (Smooth CSS Grid Expansion) */}
              <section className="space-y-2.5">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[rgba(20,4,4,0.44)] px-0.5">
                  Common questions
                </h3>

                <div className="rounded-2xl bg-[#FFFFFF] border border-[#EFEFF2] divide-y divide-[#F2F3F5] overflow-hidden">
                  {FAQ_ITEMS.map((item) => {
                    const expanded = openFaqId === item.id;
                    return (
                      <div key={item.id} className="bg-[#FFFFFF]">
                        <button
                          type="button"
                          aria-expanded={expanded}
                          onClick={() => toggleFaq(item.id)}
                          className="group w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-4 text-left cursor-pointer transition-colors hover:text-[#140404]"
                        >
                          <span
                            className={`text-[13.5px] sm:text-[14px] leading-snug transition-colors ${
                              expanded
                                ? 'font-semibold text-[#140404]'
                                : 'font-medium text-[#140404]/85 group-hover:text-[#140404]'
                            }`}
                          >
                            {item.question}
                          </span>
                          <span
                            className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-200 ${
                              expanded
                                ? 'bg-[#F0FBF4] text-[#008A5E] rotate-180'
                                : 'text-[rgba(20,4,4,0.38)] group-hover:text-[#140404]'
                            }`}
                          >
                            <ChevronDown className="w-4 h-4 stroke-[2.1]" aria-hidden="true" />
                          </span>
                        </button>

                        <div
                          className="grid transition-[grid-template-rows,opacity] duration-200 ease-out"
                          style={{
                            gridTemplateRows: expanded ? '1fr' : '0fr',
                            opacity: expanded ? 1 : 0
                          }}
                        >
                          <div className="overflow-hidden">
                            <p className="px-4 sm:px-5 pb-4 pt-0.5 text-[13px] leading-[1.62] text-[rgba(20,4,4,0.58)] pr-10">
                              {item.answer}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            </div>
          )}
        </div>

        {/* Pinned Subtle Pure White Footer */}
        <div className="flex-shrink-0 border-t border-[#F2F3F5] px-5 sm:px-8 py-3.5 bg-[#FFFFFF]">
          {activeTab === 'about' ? (
            <div className="flex items-center justify-between gap-3">
              <span className="text-[12px] font-medium text-[rgba(20,4,4,0.4)] tabular-nums">
                MORA &middot; {appVersion}
              </span>

              <button
                type="button"
                data-info-need-help=""
                onClick={() => setActiveTab('help')}
                className="group inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[54px] bg-white border border-[#E5E7EB] hover:border-[#140404] text-[12.5px] font-semibold text-[#140404] transition-all cursor-pointer"
              >
                <span>Need help?</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
              <div className="inline-flex items-center gap-2 text-[12px] font-semibold text-[#140404]">
                <Keyboard className="w-3.5 h-3.5 text-[rgba(20,4,4,0.48)]" aria-hidden="true" />
                <span>Quiz shortcuts</span>
              </div>

              <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5">
                {QUIZ_SHORTCUTS.map((sc) => (
                  <span
                    key={sc.keys}
                    className="inline-flex items-center gap-1.5 text-[11.5px] text-[rgba(20,4,4,0.52)]"
                  >
                    <kbd className="px-1.5 py-0.5 rounded-[6px] bg-white border border-[#E2E4E9] shadow-[0_1px_0_#D8DBE2] font-mono text-[10.5px] font-semibold text-[#140404] leading-none">
                      {sc.keys}
                    </kbd>
                    <span>{sc.label}</span>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
