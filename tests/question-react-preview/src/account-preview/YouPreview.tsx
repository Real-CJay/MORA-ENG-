import React, { useEffect, useRef, useState } from 'react';
import { PreviewDialog } from './PreviewDialog';
import { SmartPracticePrismIllustration } from './MoraSettings';
import {
  ChevronRight,
  Zap,
  Award,
  Code2,
  Droplet,
  Compass,
  Sigma,
  Settings,
  Sparkles,
  X,
  ArrowRight,
  Flag,
  RotateCcw
} from 'lucide-react';

// ============================================================================
// 1. TYPESCRIPT INTERFACES
// ============================================================================

export type SubjectId = 'mat-sci' | 'mechanics' | 'fluid' | 'cs' | 'math';
export type YouSubTab = 'overview' | 'progress' | 'leaderboards';
export type ActivityPeriod = 'Week' | 'Month' | 'Year' | 'All time';
export type ActivityFixture = 'ready' | 'empty' | 'error' | 'manual';
export type LeaderboardScope = 'batch' | 'semester';
export type LeaderboardSemester = 'Sem 1' | 'Sem 2' | 'Sem 3' | 'Sem 4';
export type LeaderboardMetric = 'overall' | 'paper' | 'active';
export type MasteryTier = 'Mastered' | 'Familiar' | 'Needs Repair' | 'Unseen';

export interface PastPaperSummary {
  id: string;
  year: string;
  batch: string;
  title: string;
  questions: number;
  duration: string;
  lastScore: number | null;
}

export interface SubjectInfo {
  id: SubjectId;
  code: string;
  name: string;
  semester: string;
  hex: string;
  softHex: string;
  accuracy: number;
  papers: PastPaperSummary[];
}

export interface ActivityBarPoint {
  label: string;
  count: number;
  acc: number;
}

export interface ActivityPeriodStats {
  rangeLabel: string;
  activeDays: number;
  questionsSolved: number;
  deltaText: string;
  accuracy: string;
  accuracySub: string;
  studyTime: string;
  bars: ActivityBarPoint[];
}

export interface UnitBreakdownItem {
  title: string;
  tier: MasteryTier;
  acc: number;
  attempted: number;
  total: number;
}

export interface ModuleMasteryMeta {
  lastPractised: string;
  coverageAvailable: boolean;
  attemptedDistinct: number | null;
  knownAvailable: number | null;
  papersDone: number;
  tiers: {
    mastered: number;
    familiar: number;
    repair: number;
    unseen: number;
  } | null;
  unitBreakdown: UnitBreakdownItem[];
}

export interface SmartPracticeItem {
  rank: number;
  subjectId: SubjectId;
  moduleCode: string;
  moduleName: string;
  topic: string;
  accuracy: number;
  attempts: number;
  recentMisses: number;
  priority: 'High Priority' | 'Medium' | 'Watchlist';
  priorityTone: 'danger' | 'warn' | 'muted';
  insight: string;
}

export interface StudyInsightCard {
  id: string;
  eyebrow: string;
  headline: string;
  detail: string;
  accent: string;
  bg: string;
}

export interface FlaggedQuestionItem {
  key: string;
  subjectId: SubjectId;
  questionId: string;
  year?: string;
  text: string;
}

export interface LeaderboardEntry {
  rank: number;
  initials: string;
  name: string;
  batch: string;
  qs: number;
  overall: number;
  paper: number;
  isUser?: boolean;
}

export interface PastPaperHistoryItem {
  score: number;
  title: string;
  sub: string;
  subjectId: SubjectId;
}

export interface YouTabProps {
  /** Optional callback to launch a practice or past-paper session in your host app */
  onLaunchSession?: (payload: {
    subject: SubjectInfo;
    title: string;
    mode: 'topic' | 'paper';
  }) => void;
  /** Optional initial display name */
  initialProfileName?: string;
  batch?: string;
  initialActivity?: ActivityFixture;
  /** Optional initial daily goal */
  initialDailyGoal?: number;
}

// ============================================================================
// 2. SAMPLE DATA (Replace with your API / state hooks when integrating)
// ============================================================================

const SUBJECTS: SubjectInfo[] = [
  {
    id: 'mat-sci',
    code: 'MT1022',
    name: 'Material Science',
    semester: 'Semester 1',
    hex: '#15B441',
    softHex: '#EAFAEE',
    accuracy: 64,
    papers: [
      { id: 'msp-25', year: '2025', batch: 'Batch 24', title: '2025 Final Examination', questions: 40, duration: '60m', lastScore: 72 },
      { id: 'msp-24', year: '2024', batch: 'Batch 23', title: '2024 Final Examination', questions: 40, duration: '60m', lastScore: 58 },
      { id: 'msp-23', year: '2023', batch: 'Batch 22', title: '2023 Final Examination', questions: 40, duration: '60m', lastScore: null }
    ]
  },
  {
    id: 'mechanics',
    code: 'ME1033',
    name: 'Mechanics',
    semester: 'Semester 1',
    hex: '#D7A613',
    softHex: '#FFFCF4',
    accuracy: 71,
    papers: [
      { id: 'mep-19', year: '2019', batch: 'Batch 18', title: '2019 Batch 18 Complete Paper', questions: 20, duration: '60m', lastScore: 74 },
      { id: 'mep-23', year: '2023', batch: 'Batch 22', title: '2023 Batch 22 Final Paper', questions: 20, duration: '60m', lastScore: 42 }
    ]
  },
  {
    id: 'fluid',
    code: 'CE1023',
    name: 'Fluid Mechanics',
    semester: 'Semester 1',
    hex: '#2563EB',
    softHex: '#DAE2FF',
    accuracy: 59,
    papers: [
      { id: 'fmp-25', year: '2025', batch: 'Batch 24', title: '2025 Batch 24 Complete Paper', questions: 25, duration: '45m', lastScore: 55 },
      { id: 'fmp-22', year: '2022', batch: 'Batch 21', title: '2022 Batch 21 Complete Paper', questions: 25, duration: '45m', lastScore: 76 }
    ]
  },
  {
    id: 'cs',
    code: 'CS1033',
    name: 'Computer Science',
    semester: 'Semester 1',
    hex: '#9D62FF',
    softHex: '#F5F0FF',
    accuracy: 79,
    papers: [
      { id: 'csp-25', year: '2025', batch: 'Batch 24', title: '2025 Batch 24 Final Exam', questions: 80, duration: '120m', lastScore: 65 },
      { id: 'csp-24', year: '2024', batch: 'Batch 23', title: '2024 Batch 23 Final Exam', questions: 60, duration: '90m', lastScore: 82 }
    ]
  },
  {
    id: 'math',
    code: 'MA1014',
    name: 'Mathematics',
    semester: 'Semester 1',
    hex: '#E55F45',
    softHex: '#FFF1EE',
    accuracy: 68,
    papers: [
      { id: 'map-23', year: '2023', batch: 'Batch 22', title: '2023 Batch 22 Full Paper', questions: 74, duration: '120m', lastScore: 68 },
      { id: 'map-25', year: '2025', batch: 'Batch 24', title: '2025 Batch 24 Full Paper', questions: 38, duration: '90m', lastScore: 58 }
    ]
  }
];

const INITIAL_FLAGGED_QUESTIONS: FlaggedQuestionItem[] = [
  { key: 'sample-1', subjectId: 'cs', questionId: 'Q1', year: 'Demo paper', text: 'Trace a counter that starts at zero and increments twice.' },
  { key: 'sample-2', subjectId: 'math', questionId: 'Q2', year: 'Demo paper', text: 'Locate the point represented by 2 + i on the complex plane.' },
  { key: 'sample-3', subjectId: 'fluid', questionId: 'Q3', year: 'Demo paper', text: 'Compare the pressure at two depths in a stationary tank.' },
  { key: 'sample-4', subjectId: 'cs', questionId: 'Q4', year: 'Demo practice', text: 'Predict the final value in a three-element accumulation.' },
  { key: 'sample-5', subjectId: 'mat-sci', questionId: 'Q5', year: 'Demo practice', text: 'Identify the direction of a tensile force in a diagram.' }
];

const ACTIVITY_PERIOD_DATA: Record<ActivityPeriod, ActivityPeriodStats> = {
  Week: {
    rangeLabel: 'Nov 30 – Dec 6, 2026',
    activeDays: 4,
    questionsSolved: 48,
    deltaText: '↑ +14 vs last week',
    accuracy: '68.0%',
    accuracySub: 'Topics 72% · Past papers 61%',
    studyTime: '4h 12m',
    bars: [
      { label: 'Mon', count: 14, acc: 71 },
      { label: 'Tue', count: 18, acc: 78 },
      { label: 'Wed', count: 10, acc: 60 },
      { label: 'Thu', count: 6, acc: 67 },
      { label: 'Fri', count: 0, acc: 0 },
      { label: 'Sat', count: 0, acc: 0 },
      { label: 'Sun', count: 0, acc: 0 }
    ]
  },
  Month: {
    rangeLabel: 'November 2026',
    activeDays: 16,
    questionsSolved: 156,
    deltaText: '↑ +42 vs October',
    accuracy: '64.5%',
    accuracySub: 'Topics 69% · Past papers 58%',
    studyTime: '14h 40m',
    bars: [
      { label: 'Wk 1', count: 28, acc: 57 },
      { label: 'Wk 2', count: 44, acc: 64 },
      { label: 'Wk 3', count: 36, acc: 66 },
      { label: 'Wk 4', count: 48, acc: 68 }
    ]
  },
  Year: {
    rangeLabel: 'Academic Year 2026',
    activeDays: 42,
    questionsSolved: 412,
    deltaText: 'Semester 1 active',
    accuracy: '66.2%',
    accuracySub: '6 full past papers completed',
    studyTime: '38h 15m',
    bars: [
      { label: 'Jul', count: 32, acc: 54 },
      { label: 'Aug', count: 58, acc: 59 },
      { label: 'Sep', count: 74, acc: 63 },
      { label: 'Oct', count: 92, acc: 67 },
      { label: 'Nov', count: 108, acc: 69 },
      { label: 'Dec', count: 48, acc: 68 }
    ]
  },
  'All time': {
    rangeLabel: 'May 2026 – Present',
    activeDays: 42,
    questionsSolved: 412,
    deltaText: 'Top 15% in Batch 24',
    accuracy: '66.2%',
    accuracySub: 'Across 5 Semester 1 modules',
    studyTime: '38h 15m',
    bars: [
      { label: 'MT1022', count: 86, acc: 64 },
      { label: 'ME1033', count: 42, acc: 71 },
      { label: 'CE1023', count: 78, acc: 59 },
      { label: 'CS1033', count: 112, acc: 79 },
      { label: 'MA1014', count: 94, acc: 68 }
    ]
  }
};

const MODULE_MASTERY_META: Record<SubjectId, ModuleMasteryMeta> = {
  cs: {
    lastPractised: '2h ago',
    coverageAvailable: true,
    attemptedDistinct: 75,
    knownAvailable: 80,
    papersDone: 2,
    tiers: { mastered: 54, familiar: 14, repair: 7, unseen: 5 },
    unitBreakdown: [
      { title: 'Flowcharts & Recursion', tier: 'Mastered', acc: 88, attempted: 16, total: 16 },
      { title: 'Python Types, Loops & Lists', tier: 'Mastered', acc: 84, attempted: 19, total: 20 },
      { title: 'Number Systems & IEEE 754', tier: 'Familiar', acc: 68, attempted: 13, total: 14 },
      { title: 'Computer Architecture', tier: 'Mastered', acc: 82, attempted: 14, total: 15 },
      { title: 'Data Structures & Sorting', tier: 'Needs Repair', acc: 52, attempted: 13, total: 15 }
    ]
  },
  math: {
    lastPractised: 'Yesterday',
    coverageAvailable: true,
    attemptedDistinct: 51,
    knownAvailable: 151,
    papersDone: 2,
    tiers: { mastered: 28, familiar: 15, repair: 8, unseen: 100 },
    unitBreakdown: [
      { title: 'Real Analysis & Limits', tier: 'Needs Repair', acc: 46, attempted: 16, total: 32 },
      { title: 'Ordinary Differential Equations', tier: 'Familiar', acc: 67, attempted: 10, total: 24 },
      { title: 'Riemann, Beta & Gamma', tier: 'Familiar', acc: 70, attempted: 9, total: 30 },
      { title: 'Vector Calculus & Linear Algebra', tier: 'Mastered', acc: 84, attempted: 10, total: 35 },
      { title: 'Complex Variables', tier: 'Familiar', acc: 62, attempted: 6, total: 30 }
    ]
  },
  'mat-sci': {
    lastPractised: '2 days ago',
    coverageAvailable: true,
    attemptedDistinct: 29,
    knownAvailable: 461,
    papersDone: 2,
    tiers: { mastered: 14, familiar: 9, repair: 6, unseen: 432 },
    unitBreakdown: [
      { title: 'Atomic Bonding', tier: 'Needs Repair', acc: 38, attempted: 11, total: 64 },
      { title: 'Crystal Structure', tier: 'Familiar', acc: 68, attempted: 9, total: 157 },
      { title: 'Mechanical Properties', tier: 'Mastered', acc: 82, attempted: 6, total: 124 },
      { title: 'Degradation & Corrosion', tier: 'Unseen', acc: 0, attempted: 0, total: 50 },
      { title: 'Nanotechnology & Functional', tier: 'Familiar', acc: 72, attempted: 3, total: 66 }
    ]
  },
  fluid: {
    lastPractised: '4 days ago',
    coverageAvailable: true,
    attemptedDistinct: 25,
    knownAvailable: 110,
    papersDone: 2,
    tiers: { mastered: 11, familiar: 7, repair: 7, unseen: 85 },
    unitBreakdown: [
      { title: 'Viscosity & Manometry', tier: 'Mastered', acc: 86, attempted: 9, total: 22 },
      { title: 'Hydrostatic Thrust & Gates', tier: 'Familiar', acc: 64, attempted: 7, total: 24 },
      { title: 'Buoyancy & Accelerated Tanks', tier: 'Needs Repair', acc: 48, attempted: 5, total: 20 },
      { title: 'Bernoulli, Siphons & Jets', tier: 'Needs Repair', acc: 45, attempted: 4, total: 24 },
      { title: 'Centrifugal Pump Systems', tier: 'Unseen', acc: 0, attempted: 0, total: 20 }
    ]
  },
  mechanics: {
    lastPractised: '5 days ago',
    coverageAvailable: false,
    attemptedDistinct: null,
    knownAvailable: null,
    papersDone: 1,
    tiers: null,
    unitBreakdown: [
      { title: 'Centroids & Second Moments', tier: 'Mastered', acc: 85, attempted: 10, total: 20 },
      { title: 'Principal Axes & Product of Inertia', tier: 'Familiar', acc: 65, attempted: 4, total: 14 },
      { title: 'Shear Force & Bending Moments', tier: 'Unseen', acc: 0, attempted: 0, total: 18 },
      { title: 'Truss Determinacy & Zero-Force', tier: 'Unseen', acc: 0, attempted: 0, total: 12 },
      { title: 'Mixed Past Paper Practice', tier: 'Unseen', acc: 0, attempted: 0, total: 14 }
    ]
  }
};

const SMART_PRACTICE_RANKING: SmartPracticeItem[] = [
  {
    rank: 1,
    subjectId: 'mat-sci',
    moduleCode: 'MT1022',
    moduleName: 'Material Science',
    topic: 'Atomic Bonding & Coordination',
    accuracy: 38,
    attempts: 19,
    recentMisses: 7,
    priority: 'High Priority',
    priorityTone: 'danger',
    insight: 'Repeatedly missed in untimed & timed sets — highest immediate score gain (+4.2% overall).'
  },
  {
    rank: 2,
    subjectId: 'fluid',
    moduleCode: 'CE1023',
    moduleName: 'Fluid Mechanics',
    topic: 'Bernoulli, Siphons & Cavitation',
    accuracy: 45,
    attempts: 14,
    recentMisses: 5,
    priority: 'High Priority',
    priorityTone: 'danger',
    insight: 'Accuracy drops 14% under timed past-paper conditions when head-loss terms are combined.'
  },
  {
    rank: 3,
    subjectId: 'math',
    moduleCode: 'MA1014',
    moduleName: 'Mathematics',
    topic: 'Real Analysis & Uniform Convergence',
    accuracy: 46,
    attempts: 16,
    recentMisses: 6,
    priority: 'Medium',
    priorityTone: 'warn',
    insight: 'Strong on limits (80%), but sup-norm & counterexample proofs bring unit accuracy down.'
  },
  {
    rank: 4,
    subjectId: 'cs',
    moduleCode: 'CS1033',
    moduleName: 'Computer Science',
    topic: 'Circular Buffers & Recursion Traces',
    accuracy: 52,
    attempts: 13,
    recentMisses: 4,
    priority: 'Watchlist',
    priorityTone: 'muted',
    insight: 'Off-by-one modulo wrap errors account for 3 of your last 4 misses.'
  }
];

const SMART_STUDY_INSIGHTS: StudyInsightCard[] = [
  {
    id: 'priority',
    eyebrow: 'Review next',
    headline: 'Atomic Bonding needs another pass',
    detail: 'Smart Practice gives this topic priority after 7 recent misses.',
    accent: '#15B441',
    bg: '#EAFAEE'
  },
  {
    id: 'pacing',
    eyebrow: 'Exam Pacing Gap',
    headline: '11% timed vs. untimed drop',
    detail: 'Sample results show 72% in topic practice and 61% in timed papers.',
    accent: '#D7A613',
    bg: '#FFFCF4'
  },
  {
    id: 'retention',
    eyebrow: 'Retention Check',
    headline: '1 mastered topic cooling off',
    detail: 'Centroids & Second Moments was last practised 9 days ago in the sample history.',
    accent: '#9D62FF',
    bg: '#F5F0FF'
  }
];

const PAST_PAPER_ARCHIVE: PastPaperHistoryItem[] = [
  {
    score: 65,
    title: 'CS1033 · 2025 Batch 24 Final Exam',
    sub: '52/80 correct · 112m · 24 Oct 2026',
    subjectId: 'cs'
  },
  {
    score: 68,
    title: 'MA1014 · 2023 Batch 22 Full Paper',
    sub: '50/74 correct · 118m · 14 Oct 2026',
    subjectId: 'math'
  },
  {
    score: 55,
    title: 'CE1023 · 2025 Batch 24 Fluid Mechanics',
    sub: '14/25 correct · 44m · 02 Oct 2026',
    subjectId: 'fluid'
  },
  {
    score: 76,
    title: 'CE1023 · 2022 Batch 21 Fluid Mechanics',
    sub: '19/25 correct · 41m · 21 Sep 2026',
    subjectId: 'fluid'
  },
  {
    score: 74,
    title: 'ME1033 · 2019 Batch 18 Mechanics',
    sub: '15/20 correct · 54m · 12 Sep 2026',
    subjectId: 'mechanics'
  }
];

const BATCH_24_LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, initials: 'HG', name: 'Heshan Gunarathna', batch: 'B24', qs: 210, overall: 96.2, paper: 94.0 },
  { rank: 2, initials: 'KS', name: 'Kalana Sasmitha', batch: 'B24', qs: 185, overall: 95.0, paper: 91.5 },
  { rank: 3, initials: 'KZ', name: 'Kine', batch: 'B24', qs: 137, overall: 94.6, paper: 90.2 },
  { rank: 4, initials: 'MI', name: 'Minaga', batch: 'B24', qs: 140, overall: 92.5, paper: 88.4 },
  { rank: 5, initials: 'PF', name: 'Pulindu Fernando', batch: 'B24', qs: 387, overall: 82.9, paper: 84.0 },
  { rank: 12, initials: 'CJ', name: 'C Jay', batch: 'B24', qs: 156, overall: 68.0, paper: 65.5, isUser: true }
];

const SEMESTER_LEADERBOARDS: Record<LeaderboardSemester, LeaderboardEntry[]> = {
  'Sem 1': [
    { rank: 1, initials: 'DM', name: 'Dinithi Madushika', batch: 'B22', qs: 420, overall: 97.4, paper: 96.8 },
    { rank: 2, initials: 'HG', name: 'Heshan Gunarathna', batch: 'B24', qs: 210, overall: 96.2, paper: 94.0 },
    { rank: 3, initials: 'RP', name: 'Ravindu Perera', batch: 'B23', qs: 315, overall: 95.5, paper: 93.2 },
    { rank: 4, initials: 'KS', name: 'Kalana Sasmitha', batch: 'B24', qs: 185, overall: 95.0, paper: 91.5 },
    { rank: 5, initials: 'AS', name: 'Amaya Senanayake', batch: 'B21', qs: 490, overall: 93.8, paper: 92.0 },
    { rank: 28, initials: 'CJ', name: 'C Jay', batch: 'B24', qs: 156, overall: 68.0, paper: 65.5, isUser: true }
  ],
  'Sem 2': [
    { rank: 1, initials: 'RP', name: 'Ravindu Perera', batch: 'B23', qs: 390, overall: 96.1, paper: 95.0 },
    { rank: 2, initials: 'NK', name: 'Nethmi Kavindya', batch: 'B22', qs: 342, overall: 94.8, paper: 93.4 },
    { rank: 3, initials: 'TS', name: 'Tharindu Silva', batch: 'B23', qs: 280, overall: 92.3, paper: 90.1 },
    { rank: 4, initials: 'PF', name: 'Pulindu Fernando', batch: 'B24', qs: 95, overall: 86.4, paper: 84.0 },
    { rank: 5, initials: 'SD', name: 'Sachini De Silva', batch: 'B21', qs: 410, overall: 85.9, paper: 87.2 }
  ],
  'Sem 3': [
    { rank: 1, initials: 'DM', name: 'Dinithi Madushika', batch: 'B22', qs: 510, overall: 95.8, paper: 94.5 },
    { rank: 2, initials: 'KV', name: 'Kavishka Vithanage', batch: 'B21', qs: 448, overall: 94.2, paper: 92.8 },
    { rank: 3, initials: 'RP', name: 'Ravindu Perera', batch: 'B23', qs: 265, overall: 91.6, paper: 89.4 },
    { rank: 4, initials: 'HG', name: 'Heshan Gunarathna', batch: 'B24', qs: 64, overall: 88.0, paper: 85.0 },
    { rank: 5, initials: 'IS', name: 'Isuru Samarakoon', batch: 'B22', qs: 320, overall: 87.1, paper: 86.2 }
  ],
  'Sem 4': [
    { rank: 1, initials: 'KV', name: 'Kavishka Vithanage', batch: 'B21', qs: 480, overall: 95.1, paper: 94.0 },
    { rank: 2, initials: 'AS', name: 'Amaya Senanayake', batch: 'B21', qs: 430, overall: 93.4, paper: 91.8 },
    { rank: 3, initials: 'NK', name: 'Nethmi Kavindya', batch: 'B22', qs: 295, overall: 90.8, paper: 89.0 },
    { rank: 4, initials: 'DM', name: 'Dinithi Madushika', batch: 'B22', qs: 260, overall: 89.5, paper: 88.1 }
  ]
};

// ============================================================================
// 3. HELPER VISUAL COMPONENTS
// ============================================================================

const SubjectIcon: React.FC<{
  id: SubjectId;
  className?: string;
  style?: React.CSSProperties;
}> = ({ id, className = 'w-5 h-5', style }) => {
  switch (id) {
    case 'mat-sci':
      return <Compass className={className} style={style} />;
    case 'mechanics':
      return <Settings className={className} style={style} />;
    case 'fluid':
      return <Droplet className={className} style={style} />;
    case 'cs':
      return <Code2 className={className} style={style} />;
    case 'math':
    default:
      return <Sigma className={className} style={style} />;
  }
};

function CoverageMeter({ name, value, total, color }: {
  name: string;
  value: number;
  total: number;
  color: string;
}) {
  return (
    <progress
      className="you-coverage-meter"
      aria-label={`${name} question coverage`}
      aria-valuetext={`${value} of ${total} questions covered`}
      value={value}
      max={total}
      style={{ color }}
    />
  );
}

const EditorialTrophySVG: React.FC<{
  tier?: 'gold' | 'silver' | 'bronze';
  size?: 'md' | 'lg';
}> = ({ tier = 'gold', size = 'md' }) => {
  const palette = {
    gold: { stroke: '#B78900', fill: '#FEF3C7', accent: '#D7A613' },
    silver: { stroke: '#64748B', fill: '#F1F5F9', accent: '#94A3B8' },
    bronze: { stroke: '#9A3412', fill: '#FFEDD5', accent: '#C2410C' }
  }[tier];

  const dims = size === 'lg' ? 'w-11 h-11' : 'w-9 h-9';
  return (
    <svg viewBox="0 0 44 44" className={`${dims} flex-shrink-0`} fill="none">
      <path
        d="M12 11H7.5C7.5 16.5 9.8 20 14 20.5"
        stroke={palette.stroke}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M32 11H36.5C36.5 16.5 34.2 20 30 20.5"
        stroke={palette.stroke}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 8.5H32V17.5C32 23 27.5 27.5 22 27.5C16.5 27.5 12 23 12 17.5V8.5Z"
        fill={palette.fill}
        stroke={palette.stroke}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M22 13L24.5 17.5L22 22L19.5 17.5L22 13Z"
        fill={palette.accent}
        fillOpacity="0.28"
        stroke={palette.stroke}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M22 27.5V33.5" stroke={palette.stroke} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M16.5 33.5H27.5" stroke={palette.stroke} strokeWidth="1.8" strokeLinecap="round" />
      <rect
        x="13.5"
        y="33.5"
        width="17"
        height="3.5"
        rx="1.75"
        fill={palette.fill}
        stroke={palette.stroke}
        strokeWidth="1.5"
      />
    </svg>
  );
};

// ============================================================================
// 4. MAIN "YOU" TAB COMPONENT (Named Export for Integration)
// ============================================================================

export const YouTab: React.FC<YouTabProps> = ({
  onLaunchSession,
  initialProfileName = 'Demo Student',
  batch = 'Batch 24',
  initialActivity = 'ready',
  initialDailyGoal = 25
}) => {
  const [youSubTab, setYouSubTab] = useState<YouSubTab>('overview');
  const [timePeriod, setTimePeriod] = useState<ActivityPeriod>('Week');
  const [activity, setActivity] = useState(initialActivity);
  const [hoveredBarIdx, setHoveredBarIdx] = useState<number | null>(null);
  const [focusedBarIdx, setFocusedBarIdx] = useState<number | null>(null);
  const [selectedBarIdx, setSelectedBarIdx] = useState<number | null>(null);
  const activeBarIdx = hoveredBarIdx ?? focusedBarIdx ?? selectedBarIdx;

  const [flaggedItems, setFlaggedItems] = useState<FlaggedQuestionItem[]>(INITIAL_FLAGGED_QUESTIONS);
  const [showFlaggedDrawer, setShowFlaggedDrawer] = useState<boolean>(false);
  const [flaggedFilterModule, setFlaggedFilterModule] = useState<'all' | SubjectId>('all');

  const [youDetailModuleId, setYouDetailModuleId] = useState<SubjectId | null>(null);

  const [lbScope, setLbScope] = useState<LeaderboardScope>('batch');
  const [lbSemester, setLbSemester] = useState<LeaderboardSemester>('Sem 1');
  const [lbMetric, setLbMetric] = useState<LeaderboardMetric>('overall');

  const [profileName, setProfileName] = useState<string>(initialProfileName);
  const [dailyGoal, setDailyGoal] = useState<number>(initialDailyGoal);
  const [showGoalModal, setShowGoalModal] = useState<boolean>(false);

  // Local non-blocking toast feedback when previewed standalone without onLaunchSession
  const [launchToast, setLaunchToast] = useState<string | null>(null);
  const toastTimeout = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(toastTimeout.current), []);

  const showPreviewAction = (message: string) => {
    setLaunchToast(message);
    window.clearTimeout(toastTimeout.current);
    toastTimeout.current = window.setTimeout(() => setLaunchToast(null), 2600);
  };

  const triggerLaunch = (subject: SubjectInfo, title: string, mode: 'topic' | 'paper') => {
    if (onLaunchSession) {
      onLaunchSession({ subject, title, mode });
      return;
    }
    showPreviewAction(`Preview action: ${title} (${subject.name})`);
  };

  const removeFlag = (key: string) => {
    setFlaggedItems((prev) => prev.filter((item) => item.key !== key));
  };

  const getSubject = (id: SubjectId): SubjectInfo =>
    SUBJECTS.find((s) => s.id === id) || SUBJECTS[0];

  const periodStats = ACTIVITY_PERIOD_DATA[timePeriod];
  const maxBarCount = Math.max(1, ...periodStats.bars.map((b) => b.count));

  const tierPillStyle = (tier: MasteryTier): string => {
    if (tier === 'Mastered') return 'bg-[#EAFAEE] text-[#009B2B] border-[#D4F5DD]';
    if (tier === 'Familiar') return 'bg-[#FFFCF4] text-[#926D00] border-[#F9D25C]';
    if (tier === 'Needs Repair') return 'bg-[#FFF1EE] text-[#C43939] border-[#E55F45]/30';
    return 'bg-[#F8F8F8] text-[rgba(0,0,0,0.5)] border-[rgba(0,0,0,0.08)]';
  };

  return (
    <div
      className="min-h-screen bg-[#FFFFFF] text-[#140404] antialiased selection:bg-[#EAFAEE] selection:text-[#009B2B]"
    >

      {/* Standalone preview toast */}
      {launchToast ? (
        <div role="status" className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-[54px] bg-[#140404] text-white text-xs font-medium shadow-lg">
          {launchToast}
        </div>
      ) : null}

      <main className="max-w-[980px] mx-auto px-6 pt-9 pb-28">
        {/* Compact Student Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div
                className="w-14 h-14 rounded-full p-[2.5px]"
                style={{
                  background: 'linear-gradient(135deg, #2ac852 0%, #9D62FF 55%, #F9D25C 100%)'
                }}
              >
                <div className="w-full h-full rounded-full bg-[#140404] text-white text-base font-medium flex items-center justify-center">
                  {profileName.slice(0, 2).toUpperCase()}
                </div>
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-[#2ac852] border-2 border-white flex items-center justify-center">
                <Zap className="w-2.5 h-2.5 text-white fill-white" />
              </span>
            </div>

            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-[26px] sm:text-[30px] font-medium tracking-[-0.6px] leading-tight text-[#140404]">
                  {profileName}
                </h1>
                <span className="px-2.5 py-0.5 rounded-[54px] bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] text-[11px] font-medium text-[rgba(0,0,0,0.65)]">
                  {batch}
                </span>
              </div>
              <p className="text-xs sm:text-[13px] font-normal text-[rgba(0,0,0,0.5)] mt-0.5">
                Faculty of Engineering, University of Moratuwa &middot; Semester 1
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 self-start sm:self-center">
            <div className="px-3.5 py-1.5 rounded-[54px] bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] inline-flex items-center gap-1.5 text-xs font-medium text-[#140404] tabular-nums">
              <Award className="w-3.5 h-3.5 text-[#9D62FF]" />
              <span>Top 15% &middot; {batch}</span>
            </div>
            <button
              onClick={() => setShowGoalModal(true)}
              className="w-8 h-8 rounded-full bg-white border border-[rgba(0,0,0,0.1)] hover:border-[#140404] flex items-center justify-center text-[rgba(0,0,0,0.55)] hover:text-[#140404] transition-colors cursor-pointer"
              title="Daily goal & preferences"
            >
              <Settings className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Left-Aligned Underlined Sub-Tabs */}
        <div className="border-b border-[rgba(0,0,0,0.08)] mb-8">
          <div className="flex items-center gap-7 sm:gap-9 overflow-x-auto no-scrollbar">
            {(
              [
                { id: 'overview', label: 'Overview' },
                { id: 'progress', label: 'Modules & Papers' },
                { id: 'leaderboards', label: 'Leaderboards' }
              ] as { id: YouSubTab; label: string }[]
            ).map((t) => {
              const isActive = youSubTab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => {
                    setYouSubTab(t.id);
                    setHoveredBarIdx(null);
                    setFocusedBarIdx(null);
                  }}
                  aria-pressed={isActive}
                  className={`relative pb-3.5 text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#140404]'
                      : 'text-[rgba(0,0,0,0.48)] hover:text-[#140404]'
                  }`}
                >
                  <span>{t.label}</span>
                  {isActive ? (
                    <span className="absolute bottom-0 inset-x-0 h-[2.5px] rounded-full bg-[#140404]" />
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>

        {/* ===============================================================
            TAB 1: OVERVIEW (Flagged Questions -> Smart Practice -> Activity)
        =============================================================== */}
        {youSubTab === 'overview' ? (
          <div className="you-overview space-y-6 sm:space-y-8">
            {/* ZONE 1: FLAGGED QUESTIONS */}
            {flaggedItems.length > 0 ? (
              <section className="you-overview-card" aria-labelledby="you-flagged-heading">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#926D00] mb-1">
                      <Flag className="w-3.5 h-3.5 text-[#D7A613]" />
                      <span>Review Next &middot; Flagged Queue</span>
                    </div>
                    <h2 id="you-flagged-heading" className="text-xl font-semibold tracking-[-0.3px] text-[#140404]">
                      Flagged questions ({flaggedItems.length})
                    </h2>
                    <p className="text-xs text-[rgba(0,0,0,0.5)] mt-0.5">
                      Questions you bookmarked during practice, ready to clear before your next paper
                    </p>
                  </div>

                  <div className="flex items-center gap-2 self-start sm:self-center">
                    <button
                      onClick={() => {
                        setFlaggedFilterModule('all');
                        setShowFlaggedDrawer(true);
                      }}
                      className="px-4 py-2 rounded-[54px] bg-white border border-[rgba(0,0,0,0.12)] hover:border-[#140404] text-xs font-medium text-[#140404] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Detailed view
                    </button>
                    <button
                      onClick={() => showPreviewAction(`Preview action: practice ${flaggedItems.length} flagged questions`)}
                      className="px-5 py-2 rounded-[54px] bg-[#140404] hover:opacity-90 text-white text-xs font-medium inline-flex items-center gap-1.5 transition-opacity cursor-pointer whitespace-nowrap"
                    >
                      <span>Practice all ({flaggedItems.length})</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {flaggedItems.slice(0, 3).map((item) => {
                    const subjObj = getSubject(item.subjectId);
                    return (
                      <div
                        key={item.key}
                        data-flag-preview
                        className="bg-white rounded-2xl border border-[rgba(0,0,0,0.08)] p-5 flex flex-col justify-between gap-4 hover:border-[rgba(0,0,0,0.22)] transition-colors"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-2.5">
                            <span
                              className="text-[10px] font-medium px-2.5 py-0.5 rounded-[54px]"
                              style={{ backgroundColor: subjObj.softHex, color: subjObj.hex }}
                            >
                              {subjObj.name}
                            </span>
                            <span className="text-[11px] font-mono text-[rgba(0,0,0,0.42)]">
                              {item.questionId}
                            </span>
                          </div>
                          <p className="text-[13.5px] font-normal text-[#140404] line-clamp-3 leading-relaxed">
                            {item.text.replace(/\n/g, ' ')}
                          </p>
                        </div>
                        <div className="flex items-center justify-between pt-3 border-t border-[rgba(0,0,0,0.06)]">
                          <button
                            onClick={() => removeFlag(item.key)}
                            className="text-xs text-[rgba(0,0,0,0.45)] hover:text-[#C43939] transition-colors cursor-pointer"
                          >
                            Clear flag
                          </button>
                          <button
                            onClick={() =>
                              triggerLaunch(subjObj, `Flagged · ${item.questionId}`, 'topic')
                            }
                            className="text-xs font-medium text-[#140404] hover:underline inline-flex items-center gap-1 cursor-pointer"
                          >
                            <span>Solve</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            ) : (
              <div className="rounded-2xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.07)] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-white border border-[rgba(0,0,0,0.07)] flex items-center justify-center flex-shrink-0 text-[#D7A613]">
                    <RotateCcw className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[rgba(0,0,0,0.45)]">
                      Review next &middot; Latest Attempt
                    </div>
                    <p className="text-sm font-normal text-[#140404] mt-0.5">
                      No flagged questions left. Revisit your 2025 Batch 24 Fluid Mechanics paper (55%).
                    </p>
                  </div>
                </div>
                <button
                  onClick={() =>
                    triggerLaunch(getSubject('fluid'), '2025 Batch 24 Fluid Mechanics', 'paper')
                  }
                  className="px-5 py-2.5 rounded-[54px] bg-[#140404] hover:opacity-90 text-white text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer self-start sm:self-center"
                >
                  <span>Review Attempt</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* ZONE 2: SMART PRACTICE ENGINE */}
            <section
              className="you-overview-card you-smart-practice-card overflow-hidden space-y-5"
              aria-labelledby="you-smart-practice-heading"
              style={{
                background:
                  'linear-gradient(155deg, #FFFFFF 0%, #FFFFFF 46%, rgba(116,145,255,0.07) 72%, rgba(255,144,224,0.07) 86%, rgba(249,210,92,0.12) 100%)'
              }}
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#5B7BFF] mb-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Smart Practice Engine</span>
                  </div>
                  <h2 id="you-smart-practice-heading" className="text-xl font-semibold tracking-[-0.3px] text-[#140404]">
                    <span
                      className="bg-clip-text text-transparent font-semibold"
                      style={{
                        backgroundImage:
                          'linear-gradient(90deg, #6382FF 0%, #C97BFF 52%, #FF82C4 82%, #E5A910 100%)'
                      }}
                    >
                      Smart Practice
                    </span>{' '}
                    · Most Attention Needed
                  </h2>
                  <p className="text-xs text-[rgba(0,0,0,0.55)] mt-0.5">
                    Topics to revisit based on Smart Practice priorities
                  </p>
                </div>

                <div className="flex items-center gap-3 self-start sm:self-center shrink-0">
                  <button
                    onClick={() => {
                      const topWeak = SMART_PRACTICE_RANKING[0];
                      triggerLaunch(
                        getSubject(topWeak.subjectId),
                        `Smart Practice · ${topWeak.topic}`,
                        'topic'
                      );
                    }}
                    className="px-5 py-2.5 rounded-[54px] bg-[#140404] hover:opacity-90 text-white text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-opacity"
                  >
                    <Zap className="w-3.5 h-3.5 text-[#F9D25C] fill-[#F9D25C]" />
                    <span>Start Smart Practice</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <SmartPracticePrismIllustration />
                </div>
              </div>

              {/* 3 Actionable Insight Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {SMART_STUDY_INSIGHTS.map((ins) => (
                  <div
                    key={ins.id}
                    className="bg-white rounded-2xl border border-[rgba(0,0,0,0.08)] p-4 flex flex-col justify-between gap-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="text-[10px] font-semibold uppercase tracking-[0.05em] px-2.5 py-0.5 rounded-[54px]"
                        style={{ backgroundColor: ins.bg, color: ins.accent }}
                      >
                        {ins.eyebrow}
                      </span>
                    </div>
                    <div className="text-base font-medium tracking-[-0.3px] text-[#140404] mt-1">
                      {ins.headline}
                    </div>
                    <p className="text-xs font-normal text-[rgba(0,0,0,0.58)] leading-relaxed">
                      {ins.detail}
                    </p>
                  </div>
                ))}
              </div>

              {/* Ranked Weak Areas Table */}
              <div className="border-t border-[#E5E5E5] divide-y divide-[#E5E5E5]">
                {SMART_PRACTICE_RANKING.map((item) => {
                  const subjObj = getSubject(item.subjectId);
                  const badgeCls =
                    item.priorityTone === 'danger'
                      ? 'bg-[#FFF1EE] text-[#C43939] border-[#E55F45]/25'
                      : item.priorityTone === 'warn'
                      ? 'bg-[#FFFCF4] text-[#926D00] border-[#F9D25C]'
                      : 'bg-[#F8F8F8] text-[rgba(0,0,0,0.55)] border-[rgba(0,0,0,0.08)]';
                  const barColor =
                    item.accuracy < 45 ? '#E55F45' : item.accuracy < 55 ? '#D7A613' : '#9D62FF';

                  return (
                    <div
                      key={item.topic}
                      className="sm:px-3 py-4 last:pb-0 flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                      <div className="flex items-start gap-3.5 min-w-0 flex-1">
                        <span className="w-7 h-7 rounded-full bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] text-xs font-semibold text-[#140404] flex items-center justify-center flex-shrink-0 mt-0.5 tabular-nums">
                          #{item.rank}
                        </span>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-sm font-medium text-[#140404]">{item.topic}</h3>
                            <span
                              className="text-[10px] font-medium px-2 py-0.5 rounded-[54px]"
                              style={{ backgroundColor: subjObj.softHex, color: subjObj.hex }}
                            >
                              {item.moduleName}
                            </span>
                            <span
                              className={`text-[10px] font-medium px-2 py-0.5 rounded-[54px] border ${badgeCls}`}
                            >
                              {item.priority}
                            </span>
                          </div>
                          <p className="max-w-[54ch] text-pretty text-xs font-normal text-[#666666] mt-1 leading-relaxed">
                            {item.insight}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between md:justify-end gap-5 flex-shrink-0 pl-10 md:pl-0">
                        <div className="min-w-0 flex-1 md:flex-none md:w-[clamp(10rem,19vw,14rem)]">
                          <div className="flex items-center justify-between text-[11px] tabular-nums mb-1">
                            <span className="font-medium text-[#140404]">{item.accuracy}%</span>
                            <span className="text-[#666666]">{item.recentMisses} missed</span>
                          </div>
                          <div
                            className="h-2 w-full bg-[#EFEFF1] rounded-full overflow-hidden"
                            role="meter"
                            aria-label={`${item.topic} accuracy`}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-valuenow={item.accuracy}
                            aria-valuetext={`${item.accuracy}%`}
                          >
                            <div
                              className="h-full rounded-full"
                              style={{ width: `${item.accuracy}%`, backgroundColor: barColor }}
                            />
                          </div>
                        </div>

                        <button
                          onClick={() =>
                            triggerLaunch(subjObj, `Smart Practice · ${item.topic}`, 'topic')
                          }
                          className="px-4 py-2 rounded-[54px] bg-[#F8F8F8] hover:bg-[#140404] hover:text-white text-xs font-medium text-[#140404] transition-colors whitespace-nowrap cursor-pointer"
                        >
                          Practice →
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* ZONE 3: LEARNING ACTIVITY (Stacked Correct vs Missed Columns with Hover Color Shift) */}
            <section className="you-overview-card" aria-labelledby="you-activity-heading">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div>
                  <h2 id="you-activity-heading" className="text-xl font-semibold tracking-[-0.3px] text-[#140404]">Learning activity</h2>
                  <p className="text-xs text-[rgba(0,0,0,0.45)] mt-0.5">{periodStats.rangeLabel}</p>
                </div>

                <div className="inline-flex items-center bg-[#F8F8F8] p-0.5 rounded-[54px] border border-[rgba(0,0,0,0.06)]">
                  {(['Week', 'Month', 'Year', 'All time'] as ActivityPeriod[]).map((p) => (
                    <button
                      key={p}
                      aria-pressed={timePeriod === p}
                      onClick={() => {
                        setTimePeriod(p);
                        setHoveredBarIdx(null);
                        setFocusedBarIdx(null);
                        setSelectedBarIdx(null);
                      }}
                      className={`px-3.5 py-1.5 rounded-[54px] text-[11px] font-medium transition-all cursor-pointer ${
                        timePeriod === p
                          ? 'bg-white text-[#140404] shadow-sm'
                          : 'text-[rgba(0,0,0,0.5)] hover:text-[#140404]'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              {activity === 'ready' ? <>
              <div className="grid grid-cols-3 gap-3 pb-6 mb-6 border-b border-[rgba(0,0,0,0.06)] sm:gap-4">
                <div>
                  <div className="whitespace-nowrap text-xl sm:text-[26px] font-medium tracking-[-0.5px] text-[#140404] tabular-nums">
                    {periodStats.questionsSolved}
                  </div>
                  <div className="text-xs text-[rgba(0,0,0,0.5)] mt-0.5">Questions solved</div>
                </div>
                <div className="border-l border-[rgba(0,0,0,0.06)] pl-2.5 sm:pl-5">
                  <div className="whitespace-nowrap text-xl sm:text-[26px] font-medium tracking-[-0.5px] text-[#140404] tabular-nums">
                    {periodStats.accuracy}
                  </div>
                  <div className="text-xs text-[rgba(0,0,0,0.5)] mt-0.5">{periodStats.accuracySub}</div>
                </div>
                <div className="border-l border-[rgba(0,0,0,0.06)] pl-2.5 sm:pl-5">
                  <div className="whitespace-nowrap text-xl sm:text-[26px] font-medium tracking-[-0.5px] text-[#140404] tabular-nums">
                    {periodStats.studyTime}
                  </div>
                  <div className="text-xs text-[rgba(0,0,0,0.5)] mt-0.5">
                    Focus time &middot; {periodStats.activeDays} active days
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 min-h-[24px]">
                <div className="flex items-center gap-4 text-[11px] text-[rgba(0,0,0,0.55)]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-[3px] bg-[#2ac852]" />
                    Correct
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-[3px] bg-[#FBDFD7]" />
                    Missed / Review
                  </span>
                </div>

                {activeBarIdx !== null && periodStats.bars[activeBarIdx] ? (
                  <span className="text-[11px] font-medium text-[#140404] bg-[#F5F0FF] border border-[#9D62FF]/25 px-3 py-0.5 rounded-[54px] tabular-nums">
                    {periodStats.bars[activeBarIdx].label}:{' '}
                    <strong>{periodStats.bars[activeBarIdx].count} Qs</strong> &middot;{' '}
                    <span className="text-[#7C3AED]">{periodStats.bars[activeBarIdx].acc}% correct</span>
                  </span>
                ) : (
                  <span className="text-[11px] text-[rgba(0,0,0,0.42)]">
                    {periodStats.deltaText}
                  </span>
                )}
              </div>

              <div className="relative pt-2">
                <div className="absolute inset-x-0 top-2 bottom-7 flex flex-col justify-between pointer-events-none">
                  <div className="border-t border-dashed border-[rgba(0,0,0,0.07)] w-full" />
                  <div className="border-t border-dashed border-[rgba(0,0,0,0.07)] w-full" />
                  <div className="border-t border-dashed border-[rgba(0,0,0,0.08)] w-full" />
                </div>

                <div
                  className="relative z-10 grid gap-3 sm:gap-5 items-end h-40 px-2"
                  style={{ gridTemplateColumns: `repeat(${periodStats.bars.length}, minmax(0, 1fr))` }}
                >
                  {periodStats.bars.map((bar, bIdx) => {
                    const totalPct =
                      bar.count > 0 ? Math.max(12, Math.round((bar.count / maxBarCount) * 100)) : 0;
                    const correctShare = bar.count > 0 ? Math.round((bar.acc / 100) * 100) : 0;
                    const missedShare = Math.max(0, 100 - correctShare);
                    const isHovered = activeBarIdx === bIdx;

                    return (
                      <button
                        type="button"
                        aria-label={`${bar.label}: ${bar.count} questions, ${bar.acc}% correct`}
                        aria-pressed={selectedBarIdx === bIdx}
                        onFocus={() => setFocusedBarIdx(bIdx)}
                        onBlur={() => setFocusedBarIdx(null)}
                        onClick={() => setSelectedBarIdx(current => current === bIdx ? null : bIdx)}
                        key={bar.label}
                        onMouseEnter={() => setHoveredBarIdx(bIdx)}
                        onMouseLeave={() => setHoveredBarIdx(null)}
                        className="flex flex-col items-center justify-end h-full gap-2 cursor-pointer"
                      >
                        <span className="w-full flex-1 flex items-end justify-center">
                          {bar.count > 0 ? (
                            <span
                              style={{ height: `${totalPct}%` }}
                              className={`w-full max-w-[38px] rounded-t-md overflow-hidden flex flex-col justify-end transition-all duration-200 ${
                                isHovered ? 'ring-2 ring-[#9D62FF]/25 -translate-y-0.5' : ''
                              }`}
                            >
                              <span
                                style={{ height: `${missedShare}%` }}
                                className={`w-full transition-colors duration-200 ${
                                  isHovered ? 'bg-[#E4D4FF]' : 'bg-[#FBDFD7]'
                                }`}
                              />
                              <span
                                style={{ height: `${correctShare}%` }}
                                className={`w-full transition-colors duration-200 ${
                                  isHovered ? 'bg-[#9D62FF]' : 'bg-[#2ac852]'
                                }`}
                              />
                            </span>
                          ) : (
                            <span className="w-full max-w-[38px] h-[3px] rounded-full bg-[#EFEFEF]" />
                          )}
                        </span>
                        <span
                          className={`text-[11px] tabular-nums transition-colors ${
                            isHovered ? 'font-medium text-[#7C3AED]' : 'font-normal text-[rgba(0,0,0,0.45)]'
                          }`}
                        >
                          {bar.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
              </> : (
                <div className="rounded-2xl border border-[#e5e5e5] bg-[#fafafa] p-4 text-sm text-[#595959]">
                  {activity === 'error' ? (
                    <>
                      <p role="alert">Learning activity couldn’t load.</p>
                      <button type="button" onClick={() => setActivity('ready')} className="mt-3 rounded-full border border-[#ccc] bg-white px-4 py-2 text-[#191919]">Retry activity</button>
                    </>
                  ) : activity === 'manual' ? (
                    <>
                      <p>3 written responses completed</p>
                      <p className="mt-1 text-xs">Automatically graded accuracy is unavailable for this period.</p>
                    </>
                  ) : <p>No learning activity in this period.</p>}
                </div>
              )}
            </section>
          </div>
        ) : null}

        {/* ===============================================================
            TAB 2: MODULES & PAPERS (Module Mastery + Past Paper Archive)
        =============================================================== */}
        {youSubTab === 'progress' ? (
          <div className="space-y-10">
            <section>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
                <div>
                  <h2 className="text-lg font-medium tracking-[-0.3px] text-[#140404]">
                    Module mastery
                  </h2>
                  <p className="text-xs text-[rgba(0,0,0,0.5)] mt-0.5">
                    Select any module to inspect verified distinct coverage and unit readiness
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-[24px] border border-[rgba(0,0,0,0.08)] divide-y divide-[rgba(0,0,0,0.06)] overflow-hidden">
                {SUBJECTS.map((subj) => {
                  const meta = MODULE_MASTERY_META[subj.id];
                  const { attemptedDistinct, knownAvailable } = meta;

                  return (
                    <div
                      key={subj.id}
                      role="button"
                      tabIndex={0}
                      aria-label={`Show ${subj.name} module mastery`}
                      aria-describedby={`you-coverage-${subj.id}`}
                      onClick={() => setYouDetailModuleId(subj.id)}
                      onKeyDown={(event) => {
                        if (event.key !== 'Enter' && event.key !== ' ') return;
                        event.preventDefault();
                        setYouDetailModuleId(subj.id);
                      }}
                      className="group px-5 sm:px-6 py-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-center cursor-pointer hover:bg-[#FAFAFA] transition-colors"
                    >
                      <div className="md:col-span-4 flex items-center gap-3.5">
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                          style={{ backgroundColor: subj.softHex }}
                        >
                          <SubjectIcon id={subj.id} className="w-5 h-5" style={{ color: subj.hex }} />
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-sm font-medium text-[#140404] truncate">{subj.name}</h3>
                          <p className="text-[11px] text-[rgba(0,0,0,0.45)]">
                            {subj.code} &middot; {meta.lastPractised}
                          </p>
                        </div>
                      </div>

                      <div className="md:col-span-5">
                        {meta.coverageAvailable && attemptedDistinct !== null && knownAvailable !== null && knownAvailable > 0 ? (
                          <div className="space-y-1.5">
                            <div className="flex flex-wrap items-center justify-between gap-x-2 text-xs tabular-nums">
                              <span id={`you-coverage-${subj.id}`} className="font-medium text-[#191919]">{attemptedDistinct}/{knownAvailable} covered</span>
                              {meta.tiers && <span className="text-[#666666]">{meta.tiers.mastered} mastered</span>}
                            </div>
                            <CoverageMeter name={subj.name} value={attemptedDistinct} total={knownAvailable} color={subj.hex} />
                          </div>
                        ) : (
                          <span id={`you-coverage-${subj.id}`} className="inline-flex items-center gap-1.5 text-xs text-[#666666] bg-[#F7F7F8] px-3 py-1 rounded-full">
                            Coverage unavailable
                          </span>
                        )}
                      </div>

                      <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-4">
                        <div className="md:text-right tabular-nums">
                          <div className="text-sm font-medium text-[#140404]">{subj.accuracy}%</div>
                          <div className="text-[11px] text-[rgba(0,0,0,0.45)]">
                            {meta.papersDone}/{subj.papers.length} papers
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-[rgba(0,0,0,0.28)] group-hover:text-[#140404] group-hover:translate-x-0.5 transition-all" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <section aria-labelledby="you-paper-archive-heading">
              <div className="flex items-end justify-between mb-4">
                <div>
                  <h2 id="you-paper-archive-heading" className="text-lg font-medium tracking-[-0.3px] text-[#140404]">
                    Past paper archive
                  </h2>
                  <p className="text-xs text-[rgba(0,0,0,0.5)] mt-0.5">
                    Completed timed examinations and saved scores across Semester 1
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-[24px] border border-[rgba(0,0,0,0.08)] divide-y divide-[rgba(0,0,0,0.06)]">
                {PAST_PAPER_ARCHIVE.map((item) => {
                  const subject = getSubject(item.subjectId);
                  return (
                    <div
                      key={item.title}
                      className="px-4 sm:px-6 py-4 grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-2 items-center"
                    >
                      <div className="col-span-2 sm:col-span-1 flex items-center gap-3 min-w-0">
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                          style={{ backgroundColor: subject.softHex, color: subject.hex }}
                        >
                          <SubjectIcon id={subject.id} className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-sm font-medium text-[#140404]">{item.title}</h3>
                          <p className="text-xs text-[#666666] tabular-nums mt-0.5">{item.sub}</p>
                        </div>
                      </div>
                      <div className="col-span-2 sm:col-span-1 pl-13 sm:pl-0 flex items-center justify-between gap-3">
                        <span className="min-w-[3.375rem] rounded-lg bg-[#F7F7F8] px-2 py-1 text-center text-sm font-semibold text-[#191919] tabular-nums">
                          <span className="sr-only">Score </span>{item.score}%
                        </span>
                        <button
                          onClick={() => triggerLaunch(subject, item.title, 'paper')}
                          className="px-4 py-2 rounded-full border border-[#E5E5E5] hover:border-[#140404] text-xs font-medium text-[#140404] transition-colors cursor-pointer shrink-0"
                        >
                          Review
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        ) : null}

        {/* ===============================================================
            TAB 3: LEADERBOARDS & MILESTONES
        =============================================================== */}
        {youSubTab === 'leaderboards' ? (() => {
          const sampleRows =
            lbScope === 'batch' ? BATCH_24_LEADERBOARD : SEMESTER_LEADERBOARDS[lbSemester];
          const rawRows = sampleRows.map((row, index) => ({
            ...row,
            batch: batch.replace('Batch ', 'B'),
            name: row.isUser ? profileName : `Demo classmate ${index + 1}`,
            initials: row.isUser ? profileName.slice(0, 2).toUpperCase() : `D${index + 1}`
          }));

          const sortedRows = [...rawRows].sort((a, b) => {
            if (lbMetric === 'paper') return b.paper - a.paper;
            if (lbMetric === 'active') return b.qs - a.qs;
            return b.overall - a.overall;
          });

          const topThree = sortedRows.slice(0, 3);
          const restRows = sortedRows.slice(3);

          const formatMetricVal = (row: LeaderboardEntry) =>
            lbMetric === 'active'
              ? `${row.qs} Qs`
              : lbMetric === 'paper'
              ? `${row.paper.toFixed(1)}%`
              : `${row.overall.toFixed(1)}%`;

          return (
            <div className="space-y-10">
              <div className="flex flex-col items-center text-center">
                <div className="inline-flex bg-[#F8F8F8] p-1 rounded-[54px] border border-[rgba(0,0,0,0.07)] mb-3">
                  <button
                    onClick={() => setLbScope('batch')}
                    aria-pressed={lbScope === 'batch'}
                    className={`px-5 py-2 rounded-[54px] text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                      lbScope === 'batch'
                        ? 'bg-white text-[#140404] shadow-xs'
                        : 'text-[rgba(0,0,0,0.5)] hover:text-[#140404]'
                    }`}
                  >
                    {batch} League
                  </button>
                  <button
                    onClick={() => setLbScope('semester')}
                    aria-pressed={lbScope === 'semester'}
                    className={`px-5 py-2 rounded-[54px] text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                      lbScope === 'semester'
                        ? 'bg-white text-[#140404] shadow-xs'
                        : 'text-[rgba(0,0,0,0.5)] hover:text-[#140404]'
                    }`}
                  >
                    Semester All-Time
                  </button>
                </div>

                <p className="text-xs text-[rgba(0,0,0,0.52)] max-w-lg">
                  {lbScope === 'batch'
                    ? `Compare with ${batch} peers. Results for advanced semesters stay in your own batch.`
                    : `${batch} · ${lbSemester} standings. Eligible attempts count as soon as they are earned.`}
                </p>

                <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
                  {lbScope === 'semester'
                    ? (['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4'] as LeaderboardSemester[]).map((sem) => (
                        <button
                          key={sem}
                          onClick={() => setLbSemester(sem)}
                          aria-pressed={lbSemester === sem}
                          className={`px-3.5 py-1.5 rounded-[54px] text-xs font-medium border transition-colors cursor-pointer ${
                            lbSemester === sem
                              ? 'bg-[#140404] border-[#140404] text-white'
                              : 'bg-white border-[rgba(0,0,0,0.1)] text-[rgba(0,0,0,0.6)] hover:border-[#140404]'
                          }`}
                        >
                          {sem}
                        </button>
                      ))
                    : null}

                  <div className="inline-flex items-center gap-1 ml-1">
                    {(
                      [
                        { id: 'overall', label: 'Accuracy' },
                        { id: 'paper', label: 'Past Papers' },
                        { id: 'active', label: 'Most Active' }
                      ] as { id: LeaderboardMetric; label: string }[]
                    ).map((m) => (
                      <button
                        key={m.id}
                        onClick={() => setLbMetric(m.id)}
                        aria-pressed={lbMetric === m.id}
                        className={`px-3 py-1.5 rounded-[54px] text-xs font-medium transition-colors cursor-pointer ${
                          lbMetric === m.id
                            ? 'bg-[#EAFAEE] text-[#009B2B]'
                            : 'text-[rgba(0,0,0,0.5)] hover:text-[#140404]'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Top 3 Podium with Minimalist Architectural Trophies */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
                {(
                  [
                    { row: topThree[0], place: 1, tier: 'gold', ring: '#F9D25C', bg: '#FFFCF4', label: '1st' },
                    { row: topThree[1], place: 2, tier: 'silver', ring: '#E2E8F0', bg: '#FAFAFA', label: '2nd' },
                    { row: topThree[2], place: 3, tier: 'bronze', ring: '#FED7AA', bg: '#FFFBF7', label: '3rd' }
                  ] as const
                )
                  .filter((item): item is typeof item & { row: LeaderboardEntry } => Boolean(item.row))
                  .map(({ row, place, tier, ring, bg, label }) => (
                    <div
                      key={row.name}
                      data-place={place}
                      style={{ backgroundColor: bg, borderColor: ring }}
                      className={`rounded-[24px] border-[1.5px] p-5 text-center flex flex-col items-center ${
                        place === 1 ? 'sm:pb-7 sm:-mt-3 shadow-xs' : place === 2 ? 'sm:order-first' : ''
                      }`}
                    >
                      <div className="mb-2.5 flex flex-col items-center gap-1">
                        <EditorialTrophySVG tier={tier} size={place === 1 ? 'lg' : 'md'} />
                        <span className="text-[10px] font-semibold uppercase tracking-[0.07em] text-[rgba(0,0,0,0.48)]">
                          {label} Place
                        </span>
                      </div>
                      <div className="w-11 h-11 rounded-full bg-[#140404] text-white text-xs font-medium flex items-center justify-center mb-2">
                        {row.initials}
                      </div>
                      <div className="text-sm font-medium text-[#140404] truncate max-w-full">
                        {row.name}
                      </div>
                      <div className="flex items-center gap-1.5 mt-1.5">
                        <span className="you-batch-badge">
                          {row.batch}
                        </span>
                        <span className="text-xs font-semibold text-[#140404] tabular-nums">
                          {formatMetricVal(row)}
                        </span>
                      </div>
                    </div>
                  ))}
              </div>

              {/* Ranked Standings List */}
              <div className="bg-white rounded-[24px] border border-[rgba(0,0,0,0.08)] overflow-hidden">
                <div className="px-5 py-2.5 bg-[#EAFAEE]/60 border-b border-[#D4F5DD] flex items-center justify-between text-[11px] font-medium text-[#009B2B]">
                  <span>Top 15% Honour Zone</span>
                  <span>{lbScope === 'batch' ? `${batch} · Demo` : `${lbSemester} · All-Time`}</span>
                </div>

                {restRows.map((row, idx) => (
                  <div
                    key={`${lbScope}-${lbSemester}-${row.name}`}
                    className={`px-4 sm:px-5 py-3.5 flex items-center justify-between gap-2 border-b border-[rgba(0,0,0,0.06)] last:border-0 ${
                      row.isUser ? 'bg-[#F5F0FF]/60' : 'bg-white'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-2 sm:gap-3.5">
                      <span className="w-5 sm:w-7 shrink-0 text-xs font-semibold text-[rgba(0,0,0,0.45)] tabular-nums">
                        #{idx + 4}
                      </span>
                      <div className="w-8 h-8 rounded-full bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] text-[#140404] text-xs font-medium flex items-center justify-center flex-shrink-0">
                        {row.initials}
                      </div>
                      <div className="flex min-w-0 items-center gap-x-2 gap-y-1 flex-wrap">
                        <span className="text-sm font-medium text-[#140404]">
                          {row.isUser ? `${profileName} (You)` : row.name}
                        </span>
                        <span className="you-batch-badge">
                          {row.batch}
                        </span>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-5 tabular-nums">
                      <span className="hidden sm:inline text-xs text-[rgba(0,0,0,0.45)]">
                        {row.qs} Qs
                      </span>
                      <span className="text-sm font-medium text-[#140404] sm:w-16 text-right">
                        {formatMetricVal(row)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Milestone Medallions */}
              <section>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-lg font-medium text-[#140404]">Milestones</h2>
                    <p className="text-xs text-[rgba(0,0,0,0.5)]">4 of 6 Semester 1 emblems earned</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3.5">
                  {[
                    { title: 'First Quiz', pct: 100, color: '#2ac852', bg: '#EAFAEE' },
                    { title: 'Full Paper', pct: 100, color: '#2563EB', bg: '#DAE2FF' },
                    { title: '100 Solved', pct: 100, color: '#9D62FF', bg: '#F5F0FF' },
                    { title: '5-Day Streak', pct: 100, color: '#D7A613', bg: '#FFFCF4' },
                    { title: '500 Solved', pct: 82, color: '#E55F45', bg: '#FFF1EE' },
                    { title: 'Top 10%', pct: 85, color: '#9D62FF', bg: '#F5F0FF' }
                  ].map((badge) => {
                    const unlocked = badge.pct === 100;
                    return (
                      <div
                        key={badge.title}
                        className="bg-white rounded-2xl border border-[rgba(0,0,0,0.08)] p-4 flex flex-col items-center text-center"
                      >
                        <div
                          className="w-12 h-12 rounded-2xl flex items-center justify-center mb-2.5"
                          style={{
                            backgroundColor: unlocked ? badge.bg : '#F8F8F8',
                            color: unlocked ? badge.color : 'rgba(0,0,0,0.22)'
                          }}
                        >
                          <Award className="w-6 h-6" />
                        </div>
                        <div className="text-xs font-medium text-[#140404]">{badge.title}</div>
                        <div className="text-[10px] text-[rgba(0,0,0,0.45)] mt-0.5 tabular-nums">
                          {unlocked ? 'Unlocked' : `${badge.pct}%`}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            </div>
          );
        })() : null}

        {/* ===============================================================
            PREFERENCES MODAL (Display Name & Daily Goal)
        =============================================================== */}
        {showGoalModal ? (
          <PreviewDialog label="Study preferences" onClose={() => setShowGoalModal(false)} className="bg-[#140404]/30 backdrop-blur-xs flex items-center justify-center p-4">
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-white w-full max-w-md rounded-[28px] border border-[rgba(0,0,0,0.1)] p-6 shadow-2xl space-y-5"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-medium text-[#140404]">Study preferences</h3>
                  <p className="text-xs text-[rgba(0,0,0,0.5)]">
                    Update your display name or daily question target
                  </p>
                </div>
                <button
                  aria-label="Close study preferences"
                    onClick={() => setShowGoalModal(false)}
                  className="w-8 h-8 rounded-full border border-[rgba(0,0,0,0.1)] hover:border-[#140404] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div>
                <label className="block text-xs font-medium text-[rgba(0,0,0,0.6)] mb-2">
                  Display name
                </label>
                <input
                  type="text"
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-2xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] focus:border-[#140404] focus:bg-white focus:outline-none text-sm text-[#140404]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[rgba(0,0,0,0.6)] mb-2.5">
                  Daily practice goal
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {[10, 25, 40, 60].map((g) => (
                    <button
                      key={g}
                      onClick={() => setDailyGoal(g)}
                      className={`py-2 rounded-[54px] text-xs font-medium border transition-all cursor-pointer tabular-nums ${
                        dailyGoal === g
                          ? 'bg-[#140404] border-[#140404] text-white'
                          : 'bg-white border-[rgba(0,0,0,0.1)] text-[#140404] hover:border-[#140404]'
                      }`}
                    >
                      {g} Qs
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setShowGoalModal(false)}
                className="w-full py-2.5 rounded-[54px] bg-[#140404] hover:opacity-90 text-white text-xs font-medium cursor-pointer"
              >
                Done
              </button>
            </div>
          </PreviewDialog>
        ) : null}

        {/* ===============================================================
            DETAILED FLAGGED QUESTIONS SLIDE-OVER DRAWER
        =============================================================== */}
        {showFlaggedDrawer ? (() => {
          const filteredItems =
            flaggedFilterModule === 'all'
              ? flaggedItems
              : flaggedItems.filter((item) => item.subjectId === flaggedFilterModule);

          return (
            <PreviewDialog label="Flagged questions" onClose={() => setShowFlaggedDrawer(false)} className="bg-[#140404]/30 backdrop-blur-xs flex justify-end">
              <div
                onClick={(e) => e.stopPropagation()}
                className="bg-white w-full max-w-xl h-full border-l border-[rgba(0,0,0,0.08)] flex flex-col shadow-2xl"
              >
                <div className="p-6 border-b border-[rgba(0,0,0,0.06)] flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#926D00]">
                      Flagged Questions Vault
                    </div>
                    <h3 className="text-lg font-medium text-[#140404] mt-0.5">
                      All flagged questions ({flaggedItems.length})
                    </h3>
                  </div>
                  <button
                    aria-label="Close flagged questions"
                    onClick={() => setShowFlaggedDrawer(false)}
                    className="w-9 h-9 rounded-full border border-[rgba(0,0,0,0.1)] hover:border-[#140404] flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="px-6 py-3 border-b border-[rgba(0,0,0,0.06)] flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                  {(
                    [
                      { id: 'all', label: `All (${flaggedItems.length})` },
                      ...SUBJECTS.map((s) => ({ id: s.id, label: s.name }))
                    ] as { id: 'all' | SubjectId; label: string }[]
                  ).map((chip) => (
                    <button
                      key={chip.id}
                      onClick={() => setFlaggedFilterModule(chip.id)}
                      className={`px-3 py-1 rounded-[54px] text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                        flaggedFilterModule === chip.id
                          ? 'bg-[#140404] text-white'
                          : 'bg-[#F8F8F8] text-[rgba(0,0,0,0.6)] hover:text-[#140404]'
                      }`}
                    >
                      {chip.label}
                    </button>
                  ))}
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-3.5">
                  {filteredItems.length > 0 ? (
                    filteredItems.map((item) => {
                      const subjObj = getSubject(item.subjectId);
                      return (
                        <div
                          key={item.key}
                          className="p-4 rounded-2xl bg-[#FAFAFA] border border-[rgba(0,0,0,0.08)] space-y-3"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span
                                className="text-[10px] font-medium px-2.5 py-0.5 rounded-[54px]"
                                style={{ backgroundColor: subjObj.softHex, color: subjObj.hex }}
                              >
                                {subjObj.name}
                              </span>
                              <span className="text-[11px] font-mono text-[rgba(0,0,0,0.45)]">
                                {item.questionId}
                              </span>
                              {item.year ? (
                                <span className="text-[11px] text-[rgba(0,0,0,0.45)]">
                                  &middot; {item.year}
                                </span>
                              ) : null}
                            </div>
                            <button
                              onClick={() => removeFlag(item.key)}
                              className="text-[11px] text-[rgba(0,0,0,0.45)] hover:text-[#C43939] cursor-pointer"
                            >
                              Remove
                            </button>
                          </div>

                          <p className="text-sm font-normal text-[#140404] leading-relaxed whitespace-pre-line">
                            {item.text}
                          </p>

                          <div className="flex justify-end pt-1">
                            <button
                              onClick={() => {
                                setShowFlaggedDrawer(false);
                                triggerLaunch(subjObj, `Flagged · ${item.questionId}`, 'topic');
                              }}
                              className="px-4 py-1.5 rounded-[54px] bg-[#140404] hover:opacity-90 text-white text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                            >
                              <span>Solve question</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <div className="py-12 text-center text-xs text-[rgba(0,0,0,0.45)]">
                      No flagged questions in this filter.
                    </div>
                  )}
                </div>

                {filteredItems.length > 0 ? (
                  <div className="p-5 border-t border-[rgba(0,0,0,0.06)] flex items-center justify-between gap-3">
                    <button
                      onClick={() => {
                        const shown = new Set(filteredItems.map(item => item.key));
                        setFlaggedItems(items => items.filter(item => !shown.has(item.key)));
                        setShowFlaggedDrawer(false);
                      }}
                      className="text-xs text-[rgba(0,0,0,0.5)] hover:text-[#C43939] cursor-pointer"
                    >
                      {flaggedFilterModule === 'all' ? 'Clear all flags' : 'Clear shown flags'}
                    </button>
                    <button
                      onClick={() => {
                        setShowFlaggedDrawer(false);
                        showPreviewAction(`Preview action: practice ${filteredItems.length} flagged questions`);
                      }}
                      className="px-6 py-2.5 rounded-[54px] bg-[#140404] hover:opacity-90 text-white text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Practice all ({filteredItems.length})</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : null}
              </div>
            </PreviewDialog>
          );
        })() : null}

        {/* ===============================================================
            ONE TAP AWAY: MODULE MASTERY DEEP-DIVE SLIDE-OVER DRAWER
        =============================================================== */}
        {youDetailModuleId ? (() => {
          const mod = getSubject(youDetailModuleId);
          const meta = MODULE_MASTERY_META[youDetailModuleId];
          const { attemptedDistinct, knownAvailable } = meta;
          const hasCoverage = meta.coverageAvailable
            && attemptedDistinct !== null && knownAvailable !== null && knownAvailable > 0;

          return (
            <PreviewDialog label="Module mastery" onClose={() => setYouDetailModuleId(null)} className="bg-[#140404]/30 backdrop-blur-xs flex justify-end">
              <div
                onClick={(e) => e.stopPropagation()}
                className="bg-white w-full max-w-lg h-full border-l border-[rgba(0,0,0,0.08)] flex flex-col shadow-2xl"
              >
                <div className="p-6 border-b border-[rgba(0,0,0,0.06)] flex items-center justify-between">
                  <div className="flex items-center gap-3.5">
                    <div
                      className="w-11 h-11 rounded-2xl flex items-center justify-center border"
                      style={{ backgroundColor: mod.softHex, borderColor: `${mod.hex}35` }}
                    >
                      <SubjectIcon id={mod.id} className="w-5 h-5" style={{ color: mod.hex }} />
                    </div>
                    <div>
                      <div className="text-[11px] font-medium uppercase tracking-[0.05em] text-[rgba(0,0,0,0.45)]">
                        {mod.code} &middot; {mod.semester}
                      </div>
                      <h3 className="text-lg font-medium text-[#140404]">{mod.name}</h3>
                    </div>
                  </div>
                  <button
                    aria-label="Close module mastery"
                    onClick={() => setYouDetailModuleId(null)}
                    className="w-9 h-9 rounded-full border border-[rgba(0,0,0,0.1)] hover:border-[#140404] flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                  <div className="rounded-2xl bg-white border border-[#E5E5E5] p-5 space-y-2">
                    <h4 className="text-xs font-semibold uppercase tracking-[0.04em] text-[#666666]">
                      Verified Coverage
                    </h4>
                    {hasCoverage ? (
                      <div className="space-y-2">
                        <div className="text-base font-medium text-[#140404] tabular-nums">
                          {attemptedDistinct} / {knownAvailable} distinct questions covered
                        </div>
                        <CoverageMeter name={mod.name} value={attemptedDistinct} total={knownAvailable} color={mod.hex} />
                        <p className="text-xs text-[#666666]">
                          Rolling accuracy: {mod.accuracy}% &middot; Last practised {meta.lastPractised}
                        </p>
                      </div>
                    ) : (
                      <div>
                        <div className="text-sm font-medium text-[#140404]">
                          Coverage unavailable
                        </div>
                        <p className="text-xs text-[#666666] mt-0.5 leading-relaxed">
                          Verified distinct coverage cannot be calculated until the full question inventory and answer history sync for this module.
                        </p>
                      </div>
                    )}
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-[0.05em] text-[rgba(0,0,0,0.45)] mb-3">
                      Unit Mastery Breakdown
                    </h4>
                    <div className="space-y-2.5">
                      {meta.unitBreakdown.map((u) => (
                        <div
                          key={u.title}
                          className="p-3.5 rounded-2xl bg-white border border-[rgba(0,0,0,0.08)] flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <div className="text-sm font-medium text-[#140404] truncate">{u.title}</div>
                            <div className="flex items-center gap-2 mt-1">
                              <span
                                className={`text-[10px] font-medium px-2 py-0.5 rounded-[54px] border ${tierPillStyle(u.tier)}`}
                              >
                                {u.tier}
                              </span>
                              <span className="text-[11px] text-[rgba(0,0,0,0.45)] tabular-nums">
                                {u.attempted}/{u.total} Qs {u.acc > 0 ? `· ${u.acc}%` : ''}
                              </span>
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              setYouDetailModuleId(null);
                              triggerLaunch(mod, u.title, 'topic');
                            }}
                            className="px-3.5 py-1.5 rounded-[54px] bg-[#F8F8F8] hover:bg-[#140404] hover:text-white text-xs font-medium text-[#140404] transition-colors cursor-pointer flex-shrink-0"
                          >
                            Practice
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-[0.05em] text-[rgba(0,0,0,0.45)] mb-3">
                      Past Paper Readiness
                    </h4>
                    <div className="space-y-2.5">
                      {mod.papers.map((paper) => (
                        <div
                          key={paper.id}
                          className="p-3.5 rounded-2xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.06)] flex items-center justify-between gap-3"
                        >
                          <div>
                            <div className="text-sm font-medium text-[#140404]">
                              {paper.year} {paper.batch}
                            </div>
                            <div className="text-[11px] text-[rgba(0,0,0,0.5)] tabular-nums">
                              {paper.questions} Qs &middot; {paper.duration}{' '}
                              {paper.lastScore !== null ? `· Best ${paper.lastScore}%` : '· Not attempted'}
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              setYouDetailModuleId(null);
                              triggerLaunch(mod, paper.title, 'paper');
                            }}
                            className="px-4 py-1.5 rounded-[54px] bg-[#140404] hover:opacity-90 text-white text-xs font-medium cursor-pointer flex-shrink-0"
                          >
                            {paper.lastScore !== null ? 'Retake' : 'Start'}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </PreviewDialog>
          );
        })() : null}
      </main>
    </div>
  );
};
