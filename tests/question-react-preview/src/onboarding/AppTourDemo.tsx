import React, { useState, useEffect, useLayoutEffect, useRef, useCallback, useMemo, useId } from 'react';
import { createPortal } from 'react-dom';
import { Home, Layers, User, Download, Menu, ArrowRight, ArrowLeft, ArrowUp, Lightbulb, Droplet, Sigma, Code2, Check, CheckCircle2, Plus, Minus, Sparkles, FileText, BarChart2, X, BookOpen, SlidersHorizontal, Clock } from 'lucide-react';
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
  },
  {
    id: 'electrical',
    code: 'EE1014',
    name: 'Electrical Fundamentals',
    subtitle: 'Circuit theorems, AC networks, phasors & transformers',
    accent: '#0284C7',
    softBg: '#F0F9FF',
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

/** Brilliant.org-style Adaptive Spaced-Retry Diagram (Intro Slide 2) */
const IntroSmartPracticeArt: React.FC = () => (
  <svg viewBox="0 0 320 144" className="w-[292px] sm:w-[304px] h-[132px] sm:h-[138px] overflow-visible select-none" fill="none" aria-hidden="true">
    <rect x="18" y="64" width="284" height="44" rx="22" fill="#F8F8FA" stroke="#ECECF0" strokeWidth="1.2" />
    <line x1="68" y1="86" x2="252" y2="86" stroke="#140404" strokeOpacity="0.12" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M52 54 C84 8, 224 8, 256 50" stroke="#7C3AED" strokeOpacity="0.22" strokeWidth="2" strokeLinecap="round" />
    <path d="M52 54 C84 8, 224 8, 256 50" stroke="#7C3AED" strokeWidth="2" strokeDasharray="6 6" strokeLinecap="round" className="gd-arc-flow" />
    <path d="M249.5 47.5 L256.8 51.2 L256.2 43" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="112" y="6" width="96" height="22" rx="11" fill="#F6F1FF" stroke="#C5AEFA" strokeWidth="1.2" />
    <circle cx="124" cy="17" r="2.8" fill="#7C3AED" />
    <text x="166" y="20.5" textAnchor="middle" fill="#5B21B6" fontSize="9.5" fontWeight="700" letterSpacing="0.02em">Spaced retry</text>
    <g className="gd-breath-a">
      <rect x="28" y="57" width="48" height="56" rx="14" fill="#FFFFFF" stroke="#E11D48" strokeWidth="1.8" />
      <circle cx="52" cy="77" r="10.5" fill="#FFF1F3" />
      <path d="M48.5 73.5 L55.5 80.5 M55.5 73.5 L48.5 80.5" stroke="#E11D48" strokeWidth="2" strokeLinecap="round" />
      <text x="52" y="102" textAnchor="middle" fill="#BE123C" fontSize="10" fontWeight="700">Q1</text>
    </g>
    <g>
      <rect x="95" y="65" width="42" height="42" rx="12" fill="#FFFFFF" stroke="#E4E4E7" strokeWidth="1.5" />
      <path d="M111 82.5 L114.5 86 L121.5 78.5" stroke="#15A842" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <text x="116" y="99" textAnchor="middle" fill="#140404" fillOpacity="0.48" fontSize="9.5" fontWeight="600">Q2</text>
    </g>
    <g>
      <rect x="155" y="65" width="42" height="42" rx="12" fill="#FFFFFF" stroke="#E4E4E7" strokeWidth="1.5" />
      <path d="M171 82.5 L174.5 86 L181.5 78.5" stroke="#15A842" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <text x="176" y="99" textAnchor="middle" fill="#140404" fillOpacity="0.48" fontSize="9.5" fontWeight="600">Q3</text>
    </g>
    <g className="gd-breath-center">
      <rect x="219" y="48" width="66" height="72" rx="19" fill="#EEFAF2" stroke="#15A842" strokeOpacity="0.28" strokeWidth="1.2" />
      <rect x="225" y="54" width="54" height="60" rx="15" fill="#FFFFFF" stroke="#15A842" strokeWidth="2" />
      <circle cx="252" cy="76" r="12" fill="#15A842" />
      <path d="M246.5 76.2 L250.2 79.8 L257.8 72.2" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
      <text x="252" y="103.5" textAnchor="middle" fill="#0F7F31" fontSize="10" fontWeight="700">Q1 · Fixed</text>
    </g>
    <g transform="translate(0, 128)">
      <circle cx="62" cy="5" r="3" fill="#E11D48" />
      <text x="70" y="8.5" fill="#140404" fillOpacity="0.58" fontSize="9.5" fontWeight="600">Missed</text>
      <circle cx="131" cy="5" r="3" fill="#7C3AED" />
      <text x="139" y="8.5" fill="#140404" fillOpacity="0.58" fontSize="9.5" fontWeight="600">Re-queued</text>
      <circle cx="215" cy="5" r="3" fill="#15A842" />
      <text x="223" y="8.5" fill="#140404" fillOpacity="0.58" fontSize="9.5" fontWeight="600">Mastered</text>
    </g>
  </svg>
);

/** Mixed Practice Slow Breathing Riffle Deck + Source Pills (Intro Slide 3) */
const IntroMixedPracticeArt: React.FC = () => (
  <svg viewBox="0 0 280 132" className="w-[260px] h-[124px] overflow-visible select-none" fill="none" aria-hidden="true">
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
    <text x="82" y="118.5" textAnchor="middle" fill="#140404" fontSize="9" fontWeight="600">Past Papers</text>
    <rect x="118" y="106" width="68" height="19" rx="9.5" fill="#FFFFFF" stroke="#E4E4E7" strokeWidth="1.2" />
    <text x="152" y="118.5" textAnchor="middle" fill="#140404" fontSize="9" fontWeight="600">Target Papers</text>
    <rect x="192" y="106" width="40" height="19" rx="9.5" fill="#FFF8EB" stroke="#D97706" strokeWidth="1.2" />
    <text x="212" y="118.5" textAnchor="middle" fill="#9A4D04" fontSize="9" fontWeight="700">Both</text>
  </svg>
);

/** Breathing riffle deck artwork matching the real left-column Mixed Practice card */
const DemoMixedRiffleArt: React.FC<{ accent: string; softBg: string }> = ({ accent, softBg }) => (
  <svg viewBox="0 0 112 88" className="w-[84px] h-[66px] overflow-visible flex-shrink-0" fill="none" aria-hidden="true">
    <g className="gd-svg-part gd-left-hover">
      <g className="gd-svg-part gd-breath-a">
        <rect x="16" y="16" width="44" height="56" rx="10" transform="rotate(-10 38 44)" fill="#FFFFFF" stroke={accent} strokeOpacity="0.52" strokeWidth="1.6" />
        <circle cx="34" cy="34" r="5" fill={softBg} stroke={accent} strokeWidth="1.4" />
        <line x1="25" y1="48" x2="45" y2="45" stroke="#140404" strokeOpacity="0.2" strokeWidth="2" strokeLinecap="round" />
      </g>
    </g>
    <g className="gd-svg-part gd-right-hover">
      <g className="gd-svg-part gd-breath-b">
        <rect x="52" y="16" width="44" height="56" rx="10" transform="rotate(10 74 44)" fill="#FFFFFF" stroke={accent} strokeOpacity="0.52" strokeWidth="1.6" />
        <polygon points="75,28 81,39 69,39" fill={softBg} stroke={accent} strokeWidth="1.4" strokeLinejoin="round" />
        <line x1="65" y1="47" x2="84" y2="50" stroke="#140404" strokeOpacity="0.2" strokeWidth="2" strokeLinecap="round" />
      </g>
    </g>
    <g className="gd-svg-part gd-center-hover">
      <g className="gd-svg-part gd-breath-center">
        <rect x="34" y="12" width="44" height="58" rx="10" fill="#FFFFFF" stroke={accent} strokeWidth="1.8" />
        <rect x="44" y="23" width="24" height="14" rx="5" fill={softBg} stroke={accent} strokeWidth="1.4" />
        <path d="M51 30H61M58 27L61 30L58 33" stroke={accent} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="44" y1="47" x2="68" y2="47" stroke="#140404" strokeOpacity="0.25" strokeWidth="2" strokeLinecap="round" />
        <line x1="44" y1="54" x2="60" y2="54" stroke="#140404" strokeOpacity="0.14" strokeWidth="2" strokeLinecap="round" />
      </g>
    </g>
  </svg>
);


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

const PREVIEW_BAR_H = 0;
const APP_HEADER_BOTTOM = 64; // 64px sticky MORA header (dark preview bar removed)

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

      {/* Lock spotlight cutout target clicks until the moving timing bar finishes (Skip on z-50 card stays clickable) */}
      {!exiting && !pointerReady ? (
        <div
          aria-hidden="true"
          data-pace-lock="true"
          onClick={handleOutsideClick}
          className="fixed inset-0 z-20 pointer-events-auto cursor-default"
        />
      ) : null}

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
                        className={`px-5 py-2.5 rounded-[54px] text-[13px] font-semibold inline-flex items-center gap-1.5 transition-all duration-300 whitespace-nowrap ${
                          !pointerReady
                            ? 'bg-[#F3F4F6] border border-[#E5E7EB] text-[#9CA3AF] cursor-not-allowed'
                            : actionDisabled
                              ? 'bg-[#F3F4F6] border border-[#D4D8DF] text-[#4B5563] hover:bg-[#EAECEF] cursor-pointer'
                              : pulseAction
                                ? 'mora-btn-ready bg-[#140404] hover:bg-[#241414] text-white border border-[#140404] shadow-[0_6px_18px_rgba(20,4,4,0.18)] active:scale-[0.98] cursor-pointer'
                                : 'bg-[#F5F6F8] border border-[#D4D8DF] text-[#1F2937] hover:bg-[#140404] hover:border-[#140404] hover:text-white active:scale-[0.98] cursor-pointer'
                        }`}
                      >
                        <span>{actionLabel}</span>
                        <ArrowRight
                          className={`w-3.5 h-3.5 flex-shrink-0 transition-colors ${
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
                      className={`px-4 py-2 rounded-[54px] text-[12.5px] font-semibold inline-flex items-center gap-1.5 transition-colors ${
                        !pointerReady
                          ? 'bg-[#F3F4F6] border border-[#E5E7EB] text-[#9CA3AF] cursor-not-allowed'
                          : 'mora-btn-ready bg-[#140404] hover:bg-[#241414] text-white cursor-pointer'
                      }`}
                    >
                      <span>{actionLabel}</span>
                      <ArrowRight
                        className={`w-3.5 h-3.5 ${!pointerReady ? 'text-[#9CA3AF]' : 'text-[#2ac852]'}`}
                      />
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
  kind?: 'topic' | 'past' | 'target';
  selected: boolean;
  accent: string;
  deep: string;
  rim: string;
  tint: string;
}> = ({ kind = 'topic', selected, accent, deep, rim, tint }) => {
  const glyph =
    kind === 'past'
      ? 'M-7-9H3l4 4V9H-7ZM3-9v4h4M-3 1h6m-6 4h6'
      : kind === 'target'
        ? 'M0-9a9 9 0 1 0 0 18a9 9 0 1 0 0-18ZM0-4a4 4 0 1 0 0 8a4 4 0 1 0 0-8ZM0-12v3M0 9v3M-12 0h3M9 0h3'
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
  kind?: 'topic' | 'past' | 'target';
  accent: string;
  deep: string;
  rim: string;
  tint: string;
}> = ({ items, selectedIdx, onSelect, kind = 'topic', accent, deep, rim, tint }) => {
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
  }, [drawConnector, items.length, kind]);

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
                    kind={kind}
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

  // Enrolled module state + authentic "Saving…" feedback matching the live app
  const [enrolledIds, setEnrolledIds] = useState<string[]>([]);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [activeModuleId, setActiveModuleId] = useState<string>('mat-sci');
  const [moduleSubTab, setModuleSubTab] = useState<'mastery' | 'archives'>('mastery');
  const [archiveSubTab, setArchiveSubTab] = useState<'past' | 'target'>('past');
  const [selectedTopicIdx, setSelectedTopicIdx] = useState<number>(0);
  const [selectedPaperIdx, setSelectedPaperIdx] = useState<number>(0);
  const [selectedTargetIdx, setSelectedTargetIdx] = useState<number>(0);
  const [mixedModalOpen, setMixedModalOpen] = useState<boolean>(false);
  const [mixedPreviewSource, setMixedPreviewSource] = useState<'past' | 'target' | 'both'>('both');
  const [mixedPreviewSmart, setMixedPreviewSmart] = useState<boolean>(true);
  const [mixedPreviewCount, setMixedPreviewCount] = useState<number>(20);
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

  // Welcome drop-onto-platform -> wave -> reveal buttons sequence (plays once on initial welcome open)
  const welcomePlayedRef = useRef(false);
  useEffect(() => {
    if (step !== 'welcome') return;
    if (welcomePlayedRef.current) {
      setWelcomePhase('ready');
      return;
    }
    welcomePlayedRef.current = true;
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
    setSelectedTargetIdx(0);
    setModuleSubTab('mastery');
    setArchiveSubTab('past');
    setMixedModalOpen(false);
    setPage('module-detail');
    if (step === 'spot-open-module') {
      playMoraSound('step');
      setStep('spot-topic-mastery');
    } else {
      playMoraSound('tap');
    }
  };

  /** Keeps the inside-module guide steps synced across Topic Mastery, Past Papers & Target Papers */
  const handleSelectModuleTab = useCallback(
    (tab: 'mastery' | 'archives', sub?: 'past' | 'target') => {
      playMoraSound('toggle');
      setModuleSubTab(tab);
      if (tab === 'archives') {
        const nextSub = sub ?? archiveSubTab;
        setArchiveSubTab(nextSub);
        if (step === 'spot-topic-mastery') {
          setStep(nextSub === 'target' ? 'spot-target-papers' : 'spot-past-papers');
        } else if (step === 'spot-past-papers' && nextSub === 'target') {
          setStep('spot-target-papers');
        } else if (step === 'spot-target-papers' && nextSub === 'past') {
          setStep('spot-past-papers');
        }
      } else if (step === 'spot-past-papers' || step === 'spot-target-papers') {
        setStep('spot-topic-mastery');
      }
    },
    [archiveSubTab, step]
  );

  /** Synchronous spotlight descriptor for Steps 1–10 */
  const spotlightConfig = useMemo<Omit<SpotlightOverlayProps, 'onSkip'> | null>(() => {
    if (mixedModalOpen) return null;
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
          totalSteps: 10,
          title: 'Open Modules',
          description: 'Use Modules in the top bar anytime to manage your Semester 1 subjects or switch between courses.',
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
          totalSteps: 10,
          title: 'Add your first modules',
          description: 'Open the Semester 1 catalog to enroll in the subjects you are taking this term.',
          cue: 'Click + Add modules',
          padding: 6,
          radius: 999
        };
      case 'spot-browse-add':
        return {
          ...paceProps,
          selector: '[data-tour="browse-module-area"]',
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
          totalSteps: 10,
          title: 'Return to My Modules',
          description: 'Head back to My Modules to see your enrolled subjects organized in one place.',
          cue: 'Click Back to My Modules',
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
          totalSteps: 10,
          title: multipleEnrolled ? 'Open a module' : `Open ${enrolledModules[0]?.name ?? 'a module'}`,
          description: 'Select an enrolled module to explore its Topic Mastery path, Exam Archives, and Mixed Practice.',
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
          selector: '[data-tour="module-path-panel"]',
          stepNumber: 6,
          totalSteps: 10,
          title: 'Practise unit by unit',
          description: `Topic Mastery breaks ${activeModule.name} into focused stepping stones. Switch to Exam Archives above to view full papers.`,
          cue: 'Click Exam Archives above',
          padding: 6,
          radius: 28,
          wideCard: true
        };
      case 'spot-past-papers':
        return {
          ...paceProps,
          selector: '[data-tour="module-path-panel"]',
          stepNumber: 7,
          totalSteps: 10,
          title: 'Past Papers by batch & year',
          description: 'Exam Archives expands into two dedicated sections. Past Papers organizes official end-semester papers for timed, guided, or offline practice.',
          cue: 'Click Target Papers above',
          padding: 6,
          radius: 28,
          wideCard: true
        };
      case 'spot-target-papers':
        return {
          ...paceProps,
          selector: '[data-tour="module-path-panel"]',
          stepNumber: 8,
          totalSteps: 10,
          title: 'Curated Target Papers',
          description: 'Target Papers delivers exam-weighted sets focused on high-yield syllabus areas. Modules without target sets yet route cleanly back to Past Papers.',
          padding: 6,
          radius: 28,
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
          selector: '[data-tour="mixed-practice-card"]',
          stepNumber: 9,
          totalSteps: 10,
          title: 'Launch Mixed Practice',
          description: 'Combine Past Papers, Target Papers, or Both across selected topics, enable Smart Practice, set a custom question count or timer, and save all papers offline.',
          cue: 'Click Start on Mixed Practice',
          padding: 6,
          radius: 26,
          wideCard: false
        };
      case 'spot-home':
        return {
          ...paceProps,
          selector: '[data-tour="nav-home"]',
          stepNumber: 10,
          totalSteps: 10,
          title: 'Return to Home',
          description: 'Open Home in the top navigation bar to track your daily streak, accuracy, and recent practice sessions.',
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
    <div className="min-h-screen bg-[#FFFFFF] text-[#140404] relative pb-24">
      {/* Lightweight Feedback Toast (floats near top while spotlight card occupies bottom) */}
      {toast ? (
        <div
          role="status"
          className={`${
            isSpotlightActive
              ? 'mora-toast-top top-[16px]'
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
                {/* Non-interactive Drop-Onto-Platform Mascot Stage (clicking never replays the card) */}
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

                {/* Copy & Controls smoothly appear after landing + wave */}
                <div
                  className={`mt-4 flex flex-col items-center transition-all duration-500 ease-out ${
                    welcomePhase === 'ready'
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-3 pointer-events-none'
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
                      className="group w-full sm:w-auto px-7 h-12 rounded-[54px] bg-[#140404] hover:bg-[#231414] active:scale-[0.985] text-white text-[14px] font-semibold inline-flex items-center justify-center gap-2 shadow-[0_10px_24px_rgba(20,4,4,0.16)] transition-all cursor-pointer whitespace-nowrap"
                    >
                      <span>Get started</span>
                      <ArrowRight className="w-4 h-4 text-[#2ac852] transition-transform duration-150 group-hover:translate-x-0.5" />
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
                    className="h-12 px-5 rounded-[54px] bg-white border border-[#E2E4E9] hover:border-[#140404] text-[13.5px] font-semibold text-[#140404] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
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
                    className="group flex-1 sm:flex-initial min-w-[164px] h-12 px-6 rounded-[54px] bg-[#140404] hover:bg-[#231414] active:scale-[0.985] text-white text-[14px] font-semibold inline-flex items-center justify-center gap-2 shadow-[0_10px_24px_rgba(20,4,4,0.16)] transition-all cursor-pointer whitespace-nowrap"
                  >
                    <span>Next</span>
                    <ArrowRight className="w-4 h-4 text-[#2ac852] transition-transform duration-150 group-hover:translate-x-0.5" />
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

            {/* Minimal 3-Slide Indicators */}
            <div className="mt-6 flex items-center justify-center gap-1.5" aria-hidden="true">
              {(['welcome', 'smart-practice', 'mixed-practice'] as const).map((s, idx) => {
                const activeIdx = step === 'welcome' ? 0 : step === 'smart-practice' ? 1 : 2;
                return (
                  <span
                    key={s}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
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

              {/* Standalone Breathing-Riffle Mixed Practice Card (Spotlighted on Step 9) */}
              <button
                type="button"
                data-tour="mixed-practice-card"
                onClick={() => {
                  playMoraSound('tap');
                  if (step === 'spot-mixed-practice') {
                    setMixedModalOpen(true);
                  } else {
                    notify('Mixed Practice opens custom sessions');
                  }
                }}
                style={{ borderColor: `${activeModule.accent}55` }}
                className={`group relative w-full min-h-[126px] text-left rounded-[24px] bg-white border-[1.5px] px-5 py-4 flex items-center gap-4 shadow-[0_4px_18px_rgba(30,45,75,0.04)] hover:shadow-[0_10px_28px_rgba(20,4,4,0.07)] transition-all cursor-pointer ${
                  step === 'spot-mixed-practice' && pointerReady ? 'mora-add-pulse' : ''
                }`}
              >
                <DemoMixedRiffleArt accent={activeModule.accent} softBg={activeModule.softBg} />
                <div className="min-w-0 space-y-2">
                  <h2 className="text-[18px] font-bold tracking-[-0.02em] text-[#140404] leading-tight">
                    Mixed Practice
                  </h2>
                  <span
                    style={{
                      color: activeModule.accent,
                      borderColor: `${activeModule.accent}88`
                    }}
                    className="relative inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border-[1.5px] bg-white text-[12.5px] font-semibold transition-all"
                  >
                    <span>Start</span>
                    <ArrowRight className="w-3.5 h-3.5 stroke-[2.4] transition-transform duration-200 group-hover:translate-x-0.5" />
                    {step === 'spot-mixed-practice' && pointerReady ? (
                      <InlineClickCursor className="-bottom-4 -right-2.5" />
                    ) : null}
                  </span>
                </div>
              </button>
            </div>

            {/* Right Learning Path Column (real Morphing Mode Bar + 3D SVG platforms + bottom dock) */}
            <section
              data-tour="module-path-panel"
              aria-label="Learning Path"
              className="rounded-[24px] p-1 sm:p-2 space-y-3 overflow-visible"
            >
              {/* Real Morphing Mode Toolbar: Topic Mastery | Exam Archives -> Past Papers | Target Papers */}
              <div
                role="group"
                aria-label="Study mode"
                className="relative z-20 w-full flex items-center gap-1.5 p-[5px] rounded-[18px] bg-white border-2"
                style={{
                  borderColor: `${activeModule.accent}66`,
                  boxShadow: `0 4px 0 ${activeModule.accent}44`
                }}
              >
                <button
                  type="button"
                  aria-pressed={moduleSubTab === 'mastery'}
                  data-tour="tab-topic-mastery"
                  onClick={() => handleSelectModuleTab('mastery')}
                  style={{
                    width: moduleSubTab === 'archives' ? '38%' : '50%',
                    ...(moduleSubTab === 'mastery'
                      ? { backgroundColor: activeModule.softBg, color: activeModule.accent }
                      : { backgroundColor: '#FFFFFF', color: '#666666' })
                  }}
                  className="relative h-[44px] px-3 rounded-[11px] text-[13.5px] sm:text-[14.5px] font-semibold whitespace-nowrap flex items-center justify-center transition-all duration-300 cursor-pointer flex-shrink-0"
                >
                  Topic Mastery
                </button>

                <div
                  style={{
                    width: moduleSubTab === 'archives' ? '62%' : '50%',
                    backgroundColor: moduleSubTab === 'archives' ? activeModule.softBg : 'transparent'
                  }}
                  className="relative h-[44px] p-1 rounded-[11px] overflow-visible transition-all duration-300 flex-shrink-0"
                >
                  {/* Collapsed Face: Exam Archives */}
                  <button
                    type="button"
                    data-tour="tab-exam-archives"
                    aria-hidden={moduleSubTab === 'archives'}
                    tabIndex={moduleSubTab === 'archives' ? -1 : 0}
                    onClick={() => handleSelectModuleTab('archives', 'past')}
                    className={`absolute inset-0 w-full h-full flex items-center justify-center rounded-[11px] text-[13.5px] sm:text-[14.5px] font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                      moduleSubTab === 'archives'
                        ? 'opacity-0 scale-90 pointer-events-none'
                        : step === 'spot-topic-mastery' && pointerReady
                          ? 'mora-add-pulse ring-[1.5px] ring-[#1EA846] text-[#140404]'
                          : 'text-[#666666] hover:text-[#140404]'
                    }`}
                  >
                    <span>Exam Archives</span>
                    {step === 'spot-topic-mastery' && pointerReady ? (
                      <InlineClickCursor className="-bottom-4 -right-2.5" />
                    ) : null}
                  </button>

                  {/* Expanded Face: Past Papers | Target Papers */}
                  <div
                    aria-hidden={moduleSubTab !== 'archives'}
                    className={`relative grid grid-cols-2 items-center h-full transition-all duration-300 ${
                      moduleSubTab === 'archives'
                        ? 'opacity-100 scale-100 pointer-events-auto'
                        : 'opacity-0 scale-95 pointer-events-none'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute top-0 bottom-0 left-0 w-1/2 rounded-[8px] bg-white shadow-[0_2px_8px_rgba(20,4,4,0.08)] transition-transform duration-300 ${
                        archiveSubTab === 'target' ? 'translate-x-full' : 'translate-x-0'
                      }`}
                    />
                    {(
                      [
                        { id: 'past', label: 'Past Papers' },
                        { id: 'target', label: 'Target Papers' }
                      ] as const
                    ).map((sub) => {
                      const picked = archiveSubTab === sub.id;
                      const pulseTarget =
                        sub.id === 'target' && step === 'spot-past-papers' && pointerReady;
                      return (
                        <button
                          key={sub.id}
                          type="button"
                          data-tour={`tab-archive-${sub.id}`}
                          tabIndex={moduleSubTab === 'archives' ? 0 : -1}
                          onClick={() => handleSelectModuleTab('archives', sub.id)}
                          style={picked ? { color: activeModule.accent } : undefined}
                          className={`relative z-10 h-full px-2 rounded-[8px] text-[12.5px] sm:text-[13.5px] font-semibold whitespace-nowrap flex items-center justify-center transition-colors cursor-pointer ${
                            pulseTarget
                              ? 'mora-add-pulse ring-[1.5px] ring-[#1EA846] text-[#008A5E]'
                              : picked
                                ? ''
                                : 'text-[#555555] hover:text-[#140404]'
                          }`}
                        >
                          <span>{sub.label}</span>
                          {pulseTarget ? (
                            <InlineClickCursor className="-bottom-4 -right-1.5" />
                          ) : null}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {moduleSubTab === 'mastery' ? (
                <div className="space-y-3">
                  <DemoStudyPathTrack
                    kind="topic"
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
                      Open unit practice
                    </div>
                  </div>
                </div>
              ) : archiveSubTab === 'past' ? (
                <div className="space-y-3">
                  <DemoStudyPathTrack
                    kind="past"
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

                  <div className="rounded-[24px] bg-white border border-[#EAECEF] shadow-[0_8px_28px_rgba(30,45,75,0.09)] px-5 py-4 text-center space-y-2.5">
                    <div>
                      <h3 className="text-[18px] font-bold text-[#191919] leading-snug">
                        {(displayedPapers[selectedPaperIdx] ?? displayedPapers[0])?.label}
                      </h3>
                      <p className="text-[13px] text-[#666666] mt-0.5 tabular-nums">
                        {(displayedPapers[selectedPaperIdx] ?? displayedPapers[0])?.questions} questions &middot; Full past paper
                      </p>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <div
                        className="flex-1 min-h-[44px] rounded-full text-white text-[13px] font-semibold inline-flex items-center justify-center"
                        style={{
                          backgroundColor: activeModule.accent,
                          boxShadow: `inset 0 -3px rgba(25,25,25,0.22)`
                        }}
                      >
                        Start paper
                      </div>
                      <div className="min-h-[44px] px-4 rounded-full bg-white border border-[#D8DCE2] text-[#191919] text-[12.5px] font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap">
                        <Download className="w-3.5 h-3.5" />
                        <span>Save offline</span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <DemoStudyPathTrack
                    kind="target"
                    items={TARGET_ARCHIVE_PAPERS.map((p) => ({
                      id: p.id,
                      title: p.label,
                      detail: `${p.questions} questions · ${p.detail}`
                    }))}
                    selectedIdx={selectedTargetIdx}
                    onSelect={(idx) => {
                      playMoraSound('tap');
                      setSelectedTargetIdx(idx);
                    }}
                    accent={activeModule.accent}
                    deep={activeModule.accent}
                    rim={`${activeModule.accent}66`}
                    tint={activeModule.softBg}
                  />

                  <div className="rounded-[24px] bg-white border border-[#EAECEF] shadow-[0_8px_28px_rgba(30,45,75,0.09)] px-5 py-4 text-center space-y-2.5">
                    <div>
                      <h3 className="text-[18px] font-bold text-[#191919] leading-snug">
                        {(TARGET_ARCHIVE_PAPERS[selectedTargetIdx] ?? TARGET_ARCHIVE_PAPERS[0])?.label}
                      </h3>
                      <p className="text-[13px] text-[#666666] mt-0.5 tabular-nums">
                        {(TARGET_ARCHIVE_PAPERS[selectedTargetIdx] ?? TARGET_ARCHIVE_PAPERS[0])?.questions} questions &middot; Target set
                      </p>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <div
                        className="flex-1 min-h-[44px] rounded-full text-white text-[13px] font-semibold inline-flex items-center justify-center"
                        style={{
                          backgroundColor: activeModule.accent,
                          boxShadow: `inset 0 -3px rgba(25,25,25,0.22)`
                        }}
                      >
                        Start target paper
                      </div>
                      <div className="min-h-[44px] px-4 rounded-full bg-white border border-[#D8DCE2] text-[#191919] text-[12.5px] font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap">
                        <Download className="w-3.5 h-3.5" />
                        <span>Save offline</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </section>
          </div>
        </main>
      ) : null}

      {/* ===============================================================
          STUDIO SPLIT MIXED PRACTICE MODAL PREVIEW (Triggered on Step 9)
      =============================================================== */}
      {mixedModalOpen ? (
        <div className="fixed inset-0 z-[65] bg-[#140404]/42 backdrop-blur-[3px] flex items-center justify-center p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Mixed Practice preview"
            className="mora-modal-arrive w-full max-w-[740px] rounded-[26px] bg-white border border-[rgba(0,0,0,0.1)] shadow-[0_24px_64px_rgba(20,4,4,0.2)] overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-[rgba(0,0,0,0.07)] flex items-center justify-between gap-4">
              <div>
                <div className="text-[10.5px] font-bold uppercase tracking-[0.07em]" style={{ color: activeModule.accent }}>
                  {activeModule.name} &middot; {activeModule.code}
                </div>
                <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[#140404]">
                  Mixed Practice
                </h2>
              </div>
              <span className="px-3 py-1 rounded-full bg-[#EEFAF2] border border-[#15A842]/30 text-[11px] font-semibold text-[#0F7F31]">
                Step 9 of 10 · Live Preview
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 divide-y sm:divide-y-0 sm:divide-x divide-[rgba(0,0,0,0.07)]">
              <div className="sm:col-span-6 p-5 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#140404]">
                    Topics ({displayedTopics.length} / {displayedTopics.length})
                  </span>
                  <span className="text-[11px] font-semibold" style={{ color: activeModule.accent }}>
                    All selected
                  </span>
                </div>
                <div className="space-y-2">
                  {displayedTopics.map((t) => (
                    <div
                      key={t.id}
                      style={{ borderColor: `${activeModule.accent}55` }}
                      className="px-3 py-2 rounded-xl bg-white border-[1.5px] flex items-center justify-between gap-2"
                    >
                      <span className="text-xs font-semibold text-[#140404] truncate">
                        {t.name}
                      </span>
                      <span className="inline-flex items-center gap-1.5 flex-shrink-0">
                        <span className="text-[11px] font-semibold text-[rgba(0,0,0,0.45)] tabular-nums">
                          {t.questions}
                        </span>
                        <span
                          style={{ backgroundColor: activeModule.accent }}
                          className="w-4 h-4 rounded-full text-white flex items-center justify-center"
                        >
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="sm:col-span-6 p-5 bg-[#FCFCFD] space-y-4">
                <div className="space-y-1.5">
                  <span className="text-xs font-bold text-[#140404]">Source</span>
                  <div className="grid grid-cols-3 bg-[#EFEFF2] p-1 rounded-full">
                    {(
                      [
                        { id: 'past', label: 'Past Papers' },
                        { id: 'target', label: 'Target Papers' },
                        { id: 'both', label: 'Both' }
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          playMoraSound('tap');
                          setMixedPreviewSource(opt.id);
                        }}
                        className={`py-1.5 px-1.5 rounded-full text-[11px] font-semibold whitespace-nowrap cursor-pointer transition-all ${
                          mixedPreviewSource === opt.id
                            ? 'bg-white text-[#140404] shadow-[0_1px_2px_rgba(20,4,4,0.08)]'
                            : 'text-[rgba(0,0,0,0.52)]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Spectrum Smart Practice Card preview */}
                <div className="rounded-xl bg-white border border-[rgba(139,92,246,0.28)] px-3.5 py-2.5 flex items-center justify-between gap-2.5">
                  <div className="min-w-0">
                    <div className={`text-xs font-bold ${mixedPreviewSmart ? 'sp-rainbow-text' : 'text-[#140404]'}`}>
                      Smart Practice
                    </div>
                    <div className="text-[10.5px] text-[rgba(0,0,0,0.54)] leading-snug">
                      Weights missed questions so weaker topics resurface.
                    </div>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={mixedPreviewSmart}
                    aria-label="Toggle Smart Practice preview"
                    onClick={() => {
                      playMoraSound('toggle');
                      setMixedPreviewSmart((s) => !s);
                    }}
                    className={`relative w-9 h-5 rounded-full flex-shrink-0 transition-all cursor-pointer ${
                      mixedPreviewSmart ? 'sp-rainbow-bg' : 'bg-[#E4E4E7]'
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${
                        mixedPreviewSmart ? 'translate-x-4' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                <div className="rounded-xl bg-white border border-[rgba(0,0,0,0.08)] p-3.5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#140404]">Questions</span>
                    <div className="inline-flex items-center bg-[#F4F4F6] rounded-full p-0.5 gap-1">
                      <button
                        type="button"
                        onClick={() => setMixedPreviewCount((c) => Math.max(5, c - 5))}
                        aria-label="Decrease count"
                        className="w-6 h-6 rounded-full bg-white flex items-center justify-center cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="min-w-[28px] text-center text-xs font-bold tabular-nums">
                        {mixedPreviewCount}
                      </span>
                      <button
                        type="button"
                        onClick={() => setMixedPreviewCount((c) => Math.min(100, c + 5))}
                        aria-label="Increase count"
                        className="w-6 h-6 rounded-full bg-white flex items-center justify-center cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[rgba(0,0,0,0.55)]">
                    <Clock className="w-3.5 h-3.5" style={{ color: activeModule.accent }} />
                    <span>Optional timer: No timer · 15m · 30m · Custom min</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 bg-white border-t border-[rgba(0,0,0,0.07)] flex flex-wrap items-center justify-between gap-3">
              <span className="px-3.5 py-1.5 rounded-full border border-[rgba(0,0,0,0.12)] text-xs font-semibold text-[#140404] inline-flex items-center gap-1.5">
                <Download className="w-3.5 h-3.5" />
                <span>Save all papers</span>
              </span>

              <button
                type="button"
                onClick={() => {
                  playMoraSound('step');
                  setMixedModalOpen(false);
                  setStep('spot-home');
                }}
                className="px-6 py-2.5 rounded-full bg-[#140404] hover:opacity-90 text-white text-xs font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Got it · Continue</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#2ac852]" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};
