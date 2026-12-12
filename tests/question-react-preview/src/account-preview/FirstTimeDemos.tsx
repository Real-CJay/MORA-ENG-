import React, {
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
  useCallback,
  useMemo,
  useId
} from 'react';
import { createPortal } from 'react-dom';
import {
  Home,
  Layers,
  User,
  Download,
  Menu,
  ArrowRight,
  ArrowLeft,
  ArrowUp,
  Compass,
  Lightbulb,
  Droplet,
  Sigma,
  Code2,
  Check,
  CheckCircle2,
  Plus,
  Sparkles,
  FileText,
  BarChart2,
  X,
  ChevronRight,
  ChevronDown,
  Volume2,
  VolumeX,
  Flag,
  RotateCcw,
  Minus,
  HelpCircle,
  BookOpen
} from 'lucide-react';

// ============================================================================
// 1. SHARED TYPES & STATIC DATA
// ============================================================================

const PortalRootContext = React.createContext<HTMLElement | null>(null);

export type DemoMode = 'app-tour' | 'quiz-walkthrough';
type AppPage = 'home' | 'modules' | 'browse' | 'module-detail';

type TourStep =
  | 'welcome'
  | 'smart-practice'
  | 'spot-modules'
  | 'spot-add-modules'
  | 'spot-browse-add'
  | 'spot-back-modules'
  | 'spot-open-module'
  | 'spot-topic-mastery'
  | 'spot-exam-archives'
  | 'spot-home'
  | 'complete';

interface MoraModule {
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

interface DemoQuestionOption {
  id: string;
  label: string;
}

interface DemoHintStep {
  id: string;
  title: string;
  body: string;
}

interface DemoQuestion {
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

interface TutorMessage {
  id: string;
  sender: 'user' | 'tutor';
  text: string;
}

const WEEKDAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'] as const;

const SEMESTER_1_MODULES: MoraModule[] = [
  {
    id: 'mat-sci',
    code: 'MT1022',
    name: 'Material Science',
    subtitle: 'Bonding, crystal structures & mechanical properties',
    accent: '#008A5E',
    softBg: '#EAFAEE',
    topicCount: 8,
    paperCount: 4,
    topics: [
      { id: 'atomic', name: 'Atomic Bonding', questions: 64 },
      { id: 'crystal', name: 'Crystal Structure', questions: 117 },
      { id: 'mech', name: 'Mechanical Properties', questions: 124 },
      { id: 'degrad', name: 'Degradation', questions: 50 },
      { id: 'select', name: 'Selection of Materials', questions: 57 }
    ]
  },
  {
    id: 'mechanics',
    code: 'ME1033',
    name: 'Mechanics',
    subtitle: 'Statics, trusses, friction & particle kinematics',
    accent: '#B78900',
    softBg: '#FFFBEB',
    topicCount: 6,
    paperCount: 5,
    topics: [
      { id: 'statics', name: 'Equilibrium & Statics', questions: 42 },
      { id: 'trusses', name: 'Trusses & Frames', questions: 36 },
      { id: 'friction', name: 'Dry Friction', questions: 28 },
      { id: 'kinematics', name: 'Particle Kinematics', questions: 51 }
    ]
  },
  {
    id: 'fluid',
    code: 'CE1023',
    name: 'Fluid Mechanics',
    subtitle: 'Manometry, hydrostatics & Bernoulli equations',
    accent: '#2563EB',
    softBg: '#EFF6FF',
    topicCount: 5,
    paperCount: 4,
    topics: [
      { id: 'props', name: 'Fluid Properties', questions: 34 },
      { id: 'statics-f', name: 'Hydrostatics & Manometry', questions: 48 },
      { id: 'bernoulli', name: 'Bernoulli & Flow', questions: 68 }
    ]
  },
  {
    id: 'math',
    code: 'MA1014',
    name: 'Mathematics',
    subtitle: 'Complex numbers, matrices & differential calculus',
    accent: '#D81B60',
    softBg: '#FFF1F5',
    topicCount: 7,
    paperCount: 6,
    topics: [
      { id: 'complex', name: 'Complex Numbers', questions: 54 },
      { id: 'matrices', name: 'Matrices & Eigenvalues', questions: 47 },
      { id: 'ode', name: 'Differential Equations', questions: 50 }
    ]
  },
  {
    id: 'cs',
    code: 'CS1033',
    name: 'Computer Science',
    subtitle: 'Number systems, Python logic & core algorithms',
    accent: '#7C3AED',
    softBg: '#F5F0FF',
    topicCount: 5,
    paperCount: 3,
    topics: [
      { id: 'binary', name: 'Number Systems', questions: 26 },
      { id: 'python', name: 'Python Foundations', questions: 32 },
      { id: 'algo', name: 'Algorithms & Complexity', questions: 22 }
    ]
  }
];

/** Realistic past papers previewed under each module's Exam Archives tab */
const EXAM_ARCHIVE_PAPERS = [
  { id: '2025-b24', label: '2025 Batch 24', detail: 'End-semester full paper', questions: 38 },
  { id: '2024-b23', label: '2024 Batch 23', detail: 'End-semester full paper', questions: 40 },
  { id: '2023-b22', label: '2023 Batch 22', detail: 'End-semester full paper', questions: 35 },
  { id: '2022-b21', label: '2022 Batch 21', detail: 'End-semester full paper', questions: 36 }
] as const;

/** Sample adaptive deck visual showing missed questions returning alongside correct ones */
const SMART_QUEUE_SAMPLE: readonly ('weak' | 'right')[] = [
  'weak',
  'weak',
  'right',
  'weak',
  'right'
];

const DEMO_QUESTIONS: DemoQuestion[] = [
  {
    id: 'q1',
    topic: 'Degradation',
    year: '2024',
    prompt: "How is the process of 'dissolution' defined in the context of polymer degradation?",
    options: [
      { id: 'A', label: 'The breaking of the polymer chain by UV light.' },
      { id: 'B', label: 'The evaporation of the polymer into a gas.' },
      { id: 'C', label: 'The hardening of a polymer under extreme stress.' },
      {
        id: 'D',
        label: 'A continuation of swelling where the polymer becomes completely soluble.'
      }
    ],
    correctId: 'D',
    walkthrough:
      'Dissolution is the extreme end result of swelling: when solvent molecules keep entering until polymer chains separate so much that each chain is fully surrounded by solvent, the polymer dissolves.',
    wrongChoiceReply:
      'Option A describes photodegradation (chain scission by UV photons). Dissolution happens physically in a liquid solvent when swelling continues until chains drift completely apart.',
    whyCorrectReply:
      'Because solvent first diffuses in to swell the polymer, and once secondary forces between chains are fully overcome, the chains disperse uniformly — that is Option D.',
    simplerReply:
      'Think of soaking jelly in warm water: first it puffs up (swelling). Keep going until every strand separates and floats away — that is dissolution!',
    hints: [
      {
        id: 'q1-h1',
        title: 'Start with a solvent process',
        body: 'Rule out UV light, gas evaporation, and mechanical stress — dissolution requires a liquid medium interacting with the polymer.'
      },
      {
        id: 'q1-h2',
        title: 'Connect it to swelling',
        body: 'First, small solvent molecules diffuse between polymer chains and expand them. Ask what happens when that process goes all the way.'
      }
    ]
  },
  {
    id: 'q2',
    topic: 'Degradation',
    year: '2024',
    prompt:
      "As a polymer undergoes swelling, how does the separation of macromolecules affect the material's properties?",
    options: [
      {
        id: 'A',
        label: 'It reduces the intermolecular secondary bonding forces, making the material softer.'
      },
      { id: 'B', label: 'It increases the primary covalent bond strength.' },
      { id: 'C', label: 'It increases the melting temperature significantly.' },
      { id: 'D', label: 'It makes the material highly electrically conductive.' }
    ],
    correctId: 'A',
    walkthrough:
      'Absorbed liquid molecules push adjacent polymer chains farther apart. Greater spacing weakens secondary intermolecular attractions (van der Waals / hydrogen bonds), making the polymer softer and weaker.',
    wrongChoiceReply:
      'Good question, machan! Pushing chains apart with solvent does not touch the strong primary covalent bonds inside each chain backbone. Instead, it weakens the weaker secondary bonds between neighboring chains — so the polymer becomes softer (Option A).',
    whyCorrectReply:
      'Secondary bonding drops steeply with distance. Once solvent forces macromolecules apart, chains slide past each other much more easily, lowering stiffness and hardness.',
    simplerReply:
      'Imagine magnets separated by sheets of paper — the farther apart the chains get, the looser their grip on each other, so the plastic feels softer and spongier.',
    hints: [
      {
        id: 'q2-h1',
        title: 'Focus on distance between chains',
        body: 'During swelling, solvent molecules wedge themselves in between neighboring macromolecules, increasing inter-chain spacing.'
      },
      {
        id: 'q2-h2',
        title: 'Secondary vs. primary bonds',
        body: 'Primary covalent bonds along the chain stay intact, while weaker van der Waals & hydrogen bonds between chains drop quickly as distance grows.'
      }
    ]
  },
  {
    id: 'q3',
    topic: 'Degradation',
    year: '2017',
    prompt:
      'What is the probability of an electron being thermally excited to the conduction band in silicon at 25°C? (Band gap of silicon is 1.07 eV)',
    options: [
      { id: 'A', label: '9.3 × 10¹⁰' },
      { id: 'B', label: '9.3 × 10⁻¹⁰' },
      { id: 'C', label: '0.91' },
      { id: 'D', label: '0.0091' },
      { id: 'E', label: 'None of the above' }
    ],
    correctId: 'B',
    walkthrough:
      'Using the Fermi–Dirac approximation for an intrinsic semiconductor at T = 298 K (kT ≈ 0.0257 eV), the Fermi level sits near Eg / 2 ≈ 0.535 eV below Ec. Thus P ≈ exp(−Eg / 2kT) = exp(−0.535 / 0.0257) ≈ 9.3 × 10⁻¹⁰.',
    wrongChoiceReply:
      'Double-check two things: a probability can never exceed 1 (ruling out 10¹⁰), and remember the exponent uses Eg / (2kT), not Eg / kT, because EF lies midway in the band gap.',
    whyCorrectReply:
      'Plugging Eg = 1.07 eV and kT = 8.617 × 10⁻⁵ × 298 = 0.02568 eV into exp(−Eg / 2kT) yields exp(−20.83) ≈ 9.3 × 10⁻¹⁰.',
    simplerReply:
      'Silicon is barely conductive at room temperature, so the chance of an electron jumping the gap has to be tiny — around 1 in a billion (9.3 × 10⁻¹⁰).',
    hints: [
      {
        id: 'q3-h1',
        title: 'Use the intrinsic Fermi level',
        body: 'In pure silicon, EF sits halfway across the band gap, so Ec − EF = Eg / 2 = 0.535 eV.'
      },
      {
        id: 'q3-h2',
        title: 'Evaluate kT at 25°C (298 K)',
        body: 'kT ≈ 0.0257 eV. Since Ec − EF ≫ kT, approximate f(Ec) ≈ exp(−0.535 / 0.0257).'
      }
    ]
  }
];

const QUICK_SEMESTERS = [
  { id: 'sem-1', short: 'S1', label: 'Semester 1' },
  { id: 'sem-2', short: 'S2', label: 'Semester 2' },
  { id: 'sem-3', short: 'S3', label: 'Semester 3' }
] as const;

// ============================================================================
// 1B. SYNTHESIZED WEB AUDIO SOUND ENGINE (SELF-CONTAINED, MUTE-SAFE)
// ============================================================================

type MoraSoundEffect =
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

/** Lazily creates the browser AudioContext without failing in restricted contexts */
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

/** Resumes the AudioContext cleanly during a direct user gesture */
const unlockMoraAudio = (): void => {
  const ctx = getAudioContext();
  if (!ctx || ctx.state !== 'suspended') return;
  try {
    void ctx.resume();
  } catch {
    // Ignore autoplay restriction errors cleanly
  }
};

/** Attaches one-time capture listeners so audio unlocks on the user's very first interaction */
const initMoraAudioUnlock = (): void => {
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

const setMoraSoundMuted = (muted: boolean): void => {
  moraSoundMuted = muted;
};

/** Schedules a smooth, click-free oscillator tone with optional frequency glide */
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

/** Plays subtle MORA UI & onboarding sound effects synthesized in real time */
const playMoraSound = (effect: MoraSoundEffect, options?: { fromTimer?: boolean }): void => {
  if (moraSoundMuted) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      // Skip timer-driven cues before first gesture so sounds never burst all at once later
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
        // Main landing thud + softer secondary bounce aligned with moraMascotDrop keyframes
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

// ============================================================================
// 2. SHARED BRAND, MASCOT & SUBJECT ICON COMPONENTS
// ============================================================================

const MoraShieldLogo: React.FC<{ className?: string }> = ({ className = 'h-7 w-auto' }) => (
  <img
    src="/assets/mora-design/v1/mora-crest.webp"
    alt="MORA"
    width={640}
    height={165}
    className={`${className} flex-shrink-0 object-contain`}
  />
);

const ModuleIcon: React.FC<{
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

/** Purple graduation-cap Januda Ayya mascot with optional animated wave and happy eyes */
const JanudaMascot: React.FC<{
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
    {/* Soft ground shadow */}
    {showShadow ? (
      <ellipse cx="50" cy="88" rx="22" ry="4.5" fill="#7C3AED" fillOpacity="0.16" />
    ) : null}

    {/* Energy sparkle ticks on upper-left */}
    {showSparkles ? (
      <g stroke="#F59E0B" strokeWidth="3.2" strokeLinecap="round">
        <path d="M16 32L10 26" />
        <path d="M22 25L20 18" />
        <path d="M14 40L8 39" />
      </g>
    ) : null}

    {/* Animated waving hand that pivots from the right shoulder */}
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

    {/* Feet */}
    <rect x="33" y="75" width="11" height="10" rx="5" fill="#6D28D9" />
    <rect x="52" y="75" width="11" height="10" rx="5" fill="#5B21B6" />

    {/* Isometric rounded purple body */}
    <path
      d="M24 44C24 37.4 29.4 32 36 32H61C67.6 32 73 37.4 73 44V67C73 73.6 67.6 79 61 79H36C29.4 79 24 73.6 24 67V44Z"
      fill="#7C3AED"
    />
    {/* Shaded right side panel */}
    <path
      d="M59 32H62C68.6 32 74 37.4 74 44V67C74 73.6 68.6 79 62 79H59C62.5 76.5 64 72 64 67V44C64 39 62.5 34.5 59 32Z"
      fill="#5B21B6"
    />
    {/* Top subtle highlight sheen */}
    <rect x="28" y="34" width="32" height="5" rx="2.5" fill="#A78BFA" fillOpacity="0.45" />

    {/* Subtle side MORA monogram strokes */}
    <path
      d="M66.8 50V61M69.6 48.5V62.5M72 50V61"
      stroke="#C4B5FD"
      strokeOpacity="0.45"
      strokeWidth="1.2"
      strokeLinecap="round"
    />

    {/* Dark front visor */}
    <rect x="28.5" y="42.5" width="32" height="27.5" rx="8.5" fill="#171226" />

    {/* Eyes: curved happy arcs or crisp pill eyes */}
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

    {/* Graduation cap base */}
    <path d="M36 27.5L51 32.5L63.5 26.5V33.5C58 37 44 37.5 36 33V27.5Z" fill="#6D28D9" />
    {/* Tilted mortarboard */}
    <path
      d="M29 22.5L49 14L70.5 21.5L50.5 30.5L29 22.5Z"
      fill="#9333EA"
      stroke="#A855F7"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    {/* Cap tassel */}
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

const AccuracyTargetGlyph: React.FC = () => (
  <svg viewBox="0 0 32 32" className="w-7 h-7 flex-shrink-0" fill="none" aria-hidden="true">
    <circle cx="16" cy="17" r="11" fill="#E53945" />
    <circle cx="16" cy="17" r="7.5" fill="#FFFFFF" />
    <circle cx="16" cy="17" r="4" fill="#E53945" />
    <path d="M16 17L24.5 8.5" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
    <path d="M23 6.5L25 8.5L27.5 6L25.5 4L23 6.5Z" fill="#0EA5E9" />
  </svg>
);

const StackedModuleCheckIcon: React.FC = () => (
  <svg viewBox="0 0 32 32" className="w-7 h-7 sm:w-8 sm:h-8" fill="none" aria-hidden="true">
    <rect
      x="9.2"
      y="4.8"
      width="17.2"
      height="17.2"
      rx="4.6"
      transform="rotate(11 9.2 4.8)"
      fill="#DDF6E4"
      stroke="#1EA846"
      strokeOpacity="0.42"
      strokeWidth="1.6"
    />
    <rect
      x="5.5"
      y="9.5"
      width="18.2"
      height="17.2"
      rx="4.8"
      fill="#FFFFFF"
      stroke="#140404"
      strokeWidth="2"
    />
    <path
      d="M10.8 18.2L13.5 20.9L18.6 15.4"
      stroke="#1EA846"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Redesigned "Your next practice starts here" Home empty-state card */
const NextPracticeEmptyCard: React.FC<{
  onChooseModules: () => void;
  onSelectSemester?: (label: string) => void;
}> = ({ onChooseModules, onSelectSemester }) => (
  <section
    aria-labelledby="demo-next-practice-title"
    className="group/card relative h-full min-h-[372px] sm:min-h-[416px] rounded-[26px] bg-[#FFFFFF] border border-[#EAECEF] hover:border-[#DCDFE5] transition-colors duration-200 flex flex-col overflow-hidden"
  >
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-[250px]"
      style={{
        backgroundImage: 'radial-gradient(rgba(20, 4, 4, 0.07) 1px, transparent 1px)',
        backgroundSize: '20px 20px',
        maskImage: 'radial-gradient(ellipse 68% 72% at 50% 34%, black 0%, transparent 100%)',
        WebkitMaskImage:
          'radial-gradient(ellipse 68% 72% at 50% 34%, black 0%, transparent 100%)'
      }}
    />

    <div className="relative z-10 flex-1 px-6 sm:px-12 pt-11 pb-9 sm:pt-12 sm:pb-10 flex flex-col items-center justify-center text-center">
      {/* Fanned MORA subject tile emblem */}
      <div className="relative inline-flex items-center justify-center py-1 select-none" aria-hidden="true">
        <div
          className="absolute w-32 h-24 rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(30, 168, 70, 0.11) 0%, rgba(30, 168, 70, 0) 72%)'
          }}
        />
        <span className="relative z-0 -mr-2.5 sm:-mr-3 translate-y-2.5 -rotate-12 w-9 h-9 sm:w-11 sm:h-11 rounded-[13px] sm:rounded-2xl bg-[#EFF6FF] border border-[#2563EB]/15 text-[#2563EB] flex items-center justify-center shadow-[0_4px_12px_rgba(37,99,235,0.06)] transition-transform duration-300 group-hover/card:-translate-x-2 group-hover/card:-rotate-[15deg]">
          <Droplet className="w-4 h-4 sm:w-[17px] sm:h-[17px] stroke-[2.1]" />
        </span>
        <span className="relative z-10 -mr-2 sm:-mr-2.5 translate-y-1 -rotate-6 w-10 h-10 sm:w-12 sm:h-12 rounded-[14px] sm:rounded-2xl bg-[#FFFBEB] border border-[#D97706]/18 text-[#C2820A] flex items-center justify-center shadow-[0_6px_14px_rgba(194,130,10,0.07)] transition-transform duration-300 group-hover/card:-translate-x-1 group-hover/card:-rotate-9">
          <Lightbulb className="w-4 h-4 sm:w-[18px] sm:h-[18px] stroke-[2.1]" />
        </span>
        <span className="relative z-20 w-[62px] h-[62px] sm:w-[72px] sm:h-[72px] rounded-[20px] sm:rounded-[23px] bg-[#FFFFFF] border border-[#E6E8EC] shadow-[0_12px_28px_rgba(20,4,4,0.08)] flex items-center justify-center transition-transform duration-300 group-hover/card:-translate-y-1">
          <span className="w-[46px] h-[46px] sm:w-[54px] sm:h-[54px] rounded-[14px] sm:rounded-[16px] bg-[#F3FCF6] border border-[#D8F3E0] flex items-center justify-center">
            <StackedModuleCheckIcon />
          </span>
        </span>
        <span className="relative z-10 -ml-2 sm:-ml-2.5 translate-y-1 rotate-6 w-10 h-10 sm:w-12 sm:h-12 rounded-[14px] sm:rounded-2xl bg-[#FFF1F5] border border-[#D81B60]/15 text-[#D81B60] flex items-center justify-center shadow-[0_6px_14px_rgba(216,27,96,0.06)] transition-transform duration-300 group-hover/card:translate-x-1 group-hover/card:rotate-9">
          <Sigma className="w-4 h-4 sm:w-[18px] sm:h-[18px] stroke-[2.1]" />
        </span>
        <span className="relative z-0 -ml-2.5 sm:-ml-3 translate-y-2.5 rotate-12 w-9 h-9 sm:w-11 sm:h-11 rounded-[13px] sm:rounded-2xl bg-[#F5F0FF] border border-[#7C3AED]/15 text-[#7C3AED] flex items-center justify-center shadow-[0_4px_12px_rgba(124,58,237,0.06)] transition-transform duration-300 group-hover/card:translate-x-2 group-hover/card:rotate-[15deg]">
          <Code2 className="w-4 h-4 sm:w-[17px] sm:h-[17px] stroke-[2.1]" />
        </span>
      </div>

      <h2
        id="demo-next-practice-title"
        className="mt-7 text-[24px] sm:text-[28px] font-semibold tracking-[-0.65px] leading-[1.18] text-[#140404]"
      >
        Your next practice starts here
      </h2>

      <p className="mt-2.5 text-[14px] sm:text-[14.5px] leading-[1.6] text-[rgba(20,4,4,0.52)] max-w-[356px]">
        Choose your semester and modules to make this space yours.
      </p>

      <div className="mt-7 w-full sm:w-auto flex justify-center">
        <button
          type="button"
          onClick={onChooseModules}
          className="group w-full sm:w-auto sm:min-w-[244px] h-[48px] px-7 rounded-[54px] bg-[#140404] hover:bg-[#221313] active:scale-[0.985] text-[#FFFFFF] text-[14.5px] font-semibold inline-flex items-center justify-center gap-2.5 shadow-[0_8px_22px_rgba(20,4,4,0.12)] hover:shadow-[0_12px_26px_rgba(20,4,4,0.17)] hover:-translate-y-[1px] transition-all duration-150 cursor-pointer"
        >
          <span>Choose your modules</span>
          <ArrowRight className="w-4 h-4 text-[#2ac852] transition-transform duration-150 group-hover:translate-x-0.5 flex-shrink-0" />
        </button>
      </div>
    </div>

    <div className="relative z-10 border-t border-[#F2F3F5] px-5 sm:px-8 py-4 bg-[#FFFFFF] flex flex-wrap items-center justify-center gap-2">
      <span className="text-[12px] font-medium text-[rgba(20,4,4,0.42)] mr-1">Quick jump</span>
      {QUICK_SEMESTERS.map((sem) => (
        <button
          key={sem.id}
          type="button"
          onClick={() => (onSelectSemester ? onSelectSemester(sem.label) : onChooseModules())}
          className="group/pill inline-flex items-center gap-1.5 pl-1.5 pr-3.5 py-1.5 rounded-[54px] bg-[#FFFFFF] border border-[#EAECEF] hover:border-[#140404] text-[12px] font-medium text-[#140404] transition-all duration-150 cursor-pointer"
        >
          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-[#F3F4F6] text-[rgba(20,4,4,0.62)] group-hover/pill:bg-[#140404] group-hover/pill:text-[#FFFFFF] transition-colors tabular-nums">
            {sem.short}
          </span>
          <span>{sem.label}</span>
        </button>
      ))}
    </div>
  </section>
);

// ============================================================================
// 3. INTERACTIVE DARKENED SPOTLIGHT OVERLAY (DEMO 1)
//    Single SVG <mask> for pixel-perfect concentric rounded holes (no square
//    corner artifacts), smooth rAF morph between steps, and 0ms scroll lock.
// ============================================================================

interface SpotlightRect {
  top: number;
  left: number;
  width: number;
  height: number;
  radius: number;
}

const PREVIEW_BAR_H = 48;
const APP_HEADER_BOTTOM = 112; // 48px preview bar + 64px sticky MORA header

const easeOutQuint = (t: number) => 1 - Math.pow(1 - t, 5);

/** Lightweight non-blocking animated cursor badge attached directly inside a target control */
const InlineClickCursor: React.FC<{ className?: string }> = ({
  className = '-bottom-4 -right-2'
}) => (
  <span
    aria-hidden="true"
    className={`mora-cursor-enter pointer-events-none absolute z-30 select-none ${className}`}
  >
    <span
      className="mora-tap-burst absolute -top-2 -left-2 w-5 h-5 rounded-full border-2 border-[#2ac852]/75"
      style={{ animationDelay: '220ms' }}
    />
    <span
      className="mora-pointer-tap block origin-top-left"
      style={{ animationDelay: '220ms' }}
    >
      <svg
        width="26"
        height="30"
        viewBox="0 0 28 32"
        fill="none"
        className="drop-shadow-[0_5px_10px_rgba(20,4,4,0.34)]"
      >
        <path
          d="M3 2L23.5 15.8L14.2 17.5L18.3 26.8L14.4 28.5L10.3 19.2L3.5 25.4L3 2Z"
          fill="#140404"
          stroke="#FFFFFF"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  </span>
);

interface SpotlightOverlayProps {
  selector: string;
  stepNumber: number;
  totalSteps: number;
  title: string;
  description: string;
  cue?: string;
  padding?: number;
  radius?: number;
  /** Uses the horizontal guide bar anchored right below/above large multi-item regions */
  wideCard?: boolean;
  isStickyTarget?: boolean;
  exiting?: boolean;
  /** Delays the action cue pill until the user has had a moment to inspect the screen */
  pointerReady?: boolean;
  /** Duration in ms for the calm reading-pace hairline shown before the cue activates */
  pointerDelayMs?: number;
  /** Unique key that resets the reading-pace bar mid-step when state changes */
  paceKey?: string;
  onRevealPointer?: () => void;
  actionLabel?: string;
  actionDisabled?: boolean;
  pulseAction?: boolean;
  onAction?: () => void;
  onDisabledAction?: () => void;
  onSkip: () => void;
}

const SpotlightOverlay: React.FC<SpotlightOverlayProps> = ({
  selector,
  stepNumber,
  totalSteps,
  title,
  description,
  cue,
  padding = 8,
  radius = 18,
  wideCard = false,
  isStickyTarget = false,
  exiting = false,
  pointerReady = true,
  pointerDelayMs = 0,
  paceKey,
  onRevealPointer,
  actionLabel,
  actionDisabled = false,
  pulseAction = false,
  onAction,
  onDisabledAction,
  onSkip
}) => {
  const portalRoot = React.useContext(PortalRootContext);
  const rawUid = useId();
  const uid = useMemo(() => rawUid.replace(/[^a-zA-Z0-9_-]/g, ''), [rawUid]);
  const maskId = `mora-spot-mask-${uid}`;
  const clipId = `mora-spot-clip-${uid}`;

  const [hasTarget, setHasTarget] = useState<boolean>(false);
  const [nudgeKey, setNudgeKey] = useState<number>(0);

  // Direct DOM refs updated inside rAF / scroll handlers for 0ms tracking lag
  const maskRectRef = useRef<SVGRectElement | null>(null);
  const haloRectRef = useRef<SVGRectElement | null>(null);
  const borderRectRef = useRef<SVGRectElement | null>(null);
  const clipRectRef = useRef<SVGRectElement | null>(null);
  const blockTopRef = useRef<HTMLDivElement | null>(null);
  const blockLeftRef = useRef<HTMLDivElement | null>(null);
  const blockRightRef = useRef<HTMLDivElement | null>(null);
  const blockBottomRef = useRef<HTMLDivElement | null>(null);
  const tooltipWrapRef = useRef<HTMLDivElement | null>(null);
  const tooltipCaretRef = useRef<HTMLDivElement | null>(null);

  const currentRectRef = useRef<SpotlightRect | null>(null);
  const hasPaintedRef = useRef<boolean>(false);
  const morphRef = useRef<{ from: SpotlightRect; start: number; duration: number } | null>(null);
  const rafRef = useRef<number | null>(null);

  const readTargetRect = useCallback((): SpotlightRect | null => {
    const el = (portalRoot || document).querySelector(selector) as HTMLElement | null;
    if (!el) return null;
    const raw = el.getBoundingClientRect();
    if (raw.width === 0 && raw.height === 0) return null;

    const width = Math.max(36, raw.width + padding * 2);
    const height = Math.max(32, raw.height + padding * 2);
    const effectiveRadius = Math.min(radius, width / 2, height / 2);

    return {
      top: raw.top - padding,
      left: raw.left - padding,
      width,
      height,
      radius: effectiveRadius
    };
  }, [selector, padding, radius]);

  /** Paint mask cutout, concentric rings, invisible click blockers & unified guide card synchronously */
  const paint = useCallback(
    (r: SpotlightRect) => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const rx = Math.max(0, Math.min(r.radius, r.width / 2, r.height / 2));
      const clipTop = isStickyTarget ? PREVIEW_BAR_H : APP_HEADER_BOTTOM;

      if (clipRectRef.current) {
        clipRectRef.current.setAttribute('x', '0');
        clipRectRef.current.setAttribute('y', String(clipTop));
        clipRectRef.current.setAttribute('width', String(vw));
        clipRectRef.current.setAttribute('height', String(Math.max(0, vh - clipTop)));
      }

      if (maskRectRef.current) {
        maskRectRef.current.setAttribute('x', String(r.left));
        maskRectRef.current.setAttribute('y', String(r.top));
        maskRectRef.current.setAttribute('width', String(r.width));
        maskRectRef.current.setAttribute('height', String(r.height));
        maskRectRef.current.setAttribute('rx', String(rx));
        maskRectRef.current.setAttribute('ry', String(rx));
      }

      if (haloRectRef.current) {
        const pad = 2.5;
        haloRectRef.current.setAttribute('x', String(r.left - pad));
        haloRectRef.current.setAttribute('y', String(r.top - pad));
        haloRectRef.current.setAttribute('width', String(r.width + pad * 2));
        haloRectRef.current.setAttribute('height', String(r.height + pad * 2));
        haloRectRef.current.setAttribute('rx', String(rx + pad));
        haloRectRef.current.setAttribute('ry', String(rx + pad));
      }

      if (borderRectRef.current) {
        const pad = 0.75;
        borderRectRef.current.setAttribute('x', String(r.left - pad));
        borderRectRef.current.setAttribute('y', String(r.top - pad));
        borderRectRef.current.setAttribute('width', String(r.width + pad * 2));
        borderRectRef.current.setAttribute('height', String(r.height + pad * 2));
        borderRectRef.current.setAttribute('rx', String(rx + pad));
        borderRectRef.current.setAttribute('ry', String(rx + pad));
      }

      // Clamped interactive hole bounds for transparent pointer-event blockers
      const holeLeft = Math.max(0, Math.min(vw, r.left));
      const holeRight = Math.max(holeLeft, Math.min(vw, r.left + r.width));
      const holeTop = Math.max(clipTop, Math.min(vh, r.top));
      const holeBottom = Math.max(holeTop, Math.min(vh, r.top + r.height));

      if (blockTopRef.current) {
        blockTopRef.current.style.height = `${Math.max(0, holeTop - PREVIEW_BAR_H)}px`;
      }
      if (blockLeftRef.current) {
        blockLeftRef.current.style.top = `${holeTop}px`;
        blockLeftRef.current.style.width = `${holeLeft}px`;
        blockLeftRef.current.style.height = `${holeBottom - holeTop}px`;
      }
      if (blockRightRef.current) {
        blockRightRef.current.style.top = `${holeTop}px`;
        blockRightRef.current.style.left = `${holeRight}px`;
        blockRightRef.current.style.height = `${holeBottom - holeTop}px`;
      }
      if (blockBottomRef.current) {
        blockBottomRef.current.style.top = `${holeBottom}px`;
      }

      // Always keep the unified guide card right beside the cutout (falling back safely inside the viewport)
      if (tooltipWrapRef.current) {
        const tooltipW = wideCard ? Math.min(700, vw - 24) : Math.min(388, vw - 24);
        // Set width before measuring offsetHeight so line wrapping is accounted for accurately
        if (tooltipWrapRef.current.style.width !== `${tooltipW}px`) {
          tooltipWrapRef.current.style.width = `${tooltipW}px`;
        }
        const tooltipH = tooltipWrapRef.current.offsetHeight || (wideCard ? 112 : 168);
        const gap = wideCard ? 14 : 16;
        const visibleTop = Math.max(clipTop, r.top);
        const visibleBottom = Math.min(vh, r.top + r.height);
        const fitsBelow = visibleBottom + gap + tooltipH <= vh - 12;
        const fitsAbove =
          visibleTop - gap - tooltipH >= (wideCard ? APP_HEADER_BOTTOM + 6 : PREVIEW_BAR_H + 10);

        let ty: number;
        let caretMode: 'top' | 'bottom' | 'none' = 'none';

        if (fitsBelow) {
          ty = visibleBottom + gap;
          caretMode = 'top';
        } else if (fitsAbove) {
          ty = visibleTop - gap - tooltipH;
          caretMode = 'bottom';
        } else {
          ty = Math.max(PREVIEW_BAR_H + 12, vh - tooltipH - 14);
          caretMode = 'none';
        }

        const targetCx = r.left + r.width / 2;
        const tx =
          wideCard && caretMode === 'none'
            ? Math.max(12, (vw - tooltipW) / 2)
            : Math.max(12, Math.min(vw - tooltipW - 12, targetCx - tooltipW / 2));

        tooltipWrapRef.current.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;

        if (tooltipCaretRef.current) {
          const caretLeft = Math.max(24, Math.min(tooltipW - 24, targetCx - tx)) - 6;
          const border = wideCard
            ? '1.5px solid #9CE2B7'
            : '1.5px solid rgba(30, 168, 70, 0.36)';
          const cs = tooltipCaretRef.current.style;
          cs.left = `${caretLeft}px`;
          cs.top = '';
          cs.bottom = '';
          cs.borderTop = 'none';
          cs.borderLeft = 'none';
          cs.borderRight = 'none';
          cs.borderBottom = 'none';

          if (caretMode === 'top') {
            cs.display = 'block';
            cs.top = '-7px';
            cs.borderTop = border;
            cs.borderLeft = border;
          } else if (caretMode === 'bottom') {
            cs.display = 'block';
            cs.bottom = '-7px';
            cs.borderBottom = border;
            cs.borderRight = border;
          } else {
            cs.display = 'none';
          }
        }
      }

      currentRectRef.current = r;
    },
    [wideCard, isStickyTarget]
  );

  // Morph smoothly between steps & focus inward on first appear; 0ms lock on scroll/resize
  useLayoutEffect(() => {
    const cancelRaf = () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };

    const el = (portalRoot || document).querySelector(selector) as HTMLElement | null;
    if (el && !isStickyTarget && !exiting) {
      const r = el.getBoundingClientRect();
      if (wideCard) {
        if (r.top < APP_HEADER_BOTTOM + 6) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } else if (r.top < APP_HEADER_BOTTOM + 8 || r.bottom > window.innerHeight - 28) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }

    const renderAt = (now: number): boolean => {
      const target = readTargetRect();
      if (!target) {
        setHasTarget(false);
        return false;
      }
      setHasTarget(true);

      const morph = morphRef.current;
      if (morph) {
        const rawT = Math.min(1, (now - morph.start) / morph.duration);
        const t = easeOutQuint(rawT);
        paint({
          top: morph.from.top + (target.top - morph.from.top) * t,
          left: morph.from.left + (target.left - morph.from.left) * t,
          width: morph.from.width + (target.width - morph.from.width) * t,
          height: morph.from.height + (target.height - morph.from.height) * t,
          radius: morph.from.radius + (target.radius - morph.from.radius) * t
        });
        if (rawT < 1) return true;
        morphRef.current = null;
      } else {
        paint(target);
      }
      return false;
    };

    const tick = (now: number) => {
      if (renderAt(now)) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    const initialTarget = readTargetRect();
    if (initialTarget) {
      setHasTarget(true);
      if (hasPaintedRef.current && currentRectRef.current) {
        paint(currentRectRef.current);
        morphRef.current = {
          from: { ...currentRectRef.current },
          start: performance.now(),
          duration: 440
        };
      } else {
        const expand = 18;
        const fromRect: SpotlightRect = {
          top: initialTarget.top - expand,
          left: initialTarget.left - expand,
          width: initialTarget.width + expand * 2,
          height: initialTarget.height + expand * 2,
          radius: initialTarget.radius + expand
        };
        paint(fromRect);
        morphRef.current = {
          from: fromRect,
          start: performance.now(),
          duration: 400
        };
        hasPaintedRef.current = true;
      }
      cancelRaf();
      rafRef.current = window.requestAnimationFrame(tick);
    } else {
      setHasTarget(false);
    }

    const snapOnUserScroll = () => {
      if (morphRef.current) {
        morphRef.current = null;
        cancelRaf();
      }
      const target = readTargetRect();
      if (target) paint(target);
    };

    const syncInstant = () => {
      const stillMorphing = renderAt(performance.now());
      if (stillMorphing && rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener('wheel', snapOnUserScroll, { passive: true });
    window.addEventListener('touchmove', snapOnUserScroll, { passive: true });
    window.addEventListener('scroll', syncInstant, { capture: true, passive: true });
    window.addEventListener('resize', syncInstant, { passive: true });

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(syncInstant);
      if (el) ro.observe(el);
      if (tooltipWrapRef.current) ro.observe(tooltipWrapRef.current);
    }

    return () => {
      cancelRaf();
      window.removeEventListener('wheel', snapOnUserScroll);
      window.removeEventListener('touchmove', snapOnUserScroll);
      window.removeEventListener('scroll', syncInstant, { capture: true });
      window.removeEventListener('resize', syncInstant);
      ro?.disconnect();
    };
  }, [selector, stepNumber, padding, radius, isStickyTarget, wideCard, exiting, readTargetRect, paint]);
  // Reposition smoothly whenever text, cue state, or action labels change mid-step
  useLayoutEffect(() => {
    if (currentRectRef.current && !morphRef.current) {
      paint(currentRectRef.current);
    }
  }, [title, description, cue, actionLabel, wideCard, pointerReady, paint]);

  const handleOutsideClick = () => {
    if (exiting) return;
    if (!pointerReady) onRevealPointer?.();
    playMoraSound('nudge');
    setNudgeKey((k) => k + 1);
  };

  const blockerPointerClass = exiting ? 'pointer-events-none' : 'pointer-events-auto';

  const overlayContent = (
    <div
      className={`fixed inset-0 z-[55] pointer-events-none ${
        exiting ? 'mora-backdrop-out' : hasTarget ? 'mora-backdrop-in' : 'opacity-0'
      }`}
      style={{
        visibility: hasTarget || exiting ? 'visible' : 'hidden',
        fontFamily:
          '"Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
      }}
      aria-live="polite"
    >
      {/* Seamless single-layer rounded cutout scrim + concentric emerald halo */}
      <svg aria-hidden="true" className="fixed inset-0 w-full h-full pointer-events-none block">
        <defs>
          <clipPath id={clipId}>
            <rect ref={clipRectRef} x="0" y={PREVIEW_BAR_H} width="100%" height="100%" />
          </clipPath>
          <mask id={maskId}>
            <rect x="0" y="0" width="100%" height="100%" fill="#FFFFFF" />
            <rect
              ref={maskRectRef}
              x="0"
              y="0"
              width="0"
              height="0"
              rx="0"
              ry="0"
              fill="#000000"
              clipPath={`url(#${clipId})`}
            />
          </mask>
        </defs>

        <rect
          x="0"
          y={PREVIEW_BAR_H}
          width="100%"
          height="100%"
          fill="rgba(20, 4, 4, 0.56)"
          mask={`url(#${maskId})`}
        />

        <g clipPath={`url(#${clipId})`}>
          <rect
            ref={haloRectRef}
            x="0"
            y="0"
            width="0"
            height="0"
            rx="0"
            ry="0"
            fill="none"
            stroke="#2ac852"
            strokeWidth="7"
            strokeOpacity="0.62"
            className="mora-svg-halo"
          />
          <rect
            ref={borderRectRef}
            x="0"
            y="0"
            width="0"
            height="0"
            rx="0"
            ry="0"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.2"
          />
        </g>
      </svg>

      {/* Transparent pointer blockers framing the rounded interactive cutout */}
      <div
        ref={blockTopRef}
        onClick={handleOutsideClick}
        className={`fixed left-0 right-0 z-10 ${blockerPointerClass}`}
        style={{ top: `${PREVIEW_BAR_H}px`, height: '0px' }}
      />
      <div
        ref={blockLeftRef}
        onClick={handleOutsideClick}
        className={`fixed left-0 z-10 ${blockerPointerClass}`}
        style={{ top: '0px', width: '0px', height: '0px' }}
      />
      <div
        ref={blockRightRef}
        onClick={handleOutsideClick}
        className={`fixed right-0 z-10 ${blockerPointerClass}`}
        style={{ top: '0px', left: '0px', height: '0px' }}
      />
      <div
        ref={blockBottomRef}
        onClick={handleOutsideClick}
        className={`fixed left-0 right-0 bottom-0 z-10 ${blockerPointerClass}`}
        style={{ top: '0px' }}
      />

      {/* Unified floating guide card (smoothly glides across Steps 1–8, never flashes or clips) */}
      <div
        ref={tooltipWrapRef}
        className={`fixed top-0 left-0 z-50 will-change-transform ${blockerPointerClass}`}
      >
        <div
          key={`spot-card-${stepNumber}`}
          className={`${
            exiting ? 'mora-popup-out' : 'mora-popup-in'
          } relative rounded-2xl bg-white shadow-[0_24px_60px_rgba(20,4,4,0.32),0_0_0_4px_rgba(30,168,70,0.1)] ${
            wideCard
              ? 'border-[1.5px] border-[#9CE2B7] px-5 sm:px-6 py-4'
              : 'border-[1.5px] border-[rgba(30,168,70,0.36)] p-5'
          }`}
        >
          {/* Subtle reading-pace hairline that fills smoothly while pausing before the pointer cue */}
          {!exiting && !pointerReady && pointerDelayMs > 0 ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] rounded-b-[15px] overflow-hidden bg-[#EAFAEE] z-10"
            >
              <div
                key={paceKey ?? `spot-pace-${stepNumber}`}
                className="mora-pace-fill h-full w-full bg-[#1EA846]"
                style={{ animationDuration: `${pointerDelayMs}ms` }}
              />
            </div>
          ) : null}

          {/* Directional caret arrow aimed directly at the highlighted element */}
          <div
            ref={tooltipCaretRef}
            aria-hidden="true"
            className="absolute z-20 w-3 h-3 bg-white rotate-45 pointer-events-none"
          />

          {/* Separate shake inner wrapper using alternating classes so nudges never remount controls */}
          <div
            className={`relative z-30 ${
              nudgeKey === 0
                ? ''
                : nudgeKey % 2 === 1
                  ? 'mora-nudge-shake-a'
                  : 'mora-nudge-shake-b'
            }`}
          >
            {wideCard ? (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-[#F3EEFF] border border-[#E6DCFF] flex items-center justify-center flex-shrink-0 overflow-hidden mt-0.5">
                    <JanudaMascot
                      className="w-9 h-9 translate-y-[1px]"
                      showSparkles={false}
                      showShadow={false}
                      happy={pulseAction}
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[54px] bg-[#EAFAEE] text-[11px] font-bold uppercase tracking-[0.08em] text-[#007A52]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1EA846] flex-shrink-0 animate-pulse" />
                      <span>
                        Step {stepNumber} of {totalSteps}
                      </span>
                    </span>
                    <h3 className="text-[16px] sm:text-[17.5px] font-bold tracking-[-0.25px] text-[#140404] leading-snug mt-1.5">
                      {title}
                    </h3>
                    <p className="text-[13.5px] sm:text-[14.5px] text-[#374151] leading-[1.52] mt-1">
                      {description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2.5 flex-shrink-0">
                  <button
                    type="button"
                    onClick={onSkip}
                    className="px-3 py-2 rounded-[54px] text-[12.5px] font-medium text-[rgba(20,4,4,0.52)] hover:text-[#140404] cursor-pointer whitespace-nowrap transition-colors"
                  >
                    Skip
                  </button>
                  {actionLabel && onAction ? (
                    <span className="relative inline-flex">
                      <button
                        type="button"
                        aria-disabled={actionDisabled}
                        onClick={() => {
                          if (actionDisabled) {
                            handleOutsideClick();
                            onDisabledAction?.();
                            return;
                          }
                          onAction();
                        }}
                        className={`px-5 py-2.5 rounded-[54px] text-[13px] font-semibold inline-flex items-center gap-1.5 transition-all duration-300 cursor-pointer whitespace-nowrap ${
                          actionDisabled
                            ? 'bg-[#F3F4F6] border border-[#D4D8DF] text-[#4B5563] hover:bg-[#EAECEF]'
                            : pulseAction
                              ? 'mora-btn-ready bg-[#140404] hover:bg-[#241414] text-white border border-[#140404] shadow-[0_6px_18px_rgba(20,4,4,0.18)] active:scale-[0.98]'
                              : 'bg-[#F5F6F8] border border-[#D4D8DF] text-[#1F2937] hover:bg-[#140404] hover:border-[#140404] hover:text-white active:scale-[0.98]'
                        }`}
                      >
                        <span>{actionLabel}</span>
                        <ArrowRight
                          className={`w-3.5 h-3.5 flex-shrink-0 transition-colors ${
                            actionDisabled
                              ? 'text-[#9CA3AF]'
                              : pulseAction
                                ? 'text-[#2ac852]'
                                : 'text-[#6B7280]'
                          }`}
                        />
                      </button>
                      {pulseAction && !actionDisabled ? (
                        <InlineClickCursor className="-bottom-4 -right-2.5" />
                      ) : null}
                    </span>
                  ) : cue ? (
                    pointerReady ? (
                      <span
                        key="wide-cue-ready"
                        className="mora-badge-pop inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[54px] bg-[#EAFAEE] border border-[#B6E8C6] text-[12.5px] font-semibold text-[#007A52] whitespace-nowrap select-none"
                      >
                        <ArrowUp className="w-3.5 h-3.5 stroke-[2.5] flex-shrink-0" />
                        <span>{cue}</span>
                      </span>
                    ) : (
                      <span
                        key="wide-cue-wait"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[54px] bg-[#F5F6F8] border border-[#E5E7EB] text-[12px] font-medium text-[#6B7280] whitespace-nowrap select-none"
                      >
                        <span>Take a look…</span>
                      </span>
                    )
                  ) : null}
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[54px] bg-[#EAFAEE] text-[11px] font-bold uppercase tracking-[0.08em] text-[#007A52]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1EA846] flex-shrink-0 animate-pulse" />
                    <span>
                      Step {stepNumber} of {totalSteps}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={onSkip}
                    className="text-[12px] font-medium text-[rgba(20,4,4,0.48)] hover:text-[#140404] cursor-pointer whitespace-nowrap transition-colors"
                  >
                    Skip tour
                  </button>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-[#F3EEFF] border border-[#E6DCFF] flex items-center justify-center flex-shrink-0 mt-0.5 overflow-hidden">
                    <JanudaMascot
                      className="w-9 h-9 translate-y-[1px]"
                      showSparkles={false}
                      showShadow={false}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[16px] sm:text-[17px] font-bold tracking-[-0.25px] text-[#140404] leading-snug">
                      {title}
                    </h3>
                    <p className="text-[13.5px] sm:text-[14px] text-[#374151] leading-[1.54] mt-1">
                      {description}
                    </p>
                    {cue ? (
                      <div className="mt-2.5 min-h-[28px] flex items-center">
                        {pointerReady ? (
                          <span
                            key="card-cue-ready"
                            className="mora-badge-pop inline-flex items-center gap-1.5 px-3 py-1 rounded-[54px] bg-[#EAFAEE] border border-[#B6E8C6] text-[#007A52] text-[12px] font-semibold"
                          >
                            {cue}
                          </span>
                        ) : (
                          <span
                            key="card-cue-wait"
                            className="inline-flex items-center px-3 py-1 rounded-[54px] bg-[#F5F6F8] border border-[#E5E7EB] text-[#6B7280] text-[11.5px] font-medium"
                          >
                            Take a look…
                          </span>
                        )}
                      </div>
                    ) : null}
                  </div>
                </div>

                {actionLabel && onAction ? (
                  <div className="flex justify-end pt-0.5">
                    <button
                      type="button"
                      onClick={onAction}
                      className="px-4 py-2 rounded-[54px] bg-[#140404] hover:bg-[#241414] text-white text-[12.5px] font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <span>{actionLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#2ac852]" />
                    </button>
                  </div>
                ) : null}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  // Portal directly to document.body so no parent transform/opacity context can trap fixed positioning
  return typeof document !== 'undefined' ? createPortal(overlayContent, portalRoot || document.body) : overlayContent;
};

// ============================================================================
// 4. DEMO 1 — FIRST-TIME APP TOUR (DROP-IN MASCOT + SMART PRACTICE + SPOTLIGHTS)
// ============================================================================

export const FirstTimeAppTourDemo: React.FC<{
  name?: string;
  onSwitchToQuizDemo?: () => void;
  onFinish?: () => void;
  onSkip?: () => void;
}> = ({ name, onSwitchToQuizDemo, onFinish, onSkip }) => {
  const cleanName = typeof name === 'string' && name.trim() && name.trim().toLowerCase() !== 'guest' ? name.trim() : '';
  const [step, setStep] = useState<TourStep>('welcome');
  const [page, setPage] = useState<AppPage>('home');
  const [welcomePhase, setWelcomePhase] = useState<'drop' | 'wave' | 'ready'>('drop');
  const [dropKey, setDropKey] = useState<number>(0);

  // Active highlight gliding across the minimal Smart Practice mix preview
  const [mixFocusIdx, setMixFocusIdx] = useState<number>(0);

  // Enrolled module state + authentic "Saving…" feedback matching the recording
  const [enrolledIds, setEnrolledIds] = useState<string[]>([]);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [activeModuleId, setActiveModuleId] = useState<string>('mat-sci');
  const [moduleSubTab, setModuleSubTab] = useState<'mastery' | 'archives'>('mastery');
  const [selectedTopicIdx, setSelectedTopicIdx] = useState<number>(0);
  const [selectedPaperIdx, setSelectedPaperIdx] = useState<number>(0);
  const [showCompleteCard, setShowCompleteCard] = useState<boolean>(true);
  const [introExiting, setIntroExiting] = useState<boolean>(false);
  const [exitingSpotlight, setExitingSpotlight] = useState<Omit<SpotlightOverlayProps, 'onSkip'> | null>(
    null
  );
  // Tracks which spotlight pace window has completed so click cues never flash on frame 0
  const [readyPaceKey, setReadyPaceKey] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const toastRef = useRef<number | null>(null);
  const introExitRef = useRef<number | null>(null);
  const spotExitRef = useRef<number | null>(null);

  const hasEnrolledAny = enrolledIds.length > 0;
  const pointerDelayMs = useMemo(() => {
    switch (step) {
      case 'spot-modules':
        return 850;
      case 'spot-add-modules':
        return 900;
      case 'spot-browse-add':
        return hasEnrolledAny ? 1250 : 1150;
      case 'spot-back-modules':
        return 950;
      case 'spot-open-module':
        return 1250;
      case 'spot-topic-mastery':
        return 2600;
      case 'spot-exam-archives':
        return 2300;
      case 'spot-home':
        return 950;
      default:
        return 0;
    }
  }, [step, hasEnrolledAny]);

  const paceKey = `${step}-${step === 'spot-browse-add' ? (hasEnrolledAny ? 'ready' : 'empty') : 'base'}`;
  const pointerReady = pointerDelayMs <= 0 || readyPaceKey === paceKey;

  const revealPointerNow = useCallback(() => {
    setReadyPaceKey(paceKey);
  }, [paceKey]);

  // Give students a calm moment to read and inspect each step before animating the pointer cue
  useEffect(() => {
    if (pointerDelayMs <= 0) return;
    const id = window.setTimeout(() => setReadyPaceKey(paceKey), pointerDelayMs);
    return () => window.clearTimeout(id);
  }, [paceKey, pointerDelayMs]);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    if (toastRef.current !== null) window.clearTimeout(toastRef.current);
    toastRef.current = window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2200);
  }, []);

  /** Smoothly fade & scale out the intro modal before swapping to the next step */
  const leaveIntroSmooth = useCallback((after: () => void) => {
    if (introExitRef.current !== null) window.clearTimeout(introExitRef.current);
    setIntroExiting(true);
    introExitRef.current = window.setTimeout(() => {
      introExitRef.current = null;
      setIntroExiting(false);
      after();
    }, 290);
  }, []);

  useEffect(() => {
    return () => {
      if (toastRef.current !== null) window.clearTimeout(toastRef.current);
      if (introExitRef.current !== null) window.clearTimeout(introExitRef.current);
      if (spotExitRef.current !== null) window.clearTimeout(spotExitRef.current);
    };
  }, []);

  // Reset scroll to top synchronously before spotlight measures the new page
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [page]);

  // Welcome drop-onto-platform -> wave -> reveal buttons sequence
  useEffect(() => {
    if (step !== 'welcome') return;
    setWelcomePhase('drop');
    const tLand = window.setTimeout(
      () => playMoraSound('drop-land', { fromTimer: true }),
      495
    );
    const tWave = window.setTimeout(() => {
      setWelcomePhase('wave');
      playMoraSound('wave', { fromTimer: true });
    }, 920);
    const tReady = window.setTimeout(() => setWelcomePhase('ready'), 1460);
    return () => {
      window.clearTimeout(tLand);
      window.clearTimeout(tWave);
      window.clearTimeout(tReady);
    };
  }, [step, dropKey]);

  // Calm focus glide across the 5 mixed question tokens on the Smart Practice slide
  useEffect(() => {
    if (step !== 'smart-practice') return;
    setMixFocusIdx(0);
    const id = window.setInterval(() => {
      setMixFocusIdx((prev) => (prev + 1) % SMART_QUEUE_SAMPLE.length);
    }, 1050);
    return () => window.clearInterval(id);
  }, [step]);

  const enrolledModules = useMemo(
    () => SEMESTER_1_MODULES.filter((m) => enrolledIds.includes(m.id)),
    [enrolledIds]
  );

  const activeModule = useMemo(
    () => SEMESTER_1_MODULES.find((m) => m.id === activeModuleId) ?? SEMESTER_1_MODULES[0],
    [activeModuleId]
  );

  const displayedTopics = useMemo(() => activeModule.topics.slice(0, 4), [activeModule]);

  const displayedPapers = useMemo(
    () => EXAM_ARCHIVE_PAPERS.slice(0, Math.min(4, activeModule.paperCount)),
    [activeModule.paperCount]
  );

  const handleToggleModule = (mod: MoraModule) => {
    if (savingId) return;
    const willRemove = enrolledIds.includes(mod.id);
    playMoraSound('tap');
    setSavingId(mod.id);
    window.setTimeout(() => {
      setEnrolledIds((prev) => {
        const exists = prev.includes(mod.id);
        return exists ? prev.filter((id) => id !== mod.id) : [...prev, mod.id];
      });
      playMoraSound(willRemove ? 'remove' : 'add', { fromTimer: true });
      notify(willRemove ? `Removed ${mod.name}` : `Added ${mod.name}`);
      setSavingId(null);
    }, 280);
  };

  const handleNavModules = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setPage('modules');
    if (step === 'spot-modules') {
      playMoraSound('step');
      setStep('spot-add-modules');
    } else if (step === 'spot-browse-add' && enrolledIds.length > 0) {
      playMoraSound('step');
      setStep('spot-open-module');
    } else {
      playMoraSound('tap');
    }
  };

  const handleOpenAddModules = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setPage('browse');
    if (step === 'spot-add-modules' || step === 'spot-open-module') {
      playMoraSound('step');
      setStep('spot-browse-add');
    } else {
      playMoraSound('tap');
    }
  };

  const handleContinueFromBrowse = useCallback(() => {
    playMoraSound('step');
    window.scrollTo({ top: 0, behavior: 'auto' });
    setStep('spot-back-modules');
  }, []);

  const handleReturnToMyModules = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setPage('modules');
    if (step === 'spot-browse-add' || step === 'spot-back-modules') {
      playMoraSound('step');
      if (enrolledIds.length === 0) {
        setEnrolledIds(['mat-sci']);
        notify('Added Material Science');
      }
      setStep('spot-open-module');
    } else {
      playMoraSound('tap');
    }
  }, [step, enrolledIds.length, notify]);

  const handleOpenModule = (modId: string) => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setActiveModuleId(modId);
    setSelectedTopicIdx(0);
    setSelectedPaperIdx(0);
    setModuleSubTab('mastery');
    setPage('module-detail');
    if (step === 'spot-open-module') {
      playMoraSound('step');
      setStep('spot-topic-mastery');
    } else {
      playMoraSound('tap');
    }
  };

  /** Keeps the inside-module guide step synced when switching between Topic Mastery & Exam Archives */
  const handleSelectModuleTab = useCallback(
    (tab: 'mastery' | 'archives') => {
      if (tab === moduleSubTab) {
        playMoraSound('tap');
        return;
      }
      playMoraSound('toggle');
      setModuleSubTab(tab);
      if (tab === 'archives' && step === 'spot-topic-mastery') {
        setStep('spot-exam-archives');
      } else if (tab === 'mastery' && step === 'spot-exam-archives') {
        setStep('spot-topic-mastery');
      }
    },
    [moduleSubTab, step]
  );

  /** Synchronous spotlight descriptor so step morphs never lag behind page swaps */
  const spotlightConfig = useMemo<Omit<SpotlightOverlayProps, 'onSkip'> | null>(() => {
    const multipleEnrolled = enrolledModules.length > 1;
    const paceProps = {
      pointerReady,
      pointerDelayMs,
      paceKey,
      onRevealPointer: revealPointerNow
    };

    switch (step) {
      case 'spot-modules':
        return {
          ...paceProps,
          selector: '[data-tour="nav-modules"]',
          stepNumber: 1,
          totalSteps: 8,
          title: 'Open Modules',
          description: 'Visit Modules in the top bar whenever you want to set up or browse your Semester 1 subjects.',
          cue: 'Click Modules above',
          padding: 5,
          radius: 999,
          isStickyTarget: true
        };
      case 'spot-add-modules':
        return {
          ...paceProps,
          selector: '[data-tour="btn-add-modules"]',
          stepNumber: 2,
          totalSteps: 8,
          title: 'Add your first modules',
          description: "Browse the catalog and enrol in the subjects you're taking this semester.",
          cue: 'Click + Add modules',
          padding: 6,
          radius: 999
        };
      case 'spot-browse-add':
        return {
          ...paceProps,
          selector: '[data-tour="browse-module-area"]',
          stepNumber: 3,
          totalSteps: 8,
          title:
            enrolledIds.length === 0
              ? 'Add your modules'
              : `${enrolledIds.length} ${enrolledIds.length === 1 ? 'module' : 'modules'} added`,
          description:
            enrolledIds.length === 0
              ? 'Pick one or more Semester 1 subjects using + Add above, then continue.'
              : 'You can add a few more subjects here, or press Continue to view My Modules.',
          padding: 6,
          radius: 26,
          wideCard: true,
          actionLabel: 'Continue',
          actionDisabled: enrolledIds.length === 0,
          pulseAction: enrolledIds.length > 0 && pointerReady,
          onAction: handleContinueFromBrowse,
          onDisabledAction: () => notify('Click + Add on at least one module first')
        };
      case 'spot-back-modules':
        return {
          ...paceProps,
          selector: '[data-tour="btn-back-modules"]',
          stepNumber: 4,
          totalSteps: 8,
          title: 'Go back to My Modules',
          description: 'Head back to My Modules to see all the subjects you just enrolled in.',
          cue: 'Click ← Back to My Modules',
          padding: 5,
          radius: 999
        };
      case 'spot-open-module':
        return {
          ...paceProps,
          selector: multipleEnrolled
            ? '[data-tour="enrolled-modules-grid"]'
            : '[data-tour="first-module-card"]',
          stepNumber: 5,
          totalSteps: 8,
          title: 'Select a module',
          description: multipleEnrolled
            ? 'Every subject you add stays neatly organized here. Open any module card above to look inside.'
            : `Your enrolled module now appears here. Open ${enrolledModules[0]?.name ?? 'the card'} to explore how it is structured.`,
          cue: multipleEnrolled
            ? 'Click any module card'
            : `Click ${enrolledModules[0]?.name ?? 'module'}`,
          padding: multipleEnrolled ? 10 : 6,
          radius: multipleEnrolled ? 26 : 24,
          wideCard: multipleEnrolled
        };
      case 'spot-topic-mastery':
        return {
          ...paceProps,
          selector: '[data-tour="module-path-panel"]',
          stepNumber: 6,
          totalSteps: 8,
          title: 'Topic Mastery',
          description: `Practise ${activeModule.name} one unit at a time along this stepping-stone path. Tap any stone to preview its question count.`,
          cue: 'Click Exam Archives above',
          padding: 6,
          radius: 28,
          wideCard: true
        };
      case 'spot-exam-archives':
        return {
          ...paceProps,
          selector: '[data-tour="module-path-panel"]',
          stepNumber: 7,
          totalSteps: 8,
          title: 'Exam Archives',
          description: `Full ${activeModule.name} past papers live under this tab, grouped by year and batch for timed or instant-feedback review.`,
          padding: 6,
          radius: 28,
          wideCard: true,
          actionLabel: 'Continue',
          pulseAction: pointerReady,
          onAction: () => {
            playMoraSound('step');
            setStep('spot-home');
          }
        };
      case 'spot-home':
        return {
          ...paceProps,
          selector: '[data-tour="nav-home"]',
          stepNumber: 8,
          totalSteps: 8,
          title: 'Head back to Home',
          description: 'Return to Home in the top bar to wrap up the tour and see your study dashboard.',
          cue: 'Click Home above',
          padding: 5,
          radius: 999,
          isStickyTarget: true
        };
      default:
        return null;
    }
  }, [
    step,
    enrolledIds.length,
    enrolledModules,
    activeModule.name,
    pointerReady,
    pointerDelayMs,
    paceKey,
    revealPointerNow,
    handleContinueFromBrowse,
    notify
  ]);

  /** Smoothly fades out the active spotlight before entering completion */
  const finishSpotlightSmooth = useCallback(
    (after: () => void) => {
      if (spotExitRef.current !== null) window.clearTimeout(spotExitRef.current);
      if (!spotlightConfig) {
        after();
        return;
      }
      setExitingSpotlight(spotlightConfig);
      after();
      spotExitRef.current = window.setTimeout(() => {
        spotExitRef.current = null;
        setExitingSpotlight(null);
      }, 250);
    },
    [spotlightConfig]
  );

  const handleNavHome = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setPage('home');
    if (step === 'spot-home') {
      playMoraSound('complete');
      finishSpotlightSmooth(() => {
        setStep('complete');
        setShowCompleteCard(true);
      });
    } else {
      playMoraSound('tap');
    }
  }, [step, finishSpotlightSmooth]);

  const handleSkipTour = useCallback(() => {
    playMoraSound('tap');
    if (onSkip) {
      onSkip();
      return;
    }
    if (step === 'welcome' || step === 'smart-practice') {
      leaveIntroSmooth(() => {
        setPage('home');
        setStep('complete');
        setShowCompleteCard(true);
      });
      return;
    }
    finishSpotlightSmooth(() => {
      setPage('home');
      setStep('complete');
      setShowCompleteCard(true);
    });
  }, [step, leaveIntroSmooth, finishSpotlightSmooth]);

  const stoneOffsets = [
    'translate-x-0',
    'translate-x-7 sm:translate-x-10',
    'translate-x-0',
    '-translate-x-7 sm:-translate-x-10'
  ] as const;

  const isIntroOpen = step === 'welcome' || step === 'smart-practice';
  const activeSpotlight = spotlightConfig ?? exitingSpotlight;
  const isSpotlightActive = Boolean(spotlightConfig);

  return (
    <div className="min-h-[calc(100vh-48px)] bg-[#FFFFFF] text-[#140404] relative pb-24">
      {/* Lightweight Feedback Toast (floats near top while spotlight card occupies bottom) */}
      {toast ? (
        <div
          role="status"
          className={`${
            isSpotlightActive
              ? 'mora-toast-top top-[62px]'
              : 'mora-toast bottom-6'
          } fixed left-1/2 z-[70] pl-2 pr-4 py-2 rounded-[54px] bg-white text-[#140404] text-xs font-semibold shadow-[0_10px_28px_rgba(20,4,4,0.14)] border border-[rgba(20,4,4,0.08)] flex items-center gap-2 whitespace-nowrap`}
        >
          <span className="w-5 h-5 rounded-full bg-[#EAFAEE] text-[#008A5E] flex items-center justify-center flex-shrink-0">
            <Check className="w-3 h-3 stroke-[3]" />
          </span>
          <span>{toast}</span>
        </div>
      ) : null}

      {/* ===============================================================
          WELCOME (DROP-IN MASCOT) & MINIMAL SMART PRACTICE CONCEPT MODAL
      =============================================================== */}
      {isIntroOpen ? (
        <div
          className={`${
            introExiting ? 'mora-backdrop-out pointer-events-none' : 'mora-backdrop-in'
          } fixed inset-0 top-12 z-[65] backdrop-blur-[6px] flex items-center justify-center p-4`}
          style={{ backgroundColor: 'rgba(20, 4, 4, 0.36)' }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={step === 'welcome' ? 'Welcome to MORA' : 'Smart Practice overview'}
            className={`${
              introExiting ? 'mora-modal-exit' : 'mora-modal-arrive'
            } relative w-full max-w-[492px] rounded-[32px] bg-white border border-[rgba(20,4,4,0.08)] shadow-[0_28px_72px_rgba(20,4,4,0.2)] px-7 sm:px-10 pt-8 pb-7 text-center overflow-hidden`}
          >
            {/* Subtle skip button */}
            <button
              type="button"
              onClick={handleSkipTour}
              className="absolute top-5 right-5 px-3 py-1 rounded-[54px] text-[12px] font-medium text-[rgba(20,4,4,0.44)] hover:text-[#140404] hover:bg-[#F5F6F8] transition-colors cursor-pointer"
            >
              Skip
            </button>

            {step === 'welcome' ? (
              <div key="slide-welcome" className="flex flex-col items-center">
                {/* Animated Drop-Onto-Platform Mascot Stage */}
                <button
                  type="button"
                  onClick={() => {
                    unlockMoraAudio();
                    setDropKey((k) => k + 1);
                  }}
                  title="Replay bounce"
                  aria-label="Replay Januda Ayya landing animation"
                  className="relative h-[156px] w-full flex flex-col items-center justify-end pb-3 cursor-pointer focus:outline-none select-none"
                >
                  {/* Ambient radial aura */}
                  <div
                    aria-hidden="true"
                    className="absolute bottom-4 w-44 h-28 rounded-full pointer-events-none"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(124, 58, 237, 0.12) 0%, rgba(30, 168, 70, 0.06) 52%, transparent 74%)'
                    }}
                  />

                  {/* Expanding emerald impact ripple synced with touch-down */}
                  <span
                    key={`ring-${dropKey}`}
                    aria-hidden="true"
                    className="mora-impact-ring absolute bottom-4 w-36 h-8 rounded-full border-2 border-[#2ac852]/70 pointer-events-none"
                  />

                  {/* Mascot falling with squash-and-stretch bounce, then waving */}
                  <div
                    key={`drop-${dropKey}`}
                    className="mora-mascot-drop relative z-20 -mb-2 origin-bottom"
                  >
                    <div className={welcomePhase === 'ready' ? 'mora-float-gentle' : ''}>
                      <JanudaMascot
                        className="w-[96px] h-[96px]"
                        showShadow={false}
                        waving={welcomePhase !== 'drop'}
                        happy={welcomePhase === 'ready'}
                      />
                    </div>
                  </div>

                  {/* Layered 3D landing platform */}
                  <div
                    key={`plat-${dropKey}`}
                    aria-hidden="true"
                    className="mora-platform-bump relative z-10 flex items-center justify-center"
                  >
                    <div className="relative w-40 h-7 rounded-[50%] bg-[#EEF1F5] border border-[#DCE1E8] shadow-[0_6px_0_#D8DEE6,0_14px_24px_rgba(20,4,4,0.1)] flex items-center justify-center">
                      <span
                        key={`shad-${dropKey}`}
                        className="mora-drop-shadow w-16 h-2.5 rounded-full bg-[#140404]/18"
                      />
                    </div>
                  </div>
                </button>

                {/* Copy & Controls smoothly appear after landing + wave */}
                <div
                  className={`mt-4 flex flex-col items-center transition-all duration-500 ease-out ${
                    welcomePhase === 'ready'
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-3 pointer-events-none'
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[54px] bg-[#F0FBF4] border border-[#D4F5DD] text-[#008A5E] text-[11px] font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1EA846]" />
                    <span>UoM Faculty of Engineering</span>
                  </span>

                  <h1 className="mt-3.5 text-[28px] sm:text-[32px] font-bold tracking-[-0.75px] leading-[1.12] text-[#140404]">
                    {cleanName ? `Welcome to MORA, ${cleanName}` : 'Welcome to MORA'}
                  </h1>

                  <p className="mt-2.5 text-[15px] leading-[1.62] text-[rgba(20,4,4,0.68)] max-w-[372px]">
                    Interactive past papers, focused topic drills, and{' '}
                    <span className="font-semibold text-[#140404]">Januda Ayya</span> ready
                    whenever you get stuck.
                  </p>

                  <div className="mt-6 w-full sm:w-auto flex flex-col sm:flex-row items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        playMoraSound('step');
                        setStep('smart-practice');
                      }}
                      className="group w-full sm:w-auto px-7 h-12 rounded-[54px] bg-[#140404] hover:bg-[#231414] active:scale-[0.985] text-white text-[14px] font-semibold inline-flex items-center justify-center gap-2 shadow-[0_10px_24px_rgba(20,4,4,0.16)] transition-all cursor-pointer whitespace-nowrap"
                    >
                      <span>Get started</span>
                      <ArrowRight className="w-4 h-4 text-[#2ac852] transition-transform duration-150 group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div key="slide-smart" className="mora-slide-card flex flex-col items-center">
                {/* Clean, Minimal Smart Practice Concept Diagram */}
                <div className="relative h-[156px] w-full flex flex-col items-center justify-center gap-5 select-none">
                  {/* Subtle pastel radial backdrop matching MORA's Smart Practice palette */}
                  <div
                    aria-hidden="true"
                    className="absolute w-52 h-28 rounded-full pointer-events-none blur-2xl opacity-55"
                    style={{
                      background:
                        'linear-gradient(90deg, rgba(244,114,182,0.22) 0%, rgba(139,92,246,0.24) 50%, rgba(52,211,153,0.22) 100%)'
                    }}
                  />

                  {/* Inputs flowing into the Smart Practice hub */}
                  <div className="relative z-10 flex items-center justify-center gap-1.5 sm:gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[54px] bg-[#FFF5F7] border border-[#FBCFE0] text-[#BE185D] text-[11.5px] font-semibold whitespace-nowrap">
                      <span className="w-4 h-4 rounded-full bg-[#FFE4EC] flex items-center justify-center text-[9.5px] font-bold">
                        ✕
                      </span>
                      <span>Missed Qs</span>
                    </span>

                    <svg width="28" height="10" viewBox="0 0 28 10" fill="none" aria-hidden="true">
                      <path
                        d="M1 5H27"
                        stroke="#D8B4FE"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeDasharray="4 4"
                        className="mora-dash-flow"
                      />
                    </svg>

                    <span
                      className="w-12 h-12 rounded-2xl flex items-center justify-center border border-[#E4D9FF] shadow-[0_8px_22px_rgba(124,58,237,0.16)] flex-shrink-0"
                      style={{
                        background:
                          'linear-gradient(135deg, #EEF2FF 0%, #F5ECFF 52%, #FFF1F6 100%)'
                      }}
                    >
                      <Sparkles className="w-5 h-5 text-[#7C3AED]" />
                    </span>

                    <svg width="28" height="10" viewBox="0 0 28 10" fill="none" aria-hidden="true">
                      <path
                        d="M27 5H1"
                        stroke="#A7F3D0"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeDasharray="4 4"
                        className="mora-dash-flow"
                      />
                    </svg>

                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[54px] bg-[#F0FBF4] border border-[#C6EED2] text-[#008A5E] text-[11.5px] font-semibold whitespace-nowrap">
                      <span className="w-4 h-4 rounded-full bg-[#DCF7E5] flex items-center justify-center text-[9.5px] font-bold">
                        ✓
                      </span>
                      <span>Right Qs</span>
                    </span>
                  </div>

                  {/* Animated 5-Card Blended Session Queue */}
                  <div
                    className="relative z-10 flex items-center justify-center gap-2"
                    aria-label="Adaptive mixed queue preview"
                  >
                    {SMART_QUEUE_SAMPLE.map((kind, idx) => {
                      const active = idx === mixFocusIdx;
                      const isWeak = kind === 'weak';
                      return (
                        <div
                          key={idx}
                          className={`w-10 h-11 rounded-xl border flex flex-col items-center justify-center gap-0.5 transition-all duration-300 ${
                            isWeak
                              ? active
                                ? 'bg-[#FFF1F5] border-[#EC4899] text-[#BE185D] -translate-y-1.5 scale-110 shadow-[0_8px_18px_rgba(236,72,153,0.2)]'
                                : 'bg-white border-[#F6D3DF] text-[#BE185D]/75'
                              : active
                                ? 'bg-[#EEFBF2] border-[#1EA846] text-[#008A5E] -translate-y-1.5 scale-110 shadow-[0_8px_18px_rgba(30,168,70,0.2)]'
                                : 'bg-white border-[#D6EFE0] text-[#008A5E]/75'
                          }`}
                        >
                          <span className="text-[11px] font-bold leading-none">
                            {isWeak ? '✕' : '✓'}
                          </span>
                          <span className="text-[8.5px] font-semibold opacity-70">Q{idx + 1}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Concise Concept Copy */}
                <span className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-[54px] bg-[#F5F1FF] border border-[#E5DBFF] text-[#6D28D9] text-[11px] font-semibold">
                  <Sparkles className="w-3 h-3" />
                  <span>Smart Practice</span>
                </span>

                <h2 className="mt-3.5 text-[26px] sm:text-[30px] font-bold tracking-[-0.7px] leading-[1.15] text-[#140404]">
                  Turn weak spots into strengths
                </h2>

                <p className="mt-2.5 text-[15px] leading-[1.62] text-[rgba(20,4,4,0.68)] max-w-[376px]">
                  Smart Practice mixes questions you got wrong back in with ones you already know —
                  so tricky topics stick without boring repetition.
                </p>

                <div className="mt-6 w-full flex items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      playMoraSound('tap');
                      setStep('welcome');
                    }}
                    className="h-12 px-5 rounded-[54px] bg-white border border-[#E2E4E9] hover:border-[#140404] text-[13.5px] font-semibold text-[#140404] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playMoraSound('step');
                      leaveIntroSmooth(() => {
                        setPage('home');
                        setStep('spot-modules');
                      });
                    }}
                    className="group flex-1 sm:flex-initial h-12 px-6 rounded-[54px] bg-[#140404] hover:bg-[#231414] active:scale-[0.985] text-white text-[14px] font-semibold inline-flex items-center justify-center gap-2 shadow-[0_10px_24px_rgba(20,4,4,0.16)] transition-all cursor-pointer whitespace-nowrap"
                  >
                    <span>Show me around</span>
                    <ArrowRight className="w-4 h-4 text-[#2ac852] transition-transform duration-150 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            )}

            {/* Minimal Twin Slide Indicators */}
            <div className="mt-6 flex items-center justify-center gap-1.5" aria-hidden="true">
              <span
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  step === 'welcome' ? 'w-5 bg-[#140404]' : 'w-1.5 bg-[#E2E4E9]'
                }`}
              />
              <span
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  step === 'smart-practice' ? 'w-5 bg-[#140404]' : 'w-1.5 bg-[#E2E4E9]'
                }`}
              />
            </div>
          </div>
        </div>
      ) : null}

      {/* Interactive Darkened Spotlight Overlay (Steps 1–8) */}
      {activeSpotlight ? (
        <SpotlightOverlay
          {...activeSpotlight}
          exiting={!spotlightConfig && Boolean(exitingSpotlight)}
          onSkip={handleSkipTour}
        />
      ) : null}

      {/* ===============================================================
          STICKY MORA TOP NAVIGATION BAR
      =============================================================== */}
      <header className="sticky top-12 z-40 h-16 bg-white/95 backdrop-blur-md border-b border-[rgba(0,0,0,0.06)]">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-6 h-full flex items-center justify-between gap-4">
          <div className="flex items-center gap-6 sm:gap-10 h-full">
            <button
              type="button"
              onClick={handleNavHome}
              className="flex items-center cursor-pointer flex-shrink-0"
            >
              <MoraShieldLogo className="h-7 w-auto" />
            </button>

            <nav className="flex items-center gap-2 sm:gap-3 h-full" aria-label="Primary">
              <button
                type="button"
                data-tour="nav-home"
                onClick={handleNavHome}
                className={`relative px-3.5 py-2 rounded-[54px] flex items-center gap-2 text-sm font-medium transition-colors cursor-pointer ${
                  page === 'home'
                    ? 'text-[#140404] font-semibold bg-[#F5F6F8]'
                    : 'text-[rgba(0,0,0,0.52)] hover:text-[#140404] hover:bg-[#F8F9FA]'
                }`}
              >
                <Home className="w-4 h-4" />
                <span>Home</span>
                {step === 'spot-home' && pointerReady ? (
                  <InlineClickCursor className="-bottom-4 -right-2" />
                ) : null}
              </button>

              <button
                type="button"
                data-tour="nav-modules"
                onClick={handleNavModules}
                className={`relative px-3.5 py-2 rounded-[54px] flex items-center gap-2 text-sm font-medium transition-colors cursor-pointer ${
                  page !== 'home'
                    ? 'text-[#140404] font-semibold bg-[#F5F6F8]'
                    : 'text-[rgba(0,0,0,0.52)] hover:text-[#140404] hover:bg-[#F8F9FA]'
                }`}
              >
                <Layers className="w-4 h-4" />
                <span>Modules</span>
                {step === 'spot-modules' && pointerReady ? (
                  <InlineClickCursor className="-bottom-4 -right-2" />
                ) : null}
              </button>

              <button
                type="button"
                onClick={() => notify('Your profile, stats & leaderboards live here')}
                className="hidden sm:flex px-3.5 py-2 rounded-[54px] items-center gap-2 text-sm font-medium text-[rgba(0,0,0,0.52)] hover:text-[#140404] hover:bg-[#F8F9FA] transition-colors cursor-pointer"
              >
                <User className="w-4 h-4" />
                <span>You</span>
              </button>
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => notify('Install MORA app')}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-[54px] border border-[rgba(0,0,0,0.12)] hover:border-[#140404] text-xs font-medium text-[#140404] transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Install</span>
            </button>
            <button
              type="button"
              onClick={() => notify('Menu opened')}
              aria-label="Open menu"
              className="w-9 h-9 rounded-full border border-transparent hover:border-[rgba(0,0,0,0.12)] flex items-center justify-center text-[#140404] transition-colors cursor-pointer"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* ===============================================================
          PAGE 1: HOME (WITH REDESIGNED "YOUR NEXT PRACTICE STARTS HERE")
      =============================================================== */}
      {page === 'home' ? (
        <main className="mora-page-fade max-w-[1120px] mx-auto px-5 sm:px-8 pt-8 sm:pt-10 space-y-6">
          {/* Clean Tour Completion Banner */}
          {step === 'complete' && showCompleteCard ? (
            <div className="mora-popup-in rounded-2xl bg-[#F3FCF6] border border-[#C6EED2] px-4 sm:px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <CheckCircle2 className="w-5 h-5 text-[#1EA846] flex-shrink-0" />
                <div className="min-w-0">
                  <div className="text-[13.5px] font-semibold text-[#140404]">
                    App tour complete — you&rsquo;re ready to explore MORA!
                  </div>
                  <div className="text-[12px] text-[rgba(20,4,4,0.56)]">
                    {enrolledIds.length > 0
                      ? `${enrolledIds.length} ${enrolledIds.length === 1 ? 'module' : 'modules'} added under Modules.`
                      : 'Open Modules any time to enrol in your subjects.'}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                {onSwitchToQuizDemo ? (
                  <button
                    type="button"
                    onClick={onSwitchToQuizDemo}
                    className="px-4 py-2 rounded-[54px] bg-white border border-[#DCE1E7] hover:border-[#140404] text-[#140404] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <span>Try First Quiz Demo</span>
                  </button>
                ) : null}
                {onFinish ? (
                  <button
                    type="button"
                    onClick={onFinish}
                    className="px-4 py-2 rounded-[54px] bg-[#140404] hover:bg-[#231414] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <span>Start exploring</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#2ac852]" />
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={() => (onFinish ? onFinish() : setShowCompleteCard(false))}
                  aria-label="Dismiss completion banner"
                  className="w-8 h-8 rounded-full hover:bg-[#DCF5E3] flex items-center justify-center text-[#008A5E] cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : null}

          <h1 className="text-[26px] sm:text-[30px] font-bold tracking-[-0.6px] text-[#140404] flex items-center gap-2.5">
            <span>{cleanName ? `Welcome back, ${cleanName}.` : 'Welcome back.'}</span>
            <span role="img" aria-label="Waving hand" className="text-[24px] sm:text-[27px]">
              👋
            </span>
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Column: Streak & Activity Summary Card */}
            <aside className="lg:col-span-4 rounded-[26px] bg-[#FFFFFF] border border-[#EAECEF] p-6 sm:p-7 flex flex-col justify-between gap-7">
              <div className="space-y-6">
                <div className="flex items-center gap-3.5">
                  <span className="text-[46px] font-extrabold leading-none tracking-[-2px] text-[#140404] tabular-nums">
                    0
                  </span>
                  <div className="leading-tight">
                    <div className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#140404]">
                      Day streak
                    </div>
                    <div className="text-[11px] font-medium uppercase tracking-[0.04em] text-[rgba(20,4,4,0.48)] mt-0.5">
                      Keep it up!
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-7 gap-1.5 text-center">
                  {WEEKDAYS.map((day, idx) => (
                    <div key={`${day}-${idx}`} className="flex flex-col items-center gap-2">
                      <span className="text-[10px] font-semibold text-[rgba(20,4,4,0.52)]">
                        {day}
                      </span>
                      <span className="w-7 h-7 rounded-full bg-[#F1F3F6] flex items-center justify-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#CBD2DC]" />
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-3 pt-1" aria-hidden="true">
                  <span className="flex-1 h-px bg-[#F0F1F4]" />
                  <span className="flex flex-col gap-[2.5px] w-3.5">
                    <span className="h-[1.5px] rounded-full bg-[#D7DCE3]" />
                    <span className="h-[1.5px] rounded-full bg-[#D7DCE3]" />
                    <span className="h-[1.5px] rounded-full bg-[#D7DCE3]" />
                  </span>
                  <span className="flex-1 h-px bg-[#F0F1F4]" />
                </div>

                <div className="flex items-center gap-3.5">
                  <span className="w-11 h-11 rounded-2xl bg-[#EEF2FF] text-[#2F5BFF] flex items-center justify-center flex-shrink-0">
                    <BarChart2 className="w-5 h-5 stroke-[2.3]" />
                  </span>
                  <div className="flex-1 h-2.5 rounded-full bg-[#F1F3F6]" />
                </div>

                <div className="flex items-center justify-between gap-4 pt-1">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-xl bg-[#FFFBEB] text-[#EAB308] flex items-center justify-center flex-shrink-0">
                      <Lightbulb className="w-5 h-5 fill-[#FDE047] stroke-[#B45309] stroke-[1.7]" />
                    </span>
                    <div className="leading-tight">
                      <div className="text-[20px] font-extrabold text-[#140404] tabular-nums leading-none">
                        0
                      </div>
                      <div className="text-[9.5px] font-bold uppercase tracking-[0.06em] text-[rgba(20,4,4,0.48)] mt-1">
                        Questions
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 text-right">
                    <div className="leading-tight">
                      <div className="text-[20px] font-extrabold text-[#140404] leading-none">
                        &mdash;
                      </div>
                      <div className="text-[9.5px] font-bold uppercase tracking-[0.06em] text-[rgba(20,4,4,0.48)] mt-1">
                        Accuracy
                      </div>
                    </div>
                    <AccuracyTargetGlyph />
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => notify('Activity history opens here')}
                className="group w-full py-2.5 px-4 rounded-xl bg-[#F8F9FB] hover:bg-[#F1F3F6] border border-[#EAECEF] text-[12.5px] font-semibold text-[#140404] inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>View activity</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
              </button>
            </aside>

            {/* Right Column: New Redesigned "Your next practice starts here" Card */}
            <div className="lg:col-span-8">
              <NextPracticeEmptyCard
                onChooseModules={handleOpenAddModules}
                onSelectSemester={(label) => {
                  handleOpenAddModules();
                  notify(`Showing ${label}`);
                }}
              />
            </div>
          </div>
        </main>
      ) : null}

      {/* ===============================================================
          PAGE 2: MY MODULES
      =============================================================== */}
      {page === 'modules' ? (
        <main className="mora-page-fade max-w-[1060px] mx-auto px-5 sm:px-6 pt-9 space-y-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-[28px] sm:text-[32px] font-semibold tracking-[-0.6px] text-[#140404]">
                My Modules
              </h1>
              <p className="text-xs sm:text-sm text-[rgba(0,0,0,0.48)] mt-0.5 tabular-nums">
                {enrolledModules.length === 0
                  ? 'No modules enrolled yet'
                  : `${enrolledModules.length} ${enrolledModules.length === 1 ? 'module' : 'modules'} · Semester 1`}
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => notify('Edit mode lets you remove modules')}
                className="px-5 py-2.5 rounded-[54px] bg-white border border-[rgba(0,0,0,0.14)] hover:border-[#140404] text-sm font-medium text-[#140404] transition-colors cursor-pointer"
              >
                Edit
              </button>
              <button
                type="button"
                data-tour="btn-add-modules"
                onClick={handleOpenAddModules}
                className={`relative px-5 py-2.5 rounded-[54px] bg-[#140404] hover:bg-[#221313] text-white text-sm font-semibold inline-flex items-center gap-2 shadow-[0_6px_18px_rgba(20,4,4,0.12)] transition-all cursor-pointer ${
                  step === 'spot-add-modules' && pointerReady ? 'mora-add-pulse' : ''
                }`}
              >
                <Plus className="w-4 h-4 stroke-[2.6] text-[#2ac852]" />
                <span>Add modules</span>
                {step === 'spot-add-modules' && pointerReady ? (
                  <InlineClickCursor className="-bottom-4 -right-2" />
                ) : null}
              </button>
            </div>
          </div>

          {enrolledModules.length === 0 ? (
            <div className="rounded-[24px] border-[1.5px] border-dashed border-[#DDE1E7] bg-[#FAFAFB] px-6 py-16 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-white border border-[#EAECEF] mx-auto flex items-center justify-center text-[#008A5E]">
                <Layers className="w-5 h-5" />
              </div>
              <h2 className="text-[17px] font-semibold text-[#140404]">No modules added yet</h2>
              <p className="text-sm text-[rgba(20,4,4,0.52)] max-w-[320px] mx-auto">
                Click <span className="font-semibold text-[#140404]">+ Add modules</span> above to
                enrol in your Semester 1 subjects.
              </p>
            </div>
          ) : (
            <section className="space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-[54px] bg-[#140404] text-white">
                  S1
                </span>
                <h2 className="text-[15.5px] font-semibold text-[#140404]">Semester 1</h2>
                <span className="text-xs text-[rgba(0,0,0,0.45)] tabular-nums">
                  {enrolledModules.length}
                </span>
              </div>

              <div
                data-tour="enrolled-modules-grid"
                className={`grid grid-cols-1 gap-4 ${
                  step === 'spot-open-module' && enrolledModules.length === 2
                    ? 'sm:grid-cols-2 max-w-[680px]'
                    : 'sm:grid-cols-2 lg:grid-cols-3'
                }`}
              >
                {enrolledModules.map((mod, idx) => (
                  <button
                    key={mod.id}
                    type="button"
                    data-tour={idx === 0 ? 'first-module-card' : undefined}
                    onClick={() => handleOpenModule(mod.id)}
                    style={{ animationDelay: `${idx * 60}ms` }}
                    className="mora-step-up group text-left rounded-[20px] bg-white border border-[rgba(0,0,0,0.09)] hover:border-[rgba(0,0,0,0.26)] hover:shadow-[0_10px_24px_rgba(20,4,4,0.06)] p-5 flex flex-col justify-between gap-4 transition-all cursor-pointer min-w-0"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className="w-11 h-11 rounded-2xl flex items-center justify-center border flex-shrink-0"
                        style={{
                          backgroundColor: mod.softBg,
                          borderColor: `${mod.accent}2E`
                        }}
                      >
                        <ModuleIcon id={mod.id} className="w-5 h-5" style={{ color: mod.accent }} />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-[16px] font-semibold tracking-[-0.25px] text-[#140404] truncate">
                          {mod.name}
                        </h3>
                        <div className="text-[11.5px] font-mono text-[rgba(0,0,0,0.44)] mt-0.5">
                          {mod.code}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3.5 pt-1">
                      <div className="flex-1 h-1.5 bg-[#F2F2F2] rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{ width: '8%', backgroundColor: mod.accent }}
                        />
                      </div>
                      <span
                        style={{ backgroundColor: mod.softBg, color: mod.accent }}
                        className="relative px-3.5 py-1.5 rounded-[54px] text-xs font-semibold inline-flex items-center gap-1 flex-shrink-0"
                      >
                        <span>Practice</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                        {step === 'spot-open-module' && idx === 0 && pointerReady ? (
                          <InlineClickCursor className="-bottom-4 -right-2" />
                        ) : null}
                      </span>
                    </div>
                  </button>
                ))}

                {step !== 'spot-open-module' ? (
                  <button
                    type="button"
                    onClick={handleOpenAddModules}
                    className="rounded-[20px] bg-[#FAFAFA] hover:bg-[#F3F8F5] border-[1.5px] border-dashed border-[rgba(0,0,0,0.16)] hover:border-[#1EA846] p-5 flex items-center justify-center gap-2 text-sm font-medium text-[rgba(0,0,0,0.55)] hover:text-[#008A5E] transition-all cursor-pointer min-h-[118px]"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Browse more</span>
                  </button>
                ) : null}
              </div>
            </section>
          )}
        </main>
      ) : null}

      {/* ===============================================================
          PAGE 3: BROWSE MODULES (ADD SUBJECTS)
      =============================================================== */}
      {page === 'browse' ? (
        <main className="mora-page-fade max-w-[980px] mx-auto px-5 sm:px-6 pt-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-2">
              <button
                type="button"
                data-tour="btn-back-modules"
                onClick={handleReturnToMyModules}
                className={`relative inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[54px] border text-xs font-semibold transition-all cursor-pointer ${
                  step === 'spot-back-modules' && pointerReady
                    ? 'mora-add-pulse bg-[#F0FBF4] border-[#1EA846] text-[#008A5E]'
                    : step === 'spot-back-modules'
                      ? 'bg-[#F0FBF4] border-[#B6E8C6] text-[#008A5E]'
                      : 'bg-white border-[#E5E7EB] hover:border-[#140404] text-[rgba(20,4,4,0.68)] hover:text-[#140404]'
                }`}
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to My Modules</span>
                {step === 'spot-back-modules' && pointerReady ? (
                  <InlineClickCursor className="-bottom-4 -right-2" />
                ) : null}
              </button>

              <h1 className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.55px] text-[#140404] leading-tight">
                Browse Modules
              </h1>
            </div>

            <span className="px-4 py-2 rounded-[54px] bg-[#140404] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2">
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-white/20 text-white">
                S1
              </span>
              <span>Semester 1</span>
            </span>
          </div>

          <section
            data-tour="browse-module-area"
            className="rounded-[24px] bg-white border border-[#EAECEF] p-3.5 sm:p-4 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#F8FAF9] border border-[#EAECEF] px-4 py-2.5">
              <div className="text-sm font-semibold text-[#140404]">
                Semester 1{' '}
                <span className="text-xs font-normal text-[rgba(20,4,4,0.48)] ml-1">
                  &middot; {SEMESTER_1_MODULES.length} modules
                </span>
              </div>

              {step === 'spot-browse-add' ? (
                <span
                  className={`text-[12px] font-semibold px-3 py-1 rounded-[54px] transition-colors ${
                    enrolledIds.length > 0
                      ? 'bg-[#EAFAEE] text-[#007A52] border border-[#C6EED2]'
                      : 'bg-white text-[#374151] border border-[#E2E4E9]'
                  }`}
                >
                  {enrolledIds.length > 0
                    ? `${enrolledIds.length} added · press Continue below`
                    : 'Tap + Add on any subject'}
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    const allSelected = enrolledIds.length === SEMESTER_1_MODULES.length;
                    playMoraSound(allSelected ? 'remove' : 'add');
                    setEnrolledIds(allSelected ? [] : SEMESTER_1_MODULES.map((m) => m.id));
                    notify(allSelected ? 'Cleared Semester 1' : 'Joined all Semester 1 modules');
                  }}
                  className="px-3.5 py-1.5 rounded-[54px] bg-white border border-[#DCE1E7] hover:border-[#140404] text-xs font-semibold text-[#140404] cursor-pointer transition-colors"
                >
                  {enrolledIds.length === SEMESTER_1_MODULES.length ? 'Leave all' : 'Join all'}
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-3">
              {SEMESTER_1_MODULES.map((mod, idx) => {
                const isAdded = enrolledIds.includes(mod.id);
                const isSaving = savingId === mod.id;
                const showPulseCue =
                  step === 'spot-browse-add' &&
                  enrolledIds.length === 0 &&
                  idx === 0 &&
                  pointerReady;

                return (
                  <div
                    key={mod.id}
                    onClick={() => {
                      if (step === 'spot-browse-add') handleToggleModule(mod);
                    }}
                    className={`rounded-[18px] border px-4 py-3 flex items-center justify-between gap-3 transition-all duration-200 min-w-0 ${
                      isAdded
                        ? 'bg-[#F8FCF9] border-[#B6E8C6]'
                        : 'bg-white border-[#EAECEF] hover:border-[#CFD4DC]'
                    } ${step === 'spot-browse-add' ? 'cursor-pointer' : ''}`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center border flex-shrink-0"
                        style={{
                          backgroundColor: mod.softBg,
                          borderColor: `${mod.accent}2B`
                        }}
                      >
                        <ModuleIcon id={mod.id} className="w-[18px] h-[18px]" style={{ color: mod.accent }} />
                      </div>
                      <div className="min-w-0">
                        <h2 className="text-[14.5px] font-semibold text-[#140404] truncate">
                          {mod.name}
                        </h2>
                        <div className="text-[11px] font-mono text-[rgba(20,4,4,0.44)]">
                          {mod.code}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={Boolean(savingId)}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleToggleModule(mod);
                      }}
                      className={`relative px-3.5 py-1.5 rounded-[54px] text-xs font-semibold inline-flex items-center gap-1.5 transition-all cursor-pointer flex-shrink-0 whitespace-nowrap active:scale-95 ${
                        isSaving
                          ? 'bg-[#EEF0F3] text-[#6B7280] border border-transparent'
                          : isAdded
                            ? 'bg-white border border-[#D4D8E0] text-[#140404] hover:bg-[#FFF1EE] hover:border-[#E55F45]/40 hover:text-[#C43939]'
                            : 'bg-[#1EA846] hover:bg-[#17943B] text-white border border-transparent'
                      } ${showPulseCue ? 'mora-add-pulse' : ''}`}
                    >
                      {isSaving ? (
                        <span>Saving…</span>
                      ) : isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5 stroke-[2.8] text-[#1EA846]" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5 stroke-[2.6]" />
                          <span>Add</span>
                        </>
                      )}
                      {showPulseCue ? (
                        <InlineClickCursor className="-bottom-4 -right-1.5" />
                      ) : null}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        </main>
      ) : null}

      {/* ===============================================================
          PAGE 4: MODULE DETAIL (TOPIC MASTERY & EXAM ARCHIVES PREVIEW)
      =============================================================== */}
      {page === 'module-detail' ? (
        <main className="mora-page-fade max-w-[1060px] mx-auto px-5 sm:px-6 pt-6 space-y-4">
          <button
            type="button"
            onClick={handleReturnToMyModules}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[54px] bg-white border border-[#E5E7EB] hover:border-[#140404] text-xs font-semibold text-[rgba(20,4,4,0.68)] hover:text-[#140404] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to My Modules</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left Module Summary Card */}
            <aside className="lg:col-span-4 rounded-[24px] bg-white border border-[#EAECEF] p-5 sm:p-6 space-y-4">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center border"
                style={{
                  backgroundColor: activeModule.softBg,
                  borderColor: `${activeModule.accent}30`
                }}
              >
                <ModuleIcon
                  id={activeModule.id}
                  className="w-7 h-7"
                  style={{ color: activeModule.accent }}
                />
              </div>

              <div className="space-y-1.5">
                <span className="inline-block text-[11px] font-mono font-semibold text-[rgba(20,4,4,0.46)]">
                  {activeModule.code} &middot; Semester 1
                </span>
                <h1 className="text-[22px] sm:text-[24px] font-bold tracking-[-0.5px] text-[#140404] leading-tight">
                  {activeModule.name}
                </h1>
                <p className="text-[13px] leading-relaxed text-[rgba(20,4,4,0.56)]">
                  {activeModule.subtitle}
                </p>
              </div>

              <div className="pt-3 border-t border-[#F1F2F5] flex flex-wrap items-center gap-4 text-xs font-medium text-[rgba(20,4,4,0.62)]">
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-[#008A5E]" />
                  <span>{activeModule.topicCount} Topics</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-[#140404]" />
                  <span>{activeModule.paperCount} Complete papers</span>
                </span>
              </div>
            </aside>

            {/* Right Stepping-Stone Path & Exam Archives Preview Card */}
            <section
              data-tour="module-path-panel"
              className="lg:col-span-8 rounded-[24px] bg-white border border-[#EAECEF] p-4 sm:p-5 flex flex-col items-center space-y-3.5 overflow-visible"
            >
              {/* Segmented Switcher (interactive user click target for Topic Mastery / Exam Archives) */}
              <div
                role="tablist"
                aria-label="Module practice modes"
                className="relative z-20 inline-flex items-center p-1 rounded-[54px] bg-[#F5F6F8] border border-[#EAECEF]"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={moduleSubTab === 'mastery'}
                  data-tour="tab-topic-mastery"
                  onClick={() => handleSelectModuleTab('mastery')}
                  className={`relative px-5 py-1.5 rounded-[54px] text-xs sm:text-[13px] font-semibold transition-all duration-300 cursor-pointer ${
                    moduleSubTab === 'mastery'
                      ? step === 'spot-topic-mastery' && !pointerReady
                        ? 'bg-white text-[#007A52] shadow-sm ring-[1.5px] ring-[rgba(30,168,70,0.45)]'
                        : 'bg-white text-[#008A5E] shadow-sm'
                      : 'text-[rgba(20,4,4,0.52)] hover:text-[#140404]'
                  }`}
                >
                  Topic Mastery
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={moduleSubTab === 'archives'}
                  data-tour="tab-exam-archives"
                  onClick={() => handleSelectModuleTab('archives')}
                  className={`relative px-5 py-1.5 rounded-[54px] text-xs sm:text-[13px] font-semibold transition-all duration-300 cursor-pointer ${
                    moduleSubTab === 'archives'
                      ? step === 'spot-exam-archives'
                        ? 'bg-white text-[#140404] shadow-sm ring-[1.5px] ring-[rgba(20,4,4,0.2)]'
                        : 'bg-white text-[#140404] shadow-sm'
                      : step === 'spot-topic-mastery' && pointerReady
                        ? 'mora-add-pulse bg-white text-[#008A5E] ring-[1.5px] ring-[#1EA846]'
                        : 'text-[rgba(20,4,4,0.52)] hover:text-[#140404]'
                  }`}
                >
                  <span>Exam Archives</span>
                  {step === 'spot-topic-mastery' && pointerReady ? (
                    <InlineClickCursor className="-bottom-4 -right-2.5" />
                  ) : null}
                </button>
              </div>

              {moduleSubTab === 'mastery' ? (
                <div key="tab-mastery" className="mora-page-fade w-full flex flex-col items-center">
                  {/* Extra top padding guarantees the floating mascot is never clipped */}
                  <div className="w-full max-w-[360px] flex flex-col items-center pt-8 pb-1 px-4">
                    {displayedTopics.map((topic, idx) => {
                      const isSelected = idx === selectedTopicIdx;
                      const offsetClass = stoneOffsets[idx % stoneOffsets.length];
                      return (
                        <div key={topic.id} className="flex flex-col items-center w-full">
                          {idx > 0 ? (
                            <div
                              aria-hidden="true"
                              className="h-3.5 border-l-2 border-dashed border-[#D6DCE2]"
                            />
                          ) : null}

                          <button
                            type="button"
                            onClick={() => {
                              playMoraSound('tap');
                              setSelectedTopicIdx(idx);
                            }}
                            className={`group flex items-center gap-4 w-full max-w-[290px] cursor-pointer transition-transform duration-200 ${offsetClass}`}
                          >
                            <div className="relative flex items-center justify-center flex-shrink-0">
                              {isSelected ? (
                                <JanudaMascot
                                  className="w-[44px] h-[44px] absolute -top-8 z-10 mora-float-gentle"
                                  showSparkles={false}
                                  showShadow={false}
                                />
                              ) : null}
                              <div
                                className={`w-[58px] h-[34px] rounded-[50%] flex items-center justify-center border-2 transition-all ${
                                  isSelected
                                    ? 'bg-[#00996B] border-[#007D56] shadow-[0_4px_0_#006B49,0_8px_16px_rgba(0,138,94,0.22)] scale-105'
                                    : 'bg-[#E3F3ED] border-[#B8DDD0] shadow-[0_3px_0_#C2DDD4] group-hover:bg-[#D2ECE2]'
                                }`}
                              >
                                <BookOpen
                                  className={`w-3.5 h-3.5 ${
                                    isSelected ? 'text-white' : 'text-[#007D56]/75'
                                  }`}
                                />
                              </div>
                            </div>

                            <div className="text-left min-w-0 flex-1">
                              <div
                                className={`text-[13.5px] leading-snug truncate ${
                                  isSelected
                                    ? 'font-bold text-[#140404]'
                                    : 'font-medium text-[rgba(20,4,4,0.68)] group-hover:text-[#140404]'
                                }`}
                              >
                                {topic.name}
                              </div>
                              <div className="text-[11px] text-[rgba(20,4,4,0.45)] tabular-nums">
                                {topic.questions} questions
                              </div>
                            </div>
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  {/* Read-only unit overview strip (no quiz launch in Demo 1) */}
                  <div className="mt-3.5 w-full rounded-2xl bg-[#F8FAF9] border border-[#E6ECE9] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
                    <div className="min-w-0 text-left">
                      <div className="text-[13.5px] font-bold text-[#140404] truncate">
                        {(displayedTopics[selectedTopicIdx] ?? displayedTopics[0])?.name}
                      </div>
                      <div className="text-[11.5px] text-[rgba(20,4,4,0.5)]">
                        Unit {selectedTopicIdx + 1} of {activeModule.topicCount} &middot; Tap any
                        stone to browse
                      </div>
                    </div>
                    <span className="px-3.5 py-1.5 rounded-[54px] bg-[#EAFAEE] border border-[#C6EED2] text-[#008A5E] text-xs font-semibold tabular-nums whitespace-nowrap flex-shrink-0 inline-flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>
                        {(displayedTopics[selectedTopicIdx] ?? displayedTopics[0])?.questions}{' '}
                        questions
                      </span>
                    </span>
                  </div>
                </div>
              ) : (
                <div key="tab-archives" className="mora-page-fade w-full flex flex-col">
                  <div className="w-full space-y-2 pt-1">
                    {displayedPapers.map((paper, idx) => {
                      const isSelected = idx === selectedPaperIdx;
                      return (
                        <button
                          key={paper.id}
                          type="button"
                          onClick={() => {
                            playMoraSound('tap');
                            setSelectedPaperIdx(idx);
                          }}
                          className={`w-full text-left rounded-2xl border px-4 py-3 flex items-center justify-between gap-3 transition-all cursor-pointer min-w-0 ${
                            isSelected
                              ? 'bg-[#F8FAF9] border-[#B6E8C6] shadow-[0_4px_12px_rgba(20,4,4,0.04)]'
                              : 'bg-white border-[#EAECEF] hover:border-[#D4D8E0]'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className="w-9 h-9 rounded-xl flex items-center justify-center border flex-shrink-0"
                              style={{
                                backgroundColor: activeModule.softBg,
                                borderColor: `${activeModule.accent}2B`
                              }}
                            >
                              <FileText
                                className="w-4 h-4"
                                style={{ color: activeModule.accent }}
                              />
                            </span>
                            <div className="min-w-0">
                              <div className="text-[13.5px] font-semibold text-[#140404] truncate">
                                {paper.label}
                              </div>
                              <div className="text-[11.5px] text-[rgba(20,4,4,0.48)] truncate">
                                {paper.detail}
                              </div>
                            </div>
                          </div>
                          <span
                            style={{
                              backgroundColor: isSelected ? activeModule.softBg : '#F5F6F8',
                              color: isSelected ? activeModule.accent : 'rgba(20,4,4,0.62)'
                            }}
                            className="px-3 py-1 rounded-[54px] text-xs font-semibold tabular-nums whitespace-nowrap flex-shrink-0"
                          >
                            {paper.questions} Qs
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Read-only paper overview strip (no quiz launch in Demo 1) */}
                  <div className="mt-3.5 w-full rounded-2xl bg-[#F8FAF9] border border-[#E6ECE9] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
                    <div className="min-w-0 text-left">
                      <div className="text-[13.5px] font-bold text-[#140404] truncate">
                        {activeModule.name} &middot;{' '}
                        {(displayedPapers[selectedPaperIdx] ?? displayedPapers[0])?.label}
                      </div>
                      <div className="text-[11.5px] text-[rgba(20,4,4,0.5)]">
                        {(displayedPapers[selectedPaperIdx] ?? displayedPapers[0])?.questions}{' '}
                        questions &middot; Full past paper
                      </div>
                    </div>
                    <span className="px-3.5 py-1.5 rounded-[54px] bg-white border border-[#DCE1E7] text-[#140404] text-xs font-semibold whitespace-nowrap flex-shrink-0">
                      Practice &amp; Exam modes
                    </span>
                  </div>
                </div>
              )}
            </section>
          </div>
        </main>
      ) : null}
    </div>
  );
};

// ============================================================================
// 5. DEMO 2 — HANDS-ON FIRST QUIZ WALKTHROUGH (USER-CLICKED WITH POINTER)
// ============================================================================

type QuizStage = 'demo' | 'loading' | 'real' | 'finished';
type PromptTone = 'emerald' | 'amber' | 'violet';

type GuidedQuizStepId =
  | 'q1-pick-wrong'
  | 'q1-check-wrong'
  | 'q1-retry'
  | 'q1-pick-right'
  | 'q1-check-right'
  | 'q1-open-why'
  | 'q1-continue'
  | 'q2-open-hint'
  | 'q2-next-hint'
  | 'q2-close-tutor'
  | 'q2-pick-wrong'
  | 'q2-check-wrong'
  | 'q2-open-help'
  | 'q2-ask-chip'
  | 'q2-typing'
  | 'q2-done';

interface GuidedStepMeta {
  chapter: number;
  targetId?: string;
  tone: PromptTone;
  badge: string;
  headline: string;
  subtext: string;
  cue: string;
  anchorX?: number;
  /** Reading pause in ms before the pulsing outline and tapping cursor appear */
  pointerDelayMs: number;
}

const DEMO_CHAPTERS = [
  { id: 'wrong', label: 'Wrong answer' },
  { id: 'explain', label: 'Explanation' },
  { id: 'hint', label: 'Hints' },
  { id: 'help', label: 'Get help' }
] as const;

const GUIDED_STEPS: Record<GuidedQuizStepId, GuidedStepMeta> = {
  'q1-pick-wrong': {
    chapter: 0,
    targetId: 'opt-A',
    tone: 'amber',
    badge: 'Step 1 · Try answering',
    headline: 'Select Option A first',
    subtext: 'Try a wrong answer to see how MORA gives calm, instant feedback.',
    cue: 'Click Option A',
    anchorX: 0.78,
    pointerDelayMs: 950
  },
  'q1-check-wrong': {
    chapter: 0,
    targetId: 'btn-check',
    tone: 'amber',
    badge: 'Step 2 · Instant check',
    headline: 'Check your answer',
    subtext: 'Submit your choice to see whether you got it right.',
    cue: 'Click Check',
    anchorX: 0.68,
    pointerDelayMs: 600
  },
  'q1-retry': {
    chapter: 0,
    targetId: 'btn-retry',
    tone: 'amber',
    badge: 'Step 3 · Second chance',
    headline: 'Give it another shot',
    subtext: 'Missed one? Notice Januda Ayya stays tucked away until you ask. Tap Try again.',
    cue: 'Click Try again',
    anchorX: 0.62,
    pointerDelayMs: 1750
  },
  'q1-pick-right': {
    chapter: 1,
    targetId: 'opt-D',
    tone: 'emerald',
    badge: 'Step 4 · Correct choice',
    headline: 'Now pick Option D',
    subtext: 'Dissolution is the continuation of swelling where chains separate in solvent.',
    cue: 'Click Option D',
    anchorX: 0.78,
    pointerDelayMs: 1000
  },
  'q1-check-right': {
    chapter: 1,
    targetId: 'btn-check',
    tone: 'emerald',
    badge: 'Step 5 · Earn XP',
    headline: 'Check your answer',
    subtext: 'Submit Option D to confirm it and score +15 XP.',
    cue: 'Click Check',
    anchorX: 0.68,
    pointerDelayMs: 600
  },
  'q1-open-why': {
    chapter: 1,
    targetId: 'btn-why',
    tone: 'violet',
    badge: 'Step 6 · Official walkthrough',
    headline: 'See why it is right',
    subtext: 'Tap Why? anytime to open Januda Ayya with the official explanation.',
    cue: 'Click Why?',
    anchorX: 0.62,
    pointerDelayMs: 1500
  },
  'q1-continue': {
    chapter: 1,
    targetId: 'btn-continue',
    tone: 'emerald',
    badge: 'Step 7 · Keep moving',
    headline: 'Read the walkthrough first',
    subtext: 'Januda Ayya breaks down the exact reason on the right. Continue to Question 2 when ready.',
    cue: 'Click Continue',
    anchorX: 0.65,
    pointerDelayMs: 2600
  },
  'q2-open-hint': {
    chapter: 2,
    targetId: 'btn-hint',
    tone: 'amber',
    badge: 'Step 8 · Yellow hints',
    headline: 'Ask for a hint first',
    subtext: 'Stuck before guessing? Clicking Hint opens Januda Ayya with a yellow clue card.',
    cue: 'Click Hint',
    anchorX: 0.64,
    pointerDelayMs: 1350
  },
  'q2-next-hint': {
    chapter: 2,
    targetId: 'btn-next-hint',
    tone: 'amber',
    badge: 'Step 9 · Step-by-step',
    headline: 'Read Hint 1, then unlock more',
    subtext: 'Hints reveal progressively so you still get the satisfaction of solving it yourself.',
    cue: 'Click Next hint',
    anchorX: 0.64,
    pointerDelayMs: 2400
  },
  'q2-close-tutor': {
    chapter: 2,
    targetId: 'btn-close-tutor',
    tone: 'violet',
    badge: 'Step 10 · Back to question',
    headline: 'Close Januda Ayya',
    subtext: 'Once both clues make sense, tuck the tutor sidebar away to pick an option.',
    cue: 'Click ×',
    anchorX: 0.55,
    pointerDelayMs: 2200
  },
  'q2-pick-wrong': {
    chapter: 3,
    targetId: 'opt-B',
    tone: 'amber',
    badge: 'Step 11 · Ask follow-ups',
    headline: 'Select Option B',
    subtext: 'Let’s test a wrong choice to see how Get help breaks down your mistake.',
    cue: 'Click Option B',
    anchorX: 0.78,
    pointerDelayMs: 1050
  },
  'q2-check-wrong': {
    chapter: 3,
    targetId: 'btn-check',
    tone: 'amber',
    badge: 'Step 12 · Check choice',
    headline: 'Check your answer',
    subtext: 'Submit Option B to unlock the Get help option below.',
    cue: 'Click Check',
    anchorX: 0.68,
    pointerDelayMs: 600
  },
  'q2-open-help': {
    chapter: 3,
    targetId: 'btn-get-help',
    tone: 'violet',
    badge: 'Step 13 · Stuck on a miss',
    headline: 'Open Get help',
    subtext: 'Tap Get help to summon Januda Ayya with quick follow-up questions.',
    cue: 'Click Get help',
    anchorX: 0.62,
    pointerDelayMs: 1600
  },
  'q2-ask-chip': {
    chapter: 3,
    targetId: 'chip-why-not',
    tone: 'violet',
    badge: 'Step 14 · One-tap tutor',
    headline: 'Ask “Why not my choice?”',
    subtext: 'Tap a quick prompt chip below the walkthrough — or type your own during real practice.',
    cue: 'Click chip',
    anchorX: 0.62,
    pointerDelayMs: 2200
  },
  'q2-typing': {
    chapter: 3,
    tone: 'violet',
    badge: 'Step 14 · Replying',
    headline: 'Januda Ayya is replying…',
    subtext: 'Reviewing why Option B is incorrect.',
    cue: '',
    pointerDelayMs: 0
  },
  'q2-done': {
    chapter: 3,
    tone: 'emerald',
    badge: 'Complete',
    headline: 'You are ready!',
    subtext: 'Jump into the real quiz.',
    cue: '',
    pointerDelayMs: 0
  }
};

const TONE_STYLES: Record<
  PromptTone,
  {
    ring: string;
    burst: string;
    border: string;
    badgeText: string;
    dot: string;
    cueBg: string;
    cueBorder: string;
    bar: string;
    halo: string;
  }
> = {
  emerald: {
    ring: 'rgba(30, 168, 70, 0.85)',
    burst: 'rgba(42, 200, 82, 0.55)',
    border: '#9CE2B7',
    badgeText: '#007A52',
    dot: '#1EA846',
    cueBg: '#EAFAEE',
    cueBorder: '#B6E8C6',
    bar: '#1EA846',
    halo: 'rgba(30, 168, 70, 0.11)'
  },
  amber: {
    ring: 'rgba(217, 155, 10, 0.9)',
    burst: 'rgba(245, 184, 29, 0.58)',
    border: '#E9CA6C',
    badgeText: '#7D5300',
    dot: '#D97706',
    cueBg: '#FFFBEB',
    cueBorder: '#EED17B',
    bar: '#E0A81E',
    halo: 'rgba(217, 155, 10, 0.13)'
  },
  violet: {
    ring: 'rgba(124, 58, 237, 0.88)',
    burst: 'rgba(139, 92, 246, 0.55)',
    border: '#CBB8FF',
    badgeText: '#5B21B6',
    dot: '#7C3AED',
    cueBg: '#F4EEFF',
    cueBorder: '#D4C2FF',
    bar: '#7C3AED',
    halo: 'rgba(124, 58, 237, 0.12)'
  }
};

interface ClickPromptPointerProps {
  stepKey: string;
  targetId?: string;
  tone: PromptTone;
  badge: string;
  headline: string;
  subtext: string;
  cue: string;
  anchorX?: number;
  pointerReady: boolean;
  pointerDelayMs: number;
  paceKey: string | null;
  nudgeKey: number;
}

/** Non-blocking animated target highlight, tapping mouse arrow & floating prompt card */
const ClickPromptPointer: React.FC<ClickPromptPointerProps> = ({
  stepKey,
  targetId,
  tone,
  badge,
  headline,
  subtext,
  cue,
  anchorX = 0.65,
  pointerReady,
  pointerDelayMs,
  paceKey,
  nudgeKey
}) => {
  const portalRoot = React.useContext(PortalRootContext);
  const [visible, setVisible] = useState<boolean>(false);

  const ringWrapRef = useRef<HTMLDivElement | null>(null);
  const pointerWrapRef = useRef<HTMLDivElement | null>(null);
  const cardWrapRef = useRef<HTMLDivElement | null>(null);
  const caretRef = useRef<HTMLDivElement | null>(null);

  const currRectRef = useRef<{ top: number; left: number; width: number; height: number } | null>(
    null
  );
  const morphRef = useRef<{
    from: { top: number; left: number; width: number; height: number };
    start: number;
    duration: number;
  } | null>(null);
  const rafRef = useRef<number | null>(null);

  const palette = TONE_STYLES[tone];

  const readEl = useCallback(() => {
    if (!targetId) return null;
    const el = (portalRoot || document).querySelector(`[data-quiz="${targetId}"]`) as HTMLElement | null;
    if (!el) return null;
    const r = el.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) return null;
    return {
      el,
      rect: { top: r.top, left: r.left, width: r.width, height: r.height },
      radius: window.getComputedStyle(el).borderRadius || '16px',
      inSidebar: Boolean(el.closest('aside'))
    };
  }, [targetId]);

  const paint = useCallback(
    (
      r: { top: number; left: number; width: number; height: number },
      radius: string,
      inSidebar: boolean
    ) => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const pad = 4;

      if (ringWrapRef.current) {
        const rs = ringWrapRef.current.style;
        rs.transform = `translate3d(${r.left - pad}px, ${r.top - pad}px, 0)`;
        rs.width = `${r.width + pad * 2}px`;
        rs.height = `${r.height + pad * 2}px`;
        rs.borderRadius = radius === '9999px' || radius === '54px' ? '9999px' : `calc(${radius} + 3px)`;
      }

      if (pointerWrapRef.current) {
        const px = Math.max(12, Math.min(vw - 26, r.left + r.width * anchorX));
        const py = Math.max(PREVIEW_BAR_H + 8, Math.min(vh - 28, r.top + r.height * 0.62));
        pointerWrapRef.current.style.transform = `translate3d(${px}px, ${py}px, 0)`;
      }

      if (cardWrapRef.current) {
        const cw = Math.min(334, vw - 24);
        if (cardWrapRef.current.style.width !== `${cw}px`) {
          cardWrapRef.current.style.width = `${cw}px`;
        }
        const ch = cardWrapRef.current.offsetHeight || 146;
        const bottom = r.top + r.height;
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const gap = 16;
        const minTop = PREVIEW_BAR_H + 54;

        let tx = Math.max(12, Math.min(vw - cw - 12, cx - cw / 2));
        let ty = bottom + gap;
        let side: 'top' | 'bottom' | 'right' = 'top';

        const asideEl = inSidebar ? ((portalRoot || document).querySelector('aside') as HTMLElement | null) : null;
        if (inSidebar && vw >= 1024 && asideEl) {
          const asideRect = asideEl.getBoundingClientRect();
          tx = Math.max(12, asideRect.left - cw - 16);
          ty = Math.max(minTop, Math.min(vh - ch - 16, cy - ch / 2));
          side = 'right';
        } else if (bottom + gap + ch <= vh - 12) {
          ty = bottom + gap;
          side = 'top';
        } else if (r.top - gap - ch >= minTop) {
          ty = r.top - gap - ch;
          side = 'bottom';
        } else {
          ty = Math.max(minTop, vh - ch - 14);
          side = 'bottom';
        }

        cardWrapRef.current.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;

        if (caretRef.current) {
          const cs = caretRef.current.style;
          const border = `1.5px solid ${palette.border}`;
          cs.top = '';
          cs.bottom = '';
          cs.left = '';
          cs.right = '';
          cs.borderTop = 'none';
          cs.borderRight = 'none';
          cs.borderBottom = 'none';
          cs.borderLeft = 'none';

          if (side === 'right') {
            cs.display = 'block';
            cs.right = '-7px';
            cs.top = `${Math.max(20, Math.min(ch - 20, cy - ty)) - 6}px`;
            cs.borderTop = border;
            cs.borderRight = border;
          } else if (side === 'top') {
            cs.display = 'block';
            cs.top = '-7px';
            cs.left = `${Math.max(22, Math.min(cw - 22, cx - tx)) - 6}px`;
            cs.borderTop = border;
            cs.borderLeft = border;
          } else {
            cs.display = 'block';
            cs.bottom = '-7px';
            cs.left = `${Math.max(22, Math.min(cw - 22, cx - tx)) - 6}px`;
            cs.borderBottom = border;
            cs.borderRight = border;
          }
        }
      }

      currRectRef.current = r;
    },
    [anchorX, palette.border]
  );

  useLayoutEffect(() => {
    const cancel = () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };

    if (!targetId) {
      cancel();
      setVisible(false);
      return;
    }

    const foundNow = readEl();
    if (foundNow) {
      const { el, rect } = foundNow;
      if (rect.top < PREVIEW_BAR_H + 56 || rect.top + rect.height > window.innerHeight - 16) {
        el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }

    const stepFrame = (now: number): boolean => {
      const info = readEl();
      if (!info) {
        setVisible(false);
        return false;
      }
      setVisible(true);
      const morph = morphRef.current;
      if (morph) {
        const rawT = Math.min(1, (now - morph.start) / morph.duration);
        const t = easeOutQuint(rawT);
        paint(
          {
            top: morph.from.top + (info.rect.top - morph.from.top) * t,
            left: morph.from.left + (info.rect.left - morph.from.left) * t,
            width: morph.from.width + (info.rect.width - morph.from.width) * t,
            height: morph.from.height + (info.rect.height - morph.from.height) * t
          },
          info.radius,
          info.inSidebar
        );
        if (rawT < 1) return true;
        morphRef.current = null;
      } else {
        paint(info.rect, info.radius, info.inSidebar);
      }
      return false;
    };

    const tick = (now: number) => {
      if (stepFrame(now)) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    if (foundNow) {
      setVisible(true);
      if (currRectRef.current) {
        paint(currRectRef.current, foundNow.radius, foundNow.inSidebar);
        morphRef.current = {
          from: { ...currRectRef.current },
          start: performance.now(),
          duration: 360
        };
      } else {
        paint(foundNow.rect, foundNow.radius, foundNow.inSidebar);
      }
      cancel();
      rafRef.current = window.requestAnimationFrame(tick);
    } else {
      // Retry shortly while animated sidebar or new hint mounts
      const retry = window.setTimeout(() => {
        const late = readEl();
        if (late) {
          setVisible(true);
          paint(late.rect, late.radius, late.inSidebar);
        }
      }, 120);
      return () => {
        cancel();
        window.clearTimeout(retry);
      };
    }

    const snapScroll = () => {
      if (morphRef.current) {
        morphRef.current = null;
        cancel();
      }
      const info = readEl();
      if (info) paint(info.rect, info.radius, info.inSidebar);
    };

    const sync = () => {
      const still = stepFrame(performance.now());
      if (still && rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener('wheel', snapScroll, { passive: true });
    window.addEventListener('touchmove', snapScroll, { passive: true });
    window.addEventListener('scroll', sync, { capture: true, passive: true });
    window.addEventListener('resize', sync, { passive: true });

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(sync);
      ro.observe(foundNow.el);
      if (cardWrapRef.current) ro.observe(cardWrapRef.current);
    }

    // Re-sync once sidebar entrance animation finishes
    const settleTimer = window.setTimeout(snapScroll, 380);

    return () => {
      cancel();
      window.clearTimeout(settleTimer);
      window.removeEventListener('wheel', snapScroll);
      window.removeEventListener('touchmove', snapScroll);
      window.removeEventListener('scroll', sync, { capture: true });
      window.removeEventListener('resize', sync);
      ro?.disconnect();
    };
  }, [targetId, stepKey, pointerReady, readEl, paint]);

  const node = (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[58] pointer-events-none transition-opacity duration-200 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
      style={{
        fontFamily:
          '"Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
      }}
    >
      {/* Pulsing highlight outline hugging the target button (fades in after reading pause) */}
      <div
        ref={ringWrapRef}
        className="fixed top-0 left-0 will-change-transform"
        style={{ borderRadius: '18px' }}
      >
        <div
          className={`w-full h-full transition-all duration-300 ease-out ${
            pointerReady ? 'opacity-100 scale-100' : 'opacity-0 scale-[0.985]'
          }`}
          style={{ borderRadius: 'inherit' }}
        >
          <div
            className="mora-ring-pulse w-full h-full"
            style={{
              borderRadius: 'inherit',
              border: `2.5px solid ${palette.ring}`,
              boxShadow: `0 0 0 4px ${palette.burst.replace(/0\.\d+\)/, '0.18)')}`
            }}
          />
        </div>
      </div>

      {/* Suggestive hovering & tapping pointer cursor (mounts softly after reading pause) */}
      <div ref={pointerWrapRef} className="fixed top-0 left-0 will-change-transform">
        {pointerReady ? (
          <span className="mora-cursor-enter block">
            <span
              className="mora-tap-burst absolute -top-2.5 -left-2.5 w-6 h-6 rounded-full"
              style={{ border: `2.5px solid ${palette.burst}`, animationDelay: '220ms' }}
            />
            <span
              className="mora-pointer-tap block origin-top-left"
              style={{ animationDelay: '220ms' }}
            >
              <svg
                width="28"
                height="32"
                viewBox="0 0 28 32"
                fill="none"
                className="drop-shadow-[0_6px_12px_rgba(20,4,4,0.34)]"
              >
                <path
                  d="M3 2L23.5 15.8L14.2 17.5L18.3 26.8L14.4 28.5L10.3 19.2L3.5 25.4L3 2Z"
                  fill="#140404"
                  stroke="#FFFFFF"
                  strokeWidth="2.3"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </span>
        ) : null}
      </div>

      {/* Larger, high-contrast floating instruction pop-up card */}
      <div ref={cardWrapRef} className="fixed top-0 left-0 will-change-transform">
        <div
          key={stepKey}
          className="mora-popup-in relative rounded-2xl bg-white p-4 sm:p-[18px]"
          style={{
            border: `1.5px solid ${palette.border}`,
            boxShadow: `0 22px 54px rgba(20,4,4,0.22), 0 0 0 4px ${palette.halo}`
          }}
        >
          {/* Subtle reading-pace hairline that fills smoothly while pausing before the pointer appears */}
          {!pointerReady && pointerDelayMs > 0 && paceKey ? (
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] rounded-b-[15px] overflow-hidden z-10"
              style={{ backgroundColor: palette.cueBg }}
            >
              <div
                key={paceKey}
                className="mora-pace-fill h-full w-full"
                style={{
                  backgroundColor: palette.bar,
                  animationDuration: `${pointerDelayMs}ms`
                }}
              />
            </div>
          ) : null}

          <div
            ref={caretRef}
            className="absolute z-20 w-3 h-3 bg-white rotate-45 pointer-events-none"
          />
          <div
            className={`relative z-30 ${
              nudgeKey === 0
                ? ''
                : nudgeKey % 2 === 1
                  ? 'mora-nudge-shake-a'
                  : 'mora-nudge-shake-b'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-full bg-[#F3EEFF] border border-[#E6DCFF] flex items-center justify-center flex-shrink-0 overflow-hidden mt-0.5">
                <JanudaMascot
                  className="w-8 h-8 translate-y-[1px]"
                  showSparkles={false}
                  showShadow={false}
                />
              </div>
              <div className="min-w-0 flex-1">
                <span
                  className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[54px] text-[10.5px] font-bold uppercase tracking-[0.07em]"
                  style={{ backgroundColor: palette.cueBg, color: palette.badgeText }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0 animate-pulse"
                    style={{ backgroundColor: palette.dot }}
                  />
                  <span>{badge}</span>
                </span>
                <div className="text-[15.5px] sm:text-[16px] font-bold tracking-[-0.2px] text-[#140404] leading-snug mt-1.5">
                  {headline}
                </div>
                <p className="text-[13px] sm:text-[13.5px] text-[#374151] leading-[1.52] mt-1">
                  {subtext}
                </p>
                {cue ? (
                  <div className="mt-2.5 min-h-[26px] flex items-center">
                    {pointerReady ? (
                      <span
                        key="quiz-cue-ready"
                        className="mora-badge-pop inline-flex items-center px-3 py-0.5 rounded-[54px] text-[12px] font-semibold"
                        style={{
                          backgroundColor: palette.cueBg,
                          border: `1px solid ${palette.cueBorder}`,
                          color: palette.badgeText
                        }}
                      >
                        {cue}
                      </span>
                    ) : (
                      <span
                        key="quiz-cue-wait"
                        className="inline-flex items-center px-3 py-0.5 rounded-[54px] bg-[#F5F6F8] border border-[#E5E7EB] text-[11.5px] font-medium text-[#6B7280]"
                      >
                        Take a moment…
                      </span>
                    )}
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(node, portalRoot || document.body) : node;
};

export const FirstTimeQuizWalkthroughDemo: React.FC<{
  onFinish?: () => void;
  onSkip?: () => void;
}> = ({ onFinish }) => {
  const [stage, setStage] = useState<QuizStage>('demo');
  const [guidedId, setGuidedId] = useState<GuidedQuizStepId>('q1-pick-wrong');
  const [readyGuideKey, setReadyGuideKey] = useState<string | null>(null);
  const [showIntro, setShowIntro] = useState<boolean>(true);
  const [introExiting, setIntroExiting] = useState<boolean>(false);
  const [doneCardVisible, setDoneCardVisible] = useState<boolean>(false);
  const [nudgeKey, setNudgeKey] = useState<number>(0);

  // Active quiz state
  const [qIdx, setQIdx] = useState<number>(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [xpPop, setXpPop] = useState<boolean>(false);
  const [correctTotal, setCorrectTotal] = useState<number>(0);
  const [isFlagged, setIsFlagged] = useState<boolean>(false);

  // Januda Ayya panel state
  const [tutorOpen, setTutorOpen] = useState<boolean>(false);
  const [tutorClosing, setTutorClosing] = useState<boolean>(false);
  const [isHintOpen, setIsHintOpen] = useState<boolean>(false);
  const [revealedHints, setRevealedHints] = useState<number>(0);
  const [hintPulseKey, setHintPulseKey] = useState<number>(0);
  const [showWalkthroughCard, setShowWalkthroughCard] = useState<boolean>(false);
  const [messages, setMessages] = useState<TutorMessage[]>([]);
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [draft, setDraft] = useState<string>('');
  const [helpWith, setHelpWith] = useState<'anything' | 'hint' | 'concept'>('anything');

  // Timer, loader & toast state
  const [elapsedSec, setElapsedSec] = useState<number>(0);
  const [timerPaused, setTimerPaused] = useState<boolean>(false);
  const [loadPct, setLoadPct] = useState<number>(12);
  const [toast, setToast] = useState<string | null>(null);

  const tutorEndRef = useRef<HTMLDivElement | null>(null);
  const timersRef = useRef<number[]>([]);
  const toastTimerRef = useRef<number | null>(null);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      timersRef.current = timersRef.current.filter((t) => t !== id);
      fn();
    }, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  const clearScheduled = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => {
      clearScheduled();
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    };
  }, [clearScheduled]);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2200);
  }, []);

  const isDemo = stage === 'demo';
  const currentQ = DEMO_QUESTIONS[qIdx] ?? DEMO_QUESTIONS[0];
  const isCorrect = submitted && selectedId === currentQ.correctId;
  const activeGuide = GUIDED_STEPS[guidedId];
  const activeGuidePaceKey =
    isDemo && !showIntro && !tutorClosing && activeGuide.targetId ? guidedId : null;
  const guidePointerReady =
    !activeGuidePaceKey ||
    activeGuide.pointerDelayMs <= 0 ||
    readyGuideKey === activeGuidePaceKey;

  // Pause briefly on each guided quiz step so the user can read feedback, hints, or walkthroughs first
  useEffect(() => {
    if (!activeGuidePaceKey || activeGuide.pointerDelayMs <= 0) return;
    const id = window.setTimeout(
      () => setReadyGuideKey(activeGuidePaceKey),
      activeGuide.pointerDelayMs
    );
    return () => window.clearTimeout(id);
  }, [activeGuidePaceKey, activeGuide.pointerDelayMs]);

  const triggerGuideNudge = useCallback(() => {
    if (activeGuidePaceKey) setReadyGuideKey(activeGuidePaceKey);
    playMoraSound('nudge');
    setNudgeKey((k) => k + 1);
  }, [activeGuidePaceKey]);

  // Auto-scroll Januda Ayya thread when messages, hints, or walkthrough appear
  useEffect(() => {
    if (!tutorOpen) return;
    const t = window.setTimeout(() => {
      tutorEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }, 90);
    return () => window.clearTimeout(t);
  }, [tutorOpen, messages.length, isTyping, isHintOpen, revealedHints, showWalkthroughCard]);

  // Quiz timer ticks smoothly during real quiz mode
  useEffect(() => {
    if (stage !== 'real' || timerPaused) return;
    const id = window.setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [stage, timerPaused]);

  const resetQuestionVisuals = useCallback(() => {
    setSelectedId(null);
    setSubmitted(false);
    setXpPop(false);
    setIsFlagged(false);
    setTutorOpen(false);
    setTutorClosing(false);
    setIsHintOpen(false);
    setRevealedHints(0);
    setShowWalkthroughCard(false);
    setMessages([]);
    setIsTyping(false);
    setDraft('');
    setHelpWith('anything');
    setDoneCardVisible(false);
  }, []);

  const closeTutorSmooth = useCallback(
    (after?: () => void) => {
      if (!tutorOpen || tutorClosing) {
        after?.();
        return;
      }
      playMoraSound('tutor-close');
      setTutorClosing(true);
      schedule(() => {
        setTutorOpen(false);
        setTutorClosing(false);
        after?.();
      }, 240);
    },
    [tutorOpen, tutorClosing, schedule]
  );

  const dismissIntroSmooth = useCallback(
    (after?: () => void) => {
      setIntroExiting(true);
      schedule(() => {
        setIntroExiting(false);
        setShowIntro(false);
        after?.();
      }, 260);
    },
    [schedule]
  );

  /** Runs the authentic mascot loader transition straight into the live playable quiz */
  const startRealQuizLoader = useCallback(() => {
    clearScheduled();
    if (onFinish) {
      onFinish();
      return;
    }
    setShowIntro(false);
    setIntroExiting(false);
    resetQuestionVisuals();
    setQIdx(0);
    setCorrectTotal(0);
    setElapsedSec(0);
    setTimerPaused(false);
    setLoadPct(14);
    setStage('loading');

    schedule(() => setLoadPct(52), 260);
    schedule(() => setLoadPct(86), 620);
    schedule(() => setLoadPct(100), 940);
    schedule(() => {
      playMoraSound('step', { fromTimer: true });
      setStage('real');
    }, 1260);
  }, [clearScheduled, resetQuestionVisuals, schedule]);

  const handleReplayDemo = useCallback(() => {
    playMoraSound('tap');
    clearScheduled();
    resetQuestionVisuals();
    setQIdx(0);
    setElapsedSec(0);
    setReadyGuideKey(null);
    setGuidedId('q1-pick-wrong');
    setShowIntro(true);
    setIntroExiting(false);
    setStage('demo');
  }, [clearScheduled, resetQuestionVisuals]);

  /** Allows jumping cleanly between the 4 hands-on walkthrough chapters */
  const jumpToChapter = useCallback(
    (chapterIdx: number) => {
      playMoraSound('toggle');
      clearScheduled();
      setShowIntro(false);
      setIntroExiting(false);
      resetQuestionVisuals();
      setReadyGuideKey(null);
      setStage('demo');

      if (chapterIdx === 0) {
        setQIdx(0);
        setGuidedId('q1-pick-wrong');
      } else if (chapterIdx === 1) {
        setQIdx(0);
        setGuidedId('q1-pick-right');
      } else if (chapterIdx === 2) {
        setQIdx(1);
        setGuidedId('q2-open-hint');
      } else {
        setQIdx(1);
        setGuidedId('q2-pick-wrong');
      }
    },
    [clearScheduled, resetQuestionVisuals]
  );

  const handleSelectOption = (optId: string) => {
    if (submitted) return;
    if (isDemo) {
      if (guidedId === 'q1-pick-wrong' && optId === 'A') {
        playMoraSound('tap');
        setSelectedId('A');
        setGuidedId('q1-check-wrong');
      } else if (guidedId === 'q1-pick-right' && optId === 'D') {
        playMoraSound('tap');
        setSelectedId('D');
        setGuidedId('q1-check-right');
      } else if (guidedId === 'q2-pick-wrong' && optId === 'B') {
        playMoraSound('tap');
        setSelectedId('B');
        setGuidedId('q2-check-wrong');
      } else {
        triggerGuideNudge();
      }
      return;
    }
    playMoraSound('tap');
    setSelectedId(optId);
  };

  const handleCheck = () => {
    if (!selectedId || submitted) return;
    if (
      isDemo &&
      guidedId !== 'q1-check-wrong' &&
      guidedId !== 'q1-check-right' &&
      guidedId !== 'q2-check-wrong'
    ) {
      triggerGuideNudge();
      return;
    }

    const right = selectedId === currentQ.correctId;
    setSubmitted(true);
    playMoraSound(right ? 'correct' : 'wrong');

    if (right) {
      setXpPop(true);
      schedule(() => setXpPop(false), 1800);
      if (!isDemo) setCorrectTotal((c) => c + 1);
      // Keep Januda Ayya closed until the user explicitly taps Why?
      if (isDemo && guidedId === 'q1-check-right') {
        setGuidedId('q1-open-why');
      }
    } else if (isDemo) {
      if (guidedId === 'q1-check-wrong') setGuidedId('q1-retry');
      if (guidedId === 'q2-check-wrong') setGuidedId('q2-open-help');
    }
  };

  const handleRetry = () => {
    if (isDemo && guidedId !== 'q1-retry') {
      triggerGuideNudge();
      return;
    }
    playMoraSound('tap');
    setSubmitted(false);
    setSelectedId(null);
    setShowWalkthroughCard(false);
    setXpPop(false);
    if (isDemo) setGuidedId('q1-pick-right');
  };

  const handleWhyClick = () => {
    if (isDemo && guidedId !== 'q1-open-why') {
      triggerGuideNudge();
      return;
    }
    playMoraSound('tutor-open');
    setTutorClosing(false);
    setTutorOpen(true);
    setShowWalkthroughCard(true);
    if (isDemo) setGuidedId('q1-continue');
  };

  const handleGetHelpClick = () => {
    if (isDemo && guidedId !== 'q2-open-help') {
      triggerGuideNudge();
      return;
    }
    playMoraSound('tutor-open');
    setTutorClosing(false);
    setTutorOpen(true);
    setIsHintOpen(false);
    setShowWalkthroughCard(true);
    if (isDemo) setGuidedId('q2-ask-chip');
  };

  const handleHintClick = () => {
    if (isDemo) {
      if (guidedId !== 'q2-open-hint') {
        triggerGuideNudge();
        return;
      }
      playMoraSound('hint');
      setTutorClosing(false);
      setTutorOpen(true);
      setIsHintOpen(true);
      setRevealedHints(1);
      setHelpWith('hint');
      setHintPulseKey((k) => k + 1);
      setGuidedId('q2-next-hint');
      return;
    }

    if (tutorOpen && isHintOpen) {
      closeTutorSmooth();
    } else {
      playMoraSound('hint');
      setTutorClosing(false);
      setTutorOpen(true);
      setIsHintOpen(true);
      if (revealedHints === 0) setRevealedHints(1);
      setHelpWith('hint');
      setHintPulseKey((k) => k + 1);
    }
  };

  const handleNextHintClick = () => {
    if (isDemo && guidedId !== 'q2-next-hint') {
      triggerGuideNudge();
      return;
    }
    playMoraSound('hint');
    setRevealedHints((n) => Math.min(currentQ.hints.length, n + 1));
    if (isDemo) setGuidedId('q2-close-tutor');
  };

  const handleCloseTutorClick = () => {
    if (isDemo) {
      if (guidedId !== 'q2-close-tutor') {
        triggerGuideNudge();
        return;
      }
      closeTutorSmooth(() => setGuidedId('q2-pick-wrong'));
      return;
    }
    closeTutorSmooth();
  };

  const handleContinue = () => {
    if (isDemo) {
      if (guidedId !== 'q1-continue') {
        triggerGuideNudge();
        return;
      }
      playMoraSound('step');
      resetQuestionVisuals();
      setQIdx(1);
      setGuidedId('q2-open-hint');
      return;
    }

    if (qIdx + 1 >= DEMO_QUESTIONS.length) {
      playMoraSound('complete');
      setStage('finished');
      return;
    }
    playMoraSound('step');
    resetQuestionVisuals();
    setQIdx((i) => i + 1);
  };

  const handleAskPrompt = (promptText: string, isWhyNotChip = false) => {
    const trimmed = promptText.trim();
    if (!trimmed || isTyping) return;
    if (isDemo && !(guidedId === 'q2-ask-chip' && isWhyNotChip)) {
      triggerGuideNudge();
      return;
    }

    const lower = trimmed.toLowerCase();
    let reply = currentQ.walkthrough;
    if (isWhyNotChip || lower.includes('why not') || lower.includes('my choice')) {
      reply = currentQ.wrongChoiceReply;
    } else if (lower.includes('simpler') || lower.includes('simple') || lower.includes('easy')) {
      reply = currentQ.simplerReply;
    } else if (lower.includes('correct') || lower.includes('why is')) {
      reply = currentQ.whyCorrectReply;
    }

    playMoraSound('send');
    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, sender: 'user', text: trimmed }]);
    setIsTyping(true);
    if (isDemo) setGuidedId('q2-typing');

    schedule(() => {
      setIsTyping(false);
      playMoraSound('receive', { fromTimer: true });
      setMessages((prev) => [...prev, { id: `t-${Date.now()}`, sender: 'tutor', text: reply }]);
      if (isDemo) {
        setGuidedId('q2-done');
        schedule(() => {
          playMoraSound('complete', { fromTimer: true });
          setDoneCardVisible(true);
        }, 2100);
      }
    }, 850);
  };

  // Keyboard shortcuts during the live real quiz (1–5, H, F, Enter)
  useEffect(() => {
    if (stage !== 'real') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      const key = e.key.toLowerCase();
      if (!submitted && ['1', '2', '3', '4', '5'].includes(key)) {
        const opt = currentQ.options[Number(key) - 1];
        if (opt) {
          playMoraSound('tap');
          setSelectedId(opt.id);
        }
      } else if (key === 'h') {
        handleHintClick();
      } else if (key === 'f') {
        playMoraSound('flag');
        setIsFlagged((f) => !f);
      } else if (key === 'enter') {
        if (!submitted && selectedId) {
          e.preventDefault();
          handleCheck();
        } else if (submitted) {
          e.preventDefault();
          handleContinue();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const progressPct = Math.max(
    8,
    Math.round(((qIdx + (submitted && isCorrect ? 1 : 0.2)) / DEMO_QUESTIONS.length) * 100)
  );

  // Loading transition matching the app's "Preparing your questions…" screen
  if (stage === 'loading') {
    return (
      <div className="mora-page-fade h-[calc(100vh-48px)] bg-white flex flex-col items-center justify-center px-6 relative">
        <div className="mora-popup-in relative flex flex-col items-center text-center">
          <div
            aria-hidden="true"
            className="w-24 h-28 rounded-full blur-2xl opacity-35 -mb-14 pointer-events-none"
            style={{
              background: 'linear-gradient(180deg, #A78BFA 0%, #34D399 100%)'
            }}
          />
          <JanudaMascot className="w-[82px] h-[82px] mora-float-gentle" happy />
          <span className="mt-4 px-3.5 py-1 rounded-[54px] bg-[#EAFAEE] border border-[#C6EED2] text-[#008A5E] text-[10.5px] font-bold uppercase tracking-[0.09em]">
            Materials Science &middot; Topic Mastery
          </span>
          <h2 className="mt-3 text-[19px] font-semibold tracking-[-0.3px] text-[#140404]">
            Preparing your questions…
          </h2>
          <p className="mt-1 text-[12.5px] text-[rgba(20,4,4,0.48)]">
            Shuffling unit drills &amp; Smart Practice priorities
          </p>
          <div className="mt-5 w-52 h-1.5 rounded-full bg-[#EFEFF3] overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-300 ease-out"
              style={{
                width: `${loadPct}%`,
                backgroundImage: 'linear-gradient(90deg, #1EA846 0%, #7C3AED 100%)'
              }}
            />
          </div>
          <span className="mt-2 text-[11px] font-medium text-[rgba(20,4,4,0.42)] tabular-nums">
            {loadPct}%
          </span>
        </div>

        <div className="mora-dock-in absolute bottom-8 rounded-[54px] bg-white border border-[#EAECEF] shadow-[0_8px_24px_rgba(20,4,4,0.06)] px-4 sm:px-5 py-2 flex flex-wrap items-center justify-center gap-3 text-[11.5px] text-[rgba(20,4,4,0.56)] mx-4">
          <span>
            <kbd className="px-1.5 py-0.5 rounded bg-[#F5F6F8] border border-[#E2E4E9] font-mono text-[10.5px] text-[#140404] mr-1">
              1–4
            </kbd>
            to answer
          </span>
          <span>
            <kbd className="px-1.5 py-0.5 rounded bg-[#F5F6F8] border border-[#E2E4E9] font-mono text-[10.5px] text-[#140404] mr-1">
              Enter
            </kbd>
            to submit / next
          </span>
          <span>
            <kbd className="px-1.5 py-0.5 rounded bg-[#FFFBEB] border border-[#E8C55A] font-mono text-[10.5px] text-[#8F6000] mr-1">
              H
            </kbd>
            for hint
          </span>
        </div>
      </div>
    );
  }

  // Real quiz completion screen
  if (stage === 'finished') {
    const scorePct = Math.round((correctTotal / DEMO_QUESTIONS.length) * 100);
    return (
      <div className="mora-page-fade h-[calc(100vh-48px)] bg-white flex items-center justify-center p-6">
        <div className="mora-modal-arrive w-full max-w-[440px] rounded-[28px] border border-[#EAECEF] bg-white p-8 text-center space-y-5 shadow-[0_18px_48px_rgba(20,4,4,0.06)]">
          <div className="flex justify-center">
            <JanudaMascot className="w-[82px] h-[82px]" happy waving />
          </div>
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[54px] bg-[#EAFAEE] text-[#008A5E] text-xs font-bold">
              +{correctTotal * 15} XP
            </span>
            <h2 className="mt-3 text-[26px] font-bold tracking-[-0.6px] text-[#140404]">
              Quiz complete — {scorePct}%
            </h2>
            <p className="mt-1 text-sm text-[rgba(20,4,4,0.55)]">
              You scored {correctTotal} out of {DEMO_QUESTIONS.length} in {formatTime(elapsedSec)}.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2.5 pt-2">
            <button
              type="button"
              onClick={handleReplayDemo}
              className="h-11 rounded-[54px] border border-[#E2E4E9] hover:border-[#140404] text-sm font-semibold text-[#140404] cursor-pointer transition-colors"
            >
              Replay demo
            </button>
            <button
              type="button"
              onClick={startRealQuizLoader}
              className="h-11 rounded-[54px] bg-[#140404] hover:bg-[#231414] text-white text-sm font-semibold cursor-pointer transition-colors"
            >
              Retry quiz
            </button>
          </div>
        </div>
      </div>
    );
  }

  const cardBorderClass = submitted
    ? isCorrect
      ? 'border-[#86DFAA] shadow-[0_0_0_2px_rgba(30,168,70,0.08)]'
      : 'border-[#F3D27A] shadow-[0_0_0_2px_rgba(245,158,11,0.08)]'
    : 'border-[#ECEEF1]';

  return (
    <div className="h-[calc(100vh-48px)] overflow-hidden bg-white text-[#140404] flex flex-col relative">
      {/* Smooth Opening Instruction Pop-Up ("Before your first quiz") */}
      {isDemo && showIntro ? (
        <div
          className={`${
            introExiting ? 'mora-backdrop-out pointer-events-none' : 'mora-backdrop-in'
          } fixed inset-0 top-12 z-[65] backdrop-blur-[5px] flex items-center justify-center p-4`}
          style={{ backgroundColor: 'rgba(20, 4, 4, 0.34)' }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="quiz-demo-intro-title"
            className={`${
              introExiting ? 'mora-modal-exit' : 'mora-modal-arrive'
            } w-full max-w-[448px] rounded-[30px] bg-white border border-[rgba(20,4,4,0.08)] shadow-[0_26px_68px_rgba(20,4,4,0.2)] px-7 sm:px-9 pt-8 pb-7 text-center`}
          >
            <div className="flex justify-center mb-3">
              <div className="w-16 h-16 rounded-full bg-[#F5F0FF] border border-[#E5DAFF] flex items-center justify-center">
                <JanudaMascot className="w-14 h-14 translate-y-[2px]" showShadow={false} happy waving />
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[54px] bg-[#EAFAEE] border border-[#C6EED2] text-[#008A5E] text-[10.5px] font-bold uppercase tracking-[0.08em]">
              Before your first quiz
            </span>

            <h2
              id="quiz-demo-intro-title"
              className="mt-3 text-[23px] sm:text-[26px] font-bold tracking-[-0.6px] leading-[1.18] text-[#140404]"
            >
              Try a quick hands-on guide
            </h2>

            <p className="mt-2.5 text-[14.5px] leading-[1.62] text-[rgba(20,4,4,0.68)] max-w-[356px] mx-auto">
              Follow the floating prompts and pointer to test checking an answer, unlocking a
              yellow hint, and asking <span className="font-semibold text-[#140404]">Januda Ayya</span>{' '}
              for help.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  playMoraSound('step');
                  dismissIntroSmooth();
                }}
                className="group w-full sm:w-auto px-6 h-11 rounded-[54px] bg-[#140404] hover:bg-[#231414] text-white text-[13.5px] font-semibold inline-flex items-center justify-center gap-2 shadow-[0_8px_20px_rgba(20,4,4,0.14)] cursor-pointer transition-all active:scale-[0.985]"
              >
                <span>Start guide</span>
                <ArrowRight className="w-4 h-4 text-[#2ac852] transition-transform group-hover:translate-x-0.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  playMoraSound('tap');
                  dismissIntroSmooth(startRealQuizLoader);
                }}
                className="w-full sm:w-auto px-5 h-11 rounded-[54px] bg-white border border-[#E5E7EB] hover:border-[#140404] text-[13px] font-medium text-[rgba(20,4,4,0.68)] hover:text-[#140404] cursor-pointer transition-colors"
              >
                Skip to quiz
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {/* Floating Instruction Pop-Up + Suggestive Click Pointer */}
      {isDemo ? (
        <ClickPromptPointer
          stepKey={guidedId}
          targetId={!showIntro && !tutorClosing ? activeGuide.targetId : undefined}
          tone={activeGuide.tone}
          badge={activeGuide.badge}
          headline={activeGuide.headline}
          subtext={activeGuide.subtext}
          cue={activeGuide.cue}
          anchorX={activeGuide.anchorX}
          pointerReady={guidePointerReady}
          pointerDelayMs={activeGuide.pointerDelayMs}
          paceKey={activeGuidePaceKey}
          nudgeKey={nudgeKey}
        />
      ) : null}

      {/* Toast */}
      {toast ? (
        <div className="mora-toast fixed bottom-24 left-1/2 z-[65] pl-2 pr-4 py-2 rounded-[54px] bg-white text-[#140404] text-xs font-semibold shadow-[0_10px_28px_rgba(20,4,4,0.12)] border border-[rgba(20,4,4,0.08)] flex items-center gap-2 whitespace-nowrap">
          <span className="w-5 h-5 rounded-full bg-[#EAFAEE] text-[#008A5E] flex items-center justify-center">
            <Check className="w-3 h-3 stroke-[3]" />
          </span>
          <span>{toast}</span>
        </div>
      ) : null}

      {/* Interactive Chapter Stepper Bar (shown only during Demo 2) */}
      {isDemo ? (
        <div className="flex-shrink-0 bg-[#FAFAFB] border-b border-[#ECEEF1] px-3 sm:px-5 py-2 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto min-w-0 py-0.5">
            {DEMO_CHAPTERS.map((chap, idx) => {
              const isCurrent = idx === activeGuide.chapter && guidedId !== 'q2-done';
              const isDone = idx < activeGuide.chapter || guidedId === 'q2-done';
              return (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => jumpToChapter(idx)}
                  className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-[54px] text-[11.5px] font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap flex-shrink-0 ${
                    isCurrent
                      ? 'bg-[#140404] text-white'
                      : isDone
                        ? 'bg-[#EAFAEE] text-[#008A5E] hover:bg-[#DCF5E3]'
                        : 'bg-white border border-[#E5E7EB] text-[rgba(20,4,4,0.56)] hover:text-[#140404]'
                  }`}
                >
                  <span className="tabular-nums text-[10.5px]">{isDone ? '✓' : idx + 1}</span>
                  <span className={isCurrent ? 'inline' : 'hidden sm:inline'}>{chap.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              playMoraSound('tap');
              startRealQuizLoader();
            }}
            className="px-3 py-1 rounded-[54px] bg-white border border-[#DCDFE5] hover:border-[#140404] text-[#140404] text-[11.5px] font-semibold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap flex-shrink-0 transition-colors"
          >
            <span>Skip to quiz</span>
            <ArrowRight className="w-3 h-3 text-[#1EA846]" />
          </button>
        </div>
      ) : null}

      {/* Standard MORA Top Quiz Progress Header */}
      <header className="flex-shrink-0 h-14 px-4 sm:px-6 border-b border-[#ECEEF1] bg-white flex items-center justify-between gap-3">
        <div className="hidden lg:flex items-center flex-1 min-w-0">
          {stage === 'real' ? (
            <button
              type="button"
              onClick={handleReplayDemo}
              className="text-xs font-medium text-[rgba(20,4,4,0.48)] hover:text-[#140404] inline-flex items-center gap-1 cursor-pointer whitespace-nowrap transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Watch demo</span>
            </button>
          ) : null}
        </div>

        <div className="flex items-center gap-2.5 flex-1 justify-start lg:justify-center min-w-0 max-w-[380px]">
          <button
            type="button"
            disabled
            aria-label="Previous question"
            className="text-[#D1D5DB] cursor-not-allowed flex-shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <div className="relative h-2.5 flex-1 min-w-[80px] rounded-full bg-[#E5E7EB] overflow-hidden p-[1px]">
            <div
              className="h-full rounded-full bg-[#1EA846] transition-all duration-500 ease-out"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <button
            type="button"
            disabled={isDemo}
            onClick={handleContinue}
            aria-label="Next question"
            className="text-[#4B5563] hover:text-[#140404] disabled:opacity-40 cursor-pointer flex-shrink-0 transition-colors"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center justify-end gap-2 sm:gap-2.5 lg:flex-1 flex-shrink-0">
          <span className="text-[12.5px] font-medium text-[#374151] tabular-nums">
            {formatTime(elapsedSec)}
          </span>
          <button
            type="button"
            disabled={isDemo}
            onClick={() => {
              playMoraSound('tap');
              setTimerPaused((p) => !p);
            }}
            className="h-7 px-2.5 rounded-lg border border-[#E5E7EB] text-[11.5px] font-medium text-[#140404] disabled:opacity-60 cursor-pointer whitespace-nowrap transition-colors"
          >
            {timerPaused ? 'Resume' : 'Pause'}
          </button>
          <span className="text-[12px] font-medium text-[#4B5563] tabular-nums whitespace-nowrap">
            {qIdx + 1} / {isDemo ? 20 : DEMO_QUESTIONS.length}
          </span>
        </div>
      </header>

      {/* Main Split Workspace: Quiz Card + Januda Ayya Side Panel */}
      <div className="flex-1 flex min-h-0 relative overflow-hidden">
        <div className="flex-1 flex flex-col min-w-0 min-h-0 relative">
          {/* Floating +15 XP badge on correct submission */}
          {xpPop ? (
            <div className="mora-xp-pop absolute top-2.5 left-1/2 -translate-x-1/2 z-20 px-3 py-1 rounded-[54px] bg-[#1EA846] text-white text-[11.5px] font-bold shadow-[0_6px_16px_rgba(30,168,70,0.3)] whitespace-nowrap">
              +15 XP ✓
            </div>
          ) : null}

          <main
            data-scroll-container="quiz"
            className="mora-thin-scroll flex-1 overflow-y-auto px-4 sm:px-6 pt-7 pb-32 flex items-start justify-center"
          >
            <article
              key={currentQ.id}
              className={`mora-page-fade w-full max-w-[660px] rounded-[24px] bg-white border p-5 sm:p-7 transition-all duration-300 ${cardBorderClass}`}
            >
              {/* Meta pills + audio + flag */}
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-[54px] bg-[#F8F9FA] border border-[#E5E7EB] text-[12px] font-semibold text-[#374151]">
                    {currentQ.topic}
                  </span>
                  <span className="px-3 py-1 rounded-[54px] bg-[#F8F9FA] border border-[#E5E7EB] text-[12px] font-semibold text-[#374151]">
                    {currentQ.year}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      isDemo ? triggerGuideNudge() : notify('Reading question aloud…')
                    }
                    aria-label="Read aloud"
                    className="w-8 h-8 rounded-full border border-[#E5E7EB] hover:border-[#140404] flex items-center justify-center text-[#374151] cursor-pointer transition-colors"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (isDemo) {
                        triggerGuideNudge();
                        return;
                      }
                      playMoraSound('flag');
                      setIsFlagged((f) => !f);
                    }}
                    className={`h-8 px-3 rounded-[54px] border text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                      isFlagged
                        ? 'bg-[#FFFBEB] border-[#E8C55A] text-[#8F6000]'
                        : 'bg-white border-[#E5E7EB] text-[#374151]'
                    }`}
                  >
                    <Flag className={`w-3.5 h-3.5 ${isFlagged ? 'fill-current' : ''}`} />
                    <span>{isFlagged ? 'Flagged' : 'Flag'}</span>
                  </button>
                </div>
              </div>

              {/* Prompt */}
              <h1 className="mt-5 text-[17px] sm:text-[19px] font-semibold tracking-[-0.3px] leading-[1.42] text-[#140404]">
                {currentQ.prompt}
              </h1>

              {/* Options */}
              <div className="mt-5 space-y-2.5" role="radiogroup" aria-label="Answer options">
                {currentQ.options.map((opt) => {
                  const selected = selectedId === opt.id;
                  const right = opt.id === currentQ.correctId;

                  let rowCls =
                    'bg-white border-[#E5E7EB] hover:border-[#140404]/35 text-[#140404]';
                  let keyCls = 'bg-[#F8F9FA] border-[#E5E7EB] text-[#4B5563]';

                  if (submitted) {
                    if (right) {
                      rowCls = 'bg-[#EEFBF2] border-[#1EA846] text-[#0F5132]';
                      keyCls = 'bg-[#1EA846] border-[#1EA846] text-white';
                    } else if (selected) {
                      rowCls = 'bg-[#FFFBF0] border-[#EAB308] text-[#784900]';
                      keyCls = 'bg-[#EAB308] border-[#EAB308] text-white';
                    } else {
                      rowCls = 'bg-white border-[#ECEEF1] text-[rgba(20,4,4,0.48)]';
                      keyCls = 'bg-[#F8F9FA] border-[#ECEEF1] text-[rgba(20,4,4,0.38)]';
                    }
                  } else if (selected) {
                    rowCls = 'bg-[#F6F8FA] border-[#140404] text-[#140404] shadow-[0_2px_0_#140404]';
                    keyCls = 'bg-[#140404] border-[#140404] text-white';
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      data-quiz={`opt-${opt.id}`}
                      disabled={submitted}
                      onClick={() => handleSelectOption(opt.id)}
                      className={`w-full rounded-2xl border px-3.5 sm:px-4 py-3 flex items-center justify-between gap-3 text-left transition-all duration-200 ${
                        submitted ? 'cursor-default' : 'cursor-pointer active:scale-[0.995]'
                      } ${rowCls}`}
                    >
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <span
                          className={`w-6 h-6 rounded-md border text-[11.5px] font-bold flex items-center justify-center flex-shrink-0 transition-colors duration-200 ${keyCls}`}
                        >
                          {opt.id}
                        </span>
                        <span className="text-[13.5px] sm:text-[14px] font-medium leading-snug">
                          {opt.label}
                        </span>
                      </div>

                      {submitted && right ? (
                        <span className="mora-badge-pop text-[11px] font-semibold text-[#008A5E] whitespace-nowrap flex-shrink-0">
                          ✓ Correct
                        </span>
                      ) : null}
                      {submitted && selected && !right ? (
                        <span className="mora-badge-pop text-[11px] font-semibold text-[#9A6700] whitespace-nowrap flex-shrink-0">
                          ✕ Your choice
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </article>
          </main>

          {/* Subtle floating status pill while Januda Ayya types the follow-up reply */}
          {isDemo && guidedId === 'q2-typing' ? (
            <div className="mora-popup-in absolute bottom-[86px] left-1/2 -translate-x-1/2 z-30 rounded-[54px] bg-white border border-[#D4C2FF] shadow-[0_14px_34px_rgba(124,58,237,0.18)] px-4.5 py-2.5 px-5 inline-flex items-center gap-2 text-[13px] font-semibold text-[#5B21B6] whitespace-nowrap">
              <span className="w-2 h-2 rounded-full bg-[#7C3AED] animate-pulse" />
              <span>Januda Ayya is replying…</span>
            </div>
          ) : null}

          {/* Brief reading-pause prompt after Januda Ayya's reply before the completion overlay arrives */}
          {isDemo && guidedId === 'q2-done' && !doneCardVisible ? (
            <div className="mora-popup-in absolute bottom-[86px] left-1/2 -translate-x-1/2 z-30 rounded-[54px] bg-white border border-[#9CE2B7] shadow-[0_14px_36px_rgba(20,4,4,0.16)] pl-4 pr-2 py-1.5 inline-flex items-center gap-3 whitespace-nowrap overflow-hidden">
              <span className="w-2 h-2 rounded-full bg-[#1EA846] animate-pulse flex-shrink-0" />
              <span className="text-[13px] font-semibold text-[#140404]">
                Read Januda Ayya&rsquo;s reply
              </span>
              <button
                type="button"
                onClick={() => {
                  clearScheduled();
                  playMoraSound('complete');
                  setDoneCardVisible(true);
                }}
                className="px-3 py-1 rounded-[54px] bg-[#140404] hover:bg-[#231414] text-white text-[12px] font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors"
              >
                <span>Finish</span>
                <ArrowRight className="w-3 h-3 text-[#2ac852]" />
              </button>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] bg-[#EAFAEE]"
              >
                <span
                  className="mora-pace-fill block h-full w-full bg-[#1EA846]"
                  style={{ animationDuration: '2100ms' }}
                />
              </span>
            </div>
          ) : null}

          {/* Smooth Desktop Completion Pop-Up centered over left quiz pane */}
          {isDemo && guidedId === 'q2-done' && doneCardVisible ? (
            <div
              role="dialog"
              aria-label="Walkthrough complete"
              className="mora-backdrop-in hidden lg:flex absolute inset-0 z-30 items-center justify-center p-6 bg-white/60 backdrop-blur-[3px]"
            >
              <div className="mora-modal-arrive w-full max-w-[392px] rounded-[28px] bg-white border border-[rgba(20,4,4,0.09)] shadow-[0_24px_60px_rgba(20,4,4,0.16)] px-7 py-7 text-center space-y-4">
                <div className="flex justify-center">
                  <div className="w-14 h-14 rounded-full bg-[#F0FBF4] border border-[#CBEFD6] flex items-center justify-center">
                    <JanudaMascot
                      className="w-12 h-12 translate-y-[1px]"
                      showShadow={false}
                      happy
                      waving
                    />
                  </div>
                </div>
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-[54px] bg-[#EAFAEE] border border-[#C6EED2] text-[#008A5E] text-[10.5px] font-bold uppercase tracking-[0.08em]">
                    Walkthrough complete
                  </span>
                  <h2 className="mt-2.5 text-[21px] font-bold tracking-[-0.45px] text-[#140404]">
                    You&rsquo;re ready for the real quiz!
                  </h2>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[rgba(20,4,4,0.56)]">
                    Read Januda Ayya&rsquo;s explanation on the right, then jump straight into your
                    practice questions.
                  </p>
                </div>
                <div className="flex items-center justify-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={handleReplayDemo}
                    className="h-10 px-4 rounded-[54px] bg-white border border-[#DCDFE5] hover:border-[#140404] text-[12.5px] font-semibold text-[#140404] inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Replay</span>
                  </button>
                  <button
                    type="button"
                    onClick={startRealQuizLoader}
                    className="group h-10 px-5 rounded-[54px] bg-[#140404] hover:bg-[#231414] text-white text-[13px] font-semibold inline-flex items-center gap-1.5 shadow-[0_8px_20px_rgba(20,4,4,0.14)] cursor-pointer transition-all active:scale-[0.985] whitespace-nowrap"
                  >
                    <span>Start real quiz</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#2ac852] transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            </div>
          ) : null}

          {/* Bottom Bar: Standard Quiz Action Buttons */}
          <footer className="flex-shrink-0 border-t border-[#ECEEF1] bg-white px-3 sm:px-5 min-h-[72px] py-2.5 flex items-center justify-center relative">
            <div className="hidden xl:flex flex-col leading-tight absolute left-5 max-w-[155px]">
              {submitted ? (
                isCorrect ? (
                  <div key="lbl-ok" className="mora-page-fade flex flex-col">
                    <span className="text-[12.5px] font-bold text-[#008A5E]">Correct</span>
                    <span className="text-[11px] text-[rgba(20,4,4,0.5)]">Nice work!</span>
                  </div>
                ) : (
                  <div key="lbl-no" className="mora-page-fade flex flex-col">
                    <span className="text-[12.5px] font-bold text-[#9A6700]">Not quite</span>
                    <span className="text-[11px] text-[rgba(20,4,4,0.5)]">
                      Review or try again.
                    </span>
                  </div>
                )
              ) : stage === 'real' ? (
                <span className="mora-page-fade inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#008A5E]">
                  <span className="w-2 h-2 rounded-full bg-[#1EA846]" />
                  <span>Live quiz</span>
                </span>
              ) : null}
            </div>

            {!submitted ? (
              <div key="bar-idle" className="mora-page-fade flex items-center justify-center gap-2 sm:gap-2.5">
                {/* Preserved Warm Yellow Hint Button */}
                <button
                  type="button"
                  data-quiz="btn-hint"
                  onClick={handleHintClick}
                  className={`h-11 px-4 rounded-[54px] border text-[13px] sm:text-[13.5px] font-semibold inline-flex items-center gap-1.5 transition-all duration-200 cursor-pointer whitespace-nowrap flex-shrink-0 active:scale-[0.98] ${
                    tutorOpen && isHintOpen
                      ? 'bg-[#FFFBEB] border-[#E8C55A] text-[#8F6000] shadow-[0_2px_10px_rgba(183,137,0,0.12)]'
                      : 'bg-[#FFFDF5] border-[#F1D88B] hover:bg-[#FFFBEB] text-[#8F6000]'
                  }`}
                >
                  <Lightbulb className="w-4 h-4 stroke-[2.2] text-[#C2820A] fill-[#FEF08A]" />
                  <span>Hint</span>
                  {revealedHints > 0 ? (
                    <span className="text-[10.5px] font-bold tabular-nums px-1.5 py-0.5 rounded-full bg-[#FEF0B8] text-[#8F6000] leading-none">
                      {revealedHints}/{currentQ.hints.length}
                    </span>
                  ) : null}
                </button>

                <button
                  type="button"
                  data-quiz="btn-check"
                  disabled={!selectedId}
                  onClick={handleCheck}
                  className={`h-11 min-w-[132px] sm:min-w-[160px] px-6 rounded-[54px] text-[13.5px] sm:text-[14px] font-semibold transition-all duration-200 whitespace-nowrap flex-shrink-0 ${
                    selectedId
                      ? 'bg-[#140404] hover:bg-[#231414] text-white cursor-pointer active:scale-[0.98]'
                      : 'bg-[#EEF0F3] text-[#6B7280] cursor-not-allowed'
                  }`}
                >
                  Check
                </button>
              </div>
            ) : isCorrect ? (
              <div key="bar-ok" className="mora-page-fade flex items-center justify-center gap-2 sm:gap-2.5">
                <button
                  type="button"
                  data-quiz="btn-why"
                  onClick={handleWhyClick}
                  className="h-11 px-4 sm:px-5 rounded-[54px] border border-[#E5E7EB] hover:border-[#140404] bg-white text-[13px] sm:text-[13.5px] font-semibold text-[#140404] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap flex-shrink-0 active:scale-[0.98] transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#7C3AED] flex-shrink-0" />
                  <span>Why?</span>
                </button>
                <button
                  type="button"
                  data-quiz="btn-continue"
                  onClick={handleContinue}
                  className="h-11 px-6 rounded-[54px] bg-[#1EA846] hover:bg-[#17943B] text-white text-[13.5px] font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap flex-shrink-0 active:scale-[0.98] transition-colors"
                >
                  <span>{qIdx + 1 >= DEMO_QUESTIONS.length ? 'Finish' : 'Continue'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div key="bar-no" className="mora-page-fade flex items-center justify-center gap-2 sm:gap-2.5">
                <button
                  type="button"
                  data-quiz="btn-get-help"
                  onClick={handleGetHelpClick}
                  className="h-10 sm:h-11 px-3.5 sm:px-4 rounded-[54px] border border-[#E5E7EB] hover:border-[#140404] bg-white text-[12.5px] sm:text-[13px] font-semibold text-[#140404] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap flex-shrink-0 active:scale-[0.98] transition-colors"
                >
                  <HelpCircle className="w-3.5 h-3.5 text-[#7C3AED] flex-shrink-0" />
                  <span>Get help</span>
                </button>
                <button
                  type="button"
                  data-quiz="btn-retry"
                  onClick={handleRetry}
                  className="h-10 sm:h-11 px-4 sm:px-5 rounded-[54px] bg-[#F5B81D] hover:bg-[#E5A910] text-[#140404] text-[12.5px] sm:text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap flex-shrink-0 active:scale-[0.98] transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5 stroke-[2.3] flex-shrink-0" />
                  <span>Try again</span>
                </button>
                <button
                  type="button"
                  data-quiz="btn-continue"
                  onClick={handleContinue}
                  className="h-10 sm:h-11 px-3.5 sm:px-4 rounded-[54px] border border-[#E5E7EB] hover:border-[#140404] bg-white text-[12.5px] sm:text-[13px] font-semibold text-[#140404] inline-flex items-center gap-1 cursor-pointer whitespace-nowrap flex-shrink-0 transition-colors"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-3.5 h-3.5 flex-shrink-0" />
                </button>
              </div>
            )}
          </footer>

          {/* Idle corner mascot launcher when panel is closed */}
          {!tutorOpen ? (
            <button
              type="button"
              onClick={() => {
                if (isDemo) {
                  triggerGuideNudge();
                  return;
                }
                playMoraSound('tutor-open');
                setTutorOpen(true);
              }}
              aria-label="Open Januda Ayya"
              className="mora-popup-in absolute bottom-[84px] right-4 z-10 p-1 cursor-pointer hover:-translate-y-1 transition-transform duration-200"
            >
              <JanudaMascot className="w-[54px] h-[54px] drop-shadow-[0_8px_16px_rgba(124,58,237,0.22)]" />
            </button>
          ) : null}
        </div>

        {/* ===============================================================
            JANUDA AYYA STUDY TUTOR PANEL (SMOOTH SLIDE IN & SLIDE OUT)
        =============================================================== */}
        {tutorOpen ? (
          <aside
            className={`${
              tutorClosing ? 'mora-tutor-out' : 'mora-tutor-in'
            } fixed inset-y-0 top-12 right-0 z-40 w-[92vw] max-w-[364px] lg:static lg:top-auto lg:w-[336px] xl:w-[376px] lg:flex-shrink-0 bg-white border-l border-[#ECEEF1] shadow-[-16px_0_40px_rgba(20,4,4,0.12)] lg:shadow-none flex flex-col min-h-0`}
          >
            <div className="flex-shrink-0 h-[56px] px-4 border-b border-[#ECEEF1] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-full bg-[#F3EEFF] border border-[#E8DFFF] flex items-center justify-center flex-shrink-0 overflow-hidden">
                  <JanudaMascot
                    className="w-7 h-7 translate-y-[1px]"
                    showSparkles={false}
                    showShadow={false}
                  />
                </div>
                <div className="leading-tight min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[13.5px] font-semibold text-[#140404] truncate">
                      Januda Ayya
                    </span>
                    <span className="w-2 h-2 rounded-full bg-[#1EA846] flex-shrink-0" />
                  </div>
                  <div className="text-[11px] text-[#6B7280]">
                    {currentQ.topic} &middot; Q{qIdx + 1}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-0.5 flex-shrink-0">
                <button
                  type="button"
                  onClick={handleCloseTutorClick}
                  aria-label="Minimize"
                  className="w-7 h-7 rounded-full hover:bg-[#F3F4F6] flex items-center justify-center text-[#6B7280] cursor-pointer transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  data-quiz="btn-close-tutor"
                  onClick={handleCloseTutorClick}
                  aria-label="Close Januda Ayya"
                  className="w-7 h-7 rounded-full hover:bg-[#F3F4F6] flex items-center justify-center text-[#6B7280] cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div
              data-scroll-container="tutor"
              className="mora-thin-scroll flex-1 overflow-y-auto px-3.5 py-3.5 space-y-3 bg-white"
            >
              {/* Greeting Bubble */}
              <div className="mora-step-up rounded-2xl rounded-bl-md bg-[#F8F9FA] border border-[#ECEEF1] px-3.5 py-2.5 text-[12.5px] leading-[1.58] text-[#140404]">
                Hello Machan. I&rsquo;m Januda Ayya but you can call me Sudu. Stuck on a tricky
                question? Throw it at me. Explaining difficult topics is like cutting through
                butter for me.
              </div>

              {/* Preserved Warm Yellow Progressive Hint Card */}
              {isHintOpen && revealedHints > 0 ? (
                <div className="space-y-1">
                  <div className="mora-page-fade flex items-center gap-1.5 px-1 text-[11px] font-semibold text-[#9A6700]">
                    <Lightbulb className="w-3.5 h-3.5 text-[#C2820A] fill-[#FEF08A]" />
                    <span>Januda Ayya &middot; Hint</span>
                  </div>
                  <div
                    key={hintPulseKey}
                    className="mora-hint-arrive rounded-2xl bg-white border border-[#F1D88B] shadow-[0_6px_20px_rgba(183,137,0,0.09)] overflow-hidden"
                  >
                    <div className="px-3.5 py-2 bg-[#FFFDF5] border-b border-[#F5EED6] flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-[12px] font-semibold text-[#140404] whitespace-nowrap">
                          Hint {revealedHints} of {currentQ.hints.length}
                        </span>
                        <span className="flex items-center gap-1">
                          {currentQ.hints.map((h, i) => (
                            <span
                              key={h.id}
                              className={`h-1.5 rounded-full transition-all duration-300 ${
                                i < revealedHints ? 'w-3.5 bg-[#E0A81E]' : 'w-1.5 bg-[#EFE9D5]'
                              }`}
                            />
                          ))}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          if (isDemo) {
                            triggerGuideNudge();
                            return;
                          }
                          playMoraSound('tap');
                          setIsHintOpen(false);
                        }}
                        aria-label="Hide hint"
                        className="text-[#9A6700]/65 hover:text-[#8F6000] cursor-pointer flex-shrink-0 transition-colors"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <ol className="divide-y divide-[#F6F2E4] px-3.5">
                      {currentQ.hints.slice(0, revealedHints).map((h, i) => (
                        <li
                          key={h.id}
                          className="mora-step-up py-2.5 flex items-start gap-2.5 text-[12.5px] leading-[1.55] text-[rgba(20,4,4,0.8)]"
                        >
                          <span className="mt-0.5 w-5 h-5 rounded-full bg-[#FFFBEB] border border-[#F1D88B] text-[#9A6700] text-[10px] font-bold flex items-center justify-center flex-shrink-0">
                            {i + 1}
                          </span>
                          <div className="min-w-0">
                            <div className="text-[11px] font-semibold text-[#8F6000]">
                              {h.title}
                            </div>
                            <div>{h.body}</div>
                          </div>
                        </li>
                      ))}
                    </ol>

                    <div className="px-3.5 py-2 bg-[#FFFDF5] border-t border-[#F5EED6] flex items-center justify-between gap-2">
                      <span className="text-[11px] text-[rgba(20,4,4,0.5)]">
                        {revealedHints < currentQ.hints.length
                          ? 'Need another nudge?'
                          : 'All hints revealed!'}
                      </span>
                      {revealedHints < currentQ.hints.length ? (
                        <button
                          type="button"
                          data-quiz="btn-next-hint"
                          onClick={handleNextHintClick}
                          className="inline-flex items-center gap-0.5 px-3 py-1 rounded-[54px] bg-[#FFFBEB] hover:bg-[#FEF3C7] border border-[#E8C55A] text-[11px] font-semibold text-[#8F6000] cursor-pointer active:scale-95 transition-all whitespace-nowrap"
                        >
                          <span>Next hint</span>
                          <ChevronRight className="w-3 h-3" />
                        </button>
                      ) : null}
                    </div>
                  </div>
                </div>
              ) : null}

              {/* Official Walkthrough Card */}
              {showWalkthroughCard ? (
                <div className="mora-popup-in rounded-2xl bg-white border border-[#E6EAEF] overflow-hidden shadow-[0_4px_14px_rgba(20,4,4,0.04)]">
                  <div className="px-3.5 py-2 bg-[#F8FAFC] border-b border-[#ECEFF3] flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-[0.09em] text-[#3B5BDB]">
                      Official Walkthrough
                    </span>
                    <span className="text-[10.5px] font-bold text-[#008A5E] whitespace-nowrap">
                      Correct: {currentQ.correctId}
                    </span>
                  </div>
                  <p className="px-3.5 py-3 text-[12.5px] leading-[1.58] text-[#140404]/85">
                    {currentQ.walkthrough}
                  </p>
                  <div className="px-3 pb-3 flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleAskPrompt(`Why is ${currentQ.correctId} correct?`)}
                      className="px-2.5 py-1 rounded-[54px] bg-[#F8F9FA] hover:bg-[#EFEFF3] border border-[#E2E4E9] text-[11px] font-medium text-[#140404] cursor-pointer transition-colors"
                    >
                      Why is {currentQ.correctId} correct?
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAskPrompt('Explain simpler')}
                      className="px-2.5 py-1 rounded-[54px] bg-[#F8F9FA] hover:bg-[#EFEFF3] border border-[#E2E4E9] text-[11px] font-medium text-[#140404] cursor-pointer transition-colors"
                    >
                      Explain simpler
                    </button>
                    <button
                      type="button"
                      data-quiz="chip-why-not"
                      onClick={() => handleAskPrompt('Why not my choice?', true)}
                      className="px-2.5 py-1 rounded-[54px] bg-[#F5F0FF] hover:bg-[#EAE0FF] border border-[#D8C7FF] text-[11px] font-semibold text-[#5B21B6] cursor-pointer active:scale-95 transition-all"
                    >
                      Why not my choice?
                    </button>
                  </div>
                </div>
              ) : null}

              {/* Follow-up Chat Bubbles */}
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`mora-popup-in flex ${
                    m.sender === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[12.5px] leading-[1.55] ${
                      m.sender === 'user'
                        ? 'rounded-br-sm bg-[#140404] text-white'
                        : 'rounded-bl-md bg-[#F8F9FA] border border-[#ECEEF1] text-[#140404]'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}

              {/* Typing dots while Januda Ayya drafts answer */}
              {isTyping ? (
                <div className="mora-popup-in inline-flex items-center gap-1 rounded-2xl rounded-bl-md bg-[#F8F9FA] border border-[#ECEEF1] px-3.5 py-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] animate-bounce" />
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] animate-bounce"
                    style={{ animationDelay: '140ms' }}
                  />
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] animate-bounce"
                    style={{ animationDelay: '280ms' }}
                  />
                </div>
              ) : null}

              <div ref={tutorEndRef} />
            </div>

            {/* Composer */}
            <div className="flex-shrink-0 border-t border-[#ECEEF1] p-3 space-y-2 bg-white">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (isDemo) {
                    triggerGuideNudge();
                    return;
                  }
                  if (!draft.trim()) return;
                  handleAskPrompt(draft);
                  setDraft('');
                }}
                className="flex items-center gap-2"
              >
                <div className="flex-1 h-9 rounded-full border border-[#A78BFA] focus-within:border-[#7C3AED] px-3.5 flex items-center min-w-0 transition-colors">
                  <input
                    type="text"
                    disabled={isDemo}
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder="Ask Januda Ayya anything..."
                    className="w-full bg-transparent text-[12.5px] text-[#140404] placeholder:text-[#8E939E] focus:outline-none disabled:opacity-60"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isDemo}
                  aria-label="Send message"
                  className="w-9 h-9 rounded-full bg-[#140404] text-white flex items-center justify-center flex-shrink-0 cursor-pointer disabled:opacity-50 transition-opacity"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
              </form>

              <div className="flex items-center justify-between px-0.5">
                <span className="text-[11.5px] text-[#6B7280] font-medium">Help with</span>
                <div className="relative">
                  <select
                    aria-label="Help with"
                    disabled={isDemo}
                    value={helpWith}
                    onChange={(e) => {
                      const val = e.target.value as 'anything' | 'hint' | 'concept';
                      setHelpWith(val);
                      if (val === 'hint') {
                        playMoraSound('hint');
                        setIsHintOpen(true);
                        if (revealedHints === 0) setRevealedHints(1);
                        setHintPulseKey((k) => k + 1);
                      } else {
                        playMoraSound('tap');
                      }
                    }}
                    className={`appearance-none rounded-full border pl-3 pr-7 py-1 text-[11.5px] font-medium focus:outline-none cursor-pointer disabled:opacity-60 transition-colors ${
                      helpWith === 'hint'
                        ? 'bg-[#FFFBEB] border-[#E8C55A] text-[#8F6000]'
                        : 'bg-[#F8F9FA] border-[#E5E7EB] text-[#140404]'
                    }`}
                  >
                    <option value="anything">Ask anything</option>
                    <option value="hint">Give a hint</option>
                    <option value="concept">Explain concept</option>
                  </select>
                  <ChevronDown className="w-3 h-3 pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[#6B7280]" />
                </div>
              </div>
            </div>
          </aside>
        ) : null}
      </div>

      {/* Smooth Mobile Completion Pop-Up Card docked cleanly above the bottom edge */}
      {isDemo && guidedId === 'q2-done' && doneCardVisible ? (
        <div
          role="dialog"
          aria-label="Walkthrough complete"
          className="lg:hidden fixed inset-x-3 bottom-3 z-[55] mora-dock-in rounded-[22px] bg-white border border-[#CBEFD6] shadow-[0_20px_54px_rgba(20,4,4,0.26)] p-4 flex flex-col gap-3"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#F0FBF4] border border-[#CBEFD6] flex items-center justify-center flex-shrink-0">
              <JanudaMascot
                className="w-9 h-9 translate-y-[1px]"
                showShadow={false}
                happy
                waving
              />
            </div>
            <div className="min-w-0">
              <div className="text-[13.5px] font-bold text-[#140404]">
                You&rsquo;re ready for the real quiz!
              </div>
              <p className="text-[12px] text-[rgba(20,4,4,0.56)] leading-snug">
                Jump in or replay any guide step from the bar above.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleReplayDemo}
              className="h-9 rounded-[54px] bg-white border border-[#DCDFE5] text-[12px] font-semibold text-[#140404] inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Replay</span>
            </button>
            <button
              type="button"
              onClick={startRealQuizLoader}
              className="h-9 rounded-[54px] bg-[#140404] text-white text-[12px] font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>Start quiz</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#2ac852]" />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
};

// ============================================================================
// 6. MAIN PREVIEW HOST (SWITCHER BETWEEN BOTH STANDALONE DEMOS)
// ============================================================================

export interface MoraFirstTimeDemoHostProps {
  initialMode?: DemoMode;
  name?: string;
  onFinish: () => void;
  onSkip: () => void;
}

export const MoraFirstTimeDemoHost: React.FC<MoraFirstTimeDemoHostProps> = ({
  initialMode = 'app-tour',
  name,
  onFinish,
  onSkip
}) => {
  const [activeDemo, setActiveDemo] = useState<DemoMode>(initialMode);
  const [instanceKey, setInstanceKey] = useState<number>(0);
  const [soundMuted, setSoundMuted] = useState<boolean>(false);
  const [portalRoot, setPortalRoot] = useState<HTMLElement | null>(null);

  useEffect(() => {
    setActiveDemo(initialMode);
  }, [initialMode]);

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

  const switchDemo = (mode: DemoMode) => {
    playMoraSound('toggle');
    setActiveDemo(mode);
    setInstanceKey((k) => k + 1);
  };

  return (
    <PortalRootContext.Provider value={portalRoot}>
      <div
        ref={setPortalRoot}
        role="dialog"
        aria-modal="true"
        aria-label="Welcome to Mora Quiz"
        className="fixed inset-0 z-50 bg-[#FFFFFF] text-[#140404] antialiased selection:bg-[#EAFAEE] selection:text-[#008A5E] overflow-y-auto"
        style={{
          fontFamily:
            '"Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
        }}
      >
      <style
        dangerouslySetInnerHTML={{
          __html: `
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
          0%, 100% {
            stroke-width: 7px;
            stroke-opacity: 0.62;
          }
          50% {
            stroke-width: 14px;
            stroke-opacity: 0.16;
          }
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
          0%, 100% {
            transform: translate3d(13px, 14px, 0) scale(1) rotate(5deg);
          }
          42% {
            transform: translate3d(0px, 0px, 0) scale(1) rotate(0deg);
          }
          54% {
            transform: translate3d(0px, 2px, 0) scale(0.86) rotate(-4deg);
          }
          68% {
            transform: translate3d(2px, 2px, 0) scale(1) rotate(0deg);
          }
        }
        @keyframes moraTapBurst {
          0%, 48% {
            transform: scale(0.25);
            opacity: 0;
          }
          56% {
            transform: scale(0.6);
            opacity: 0.9;
          }
          100% {
            transform: scale(1.75);
            opacity: 0;
          }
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
        @keyframes moraCursorEnter {
          0% { opacity: 0; transform: translate3d(8px, 8px, 0) scale(0.74); }
          100% { opacity: 1; transform: translate3d(0px, 0px, 0) scale(1); }
        }
        @keyframes moraPaceFill {
          0% { transform: scaleX(0); }
          100% { transform: scaleX(1); }
        }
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
        @keyframes moraDashFlow {
          0% { stroke-dashoffset: 28; }
          100% { stroke-dashoffset: 0; }
        }
        @keyframes moraPromptIn {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .mora-dash-flow { animation: moraDashFlow 1.4s linear infinite; }
        .mora-prompt-in { animation: moraPromptIn 0.24s cubic-bezier(0.22, 1, 0.36, 1) both; }
        .mora-thin-scroll {
          scrollbar-width: thin;
          scrollbar-color: rgba(20, 4, 4, 0.16) transparent;
        }
        .mora-thin-scroll::-webkit-scrollbar { width: 6px; }
        .mora-thin-scroll::-webkit-scrollbar-track { background: transparent; }
        .mora-thin-scroll::-webkit-scrollbar-thumb {
          background-color: rgba(20, 4, 4, 0.16);
          border-radius: 9999px;
        }
      `
        }}
      />

      {/* Compact Dark Preview Bar to Switch or Replay Both Demos */}
      <div className="sticky top-0 z-[60] h-12 bg-[#140404] text-white px-3 sm:px-5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-white/80 min-w-0">
          <span className="w-2 h-2 rounded-full bg-[#2ac852] flex-shrink-0" />
          <span className="hidden sm:inline truncate">MORA Guided Tour</span>
        </div>

        <div
          role="tablist"
          aria-label="Choose onboarding demo"
          className="inline-flex items-center p-0.5 rounded-[54px] bg-white/10 border border-white/10 flex-shrink-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeDemo === 'app-tour'}
            onClick={() => switchDemo('app-tour')}
            className={`px-3 sm:px-3.5 py-1 rounded-[54px] text-[11.5px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
              activeDemo === 'app-tour'
                ? 'bg-white text-[#140404] shadow-sm'
                : 'text-white/70 hover:text-white'
            }`}
          >
            App Tour
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeDemo === 'quiz-walkthrough'}
            onClick={() => switchDemo('quiz-walkthrough')}
            className={`px-3 sm:px-3.5 py-1 rounded-[54px] text-[11.5px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
              activeDemo === 'quiz-walkthrough'
                ? 'bg-white text-[#140404] shadow-sm'
                : 'text-white/70 hover:text-white'
            }`}
          >
            First Quiz
          </button>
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
            onClick={onSkip}
            className="inline-flex items-center gap-1 px-3 py-1 rounded-[54px] bg-white text-[#140404] hover:bg-white/90 text-[11.5px] font-semibold transition-colors cursor-pointer"
          >
            <span>Skip</span>
            <X className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Render the Active Standalone Onboarding Demo */}
      <div key={`${activeDemo}-${instanceKey}`} className="mora-page-fade">
        {activeDemo === 'app-tour' ? (
          <FirstTimeAppTourDemo
            name={name}
            onSwitchToQuizDemo={() => switchDemo('quiz-walkthrough')}
            onFinish={onFinish}
            onSkip={onSkip}
          />
        ) : (
          <FirstTimeQuizWalkthroughDemo onFinish={onFinish} onSkip={onSkip} />
        )}
      </div>
    </div>
    </PortalRootContext.Provider>
  );
};