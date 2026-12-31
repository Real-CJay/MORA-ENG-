import React, { useEffect, useState } from 'react';
import {
  Compass,
  Lightbulb,
  Droplet,
  Sigma,
  Code2,
  Zap
} from 'lucide-react';

export const PortalRootContext = React.createContext<HTMLElement | null>(null);

export function scrollContainerToTop(
  portalRoot: HTMLElement | null,
  behavior: ScrollBehavior = 'auto'
): void {
  if (!portalRoot) return;
  try {
    if (typeof portalRoot.scrollTo === 'function') {
      portalRoot.scrollTo({ top: 0, behavior });
    } else {
      portalRoot.scrollTop = 0;
    }
  } catch {
    portalRoot.scrollTop = 0;
  }
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Exact cubic-bezier(0.22, 1, 0.36, 1) evaluator matching Mora's canonical --mora-ease-out token.
 * Replaces easeOutQuint (which covered 97% of travel in the first 50% of duration).
 */
export function easeOutMora(t: number): number {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  const cx = 3 * 0.22;
  const bx = 3 * (0.36 - 0.22) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * 1;
  const by = 3 * (1 - 1) - cy;
  const ay = 1 - cy - by;
  let u = t;
  for (let i = 0; i < 6; i += 1) {
    const x = ((ax * u + bx) * u + cx) * u - t;
    if (Math.abs(x) < 1e-4) break;
    const dx = (3 * ax * u + 2 * bx) * u + cx;
    if (Math.abs(dx) < 1e-5) break;
    u -= x / dx;
  }
  u = Math.max(0, Math.min(1, u));
  return ((ay * u + by) * u + cy) * u;
}

export interface IntegerSpotlightRect {
  top: number;
  left: number;
  width: number;
  height: number;
  radius: number;
}

/**
 * Builds an integer-snapped SVG evenodd path for a darkened scrim with a rounded cutout hole.
 * Avoids full-viewport SVG <mask> alpha-buffer rasterization on every animation frame.
 */
export function roundedRectCutoutPath(
  vw: number,
  vh: number,
  clipTop: number,
  rect: IntegerSpotlightRect
): string {
  const W = Math.max(0, Math.round(vw));
  const H = Math.max(0, Math.round(vh));
  const topBound = Math.max(0, Math.round(clipTop));
  const outer = `M0 ${topBound}H${W}V${H}H0Z`;

  const x0 = Math.max(0, Math.round(rect.left));
  const y0 = Math.max(topBound, Math.round(rect.top));
  const x1 = Math.min(W, Math.round(rect.left + rect.width));
  const y1 = Math.min(H, Math.round(rect.top + rect.height));
  const w = x1 - x0;
  const h = y1 - y0;
  if (w <= 0 || h <= 0) return outer;

  const r = Math.max(0, Math.min(Math.round(rect.radius), Math.floor(w / 2), Math.floor(h / 2)));
  if (r === 0) {
    return `${outer} M${x0} ${y0}H${x1}V${y1}H${x0}Z`;
  }
  return (
    `${outer} ` +
    `M${x0 + r} ${y0}` +
    `H${x1 - r}` +
    `A${r} ${r} 0 0 1 ${x1} ${y0 + r}` +
    `V${y1 - r}` +
    `A${r} ${r} 0 0 1 ${x1 - r} ${y1}` +
    `H${x0 + r}` +
    `A${r} ${r} 0 0 1 ${x0} ${y1 - r}` +
    `V${y0 + r}` +
    `A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`
  );
}

export interface MoraModule {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  accent: string;
  softBg: string;
  topicCount: number;
  paperCount: number;
  topics: { id: string; name: string; questions: number }[];
}

export interface DemoQuestionOption {
  id: string;
  label: string;
}

export interface DemoHintStep {
  id: string;
  title: string;
  body: string;
}

export interface DemoQuestion {
  id: string;
  topic: string;
  year: string;
  prompt: string;
  options: DemoQuestionOption[];
  correctId: string;
  walkthrough: string;
  wrongChoiceReply: string;
  whyCorrectReply: string;
  simplerReply: string;
  hints: DemoHintStep[];
}

export interface TutorMessage {
  id: string;
  sender: 'user' | 'tutor';
  text: string;
}

export type MoraSoundEffect =
  | 'tap'
  | 'step'
  | 'toggle'
  | 'add'
  | 'remove'
  | 'drop-land'
  | 'wave'
  | 'hint'
  | 'tutor-open'
  | 'tutor-close'
  | 'correct'
  | 'wrong'
  | 'nudge'
  | 'send'
  | 'receive'
  | 'flag'
  | 'complete';

let sharedAudioCtx: AudioContext | null = null;
let moraSoundMuted = false;
let audioUnlockBound = false;

const getAudioContext = (): AudioContext | null => {
  if (typeof window === 'undefined') return null;
  try {
    if (!sharedAudioCtx) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return null;
      sharedAudioCtx = new Ctx();
    }
    return sharedAudioCtx;
  } catch {
    return null;
  }
};

export const unlockMoraAudio = (): void => {
  const ctx = getAudioContext();
  if (!ctx || ctx.state !== 'suspended') return;
  try {
    void ctx.resume();
  } catch {
    // Ignore autoplay restriction errors cleanly
  }
};

export const initMoraAudioUnlock = (): void => {
  if (typeof window === 'undefined' || audioUnlockBound) return;
  audioUnlockBound = true;
  const onFirstGesture = () => {
    unlockMoraAudio();
    window.removeEventListener('pointerdown', onFirstGesture, true);
    window.removeEventListener('keydown', onFirstGesture, true);
  };
  window.addEventListener('pointerdown', onFirstGesture, { capture: true, passive: true });
  window.addEventListener('keydown', onFirstGesture, { capture: true, passive: true });
};

export const setMoraSoundMuted = (muted: boolean): void => {
  moraSoundMuted = muted;
};

const scheduleTone = (
  ctx: AudioContext,
  {
    type = 'sine',
    from,
    to = from,
    start = 0,
    duration = 0.09,
    gain = 0.05
  }: {
    type?: OscillatorType;
    from: number;
    to?: number;
    start?: number;
    duration?: number;
    gain?: number;
  }
): void => {
  const now = ctx.currentTime + start;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(from, now);
  if (to !== from) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), now + duration);
  }
  amp.gain.setValueAtTime(0.0001, now);
  amp.gain.linearRampToValueAtTime(gain, now + Math.min(0.014, duration * 0.28));
  amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(amp);
  amp.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
};

export const playMoraSound = (
  effect: MoraSoundEffect,
  options?: { fromTimer?: boolean }
): void => {
  if (moraSoundMuted) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      if (options?.fromTimer) return;
      void ctx.resume();
    }

    switch (effect) {
      case 'tap':
        scheduleTone(ctx, { from: 540, to: 640, duration: 0.048, gain: 0.04 });
        break;
      case 'toggle':
        scheduleTone(ctx, { from: 460, to: 690, duration: 0.065, gain: 0.046 });
        break;
      case 'step':
        scheduleTone(ctx, { from: 440, duration: 0.085, gain: 0.042 });
        scheduleTone(ctx, { from: 587.33, start: 0.055, duration: 0.12, gain: 0.048 });
        break;
      case 'add':
        scheduleTone(ctx, { type: 'triangle', from: 523.25, duration: 0.09, gain: 0.05 });
        scheduleTone(ctx, { from: 783.99, start: 0.065, duration: 0.15, gain: 0.06 });
        break;
      case 'remove':
        scheduleTone(ctx, { from: 493.88, duration: 0.08, gain: 0.042 });
        scheduleTone(ctx, { from: 369.99, start: 0.06, duration: 0.12, gain: 0.04 });
        break;
      case 'drop-land':
        scheduleTone(ctx, { from: 155, to: 52, duration: 0.15, gain: 0.105 });
        scheduleTone(ctx, { type: 'triangle', from: 260, to: 110, duration: 0.07, gain: 0.04 });
        scheduleTone(ctx, { from: 128, to: 66, start: 0.315, duration: 0.095, gain: 0.055 });
        break;
      case 'wave':
        scheduleTone(ctx, { from: 587.33, duration: 0.085, gain: 0.038 });
        scheduleTone(ctx, { from: 783.99, start: 0.07, duration: 0.09, gain: 0.042 });
        scheduleTone(ctx, { from: 987.77, start: 0.14, duration: 0.15, gain: 0.04 });
        break;
      case 'hint':
        scheduleTone(ctx, { from: 659.25, duration: 0.16, gain: 0.045 });
        scheduleTone(ctx, { from: 830.61, start: 0.07, duration: 0.19, gain: 0.045 });
        scheduleTone(ctx, { from: 1108.73, start: 0.14, duration: 0.28, gain: 0.042 });
        break;
      case 'tutor-open':
        scheduleTone(ctx, { from: 392, duration: 0.1, gain: 0.036 });
        scheduleTone(ctx, { from: 523.25, start: 0.055, duration: 0.12, gain: 0.042 });
        scheduleTone(ctx, { from: 659.25, start: 0.11, duration: 0.16, gain: 0.038 });
        break;
      case 'tutor-close':
        scheduleTone(ctx, { from: 523.25, to: 349.23, duration: 0.11, gain: 0.036 });
        break;
      case 'correct':
        scheduleTone(ctx, { from: 523.25, duration: 0.11, gain: 0.055 });
        scheduleTone(ctx, { from: 659.25, start: 0.065, duration: 0.12, gain: 0.058 });
        scheduleTone(ctx, { from: 783.99, start: 0.13, duration: 0.14, gain: 0.058 });
        scheduleTone(ctx, { from: 1046.5, start: 0.195, duration: 0.24, gain: 0.052 });
        break;
      case 'wrong':
        scheduleTone(ctx, { type: 'triangle', from: 311.13, to: 285, duration: 0.12, gain: 0.052 });
        scheduleTone(ctx, {
          type: 'triangle',
          from: 261.63,
          to: 233.08,
          start: 0.11,
          duration: 0.17,
          gain: 0.05
        });
        break;
      case 'nudge':
        scheduleTone(ctx, { from: 210, to: 132, duration: 0.068, gain: 0.046 });
        break;
      case 'send':
        scheduleTone(ctx, { from: 480, to: 700, duration: 0.058, gain: 0.038 });
        break;
      case 'receive':
        scheduleTone(ctx, { from: 587.33, duration: 0.075, gain: 0.038 });
        scheduleTone(ctx, { from: 739.99, start: 0.055, duration: 0.11, gain: 0.042 });
        break;
      case 'flag':
        scheduleTone(ctx, { from: 880, to: 1174.66, duration: 0.065, gain: 0.035 });
        break;
      case 'complete':
        scheduleTone(ctx, { from: 523.25, duration: 0.14, gain: 0.05 });
        scheduleTone(ctx, { from: 659.25, start: 0.075, duration: 0.15, gain: 0.052 });
        scheduleTone(ctx, { from: 783.99, start: 0.15, duration: 0.17, gain: 0.054 });
        scheduleTone(ctx, { from: 987.77, start: 0.225, duration: 0.2, gain: 0.048 });
        scheduleTone(ctx, { from: 1046.5, start: 0.3, duration: 0.34, gain: 0.056 });
        break;
    }
  } catch {
    // Gracefully skip audio if synthesis fails
  }
};

export const MoraShieldLogo: React.FC<{ className?: string }> = ({ className = 'h-7 w-auto' }) => (
  <img
    src="/assets/mora-design/v1/mora-crest.webp"
    alt="MORA"
    width={640}
    height={165}
    className={`${className} flex-shrink-0 object-contain`}
  />
);

export const ModuleIcon: React.FC<{
  id: string;
  className?: string;
  style?: React.CSSProperties;
}> = ({ id, className = 'w-5 h-5', style }) => {
  switch (id) {
    case 'mat-sci':
      return <Compass className={className} style={style} />;
    case 'mechanics':
      return <Lightbulb className={className} style={style} />;
    case 'fluid':
      return <Droplet className={className} style={style} />;
    case 'math':
      return <Sigma className={className} style={style} />;
    case 'electrical':
      return <Zap className={className} style={style} />;
    case 'cs':
    default:
      return <Code2 className={className} style={style} />;
  }
};

export const JanudaMascot: React.FC<{
  className?: string;
  showSparkles?: boolean;
  showShadow?: boolean;
  waving?: boolean;
  happy?: boolean;
}> = ({
  className = 'w-[76px] h-[76px]',
  showSparkles = true,
  showShadow = true,
  waving = false,
  happy = false
}) => (
  <svg
    viewBox="0 0 104 96"
    className={`${className} flex-shrink-0 select-none overflow-visible`}
    fill="none"
    aria-hidden="true"
  >
    {showShadow ? (
      <ellipse cx="50" cy="88" rx="22" ry="4.5" fill="#7C3AED" fillOpacity="0.16" />
    ) : null}

    {showSparkles ? (
      <g stroke="#F59E0B" strokeWidth="3.2" strokeLinecap="round">
        <path d="M16 32L10 26" />
        <path d="M22 25L20 18" />
        <path d="M14 40L8 39" />
      </g>
    ) : null}

    {waving ? (
      <g
        className="mora-wave-arm"
        style={{ transformOrigin: '73px 56px', transformBox: 'view-box' }}
      >
        <path
          d="M73 56C81 54 87 47 90 38"
          stroke="#7C3AED"
          strokeWidth="8.5"
          strokeLinecap="round"
        />
        <circle cx="91" cy="36" r="5.5" fill="#A78BFA" stroke="#6D28D9" strokeWidth="1.6" />
        <g stroke="#F59E0B" strokeWidth="2.2" strokeLinecap="round" className="mora-wave-lines">
          <path d="M98 31L102 28" />
          <path d="M99 38L103 39" />
        </g>
      </g>
    ) : null}

    <rect x="33" y="75" width="11" height="10" rx="5" fill="#6D28D9" />
    <rect x="52" y="75" width="11" height="10" rx="5" fill="#5B21B6" />

    <path
      d="M24 44C24 37.4 29.4 32 36 32H61C67.6 32 73 37.4 73 44V67C73 73.6 67.6 79 61 79H36C29.4 79 24 73.6 24 67V44Z"
      fill="#7C3AED"
    />
    <path
      d="M59 32H62C68.6 32 74 37.4 74 44V67C74 73.6 68.6 79 62 79H59C62.5 76.5 64 72 64 67V44C64 39 62.5 34.5 59 32Z"
      fill="#5B21B6"
    />
    <rect x="28" y="34" width="32" height="5" rx="2.5" fill="#A78BFA" fillOpacity="0.45" />

    <path
      d="M66.8 50V61M69.6 48.5V62.5M72 50V61"
      stroke="#C4B5FD"
      strokeOpacity="0.45"
      strokeWidth="1.2"
      strokeLinecap="round"
    />

    <rect x="28.5" y="42.5" width="32" height="27.5" rx="8.5" fill="#171226" />

    {happy ? (
      <g stroke="#FFFFFF" strokeWidth="3.1" strokeLinecap="round" fill="none">
        <path d="M34.5 57.5C35.8 53.2 40.2 53.2 41.5 57.5" />
        <path d="M47 57.5C48.3 53.2 52.7 53.2 54 57.5" />
      </g>
    ) : (
      <>
        <rect x="36.5" y="51.5" width="5" height="10.5" rx="2.5" fill="#FFFFFF" />
        <rect x="47.5" y="51.5" width="5" height="10.5" rx="2.5" fill="#FFFFFF" />
      </>
    )}

    <path d="M36 27.5L51 32.5L63.5 26.5V33.5C58 37 44 37.5 36 33V27.5Z" fill="#6D28D9" />
    <path
      d="M29 22.5L49 14L70.5 21.5L50.5 30.5L29 22.5Z"
      fill="#9333EA"
      stroke="#A855F7"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <path
      d="M50 22L67 27V36.5"
      stroke="#FBBF24"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="67" cy="37.5" r="2.2" fill="#F59E0B" />
  </svg>
);

export const DEMO_KEYFRAMES_CSS = `
  @keyframes moraMascotDrop {
    0% {
      transform: translate3d(0, -180px, 0) scaleX(0.92) scaleY(1.1);
      opacity: 0;
      animation-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19);
    }
    16% {
      opacity: 1;
      animation-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19);
    }
    54% {
      transform: translate3d(0, 0px, 0) scaleX(0.94) scaleY(1.07);
      animation-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
    }
    66% {
      transform: translate3d(0, 6px, 0) scaleX(1.16) scaleY(0.84);
      animation-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
    }
    80% {
      transform: translate3d(0, -20px, 0) scaleX(0.96) scaleY(1.05);
      animation-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19);
    }
    91% {
      transform: translate3d(0, 2px, 0) scaleX(1.04) scaleY(0.96);
      animation-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
    }
    100% {
      transform: none;
      opacity: 1;
    }
  }
  @keyframes moraDropShadow {
    0% { transform: scale(0.35); opacity: 0; }
    54% { transform: scale(0.95); opacity: 0.7; }
    66% { transform: scale(1.16); opacity: 1; }
    80% { transform: scale(0.82); opacity: 0.55; }
    100% { transform: none; opacity: 0.85; }
  }
  @keyframes moraPlatformBump {
    0%, 52% { transform: none; }
    64% { transform: translate3d(0, 3px, 0) scaleX(1.02); }
    78% { transform: translate3d(0, -1px, 0) scaleX(0.99); }
    100% { transform: none; }
  }
  @keyframes moraImpactRing {
    0%, 54% { transform: scale(0.72); opacity: 0; }
    62% { opacity: 0.78; }
    100% { transform: scale(1.32); opacity: 0; }
  }
  @keyframes moraWaveArm {
    0%, 100% { transform: rotate(0deg); }
    20% { transform: rotate(20deg); }
    40% { transform: rotate(-14deg); }
    60% { transform: rotate(18deg); }
    80% { transform: rotate(-8deg); }
  }
  @keyframes moraFloatGentle {
    0%, 100% { transform: translate3d(0, 0px, 0); }
    50% { transform: translate3d(0, -4px, 0); }
  }
  @keyframes moraBackdropIn {
    0% { opacity: 0; }
    100% { opacity: 1; }
  }
  @keyframes moraBackdropOut {
    0% { opacity: 1; }
    100% { opacity: 0; }
  }
  @keyframes moraModalArrive {
    0% { opacity: 0; transform: translate3d(0, 10px, 0); }
    100% { opacity: 1; transform: none; }
  }
  @keyframes moraModalExit {
    0% { opacity: 1; transform: none; }
    100% { opacity: 0; transform: translate3d(0, 8px, 0); }
  }
  @keyframes moraPopupIn {
    0% { opacity: 0; transform: translate3d(0, 6px, 0); }
    100% { opacity: 1; transform: none; }
  }
  @keyframes moraPopupOut {
    0% { opacity: 1; transform: none; }
    100% { opacity: 0; transform: translate3d(0, 5px, 0); }
  }
  @keyframes moraDockIn {
    0% { opacity: 0; transform: translate3d(0, 10px, 0); }
    100% { opacity: 1; transform: none; }
  }
  @keyframes moraDockOut {
    0% { opacity: 1; transform: none; }
    100% { opacity: 0; transform: translate3d(0, 8px, 0); }
  }
  @keyframes moraBtnReady {
    0% { opacity: 0.88; transform: scale(0.97); }
    100% { opacity: 1; transform: none; }
  }
  @keyframes moraToastDown {
    0% { opacity: 0; transform: translate3d(0, -8px, 0); }
    100% { opacity: 1; transform: none; }
  }
  @keyframes moraBadgePop {
    0% { opacity: 0; transform: translate3d(0, 3px, 0); }
    100% { opacity: 1; transform: none; }
  }
  @keyframes moraPageFade {
    0% { opacity: 0; }
    100% { opacity: 1; }
  }
  @keyframes moraSlideCard {
    0% { opacity: 0; transform: translate3d(0, 8px, 0); }
    100% { opacity: 1; transform: none; }
  }
  @keyframes moraPointerTap {
    0%, 100% { transform: translate3d(10px, 11px, 0) scale(1) rotate(4deg); }
    42% { transform: translate3d(0px, 0px, 0) scale(1) rotate(0deg); }
    54% { transform: translate3d(0px, 2px, 0) scale(0.88) rotate(-3deg); }
    68% { transform: translate3d(1px, 1px, 0) scale(1) rotate(0deg); }
  }
  @keyframes moraTapBurst {
    0%, 48% { transform: scale(0.4); opacity: 0; }
    56% { transform: scale(0.7); opacity: 0.85; }
    100% { transform: scale(1.65); opacity: 0; }
  }
  @keyframes moraRingPulse {
    0%, 100% { opacity: 0.96; }
    50% { opacity: 0.56; }
  }
  @keyframes moraNudgeShake {
    0%, 100% { transform: none; }
    25% { transform: translate3d(-4px, 0, 0); }
    75% { transform: translate3d(4px, 0, 0); }
  }
  @keyframes moraNudgeShakeB {
    0%, 100% { transform: none; }
    25% { transform: translate3d(-4px, 0, 0); }
    75% { transform: translate3d(4px, 0, 0); }
  }
  @keyframes moraTutorSlideIn {
    0% { opacity: 0; transform: translate3d(20px, 0, 0); }
    100% { opacity: 1; transform: none; }
  }
  @keyframes moraTutorSlideOut {
    0% { opacity: 1; transform: none; }
    100% { opacity: 0; transform: translate3d(18px, 0, 0); }
  }
  @keyframes moraHintArrive {
    0% { opacity: 0; transform: translate3d(0, 8px, 0); }
    100% { opacity: 1; transform: none; }
  }
  @keyframes moraStepUp {
    0% { opacity: 0; transform: translate3d(0, 6px, 0); }
    100% { opacity: 1; transform: none; }
  }
  @keyframes moraToastIn {
    0% { opacity: 0; transform: translate3d(0, 8px, 0); }
    100% { opacity: 1; transform: none; }
  }
  @keyframes moraXpPop {
    0% { opacity: 0; transform: translate3d(0, 8px, 0); }
    100% { opacity: 1; transform: none; }
  }
  @keyframes moraCursorEnter {
    0% { opacity: 0; transform: translate3d(6px, 6px, 0) scale(0.9); }
    100% { opacity: 1; transform: none; }
  }
  @keyframes moraPaceFill {
    0% { transform: scaleX(0); }
    100% { transform: scaleX(1); }
  }
  @keyframes gdBreath {
    0%, 100% { transform: translate3d(0, 0px, 0); }
    50% { transform: translate3d(0, -2.4px, 0); }
  }
  @keyframes gdBreathCenter {
    0%, 100% { transform: translate3d(0, 0px, 0); }
    50% { transform: translate3d(0, -3.2px, 0); }
  }
  .gd-svg-part { transform-box: fill-box; transform-origin: center bottom; }
  .gd-breath-a { animation: gdBreath 5.2s ease-in-out 0s infinite; }
  .gd-breath-center { animation: gdBreathCenter 5.2s ease-in-out 0.35s infinite; }
  .gd-breath-b { animation: gdBreath 5.2s ease-in-out 0.7s infinite; }
  .gd-left-hover, .gd-right-hover, .gd-center-hover {
    transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
  }
  @media (hover: hover) and (pointer: fine) {
    .group:hover .gd-left-hover { transform: translate(-6px, 1px) rotate(-8deg); }
    .group:hover .gd-right-hover { transform: translate(6px, 1px) rotate(8deg); }
    .group:hover .gd-center-hover { transform: translateY(-3px) scale(1.02); }
  }
  .sp-rainbow-bg {
    background: linear-gradient(115deg, #3B82F6 0%, #8B5CF6 38%, #EC4899 72%, #F59E0B 100%);
  }
  .sp-rainbow-text {
    background: linear-gradient(95deg, #3B82F6 0%, #8B5CF6 38%, #EC4899 72%, #E58C0A 100%);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }
  .mora-mascot-drop { animation: moraMascotDrop 0.86s linear backwards; }
  .mora-drop-shadow { animation: moraDropShadow 0.86s linear backwards; }
  .mora-platform-bump { animation: moraPlatformBump 0.86s linear backwards; }
  .mora-impact-ring { animation: moraImpactRing 0.92s cubic-bezier(0.22, 1, 0.36, 1) backwards; }
  .mora-wave-arm { animation: moraWaveArm 1.05s ease-in-out infinite; }
  .mora-float-gentle { animation: moraFloatGentle 2.8s ease-in-out infinite; }
  .mora-backdrop-in { animation: moraBackdropIn 200ms cubic-bezier(0.22, 1, 0.36, 1) backwards; }
  .mora-backdrop-out { animation: moraBackdropOut 180ms cubic-bezier(0.22, 1, 0.36, 1) forwards; }
  .mora-modal-arrive { animation: moraModalArrive 240ms cubic-bezier(0.22, 1, 0.36, 1) backwards; }
  .mora-modal-exit { animation: moraModalExit 180ms cubic-bezier(0.22, 1, 0.36, 1) forwards; }
  .mora-popup-in { animation: moraPopupIn 200ms cubic-bezier(0.22, 1, 0.36, 1) backwards; }
  .mora-popup-out { animation: moraPopupOut 160ms cubic-bezier(0.22, 1, 0.36, 1) forwards; }
  .mora-dock-in { animation: moraDockIn 220ms cubic-bezier(0.22, 1, 0.36, 1) backwards; }
  .mora-dock-out { animation: moraDockOut 160ms cubic-bezier(0.22, 1, 0.36, 1) forwards; }
  .mora-btn-ready { animation: moraBtnReady 220ms cubic-bezier(0.22, 1, 0.36, 1) backwards; }
  .mora-toast-top { animation: moraToastDown 200ms cubic-bezier(0.22, 1, 0.36, 1) backwards; }
  .mora-badge-pop { animation: moraBadgePop 180ms cubic-bezier(0.22, 1, 0.36, 1) backwards; }
  .mora-page-fade { animation: moraPageFade 180ms cubic-bezier(0.22, 1, 0.36, 1) backwards; }
  .mora-slide-card { animation: moraSlideCard 220ms cubic-bezier(0.22, 1, 0.36, 1) backwards; }
  .mora-cursor-enter { animation: moraCursorEnter 200ms cubic-bezier(0.22, 1, 0.36, 1) backwards; }
  .mora-pace-fill { transform-origin: left center; animation-name: moraPaceFill; animation-timing-function: linear; animation-fill-mode: forwards; }
  .mora-pointer-tap { animation: moraPointerTap 1.45s cubic-bezier(0.22, 1, 0.36, 1) infinite; }
  .mora-tap-burst { animation: moraTapBurst 1.45s cubic-bezier(0.22, 1, 0.36, 1) infinite; }
  .mora-ring-pulse { animation: moraRingPulse 1.8s ease-in-out infinite; }
  .mora-nudge-shake { animation: moraNudgeShake 260ms cubic-bezier(0.22, 1, 0.36, 1) backwards; }
  .mora-nudge-shake-a { animation: moraNudgeShake 260ms cubic-bezier(0.22, 1, 0.36, 1) backwards; }
  .mora-nudge-shake-b { animation: moraNudgeShakeB 260ms cubic-bezier(0.22, 1, 0.36, 1) backwards; }
  .mora-tutor-in { animation: moraTutorSlideIn 220ms cubic-bezier(0.22, 1, 0.36, 1) backwards; }
  .mora-tutor-out { animation: moraTutorSlideOut 170ms cubic-bezier(0.22, 1, 0.36, 1) forwards; }
  .mora-hint-arrive { animation: moraHintArrive 220ms cubic-bezier(0.22, 1, 0.36, 1) backwards; }
  .mora-step-up { animation: moraStepUp 200ms cubic-bezier(0.22, 1, 0.36, 1) backwards; }
  .mora-toast { animation: moraToastIn 200ms cubic-bezier(0.22, 1, 0.36, 1) backwards; }
  .mora-xp-pop { animation: moraXpPop 220ms cubic-bezier(0.22, 1, 0.36, 1) backwards; }
  .mora-thin-scroll { overscroll-behavior: contain; }
  .mora-thin-scroll::-webkit-scrollbar { width: 6px; height: 6px; }
  .mora-thin-scroll::-webkit-scrollbar-button { display: none; width: 0; height: 0; }
  .mora-thin-scroll::-webkit-scrollbar-track { background: transparent; }
  .mora-thin-scroll::-webkit-scrollbar-thumb {
    background-color: rgba(15, 23, 42, 0.16);
    border-radius: 9999px;
  }
  .mora-thin-scroll::-webkit-scrollbar-thumb:hover {
    background-color: rgba(15, 23, 42, 0.28);
  }
  @supports not selector(::-webkit-scrollbar) {
    .mora-thin-scroll {
      scrollbar-width: thin;
      scrollbar-color: rgba(15, 23, 42, 0.18) transparent;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .mora-mascot-drop,
    .mora-drop-shadow,
    .mora-platform-bump,
    .mora-impact-ring,
    .mora-wave-arm,
    .mora-float-gentle,
    .gd-breath-a,
    .gd-breath-center,
    .gd-breath-b,
    .mora-pointer-tap,
    .mora-tap-burst,
    .mora-ring-pulse,
    .mora-nudge-shake,
    .mora-nudge-shake-a,
    .mora-nudge-shake-b {
      animation: none !important;
      transform: none !important;
    }
    .mora-modal-arrive,
    .mora-popup-in,
    .mora-dock-in,
    .mora-slide-card,
    .mora-tutor-in,
    .mora-hint-arrive,
    .mora-step-up,
    .mora-toast,
    .mora-toast-top,
    .mora-xp-pop,
    .mora-badge-pop,
    .mora-cursor-enter {
      animation-name: moraPageFade !important;
      animation-duration: 140ms !important;
    }
    .mora-modal-exit,
    .mora-popup-out,
    .mora-dock-out,
    .mora-tutor-out {
      animation-name: moraBackdropOut !important;
      animation-duration: 120ms !important;
    }
    .mora-btn-ready {
      animation: none !important;
    }
    .gd-left-hover,
    .gd-right-hover,
    .gd-center-hover {
      transition: none !important;
      transform: none !important;
    }
  }
`;

export interface MoraOnboardingShellProps {
  title: string;
  dialogLabel: string;
  skipLabel?: string;
  onSkip: () => void;
  children: (instanceKey: number) => React.ReactNode;
}

export const MoraOnboardingShell: React.FC<MoraOnboardingShellProps> = ({
  dialogLabel,
  onSkip,
  children
}) => {
  const [instanceKey] = useState<number>(0);
  const [portalRoot, setPortalRoot] = useState<HTMLElement | null>(null);

  useEffect(() => {
    initMoraAudioUnlock();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSkip();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onSkip]);

  return (
    <PortalRootContext.Provider value={portalRoot}>
      <div
        ref={setPortalRoot}
        role="dialog"
        aria-modal="true"
        aria-label={dialogLabel}
        className="fixed inset-0 z-50 bg-[#FFFFFF] text-[#140404] antialiased selection:bg-[#EAFAEE] selection:text-[#008A5E] overflow-y-auto overscroll-contain"
        style={{
          fontFamily:
            '"Mora Inter", "Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
        }}
      >
        <style dangerouslySetInnerHTML={{ __html: DEMO_KEYFRAMES_CSS }} />

        <div key={instanceKey} className="mora-page-fade">
          {children(instanceKey)}
        </div>
      </div>
    </PortalRootContext.Provider>
  );
};
