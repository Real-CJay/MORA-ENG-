import { memo, useEffect, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import { HelpDisclosure } from '../HelpDisclosure';
import {
  isSoundEnabled,
  playCorrectSound,
  playTapSound,
  playWrongSound,
  setSoundEnabled
} from './soundEffects';

function estimateOptionVisualLength(rawHtml: string): number {
  const plain = String(rawHtml || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\\(?:left|right|displaystyle|textstyle|scriptstyle|mathrm|mathbf|mathit|text|operatorname)\b/g, '')
    .replace(/\\[A-Za-z]+/g, 'xx')
    .replace(/[{}$\\]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return plain.length;
}

function HintBulbIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="17"
      height="17"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
      <path d="M9 18h6" />
      <path d="M10 22h4" />
    </svg>
  );
}

interface HintButtonSnapshot {
  revealedCount: number;
  total: number;
  loading: boolean;
}

function readWindowHintSnapshot(defaultTotal: number): HintButtonSnapshot {
  const win = typeof window !== 'undefined'
    ? (window as unknown as { getMoraHintState?: () => { revealedCount?: number; total?: number; loading?: boolean } })
    : null;
  const snap = win?.getMoraHintState?.();
  if (snap && typeof snap.revealedCount === 'number') {
    return {
      revealedCount: Math.max(0, snap.revealedCount),
      total: Math.max(1, snap.total || defaultTotal || 3),
      loading: Boolean(snap.loading)
    };
  }
  return { revealedCount: 0, total: Math.max(1, defaultTotal || 3), loading: false };
}

function useHintButtonState(resetKey: string, defaultTotal: number): HintButtonSnapshot {
  const [hintState, setHintState] = useState<HintButtonSnapshot>(() => readWindowHintSnapshot(defaultTotal));

  useEffect(() => {
    setHintState(readWindowHintSnapshot(defaultTotal));
  }, [resetKey, defaultTotal]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onHintState = (e: Event) => {
      const detail = (e as CustomEvent<{ revealedCount?: number; total?: number; loading?: boolean }>).detail;
      if (detail && typeof detail.revealedCount === 'number') {
        setHintState({
          revealedCount: Math.max(0, detail.revealedCount),
          total: Math.max(1, detail.total || defaultTotal || 3),
          loading: Boolean(detail.loading)
        });
      } else {
        setHintState(readWindowHintSnapshot(defaultTotal));
      }
    };
    window.addEventListener('mora-hint-state', onHintState);
    return () => window.removeEventListener('mora-hint-state', onHintState);
  }, [defaultTotal]);

  return hintState;
}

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

  const handleOpen = () => {
    if (failed) return;
    onEnlarge(imgRef.current?.currentSrc || src, alt || 'Figure', rawQuestionText);
  };

  return (
    <figure className="mq-image-block mora-legacy-figure">
      <div className="mora-figure-head">
        <span className="mora-figure-label">Reference Diagram</span>
        <button
          className="demo-enlarge-figure"
          data-demo-enlarge=""
          type="button"
          hidden={failed}
          onClick={handleOpen}
        >
          Enlarge figure ↗
        </button>
      </div>
      <div className="mora-figure-frame">
        <img
          ref={imgRef}
          className="mq-image"
          src={src}
          alt={alt || 'Figure'}
          hidden={failed}
          title={failed ? undefined : 'Click to enlarge figure'}
          onClick={handleOpen}
          onError={() => setFailed(true)}
        />
        <div className="mq-image-unavailable" role="status" hidden={!failed}>
          Figure unavailable. You can continue with the question.
        </div>
      </div>
      {alt && alt !== 'Figure' ? <figcaption>{alt}</figcaption> : null}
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

function SpeakerIcon({ enabled }: { enabled: boolean }) {
  return enabled ? (
    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 5 6 9H2v6h4l5 4V5z" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
    </svg>
  ) : (
    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 5 6 9H2v6h4l5 4V5z" />
      <line x1="22" y1="9" x2="16" y2="15" />
      <line x1="16" y1="9" x2="22" y2="15" />
    </svg>
  );
}

function RetryIcon() {
  return (
    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
      <path d="M3 3v5h5" />
    </svg>
  );
}

function SoundMenuButton() {
  const [open, setOpen] = useState(false);
  const [enabled, setEnabled] = useState(() => isSoundEnabled());
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: Event) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const toggleSound = () => {
    const next = !enabled;
    setEnabled(next);
    setSoundEnabled(next);
    if (next) playTapSound();
  };

  return (
    <div ref={wrapRef} className="mora-sound-wrap">
      <button
        type="button"
        className="mora-sound-btn"
        aria-label="Sound settings"
        aria-haspopup="dialog"
        aria-expanded={open}
        title={enabled ? 'Sound effects on' : 'Sound effects muted'}
        onClick={() => setOpen(v => !v)}
      >
        <SpeakerIcon enabled={enabled} />
      </button>
      {open && (
        <div className="mora-sound-popover" role="dialog" aria-label="Audio preferences">
          <div className="mora-audio-row">
            <span className="mora-audio-label">Sound effects</span>
            <button
              type="button"
              role="switch"
              aria-checked={enabled}
              aria-label="Toggle sound effects"
              className="mora-toggle-switch mora-sound-switch"
              onClick={toggleSound}
            >
              <span className="mora-sound-knob" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function FlagJumpPopover({
  options,
  disabled,
  onJumpFlag
}: {
  options: V2FlagOptionItem[];
  disabled: boolean;
  onJumpFlag: (index: number) => void;
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (options.length === 0 || disabled) setOpen(false);
  }, [options.length, disabled]);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: Event) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={wrapRef} className="mora-flag-wrap" hidden={options.length === 0}>
      <button
        id="v2-flag-jump"
        type="button"
        className="v2-flag-jump mora-flag-jump-btn"
        aria-label="Go to flagged question"
        aria-haspopup="listbox"
        aria-expanded={open}
        disabled={disabled}
        onClick={() => setOpen(v => !v)}
      >
        <span>Flagged ({options.length})</span>
        <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      {open && !disabled && (
        <div className="mora-flag-popover" role="listbox" aria-label="Flagged questions">
          {options.map(opt => (
            <button
              key={opt.index}
              type="button"
              role="option"
              aria-selected="false"
              className="mora-flag-option"
              disabled={opt.disabled}
              onClick={() => {
                setOpen(false);
                onJumpFlag(opt.index);
              }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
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
  hintTotal?: number;
  nextLabel: string;
  onTogglePause: () => void;
  onToggleFlag: (questionId: string) => void;
  onEnlargeFigure: (src: string, alt: string, questionHtml: string) => void;
  onOpenHint?: () => void;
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
  hintTotal?: number;
  onTogglePause: () => void;
  onToggleFlag: (index: number) => void;
  onJumpFlag: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onOpenHint?: () => void;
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

export interface LegacyExamPageMeta {
  pageIndex: number;
  startNum: number;
  endNum: number;
  items: Array<{
    id: string;
    globalNum: number;
    answered: boolean;
    flagged: boolean;
  }>;
}

export interface LegacyExamPlayerProps {
  kind: 'legacy-exam';
  isV2?: boolean;
  pageKey: string;
  subjectLabel: string;
  paperLabel?: string;
  accentColor?: string;
  surfaceColor?: string;
  totalAnswered: number;
  totalQuestions: number;
  timerText: string;
  isLowCountdown: boolean;
  paused: boolean;
  pageIndex: number;
  totalPages: number;
  pageStart: number;
  pageEnd: number;
  pagesMeta?: LegacyExamPageMeta[];
  flagsEnabled: boolean;
  questions: LegacyExamQuestionItem[];
  onTogglePause: () => void;
  onSubmitConfirm: () => void;
  onGoToPage: (delta: number, scrollToQuestionId?: string) => void;
  onSelectAnswer: (qId: string, optIdx: number) => void;
  onToggleFlag: (qId: string) => void;
  onEnlargeFigure: (src: string, alt: string, questionHtml: string) => void;
}

export interface ExamMetaPatch {
  totalAnswered: number;
  pagesMeta: LegacyExamPageMeta[];
  flaggedMap?: Record<string, boolean>;
}

export type QuestionPlayerProps = LegacyPracticePlayerProps | V2PlayerProps | LegacyExamPlayerProps;

export interface QuestionPlayerHandle {
  chooseLegacyAnswer(index: number): boolean;
  commitLegacyAnswer(): boolean;
  syncPause(paused: boolean): void;
  syncExamMeta(patch: ExamMetaPatch): boolean;
  refreshV2Nav(patch: {
    answered?: boolean;
    paused?: boolean;
    currentIndex?: number;
    total?: number;
    isExam?: boolean;
    currentFlagged?: boolean;
    flagOptions?: V2FlagOptionItem[];
    verdict?: 'correct' | 'wrong' | null;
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
  const [retryMode, setRetryMode] = useState(false);
  const [localRetrySelected, setLocalRetrySelected] = useState<number | null>(null);
  const [localRetryVerdict, setLocalRetryVerdict] = useState<'correct' | 'wrong' | null>(null);
  const [shakeNonce, setShakeNonce] = useState(0);
  const [localPaused, setLocalPaused] = useState(props.paused);
  const [examMetaOverride, setExamMetaOverride] = useState<ExamMetaPatch | null>(null);
  const [v2Override, setV2Override] = useState<{
    answered?: boolean;
    paused?: boolean;
    currentIndex?: number;
    total?: number;
    isExam?: boolean;
    currentFlagged?: boolean;
    flagOptions?: V2FlagOptionItem[];
    verdict?: 'correct' | 'wrong' | null;
  } | null>(null);

  const guideHeadingRef = useRef<HTMLHeadingElement>(null);
  const v2CheckBtnRef = useRef<HTMLButtonElement>(null);
  const propsRef = useRef(props);
  propsRef.current = props;
  const pendingChoiceRef = useRef(pendingChoice);
  pendingChoiceRef.current = pendingChoice;
  const localPausedRef = useRef(localPaused);
  localPausedRef.current = localPaused;
  const retryModeRef = useRef(retryMode);
  retryModeRef.current = retryMode;
  const localRetryVerdictRef = useRef(localRetryVerdict);
  localRetryVerdictRef.current = localRetryVerdict;

  useEffect(() => {
    setLocalPaused(props.paused);
  }, [props.paused]);

  useEffect(() => {
    setV2Override(null);
    setExamMetaOverride(null);
  }, [props]);

  const legacyKey = props.kind === 'legacy-practice' ? props.questionKey : '';
  const legacyAnswered = props.kind === 'legacy-practice' ? props.answered : false;
  const v2CheckKey = props.kind === 'v2' ? `${props.sessionKey}:${v2Override?.currentIndex ?? props.currentIndex}` : '';
  const hintDefaultTotal = props.kind === 'legacy-practice' || props.kind === 'v2' ? (props.hintTotal ?? 3) : 0;
  const hintState = useHintButtonState(props.kind === 'legacy-practice' ? legacyKey : v2CheckKey, hintDefaultTotal);

  const prevLegacyStateRef = useRef<{ key: string; answered: boolean }>({
    key: legacyKey,
    answered: legacyAnswered
  });
  const prevV2VerdictRef = useRef<{ key: string; verdict: 'correct' | 'wrong' | null | undefined }>({
    key: v2CheckKey,
    verdict: v2Override?.verdict
  });

  useLayoutEffect(() => {
    if (props.kind === 'v2' && v2CheckBtnRef.current) {
      v2CheckBtnRef.current.disabled = true;
    }
  }, [props.kind, v2CheckKey]);

  useLayoutEffect(() => {
    if (props.kind === 'legacy-practice') {
      setPendingChoice(null);
      setExplanationOpen(false);
      setRetryMode(false);
      setLocalRetrySelected(null);
      setLocalRetryVerdict(null);
      setShakeNonce(0);
      prevLegacyStateRef.current = { key: legacyKey, answered: props.answered };
    }
  }, [legacyKey]);

  useLayoutEffect(() => {
    if (props.kind !== 'legacy-practice') return;
    const prev = prevLegacyStateRef.current;
    prevLegacyStateRef.current = { key: legacyKey, answered: props.answered };
    if (prev.key === legacyKey && !prev.answered && props.answered) {
      if (props.selected === props.correctIndex) {
        playCorrectSound();
      } else {
        playWrongSound();
        setShakeNonce(n => n + 1);
      }
    }
  }, [props.kind, legacyKey, legacyAnswered, props.kind === 'legacy-practice' ? props.selected : -1, props.kind === 'legacy-practice' ? props.correctIndex : -1]);

  useLayoutEffect(() => {
    if (props.kind !== 'v2') return;
    const prev = prevV2VerdictRef.current;
    const verdict = v2Override?.verdict;
    prevV2VerdictRef.current = { key: v2CheckKey, verdict };
    if (prev.key === v2CheckKey && prev.verdict !== 'wrong' && verdict === 'wrong') {
      setShakeNonce(n => n + 1);
    }
  }, [props.kind, v2CheckKey, v2Override?.verdict]);

  const isLegacyRetryingActive =
    props.kind === 'legacy-practice' && retryMode && localRetryVerdict === null;

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const win = window as unknown as { _moraPracticeRetryActive?: boolean };
    win._moraPracticeRetryActive = isLegacyRetryingActive;
    try {
      window.dispatchEvent(new Event('mora-practice-retry-change'));
    } catch (_) {}
    return () => {
      win._moraPracticeRetryActive = false;
    };
  }, [isLegacyRetryingActive]);

  useEffect(() => {
    if (explanationOpen) {
      guideHeadingRef.current?.focus({ preventScroll: true });
    }
  }, [explanationOpen]);

  useImperativeHandle(handleRef, () => ({
    chooseLegacyAnswer(index: number) {
      const p = propsRef.current;
      if (p.kind !== 'legacy-practice') return false;
      const canChoose = !p.answered || (retryModeRef.current && localRetryVerdictRef.current === null);
      if (!canChoose || localPausedRef.current) return true;
      if (!Number.isInteger(index) || index < 0 || index >= p.options.length) return true;
      playTapSound();
      setPendingChoice(index);
      return true;
    },
    commitLegacyAnswer() {
      const p = propsRef.current;
      if (p.kind !== 'legacy-practice') return false;
      const choice = pendingChoiceRef.current;
      const inRetry = retryModeRef.current && localRetryVerdictRef.current === null;
      const canCommit = !p.answered || inRetry;
      if (!canCommit || localPausedRef.current || choice === null) return false;
      if (inRetry) {
        const ok = choice === p.correctIndex;
        setLocalRetrySelected(choice);
        setLocalRetryVerdict(ok ? 'correct' : 'wrong');
        if (ok) playCorrectSound();
        else {
          playWrongSound();
          setShakeNonce(n => n + 1);
        }
        return true;
      }
      p.onCommitAnswer(choice);
      return true;
    },
    syncPause(nextPaused: boolean) {
      setLocalPaused(nextPaused);
    },
    syncExamMeta(patch: ExamMetaPatch) {
      if (propsRef.current.kind !== 'legacy-exam') return false;
      setExamMetaOverride(patch);
      return true;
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
    const isRetryingActive = retryMode && localRetryVerdict === null;
    const effectiveAnswered = isRetryingActive ? false : retryMode ? true : props.answered;
    const effectiveSelected = isRetryingActive ? (pendingChoice ?? -1) : retryMode ? (localRetrySelected ?? -1) : props.selected;
    const isCorrect = effectiveAnswered && effectiveSelected === props.correctIndex;
    const useSingleColumn =
      props.options.some(o => o.isWide) ||
      props.options.some(o => estimateOptionVisualLength(o.html) > 56);
    const canInteract = !effectiveAnswered && !paused;

    const triggerLocalRetry = () => {
      if (paused) return;
      playTapSound();
      setRetryMode(true);
      setLocalRetrySelected(null);
      setLocalRetryVerdict(null);
      setPendingChoice(null);
      setExplanationOpen(false);
    };

    const handleCheckClick = () => {
      if (pendingChoice === null || paused) return;
      if (isRetryingActive) {
        const ok = pendingChoice === props.correctIndex;
        setLocalRetrySelected(pendingChoice);
        setLocalRetryVerdict(ok ? 'correct' : 'wrong');
        if (ok) playCorrectSound();
        else {
          playWrongSound();
          setShakeNonce(n => n + 1);
        }
        return;
      }
      props.onCommitAnswer(pendingChoice);
    };

    const continueLabel = props.nextLabel === 'Next →' ? 'Continue →' : props.nextLabel;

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
          </div>
          {paused && (
            <p className="v2-pause-status" role="status">
              Paused. Answers and question navigation are locked.
            </p>
          )}
        </div>

        <div className="v2-player-workspace" data-guide-open={String(effectiveAnswered && explanationOpen)}>
          <div className="q-body v2-player-content">
            <div
              className="q-card mora-math-scope"
              data-verdict={effectiveAnswered ? (isCorrect ? 'correct' : 'wrong') : undefined}
              data-shake={effectiveAnswered && !isCorrect && shakeNonce > 0 ? (shakeNonce % 2 === 1 ? 'a' : 'b') : undefined}
            >
              <div className="q-meta mora-card-tags mora-card-topbar">
                <div className="mora-card-badges">
                  <span className={`mora-player-tag ${props.unitClass}`}>
                    {props.isTargetMode ? props.modeLabel : props.unitTag}
                  </span>
                  {!props.isTargetMode && <span className="mora-player-tag">{props.yearTag || 'Past Paper'}</span>}
                  {props.isHard && <span className="mora-player-tag mora-player-tag-hard">Hard</span>}
                </div>
                <div className="v2-flag-actions">
                  <SoundMenuButton />
                  {props.flagsEnabled && (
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
                  )}
                </div>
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
                  <div className={`options${useSingleColumn ? ' mora-options-wide' : ''}`} role="radiogroup" aria-label="Answer choices">
                    {props.options.map((opt, idx) => {
                      let stateClass = '';
                      if (effectiveAnswered) {
                        if (idx === props.correctIndex) stateClass = ' correct';
                        else if (idx === effectiveSelected && idx !== props.correctIndex) stateClass = ' wrong';
                      } else if (pendingChoice === idx) {
                        stateClass = ' demo-selected';
                      }
                      const ariaPressed = effectiveAnswered ? effectiveSelected === idx : pendingChoice === idx;
                      return (
                        <button
                          key={`${props.questionKey}-opt-${idx}`}
                          type="button"
                          className={`opt-btn${stateClass}`}
                          aria-pressed={ariaPressed}
                          disabled={!canInteract}
                          onClick={() => {
                            if (canInteract) {
                              playTapSound();
                              setPendingChoice(idx);
                            }
                          }}
                        >
                          <span className="opt-letter">{opt.letter}</span>
                          <MemoSpanHtml key={`${props.questionKey}-span-${idx}`} html={opt.html} />
                          {effectiveAnswered && idx === props.correctIndex && (
                            <span className="mora-option-verdict" aria-label="Correct">✓ Correct</span>
                          )}
                          {effectiveAnswered && idx === effectiveSelected && idx !== props.correctIndex && (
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
              open={effectiveAnswered && explanationOpen}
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
          {!effectiveAnswered ? (
            <>
              {props.onOpenHint && (
                <button
                  id="btnHint"
                  type="button"
                  className="mora-hint-btn"
                  data-active={hintState.revealedCount > 0 ? 'true' : 'false'}
                  disabled={paused || hintState.loading}
                  onClick={() => {
                    playTapSound();
                    props.onOpenHint?.();
                  }}
                >
                  <HintBulbIcon />
                  <span>Hint</span>
                  {hintState.revealedCount > 0 && (
                    <span className="mora-hint-count">
                      {hintState.revealedCount}/{hintState.total}
                    </span>
                  )}
                </button>
              )}
              <button
                id="btnCheck"
                type="button"
                className="btn-check"
                disabled={paused || pendingChoice === null}
                onClick={handleCheckClick}
              >
                Check
              </button>
            </>
          ) : (
            <>
              <div className="mora-player-feedback" data-tone={isCorrect ? 'correct' : 'wrong'} role="status">
                <strong>{isCorrect ? 'Correct' : 'Not quite'}</strong>
                <span>{isCorrect ? 'Nice work!' : 'Review the explanation or try again.'}</span>
              </div>
              <div id="v2-help-action">
                <button
                  type="button"
                  className="v2-help-toggle"
                  disabled={paused}
                  aria-expanded={explanationOpen}
                  aria-controls="legacy-question-guide"
                  onClick={() => {
                    const win = typeof window !== 'undefined'
                      ? (window as unknown as { openJanudaWithExplanation?: (info: unknown) => void })
                      : null;
                    if (win && typeof win.openJanudaWithExplanation === 'function') {
                      win.openJanudaWithExplanation({
                        questionKey: props.questionKey,
                        displayNum: props.displayNum,
                        unitLabel: props.isTargetMode ? props.modeLabel : props.unitTag,
                        isCorrect,
                        correctLetter: props.options[props.correctIndex]?.letter || '',
                        explanationHtml: props.explanationHtml,
                        hasBlockExplanation: props.hasBlockExplanation,
                        explanationBlockKey: props.explanationBlockKey
                      });
                      return;
                    }
                    setExplanationOpen(v => !v);
                  }}
                >
                  {isCorrect ? 'Why?' : 'Get help'}
                </button>
              </div>
              {!isCorrect && (
                <button
                  type="button"
                  className="mora-retry-btn"
                  disabled={paused}
                  onClick={triggerLocalRetry}
                >
                  <RetryIcon />
                  <span>Try again</span>
                </button>
              )}
              <button
                type="button"
                className="nav-btn next"
                data-verdict={isCorrect ? 'correct' : 'wrong'}
                disabled={paused}
                onClick={props.onNext}
              >
                {continueLabel}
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
    const v2Verdict = !isExam && answered ? v2Override?.verdict ?? undefined : undefined;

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
          </div>
          {paused && (
            <p className="v2-pause-status" role="status">
              Paused. Answers and question navigation are locked.
            </p>
          )}
        </div>

        <div className="v2-player-workspace">
          <div
            className="q-body v2-player-content"
            data-verdict={v2Verdict}
            data-shake={v2Verdict === 'wrong' && shakeNonce > 0 ? (shakeNonce % 2 === 1 ? 'a' : 'b') : undefined}
          >
            <div className="mora-v2-topbar">
              <div className="v2-flag-actions">
                <SoundMenuButton />
                {props.flagsEnabled && (
                  <>
                    <FlagJumpPopover
                      options={flagOptions}
                      disabled={paused}
                      onJumpFlag={props.onJumpFlag}
                    />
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
                  </>
                )}
              </div>
            </div>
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
          {showCheck && !isExam && props.onOpenHint && (
            <button
              id="btnHint"
              type="button"
              className="mora-hint-btn"
              data-active={hintState.revealedCount > 0 ? 'true' : 'false'}
              disabled={paused || hintState.loading}
              onClick={() => {
                playTapSound();
                props.onOpenHint?.();
              }}
            >
              <HintBulbIcon />
              <span>Hint</span>
              {hintState.revealedCount > 0 && (
                <span className="mora-hint-count">
                  {hintState.revealedCount}/{hintState.total}
                </span>
              )}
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

  // Bundled & V2 Exam mode (`legacy-exam` / `v2-exam`)
  return <ExamModeView props={props} paused={localPaused} metaOverride={examMetaOverride} />;
};

function ExamModeView({
  props,
  paused,
  metaOverride
}: {
  props: LegacyExamPlayerProps;
  paused: boolean;
  metaOverride: ExamMetaPatch | null;
}) {
  const isFirst = props.pageIndex === 0;
  const isLast = props.pageIndex === props.totalPages - 1;
  const accentColor = props.accentColor || '#3B5BFF';
  const surfaceColor = props.surfaceColor || '#EEF2FF';
  const totalAnswered = metaOverride ? metaOverride.totalAnswered : props.totalAnswered;

  const basePagesMeta: LegacyExamPageMeta[] = props.pagesMeta && props.pagesMeta.length > 0
    ? props.pagesMeta
    : [{
        pageIndex: props.pageIndex,
        startNum: props.pageStart,
        endNum: props.pageEnd,
        items: props.questions.map(q => ({
          id: q.id,
          globalNum: q.globalNum,
          answered: q.selectedOpt >= 0,
          flagged: q.flagged
        }))
      }];
  const pagesMeta: LegacyExamPageMeta[] = metaOverride?.pagesMeta?.length ? metaOverride.pagesMeta : basePagesMeta;

  const [barPageIndex, setBarPageIndex] = useState<number>(props.pageIndex);
  const [activeQuestionId, setActiveQuestionId] = useState<string>(props.questions[0]?.id || '');

  const examRootRef = useRef<HTMLDivElement>(null);
  const toolbarRef = useRef<HTMLDivElement>(null);
  const snapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const glideRafRef = useRef<number | null>(null);
  const isGlidingRef = useRef<boolean>(false);
  const lastScrollYRef = useRef<number>(typeof window !== 'undefined' ? window.scrollY : 0);
  const scrollDirRef = useRef<'down' | 'up' | null>(null);

  useEffect(() => {
    setBarPageIndex(props.pageIndex);
    setActiveQuestionId(props.questions[0]?.id || '');
  }, [props.pageIndex, props.pageKey]);

  const safeBarIdx = Math.max(0, Math.min(pagesMeta.length - 1, barPageIndex));
  const barPage = pagesMeta[safeBarIdx] || pagesMeta[0];

  const getStickyOffset = () => {
    if (typeof document === 'undefined') return 120;
    const sessionNav = document.getElementById('desktopSessionNav');
    const navBar = document.querySelector('.nav-bar') as HTMLElement | null;
    const topChrome = (sessionNav && !sessionNav.hidden ? sessionNav.getBoundingClientRect().height : 0)
      || (navBar && window.getComputedStyle(navBar).display !== 'none' ? navBar.getBoundingClientRect().height : 0);
    const toolbarH = toolbarRef.current ? toolbarRef.current.getBoundingClientRect().height : 0;
    return topChrome + toolbarH + 14;
  };

  const smoothGlideWindowTo = (targetY: number, duration = 440) => {
    if (typeof window === 'undefined') return;
    if (glideRafRef.current !== null) {
      window.cancelAnimationFrame(glideRafRef.current);
      glideRafRef.current = null;
    }
    const maxScroll = Math.max(0, (document.documentElement?.scrollHeight || 0) - window.innerHeight);
    const clamped = Math.max(0, Math.min(maxScroll, targetY));
    const startY = window.scrollY;
    const distance = clamped - startY;
    if (Math.abs(distance) < 3) return;

    const reduced = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof window.requestAnimationFrame !== 'function') {
      window.scrollTo(window.scrollX, clamped);
      lastScrollYRef.current = window.scrollY;
      return;
    }

    isGlidingRef.current = true;
    const startTime = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      // Silky easeOutQuint deceleration curve matching MoraLandingPage
      const eased = 1 - Math.pow(1 - t, 5);
      window.scrollTo(window.scrollX, startY + distance * eased);
      if (t < 1) {
        glideRafRef.current = window.requestAnimationFrame(step);
      } else {
        glideRafRef.current = null;
        lastScrollYRef.current = window.scrollY;
        window.setTimeout(() => {
          isGlidingRef.current = false;
        }, 60);
      }
    };
    glideRafRef.current = window.requestAnimationFrame(step);
  };

  // Gentle magnetic question scroll-snap (matching MoraLandingPage feel — never traps tall questions)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const rootEl = examRootRef.current;
    if (!rootEl) return;

    const cancelGlide = () => {
      if (snapTimerRef.current) {
        clearTimeout(snapTimerRef.current);
        snapTimerRef.current = null;
      }
      if (glideRafRef.current !== null) {
        window.cancelAnimationFrame(glideRafRef.current);
        glideRafRef.current = null;
      }
      isGlidingRef.current = false;
    };

    const onKeyCancel = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(e.key)) {
        cancelGlide();
      }
    };

    const handleScroll = () => {
      const currentY = window.scrollY;
      const cards = [...rootEl.querySelectorAll<HTMLElement>('.exam-q-card')];
      if (!cards.length) return;
      const stickyOffset = getStickyOffset();

      // Update active question indicator
      let nearestId = activeQuestionId;
      let bestDist = Infinity;
      for (const card of cards) {
        const dist = Math.abs(card.getBoundingClientRect().top - stickyOffset);
        if (dist < bestDist) {
          bestDist = dist;
          nearestId = card.id.replace(/^eq-/, '');
        }
      }
      if (nearestId) setActiveQuestionId(nearestId);

      if (isGlidingRef.current || paused) return;
      const reduced = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;

      const delta = currentY - lastScrollYRef.current;
      if (delta > 0) scrollDirRef.current = 'down';
      else if (delta < 0) scrollDirRef.current = 'up';
      lastScrollYRef.current = currentY;

      if (snapTimerRef.current) clearTimeout(snapTimerRef.current);
      snapTimerRef.current = setTimeout(() => {
        if (isGlidingRef.current || paused) return;
        const dir = scrollDirRef.current;
        if (!dir) return;
        const imgViewer = document.getElementById('imgViewer');
        if (imgViewer && imgViewer.style.display !== 'none') return;

        const nowY = window.scrollY;
        const offset = getStickyOffset();
        const availableH = Math.max(240, window.innerHeight - offset - 20);
        const cardMetrics = [...rootEl.querySelectorAll<HTMLElement>('.exam-q-card')].map(el => ({
          anchor: Math.max(0, el.getBoundingClientRect().top + nowY - offset),
          height: el.getBoundingClientRect().height
        }));
        if (cardMetrics.length < 2) return;

        // Allow free reading of bottom page-nav past the last question's top
        const lastCard = cardMetrics[cardMetrics.length - 1];
        if (nowY > lastCard.anchor + 48) return;

        let upperIdx = 0;
        for (let i = 0; i < cardMetrics.length - 1; i += 1) {
          if (nowY >= cardMetrics[i].anchor) upperIdx = i;
        }
        const upper = cardMetrics[upperIdx];
        const lower = cardMetrics[Math.min(upperIdx + 1, cardMetrics.length - 1)];
        const span = lower.anchor - upper.anchor;
        if (span <= 0) return;

        // If the upper card is taller than the reading viewport and user is mid-way reading its options, don't fight them
        if (upper.height > availableH && nowY > upper.anchor + 60 && nowY < lower.anchor - 150) {
          return;
        }

        const progress = (nowY - upper.anchor) / span;
        if (dir === 'down' && (progress >= 0.44 || lower.anchor - nowY <= 130) && Math.abs(lower.anchor - nowY) > 6) {
          smoothGlideWindowTo(lower.anchor, 420);
        } else if (dir === 'up' && (progress <= 0.56 || nowY - upper.anchor <= 130) && Math.abs(nowY - upper.anchor) > 6) {
          smoothGlideWindowTo(upper.anchor, 420);
        }
      }, 110);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('wheel', cancelGlide, { passive: true });
    window.addEventListener('touchstart', cancelGlide, { passive: true });
    window.addEventListener('pointerdown', cancelGlide, { passive: true });
    window.addEventListener('keydown', onKeyCancel, { passive: true });
    return () => {
      cancelGlide();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('wheel', cancelGlide);
      window.removeEventListener('touchstart', cancelGlide);
      window.removeEventListener('pointerdown', cancelGlide);
      window.removeEventListener('keydown', onKeyCancel);
    };
  }, [props.pageKey, paused]);

  const handleJumpQuestion = (qId: string) => {
    if (safeBarIdx === props.pageIndex) {
      const card = document.getElementById(`eq-${qId}`);
      if (card) {
        const targetY = Math.max(0, card.getBoundingClientRect().top + window.scrollY - getStickyOffset());
        smoothGlideWindowTo(targetY, 440);
      }
      return;
    }
    props.onGoToPage(safeBarIdx - props.pageIndex, qId);
  };

  return (
    <div
      ref={examRootRef}
      className="exam-wrap mora-unified-exam"
      data-react-player={props.isV2 ? 'v2-exam' : 'legacy-exam'}
      style={{ '--exam-accent': accentColor, '--exam-surface': surfaceColor } as React.CSSProperties}
    >
      <div ref={toolbarRef} className="exam-header mora-exam-toolbar">
        <div className="mora-exam-toolbar-top">
          <div className="exam-header-left">
            <span className="exam-badge">EXAM</span>
            <span className="exam-subject">{props.subjectLabel}</span>
            {props.paperLabel ? (
              <>
                <span className="mora-exam-sep" aria-hidden="true">·</span>
                <span className="mora-exam-paper-label">{props.paperLabel}</span>
              </>
            ) : null}
          </div>
          <div className="exam-header-right">
            <span className="exam-progress">
              <strong>{totalAnswered}</strong> / {props.totalQuestions} answered
            </span>
            <ImperativeTimerSlot
              timerText={props.timerText}
              paused={paused}
              isLowCountdown={props.isLowCountdown}
              resetKey={props.isV2 ? 'v2-exam' : 'legacy-exam'}
              onTogglePause={props.onTogglePause}
              variant="exam"
            />
            <button type="button" className="exam-submit-btn" onClick={props.onSubmitConfirm}>
              Submit Paper
            </button>
          </div>
        </div>

        {paused && (
          <p className="v2-pause-status" role="status">
            Paused. Answers and question navigation are locked.
          </p>
        )}

        <div className="mora-exam-qbar-row">
          <div className="mora-exam-qbar-meta">
            <span className="mora-exam-qbar-label">Questions</span>
            <span className="mora-exam-qbar-range">
              {barPage.startNum}–{barPage.endNum}
              {pagesMeta.length > 1 ? ` · Page ${safeBarIdx + 1}/${pagesMeta.length}` : ''}
            </span>
          </div>
          <div className="mora-exam-qbar-nav">
            <button
              type="button"
              className="mora-exam-qbar-arrow"
              aria-label="Previous page question numbers"
              disabled={paused || safeBarIdx <= 0}
              onClick={() => setBarPageIndex(i => Math.max(0, i - 1))}
            >
              ‹
            </button>
            <div key={`bar-page-${safeBarIdx}`} className="mora-exam-qbar-pills" role="navigation" aria-label={`Questions ${barPage.startNum} to ${barPage.endNum}`}>
              {barPage.items.map(item => {
                const isActive = safeBarIdx === props.pageIndex && activeQuestionId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className="mora-exam-qpill"
                    data-answered={item.answered ? 'true' : 'false'}
                    data-flagged={item.flagged ? 'true' : 'false'}
                    data-active={isActive ? 'true' : 'false'}
                    disabled={paused}
                    aria-label={`Question ${item.globalNum}${item.answered ? ', answered' : ''}${item.flagged ? ', flagged' : ''}`}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={() => handleJumpQuestion(item.id)}
                  >
                    {item.globalNum}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              className="mora-exam-qbar-arrow"
              aria-label="Next page question numbers"
              disabled={paused || safeBarIdx >= pagesMeta.length - 1}
              onClick={() => setBarPageIndex(i => Math.min(pagesMeta.length - 1, i + 1))}
            >
              ›
            </button>
          </div>
        </div>
      </div>

      <div className="exam-page-indicator">
        Page {props.pageIndex + 1} of {props.totalPages} &nbsp;·&nbsp; Questions {props.pageStart}–{props.pageEnd}
      </div>

      <div className="exam-questions">
        {props.questions.map(q => {
          const isFlagged = metaOverride?.flaggedMap && Object.prototype.hasOwnProperty.call(metaOverride.flaggedMap, q.id)
            ? Boolean(metaOverride.flaggedMap[q.id])
            : q.flagged;
          return (
            <article key={q.id} className="exam-q-card mora-math-scope" id={`eq-${q.id}`}>
              <div className="exam-q-meta">
                <div className="mora-exam-q-badges">
                  <span className="exam-q-num">Q{q.globalNum}</span>
                  {q.unitTag && <span className={`mora-player-tag ${q.unitClass}`}>{q.unitTag}</span>}
                  {q.year && <span className="mora-player-tag">{q.year}</span>}
                  {q.isHard && <span className="mora-player-tag mora-player-tag-hard">Hard</span>}
                </div>
                {props.flagsEnabled && (
                  <button
                    id={`eflag-${q.id}`}
                    type="button"
                    className={`v2-flag-toggle mora-exam-flag-btn${isFlagged ? ' flagged' : ''}`}
                    aria-pressed={isFlagged}
                    disabled={paused}
                    title={isFlagged ? 'Remove flag' : 'Flag for review'}
                    onClick={() => props.onToggleFlag(q.id)}
                  >
                    <FlagIcon />
                    <span>{isFlagged ? 'Flagged' : 'Flag'}</span>
                  </button>
                )}
              </div>

              {props.isV2 ? (
                <div
                  key={`v2-exam-host-${props.pageKey}-${q.id}`}
                  className="mora-v2-exam-host"
                  data-v2-exam-qid={q.id}
                  data-mora-block-render=""
                />
              ) : (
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
                            disabled={paused}
                            onClick={() => {
                              playTapSound();
                              props.onSelectAnswer(q.id, oi);
                            }}
                          >
                            <span className={`exam-opt-letter${sel ? ' sel' : ''}`}>{opt.letter}</span>
                            <MemoSpanHtml key={`${q.id}-span-${oi}`} className="mora-exam-opt-text" html={opt.html} />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>

      <div className="exam-page-nav">
        <button type="button" className="exam-nav-btn" disabled={paused || isFirst} onClick={() => props.onGoToPage(-1)}>
          ← Prev
        </button>
        <div className="exam-page-dots">
          {props.totalPages <= 12 ? (
            Array.from({ length: props.totalPages }, (_, i) => (
              <button
                key={i}
                type="button"
                className={`exam-dot${i === props.pageIndex ? ' active' : ''}`}
                disabled={paused}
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
            Submit Paper →
          </button>
        ) : (
          <button type="button" className="exam-nav-btn" disabled={paused} onClick={() => props.onGoToPage(1)}>
            Next →
          </button>
        )}
      </div>
    </div>
  );
}
