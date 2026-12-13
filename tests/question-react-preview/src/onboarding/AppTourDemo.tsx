import React, { useState, useEffect, useLayoutEffect, useRef, useCallback, useMemo, useId } from 'react';
import { createPortal } from 'react-dom';
import { Home, Layers, User, Download, Menu, ArrowRight, ArrowLeft, ArrowUp, Lightbulb, Droplet, Sigma, Code2, Check, CheckCircle2, Plus, Sparkles, FileText, BarChart2, X, BookOpen } from 'lucide-react';
import {
  PortalRootContext,
  scrollContainerToTop,
  unlockMoraAudio,
  playMoraSound,
  MoraShieldLogo,
  ModuleIcon,
  JanudaMascot,
  type MoraModule
} from './demoShared';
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


const QUICK_SEMESTERS = [
  { id: 'sem-1', short: 'S1', label: 'Semester 1' },
  { id: 'sem-2', short: 'S2', label: 'Semester 2' },
  { id: 'sem-3', short: 'S3', label: 'Semester 3' }
] as const;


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
          scrollContainerToTop(portalRoot, 'smooth');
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
      window.removeEventListener('scroll', syncInstant, { capture: true });
      portalRoot?.removeEventListener('scroll', syncInstant);
      window.removeEventListener('resize', syncInstant);
      ro?.disconnect();
    };
  }, [selector, stepNumber, padding, radius, isStickyTarget, wideCard, exiting, readTargetRect, paint, portalRoot]);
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

const DemoPlatformFootprint: React.FC<{
  paper?: boolean;
  selected: boolean;
  accent: string;
  deep: string;
  rim: string;
  tint: string;
}> = ({ paper = false, selected, accent, deep, rim, tint }) => {
  const glyph = paper
    ? 'M-7-9H3l4 4V9H-7ZM3-9v4h4M-3 1h6m-6 4h6'
    : 'M-9 6h7l2 3 2-3h7V-7H3L0-4l-3-3h-6ZM0-4V9';
  return (
    <span className="demo-path-footprint block flex-shrink-0">
      <svg
        viewBox="0 0 142 100"
        aria-hidden="true"
        focusable="false"
        className="block w-[108px] h-[76px] sm:w-[126px] sm:h-[88px] overflow-visible transition-all duration-200"
        style={{
          opacity: selected ? 1 : 0.62,
          filter: selected ? 'saturate(1.08)' : 'saturate(0.55) brightness(1.06)'
        }}
      >
        <ellipse
          cx="72"
          cy="78"
          rx="59"
          ry="11"
          fill="#19191916"
          style={{
            transformBox: 'fill-box',
            transformOrigin: 'center',
            transform: selected ? 'scale(1.06, 0.92)' : 'scale(1)',
            opacity: selected ? 0.68 : 1
          }}
        />
        {selected ? (
          <>
            <ellipse cx="71" cy="56" rx="68" ry="36" fill={`${accent}26`} stroke={`${accent}55`} strokeWidth="3" />
            <ellipse cx="71" cy="56" rx="63" ry="33" fill="none" stroke={accent} strokeWidth="3" />
          </>
        ) : null}
        <g
          style={{
            transformBox: 'fill-box',
            transformOrigin: 'center',
            transform: selected ? 'translateY(-5px) scale(1.04)' : 'translateY(0) scale(1)',
            transition: 'transform 260ms cubic-bezier(0.22, 0.8, 0.3, 1)'
          }}
        >
          <path d="M15 53h112v11c0 15-25 27-56 27S15 79 15 64Z" fill={deep} />
          <path d="M15 57 36 65l-4 16q-17-7-17-17Zm82 16 30-16v7q0 11-22 20Z" fill={rim} opacity="0.46" />
          <ellipse cx="71" cy="53" rx="56" ry="29" fill={accent} />
          <ellipse cx="71" cy="48" rx="47" ry="23" fill={rim} />
          <ellipse cx="71" cy="47" rx="37" ry="17" fill={selected ? '#FFFFFF' : tint} />
          <ellipse cx="71" cy="47" rx="42" ry="20" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeDasharray="33 5" />
          <path
            d={glyph}
            transform="translate(71 47)"
            fill="none"
            stroke={deep}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </span>
  );
};

const DemoStudyPathTrack: React.FC<{
  items: { id: string; title: string; detail: string }[];
  selectedIdx: number;
  onSelect: (idx: number) => void;
  paper?: boolean;
  accent: string;
  deep: string;
  rim: string;
  tint: string;
}> = ({ items, selectedIdx, onSelect, paper = false, accent, deep, rim, tint }) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const bends = ['12%', '4%', '20%', '26%'];

  const drawConnector = useCallback(() => {
    const track = trackRef.current;
    const svgPath = pathRef.current;
    if (!track || !svgPath || !track.isConnected) return;
    const frame = track.getBoundingClientRect();
    const footprints = [...track.querySelectorAll<HTMLElement>('.demo-path-footprint')];
    const points = footprints.map((el) => {
      const box = el.getBoundingClientRect();
      return [box.left + box.width / 2 - frame.left, box.top + box.height * 0.55 - frame.top] as const;
    });
    if (points.length < 2) return;
    const segments = points
      .slice(1)
      .map(([x, y], i) => {
        const [px, py] = points[i];
        const mid = (y + py) / 2;
        return `C ${px} ${mid}, ${x} ${mid}, ${x} ${y}`;
      })
      .join(' ');
    svgPath.setAttribute('d', `M ${points[0].join(' ')} ${segments}`);
  }, []);

  useLayoutEffect(() => {
    drawConnector();
    if (typeof window === 'undefined' || typeof window.ResizeObserver !== 'function' || !trackRef.current) return;
    const ro = new window.ResizeObserver(drawConnector);
    ro.observe(trackRef.current);
    return () => ro.disconnect();
  }, [drawConnector, items.length, paper]);

  return (
    <div ref={trackRef} className="relative isolate w-full pt-7 pb-2">
      {items.length > 1 ? (
        <svg className="absolute inset-0 -z-10 w-full h-full pointer-events-none" aria-hidden="true">
          <path
            ref={pathRef}
            fill="none"
            stroke={rim}
            strokeWidth="2"
            strokeDasharray="3 8"
            strokeLinecap="round"
          />
        </svg>
      ) : null}
      <ol className="m-0 p-0 list-none space-y-1.5">
        {items.map((item, idx) => {
          const isSelected = idx === selectedIdx;
          return (
            <li key={item.id} style={{ paddingLeft: bends[idx % bends.length] }} className="pr-2">
              <button
                type="button"
                aria-pressed={isSelected}
                onClick={() => onSelect(idx)}
                className="group grid grid-cols-[108px_minmax(0,1fr)] sm:grid-cols-[126px_minmax(0,1fr)] gap-3.5 sm:gap-5 items-center text-left w-full max-w-[380px] py-1 cursor-pointer bg-transparent border-0"
              >
                <div className="relative flex items-center justify-center">
                  {isSelected ? (
                    <JanudaMascot
                      className="w-[46px] h-[46px] absolute -top-9 left-1/2 -translate-x-1/2 z-10 mora-float-gentle pointer-events-none"
                      showSparkles={false}
                      showShadow={false}
                    />
                  ) : null}
                  <DemoPlatformFootprint
                    paper={paper}
                    selected={isSelected}
                    accent={accent}
                    deep={deep}
                    rim={rim}
                    tint={tint}
                  />
                </div>
                <span className="min-w-0">
                  <strong
                    className="block text-[15px] sm:text-[16px] leading-snug truncate transition-colors"
                    style={{ color: isSelected ? deep : '#555861' }}
                  >
                    {item.title}
                  </strong>
                  <small className="block text-[12.5px] leading-snug text-[#666666] tabular-nums">
                    {item.detail}
                  </small>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
};

// ============================================================================
// 4. DEMO 1 — FIRST-TIME APP TOUR (DROP-IN MASCOT + SMART PRACTICE + SPOTLIGHTS)
// ============================================================================

export const FirstTimeAppTourDemo: React.FC<{
  name?: string;
  onFinish?: () => void;
  onSkip?: () => void;
}> = ({ name, onFinish, onSkip }) => {
  const portalRoot = React.useContext(PortalRootContext);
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
    scrollContainerToTop(portalRoot, 'auto');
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
  };

  const handleOpenAddModules = () => {
    scrollContainerToTop(portalRoot, 'auto');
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
    scrollContainerToTop(portalRoot, 'auto');
    setStep('spot-back-modules');
  }, []);

  const handleReturnToMyModules = useCallback(() => {
    scrollContainerToTop(portalRoot, 'auto');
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
    scrollContainerToTop(portalRoot, 'auto');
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
                  className={`px-3.5 py-1.5 rounded-[54px] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                    enrolledIds.length === SEMESTER_1_MODULES.length
                      ? 'bg-white border border-[#DCE1E7] hover:border-[#140404] text-[#140404]'
                      : 'bg-[#140404] hover:bg-[#221313] text-white border border-transparent shadow-[0_4px_14px_rgba(20,4,4,0.12)]'
                  }`}
                >
                  {enrolledIds.length === SEMESTER_1_MODULES.length ? (
                    <span>Leave all</span>
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5 stroke-[2.6] text-[#2ac852]" />
                      <span>Join all</span>
                    </>
                  )}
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
          PAGE 4: MODULE DETAIL (REAL STUDYPATHVIEW STRUCTURE)
      =============================================================== */}
      {page === 'module-detail' ? (
        <main className="mora-page-fade max-w-[1100px] mx-auto px-5 sm:px-6 pt-5 pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(240px,0.82fr)_minmax(0,1fr)] gap-6 lg:gap-10 items-start">
            {/* Left Sticky Module Summary Column (matching StudyPathView) */}
            <div className="space-y-3">
              <button
                type="button"
                onClick={handleReturnToMyModules}
                aria-label="Back to My Modules"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[54px] bg-white border border-[#E5E7EB] hover:border-[#140404] text-xs font-semibold text-[rgba(20,4,4,0.68)] hover:text-[#140404] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to My Modules</span>
              </button>

              <aside className="rounded-[24px] bg-white border border-[#D3D7DE] shadow-[0_4px_18px_rgba(30,45,75,0.05)] p-6 sm:p-7 space-y-4">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center border"
                  style={{
                    backgroundColor: activeModule.softBg,
                    borderColor: `${activeModule.accent}30`
                  }}
                >
                  <ModuleIcon
                    id={activeModule.id}
                    className="w-8 h-8"
                    style={{ color: activeModule.accent }}
                  />
                </div>

                <div className="space-y-1.5">
                  <span className="inline-block text-[11px] font-mono font-semibold text-[rgba(20,4,4,0.46)]">
                    {activeModule.code} &middot; Semester 1
                  </span>
                  <h1 className="text-[26px] sm:text-[28px] font-bold tracking-[-0.025em] text-[#191919] leading-[1.18]">
                    {activeModule.name}
                  </h1>
                  <p className="text-[13.5px] leading-relaxed text-[#666666]">
                    {activeModule.subtitle}
                  </p>
                </div>

                <dl className="pt-4 border-t border-[#E5E5E5] flex flex-wrap items-center gap-x-5 gap-y-2 text-[13.5px]">
                  <div className="flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4" style={{ color: activeModule.accent }} />
                    <dd className="font-semibold text-[#191919] tabular-nums">{activeModule.topicCount}</dd>
                    <dt className="text-[#555555] text-[13px]">Topics</dt>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <FileText className="w-4 h-4" style={{ color: activeModule.accent }} />
                    <dd className="font-semibold text-[#191919] tabular-nums">{activeModule.paperCount}</dd>
                    <dt className="text-[#555555] text-[13px]">Complete papers</dt>
                  </div>
                </dl>
              </aside>
            </div>

            {/* Right Learning Path Column (real StudyPathView mode bar + 3D SVG platforms + bottom dock) */}
            <section
              data-tour="module-path-panel"
              aria-label="Learning Path"
              className="rounded-[24px] p-1 sm:p-2 space-y-3 overflow-visible"
            >
              {/* Real 2-column StudyPathView Mode Toolbar */}
              <div
                role="tablist"
                aria-label="Study mode"
                className="relative z-20 grid grid-cols-2 gap-1 p-[5px] rounded-[18px] bg-white border-2"
                style={{
                  borderColor: `${activeModule.accent}66`,
                  boxShadow: `0 4px 0 ${activeModule.accent}55`
                }}
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={moduleSubTab === 'mastery'}
                  data-tour="tab-topic-mastery"
                  onClick={() => handleSelectModuleTab('mastery')}
                  className="relative min-h-[44px] px-3 py-1.5 rounded-[11px] text-[14px] sm:text-[15px] font-semibold transition-all duration-200 cursor-pointer"
                  style={
                    moduleSubTab === 'mastery'
                      ? { backgroundColor: activeModule.softBg, color: activeModule.accent }
                      : { backgroundColor: '#FFFFFF', color: '#666666' }
                  }
                >
                  Topic Mastery
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={moduleSubTab === 'archives'}
                  data-tour="tab-exam-archives"
                  onClick={() => handleSelectModuleTab('archives')}
                  className={`relative min-h-[44px] px-3 py-1.5 rounded-[11px] text-[14px] sm:text-[15px] font-semibold transition-all duration-200 cursor-pointer ${
                    moduleSubTab !== 'archives' && step === 'spot-topic-mastery' && pointerReady
                      ? 'mora-add-pulse ring-[1.5px] ring-[#1EA846]'
                      : ''
                  }`}
                  style={
                    moduleSubTab === 'archives'
                      ? { backgroundColor: activeModule.softBg, color: activeModule.accent }
                      : { backgroundColor: '#FFFFFF', color: '#666666' }
                  }
                >
                  <span>Exam Archives</span>
                  {step === 'spot-topic-mastery' && pointerReady ? (
                    <InlineClickCursor className="-bottom-4 -right-2.5" />
                  ) : null}
                </button>
              </div>

              {moduleSubTab === 'mastery' ? (
                <div className="space-y-3">
                  <DemoStudyPathTrack
                    items={displayedTopics.map((t) => ({
                      id: t.id,
                      title: t.name,
                      detail: `${t.questions} questions`
                    }))}
                    selectedIdx={selectedTopicIdx}
                    onSelect={(idx) => {
                      playMoraSound('tap');
                      setSelectedTopicIdx(idx);
                    }}
                    accent={activeModule.accent}
                    deep={activeModule.accent}
                    rim={`${activeModule.accent}66`}
                    tint={activeModule.softBg}
                  />

                  {/* Real StudyPathView bottom action dock */}
                  <div className="rounded-[24px] bg-white border border-[#EAECEF] shadow-[0_8px_28px_rgba(30,45,75,0.09)] px-5 py-4 text-center space-y-2.5">
                    <div>
                      <h3 className="text-[18px] font-bold text-[#191919] leading-snug">
                        {(displayedTopics[selectedTopicIdx] ?? displayedTopics[0])?.name}
                      </h3>
                      <p className="text-[13px] text-[#666666] mt-0.5 tabular-nums">
                        {(displayedTopics[selectedTopicIdx] ?? displayedTopics[0])?.questions} questions &middot; Unit{' '}
                        {selectedTopicIdx + 1} of {activeModule.topicCount}
                      </p>
                    </div>
                    <div
                      className="w-full min-h-[44px] rounded-full text-white text-[13.5px] font-semibold inline-flex items-center justify-center"
                      style={{
                        backgroundColor: activeModule.accent,
                        boxShadow: `inset 0 -3px rgba(25,25,25,0.22), 0 3px 14px ${activeModule.accent}38`
                      }}
                    >
                      Practice Unit {selectedTopicIdx + 1}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <DemoStudyPathTrack
                    paper
                    items={displayedPapers.map((p) => ({
                      id: p.id,
                      title: p.label,
                      detail: `${p.questions} questions · ${p.detail}`
                    }))}
                    selectedIdx={selectedPaperIdx}
                    onSelect={(idx) => {
                      playMoraSound('tap');
                      setSelectedPaperIdx(idx);
                    }}
                    accent={activeModule.accent}
                    deep={activeModule.accent}
                    rim={`${activeModule.accent}66`}
                    tint={activeModule.softBg}
                  />

                  {/* Real Exam Archives bottom action dock */}
                  <div className="rounded-[24px] bg-white border border-[#EAECEF] shadow-[0_8px_28px_rgba(30,45,75,0.09)] px-5 py-4 text-center space-y-2.5">
                    <div>
                      <h3 className="text-[18px] font-bold text-[#191919] leading-snug">
                        {(displayedPapers[selectedPaperIdx] ?? displayedPapers[0])?.label}
                      </h3>
                      <p className="text-[13px] text-[#666666] mt-0.5 tabular-nums">
                        {(displayedPapers[selectedPaperIdx] ?? displayedPapers[0])?.questions} questions &middot; Full past paper
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      <div
                        className="min-h-[44px] rounded-full text-white text-[13px] font-semibold inline-flex items-center justify-center"
                        style={{
                          backgroundColor: activeModule.accent,
                          boxShadow: `inset 0 -3px rgba(25,25,25,0.22)`
                        }}
                      >
                        Practice
                      </div>
                      <div className="min-h-[44px] rounded-full bg-white border border-[#D8DCE2] text-[#191919] text-[13px] font-semibold inline-flex items-center justify-center">
                        Timed Exam
                      </div>
                    </div>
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
