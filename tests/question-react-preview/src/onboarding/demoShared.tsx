import React, { useEffect, useState } from 'react';
import {
  Compass,
  Lightbulb,
  Droplet,
  Sigma,
  Code2,
  Volume2,
  VolumeX,
  RotateCcw,
  X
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
      transform: translateY(-230px) scaleX(0.9) scaleY(1.14);
      opacity: 0;
      animation-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19);
    }
    14% {
      opacity: 1;
      animation-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19);
    }
    54% {
      transform: translateY(0px) scaleX(0.93) scaleY(1.09);
      animation-timing-function: ease-out;
    }
    65% {
      transform: translateY(7px) scaleX(1.22) scaleY(0.78);
      animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
    }
    78% {
      transform: translateY(-28px) scaleX(0.94) scaleY(1.07);
      animation-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19);
    }
    89% {
      transform: translateY(2px) scaleX(1.07) scaleY(0.93);
      animation-timing-function: ease-out;
    }
    100% {
      transform: translateY(0px) scaleX(1) scaleY(1);
      opacity: 1;
    }
  }
  @keyframes moraDropShadow {
    0% { transform: scale(0.25); opacity: 0; }
    54% { transform: scale(0.95); opacity: 0.7; }
    65% { transform: scale(1.22); opacity: 1; }
    78% { transform: scale(0.78); opacity: 0.55; }
    100% { transform: scale(1); opacity: 0.85; }
  }
  @keyframes moraPlatformBump {
    0%, 52% { transform: translateY(0); }
    64% { transform: translateY(4px) scaleX(1.03); }
    78% { transform: translateY(-1px) scaleX(0.99); }
    100% { transform: translateY(0) scaleX(1); }
  }
  @keyframes moraImpactRing {
    0%, 54% { transform: scale(0.65); opacity: 0; }
    60% { opacity: 0.85; }
    100% { transform: scale(1.38); opacity: 0; }
  }
  @keyframes moraWaveArm {
    0%, 100% { transform: rotate(0deg); }
    20% { transform: rotate(22deg); }
    40% { transform: rotate(-16deg); }
    60% { transform: rotate(20deg); }
    80% { transform: rotate(-10deg); }
  }
  @keyframes moraFloatGentle {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-5px); }
  }
  @keyframes moraSvgHalo {
    0%, 100% { stroke-width: 7px; stroke-opacity: 0.62; }
    50% { stroke-width: 14px; stroke-opacity: 0.16; }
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
    0% { opacity: 0; transform: translateY(20px) scale(0.94); }
    100% { opacity: 1; transform: translateY(0) scale(1); }
  }
  @keyframes moraModalExit {
    0% { opacity: 1; transform: translateY(0) scale(1); }
    100% { opacity: 0; transform: translateY(14px) scale(0.95); }
  }
  @keyframes moraPopupIn {
    0% { opacity: 0; transform: translateY(12px) scale(0.94); }
    100% { opacity: 1; transform: translateY(0) scale(1); }
  }
  @keyframes moraPopupOut {
    0% { opacity: 1; transform: translateY(0) scale(1); }
    100% { opacity: 0; transform: translateY(8px) scale(0.95); }
  }
  @keyframes moraDockIn {
    0% { opacity: 0; transform: translateY(22px) scale(0.96); }
    100% { opacity: 1; transform: translateY(0) scale(1); }
  }
  @keyframes moraDockOut {
    0% { opacity: 1; transform: translateY(0) scale(1); }
    100% { opacity: 0; transform: translateY(16px) scale(0.96); }
  }
  @keyframes moraBtnReady {
    0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(30, 168, 70, 0.38); }
    50% { transform: scale(1.04); box-shadow: 0 6px 20px rgba(30, 168, 70, 0.24), 0 0 0 6px rgba(30, 168, 70, 0); }
    100% { transform: scale(1); box-shadow: 0 6px 18px rgba(20, 4, 4, 0.16), 0 0 0 0 rgba(30, 168, 70, 0); }
  }
  @keyframes moraAddPulse {
    0%, 100% { box-shadow: 0 0 0 0 rgba(30, 168, 70, 0.42); }
    55% { box-shadow: 0 0 0 7px rgba(30, 168, 70, 0); }
  }
  @keyframes moraToastDown {
    0% { opacity: 0; transform: translate(-50%, -12px) scale(0.95); }
    100% { opacity: 1; transform: translate(-50%, 0) scale(1); }
  }
  @keyframes moraBadgePop {
    0% { opacity: 0; transform: scale(0.84); }
    65% { opacity: 1; transform: scale(1.04); }
    100% { opacity: 1; transform: scale(1); }
  }
  @keyframes moraPageFade {
    0% { opacity: 0; }
    100% { opacity: 1; }
  }
  @keyframes moraSlideCard {
    0% { opacity: 0; transform: translateY(12px) scale(0.985); }
    100% { opacity: 1; transform: translateY(0) scale(1); }
  }
  @keyframes moraPointerTap {
    0%, 100% { transform: translate3d(13px, 14px, 0) scale(1) rotate(5deg); }
    42% { transform: translate3d(0px, 0px, 0) scale(1) rotate(0deg); }
    54% { transform: translate3d(0px, 2px, 0) scale(0.86) rotate(-4deg); }
    68% { transform: translate3d(2px, 2px, 0) scale(1) rotate(0deg); }
  }
  @keyframes moraTapBurst {
    0%, 48% { transform: scale(0.25); opacity: 0; }
    56% { transform: scale(0.6); opacity: 0.9; }
    100% { transform: scale(1.75); opacity: 0; }
  }
  @keyframes moraRingPulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.52; }
  }
  @keyframes moraNudgeShake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-5px); }
    75% { transform: translateX(5px); }
  }
  @keyframes moraNudgeShakeB {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-5px); }
    75% { transform: translateX(5px); }
  }
  @keyframes moraCursorRipple {
    0% { transform: scale(0.3); opacity: 0.9; }
    100% { transform: scale(1.75); opacity: 0; }
  }
  @keyframes moraTutorSlideIn {
    0% { opacity: 0; transform: translateX(28px); }
    100% { opacity: 1; transform: translateX(0); }
  }
  @keyframes moraTutorSlideOut {
    0% { opacity: 1; transform: translateX(0); }
    100% { opacity: 0; transform: translateX(24px); }
  }
  @keyframes moraHintArrive {
    0% {
      opacity: 0;
      transform: translateY(12px) scale(0.975);
      box-shadow: 0 0 0 0 rgba(224, 168, 30, 0);
    }
    45% {
      opacity: 1;
      transform: translateY(0) scale(1);
      box-shadow: 0 8px 24px rgba(183, 137, 0, 0.16), 0 0 0 3px rgba(241, 216, 139, 0.55);
    }
    100% {
      opacity: 1;
      transform: translateY(0) scale(1);
      box-shadow: 0 6px 20px rgba(183, 137, 0, 0.09), 0 0 0 0 rgba(241, 216, 139, 0);
    }
  }
  @keyframes moraStepUp {
    0% { opacity: 0; transform: translateY(10px); }
    100% { opacity: 1; transform: translateY(0); }
  }
  @keyframes moraToastIn {
    0% { opacity: 0; transform: translate(-50%, 14px) scale(0.95); }
    100% { opacity: 1; transform: translate(-50%, 0) scale(1); }
  }
  @keyframes moraXpPop {
    0% { opacity: 0; transform: translate(-50%, 12px) scale(0.8); }
    55% { opacity: 1; transform: translate(-50%, -2px) scale(1.06); }
    100% { opacity: 1; transform: translate(-50%, 0) scale(1); }
  }
  @keyframes moraCursorEnter {
    0% { opacity: 0; transform: translate3d(8px, 8px, 0) scale(0.74); }
    100% { opacity: 1; transform: translate3d(0px, 0px, 0) scale(1); }
  }
  @keyframes moraPaceFill {
    0% { transform: scaleX(0); }
    100% { transform: scaleX(1); }
  }
  @keyframes moraDashFlow {
    0% { stroke-dashoffset: 28; }
    100% { stroke-dashoffset: 0; }
  }
  @keyframes moraPromptIn {
    0% { opacity: 0; transform: translateY(10px); }
    100% { opacity: 1; transform: translateY(0); }
  }
  .mora-mascot-drop { animation: moraMascotDrop 0.92s linear both; }
  .mora-drop-shadow { animation: moraDropShadow 0.92s linear both; }
  .mora-platform-bump { animation: moraPlatformBump 0.92s linear both; }
  .mora-impact-ring { animation: moraImpactRing 1.05s ease-out both; }
  .mora-wave-arm { animation: moraWaveArm 1.05s ease-in-out infinite; }
  .mora-float-gentle { animation: moraFloatGentle 2.8s ease-in-out infinite; }
  .mora-svg-halo { animation: moraSvgHalo 2s ease-in-out infinite; }
  .mora-backdrop-in { animation: moraBackdropIn 0.38s cubic-bezier(0.22, 1, 0.36, 1) both; }
  .mora-backdrop-out { animation: moraBackdropOut 0.27s cubic-bezier(0.4, 0, 1, 1) both; }
  .mora-modal-arrive { animation: moraModalArrive 0.48s cubic-bezier(0.16, 1, 0.3, 1) both; }
  .mora-modal-exit { animation: moraModalExit 0.27s cubic-bezier(0.4, 0, 1, 1) both; }
  .mora-popup-in { animation: moraPopupIn 0.42s cubic-bezier(0.16, 1, 0.3, 1) both; }
  .mora-popup-out { animation: moraPopupOut 0.24s cubic-bezier(0.4, 0, 1, 1) both; }
  .mora-dock-in { animation: moraDockIn 0.44s cubic-bezier(0.16, 1, 0.3, 1) both; }
  .mora-dock-out { animation: moraDockOut 0.24s cubic-bezier(0.4, 0, 1, 1) both; }
  .mora-btn-ready { animation: moraBtnReady 0.58s cubic-bezier(0.16, 1, 0.3, 1) both; }
  .mora-add-pulse { animation: moraAddPulse 1.6s ease-out infinite; }
  .mora-toast-top { animation: moraToastDown 0.3s cubic-bezier(0.16, 1, 0.3, 1) both; }
  .mora-badge-pop { animation: moraBadgePop 0.34s cubic-bezier(0.16, 1, 0.3, 1) both; }
  .mora-page-fade { animation: moraPageFade 0.36s cubic-bezier(0.22, 1, 0.36, 1) both; }
  .mora-slide-card { animation: moraSlideCard 0.4s cubic-bezier(0.16, 1, 0.3, 1) both; }
  .mora-cursor-enter { animation: moraCursorEnter 0.42s cubic-bezier(0.16, 1, 0.3, 1) both; }
  .mora-pace-fill { transform-origin: left center; animation-name: moraPaceFill; animation-timing-function: linear; animation-fill-mode: forwards; }
  .mora-pointer-tap { animation: moraPointerTap 1.4s cubic-bezier(0.22, 1, 0.36, 1) infinite; }
  .mora-tap-burst { animation: moraTapBurst 1.4s ease-out infinite; }
  .mora-ring-pulse { animation: moraRingPulse 1.6s ease-in-out infinite; }
  .mora-nudge-shake { animation: moraNudgeShake 0.34s ease-in-out both; }
  .mora-nudge-shake-a { animation: moraNudgeShake 0.34s ease-in-out both; }
  .mora-nudge-shake-b { animation: moraNudgeShakeB 0.34s ease-in-out both; }
  .mora-cursor-ripple { animation: moraCursorRipple 0.52s ease-out forwards; }
  .mora-tutor-in { animation: moraTutorSlideIn 0.36s cubic-bezier(0.16, 1, 0.3, 1) both; }
  .mora-tutor-out { animation: moraTutorSlideOut 0.25s cubic-bezier(0.4, 0, 1, 1) both; }
  .mora-hint-arrive { animation: moraHintArrive 0.68s cubic-bezier(0.16, 1, 0.3, 1) both; }
  .mora-step-up { animation: moraStepUp 0.38s cubic-bezier(0.16, 1, 0.3, 1) both; }
  .mora-toast { animation: moraToastIn 0.34s cubic-bezier(0.16, 1, 0.3, 1) both; }
  .mora-xp-pop { animation: moraXpPop 0.48s cubic-bezier(0.16, 1, 0.3, 1) both; }
  .mora-dash-flow { animation: moraDashFlow 1.4s linear infinite; }
  .mora-prompt-in { animation: moraPromptIn 0.24s cubic-bezier(0.22, 1, 0.36, 1) both; }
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
`;

export interface MoraOnboardingShellProps {
  title: string;
  dialogLabel: string;
  skipLabel?: string;
  onSkip: () => void;
  children: (instanceKey: number) => React.ReactNode;
}

export const MoraOnboardingShell: React.FC<MoraOnboardingShellProps> = ({
  title,
  dialogLabel,
  skipLabel = 'Skip',
  onSkip,
  children
}) => {
  const [instanceKey, setInstanceKey] = useState<number>(0);
  const [soundMuted, setSoundMuted] = useState<boolean>(false);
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

  const toggleSound = () => {
    const next = !soundMuted;
    setSoundMuted(next);
    setMoraSoundMuted(next);
    if (!next) {
      unlockMoraAudio();
      playMoraSound('tap');
    }
  };

  return (
    <PortalRootContext.Provider value={portalRoot}>
      <div
        ref={setPortalRoot}
        role="dialog"
        aria-modal="true"
        aria-label={dialogLabel}
        className="fixed inset-0 z-50 bg-[#FFFFFF] text-[#140404] antialiased selection:bg-[#EAFAEE] selection:text-[#008A5E] overflow-y-auto"
        style={{
          fontFamily:
            '"Mora Inter", "Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
        }}
      >
        <style dangerouslySetInnerHTML={{ __html: DEMO_KEYFRAMES_CSS }} />

        {/* Clean Top Controls Bar (no preview mode switcher) */}
        <div className="sticky top-0 z-[60] h-12 bg-[#140404] text-white px-3 sm:px-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-white/85 min-w-0">
            <span className="w-2 h-2 rounded-full bg-[#2ac852] flex-shrink-0" />
            <span className="truncate">{title}</span>
          </div>

          <div className="flex items-center gap-1.5 flex-shrink-0">
            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={!soundMuted}
              aria-label={soundMuted ? 'Unmute sound effects' : 'Mute sound effects'}
              title={soundMuted ? 'Unmute sound effects' : 'Mute sound effects'}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-[54px] text-[11.5px] font-semibold transition-colors cursor-pointer ${
                soundMuted
                  ? 'bg-white/5 text-white/50 hover:bg-white/15 hover:text-white'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {soundMuted ? (
                <VolumeX className="w-3.5 h-3.5 text-white/60" />
              ) : (
                <Volume2 className="w-3.5 h-3.5 text-[#2ac852]" />
              )}
              <span className="hidden md:inline">{soundMuted ? 'Muted' : 'Sound'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                unlockMoraAudio();
                playMoraSound('tap');
                setInstanceKey((k) => k + 1);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[54px] bg-white/10 hover:bg-white/20 text-[11.5px] font-semibold text-white transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span className="hidden sm:inline">Replay</span>
            </button>

            <button
              type="button"
              data-onboarding-skip=""
              onClick={onSkip}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-[54px] bg-white text-[#140404] hover:bg-white/90 text-[11.5px] font-semibold transition-colors cursor-pointer"
            >
              <span>{skipLabel}</span>
              <X className="w-3 h-3" />
            </button>
          </div>
        </div>

        <div key={instanceKey} className="mora-page-fade">
          {children(instanceKey)}
        </div>
      </div>
    </PortalRootContext.Provider>
  );
};
