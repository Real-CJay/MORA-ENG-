import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowRight,
  ArrowUp,
  Check,
  CheckCircle2,
  Sparkles,
  BookOpen,
  FileText,
  Layers,
  Target,
  Zap,
  Compass,
  Code2,
  Sigma,
  Droplet,
  Settings,
  Cpu,
  MessageCircle,
  Award,
  TrendingUp,
  Play,
  Pause
} from 'lucide-react';

// ============================================================================
// 1. TYPESCRIPT INTERFACES
// ============================================================================

export type StudyModeTab = 'mastery' | 'papers';
export type SmartModeKey = 'weak-areas' | 'balanced' | 'past-papers';
export type CurriculumTabId =
  | 'mat-sci'
  | 'cs'
  | 'math'
  | 'fluid'
  | 'mechanics'
  | 'electrical';

export interface MoraLandingPageProps {
  onGetStarted?: () => void;
  onSignIn?: () => void;
}

// ============================================================================
// 2. BRAND & MASCOT SVG ASSETS
// ============================================================================

const MoraShieldLogo: React.FC = () => (
  <svg viewBox="0 0 36 36" className="w-7 h-7 flex-shrink-0" fill="none">
    <path
      d="M18 3L29 8.5V19.5C29 26.2 24.1 31.4 18 33C11.9 31.4 7 26.2 7 19.5V8.5L18 3Z"
      fill="#140404"
    />
    <path
      d="M12.5 13.5V23.5M18 11V25M23.5 13.5V23.5"
      stroke="#FFFFFF"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <path
      d="M12.5 14L18 19L23.5 14"
      stroke="#2ac852"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const SmartPracticePrismSVG: React.FC = () => (
  <svg
    viewBox="0 0 56 56"
    width="52"
    height="52"
    className="flex-shrink-0 lp-prism-float overflow-visible"
    fill="none"
  >
    <defs>
      <linearGradient id="lpPrismGrad" x1="6" y1="8" x2="50" y2="48" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#7491FF" />
        <stop offset="48%" stopColor="#C97BFF" />
        <stop offset="76%" stopColor="#FF90E0" />
        <stop offset="100%" stopColor="#F9D25C" />
      </linearGradient>
      <linearGradient id="lpPrismSoft" x1="8" y1="10" x2="48" y2="46" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#7491FF" stopOpacity="0.18" />
        <stop offset="55%" stopColor="#FF90E0" stopOpacity="0.18" />
        <stop offset="100%" stopColor="#F9D25C" stopOpacity="0.24" />
      </linearGradient>
    </defs>
    <circle cx="28" cy="28" r="23" fill="url(#lpPrismSoft)" className="lp-pedestal-glow" />
    <path
      d="M28 11L42 19V37L28 45L14 37V19L28 11Z"
      fill="#FFFFFF"
      stroke="url(#lpPrismGrad)"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    <path d="M28 18L36 28L28 38L20 28L28 18Z" fill="url(#lpPrismGrad)" />
    <path d="M28 22.5L32 28L28 33.5L24 28L28 22.5Z" fill="#FFFFFF" fillOpacity="0.88" />
    <path
      d="M46 11L47 13.5L49.5 14.5L47 15.5L46 18L45 15.5L42.5 14.5L45 13.5L46 11Z"
      fill="#F9D25C"
      className="lp-spark"
    />
    <circle cx="11" cy="40" r="2.2" fill="#7491FF" />
  </svg>
);

const JanudaMascotSVG: React.FC<{ size?: 'sm' | 'md' | 'lg'; showSparks?: boolean }> = ({
  size = 'md',
  showSparks = true
}) => {
  const dims =
    size === 'sm' ? 'w-12 h-12' : size === 'lg' ? 'w-24 h-24' : 'w-16 h-16';
  return (
    <div className={`relative ${dims} select-none flex items-center justify-center flex-shrink-0`}>
      <svg viewBox="0 0 220 220" className="w-full h-full overflow-visible drop-shadow-sm">
        <ellipse
          cx="115"
          cy="202"
          rx="58"
          ry="10"
          fill="#381D66"
          fillOpacity="0.16"
          className="lp-shadow"
        />
        <g className="lp-breathe">
          {showSparks ? (
            <g className="lp-spark">
              <rect x="28" y="52" width="24" height="10" rx="5" transform="rotate(38 28 52)" fill="#F9D25C" />
              <rect x="16" y="76" width="26" height="10" rx="5" transform="rotate(18 16 76)" fill="#F9D25C" />
              <rect x="14" y="102" width="24" height="10" rx="5" transform="rotate(-5 14 102)" fill="#F9D25C" />
            </g>
          ) : null}
          <rect x="64" y="166" width="32" height="28" rx="12" fill="#381D66" />
          <rect x="60" y="166" width="26" height="26" rx="11" fill="#9D62FF" />
          <rect x="116" y="166" width="32" height="28" rx="12" fill="#291502" />
          <rect x="112" y="166" width="26" height="26" rx="11" fill="#7C3AED" />
          <path
            d="M56 76C56 64 66 56 78 56H154C166 56 176 66 176 78V154C176 166 166 176 154 176H78C66 176 56 166 56 154V76Z"
            fill="#381D66"
          />
          <rect x="42" y="64" width="114" height="110" rx="24" fill="#9D62FF" />
          <path d="M62 64H138L158 54H82L62 64Z" fill="#B689FF" opacity="0.7" />
          <rect x="54" y="80" width="90" height="72" rx="16" fill="#140404" />
          <rect x="76" y="100" width="12" height="30" rx="6" fill="#FFFFFF" className="lp-blink" />
          <rect x="110" y="100" width="12" height="30" rx="6" fill="#FFFFFF" className="lp-blink" />
          <g className="lp-cap">
            <path d="M88 48C88 53 128 53 128 48L124 38H92L88 48Z" fill="#140404" />
            <path d="M108 16L164 34L108 52L52 34L108 16Z" fill="#9D62FF" stroke="#381D66" strokeWidth="2" />
            <path d="M108 20L154 34L108 48L62 34L108 20Z" fill="#B689FF" />
            <circle cx="108" cy="34" r="3.5" fill="#F9D25C" />
            <path d="M108 34Q142 40 156 58" stroke="#F9D25C" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M156 56L153 66H160L156 56Z" fill="#D7A613" />
          </g>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 3. DATA: HERO DECK, SMART PRACTICE MODES, 6 CURRICULUM MODULES & VOICES
// ============================================================================

const HERO_CARDS = [
  {
    code: 'MT1022',
    name: 'Material Science',
    topic: 'BCC vs FCC Lattice',
    accent: '#009B6B',
    softBg: '#EAFAEE',
    rotate: 'md:-rotate-5 md:translate-y-4',
    icon: Compass
  },
  {
    code: 'CS1033',
    name: 'Computer Science',
    topic: '8-Bit Registers',
    accent: '#7C3AED',
    softBg: '#F5F0FF',
    rotate: 'md:-rotate-2 md:translate-y-1',
    icon: Code2
  },
  {
    code: 'MA1014',
    name: 'Mathematics',
    topic: 'Complex Plane',
    accent: '#E11D6D',
    softBg: '#FFF1F4',
    rotate: 'md:-rotate-1 md:-translate-y-1',
    icon: Sigma
  },
  {
    code: 'CE1023',
    name: 'Fluid Mechanics',
    topic: 'U-Tube Manometry',
    accent: '#2563EB',
    softBg: '#DBEAFE',
    rotate: 'md:rotate-1 md:-translate-y-1',
    icon: Droplet
  },
  {
    code: 'ME1033',
    name: 'Mechanics',
    topic: 'Shear & Bending',
    accent: '#D7A613',
    softBg: '#FFFCF4',
    rotate: 'md:rotate-2 md:translate-y-1',
    icon: Settings
  },
  {
    code: 'EE1013',
    name: 'Electrical',
    topic: 'RLC Resonance',
    accent: '#0EA5E9',
    softBg: '#E0F2FE',
    rotate: 'md:rotate-5 md:translate-y-4',
    icon: Cpu
  }
];

// Living kinetic mini-simulations inside each Hero Card (keeps MORA light theme)
const HeroCardLiveVisual: React.FC<{ code: string }> = ({ code }) => {
  if (code === 'MT1022') {
    return (
      <svg viewBox="0 0 120 64" className="w-full h-14 overflow-visible" fill="none">
        <path
          d="M60 8L96 22V44L60 58L24 44V22L60 8Z"
          fill="#EAFAEE"
          stroke="#009B6B"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M24 22L60 36L96 22M60 36V58"
          stroke="#009B6B"
          strokeOpacity="0.45"
          strokeWidth="1.1"
          strokeDasharray="3 2"
        />
        {[
          [60, 8],
          [96, 22],
          [96, 44],
          [60, 58],
          [24, 44],
          [24, 22]
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="3.4" fill="#2ac852" stroke="#140404" strokeWidth="1" />
        ))}
        <circle cx="60" cy="33" r="6" fill="#F9D25C" stroke="#140404" strokeWidth="1.2" className="lp-node-pulse" />
      </svg>
    );
  }

  if (code === 'CS1033') {
    return (
      <svg viewBox="0 0 120 64" className="w-full h-14" fill="none">
        {[0, 1, 2, 3].map((idx) => (
          <g key={idx}>
            <rect
              x={10 + idx * 26}
              y="18"
              width="22"
              height="26"
              rx="6"
              fill={idx % 2 === 0 ? '#F5F0FF' : '#FFFFFF'}
              stroke={idx % 2 === 0 ? '#9D62FF' : 'rgba(20,4,4,0.14)'}
              strokeWidth="1.3"
              className={idx === 1 ? 'lp-bit-glow' : ''}
            />
            <text
              x={21 + idx * 26}
              y="35"
              textAnchor="middle"
              fontSize="11"
              fontWeight="600"
              fontFamily="monospace"
              fill={idx % 2 === 0 ? '#7C3AED' : '#140404'}
            >
              {idx % 2 === 0 ? '1' : '0'}
            </text>
          </g>
        ))}
        <path
          d="M14 54H106"
          stroke="#9D62FF"
          strokeOpacity="0.4"
          strokeWidth="1.5"
          strokeDasharray="6 6"
          className="lp-dash-flow"
        />
      </svg>
    );
  }

  if (code === 'MA1014') {
    return (
      <svg viewBox="0 0 120 64" className="w-full h-14" fill="none">
        <line x1="16" y1="32" x2="104" y2="32" stroke="#E5E5E5" strokeWidth="1.1" />
        <line x1="60" y1="6" x2="60" y2="58" stroke="#E5E5E5" strokeWidth="1.1" />
        <circle cx="60" cy="32" r="21" stroke="#E11D6D" strokeOpacity="0.3" strokeDasharray="3 3" strokeWidth="1.2" />
        <g className="lp-orbit-spin" style={{ transformOrigin: '60px 32px' }}>
          <line x1="60" y1="32" x2="81" y2="32" stroke="#E11D6D" strokeWidth="1.6" />
          <circle cx="81" cy="32" r="4" fill="#E11D6D" stroke="#FFFFFF" strokeWidth="1.4" />
        </g>
        <circle cx="60" cy="32" r="3" fill="#2ac852" />
      </svg>
    );
  }

  if (code === 'CE1023') {
    return (
      <svg viewBox="0 0 120 64" className="w-full h-14" fill="none">
        <path
          d="M34 8V42C34 52 44 57 60 57C76 57 86 52 86 42V8"
          stroke="#140404"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          d="M34 8V42C34 52 44 57 60 57C76 57 86 52 86 42V8"
          stroke="#DBEAFE"
          strokeWidth="5.8"
          strokeLinecap="round"
        />
        <path
          d="M34 36V42C34 52 44 57 60 57C76 57 86 52 86 42V22"
          stroke="#2563EB"
          strokeWidth="5.8"
          strokeLinecap="round"
          className="lp-fluid-bob"
        />
      </svg>
    );
  }

  if (code === 'ME1033') {
    return (
      <svg viewBox="0 0 120 64" className="w-full h-14" fill="none">
        <line x1="12" y1="46" x2="108" y2="46" stroke="#140404" strokeWidth="1.8" strokeLinecap="round" />
        <polygon points="12,46 78,16 108,46" fill="#FFFCF4" stroke="#D7A613" strokeWidth="1.6" className="lp-beam-flex" />
        <path d="M78 6V16M74 12L78 16L82 12" stroke="#D7A613" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="78" cy="46" r="3" fill="#D7A613" />
      </svg>
    );
  }

  // EE1013 Electrical RLC Resonance Wave
  return (
    <svg viewBox="0 0 120 64" className="w-full h-14" fill="none">
      <line x1="10" y1="50" x2="110" y2="50" stroke="#E5E5E5" strokeWidth="1.1" />
      <path
        d="M12 48 Q42 46 60 12 Q78 46 108 48"
        stroke="#0EA5E9"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M12 48 Q42 46 60 12 Q78 46 108 48"
        stroke="#2ac852"
        strokeWidth="2"
        strokeDasharray="18 90"
        strokeLinecap="round"
        fill="none"
        className="lp-wave-travel"
      />
      <circle cx="60" cy="12" r="3.6" fill="#2ac852" stroke="#FFFFFF" strokeWidth="1.4" />
    </svg>
  );
};

const SMART_MODES: {
  id: SmartModeKey;
  title: string;
  badge: string;
  accent: string;
  softBg: string;
  borderHex: string;
  badgeBg: string;
  badgeText: string;
  summary: string;
  primaryPct: number;
  primaryLabel: string;
  secondaryColor: string;
  secondaryLabel: string;
  queue: { topic: string; code: string; acc: number; tag: string }[];
}[] = [
  {
    id: 'weak-areas',
    title: 'Weakest topics first',
    badge: 'Recommended',
    accent: '#E11D6D',
    softBg: '#FFF5F9',
    borderHex: '#F472B6',
    badgeBg: '#FCE7F3',
    badgeText: '#BE185D',
    summary: 'Focuses directly on units with your lowest accuracy and most recent misses.',
    primaryPct: 80,
    primaryLabel: '80% Weak areas',
    secondaryColor: '#FBCFE8',
    secondaryLabel: '20% Mixed review',
    queue: [
      { topic: 'Atomic Bonding & Coordination', code: 'MT1022', acc: 38, tag: 'High Priority' },
      { topic: 'Bernoulli, Siphons & Cavitation', code: 'CE1023', acc: 45, tag: 'High Priority' },
      { topic: 'Series RLC Resonance & Phasors', code: 'EE1013', acc: 48, tag: 'Medium' }
    ]
  },
  {
    id: 'balanced',
    title: 'Balanced mix',
    badge: 'Retention',
    accent: '#4F6BFF',
    softBg: '#F4F7FF',
    borderHex: '#7491FF',
    badgeBg: '#E0E7FF',
    badgeText: '#4338CA',
    summary: 'Blends weak-area repair with quick refreshers from older mastered topics.',
    primaryPct: 60,
    primaryLabel: '60% Weak areas',
    secondaryColor: '#C7D2FE',
    secondaryLabel: '40% Cooling topics',
    queue: [
      { topic: 'Real Analysis & Uniform Convergence', code: 'MA1014', acc: 52, tag: 'Repair' },
      { topic: 'Centroids & Second Moments', code: 'ME1033', acc: 82, tag: 'Cooling · 9d' },
      { topic: 'Circular Buffers & Recursion', code: 'CS1033', acc: 58, tag: 'Repair' }
    ]
  },
  {
    id: 'past-papers',
    title: 'Past-paper heavy',
    badge: 'Exam Prep',
    accent: '#C27803',
    softBg: '#FFFBEB',
    borderHex: '#F59E0B',
    badgeBg: '#FEF3C7',
    badgeText: '#B45309',
    summary: 'Prioritizes high-frequency UoM past paper patterns and multi-step exam items.',
    primaryPct: 75,
    primaryLabel: '75% Past papers',
    secondaryColor: '#FDE68A',
    secondaryLabel: '25% Core drills',
    queue: [
      { topic: '2025 Batch 24 · Fluid Mechanics Q14–17', code: 'CE1023', acc: 55, tag: 'Exam Pack' },
      { topic: '2024 Batch 23 · Mathematics Q1–16', code: 'MA1014', acc: 61, tag: 'Exam Pack' },
      { topic: '2025 Batch 24 · Electrical Circuits', code: 'EE1013', acc: 59, tag: 'Exam Pack' }
    ]
  }
];

interface CurriculumTabConfig {
  id: CurriculumTabId;
  code: string;
  name: string;
  accent: string;
  softBg: string;
  topics: string[];
  widgetTitle: string;
  widgetCaption: string;
}

const CURRICULUM_TABS: CurriculumTabConfig[] = [
  {
    id: 'mat-sci',
    code: 'MT1022',
    name: 'Material Science',
    accent: '#009B6B',
    softBg: '#EAFAEE',
    topics: [
      'Atomic Bonding & Quantum Numbers',
      'SC, BCC & FCC Crystal Lattices',
      'Miller Indices & Planar Density',
      'True vs Engineering Stress-Strain',
      'DBTT & Hardness Protocols',
      'Electrochemical Corrosion & Ashby Charts'
    ],
    widgetTitle: 'BCC ↔ FCC Allotropic Iron Switcher',
    widgetCaption: 'Toggle iron’s crystal structure across 910°C to compare APF & coordination.'
  },
  {
    id: 'cs',
    code: 'CS1033',
    name: 'Computer Science',
    accent: '#7C3AED',
    softBg: '#F5F0FF',
    topics: [
      'Algorithm Flowcharts & Loop Tracing',
      'Python Data Types, Slicing & Scope',
      'Two’s Complement & IEEE 754 Floats',
      'CPU Registers, ALU & Address Buses',
      'Circular Buffers & Adjacency Matrices',
      'Recursion Complexity & Quicksort'
    ],
    widgetTitle: '8-Bit Two’s Complement Register',
    widgetCaption: 'Tap bits to inspect signed decimal values & overflow boundaries.'
  },
  {
    id: 'math',
    code: 'MA1014',
    name: 'Mathematics',
    accent: '#E11D6D',
    softBg: '#FFF1F4',
    topics: [
      'Real Analysis & Uniform Convergence',
      'First & Second-Order ODEs',
      'Riemann Integration, Beta & Gamma',
      'Vector Calculus & Planes in ℝ³',
      'Matrix Norms & Eigenvalues',
      'Complex Analyticity & Cauchy–Riemann'
    ],
    widgetTitle: 'Uniform Convergence Sup-Norm Probe',
    widgetCaption: 'Slide n to watch fₙ(x) = x² − xⁿ/n collapse uniformly onto x².'
  },
  {
    id: 'fluid',
    code: 'CE1023',
    name: 'Fluid Mechanics',
    accent: '#2563EB',
    softBg: '#DBEAFE',
    topics: [
      'Dynamic & Kinematic Viscosity',
      'Differential U-Tube Manometry',
      'Hydrostatic Thrust & Sector Gates',
      'Buoyancy & Metacentric Stability',
      'Bernoulli, Siphons & Cavitation',
      'Curved Vanes & Centrifugal Pumps'
    ],
    widgetTitle: 'Differential U-Tube Manometer',
    widgetCaption: 'Adjust mercury deflection h to compute piezometric head ΔH.'
  },
  {
    id: 'mechanics',
    code: 'ME1033',
    name: 'Mechanics',
    accent: '#D7A613',
    softBg: '#FFFCF4',
    topics: [
      'Centroids & Composite Sections',
      'Second Moments of Area (I_xx, I_yy)',
      'Principal Axes & Product of Inertia',
      'Shear Force & Bending Moment Diagrams',
      'Points of Contraflexure',
      'Truss Determinacy & Zero-Force Members'
    ],
    widgetTitle: 'Simply Supported Beam BMD Probe',
    widgetCaption: 'Slide along the 4 m span to inspect bending moment M(x) under a 12 kN load.'
  },
  {
    id: 'electrical',
    code: 'EE1013',
    name: 'Electrical',
    accent: '#0EA5E9',
    softBg: '#E0F2FE',
    topics: [
      'KCL, KVL & Nodal / Mesh Analysis',
      'Thevenin & Norton Equivalents',
      'AC Phasors & Complex Impedance',
      'Series & Parallel RLC Resonance',
      'Three-Phase Balanced Systems',
      'Transformers & DC Machine Basics'
    ],
    widgetTitle: 'Series RLC Resonance Frequency Probe',
    widgetCaption: 'Tune frequency f to match f₀ = 1 / (2π√LC) and minimize net reactance |X_L − X_C|.'
  }
];

const STUDENT_VOICES = [
  {
    quote:
      'Smart Practice caught that I kept missing siphon cavitation and Miller indices right before finals. Cleared both in two evenings.',
    name: 'Tharindu P.',
    batch: 'Batch 24 · CSE'
  },
  {
    quote:
      'Having real Batch 21–24 papers with clean LaTeX and instant Januda Ayya explanations saves hours of digging through blurry PDFs.',
    name: 'Nethmi K.',
    batch: 'Batch 24 · ENTC'
  },
  {
    quote:
      'The Topic Mastery path makes it obvious what to revise next instead of guessing which tutorial sheet to open.',
    name: 'Kavindu S.',
    batch: 'Batch 24 · Mechanical'
  }
];

// ============================================================================
// 4A. INTERACTIVE CURRICULUM MINI-WIDGETS (ALL 6 MODULES INCLUDING ELECTRICAL)
// ============================================================================

const CurriculumMiniWidget: React.FC<{ activeTab: CurriculumTabConfig }> = ({ activeTab }) => {
  const [lattice, setLattice] = useState<'BCC' | 'FCC'>('FCC');
  const [bits, setBits] = useState<number[]>([0, 0, 1, 0, 0, 0, 0, 0]);
  const [convN, setConvN] = useState<number>(4);
  const [hgCm, setHgCm] = useState<number>(30);
  const [beamX, setBeamX] = useState<number>(3.0);
  const [freqHz, setFreqHz] = useState<number>(50);

  const toggleBit = (idx: number) => {
    setBits((prev) => prev.map((b, i) => (i === idx ? (b === 1 ? 0 : 1) : b)));
  };

  const signedVal = (() => {
    const unsigned = bits.reduce((acc, b, i) => acc + (b << (7 - i)), 0);
    return unsigned >= 128 ? unsigned - 256 : unsigned;
  })();

  const headDiff = 2 - hgCm / 100 + (hgCm / 100) * 13.6;
  const beamM = beamX <= 3 ? 3 * beamX : 9 * (4 - beamX);

  // Electrical Series RLC (R = 10 Ω, f0 = 50 Hz)
  const xl = 2 * Math.PI * freqHz * 0.15915; // ~50 Ω at 50 Hz
  const xc = 1 / (2 * Math.PI * Math.max(10, freqHz) * 0.00006366); // ~50 Ω at 50 Hz
  const netX = xl - xc;
  const zMag = Math.hypot(10, netX);
  const isResonant = Math.abs(freqHz - 50) <= 2;

  return (
    <div className="rounded-[24px] bg-white border border-[rgba(0,0,0,0.08)] p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-[0_12px_34px_rgba(20,4,4,0.04)]">
      <div className="flex items-center justify-between gap-2">
        <div>
          <span
            className="text-[10px] font-semibold uppercase tracking-[0.06em] px-2.5 py-0.5 rounded-[54px]"
            style={{ backgroundColor: activeTab.softBg, color: activeTab.accent }}
          >
            {activeTab.code} &middot; Live Widget
          </span>
          <h4 className="text-sm font-semibold text-[#140404] mt-1.5">
            {activeTab.widgetTitle}
          </h4>
        </div>
      </div>

      {/* Interactive Stage */}
      <div className="rounded-2xl bg-[#FAFAFA] border border-[rgba(0,0,0,0.06)] p-4 min-h-[195px] flex flex-col items-center justify-center gap-3">
        {activeTab.id === 'mat-sci' ? (
          <>
            <svg viewBox="0 0 220 140" className="w-full max-h-[135px]">
              <path
                d="M110 14L170 42V98L110 126L50 98V42L110 14Z"
                fill="#EAFAEE"
                stroke="#009B6B"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M50 42L110 70L170 42M110 70V126"
                stroke="#009B6B"
                strokeWidth="1.4"
                strokeDasharray="4 3"
              />
              {[
                [110, 14],
                [170, 42],
                [170, 98],
                [110, 126],
                [50, 98],
                [50, 42]
              ].map(([cx, cy], idx) => (
                <circle key={idx} cx={cx} cy={cy} r="7.5" fill="#2ac852" stroke="#140404" strokeWidth="1.4" />
              ))}
              {lattice === 'BCC' ? (
                <circle cx="110" cy="70" r="14" fill="#F9D25C" stroke="#140404" strokeWidth="1.8" />
              ) : (
                <g>
                  <circle cx="110" cy="42" r="9" fill="#9D62FF" stroke="#140404" strokeWidth="1.4" />
                  <circle cx="80" cy="70" r="9" fill="#9D62FF" stroke="#140404" strokeWidth="1.4" />
                  <circle cx="140" cy="70" r="9" fill="#9D62FF" stroke="#140404" strokeWidth="1.4" />
                  <circle cx="80" cy="98" r="8.5" fill="#B689FF" stroke="#140404" strokeWidth="1.4" />
                  <circle cx="140" cy="98" r="8.5" fill="#B689FF" stroke="#140404" strokeWidth="1.4" />
                </g>
              )}
            </svg>
            <div className="flex items-center gap-2">
              {(['BCC', 'FCC'] as const).map((ph) => (
                <button
                  key={ph}
                  type="button"
                  onClick={() => setLattice(ph)}
                  className={`px-4 py-1.5 rounded-[54px] text-xs font-medium cursor-pointer transition-colors ${
                    lattice === ph
                      ? 'bg-[#140404] text-white'
                      : 'bg-white border border-[rgba(0,0,0,0.1)] text-[#140404]'
                  }`}
                >
                  {ph === 'BCC' ? 'BCC (APF 0.68 · CN 8)' : 'FCC (APF 0.74 · CN 12)'}
                </button>
              ))}
            </div>
          </>
        ) : null}

        {activeTab.id === 'cs' ? (
          <div className="w-full space-y-3">
            <div className="grid grid-cols-8 gap-1 sm:flex sm:items-center sm:justify-center sm:gap-1.5">
              {bits.map((b, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => toggleBit(i)}
                  className={`w-full sm:w-8 h-9 sm:h-10 rounded-xl font-mono text-sm font-semibold border transition-all cursor-pointer ${
                    i === 0
                      ? b === 1
                        ? 'bg-[#FFF1EE] border-[#E55F45] text-[#C43939]'
                        : 'bg-white border-[rgba(0,0,0,0.14)] text-[#140404]'
                      : b === 1
                      ? 'bg-[#F5F0FF] border-[#9D62FF] text-[#7C3AED]'
                      : 'bg-white border-[rgba(0,0,0,0.1)] text-[#140404]'
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
            <div className="flex items-center justify-between bg-white rounded-xl border border-[rgba(0,0,0,0.07)] px-4 py-2 text-xs">
              <span className="text-[rgba(0,0,0,0.52)]">Signed 8-bit decimal</span>
              <span className="font-mono font-semibold text-[#7C3AED] tabular-nums">
                {signedVal >= 0 ? `+${signedVal}` : signedVal}
              </span>
            </div>
          </div>
        ) : null}

        {activeTab.id === 'math' ? (
          <div className="w-full space-y-2.5">
            <svg viewBox="0 0 220 120" className="w-full max-h-[120px]">
              <line x1="20" y1="102" x2="200" y2="102" stroke="#D4D4D4" strokeWidth="1.2" />
              <line x1="110" y1="12" x2="110" y2="112" stroke="#D4D4D4" strokeWidth="1.2" />
              <polyline
                points={Array.from({ length: 21 }, (_, idx) => {
                  const xv = (idx - 10) / 10;
                  return `${110 + xv * 80},${102 - xv * xv * 76}`;
                }).join(' ')}
                fill="none"
                stroke="#140404"
                strokeWidth="1.8"
                strokeDasharray="4 3"
              />
              <polyline
                points={Array.from({ length: 21 }, (_, idx) => {
                  const xv = (idx - 10) / 10;
                  const yv = xv * xv - Math.pow(xv, convN) / convN;
                  return `${110 + xv * 80},${102 - yv * 76}`;
                }).join(' ')}
                fill="none"
                stroke="#E11D6D"
                strokeWidth="2.4"
              />
            </svg>
            <div className="flex items-center justify-between text-xs px-1">
              <span className="text-[rgba(0,0,0,0.55)]">n = {convN}</span>
              <span className="font-mono font-semibold text-[#E11D6D]">
                sup |fₙ − f| = {(1 / convN).toFixed(3)}
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={20}
              value={convN}
              onChange={(e) => setConvN(parseInt(e.target.value, 10))}
              className="w-full accent-[#E11D6D]"
            />
          </div>
        ) : null}

        {activeTab.id === 'fluid' ? (
          <div className="w-full space-y-2.5">
            <svg viewBox="0 0 220 120" className="w-full max-h-[120px]">
              <path
                d="M65 14V86C65 102 82 110 110 110C138 110 155 102 155 86V14"
                stroke="#140404"
                strokeWidth="14"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M65 14V86C65 102 82 110 110 110C138 110 155 102 155 86V14"
                stroke="#DBEAFE"
                strokeWidth="9.5"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d={`M65 ${62 + hgCm * 0.45}V86C65 102 82 110 110 110C138 110 155 102 155 86V${
                  62 - hgCm * 0.45
                }`}
                stroke="#475569"
                strokeWidth="9.5"
                strokeLinecap="round"
                fill="none"
              />
              <text x="110" y="64" textAnchor="middle" fontSize="10" fontWeight="600" fill="#2563EB">
                h = {hgCm} cm
              </text>
            </svg>
            <div className="flex items-center justify-between text-xs px-1">
              <span className="text-[rgba(0,0,0,0.55)]">Mercury deflection</span>
              <span className="font-mono font-semibold text-[#2563EB]">
                ΔH = {headDiff.toFixed(2)} m
              </span>
            </div>
            <input
              type="range"
              min={10}
              max={50}
              step={2}
              value={hgCm}
              onChange={(e) => setHgCm(parseInt(e.target.value, 10))}
              className="w-full accent-[#2563EB]"
            />
          </div>
        ) : null}

        {activeTab.id === 'mechanics' ? (
          <div className="w-full space-y-2.5">
            <svg viewBox="0 0 220 120" className="w-full max-h-[120px]">
              <line x1="25" y1="88" x2="195" y2="88" stroke="#140404" strokeWidth="2" />
              <polygon points="25,88 152,26 195,88" fill="#FFFCF4" stroke="#D7A613" strokeWidth="2" />
              <line
                x1={25 + (beamX / 4) * 170}
                y1="16"
                x2={25 + (beamX / 4) * 170}
                y2="104"
                stroke="#140404"
                strokeDasharray="3 2"
              />
              <circle cx={25 + (beamX / 4) * 170} cy="88" r="4" fill="#D7A613" />
            </svg>
            <div className="flex items-center justify-between text-xs px-1">
              <span className="text-[rgba(0,0,0,0.55)]">x = {beamX.toFixed(1)} m</span>
              <span className="font-mono font-semibold text-[#B78900]">
                M(x) = {beamM.toFixed(1)} kNm
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={4}
              step={0.2}
              value={beamX}
              onChange={(e) => setBeamX(parseFloat(e.target.value))}
              className="w-full accent-[#D7A613]"
            />
          </div>
        ) : null}

        {activeTab.id === 'electrical' ? (
          <div className="w-full space-y-2.5">
            <svg viewBox="0 0 220 120" className="w-full max-h-[120px]">
              <line x1="22" y1="98" x2="200" y2="98" stroke="#D4D4D4" strokeWidth="1.2" />
              <path
                d="M25 94 Q75 90 110 22 Q145 90 195 94"
                fill="none"
                stroke="#0EA5E9"
                strokeWidth="2.4"
              />
              <line x1="110" y1="16" x2="110" y2="98" stroke="#2ac852" strokeDasharray="3 3" strokeWidth="1.2" />
              <circle
                cx={25 + ((freqHz - 20) / 60) * 170}
                cy={94 - Math.exp(-Math.pow((freqHz - 50) / 14, 2)) * 72}
                r="5.5"
                fill={isResonant ? '#2ac852' : '#0EA5E9'}
                stroke="#FFFFFF"
                strokeWidth="2"
              />
              <text x="115" y="24" fontSize="9.5" fontWeight="600" fill="#009B2B">
                f₀ = 50 Hz
              </text>
            </svg>
            <div className="flex items-center justify-between text-xs px-1">
              <span className="text-[rgba(0,0,0,0.55)]">f = {freqHz} Hz</span>
              <span
                className={`font-mono font-semibold ${
                  isResonant ? 'text-[#009B2B]' : 'text-[#0284C7]'
                }`}
              >
                |Z| = {zMag.toFixed(1)} Ω {isResonant ? '(Resonance!)' : ''}
              </span>
            </div>
            <input
              type="range"
              min={20}
              max={80}
              step={1}
              value={freqHz}
              onChange={(e) => setFreqHz(parseInt(e.target.value, 10))}
              className="w-full accent-[#0EA5E9]"
            />
          </div>
        ) : null}
      </div>

      <p className="text-[11px] text-[rgba(0,0,0,0.48)] text-center">
        {activeTab.widgetCaption}
      </p>
    </div>
  );
};

// ============================================================================
// 4B. AUTHENTIC MORA 3D PEDESTAL PATH STAGE (Replicates Real App)
// ============================================================================

interface PathNode {
  id: string;
  title: string;
  subtitle: string;
  completed?: boolean;
  xPct: number;
}

const MASTERY_NODES: PathNode[] = [
  { id: 'u1', title: 'Atomic Bonding', subtitle: '64 questions', completed: true, xPct: 34 },
  { id: 'u2', title: 'Crystal Structure', subtitle: '117 questions', completed: false, xPct: 22 },
  { id: 'u3', title: 'Mechanical Properties', subtitle: '124 questions', completed: false, xPct: 36 }
];

const PAPER_NODES: PathNode[] = [
  { id: 'p1', title: '2025 Batch 24', subtitle: '38 questions', completed: true, xPct: 34 },
  { id: 'p2', title: '2024 Batch 23', subtitle: '39 questions', completed: false, xPct: 22 },
  { id: 'p3', title: '2023 Batch 22', subtitle: '74 questions', completed: true, xPct: 36 }
];

const AuthenticMoraPathStage: React.FC<{
  mode: StudyModeTab;
  onModeChange: (m: StudyModeTab) => void;
  onAction: (label: string) => void;
}> = ({ mode, onModeChange, onAction }) => {
  const nodes = mode === 'mastery' ? MASTERY_NODES : PAPER_NODES;
  const [activeIdx, setActiveIdx] = useState<number>(1);
  const [userInteracted, setUserInteracted] = useState<boolean>(false);

  useEffect(() => {
    setActiveIdx(1);
    setUserInteracted(false);
  }, [mode]);

  useEffect(() => {
    if (userInteracted) return undefined;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % nodes.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [nodes.length, userInteracted]);

  const activeNode = nodes[activeIdx] || nodes[0];
  const isMastery = mode === 'mastery';

  return (
    <div className="min-h-[430px] sm:h-[468px] rounded-[28px] bg-white/95 border border-[rgba(0,0,0,0.08)] shadow-[0_18px_46px_rgba(20,4,4,0.06)] p-4 sm:p-6 flex flex-col justify-between overflow-hidden">
      {/* Authentic MORA Inner Switcher Pill (Topic Mastery | Exam Archives) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 pb-3 border-b border-[rgba(0,0,0,0.06)] flex-shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 border"
            style={{
              backgroundColor: isMastery ? '#EAFAEE' : '#FFF1F4',
              borderColor: isMastery ? 'rgba(0,155,107,0.22)' : 'rgba(225,29,109,0.22)'
            }}
          >
            {isMastery ? (
              <Compass className="w-4 h-4 text-[#009B6B]" />
            ) : (
              <Sigma className="w-4 h-4 text-[#E11D6D]" />
            )}
          </div>
          <div className="min-w-0">
            <div className="text-xs font-semibold text-[#140404] truncate">
              {isMastery ? 'Material Science' : 'Mathematics'}
            </div>
            <div className="text-[10.5px] font-mono text-[rgba(0,0,0,0.5)] truncate">
              {isMastery ? 'MT1022' : 'MA1014'}
            </div>
          </div>
        </div>

        <div className="inline-flex bg-[#F5F5F5] p-1 rounded-[54px] border border-[rgba(0,0,0,0.06)] flex-shrink-0">
          <button
            type="button"
            onClick={() => onModeChange('mastery')}
            className={`px-3 py-1 rounded-[54px] text-[11px] font-medium transition-all cursor-pointer ${
              isMastery
                ? 'bg-[#EAFAEE] text-[#008A5E] shadow-2xs'
                : 'text-[rgba(0,0,0,0.52)] hover:text-[#140404]'
            }`}
          >
            Topic Mastery
          </button>
          <button
            type="button"
            onClick={() => onModeChange('papers')}
            className={`px-3 py-1 rounded-[54px] text-[11px] font-medium transition-all cursor-pointer ${
              !isMastery
                ? 'bg-[#FFF1F4] text-[#D81B60] shadow-2xs'
                : 'text-[rgba(0,0,0,0.52)] hover:text-[#140404]'
            }`}
          >
            Exam Archives
          </button>
        </div>
      </div>

      {/* Fixed-Height Winding S-Curve 3D Pedestal Canvas (Identical Size in Both Modes) */}
      <div className="relative flex-1 my-2 px-2 flex flex-col justify-center">
        <svg
          aria-hidden="true"
          viewBox="0 0 420 240"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          <path
            d="M 145 38 C 102 84, 92 114, 102 136 C 114 166, 152 188, 154 214"
            fill="none"
            stroke={isMastery ? '#009B6B' : '#E11D6D'}
            strokeOpacity="0.28"
            strokeWidth="2.2"
            strokeDasharray="5 5"
            strokeLinecap="round"
          />
        </svg>

        <div className="relative z-10 space-y-5">
          {nodes.map((node, idx) => {
            const isActive = idx === activeIdx;
            const ringBg = isMastery
              ? isActive
                ? 'linear-gradient(180deg, #34D399 0%, #059669 100%)'
                : 'linear-gradient(180deg, #E2E8F0 0%, #CBD5E1 100%)'
              : isActive
              ? 'linear-gradient(180deg, #FB7185 0%, #E11D6D 100%)'
              : 'linear-gradient(180deg, #FDE2E8 0%, #F9C6D3 100%)';

            const rimShadow = isMastery
              ? isActive
                ? '0 6px 0 #047857, 0 12px 22px rgba(5,150,105,0.28)'
                : '0 4px 0 #94A3B8'
              : isActive
              ? '0 6px 0 #9F1239, 0 12px 22px rgba(225,29,109,0.28)'
              : '0 4px 0 #F4A3B8';

            return (
              <button
                key={node.id}
                type="button"
                onClick={() => {
                  setActiveIdx(idx);
                  setUserInteracted(true);
                }}
                style={{ paddingLeft: `${node.xPct - 18}%` }}
                className="w-full flex items-center gap-3 sm:gap-4 text-left group cursor-pointer focus:outline-none"
              >
                <div className="relative w-16 sm:w-20 h-14 flex items-center justify-center flex-shrink-0">
                  {isActive ? (
                    <span
                      className="absolute inset-0 rounded-full blur-md opacity-45 lp-pedestal-glow"
                      style={{ backgroundColor: isMastery ? '#2ac852' : '#E11D6D' }}
                    />
                  ) : null}

                  {isActive ? (
                    <div className="absolute -top-9 z-20 lp-hop-in pointer-events-none">
                      <JanudaMascotSVG size="sm" showSparks={false} />
                    </div>
                  ) : null}

                  <div
                    style={{
                      background: ringBg,
                      boxShadow: rimShadow
                    }}
                    className={`relative z-10 w-[68px] h-[40px] rounded-full flex items-center justify-center transition-all duration-300 ${
                      isActive ? 'scale-105' : 'group-hover:scale-105 opacity-85'
                    }`}
                  >
                    <div className="w-[50px] h-[26px] rounded-full bg-white/95 flex items-center justify-center shadow-inner">
                      {isMastery ? (
                        <BookOpen
                          className={`w-3.5 h-3.5 ${
                            isActive ? 'text-[#008A5E]' : 'text-[rgba(0,0,0,0.4)]'
                          }`}
                        />
                      ) : (
                        <FileText
                          className={`w-3.5 h-3.5 ${
                            isActive ? 'text-[#E11D6D]' : 'text-[#E11D6D]/55'
                          }`}
                        />
                      )}
                    </div>
                  </div>
                </div>

                <div className="min-w-0">
                  <div
                    className={`text-sm transition-colors ${
                      isActive
                        ? 'font-semibold text-[#140404]'
                        : 'font-medium text-[rgba(0,0,0,0.6)] group-hover:text-[#140404]'
                    }`}
                  >
                    {node.title}
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-[rgba(0,0,0,0.48)]">
                    <span>{node.subtitle}</span>
                    {node.completed ? (
                      <span className="inline-flex items-center gap-0.5 text-[#009B2B] font-medium">
                        <Check className="w-3 h-3 stroke-[2.8]" />
                        <span>Completed</span>
                      </span>
                    ) : null}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Authentic Bottom Floating Launch Card */}
      <div className="rounded-2xl bg-[#FAFAFA] border border-[rgba(0,0,0,0.08)] p-4 text-center space-y-2.5 flex-shrink-0">
        <div>
          <div className="text-sm font-semibold text-[#140404]">{activeNode.title}</div>
          <div className="text-[11px] text-[rgba(0,0,0,0.48)]">{activeNode.subtitle}</div>
        </div>
        <button
          type="button"
          onClick={() =>
            onAction(
              isMastery
                ? `Opening ${activeNode.title}…`
                : `Starting ${activeNode.title}…`
            )
          }
          style={{
            backgroundColor: isMastery ? '#007A55' : '#D81B60'
          }}
          className="w-full py-2.5 rounded-[54px] text-white text-xs font-semibold hover:opacity-92 transition-opacity cursor-pointer shadow-xs"
        >
          {isMastery ? 'Open unit practice' : 'Start paper'}
        </button>
      </div>
    </div>
  );
};

// ============================================================================
// 4C. ANIMATED JANUDA AYYA LIVE TYPING -> SENDING -> ANSWERING DEMO
// ============================================================================

interface JanudaDemoScript {
  id: string;
  chipLabel: string;
  contextTag: string;
  question: string;
  answer: string;
  highlight: string;
}

const JANUDA_SCRIPTS: JanudaDemoScript[] = [
  {
    id: 'quantum',
    chipLabel: 'Why was my choice wrong?',
    contextTag: 'MT1022 · Atomic Bonding',
    question: "Why can't mₗ be ±2 for n = 2?",
    answer:
      'Easy one, Machan! Because l only goes from 0 up to n − 1. When n = 2, max l is 1 (2p), so mₗ is strictly ',
    highlight: '−1, 0, +1.'
  },
  {
    id: 'hint',
    chipLabel: 'Nudge / Hint only',
    contextTag: 'CS1033 · 8-Bit Registers',
    question: 'Give me a hint for 01101010 + 10110110',
    answer:
      'Check the MSB sign bits first! One number is +106 and the other is −74, so the 9th carry-out bit is dropped leaving ',
    highlight: '+32 (00100000).'
  },
  {
    id: 'formula',
    chipLabel: 'Formula & SI units',
    contextTag: 'CE1023 · Manometry',
    question: 'What is the U-tube head formula for Hg?',
    answer:
      'Walk from A to B in metres of water: subtract the 0.30 m water column and add 0.30 × 13.6 for mercury to get ',
    highlight: 'ΔH = 5.78 m.'
  }
];

const AnimatedJanudaShowcase: React.FC<{
  scriptIdx: number;
  onSelectScript: (idx: number) => void;
}> = ({ scriptIdx, onSelectScript }) => {
  const script = JANUDA_SCRIPTS[scriptIdx] || JANUDA_SCRIPTS[0];
  const [phase, setPhase] = useState<'typing' | 'sending' | 'thinking' | 'answering' | 'done'>(
    'typing'
  );
  const [typedQ, setTypedQ] = useState<string>('');
  const [typedA, setTypedA] = useState<string>('');
  const [showHighlight, setShowHighlight] = useState<boolean>(false);

  useEffect(() => {
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];

    const schedule = (fn: () => void, ms: number) => {
      const id = setTimeout(() => {
        if (!cancelled) fn();
      }, ms);
      timers.push(id);
    };

    // Reset for the active script
    setPhase('typing');
    setTypedQ('');
    setTypedA('');
    setShowHighlight(false);

    const qText = script.question;
    const aText = script.answer;
    let cursor = 220;

    // 1. Type student's question into the composer
    for (let i = 1; i <= qText.length; i += 1) {
      const slice = qText.slice(0, i);
      schedule(() => setTypedQ(slice), cursor);
      cursor += 34;
    }

    // 2. Press send button & pop message into feed
    cursor += 260;
    schedule(() => setPhase('sending'), cursor);

    // 3. Januda Ayya thinking dots
    cursor += 260;
    schedule(() => {
      setTypedQ('');
      setPhase('thinking');
    }, cursor);

    // 4. Stream Januda Ayya's answer smoothly
    cursor += 880;
    schedule(() => setPhase('answering'), cursor);

    const words = aText.split(' ');
    let built = '';
    words.forEach((word, wIdx) => {
      built = wIdx === 0 ? word : `${built} ${word}`;
      const snap = built;
      schedule(() => setTypedA(snap), cursor);
      cursor += 58;
    });

    // 5. Reveal green highlighted takeaway & hold before cycling to next script
    cursor += 120;
    schedule(() => {
      setShowHighlight(true);
      setPhase('done');
    }, cursor);

    cursor += 3200;
    schedule(() => {
      onSelectScript((scriptIdx + 1) % JANUDA_SCRIPTS.length);
    }, cursor);

    return () => {
      cancelled = true;
      timers.forEach((id) => clearTimeout(id));
    };
  }, [scriptIdx, script.question, script.answer, onSelectScript]);

  const messageSent = phase !== 'typing';

  return (
    <div className="rounded-[24px] bg-[#FAFAFA] border border-[rgba(0,0,0,0.08)] p-4 sm:p-5 flex flex-col justify-between min-h-[300px] shadow-[0_10px_28px_rgba(20,4,4,0.04)]">
      {/* Mini Widget Header */}
      <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[rgba(0,0,0,0.06)]">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2 h-2 rounded-full bg-[#2ac852] flex-shrink-0" />
          <span className="text-xs font-semibold text-[#140404] truncate">Januda Ayya</span>
          <span className="text-[10.5px] text-[rgba(0,0,0,0.45)] truncate hidden sm:inline">
            &middot; {script.contextTag}
          </span>
        </div>
        <div className="flex items-center gap-1">
          {JANUDA_SCRIPTS.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => onSelectScript(idx)}
              aria-label={`Preview ${s.chipLabel}`}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                idx === scriptIdx ? 'w-5 bg-[#9D62FF]' : 'w-1.5 bg-[rgba(0,0,0,0.16)]'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Animated Conversation Feed */}
      <div className="flex-1 flex flex-col justify-start gap-3 py-1">
        {messageSent ? (
          <div className="flex justify-end lp-msg-pop">
            <div className="px-4 py-2.5 rounded-2xl rounded-br-sm bg-[#140404] text-white text-xs sm:text-[13px] max-w-[84%] shadow-2xs">
              {script.question}
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2.5 py-2 opacity-60">
            <JanudaMascotSVG size="sm" showSparks={false} />
            <div className="px-3.5 py-2 rounded-2xl rounded-bl-sm bg-white border border-[rgba(0,0,0,0.06)] text-xs text-[rgba(0,0,0,0.52)]">
              Throw a tricky past-paper question at me…
            </div>
          </div>
        )}

        {phase === 'thinking' ? (
          <div className="flex items-end gap-3 lp-msg-pop">
            <JanudaMascotSVG size="sm" showSparks={true} />
            <div className="px-4 py-3 rounded-2xl rounded-bl-sm bg-white border border-[rgba(0,0,0,0.08)] inline-flex items-center gap-1.5 shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#9D62FF] animate-bounce" />
              <span
                className="w-1.5 h-1.5 rounded-full bg-[#9D62FF] animate-bounce"
                style={{ animationDelay: '120ms' }}
              />
              <span
                className="w-1.5 h-1.5 rounded-full bg-[#9D62FF] animate-bounce"
                style={{ animationDelay: '240ms' }}
              />
            </div>
          </div>
        ) : null}

        {phase === 'answering' || phase === 'done' ? (
          <div className="flex items-end gap-3 lp-msg-pop">
            <JanudaMascotSVG size="sm" showSparks={true} />
            <div className="px-4 py-3 rounded-2xl rounded-bl-sm bg-white border border-[rgba(0,0,0,0.08)] text-xs sm:text-[13px] text-[#140404] leading-relaxed shadow-2xs">
              <span>{typedA}</span>
              {showHighlight ? (
                <strong className="text-[#009B2B] font-semibold"> {script.highlight}</strong>
              ) : (
                <span className="inline-block w-1.5 h-3.5 ml-0.5 align-middle bg-[#9D62FF] lp-caret-blink" />
              )}
            </div>
          </div>
        ) : null}
      </div>

      {/* Animated Live Pill Composer */}
      <div className="mt-3 pt-2.5 border-t border-[rgba(0,0,0,0.06)]">
        <div
          className={`flex items-center gap-2 bg-white rounded-[54px] border pl-4 pr-1.5 py-1.5 transition-all ${
            phase === 'typing'
              ? 'border-[#9D62FF] ring-2 ring-[#9D62FF]/12'
              : 'border-[rgba(0,0,0,0.1)]'
          }`}
        >
          <div className="flex-1 text-xs sm:text-[13px] text-[#140404] truncate min-h-[18px] flex items-center">
            {phase === 'typing' ? (
              <span className="truncate">
                {typedQ}
                <span className="inline-block w-[1.5px] h-3.5 ml-0.5 align-middle bg-[#9D62FF] lp-caret-blink" />
              </span>
            ) : (
              <span className="text-[rgba(0,0,0,0.38)]">Ask Januda Ayya anything…</span>
            )}
          </div>
          <div
            className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-150 ${
              phase === 'sending'
                ? 'bg-[#2ac852] text-white scale-90'
                : phase === 'typing' && typedQ.length > 0
                ? 'bg-[#140404] text-white scale-100'
                : 'bg-[#F0F0F0] text-[rgba(0,0,0,0.28)]'
            }`}
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 5. MAIN MORA FIRST-IMPRESSION LANDING PAGE
// ============================================================================

const SNAP_SECTIONS = [
  { id: 'top', label: 'Overview' },
  { id: 'study-modes', label: 'Mastery & Papers' },
  { id: 'smart-practice', label: 'Smart Practice' },
  { id: 'januda', label: 'Januda Ayya' },
  { id: 'curriculum', label: '6 Modules' },
  { id: 'voices', label: 'Students' }
] as const;

export const MoraLandingPage: React.FC<MoraLandingPageProps> = ({ onGetStarted, onSignIn }) => {
  const [studyMode, setStudyMode] = useState<StudyModeTab>('mastery');
  const [smartMode, setSmartMode] = useState<SmartModeKey>('weak-areas');
  const [smartAutoPlay, setSmartAutoPlay] = useState<boolean>(true);
  const [janudaScriptIdx, setJanudaScriptIdx] = useState<number>(0);
  const [curriculumId, setCurriculumId] = useState<CurriculumTabId>('mat-sci');
  const [curriculumAutoPlay, setCurriculumAutoPlay] = useState<boolean>(true);
  const [demoNotice, setDemoNotice] = useState<string | null>(null);
  const [activeSectionId, setActiveSectionId] = useState<string>('top');
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [heroTilt, setHeroTilt] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const snapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const glideRafRef = useRef<number | null>(null);
  const isMagneticGlidingRef = useRef<boolean>(false);
  const lastScrollTopRef = useRef<number>(0);
  const scrollDirRef = useRef<'down' | 'up' | null>(null);

  const activeCurriculum =
    CURRICULUM_TABS.find((t) => t.id === curriculumId) || CURRICULUM_TABS[0];
  const activeSmartMode =
    SMART_MODES.find((m) => m.id === smartMode) || SMART_MODES[0];

  // Auto-cycle Smart Practice prioritization modes (pauses on manual click)
  useEffect(() => {
    if (!smartAutoPlay) return undefined;
    const order: SmartModeKey[] = ['weak-areas', 'balanced', 'past-papers'];
    const timer = setInterval(() => {
      setSmartMode((prev) => {
        const idx = order.indexOf(prev);
        return order[(idx + 1) % order.length];
      });
    }, 4800);
    return () => clearInterval(timer);
  }, [smartAutoPlay]);

  // Auto-rotate the 6 Modules Explorer every 5 seconds (manual clicks still work anytime)
  useEffect(() => {
    if (!curriculumAutoPlay) return undefined;
    const timer = setInterval(() => {
      setCurriculumId((prev) => {
        const idx = CURRICULUM_TABS.findIndex((t) => t.id === prev);
        return CURRICULUM_TABS[(idx + 1) % CURRICULUM_TABS.length].id;
      });
    }, 5000);
    return () => clearInterval(timer);
  }, [curriculumAutoPlay]);

  const smoothGlideTo = (targetTop: number, duration = 520) => {
    const rootEl = scrollContainerRef.current;
    if (!rootEl) return;

    if (glideRafRef.current) {
      cancelAnimationFrame(glideRafRef.current);
      glideRafRef.current = null;
    }

    const startTop = rootEl.scrollTop;
    const distance = targetTop - startTop;
    if (Math.abs(distance) < 2) return;

    isMagneticGlidingRef.current = true;
    const startTime = typeof performance !== 'undefined' ? performance.now() : Date.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      // Bugatti-like silky easeOutQuint deceleration curve
      const eased = 1 - Math.pow(1 - t, 5);
      rootEl.scrollTop = startTop + distance * eased;

      if (t < 1) {
        glideRafRef.current = requestAnimationFrame(step);
      } else {
        glideRafRef.current = null;
        lastScrollTopRef.current = rootEl.scrollTop;
        setTimeout(() => {
          isMagneticGlidingRef.current = false;
        }, 60);
      }
    };

    glideRafRef.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    const rootEl = scrollContainerRef.current;
    if (!rootEl || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target.id) {
            setActiveSectionId(entry.target.id);
          }
        });
      },
      { root: rootEl, threshold: 0.45 }
    );

    SNAP_SECTIONS.forEach((sec) => {
      const el = rootEl.querySelector(`#${sec.id}`) as HTMLElement | null;
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Exact 50%-midpoint magnetic lock (works both forward & reverse):
  // Scroll freely; as soon as you cross halfway between two sections and pause briefly,
  // it smoothly glides and locks into the next (or previous) page.
  useEffect(() => {
    const rootEl = scrollContainerRef.current;
    if (!rootEl) return undefined;

    const cancelGlide = () => {
      if (snapTimerRef.current) {
        clearTimeout(snapTimerRef.current);
        snapTimerRef.current = null;
      }
      if (glideRafRef.current) {
        cancelAnimationFrame(glideRafRef.current);
        glideRafRef.current = null;
      }
      isMagneticGlidingRef.current = false;
    };

    const handleScroll = () => {
      const scrollTop = rootEl.scrollTop;
      const maxScroll = Math.max(1, rootEl.scrollHeight - rootEl.clientHeight);
      setScrollProgress(Math.min(1, Math.max(0, scrollTop / maxScroll)));

      if (isMagneticGlidingRef.current) return;

      const delta = scrollTop - lastScrollTopRef.current;
      if (delta > 0) {
        scrollDirRef.current = 'down';
      } else if (delta < 0) {
        scrollDirRef.current = 'up';
      }
      lastScrollTopRef.current = scrollTop;

      if (window.innerWidth < 1024) return;

      if (snapTimerRef.current) {
        clearTimeout(snapTimerRef.current);
      }

      snapTimerRef.current = setTimeout(() => {
        const currentTop = rootEl.scrollTop;
        const dir = scrollDirRef.current;
        if (!dir) return;

        const sectionTops = SNAP_SECTIONS.map((sec) => {
          const el = rootEl.querySelector(`#${sec.id}`) as HTMLElement | null;
          return el ? el.offsetTop : null;
        }).filter((v): v is number => v !== null);

        if (sectionTops.length < 2) return;

        // Allow free reading of the footer past the last section's top
        const lastSectionTop = sectionTops[sectionTops.length - 1];
        if (currentTop > lastSectionTop + 40) return;

        // Find the bounding section pair [upperTop, lowerTop] around currentTop
        let upperIdx = 0;
        for (let i = 0; i < sectionTops.length - 1; i += 1) {
          if (currentTop >= sectionTops[i]) {
            upperIdx = i;
          }
        }
        const upperTop = sectionTops[upperIdx];
        const lowerTop = sectionTops[Math.min(upperIdx + 1, sectionTops.length - 1)];
        const span = lowerTop - upperTop;
        if (span <= 0) return;

        const progress = (currentTop - upperTop) / span;

        // Directional 50%-midpoint lock:
        // - Scrolling down: only lock forward into lowerTop past 50% (never pull back up)
        // - Scrolling up: only lock upward into upperTop past 50% (never pull back down)
        if (dir === 'down' && progress >= 0.5 && Math.abs(lowerTop - currentTop) > 4) {
          smoothGlideTo(lowerTop, 500);
        } else if (dir === 'up' && progress <= 0.5 && Math.abs(currentTop - upperTop) > 4) {
          smoothGlideTo(upperTop, 500);
        }
      }, 95);
    };

    rootEl.addEventListener('scroll', handleScroll, { passive: true });
    rootEl.addEventListener('wheel', cancelGlide, { passive: true });
    rootEl.addEventListener('touchstart', cancelGlide, { passive: true });

    return () => {
      cancelGlide();
      rootEl.removeEventListener('scroll', handleScroll);
      rootEl.removeEventListener('wheel', cancelGlide);
      rootEl.removeEventListener('touchstart', cancelGlide);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = scrollContainerRef.current?.querySelector(`#${id}`) as HTMLElement | null;
    if (el) {
      smoothGlideTo(el.offsetTop, 560);
    }
  };

  const triggerAction = (label: string, cb?: () => void) => {
    if (cb) {
      cb();
      return;
    }
    setDemoNotice(label);
    setTimeout(() => setDemoNotice((prev) => (prev === label ? null : prev)), 2500);
  };

  return (
    <div
      ref={scrollContainerRef}
      className="relative h-[100dvh] lg:h-screen overflow-y-auto bg-[#FFFFFF] text-[#140404] antialiased selection:bg-[#EAFAEE] selection:text-[#009B2B] overflow-x-hidden"
      style={{
        fontFamily:
          '"Mora Inter", "Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
      }}
    >
      {/* Top Scroll-Linked Progress Hairline */}
      <div className="fixed top-0 inset-x-0 h-[2.5px] z-50 pointer-events-none bg-transparent">
        <div
          className="h-full transition-[width] duration-75 ease-out"
          style={{
            width: `${Math.round(scrollProgress * 100)}%`,
            background: 'linear-gradient(90deg, #2ac852 0%, #15B441 55%, #F9D25C 100%)'
          }}
        />
      </div>

      {/* Full-Viewport Architectural Engineering Grid */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0 opacity-45"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(20,4,4,0.028) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,4,4,0.028) 1px, transparent 1px)',
          backgroundSize: '32px 32px'
        }}
      />

      {/* Dynamic, Ultra-Subtle Ambient Orbs Fixed Across All Magnetic Sections */}
      <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div
          className="lp-orb-a absolute -top-28 -left-24 w-[620px] h-[620px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(42,200,82,0.065) 0%, rgba(42,200,82,0) 68%)'
          }}
        />
        <div
          className="lp-orb-b absolute top-[18%] -right-28 w-[640px] h-[640px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(249,210,92,0.085) 0%, rgba(249,210,92,0) 68%)'
          }}
        />
        <div
          className="lp-orb-a absolute -bottom-28 left-[15%] w-[600px] h-[600px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(42,200,82,0.055) 0%, rgba(42,200,82,0) 70%)'
          }}
        />
      </div>

      {/* Subtle Magnetic Section Indicator Dots (Desktop Right Rail) */}
      <aside
        aria-label="Page sections"
        className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-2.5"
      >
        {SNAP_SECTIONS.map((sec) => {
          const active = activeSectionId === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollToSection(sec.id)}
              title={sec.label}
              className="group flex items-center gap-2 py-0.5 cursor-pointer"
            >
              <span
                className={`text-[10.5px] font-medium transition-all ${
                  active
                    ? 'opacity-100 text-[#140404]'
                    : 'opacity-0 group-hover:opacity-100 text-[rgba(0,0,0,0.48)]'
                }`}
              >
                {sec.label}
              </span>
              <span
                className={`rounded-full transition-all duration-300 ${
                  active
                    ? 'w-2.5 h-6 bg-[#140404]'
                    : 'w-2 h-2 bg-[rgba(0,0,0,0.2)] group-hover:bg-[rgba(0,0,0,0.5)]'
                }`}
              />
            </button>
          );
        })}
      </aside>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes lpBreathe { 0%, 100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-5px) scale(1.03); } }
        @keyframes lpCap { 0%, 100% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(-3px) rotate(-2deg); } }
        @keyframes lpShadow { 0%, 100% { transform: scaleX(1); opacity: 0.2; } 50% { transform: scaleX(0.86); opacity: 0.11; } }
        @keyframes lpBlink { 0%, 92%, 100% { transform: scaleY(1); } 96% { transform: scaleY(0.1); } }
        @keyframes lpSpark { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.55; transform: scale(0.92); } }
        @keyframes lpOrbDriftA { 0%, 100% { transform: translate3d(0, 0, 0) scale(1); } 50% { transform: translate3d(28px, 18px, 0) scale(1.06); } }
        @keyframes lpOrbDriftB { 0%, 100% { transform: translate3d(0, 0, 0) scale(1); } 50% { transform: translate3d(-24px, 22px, 0) scale(1.05); } }
        @keyframes lpHopIn { 0% { opacity: 0; transform: translateY(-16px) scale(0.82); } 65% { opacity: 1; transform: translateY(2px) scale(1.06); } 100% { opacity: 1; transform: translateY(0) scale(1); } }
        @keyframes lpPedestalGlow { 0%, 100% { opacity: 0.34; transform: scale(0.96); } 50% { opacity: 0.55; transform: scale(1.06); } }
        @keyframes lpOrbitSpin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        @keyframes lpWaveTravel { 0% { stroke-dashoffset: 108; } 100% { stroke-dashoffset: 0; } }
        @keyframes lpDashFlow { 0% { stroke-dashoffset: 24; } 100% { stroke-dashoffset: 0; } }
        @keyframes lpNodePulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.16); } }
        @keyframes lpFluidBob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-2px); } }
        @keyframes lpBeamFlex { 0%, 100% { transform: scaleY(1); } 50% { transform: scaleY(0.92); } }
        @keyframes lpScrollCue { 0%, 100% { transform: translateY(0); opacity: 0.45; } 50% { transform: translateY(5px); opacity: 1; } }
        @keyframes lpPrismFloat { 0%, 100% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(-4px) rotate(4deg); } }
        @keyframes lpQueueIn { 0% { opacity: 0; transform: translateY(10px) scale(0.98); } 100% { opacity: 1; transform: translateY(0) scale(1); } }
        @keyframes lpMsgPop { 0% { opacity: 0; transform: translateY(8px) scale(0.96); } 100% { opacity: 1; transform: translateY(0) scale(1); } }
        @keyframes lpFadeSlide { 0% { opacity: 0; transform: translateY(8px); } 100% { opacity: 1; transform: translateY(0); } }
        @keyframes lpTabProgress { 0% { transform: scaleX(0); } 100% { transform: scaleX(1); } }
        @keyframes lpCaretBlink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
        @keyframes lpPrismShimmer { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
        .lp-breathe { animation: lpBreathe 3.4s ease-in-out infinite; transform-origin: center bottom; }
        .lp-cap { animation: lpCap 3.4s ease-in-out infinite; transform-origin: center; }
        .lp-shadow { animation: lpShadow 3.4s ease-in-out infinite; transform-origin: center; }
        .lp-blink { animation: lpBlink 4.5s infinite; transform-origin: center; }
        .lp-spark { animation: lpSpark 2.4s ease-in-out infinite; transform-origin: right center; }
        .lp-orb-a { animation: lpOrbDriftA 18s ease-in-out infinite; }
        .lp-orb-b { animation: lpOrbDriftB 22s ease-in-out infinite; }
        .lp-hop-in { animation: lpHopIn 0.42s cubic-bezier(0.22, 1, 0.36, 1) both; }
        .lp-pedestal-glow { animation: lpPedestalGlow 2.6s ease-in-out infinite; }
        .lp-orbit-spin { animation: lpOrbitSpin 7.5s linear infinite; }
        .lp-wave-travel { animation: lpWaveTravel 2.8s linear infinite; }
        .lp-dash-flow { animation: lpDashFlow 1.8s linear infinite; }
        .lp-node-pulse { animation: lpNodePulse 2.4s ease-in-out infinite; transform-origin: 60px 33px; }
        .lp-fluid-bob { animation: lpFluidBob 2.8s ease-in-out infinite; }
        .lp-beam-flex { animation: lpBeamFlex 3.2s ease-in-out infinite; transform-origin: center bottom; }
        .lp-scroll-cue { animation: lpScrollCue 2.1s ease-in-out infinite; }
        .lp-prism-float { animation: lpPrismFloat 4.2s ease-in-out infinite; }
        .lp-queue-in { animation: lpQueueIn 0.38s cubic-bezier(0.22, 1, 0.36, 1) both; }
        .lp-msg-pop { animation: lpMsgPop 0.3s cubic-bezier(0.22, 1, 0.36, 1) both; }
        .lp-fade-slide { animation: lpFadeSlide 0.38s cubic-bezier(0.22, 1, 0.36, 1) both; }
        .lp-tab-progress { animation: lpTabProgress 5s linear both; transform-origin: left center; }
        .lp-caret-blink { animation: lpCaretBlink 0.9s steps(2, start) infinite; }
        .lp-prism-text { background-size: 200% 200%; animation: lpPrismShimmer 5.5s ease infinite; }
      `
        }}
      />

      {/* Subtle Floating Toast */}
      {demoNotice ? (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 pl-2 pr-4 py-2 rounded-[54px] bg-white text-[#140404] text-xs font-medium shadow-[0_8px_24px_rgba(20,4,4,0.08)] border-[1.5px] border-[#2ac852]/35 flex items-center gap-2.5">
          <span className="w-6 h-6 rounded-full bg-[#EAFAEE] text-[#009B2B] flex items-center justify-center">
            <Check className="w-3 h-3 stroke-[3]" />
          </span>
          <span>{demoNotice}</span>
        </div>
      ) : null}

      {/* =================================================================
          1. FIXED FLOATING PILL NAVBAR
      ================================================================= */}
      <div className="fixed top-3.5 inset-x-0 z-40 px-3 sm:px-6 pointer-events-none">
        <header className="pointer-events-auto max-w-[1040px] mx-auto bg-white/92 backdrop-blur-md rounded-[54px] border border-[rgba(0,0,0,0.08)] shadow-[0_8px_26px_rgba(20,4,4,0.04)] px-3 sm:px-6 h-12 sm:h-14 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-7">
            <button
              type="button"
              onClick={() => scrollToSection('top')}
              className="flex items-center gap-2 cursor-pointer"
            >
              <MoraShieldLogo />
              <span className="font-serif text-lg sm:text-xl font-bold tracking-tight text-[#140404]">
                MORA
              </span>
            </button>

            <nav className="hidden md:flex items-center gap-6 text-[13.5px] font-medium text-[rgba(0,0,0,0.62)]">
              <button
                type="button"
                onClick={() => scrollToSection('study-modes')}
                className="hover:text-[#140404] transition-colors cursor-pointer"
              >
                Mastery &amp; Papers
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('smart-practice')}
                className="hover:text-[#140404] transition-colors cursor-pointer"
              >
                Smart Practice
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('curriculum')}
                className="hover:text-[#140404] transition-colors cursor-pointer"
              >
                Modules
              </button>
            </nav>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
            <button
              type="button"
              onClick={() => triggerAction('Opening MORA Sign In…', onSignIn)}
              className="px-3 sm:px-4 py-1.5 rounded-[54px] text-xs sm:text-[13px] font-medium text-[#140404] hover:bg-[#F5F5F5] transition-colors cursor-pointer whitespace-nowrap"
            >
              Sign in
            </button>
            <button
              type="button"
              onClick={() => triggerAction('Creating your MORA study space…', onGetStarted)}
              className="px-3.5 sm:px-5 py-2 rounded-[54px] bg-[#140404] hover:opacity-90 text-white text-xs sm:text-[13px] font-medium transition-opacity cursor-pointer whitespace-nowrap"
            >
              Get started
            </button>
          </div>
        </header>
      </div>

      {/* =================================================================
          2. MORA ARCHITECTURAL HERO (Snap Page 1 — Kinetic Visual Showcase)
      ================================================================= */}
      <section
        id="top"
        onMouseMove={(e) => {
          if (typeof window !== 'undefined' && window.innerWidth < 768) return;
          const rect = e.currentTarget.getBoundingClientRect();
          const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
          const ny = ((e.clientY - rect.top) / rect.height - 0.5) * -8;
          setHeroTilt({ x: nx, y: ny });
        }}
        onMouseLeave={() => setHeroTilt({ x: 0, y: 0 })}
        className="relative z-10 lg:min-h-screen flex flex-col justify-center pt-20 pb-10 lg:pt-24 lg:pb-8 border-b border-[rgba(0,0,0,0.05)] overflow-hidden"
      >
        {/* Subtle Kinetic Geometric Engineering Rings Behind Hero */}
        <svg
          aria-hidden="true"
          viewBox="0 0 900 500"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.42] z-0"
          fill="none"
        >
          <circle
            cx="450"
            cy="250"
            r="220"
            stroke="#2ac852"
            strokeOpacity="0.16"
            strokeWidth="1"
            strokeDasharray="6 10"
            className="lp-orbit-spin"
            style={{ transformOrigin: '450px 250px', animationDuration: '46s' }}
          />
          <circle
            cx="450"
            cy="250"
            r="320"
            stroke="#D7A613"
            strokeOpacity="0.14"
            strokeWidth="1"
            strokeDasharray="4 14"
            className="lp-orbit-spin"
            style={{ transformOrigin: '450px 250px', animationDuration: '68s', animationDirection: 'reverse' }}
          />
        </svg>

        <div className="relative z-10 max-w-[780px] mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[54px] bg-white/95 border border-[rgba(0,0,0,0.08)] shadow-2xs text-[11.5px] font-medium text-[rgba(0,0,0,0.65)] mb-5">
            <span className="w-2 h-2 rounded-full bg-[#2ac852]" />
            <span>Faculty of Engineering &middot; University of Moratuwa</span>
          </div>

          <h1 className="text-[32px] sm:text-[52px] lg:text-[60px] font-medium tracking-[-1px] sm:tracking-[-1.6px] leading-[1.08] sm:leading-[1.06] text-[#140404]">
            Master every module.{' '}
            <span className="relative inline-block">
              <span className="relative z-10">Raise your GPA.</span>
              <span className="absolute left-0 right-0 bottom-1.5 sm:bottom-2 h-3 sm:h-3.5 bg-[#2ac852]/25 rounded-full -z-0" />
            </span>
          </h1>

          <p className="text-[15px] sm:text-[16.5px] font-normal text-[rgba(0,0,0,0.58)] max-w-[560px] mx-auto mt-4 leading-relaxed">
            Interactive UoM past papers, visual Topic Mastery paths, Smart Practice weak-area targeting, and Januda Ayya &mdash; built for Moratuwa undergraduates.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => triggerAction('Launching MORA Sign Up…', onGetStarted)}
              className="w-full sm:w-auto sm:min-w-[200px] px-8 py-3.5 rounded-[54px] bg-[#140404] hover:opacity-92 text-white text-[14.5px] font-medium inline-flex items-center justify-center gap-2 shadow-[0_8px_24px_rgba(20,4,4,0.14)] transition-all cursor-pointer"
            >
              <span>Start practising free</span>
              <ArrowRight className="w-4 h-4 text-[#2ac852]" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('curriculum')}
              className="w-full sm:w-auto sm:min-w-[175px] px-7 py-3.5 rounded-[54px] bg-white border border-[rgba(0,0,0,0.12)] hover:border-[#140404] text-[14.5px] font-medium text-[#140404] transition-colors cursor-pointer"
            >
              Browse 6 modules
            </button>
          </div>
        </div>

        {/* Full-Width 6-Card Living Kinetic Engineering Deck (3D Mouse-Parallax Tilt) */}
        <div
          className="relative z-10 w-full max-w-[1120px] mx-auto mt-9 sm:mt-11 px-4 sm:px-6 transition-transform duration-300 ease-out"
          style={{
            transform: `perspective(1200px) rotateX(${heroTilt.y * 0.45}deg) rotateY(${heroTilt.x * 0.45}deg)`
          }}
        >
          <div className="flex overflow-x-auto md:overflow-visible md:flex-wrap lg:flex-nowrap items-center justify-start md:justify-center snap-x snap-mandatory md:snap-none gap-3 sm:gap-3.5 px-4 -mx-4 md:mx-0 md:px-0 py-5 md:py-3 no-scrollbar">
            {HERO_CARDS.map((card) => (
              <button
                key={card.code}
                type="button"
                onClick={() => {
                  const mapId: Record<string, CurriculumTabId> = {
                    MT1022: 'mat-sci',
                    CS1033: 'cs',
                    MA1014: 'math',
                    CE1023: 'fluid',
                    ME1033: 'mechanics',
                    EE1013: 'electrical'
                  };
                  setCurriculumId(mapId[card.code] || 'mat-sci');
                  scrollToSection('curriculum');
                }}
                className={`group snap-center w-[156px] sm:w-[168px] flex-shrink-0 rounded-[22px] bg-white/95 border border-[rgba(0,0,0,0.08)] shadow-[0_14px_34px_rgba(20,4,4,0.06)] p-3.5 text-left transition-all duration-300 hover:-translate-y-3 hover:rotate-0 md:hover:-translate-y-3 md:hover:rotate-0 hover:border-[#140404] hover:shadow-[0_22px_42px_rgba(20,4,4,0.1)] cursor-pointer ${card.rotate}`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className="text-[9.5px] font-mono font-semibold px-2 py-0.5 rounded-[54px]"
                    style={{ backgroundColor: card.softBg, color: card.accent }}
                  >
                    {card.code}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2ac852]" />
                </div>

                {/* Live Animated Engineering Simulation Inside Each Card */}
                <div className="rounded-xl bg-[#FAFAFA] border border-[rgba(0,0,0,0.05)] px-1.5 py-1 mb-2.5 overflow-hidden">
                  <HeroCardLiveVisual code={card.code} />
                </div>

                <div className="text-xs font-semibold text-[#140404] truncate">
                  {card.name}
                </div>
                <div className="text-[10.5px] text-[rgba(0,0,0,0.5)] truncate mt-0.5">
                  {card.topic}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Subtle Bottom Magnetic Scroll Cue */}
        <button
          type="button"
          onClick={() => scrollToSection('study-modes')}
          className="relative z-10 mx-auto mt-5 inline-flex flex-col items-center gap-1 text-[10.5px] font-medium uppercase tracking-[0.12em] text-[rgba(0,0,0,0.42)] hover:text-[#140404] transition-colors cursor-pointer"
        >
          <span>Scroll to explore</span>
          <span className="w-4 h-6 rounded-full border border-[rgba(0,0,0,0.22)] flex items-start justify-center p-1">
            <span className="w-1 h-1.5 rounded-full bg-[#2ac852] lp-scroll-cue" />
          </span>
        </button>
      </section>

      {/* =================================================================
          3. TWO WAYS TO STUDY: MODULE MASTERY & PAST PAPERS (Snap Page 2)
      ================================================================= */}
      <section
        id="study-modes"
        className={`relative z-10 lg:min-h-screen flex flex-col justify-center max-w-[1040px] mx-auto px-4 sm:px-6 py-14 lg:pt-24 lg:pb-12 transition-all duration-700 ease-out ${
          activeSectionId === 'study-modes' ? 'opacity-100 translate-y-0' : 'opacity-85 translate-y-2'
        }`}
      >
        <div className="flex flex-col items-center text-center mb-8">
          <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#009B6B] mb-2">
            Built Around Your Semester
          </span>
          <h2 className="text-[30px] sm:text-[40px] font-medium tracking-[-0.8px] leading-[1.12] text-[#140404]">
            Learn by topic. Test like finals.
          </h2>
          <p className="text-sm sm:text-[15px] text-[rgba(0,0,0,0.56)] max-w-[540px] mt-3 leading-relaxed">
            Every MORA module separates guided unit drills from strict-order exam papers so you always know what to practise next.
          </p>

          <div className="mt-6 inline-flex items-center bg-[#F4F4F4] p-1 rounded-[54px] border border-[rgba(0,0,0,0.06)]">
            <button
              type="button"
              onClick={() => setStudyMode('mastery')}
              className={`px-6 py-2.5 rounded-[54px] text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                studyMode === 'mastery'
                  ? 'bg-[#140404] text-white shadow-xs'
                  : 'text-[rgba(0,0,0,0.58)] hover:text-[#140404]'
              }`}
            >
              Module Mastery
            </button>
            <button
              type="button"
              onClick={() => setStudyMode('papers')}
              className={`px-6 py-2.5 rounded-[54px] text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                studyMode === 'papers'
                  ? 'bg-[#140404] text-white shadow-xs'
                  : 'text-[rgba(0,0,0,0.58)] hover:text-[#140404]'
              }`}
            >
              Past Papers
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 min-h-[290px] flex flex-col justify-center space-y-4">
            <span
              className={`self-start inline-flex items-center gap-1.5 px-3 py-1 rounded-[54px] text-[11px] font-semibold uppercase tracking-[0.05em] ${
                studyMode === 'mastery'
                  ? 'bg-[#EAFAEE] text-[#009B6B]'
                  : 'bg-[#FFF1F4] text-[#D81B60]'
              }`}
            >
              {studyMode === 'mastery' ? 'Topic Mastery Path' : 'Exam Archives'}
            </span>

            <h3 className="text-[26px] sm:text-[30px] font-medium tracking-[-0.5px] leading-[1.18] text-[#140404]">
              {studyMode === 'mastery'
                ? 'Step through every unit on a clear mastery path'
                : 'Practise full past papers in strict exam order'}
            </h3>

            <p className="text-[14.5px] text-[rgba(0,0,0,0.58)] leading-[1.7]">
              {studyMode === 'mastery'
                ? 'Break each syllabus into focused units with shuffled question drills, instant feedback, and live progress tracking.'
                : 'Attempt complete past papers with clean figures, optional countdown timers, and saved personal best scores.'}
            </p>

            <ul className="space-y-2.5 pt-2 text-xs sm:text-[13.5px] text-[#140404]">
              {(studyMode === 'mastery'
                ? [
                    'Visual unit path showing completed & up-next topics',
                    'Instant green/yellow answer feedback with diagrams',
                    'Flag tricky questions to clear in your review queue'
                  ]
                : [
                    'Strict original paper order across recent batches',
                    'Practice Mode (instant check) or timed Exam Mode',
                    'Review every missed question with Januda Ayya'
                  ]
              ).map((pt) => (
                <li key={pt} className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#2ac852] flex-shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <AuthenticMoraPathStage
              mode={studyMode}
              onModeChange={setStudyMode}
              onAction={(label) => triggerAction(label, onGetStarted)}
            />
          </div>
        </div>
      </section>

      {/* =================================================================
          4. DEDICATED STANDALONE SPOTLIGHT: SMART PRACTICE ENGINE (Snap Page 3)
             (Iridescent Prism Palette)
      ================================================================= */}
      <section
        id="smart-practice"
        className={`relative z-10 lg:min-h-screen flex flex-col justify-center max-w-[1040px] mx-auto px-4 sm:px-6 py-14 lg:pt-24 lg:pb-12 transition-all duration-700 ease-out ${
          activeSectionId === 'smart-practice' ? 'opacity-100 translate-y-0' : 'opacity-85 translate-y-2'
        }`}
      >
        <div
          className="rounded-[24px] sm:rounded-[32px] border border-[rgba(116,145,255,0.22)] p-5 sm:p-10 shadow-[0_18px_50px_rgba(116,145,255,0.07)]"
          style={{
            background:
              'linear-gradient(150deg, #FFFFFF 0%, #FFFFFF 42%, rgba(116,145,255,0.08) 70%, rgba(255,144,224,0.08) 85%, rgba(249,210,92,0.14) 100%)'
          }}
        >
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-8">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#5B7BFF] mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Smart Practice Engine</span>
              </div>
              <h2 className="text-[28px] sm:text-[38px] font-medium tracking-[-0.8px] leading-[1.12] text-[#140404]">
                Pinpoints your weak spots with{' '}
                <span
                  className="bg-clip-text text-transparent font-semibold lp-prism-text"
                  style={{
                    backgroundImage:
                      'linear-gradient(90deg, #6382FF 0%, #C97BFF 35%, #FF82C4 68%, #E5A910 100%)'
                  }}
                >
                  Smart Practice
                </span>
              </h2>
              <p className="text-sm text-[rgba(0,0,0,0.58)] mt-2.5 leading-relaxed">
                Every wrong answer raises topic priority while correct streaks cool it down — so your next 20 minutes always target the highest score gain.
              </p>
            </div>
            <SmartPracticePrismSVG />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* 3 Interactive Prioritization Modes */}
            <div className="lg:col-span-7 space-y-3">
              {SMART_MODES.map((m) => {
                const active = smartMode === m.id;
                const Icon =
                  m.id === 'weak-areas'
                    ? Target
                    : m.id === 'balanced'
                    ? Layers
                    : FileText;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setSmartMode(m.id);
                      setSmartAutoPlay(false);
                    }}
                    style={{
                      borderColor: active ? m.borderHex : 'rgba(0,0,0,0.08)',
                      backgroundColor: active ? m.softBg : '#FFFFFF'
                    }}
                    className={`w-full text-left p-4 rounded-2xl border-[1.5px] transition-all duration-300 cursor-pointer flex items-start gap-3.5 ${
                      active ? 'shadow-[0_10px_26px_rgba(20,4,4,0.05)] scale-[1.01]' : 'hover:border-[rgba(0,0,0,0.18)]'
                    }`}
                  >
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 transition-transform duration-300"
                      style={{
                        backgroundColor: active ? m.accent : m.softBg,
                        color: active ? '#FFFFFF' : m.accent
                      }}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-sm font-semibold text-[#140404]">{m.title}</span>
                          <span
                            className="text-[10px] font-semibold px-2.5 py-0.5 rounded-[54px]"
                            style={{ backgroundColor: m.badgeBg, color: m.badgeText }}
                          >
                            {m.badge}
                          </span>
                        </div>
                        {active ? (
                          <span
                            className="w-5 h-5 rounded-full text-white flex items-center justify-center flex-shrink-0 lp-msg-pop"
                            style={{ backgroundColor: m.accent }}
                          >
                            <Check className="w-3 h-3 stroke-[3]" />
                          </span>
                        ) : null}
                      </div>
                      <p className="text-xs text-[rgba(0,0,0,0.56)] mt-1 leading-relaxed">
                        {m.summary}
                      </p>
                      <div className="mt-2.5">
                        <div className="h-1.5 w-full rounded-full overflow-hidden flex bg-[#F0F0F0]">
                          <div
                            style={{ width: `${m.primaryPct}%`, backgroundColor: m.accent }}
                            className="h-full transition-all duration-500"
                          />
                          <div
                            style={{
                              width: `${100 - m.primaryPct}%`,
                              backgroundColor: m.secondaryColor
                            }}
                            className="h-full transition-all duration-500"
                          />
                        </div>
                        <div className="mt-1 flex items-center justify-between text-[10.5px] text-[rgba(0,0,0,0.5)]">
                          <span>{m.primaryLabel}</span>
                          <span>{m.secondaryLabel}</span>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Live Ranked Queue Preview (Staggered Re-Ranking Animation) */}
            <div className="lg:col-span-5 rounded-2xl bg-white/95 border border-[rgba(0,0,0,0.08)] p-5 space-y-4 shadow-[0_12px_30px_rgba(20,4,4,0.04)]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-[#5B7BFF]" />
                  <span className="text-xs font-semibold text-[#140404]">
                    Next Smart Queue
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[10.5px] font-medium px-2.5 py-0.5 rounded-[54px] bg-[#F5F0FF] text-[#7C3AED]">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#9D62FF] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#7C3AED]" />
                  </span>
                  <span>Live ranking</span>
                </span>
              </div>

              <div key={smartMode} className="space-y-2.5">
                {activeSmartMode.queue.map((item, idx) => (
                  <div
                    key={item.topic}
                    style={{ animationDelay: `${idx * 85}ms` }}
                    className="lp-queue-in p-3 rounded-xl bg-[#FAFAFA] border border-[rgba(0,0,0,0.06)] space-y-2"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span
                            className="text-[10px] font-bold px-1.5 py-0.5 rounded-md tabular-nums"
                            style={{
                              backgroundColor: activeSmartMode.softBg,
                              color: activeSmartMode.accent
                            }}
                          >
                            #{idx + 1}
                          </span>
                          <span className="text-xs font-medium text-[#140404] truncate">
                            {item.topic}
                          </span>
                        </div>
                        <div className="text-[10.5px] text-[rgba(0,0,0,0.48)] mt-0.5">
                          {item.code} &middot; {item.tag}
                        </div>
                      </div>
                      <span
                        className="text-xs font-semibold tabular-nums flex-shrink-0"
                        style={{ color: activeSmartMode.accent }}
                      >
                        {item.acc}%
                      </span>
                    </div>
                    <div className="h-1 w-full rounded-full bg-[#ECECEC] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{
                          width: `${item.acc}%`,
                          backgroundColor: activeSmartMode.accent
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => triggerAction('Launching Smart Practice session…', onGetStarted)}
                className="w-full py-2.5 rounded-[54px] bg-[#140404] hover:opacity-90 text-white text-xs font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Zap className="w-3.5 h-3.5 text-[#F9D25C] fill-[#F9D25C]" />
                <span>Try Smart Practice</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          5. MEET JANUDA AYYA (Snap Page 4 — Live Typing & Answering Demo)
      ================================================================= */}
      <section
        id="januda"
        className={`relative z-10 lg:min-h-screen flex flex-col justify-center max-w-[1040px] mx-auto px-4 sm:px-6 py-14 lg:pt-24 lg:pb-12 transition-all duration-700 ease-out ${
          activeSectionId === 'januda' ? 'opacity-100 translate-y-0' : 'opacity-85 translate-y-2'
        }`}
      >
        <div className="rounded-[24px] sm:rounded-[28px] bg-white/95 border border-[rgba(0,0,0,0.08)] p-5 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-[0_14px_40px_rgba(20,4,4,0.04)]">
          <div className="lg:col-span-6 space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[54px] bg-[#F5F0FF] text-[#7C3AED] text-[11px] font-semibold uppercase tracking-[0.05em]">
              <MessageCircle className="w-3.5 h-3.5" />
              <span>AI Concept Tutor</span>
            </span>
            <h2 className="text-[28px] sm:text-[36px] font-medium tracking-[-0.7px] leading-[1.15] text-[#140404]">
              Stuck on a past paper? Ask Januda Ayya.
            </h2>
            <p className="text-sm sm:text-[15px] text-[rgba(0,0,0,0.58)] leading-relaxed">
              Januda Ayya sits right beside every question — giving hints without spoiling the answer, deriving formulas step by step, and explaining why distractors are wrong.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {JANUDA_SCRIPTS.map((s, idx) => {
                const active = janudaScriptIdx === idx;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setJanudaScriptIdx(idx)}
                    className={`px-3.5 py-1.5 rounded-[54px] border text-xs font-medium transition-all cursor-pointer ${
                      active
                        ? 'bg-[#F5F0FF] border-[#9D62FF] text-[#7C3AED]'
                        : 'bg-[#F8F8F8] border-[rgba(0,0,0,0.08)] text-[#140404] hover:border-[#140404]'
                    }`}
                  >
                    {s.chipLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6">
            <AnimatedJanudaShowcase
              scriptIdx={janudaScriptIdx}
              onSelectScript={setJanudaScriptIdx}
            />
          </div>
        </div>
      </section>

      {/* =================================================================
          6. INTERACTIVE CURRICULUM EXPLORER (Snap Page 5 — Auto-Rotating)
      ================================================================= */}
      <section
        id="curriculum"
        className={`relative z-10 lg:min-h-screen flex flex-col justify-center border-y border-[rgba(0,0,0,0.05)] py-14 lg:pt-24 lg:pb-12 transition-all duration-700 ease-out ${
          activeSectionId === 'curriculum' ? 'opacity-100 translate-y-0' : 'opacity-85 translate-y-2'
        }`}
      >
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 w-full">
          <div className="text-center mb-8">
            <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#009B6B]">
              Semester 1 Engineering Core
            </span>
            <h2 className="text-[30px] sm:text-[38px] font-medium tracking-[-0.8px] text-[#140404] mt-1.5">
              Explore all 6 modules
            </h2>
            <p className="text-sm text-[rgba(0,0,0,0.55)] mt-2">
              Auto-rotates through every core module, or click any tab to explore and test live models.
            </p>
          </div>

          {/* 6 Module Pill Tabs + Auto-Rotate Toggle */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            {CURRICULUM_TABS.map((tab) => {
              const active = curriculumId === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setCurriculumId(tab.id);
                    setCurriculumAutoPlay(false);
                  }}
                  className={`relative overflow-hidden px-4 py-2 rounded-[54px] text-xs sm:text-[13px] font-medium border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#140404] border-[#140404] text-white'
                      : 'bg-white border-[rgba(0,0,0,0.1)] text-[rgba(0,0,0,0.65)] hover:border-[#140404] hover:text-[#140404]'
                  }`}
                >
                  <span className="relative z-10">{tab.name}</span>
                  {active && curriculumAutoPlay ? (
                    <span
                      key={curriculumId}
                      className="lp-tab-progress absolute left-0 right-0 bottom-0 h-[3px] bg-[#2ac852]"
                    />
                  ) : null}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setCurriculumAutoPlay((p) => !p)}
              title={curriculumAutoPlay ? 'Pause auto-rotate' : 'Resume auto-rotate'}
              className="ml-1 w-8 h-8 rounded-full bg-white border border-[rgba(0,0,0,0.12)] hover:border-[#140404] text-[#140404] inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              {curriculumAutoPlay ? (
                <Pause className="w-3.5 h-3.5" />
              ) : (
                <Play className="w-3.5 h-3.5 ml-0.5" />
              )}
            </button>
          </div>

          <div
            key={activeCurriculum.id}
            onPointerDown={() => setCurriculumAutoPlay(false)}
            className="lp-fade-slide grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
          >
            <div className="lg:col-span-6 rounded-[24px] bg-white/95 border border-[rgba(0,0,0,0.08)] p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h3 className="text-lg font-semibold text-[#140404]">
                    {activeCurriculum.name}
                  </h3>
                  <span
                    className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-[54px]"
                    style={{
                      backgroundColor: activeCurriculum.softBg,
                      color: activeCurriculum.accent
                    }}
                  >
                    {activeCurriculum.code}
                  </span>
                </div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[rgba(0,0,0,0.45)] mb-3">
                  Covered topics
                </div>
                <ul className="space-y-2.5">
                  {activeCurriculum.topics.map((t) => (
                    <li
                      key={t}
                      className="flex items-center gap-2.5 text-sm text-[#140404]"
                    >
                      <span
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{ backgroundColor: activeCurriculum.accent }}
                      />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 mt-6 border-t border-[rgba(0,0,0,0.06)]">
                <button
                  type="button"
                  onClick={() =>
                    triggerAction(`Opening ${activeCurriculum.name}…`, onGetStarted)
                  }
                  className="px-5 py-2.5 rounded-[54px] bg-[#140404] hover:opacity-90 text-white text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Practise {activeCurriculum.name}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#2ac852]" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <CurriculumMiniWidget activeTab={activeCurriculum} />
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          7. STUDENT VOICES + BOTTOM CTA & FOOTER (Snap Page 6)
      ================================================================= */}
      <div id="voices" className="relative z-10 lg:min-h-screen flex flex-col justify-between">
        <section className="max-w-[1040px] mx-auto px-6 pt-24 pb-14 w-full">
          <h2 className="text-[28px] sm:text-[36px] font-medium tracking-[-0.7px] text-[#140404] text-center mb-10">
            Built with Moratuwa students
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-16">
            {STUDENT_VOICES.map((v) => (
              <div
                key={v.name}
                className="rounded-[24px] bg-white/95 border border-[rgba(0,0,0,0.08)] p-6 flex flex-col justify-between gap-4"
              >
                <p className="text-sm text-[#140404] leading-relaxed">
                  &ldquo;{v.quote}&rdquo;
                </p>
                <div className="pt-3 border-t border-[rgba(0,0,0,0.06)] flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#140404]">{v.name}</span>
                  <span className="text-[rgba(0,0,0,0.48)]">{v.batch}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Final CTA Banner */}
          <div className="rounded-[28px] bg-[#140404] text-white p-8 sm:p-12 text-center space-y-5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[54px] bg-white/10 text-[#2ac852] text-[11px] font-semibold uppercase tracking-[0.06em]">
              <Award className="w-3.5 h-3.5" />
              <span>Free for UoM Undergraduates</span>
            </div>
            <h2 className="text-[28px] sm:text-[40px] font-medium tracking-[-0.8px] leading-[1.12]">
              Ready for your next exam?
            </h2>
            <p className="text-sm text-white/65 max-w-md mx-auto">
              Join your Batch league, unlock all 6 core modules, and turn past papers into your strongest advantage.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => triggerAction('Launching MORA Sign Up…', onGetStarted)}
                className="px-8 py-3.5 rounded-[54px] bg-[#2ac852] hover:bg-[#15B441] text-[#140404] font-semibold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span>Get started free</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        <footer className="relative z-10 bg-[#140404] text-white/70 border-t border-white/10">
          <div className="max-w-[1040px] mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-xs">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-white">
                <span className="font-serif text-lg font-bold tracking-tight">MORA</span>
              </div>
              <p className="text-white/50 leading-relaxed">
                Interactive past papers, Topic Mastery paths, and Smart Practice built for University of Moratuwa Engineering students.
              </p>
            </div>
            <div className="space-y-2">
              <div className="text-white font-semibold mb-2">Study</div>
              <div>Topic Mastery</div>
              <div>Exam Archives</div>
              <div>Smart Practice</div>
              <div>Januda Ayya Tutor</div>
            </div>
            <div className="space-y-2">
              <div className="text-white font-semibold mb-2">Semester 1 Modules</div>
              <div>Material Science · MT1022</div>
              <div>Computer Science · CS1033</div>
              <div>Mathematics · MA1014</div>
              <div>Electrical · EE1013</div>
            </div>
            <div className="space-y-2">
              <div className="text-white font-semibold mb-2">Community</div>
              <div>Batch 24 League</div>
              <div>Semester All-Time</div>
              <div>Install Web App (PWA)</div>
            </div>
          </div>
          <div className="border-t border-white/10 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-center text-[11px] text-white/40">
            &copy; {new Date().getFullYear()} MORA Study Platform &middot; Built for University of Moratuwa Engineering
          </div>
        </footer>
      </div>
    </div>
  );
};

// Default export for standalone previewing
export default function App() {
  return <MoraLandingPage />;
}