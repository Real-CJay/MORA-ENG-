import { memo, useEffect, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import { HelpDisclosure } from '../HelpDisclosure';

export interface MemoHtmlProps {
  className?: string;
  html: string;
  dataAttrs?: Record<string, string | undefined>;
}

const MemoHtml = memo(function MemoHtml({ className, html, dataAttrs }: MemoHtmlProps) {
  const attrs: Record<string, string> = {};
  if (dataAttrs) {
    for (const [k, v] of Object.entries(dataAttrs)) {
      if (v !== undefined && v !== '') attrs[k] = v;
    }
  }
  return <div className={className} {...attrs} dangerouslySetInnerHTML={{ __html: html }} />;
});

const MemoSpanHtml = memo(function MemoSpanHtml({ className, html }: { className?: string; html: string }) {
  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />;
});

function StudyFigure({
  src,
  alt,
  rawQuestionText,
  onEnlarge
}: {
  src: string;
  alt: string;
  rawQuestionText: string;
  onEnlarge: (src: string, alt: string, questionHtml: string) => void;
}) {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  return (
    <figure className="mq-image-block mora-legacy-figure">
      <img
        ref={imgRef}
        className="mq-image"
        src={src}
        alt={alt || 'Figure'}
        hidden={failed}
        onError={() => setFailed(true)}
      />
      <div className="mq-image-unavailable" role="status" hidden={!failed}>
        Figure unavailable. You can continue with the question.
      </div>
      <figcaption>{alt || 'Figure'}</figcaption>
      <button
        className="demo-enlarge-figure"
        data-demo-enlarge=""
        type="button"
        hidden={failed}
        onClick={() => onEnlarge(imgRef.current?.currentSrc || src, alt || 'Figure', rawQuestionText)}
      >
        Enlarge figure ↗
      </button>
    </figure>
  );
}

/**
 * Keeps `#quiz-timer` and `#pauseTimerBtn` outside React's reconciled subtree so
 * `MoraDesktopShell.mountSessionControls()` can reparent `.v2-timer-controls` into
 * `#desktopSessionNav` on desktop without breaking React's virtual DOM.
 */
function ImperativeTimerSlot({
  timerText,
  paused,
  isLowCountdown,
  resetKey,
  onTogglePause,
  variant = 'player'
}: {
  timerText: string;
  paused: boolean;
  isLowCountdown: boolean;
  resetKey: string;
  onTogglePause: () => void;
  variant?: 'player' | 'exam';
}) {
  const slotRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<HTMLSpanElement | null>(null);
  const pauseBtnRef = useRef<HTMLButtonElement | null>(null);
  const onTogglePauseRef = useRef(onTogglePause);
  onTogglePauseRef.current = onTogglePause;

  useLayoutEffect(() => {
    const slot = slotRef.current;
    if (!slot) return;

    const wrap = document.createElement('div');
    wrap.className = variant === 'exam' ? 'v2-timer-controls mora-exam-timer-controls' : 'v2-timer-controls';

    const span = document.createElement('span');
    span.className = 'q-timer';
    span.id = 'quiz-timer';
    span.textContent = timerText;

    const btn = document.createElement('button');
    btn.id = 'pauseTimerBtn';
    btn.className = 'v2-pause-btn';
    btn.type = 'button';
    btn.addEventListener('click', () => {
      onTogglePauseRef.current();
      document.getElementById('pauseTimerBtn')?.focus();
    });

    wrap.append(span, btn);
    slot.replaceChildren(wrap);
    controlsRef.current = wrap;
    timerRef.current = span;
    pauseBtnRef.current = btn;

    return () => {
      if (wrap.parentElement === slot) wrap.remove();
      controlsRef.current = null;
      timerRef.current = null;
      pauseBtnRef.current = null;
    };
  }, [resetKey, variant]);

  useLayoutEffect(() => {
    const timerEl = document.getElementById('quiz-timer') || timerRef.current;
    const pauseBtn = document.getElementById('pauseTimerBtn') as HTMLButtonElement | null || pauseBtnRef.current;
    if (timerEl) {
      timerEl.style.opacity = paused ? '0.45' : '';
      timerEl.classList.toggle('is-low-countdown', isLowCountdown);
    }
    if (pauseBtn) {
      pauseBtn.textContent = paused ? 'Resume' : 'Pause';
      pauseBtn.title = paused ? 'Resume timer' : 'Pause timer';
      pauseBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
    }
  }, [paused, isLowCountdown, resetKey]);

  return <div ref={slotRef} className="mora-timer-slot" />;
}

function FlagIcon() {
  return (
    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 21V4m0 1c5-5 9 4 14 0v11c-5 4-9-5-14 0" />
    </svg>
  );
}

export interface LegacyPracticeOption {
  letter: string;
  html: string;
  isWide: boolean;
}

export interface LegacyPracticePlayerProps {
  kind: 'legacy-practice';
  questionKey: string;
  displayNum: number;
  displayTotal: number;
  resumeOffset: number;
  pct: number;
  score: number;
  answeredCount: number;
  timerText: string;
  isLowCountdown: boolean;
  paused: boolean;
  flagsEnabled: boolean;
  flagged: boolean;
  questionId: string;
  isTargetMode: boolean;
  modeLabel: string;
  unitTag: string;
  unitClass: string;
  yearTag: string;
  isHard: boolean;
  prevAnswer: { correct: boolean; html: string } | null;
  hasFigure: boolean;
  hasBlockBody: boolean;
  bodyBlockKey: string;
  figureSrc: string;
  figureAlt: string;
  rawQuestionText: string;
  questionBodyHtml: string;
  options: LegacyPracticeOption[];
  answered: boolean;
  selected: number;
  correctIndex: number;
  hasBlockExplanation: boolean;
  explanationBlockKey: string;
  explanationHtml: string;
  nextLabel: string;
  onTogglePause: () => void;
  onToggleFlag: (questionId: string) => void;
  onEnlargeFigure: (src: string, alt: string, questionHtml: string) => void;
  onCommitAnswer: (index: number) => void;
  onNext: () => void;
}

export interface V2FlagOptionItem {
  index: number;
  label: string;
  disabled: boolean;
}

export interface V2PlayerProps {
  kind: 'v2';
  sessionKey: string;
  isExam: boolean;
  displayNum: number;
  displayTotal: number;
  pct: number;
  timerText: string;
  isLowCountdown: boolean;
  paused: boolean;
  flagsEnabled: boolean;
  currentIndex: number;
  currentFlagged: boolean;
  flagOptions: V2FlagOptionItem[];
  showPrev: boolean;
  showNext: boolean;
  showFinish: boolean;
  showCheck: boolean;
  checkLabel: string;
  onTogglePause: () => void;
  onToggleFlag: (index: number) => void;
  onJumpFlag: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onCheck: () => void;
  onFinish: () => void;
}

export interface LegacyExamQuestionItem {
  id: string;
  globalNum: number;
  unitTag: string;
  unitClass: string;
  year: string;
  isHard: boolean;
  flagged: boolean;
  selectedOpt: number;
  hasFigure: boolean;
  hasBlockBody: boolean;
  bodyBlockKey: string;
  figureSrc: string;
  figureAlt: string;
  rawQuestionText: string;
  bodyHtml: string;
  options: Array<{ letter: string; html: string }>;
}

export interface LegacyExamPlayerProps {
  kind: 'legacy-exam';
  pageKey: string;
  subjectLabel: string;
  totalAnswered: number;
  totalQuestions: number;
  timerText: string;
  isLowCountdown: boolean;
  paused: boolean;
  pageIndex: number;
  totalPages: number;
  pageStart: number;
  pageEnd: number;
  flagsEnabled: boolean;
  questions: LegacyExamQuestionItem[];
  onTogglePause: () => void;
  onSubmitConfirm: () => void;
  onGoToPage: (delta: number) => void;
  onSelectAnswer: (qId: string, optIdx: number) => void;
  onToggleFlag: (qId: string) => void;
  onEnlargeFigure: (src: string, alt: string, questionHtml: string) => void;
}

export type QuestionPlayerProps = LegacyPracticePlayerProps | V2PlayerProps | LegacyExamPlayerProps;

export interface QuestionPlayerHandle {
  chooseLegacyAnswer(index: number): boolean;
  commitLegacyAnswer(): boolean;
  syncPause(paused: boolean): void;
  refreshV2Nav(patch: {
    answered?: boolean;
    paused?: boolean;
    currentIndex?: number;
    total?: number;
    isExam?: boolean;
    currentFlagged?: boolean;
    flagOptions?: V2FlagOptionItem[];
  }): boolean;
}

export const QuestionPlayerView = function QuestionPlayerView({
  props,
  handleRef
}: {
  props: QuestionPlayerProps;
  handleRef: RefObject<QuestionPlayerHandle | null>;
}) {
  const [pendingChoice, setPendingChoice] = useState<number | null>(null);
  const [explanationOpen, setExplanationOpen] = useState(false);
  const [localPaused, setLocalPaused] = useState(props.paused);
  const [v2Override, setV2Override] = useState<{
    answered?: boolean;
    paused?: boolean;
    currentIndex?: number;
    total?: number;
    isExam?: boolean;
    currentFlagged?: boolean;
    flagOptions?: V2FlagOptionItem[];
  } | null>(null);

  const guideHeadingRef = useRef<HTMLHeadingElement>(null);
  const v2CheckBtnRef = useRef<HTMLButtonElement>(null);
  const propsRef = useRef(props);
  propsRef.current = props;
  const pendingChoiceRef = useRef(pendingChoice);
  pendingChoiceRef.current = pendingChoice;
  const localPausedRef = useRef(localPaused);
  localPausedRef.current = localPaused;

  useEffect(() => {
    setLocalPaused(props.paused);
  }, [props.paused]);

  useEffect(() => {
    setV2Override(null);
  }, [props]);

  const legacyKey = props.kind === 'legacy-practice' ? props.questionKey : '';
  const legacyAnswered = props.kind === 'legacy-practice' ? props.answered : false;
  const v2CheckKey = props.kind === 'v2' ? `${props.sessionKey}:${v2Override?.currentIndex ?? props.currentIndex}` : '';

  useLayoutEffect(() => {
    if (props.kind === 'v2' && v2CheckBtnRef.current) {
      v2CheckBtnRef.current.disabled = true;
    }
  }, [props.kind, v2CheckKey]);

  useEffect(() => {
    if (props.kind === 'legacy-practice') {
      setPendingChoice(null);
      setExplanationOpen(false);
    }
  }, [legacyKey]);

  useEffect(() => {
    if (explanationOpen) {
      guideHeadingRef.current?.focus({ preventScroll: true });
    }
  }, [explanationOpen]);

  useImperativeHandle(handleRef, () => ({
    chooseLegacyAnswer(index: number) {
      const p = propsRef.current;
      if (p.kind !== 'legacy-practice' || p.answered || localPausedRef.current) return p.kind === 'legacy-practice';
      if (!Number.isInteger(index) || index < 0 || index >= p.options.length) return true;
      setPendingChoice(index);
      return true;
    },
    commitLegacyAnswer() {
      const p = propsRef.current;
      const choice = pendingChoiceRef.current;
      if (p.kind !== 'legacy-practice' || p.answered || localPausedRef.current || choice === null) return false;
      p.onCommitAnswer(choice);
      return true;
    },
    syncPause(nextPaused: boolean) {
      setLocalPaused(nextPaused);
    },
    refreshV2Nav(patch) {
      if (propsRef.current.kind !== 'v2') return false;
      setV2Override(prev => ({ ...(prev || {}), ...patch }));
      if (typeof patch.paused === 'boolean') setLocalPaused(patch.paused);
      return true;
    }
  }));

  if (props.kind === 'legacy-practice') {
    const paused = localPaused;
    const isCorrect = props.answered && props.selected === props.correctIndex;
    const isWide = props.options.some(o => o.isWide);

    return (
      <section className="v2-player mora-unified-player" data-react-player="legacy-practice">
        <div className="q-header">
          <div className="q-progress-bar">
            <div className="q-progress-fill" style={{ width: `${props.pct}%` }} />
          </div>
          <div className="q-meta">
            <span className="q-count">
              Question {props.displayNum} of {props.displayTotal}
              {props.resumeOffset > 0 ? <small className="mora-resume-note"> ({props.resumeOffset} answered)</small> : null}
            </span>
            <ImperativeTimerSlot
              timerText={props.timerText}
              paused={paused}
              isLowCountdown={props.isLowCountdown}
              resetKey="legacy-practice"
              onTogglePause={props.onTogglePause}
            />
            {props.flagsEnabled && (
              <div className="v2-flag-actions">
                <button
                  type="button"
                  className={`v2-flag-toggle${props.flagged ? ' flagged' : ''}`}
                  aria-label={props.flagged ? 'Remove flag' : 'Flag question for review'}
                  aria-pressed={props.flagged}
                  disabled={paused}
                  onClick={() => props.onToggleFlag(props.questionId)}
                >
                  <FlagIcon />
                  <span>{props.flagged ? 'Flagged' : 'Flag'}</span>
                </button>
              </div>
            )}
          </div>
          {paused && (
            <p className="v2-pause-status" role="status">
              Paused. Answers and question navigation are locked.
            </p>
          )}
        </div>

        <div className="v2-player-workspace" data-guide-open={String(props.answered && explanationOpen)}>
          <div className="q-body v2-player-content">
            <div className="q-card mora-math-scope">
              <div className="q-meta mora-card-tags">
                <span className={`mora-player-tag ${props.unitClass}`}>
                  {props.isTargetMode ? props.modeLabel : props.unitTag}
                </span>
                {!props.isTargetMode && <span className="mora-player-tag">{props.yearTag || 'Past Paper'}</span>}
                {props.isHard && <span className="mora-player-tag mora-player-tag-hard">Hard</span>}
                {props.prevAnswer && !props.answered && (
                  <span
                    className={`mora-player-tag mora-player-tag-prev ${props.prevAnswer.correct ? 'is-correct' : 'is-wrong'}`}
                    dangerouslySetInnerHTML={{ __html: props.prevAnswer.html }}
                  />
                )}
              </div>

              <div className={`mora-question-layout${props.hasFigure && !props.hasBlockBody ? ' mora-question-with-figure' : ''}`}>
                {props.hasFigure && !props.hasBlockBody && (
                  <StudyFigure
                    src={props.figureSrc}
                    alt={props.figureAlt}
                    rawQuestionText={props.rawQuestionText}
                    onEnlarge={props.onEnlargeFigure}
                  />
                )}
                <div className="mora-question-main">
                  <MemoHtml
                    key={`body-${props.questionKey}`}
                    className="mora-player-body"
                    html={props.questionBodyHtml}
                    dataAttrs={
                      props.hasBlockBody
                        ? { 'data-mora-block-render': 'body', 'data-mora-block-key': props.bodyBlockKey }
                        : undefined
                    }
                  />
                  <div className={`options${isWide ? ' mora-options-wide' : ''}`} role="radiogroup" aria-label="Answer choices">
                    {props.options.map((opt, idx) => {
                      let stateClass = '';
                      if (props.answered) {
                        if (idx === props.correctIndex) stateClass = ' correct';
                        else if (idx === props.selected && idx !== props.correctIndex) stateClass = ' wrong';
                      } else if (pendingChoice === idx) {
                        stateClass = ' demo-selected';
                      }
                      const ariaPressed = props.answered ? props.selected === idx : pendingChoice === idx;
                      return (
                        <button
                          key={`${props.questionKey}-opt-${idx}`}
                          type="button"
                          className={`opt-btn${stateClass}`}
                          aria-pressed={ariaPressed}
                          disabled={props.answered || paused}
                          onClick={() => {
                            if (!props.answered && !paused) setPendingChoice(idx);
                          }}
                        >
                          <span className="opt-letter">{opt.letter}</span>
                          <MemoSpanHtml key={`${props.questionKey}-span-${idx}`} html={opt.html} />
                          {props.answered && idx === props.correctIndex && (
                            <span className="mora-option-verdict" aria-label="Correct">✓ Correct</span>
                          )}
                          {props.answered && idx === props.selected && idx !== props.correctIndex && (
                            <span className="mora-option-verdict" aria-label="Incorrect">× Your choice</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <aside
            id="legacy-question-guide"
            className="v2-react-help"
            data-mora-block-render=""
            aria-label="Januda Ayya guide"
          >
            <HelpDisclosure
              open={props.answered && explanationOpen}
              headingRef={guideHeadingRef}
              onClose={() => setExplanationOpen(false)}
              mascot="/assets/mascot/v1/mascot.svg"
              titleSuffix="Explanation"
            >
              <div className="help-content">
                <div className="mora-help-authored">
                  <MemoHtml
                    key={`exp-${props.questionKey}`}
                    html={props.explanationHtml}
                    dataAttrs={
                      props.hasBlockExplanation
                        ? { 'data-mora-block-render': 'explanation', 'data-mora-block-key': props.explanationBlockKey }
                        : undefined
                    }
                  />
                </div>
              </div>
            </HelpDisclosure>
          </aside>
        </div>

        <footer className="q-nav v2-question-nav">
          {!props.answered ? (
            <button
              id="btnCheck"
              type="button"
              className="btn-check"
              disabled={paused || pendingChoice === null}
              onClick={() => {
                if (pendingChoice !== null && !paused) props.onCommitAnswer(pendingChoice);
              }}
            >
              Check
            </button>
          ) : (
            <>
              <div className="mora-player-feedback" data-tone={isCorrect ? 'correct' : 'wrong'} role="status">
                <strong>{isCorrect ? 'Correct' : 'Not quite'}</strong>
                <span>{isCorrect ? 'Your answer has been checked.' : 'Review the explanation or continue.'}</span>
              </div>
              <div id="v2-help-action">
                <button
                  type="button"
                  className="v2-help-toggle"
                  disabled={paused}
                  aria-expanded={explanationOpen}
                  aria-controls="legacy-question-guide"
                  onClick={() => setExplanationOpen(v => !v)}
                >
                  Explanation
                </button>
              </div>
              <button
                type="button"
                className="nav-btn next"
                data-verdict={isCorrect ? 'correct' : 'wrong'}
                disabled={paused}
                onClick={props.onNext}
              >
                {props.nextLabel}
              </button>
            </>
          )}
        </footer>
      </section>
    );
  }

  if (props.kind === 'v2') {
    const paused = localPaused;
    const isExam = v2Override?.isExam ?? props.isExam;
    const answered = v2Override?.answered ?? !props.showCheck;
    const currentIndex = v2Override?.currentIndex ?? props.currentIndex;
    const total = v2Override?.total ?? props.displayTotal;
    const showPrev = props.showPrev || currentIndex > 0;
    const isLast = currentIndex >= total - 1;
    const showNext = isExam ? !isLast : answered && !isLast;
    const showFinish = isExam ? isLast || paused : answered && isLast;
    const showCheck = !isExam && !answered;
    const flagOptions = v2Override?.flagOptions ?? props.flagOptions;
    const currentFlagged = v2Override?.currentFlagged ?? props.currentFlagged;

    return (
      <section className="v2-player mora-unified-player" data-react-player="v2">
        <div className="q-header">
          <div className="q-progress-bar">
            <div className="q-progress-fill" style={{ width: `${props.pct}%` }} />
          </div>
          <div className="q-meta">
            <span className="q-count">
              Question {props.displayNum} of {total}
            </span>
            <ImperativeTimerSlot
              timerText={props.timerText}
              paused={paused}
              isLowCountdown={props.isLowCountdown}
              resetKey={props.sessionKey}
              onTogglePause={props.onTogglePause}
            />
            {props.flagsEnabled && (
              <div className="v2-flag-actions">
                <select
                  id="v2-flag-jump"
                  className="v2-flag-jump"
                  aria-label="Go to flagged question"
                  hidden={flagOptions.length === 0}
                  disabled={paused}
                  value=""
                  onChange={e => {
                    const val = e.currentTarget.value;
                    if (val !== '') props.onJumpFlag(Number(val));
                  }}
                >
                  <option value="">Flagged questions</option>
                  {flagOptions.map(opt => (
                    <option key={opt.index} value={opt.index} disabled={opt.disabled}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <button
                  id="v2-flag-current"
                  className="v2-flag-toggle"
                  type="button"
                  data-flag-question={currentIndex}
                  aria-label="Flag question for review"
                  aria-pressed={currentFlagged}
                  title="Flag question for review"
                  disabled={paused}
                  onClick={() => props.onToggleFlag(currentIndex)}
                >
                  <FlagIcon />
                  <span>{currentFlagged ? 'Flagged' : 'Flag'}</span>
                </button>
              </div>
            )}
          </div>
          {paused && (
            <p className="v2-pause-status" role="status">
              Paused. Answers and question navigation are locked.
            </p>
          )}
        </div>

        <div className="v2-player-workspace">
          <div className="q-body v2-player-content">
            <div id="v2-question-host" data-mora-block-render="" />
            <aside id="v2-question-visual" className="v2-question-visual" aria-label="Question visual" hidden />
          </div>
          <aside id="v2-question-guide" className="v2-react-help" data-mora-block-render="" aria-label="Januda Ayya guide" />
        </div>

        <footer className="q-nav v2-question-nav">
          <div id="v2-help-action" />
          {showPrev && (
            <button type="button" className="nav-btn prev" disabled={paused} onClick={props.onPrev}>
              ← Previous
            </button>
          )}
          {showNext && (
            <button type="button" className="nav-btn next" disabled={paused} onClick={props.onNext}>
              Next →
            </button>
          )}
          {showFinish && (
            <button type="button" className="btn-check v2-finish-attempt" onClick={props.onFinish}>
              Finish Attempt
            </button>
          )}
          {showCheck && (
            <button ref={v2CheckBtnRef} id="btnCheck" type="button" className="btn-check" onClick={props.onCheck}>
              {props.checkLabel}
            </button>
          )}
        </footer>
      </section>
    );
  }

  // Bundled Exam mode (`legacy-exam`)
  const paused = localPaused;
  const isFirst = props.pageIndex === 0;
  const isLast = props.pageIndex === props.totalPages - 1;

  return (
    <div className="exam-wrap mora-unified-exam" data-react-player="legacy-exam">
      <div className="exam-header">
        <div className="exam-header-left">
          <span className="exam-badge">EXAM</span>
          <span className="exam-subject">{props.subjectLabel}</span>
        </div>
        <div className="exam-header-right">
          <span className="exam-progress">
            {props.totalAnswered} / {props.totalQuestions} answered
          </span>
          <ImperativeTimerSlot
            timerText={props.timerText}
            paused={paused}
            isLowCountdown={props.isLowCountdown}
            resetKey="legacy-exam"
            onTogglePause={props.onTogglePause}
            variant="exam"
          />
          <button type="button" className="exam-submit-btn" onClick={props.onSubmitConfirm}>
            Submit Paper
          </button>
        </div>
      </div>

      <div className="exam-page-indicator">
        Page {props.pageIndex + 1} of {props.totalPages} &nbsp;·&nbsp; Questions {props.pageStart}–{props.pageEnd}
      </div>

      <div className="exam-questions">
        {props.questions.map(q => (
          <div key={q.id} className="exam-q-card mora-math-scope" id={`eq-${q.id}`}>
            <div className="exam-q-meta">
              <span className="exam-q-num">Q{q.globalNum}</span>
              {q.unitTag && <span className={`mora-player-tag ${q.unitClass}`}>{q.unitTag}</span>}
              {q.year && <span className="mora-player-tag">{q.year}</span>}
              {q.isHard && <span className="mora-player-tag mora-player-tag-hard">Hard</span>}
              {q.selectedOpt >= 0 && (
                <span className="mora-player-tag mora-player-tag-answered">✓ {q.options[q.selectedOpt]?.letter}</span>
              )}
              {props.flagsEnabled && (
                <button
                  id={`eflag-${q.id}`}
                  type="button"
                  className={`v2-flag-toggle${q.flagged ? ' flagged' : ''}`}
                  aria-pressed={q.flagged}
                  title="Flag for review"
                  onClick={() => props.onToggleFlag(q.id)}
                >
                  <FlagIcon />
                  <span>{q.flagged ? 'Flagged' : 'Flag'}</span>
                </button>
              )}
            </div>

            <div className={`mora-question-layout${q.hasFigure && !q.hasBlockBody ? ' mora-question-with-figure' : ''}`}>
              {q.hasFigure && !q.hasBlockBody && (
                <StudyFigure
                  src={q.figureSrc}
                  alt={q.figureAlt}
                  rawQuestionText={q.rawQuestionText}
                  onEnlarge={props.onEnlargeFigure}
                />
              )}
              <div className="mora-question-main">
                <MemoHtml
                  key={`exam-body-${q.id}`}
                  className="mora-player-body"
                  html={q.bodyHtml}
                  dataAttrs={
                    q.hasBlockBody
                      ? { 'data-mora-block-render': 'body', 'data-mora-block-scope': 'exam', 'data-mora-block-key': q.bodyBlockKey }
                      : undefined
                  }
                />
                <div className="exam-opts">
                  {q.options.map((opt, oi) => {
                    const sel = oi === q.selectedOpt;
                    return (
                      <button
                        key={`${q.id}-opt-${oi}`}
                        type="button"
                        className={`exam-opt${sel ? ' exam-selected' : ''}`}
                        aria-pressed={sel}
                        onClick={() => props.onSelectAnswer(q.id, oi)}
                      >
                        <span className={`exam-opt-letter${sel ? ' sel' : ''}`}>{opt.letter}</span>
                        <MemoSpanHtml key={`${q.id}-span-${oi}`} html={opt.html} />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="exam-page-nav">
        <button type="button" className="exam-nav-btn" disabled={isFirst} onClick={() => props.onGoToPage(-1)}>
          ← Prev
        </button>
        <div className="exam-page-dots">
          {props.totalPages <= 12 ? (
            Array.from({ length: props.totalPages }, (_, i) => (
              <button
                key={i}
                type="button"
                className={`exam-dot${i === props.pageIndex ? ' active' : ''}`}
                aria-label={`Page ${i + 1}`}
                aria-current={i === props.pageIndex ? 'page' : undefined}
                onClick={() => props.onGoToPage(i - props.pageIndex)}
              />
            ))
          ) : (
            <span className="mora-exam-page-ratio">
              {props.pageIndex + 1} / {props.totalPages}
            </span>
          )}
        </div>
        {isLast ? (
          <button type="button" className="exam-nav-btn exam-nav-submit" onClick={props.onSubmitConfirm}>
            Submit →
          </button>
        ) : (
          <button type="button" className="exam-nav-btn" onClick={() => props.onGoToPage(1)}>
            Next →
          </button>
        )}
      </div>
    </div>
  );
};
