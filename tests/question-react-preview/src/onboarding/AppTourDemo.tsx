import React, { useState, useEffect, useLayoutEffect, useRef, useCallback, useMemo } from 'react';
import { createPortal } from 'react-dom';
import {
  Home,
  Layers,
  User,
  Download,
  Menu,
  ArrowRight,
  ArrowLeft,
  Check,
  CheckCircle2,
  Sparkles,
  X,
  SlidersHorizontal
} from 'lucide-react';
import {
  PortalRootContext,
  scrollContainerToTop,
  prefersReducedMotion,
  easeOutMora,
  roundedRectCutoutPath,
  unlockMoraAudio,
  playMoraSound,
  MoraShieldLogo,
  JanudaMascot,
  type IntegerSpotlightRect,
  type MoraModule
} from './demoShared';
import { HomeView, type HomeModuleViewModel } from '../study-ui/HomeView';
import {
  StudyPathView,
  type StudyPathMemory,
  type StudyPathNodeItem
} from '../study-ui/StudyPathView';
import {
  MoraModulesPages,
  type ModuleCardItem,
  type SemesterGroupItem
} from '../modules-pages/MoraModulesPages';
import {
  MixedPracticeStudioModal,
  type MixedDifficultyId,
  type MixedPoolEvaluation,
  type MixedSourceId
} from '../modules-pages/MixedPracticeStudioModal';

type AppPage = 'home' | 'modules' | 'browse' | 'module-detail';

type TourStep =
  | 'welcome'
  | 'smart-practice'
  | 'mixed-practice'
  | 'spot-modules'
  | 'spot-add-modules'
  | 'spot-browse-add'
  | 'spot-back-modules'
  | 'spot-open-module'
  | 'spot-topic-mastery'
  | 'spot-past-papers'
  | 'spot-target-papers'
  | 'spot-mixed-practice'
  | 'spot-home'
  | 'complete';

const WEEKDAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'] as const;

interface TourModuleMeta extends MoraModule {
  deep: string;
  homePalette: [string, string, string, string, string, string];
  iconSvg: string;
}

const SEMESTER_1_MODULES: TourModuleMeta[] = [
  {
    id: 'mat-sci',
    code: 'MT1022',
    name: 'Material Science',
    subtitle: 'Bonding, crystal structures & mechanical properties',
    accent: '#008A5E',
    deep: '#0F6D4B',
    softBg: '#EAFAEE',
    homePalette: ['#008A5E', '#0F6D4B', '#EAFAEE', '#BDECCF', '#15A842', '#008A5E'],
    iconSvg:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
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
    deep: '#8B6500',
    softBg: '#FFFBEB',
    homePalette: ['#D97706', '#9A4D04', '#FFFBEB', '#F3D494', '#D97706', '#B78900'],
    iconSvg:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>',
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
    deep: '#1D4ED8',
    softBg: '#EFF6FF',
    homePalette: ['#2563EB', '#1E40AF', '#EFF6FF', '#BFDBFE', '#2563EB', '#2563EB'],
    iconSvg:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>',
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
    deep: '#A31347',
    softBg: '#FFF1F5',
    homePalette: ['#D81B60', '#9E143A', '#FFF1F5', '#F7B4CA', '#D81B60', '#D81B60'],
    iconSvg:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18 7V4H6l6 8-6 8h12v-3"/></svg>',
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
    deep: '#5B21B6',
    softBg: '#F5F0FF',
    homePalette: ['#7C3AED', '#5B21B6', '#F5F0FF', '#D6C4FF', '#7C3AED', '#7C3AED'],
    iconSvg:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    topicCount: 5,
    paperCount: 3,
    topics: [
      { id: 'binary', name: 'Number Systems', questions: 26 },
      { id: 'python', name: 'Python Foundations', questions: 32 },
      { id: 'algo', name: 'Algorithms & Complexity', questions: 22 }
    ]
  },
  {
    id: 'electrical',
    code: 'EE1014',
    name: 'Electrical Fundamentals',
    subtitle: 'Circuit theorems, AC networks, phasors & transformers',
    accent: '#0284C7',
    deep: '#0369A1',
    softBg: '#F0F9FF',
    homePalette: ['#0284C7', '#075985', '#F0F9FF', '#BAE6FD', '#0284C7', '#0284C7'],
    iconSvg:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>',
    topicCount: 6,
    paperCount: 4,
    topics: [
      { id: 'dc-circuits', name: 'DC Circuit Theorems', questions: 38 },
      { id: 'ac-phasors', name: 'AC Networks & Phasors', questions: 44 },
      { id: 'transformers', name: 'Magnetics & Transformers', questions: 31 }
    ]
  }
];

/** Realistic past papers previewed under each module's Past Papers tab */
const EXAM_ARCHIVE_PAPERS = [
  { id: '2025-b24', label: '2025 Batch 24', detail: 'End-semester full paper', questions: 38 },
  { id: '2024-b23', label: '2024 Batch 23', detail: 'End-semester full paper', questions: 40 },
  { id: '2023-b22', label: '2023 Batch 22', detail: 'End-semester full paper', questions: 35 },
  { id: '2022-b21', label: '2022 Batch 21', detail: 'End-semester full paper', questions: 36 }
] as const;

/** Curated Target Papers previewed under each module's Target Papers tab */
const TARGET_ARCHIVE_PAPERS = [
  { id: 'tp-01', label: 'Target Paper 01 · Core Concepts', detail: 'Exam-weighted target set', questions: 25 },
  { id: 'tp-02', label: 'Target Paper 02 · Applied Problems', detail: 'Exam-weighted target set', questions: 25 },
  { id: 'tp-03', label: 'Target Paper 03 · Final Simulation', detail: 'Timed mock paper', questions: 35 }
] as const;

const QUICK_SEMESTERS = [
  { id: 'sem-1', short: 'S1', label: 'Semester 1' },
  { id: 'sem-2', short: 'S2', label: 'Semester 2' },
  { id: 'sem-3', short: 'S3', label: 'Semester 3' }
];

const MIXED_CARD_HTML = `<button type="button" class="mora-mixed-card" data-study-path-start="setup" data-mixed-practice-card="">
 <div class="mora-mixed-card-inner">
  <svg class="mora-mixed-deck" viewBox="0 0 112 88" fill="none" aria-hidden="true" focusable="false">
   <g class="mora-mp-part mora-mp-left-hover"><g class="mora-mp-part mora-mp-left-breath">
    <rect x="16" y="16" width="44" height="56" rx="10" transform="rotate(-10 38 44)" fill="#FFFFFF" stroke="var(--path-accent)" stroke-opacity="0.52" stroke-width="1.6"/>
    <circle cx="34" cy="34" r="5" fill="var(--path-tint)" stroke="var(--path-accent)" stroke-width="1.4"/>
    <line x1="25" y1="48" x2="45" y2="45" stroke="#140404" stroke-opacity="0.2" stroke-width="2" stroke-linecap="round"/>
    <line x1="26" y1="54" x2="40" y2="52" stroke="#140404" stroke-opacity="0.12" stroke-width="2" stroke-linecap="round"/>
   </g></g>
   <g class="mora-mp-part mora-mp-right-hover"><g class="mora-mp-part mora-mp-right-breath">
    <rect x="52" y="16" width="44" height="56" rx="10" transform="rotate(10 74 44)" fill="#FFFFFF" stroke="var(--path-accent)" stroke-opacity="0.52" stroke-width="1.6"/>
    <polygon points="75,28 81,39 69,39" fill="var(--path-tint)" stroke="var(--path-accent)" stroke-width="1.4" stroke-linejoin="round"/>
    <line x1="65" y1="47" x2="84" y2="50" stroke="#140404" stroke-opacity="0.2" stroke-width="2" stroke-linecap="round"/>
    <line x1="68" y1="53" x2="80" y2="55" stroke="#140404" stroke-opacity="0.12" stroke-width="2" stroke-linecap="round"/>
   </g></g>
   <g class="mora-mp-part mora-mp-center-hover"><g class="mora-mp-part mora-mp-center-breath">
    <rect x="34" y="12" width="44" height="58" rx="10" fill="#FFFFFF" stroke="var(--path-accent)" stroke-width="1.8"/>
    <rect x="44" y="23" width="24" height="14" rx="5" fill="var(--path-tint)" stroke="var(--path-accent)" stroke-width="1.4"/>
    <g class="mora-mp-part mora-mp-arrow"><path d="M51 30H61M58 27L61 30L58 33" stroke="var(--path-deep)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></g>
    <line x1="44" y1="47" x2="68" y2="47" stroke="#140404" stroke-opacity="0.25" stroke-width="2" stroke-linecap="round"/>
    <line x1="44" y1="54" x2="60" y2="54" stroke="#140404" stroke-opacity="0.14" stroke-width="2" stroke-linecap="round"/>
   </g></g>
  </svg>
  <div class="mora-mixed-card-copy"><h3>Mixed Practice</h3><span class="mora-mixed-card-cta"><span>Start</span><svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.5 8h9m-3.5-3.5L12.5 8 9 11.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span></div>
 </div></button>`;

function buildModuleArtworkHtml(mod: TourModuleMeta): string {
  const innerSvg = mod.iconSvg.replace('<svg ', '<svg x="34" y="34" width="60" height="60" ');
  return `<svg viewBox="0 0 128 128" fill="none" aria-hidden="true">
    <rect x="8" y="8" width="112" height="112" rx="30" fill="${mod.softBg}" stroke="${mod.accent}" stroke-opacity="0.28" stroke-width="2"/>
    <g style="color:${mod.accent}">${innerSvg}</g>
  </svg>`;
}

/** Adaptive Spaced-Retry Diagram (Intro Slide 2) — crisp vector with zero stroke-dashoffset paint loop */
const IntroSmartPracticeArt: React.FC = () => (
  <svg
    viewBox="0 0 320 144"
    className="w-[292px] sm:w-[304px] h-[132px] sm:h-[138px] overflow-visible select-none"
    fill="none"
    aria-hidden="true"
  >
    <rect x="18" y="64" width="284" height="44" rx="22" fill="#F8F8FA" stroke="#ECECF0" strokeWidth="1.2" />
    <line x1="68" y1="86" x2="252" y2="86" stroke="#140404" strokeOpacity="0.12" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M52 54 C84 8, 224 8, 256 50" stroke="#7C3AED" strokeOpacity="0.22" strokeWidth="2" strokeLinecap="round" />
    <path d="M52 54 C84 8, 224 8, 256 50" stroke="#7C3AED" strokeWidth="2" strokeDasharray="6 6" strokeLinecap="round" />
    <path d="M249.5 47.5 L256.8 51.2 L256.2 43" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="112" y="6" width="96" height="22" rx="11" fill="#F6F1FF" stroke="#C5AEFA" strokeWidth="1.2" />
    <circle cx="124" cy="17" r="2.8" fill="#7C3AED" />
    <text x="166" y="20.5" textAnchor="middle" fill="#5B21B6" fontSize="9.5" fontWeight="700" letterSpacing="0.02em">
      Spaced retry
    </text>
    <g className="gd-breath-a">
      <rect x="28" y="57" width="48" height="56" rx="14" fill="#FFFFFF" stroke="#E11D48" strokeWidth="1.8" />
      <circle cx="52" cy="77" r="10.5" fill="#FFF1F3" />
      <path d="M48.5 73.5 L55.5 80.5 M55.5 73.5 L48.5 80.5" stroke="#E11D48" strokeWidth="2" strokeLinecap="round" />
      <text x="52" y="102" textAnchor="middle" fill="#BE123C" fontSize="10" fontWeight="700">
        Q1
      </text>
    </g>
    <g>
      <rect x="95" y="65" width="42" height="42" rx="12" fill="#FFFFFF" stroke="#E4E4E7" strokeWidth="1.5" />
      <path d="M111 82.5 L114.5 86 L121.5 78.5" stroke="#15A842" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <text x="116" y="99" textAnchor="middle" fill="#140404" fillOpacity="0.48" fontSize="9.5" fontWeight="600">
        Q2
      </text>
    </g>
    <g>
      <rect x="155" y="65" width="42" height="42" rx="12" fill="#FFFFFF" stroke="#E4E4E7" strokeWidth="1.5" />
      <path d="M171 82.5 L174.5 86 L181.5 78.5" stroke="#15A842" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <text x="176" y="99" textAnchor="middle" fill="#140404" fillOpacity="0.48" fontSize="9.5" fontWeight="600">
        Q3
      </text>
    </g>
    <g className="gd-breath-center">
      <rect x="219" y="48" width="66" height="72" rx="19" fill="#EEFAF2" stroke="#15A842" strokeOpacity="0.28" strokeWidth="1.2" />
      <rect x="225" y="54" width="54" height="60" rx="15" fill="#FFFFFF" stroke="#15A842" strokeWidth="2" />
      <circle cx="252" cy="76" r="12" fill="#15A842" />
      <path d="M246.5 76.2 L250.2 79.8 L257.8 72.2" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
      <text x="252" y="103.5" textAnchor="middle" fill="#0F7F31" fontSize="10" fontWeight="700">
        Q1 · Fixed
      </text>
    </g>
    <g transform="translate(0, 128)">
      <circle cx="62" cy="5" r="3" fill="#E11D48" />
      <text x="70" y="8.5" fill="#140404" fillOpacity="0.58" fontSize="9.5" fontWeight="600">
        Missed
      </text>
      <circle cx="131" cy="5" r="3" fill="#7C3AED" />
      <text x="139" y="8.5" fill="#140404" fillOpacity="0.58" fontSize="9.5" fontWeight="600">
        Re-queued
      </text>
      <circle cx="215" cy="5" r="3" fill="#15A842" />
      <text x="223" y="8.5" fill="#140404" fillOpacity="0.58" fontSize="9.5" fontWeight="600">
        Mastered
      </text>
    </g>
  </svg>
);

/** Mixed Practice Slow Breathing Riffle Deck + Source Pills (Intro Slide 3) */
const IntroMixedPracticeArt: React.FC = () => (
  <svg
    viewBox="0 0 280 132"
    className="w-[260px] h-[124px] overflow-visible select-none"
    fill="none"
    aria-hidden="true"
  >
    <ellipse cx="140" cy="96" rx="88" ry="20" fill="#FFF8EB" stroke="#D97706" strokeOpacity="0.24" strokeWidth="1.2" />
    <g className="gd-breath-a">
      <rect x="66" y="28" width="54" height="68" rx="12" transform="rotate(-11 93 62)" fill="#FFFFFF" stroke="#D97706" strokeOpacity="0.58" strokeWidth="1.6" />
      <circle cx="88" cy="50" r="6" fill="#FFF8EB" stroke="#D97706" strokeWidth="1.5" />
      <line x1="78" y1="67" x2="103" y2="63" stroke="#140404" strokeOpacity="0.2" strokeWidth="2" strokeLinecap="round" />
      <line x1="80" y1="74" x2="97" y2="71" stroke="#140404" strokeOpacity="0.12" strokeWidth="2" strokeLinecap="round" />
    </g>
    <g className="gd-breath-b">
      <rect x="160" y="28" width="54" height="68" rx="12" transform="rotate(11 187 62)" fill="#FFFFFF" stroke="#D97706" strokeOpacity="0.58" strokeWidth="1.6" />
      <polygon points="189,43 196,55 182,55" fill="#FFF8EB" stroke="#D97706" strokeWidth="1.5" strokeLinejoin="round" />
      <line x1="176" y1="65" x2="201" y2="69" stroke="#140404" strokeOpacity="0.2" strokeWidth="2" strokeLinecap="round" />
      <line x1="179" y1="72" x2="195" y2="75" stroke="#140404" strokeOpacity="0.12" strokeWidth="2" strokeLinecap="round" />
    </g>
    <g className="gd-breath-center">
      <rect x="112" y="18" width="56" height="74" rx="13" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.9" />
      <rect x="124" y="32" width="32" height="18" rx="6" fill="#FFF8EB" stroke="#D97706" strokeWidth="1.4" />
      <path d="M134 41H146M143 37.5L146.5 41L143 44.5" stroke="#9A4D04" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="124" y1="63" x2="156" y2="63" stroke="#140404" strokeOpacity="0.26" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="124" y1="72" x2="146" y2="72" stroke="#140404" strokeOpacity="0.14" strokeWidth="2.2" strokeLinecap="round" />
    </g>
    <rect x="52" y="106" width="60" height="19" rx="9.5" fill="#FFFFFF" stroke="#E4E4E7" strokeWidth="1.2" />
    <text x="82" y="118.5" textAnchor="middle" fill="#140404" fontSize="9" fontWeight="600">
      Past Papers
    </text>
    <rect x="118" y="106" width="68" height="19" rx="9.5" fill="#FFFFFF" stroke="#E4E4E7" strokeWidth="1.2" />
    <text x="152" y="118.5" textAnchor="middle" fill="#140404" fontSize="9" fontWeight="600">
      Target Papers
    </text>
    <rect x="192" y="106" width="40" height="19" rx="9.5" fill="#FFF8EB" stroke="#D97706" strokeWidth="1.2" />
    <text x="212" y="118.5" textAnchor="middle" fill="#9A4D04" fontSize="9" fontWeight="700">
      Both
    </text>
  </svg>
);

// ============================================================================
// INTEGER-SNAPPED, COMPOSITOR-FIRST SPOTLIGHT OVERLAY (DEMO 1)
// Uses an evenodd SVG cutout (no alpha-mask rasterization),
// cached card size via ResizeObserver (no per-frame DOM layout reads),
// Mora's canonical --mora-ease-out curve,
// and integer left/top with transform:none at rest for crisp Windows text.
// ============================================================================

const PREVIEW_BAR_H = 0;
const APP_HEADER_BOTTOM = 64;

const InlineClickCursor: React.FC<{ className?: string }> = ({
  className = '-bottom-4 -right-2'
}) => (
  <span
    aria-hidden="true"
    className={`mora-cursor-enter pointer-events-none absolute z-30 select-none ${className}`}
  >
    <span
      className="mora-tap-burst absolute -top-2 -left-2 w-5 h-5 rounded-full border-2 border-[#2ac852]/75"
      style={{ animationDelay: '180ms' }}
    />
    <span className="mora-pointer-tap block origin-top-left" style={{ animationDelay: '180ms' }}>
      <svg
        width="26"
        height="30"
        viewBox="0 0 28 32"
        fill="none"
        className="drop-shadow-[0_4px_10px_rgba(20,4,4,0.32)]"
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
  pointerSelector?: string;
  stepNumber: number;
  totalSteps: number;
  title: string;
  description: string;
  cue?: string;
  padding?: number;
  radius?: number;
  wideCard?: boolean;
  isStickyTarget?: boolean;
  exiting?: boolean;
  pointerReady?: boolean;
  pointerDelayMs?: number;
  paceKey?: string;
  actionLabel?: string;
  actionDisabled?: boolean;
  pulseAction?: boolean;
  onAction?: () => void;
  onDisabledAction?: () => void;
  onSkip: () => void;
}

const SpotlightOverlay: React.FC<SpotlightOverlayProps> = ({
  selector,
  pointerSelector,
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
  actionLabel,
  actionDisabled = false,
  pulseAction = false,
  onAction,
  onDisabledAction,
  onSkip
}) => {
  const portalRoot = React.useContext(PortalRootContext);
  const [hasTarget, setHasTarget] = useState<boolean>(false);
  const [nudgeKey, setNudgeKey] = useState<number>(0);

  const scrimPathRef = useRef<SVGPathElement | null>(null);
  const ringBoxRef = useRef<HTMLDivElement | null>(null);
  const pointerWrapRef = useRef<HTMLDivElement | null>(null);
  const blockTopRef = useRef<HTMLDivElement | null>(null);
  const blockLeftRef = useRef<HTMLDivElement | null>(null);
  const blockRightRef = useRef<HTMLDivElement | null>(null);
  const blockBottomRef = useRef<HTMLDivElement | null>(null);
  const tooltipWrapRef = useRef<HTMLDivElement | null>(null);
  const tooltipCaretRef = useRef<HTMLDivElement | null>(null);

  const cachedTooltipHRef = useRef<number>(wideCard ? 116 : 168);
  const currentRectRef = useRef<IntegerSpotlightRect | null>(null);
  const cardAnchorRef = useRef<{ x: number; y: number } | null>(null);
  const cardGlideRef = useRef<{ fromX: number; fromY: number; toX: number; toY: number } | null>(null);
  const hasPaintedRef = useRef<boolean>(false);
  const morphRef = useRef<{ from: IntegerSpotlightRect; start: number; duration: number } | null>(
    null
  );
  const rafRef = useRef<number | null>(null);

  const readTargetState = useCallback((): {
    rect: IntegerSpotlightRect;
    pointer: { x: number; y: number } | null;
  } | null => {
    const root = portalRoot || document;
    const el = root.querySelector(selector) as HTMLElement | null;
    if (!el) return null;
    const raw = el.getBoundingClientRect();
    if (raw.width === 0 && raw.height === 0) return null;

    const width = Math.max(36, Math.round(raw.width + padding * 2));
    const height = Math.max(32, Math.round(raw.height + padding * 2));
    const effectiveRadius = Math.min(radius, Math.floor(width / 2), Math.floor(height / 2));

    let pointer: { x: number; y: number } | null = null;
    if (pointerSelector) {
      const pEl = root.querySelector(pointerSelector) as HTMLElement | null;
      const pr = pEl?.getBoundingClientRect();
      if (pr && pr.width > 0 && pr.height > 0) {
        pointer = {
          x: Math.round(pr.left + pr.width * 0.72),
          y: Math.round(pr.top + pr.height * 0.65)
        };
      }
    }

    return {
      rect: {
        top: Math.round(raw.top - padding),
        left: Math.round(raw.left - padding),
        width,
        height,
        radius: effectiveRadius
      },
      pointer
    };
  }, [portalRoot, selector, pointerSelector, padding, radius]);

  const computeCardPlacement = useCallback(
    (r: IntegerSpotlightRect) => {
      const vw = Math.round(window.innerWidth);
      const vh = Math.round(window.innerHeight);
      const clipTop = isStickyTarget ? PREVIEW_BAR_H : APP_HEADER_BOTTOM;
      const holeTop = Math.max(clipTop, Math.min(vh, Math.round(r.top)));
      const holeBottom = Math.max(holeTop, Math.min(vh, Math.round(r.top + r.height)));
      const tooltipW = Math.round(wideCard ? Math.min(700, vw - 24) : Math.min(388, vw - 24));
      const tooltipH = cachedTooltipHRef.current || (wideCard ? 116 : 168);
      const gap = wideCard ? 14 : 16;
      const fitsBelow = holeBottom + gap + tooltipH <= vh - 12;
      const fitsAbove =
        holeTop - gap - tooltipH >= (wideCard ? APP_HEADER_BOTTOM + 6 : PREVIEW_BAR_H + 10);

      let ty: number;
      let caretMode: 'top' | 'bottom' | 'none' = 'none';
      if (fitsBelow) {
        ty = holeBottom + gap;
        caretMode = 'top';
      } else if (fitsAbove) {
        ty = holeTop - gap - tooltipH;
        caretMode = 'bottom';
      } else {
        ty = Math.max(PREVIEW_BAR_H + 12, vh - tooltipH - 14);
        caretMode = 'none';
      }

      const targetCx = Math.round(r.left) + Math.round(r.width) / 2;
      const tx = Math.round(
        wideCard && caretMode === 'none'
          ? Math.max(12, (vw - tooltipW) / 2)
          : Math.max(12, Math.min(vw - tooltipW - 12, targetCx - tooltipW / 2))
      );
      return {
        tx,
        ty: Math.round(ty),
        tooltipW,
        caretMode,
        caretLeft: Math.round(Math.max(24, Math.min(tooltipW - 24, targetCx - tx)) - 6)
      };
    },
    [wideCard, isStickyTarget]
  );

  const commitBlockersAndCard = useCallback(
    (r: IntegerSpotlightRect) => {
      const vw = Math.round(window.innerWidth);
      const vh = Math.round(window.innerHeight);
      const clipTop = isStickyTarget ? PREVIEW_BAR_H : APP_HEADER_BOTTOM;
      const holeLeft = Math.max(0, Math.min(vw, Math.round(r.left)));
      const holeRight = Math.max(holeLeft, Math.min(vw, Math.round(r.left + r.width)));
      const holeTop = Math.max(clipTop, Math.min(vh, Math.round(r.top)));
      const holeBottom = Math.max(holeTop, Math.min(vh, Math.round(r.top + r.height)));
      const visW = Math.max(0, holeRight - holeLeft);
      const visH = Math.max(0, holeBottom - holeTop);

      if (ringBoxRef.current) {
        const rs = ringBoxRef.current.style;
        rs.transform = `translate3d(${holeLeft}px, ${holeTop}px, 0)`;
        rs.width = `${visW}px`;
        rs.height = `${visH}px`;
        rs.borderRadius = `${Math.min(Math.round(r.radius), Math.floor(visW / 2), Math.floor(visH / 2))}px`;
        rs.opacity = visW > 0 && visH > 0 ? '1' : '0';
      }

      if (blockTopRef.current) {
        blockTopRef.current.style.height = `${Math.max(0, holeTop - PREVIEW_BAR_H)}px`;
      }
      if (blockLeftRef.current) {
        blockLeftRef.current.style.top = `${holeTop}px`;
        blockLeftRef.current.style.width = `${holeLeft}px`;
        blockLeftRef.current.style.height = `${visH}px`;
      }
      if (blockRightRef.current) {
        blockRightRef.current.style.top = `${holeTop}px`;
        blockRightRef.current.style.left = `${holeRight}px`;
        blockRightRef.current.style.height = `${visH}px`;
      }
      if (blockBottomRef.current) {
        blockBottomRef.current.style.top = `${holeBottom}px`;
      }

      if (tooltipWrapRef.current) {
        const pos = computeCardPlacement(r);
        const ws = tooltipWrapRef.current.style;
        if (ws.width !== `${pos.tooltipW}px`) ws.width = `${pos.tooltipW}px`;
        ws.left = `${pos.tx}px`;
        ws.top = `${pos.ty}px`;
        ws.transform = '';
        cardAnchorRef.current = { x: pos.tx, y: pos.ty };

        if (tooltipCaretRef.current) {
          const border = wideCard
            ? '1.5px solid #9CE2B7'
            : '1.5px solid rgba(30, 168, 70, 0.36)';
          const cs = tooltipCaretRef.current.style;
          cs.left = `${pos.caretLeft}px`;
          cs.top = '';
          cs.bottom = '';
          cs.borderTop = 'none';
          cs.borderLeft = 'none';
          cs.borderRight = 'none';
          cs.borderBottom = 'none';
          if (pos.caretMode === 'top') {
            cs.display = 'block';
            cs.top = '-7px';
            cs.borderTop = border;
            cs.borderLeft = border;
          } else if (pos.caretMode === 'bottom') {
            cs.display = 'block';
            cs.bottom = '-7px';
            cs.borderBottom = border;
            cs.borderRight = border;
          } else {
            cs.display = 'none';
          }
        }
      }
    },
    [wideCard, isStickyTarget, computeCardPlacement]
  );

  /** Write-only paint pass: updates cutout, ring, pointer, and GPU card glide offset (0 layout reads, 0 left/top thrash during morph) */
  const paint = useCallback(
    (
      r: IntegerSpotlightRect,
      pointer: { x: number; y: number } | null = null,
      morphProgress: number | null = null
    ) => {
      const vw = Math.round(window.innerWidth);
      const vh = Math.round(window.innerHeight);
      const clipTop = isStickyTarget ? PREVIEW_BAR_H : APP_HEADER_BOTTOM;
      const snapped: IntegerSpotlightRect = {
        top: Math.round(r.top),
        left: Math.round(r.left),
        width: Math.max(0, Math.round(r.width)),
        height: Math.max(0, Math.round(r.height)),
        radius: Math.max(0, Math.round(r.radius))
      };

      if (scrimPathRef.current) {
        scrimPathRef.current.setAttribute('d', roundedRectCutoutPath(vw, vh, clipTop, snapped));
      }

      const holeLeft = Math.max(0, Math.min(vw, snapped.left));
      const holeRight = Math.max(holeLeft, Math.min(vw, snapped.left + snapped.width));
      const holeTop = Math.max(clipTop, Math.min(vh, snapped.top));
      const holeBottom = Math.max(holeTop, Math.min(vh, snapped.top + snapped.height));
      const visW = Math.max(0, holeRight - holeLeft);
      const visH = Math.max(0, holeBottom - holeTop);

      if (pointerWrapRef.current) {
        if (pointer) {
          const px = Math.round(Math.max(12, Math.min(vw - 26, pointer.x)));
          const py = Math.round(Math.max(clipTop + 4, Math.min(vh - 28, pointer.y)));
          pointerWrapRef.current.style.transform = `translate3d(${px}px, ${py}px, 0)`;
          pointerWrapRef.current.style.opacity = '1';
        } else {
          pointerWrapRef.current.style.opacity = '0';
        }
      }

      // During active morph: GPU-glide the card via translate3d only (zero per-frame left/top/width/height/blocker layout writes)
      if (morphProgress !== null && morphProgress < 1 && tooltipWrapRef.current && cardGlideRef.current) {
        if (ringBoxRef.current) ringBoxRef.current.style.opacity = '0';
        const g = cardGlideRef.current;
        const dx = Math.round((g.fromX - g.toX) * (1 - morphProgress));
        const dy = Math.round((g.fromY - g.toY) * (1 - morphProgress));
        tooltipWrapRef.current.style.transform = dx === 0 && dy === 0 ? '' : `translate3d(${dx}px, ${dy}px, 0)`;
      } else {
        cardGlideRef.current = null;
        commitBlockersAndCard(snapped);
      }

      // Keep ring hidden only while morphing; commitBlockersAndCard restores opacity at settle
      if (morphProgress !== null && morphProgress < 1 && ringBoxRef.current && visW > 0 && visH > 0) {
        ringBoxRef.current.style.opacity = '0';
      }

      currentRectRef.current = snapped;
    },
    [isStickyTarget, commitBlockersAndCard]
  );

  // Ordered choreography: settle container scroll synchronously FIRST -> glide spotlight with --mora-ease-out -> commit transform:none at rest
  useLayoutEffect(() => {
    const cancelRaf = () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };

    const root = portalRoot || document;
    const el = root.querySelector(selector) as HTMLElement | null;

    if (el && !isStickyTarget && !exiting && portalRoot) {
      const r = el.getBoundingClientRect();
      if (wideCard) {
        if (r.top < APP_HEADER_BOTTOM + 6) {
          scrollContainerToTop(portalRoot, 'auto');
        }
      } else if (r.top < APP_HEADER_BOTTOM + 10 || r.bottom > window.innerHeight - 190) {
        const desiredTop = APP_HEADER_BOTTOM + 24;
        const delta = r.top - desiredTop;
        portalRoot.scrollTop = Math.max(0, Math.round(portalRoot.scrollTop + delta));
      }
    }

    if (tooltipWrapRef.current) {
      const measuredH = Math.round(tooltipWrapRef.current.getBoundingClientRect().height);
      if (measuredH > 0) cachedTooltipHRef.current = measuredH;
    }

    const reduced = prefersReducedMotion();

    const renderAt = (now: number): boolean => {
      const target = readTargetState();
      if (!target) {
        setHasTarget(false);
        return false;
      }
      setHasTarget(true);

      const morph = morphRef.current;
      if (morph && !reduced && morph.duration > 0) {
        const rawT = Math.min(1, (now - morph.start) / morph.duration);
        const t = easeOutMora(rawT);
        paint(
          {
            top: morph.from.top + (target.rect.top - morph.from.top) * t,
            left: morph.from.left + (target.rect.left - morph.from.left) * t,
            width: morph.from.width + (target.rect.width - morph.from.width) * t,
            height: morph.from.height + (target.rect.height - morph.from.height) * t,
            radius: morph.from.radius + (target.rect.radius - morph.from.radius) * t
          },
          target.pointer,
          rawT < 1 ? t : null
        );
        if (rawT < 1) return true;
        morphRef.current = null;
      } else {
        morphRef.current = null;
        paint(target.rect, target.pointer, null);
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

    const initialTarget = readTargetState();
    if (initialTarget) {
      setHasTarget(true);
      if (reduced) {
        morphRef.current = null;
        cardGlideRef.current = null;
        paint(initialTarget.rect, initialTarget.pointer, null);
        hasPaintedRef.current = true;
      } else if (hasPaintedRef.current && currentRectRef.current) {
        const prevAnchor = cardAnchorRef.current;
        commitBlockersAndCard(initialTarget.rect);
        const nextAnchor = cardAnchorRef.current;
        if (prevAnchor && nextAnchor) {
          cardGlideRef.current = {
            fromX: prevAnchor.x,
            fromY: prevAnchor.y,
            toX: nextAnchor.x,
            toY: nextAnchor.y
          };
        }
        paint(currentRectRef.current, initialTarget.pointer, 0);
        morphRef.current = {
          from: { ...currentRectRef.current },
          start: performance.now(),
          duration: 260
        };
        cancelRaf();
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        commitBlockersAndCard(initialTarget.rect);
        const expand = 12;
        const fromRect: IntegerSpotlightRect = {
          top: initialTarget.rect.top - expand,
          left: initialTarget.rect.left - expand,
          width: initialTarget.rect.width + expand * 2,
          height: initialTarget.rect.height + expand * 2,
          radius: initialTarget.rect.radius + expand
        };
        paint(fromRect, initialTarget.pointer, 0);
        morphRef.current = {
          from: fromRect,
          start: performance.now(),
          duration: 240
        };
        hasPaintedRef.current = true;
        cancelRaf();
        rafRef.current = window.requestAnimationFrame(tick);
      }
    } else {
      setHasTarget(false);
    }

    const snapOnUserScroll = () => {
      if (morphRef.current) {
        morphRef.current = null;
        cardGlideRef.current = null;
        cancelRaf();
      }
      const target = readTargetState();
      if (target) paint(target.rect, target.pointer, null);
    };

    const syncInstant = () => {
      if (tooltipWrapRef.current) {
        const h = Math.round(tooltipWrapRef.current.getBoundingClientRect().height);
        if (h > 0) cachedTooltipHRef.current = h;
      }
      const stillMorphing = renderAt(performance.now());
      if (stillMorphing && rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener('wheel', snapOnUserScroll, { passive: true });
    window.addEventListener('touchmove', snapOnUserScroll, { passive: true });
    portalRoot?.addEventListener('scroll', syncInstant, { passive: true });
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
      portalRoot?.removeEventListener('scroll', syncInstant);
      window.removeEventListener('resize', syncInstant);
      ro?.disconnect();
    };
  }, [selector, pointerSelector, stepNumber, padding, radius, isStickyTarget, wideCard, exiting, readTargetState, paint, commitBlockersAndCard, portalRoot]);

  useLayoutEffect(() => {
    if (tooltipWrapRef.current) {
      const h = Math.round(tooltipWrapRef.current.getBoundingClientRect().height);
      if (h > 0) cachedTooltipHRef.current = h;
    }
    if (currentRectRef.current && !morphRef.current) {
      const target = readTargetState();
      if (target) paint(target.rect, target.pointer, null);
    }
  }, [title, description, cue, actionLabel, wideCard, pointerReady, readTargetState, paint]);

  const handleOutsideClick = () => {
    if (exiting) return;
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
          '"Mora Inter", "Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
      }}
      aria-live="polite"
    >
      {/* Single evenodd SVG path cutout — no offscreen alpha-mask buffer and no stroke-width paint loop */}
      <svg aria-hidden="true" className="fixed inset-0 w-full h-full pointer-events-none block">
        <path ref={scrimPathRef} fill="rgba(20, 4, 4, 0.54)" fillRule="evenodd" />
      </svg>

      {/* GPU-composited crisp highlight ring around cutout (opacity-only subtle pulse when ready) */}
      <div
        ref={ringBoxRef}
        aria-hidden="true"
        className="fixed top-0 left-0 pointer-events-none transition-opacity duration-150 ease-out"
        style={{
          border: '2px solid #FFFFFF',
          boxShadow: '0 0 0 3px rgba(42, 200, 82, 0.42)'
        }}
      >
        {pointerReady && !exiting ? (
          <div
            className="mora-ring-pulse absolute -inset-[4px] pointer-events-none"
            style={{
              borderRadius: 'inherit',
              border: '2px solid rgba(42, 200, 82, 0.72)'
            }}
          />
        ) : null}
      </div>

      {/* Overlay-driven click pointer anchored cleanly to the live production button */}
      <div
        ref={pointerWrapRef}
        aria-hidden="true"
        className="fixed top-0 left-0 z-40 pointer-events-none"
        style={{ opacity: 0 }}
      >
        {pointerReady && pointerSelector && !exiting ? (
          <span className="mora-cursor-enter block">
            <span
              className="mora-tap-burst absolute -top-2 -left-2 w-5 h-5 rounded-full border-2 border-[#2ac852]/75"
              style={{ animationDelay: '180ms' }}
            />
            <span className="mora-pointer-tap block origin-top-left" style={{ animationDelay: '180ms' }}>
              <svg
                width="26"
                height="30"
                viewBox="0 0 28 32"
                fill="none"
                className="drop-shadow-[0_4px_10px_rgba(20,4,4,0.32)]"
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

      {/* Lock spotlight cutout target clicks until the moving timing bar finishes (Skip on z-50 card stays clickable) */}
      {!exiting && !pointerReady ? (
        <div
          aria-hidden="true"
          data-pace-lock="true"
          onClick={handleOutsideClick}
          className="fixed inset-0 z-20 pointer-events-auto cursor-default"
        />
      ) : null}

      {/* Unified floating guide card — integer left/top with transform:none at rest for razor-sharp ClearType text */}
      <div
        ref={tooltipWrapRef}
        data-tour-card=""
        className={`fixed z-50 ${blockerPointerClass}`}
        style={{ top: '0px', left: '0px' }}
      >
        <div
          key={`spot-card-${stepNumber}`}
          className={`${
            exiting ? 'mora-popup-out' : 'mora-popup-in'
          } relative rounded-2xl bg-white shadow-[0_20px_52px_rgba(20,4,4,0.26),0_0_0_3px_rgba(30,168,70,0.09)] ${
            wideCard
              ? 'border-[1.5px] border-[#9CE2B7] px-5 sm:px-6 py-4'
              : 'border-[1.5px] border-[rgba(30,168,70,0.36)] p-5'
          }`}
        >
          {/* GPU-composited reading-pace hairline (scaleX 0 -> 1) */}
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

          <div
            ref={tooltipCaretRef}
            aria-hidden="true"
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
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1EA846] flex-shrink-0" />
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
                    className="px-3 py-2 rounded-[54px] text-[12.5px] font-medium text-[rgba(20,4,4,0.52)] hover:text-[#140404] cursor-pointer whitespace-nowrap transition-colors duration-150"
                  >
                    Skip
                  </button>
                  {actionLabel && onAction ? (
                    <span className="relative inline-flex">
                      <button
                        type="button"
                        disabled={!pointerReady}
                        aria-disabled={Boolean(actionDisabled || !pointerReady)}
                        onClick={() => {
                          if (!pointerReady) {
                            handleOutsideClick();
                            return;
                          }
                          if (actionDisabled) {
                            handleOutsideClick();
                            onDisabledAction?.();
                            return;
                          }
                          onAction();
                        }}
                        className={`px-5 py-2.5 rounded-[54px] text-[13px] font-semibold inline-flex items-center gap-1.5 transition-[background-color,border-color,color,transform,scale] duration-150 ease-out whitespace-nowrap ${
                          !pointerReady
                            ? 'bg-[#F3F4F6] border border-[#E5E7EB] text-[#9CA3AF] cursor-not-allowed'
                            : actionDisabled
                              ? 'bg-[#F3F4F6] border border-[#D4D8DF] text-[#4B5563] hover:bg-[#EAECEF] cursor-pointer'
                              : pulseAction
                                ? 'mora-btn-ready bg-[#140404] hover:bg-[#241414] text-white border border-[#140404] shadow-[0_6px_18px_rgba(20,4,4,0.18)] active:scale-[0.97] cursor-pointer'
                                : 'bg-[#F5F6F8] border border-[#D4D8DF] text-[#1F2937] hover:bg-[#140404] hover:border-[#140404] hover:text-white active:scale-[0.97] cursor-pointer'
                        }`}
                      >
                        <span>{actionLabel}</span>
                        <ArrowRight
                          className={`w-3.5 h-3.5 flex-shrink-0 transition-colors duration-150 ${
                            !pointerReady || actionDisabled
                              ? 'text-[#9CA3AF]'
                              : pulseAction
                                ? 'text-[#2ac852]'
                                : 'text-[#6B7280]'
                          }`}
                        />
                      </button>
                      {pulseAction && !actionDisabled && pointerReady ? (
                        <InlineClickCursor className="-bottom-4 -right-2.5" />
                      ) : null}
                    </span>
                  ) : cue ? (
                    <span className="min-h-[30px] inline-flex items-center">
                      {pointerReady ? (
                        <span
                          key="wide-cue-ready"
                          className="mora-badge-pop inline-flex items-center px-3.5 py-1.5 rounded-[54px] bg-[#EAFAEE] border border-[#B6E8C6] text-[#007A52] text-[12px] font-semibold whitespace-nowrap"
                        >
                          {cue}
                        </span>
                      ) : (
                        <span
                          key="wide-cue-wait"
                          className="inline-flex items-center px-3.5 py-1.5 rounded-[54px] bg-[#F5F6F8] border border-[#E5E7EB] text-[#6B7280] text-[11.5px] font-medium whitespace-nowrap"
                        >
                          Take a look…
                        </span>
                      )}
                    </span>
                  ) : null}
                </div>
              </div>
            ) : (
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-full bg-[#F3EEFF] border border-[#E6DCFF] flex items-center justify-center flex-shrink-0 overflow-hidden">
                      <JanudaMascot
                        className="w-7 h-7 translate-y-[1px]"
                        showSparkles={false}
                        showShadow={false}
                      />
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[54px] bg-[#EAFAEE] text-[11px] font-bold uppercase tracking-[0.08em] text-[#007A52]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1EA846] flex-shrink-0" />
                      <span>
                        Step {stepNumber} of {totalSteps}
                      </span>
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={onSkip}
                    className="px-2.5 py-1 rounded-[54px] text-[12px] font-medium text-[rgba(20,4,4,0.48)] hover:text-[#140404] hover:bg-[#F5F6F8] cursor-pointer transition-colors duration-150"
                  >
                    Skip
                  </button>
                </div>

                <h3 className="text-[16.5px] font-bold tracking-[-0.25px] text-[#140404] leading-snug mt-3">
                  {title}
                </h3>
                <p className="text-[13.5px] text-[#374151] leading-[1.55] mt-1">{description}</p>

                {actionLabel && onAction ? (
                  <div className="mt-4 flex justify-end">
                    <button
                      type="button"
                      disabled={!pointerReady}
                      aria-disabled={Boolean(actionDisabled || !pointerReady)}
                      onClick={() => {
                        if (!pointerReady) {
                          handleOutsideClick();
                          return;
                        }
                        if (actionDisabled) {
                          handleOutsideClick();
                          onDisabledAction?.();
                          return;
                        }
                        onAction();
                      }}
                      className={`px-5 py-2 rounded-[54px] text-[12.5px] font-semibold inline-flex items-center gap-1.5 transition-[background-color,border-color,color,transform,scale] duration-150 ease-out whitespace-nowrap ${
                        !pointerReady
                          ? 'bg-[#F3F4F6] border border-[#E5E7EB] text-[#9CA3AF] cursor-not-allowed'
                          : 'bg-[#140404] hover:bg-[#241414] text-white active:scale-[0.97] cursor-pointer'
                      }`}
                    >
                      <span>{actionLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#2ac852]" />
                    </button>
                  </div>
                ) : cue ? (
                  <div className="mt-3.5 min-h-[28px] flex items-center">
                    {pointerReady ? (
                      <span
                        key="compact-cue-ready"
                        className="mora-badge-pop inline-flex items-center px-3 py-1 rounded-[54px] bg-[#EAFAEE] border border-[#B6E8C6] text-[#007A52] text-[12px] font-semibold"
                      >
                        {cue}
                      </span>
                    ) : (
                      <span
                        key="compact-cue-wait"
                        className="inline-flex items-center px-3 py-1 rounded-[54px] bg-[#F5F6F8] border border-[#E5E7EB] text-[#6B7280] text-[11.5px] font-medium"
                      >
                        Take a look…
                      </span>
                    )}
                  </div>
                ) : null}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(overlayContent, portalRoot || document.body) : overlayContent;
};

// ============================================================================
// DEMO 1 — FIRST-TIME APP TOUR OVER REAL PRODUCTION COMPONENTS
// ============================================================================

export const FirstTimeAppTourDemo: React.FC<{
  name?: string;
  onFinish?: () => void;
  onSkip?: () => void;
}> = ({ name, onFinish, onSkip }) => {
  const portalRoot = React.useContext(PortalRootContext);
  const cleanName =
    typeof name === 'string' && name.trim() && name.trim().toLowerCase() !== 'guest'
      ? name.trim()
      : '';

  const [step, setStep] = useState<TourStep>('welcome');
  const [page, setPage] = useState<AppPage>('home');
  const [welcomePhase, setWelcomePhase] = useState<'drop' | 'wave' | 'ready'>(() =>
    prefersReducedMotion() ? 'ready' : 'drop'
  );

  // Synthetic enrollment & interactive module state (zero writes to auth/DB/storage)
  const [enrolledIds, setEnrolledIds] = useState<string[]>([]);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [homeSelectedKey, setHomeSelectedKey] = useState<string>('mat-sci');
  const [homeTopicByModule, setHomeTopicByModule] = useState<Record<string, string>>({});
  const [activeModuleId, setActiveModuleId] = useState<string>('mat-sci');
  const [moduleSubTab, setModuleSubTab] = useState<'mastery' | 'archives'>('mastery');
  const [archiveSubTab, setArchiveSubTab] = useState<'past' | 'target'>('past');
  const [mixedModalOpen, setMixedModalOpen] = useState<boolean>(false);
  const [allPapersSavedDemo, setAllPapersSavedDemo] = useState<boolean>(false);
  const [showCompleteCard, setShowCompleteCard] = useState<boolean>(true);
  const [introExiting, setIntroExiting] = useState<boolean>(false);
  const [exitingSpotlight, setExitingSpotlight] = useState<Omit<SpotlightOverlayProps, 'onSkip'> | null>(
    null
  );
  const [readyPaceKey, setReadyPaceKey] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const toastRef = useRef<number | null>(null);
  const introExitRef = useRef<number | null>(null);
  const spotExitRef = useRef<number | null>(null);

  const pointerDelayMs = useMemo(() => {
    switch (step) {
      case 'spot-modules':
        return 2200;
      case 'spot-add-modules':
        return 2200;
      case 'spot-browse-add':
        return 2400;
      case 'spot-back-modules':
        return 2200;
      case 'spot-open-module':
        return 2400;
      case 'spot-topic-mastery':
        return 3200;
      case 'spot-past-papers':
        return 3200;
      case 'spot-target-papers':
        return 3200;
      case 'spot-mixed-practice':
        return 3200;
      case 'spot-home':
        return 2200;
      default:
        return 0;
    }
  }, [step]);

  const paceKey = step;
  const pointerReady = pointerDelayMs <= 0 || readyPaceKey === paceKey;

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

  const leaveIntroSmooth = useCallback((after: () => void) => {
    if (introExitRef.current !== null) window.clearTimeout(introExitRef.current);
    setIntroExiting(true);
    introExitRef.current = window.setTimeout(() => {
      introExitRef.current = null;
      setIntroExiting(false);
      after();
    }, prefersReducedMotion() ? 130 : 180);
  }, []);

  useEffect(() => {
    return () => {
      if (toastRef.current !== null) window.clearTimeout(toastRef.current);
      if (introExitRef.current !== null) window.clearTimeout(introExitRef.current);
      if (spotExitRef.current !== null) window.clearTimeout(spotExitRef.current);
    };
  }, []);

  useLayoutEffect(() => {
    scrollContainerToTop(portalRoot, 'auto');
  }, [page, portalRoot]);

  const welcomePlayedRef = useRef(false);
  useEffect(() => {
    if (step !== 'welcome') return;
    if (welcomePlayedRef.current || prefersReducedMotion()) {
      welcomePlayedRef.current = true;
      setWelcomePhase('ready');
      return;
    }
    welcomePlayedRef.current = true;
    setWelcomePhase('drop');
    const tLand = window.setTimeout(() => playMoraSound('drop-land', { fromTimer: true }), 460);
    const tWave = window.setTimeout(() => {
      setWelcomePhase('wave');
      playMoraSound('wave', { fromTimer: true });
    }, 860);
    const tReady = window.setTimeout(() => setWelcomePhase('ready'), 1320);
    return () => {
      window.clearTimeout(tLand);
      window.clearTimeout(tWave);
      window.clearTimeout(tReady);
    };
  }, [step]);

  const enrolledModules = useMemo(
    () => SEMESTER_1_MODULES.filter((m) => enrolledIds.includes(m.id)),
    [enrolledIds]
  );

  const activeModule = useMemo(
    () => SEMESTER_1_MODULES.find((m) => m.id === activeModuleId) ?? SEMESTER_1_MODULES[0],
    [activeModuleId]
  );

  const handleToggleModuleById = useCallback(
    (modId: string) => {
      if (savingId) return;
      const mod = SEMESTER_1_MODULES.find((m) => m.id === modId);
      if (!mod) return;
      const willRemove = enrolledIds.includes(mod.id);
      playMoraSound('tap');
      setSavingId(mod.id);
      window.setTimeout(() => {
        setEnrolledIds((prev) => {
          const exists = prev.includes(mod.id);
          const next = exists ? prev.filter((id) => id !== mod.id) : [...prev, mod.id];
          if (next.length > 0 && !next.includes(homeSelectedKey)) {
            setHomeSelectedKey(next[0]);
          }
          return next;
        });
        playMoraSound(willRemove ? 'remove' : 'add', { fromTimer: true });
        setSavingId(null);
      }, 220);
    },
    [savingId, enrolledIds, homeSelectedKey]
  );

  const handleNavModules = useCallback(() => {
    scrollContainerToTop(portalRoot, 'auto');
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
  }, [portalRoot, step, enrolledIds.length]);

  const handleOpenAddModules = useCallback(() => {
    scrollContainerToTop(portalRoot, 'auto');
    setPage('browse');
    if (step === 'spot-add-modules' || step === 'spot-open-module') {
      playMoraSound('step');
      setStep('spot-browse-add');
    } else {
      playMoraSound('tap');
    }
  }, [portalRoot, step]);

  const handleContinueFromBrowse = useCallback(() => {
    playMoraSound('step');
    scrollContainerToTop(portalRoot, 'auto');
    setStep('spot-back-modules');
  }, [portalRoot]);

  const handleReturnToMyModules = useCallback(() => {
    scrollContainerToTop(portalRoot, 'auto');
    setPage('modules');
    if (step === 'spot-browse-add' || step === 'spot-back-modules') {
      playMoraSound('step');
      if (enrolledIds.length === 0) {
        setEnrolledIds(['mat-sci']);
        setHomeSelectedKey('mat-sci');
        notify('Added Material Science');
      }
      setStep('spot-open-module');
    } else {
      playMoraSound('tap');
    }
  }, [portalRoot, step, enrolledIds.length, notify]);

  const handleOpenModule = useCallback(
    (modId: string) => {
      scrollContainerToTop(portalRoot, 'auto');
      setActiveModuleId(modId);
      setModuleSubTab('mastery');
      setArchiveSubTab('past');
      setMixedModalOpen(false);
      setAllPapersSavedDemo(false);
      setPage('module-detail');
      if (step === 'spot-open-module') {
        playMoraSound('step');
        setStep('spot-topic-mastery');
      } else {
        playMoraSound('tap');
      }
    },
    [portalRoot, step]
  );

  const handleStudyPathMemoryChange = useCallback(
    (next: StudyPathMemory) => {
      if (next.mode && next.mode !== moduleSubTab) {
        playMoraSound('toggle');
        setModuleSubTab(next.mode);
      }
      if (next.archiveSub && next.archiveSub !== archiveSubTab) {
        playMoraSound('toggle');
        setArchiveSubTab(next.archiveSub);
      }
      if (next.mode === 'archives') {
        const sub = next.archiveSub ?? archiveSubTab;
        if (step === 'spot-topic-mastery') {
          setStep(sub === 'target' ? 'spot-target-papers' : 'spot-past-papers');
        } else if (step === 'spot-past-papers' && sub === 'target') {
          setStep('spot-target-papers');
        } else if (step === 'spot-target-papers' && sub === 'past') {
          setStep('spot-past-papers');
        }
      } else if (next.mode === 'mastery' && (step === 'spot-past-papers' || step === 'spot-target-papers')) {
        setStep('spot-topic-mastery');
      }
    },
    [moduleSubTab, archiveSubTab, step]
  );

  const handleStudyPathDelegatedClick = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('[data-demo-back]')) {
        event.preventDefault();
        handleReturnToMyModules();
        return;
      }
      if (target.closest('[data-mixed-practice-card]')) {
        event.preventDefault();
        playMoraSound('tap');
        setMixedModalOpen(true);
        return;
      }
      if (target.closest('.mora-path-offline-btn')) {
        event.preventDefault();
        playMoraSound('add');
        notify('Saved paper copy for offline practice');
        return;
      }
      if (target.closest('.mora-path-action')) {
        event.preventDefault();
        playMoraSound('tap');
        notify('Starts a focused practice session in the live app');
      }
    },
    [handleReturnToMyModules, notify]
  );

  // Build real HomeView props from synthetic enrollment state
  const homeModules = useMemo<HomeModuleViewModel[]>(
    () =>
      enrolledModules.map((mod) => {
        const totalQs = mod.topics.reduce((acc, t) => acc + t.questions, 0);
        const chosenTopicKey = homeTopicByModule[mod.id] || mod.topics[0]?.id || 'mixed';
        const chosenIdx = mod.topics.findIndex((t) => t.id === chosenTopicKey);
        return {
          key: mod.id,
          label: mod.name,
          iconHtml: `<span class="modules-outline" style="color:${mod.accent}">${mod.iconSvg}</span>`,
          palette: mod.homePalette,
          semesterLabels: ['Semester 1'],
          topicNumber: chosenIdx >= 0 ? chosenIdx + 1 : null,
          mixed: chosenTopicKey === 'mixed',
          chosenTopicKey,
          previewTopics: mod.topics.map((t, idx) => ({
            key: t.id,
            unitKey: idx + 1,
            label: t.name,
            completed: idx === 0 && step === 'complete'
          })),
          hasTopics: true,
          loadState: 'ready',
          questionCount: totalQs,
          coverage: { attempted: 0, total: totalQs, percent: 0 }
        };
      }),
    [enrolledModules, homeTopicByModule, step]
  );

  // Build real MoraModulesPages props from synthetic Semester 1 catalog
  const moduleCardItems = useMemo<ModuleCardItem[]>(
    () =>
      SEMESTER_1_MODULES.map((mod) => ({
        id: mod.id,
        key: mod.id,
        code: mod.code,
        name: mod.name,
        semesterId: 'sem-1',
        departmentId: '',
        streamId: '',
        solvedQs: 0,
        totalQs: mod.topics.reduce((acc, t) => acc + t.questions, 0),
        hasUnits: true,
        available: true,
        enrolled: enrolledIds.includes(mod.id),
        pending: savingId === mod.id
      })),
    [enrolledIds, savingId]
  );

  const myGroups = useMemo<SemesterGroupItem[]>(() => {
    const enrolledCards = moduleCardItems.filter((c) => c.enrolled);
    if (enrolledCards.length === 0) return [];
    return [
      {
        id: 'sem-1',
        short: 'S1',
        label: 'Semester 1',
        joined: true,
        modules: enrolledCards
      }
    ];
  }, [moduleCardItems]);

  // Build real StudyPathView items for activeModule
  const studyMasteryItems = useMemo<StudyPathNodeItem[]>(
    () =>
      activeModule.topics.slice(0, 4).map((t, idx) => ({
        key: t.id,
        label: t.name,
        count: t.questions,
        detail: `${t.questions} questions · Unit ${idx + 1} of ${activeModule.topicCount}`,
        completed: false,
        actionsHtml: `<button type="button" class="mora-path-action">Open unit practice</button>`
      })),
    [activeModule]
  );

  const studyArchiveItems = useMemo<StudyPathNodeItem[]>(
    () =>
      EXAM_ARCHIVE_PAPERS.slice(0, Math.min(4, activeModule.paperCount)).map((p) => ({
        key: p.id,
        label: p.label,
        count: p.questions,
        detail: `${p.questions} questions · ${p.detail}`,
        actionsHtml: `<div class="mora-path-dock-actions"><button type="button" class="mora-path-action">Start paper</button><button type="button" class="mora-path-offline-btn">Save offline</button></div>`
      })),
    [activeModule.paperCount]
  );

  const studyTargetArchiveItems = useMemo<StudyPathNodeItem[]>(
    () =>
      TARGET_ARCHIVE_PAPERS.map((p) => ({
        key: p.id,
        label: p.label,
        count: p.questions,
        detail: `${p.questions} questions · ${p.detail}`,
        actionsHtml: `<div class="mora-path-dock-actions"><button type="button" class="mora-path-action">Start target paper</button><button type="button" class="mora-path-offline-btn">Save offline</button></div>`
      })),
    []
  );

  // Synthetic evaluator for real MixedPracticeStudioModal
  const evaluateDemoMixedPool = useCallback(
    (
      source: MixedSourceId,
      difficulty: MixedDifficultyId,
      selectedUnitKeys: number[]
    ): MixedPoolEvaluation => {
      const sourceFactor = source === 'both' ? 1 : source === 'past' ? 0.65 : 0.45;
      const diffFactor = difficulty === 'all' ? 1 : difficulty === 'normal' ? 0.72 : 0.35;
      const topicCounts: Record<number, number> = {};
      let availableCount = 0;
      activeModule.topics.forEach((t, idx) => {
        const unitKey = idx + 1;
        const count = Math.max(4, Math.round(t.questions * sourceFactor * diffFactor));
        topicCounts[unitKey] = count;
        if (selectedUnitKeys.includes(unitKey)) {
          availableCount += count;
        }
      });
      return {
        sourceAvailability: { past: true, target: true, both: true },
        difficultyAvailability: { all: true, normal: true, hard: true },
        topicCounts,
        availableCount,
        maxAllowed: Math.min(100, availableCount)
      };
    },
    [activeModule]
  );

  const spotlightConfig = useMemo<Omit<SpotlightOverlayProps, 'onSkip'> | null>(() => {
    if (mixedModalOpen) return null;
    const multipleEnrolled = enrolledModules.length > 1;
    const paceProps = {
      pointerReady,
      pointerDelayMs,
      paceKey
    };

    switch (step) {
      case 'spot-modules':
        return {
          ...paceProps,
          selector: '[data-tour="nav-modules"]',
          pointerSelector: '[data-tour="nav-modules"]',
          stepNumber: 1,
          totalSteps: 10,
          title: 'Open Modules',
          description:
            'Use Modules in the top bar anytime to manage your Semester 1 subjects or switch between courses.',
          cue: 'Click Modules above',
          padding: 5,
          radius: 999,
          isStickyTarget: true
        };
      case 'spot-add-modules':
        return {
          ...paceProps,
          selector: '[data-modules-add]',
          pointerSelector: '[data-modules-add]',
          stepNumber: 2,
          totalSteps: 10,
          title: 'Add your first modules',
          description:
            'Open the Semester 1 catalog to enroll in the subjects you are taking this term.',
          cue: 'Click + Add modules',
          padding: 6,
          radius: 999
        };
      case 'spot-browse-add':
        return {
          ...paceProps,
          selector: '[data-modules-view="browse"] .grid',
          pointerSelector:
            enrolledIds.length === 0 ? '[data-browse-toggle-module="mat-sci"]' : undefined,
          stepNumber: 3,
          totalSteps: 10,
          title:
            enrolledIds.length === 0
              ? 'Choose your subjects'
              : `${enrolledIds.length} ${enrolledIds.length === 1 ? 'module' : 'modules'} added`,
          description:
            enrolledIds.length === 0
              ? 'Add one or more Semester 1 subjects using + Add above, then continue.'
              : 'You can add more subjects here, or press Continue to view My Modules.',
          padding: 8,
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
          selector: '[data-browse-back]',
          pointerSelector: '[data-browse-back]',
          stepNumber: 4,
          totalSteps: 10,
          title: 'Return to My Modules',
          description:
            'Head back to My Modules to see your enrolled subjects organized in one place.',
          cue: 'Click Back above',
          padding: 5,
          radius: 999
        };
      case 'spot-open-module':
        return {
          ...paceProps,
          selector: multipleEnrolled ? '[data-modules-view="modules"] .grid' : '[data-module-card]',
          pointerSelector: '[data-module-card]',
          stepNumber: 5,
          totalSteps: 10,
          title: multipleEnrolled
            ? 'Open a module'
            : `Open ${enrolledModules[0]?.name ?? 'a module'}`,
          description:
            'Select an enrolled module to explore its Topic Mastery path, Exam Archives, and Mixed Practice.',
          cue: multipleEnrolled
            ? 'Click any module card'
            : `Open ${enrolledModules[0]?.name ?? 'module'}`,
          padding: multipleEnrolled ? 10 : 6,
          radius: multipleEnrolled ? 26 : 24,
          wideCard: multipleEnrolled
        };
      case 'spot-topic-mastery':
        return {
          ...paceProps,
          selector: '.mora-path-study',
          pointerSelector: '[data-path-mode="archives"]',
          stepNumber: 6,
          totalSteps: 10,
          title: 'Practise unit by unit',
          description: `Topic Mastery breaks ${activeModule.name} into focused stepping stones. Switch to Exam Archives above to view full papers.`,
          cue: 'Click Exam Archives above',
          padding: 8,
          radius: 26,
          wideCard: true
        };
      case 'spot-past-papers':
        return {
          ...paceProps,
          selector: '.mora-path-study',
          pointerSelector: '[data-archive-sub="target"]',
          stepNumber: 7,
          totalSteps: 10,
          title: 'Past Papers by batch & year',
          description:
            'Exam Archives expands into two dedicated sections. Past Papers organizes official end-semester papers for timed, guided, or offline practice.',
          cue: 'Click Target Papers above',
          padding: 8,
          radius: 26,
          wideCard: true
        };
      case 'spot-target-papers':
        return {
          ...paceProps,
          selector: '.mora-path-study',
          stepNumber: 8,
          totalSteps: 10,
          title: 'Curated Target Papers',
          description:
            'Target Papers delivers exam-weighted sets focused on high-yield syllabus areas. Modules without target sets yet route cleanly back to Past Papers.',
          padding: 8,
          radius: 26,
          wideCard: true,
          actionLabel: 'Continue',
          pulseAction: pointerReady,
          onAction: () => {
            playMoraSound('step');
            setStep('spot-mixed-practice');
          }
        };
      case 'spot-mixed-practice':
        return {
          ...paceProps,
          selector: '[data-mixed-practice-card]',
          pointerSelector: '[data-mixed-practice-card] .mora-mixed-card-cta',
          stepNumber: 9,
          totalSteps: 10,
          title: 'Launch Mixed Practice',
          description:
            'Combine Past Papers, Target Papers, or Both across selected topics, enable Smart Practice, set a custom question count or timer, and save all papers offline.',
          cue: 'Click Start on Mixed Practice',
          padding: 6,
          radius: 26,
          wideCard: false
        };
      case 'spot-home':
        return {
          ...paceProps,
          selector: '[data-tour="nav-home"]',
          pointerSelector: '[data-tour="nav-home"]',
          stepNumber: 10,
          totalSteps: 10,
          title: 'Return to Home',
          description:
            'Open Home in the top navigation bar to track your daily streak, accuracy, and revolving module cards.',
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
    mixedModalOpen,
    enrolledIds.length,
    enrolledModules,
    activeModule.name,
    pointerReady,
    pointerDelayMs,
    paceKey,
    handleContinueFromBrowse,
    notify
  ]);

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
      }, prefersReducedMotion() ? 130 : 190);
    },
    [spotlightConfig]
  );

  const handleNavHome = useCallback(() => {
    scrollContainerToTop(portalRoot, 'auto');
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
  }, [portalRoot, step, finishSpotlightSmooth]);

  const handleSkipTour = useCallback(() => {
    playMoraSound('tap');
    setMixedModalOpen(false);
    if (onSkip) {
      onSkip();
      return;
    }
    if (step === 'welcome' || step === 'smart-practice' || step === 'mixed-practice') {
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
  }, [step, leaveIntroSmooth, finishSpotlightSmooth, onSkip]);

  const isIntroOpen = step === 'welcome' || step === 'smart-practice' || step === 'mixed-practice';
  const activeSpotlight = spotlightConfig ?? exitingSpotlight;
  const isSpotlightActive = Boolean(spotlightConfig);

  return (
    <div className="min-h-dvh bg-[#FFFFFF] text-[#140404] relative pb-24">
      {/* Flex-centered Feedback Toast (transform:none at rest -> crisp ClearType text) */}
      {toast ? (
        <div
          className={`fixed inset-x-0 z-[70] flex justify-center pointer-events-none px-4 ${
            isSpotlightActive ? 'top-[16px]' : 'bottom-6'
          }`}
        >
          <div
            role="status"
            className={`${
              isSpotlightActive ? 'mora-toast-top' : 'mora-toast'
            } pl-2 pr-4 py-2 rounded-[54px] bg-white text-[#140404] text-xs font-semibold shadow-[0_10px_28px_rgba(20,4,4,0.14)] border border-[rgba(20,4,4,0.08)] flex items-center gap-2 whitespace-nowrap`}
          >
            <span className="w-5 h-5 rounded-full bg-[#EAFAEE] text-[#008A5E] flex items-center justify-center flex-shrink-0">
              <Check className="w-3 h-3 stroke-[3]" />
            </span>
            <span>{toast}</span>
          </div>
        </div>
      ) : null}

      {/* ===============================================================
          PART 1: 3-SLIDE WELCOME, SMART PRACTICE & MIXED PRACTICE MODAL
      =============================================================== */}
      {isIntroOpen ? (
        <div
          className={`${
            introExiting ? 'mora-backdrop-out pointer-events-none' : 'mora-backdrop-in'
          } fixed inset-0 z-[65] backdrop-blur-[6px] flex items-center justify-center p-4`}
          style={{ backgroundColor: 'rgba(20, 4, 4, 0.36)' }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={
              step === 'welcome'
                ? 'Welcome to MORA'
                : step === 'smart-practice'
                  ? 'Smart Practice overview'
                  : 'Mixed Practice overview'
            }
            className={`${
              introExiting ? 'mora-modal-exit' : 'mora-modal-arrive'
            } relative w-full max-w-[492px] rounded-[32px] bg-white border border-[rgba(20,4,4,0.08)] shadow-[0_28px_72px_rgba(20,4,4,0.2)] px-7 sm:px-10 pt-8 pb-7 text-center overflow-hidden`}
          >
            <button
              type="button"
              onClick={handleSkipTour}
              className="absolute top-5 right-5 px-3 py-1 rounded-[54px] text-[12px] font-medium text-[rgba(20,4,4,0.44)] hover:text-[#140404] hover:bg-[#F5F6F8] transition-colors duration-150 cursor-pointer"
            >
              Skip
            </button>

            {step === 'welcome' ? (
              <div key="slide-welcome" className="flex flex-col items-center">
                <div
                  aria-hidden="true"
                  className="relative h-[156px] w-full flex flex-col items-center justify-end pb-3 select-none"
                >
                  <div
                    className="absolute bottom-4 w-44 h-28 rounded-full pointer-events-none"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(124, 58, 237, 0.12) 0%, rgba(30, 168, 70, 0.06) 52%, transparent 74%)'
                    }}
                  />

                  <span className="mora-impact-ring absolute bottom-4 w-36 h-8 rounded-full border-2 border-[#2ac852]/70 pointer-events-none" />

                  <div className="mora-mascot-drop relative z-20 -mb-2 origin-bottom">
                    <div className={welcomePhase === 'ready' ? 'mora-float-gentle' : ''}>
                      <JanudaMascot
                        className="w-[96px] h-[96px]"
                        showShadow={false}
                        waving={welcomePhase !== 'drop'}
                        happy={welcomePhase === 'ready'}
                      />
                    </div>
                  </div>

                  <div className="mora-platform-bump relative z-10 flex items-center justify-center">
                    <div className="relative w-40 h-7 rounded-[50%] bg-[#EEF1F5] border border-[#DCE1E8] shadow-[0_6px_0_#D8DEE6,0_14px_24px_rgba(20,4,4,0.1)] flex items-center justify-center">
                      <span className="mora-drop-shadow w-16 h-2.5 rounded-full bg-[#140404]/18" />
                    </div>
                  </div>
                </div>

                <div
                  className={`mt-4 flex flex-col items-center transition-[opacity,transform,translate,visibility] duration-250 ease-out ${
                    welcomePhase === 'ready'
                      ? 'opacity-100 translate-y-0 visible'
                      : 'opacity-0 translate-y-2 pointer-events-none invisible'
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[54px] bg-[#F0FBF4] border border-[#D4F5DD] text-[#008A5E] text-[10.5px] font-bold uppercase tracking-[0.06em]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1EA846]" />
                    <span>University of Moratuwa · Engineering</span>
                  </span>

                  <h1 className="mt-3.5 text-[28px] sm:text-[32px] font-bold tracking-[-0.75px] leading-[1.12] text-[#140404]">
                    {cleanName ? `Welcome to MORA, ${cleanName}` : 'Welcome to MORA'}
                  </h1>

                  <p className="mt-2.5 text-[14.5px] leading-[1.62] text-[rgba(20,4,4,0.66)] max-w-[376px]">
                    Master Semester 1 modules through structured topic paths, timed exam archives,
                    and guided step-by-step explanations.
                  </p>

                  <div className="mt-6 w-full sm:w-auto flex flex-col sm:flex-row items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        unlockMoraAudio();
                        playMoraSound('step');
                        setStep('smart-practice');
                      }}
                      className="group w-full sm:w-auto px-7 h-12 rounded-[54px] bg-[#140404] hover:bg-[#231414] active:scale-[0.97] text-white text-[14px] font-semibold inline-flex items-center justify-center gap-2 shadow-[0_10px_24px_rgba(20,4,4,0.16)] transition-[background-color,transform,scale] duration-150 ease-out cursor-pointer whitespace-nowrap"
                    >
                      <span>Get started</span>
                      <ArrowRight className="w-4 h-4 text-[#2ac852] transition-[transform,translate] duration-150 group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </div>
            ) : step === 'smart-practice' ? (
              <div key="slide-smart" className="mora-slide-card flex flex-col items-center">
                <div className="relative h-[156px] w-full flex items-center justify-center select-none">
                  <IntroSmartPracticeArt />
                </div>

                <span className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-[54px] bg-[#F5F1FF] border border-[#E5DBFF] text-[#6D28D9] text-[10.5px] font-bold uppercase tracking-[0.06em]">
                  <Sparkles className="w-3 h-3" />
                  <span>Smart Practice</span>
                </span>

                <h2 className="mt-3.5 text-[26px] sm:text-[29px] font-bold tracking-[-0.7px] leading-[1.15] text-[#140404]">
                  Turn weak spots into strengths
                </h2>

                <p className="mt-2.5 text-[14.5px] leading-[1.62] text-[rgba(20,4,4,0.66)] max-w-[376px]">
                  Missed questions resurface at the right moment between concepts you already
                  know—locking in mastery without repetitive drills.
                </p>

                <div className="mt-6 w-full flex items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      playMoraSound('tap');
                      setStep('welcome');
                    }}
                    className="h-12 px-5 rounded-[54px] bg-white border border-[#E2E4E9] hover:border-[#140404] active:scale-[0.97] text-[13.5px] font-semibold text-[#140404] inline-flex items-center gap-1.5 cursor-pointer transition-[border-color,color,transform,scale] duration-150"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playMoraSound('step');
                      setStep('mixed-practice');
                    }}
                    className="group flex-1 sm:flex-initial min-w-[164px] h-12 px-6 rounded-[54px] bg-[#140404] hover:bg-[#231414] active:scale-[0.97] text-white text-[14px] font-semibold inline-flex items-center justify-center gap-2 shadow-[0_10px_24px_rgba(20,4,4,0.16)] transition-[background-color,transform,scale] duration-150 ease-out cursor-pointer whitespace-nowrap"
                  >
                    <span>Next</span>
                    <ArrowRight className="w-4 h-4 text-[#2ac852] transition-[transform,translate] duration-150 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            ) : (
              <div key="slide-mixed" className="mora-slide-card flex flex-col items-center">
                <div className="relative h-[156px] w-full flex items-center justify-center select-none">
                  <IntroMixedPracticeArt />
                </div>

                <span className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-[54px] bg-[#FFF8EB] border border-[#EFC27E] text-[#9A4D04] text-[10.5px] font-bold uppercase tracking-[0.06em]">
                  <SlidersHorizontal className="w-3 h-3" />
                  <span>Custom Sessions</span>
                </span>

                <h2 className="mt-3.5 text-[26px] sm:text-[29px] font-bold tracking-[-0.7px] leading-[1.15] text-[#140404]">
                  Build your own Mixed Practice
                </h2>

                <p className="mt-2.5 text-[14.5px] leading-[1.62] text-[rgba(20,4,4,0.66)] max-w-[376px]">
                  Combine Past Papers and Target Papers across any topics, set your question count
                  or timer, and drill in Practice or Exam mode.
                </p>

                <div className="mt-6 w-full flex items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      playMoraSound('tap');
                      setStep('smart-practice');
                    }}
                    className="h-12 px-5 rounded-[54px] bg-white border border-[#E2E4E9] hover:border-[#140404] active:scale-[0.97] text-[13.5px] font-semibold text-[#140404] inline-flex items-center gap-1.5 cursor-pointer transition-[border-color,color,transform,scale] duration-150"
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
                    className="group flex-1 sm:flex-initial h-12 px-6 rounded-[54px] bg-[#140404] hover:bg-[#231414] active:scale-[0.97] text-white text-[14px] font-semibold inline-flex items-center justify-center gap-2 shadow-[0_10px_24px_rgba(20,4,4,0.16)] transition-[background-color,transform,scale] duration-150 ease-out cursor-pointer whitespace-nowrap"
                  >
                    <span>Show me around</span>
                    <ArrowRight className="w-4 h-4 text-[#2ac852] transition-[transform,translate] duration-150 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            )}

            {/* Minimal 3-Slide Indicators (color change only — zero width layout thrash) */}
            <div className="mt-6 flex items-center justify-center gap-1.5" aria-hidden="true">
              {(['welcome', 'smart-practice', 'mixed-practice'] as const).map((s, idx) => {
                const activeIdx = step === 'welcome' ? 0 : step === 'smart-practice' ? 1 : 2;
                return (
                  <span
                    key={s}
                    className={`h-1.5 rounded-full transition-colors duration-200 ${
                      idx === activeIdx
                        ? 'w-6 bg-[#140404]'
                        : idx < activeIdx
                          ? 'w-2.5 bg-[#15A842]'
                          : 'w-2 bg-[#E2E4E9]'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      ) : null}

      {/* Interactive Darkened Spotlight Overlay (Steps 1–10) */}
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
      <header className="sticky top-0 z-40 h-16 bg-white/95 backdrop-blur-md border-b border-[rgba(0,0,0,0.06)]">
        <div className="max-w-[1180px] mx-auto px-3 sm:px-6 h-full flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2.5 sm:gap-10 h-full min-w-0">
            <button
              type="button"
              onClick={handleNavHome}
              className="flex items-center cursor-pointer flex-shrink-0"
            >
              <MoraShieldLogo className="h-6 sm:h-7 w-auto" />
            </button>

            <nav className="flex items-center gap-1 sm:gap-3 h-full" aria-label="Primary">
              <button
                type="button"
                data-tour="nav-home"
                onClick={handleNavHome}
                className={`relative px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-[54px] flex items-center gap-1.5 sm:gap-2 text-[13px] sm:text-sm font-medium transition-[background-color,color,transform,scale] duration-150 active:scale-[0.97] cursor-pointer whitespace-nowrap ${
                  page === 'home'
                    ? 'text-[#140404] font-semibold bg-[#F5F6F8]'
                    : 'text-[rgba(0,0,0,0.52)] hover:text-[#140404] hover:bg-[#F8F9FA]'
                }`}
              >
                <Home className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span>Home</span>
              </button>

              <button
                type="button"
                data-tour="nav-modules"
                onClick={handleNavModules}
                className={`relative px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-[54px] flex items-center gap-1.5 sm:gap-2 text-[13px] sm:text-sm font-medium transition-[background-color,color,transform,scale] duration-150 active:scale-[0.97] cursor-pointer whitespace-nowrap ${
                  page !== 'home'
                    ? 'text-[#140404] font-semibold bg-[#F5F6F8]'
                    : 'text-[rgba(0,0,0,0.52)] hover:text-[#140404] hover:bg-[#F8F9FA]'
                }`}
              >
                <Layers className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span>Modules</span>
              </button>

              <button
                type="button"
                onClick={() => notify('Your profile, stats & leaderboards live here')}
                className="hidden sm:flex px-3.5 py-2 rounded-[54px] items-center gap-2 text-sm font-medium text-[rgba(0,0,0,0.52)] hover:text-[#140404] hover:bg-[#F8F9FA] transition-colors duration-150 cursor-pointer"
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
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-[54px] border border-[rgba(0,0,0,0.12)] hover:border-[#140404] active:scale-[0.97] text-xs font-medium text-[#140404] transition-[border-color,color,transform,scale] duration-150 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Install</span>
            </button>
            <button
              type="button"
              onClick={() => notify('Menu opened')}
              aria-label="Open menu"
              className="w-9 h-9 rounded-full border border-transparent hover:border-[rgba(0,0,0,0.12)] flex items-center justify-center text-[#140404] transition-colors duration-150 cursor-pointer"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* ===============================================================
          PAGE 1: REAL PRODUCTION HomeView (Streak + Empty Card / 3D Carousel)
      =============================================================== */}
      {page === 'home' ? (
        <div className="mora-page-fade tour-app-stage">
          {step === 'complete' && showCompleteCard ? (
            <div className="max-w-[1232px] mx-auto mb-6 mora-popup-in rounded-2xl bg-[#F3FCF6] border border-[#C6EED2] px-4 sm:px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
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
                {onFinish ? (
                  <button
                    type="button"
                    onClick={onFinish}
                    className="px-4 py-2 rounded-[54px] bg-[#140404] hover:bg-[#231414] active:scale-[0.97] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-[background-color,transform,scale] duration-150"
                  >
                    <span>Start exploring</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#2ac852]" />
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={() => (onFinish ? onFinish() : setShowCompleteCard(false))}
                  aria-label="Dismiss completion banner"
                  className="w-8 h-8 rounded-full hover:bg-[#DCF5E3] flex items-center justify-center text-[#008A5E] cursor-pointer transition-colors duration-150"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : null}

          <HomeView
            pending={false}
            signedIn={true}
            name={cleanName || 'Student'}
            streakText="0"
            answeredText="0"
            accuracyText="—"
            accuracyRatio={null}
            progressUnknown={false}
            offline={false}
            progressNoticeHtml=""
            manualTotal={0}
            manualCompleted={0}
            manualCompletedText="0"
            manualTotalText="0"
            weekDays={WEEKDAYS.map((day) => ({ day, done: false }))}
            modules={homeModules}
            selectedKey={homeSelectedKey}
            quickSemesters={QUICK_SEMESTERS}
            onSelectModule={(key) => {
              playMoraSound('tap');
              setHomeSelectedKey(key);
            }}
            onSelectTopic={(modKey, topicKey) => {
              playMoraSound('tap');
              setHomeTopicByModule((prev) => ({ ...prev, [modKey]: topicKey }));
            }}
            onPractice={(modKey) => handleOpenModule(modKey)}
            onRoute={(route) => {
              if (route === 'dashboard' || route === 'enrollmentCatalog') {
                handleOpenAddModules();
              } else {
                notify('Activity history opens here in the live app');
              }
            }}
            onOpenBrowseSemester={() => handleOpenAddModules()}
            onSignIn={() => notify('Signed-in demo session')}
            onRetryInventory={() => {}}
            onRetryModules={() => {}}
            onRetrySemesters={() => {}}
          />
        </div>
      ) : null}

      {/* ===============================================================
          PAGES 2 & 3: REAL PRODUCTION MoraModulesPages (My Modules & Browse)
      =============================================================== */}
      {page === 'modules' || page === 'browse' ? (
        <div className="mora-page-fade">
          <MoraModulesPages
            mode={page === 'browse' ? 'browse' : 'modules'}
            signedIn={true}
            enrollmentStatus="ready"
            semesterStatus="ready"
            myGroups={myGroups}
            browseSemesters={[
              {
                id: 'sem-1',
                short: 'S1',
                label: 'Semester 1',
                joined: enrolledIds.length > 0
              }
            ]}
            activeSemesterId="sem-1"
            activeSemesterJoined={enrolledIds.length > 0}
            departments={[]}
            activeDepartmentId=""
            streams={[]}
            activeStreamId=""
            browseModules={moduleCardItems}
            onOpenModule={(mod) => {
              if (page === 'browse' && step === 'spot-browse-add') {
                handleToggleModuleById(mod.key);
                return;
              }
              handleOpenModule(mod.key);
            }}
            onOpenBrowse={() => handleOpenAddModules()}
            onBackToModules={handleReturnToMyModules}
            onSelectSemester={() => {}}
            onSelectDepartment={() => {}}
            onSelectStream={() => {}}
            onToggleSemester={(_semId, join) => {
              playMoraSound(join ? 'add' : 'remove');
              if (join) {
                const allIds = SEMESTER_1_MODULES.map((m) => m.id);
                setEnrolledIds(allIds);
                setHomeSelectedKey(allIds[0]);
              } else {
                setEnrolledIds([]);
              }
            }}
            onToggleModule={(mod) => handleToggleModuleById(mod.key)}
            onSignIn={() => {}}
            onRetry={() => {}}
          />
        </div>
      ) : null}

      {/* ===============================================================
          PAGE 4: REAL PRODUCTION StudyPathView (3D Platforms + Morph Bar)
      =============================================================== */}
      {page === 'module-detail' ? (
        <div
          className="mora-page-fade tour-app-stage tour-app-stage--path"
          onClick={handleStudyPathDelegatedClick}
        >
          <StudyPathView
            moduleKey={activeModule.id}
            placementKey={`tour-${activeModule.id}`}
            label={activeModule.name}
            description={activeModule.subtitle}
            artworkHtml={buildModuleArtworkHtml(activeModule)}
            accent={activeModule.accent}
            deep={activeModule.deep}
            topicsCount={activeModule.topicCount}
            papersCount={activeModule.paperCount}
            noticeHtml=""
            masteryItems={studyMasteryItems}
            archiveItems={studyArchiveItems}
            targetArchiveItems={studyTargetArchiveItems}
            hasMixedPractice={true}
            mixedCardHtml={MIXED_CARD_HTML}
            archiveActionsHtml=""
            memory={{ mode: moduleSubTab, archiveSub: archiveSubTab }}
            onMemoryChange={handleStudyPathMemoryChange}
            scrollContainer={portalRoot}
            defaultMasteryDockOpen={true}
          />
        </div>
      ) : null}

      {/* ===============================================================
          STEP 9 MODAL: REAL PRODUCTION MixedPracticeStudioModal
      =============================================================== */}
      {mixedModalOpen ? (
        <div className="fixed inset-0 z-[65]">
          <MixedPracticeStudioModal
            moduleKey={activeModule.id}
            theme={{
              code: activeModule.code,
              name: activeModule.name,
              accent: activeModule.accent,
              accentDark: activeModule.deep,
              accentSoft: activeModule.softBg,
              accentBorder: `${activeModule.accent}66`
            }}
            baseTopics={activeModule.topics.map((t, idx) => ({
              unitKey: idx + 1,
              title: t.name
            }))}
            examAllowed={true}
            canSaveOffline={true}
            allPapersSaved={allPapersSavedDemo}
            savingOffline={false}
            initialSmartPractice={true}
            evaluatePool={evaluateDemoMixedPool}
            onSaveAllPapers={() => {
              playMoraSound('add');
              setAllPapersSavedDemo(true);
              notify('Preview: all papers marked saved offline');
            }}
            onOpenSmartSettings={() => notify('Smart Practice settings live in You → Settings')}
            onLaunch={() => {
              playMoraSound('step');
              setMixedModalOpen(false);
              if (step === 'spot-mixed-practice') {
                setStep('spot-home');
              } else {
                notify('Launches custom Mixed Practice session in the live app');
              }
            }}
            onClose={() => {
              playMoraSound('step');
              setMixedModalOpen(false);
              if (step === 'spot-mixed-practice') {
                setStep('spot-home');
              }
            }}
          />
        </div>
      ) : null}
    </div>
  );
};
