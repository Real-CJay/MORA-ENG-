import { memo, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { V2FlagOptionItem } from './QuestionPlayerView';
import { playCompleteSound } from './soundEffects';

function useCountUp(target: number | null, durationMs = 680): number | null {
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
  const r = 46;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - Math.max(0, Math.min(100, pct)) / 100);
  const stroke = percent === null ? '#3B5BFF' : percent >= 75 ? '#2ac852' : '#F5B800';

  useEffect(() => {
    playCompleteSound();
  }, []);

  return (
    <div className="mora-celebrate-stage mora-score-ring" aria-label={percent === null ? sublabel : `${percent}% (${sublabel})`}>
      <svg className="mora-score-ring-svg" viewBox="0 0 112 112" aria-hidden="true">
        <circle cx="56" cy="56" r={r} fill="none" stroke="#F1F5F9" strokeWidth="9" />
        <circle
          cx="56"
          cy="56"
          r={r}
          fill="none"
          stroke={stroke}
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          transform="rotate(-90 56 56)"
        />
      </svg>
      <div className="mora-score-ring-center">
        <span className="mora-score-ring-num">{percent === null ? '✓' : `${pct}%`}</span>
        <span className="mora-score-ring-sub">{sublabel}</span>
      </div>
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

function JanudaCallout({ wrong, topicLabel, onAskJanuda }: { wrong: number; topicLabel?: string; onAskJanuda?: () => void }) {
  if (!onAskJanuda) return null;
  return (
    <div className="mora-res-januda">
      <div className="mora-res-januda-left">
        <div className="mora-res-januda-avatar">
          <img src="/assets/mora-design/v1/avatar-januda.svg" alt="" width={36} height={36} />
        </div>
        <div className="mora-res-januda-copy">
          <strong>Ask Januda about your mistakes</strong>
          <span>
            {wrong > 0
              ? `Get step-by-step explanations for the ${wrong} ${topicLabel ? `${topicLabel} ` : ''}question${wrong === 1 ? '' : 's'} you missed.`
              : `Get deeper intuition and past-paper tips${topicLabel ? ` on ${topicLabel}` : ''}.`}
          </span>
        </div>
      </div>
      <button type="button" className="mora-res-januda-btn" onClick={onAskJanuda}>
        Ask Januda →
      </button>
    </div>
  );
}

export interface LegacyReviewItemViewModel {
  key: string;
  correct: boolean;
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

  if (props.kind === 'v2-results') {
    const selfAssessedTotal =
      props.selfAssessedCorrect + props.selfAssessedPartial + props.selfAssessedIncorrect;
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
      <div className="mora-results-shell" data-react-results="v2-results">
        <div className="mora-res-topbar">
          <div className="mora-res-crumb">
            <span className="mora-res-eyebrow">Quiz Breakdown</span>
            {props.moduleLabel && (
              <span className="mora-res-crumb-text">
                {props.moduleLabel}{props.topicLabel ? ` · ${props.topicLabel}` : ''}
              </span>
            )}
          </div>
        </div>

        <div className="mora-res-bento">
          <div className="mora-res-main">
            <div className="res-card mora-res-hero">
              <ScoreRing
                percent={props.automaticPercent}
                sublabel={props.automaticTotal > 0 ? `${props.automaticCorrect} / ${props.automaticTotal}` : `${props.manualCompleted} / ${props.manualTotal}`}
              />
              <div className="mora-res-hero-copy">
                <h1 className="res-title">{props.gradeLabel || 'Quiz Complete'}</h1>
                <p className="mora-results-note">
                  Device score. After syncing, Quiz History shows the server-regraded score.
                </p>
                <div className="mora-res-pills">
                  {props.assisted && (
                    <span className="mora-res-pill v2-assisted-result" data-tone="warn">
                      Assisted · hints used · not ranked
                    </span>
                  )}
                  <span className="mora-res-pill mora-results-save-status" role="status" data-tone={props.saveStatus === 'failed' ? 'warn' : 'muted'}>
                    {statusText}
                  </span>
                </div>
              </div>
            </div>

            <div className="results-stats mora-results-stats">
              <div className="rs-card good">
                <div className="rs-val">{props.automaticCorrect}</div>
                <div className="rs-lbl">Correct</div>
              </div>
              <div className="rs-card bad">
                <div className="rs-val">{autoWrong}</div>
                <div className="rs-lbl">Incorrect</div>
              </div>
              <div className="rs-card mid">
                <div className="rs-val">{props.totalQuestions}</div>
                <div className="rs-lbl">Total</div>
              </div>
              <div className="rs-card mid">
                <div className="rs-val">{props.manualTotal > 0 ? `${props.manualCompleted}/${props.manualTotal}` : '—'}</div>
                <div className="rs-lbl">Manual</div>
              </div>
            </div>

            <div className="v2-result-actions mora-results-actions">
              <button type="button" className="btn-check mora-btn-primary" onClick={props.onContinue}>
                Continue →
              </button>
              {props.saveStatus === 'failed' && (
                <button type="button" className="btn-check mora-btn-warn" onClick={props.onRetrySave}>
                  Retry save
                </button>
              )}
              <button type="button" className="btn-check mora-btn-secondary" onClick={props.onToggleReview}>
                {props.showReview ? 'Hide review' : 'Review answers'}
              </button>
            </div>
          </div>

          <div className="mora-res-side">
            <div className="mora-res-insights">
              <div className="mora-res-insights-head">
                <h2>Attempt Summary</h2>
                <span className="mora-res-smart-pill">Verified</span>
              </div>
              <div className="mora-res-v2-summary">
                {props.automaticPercent === null ? (
                  <p>No automatic score for this attempt.</p>
                ) : (
                  <p>
                    Automatic Score: <strong>{props.automaticCorrect} / {props.automaticTotal}</strong> ({props.automaticPercent}%)
                  </p>
                )}
                {props.manualTotal > 0 && (
                  <p>
                    Manual / Self-Assessed: <strong>{props.manualCompleted} / {props.manualTotal}</strong> completed
                  </p>
                )}
                {selfAssessedTotal > 0 && (
                  <p>
                    Self-Assessed: {props.selfAssessedCorrect} correct, {props.selfAssessedPartial} partial, {props.selfAssessedIncorrect} incorrect
                  </p>
                )}
              </div>
            </div>
            <JanudaCallout wrong={autoWrong} topicLabel={props.topicLabel} onAskJanuda={props.onAskJanuda} />
          </div>
        </div>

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
      <div className="mora-results-shell" data-react-results="all-done">
        <div className="mora-res-topbar">
          <div className="mora-res-crumb">
            <span className="mora-res-eyebrow">Complete Record</span>
            <span className="mora-res-crumb-text">{props.subjectLabel}</span>
          </div>
        </div>
        <div className="results mora-res-hero mora-res-hero-solo">
          <ScoreRing percent={props.percent} sublabel={`${props.correctCount} / ${props.answeredCount}`} />
          <div className="mora-res-hero-copy">
            <h1>All Questions Completed!</h1>
            <p className="mora-results-note">
              You have answered every {props.modeQuestionLabel} question in <strong>{props.subjectLabel}</strong>.
            </p>
            <div className="results-btns mora-results-actions">
              <button type="button" className="primary mora-btn-primary" onClick={props.onBackToModule}>
                ← Back to module
              </button>
              <button type="button" className="mora-btn-secondary" onClick={() => setAllDoneReviewOpen(o => !o)}>
                {allDoneReviewOpen ? 'Hide Review ▴' : 'Show Review ▾'}
              </button>
            </div>
          </div>
        </div>
        <div className="results-stats mora-results-stats">
          <div className="rs-card mid"><div className="rs-val">{props.answeredCount}</div><div className="rs-lbl">Answered</div></div>
          <div className="rs-card good"><div className="rs-val">{props.correctCount}</div><div className="rs-lbl">Correct</div></div>
          <div className="rs-card bad"><div className="rs-val">{props.incorrectCount}</div><div className="rs-lbl">Incorrect</div></div>
          <div className="rs-card mid"><div className="rs-val">{props.percent}%</div><div className="rs-lbl">Score</div></div>
        </div>
        {allDoneReviewOpen && (
          <div className="review-list mora-res-review-drawer">
            <div className="mora-res-filter-row">
              {(['all', 'wrong', 'correct'] as const).map(f => (
                <button key={f} type="button" className={`mora-res-filter-pill${filter === f ? ' is-active' : ''}`} onClick={() => setFilter(f)}>
                  {f === 'all' ? `All (${props.reviewItems.length})` : f === 'wrong' ? `Incorrect (${props.incorrectCount})` : `Correct (${props.correctCount})`}
                </button>
              ))}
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

  // Bundled Results (`legacy-results`) — Zero-Scroll Desktop 2-Column Mora Bento
  const dots = props.questionDots || props.reviewItems.map((r, i) => ({ num: i + 1, correct: r.correct }));
  const strengths = props.strengths || props.unitBreakdown.filter(u => u.percent >= 70);
  const needsWork = props.needsWork || props.unitBreakdown.filter(u => u.percent < 70);
  const filteredReview = props.reviewItems
    .map((item, idx) => ({ item, num: idx + 1 }))
    .filter(({ item }) => (filter === 'correct' ? item.correct : filter === 'wrong' ? !item.correct : true));

  return (
    <div className="mora-results-shell" data-react-results="legacy-results">
      <div className="mora-res-topbar">
        <div className="mora-res-crumb">
          <span className="mora-res-eyebrow">Quiz Breakdown</span>
          {props.moduleLabel && (
            <span className="mora-res-crumb-text">
              {props.moduleLabel}{props.topicLabel ? ` · ${props.topicLabel}` : ''}
            </span>
          )}
        </div>
        <div className="mora-res-util">
          <button type="button" onClick={props.onSaveHtml} title="Save review as HTML file">Save HTML</button>
          <button type="button" onClick={props.onShare} title="Copy results to clipboard">Share</button>
          <button type="button" onClick={props.onHome}>Home</button>
        </div>
      </div>

      <div className="mora-res-bento">
        <div className="mora-res-main">
          <div className="results mora-res-hero">
            <ScoreRing percent={props.pct} sublabel={`${props.score} / ${props.total}`} />
            <div className="mora-res-hero-copy">
              <h1 className="mora-results-grade">{props.gradeLabel}</h1>
              <p className="mora-results-msg">{props.gradeMsg}</p>
              <div className="mora-res-pills">
                {typeof props.xpEarned === 'number' && (
                  <span className="mora-res-pill" data-tone="good">+{props.xpEarned} XP</span>
                )}
                {typeof props.streakDays === 'number' && props.streakDays > 0 && (
                  <span className="mora-res-pill" data-tone="warn">{props.streakDays}-day streak</span>
                )}
                <span className="mora-res-pill" data-tone="muted">Device score</span>
              </div>
              {props.isTargetMode && (
                <div className="mora-grade-scale">
                  <span>F &lt;35%</span><span>S 35–50%</span><span>C 50–65%</span><span>B 65–75%</span><span>A 75%+</span>
                </div>
              )}
            </div>
          </div>

          <div className="results-stats mora-results-stats">
            <div className="rs-card good"><div className="rs-val">{props.score}</div><div className="rs-lbl">Correct</div></div>
            <div className="rs-card bad"><div className="rs-val">{props.wrong}</div><div className="rs-lbl">Incorrect</div></div>
            <div className="rs-card mid"><div className="rs-val">{props.total}</div><div className="rs-lbl">Total</div></div>
            <div className="rs-card mid"><div className={`rs-val${props.isTimeUp ? ' is-warn' : ''}`}>{props.timeText}</div><div className="rs-lbl">Time</div></div>
          </div>

          <div className="results-btns mora-results-actions">
            {props.wrong > 0 && !props.isTargetMode && (
              <button type="button" className="warning mora-btn-warn" onClick={props.onRetryWrong}>
                Retry Incorrect ({props.wrong})
              </button>
            )}
            {props.onPracticeWeakAreas && props.wrong > 0 ? (
              <button type="button" className="primary mora-btn-primary" onClick={props.onPracticeWeakAreas}>
                Practice Weak Areas →
              </button>
            ) : (
              <button type="button" className="primary mora-btn-primary" onClick={props.onPrimary}>
                {props.pathAttempt ? 'Back to module' : 'New Quiz →'}
              </button>
            )}
            <button
              type="button"
              className="mora-btn-secondary"
              onClick={props.onBackToModule || props.onPrimary}
            >
              ← Back to module
            </button>
          </div>
        </div>

        <div className="mora-res-side">
          <div className="mora-res-insights">
            <div className="mora-res-insights-head">
              <h2>Post-Quiz Insights</h2>
              <span className="mora-res-smart-pill">Smart Practice</span>
            </div>
            <div className="mora-res-insights-grid">
              <div className="mora-res-box" data-tone="good">
                <div className="mora-res-box-title">Strengths</div>
                {strengths.length === 0 ? (
                  <p className="mora-res-box-empty">Reach 70%+ in a topic to mark it mastered.</p>
                ) : (
                  <div className="mora-res-bars">
                    {strengths.map(row => (
                      <div key={row.unit} className="mora-res-bar-item">
                        <div className="mora-res-bar-top">
                          <span>{row.name}</span>
                          <strong>{row.percent}% · {row.correct}/{row.total}</strong>
                        </div>
                        <div className="mora-res-bar-track"><div className="mora-res-bar-fill" style={{ width: `${row.percent}%` }} /></div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="mora-res-box" data-tone="warn">
                <div className="mora-res-box-title">Needs Work</div>
                {needsWork.length === 0 ? (
                  <p className="mora-res-box-empty">Zero weak spots detected in this sprint.</p>
                ) : (
                  <div className="mora-res-bars">
                    {needsWork.map(row => (
                      <div key={row.unit} className="mora-res-bar-item">
                        <div className="mora-res-bar-top">
                          <span>{row.name}</span>
                          <strong>{row.percent}% · {row.correct}/{row.total}</strong>
                        </div>
                        <div className="mora-res-bar-track"><div className="mora-res-bar-fill" style={{ width: `${Math.max(8, row.percent)}%` }} /></div>
                      </div>
                    ))}
                    <p className="mora-res-box-sub">{props.wrong} question{props.wrong === 1 ? '' : 's'} queued for Smart Practice.</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <JanudaCallout wrong={props.wrong} topicLabel={props.topicLabel} onAskJanuda={props.onAskJanuda} />
        </div>
      </div>

      <section className="mora-res-breakdown-bar" aria-label="Question Breakdown">
        <div className="mora-res-breakdown-left">
          <div className="mora-res-breakdown-title">
            <strong>Question Breakdown</strong>
            <span>{props.total} questions</span>
          </div>
          {dots.length > 0 && (
            <div className="mora-q-dots">
              {dots.map(d => (
                <button
                  key={d.num}
                  type="button"
                  className={`mora-q-dot ${d.correct ? 'is-good' : 'is-warn'}`}
                  title={`Question ${d.num} (${d.correct ? 'Correct' : 'Needs review'})`}
                  onClick={() => (props.onOpenReviewAt ? props.onOpenReviewAt(d.num) : props.onToggleReview())}
                >
                  {d.num}
                </button>
              ))}
            </div>
          )}
        </div>
        <button type="button" className="mora-res-review-toggle" onClick={props.onToggleReview} aria-expanded={props.showReview}>
          {props.showReview ? 'Hide Review ▴' : 'Show Review ▾'}
        </button>
      </section>

      {props.showReview && (
        <div className="review-list mora-res-review-drawer">
          <div className="mora-res-filter-row">
            {(['all', 'wrong', 'correct'] as const).map(f => (
              <button key={f} type="button" className={`mora-res-filter-pill${filter === f ? ' is-active' : ''}`} onClick={() => setFilter(f)}>
                {f === 'all' ? `All (${props.reviewItems.length})` : f === 'wrong' ? `Incorrect (${props.wrong})` : `Correct (${props.score})`}
              </button>
            ))}
          </div>
          {filteredReview.map(({ item, num }) => (
            <div
              key={item.key}
              id={`mora-review-q-${num}`}
              className={`review-item mora-math-scope mora-review-card ${item.correct ? 'correct-item' : 'wrong-item'}`}
            >
              <div className="mora-review-head">
                <span className="mora-review-num">Q{num}</span>
                <span className={`mora-review-badge ${item.correct ? 'is-good' : 'is-warn'}`}>
                  {item.correct ? '✓ Correct' : '× Needs review'}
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
              <div className="ri-ans">
                {item.correct ? (
                  <span className="c">✓ <span dangerouslySetInnerHTML={{ __html: item.correctHtml }} /></span>
                ) : (
                  <>
                    <span className="w">× Your choice: <span dangerouslySetInnerHTML={{ __html: item.chosenHtml }} /></span>
                    <span className="c">✓ Correct: <span dangerouslySetInnerHTML={{ __html: item.correctHtml }} /></span>
                  </>
                )}
              </div>
              {item.hasExplanation && (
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
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
