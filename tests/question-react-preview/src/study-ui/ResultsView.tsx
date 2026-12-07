import { memo, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { V2FlagOptionItem } from './QuestionPlayerView';
import { playCompleteSound } from './soundEffects';

function useCountUp(target: number | null, durationMs = 580): number | null {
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
      const ease = 1 - Math.pow(1 - u, 3);
      setVal(Math.round(target * ease));
      if (u < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, durationMs]);

  return val;
}

function CompletionHero({ percent }: { percent: number | null }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const animPct = useCountUp(percent ?? 100);
  const pct = animPct ?? percent ?? 100;
  const r = 56;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - Math.max(0, Math.min(100, pct)) / 100);
  const stroke = percent === null ? '#3B5BFF' : percent >= 75 ? '#28CC75' : percent < 50 ? '#FFC800' : '#3B5BFF';

  useEffect(() => {
    playCompleteSound();
    const el = hostRef.current;
    const api = (window as unknown as {
      MoraMascotPlayer?: { create: (h: HTMLElement) => { request: (k: string) => void; destroy: () => void } };
    }).MoraMascotPlayer;
    if (!el || !api?.create) return;
    el.replaceChildren();
    const player = api.create(el);
    player.request(percent !== null && percent >= 70 ? 'big-celebration' : 'short-celebration');
    return () => player.destroy();
  }, [percent]);

  return (
    <div className="mora-celebrate-stage" aria-hidden="true">
      <svg className="mora-celebrate-arc" viewBox="0 0 132 132">
        <circle cx="66" cy="66" r={r} fill="#F7F7F8" stroke="#E5E5E5" strokeWidth="6" />
        <circle
          cx="66"
          cy="66"
          r={r}
          fill="none"
          stroke={stroke}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          transform="rotate(-90 66 66)"
        />
      </svg>
      <div ref={hostRef} className="mora-celebrate-lottie">
        <img src="/assets/mascot/v1/mascot.svg" alt="" width={72} height={72} className="mora-celebrate-mascot" />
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
  const animAutoPct = useCountUp(props.kind === 'v2-results' ? props.automaticPercent : null);
  const animLegacyPct = useCountUp(props.kind === 'legacy-results' ? props.pct : null);
  const animDonePct = useCountUp(props.kind === 'all-done' ? props.percent : null);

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
            : '';

    return (
      <div className="mora-results-shell" data-react-results="v2-results">
        <div className="res-card mora-results-card">
          <CompletionHero percent={props.automaticPercent} />
          <div className="res-title">Quiz Complete</div>
          {props.assisted && (
            <p className="v2-assisted-result">Assisted · hints used · not ranked. Your score is unchanged.</p>
          )}
          <p className="mora-results-note">
            Device score. After syncing, Quiz History shows the server-regraded score. Manual work and time remain self-reported.
          </p>
          {props.gradeLabel && (
            <div className="res-grade" style={props.gradeColor ? { color: props.gradeColor } : undefined}>
              {props.gradeLabel}
            </div>
          )}
          {props.automaticPercent === null ? (
            <p className="mora-results-stat-line">No automatic score for this attempt.</p>
          ) : (
            <p className="mora-results-stat-line">
              Automatic Score: <strong>{props.automaticCorrect} / {props.automaticTotal}</strong> ({animAutoPct ?? props.automaticPercent}%)
            </p>
          )}
          {props.manualTotal > 0 && (
            <p className="mora-results-stat-line">
              Manual/Self-Assessed: <strong>{props.manualCompleted} / {props.manualTotal}</strong> completed
            </p>
          )}
          {selfAssessedTotal > 0 && (
            <p className="mora-results-stat-line">
              Self-Assessed Results: {props.selfAssessedCorrect} correct, {props.selfAssessedPartial} partial, {props.selfAssessedIncorrect} incorrect
            </p>
          )}
          <p className="mora-results-save-status" role="status">
            {statusText}
          </p>
          <div className="v2-result-actions mora-results-actions">
            <button type="button" className="btn-check mora-btn-secondary" onClick={props.onToggleReview}>
              {props.showReview ? 'Hide review' : 'Review answers'}
            </button>
            {props.saveStatus === 'failed' && (
              <button type="button" className="btn-check mora-btn-warn" onClick={props.onRetrySave}>
                Retry save
              </button>
            )}
            <button type="button" className="btn-check mora-btn-primary" onClick={props.onContinue}>
              Continue
            </button>
          </div>
        </div>

        {props.showReview && (
          <div className="review-list">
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
                      title={`Flag question ${item.index + 1} for review`}
                      onClick={e => props.onToggleFlag(item.index, e.currentTarget)}
                    >
                      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 21V4m0 1c5-5 9 4 14 0v11c-5 4-9-5-14 0" />
                      </svg>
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
    return (
      <div className="mora-results-shell" data-react-results="all-done">
        <div className="results mora-results-card">
          <CompletionHero percent={props.percent} />
          <div className="mora-results-kicker">Complete Record</div>
          <h1>All Questions Completed!</h1>
          <p className="mora-results-note">
            You have answered every {props.modeQuestionLabel} question in <strong>{props.subjectLabel}</strong>.
          </p>
          <div className="results-stats mora-results-stats">
            <div className="rs-card mid">
              <div className="rs-val">{props.answeredCount}</div>
              <div className="rs-lbl">Answered</div>
            </div>
            <div className="rs-card good">
              <div className="rs-val">{props.correctCount}</div>
              <div className="rs-lbl">Correct</div>
            </div>
            <div className="rs-card bad">
              <div className="rs-val">{props.incorrectCount}</div>
              <div className="rs-lbl">Incorrect</div>
            </div>
            <div className="rs-card mid">
              <div className="rs-val">{animDonePct ?? props.percent}%</div>
              <div className="rs-lbl">Overall Score</div>
            </div>
          </div>
          <div className="results-btns mora-results-actions">
            <button type="button" className="primary mora-btn-primary" onClick={props.onBackToModule}>
              ← Back to module
            </button>
          </div>
        </div>

        <div className="review-list">
          <h3>Complete Review</h3>
          {props.reviewItems.length ? (
            props.reviewItems.map(item => (
              <div
                key={item.key}
                className={`review-item mora-math-scope mora-review-card ${item.correct ? 'correct-item' : 'wrong-item'}`}
              >
                <div className="ri-q">
                  <strong>{item.correct ? '✓' : '×'} Q{item.num}. </strong>
                  <span dangerouslySetInnerHTML={{ __html: item.questionHtml }} />
                </div>
                <div className="ri-ans">
                  <span className={item.correct ? 'c' : 'w'}>
                    Your answer: <span dangerouslySetInnerHTML={{ __html: item.chosenHtml }} />
                  </span>
                  {!item.correct && (
                    <span className="c">
                      Correct: <span dangerouslySetInnerHTML={{ __html: item.correctHtml }} />
                    </span>
                  )}
                </div>
                {item.expHtml && (
                  <div className="ri-exp">
                    <strong>Explanation</strong>
                    <div dangerouslySetInnerHTML={{ __html: item.expHtml }} />
                  </div>
                )}
              </div>
            ))
          ) : (
            <p className="mora-results-empty">No answers recorded yet.</p>
          )}
        </div>
      </div>
    );
  }

  // Bundled Results (`legacy-results`)
  const primaryLabel = props.pathAttempt ? 'Back to module' : props.isTargetMode ? 'New Quiz' : 'New Quiz';

  return (
    <div className="mora-results-shell" data-react-results="legacy-results">
      <div className="results mora-results-card">
        <CompletionHero percent={props.pct} />
        <div className="mora-results-score" style={{ borderColor: props.gradeColor }}>
          <span className="sc-num" style={{ color: props.gradeColor }}>{animLegacyPct ?? props.pct}%</span>
          <span className="sc-label">{props.score}/{props.total}</span>
        </div>
        <h2 className="mora-results-grade" style={{ color: props.gradeColor }}>
          {props.gradeLabel}
        </h2>
        <p className="mora-results-msg">{props.gradeMsg}</p>
        <p className="mora-results-note">
          Device score. After syncing, Quiz History shows the server-regraded score. Time remains self-reported.
        </p>

        {props.isTargetMode && (
          <div className="mora-grade-scale">
            <span data-grade="f">F &lt;35%</span>
            <span data-grade="s">S 35–50%</span>
            <span data-grade="c">C 50–65%</span>
            <span data-grade="b">B 65–75%</span>
            <span data-grade="a">A 75%+</span>
          </div>
        )}

        <div className="results-stats mora-results-stats">
          <div className="rs-card good">
            <div className="rs-val">{props.score}</div>
            <div className="rs-lbl">Correct</div>
          </div>
          <div className="rs-card bad">
            <div className="rs-val">{props.wrong}</div>
            <div className="rs-lbl">Incorrect</div>
          </div>
          <div className="rs-card mid">
            <div className="rs-val">{props.total}</div>
            <div className="rs-lbl">Total</div>
          </div>
          <div className="rs-card mid">
            <div className={`rs-val${props.isTimeUp ? ' is-warn' : ''}`}>{props.timeText}</div>
            <div className="rs-lbl">Time</div>
          </div>
        </div>

        {props.unitBreakdown.length > 1 && (
          <div className="mora-results-breakdown">
            <div className="mora-breakdown-head">Per Unit Breakdown</div>
            {props.unitBreakdown.map(row => (
              <div key={row.unit} className="mora-breakdown-row">
                <div className="mora-breakdown-name">{row.name}</div>
                <div className="mora-breakdown-track">
                  <div className="mora-breakdown-fill" data-tone={row.tone} style={{ width: `${row.percent}%` }} />
                </div>
                <div className="mora-breakdown-val" data-tone={row.tone}>
                  {row.correct}/{row.total}
                </div>
              </div>
            ))}
          </div>
        )}

        {props.postQuizInsightsHtml ? (
          <div className="mora-post-quiz-insights" dangerouslySetInnerHTML={{ __html: props.postQuizInsightsHtml }} />
        ) : null}

        <div className="results-btns mora-results-actions">
          <button type="button" className="primary mora-btn-primary" onClick={props.onPrimary}>
            {primaryLabel}
          </button>
          {props.wrong > 0 && !props.isTargetMode && (
            <button type="button" className="warning mora-btn-warn" onClick={props.onRetryWrong}>
              Retry Incorrect
            </button>
          )}
          <button type="button" className="mora-btn-secondary" onClick={props.onToggleReview}>
            {props.showReview ? 'Hide' : 'Show'} Review
          </button>
          <button type="button" className="mora-btn-secondary" onClick={props.onSaveHtml} title="Save review as HTML file">
            Save HTML
          </button>
          <button type="button" className="mora-btn-secondary" onClick={props.onShare} title="Copy results to clipboard">
            Share
          </button>
          <button type="button" className="mora-btn-secondary" onClick={props.onHome}>
            Home
          </button>
        </div>
      </div>

      {props.showReview && (
        <div className="review-list">
          <h3>Review ({props.reviewItems.length} questions)</h3>
          {props.reviewItems.map(item => (
            <div
              key={item.key}
              className={`review-item mora-math-scope mora-review-card ${item.correct ? 'correct-item' : 'wrong-item'}`}
            >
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
                    ? {
                        'data-mora-block-render': 'body',
                        'data-mora-block-scope': 'results-review',
                        'data-mora-block-key': item.blockKey
                      }
                    : undefined
                }
              />
              <div className="ri-ans">
                {item.correct ? (
                  <span className="c">
                    ✓ <span dangerouslySetInnerHTML={{ __html: item.correctHtml }} />
                  </span>
                ) : (
                  <>
                    <span className="w">
                      × You chose: <span dangerouslySetInnerHTML={{ __html: item.chosenHtml }} />
                    </span>
                    <span className="c">
                      ✓ Correct: <span dangerouslySetInnerHTML={{ __html: item.correctHtml }} />
                    </span>
                  </>
                )}
              </div>
              {item.hasExplanation && (
                <div className="ri-exp">
                  <strong>Explanation</strong>
                  <MemoReviewHtml
                    key={`rev-exp-${item.key}`}
                    html={item.explanationHtml}
                    dataAttrs={
                      item.hasBlockExplanation
                        ? {
                            'data-mora-block-render': 'explanation',
                            'data-mora-block-scope': 'results-review',
                            'data-mora-block-key': item.blockKey
                          }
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
