import { memo, useEffect, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import { HelpDisclosure } from '../HelpDisclosure';
import {
  isSoundEnabled,
  playCorrectSound,
  playNavNextSound,
  playNavPrevSound,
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

function ExplanationBookIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  );
}

interface CalmModulePalette {
  tintBg: string;
  tintBorder: string;
  tintText: string;
  deepSolid: string;
}

const CALM_MODULE_PALETTES: Record<string, CalmModulePalette> = {
  cs: { tintBg: '#F4F0FF', tintBorder: '#DDD1FE', tintText: '#5B21B6', deepSolid: '#4E3580' },
  materials: { tintBg: '#ECFDF3', tintBorder: '#BDECCF', tintText: '#166534', deepSolid: '#1F633B' },
  mechanics: { tintBg: '#FEF9EC', tintBorder: '#EED89A', tintText: '#854D0E', deepSolid: '#7B5A16' },
  fluid: { tintBg: '#EFF6FF', tintBorder: '#C7DDFD', tintText: '#1E40AF', deepSolid: '#234C8A' },
  math: { tintBg: '#FEF2F0', tintBorder: '#F5CBC3', tintText: '#9A3412', deepSolid: '#8E3A2B' },
  electrical: { tintBg: '#F0F9FF', tintBorder: '#BFE2FA', tintText: '#075985', deepSolid: '#17577A' }
};

function resolveCalmModulePalette(
  subjectCode?: string,
  subjectLabel?: string,
  accentColor?: string,
  surfaceColor?: string
): CalmModulePalette {
  const probe = `${subjectCode || ''} ${subjectLabel || ''}`.toLowerCase();
  if (/\bcs\d|computer|program/i.test(probe)) return CALM_MODULE_PALETTES.cs;
  if (/\bmt\d|material/i.test(probe)) return CALM_MODULE_PALETTES.materials;
  if (/\bce\d|fluid/i.test(probe)) return CALM_MODULE_PALETTES.fluid;
  if (/\bme\d|mechanic|statics|dynamics/i.test(probe)) return CALM_MODULE_PALETTES.mechanics;
  if (/\bma\d|math|calc/i.test(probe)) return CALM_MODULE_PALETTES.math;
  if (/\bee\d|electric/i.test(probe)) return CALM_MODULE_PALETTES.electrical;
  return {
    tintBg: surfaceColor || '#F4F4F5',
    tintBorder: '#E4E4E7',
    tintText: accentColor || '#3F3F46',
    deepSolid: '#27272A'
  };
}

type ExamPageToken =
  | { type: 'page'; index: number }
  | { type: 'ellipsis'; key: string };

function buildExamPageTokens(totalPages: number, currentIdx: number): ExamPageToken[] {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, i) => ({ type: 'page', index: i }));
  }
  const last = totalPages - 1;
  if (currentIdx <= 2) {
    return [
      { type: 'page', index: 0 },
      { type: 'page', index: 1 },
      { type: 'page', index: 2 },
      { type: 'page', index: 3 },
      { type: 'ellipsis', key: 'el-r' },
      { type: 'page', index: last }
    ];
  }
  if (currentIdx >= last - 2) {
    return [
      { type: 'page', index: 0 },
      { type: 'ellipsis', key: 'el-l' },
      { type: 'page', index: last - 3 },
      { type: 'page', index: last - 2 },
      { type: 'page', index: last - 1 },
      { type: 'page', index: last }
    ];
  }
  return [
    { type: 'page', index: 0 },
    { type: 'ellipsis', key: 'el-l' },
    { type: 'page', index: currentIdx - 1 },
    { type: 'page', index: currentIdx },
    { type: 'page', index: currentIdx + 1 },
    { type: 'ellipsis', key: 'el-r' },
    { type: 'page', index: last }
  ];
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
      <div className="mora-figure-frame" onClick={handleOpen}>
        <img
          ref={imgRef}
          className="mq-image"
          src={src}
          alt={alt || 'Figure'}
          hidden={failed}
          title={failed ? undefined : 'Click to enlarge'}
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

let _flagAudioCtx: AudioContext | null = null;

function playFlagCue(cue: 'flag' | 'unflag') {
  if (!isSoundEnabled() || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    if (!_flagAudioCtx) _flagAudioCtx = new AudioCtx();
    const ctx = _flagAudioCtx;
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    const now = ctx.currentTime;
    if (cue === 'flag') {
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(880, now);
      filter.connect(ctx.destination);
      [
        { freq: 349.23, delay: 0, dur: 0.24, peak: 0.042 },
        { freq: 440.0, delay: 0.085, dur: 0.32, peak: 0.036 }
      ].forEach(({ freq, delay, dur, peak }) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        const start = now + delay;
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.linearRampToValueAtTime(peak, start + 0.035);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
        osc.connect(gain);
        gain.connect(filter);
        osc.start(start);
        osc.stop(start + dur + 0.03);
      });
    } else {
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(720, now);
      filter.connect(ctx.destination);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(392.0, now);
      osc.frequency.exponentialRampToValueAtTime(329.63, now + 0.14);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.028, now + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
      osc.connect(gain);
      gain.connect(filter);
      osc.start(now);
      osc.stop(now + 0.2);
    }
  } catch {}
}

function FlagIcon({ filled = false, waving = false }: { filled?: boolean; waving?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill={filled ? '#F59E0B' : 'none'}
      stroke={filled ? '#B45309' : 'currentColor'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`mora-flag-svg${waving ? ' mora-flag-wave' : ''}`}
    >
      <path d="M5 21V4m0 1c5-5 9 4 14 0v11c-5 4-9-5-14 0" />
    </svg>
  );
}

function AnimatedFlagButton({
  id,
  className = '',
  flagged,
  disabled,
  dataFlagQuestion,
  ariaLabel,
  title,
  onToggle
}: {
  id?: string;
  className?: string;
  flagged: boolean;
  disabled: boolean;
  dataFlagQuestion?: number;
  ariaLabel?: string;
  title?: string;
  onToggle: () => void;
}) {
  const [animating, setAnimating] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleClick = () => {
    if (disabled) return;
    const nextFlagged = !flagged;
    playFlagCue(nextFlagged ? 'flag' : 'unflag');
    onToggle();
    if (timerRef.current) clearTimeout(timerRef.current);
    if (nextFlagged) {
      setAnimating(true);
      timerRef.current = setTimeout(() => setAnimating(false), 580);
    } else {
      setAnimating(false);
    }
  };

  return (
    <button
      id={id}
      type="button"
      className={`v2-flag-toggle mora-anim-flag-btn${flagged ? ' flagged' : ''}${animating ? ' mora-flag-pop' : ''}${className ? ` ${className}` : ''}`}
      data-flag-question={dataFlagQuestion}
      aria-label={ariaLabel || (flagged ? 'Remove flag' : 'Flag question for review')}
      aria-pressed={flagged}
      title={title || (flagged ? 'Remove flag' : 'Flag question for review')}
      disabled={disabled}
      onClick={handleClick}
    >
      {animating && (
        <>
          <span aria-hidden="true" className="mora-flag-ring" />
          <span aria-hidden="true" className="mora-flag-spark-1" />
          <span aria-hidden="true" className="mora-flag-spark-2" />
        </>
      )}
      <FlagIcon filled={flagged} waving={animating} />
      <span>{flagged ? 'Flagged' : 'Flag'}</span>
    </button>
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

function CompactSoundButton() {
  const [enabled, setEnabled] = useState(() => isSoundEnabled());

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onSync = () => setEnabled(isSoundEnabled());
    window.addEventListener('mora-sound-changed', onSync);
    return () => window.removeEventListener('mora-sound-changed', onSync);
  }, []);

  const toggleSound = () => {
    const next = !enabled;
    setEnabled(next);
    setSoundEnabled(next);
    if (next) playTapSound();
    try {
      window.dispatchEvent(new CustomEvent('mora-sound-changed', { detail: { enabled: next } }));
    } catch (_) {}
  };

  return (
    <button
      type="button"
      className="mora-studio-sound-btn"
      data-sound-enabled={enabled ? 'true' : 'false'}
      aria-pressed={enabled}
      aria-label={enabled ? 'Mute sounds' : 'Unmute sounds'}
      title={enabled ? 'Mute sounds' : 'Unmute sounds'}
      onClick={toggleSound}
    >
      <SpeakerIcon enabled={enabled} />
    </button>
  );
}

function StudioHeaderBar({
  subjectCode,
  subjectLabel,
  sessionTitle,
  accentColor,
  surfaceColor,
  pct,
  countText,
  timerText,
  paused,
  isLowCountdown,
  timerResetKey,
  timerVariant = 'player',
  canPrev,
  canNext,
  prevLabel,
  nextLabel,
  onExit,
  onPrev,
  onNext,
  onTogglePause,
  rightSlot
}: {
  subjectCode?: string;
  subjectLabel?: string;
  sessionTitle?: string;
  accentColor?: string;
  surfaceColor?: string;
  pct: number;
  countText: string;
  timerText: string;
  paused: boolean;
  isLowCountdown: boolean;
  timerResetKey: string;
  timerVariant?: 'player' | 'exam';
  canPrev?: boolean;
  canNext?: boolean;
  prevLabel?: string;
  nextLabel?: string;
  onExit?: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  onTogglePause: () => void;
  rightSlot?: React.ReactNode;
}) {
  const badgeText = subjectCode && subjectLabel
    ? `${subjectCode} · ${subjectLabel}`
    : (subjectLabel || subjectCode || 'Study Session');
  const calmPalette = resolveCalmModulePalette(subjectCode, subjectLabel, accentColor, surfaceColor);
  return (
    <div className="q-header mora-studio-header-wrap">
      <div className="mora-mobile-studio-bar">
        <div className="mora-mobile-studio-left">
          {onExit && (
            <button
              type="button"
              className="mora-studio-exit-btn"
              aria-label="Exit session"
              title="Exit session"
              onClick={onExit}
            >
              ×
            </button>
          )}
          <div className="mora-studio-nav-cluster">
            {onPrev && (
              <button
                type="button"
                className="mora-studio-arrow-btn"
                aria-label={prevLabel || 'Previous'}
                disabled={paused || !canPrev}
                onClick={() => { playNavPrevSound(); onPrev(); }}
              >
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
            )}
            <div className="q-progress-bar mora-studio-meter">
              <div className="q-progress-fill" style={{ width: `${Math.max(0, Math.min(100, pct))}%` }} />
            </div>
            {onNext && (
              <button
                type="button"
                className="mora-studio-arrow-btn"
                aria-label={nextLabel || 'Next'}
                disabled={paused || !canNext}
                onClick={() => { playNavNextSound(); onNext(); }}
              >
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            )}
          </div>
        </div>
        <div className="q-meta mora-mobile-studio-right">
          <ImperativeTimerSlot
            timerText={timerText}
            paused={paused}
            isLowCountdown={isLowCountdown}
            resetKey={timerResetKey}
            onTogglePause={onTogglePause}
            variant={timerVariant}
          />
          <CompactSoundButton />
          <span className="q-count mora-studio-count-pill">{countText}</span>
        </div>
      </div>

      <div className="mora-studio-subheader">
        <div className="mora-studio-subheader-inner">
          <div className="mora-studio-subject-group">
            <span
              className="mora-studio-subject-pill"
              style={{
                backgroundColor: calmPalette.tintBg,
                color: calmPalette.tintText,
                border: `1px solid ${calmPalette.tintBorder}`
              }}
            >
              {badgeText}
            </span>
            {sessionTitle ? (
              <span className="mora-studio-session-title">{sessionTitle}</span>
            ) : null}
          </div>
          <div className="mora-studio-subheader-right">
            {rightSlot}
          </div>
        </div>
      </div>

      {paused && (
        <p className="v2-pause-status mora-studio-pause-banner" role="status">
          Paused. Answers and question navigation are locked.
        </p>
      )}
    </div>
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

function QuestionJumpPopover({
  options,
  currentIndex,
  disabled,
  onJumpQuestion
}: {
  options: V2JumpOptionItem[];
  currentIndex: number;
  disabled: boolean;
  onJumpQuestion: (index: number) => void;
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const activeOptionRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (options.length <= 1 || disabled) setOpen(false);
  }, [options.length, disabled]);

  useEffect(() => {
    if (!open) return;
    activeOptionRef.current?.scrollIntoView?.({ block: 'nearest' });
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

  if (options.length <= 1) return null;
  const activeItem = options.find(opt => opt.index === currentIndex) || options[0];

  return (
    <div ref={wrapRef} className="mora-flag-wrap mora-qjump-wrap">
      <button
        type="button"
        className="mora-qjump-btn"
        aria-label="Jump to question"
        aria-haspopup="listbox"
        aria-expanded={open}
        disabled={disabled}
        onClick={() => setOpen(v => !v)}
      >
        <span className="mora-qjump-label">
          {activeItem.done ? '✓ ' : ''}
          {activeItem.label}
        </span>
        <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      {open && !disabled && (
        <div className="mora-flag-popover mora-qjump-popover" role="listbox" aria-label="Jump to question">
          {options.map(opt => {
            const isCurrent = opt.index === currentIndex;
            return (
              <button
                key={opt.index}
                ref={isCurrent ? activeOptionRef : undefined}
                type="button"
                role="option"
                aria-selected={isCurrent}
                data-active={isCurrent ? 'true' : 'false'}
                data-done={opt.done ? 'true' : 'false'}
                className="mora-flag-option mora-qjump-option"
                onClick={() => {
                  setOpen(false);
                  if (opt.index !== currentIndex) {
                    if (opt.index > currentIndex) playNavNextSound();
                    else playNavPrevSound();
                    onJumpQuestion(opt.index);
                  }
                }}
              >
                <span className="mora-qjump-opt-text">
                  {opt.done ? '✓ ' : ''}
                  {opt.label}
                </span>
                {isCurrent && <span className="mora-qjump-opt-check" aria-hidden="true">•</span>}
              </button>
            );
          })}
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
  subjectCode?: string;
  subjectLabel?: string;
  sessionTitle?: string;
  accentColor?: string;
  surfaceColor?: string;
  displayNum: number;
  displayTotal: number;
  resumeOffset: number;
  pct: number;
  canPrev?: boolean;
  canNext?: boolean;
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
  onExit?: () => void;
  onPrev?: () => void;
  onHeaderNext?: () => void;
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

export interface V2JumpOptionItem {
  index: number;
  badge: string;
  label: string;
  done?: boolean;
}

export interface V2PlayerProps {
  kind: 'v2';
  sessionKey: string;
  subjectCode?: string;
  subjectLabel?: string;
  sessionTitle?: string;
  accentColor?: string;
  surfaceColor?: string;
  numberLabel?: string;
  isStructured?: boolean;
  marks?: string;
  unitTag?: string;
  yearTag?: string;
  isHard?: boolean;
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
  jumpOptions?: V2JumpOptionItem[];
  showPrev: boolean;
  showNext: boolean;
  showFinish: boolean;
  showCheck: boolean;
  checkLabel: string;
  hintTotal?: number;
  onExit?: () => void;
  onTogglePause: () => void;
  onToggleFlag: (index: number) => void;
  onJumpFlag: (index: number) => void;
  onJumpQuestion?: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onHeaderNext?: () => void;
  onOpenHint?: () => void;
  onCheck: () => void;
  onFinish: () => void;
}

export interface LegacyExamQuestionItem {
  id: string;
  globalNum: number;
  numberLabel?: string;
  isStructured?: boolean;
  marks?: string;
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
  sharedGroupKey?: string;
  sharedTitle?: string;
  sharedContextHtml?: string;
  sharedFigureSrc?: string;
  sharedFigureAlt?: string;
  sharedStimulusId?: string;
  sharedAssetId?: string;
  options: Array<{ letter: string; html: string; isWide?: boolean }>;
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
  subjectCode?: string;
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
  onExit?: () => void;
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
    jumpOptions?: V2JumpOptionItem[];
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
    jumpOptions?: V2JumpOptionItem[];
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
    const hasSplitVisual = Boolean(props.hasFigure && !props.hasBlockBody);
    const useSingleColumn =
      hasSplitVisual ||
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
    const calmPalette = resolveCalmModulePalette(props.subjectCode, props.subjectLabel, props.accentColor, props.surfaceColor);
    const practiceUnitLabel = props.isTargetMode ? props.modeLabel : props.unitTag;

    return (
      <section
        className="v2-player mora-unified-player"
        data-react-player="legacy-practice"
        style={{
          '--practice-accent': props.accentColor || '#3B5BFF',
          '--practice-surface': props.surfaceColor || '#EEF2FF',
          '--mora-mod-tint-bg': calmPalette.tintBg,
          '--mora-mod-tint-border': calmPalette.tintBorder,
          '--mora-mod-tint-text': calmPalette.tintText,
          '--mora-mod-deep': calmPalette.deepSolid
        } as React.CSSProperties}
      >
        <StudioHeaderBar
          subjectCode={props.subjectCode}
          subjectLabel={props.subjectLabel}
          sessionTitle={props.sessionTitle || (props.isTargetMode ? props.modeLabel : props.unitTag)}
          accentColor={props.accentColor}
          surfaceColor={props.surfaceColor}
          pct={props.pct}
          countText={`${props.displayNum} / ${props.displayTotal}`}
          timerText={props.timerText}
          paused={paused}
          isLowCountdown={props.isLowCountdown}
          timerResetKey="legacy-practice"
          canPrev={props.canPrev}
          canNext={props.canNext}
          prevLabel="Previous question"
          nextLabel="Next question"
          onExit={props.onExit}
          onPrev={props.onPrev}
          onNext={props.onHeaderNext || props.onNext}
          onTogglePause={props.onTogglePause}
          rightSlot={
            <div className="v2-flag-actions">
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
          }
        />

        <div
          className="mora-practice-card"
          data-verdict={effectiveAnswered ? (isCorrect ? 'correct' : 'wrong') : undefined}
          data-shake={effectiveAnswered && !isCorrect && shakeNonce > 0 ? (shakeNonce % 2 === 1 ? 'a' : 'b') : undefined}
        >
        <div className="v2-player-workspace" data-guide-open={String(effectiveAnswered && explanationOpen)}>
          <div className="q-body v2-player-content">
            <div
              className="q-card mora-math-scope"
              data-verdict={effectiveAnswered ? (isCorrect ? 'correct' : 'wrong') : undefined}
              data-shake={effectiveAnswered && !isCorrect && shakeNonce > 0 ? (shakeNonce % 2 === 1 ? 'a' : 'b') : undefined}
            >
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
                  <div className="mora-practice-q-meta">
                    <span className="mora-player-tag mora-player-tag-qnum">Q{props.displayNum}</span>
                    {practiceUnitLabel && (
                      <span className={`mora-player-tag mora-player-tag-unit${props.unitClass ? ` ${props.unitClass}` : ''}`}>
                        {practiceUnitLabel}
                      </span>
                    )}
                    {props.yearTag && <span className="mora-player-tag mora-player-tag-year">{props.yearTag}</span>}
                    {props.isHard && <span className="mora-player-tag mora-player-tag-hard">Hard</span>}
                    {props.prevAnswer && (
                      <MemoSpanHtml
                        className={`mora-player-tag mora-player-tag-prev ${props.prevAnswer.correct ? 'is-correct' : 'is-wrong'}`}
                        html={props.prevAnswer.html}
                      />
                    )}
                  </div>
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
                  <ExplanationBookIcon /><span>{isCorrect ? 'Why?' : 'Get help'}</span>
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
        </div>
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
    const jumpOptions = v2Override?.jumpOptions ?? props.jumpOptions ?? [];
    const currentFlagged = v2Override?.currentFlagged ?? props.currentFlagged;
    const v2Verdict = !isExam && answered ? v2Override?.verdict ?? undefined : undefined;
    const calmPalette = resolveCalmModulePalette(props.subjectCode, props.subjectLabel, props.accentColor, props.surfaceColor);

    return (
      <section
        className="v2-player mora-unified-player"
        data-react-player="v2"
        style={{
          '--practice-accent': props.accentColor || '#3B5BFF',
          '--practice-surface': props.surfaceColor || '#EEF2FF',
          '--mora-mod-tint-bg': calmPalette.tintBg,
          '--mora-mod-tint-border': calmPalette.tintBorder,
          '--mora-mod-tint-text': calmPalette.tintText,
          '--mora-mod-deep': calmPalette.deepSolid
        } as React.CSSProperties}
      >
        <StudioHeaderBar
          subjectCode={props.subjectCode}
          subjectLabel={props.subjectLabel}
          sessionTitle={props.sessionTitle}
          accentColor={props.accentColor}
          surfaceColor={props.surfaceColor}
          pct={props.pct}
          countText={`${props.displayNum} / ${total}`}
          timerText={props.timerText}
          paused={paused}
          isLowCountdown={props.isLowCountdown}
          timerResetKey={props.sessionKey}
          canPrev={showPrev}
          canNext={currentIndex < total - 1}
          prevLabel="Previous question"
          nextLabel="Next question"
          onExit={props.onExit}
          onPrev={props.onPrev}
          onNext={props.onHeaderNext || props.onNext}
          onTogglePause={props.onTogglePause}
          rightSlot={
            <div className="v2-flag-actions">
              {!isExam && props.onJumpQuestion && jumpOptions.length > 1 && (
                <QuestionJumpPopover
                  options={jumpOptions}
                  currentIndex={currentIndex}
                  disabled={paused}
                  onJumpQuestion={props.onJumpQuestion}
                />
              )}
              {props.flagsEnabled && (
                <>
                  <FlagJumpPopover
                    options={flagOptions}
                    disabled={paused}
                    onJumpFlag={props.onJumpFlag}
                  />
                  <AnimatedFlagButton
                    id="v2-flag-current"
                    flagged={currentFlagged}
                    disabled={paused}
                    dataFlagQuestion={currentIndex}
                    ariaLabel="Flag question for review"
                    title={currentFlagged ? 'Remove flag' : 'Flag question for review'}
                    onToggle={() => props.onToggleFlag(currentIndex)}
                  />
                </>
              )}
            </div>
          }
        />

        <div
          className="mora-practice-card"
          data-verdict={v2Verdict}
          data-shake={v2Verdict === 'wrong' && shakeNonce > 0 ? (shakeNonce % 2 === 1 ? 'a' : 'b') : undefined}
        >
        <div className="v2-player-workspace">
          <div
            className="q-body v2-player-content"
            data-verdict={v2Verdict}
            data-shake={v2Verdict === 'wrong' && shakeNonce > 0 ? (shakeNonce % 2 === 1 ? 'a' : 'b') : undefined}
          >
            <div className="mora-practice-q-meta">
              <span className="mora-player-tag mora-player-tag-qnum">{props.numberLabel || `Q${props.displayNum}`}</span>
              {props.isStructured ? (
                <span className="mora-player-tag mora-player-tag-structured">
                  Structured{props.marks ? ` · ${props.marks}` : ''}
                </span>
              ) : props.marks ? (
                <span className="mora-player-tag mora-player-tag-marks">{props.marks}</span>
              ) : null}
              {props.unitTag && <span className="mora-player-tag mora-player-tag-unit">{props.unitTag}</span>}
              {props.yearTag && <span className="mora-player-tag mora-player-tag-year">{props.yearTag}</span>}
              {props.isHard && <span className="mora-player-tag mora-player-tag-hard">Hard</span>}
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
        </div>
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
  const calmPalette = resolveCalmModulePalette(props.subjectCode, props.subjectLabel, accentColor, surfaceColor);
  const totalAnswered = metaOverride ? metaOverride.totalAnswered : props.totalAnswered;
  const examPct = props.totalQuestions > 0 ? Math.round((totalAnswered / props.totalQuestions) * 100) : 0;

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
  const examScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (examScrollRef.current && typeof examScrollRef.current.scrollTo === 'function') {
      examScrollRef.current.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [props.pageIndex, props.pageKey]);

  // Group consecutive questions sharing a sharedGroupKey into sticky shared-reference sections
  const blocks: Array<{ sharedGroupKey: string; items: LegacyExamQuestionItem[] }> = [];
  for (const q of props.questions) {
    const grpKey = q.sharedGroupKey || '';
    const last = blocks[blocks.length - 1];
    if (grpKey && last && last.sharedGroupKey === grpKey) {
      last.items.push(q);
    } else {
      blocks.push({ sharedGroupKey: grpKey, items: [q] });
    }
  }

  const nextPageMeta = pagesMeta[props.pageIndex + 1];
  const nextRangeLabel = nextPageMeta
    ? (nextPageMeta.startNum === nextPageMeta.endNum ? `${nextPageMeta.startNum}` : `${nextPageMeta.startNum}–${nextPageMeta.endNum}`)
    : 'Next Page';

  const renderExamCard = (q: LegacyExamQuestionItem, isInsideSharedGroup: boolean) => {
    const isFlagged = metaOverride?.flaggedMap && Object.prototype.hasOwnProperty.call(metaOverride.flaggedMap, q.id)
      ? Boolean(metaOverride.flaggedMap[q.id])
      : q.flagged;
    const useSingleColumn =
      q.options.some(o => o.isWide) ||
      q.options.some(o => estimateOptionVisualLength(o.html) > 44);
    return (
      <article key={q.id} className="exam-q-card mora-math-scope" id={`eq-${q.id}`}>
        <div className="exam-q-meta">
          <div className="mora-exam-q-badges">
            <span className="exam-q-num">{q.numberLabel || `Q${q.globalNum}`}</span>
            {q.isStructured ? (
              <span className="mora-player-tag mora-player-tag-structured">
                Structured{q.marks ? ` · ${q.marks}` : ''}
              </span>
            ) : q.marks ? (
              <span className="mora-player-tag mora-player-tag-marks">{q.marks}</span>
            ) : null}
            {q.unitTag && <span className={`mora-player-tag mora-player-tag-unit${q.unitClass ? ` ${q.unitClass}` : ''}`}>{q.unitTag}</span>}
            {q.year && <span className="mora-player-tag mora-player-tag-year">{q.year}</span>}
            {q.isHard && <span className="mora-player-tag mora-player-tag-hard">Hard</span>}
          </div>
          {props.flagsEnabled && (
            props.isV2 ? (
              <AnimatedFlagButton
                id={`eflag-${q.id}`}
                className="mora-exam-flag-btn"
                flagged={isFlagged}
                disabled={paused}
                onToggle={() => props.onToggleFlag(q.id)}
              />
            ) : (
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
            )
          )}
        </div>

        {props.isV2 ? (
          <div
            key={`v2-exam-host-${props.pageKey}-${q.id}`}
            className="mora-v2-exam-host"
            data-v2-exam-qid={q.id}
            data-v2-suppress-stimulus={isInsideSharedGroup && q.sharedStimulusId ? '1' : undefined}
            data-v2-suppress-asset={isInsideSharedGroup && q.sharedAssetId ? q.sharedAssetId : undefined}
            data-mora-block-render=""
          />
        ) : (
          <div className={`mora-question-layout${!isInsideSharedGroup && q.hasFigure && !q.hasBlockBody ? ' mora-question-with-figure' : ''}`}>
            {!isInsideSharedGroup && q.hasFigure && !q.hasBlockBody && (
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
                  !isInsideSharedGroup && q.hasBlockBody
                    ? { 'data-mora-block-render': 'body', 'data-mora-block-scope': 'exam', 'data-mora-block-key': q.bodyBlockKey }
                    : undefined
                }
              />
              <div className={`exam-opts${useSingleColumn ? ' mora-options-wide' : ''}`}>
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
  };

  const visiblePageTokens = buildExamPageTokens(pagesMeta.length, props.pageIndex);

  return (
    <div
      className="exam-wrap mora-unified-exam"
      data-react-player={props.isV2 ? 'v2-exam' : 'legacy-exam'}
      style={{
        '--exam-accent': accentColor,
        '--exam-surface': surfaceColor,
        '--mora-mod-tint-bg': calmPalette.tintBg,
        '--mora-mod-tint-border': calmPalette.tintBorder,
        '--mora-mod-tint-text': calmPalette.tintText,
        '--mora-mod-deep': calmPalette.deepSolid
      } as React.CSSProperties}
    >
      <StudioHeaderBar
        subjectCode={props.subjectCode}
        subjectLabel={props.subjectLabel}
        sessionTitle={props.paperLabel}
        accentColor={accentColor}
        surfaceColor={surfaceColor}
        pct={examPct}
        countText={`${totalAnswered}/${props.totalQuestions}`}
        timerText={props.timerText}
        paused={paused}
        isLowCountdown={props.isLowCountdown}
        timerResetKey={props.isV2 ? 'v2-exam' : 'legacy-exam'}
        timerVariant="exam"
        canPrev={!isFirst}
        canNext={!isLast}
        prevLabel="Previous page"
        nextLabel="Next page"
        onExit={props.onExit}
        onPrev={() => props.onGoToPage(-1)}
        onNext={() => props.onGoToPage(1)}
        onTogglePause={props.onTogglePause}
        rightSlot={
          <div className="mora-exam-subbar-controls">
            <span className="exam-progress mq-sr-only" aria-live="polite">
              <strong>{totalAnswered}</strong> / {props.totalQuestions} answered
            </span>
            {pagesMeta.length > 0 && (
              <div className="mora-exam-pagination" role="navigation" aria-label="Exam pages">
                {pagesMeta.length > 1 && (
                  <button
                    type="button"
                    className="mora-exam-page-arrow"
                    aria-label="Previous exam page"
                    disabled={paused || isFirst}
                    onClick={() => {
                      playNavPrevSound();
                      props.onGoToPage(-1);
                    }}
                  >
                    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m15 18-6-6 6-6" />
                    </svg>
                  </button>
                )}
                <div className="mora-exam-page-tabs">
                  {visiblePageTokens.map(tok => {
                    if (tok.type === 'ellipsis') {
                      return (
                        <span key={tok.key} className="mora-exam-page-ellipsis" aria-hidden="true">
                          …
                        </span>
                      );
                    }
                    const pg = pagesMeta[tok.index];
                    if (!pg) return null;
                    const active = pg.pageIndex === props.pageIndex;
                    const label = pg.startNum === pg.endNum ? `${pg.startNum}` : `${pg.startNum}–${pg.endNum}`;
                    return (
                      <button
                        key={pg.pageIndex}
                        type="button"
                        className="mora-exam-page-tab"
                        data-active={active ? 'true' : 'false'}
                        aria-current={active ? 'page' : undefined}
                        disabled={paused}
                        onClick={() => {
                          if (!active) {
                            if (pg.pageIndex > props.pageIndex) playNavNextSound();
                            else playNavPrevSound();
                            props.onGoToPage(pg.pageIndex - props.pageIndex);
                          }
                        }}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
                {pagesMeta.length > 1 && (
                  <button
                    type="button"
                    className="mora-exam-page-arrow"
                    aria-label="Next exam page"
                    disabled={paused || isLast}
                    onClick={() => {
                      playNavNextSound();
                      props.onGoToPage(1);
                    }}
                  >
                    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </button>
                )}
              </div>
            )}
            <button type="button" className="exam-submit-btn" onClick={props.onSubmitConfirm}>
              Submit Paper
            </button>
          </div>
        }
      />

      <div ref={examScrollRef} className="mora-exam-scroll">
        <div className="exam-questions mora-exam-inner">
          {blocks.map((block, bIdx) => {
            const isShared = Boolean(block.sharedGroupKey && block.items.length > 1);
            if (!isShared) {
              return block.items.map(q => renderExamCard(q, false));
            }
            const first = block.items[0];
            const last = block.items[block.items.length - 1];
            const rangeBadge = `Questions ${first.globalNum}–${last.globalNum} · ${first.sharedTitle || 'Shared Figure'}`;
            return (
              <section key={`shared-${block.sharedGroupKey}-${bIdx}`} className="mora-exam-shared-group">
                <div className="mora-exam-shared-head">
                  <span className="mora-exam-shared-badge">{rangeBadge}</span>
                </div>
                <div className="mora-exam-shared-grid">
                  <div className="mora-exam-shared-ref">
                    {props.isV2 ? (
                      <div
                        key={`v2-shared-${props.pageKey}-${block.sharedGroupKey}`}
                        className="mora-v2-shared-ref-host"
                        data-v2-shared-group={block.sharedGroupKey}
                        data-v2-shared-stimulus={first.sharedStimulusId || ''}
                        data-v2-shared-asset={first.sharedAssetId || ''}
                        data-v2-shared-first-qid={first.id}
                        data-mora-block-render=""
                      />
                    ) : (
                      <>
                        {first.sharedContextHtml && (
                          <MemoHtml className="mora-exam-shared-context" html={first.sharedContextHtml} />
                        )}
                        {first.sharedFigureSrc && (
                          <div
                            className="mora-figure-frame"
                            onClick={() => props.onEnlargeFigure(first.sharedFigureSrc || '', first.sharedFigureAlt || 'Shared Figure', first.rawQuestionText)}
                          >
                            <img className="mq-image" src={first.sharedFigureSrc} alt={first.sharedFigureAlt || 'Shared Figure'} />
                          </div>
                        )}
                      </>
                    )}
                  </div>
                  <div className="mora-exam-shared-cards">
                    {block.items.map(q => renderExamCard(q, true))}
                  </div>
                </div>
              </section>
            );
          })}

          <div className="exam-page-nav">
            <button type="button" className="exam-nav-btn" disabled={paused || isFirst} onClick={() => props.onGoToPage(-1)}>
              ← Previous Page
            </button>
            <span className="mora-exam-page-ratio">
              Page {props.pageIndex + 1} of {props.totalPages}
            </span>
            {isLast ? (
              <button type="button" className="exam-nav-btn exam-nav-submit" onClick={props.onSubmitConfirm}>
                Submit Paper ✓
              </button>
            ) : (
              <button type="button" className="exam-nav-btn exam-nav-next" disabled={paused} onClick={() => props.onGoToPage(1)}>
                Next ({nextRangeLabel}) →
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
