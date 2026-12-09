import { memo, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';
import {
  Share2,
  Check,
  Sparkles,
  RotateCcw,
  ArrowRight,
  CheckCircle2,
  XCircle,
  ListChecks,
  Clock
} from 'lucide-react';
import type { V2FlagOptionItem } from './QuestionPlayerView';
import { playCompleteSound } from './soundEffects';
import redesignStyles from './results-redesign.css?inline';

const RESULTS_TW_PROPS_ID = 'mora-results-tw-properties';

function ensureResultsTailwindProperties() {
  if (typeof document === 'undefined' || !document.head) return;
  if (document.getElementById(RESULTS_TW_PROPS_ID)) return;
  const propBlocks = redesignStyles.match(/@property\s+[^{]+\{[^}]*\}/g);
  if (!propBlocks || propBlocks.length === 0) return;
  const style = document.createElement('style');
  style.id = RESULTS_TW_PROPS_ID;
  style.textContent = propBlocks.join('\n');
  document.head.appendChild(style);
}

function ResultsShadowSurface({ children }: { children: ReactNode }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [portalEl, setPortalEl] = useState<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    ensureResultsTailwindProperties();
    const shadow = host.shadowRoot ?? host.attachShadow({ mode: 'open' });
    let styleEl = shadow.querySelector('style[data-mora-results-style]');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.setAttribute('data-mora-results-style', '');
      styleEl.textContent = redesignStyles;
      shadow.prepend(styleEl);
    }
    let container = shadow.querySelector('div[data-mora-results-portal]') as HTMLDivElement | null;
    if (!container) {
      container = document.createElement('div');
      container.setAttribute('data-mora-results-portal', '');
      shadow.appendChild(container);
    }
    setPortalEl(container);
  }, []);

  return (
    <div ref={hostRef} data-results-shadow-host="">
      {portalEl ? createPortal(children, portalEl) : null}
    </div>
  );
}

function ShadowBackButton({ onClick, label = 'Back' }: { onClick?: () => void; label?: string }) {
  if (!onClick) return null;
  return (
    <button
      type="button"
      data-results-back=""
      onClick={onClick}
      aria-label={label}
      title={label}
      className="w-11 h-11 -ml-2 rounded-full inline-flex items-center justify-center text-[#454545] hover:text-[#191919] hover:bg-[rgba(20,4,4,0.05)] transition-colors cursor-pointer flex-shrink-0"
    >
      <svg
        viewBox="0 0 24 24"
        width="22"
        height="22"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.9}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M20 12H4m7-7-7 7 7 7" />
      </svg>
    </button>
  );
}

let _lastSoundMountedAt = 0;

function AnimatedScoreRing({
  percent,
  sublabel,
  size = 166,
  stroke = 12
}: {
  percent: number | null;
  sublabel: string;
  size?: number;
  stroke?: number;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const now = Date.now();
    if (now - _lastSoundMountedAt > 1500) {
      _lastSoundMountedAt = now;
      playCompleteSound();
    }
    const timer = setTimeout(() => setMounted(true), 70);
    return () => clearTimeout(timer);
  }, []);

  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const clamped = percent === null ? 100 : Math.max(0, Math.min(100, percent));
  const offset = circ - (clamped / 100) * circ;
  const gradId =
    percent === null
      ? 'moraScoreBlueGrad'
      : percent >= 75
        ? 'moraScoreGreenGrad'
        : 'moraScoreAmberGrad';

  return (
    <div
      className="relative flex items-center justify-center flex-shrink-0"
      style={{ width: size, height: size }}
      aria-label={percent === null ? sublabel : `${percent}% (${sublabel})`}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden="true">
        <defs>
          <linearGradient id="moraScoreAmberGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
          <linearGradient id="moraScoreGreenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2ac852" />
            <stop offset="100%" stopColor="#008A5E" />
          </linearGradient>
          <linearGradient id="moraScoreBlueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6382FF" />
            <stop offset="100%" stopColor="#4F46E5" />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#F2F3F5" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={mounted ? offset : circ}
          style={{
            transition: 'stroke-dashoffset 0.95s cubic-bezier(0.22, 1, 0.36, 1)'
          }}
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[44px] font-extrabold tracking-[-2.2px] leading-none text-[#140404] tabular-nums">
          {percent === null ? '✓' : `${percent}%`}
        </span>
        <span className="mt-1.5 text-[13px] font-semibold text-[rgba(20,4,4,0.45)] tabular-nums">
          {sublabel}
        </span>
      </div>
    </div>
  );
}

interface StatBarItem {
  label: string;
  value: string | number;
  tone: 'good' | 'bad' | 'total' | 'time';
}

function RedesignStatBar({ items }: { items: StatBarItem[] }) {
  const toneConfig = {
    good: {
      icon: CheckCircle2,
      valueColor: 'text-[#008A5E]',
      iconBg: 'bg-[#EAFAEE]',
      iconColor: 'text-[#008A5E]'
    },
    bad: {
      icon: XCircle,
      valueColor: 'text-[#B45309]',
      iconBg: 'bg-[#FFF7E0]',
      iconColor: 'text-[#D97706]'
    },
    total: {
      icon: ListChecks,
      valueColor: 'text-[#140404]',
      iconBg: 'bg-[#F3F4F6]',
      iconColor: 'text-[#140404]'
    },
    time: {
      icon: Clock,
      valueColor: 'text-[#2563EB]',
      iconBg: 'bg-[#EFF6FF]',
      iconColor: 'text-[#2563EB]'
    }
  };

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-[rgba(0,0,0,0.06)] bg-white divide-y sm:divide-y-0 sm:divide-x divide-[rgba(0,0,0,0.06)]">
      {items.map((stat) => {
        const cfg = toneConfig[stat.tone];
        const Icon = cfg.icon;
        return (
          <div
            key={stat.label}
            className="group px-5 py-4 flex items-center justify-center gap-3.5 transition-colors duration-200"
          >
            <div
              className={`w-10 h-10 rounded-xl ${cfg.iconBg} ${cfg.iconColor} flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-105`}
            >
              <Icon className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div className="text-left">
              <div
                className={`text-[26px] font-extrabold tracking-[-0.7px] leading-none tabular-nums ${cfg.valueColor}`}
              >
                {stat.value}
              </div>
              <div className="mt-1 text-[11px] font-bold uppercase tracking-[0.08em] text-[rgba(20,4,4,0.44)]">
                {stat.label}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ReviewFilterSeg({
  filter,
  onChange,
  total,
  wrong,
  correct
}: {
  filter: 'all' | 'wrong' | 'correct';
  onChange: (next: 'all' | 'wrong' | 'correct') => void;
  total: number;
  wrong: number;
  correct: number;
}) {
  return (
    <div className="mora-review-seg" role="tablist" aria-label="Filter reviewed questions">
      <button
        type="button"
        role="tab"
        aria-selected={filter === 'all'}
        className={filter === 'all' ? 'is-active' : ''}
        onClick={() => onChange('all')}
      >
        All ({total})
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={filter === 'wrong'}
        className={filter === 'wrong' ? 'is-active' : ''}
        onClick={() => onChange('wrong')}
      >
        Incorrect ({wrong})
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={filter === 'correct'}
        className={filter === 'correct' ? 'is-active' : ''}
        onClick={() => onChange('correct')}
      >
        Correct ({correct})
      </button>
    </div>
  );
}

const V2ReviewItemHost = memo(function V2ReviewItemHost({ id }: { id: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (ref.current && !ref.current.childNodes.length) {
      ref.current.textContent = 'Loading...';
    }
  }, [id]);
  return <div ref={ref} id={id} data-mora-block-render="" />;
});

const MemoReviewHtml = memo(function MemoReviewHtml({
  className,
  html,
  dataAttrs
}: {
  className?: string;
  html: string;
  dataAttrs?: Record<string, string | undefined>;
}) {
  const attrs: Record<string, string> = {};
  if (dataAttrs) {
    for (const [k, v] of Object.entries(dataAttrs)) {
      if (v !== undefined && v !== '') attrs[k] = v;
    }
  }
  return <div className={className} {...attrs} dangerouslySetInnerHTML={{ __html: html }} />;
});

export interface LegacyReviewItemViewModel {
  key: string;
  qId?: string;
  flagged?: boolean;
  correct: boolean;
  unitName?: string;
  year?: string;
  figureSrc: string;
  figureAlt: string;
  rawTextSingleLine: string;
  hasBlockBody: boolean;
  blockKey: string;
  bodyHtml: string;
  chosenHtml: string;
  correctHtml: string;
  hasExplanation: boolean;
  hasBlockExplanation: boolean;
  explanationHtml: string;
}

export interface LegacyUnitStatItem {
  unit: number;
  name: string;
  correct: number;
  total: number;
  percent: number;
  tone: 'good' | 'mid' | 'warn';
}

export interface LegacyResultsProps {
  kind: 'legacy-results';
  moduleLabel?: string;
  topicLabel?: string;
  isSmartPractice?: boolean;
  xpEarned?: number;
  streakDays?: number;
  questionDots?: { num: number; correct: boolean }[];
  strengths?: LegacyUnitStatItem[];
  needsWork?: LegacyUnitStatItem[];
  pct: number;
  score: number;
  total: number;
  wrong: number;
  timeText: string;
  isTimeUp: boolean;
  gradeLabel: string;
  gradeMsg: string;
  gradeColor: string;
  isTargetMode: boolean;
  pathAttempt: boolean;
  showReview: boolean;
  unitBreakdown: LegacyUnitStatItem[];
  postQuizInsightsHtml: string;
  reviewItems: LegacyReviewItemViewModel[];
  onPrimary: () => void;
  onRetryWrong: () => void;
  onPracticeWeakAreas?: () => void;
  onBackToModule?: () => void;
  onAskJanuda?: () => void;
  onAskJanudaQuestion?: (index: number) => void;
  onReplayCelebration?: () => void;
  onOpenReviewAt?: (num: number) => void;
  onToggleReview: () => void;
  onToggleFlag?: (qId: string) => void;
  onHydrateReview?: () => void;
  onSaveHtml: () => void;
  onShare: () => void;
  onHome: () => void;
  onEnlargeFigure: (src: string, alt: string, questionHtml: string) => void;
}

export interface V2ReviewPlaceholderItem {
  index: number;
  flagged: boolean;
}

export interface V2ResultsProps {
  kind: 'v2-results';
  moduleLabel?: string;
  topicLabel?: string;
  isSmartPractice?: boolean;
  assisted: boolean;
  gradeLabel: string | null;
  gradeColor: string | null;
  automaticPercent: number | null;
  automaticCorrect: number;
  automaticTotal: number;
  manualCompleted: number;
  manualTotal: number;
  selfAssessedCorrect: number;
  selfAssessedPartial: number;
  selfAssessedIncorrect: number;
  saveStatus: 'idle' | 'pending' | 'queued' | 'failed';
  showReview: boolean;
  flagsEnabled: boolean;
  totalQuestions: number;
  flagOptions: V2FlagOptionItem[];
  reviewItems: V2ReviewPlaceholderItem[];
  onToggleReview: () => void;
  onRetrySave: () => void;
  onContinue: () => void;
  onAskJanuda?: () => void;
  onReplayCelebration?: () => void;
  onToggleFlag: (index: number, button: HTMLButtonElement) => void;
  onJumpFlag: (index: number) => void;
}

export interface AllDoneReviewItem {
  key: string;
  num: number;
  correct: boolean;
  questionHtml: string;
  chosenHtml: string;
  correctHtml: string;
  expHtml: string;
}

export interface AllDoneProps {
  kind: 'all-done';
  subjectLabel: string;
  modeQuestionLabel: string;
  answeredCount: number;
  correctCount: number;
  incorrectCount: number;
  percent: number;
  reviewItems: AllDoneReviewItem[];
  onBackToModule: () => void;
}

export type ResultsViewProps = LegacyResultsProps | V2ResultsProps | AllDoneProps;

export function ResultsView({ props }: { props: ResultsViewProps }) {
  const [filter, setFilter] = useState<'all' | 'wrong' | 'correct'>('all');
  const [allDoneReviewOpen, setAllDoneReviewOpen] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);
  const [reviewOpen, setReviewOpen] = useState<boolean>(
    props.kind === 'legacy-results' ? Boolean(props.showReview) : false
  );
  const [activeReviewIdx, setActiveReviewIdx] = useState<number>(0);
  const [localFlags, setLocalFlags] = useState<Record<string, boolean>>({});
  const [toast, setToast] = useState<string | null>(null);
  const reviewDrawerRef = useRef<HTMLDivElement>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (props.kind === 'legacy-results' && reviewOpen) {
      props.onHydrateReview?.();
    }
  }, [props.kind, reviewOpen, activeReviewIdx]);

  const notify = (msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2400);
  };

  if (props.kind === 'v2-results') {
    const autoWrong = Math.max(0, props.automaticTotal - props.automaticCorrect);
    const statusText =
      props.saveStatus === 'pending'
        ? 'Saving your attempt…'
        : props.saveStatus === 'queued'
          ? 'Saved locally · syncing when online'
          : props.saveStatus === 'failed'
            ? 'Could not save to cloud'
            : 'Saved to your record';

    return (
      <div className="mora-results-shell mora-res-bento" data-react-results="v2-results">
        <ResultsShadowSurface>
          <div className="flex flex-col gap-5">
            {/* Sub-header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                <ShadowBackButton onClick={props.onContinue} />
                {props.moduleLabel ? (
                  <span className="px-3.5 py-1.5 rounded-[54px] bg-[#140404] text-white text-xs sm:text-[13px] font-semibold tracking-[-0.15px]">
                    {props.moduleLabel}
                  </span>
                ) : null}
                {props.topicLabel && (!props.isSmartPractice || props.topicLabel.toLowerCase() !== 'smart practice') ? (
                  <span className="px-3.5 py-1.5 rounded-[54px] bg-[#F3F4F6] border border-[rgba(0,0,0,0.08)] text-[#140404] text-xs sm:text-[13px] font-semibold tracking-[-0.15px]">
                    {props.topicLabel}
                  </span>
                ) : null}
                {props.isSmartPractice ? (
                  <span
                    data-results-smart-tag=""
                    className="mora-smart-border inline-flex p-[1.5px] rounded-[54px]"
                  >
                    <span className="mora-smart-surface inline-flex items-center gap-1.5 px-3.5 py-1 rounded-[54px] text-xs sm:text-[13px] font-bold text-[#140404]">
                      <Sparkles className="w-3.5 h-3.5 text-[#6382FF]" />
                      <span>Smart Practice</span>
                    </span>
                  </span>
                ) : null}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {props.onReplayCelebration ? (
                  <button
                    type="button"
                    onClick={props.onReplayCelebration}
                    className="px-3.5 py-2 rounded-[54px] bg-white border border-[rgba(0,0,0,0.12)] hover:border-[#140404] text-xs font-semibold text-[#140404] transition-colors cursor-pointer"
                  >
                    Replay
                  </button>
                ) : null}
                {props.onAskJanuda ? (
                  <button
                    type="button"
                    onClick={props.onAskJanuda}
                    className="px-4 py-2 rounded-[54px] bg-[#F5F0FF] hover:bg-[#EDE4FF] border border-[#DDD1FF] text-[#6D28D9] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Ask Januda &rarr;
                  </button>
                ) : null}
              </div>
            </div>

            {/* Unified Centerpiece Card */}
            <section className="flex flex-col rounded-[24px] bg-white border border-[rgba(0,0,0,0.08)] overflow-hidden">
              <div className="relative flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-11 px-7 py-7">
                <AnimatedScoreRing
                  percent={props.automaticPercent}
                  sublabel={
                    props.automaticTotal > 0
                      ? `${props.automaticCorrect} / ${props.automaticTotal}`
                      : `${props.manualCompleted} / ${props.manualTotal}`
                  }
                />
                <div className="relative flex flex-col items-center sm:items-start text-center sm:text-left">
                  <h2 className="text-[32px] sm:text-[38px] font-bold tracking-[-1.1px] text-[#140404] leading-none">
                    {props.gradeLabel || 'Quiz Complete'}
                  </h2>
                  <p className="mt-2.5 text-xs sm:text-sm text-[rgba(20,4,4,0.52)] font-medium">{statusText}</p>
                  {props.assisted ? (
                    <span className="mt-2.5 px-3 py-1 rounded-[54px] bg-[#FFF7E0] border border-[#F3D27A] text-[#8F6000] text-xs font-semibold">
                      Assisted &middot; hints used &middot; not ranked
                    </span>
                  ) : null}
                </div>
              </div>
              <RedesignStatBar
                items={[
                  { tone: 'good', value: props.automaticCorrect, label: 'Correct' },
                  { tone: 'bad', value: autoWrong, label: 'Incorrect' },
                  { tone: 'total', value: props.totalQuestions, label: 'Total' },
                  {
                    tone: 'time',
                    value: props.manualTotal > 0 ? `${props.manualCompleted}/${props.manualTotal}` : '—',
                    label: 'Manual'
                  }
                ]}
              />
            </section>

            {/* Balanced 2-Column Action Dock */}
            <section className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <button
                type="button"
                onClick={props.onToggleReview}
                className="w-full h-[58px] px-5 rounded-[18px] bg-[#1EA846] hover:bg-[#17943B] text-white font-bold text-[15px] flex items-center justify-center gap-2 shadow-[0_4px_14px_rgba(30,168,70,0.2)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
              >
                <span>{props.showReview ? 'Hide review' : 'Review answers'}</span>
              </button>
              <button
                type="button"
                onClick={props.onContinue}
                className="mora-smart-border group relative w-full h-[58px] p-[1.5px] rounded-[18px] shadow-[0_4px_16px_rgba(129,110,247,0.12),0_2px_8px_rgba(236,107,184,0.08)] hover:shadow-[0_8px_22px_rgba(129,110,247,0.2),0_3px_12px_rgba(245,158,66,0.12)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
              >
                <span className="mora-smart-surface relative overflow-hidden w-full h-full px-5 rounded-[16.5px] text-[#140404] font-bold text-[15px] flex items-center justify-center gap-2.5">
                  <span className="mora-aurora-sweep pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-white/75 to-transparent" />
                  <span className="relative z-10">Continue</span>
                  <ArrowRight className="relative z-10 w-[18px] h-[18px] text-[#140404]/75 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </button>
            </section>

            {props.saveStatus === 'failed' ? (
              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={props.onRetrySave}
                  className="px-5 py-2.5 rounded-[54px] bg-[#FFFBF0] border border-[#F3D27A] text-[#8F6000] text-xs font-bold cursor-pointer"
                >
                  Retry save
                </button>
              </div>
            ) : null}
          </div>
        </ResultsShadowSurface>

        {props.showReview && (
          <div className="review-list mora-res-review-drawer">
            <div className="v2-review-toolbar">
              <h3>Review ({props.totalQuestions} questions)</h3>
              {props.flagsEnabled && props.flagOptions.length > 0 && (
                <select
                  id="v2-flag-jump"
                  className="v2-flag-jump"
                  aria-label="Go to flagged question"
                  value=""
                  onChange={e => {
                    const val = e.currentTarget.value;
                    if (val !== '') props.onJumpFlag(Number(val));
                  }}
                >
                  <option value="">Flagged questions</option>
                  {props.flagOptions.map(opt => (
                    <option key={opt.index} value={opt.index} disabled={opt.disabled}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              )}
            </div>
            {props.reviewItems.map(item => (
              <div
                key={item.index}
                id={`v2-review-question-${item.index}`}
                className="review-item v2-review-question mora-review-card"
                tabIndex={-1}
                role="group"
                aria-label={`Question ${item.index + 1}`}
              >
                {props.flagsEnabled && (
                  <div className="v2-flag-actions">
                    <button
                      type="button"
                      className="v2-flag-toggle"
                      data-flag-question={item.index}
                      aria-label={`Flag question ${item.index + 1} for review`}
                      aria-pressed={item.flagged}
                      onClick={e => props.onToggleFlag(item.index, e.currentTarget)}
                    >
                      <span>{item.flagged ? 'Flagged' : 'Flag'}</span>
                    </button>
                  </div>
                )}
                <V2ReviewItemHost id={`v2-review-item-${item.index}`} />
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (props.kind === 'all-done') {
    const filtered = props.reviewItems.filter(item =>
      filter === 'correct' ? item.correct : filter === 'wrong' ? !item.correct : true
    );
    return (
      <div className="mora-results-shell mora-res-bento" data-react-results="all-done">
        <ResultsShadowSurface>
          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3 min-w-0">
                <ShadowBackButton onClick={props.onBackToModule} />
                <span className="px-3 py-1 rounded-[54px] bg-[#F3EEFF] border border-[#E5DBFF] text-[#6D28D9] text-[11px] font-bold tracking-[0.08em] uppercase">
                  Complete Record
                </span>
                <h1 className="text-base sm:text-[17px] font-semibold text-[#140404] tracking-[-0.25px]">
                  {props.subjectLabel}
                </h1>
              </div>
            </div>

            <section className="flex flex-col rounded-[24px] bg-white border border-[rgba(0,0,0,0.08)] overflow-hidden">
              <div className="relative flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-11 px-7 py-7">
                <AnimatedScoreRing
                  percent={props.percent}
                  sublabel={`${props.correctCount} / ${props.answeredCount}`}
                />
                <div className="relative flex flex-col items-center sm:items-start text-center sm:text-left">
                  <h2 className="text-[30px] sm:text-[36px] font-bold tracking-[-1px] text-[#140404] leading-tight">
                    All Questions Completed!
                  </h2>
                  <p className="mt-2 text-sm text-[rgba(20,4,4,0.55)]">
                    You have answered every {props.modeQuestionLabel} question in{' '}
                    <strong className="text-[#140404]">{props.subjectLabel}</strong>.
                  </p>
                </div>
              </div>
              <RedesignStatBar
                items={[
                  { tone: 'good', value: props.correctCount, label: 'Correct' },
                  { tone: 'bad', value: props.incorrectCount, label: 'Incorrect' },
                  { tone: 'total', value: props.answeredCount, label: 'Answered' },
                  { tone: 'time', value: `${props.percent}%`, label: 'Score' }
                ]}
              />
            </section>

            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => setAllDoneReviewOpen(o => !o)}
                className="px-8 py-3.5 rounded-[54px] bg-[#1EA846] hover:bg-[#17943B] text-white text-sm font-semibold shadow-[0_4px_14px_rgba(30,168,70,0.2)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150 cursor-pointer"
              >
                {allDoneReviewOpen ? 'Hide Review' : 'Review Answers'}
              </button>
            </div>
          </div>
        </ResultsShadowSurface>

        {allDoneReviewOpen && (
          <div className="review-list mora-res-review-drawer">
            <div className="mora-res-filter-bar">
              <ReviewFilterSeg
                filter={filter}
                onChange={setFilter}
                total={props.reviewItems.length}
                wrong={props.incorrectCount}
                correct={props.correctCount}
              />
            </div>
            {filtered.map(item => (
              <div key={item.key} className={`review-item mora-math-scope mora-review-card ${item.correct ? 'correct-item' : 'wrong-item'}`}>
                <div className="ri-q"><strong>{item.correct ? '✓' : '×'} Q{item.num}. </strong><span dangerouslySetInnerHTML={{ __html: item.questionHtml }} /></div>
                <div className="ri-ans">
                  <span className={item.correct ? 'c' : 'w'}>Your answer: <span dangerouslySetInnerHTML={{ __html: item.chosenHtml }} /></span>
                  {!item.correct && <span className="c">Correct: <span dangerouslySetInnerHTML={{ __html: item.correctHtml }} /></span>}
                </div>
                {item.expHtml && <div className="ri-exp"><strong>Explanation</strong><div dangerouslySetInnerHTML={{ __html: item.expHtml }} /></div>}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // Bundled Results (`legacy-results`) — Exact `mora_quiz_breakdown_redesign.tsx` + Chess.com Single-Question Review
  const dots = props.questionDots || props.reviewItems.map((r, i) => ({ num: i + 1, correct: r.correct }));
  const totalItems = props.reviewItems.length;
  const clampedIdx = totalItems > 0 ? Math.max(0, Math.min(totalItems - 1, activeReviewIdx)) : 0;
  const activeItem = totalItems > 0 ? props.reviewItems[clampedIdx] : null;
  const activeNum = clampedIdx + 1;
  const activeFlagged = activeItem
    ? (activeItem.qId && Object.hasOwn(localFlags, activeItem.qId)
        ? localFlags[activeItem.qId]
        : Boolean(activeItem.flagged))
    : false;

  const nextWrongIdx = (() => {
    if (totalItems === 0) return -1;
    for (let i = clampedIdx + 1; i < totalItems; i++) {
      if (!props.reviewItems[i].correct) return i;
    }
    for (let i = 0; i < clampedIdx; i++) {
      if (!props.reviewItems[i].correct) return i;
    }
    return -1;
  })();

  const openAndScroll = (num?: number) => {
    if (typeof num === 'number' && totalItems > 0) {
      const idx = Math.max(0, Math.min(totalItems - 1, num - 1));
      setActiveReviewIdx(idx);
      setReviewOpen(true);
    } else {
      setReviewOpen(true);
    }
    setTimeout(() => {
      reviewDrawerRef.current?.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const toggleReviewLocal = () => {
    if (reviewOpen) {
      setReviewOpen(false);
    } else {
      openAndScroll(activeNum);
    }
  };

  const handleShareClick = () => {
    props.onShare();
    setCopiedShare(true);
    notify('Quiz results link copied!');
    setTimeout(() => setCopiedShare(false), 2200);
  };

  return (
    <div className="mora-results-shell mora-res-bento" data-react-results="legacy-results">
      <ResultsShadowSurface>
        {/* Interactive Feedback Toast */}
        {toast ? (
          <div
            role="status"
            className="mora-toast fixed bottom-5 left-1/2 z-50 pl-2 pr-4 py-2 rounded-[54px] bg-white text-[#140404] text-xs font-semibold shadow-[0_12px_32px_rgba(20,4,4,0.12)] border border-[rgba(0,0,0,0.08)] flex items-center gap-2.5"
          >
            <span className="w-6 h-6 rounded-full bg-[#EAFAEE] text-[#008A5E] flex items-center justify-center flex-shrink-0">
              <Check className="w-3.5 h-3.5 stroke-[3]" />
            </span>
            <span>{toast}</span>
          </div>
        ) : null}

        <div className="flex flex-col gap-5">
          {/* Sub-header Bar: Back button + Styled Module & Quiz Type pills + Share */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5 min-w-0">
              <ShadowBackButton onClick={props.onBackToModule || props.onPrimary} />
              {props.moduleLabel ? (
                <span className="px-3.5 py-1.5 rounded-[54px] bg-[#140404] text-white text-xs sm:text-[13px] font-semibold tracking-[-0.15px]">
                  {props.moduleLabel}
                </span>
              ) : null}
              {props.topicLabel && (!props.isSmartPractice || props.topicLabel.toLowerCase() !== 'smart practice') ? (
                <span className="px-3.5 py-1.5 rounded-[54px] bg-[#F3F4F6] border border-[rgba(0,0,0,0.08)] text-[#140404] text-xs sm:text-[13px] font-semibold tracking-[-0.15px]">
                  {props.topicLabel}
                </span>
              ) : null}
              {props.isSmartPractice ? (
                <span
                  data-results-smart-tag=""
                  className="mora-smart-border inline-flex p-[1.5px] rounded-[54px]"
                >
                  <span className="mora-smart-surface inline-flex items-center gap-1.5 px-3.5 py-1 rounded-[54px] text-xs sm:text-[13px] font-bold text-[#140404]">
                    <Sparkles className="w-3.5 h-3.5 text-[#6382FF]" />
                    <span>Smart Practice</span>
                  </span>
                </span>
              ) : null}
            </div>

            <button
              type="button"
              onClick={handleShareClick}
              title="Copy results to clipboard"
              className={`group inline-flex items-center gap-2 px-5 py-2 rounded-[54px] text-xs sm:text-[13px] font-semibold transition-all duration-200 cursor-pointer active:scale-[0.97] ${
                copiedShare
                  ? 'bg-[#EAFAEE] text-[#008A5E] border border-[#1EA846]/30'
                  : 'bg-[#140404] hover:bg-[#291717] text-white border border-[#140404] shadow-[0_4px_12px_rgba(20,4,4,0.12)] hover:-translate-y-0.5'
              }`}
            >
              {copiedShare ? (
                <>
                  <Check className="w-3.5 h-3.5 stroke-[2.8]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-rotate-6" />
                  <span>Share</span>
                </>
              )}
            </button>
          </div>

          {/* Unified Centerpiece Card: Score Ring + Verdict + Integrated 4-Column Stat Bar */}
          <section className="flex flex-col rounded-[24px] bg-white border border-[rgba(0,0,0,0.08)] overflow-hidden">
            <div className="relative flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-11 px-7 py-7">
              <AnimatedScoreRing percent={props.pct} sublabel={`${props.score} / ${props.total}`} />
              <div className="relative flex flex-col items-center sm:items-start text-center sm:text-left">
                <h2 className="text-[32px] sm:text-[38px] font-bold tracking-[-1.1px] text-[#140404] leading-none">
                  {props.gradeLabel}
                </h2>
                {typeof props.xpEarned === 'number' ? (
                  <div className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[54px] bg-[#EAFAEE] border border-[#1EA846]/25 text-[#008A5E] text-[13px] font-bold">
                    <Sparkles className="w-3.5 h-3.5 fill-[#008A5E]/20" />
                    <span>+{props.xpEarned} XP</span>
                  </div>
                ) : null}
                {props.isTargetMode ? (
                  <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[11px] font-semibold text-[rgba(20,4,4,0.48)]">
                    <span>F &lt;35%</span>
                    <span>S 35–50%</span>
                    <span>C 50–65%</span>
                    <span>B 65–75%</span>
                    <span>A 75%+</span>
                  </div>
                ) : null}
              </div>
            </div>

            <RedesignStatBar
              items={[
                { tone: 'good', value: props.score, label: 'Correct' },
                { tone: 'bad', value: props.wrong, label: 'Incorrect' },
                { tone: 'total', value: props.total, label: 'Total' },
                { tone: 'time', value: props.timeText, label: 'Time' }
              ]}
            />
          </section>

          {/* Balanced 2-Column Action Dock */}
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {props.wrong > 0 && !props.isTargetMode ? (
              <button
                type="button"
                data-results-retry=""
                onClick={props.onRetryWrong}
                className="group w-full h-[58px] px-5 rounded-[18px] bg-[#FFFBF0] hover:bg-[#FFF5D6] border border-[#F3D27A] text-[#8F6000] font-bold text-[15px] flex items-center justify-center gap-2.5 shadow-[0_3px_10px_rgba(180,83,9,0.05)] hover:shadow-[0_6px_16px_rgba(180,83,9,0.1)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
              >
                <RotateCcw className="w-[18px] h-[18px] stroke-[2.3] transition-transform duration-500 ease-out group-hover:-rotate-180" />
                <span className="whitespace-nowrap">Retry Incorrect ({props.wrong})</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={toggleReviewLocal}
                className="group w-full h-[58px] px-5 rounded-[18px] bg-[#FFFBF0] hover:bg-[#FFF5D6] border border-[#F3D27A] text-[#8F6000] font-bold text-[15px] flex items-center justify-center gap-2.5 shadow-[0_3px_10px_rgba(180,83,9,0.05)] hover:shadow-[0_6px_16px_rgba(180,83,9,0.1)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
              >
                <span>{reviewOpen ? 'Hide Review' : 'Review Answers'}</span>
              </button>
            )}

            {props.onPracticeWeakAreas && props.wrong > 0 ? (
              <button
                type="button"
                data-results-practice-weak=""
                onClick={props.onPracticeWeakAreas}
                className="mora-smart-border group relative w-full h-[58px] p-[1.5px] rounded-[18px] shadow-[0_4px_16px_rgba(99,130,255,0.14),0_2px_8px_rgba(255,130,196,0.1)] hover:shadow-[0_8px_22px_rgba(99,130,255,0.22),0_3px_12px_rgba(229,169,16,0.14)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99] transition-all duration-200 cursor-pointer"
              >
                <span className="mora-smart-surface relative overflow-hidden w-full h-full px-5 rounded-[16.5px] text-[#140404] font-bold text-[15px] flex items-center justify-center gap-2.5">
                  <span className="mora-aurora-sweep pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-white/75 to-transparent" />
                  <Sparkles className="relative z-10 w-[18px] h-[18px] text-[#6382FF] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12" />
                  <span className="relative z-10 tracking-[-0.15px] whitespace-nowrap">
                    Practice Weak Areas
                  </span>
                  <ArrowRight className="relative z-10 w-[18px] h-[18px] text-[#140404]/75 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#140404]" />
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={props.onPrimary}
                className="mora-smart-border group relative w-full h-[58px] p-[1.5px] rounded-[18px] shadow-[0_4px_16px_rgba(99,130,255,0.14),0_2px_8px_rgba(255,130,196,0.1)] hover:shadow-[0_8px_22px_rgba(99,130,255,0.22),0_3px_12px_rgba(229,169,16,0.14)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99] transition-all duration-200 cursor-pointer"
              >
                <span className="mora-smart-surface relative overflow-hidden w-full h-full px-5 rounded-[16.5px] text-[#140404] font-bold text-[15px] flex items-center justify-center gap-2.5">
                  <span className="mora-aurora-sweep pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-white/75 to-transparent" />
                  <span className="relative z-10 tracking-[-0.15px] whitespace-nowrap">
                    {props.pathAttempt ? 'Continue' : 'New Quiz'}
                  </span>
                  <ArrowRight className="relative z-10 w-[18px] h-[18px] text-[#140404]/75 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#140404]" />
                </span>
              </button>
            )}
          </section>

          {/* Interactive Question Breakdown Card */}
          <section
            aria-label="Question Breakdown"
            className="rounded-[24px] bg-white border border-[rgba(0,0,0,0.08)] shadow-[0_4px_18px_rgba(20,4,4,0.03)] px-6 sm:px-7 py-5 sm:py-6 flex flex-col justify-between gap-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex items-center gap-2.5">
                <h2 className="text-[17px] font-bold tracking-[-0.3px] text-[#140404]">
                  Question Breakdown
                </h2>
                <span className="text-[13px] font-medium text-[rgba(20,4,4,0.45)]">
                  &middot; {props.total} questions
                </span>
              </div>

              <div className="flex items-center gap-5 text-[13px] font-semibold text-[rgba(20,4,4,0.6)]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#1EA846]" />
                  <span>Correct ({props.score})</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
                  <span>Incorrect ({props.wrong})</span>
                </span>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="flex flex-wrap items-center gap-2.5">
                {dots.map((d) => {
                  const isSelected = reviewOpen && activeNum === d.num;
                  return (
                    <button
                      key={d.num}
                      type="button"
                      title={`Question ${d.num} (${d.correct ? 'Correct' : 'Incorrect'})`}
                      onClick={() => openAndScroll(d.num)}
                      className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full text-[13px] sm:text-sm font-bold tabular-nums flex items-center justify-center transition-all duration-150 cursor-pointer active:scale-95 ${
                        d.correct
                          ? 'bg-[#1EA846] text-white border border-[#1EA846] hover:bg-[#17943B]'
                          : 'bg-white text-[#B45309] border-[1.5px] border-[#F59E0B] hover:bg-[#FFFBF0]'
                      } ${
                        isSelected
                          ? 'ring-2 ring-offset-2 ring-[#140404] scale-105'
                          : 'hover:-translate-y-0.5'
                      }`}
                    >
                      {d.num}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                data-results-review-toggle=""
                aria-expanded={reviewOpen}
                onClick={toggleReviewLocal}
                className="w-full lg:w-auto px-8 py-3 rounded-[54px] bg-[#1EA846] hover:bg-[#17943B] text-white text-sm font-semibold shadow-[0_4px_14px_rgba(30,168,70,0.2)] hover:shadow-[0_6px_18px_rgba(30,168,70,0.28)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150 cursor-pointer flex-shrink-0"
              >
                {reviewOpen ? 'Hide' : 'Review'}
              </button>
            </div>
          </section>
        </div>
      </ResultsShadowSurface>

      {/* Chess.com-Style Single-Question Review Workspace (Light DOM for KaTeX & block hydration) */}
      {reviewOpen && activeItem && (
        <div ref={reviewDrawerRef} className="mora-single-review-wrap">
          <div
            key={activeItem.key}
            id={`mora-review-q-${activeNum}`}
            className={`review-item mora-math-scope mora-single-review-card ${activeItem.correct ? 'correct-item' : 'wrong-item'}`}
          >
            <div className="mora-single-review-head">
              <div className="mora-single-review-meta">
                <span className="mora-review-num">Question {activeNum} of {totalItems}</span>
                {activeItem.unitName && <span className="mora-review-unit">{activeItem.unitName}</span>}
                {activeItem.year && <span className="mora-review-year">{activeItem.year}</span>}
                <span className={`mora-review-badge ${activeItem.correct ? 'is-good' : 'is-warn'}`}>
                  {activeItem.correct ? '✓ Correct' : '× Incorrect'}
                </span>
              </div>

              <button
                type="button"
                data-review-flag=""
                aria-label={activeFlagged ? 'Flagged question' : 'Flag question'}
                aria-pressed={activeFlagged}
                title={activeFlagged ? 'Remove flag' : 'Flag question'}
                className={`mora-review-flag-btn${activeFlagged ? ' is-flagged' : ''}`}
                onClick={() => {
                  if (!activeItem.qId) return;
                  const next = !activeFlagged;
                  setLocalFlags(prev => ({ ...prev, [activeItem.qId!]: next }));
                  props.onToggleFlag?.(activeItem.qId);
                }}
              >
                <svg viewBox="0 0 24 24" width="22" height="22" fill={activeFlagged ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
                  <line x1="4" y1="22" x2="4" y2="15" />
                </svg>
              </button>
            </div>

            {!activeItem.hasBlockBody && activeItem.figureSrc && (
              <div className="mora-review-figure">
                <img
                  src={activeItem.figureSrc}
                  alt={activeItem.figureAlt || 'Figure'}
                  title="Click to enlarge"
                  onClick={e => props.onEnlargeFigure(e.currentTarget.src, e.currentTarget.alt, activeItem.rawTextSingleLine)}
                />
              </div>
            )}

            <MemoReviewHtml
              key={`rev-body-${activeItem.key}`}
              className="ri-q"
              html={activeItem.bodyHtml}
              dataAttrs={
                activeItem.hasBlockBody
                  ? { 'data-mora-block-render': 'body', 'data-mora-block-scope': 'results-review', 'data-mora-block-key': activeItem.blockKey }
                  : undefined
              }
            />

            <div className="mora-review-choices">
              <div className={`mora-review-choice ${activeItem.correct ? 'is-good' : 'is-warn'}`}>
                <span className="mora-review-choice-lbl">Your choice</span>
                <div className="mora-review-choice-val" dangerouslySetInnerHTML={{ __html: activeItem.correct ? activeItem.correctHtml : activeItem.chosenHtml }} />
              </div>
              {!activeItem.correct && (
                <div className="mora-review-choice is-good">
                  <span className="mora-review-choice-lbl">Correct answer</span>
                  <div className="mora-review-choice-val" dangerouslySetInnerHTML={{ __html: activeItem.correctHtml }} />
                </div>
              )}
            </div>

            {activeItem.hasExplanation && (
              <div className="mora-review-foot">
                <div className="ri-exp">
                  <strong>Official Walkthrough</strong>
                  <MemoReviewHtml
                    key={`rev-exp-${activeItem.key}`}
                    html={activeItem.explanationHtml}
                    dataAttrs={
                      activeItem.hasBlockExplanation
                        ? { 'data-mora-block-render': 'explanation', 'data-mora-block-scope': 'results-review', 'data-mora-block-key': activeItem.blockKey }
                        : undefined
                    }
                  />
                </div>
              </div>
            )}

            <div className="mora-single-review-nav">
              <button
                type="button"
                data-review-next=""
                className="mora-review-nav-btn mora-review-nav-next"
                disabled={clampedIdx >= totalItems - 1}
                onClick={() => setActiveReviewIdx(i => Math.min(totalItems - 1, i + 1))}
              >
                <span>Next</span>
                <span aria-hidden="true">→</span>
              </button>
              <button
                type="button"
                data-review-next-wrong=""
                className="mora-review-nav-btn mora-review-nav-wrong"
                disabled={nextWrongIdx === -1}
                onClick={() => { if (nextWrongIdx !== -1) setActiveReviewIdx(nextWrongIdx); }}
              >
                <span>Next wrong</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
