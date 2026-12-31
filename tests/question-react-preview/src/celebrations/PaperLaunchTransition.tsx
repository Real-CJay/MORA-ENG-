import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

export type PaperLaunchMode = 'exam' | 'practice';

export interface PaperLaunchTransitionProps {
  mode: PaperLaunchMode;
  runId?: number;
  moduleName: string;
  moduleCode?: string;
  paperLabel?: string;
  questionCount?: number;
  accentColor: string;
  surfaceColor?: string;
  isReady?: boolean;
  progress?: number;
  statusText?: string;
  allowSkip?: boolean;
  onMidpointSwap?: () => void;
  onComplete?: () => void;
}

type TransitionPhase = 'enter' | 'hold' | 'exit';
type LaunchSoundCue =
  | 'januda-hop'
  | 'januda-flip'
  | 'januda-cheer'
  | 'load-complete'
  | 'exam-lift'
  | 'practice-enter';

let audioCtx: AudioContext | null = null;

function isSoundAllowed(): boolean {
  if (typeof window === 'undefined') return false;
  const sfx = (window as unknown as { MoraSoundEffects?: { isEnabled?: () => boolean } }).MoraSoundEffects;
  if (sfx && typeof sfx.isEnabled === 'function') {
    return sfx.isEnabled() !== false;
  }
  return true;
}

function ensureAudio(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    if (!audioCtx) {
      const Ctor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return null;
      audioCtx = new Ctor();
    }
    return audioCtx;
  } catch {
    return null;
  }
}

function tone(
  ctx: AudioContext,
  opts: {
    type?: OscillatorType;
    from: number;
    to?: number;
    start?: number;
    duration: number;
    gain?: number;
  }
) {
  const { type = 'sine', from, to = from, start = 0, duration, gain = 0.03 } = opts;
  const t0 = ctx.currentTime + start;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(from, t0);
  if (to !== from) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(24, to), t0 + duration);
  }
  amp.gain.setValueAtTime(0.0001, t0);
  amp.gain.linearRampToValueAtTime(gain, t0 + Math.min(0.015, duration * 0.25));
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
  osc.connect(amp);
  amp.connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + duration + 0.02);
}

function noiseBrush(
  ctx: AudioContext,
  opts: {
    duration: number;
    start?: number;
    freqFrom: number;
    freqTo: number;
    q?: number;
    gain?: number;
    filterType?: BiquadFilterType;
  }
) {
  const {
    duration,
    start = 0,
    freqFrom,
    freqTo,
    q = 1.6,
    gain = 0.024,
    filterType = 'bandpass'
  } = opts;
  const t0 = ctx.currentTime + start;
  const len = Math.max(1, Math.floor(ctx.sampleRate * duration));
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i += 1) {
    data[i] = (Math.random() * 2 - 1) * Math.sin((i / len) * Math.PI);
  }
  const src = ctx.createBufferSource();
  src.buffer = buf;
  const filter = ctx.createBiquadFilter();
  filter.type = filterType;
  filter.frequency.setValueAtTime(freqFrom, t0);
  if (freqTo !== freqFrom) {
    filter.frequency.exponentialRampToValueAtTime(Math.max(40, freqTo), t0 + duration);
  }
  filter.Q.value = q;
  const amp = ctx.createGain();
  amp.gain.setValueAtTime(0.0001, t0);
  amp.gain.linearRampToValueAtTime(gain, t0 + duration * 0.4);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
  src.connect(filter);
  filter.connect(amp);
  amp.connect(ctx.destination);
  src.start(t0);
}

function playCue(cue: LaunchSoundCue, fromTimer = false) {
  if (!isSoundAllowed()) return;
  try {
    const ctx = ensureAudio();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      if (fromTimer) return;
      void ctx.resume().catch(() => {});
    }
    switch (cue) {
      case 'januda-hop':
        tone(ctx, { from: 320, to: 470, start: 0.34, duration: 0.13, gain: 0.022 });
        tone(ctx, { from: 160, to: 96, start: 0.9, duration: 0.095, gain: 0.028 });
        break;
      case 'januda-flip':
        noiseBrush(ctx, {
          duration: 0.06,
          freqFrom: 1800,
          freqTo: 3600,
          q: 2.0,
          gain: 0.036,
          filterType: 'highpass'
        });
        tone(ctx, { from: 210, to: 92, duration: 0.09, gain: 0.052 });
        tone(ctx, { type: 'sine', from: 392.0, start: 0.05, duration: 0.68, gain: 0.032 });
        tone(ctx, { type: 'triangle', from: 523.25, start: 0.11, duration: 0.72, gain: 0.024 });
        tone(ctx, { type: 'sine', from: 659.25, start: 0.17, duration: 0.78, gain: 0.022 });
        tone(ctx, { type: 'sine', from: 783.99, start: 0.23, duration: 0.84, gain: 0.016 });
        break;
      case 'januda-cheer':
        tone(ctx, { type: 'sine', from: 783.99, to: 880.0, duration: 0.11, gain: 0.018 });
        tone(ctx, { type: 'sine', from: 1046.5, start: 0.085, duration: 0.16, gain: 0.02 });
        break;
      case 'load-complete':
        tone(ctx, { type: 'sine', from: 587.33, duration: 0.09, gain: 0.022 });
        tone(ctx, { type: 'sine', from: 880.0, start: 0.055, duration: 0.16, gain: 0.024 });
        break;
      case 'exam-lift':
        tone(ctx, { from: 440, to: 523.25, duration: 0.1, gain: 0.024 });
        tone(ctx, { from: 659.25, start: 0.045, duration: 0.14, gain: 0.022 });
        break;
      case 'practice-enter':
        noiseBrush(ctx, { duration: 0.26, freqFrom: 380, freqTo: 1350, q: 1.6, gain: 0.018 });
        tone(ctx, { from: 440, duration: 0.18, start: 0.16, gain: 0.028 });
        tone(ctx, { from: 554.37, duration: 0.22, start: 0.22, gain: 0.026 });
        tone(ctx, { from: 659.25, duration: 0.28, start: 0.28, gain: 0.024 });
        break;
    }
  } catch {
    // Ignore synthesis failures in restricted browsers
  }
}

const LaunchJanudaMascot: React.FC<{
  className?: string;
  triggered: boolean;
}> = ({ className = 'w-[92px] h-[85px]', triggered }) => (
  <svg
    viewBox="0 0 104 96"
    className={`${className} flex-shrink-0 select-none overflow-visible`}
    fill="none"
    aria-hidden="true"
  >
    {triggered ? (
      <g
        className="mora-j-sparkles"
        style={{ transformOrigin: '16px 22px', transformBox: 'view-box' }}
        stroke="#F59E0B"
        strokeWidth="3"
        strokeLinecap="round"
      >
        <path d="M13 23L6 17" />
        <path d="M21 17L18 9" />
        <path d="M9 31L2 30" />
      </g>
    ) : null}

    {triggered ? (
      <g
        className="mora-j-arm-cheer"
        style={{ transformOrigin: '26px 54px', transformBox: 'view-box' }}
      >
        <path d="M26 54C18 52 13 46 11 39" stroke="#6D28D9" strokeWidth="8.2" strokeLinecap="round" />
        <circle cx="10" cy="37" r="5" fill="#A78BFA" stroke="#5B21B6" strokeWidth="1.5" />
      </g>
    ) : null}

    {triggered ? (
      <g
        className="mora-j-arm-wave"
        style={{ transformOrigin: '72px 54px', transformBox: 'view-box' }}
      >
        <path d="M72 54C80 51 86 43 88 34" stroke="#7C3AED" strokeWidth="8.5" strokeLinecap="round" />
        <circle cx="89" cy="32" r="5.2" fill="#A78BFA" stroke="#6D28D9" strokeWidth="1.5" />
        <g
          className="mora-j-wave-ticks"
          style={{ transformOrigin: '99px 29px', transformBox: 'view-box' }}
          stroke="#F59E0B"
          strokeWidth="2.3"
          strokeLinecap="round"
        >
          <path d="M97 26L102 22" />
          <path d="M99 34L104 35" />
        </g>
      </g>
    ) : (
      <g
        className="mora-j-arm-push"
        style={{ transformOrigin: '70px 55px', transformBox: 'view-box' }}
      >
        <path d="M70 55H86" stroke="#7C3AED" strokeWidth="8.5" strokeLinecap="round" />
        <circle cx="88" cy="55" r="5.2" fill="#A78BFA" stroke="#6D28D9" strokeWidth="1.5" />
      </g>
    )}

    <rect
      x="33"
      y="74"
      width="11"
      height="10"
      rx="5"
      fill="#6D28D9"
      className={triggered ? 'mora-j-foot-l' : undefined}
      style={triggered ? { transformOrigin: '38.5px 74px', transformBox: 'view-box' } : undefined}
    />
    <rect
      x="52"
      y="74"
      width="11"
      height="10"
      rx="5"
      fill="#5B21B6"
      className={triggered ? 'mora-j-foot-r' : undefined}
      style={triggered ? { transformOrigin: '57.5px 74px', transformBox: 'view-box' } : undefined}
    />

    <path
      d="M24 43C24 36.4 29.4 31 36 31H61C67.6 31 73 36.4 73 43V66C73 72.6 67.6 78 61 78H36C29.4 78 24 72.6 24 66V43Z"
      fill="#7C3AED"
    />
    <path
      d="M59 31H62C68.6 31 74 36.4 74 43V66C74 72.6 68.6 78 62 78H59C62.5 75.5 64 71 64 66V43C64 38 62.5 33.5 59 31Z"
      fill="#5B21B6"
    />
    <rect x="28" y="33" width="32" height="5" rx="2.5" fill="#A78BFA" fillOpacity="0.45" />
    <path
      d="M66.8 49V60M69.6 47.5V61.5M72 49V60"
      stroke="#C4B5FD"
      strokeOpacity="0.45"
      strokeWidth="1.2"
      strokeLinecap="round"
    />

    <rect x="28.5" y="41.5" width="32" height="27.5" rx="8.5" fill="#171226" />

    {triggered ? (
      <g>
        <path
          d="M34.5 56.5C35.8 52.2 40.2 52.2 41.5 56.5"
          stroke="#FFFFFF"
          strokeWidth="3.1"
          strokeLinecap="round"
          fill="none"
          className="mora-j-eye-arc-l"
        />
        <rect
          x="35.6"
          y="50.5"
          width="5"
          height="10"
          rx="2.5"
          fill="#FFFFFF"
          className="mora-j-eye-pill-l"
          style={{ transformOrigin: '38.1px 55.5px', transformBox: 'view-box' }}
        />
        <path
          d="M47 56.5C48.3 52.2 52.7 52.2 54 56.5"
          stroke="#FFFFFF"
          strokeWidth="3.1"
          strokeLinecap="round"
          fill="none"
          className="mora-j-eye-wink-r"
          style={{ transformOrigin: '50.5px 55.5px', transformBox: 'view-box' }}
        />
      </g>
    ) : (
      <g
        className="mora-j-blink"
        style={{ transformOrigin: '46.5px 55.5px', transformBox: 'view-box' }}
      >
        <rect x="38.5" y="50.5" width="5" height="10.5" rx="2.5" fill="#FFFFFF" />
        <rect x="49.5" y="50.5" width="5" height="10.5" rx="2.5" fill="#FFFFFF" />
      </g>
    )}

    <g
      className={triggered ? 'mora-j-cap-pop' : undefined}
      style={{ transformOrigin: '50px 26px', transformBox: 'view-box' }}
    >
      <path d="M36 26.5L51 31.5L63.5 25.5V32.5C58 36 44 36.5 36 32V26.5Z" fill="#6D28D9" />
      <path
        d="M29 21.5L49 13L70.5 20.5L50.5 29.5L29 21.5Z"
        fill="#9333EA"
        stroke="#A855F7"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M50 21L67 26" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" />
      <g
        className={triggered ? 'mora-j-tassel-swing' : undefined}
        style={{ transformOrigin: '67px 26px', transformBox: 'view-box' }}
      >
        <path d="M67 26V35.5" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" />
        <circle cx="67" cy="36.5" r="2.2" fill="#F59E0B" />
      </g>
    </g>
  </svg>
);

const getLaunchTiming = (mode: PaperLaunchMode) => {
  if (mode === 'practice') {
    return {
      swapAt: 480,
      flipAt: null as number | null,
      minSprintAt: 920,
      readyHoldMs: 300,
      exitMs: 520
    };
  }
  return {
    swapAt: 540,
    flipAt: 1380,
    minSprintAt: 2560,
    readyHoldMs: 380,
    exitMs: 680
  };
};

const getStagedStatusLabel = (
  mode: PaperLaunchMode,
  stage: number,
  isComplete: boolean,
  override?: string
): string => {
  if (isComplete) return 'Ready';
  if (override) return override;
  if (stage >= 3) return 'Taking a little longer…';
  if (stage === 2) return 'Almost ready…';
  if (stage === 1) {
    return mode === 'exam' ? 'Loading questions & diagrams…' : 'Loading hints & explanations…';
  }
  return mode === 'exam' ? 'Preparing exam paper…' : 'Preparing practice session…';
};

export const PaperLaunchTransition: React.FC<PaperLaunchTransitionProps> = ({
  mode,
  runId = 1,
  moduleName,
  moduleCode,
  paperLabel,
  questionCount,
  accentColor,
  surfaceColor = '#F6F5F7',
  isReady,
  progress,
  statusText,
  allowSkip = true,
  onMidpointSwap,
  onComplete
}) => {
  const effectiveReady =
    isReady !== undefined
      ? isReady
      : typeof progress === 'number' && Number.isFinite(progress)
        ? progress >= 100
        : true;

  const [phase, setPhase] = useState<TransitionPhase>('enter');
  const [janudaFlipped, setJanudaFlipped] = useState<boolean>(false);
  const [pctInt, setPctInt] = useState<number>(0);
  const [waitStage, setWaitStage] = useState<number>(0);
  const [isSlowWaiting, setIsSlowWaiting] = useState<boolean>(false);
  const [isLoadComplete, setIsLoadComplete] = useState<boolean>(false);

  const textFillRef = useRef<HTMLSpanElement | null>(null);
  const inkNibRef = useRef<HTMLSpanElement | null>(null);
  const edgeFillRef = useRef<HTMLDivElement | null>(null);
  const pctRef = useRef<number>(0);
  const pctIntRef = useRef<number>(0);
  const waitStageRef = useRef<number>(0);
  const slowWaitRef = useRef<boolean>(false);
  const swappedRef = useRef<boolean>(false);
  const completedRef = useRef<boolean>(false);
  const timersRef = useRef<number[]>([]);
  const rafRef = useRef<number | null>(null);

  const effectiveReadyRef = useRef<boolean>(effectiveReady);
  const externalProgressRef = useRef<number | undefined>(progress);
  const onMidpointRef = useRef(onMidpointSwap);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    effectiveReadyRef.current = effectiveReady;
    externalProgressRef.current = progress;
  }, [effectiveReady, progress]);

  useEffect(() => {
    onMidpointRef.current = onMidpointSwap;
    onCompleteRef.current = onComplete;
  }, [onMidpointSwap, onComplete]);

  const syncProgressDom = useCallback((rawPct: number) => {
    const clamped = Math.max(0, Math.min(100, rawPct));
    const clip = `inset(0 ${(100 - clamped).toFixed(3)}% 0 0)`;
    if (textFillRef.current) {
      textFillRef.current.style.clipPath = clip;
      textFillRef.current.style.setProperty('-webkit-clip-path', clip);
    }
    if (inkNibRef.current) {
      inkNibRef.current.style.left = `${clamped.toFixed(3)}%`;
    }
    if (edgeFillRef.current) {
      edgeFillRef.current.style.transform = `scaleX(${clamped / 100})`;
    }
  }, []);

  useLayoutEffect(() => {
    syncProgressDom(pctRef.current);
  }, [runId, janudaFlipped, syncProgressDom]);

  const clearScheduled = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const triggerEarlyExit = useCallback(() => {
    if (phase === 'exit' || !effectiveReadyRef.current) return;
    clearScheduled();
    if (!swappedRef.current) {
      swappedRef.current = true;
      onMidpointRef.current?.();
    }
    const { exitMs } = getLaunchTiming(mode);
    setPhase('exit');
    if (mode === 'exam') {
      playCue('exam-lift');
    }
    timersRef.current.push(
      window.setTimeout(() => {
        if (!completedRef.current) {
          completedRef.current = true;
          onCompleteRef.current?.();
        }
      }, exitMs)
    );
  }, [mode, phase, clearScheduled]);

  useEffect(() => {
    clearScheduled();
    const isExam = mode === 'exam';
    const timing = getLaunchTiming(mode);
    const startTs = typeof performance !== 'undefined' ? performance.now() : Date.now();
    let lastTs = startTs;
    let sprintFrom = 0;
    let sprintStartTs: number | null = null;
    let sprintDurationMs = 300;
    let finishedLoad = false;

    swappedRef.current = false;
    completedRef.current = false;
    pctRef.current = 0;
    pctIntRef.current = 0;
    waitStageRef.current = 0;
    slowWaitRef.current = false;

    setPhase('enter');
    setJanudaFlipped(false);
    setPctInt(0);
    setWaitStage(0);
    setIsSlowWaiting(false);
    setIsLoadComplete(false);
    syncProgressDom(0);

    playCue(isExam ? 'januda-hop' : 'practice-enter', true);

    timersRef.current.push(
      window.setTimeout(() => {
        if (!swappedRef.current) {
          swappedRef.current = true;
          onMidpointRef.current?.();
        }
        setPhase('hold');
      }, timing.swapAt)
    );

    if (timing.flipAt !== null) {
      timersRef.current.push(
        window.setTimeout(() => {
          setJanudaFlipped(true);
          playCue('januda-flip', true);
        }, timing.flipAt),
        window.setTimeout(() => {
          playCue('januda-cheer', true);
        }, timing.flipAt + 640)
      );
    }

    const stepProgress = (now: number) => {
      const dt = Math.min(0.06, Math.max(0, (now - lastTs) / 1000));
      lastTs = now;
      const elapsed = now - startTs;
      const readyNow = effectiveReadyRef.current;
      const extPct = externalProgressRef.current;
      const hasExternal = typeof extPct === 'number' && Number.isFinite(extPct);

      let nextPct = pctRef.current;

      if (sprintStartTs === null && readyNow && elapsed >= timing.minSprintAt) {
        sprintStartTs = now;
        sprintFrom = pctRef.current;
        const remaining = Math.max(1, 100 - sprintFrom);
        sprintDurationMs = Math.max(240, Math.min(420, 185 + remaining * 4.2));
        if (slowWaitRef.current) {
          slowWaitRef.current = false;
          setIsSlowWaiting(false);
        }
      }

      if (sprintStartTs !== null) {
        const rawT = Math.min(1, (now - sprintStartTs) / sprintDurationMs);
        const eased = 1 - Math.pow(1 - rawT, 3);
        nextPct = sprintFrom + (100 - sprintFrom) * eased;
        if (rawT >= 1) {
          nextPct = 100;
          finishedLoad = true;
        }
      } else if (hasExternal) {
        const ceiling = readyNow ? 96 : 99;
        const target = Math.max(nextPct, Math.min(ceiling, extPct));
        nextPct += (target - nextPct) * (1 - Math.exp(-7.5 * dt));
      } else if (isExam && timing.flipAt !== null && elapsed < timing.flipAt) {
        nextPct = Math.min(8, nextPct + 7 * dt);
      } else {
        if (nextPct < 66) {
          nextPct = Math.min(66, nextPct + 42 * dt);
        } else if (nextPct < 80) {
          nextPct = Math.min(80, nextPct + 16 * dt);
        } else if (nextPct < 88) {
          nextPct = Math.min(88, nextPct + 4.2 * dt);
        } else {
          nextPct = Math.min(93.4, nextPct + (93.4 - nextPct) * 0.24 * dt);
        }
      }

      pctRef.current = nextPct;
      syncProgressDom(nextPct);

      const displayInt = finishedLoad ? 100 : Math.min(hasExternal ? 99 : 93, Math.floor(nextPct));
      if (displayInt !== pctIntRef.current) {
        pctIntRef.current = displayInt;
        setPctInt(displayInt);
      }

      const slowNow = sprintStartTs === null && !readyNow && nextPct >= 76;
      if (slowNow !== slowWaitRef.current) {
        slowWaitRef.current = slowNow;
        setIsSlowWaiting(slowNow);
      }

      const visibleLoadSec = Math.max(0, (elapsed - (timing.flipAt ?? 360)) / 1000);
      const nextStage =
        readyNow || sprintStartTs !== null
          ? waitStageRef.current
          : visibleLoadSec >= 9
            ? 3
            : visibleLoadSec >= 5.2
              ? 2
              : visibleLoadSec >= 2.2
                ? 1
                : 0;
      if (nextStage !== waitStageRef.current) {
        waitStageRef.current = nextStage;
        setWaitStage(nextStage);
      }

      if (finishedLoad) {
        rafRef.current = null;
        setIsLoadComplete(true);
        playCue('load-complete', true);
        timersRef.current.push(
          window.setTimeout(() => {
            setPhase('exit');
            if (isExam) {
              playCue('exam-lift', true);
            }
          }, timing.readyHoldMs),
          window.setTimeout(() => {
            if (!completedRef.current) {
              completedRef.current = true;
              onCompleteRef.current?.();
            }
          }, timing.readyHoldMs + timing.exitMs)
        );
        return;
      }

      rafRef.current = window.requestAnimationFrame(stepProgress);
    };

    rafRef.current = window.requestAnimationFrame(stepProgress);

    return clearScheduled;
  }, [mode, runId, clearScheduled, syncProgressDom]);

  const isExam = mode === 'exam';
  const isExiting = phase === 'exit';
  const isTriggered = janudaFlipped;
  const activeStatusLabel = getStagedStatusLabel(mode, waitStage, isLoadComplete, statusText);

  const metaParts = [moduleName];
  if (paperLabel) metaParts.push(paperLabel);
  if (typeof questionCount === 'number' && questionCount > 0) {
    metaParts.push(`${questionCount} ${questionCount === 1 ? 'question' : 'questions'}`);
  }
  const metaLine = metaParts.join(' · ');

  const renderBrandHeader = (delay: string, duration: string) => (
    <div
      style={{ animationDuration: duration, animationDelay: delay }}
      className={`mora-frame-in absolute top-7 sm:top-10 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2.5 transition-opacity duration-300 ${
        isExiting ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <img
        src="/assets/mora-design/v1/mora-crest.webp"
        alt="Mora"
        className="h-[24px] w-auto object-contain select-none"
        draggable={false}
      />
      {moduleCode ? (
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[rgba(20,4,4,0.56)]">
          &middot; {moduleCode}
        </span>
      ) : null}
    </div>
  );

  const renderSkipButton = (delay = '300ms') =>
    allowSkip && effectiveReady ? (
      <button
        type="button"
        onClick={triggerEarlyExit}
        style={{ animationDuration: '400ms', animationDelay: delay }}
        className={`mora-frame-in absolute bottom-6 right-6 sm:bottom-10 sm:right-10 z-40 px-4 py-1.5 rounded-[54px] bg-white/90 hover:bg-white border border-[rgba(20,4,4,0.16)] hover:border-[#140404] text-[12px] font-medium text-[rgba(20,4,4,0.68)] hover:text-[#140404] transition-all cursor-pointer ${
          isExiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        Skip
      </button>
    ) : null;

  const renderSceneWordmark = (
    firstWord: string,
    secondWord: string,
    accent: string,
    opts: {
      className?: string;
      sizeClass: string;
      firstDelayMs: number;
      secondDelayMs: number;
      durationMs: number;
      nibDelayMs: number;
      accentSplitPct: number;
    }
  ) => {
    const initialClamped = Math.max(0, Math.min(100, pctRef.current));
    const initialClip = `inset(0 ${(100 - initialClamped).toFixed(3)}% 0 0)`;
    const showNib = !isLoadComplete && pctInt >= 2;
    const nibColor = pctInt < opts.accentSplitPct ? '#140404' : accent;

    const renderWordPair = (firstColor: string, secondColor: string, ghost = false) => (
      <span
        className={`inline-flex items-baseline gap-x-2.5 sm:gap-x-4 whitespace-nowrap pr-[0.03em] ${
          ghost && isSlowWaiting ? 'mora-ghost-breathe' : ''
        }`}
      >
        <span className="overflow-hidden inline-block pb-1">
          <span
            style={{
              color: firstColor,
              opacity: ghost ? 0.13 : 1,
              animationDelay: `${opts.firstDelayMs}ms`,
              animationDuration: `${opts.durationMs}ms`
            }}
            className={`mora-mask-rise inline-block font-bold tracking-[-0.048em] leading-[0.98] ${opts.sizeClass}`}
          >
            {firstWord}
          </span>
        </span>
        <span className="overflow-hidden inline-block pb-1">
          <span
            style={{
              color: secondColor,
              opacity: ghost ? 0.19 : 1,
              animationDelay: `${opts.secondDelayMs}ms`,
              animationDuration: `${opts.durationMs}ms`
            }}
            className={`mora-mask-rise inline-block font-bold tracking-[-0.048em] leading-[0.98] ${opts.sizeClass}`}
          >
            {secondWord}
          </span>
        </span>
      </span>
    );

    return (
      <h2
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pctInt}
        aria-valuetext={`${activeStatusLabel} (${pctInt}%)`}
        className={`relative inline-block select-none ${opts.className ?? ''} ${
          isLoadComplete ? 'mora-wordmark-lock' : ''
        }`}
      >
        {renderWordPair('#140404', accent, true)}

        <span
          ref={textFillRef}
          aria-hidden="true"
          style={{
            clipPath: initialClip,
            WebkitClipPath: initialClip
          }}
          className="pointer-events-none absolute inset-0"
        >
          {renderWordPair('#140404', accent, false)}
        </span>

        <span
          aria-hidden="true"
          style={{ animationDelay: `${opts.nibDelayMs}ms`, animationDuration: '280ms' }}
          className="mora-frame-in pointer-events-none absolute inset-0"
        >
          <span
            ref={inkNibRef}
            style={{ left: `${initialClamped.toFixed(3)}%` }}
            className={`absolute top-[9%] bottom-[19%] -ml-px w-[2px] rounded-full transition-[opacity,scale] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              showNib ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-75'
            }`}
          >
            <span
              style={{ backgroundColor: nibColor }}
              className={`block w-full h-full rounded-full transition-colors duration-200 ${
                isSlowWaiting ? 'mora-nib-pulse' : 'opacity-55'
              }`}
            />
          </span>
        </span>
      </h2>
    );
  };

  const renderStatusCaption = (delayMs: number) => (
    <div
      style={{ animationDelay: `${delayMs}ms`, animationDuration: '460ms' }}
      className="mora-tr-meta mt-5 inline-flex items-center justify-center gap-2 text-[12px] sm:text-[12.5px] font-medium"
    >
      <span
        key={activeStatusLabel}
        className={`mora-frame-in ${
          isLoadComplete ? 'font-semibold text-[#140404]' : 'text-[rgba(20,4,4,0.52)]'
        }`}
        style={{ animationDuration: '240ms' }}
      >
        {activeStatusLabel}
      </span>
      <span aria-hidden="true" className="text-[rgba(20,4,4,0.24)]">
        &middot;
      </span>
      <span
        className={`font-mono text-[11.5px] sm:text-[12px] font-semibold tabular-nums transition-colors duration-200 ${
          isLoadComplete ? 'text-[#140404]' : 'text-[rgba(20,4,4,0.66)]'
        }`}
      >
        {pctInt}%
      </span>
    </div>
  );

  const renderBottomEdgeSeal = (color: string) => {
    const initialScale = Math.max(0, Math.min(1, pctRef.current / 100));
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[3px] bg-[rgba(20,4,4,0.08)]"
      >
        <div
          ref={edgeFillRef}
          style={{
            backgroundColor: color,
            transform: `scaleX(${initialScale})`,
            transformOrigin: 'left center'
          }}
          className="h-full w-full will-change-transform"
        />
      </div>
    );
  };

  return (
    <div
      key={runId}
      role="status"
      aria-live="polite"
      aria-label={`Launching ${isExam ? 'Exam' : 'Practice'} Mode for ${moduleName}${paperLabel ? ` ${paperLabel}` : ''}`}
      className="fixed inset-0 z-[9999] pointer-events-auto select-none overflow-hidden"
    >
      {isExam ? (
        <div
          style={{
            boxShadow: '0 -12px 36px rgba(20, 4, 4, 0.06), 0 18px 46px rgba(20, 4, 4, 0.1)'
          }}
          className={`relative w-full h-full bg-[#FFFFFF] overflow-hidden will-change-transform ${
            isExiting ? 'mora-januda-exit' : 'mora-januda-enter'
          }`}
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
            {isTriggered ? (
              <>
                <div
                  style={{
                    left: 'calc(50% + 62px)',
                    top: '50%',
                    width: '230vmax',
                    height: '230vmax',
                    backgroundColor: accentColor
                  }}
                  className="mora-j-wave-accent absolute rounded-full will-change-transform"
                />
                <div
                  style={{
                    left: 'calc(50% + 62px)',
                    top: '50%',
                    width: '230vmax',
                    height: '230vmax',
                    border: '1.5px solid rgba(255, 255, 255, 0.5)'
                  }}
                  className="mora-j-wave-ring absolute rounded-full will-change-transform"
                />
                <div
                  style={{
                    left: 'calc(50% + 62px)',
                    top: '50%',
                    width: '230vmax',
                    height: '230vmax',
                    backgroundColor: surfaceColor
                  }}
                  className="mora-j-wave-surface absolute rounded-full will-change-transform"
                />
              </>
            ) : null}
          </div>

          {renderBrandHeader('260ms', '420ms')}

          <div
            className={`relative z-20 w-full h-full transition-all duration-300 ease-out ${
              isExiting ? 'opacity-0 -translate-y-4' : 'opacity-100 translate-y-0'
            }`}
          >
            <div
              style={{ left: 'calc(50% + 31px)', top: '50%' }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
            >
              <div className={isTriggered ? 'mora-toggle-dismiss' : 'mora-toggle-arrive'}>
                <div
                  style={{
                    boxSizing: 'border-box',
                    backgroundColor: isTriggered ? accentColor : '#F1F2F5',
                    borderColor: isTriggered ? 'rgba(255, 255, 255, 0.9)' : 'rgba(20, 4, 4, 0.14)',
                    boxShadow: isTriggered
                      ? '0 10px 26px rgba(20, 4, 4, 0.16)'
                      : 'inset 0 1px 2px rgba(20, 4, 4, 0.06)'
                  }}
                  className="w-[116px] h-[54px] rounded-full border-[1.5px] p-[5.5px] flex items-center transition-all duration-300"
                >
                  <span
                    style={{
                      transform: isTriggered ? 'translate3d(62px, 0, 0)' : 'translate3d(0, 0, 0)',
                      transitionDuration: '260ms',
                      transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)'
                    }}
                    className="w-[40px] h-[40px] rounded-full bg-white shadow-[0_3px_10px_rgba(20,4,4,0.16)] flex items-center justify-center transition-transform"
                  >
                    <span
                      style={{ backgroundColor: isTriggered ? accentColor : 'rgba(20, 4, 4, 0.24)' }}
                      className="w-2.5 h-2.5 rounded-full transition-colors duration-300"
                    />
                  </span>
                </div>
              </div>
            </div>

            <p
              className={`absolute left-1/2 top-[calc(50%+60px)] -translate-x-1/2 z-20 text-[12.5px] font-medium text-[rgba(20,4,4,0.44)] tabular-nums whitespace-nowrap transition-opacity duration-200 ${
                isTriggered ? 'opacity-0' : 'mora-frame-in'
              }`}
              style={!isTriggered ? { animationDelay: '380ms', animationDuration: '420ms' } : undefined}
            >
              Starting exam mode&hellip;
            </p>

            <div
              style={{
                transform: isTriggered
                  ? 'translate3d(0px, -110px, 0) scale(1.06)'
                  : 'translate3d(-65px, 0px, 0) scale(1)',
                transition: 'transform 680ms cubic-bezier(0.16, 1, 0.3, 1) 120ms'
              }}
              className="absolute left-1/2 top-1/2 -ml-[46px] -mt-[43px] w-[92px] h-[85px] z-30 will-change-transform"
            >
              <div className={isTriggered ? 'mora-j-celebrate' : 'mora-j-choreo'}>
                <div className={isTriggered ? 'mora-j-active-idle' : ''}>
                  <LaunchJanudaMascot
                    className="w-[92px] h-[85px] drop-shadow-[0_10px_18px_rgba(20,4,4,0.12)]"
                    triggered={isTriggered}
                  />
                </div>
                <span
                  aria-hidden="true"
                  className={`block mx-auto -mt-1.5 w-11 h-2 rounded-full bg-[#140404]/12 transition-opacity duration-300 ${
                    isTriggered ? 'mora-j-shadow-bounce opacity-40' : 'opacity-80'
                  }`}
                />
              </div>
            </div>

            {isTriggered ? (
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 pointer-events-none">
                <div className="translate-y-[36px] flex flex-col items-center text-center">
                  {renderSceneWordmark('EXAM', 'MODE', accentColor, {
                    sizeClass: 'text-[38px] sm:text-[64px] md:text-[78px]',
                    firstDelayMs: 340,
                    secondDelayMs: 440,
                    durationMs: 640,
                    nibDelayMs: 680,
                    accentSplitPct: 46
                  })}

                  <p
                    style={{ animationDelay: '520ms', animationDuration: '460ms' }}
                    className="mora-tr-meta mt-3.5 text-[13px] sm:text-[14.5px] font-medium tracking-[-0.01em] text-[rgba(20,4,4,0.62)] tabular-nums"
                  >
                    {metaLine}
                  </p>

                  {renderStatusCaption(560)}
                </div>
              </div>
            ) : null}
          </div>

          {renderBottomEdgeSeal(accentColor)}
          {renderSkipButton('360ms')}
        </div>
      ) : (
        <div
          style={{
            animationDuration: isExiting ? '520ms' : '460ms',
            boxShadow: '0 -12px 36px rgba(20, 4, 4, 0.06), 0 18px 46px rgba(20, 4, 4, 0.1)'
          }}
          className={`relative w-full h-full bg-[#FFFFFF] border-t-[3px] border-t-[#1EA846] overflow-hidden flex items-center justify-center px-6 text-[#140404] will-change-transform ${
            isExiting ? 'mora-januda-exit' : 'mora-januda-enter'
          }`}
        >
          {renderBrandHeader('200ms', '360ms')}

          <div
            className={`relative z-10 w-full max-w-[600px] flex flex-col items-center text-center transition-all duration-300 ease-out ${
              isExiting ? 'opacity-0 -translate-y-4' : 'opacity-100 translate-y-0'
            }`}
          >
            <div className="overflow-hidden py-0.5">
              <span
                style={{ animationDuration: '440ms', animationDelay: '220ms' }}
                className="mora-mask-rise inline-flex items-center gap-2 px-3.5 py-1 rounded-[54px] bg-[#F2FBF5] border border-[#CBEED6] text-[#007A4D] text-[11px] font-semibold uppercase tracking-[0.16em]"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#1EA846]" />
                <span>Instant feedback</span>
              </span>
            </div>

            {renderSceneWordmark('PRACTICE', 'MODE', '#1EA846', {
              className: 'mt-5',
              sizeClass: 'text-[31px] sm:text-[58px] md:text-[74px]',
              firstDelayMs: 270,
              secondDelayMs: 350,
              durationMs: 540,
              nibDelayMs: 480,
              accentSplitPct: 60
            })}

            <p
              style={{ animationDuration: '400ms', animationDelay: '400ms' }}
              className="mora-tr-meta mt-4 text-[13.5px] sm:text-[14.5px] font-medium tracking-[-0.01em] tabular-nums text-[rgba(20,4,4,0.68)]"
            >
              {metaLine}
            </p>

            {renderStatusCaption(420)}
          </div>

          {renderBottomEdgeSeal('#1EA846')}
          {renderSkipButton('240ms')}
        </div>
      )}
    </div>
  );
};
