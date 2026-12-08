import { memo, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { V2FlagOptionItem } from './QuestionPlayerView';
import { playCompleteSound } from './soundEffects';

function useCountUp(target: number | null, durationMs = 780): number | null {
  const [val, setVal] = useState<number | null>(() => {
    if (target === null) return null;
    const reduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return reduced || typeof requestAnimationFrame !== 'function' ? target : 0;
  });

  useEffect(() => {
    if (target === null) {
      setVal(null);
      return;
    }
    const reduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof requestAnimationFrame !== 'function') {
      setVal(target);
      return;
    }
    let raf = 0;
    const t0 = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const tick = (now: number) => {
      const u = Math.min(1, (now - t0) / durationMs);
      setVal(Math.round(target * (1 - Math.pow(1 - u, 3))));
      if (u < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, durationMs]);

  return val;
}

function ScoreRing({ percent, sublabel }: { percent: number | null; sublabel: string }) {
  const animPct = useCountUp(percent ?? 100);
  const pct = animPct ?? percent ?? 100;
  const size = 166;
  const stroke = 12;
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - Math.max(0, Math.min(100, pct)) / 100);
  const gradId = percent === null ? 'moraScoreBlue' : percent >= 75 ? 'moraScoreGreen' : 'moraScoreAmber';

  useEffect(() => {
    playCompleteSound();
  }, []);

  return (
    <div className="mora-celebrate-stage mora-score-ring" aria-label={percent === null ? sublabel : `${percent}% (${sublabel})`}>
      <svg className="mora-score-ring-svg" width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <defs>
          <linearGradient id="moraScoreAmber" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
          <linearGradient id="moraScoreGreen" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2ac852" />
            <stop offset="100%" stopColor="#008A5E" />
          </linearGradient>
          <linearGradient id="moraScoreBlue" x1="0%" y1="0%" x2="100%" y2="100%">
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
          strokeDashoffset={offset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      <div className="mora-score-ring-center">
        <span className="mora-score-ring-num">{percent === null ? '✓' : `${pct}%`}</span>
        <span className="mora-score-ring-sub">{sublabel}</span>
      </div>
    </div>
  );
}

function StatIcon({ kind }: { kind: 'good' | 'bad' | 'total' | 'time' }) {
  if (kind === 'good') {
    return (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" /><path d="m9 12 2 2 4-4" />
      </svg>
    );
  }
  if (kind === 'bad') {
    return (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" /><path d="m15 9-6 6M9 9l6 6" />
      </svg>
    );
  }
  if (kind === 'time') {
    return (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m3 17 2 2 4-4M3 7l2 2 4-4M13 6h8M13 12h8M13 18h8" />
    </svg>
  );
}

function CenterpieceStatBar({
  items
}: {
  items: { tone: 'good' | 'bad' | 'total' | 'time'; val: string | number; lbl: string; warnVal?: boolean }[];
}) {
  return (
    <div className="results-stats mora-res-statbar">
      {items.map(it => (
        <div key={it.lbl} className={`rs-card mora-res-statitem is-${it.tone}`}>
          <div className="mora-res-staticon">
            <StatIcon kind={it.tone} />
          </div>
          <div className="mora-res-statcopy">
            <div className={`rs-val${it.warnVal ? ' is-warn' : ''}`}>{it.val}</div>
            <div className="rs-lbl">{it.lbl}</div>
          </div>
        </div>
      ))}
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
  onChange: (f: 'all' | 'wrong' | 'correct') => void;
  total: number;
  wrong: number;
  correct: number;
}) {
  return (
    <div className="mora-res-seg">
      {(['all', 'wrong', 'correct'] as const).map(f => (
        <button key={f} type="button" className={`mora-res-seg-btn${filter === f ? ' is-active' : ''}`} onClick={() => onChange(f)}>
          {f === 'all' ? `All (${total})` : f === 'wrong' ? `Incorrect (${wrong})` : `Correct (${correct})`}
        </button>
      ))}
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
  const [selectedQNum, setSelectedQNum] = useState<number | null>(null);
  const [allDoneReviewOpen, setAllDoneReviewOpen] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);
  const reviewDrawerRef = useRef<HTMLDivElement>(null);

  if (props.kind === 'v2-results') {
    const statusText =
      props.saveStatus === 'failed'
        ? 'Save was not queued. Retry before leaving.'
        : props.saveStatus === 'pending'
          ? 'Queuing progress…'
          : props.saveStatus === 'queued'
            ? 'Progress queued for sync.'
            : 'Device score · synced to Quiz History.';
    const autoWrong = Math.max(0, props.automaticTotal - props.automaticCorrect);

    return (
      <div className="mora-results-shell mora-res-bento" data-react-results="v2-results">
        <div className="mora-res-topbar">
          <div className="mora-res-crumb">
            <span className="mora-res-eyebrow">Quiz Breakdown</span>
            {props.moduleLabel && (
              <span className="mora-res-crumb-text">
                <strong>{props.moduleLabel}</strong>
                {props.topicLabel ? <> · <span>{props.topicLabel}</span></> : null}
              </span>
            )}
          </div>
          <div className="mora-res-util">
            {props.onReplayCelebration && (
              <button type="button" onClick={props.onReplayCelebration}>Replay</button>
            )}
            {props.onAskJanuda && (
              <button type="button" className="mora-res-januda-pill" onClick={props.onAskJanuda}>
                Ask Januda →
              </button>
            )}
          </div>
        </div>

        <section className="res-card mora-res-centerpiece">
          <div className="mora-res-center-hero">
            <ScoreRing
              percent={props.automaticPercent}
              sublabel={props.automaticTotal > 0 ? `${props.automaticCorrect} / ${props.automaticTotal}` : `${props.manualCompleted} / ${props.manualTotal}`}
            />
            <div className="mora-res-center-copy">
              <h1 className="res-title">{props.gradeLabel || 'Quiz Complete'}</h1>
              <p className="mora-results-note">{statusText}</p>
              {props.assisted && (
                <span className="mora-res-pill v2-assisted-result" data-tone="warn">
                  Assisted · hints used · not ranked
                </span>
              )}
            </div>
          </div>
          <CenterpieceStatBar
            items={[
              { tone: 'good', val: props.automaticCorrect, lbl: 'Correct' },
              { tone: 'bad', val: autoWrong, lbl: 'Incorrect' },
              { tone: 'total', val: props.totalQuestions, lbl: 'Total' },
              { tone: 'time', val: props.manualTotal > 0 ? `${props.manualCompleted}/${props.manualTotal}` : '—', lbl: 'Manual' }
            ]}
          />
        </section>

        <section className="v2-result-actions mora-res-dock">
          <button type="button" className="btn-check mora-btn-emerald" onClick={props.onToggleReview}>
            {props.showReview ? 'Hide review' : 'Review answers'}
          </button>
          <button type="button" className="btn-check mora-smart-border" onClick={props.onContinue}>
            <span className="mora-smart-surface">
              <span className="mora-aurora-sweep" aria-hidden="true" />
              <span>Continue →</span>
            </span>
          </button>
        </section>
        {props.saveStatus === 'failed' && (
          <div className="mora-res-subbar">
            <button type="button" className="btn-check mora-btn-amber" onClick={props.onRetrySave}>
              Retry save
            </button>
          </div>
        )}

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
        <div className="mora-res-topbar">
          <div className="mora-res-crumb">
            <span className="mora-res-eyebrow">Complete Record</span>
            <span className="mora-res-crumb-text"><strong>{props.subjectLabel}</strong></span>
          </div>
        </div>
        <section className="results mora-res-centerpiece">
          <div className="mora-res-center-hero">
            <ScoreRing percent={props.percent} sublabel={`${props.correctCount} / ${props.answeredCount}`} />
            <div className="mora-res-center-copy">
              <h1>All Questions Completed!</h1>
              <p className="mora-results-note">
                You have answered every {props.modeQuestionLabel} question in <strong>{props.subjectLabel}</strong>.
              </p>
            </div>
          </div>
          <CenterpieceStatBar
            items={[
              { tone: 'good', val: props.correctCount, lbl: 'Correct' },
              { tone: 'bad', val: props.incorrectCount, lbl: 'Incorrect' },
              { tone: 'total', val: props.answeredCount, lbl: 'Answered' },
              { tone: 'time', val: `${props.percent}%`, lbl: 'Score' }
            ]}
          />
        </section>
        <section className="results-btns mora-res-dock">
          <button type="button" className="mora-btn-amber" onClick={props.onBackToModule}>
            ← Back to module
          </button>
          <button type="button" className="primary mora-btn-emerald" onClick={() => setAllDoneReviewOpen(o => !o)}>
            {allDoneReviewOpen ? 'Hide Review' : 'Review Answers'}
          </button>
        </section>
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

  // Bundled Results (`legacy-results`) — Balanced Single-Screen Mora Centerpiece
  const dots = props.questionDots || props.reviewItems.map((r, i) => ({ num: i + 1, correct: r.correct }));
  const filteredReview = props.reviewItems
    .map((item, idx) => ({ item, idx, num: idx + 1 }))
    .filter(({ item }) => (filter === 'correct' ? item.correct : filter === 'wrong' ? !item.correct : true));

  const openAndScroll = (num?: number) => {
    if (typeof num === 'number') {
      setSelectedQNum(num);
      if (props.onOpenReviewAt) {
        props.onOpenReviewAt(num);
        return;
      }
    }
    if (!props.showReview) {
      props.onToggleReview();
      setTimeout(() => {
        reviewDrawerRef.current?.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
      }, 90);
    } else if (typeof num === 'number') {
      document.getElementById(`mora-review-q-${num}`)?.scrollIntoView?.({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleShareClick = () => {
    props.onShare();
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2000);
  };

  return (
    <div className="mora-results-shell mora-res-bento" data-react-results="legacy-results">
      {/* Sub-header Bar */}
      <div className="mora-res-topbar">
        <div className="mora-res-crumb">
          <span className="mora-res-eyebrow">Quiz Breakdown</span>
          {props.moduleLabel && (
            <span className="mora-res-crumb-text">
              <strong>{props.moduleLabel}</strong>
              {props.topicLabel ? <> · <span>{props.topicLabel}</span></> : null}
            </span>
          )}
        </div>
        <div className="mora-res-util">
          {props.onReplayCelebration && (
            <button type="button" onClick={props.onReplayCelebration}>Replay</button>
          )}
          <button type="button" onClick={props.onSaveHtml} title="Save review as HTML file">Save HTML</button>
          <button
            type="button"
            className={`mora-res-share-pill${copiedShare ? ' is-copied' : ''}`}
            onClick={handleShareClick}
            title="Copy results to clipboard"
          >
            {copiedShare ? '✓ Copied' : 'Share'}
          </button>
        </div>
      </div>

      {/* Unified Centerpiece Card: Score Ring + Verdict + Integrated 4-Column Stat Bar */}
      <section className="results mora-res-centerpiece">
        <div className="mora-res-center-hero">
          <ScoreRing percent={props.pct} sublabel={`${props.score} / ${props.total}`} />
          <div className="mora-res-center-copy">
            <h1 className="mora-results-grade">{props.gradeLabel}</h1>
            {typeof props.xpEarned === 'number' && (
              <div className="mora-res-xp-badge">✦ +{props.xpEarned} XP</div>
            )}
            {props.isTargetMode && (
              <div className="mora-grade-scale">
                <span>F &lt;35%</span><span>S 35–50%</span><span>C 50–65%</span><span>B 65–75%</span><span>A 75%+</span>
              </div>
            )}
          </div>
        </div>

        <CenterpieceStatBar
          items={[
            { tone: 'good', val: props.score, lbl: 'Correct' },
            { tone: 'bad', val: props.wrong, lbl: 'Incorrect' },
            { tone: 'total', val: props.total, lbl: 'Total' },
            { tone: 'time', val: props.timeText, lbl: 'Time', warnVal: props.isTimeUp }
          ]}
        />
      </section>

      {/* Balanced 2-Column Action Dock */}
      <section className="results-btns mora-res-dock">
        {props.wrong > 0 && !props.isTargetMode ? (
          <button type="button" className="warning mora-btn-amber" onClick={props.onRetryWrong}>
            ↻ Retry Incorrect ({props.wrong})
          </button>
        ) : (
          <button type="button" className="mora-btn-amber" onClick={props.onBackToModule || props.onPrimary}>
            ← Back to module
          </button>
        )}

        {props.onPracticeWeakAreas && props.wrong > 0 ? (
          <button type="button" className="primary mora-smart-border" onClick={props.onPracticeWeakAreas}>
            <span className="mora-smart-surface">
              <span className="mora-aurora-sweep" aria-hidden="true" />
              <span className="mora-smart-spark">✦</span>
              <span>Practice Weak Areas</span>
              <span>→</span>
            </span>
          </button>
        ) : (
          <button type="button" className="primary mora-smart-border" onClick={props.onPrimary}>
            <span className="mora-smart-surface">
              <span className="mora-aurora-sweep" aria-hidden="true" />
              <span>{props.pathAttempt ? 'Back to module' : 'New Quiz →'}</span>
            </span>
          </button>
        )}
      </section>

      {/* Compact Secondary Utility Row: Back to module + Docked Ask Januda */}
      <div className="mora-res-subbar">
        {props.wrong > 0 && !props.isTargetMode && (
          <button type="button" className="mora-btn-secondary" onClick={props.onBackToModule || props.onPrimary}>
            ← Back to module
          </button>
        )}
        {props.onAskJanuda && (
          <button type="button" className="mora-res-januda-pill" onClick={props.onAskJanuda}>
            Ask Januda about your mistakes →
          </button>
        )}
      </div>

      {/* Interactive Question Breakdown Card */}
      <section className="mora-res-breakdown-card" aria-label="Question Breakdown">
        <div className="mora-res-breakdown-head">
          <div className="mora-res-breakdown-title">
            <strong>Question Breakdown</strong>
            <span>· {props.total} questions</span>
          </div>
          <div className="mora-res-legend">
            <span><i className="is-good" />Correct ({props.score})</span>
            <span><i className="is-warn" />Incorrect ({props.wrong})</span>
          </div>
        </div>

        <div className="mora-res-breakdown-bar">
          {dots.length > 0 && (
            <div className="mora-q-dots">
              {dots.map(d => (
                <button
                  key={d.num}
                  type="button"
                  className={`mora-q-dot ${d.correct ? 'is-good' : 'is-warn'}${props.showReview && selectedQNum === d.num ? ' is-selected' : ''}`}
                  title={`Question ${d.num} (${d.correct ? 'Correct' : 'Incorrect'})`}
                  onClick={() => openAndScroll(d.num)}
                >
                  {d.num}
                </button>
              ))}
            </div>
          )}
          <button
            type="button"
            className={`mora-res-review-toggle${props.showReview ? ' is-open' : ''}`}
            onClick={() => (props.showReview ? props.onToggleReview() : openAndScroll())}
            aria-expanded={props.showReview}
          >
            {props.showReview ? 'Hide' : 'Review'}
          </button>
        </div>

        {props.showReview && (
          <div ref={reviewDrawerRef} className="review-list mora-res-review-drawer">
            <div className="mora-res-filter-bar">
              <ReviewFilterSeg
                filter={filter}
                onChange={setFilter}
                total={props.reviewItems.length}
                wrong={props.wrong}
                correct={props.score}
              />
              <div className="mora-res-qjump">
                {filteredReview.map(({ num }) => (
                  <button
                    key={num}
                    type="button"
                    className={`mora-res-qjump-pill${selectedQNum === num ? ' is-active' : ''}`}
                    onClick={() => {
                      setSelectedQNum(num);
                      document.getElementById(`mora-review-q-${num}`)?.scrollIntoView?.({ behavior: 'smooth', block: 'center' });
                    }}
                  >
                    Q{num}
                  </button>
                ))}
              </div>
            </div>

            {filteredReview.map(({ item, idx, num }) => (
              <div
                key={item.key}
                id={`mora-review-q-${num}`}
                className={`review-item mora-math-scope mora-review-card ${item.correct ? 'correct-item' : 'wrong-item'}`}
              >
                <div className="mora-review-head">
                  <div className="mora-review-tags">
                    <span className="mora-review-num">Question {num}</span>
                    {item.unitName && <span className="mora-review-unit">{item.unitName}</span>}
                    {item.year && <span className="mora-review-year">{item.year}</span>}
                  </div>
                  <span className={`mora-review-badge ${item.correct ? 'is-good' : 'is-warn'}`}>
                    {item.correct ? '✓ Correct' : '× Incorrect'}
                  </span>
                </div>
                {!item.hasBlockBody && item.figureSrc && (
                  <div className="mora-review-figure">
                    <img
                      src={item.figureSrc}
                      alt={item.figureAlt || 'Figure'}
                      title="Click to enlarge"
                      onClick={e => props.onEnlargeFigure(e.currentTarget.src, e.currentTarget.alt, item.rawTextSingleLine)}
                    />
                  </div>
                )}
                <MemoReviewHtml
                  key={`rev-body-${item.key}`}
                  className="ri-q"
                  html={item.bodyHtml}
                  dataAttrs={
                    item.hasBlockBody
                      ? { 'data-mora-block-render': 'body', 'data-mora-block-scope': 'results-review', 'data-mora-block-key': item.blockKey }
                      : undefined
                  }
                />
                <div className="mora-review-choices">
                  <div className={`mora-review-choice ${item.correct ? 'is-good' : 'is-warn'}`}>
                    <span className="mora-review-choice-lbl">Your choice</span>
                    <div className="mora-review-choice-val" dangerouslySetInnerHTML={{ __html: item.correct ? item.correctHtml : item.chosenHtml }} />
                  </div>
                  {!item.correct && (
                    <div className="mora-review-choice is-good">
                      <span className="mora-review-choice-lbl">Correct answer</span>
                      <div className="mora-review-choice-val" dangerouslySetInnerHTML={{ __html: item.correctHtml }} />
                    </div>
                  )}
                </div>
                <div className="mora-review-foot">
                  {item.hasExplanation ? (
                    <div className="ri-exp">
                      <strong>Official Walkthrough</strong>
                      <MemoReviewHtml
                        key={`rev-exp-${item.key}`}
                        html={item.explanationHtml}
                        dataAttrs={
                          item.hasBlockExplanation
                            ? { 'data-mora-block-render': 'explanation', 'data-mora-block-scope': 'results-review', 'data-mora-block-key': item.blockKey }
                            : undefined
                        }
                      />
                    </div>
                  ) : <div />}
                  {props.onAskJanudaQuestion && (
                    <button
                      type="button"
                      className="mora-review-ask-btn"
                      onClick={() => props.onAskJanudaQuestion?.(idx)}
                    >
                      Ask Januda →
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
