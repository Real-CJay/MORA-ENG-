import React, { useState } from 'react';
import {
  BarChart3,
  ShieldCheck,
  FlaskConical,
  Sliders,
  BookOpen,
  FileCode2,
  Sparkles,
  RefreshCw,
  ChevronRight,
  ChevronDown,
  Plus,
  Check,
  Copy,
  AlertCircle,
  Lock,
  Search,
  CheckCircle2,
  FolderOpen,
  FileText,
  Layers,
  Cpu,
  Users,
  Zap,
  Clock,
  RotateCcw,
  Trash2,
  Home,
  User,
  Download,
  Menu,
  X,
  ArrowRight,
  Image as ImageIcon,
  Eye,
  Rocket
} from 'lucide-react';

// ============================================================================
// 1. TYPESCRIPT INTERFACES
// ============================================================================

export type AdminTabId =
  | 'statistics'
  | 'security'
  | 'sample-bank'
  | 'settings'
  | 'curriculum'
  | 'content-studio'
  | 'januda-ayya';

export type ContentStudioStep = 1 | 2 | 3 | 4 | 5 | 6;

export interface CurriculumUnit {
  id: string;
  name: string;
  status: 'published' | 'draft';
  questionCount: number;
}

export interface CurriculumModule {
  id: string;
  code: string;
  name: string;
  status: 'published' | 'draft';
  contentSource: 'Bundled content' | 'No content' | 'Published V2';
  shared: boolean;
  units: CurriculumUnit[];
  pastPapers: { id: string; title: string; status: 'published' | 'draft' }[];
}

export interface CurriculumSemester {
  id: string;
  name: string;
  status: 'published' | 'draft';
  departments: string[];
  moduleIds: string[];
}

export interface SampleQuestion {
  id: string;
  semester: 'Semester 1' | 'Semester 2';
  module: string;
  formatLabel: string;
  prompt: string;
  code?: string;
  options: string[];
  correctIdx: number;
  explanation: string;
}

export interface JanudaModel {
  id: string;
  provider: 'Groq' | 'Google Gemini' | 'OpenAI' | 'Anthropic' | 'Cloudflare';
  modelId: string;
  visionSupport: boolean;
  advancedReasoning: boolean;
  freeVerified: boolean;
  enabled: boolean;
  archived: boolean;
  reqPerMin: string;
  reqPerDay: string;
  tokPerMin: string;
  tokPerDay: string;
  neuronsPerDay: string;
}

export interface MoraAdminProps {
  /** Optional initial active admin tab */
  initialTab?: AdminTabId;
  /** Optional navigation handler for top-level MORA tabs */
  onNavigateMain?: (dest: 'home' | 'modules' | 'you' | 'admin') => void;
}

// ============================================================================
// 2. SAMPLE DATA MATCHING THE VIDEO & MORA CURRICULUM
// ============================================================================

const INITIAL_MODULES: CurriculumModule[] = [
  {
    id: 'mat-sci',
    code: 'MT1022',
    name: 'Material Science',
    status: 'published',
    contentSource: 'Bundled content',
    shared: true,
    units: [
      { id: 'ms-u1', name: 'Atomic Bonding', status: 'published', questionCount: 64 },
      { id: 'ms-u2', name: 'Crystal Structure', status: 'published', questionCount: 157 },
      { id: 'ms-u3', name: 'Mechanical Properties', status: 'published', questionCount: 124 }
    ],
    pastPapers: [
      { id: 'ms-p25', title: '2025 Batch 24 Final Exam', status: 'published' },
      { id: 'ms-p24', title: '2024 Batch 23 Final Exam', status: 'published' }
    ]
  },
  {
    id: 'cs',
    code: 'CS1033',
    name: 'Computer Science',
    status: 'published',
    contentSource: 'No content',
    shared: true,
    units: [
      { id: 'cs-u1', name: 'Flowcharts & Recursion', status: 'published', questionCount: 16 },
      { id: 'cs-u2', name: 'Python Types & Loops', status: 'published', questionCount: 20 }
    ],
    pastPapers: [{ id: 'cs-p25', title: '2025 Batch 24 Final Exam', status: 'published' }]
  },
  {
    id: 'fluid',
    code: 'CE1023',
    name: 'Fluid Mechanics',
    status: 'published',
    contentSource: 'Bundled content',
    shared: true,
    units: [
      { id: 'fm-u1', name: 'Viscosity & Manometry', status: 'published', questionCount: 22 },
      { id: 'fm-u2', name: 'Hydrostatic Thrust', status: 'published', questionCount: 24 }
    ],
    pastPapers: [{ id: 'fm-p25', title: '2025 Batch 24 Complete Paper', status: 'published' }]
  },
  {
    id: 'mechanics',
    code: 'ME1033',
    name: 'Mechanics',
    status: 'published',
    contentSource: 'Bundled content',
    shared: true,
    units: [
      { id: 'me-u1', name: 'Centroids & Second Moments', status: 'published', questionCount: 20 },
      { id: 'me-u2', name: 'Shear Force & Bending Moments', status: 'published', questionCount: 18 }
    ],
    pastPapers: [{ id: 'me-p19', title: '2019 Batch 18 Complete Paper', status: 'published' }]
  },
  {
    id: 'math',
    code: 'MA1014',
    name: 'Mathematics',
    status: 'draft',
    contentSource: 'Bundled content',
    shared: true,
    units: [
      { id: 'ma-u1', name: 'Calculus', status: 'draft', questionCount: 32 },
      { id: 'ma-u2', name: 'Linear Algebra', status: 'published', questionCount: 35 }
    ],
    pastPapers: [{ id: 'ma-p23', title: '2023 Batch 22 Full Paper', status: 'published' }]
  }
];

const INITIAL_SEMESTERS: CurriculumSemester[] = [
  {
    id: 'sem-1',
    name: 'Semester 1',
    status: 'published',
    departments: ['Common / directly under semester'],
    moduleIds: ['mat-sci', 'cs', 'fluid', 'mechanics', 'math']
  },
  {
    id: 'sem-3',
    name: 'Semester 3',
    status: 'draft',
    departments: ['ENTC'],
    moduleIds: ['math']
  }
];

const SAMPLE_QUESTIONS: SampleQuestion[] = [
  {
    id: 'sb-1',
    semester: 'Semester 1',
    module: 'Computer Science',
    formatLabel: 'Code Snippet MCQ',
    prompt: 'What will be printed when the following Python snippet runs?',
    code: 'nums = [2, 4, 6, 8]\nprint(nums[-3:-1])',
    options: ['[4, 6]', '[2, 4, 6]', '[4, 6, 8]', '[6, 4]'],
    correctIdx: 0,
    explanation: 'Index -3 is 4 and index -1 is 8 (excluded), returning [4, 6].'
  },
  {
    id: 'sb-2',
    semester: 'Semester 1',
    module: 'Mathematics',
    formatLabel: 'LaTeX & Statements',
    prompt: 'Which statements hold for f(z) = |z|² on the complex plane?',
    options: [
      'Differentiable only at z = 0, nowhere analytic',
      'Analytic everywhere on ℂ',
      'Continuous only on the unit circle',
      'None of the above'
    ],
    correctIdx: 0,
    explanation: 'Cauchy–Riemann equations hold strictly at (0, 0), so f is differentiable only at the origin and analytic nowhere.'
  },
  {
    id: 'sb-3',
    semester: 'Semester 1',
    module: 'Material Science',
    formatLabel: 'Hard Conceptual',
    prompt: 'When pure iron transforms from BCC to FCC at 910°C, how does the coordination number change?',
    options: ['Increases from 8 to 12', 'Decreases from 12 to 8', 'Remains constant at 6', 'Increases from 6 to 8'],
    correctIdx: 0,
    explanation: 'BCC has a coordination number of 8, whereas close-packed FCC has a coordination number of 12.'
  },
  {
    id: 'sb-4',
    semester: 'Semester 1',
    module: 'Fluid Mechanics',
    formatLabel: 'Numeric Units',
    prompt: 'A liquid has dynamic viscosity 45 × 10⁻³ Ns/m² and density 900 kg/m³. What is its kinematic viscosity?',
    options: ['50 × 10⁻⁶ m²/s', '40.5 m²/s', '50 × 10⁻⁶ Ns/m²', '20 × 10⁻⁶ m²/s'],
    correctIdx: 0,
    explanation: 'ν = μ / ρ = (45 × 10⁻³) / 900 = 50 × 10⁻⁶ m²/s.'
  },
  {
    id: 'sb-5',
    semester: 'Semester 2',
    module: 'Electrical Engineering',
    formatLabel: 'Preview-Only Circuit',
    prompt: 'In an ideal series RLC circuit at resonance, the net reactive impedance equals:',
    options: ['0 Ω', 'R Ω', '2πfL Ω', '∞ Ω'],
    correctIdx: 0,
    explanation: 'At resonance XL = XC, so the imaginary impedance cancels to 0 Ω.'
  }
];

const MATH_TOOLBAR_SNIPPETS: Record<string, { label: string; latex: string }[]> = {
  Fraction: [
    { label: 'Fraction', latex: '\\frac{a}{b}' },
    { label: 'Display Fraction', latex: '\\dfrac{a}{b}' },
    { label: 'Partial Deriv', latex: '\\frac{\\partial u}{\\partial x}' }
  ],
  'Power/Root': [
    { label: 'Power', latex: 'x^{n}' },
    { label: 'Square Root', latex: '\\sqrt{x}' },
    { label: 'Nth Root', latex: '\\sqrt[n]{x}' }
  ],
  Greek: [
    { label: 'Alpha / Beta', latex: '\\alpha, \\beta' },
    { label: 'Omega', latex: '\\omega' },
    { label: 'Sigma / Pi', latex: '\\sigma, \\pi' }
  ],
  Integral: [
    { label: 'Definite Integral', latex: '\\int_{a}^{b} f(x)\\,dx' },
    { label: 'Summation', latex: '\\sum_{n=1}^{\\infty} a_n' },
    { label: 'Limit', latex: '\\lim_{x \\to 0} f(x)' }
  ],
  Matrix: [
    { label: '2×2 Matrix', latex: '\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}' },
    { label: 'Bracket Matrix', latex: '\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}' }
  ],
  Cases: [
    { label: 'Piecewise', latex: 'f(x) = \\begin{cases} x^2 & x \\ge 0 \\\\ -x & x < 0 \\end{cases}' },
    { label: 'Aligned', latex: '\\begin{aligned} a &= b + c \\\\ d &= e + f \\end{aligned}' }
  ]
};

// ============================================================================
// 3. SHARED UI PRIMITIVES (MORA DESIGN SYSTEM)
// ============================================================================

const MoraShieldLogo: React.FC = () => (
  <svg viewBox="0 0 36 36" className="w-8 h-8 flex-shrink-0" fill="none">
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

const StatusBadge: React.FC<{ status: 'published' | 'draft' | 'disabled' | 'active' }> = ({
  status
}) => {
  if (status === 'published' || status === 'active') {
    return (
      <span className="px-2.5 py-0.5 rounded-[54px] bg-[#EAFAEE] border border-[#D4F5DD] text-[10.5px] font-semibold text-[#009B2B] whitespace-nowrap">
        {status === 'published' ? 'Published' : 'Active'}
      </span>
    );
  }
  if (status === 'disabled') {
    return (
      <span className="px-2.5 py-0.5 rounded-[54px] bg-[#FFFCF4] border border-[#F9D25C] text-[10.5px] font-semibold text-[#926D00] whitespace-nowrap">
        Enforcement disabled
      </span>
    );
  }
  return (
    <span className="px-2.5 py-0.5 rounded-[54px] bg-[#FFFCF4] border border-[#F9D25C] text-[10.5px] font-semibold text-[#926D00] whitespace-nowrap">
      Draft
    </span>
  );
};

const MoraToggle: React.FC<{
  checked: boolean;
  onChange: (next: boolean) => void;
  ariaLabel: string;
}> = ({ checked, onChange, ariaLabel }) => (
  <button
    type="button"
    role="switch"
    aria-label={ariaLabel}
    aria-checked={checked}
    onClick={() => onChange(!checked)}
    className={`relative inline-flex h-6 w-11 flex-shrink-0 items-center rounded-full transition-colors cursor-pointer ${
      checked ? 'bg-[#2ac852]' : 'bg-[rgba(0,0,0,0.14)]'
    }`}
  >
    <span
      className="inline-block rounded-full bg-white shadow-xs transition-transform duration-200"
      style={{
        width: '18px',
        height: '18px',
        transform: checked ? 'translateX(23px)' : 'translateX(3px)'
      }}
    />
  </button>
);

const MoraCheckbox: React.FC<{
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
}> = ({ checked, onChange, label }) => (
  <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`w-4 h-4 rounded-[5px] border flex items-center justify-center transition-colors cursor-pointer flex-shrink-0 ${
        checked
          ? 'bg-[#2ac852] border-[#2ac852] text-white'
          : 'bg-white border-[rgba(0,0,0,0.22)] hover:border-[#140404]'
      }`}
    >
      {checked ? <Check className="w-3 h-3 stroke-[3]" /> : null}
    </button>
    <span className="text-xs sm:text-[13px] text-[#140404]">{label}</span>
  </label>
);

// ============================================================================
// 4. MAIN ADMIN CONSOLE COMPONENT
// ============================================================================

export const MoraAdmin: React.FC<MoraAdminProps> = ({
  initialTab = 'curriculum',
  onNavigateMain
}) => {
  const [activeTab, setActiveTab] = useState<AdminTabId>(initialTab);
  const [toast, setToast] = useState<{ msg: string; tone?: 'success' | 'info' | 'warning' } | null>(
    null
  );

  const showToast = (msg: string, tone: 'success' | 'info' | 'warning' = 'success') => {
    setToast({ msg, tone });
    setTimeout(() => {
      setToast((prev) => (prev?.msg === msg ? null : prev));
    }, 2600);
  };

  // --- SECURITY STATE ---
  const [mfaEnrolled, setMfaEnrolled] = useState<boolean>(false);
  const [showMfaModal, setShowMfaModal] = useState<boolean>(false);
  const [mfaCode, setMfaCode] = useState<string>('');

  // --- SAMPLE BANK STATE ---
  const [openSampleFolders, setOpenSampleFolders] = useState<Record<string, boolean>>({
    'Semester 1': true,
    'Semester 2': false
  });
  const [selectedSampleId, setSelectedSampleId] = useState<string | null>(null);
  const [sampleChoice, setSampleChoice] = useState<number | null>(null);
  const [sampleChecked, setSampleChecked] = useState<boolean>(false);

  // --- GLOBAL SETTINGS STATE ---
  const [examModeEnabled, setExamModeEnabled] = useState<boolean>(true);
  const [examUnitWise, setExamUnitWise] = useState<boolean>(true);
  const [examFullPapers, setExamFullPapers] = useState<boolean>(true);
  const [timerSetupEnabled, setTimerSetupEnabled] = useState<boolean>(false);
  const [questionFlagsEnabled, setQuestionFlagsEnabled] = useState<boolean>(true);
  const [publicLeaderboard, setPublicLeaderboard] = useState<boolean>(true);
  const [lbUnitPastPapers, setLbUnitPastPapers] = useState<boolean>(true);
  const [lbTargetQuiz, setLbTargetQuiz] = useState<boolean>(true);
  const [lbFullPapers, setLbFullPapers] = useState<boolean>(false);

  // --- CURRICULUM STATE ---
  const [semesters, setSemesters] = useState<CurriculumSemester[]>(INITIAL_SEMESTERS);
  const [modules, setModules] = useState<CurriculumModule[]>(INITIAL_MODULES);
  const [expandedSemesters, setExpandedSemesters] = useState<Record<string, boolean>>({
    'sem-1': false,
    'sem-3': true
  });
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({
    'sem-3_math': true
  });
  const [expandedSubLists, setExpandedSubLists] = useState<Record<string, boolean>>({
    'sem-3_math_units': true,
    allModules: true,
    sharedDepts: false
  });
  const [selectedInspector, setSelectedInspector] = useState<
    | null
    | { type: 'appearance'; semesterId: string; moduleId: string }
    | { type: 'edit-module'; moduleId: string }
    | { type: 'new-module' }
    | { type: 'new-semester' }
    | { type: 'unit'; moduleId: string; unitId: string }
  >(null);
  const [draftNewModName, setDraftNewModName] = useState<string>('');
  const [draftNewModCode, setDraftNewModCode] = useState<string>('');
  const [draftNewSemName, setDraftNewSemName] = useState<string>('');

  // --- CONTENT STUDIO STATE ---
  const [studioStep, setStudioStep] = useState<ContentStudioStep>(1);
  const [studioSemester, setStudioSemester] = useState<string>('sem-1');
  const [studioDept, setStudioDept] = useState<string>('Common / directly under semester');
  const [studioStream, setStudioStream] = useState<string>('Common / directly under department');
  const [studioModule, setStudioModule] = useState<string>('math');
  const [studioContentType, setStudioContentType] = useState<'unit' | 'paper'>('unit');
  const [studioUnit, setStudioUnit] = useState<string>('ma-u1');
  const [studioJson, setStudioJson] = useState<string>('');
  const [showMathToolbar, setShowMathToolbar] = useState<boolean>(false);
  const [mathToolbarCat, setMathToolbarCat] = useState<string>('Fraction');
  const [mathDisplayOwnLine, setMathDisplayOwnLine] = useState<boolean>(false);
  const [customLatex, setCustomLatex] = useState<string>('\\frac{a}{b}');
  const [showLocalRecovery, setShowLocalRecovery] = useState<boolean>(false);
  const [jsonValidationResult, setJsonValidationResult] = useState<string | null>(null);

  // --- JANUDA AYYA ADMIN STATE ---
  const [showAddModelForm, setShowAddModelForm] = useState<boolean>(false);
  const [models, setModels] = useState<JanudaModel[]>([]);
  const [newProvider, setNewProvider] = useState<JanudaModel['provider']>('Groq');
  const [newModelId, setNewModelId] = useState<string>('');
  const [newVision, setNewVision] = useState<boolean>(false);
  const [newAdvReasoning, setNewAdvReasoning] = useState<boolean>(false);
  const [newFreeVerified, setNewFreeVerified] = useState<boolean>(true);
  const [newEnabled, setNewEnabled] = useState<boolean>(true);
  const [newArchived, setNewArchived] = useState<boolean>(false);
  const [newRpm, setNewRpm] = useState<string>('30');
  const [newRpd, setNewRpd] = useState<string>('14400');
  const [newTpm, setNewTpm] = useState<string>('15000');
  const [newTpd, setNewTpd] = useState<string>('500000');
  const [newNeurons, setNewNeurons] = useState<string>('');
  const [dailyTurns, setDailyTurns] = useState<string>('10');
  const [dailyAdvTurns, setDailyAdvTurns] = useState<string>('1');
  const [lookupSource, setLookupSource] = useState<'Bundled' | 'Published'>('Bundled');
  const [lookupModuleKey, setLookupModuleKey] = useState<string>('');
  const [lookupQuestionId, setLookupQuestionId] = useState<string>('');
  const [lookupResult, setLookupResult] = useState<string | null>(null);

  const adminTabs: { id: AdminTabId; label: string }[] = [
    { id: 'statistics', label: 'Statistics' },
    { id: 'security', label: 'Security' },
    { id: 'sample-bank', label: 'Sample bank' },
    { id: 'settings', label: 'Settings' },
    { id: 'curriculum', label: 'Curriculum' },
    { id: 'content-studio', label: 'Content Studio' },
    { id: 'januda-ayya', label: 'Januda Ayya' }
  ];

  // Computed Content Studio ID prefix
  const activeStudioMod = modules.find((m) => m.id === studioModule);
  const generatedPrefix =
    studioSemester && activeStudioMod && (studioContentType === 'paper' || studioUnit)
      ? `${activeStudioMod.code.toLowerCase()}_${
          studioContentType === 'paper' ? 'pp_2026_' : `${studioUnit.replace(/[^a-z0-9]/gi, '')}_`
        }`
      : null;

  const handleInsertLatexIntoJson = () => {
    const wrapped = mathDisplayOwnLine ? `$$${customLatex}$$` : `$${customLatex}$`;
    setStudioJson((prev) => (prev ? `${prev} ${wrapped}` : wrapped));
    showToast('Inserted LaTeX expression into JSON.');
  };

  const handleValidateStudioJson = () => {
    if (!studioJson.trim()) {
      setJsonValidationResult('Paste a V2 JSON payload first before validating.');
      return;
    }
    try {
      const parsed = JSON.parse(studioJson);
      if (!parsed.questions || !Array.isArray(parsed.questions)) {
        setJsonValidationResult('Valid JSON, but missing top-level "questions" array.');
        return;
      }
      setJsonValidationResult(null);
      showToast(`Validated ${parsed.questions.length} questions — opening Guided Cropping.`);
      setStudioStep(4);
    } catch {
      setJsonValidationResult('Invalid JSON syntax. Check brackets, quotes, and escaped backslashes.');
    }
  };

  const handleSaveModel = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newModelId.trim()) {
      showToast('Enter a Model ID first.', 'warning');
      return;
    }
    const created: JanudaModel = {
      id: `mdl_${Date.now()}`,
      provider: newProvider,
      modelId: newModelId.trim(),
      visionSupport: newVision,
      advancedReasoning: newAdvReasoning,
      freeVerified: newFreeVerified,
      enabled: newEnabled,
      archived: newArchived,
      reqPerMin: newRpm,
      reqPerDay: newRpd,
      tokPerMin: newTpm,
      tokPerDay: newTpd,
      neuronsPerDay: newNeurons
    };
    setModels((prev) => [created, ...prev]);
    setNewModelId('');
    setShowAddModelForm(false);
    showToast(`Added ${created.provider} · ${created.modelId}.`);
  };

  return (
    <div
      className="min-h-screen bg-[#FFFFFF] text-[#140404] antialiased selection:bg-[#EAFAEE] selection:text-[#009B2B]"
      style={{
        fontFamily:
          '"Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
      }}
    >
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `
        }}
      />

      {/* Light-mode floating toast (consistent with MoraToastBadges) */}
      {toast ? (
        <div
          className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 pl-2 pr-4 py-2 rounded-[54px] bg-white text-[#140404] text-xs font-medium shadow-[0_8px_24px_rgba(20,4,4,0.08)] border-[1.5px] flex items-center gap-2.5 ${
            toast.tone === 'warning'
              ? 'border-[#F9D25C]'
              : toast.tone === 'info'
              ? 'border-[#2563EB]/30'
              : 'border-[#2ac852]/35'
          }`}
        >
          <span
            className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
              toast.tone === 'warning'
                ? 'bg-[#FFFCF4] text-[#926D00]'
                : toast.tone === 'info'
                ? 'bg-[#DBEAFE] text-[#1D4ED8]'
                : 'bg-[#EAFAEE] text-[#009B2B]'
            }`}
          >
            {toast.tone === 'warning' ? (
              <AlertCircle className="w-3.5 h-3.5" />
            ) : (
              <Check className="w-3 h-3 stroke-[3]" />
            )}
          </span>
          <span>{toast.msg}</span>
        </div>
      ) : null}

      {/* 1. TOP APPLICATION HEADER (Matches MORA Shell) */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[rgba(0,0,0,0.06)]">
        <div className="max-w-[1160px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-9">
            <button
              type="button"
              onClick={() => onNavigateMain?.('home')}
              className="flex items-center gap-2.5 cursor-pointer"
            >
              <MoraShieldLogo />
              <span className="font-serif text-2xl font-bold tracking-tight text-[#140404]">
                MORA
              </span>
            </button>

            <nav className="hidden md:flex items-center gap-7 h-16">
              {(
                [
                  { id: 'home', label: 'Home', icon: Home },
                  { id: 'modules', label: 'Modules', icon: Layers },
                  { id: 'you', label: 'You', icon: User },
                  { id: 'admin', label: 'Admin', icon: ShieldCheck }
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const isActive = tab.id === 'admin';
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => onNavigateMain?.(tab.id)}
                    className={`relative h-full flex items-center gap-2 text-sm font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'text-[#140404]'
                        : 'text-[rgba(0,0,0,0.52)] hover:text-[#140404]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                    {isActive ? (
                      <span className="absolute bottom-0 inset-x-0 h-[2.5px] bg-[#140404]" />
                    ) : null}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => showToast('MORA PWA install prompt ready.', 'info')}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-[54px] border border-[rgba(0,0,0,0.12)] hover:border-[#140404] text-xs font-medium text-[#140404] transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Install</span>
            </button>
            <button
              type="button"
              onClick={() => showToast('Admin menu opened.', 'info')}
              className="w-9 h-9 rounded-full border border-[rgba(0,0,0,0.1)] hover:border-[#140404] flex items-center justify-center text-[#140404] transition-colors cursor-pointer"
              aria-label="Menu"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* 2. ADMIN WORKSPACE CONTAINER */}
      <main className="max-w-[1160px] mx-auto px-6 pt-6 pb-24">
        {/* Left-Aligned Underlined Admin Sub-Navigation (Exact 7 tabs from video) */}
        <div className="border-b border-[rgba(0,0,0,0.08)] mb-8">
          <div className="flex items-center gap-6 sm:gap-7 overflow-x-auto no-scrollbar">
            {adminTabs.map((t) => {
              const isActive = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`relative pb-3.5 text-[13.5px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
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

        {/* =================================================================
            TAB 1: STATISTICS
        ================================================================= */}
        {activeTab === 'statistics' ? (
          <div className="space-y-7">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h1 className="text-[26px] font-medium tracking-[-0.5px] text-[#140404]">
                  Statistics
                </h1>
                <p className="text-xs sm:text-sm text-[rgba(0,0,0,0.52)] mt-1">
                  Live student activity, question volume, and module engagement across UoM batches.
                </p>
              </div>
              <button
                type="button"
                onClick={() => showToast('Statistics refreshed.')}
                className="self-start sm:self-center px-4 py-2 rounded-[54px] bg-white border border-[rgba(0,0,0,0.12)] hover:border-[#140404] text-xs font-medium text-[#140404] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Refresh</span>
              </button>
            </div>

            {/* 4 Clean Editorial KPI Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Active students (7d)', value: '342', delta: '+18% vs last wk', icon: Users, color: '#009B2B', bg: '#EAFAEE' },
                { label: 'Questions answered', value: '18,420', delta: '2,630 today', icon: Zap, color: '#D7A613', bg: '#FFFCF4' },
                { label: 'Average accuracy', value: '67.4%', delta: 'Topics 71% · Papers 62%', icon: BarChart3, color: '#2563EB', bg: '#DBEAFE' },
                { label: 'Januda Ayya turns', value: '1,128', delta: '98.4% success rate', icon: Sparkles, color: '#9D62FF', bg: '#F5F0FF' }
              ].map((kpi) => {
                const Icon = kpi.icon;
                return (
                  <div
                    key={kpi.label}
                    className="bg-white rounded-[22px] border border-[rgba(0,0,0,0.08)] p-5 flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-[rgba(0,0,0,0.52)]">{kpi.label}</span>
                      <span
                        className="w-8 h-8 rounded-xl flex items-center justify-center"
                        style={{ backgroundColor: kpi.bg, color: kpi.color }}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                    </div>
                    <div>
                      <div className="text-2xl font-medium tracking-[-0.5px] text-[#140404] tabular-nums">
                        {kpi.value}
                      </div>
                      <div className="text-[11px] text-[rgba(0,0,0,0.48)] mt-0.5 tabular-nums">
                        {kpi.delta}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Module Activity Breakdown */}
            <section className="bg-white rounded-[24px] border border-[rgba(0,0,0,0.08)] overflow-hidden">
              <div className="px-6 py-4 border-b border-[rgba(0,0,0,0.06)] flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-medium text-[#140404]">Module engagement</h2>
                  <p className="text-xs text-[rgba(0,0,0,0.48)] mt-0.5">
                    Attempts and rolling accuracy across Semester 1 modules
                  </p>
                </div>
                <span className="text-[11px] font-medium px-2.5 py-1 rounded-[54px] bg-[#F8F8F8] text-[rgba(0,0,0,0.55)]">
                  Last 30 days
                </span>
              </div>
              <div className="divide-y divide-[rgba(0,0,0,0.06)]">
                {[
                  { code: 'CS1033', name: 'Computer Science', attempts: '5,410', acc: 76, hex: '#9D62FF' },
                  { code: 'MA1014', name: 'Mathematics', attempts: '4,890', acc: 64, hex: '#E55F45' },
                  { code: 'MT1022', name: 'Material Science', attempts: '3,620', acc: 68, hex: '#15B441' },
                  { code: 'CE1023', name: 'Fluid Mechanics', attempts: '2,740', acc: 61, hex: '#2563EB' },
                  { code: 'ME1033', name: 'Mechanics', attempts: '1,760', acc: 70, hex: '#D7A613' }
                ].map((row) => (
                  <div
                    key={row.code}
                    className="px-6 py-4 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center hover:bg-[#FAFAFA] transition-colors"
                  >
                    <div className="sm:col-span-4">
                      <div className="text-sm font-medium text-[#140404]">{row.name}</div>
                      <div className="text-[11px] text-[rgba(0,0,0,0.45)]">{row.code}</div>
                    </div>
                    <div className="sm:col-span-5">
                      <div className="h-2 w-full bg-[#F2F2F2] rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${row.acc}%`, backgroundColor: row.hex }}
                        />
                      </div>
                    </div>
                    <div className="sm:col-span-3 flex items-center justify-between sm:justify-end gap-5 text-xs tabular-nums">
                      <span className="text-[rgba(0,0,0,0.52)]">{row.attempts} Qs</span>
                      <span className="font-medium text-[#140404] w-10 text-right">{row.acc}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        ) : null}

        {/* =================================================================
            TAB 2: SECURITY (Exact structure from video)
        ================================================================= */}
        {activeTab === 'security' ? (
          <div className="space-y-7">
            <div>
              <h1 className="text-[26px] font-medium tracking-[-0.5px] text-[#140404]">
                Security
              </h1>
              <p className="text-xs sm:text-sm text-[rgba(0,0,0,0.52)] mt-1">
                Manage authenticator access and review the backend policy.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              {/* Left Card: Authenticator */}
              <section className="lg:col-span-6 bg-white rounded-[24px] border border-[rgba(0,0,0,0.08)] p-6 space-y-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-base font-medium text-[#140404]">Authenticator</h2>
                    <p className="text-xs text-[rgba(0,0,0,0.52)] mt-1">
                      Use an authenticator app for a second verification step.
                    </p>
                  </div>
                  <div className="w-9 h-9 rounded-xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.06)] flex items-center justify-center text-[#140404]">
                    <Lock className="w-4 h-4" />
                  </div>
                </div>

                <div className="rounded-2xl bg-[#FAFAFA] border border-[rgba(0,0,0,0.06)] px-4 py-3.5 text-xs text-[rgba(0,0,0,0.65)]">
                  {mfaEnrolled ? (
                    <span className="inline-flex items-center gap-2 text-[#009B2B] font-medium">
                      <CheckCircle2 className="w-4 h-4" />
                      Authenticator app enrolled and active.
                    </span>
                  ) : (
                    'No authenticator enrolled yet.'
                  )}
                </div>

                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => {
                      if (mfaEnrolled) {
                        setMfaEnrolled(false);
                        showToast('Authenticator removed.', 'warning');
                      } else {
                        setShowMfaModal(true);
                      }
                    }}
                    className={`px-5 py-2.5 rounded-[54px] text-xs font-medium transition-all cursor-pointer ${
                      mfaEnrolled
                        ? 'bg-white border border-[rgba(0,0,0,0.14)] hover:border-[#C43939] hover:text-[#C43939] text-[#140404]'
                        : 'bg-[#140404] hover:opacity-90 text-white'
                    }`}
                  >
                    {mfaEnrolled ? 'Remove authenticator' : 'Add authenticator'}
                  </button>
                  <p className="text-[11.5px] text-[rgba(0,0,0,0.48)]">
                    Enrollment signs out other sessions after verification.
                  </p>
                </div>
              </section>

              {/* Right Column: Backend Policy + Recovery & Status */}
              <div className="lg:col-span-6 space-y-5">
                <section className="bg-white rounded-[24px] border border-[rgba(0,0,0,0.08)] p-6 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-base font-medium text-[#140404]">Backend policy</h2>
                    <StatusBadge status="disabled" />
                  </div>
                  <p className="text-xs text-[rgba(0,0,0,0.55)] leading-relaxed">
                    Backend enforcement is disabled. Enrollment alone does not enforce admin MFA.
                  </p>
                </section>

                <section className="bg-white rounded-[24px] border border-[rgba(0,0,0,0.08)] p-6 space-y-4">
                  <h2 className="text-base font-medium text-[#140404]">Recovery and status</h2>
                  <div className="space-y-2.5 text-xs text-[rgba(0,0,0,0.58)] leading-relaxed">
                    <p>
                      Keep secure backup access to your authenticator. Password reset does not remove MFA.
                    </p>
                    <p>
                      Before enforcement, confirm that a secured Supabase project owner can recover access. The app has no recovery bypass.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => showToast('Security status is up to date.')}
                    className="px-4 py-2 rounded-[54px] bg-white border border-[rgba(0,0,0,0.12)] hover:border-[#140404] text-xs font-medium text-[#140404] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Refresh security status</span>
                  </button>
                </section>
              </div>
            </div>
          </div>
        ) : null}

        {/* =================================================================
            TAB 3: SAMPLE BANK (Exact 2-pane interactive preview from video)
        ================================================================= */}
        {activeTab === 'sample-bank' ? (
          <div className="space-y-7">
            <div>
              <h1 className="text-[26px] font-medium tracking-[-0.5px] text-[#140404]">
                Sample bank
              </h1>
              <p className="text-xs sm:text-sm text-[rgba(0,0,0,0.52)] mt-1">
                A practice workspace for testing question formats. Made-up questions only — answers are never saved.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Pane: Browse samples */}
              <section className="lg:col-span-4 bg-white rounded-[24px] border border-[rgba(0,0,0,0.08)] p-5 space-y-4">
                <div>
                  <h2 className="text-sm font-medium text-[#140404]">Browse samples</h2>
                  <p className="text-xs text-[rgba(0,0,0,0.5)] mt-1 leading-relaxed">
                    Open folders, then choose a question. Shared modules use the same samples.
                  </p>
                </div>

                <div className="space-y-2">
                  {(['Semester 1', 'Semester 2'] as const).map((semName) => {
                    const semItems = SAMPLE_QUESTIONS.filter((q) => q.semester === semName);
                    const isOpen = Boolean(openSampleFolders[semName]);
                    return (
                      <div
                        key={semName}
                        className="rounded-2xl border border-[rgba(0,0,0,0.07)] overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setOpenSampleFolders((prev) => ({ ...prev, [semName]: !prev[semName] }))
                          }
                          className="w-full px-3.5 py-2.5 bg-[#FAFAFA] hover:bg-[#F4F4F4] flex items-center justify-between text-xs font-medium text-[#140404] transition-colors cursor-pointer"
                        >
                          <span className="inline-flex items-center gap-2">
                            {isOpen ? (
                              <ChevronDown className="w-3.5 h-3.5 text-[rgba(0,0,0,0.5)]" />
                            ) : (
                              <ChevronRight className="w-3.5 h-3.5 text-[rgba(0,0,0,0.5)]" />
                            )}
                            <span>
                              {semName} ({semItems.length} {semItems.length === 1 ? 'sample' : 'samples'})
                            </span>
                          </span>
                        </button>

                        {isOpen ? (
                          <div className="divide-y divide-[rgba(0,0,0,0.05)] bg-white">
                            {semItems.map((sq) => {
                              const active = selectedSampleId === sq.id;
                              return (
                                <button
                                  key={sq.id}
                                  type="button"
                                  onClick={() => {
                                    setSelectedSampleId(sq.id);
                                    setSampleChoice(null);
                                    setSampleChecked(false);
                                  }}
                                  className={`w-full text-left px-4 py-2.5 transition-colors cursor-pointer ${
                                    active ? 'bg-[#EAFAEE]/70' : 'hover:bg-[#FAFAFA]'
                                  }`}
                                >
                                  <div className="text-xs font-medium text-[#140404] flex items-center justify-between gap-2">
                                    <span>{sq.module}</span>
                                    <span className="text-[10px] px-2 py-0.5 rounded-[54px] bg-[#F5F5F5] text-[rgba(0,0,0,0.55)]">
                                      {sq.formatLabel}
                                    </span>
                                  </div>
                                  <p className="text-[11px] text-[rgba(0,0,0,0.5)] truncate mt-0.5">
                                    {sq.prompt}
                                  </p>
                                </button>
                              );
                            })}
                          </div>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Right Pane: Try a sample question */}
              <section className="lg:col-span-8 bg-white rounded-[24px] border border-[rgba(0,0,0,0.08)] p-6 sm:p-7 min-h-[300px]">
                {(() => {
                  const activeSample = SAMPLE_QUESTIONS.find((s) => s.id === selectedSampleId);
                  if (!activeSample) {
                    return (
                      <div className="h-full flex flex-col justify-center py-6 space-y-2">
                        <h2 className="text-base font-medium text-[#140404]">
                          Try a sample question
                        </h2>
                        <p className="text-xs sm:text-sm text-[rgba(0,0,0,0.55)] leading-relaxed max-w-lg">
                          Choose a sample question from the folders. Answer, check and reset here without changing any quiz progress. Preview-only formats remain separate from live quizzes.
                        </p>
                      </div>
                    );
                  }

                  const isCorrect = sampleChoice === activeSample.correctIdx;

                  return (
                    <div className="space-y-5">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[rgba(0,0,0,0.06)]">
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-[54px] bg-[#EAFAEE] text-[#009B2B] text-[11px] font-medium">
                            {activeSample.module}
                          </span>
                          <span className="px-2.5 py-0.5 rounded-[54px] bg-[#F8F8F8] border border-[rgba(0,0,0,0.07)] text-[11px] text-[rgba(0,0,0,0.6)]">
                            {activeSample.formatLabel}
                          </span>
                        </div>
                        <span className="text-[11px] text-[rgba(0,0,0,0.45)]">
                          Sandbox · Progress not saved
                        </span>
                      </div>

                      <h3 className="text-base sm:text-lg font-medium text-[#140404] leading-snug">
                        {activeSample.prompt}
                      </h3>

                      {activeSample.code ? (
                        <pre className="rounded-2xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] p-4 font-mono text-xs sm:text-[13px] text-[#140404] overflow-x-auto">
                          {activeSample.code}
                        </pre>
                      ) : null}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {activeSample.options.map((opt, idx) => {
                          const picked = sampleChoice === idx;
                          const rightOpt = idx === activeSample.correctIdx;
                          let cls =
                            'bg-white border-[rgba(0,0,0,0.12)] hover:border-[#140404] text-[#140404]';
                          if (sampleChecked && rightOpt) {
                            cls = 'bg-[#EAFAEE] border-[#2ac852] text-[#140404]';
                          } else if (sampleChecked && picked && !rightOpt) {
                            cls = 'bg-[#FFFCF4] border-[#F9D25C] text-[#140404]';
                          } else if (picked) {
                            cls = 'bg-[#F5F0FF] border-[#9D62FF] text-[#140404]';
                          }
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => {
                                if (!sampleChecked) setSampleChoice(idx);
                              }}
                              className={`px-4 py-3 rounded-2xl border-[1.5px] text-left text-xs sm:text-sm flex items-center gap-3 transition-all cursor-pointer ${cls}`}
                            >
                              <span className="w-6 h-6 rounded-lg bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] text-xs font-medium flex items-center justify-center flex-shrink-0">
                                {String.fromCharCode(65 + idx)}
                              </span>
                              <span>{opt}</span>
                            </button>
                          );
                        })}
                      </div>

                      {sampleChecked ? (
                        <div
                          className={`rounded-2xl p-4 border text-xs leading-relaxed ${
                            isCorrect
                              ? 'bg-[#EAFAEE]/70 border-[#D4F5DD] text-[#140404]'
                              : 'bg-[#FFFCF4] border-[#F9D25C] text-[#140404]'
                          }`}
                        >
                          <strong className="font-semibold">
                            {isCorrect ? 'Correct! ' : 'Not quite. '}
                          </strong>
                          {activeSample.explanation}
                        </div>
                      ) : null}

                      <div className="flex items-center gap-2.5 pt-2">
                        <button
                          type="button"
                          disabled={sampleChoice === null || sampleChecked}
                          onClick={() => setSampleChecked(true)}
                          className={`px-6 py-2.5 rounded-[54px] text-xs font-medium transition-all ${
                            sampleChoice !== null && !sampleChecked
                              ? 'bg-[#140404] hover:opacity-90 text-white cursor-pointer'
                              : 'bg-[rgba(0,0,0,0.06)] text-[rgba(0,0,0,0.35)] cursor-not-allowed'
                          }`}
                        >
                          Check answer
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setSampleChoice(null);
                            setSampleChecked(false);
                          }}
                          className="px-4 py-2.5 rounded-[54px] bg-white border border-[rgba(0,0,0,0.12)] hover:border-[#140404] text-xs font-medium text-[#140404] inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Reset</span>
                        </button>
                      </div>
                    </div>
                  );
                })()}
              </section>
            </div>
          </div>
        ) : null}

        {/* =================================================================
            TAB 4: ADMIN GLOBAL SETTINGS (Exact 2-column cards from video)
        ================================================================= */}
        {activeTab === 'settings' ? (
          <div className="space-y-7">
            <div>
              <h1 className="text-[26px] font-medium tracking-[-0.5px] text-[#140404]">
                Settings
              </h1>
              <p className="text-xs sm:text-sm text-[rgba(0,0,0,0.52)] mt-1">
                Changes apply immediately for all users.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              {/* Left Column: Quiz experience */}
              <section className="lg:col-span-6 bg-white rounded-[24px] border border-[rgba(0,0,0,0.08)] p-6 divide-y divide-[rgba(0,0,0,0.06)]">
                <h2 className="text-base font-medium text-[#140404] pb-4">Quiz experience</h2>

                <div className="py-4 flex items-start justify-between gap-4">
                  <div>
                    <div className="text-sm font-medium text-[#140404]">Exam Mode</div>
                    <p className="text-xs text-[rgba(0,0,0,0.52)] mt-0.5 leading-relaxed">
                      Show the Practice / Exam mode picker before starting a past paper quiz
                    </p>
                  </div>
                  <MoraToggle
                    checked={examModeEnabled}
                    ariaLabel="Toggle Exam Mode"
                    onChange={(v) => {
                      setExamModeEnabled(v);
                      showToast(`Exam Mode ${v ? 'enabled' : 'disabled'} for all users.`);
                    }}
                  />
                </div>

                <div className="py-4 space-y-2.5">
                  <div>
                    <div className="text-sm font-medium text-[#140404]">Exam Mode applies to</div>
                    <p className="text-xs text-[rgba(0,0,0,0.52)] mt-0.5">
                      Which quiz types offer the exam option
                    </p>
                  </div>
                  <div className="flex flex-col gap-2 pt-1">
                    <MoraCheckbox
                      checked={examUnitWise}
                      label="Unit-wise Past Papers"
                      onChange={(v) => {
                        setExamUnitWise(v);
                        showToast('Updated Exam Mode scope.');
                      }}
                    />
                    <MoraCheckbox
                      checked={examFullPapers}
                      label="Full Papers"
                      onChange={(v) => {
                        setExamFullPapers(v);
                        showToast('Updated Exam Mode scope.');
                      }}
                    />
                  </div>
                </div>

                <div className="py-4 flex items-start justify-between gap-4">
                  <div>
                    <div className="text-sm font-medium text-[#140404]">Timer Setup</div>
                    <p className="text-xs text-[rgba(0,0,0,0.52)] mt-0.5 leading-relaxed">
                      Show the timer picker before quiz starts. Disable this for instant quiz starts.
                    </p>
                  </div>
                  <MoraToggle
                    checked={timerSetupEnabled}
                    ariaLabel="Toggle Timer Setup"
                    onChange={(v) => {
                      setTimerSetupEnabled(v);
                      showToast(`Timer Setup ${v ? 'enabled' : 'disabled'}.`);
                    }}
                  />
                </div>

                <div className="pt-4 flex items-start justify-between gap-4">
                  <div>
                    <div className="text-sm font-medium text-[#140404]">Question Flags</div>
                    <p className="text-xs text-[rgba(0,0,0,0.52)] mt-0.5 leading-relaxed">
                      Allow users to flag questions for later review
                    </p>
                  </div>
                  <MoraToggle
                    checked={questionFlagsEnabled}
                    ariaLabel="Toggle Question Flags"
                    onChange={(v) => {
                      setQuestionFlagsEnabled(v);
                      showToast(`Question Flags ${v ? 'enabled' : 'disabled'}.`);
                    }}
                  />
                </div>
              </section>

              {/* Right Column: Leaderboard + Smart Practice (Read-only) */}
              <div className="lg:col-span-6 space-y-5">
                <section className="bg-white rounded-[24px] border border-[rgba(0,0,0,0.08)] p-6 divide-y divide-[rgba(0,0,0,0.06)]">
                  <h2 className="text-base font-medium text-[#140404] pb-4">Leaderboard</h2>

                  <div className="py-4 flex items-start justify-between gap-4">
                    <div>
                      <div className="text-sm font-medium text-[#140404]">Public Leaderboard</div>
                      <p className="text-xs text-[rgba(0,0,0,0.52)] mt-0.5">
                        Show leaderboard to all users (including guests)
                      </p>
                    </div>
                    <MoraToggle
                      checked={publicLeaderboard}
                      ariaLabel="Toggle Public Leaderboard"
                      onChange={(v) => {
                        setPublicLeaderboard(v);
                        showToast(`Public Leaderboard ${v ? 'visible' : 'hidden'}.`);
                      }}
                    />
                  </div>

                  <div className="pt-4 space-y-2.5">
                    <div>
                      <div className="text-sm font-medium text-[#140404]">
                        Overall leaderboard counts
                      </div>
                      <p className="text-xs text-[rgba(0,0,0,0.52)] mt-0.5 leading-relaxed">
                        Full Papers are excluded by default. The separate Past Paper Accuracy board always uses unit-wise past paper quizzes.
                      </p>
                    </div>
                    <div className="flex flex-col gap-2 pt-1">
                      <MoraCheckbox
                        checked={lbUnitPastPapers}
                        label="Unit-wise Past Papers"
                        onChange={(v) => {
                          setLbUnitPastPapers(v);
                          showToast('Updated leaderboard calculation.');
                        }}
                      />
                      <MoraCheckbox
                        checked={lbTargetQuiz}
                        label="Target Quiz"
                        onChange={(v) => {
                          setLbTargetQuiz(v);
                          showToast('Updated leaderboard calculation.');
                        }}
                      />
                      <MoraCheckbox
                        checked={lbFullPapers}
                        label="Full Papers"
                        onChange={(v) => {
                          setLbFullPapers(v);
                          showToast('Updated leaderboard calculation.');
                        }}
                      />
                    </div>
                  </div>
                </section>

                <section className="bg-white rounded-[24px] border border-[rgba(0,0,0,0.08)] p-6 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-base font-medium text-[#140404]">Smart Practice</h2>
                    <span className="px-2.5 py-0.5 rounded-[54px] bg-[#F5F5F5] border border-[rgba(0,0,0,0.07)] text-[10.5px] font-medium text-[rgba(0,0,0,0.55)]">
                      Read-only
                    </span>
                  </div>
                  <p className="text-xs text-[rgba(0,0,0,0.58)] leading-relaxed">
                    Wrong answers add 2 difficulty points, up to 10. Correct answers reduce difficulty by 30%. Priority is 1 + difficulty; unseen questions have priority 5. Mistake history is retained.
                  </p>
                </section>
              </div>
            </div>
          </div>
        ) : null}

        {/* =================================================================
            TAB 5: CURRICULUM (Tree Explorer + Right Inspector from video)
        ================================================================= */}
        {activeTab === 'curriculum' ? (
          <div className="space-y-7">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h1 className="text-[26px] font-medium tracking-[-0.5px] text-[#140404]">
                  Curriculum
                </h1>
                <p className="text-xs sm:text-sm text-[rgba(0,0,0,0.52)] mt-1">
                  Manage semester structure, shared modules and where they appear.
                </p>
              </div>
              <button
                type="button"
                onClick={() => showToast('Curriculum tree synced.')}
                className="self-start sm:self-center px-4 py-2 rounded-[54px] bg-white border border-[rgba(0,0,0,0.12)] hover:border-[#140404] text-xs font-medium text-[#140404] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Retry / refresh</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Tree Browser */}
              <section className="lg:col-span-5 bg-white rounded-[24px] border border-[rgba(0,0,0,0.08)] p-5 space-y-4">
                <h2 className="text-sm font-medium text-[#140404]">Browse curriculum</h2>

                {/* Semesters */}
                <div className="space-y-2.5">
                  {semesters.map((sem) => {
                    const semOpen = Boolean(expandedSemesters[sem.id]);
                    const semModules = sem.moduleIds
                      .map((mid) => modules.find((m) => m.id === mid))
                      .filter((m): m is CurriculumModule => Boolean(m));

                    return (
                      <div
                        key={sem.id}
                        className="rounded-2xl border border-[rgba(0,0,0,0.07)] overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedSemesters((prev) => ({ ...prev, [sem.id]: !prev[sem.id] }))
                          }
                          className="w-full px-3.5 py-2.5 bg-[#FAFAFA] hover:bg-[#F3F3F3] flex items-center justify-between gap-2 transition-colors cursor-pointer"
                        >
                          <span className="inline-flex items-center gap-2 text-xs font-medium text-[#140404]">
                            {semOpen ? (
                              <ChevronDown className="w-3.5 h-3.5 text-[rgba(0,0,0,0.45)]" />
                            ) : (
                              <ChevronRight className="w-3.5 h-3.5 text-[rgba(0,0,0,0.45)]" />
                            )}
                            <span>{sem.name}</span>
                          </span>
                          <StatusBadge status={sem.status} />
                        </button>

                        {semOpen ? (
                          <div className="p-3.5 space-y-3 bg-white border-t border-[rgba(0,0,0,0.06)]">
                            <div className="text-[11px] text-[rgba(0,0,0,0.48)]">
                              {sem.name} [{sem.status}]
                            </div>

                            {/* Modules inside semester */}
                            <div className="space-y-2">
                              {semModules.map((mod) => {
                                const modKey = `${sem.id}_${mod.id}`;
                                const modOpen = Boolean(expandedModules[modKey]);
                                const unitsOpen = Boolean(expandedSubLists[`${modKey}_units`]);
                                const papersOpen = Boolean(expandedSubLists[`${modKey}_papers`]);

                                return (
                                  <div
                                    key={modKey}
                                    className="rounded-xl border border-[rgba(0,0,0,0.07)] p-2.5 space-y-2"
                                  >
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setExpandedModules((prev) => ({
                                          ...prev,
                                          [modKey]: !prev[modKey]
                                        }))
                                      }
                                      className="w-full flex items-center justify-between gap-2 text-xs font-medium text-[#140404] cursor-pointer"
                                    >
                                      <span className="inline-flex items-center gap-1.5">
                                        {modOpen ? (
                                          <ChevronDown className="w-3.5 h-3.5 text-[rgba(0,0,0,0.45)]" />
                                        ) : (
                                          <ChevronRight className="w-3.5 h-3.5 text-[rgba(0,0,0,0.45)]" />
                                        )}
                                        <span>{mod.name}</span>
                                      </span>
                                      <StatusBadge status={mod.status} />
                                    </button>

                                    {modOpen ? (
                                      <div className="pl-4 space-y-2.5 pt-1">
                                        <div className="flex flex-wrap items-center gap-1.5">
                                          <button
                                            type="button"
                                            onClick={() =>
                                              setSelectedInspector({
                                                type: 'appearance',
                                                semesterId: sem.id,
                                                moduleId: mod.id
                                              })
                                            }
                                            className="px-2.5 py-1 rounded-[54px] bg-[#F8F8F8] hover:bg-[#140404] hover:text-white text-[11px] font-medium text-[#140404] transition-colors cursor-pointer"
                                          >
                                            Manage appearance
                                          </button>
                                          <button
                                            type="button"
                                            onClick={() =>
                                              setSelectedInspector({
                                                type: 'edit-module',
                                                moduleId: mod.id
                                              })
                                            }
                                            className="px-2.5 py-1 rounded-[54px] bg-[#F8F8F8] hover:bg-[#140404] hover:text-white text-[11px] font-medium text-[#140404] transition-colors cursor-pointer"
                                          >
                                            Edit shared module
                                          </button>
                                        </div>

                                        {/* Units */}
                                        <div>
                                          <button
                                            type="button"
                                            onClick={() =>
                                              setExpandedSubLists((prev) => ({
                                                ...prev,
                                                [`${modKey}_units`]: !prev[`${modKey}_units`]
                                              }))
                                            }
                                            className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-[rgba(0,0,0,0.72)] hover:text-[#140404] cursor-pointer"
                                          >
                                            {unitsOpen ? (
                                              <ChevronDown className="w-3 h-3" />
                                            ) : (
                                              <ChevronRight className="w-3 h-3" />
                                            )}
                                            <span>Units ({mod.units.length})</span>
                                          </button>
                                          {unitsOpen ? (
                                            <div className="pl-4 mt-1.5 space-y-1">
                                              {mod.units.map((u) => (
                                                <button
                                                  key={u.id}
                                                  type="button"
                                                  onClick={() =>
                                                    setSelectedInspector({
                                                      type: 'unit',
                                                      moduleId: mod.id,
                                                      unitId: u.id
                                                    })
                                                  }
                                                  className="block w-full text-left px-2 py-1 rounded-lg hover:bg-[#F8F8F8] text-[11.5px] text-[rgba(0,0,0,0.72)] cursor-pointer"
                                                >
                                                  {u.name}{' '}
                                                  <span className="text-[rgba(0,0,0,0.42)]">
                                                    [{u.status}]
                                                  </span>
                                                </button>
                                              ))}
                                              <button
                                                type="button"
                                                onClick={() => {
                                                  const nextId = `u_${Date.now()}`;
                                                  setModules((prev) =>
                                                    prev.map((m) =>
                                                      m.id === mod.id
                                                        ? {
                                                            ...m,
                                                            units: [
                                                              ...m.units,
                                                              {
                                                                id: nextId,
                                                                name: `New Unit ${m.units.length + 1}`,
                                                                status: 'draft',
                                                                questionCount: 0
                                                              }
                                                            ]
                                                          }
                                                        : m
                                                    )
                                                  );
                                                  showToast(`Added draft unit to ${mod.name}.`);
                                                }}
                                                className="mt-1 px-2.5 py-1 rounded-[54px] border border-[rgba(0,0,0,0.12)] hover:border-[#140404] text-[11px] font-medium text-[#140404] inline-flex items-center gap-1 cursor-pointer"
                                              >
                                                <Plus className="w-3 h-3" />
                                                <span>New unit</span>
                                              </button>
                                            </div>
                                          ) : null}
                                        </div>

                                        {/* Past papers */}
                                        <div>
                                          <button
                                            type="button"
                                            onClick={() =>
                                              setExpandedSubLists((prev) => ({
                                                ...prev,
                                                [`${modKey}_papers`]: !prev[`${modKey}_papers`]
                                              }))
                                            }
                                            className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-[rgba(0,0,0,0.72)] hover:text-[#140404] cursor-pointer"
                                          >
                                            {papersOpen ? (
                                              <ChevronDown className="w-3 h-3" />
                                            ) : (
                                              <ChevronRight className="w-3 h-3" />
                                            )}
                                            <span>Past papers ({mod.pastPapers.length})</span>
                                          </button>
                                          {papersOpen ? (
                                            <div className="pl-4 mt-1 space-y-1">
                                              {mod.pastPapers.map((p) => (
                                                <div
                                                  key={p.id}
                                                  className="text-[11.5px] text-[rgba(0,0,0,0.62)] py-0.5"
                                                >
                                                  {p.title}{' '}
                                                  <span className="text-[rgba(0,0,0,0.4)]">
                                                    [{p.status}]
                                                  </span>
                                                </div>
                                              ))}
                                            </div>
                                          ) : null}
                                        </div>
                                      </div>
                                    ) : null}
                                  </div>
                                );
                              })}
                            </div>

                            {/* Semester-level actions */}
                            <div className="flex flex-wrap items-center gap-2 pt-1">
                              <button
                                type="button"
                                onClick={() =>
                                  showToast(`Opened module placement picker for ${sem.name}.`, 'info')
                                }
                                className="px-3 py-1 rounded-[54px] border border-[rgba(0,0,0,0.12)] hover:border-[#140404] text-[11px] font-medium text-[#140404] cursor-pointer"
                              >
                                Place existing module
                              </button>
                              <button
                                type="button"
                                onClick={() => showToast(`Link department to ${sem.name}.`, 'info')}
                                className="px-3 py-1 rounded-[54px] border border-[rgba(0,0,0,0.12)] hover:border-[#140404] text-[11px] font-medium text-[#140404] cursor-pointer"
                              >
                                Link department
                              </button>
                            </div>

                            {sem.departments.length > 0 ? (
                              <div className="pt-1 border-t border-[rgba(0,0,0,0.05)] space-y-1">
                                {sem.departments.map((dept) => (
                                  <div
                                    key={dept}
                                    className="text-[11.5px] text-[rgba(0,0,0,0.6)] flex items-center gap-1.5"
                                  >
                                    <ChevronRight className="w-3 h-3 text-[rgba(0,0,0,0.35)]" />
                                    <span>{dept}</span>
                                  </div>
                                ))}
                              </div>
                            ) : null}
                          </div>
                        ) : null}
                      </div>
                    );
                  })}
                </div>

                {/* All Modules Collapsible List */}
                <div className="pt-2 border-t border-[rgba(0,0,0,0.06)] space-y-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedSubLists((prev) => ({ ...prev, allModules: !prev.allModules }))
                    }
                    className="w-full flex items-center justify-between text-xs font-medium text-[#140404] cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      {expandedSubLists.allModules ? (
                        <ChevronDown className="w-3.5 h-3.5 text-[rgba(0,0,0,0.45)]" />
                      ) : (
                        <ChevronRight className="w-3.5 h-3.5 text-[rgba(0,0,0,0.45)]" />
                      )}
                      <span>All modules ({modules.length})</span>
                    </span>
                  </button>

                  {expandedSubLists.allModules ? (
                    <div className="space-y-2 pl-2">
                      <button
                        type="button"
                        onClick={() => setSelectedInspector({ type: 'new-module' })}
                        className="px-3 py-1 rounded-[54px] bg-[#F8F8F8] hover:bg-[#140404] hover:text-white text-[11px] font-medium text-[#140404] inline-flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                        <span>New module</span>
                      </button>

                      <div className="space-y-1">
                        {modules.map((m) => (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() =>
                              setSelectedInspector({ type: 'edit-module', moduleId: m.id })
                            }
                            className="w-full text-left px-2.5 py-2 rounded-xl hover:bg-[#F8F8F8] transition-colors cursor-pointer"
                          >
                            <div className="text-xs font-medium text-[#140404]">
                              {m.name}{' '}
                              <span className="font-normal text-[rgba(0,0,0,0.48)]">
                                [{m.status}] — Shared · {m.contentSource}
                              </span>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>

                {/* Shared departments & New semester */}
                <div className="pt-2 border-t border-[rgba(0,0,0,0.06)] space-y-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedSubLists((prev) => ({
                        ...prev,
                        sharedDepts: !prev.sharedDepts
                      }))
                    }
                    className="w-full flex items-center gap-1.5 text-xs font-medium text-[#140404] cursor-pointer"
                  >
                    {expandedSubLists.sharedDepts ? (
                      <ChevronDown className="w-3.5 h-3.5 text-[rgba(0,0,0,0.45)]" />
                    ) : (
                      <ChevronRight className="w-3.5 h-3.5 text-[rgba(0,0,0,0.45)]" />
                    )}
                    <span>Shared departments and streams</span>
                  </button>
                  {expandedSubLists.sharedDepts ? (
                    <div className="pl-5 text-xs text-[rgba(0,0,0,0.55)] space-y-1">
                      <div>ENTC &middot; Electronic &amp; Telecommunication</div>
                      <div>CSE &middot; Computer Science &amp; Engineering</div>
                      <div>Civil &middot; Civil Engineering</div>
                    </div>
                  ) : null}

                  <button
                    type="button"
                    onClick={() => setSelectedInspector({ type: 'new-semester' })}
                    className="px-3.5 py-1.5 rounded-[54px] border border-[rgba(0,0,0,0.12)] hover:border-[#140404] text-xs font-medium text-[#140404] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>New semester</span>
                  </button>
                </div>
              </section>

              {/* Right Inspector Panel */}
              <section className="lg:col-span-7 bg-white rounded-[24px] border border-[rgba(0,0,0,0.08)] p-6 sm:p-7 min-h-[340px]">
                {!selectedInspector ? (
                  <div className="space-y-2 py-4">
                    <h2 className="text-base font-medium text-[#140404]">
                      Select an item to begin
                    </h2>
                    <p className="text-xs sm:text-sm text-[rgba(0,0,0,0.55)] leading-relaxed max-w-lg">
                      Expand a semester to see its modules. Choose{' '}
                      <span className="font-medium text-[#140404]">Manage appearance</span> to
                      control where a module is shown, or{' '}
                      <span className="font-medium text-[#140404]">Edit shared module</span> to
                      change its name everywhere.
                    </p>
                  </div>
                ) : null}

                {selectedInspector?.type === 'edit-module' ? (() => {
                  const mod = modules.find((m) => m.id === selectedInspector.moduleId);
                  if (!mod) return null;
                  return (
                    <div className="space-y-5">
                      <div className="flex items-center justify-between pb-4 border-b border-[rgba(0,0,0,0.06)]">
                        <div>
                          <div className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[rgba(0,0,0,0.45)]">
                            Shared Module
                          </div>
                          <h2 className="text-lg font-medium text-[#140404] mt-0.5">
                            {mod.name} ({mod.code})
                          </h2>
                        </div>
                        <StatusBadge status={mod.status} />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-medium text-[rgba(0,0,0,0.65)] mb-1.5">
                            Module name
                          </label>
                          <input
                            type="text"
                            value={mod.name}
                            onChange={(e) =>
                              setModules((prev) =>
                                prev.map((item) =>
                                  item.id === mod.id ? { ...item, name: e.target.value } : item
                                )
                              )
                            }
                            className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] focus:border-[#15B441] focus:bg-white focus:outline-none text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-[rgba(0,0,0,0.65)] mb-1.5">
                            Publication status
                          </label>
                          <select
                            value={mod.status}
                            onChange={(e) =>
                              setModules((prev) =>
                                prev.map((item) =>
                                  item.id === mod.id
                                    ? { ...item, status: e.target.value as 'published' | 'draft' }
                                    : item
                                )
                              )
                            }
                            className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] focus:border-[#15B441] focus:bg-white focus:outline-none text-sm cursor-pointer"
                          >
                            <option value="published">Published</option>
                            <option value="draft">Draft</option>
                          </select>
                        </div>
                      </div>

                      <div className="flex items-center justify-end gap-2 pt-2">
                        <button
                          type="button"
                          onClick={() => setSelectedInspector(null)}
                          className="px-4 py-2 rounded-[54px] bg-[#F8F8F8] text-xs font-medium text-[#140404] cursor-pointer"
                        >
                          Close
                        </button>
                        <button
                          type="button"
                          onClick={() => showToast(`Saved shared module "${mod.name}".`)}
                          className="px-5 py-2 rounded-[54px] bg-[#140404] hover:opacity-90 text-white text-xs font-medium cursor-pointer"
                        >
                          Save module
                        </button>
                      </div>
                    </div>
                  );
                })() : null}

                {selectedInspector?.type === 'appearance' ? (() => {
                  const mod = modules.find((m) => m.id === selectedInspector.moduleId);
                  const sem = semesters.find((s) => s.id === selectedInspector.semesterId);
                  if (!mod || !sem) return null;
                  return (
                    <div className="space-y-5">
                      <div className="pb-4 border-b border-[rgba(0,0,0,0.06)]">
                        <div className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[rgba(0,0,0,0.45)]">
                          Manage Appearance
                        </div>
                        <h2 className="text-lg font-medium text-[#140404] mt-0.5">
                          {mod.name} in {sem.name}
                        </h2>
                      </div>
                      <p className="text-xs text-[rgba(0,0,0,0.58)] leading-relaxed">
                        Control which departments and streams see this shared module under {sem.name}. Renaming or moving appearances keeps content keys stable.
                      </p>
                      <div className="space-y-2.5">
                        <MoraCheckbox
                          checked={true}
                          label="Common / directly under semester"
                          onChange={() => showToast('Updated appearance visibility.')}
                        />
                        <MoraCheckbox
                          checked={sem.id === 'sem-3'}
                          label="ENTC (Electronic & Telecommunication)"
                          onChange={() => showToast('Updated department placement.')}
                        />
                      </div>
                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={() => showToast(`Saved appearance for ${mod.name}.`)}
                          className="px-5 py-2 rounded-[54px] bg-[#140404] hover:opacity-90 text-white text-xs font-medium cursor-pointer"
                        >
                          Save appearance
                        </button>
                      </div>
                    </div>
                  );
                })() : null}

                {selectedInspector?.type === 'unit' ? (() => {
                  const mod = modules.find((m) => m.id === selectedInspector.moduleId);
                  const unit = mod?.units.find((u) => u.id === selectedInspector.unitId);
                  if (!mod || !unit) return null;
                  return (
                    <div className="space-y-5">
                      <div className="flex items-center justify-between pb-4 border-b border-[rgba(0,0,0,0.06)]">
                        <div>
                          <div className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[rgba(0,0,0,0.45)]">
                            {mod.name} &middot; Unit
                          </div>
                          <h2 className="text-lg font-medium text-[#140404] mt-0.5">{unit.name}</h2>
                        </div>
                        <StatusBadge status={unit.status} />
                      </div>
                      <div className="text-xs text-[rgba(0,0,0,0.55)]">
                        {unit.questionCount} questions linked to this unit.
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setStudioModule(mod.id);
                          setStudioUnit(unit.id);
                          setActiveTab('content-studio');
                          showToast(`Opened ${unit.name} in Content Studio.`, 'info');
                        }}
                        className="px-5 py-2.5 rounded-[54px] bg-[#140404] hover:opacity-90 text-white text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <span>Open in Content Studio</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })() : null}

                {selectedInspector?.type === 'new-module' ? (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!draftNewModName.trim()) return;
                      const created: CurriculumModule = {
                        id: `mod_${Date.now()}`,
                        code: draftNewModCode.trim() || 'EN1000',
                        name: draftNewModName.trim(),
                        status: 'draft',
                        contentSource: 'No content',
                        shared: true,
                        units: [],
                        pastPapers: []
                      };
                      setModules((prev) => [...prev, created]);
                      setDraftNewModName('');
                      setDraftNewModCode('');
                      setSelectedInspector({ type: 'edit-module', moduleId: created.id });
                      showToast(`Created shared module "${created.name}".`);
                    }}
                    className="space-y-4"
                  >
                    <h2 className="text-base font-medium text-[#140404]">Create shared module</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-medium text-[rgba(0,0,0,0.65)] mb-1.5">
                          Module name
                        </label>
                        <input
                          type="text"
                          value={draftNewModName}
                          onChange={(e) => setDraftNewModName(e.target.value)}
                          placeholder="e.g. Thermodynamics"
                          className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] focus:border-[#15B441] focus:bg-white focus:outline-none text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[rgba(0,0,0,0.65)] mb-1.5">
                          Module code
                        </label>
                        <input
                          type="text"
                          value={draftNewModCode}
                          onChange={(e) => setDraftNewModCode(e.target.value)}
                          placeholder="e.g. ME2013"
                          className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] focus:border-[#15B441] focus:bg-white focus:outline-none text-sm"
                        />
                      </div>
                    </div>
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-[54px] bg-[#140404] text-white text-xs font-medium cursor-pointer"
                    >
                      Create module
                    </button>
                  </form>
                ) : null}

                {selectedInspector?.type === 'new-semester' ? (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!draftNewSemName.trim()) return;
                      const created: CurriculumSemester = {
                        id: `sem_${Date.now()}`,
                        name: draftNewSemName.trim(),
                        status: 'draft',
                        departments: ['Common / directly under semester'],
                        moduleIds: []
                      };
                      setSemesters((prev) => [...prev, created]);
                      setDraftNewSemName('');
                      setSelectedInspector(null);
                      showToast(`Created draft semester "${created.name}".`);
                    }}
                    className="space-y-4"
                  >
                    <h2 className="text-base font-medium text-[#140404]">Create new semester</h2>
                    <div>
                      <label className="block text-xs font-medium text-[rgba(0,0,0,0.65)] mb-1.5">
                        Semester title
                      </label>
                      <input
                        type="text"
                        value={draftNewSemName}
                        onChange={(e) => setDraftNewSemName(e.target.value)}
                        placeholder="e.g. Semester 2"
                        className="w-full max-w-sm px-3.5 py-2.5 rounded-2xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] focus:border-[#15B441] focus:bg-white focus:outline-none text-sm"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-[54px] bg-[#140404] text-white text-xs font-medium cursor-pointer"
                    >
                      Create semester
                    </button>
                  </form>
                ) : null}
              </section>
            </div>
          </div>
        ) : null}

        {/* =================================================================
            TAB 6: CONTENT STUDIO (Exact 6-Step Paper Workflow from video)
        ================================================================= */}
        {activeTab === 'content-studio' ? (
          <div className="space-y-7">
            <div>
              <h1 className="text-[26px] font-medium tracking-[-0.5px] text-[#140404]">
                Content Studio
              </h1>
              <p className="text-xs sm:text-sm text-[rgba(0,0,0,0.52)] mt-1">
                Prepare a paper for private testing and release.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
              {/* Left Stepper Rail: Paper workflow */}
              <aside className="lg:col-span-3 lg:sticky lg:top-24 bg-white rounded-[24px] border border-[rgba(0,0,0,0.08)] p-4 space-y-2">
                <div className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-[rgba(0,0,0,0.45)]">
                  Paper workflow
                </div>
                {(
                  [
                    { step: 1, label: 'Setup' },
                    { step: 2, label: 'Master Prompts' },
                    { step: 3, label: 'Validate & Merge' },
                    { step: 4, label: 'Guided Cropping' },
                    { step: 5, label: 'Private Testing' },
                    { step: 6, label: 'Public Release' }
                  ] as { step: ContentStudioStep; label: string }[]
                ).map((item) => {
                  const active = studioStep === item.step;
                  const completed = studioStep > item.step;
                  return (
                    <button
                      key={item.step}
                      type="button"
                      onClick={() => setStudioStep(item.step)}
                      className={`w-full px-3 py-2.5 rounded-2xl flex items-center gap-3 text-left transition-all cursor-pointer ${
                        active
                          ? 'bg-[#EAFAEE]/75 border border-[#2ac852]/40 text-[#140404]'
                          : 'border border-transparent text-[rgba(0,0,0,0.62)] hover:bg-[#F8F8F8] hover:text-[#140404]'
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-full text-[11px] font-semibold flex items-center justify-center flex-shrink-0 tabular-nums ${
                          active
                            ? 'bg-[#2ac852] text-white'
                            : completed
                            ? 'bg-[#EAFAEE] text-[#009B2B]'
                            : 'bg-[#F2F2F2] text-[rgba(0,0,0,0.55)]'
                        }`}
                      >
                        {completed ? <Check className="w-3 h-3 stroke-[3]" /> : item.step}
                      </span>
                      <span className="text-xs sm:text-[13px] font-medium">{item.label}</span>
                    </button>
                  );
                })}
              </aside>

              {/* Right Workspace */}
              <div className="lg:col-span-9 space-y-6">
                {studioStep === 1 ? (
                  <>
                    <div className="text-xs text-[rgba(0,0,0,0.52)]">
                      Choose a unit or past paper. Draft entries are available to admins only.
                    </div>

                    {/* 1. Module Setup & Chunking */}
                    <section className="bg-white rounded-[24px] border border-[rgba(0,0,0,0.08)] p-6 space-y-5">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <h2 className="text-base font-medium text-[#140404]">
                          1. Module Setup &amp; Chunking
                        </h2>
                        <button
                          type="button"
                          onClick={() => showToast('Refreshed curriculum catalog.')}
                          className="px-3.5 py-1.5 rounded-[54px] bg-white border border-[rgba(0,0,0,0.12)] hover:border-[#140404] text-xs font-medium text-[#140404] inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <RefreshCw className="w-3 h-3" />
                          <span>Retry / refresh curriculum</span>
                        </button>
                      </div>

                      {/* 2×3 Dropdown Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                        <div>
                          <label className="block text-[11.5px] font-medium text-[rgba(0,0,0,0.6)] mb-1.5">
                            Semester
                          </label>
                          <select
                            value={studioSemester}
                            onChange={(e) => setStudioSemester(e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] focus:border-[#15B441] focus:bg-white focus:outline-none text-xs sm:text-sm cursor-pointer"
                          >
                            <option value="">Choose…</option>
                            {semesters.map((s) => (
                              <option key={s.id} value={s.id}>
                                {s.name}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-[11.5px] font-medium text-[rgba(0,0,0,0.6)] mb-1.5">
                            Department
                          </label>
                          <select
                            value={studioDept}
                            onChange={(e) => setStudioDept(e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] focus:border-[#15B441] focus:bg-white focus:outline-none text-xs sm:text-sm cursor-pointer"
                          >
                            <option>Common / directly under semester</option>
                            <option>ENTC</option>
                            <option>CSE</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-[11.5px] font-medium text-[rgba(0,0,0,0.6)] mb-1.5">
                            Stream
                          </label>
                          <select
                            value={studioStream}
                            onChange={(e) => setStudioStream(e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] focus:border-[#15B441] focus:bg-white focus:outline-none text-xs sm:text-sm cursor-pointer"
                          >
                            <option>Common / directly under department</option>
                            <option>General Engineering</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-[11.5px] font-medium text-[rgba(0,0,0,0.6)] mb-1.5">
                            Module
                          </label>
                          <select
                            value={studioModule}
                            onChange={(e) => {
                              setStudioModule(e.target.value);
                              const modObj = modules.find((m) => m.id === e.target.value);
                              setStudioUnit(modObj?.units[0]?.id || '');
                            }}
                            className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] focus:border-[#15B441] focus:bg-white focus:outline-none text-xs sm:text-sm cursor-pointer"
                          >
                            <option value="">Choose…</option>
                            {modules.map((m) => (
                              <option key={m.id} value={m.id}>
                                {m.name} ({m.code})
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-[11.5px] font-medium text-[rgba(0,0,0,0.6)] mb-1.5">
                            Content type
                          </label>
                          <select
                            value={studioContentType}
                            onChange={(e) =>
                              setStudioContentType(e.target.value as 'unit' | 'paper')
                            }
                            className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] focus:border-[#15B441] focus:bg-white focus:outline-none text-xs sm:text-sm cursor-pointer"
                          >
                            <option value="unit">Unit questions</option>
                            <option value="paper">Past paper</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-[11.5px] font-medium text-[rgba(0,0,0,0.6)] mb-1.5">
                            Unit
                          </label>
                          <select
                            value={studioUnit}
                            disabled={studioContentType === 'paper'}
                            onChange={(e) => setStudioUnit(e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] focus:border-[#15B441] focus:bg-white focus:outline-none text-xs sm:text-sm disabled:opacity-50 cursor-pointer"
                          >
                            <option value="">Choose…</option>
                            {(activeStudioMod?.units || []).map((u) => (
                              <option key={u.id} value={u.id}>
                                {u.name}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Generated ID Prefix */}
                      <div className="rounded-2xl bg-[#FAFAFA] border border-[rgba(0,0,0,0.07)] px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-medium text-[#140404]">Generated ID Prefix:</span>
                        <code className="font-mono text-[#009B2B] bg-[#EAFAEE] px-2.5 py-0.5 rounded-lg">
                          {generatedPrefix || '(complete setup above)'}
                        </code>
                      </div>

                      <p className="text-[11.5px] text-[rgba(0,0,0,0.5)] leading-relaxed">
                        Folder names can change; content keys and generated prefixes stay stable. Creating metadata does not upload or publicly release questions.
                      </p>

                      {/* Already have a complete V2 JSON? */}
                      <div className="rounded-2xl bg-[#FAFAFA] border border-[rgba(0,0,0,0.08)] p-5 space-y-3.5">
                        <div>
                          <h3 className="text-sm font-medium text-[#140404]">
                            Already have a complete V2 JSON?
                          </h3>
                          <p className="text-xs text-[rgba(0,0,0,0.52)] mt-0.5">
                            Select the destination above, paste the full question pack, then validate and go straight to Guided Cropping. This does not upload or publish it.
                          </p>
                        </div>

                        <textarea
                          rows={4}
                          value={studioJson}
                          onChange={(e) => setStudioJson(e.target.value)}
                          placeholder='{"schemaVersion":2,"subject":"...","bucket":"pastUnit","stimuli":[],"images":[],"questions":[...]}'
                          className="w-full p-3.5 rounded-2xl bg-white border border-[rgba(0,0,0,0.1)] focus:border-[#15B441] focus:outline-none font-mono text-xs text-[#140404] placeholder:text-[rgba(0,0,0,0.35)]"
                        />

                        {/* Expandable Math & Symbol Toolbar (from video 0:13) */}
                        <div className="rounded-2xl bg-white border border-[rgba(0,0,0,0.08)] overflow-hidden">
                          <button
                            type="button"
                            onClick={() => setShowMathToolbar((p) => !p)}
                            className="w-full px-4 py-2.5 flex items-center justify-between text-xs font-medium text-[#140404] hover:bg-[#FAFAFA] transition-colors cursor-pointer"
                          >
                            <span className="inline-flex items-center gap-2">
                              {showMathToolbar ? (
                                <ChevronDown className="w-3.5 h-3.5" />
                              ) : (
                                <ChevronRight className="w-3.5 h-3.5" />
                              )}
                              <span>Math &amp; symbol toolbar</span>
                            </span>
                            <span className="text-[11px] font-normal text-[rgba(0,0,0,0.45)]">
                              KaTeX helper
                            </span>
                          </button>

                          {showMathToolbar ? (
                            <div className="p-4 border-t border-[rgba(0,0,0,0.06)] space-y-3.5">
                              <p className="text-[11.5px] text-[rgba(0,0,0,0.52)]">
                                Choose a template or type any supported KaTeX command. Place the JSON cursor in a question text or math string, then insert.
                              </p>

                              {/* Category Pills */}
                              <div className="flex flex-wrap gap-1.5">
                                {Object.keys(MATH_TOOLBAR_SNIPPETS).map((cat) => (
                                  <button
                                    key={cat}
                                    type="button"
                                    onClick={() => setMathToolbarCat(cat)}
                                    className={`px-3 py-1 rounded-[54px] text-[11px] font-medium transition-colors cursor-pointer ${
                                      mathToolbarCat === cat
                                        ? 'bg-[#140404] text-white'
                                        : 'bg-[#F5F5F5] text-[rgba(0,0,0,0.62)] hover:text-[#140404]'
                                    }`}
                                  >
                                    {cat}
                                  </button>
                                ))}
                              </div>

                              {/* Quick Template Chips */}
                              <div className="flex flex-wrap gap-2">
                                {(MATH_TOOLBAR_SNIPPETS[mathToolbarCat] || []).map((snip) => (
                                  <button
                                    key={snip.label}
                                    type="button"
                                    onClick={() => setCustomLatex(snip.latex)}
                                    className="px-3 py-1.5 rounded-xl bg-[#FAFAFA] border border-[rgba(0,0,0,0.08)] hover:border-[#140404] text-[11px] font-mono text-[#140404] cursor-pointer"
                                  >
                                    {snip.latex}
                                  </button>
                                ))}
                              </div>

                              {/* Custom LaTeX input */}
                              <div className="space-y-2">
                                <label className="block text-[11px] font-medium text-[rgba(0,0,0,0.6)]">
                                  LaTeX expression
                                </label>
                                <input
                                  type="text"
                                  value={customLatex}
                                  onChange={(e) => setCustomLatex(e.target.value)}
                                  className="w-full px-3.5 py-2 rounded-xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] focus:border-[#15B441] focus:bg-white focus:outline-none font-mono text-xs"
                                />
                              </div>

                              <div className="flex flex-wrap items-center justify-between gap-3">
                                <MoraCheckbox
                                  checked={mathDisplayOwnLine}
                                  label="Display equation on its own line"
                                  onChange={setMathDisplayOwnLine}
                                />
                                <button
                                  type="button"
                                  onClick={handleInsertLatexIntoJson}
                                  className="px-4 py-1.5 rounded-[54px] bg-[#140404] hover:opacity-90 text-white text-xs font-medium cursor-pointer"
                                >
                                  Insert equation into JSON
                                </button>
                              </div>
                            </div>
                          ) : null}
                        </div>

                        {jsonValidationResult ? (
                          <div className="rounded-xl bg-[#FFF1EE] border border-[#E55F45]/30 px-3.5 py-2.5 text-xs text-[#C43939]">
                            {jsonValidationResult}
                          </div>
                        ) : null}

                        <button
                          type="button"
                          onClick={handleValidateStudioJson}
                          className="px-4 py-2 rounded-[54px] bg-white border border-[rgba(0,0,0,0.14)] hover:border-[#140404] text-xs font-medium text-[#140404] transition-colors cursor-pointer"
                        >
                          Validate full JSON &amp; open cropping
                        </button>
                      </div>
                    </section>

                    {/* 2. Chunking Prompt */}
                    <section className="bg-white rounded-[24px] border border-[rgba(0,0,0,0.08)] p-6 space-y-4">
                      <div>
                        <h2 className="text-base font-medium text-[#140404]">2. Chunking Prompt</h2>
                        <p className="text-xs text-[rgba(0,0,0,0.52)] mt-1">
                          Copy this prompt and paste it into Claude along with your source PDF/text. Claude will analyze the document and return a chunk plan.
                        </p>
                      </div>

                      <div className="rounded-2xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.07)] p-4 font-mono text-xs text-[rgba(0,0,0,0.72)] leading-relaxed">
                        {generatedPrefix
                          ? `Analyze the attached UoM source for ${activeStudioMod?.name} (${activeStudioMod?.code}). Use ID prefix "${generatedPrefix}" and return a V2 chunk plan with stimuli, figures, and question ranges.`
                          : 'Select a module and unit or past paper to generate the prompt.'}
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          showToast('Chunking prompt copied to clipboard.');
                        }}
                        className="px-5 py-2.5 rounded-[54px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Prompt to Clipboard</span>
                      </button>
                    </section>

                    {/* Local Draft Recovery */}
                    <section className="bg-white rounded-[24px] border border-[rgba(0,0,0,0.08)] p-5 space-y-2">
                      <div className="text-sm font-medium text-[#140404]">Local draft</div>
                      <p className="text-xs text-[rgba(0,0,0,0.5)]">
                        Local recovery saves to this browser/device only.
                      </p>
                      <button
                        type="button"
                        onClick={() => setShowLocalRecovery((p) => !p)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#140404] pt-1 cursor-pointer"
                      >
                        {showLocalRecovery ? (
                          <ChevronDown className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronRight className="w-3.5 h-3.5" />
                        )}
                        <span>Local workspace recovery</span>
                      </button>
                      {showLocalRecovery ? (
                        <div className="mt-2 rounded-xl bg-[#FAFAFA] border border-[rgba(0,0,0,0.06)] p-3.5 text-xs text-[rgba(0,0,0,0.55)]">
                          No unsaved local workspace snapshots found on this browser.
                        </div>
                      ) : null}
                    </section>
                  </>
                ) : (
                  /* Steps 2–6 Clean Placeholder Workspaces so the entire stepper is interactive */
                  <section className="bg-white rounded-[24px] border border-[rgba(0,0,0,0.08)] p-7 space-y-5">
                    <div className="flex items-center justify-between gap-3 pb-4 border-b border-[rgba(0,0,0,0.06)]">
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#009B2B]">
                          Step {studioStep} of 6
                        </span>
                        <h2 className="text-lg font-medium text-[#140404] mt-0.5">
                          {studioStep === 2
                            ? 'Master Prompts'
                            : studioStep === 3
                            ? 'Validate & Merge Chunks'
                            : studioStep === 4
                            ? 'Guided Cropping'
                            : studioStep === 5
                            ? 'Private Testing'
                            : 'Public Release'}
                        </h2>
                      </div>
                      <span className="px-3 py-1 rounded-[54px] bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] text-xs font-mono text-[#140404]">
                        {generatedPrefix || 'No prefix'}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-[rgba(0,0,0,0.58)] leading-relaxed">
                      {studioStep === 2
                        ? 'Generate per-chunk extraction prompts with your selected ID prefix and V2 schema constraints.'
                        : studioStep === 3
                        ? 'Paste returned JSON chunks to automatically deduplicate IDs, verify answer indices, and merge into a single pack.'
                        : studioStep === 4
                        ? 'Crop and attach figure images from source PDF pages to each referenced stimulus or question.'
                        : studioStep === 5
                        ? 'Preview the full paper in admin-only mode before making it visible to Batch 24 students.'
                        : 'Publish the validated V2 question pack to live students and update module counts.'}
                    </p>

                    <div className="flex items-center justify-between pt-3">
                      <button
                        type="button"
                        onClick={() => setStudioStep((s) => Math.max(1, s - 1) as ContentStudioStep)}
                        className="px-4 py-2 rounded-[54px] bg-white border border-[rgba(0,0,0,0.12)] hover:border-[#140404] text-xs font-medium text-[#140404] cursor-pointer"
                      >
                        ← Back
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (studioStep < 6) {
                            setStudioStep((s) => (s + 1) as ContentStudioStep);
                          } else {
                            showToast('Published question pack to live students!');
                          }
                        }}
                        className="px-5 py-2.5 rounded-[54px] bg-[#140404] hover:opacity-90 text-white text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <span>{studioStep === 6 ? 'Publish to Students' : 'Continue'}</span>
                        {studioStep === 6 ? (
                          <Rocket className="w-3.5 h-3.5 text-[#2ac852]" />
                        ) : (
                          <ArrowRight className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </section>
                )}
              </div>
            </div>
          </div>
        ) : null}

        {/* =================================================================
            TAB 7: JANUDA AYYA (Exact AI Tutor Admin panel from video)
        ================================================================= */}
        {activeTab === 'januda-ayya' ? (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#F5F0FF] border border-[#9D62FF]/25 flex items-center justify-center text-[#9D62FF]">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h1 className="text-[26px] font-medium tracking-[-0.5px] leading-tight text-[#140404]">
                    Januda Ayya
                  </h1>
                  <p className="text-xs text-[rgba(0,0,0,0.52)]">
                    Configure models, fallback routing, student turn allowances, and question lookups.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => showToast('Reloaded Januda Ayya settings.')}
                className="self-start sm:self-center px-4 py-2 rounded-[54px] bg-white border border-[rgba(0,0,0,0.12)] hover:border-[#140404] text-xs font-medium text-[#140404] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reload settings</span>
              </button>
            </div>

            {/* Inline Add Model Form (Matches video 0:41) */}
            {showAddModelForm ? (
              <form
                onSubmit={handleSaveModel}
                className="bg-white rounded-[24px] border border-[#9D62FF]/35 p-6 space-y-5 shadow-[0_6px_24px_rgba(157,98,255,0.06)]"
              >
                <div>
                  <h2 className="text-base font-medium text-[#140404]">Add model</h2>
                  <p className="text-xs text-[rgba(0,0,0,0.52)] mt-0.5">
                    Fill in the limits that apply to this model. Its route also uses the server account limits.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[rgba(0,0,0,0.65)] mb-1.5">
                      Provider
                    </label>
                    <select
                      value={newProvider}
                      onChange={(e) => setNewProvider(e.target.value as JanudaModel['provider'])}
                      className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] focus:border-[#9D62FF] focus:bg-white focus:outline-none text-sm cursor-pointer"
                    >
                      <option value="Groq">Groq</option>
                      <option value="Google Gemini">Google Gemini</option>
                      <option value="OpenAI">OpenAI</option>
                      <option value="Anthropic">Anthropic</option>
                      <option value="Cloudflare">Cloudflare</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[rgba(0,0,0,0.65)] mb-1.5">
                      Model ID
                    </label>
                    <input
                      type="text"
                      value={newModelId}
                      onChange={(e) => setNewModelId(e.target.value)}
                      placeholder="e.g. llama-3.3-70b-versatile"
                      className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] focus:border-[#9D62FF] focus:bg-white focus:outline-none text-sm font-mono"
                    />
                  </div>
                </div>

                <div>
                  <div className="text-xs font-medium text-[rgba(0,0,0,0.65)] mb-2.5">
                    Model settings
                  </div>
                  <div className="flex flex-wrap gap-x-5 gap-y-2.5">
                    <MoraCheckbox checked={newVision} onChange={setNewVision} label="Vision support" />
                    <MoraCheckbox
                      checked={newAdvReasoning}
                      onChange={setNewAdvReasoning}
                      label="Advanced reasoning allowance"
                    />
                    <MoraCheckbox
                      checked={newFreeVerified}
                      onChange={setNewFreeVerified}
                      label="Free entitlement verified"
                    />
                    <MoraCheckbox checked={newEnabled} onChange={setNewEnabled} label="Enabled" />
                    <MoraCheckbox checked={newArchived} onChange={setNewArchived} label="Archived" />
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {[
                    { label: 'Requests / minute', val: newRpm, set: setNewRpm },
                    { label: 'Requests / day', val: newRpd, set: setNewRpd },
                    { label: 'Tokens / minute', val: newTpm, set: setNewTpm },
                    { label: 'Tokens / day', val: newTpd, set: setNewTpd },
                    { label: 'Neurons / day', val: newNeurons, set: setNewNeurons }
                  ].map((fld) => (
                    <div key={fld.label}>
                      <label className="block text-[11px] font-medium text-[rgba(0,0,0,0.6)] mb-1">
                        {fld.label}
                      </label>
                      <input
                        type="text"
                        value={fld.val}
                        onChange={(e) => fld.set(e.target.value)}
                        placeholder="—"
                        className="w-full px-3 py-2 rounded-xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] focus:border-[#9D62FF] focus:bg-white focus:outline-none text-xs tabular-nums"
                      />
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-2.5 pt-1">
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-[54px] bg-[#140404] hover:opacity-90 text-white text-xs font-medium cursor-pointer"
                  >
                    Save model
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddModelForm(false)}
                    className="px-4 py-2 rounded-[54px] bg-[#F8F8F8] hover:bg-[rgba(0,0,0,0.08)] text-xs font-medium text-[#140404] cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : null}

            {/* Models Card */}
            <section className="bg-white rounded-[24px] border border-[rgba(0,0,0,0.08)] p-6 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-base font-medium text-[#140404]">Models</h2>
                <button
                  type="button"
                  onClick={() => setShowAddModelForm(true)}
                  className="px-4 py-1.5 rounded-[54px] bg-[#F8F8F8] hover:bg-[#140404] hover:text-white text-xs font-medium text-[#140404] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add model</span>
                </button>
              </div>

              {models.length === 0 ? (
                <div className="text-xs text-[rgba(0,0,0,0.48)]">No models configured.</div>
              ) : (
                <div className="divide-y divide-[rgba(0,0,0,0.06)] border border-[rgba(0,0,0,0.07)] rounded-2xl overflow-hidden">
                  {models.map((m) => (
                    <div
                      key={m.id}
                      className="px-4 py-3 flex flex-wrap items-center justify-between gap-3 bg-white"
                    >
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <span className="px-2.5 py-0.5 rounded-[54px] bg-[#F5F0FF] text-[#7C3AED] text-[11px] font-medium">
                          {m.provider}
                        </span>
                        <span className="text-xs font-mono font-medium text-[#140404]">
                          {m.modelId}
                        </span>
                        {m.visionSupport ? (
                          <span className="text-[10px] px-2 py-0.5 rounded-[54px] bg-[#DBEAFE] text-[#1D4ED8]">
                            Vision
                          </span>
                        ) : null}
                        {m.advancedReasoning ? (
                          <span className="text-[10px] px-2 py-0.5 rounded-[54px] bg-[#FFFCF4] text-[#926D00] border border-[#F9D25C]">
                            Reasoning
                          </span>
                        ) : null}
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setModels((prev) => prev.filter((item) => item.id !== m.id));
                          showToast(`Removed ${m.modelId}.`, 'warning');
                        }}
                        className="text-xs text-[rgba(0,0,0,0.45)] hover:text-[#C43939] cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Category Routing Card */}
            <section className="bg-white rounded-[24px] border border-[rgba(0,0,0,0.08)] p-6 space-y-4">
              <div>
                <h2 className="text-base font-medium text-[#140404]">Category routing</h2>
                <p className="text-xs text-[rgba(0,0,0,0.52)] mt-0.5">
                  The first eligible model is tried first. Januda Ayya can try one fallback after a temporary failure.
                </p>
              </div>

              <div className="space-y-3">
                {(
                  [
                    {
                      name: 'Standard',
                      assigned: models.filter((m) => m.enabled && !m.archived)
                    },
                    {
                      name: 'Reasoning',
                      assigned: models.filter((m) => m.enabled && m.advancedReasoning)
                    },
                    {
                      name: 'Diagram',
                      assigned: models.filter((m) => m.enabled && m.visionSupport)
                    }
                  ] as const
                ).map((cat) => (
                  <div
                    key={cat.name}
                    className="rounded-2xl bg-[#FAFAFA] border border-[rgba(0,0,0,0.07)] px-4 py-3.5"
                  >
                    <div className="text-xs font-medium text-[#140404] mb-1">{cat.name}</div>
                    {cat.assigned.length === 0 ? (
                      <div className="text-xs text-[rgba(0,0,0,0.45)]">No models assigned.</div>
                    ) : (
                      <div className="flex flex-wrap gap-1.5">
                        {cat.assigned.map((m, i) => (
                          <span
                            key={m.id}
                            className="px-2.5 py-0.5 rounded-[54px] bg-white border border-[rgba(0,0,0,0.08)] text-[11px] font-mono text-[#140404]"
                          >
                            {i + 1}. {m.modelId}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Student Allowances Card */}
            <section className="bg-white rounded-[24px] border border-[rgba(0,0,0,0.08)] p-6 space-y-4">
              <h2 className="text-base font-medium text-[#140404]">Student allowances</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
                <div>
                  <label className="block text-xs font-medium text-[rgba(0,0,0,0.65)] mb-1.5">
                    Daily turns
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={dailyTurns}
                    onChange={(e) => setDailyTurns(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] focus:border-[#15B441] focus:bg-white focus:outline-none text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[rgba(0,0,0,0.65)] mb-1.5">
                    Daily advanced turns
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={dailyAdvTurns}
                    onChange={(e) => setDailyAdvTurns(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] focus:border-[#15B441] focus:bg-white focus:outline-none text-sm tabular-nums"
                  />
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() =>
                      showToast(
                        `Saved allowances: ${dailyTurns} daily / ${dailyAdvTurns} advanced turns.`
                      )
                    }
                    className="w-full sm:w-auto px-5 py-2.5 rounded-[54px] bg-[#140404] hover:opacity-90 text-white text-xs font-medium cursor-pointer"
                  >
                    Save allowances
                  </button>
                </div>
              </div>
            </section>

            {/* Provider Capacity Card */}
            <section className="bg-white rounded-[24px] border border-[rgba(0,0,0,0.08)] p-6 space-y-2">
              <h2 className="text-base font-medium text-[#140404]">Provider capacity</h2>
              <p className="text-xs text-[rgba(0,0,0,0.5)]">
                {models.some((m) => m.freeVerified)
                  ? `${models.filter((m) => m.freeVerified).length} verified free provider route(s) connected.`
                  : 'No verified free accounts are connected.'}
              </p>
            </section>

            {/* Question Category Lookup Card */}
            <section className="bg-white rounded-[24px] border border-[rgba(0,0,0,0.08)] p-6 space-y-4">
              <div>
                <h2 className="text-base font-medium text-[#140404]">Question category</h2>
                <p className="text-xs text-[rgba(0,0,0,0.52)] mt-0.5">
                  Look up an existing question by its content identity to review or correct its category.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-end">
                <div className="sm:col-span-3">
                  <label className="block text-xs font-medium text-[rgba(0,0,0,0.65)] mb-1.5">
                    Content
                  </label>
                  <select
                    value={lookupSource}
                    onChange={(e) => setLookupSource(e.target.value as 'Bundled' | 'Published')}
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] focus:border-[#15B441] focus:bg-white focus:outline-none text-sm cursor-pointer"
                  >
                    <option value="Bundled">Bundled</option>
                    <option value="Published">Published</option>
                  </select>
                </div>
                <div className="sm:col-span-3">
                  <label className="block text-xs font-medium text-[rgba(0,0,0,0.65)] mb-1.5">
                    Module key
                  </label>
                  <input
                    type="text"
                    value={lookupModuleKey}
                    onChange={(e) => setLookupModuleKey(e.target.value)}
                    placeholder="e.g. cs1033"
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] focus:border-[#15B441] focus:bg-white focus:outline-none text-sm font-mono"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="block text-xs font-medium text-[rgba(0,0,0,0.65)] mb-1.5">
                    Question ID
                  </label>
                  <input
                    type="text"
                    value={lookupQuestionId}
                    onChange={(e) => setLookupQuestionId(e.target.value)}
                    placeholder="e.g. Q19"
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] focus:border-[#15B441] focus:bg-white focus:outline-none text-sm font-mono"
                  />
                </div>
                <div className="sm:col-span-3">
                  <button
                    type="button"
                    onClick={() => {
                      if (!lookupModuleKey.trim() || !lookupQuestionId.trim()) {
                        showToast('Enter both Module key and Question ID.', 'warning');
                        return;
                      }
                      setLookupResult(
                        `${lookupSource} · ${lookupModuleKey.trim()}/${lookupQuestionId.trim()} → Assigned category: Standard`
                      );
                    }}
                    className="w-full px-4 py-2.5 rounded-[54px] bg-[#140404] hover:opacity-90 text-white text-xs font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Search className="w-3.5 h-3.5" />
                    <span>Look up question</span>
                  </button>
                </div>
              </div>

              {lookupResult ? (
                <div className="rounded-2xl bg-[#EAFAEE]/70 border border-[#D4F5DD] px-4 py-3 text-xs text-[#140404] font-medium">
                  {lookupResult}
                </div>
              ) : null}
            </section>
          </div>
        ) : null}
      </main>

      {/* Authenticator Enrollment Modal */}
      {showMfaModal ? (
        <div
          onClick={() => setShowMfaModal(false)}
          className="fixed inset-0 z-50 bg-[#140404]/30 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-sm rounded-[28px] border border-[rgba(0,0,0,0.1)] p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-medium text-[#140404]">Enroll authenticator</h3>
              <button
                type="button"
                onClick={() => setShowMfaModal(false)}
                className="w-8 h-8 rounded-full border border-[rgba(0,0,0,0.1)] hover:border-[#140404] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-[rgba(0,0,0,0.55)] leading-relaxed">
              Scan the QR code in your authenticator app and enter the 6-digit verification code below.
            </p>
            <input
              type="text"
              maxLength={6}
              value={mfaCode}
              onChange={(e) => setMfaCode(e.target.value.replace(/\D/g, ''))}
              placeholder="000000"
              className="w-full text-center tracking-[0.35em] font-mono text-lg py-2.5 rounded-2xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.1)] focus:border-[#15B441] focus:bg-white focus:outline-none"
            />
            <button
              type="button"
              onClick={() => {
                if (mfaCode.length < 6) {
                  showToast('Enter a 6-digit verification code.', 'warning');
                  return;
                }
                setMfaEnrolled(true);
                setMfaCode('');
                setShowMfaModal(false);
                showToast('Authenticator enrolled successfully.');
              }}
              className="w-full py-2.5 rounded-[54px] bg-[#140404] hover:opacity-90 text-white text-xs font-medium cursor-pointer"
            >
              Verify &amp; enroll
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
};

// Default export for standalone previewing
export default function App() {
  return <MoraAdmin />;
}