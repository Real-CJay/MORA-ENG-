import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  X,
  Check,
  Minus,
  Plus,
  Download,
  Clock,
  Sparkles,
  ArrowRight,
  ArrowUpRight
} from 'lucide-react';

export type MixedSourceId = 'past' | 'target' | 'both';
export type MixedDifficultyId = 'all' | 'normal' | 'hard';
export type MixedTimerPresetId = 'none' | '15' | '30' | '60' | 'custom';

export interface MixedPracticeTheme {
  code: string;
  name: string;
  accent: string;
  accentDark: string;
  accentSoft: string;
  accentBorder: string;
}

export interface MixedTopicDescriptor {
  unitKey: number;
  title: string;
}

export interface MixedPoolEvaluation {
  sourceAvailability: Record<MixedSourceId, boolean>;
  difficultyAvailability: Record<MixedDifficultyId, boolean>;
  topicCounts: Record<number, number>;
  availableCount: number;
  maxAllowed: number;
}

export interface MixedLaunchPayload {
  mode: 'practice' | 'exam';
  source: MixedSourceId;
  difficulty: MixedDifficultyId;
  unitKeys: number[];
  count: number;
  timerMins: number;
  smartPractice: boolean;
}

export interface MixedPracticeStudioModalProps {
  moduleKey: string;
  theme: MixedPracticeTheme;
  baseTopics: MixedTopicDescriptor[];
  examAllowed: boolean;
  canSaveOffline: boolean;
  allPapersSaved: boolean;
  savingOffline: boolean;
  offlineStatus?: string;
  initialSmartPractice?: boolean;
  revision?: number;
  evaluatePool: (
    source: MixedSourceId,
    difficulty: MixedDifficultyId,
    selectedUnitKeys: number[]
  ) => MixedPoolEvaluation;
  onSaveAllPapers: () => void;
  onOpenSmartSettings: () => void;
  onLaunch: (payload: MixedLaunchPayload) => void;
  onClose: () => void;
}

const QUESTION_PRESETS = [10, 20, 30, 50, 100] as const;
const TIMER_PRESETS: readonly { id: Exclude<MixedTimerPresetId, 'custom'>; label: string }[] = [
  { id: 'none', label: 'No timer' },
  { id: '15', label: '15m' },
  { id: '30', label: '30m' },
  { id: '60', label: '60m' }
];

/**
 * Maps real Semester 1 module topic titles to tailored Brilliant-style flat geometric glyphs
 * (15 original glyphs from the refined Studio Split spec + 5 Electrical circuit/AC/magnetic glyphs).
 */
export function resolveTopicGlyph(title: string, moduleKey: string, index: number): number {
  const s = `${title || ''}`.toLowerCase();
  const m = `${moduleKey || ''}`.toLowerCase();

  // Electrical Fundamentals tailored glyphs (15–19) + shared waveform/vector glyphs
  if (/resistor|ohm|kirchhoff|kvl|kcl|dc\s*circuit|mesh|nodal|network|thevenin|norton|superposition/.test(s)) return 15;
  if (/capacitor|capacitance|transient|rc\b|rl\b|rlc\b|charging/.test(s)) return 17;
  if (/inductor|inductance|magnet|flux|transformer|coil|faraday|electromagnet/.test(s)) return 18;
  if (/diode|transistor|rectifier|op[- ]?amp|semiconductor|doping|band\s*theory|electronic/.test(s)) return 19;
  if (/phasor|ac\b|alternating|impedance|three[- ]?phase|power\s*factor|resonance|sinusoid/.test(s)) return 16;

  // Mechanics
  if (/centroid|plane\s*area|vector|plane|miller/.test(s)) return 0;
  if (/second\s*moment|inertia|hardness|toughness|cpu|memory\s*arch/.test(s)) return 1;
  if (/truss|frame|defect|dislocation/.test(s)) return 2;
  if (/beam|shear|bending|curved\s*surface|gate|phase\s*diagram|alloy|limit|continuit/.test(s)) return 3;
  if (/kinematic|mechanism|pump|first[- ]?order\s*ode/.test(s)) return 4;
  if (/kinetic|vibrat|rigid\s*body|ieee|floating|diffusion|sequence|converg|second[- ]?order|wave/.test(s)) return 5;

  // Fluid Mechanics & Corrosion/Integrals
  if (/fluid\s*prop|viscosit|corrosion|degrad|beta|gamma|polymer/.test(s)) return 6;
  if (/pressure|manomet|stack|queue|search|riemann|integrat|band/.test(s)) return 7;
  if (/buoyanc|stabilit|recurs|atomic|bonding|taylor|maclaurin/.test(s)) return 8;
  if (/bernoulli|siphon|complexit|big[- ]?o|tensile|mechanical\s*prop|series|improper/.test(s)) return 9;
  if (/momentum|jet|ashby|select|differentiat|mvt|mean\s*value/.test(s)) return 10;

  // Computer Science, Material Science & Mathematics
  if (/flowchart|algorithm|control\s*flow|function|nano|ceramic|variation/.test(s)) return 11;
  if (/pseudo|tracing|binary|complement|number\s*system|inequalit|code|program/.test(s)) return 12;
  if (/python|expression|list|tuple|dictionar|crystal|unit\s*cell|complex\s*var/.test(s)) return 13;
  if (/matri|eigen|determinant|linear\s*algebra/.test(s)) return 14;

  // Module-aware fallback so Electrical topics still favor electrical glyphs cleanly
  if (m.includes('electric')) return 15 + (index % 5);
  return index % 15;
}

const TopicGlyph: React.FC<{ glyph: number; active: boolean; theme: MixedPracticeTheme }> = ({
  glyph,
  active,
  theme
}) => {
  const stroke = active ? theme.accentDark : '#52525B';
  const fillSoft = '#FFFFFF';
  const dot = active ? theme.accent : '#71717A';
  const variant = ((glyph % 20) + 20) % 20;

  return (
    <div
      style={active ? { backgroundColor: theme.accentSoft } : undefined}
      className={`w-9 h-9 rounded-[11px] flex items-center justify-center flex-shrink-0 transition-colors ${
        active ? '' : 'bg-[#F4F4F6]'
      }`}
    >
      <svg viewBox="0 0 32 32" className="w-[19px] h-[19px]" fill="none" aria-hidden="true">
        {variant === 0 ? (
          <>
            <polygon points="16,5 27,25 5,25" fill={fillSoft} stroke={stroke} strokeWidth="1.6" strokeLinejoin="round" />
            <circle cx="16" cy="18.5" r="2.1" fill={dot} />
          </>
        ) : variant === 1 ? (
          <>
            <path d="M8 6 H24 V10 H18 V22 H24 V26 H8 V22 H14 V10 H8 Z" fill={fillSoft} stroke={stroke} strokeWidth="1.55" strokeLinejoin="round" />
            <line x1="4" y1="16" x2="28" y2="16" stroke={dot} strokeWidth="1.4" strokeDasharray="2.5 2.5" strokeLinecap="round" />
          </>
        ) : variant === 2 ? (
          <>
            <path d="M5 23 L16 8 L27 23 Z M16 8 V23 M10.5 15.5 L21.5 15.5" fill={fillSoft} stroke={stroke} strokeWidth="1.55" strokeLinejoin="round" />
            <circle cx="16" cy="8" r="2" fill={dot} />
          </>
        ) : variant === 3 ? (
          <>
            <rect x="4" y="10" width="24" height="4.5" rx="2" fill={fillSoft} stroke={stroke} strokeWidth="1.55" />
            <path d="M6 24 Q16 16.5 26 24" stroke={dot} strokeWidth="1.7" strokeLinecap="round" />
          </>
        ) : variant === 4 ? (
          <>
            <circle cx="9.5" cy="21" r="4" fill={fillSoft} stroke={stroke} strokeWidth="1.6" />
            <circle cx="22.5" cy="11" r="4" fill={fillSoft} stroke={stroke} strokeWidth="1.6" />
            <line x1="12.6" y1="18.5" x2="19.4" y2="13.5" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="22.5" cy="11" r="1.5" fill={dot} />
          </>
        ) : variant === 5 ? (
          <>
            <path d="M4 16 C7 7, 11 7, 14 16 C17 25, 21 25, 24 16 C25.5 11.5, 27 11.5, 28.5 16" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" />
            <circle cx="14" cy="16" r="2.1" fill={dot} />
          </>
        ) : variant === 6 ? (
          <>
            <path d="M16 5 C16 5 24.5 14.2 24.5 19.5 A8.5 8.5 0 1 1 7.5 19.5 C7.5 14.2 16 5 16 5 Z" fill={fillSoft} stroke={stroke} strokeWidth="1.6" strokeLinejoin="round" />
            <circle cx="13.5" cy="19.5" r="2" fill={dot} />
          </>
        ) : variant === 7 ? (
          <>
            <rect x="6" y="18" width="5" height="9" rx="1.5" fill={fillSoft} stroke={stroke} strokeWidth="1.55" />
            <rect x="13.5" y="12" width="5" height="15" rx="1.5" fill={fillSoft} stroke={stroke} strokeWidth="1.55" />
            <rect x="21" y="7" width="5" height="20" rx="1.5" fill={fillSoft} stroke={dot} strokeWidth="1.55" />
          </>
        ) : variant === 8 ? (
          <>
            <circle cx="16" cy="16" r="9.5" fill={fillSoft} stroke={stroke} strokeWidth="1.55" />
            <circle cx="16" cy="16" r="4.5" fill="#FFFFFF" stroke={dot} strokeWidth="1.55" />
            <circle cx="16" cy="16" r="1.6" fill={dot} />
          </>
        ) : variant === 9 ? (
          <>
            <path d="M6 24 L26 24 M6 24 L6 6" stroke={stroke} strokeWidth="1.55" strokeLinecap="round" />
            <path d="M8 21 C12 20, 14 11, 25 8" stroke={dot} strokeWidth="1.9" strokeLinecap="round" />
            <circle cx="17" cy="12.5" r="2" fill={dot} />
          </>
        ) : variant === 10 ? (
          <>
            <line x1="7" y1="25" x2="23" y2="9" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
            <path d="M15 9 H23 V17" stroke={dot} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="7" cy="25" r="2" fill={stroke} />
          </>
        ) : variant === 11 ? (
          <>
            <rect x="10" y="5" width="12" height="6" rx="3" fill={fillSoft} stroke={stroke} strokeWidth="1.5" />
            <polygon points="16,14 23,19 16,24 9,19" fill={fillSoft} stroke={dot} strokeWidth="1.5" strokeLinejoin="round" />
            <line x1="16" y1="11" x2="16" y2="14" stroke={stroke} strokeWidth="1.5" />
            <line x1="16" y1="24" x2="16" y2="27" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
          </>
        ) : variant === 12 ? (
          <>
            <path d="M11 9 L5 16 L11 23" stroke={stroke} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M21 9 L27 16 L21 23" stroke={stroke} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="18" y1="8" x2="14" y2="24" stroke={dot} strokeWidth="1.75" strokeLinecap="round" />
          </>
        ) : variant === 13 ? (
          <>
            <rect x="6" y="6" width="8.5" height="8.5" rx="2" fill={fillSoft} stroke={stroke} strokeWidth="1.55" />
            <rect x="17.5" y="6" width="8.5" height="8.5" rx="2" fill={fillSoft} stroke={dot} strokeWidth="1.55" />
            <rect x="6" y="17.5" width="8.5" height="8.5" rx="2" fill={fillSoft} stroke={dot} strokeWidth="1.55" />
            <rect x="17.5" y="17.5" width="8.5" height="8.5" rx="2" fill={fillSoft} stroke={stroke} strokeWidth="1.55" />
          </>
        ) : variant === 14 ? (
          <>
            <path d="M9 6 H6 V26 H9" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M23 6 H26 V26 H23" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="13" cy="12" r="1.7" fill={stroke} />
            <circle cx="19" cy="12" r="1.7" fill={dot} />
            <circle cx="13" cy="20" r="1.7" fill={dot} />
            <circle cx="19" cy="20" r="1.7" fill={stroke} />
          </>
        ) : variant === 15 ? (
          /* Resistor / DC Network */
          <>
            <path d="M3 16 H8 L10.5 10.5 L14 21.5 L18 10.5 L21.5 21.5 L24 16 H29" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="8" cy="16" r="1.7" fill={dot} />
            <circle cx="24" cy="16" r="1.7" fill={dot} />
          </>
        ) : variant === 16 ? (
          /* AC Phasor / Waveform */
          <>
            <circle cx="16" cy="16" r="9.5" fill={fillSoft} stroke={stroke} strokeWidth="1.5" strokeDasharray="3 2.5" />
            <line x1="16" y1="16" x2="22.5" y2="9.5" stroke={dot} strokeWidth="1.9" strokeLinecap="round" />
            <path d="M18.5 9.5 H22.5 V13.5" stroke={dot} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="16" cy="16" r="2" fill={stroke} />
          </>
        ) : variant === 17 ? (
          /* Capacitor / RC Transient */
          <>
            <line x1="4" y1="16" x2="13" y2="16" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" />
            <line x1="13" y1="8.5" x2="13" y2="23.5" stroke={dot} strokeWidth="2.1" strokeLinecap="round" />
            <line x1="19" y1="8.5" x2="19" y2="23.5" stroke={dot} strokeWidth="2.1" strokeLinecap="round" />
            <line x1="19" y1="16" x2="28" y2="16" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" />
          </>
        ) : variant === 18 ? (
          /* Transformer / Magnetic Coils */
          <>
            <path d="M6 9 C10 9, 10 14, 6 14 C10 14, 10 19, 6 19 C10 19, 10 24, 6 24" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" />
            <line x1="14.5" y1="8" x2="14.5" y2="24" stroke={dot} strokeWidth="1.6" strokeLinecap="round" />
            <line x1="17.5" y1="8" x2="17.5" y2="24" stroke={dot} strokeWidth="1.6" strokeLinecap="round" />
            <path d="M26 9 C22 9, 22 14, 26 14 C22 14, 22 19, 26 19 C22 19, 22 24, 26 24" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" />
          </>
        ) : (
          /* Diode / Semiconductor */
          <>
            <line x1="4" y1="16" x2="11" y2="16" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" />
            <polygon points="11,9.5 21,16 11,22.5" fill={fillSoft} stroke={stroke} strokeWidth="1.65" strokeLinejoin="round" />
            <line x1="21.5" y1="9.5" x2="21.5" y2="22.5" stroke={dot} strokeWidth="2" strokeLinecap="round" />
            <line x1="21.5" y1="16" x2="28" y2="16" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" />
          </>
        )}
      </svg>
    </div>
  );
};

const SmartPracticeGlyph: React.FC<{ active: boolean }> = ({ active }) => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const gradId = `sp-diamond-grad-${uid}`;
  return (
    <div
      className={`w-9 h-9 rounded-[11px] border flex items-center justify-center flex-shrink-0 transition-all ${
        active
          ? 'bg-white border-[rgba(0,0,0,0.08)] shadow-[0_1px_3px_rgba(20,4,4,0.05)]'
          : 'bg-[#F4F4F6] border-transparent'
      }`}
    >
      <svg viewBox="0 0 28 28" className="w-[20px] h-[20px]" fill="none" aria-hidden="true">
        {active ? (
          <>
            <defs>
              <linearGradient
                id={gradId}
                x1="4"
                y1="4"
                x2="24"
                y2="24"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="38%" stopColor="#8B5CF6" />
                <stop offset="72%" stopColor="#EC4899" />
                <stop offset="100%" stopColor="#F59E0B" />
              </linearGradient>
            </defs>
            <circle cx="14" cy="14" r="9.5" stroke={`url(#${gradId})`} strokeWidth="1.9" />
            <polygon
              points="14,8.2 18.8,14 14,19.8 9.2,14"
              fill="#FFFFFF"
              stroke={`url(#${gradId})`}
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            <circle cx="14" cy="14" r="1.8" fill="#8B5CF6" />
          </>
        ) : (
          <>
            <circle cx="14" cy="14" r="9.5" stroke="#A1A1AA" strokeWidth="1.6" />
            <polygon
              points="14,8.2 18.8,14 14,19.8 9.2,14"
              stroke="#71717A"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </>
        )}
      </svg>
    </div>
  );
};

const PrismSwitch: React.FC<{ active: boolean; onToggle: () => void }> = ({ active, onToggle }) => (
  <button
    type="button"
    role="switch"
    aria-checked={active}
    aria-label="Enable Smart Practice"
    onClick={onToggle}
    className={`relative w-10 h-6 rounded-full flex-shrink-0 transition-all duration-200 cursor-pointer ${
      active ? 'sp-rainbow-bg' : 'bg-[#E4E4E7]'
    }`}
  >
    <span
      className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white shadow-[0_1px_3px_rgba(20,4,4,0.22)] flex items-center justify-center transition-transform duration-200 ${
        active ? 'translate-x-4' : 'translate-x-0'
      }`}
    />
  </button>
);

const SmartPracticeSpectrumCard: React.FC<{
  active: boolean;
  onToggle: () => void;
  onOpenSettings: () => void;
}> = ({ active, onToggle, onOpenSettings }) => (
  <div
    className={`relative rounded-2xl bg-white border-[1.5px] px-3.5 sm:px-4 py-3.5 flex items-center justify-between gap-2.5 sm:gap-3.5 overflow-hidden transition-all duration-200 ${
      active
        ? 'border-[rgba(139,92,246,0.28)] shadow-[0_6px_22px_rgba(99,102,241,0.08)]'
        : 'border-[rgba(0,0,0,0.09)]'
    }`}
  >
    {active ? (
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 -bottom-6 w-28 h-16 rounded-full sp-rainbow-bg opacity-[0.14] blur-xl"
      />
    ) : null}

    <div className="relative flex items-center gap-2.5 sm:gap-3 min-w-0">
      <SmartPracticeGlyph active={active} />
      <div className="min-w-0">
        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
          <span
            className={`text-[13.5px] font-bold tracking-[-0.015em] whitespace-nowrap ${
              active ? 'sp-rainbow-text' : 'text-[#140404]'
            }`}
          >
            Smart Practice
          </span>
          <span className="text-[rgba(0,0,0,0.2)]">&middot;</span>
          <button
            type="button"
            onClick={onOpenSettings}
            className="group/set inline-flex items-center gap-0.5 text-[11.5px] font-semibold text-[rgba(0,0,0,0.52)] hover:text-[#140404] transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Settings</span>
            <ArrowUpRight className="w-3 h-3 transition-transform duration-150 group-hover/set:translate-x-0.5 group-hover/set:-translate-y-0.5" />
          </button>
        </div>
        <p className="mt-0.5 text-[11.5px] text-[rgba(0,0,0,0.54)] leading-snug">
          Weights missed questions so weaker topics resurface.
        </p>
      </div>
    </div>

    <div className="relative flex-shrink-0">
      <PrismSwitch active={active} onToggle={onToggle} />
    </div>
  </div>
);

export const MixedPracticeStudioModal: React.FC<MixedPracticeStudioModalProps> = ({
  moduleKey,
  theme,
  baseTopics,
  examAllowed,
  canSaveOffline,
  allPapersSaved,
  savingOffline,
  offlineStatus,
  initialSmartPractice = true,
  revision = 0,
  evaluatePool,
  onSaveAllPapers,
  onOpenSmartSettings,
  onLaunch,
  onClose
}) => {
  const [source, setSource] = useState<MixedSourceId>('both');
  const [difficulty, setDifficulty] = useState<MixedDifficultyId>('all');
  const [selectedUnitKeys, setSelectedUnitKeys] = useState<number[]>(() =>
    baseTopics.map(t => t.unitKey)
  );
  const [questionCount, setQuestionCount] = useState<number>(20);
  const [timerPreset, setTimerPreset] = useState<MixedTimerPresetId>('none');
  const [customMinutes, setCustomMinutes] = useState<string>('');
  const [smartPractice, setSmartPractice] = useState<boolean>(initialSmartPractice);
  const [closing, setClosing] = useState<boolean>(false);
  const closeTimerRef = useRef<number | null>(null);

  const requestClose = () => {
    if (closing) return;
    const reduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      onClose();
      return;
    }
    setClosing(true);
    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null;
      onClose();
    }, 175);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        requestClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
    };
  });

  // Compute live pool availability from the real catalog + difficulty overrides
  const pool = useMemo(
    () => evaluatePool(source, difficulty, selectedUnitKeys),
    [evaluatePool, source, difficulty, selectedUnitKeys, revision]
  );

  // If the current source or difficulty becomes unavailable, snap cleanly to an available one
  useEffect(() => {
    if (!pool.sourceAvailability[source]) {
      const next = (['both', 'past', 'target'] as MixedSourceId[]).find(id => pool.sourceAvailability[id]);
      if (next && next !== source) setSource(next);
    }
  }, [pool.sourceAvailability, source]);

  useEffect(() => {
    if (difficulty !== 'all' && !pool.difficultyAvailability[difficulty]) {
      setDifficulty('all');
    }
  }, [pool.difficultyAvailability, difficulty]);

  const enabledTopics = useMemo(
    () => baseTopics.filter(t => (pool.topicCounts[t.unitKey] || 0) > 0),
    [baseTopics, pool.topicCounts]
  );

  const activeSelectedKeys = useMemo(
    () => selectedUnitKeys.filter(k => (pool.topicCounts[k] || 0) > 0),
    [selectedUnitKeys, pool.topicCounts]
  );

  const allSelected =
    enabledTopics.length > 0 && activeSelectedKeys.length === enabledTopics.length;

  const maxAllowed = Math.min(pool.availableCount, pool.maxAllowed || 100);
  const effectiveCount = maxAllowed > 0 ? Math.max(1, Math.min(questionCount, maxAllowed)) : 0;

  const toggleTopic = (unitKey: number) => {
    setSelectedUnitKeys(prev =>
      prev.includes(unitKey) ? prev.filter(k => k !== unitKey) : [...prev, unitKey]
    );
  };

  const toggleAllTopics = () => {
    if (allSelected) {
      setSelectedUnitKeys([]);
    } else {
      setSelectedUnitKeys(enabledTopics.map(t => t.unitKey));
    }
  };

  const stepCount = (delta: number) => {
    if (maxAllowed <= 0) return;
    setQuestionCount(Math.max(1, Math.min(maxAllowed, effectiveCount + delta)));
  };

  const resolvedTimerMins = (() => {
    if (timerPreset === 'none') return 0;
    if (timerPreset === 'custom') {
      const n = parseInt(customMinutes, 10);
      return Number.isFinite(n) && n > 0 && n <= 240 ? Math.min(n, 180) : 0;
    }
    return Number(timerPreset) || 0;
  })();

  const handleLaunch = (mode: 'practice' | 'exam') => {
    if (maxAllowed <= 0 || effectiveCount < 1 || savingOffline) return;
    onLaunch({
      mode,
      source,
      difficulty,
      unitKeys: activeSelectedKeys,
      count: effectiveCount,
      timerMins: resolvedTimerMins,
      smartPractice
    });
  };

  const eyebrow = [theme.name, theme.code].filter(Boolean).join(' · ');

  return (
    <div
      onClick={event => {
        if (event.target === event.currentTarget) requestClose();
      }}
      className={`fixed inset-0 z-[9400] bg-[#140404]/32 backdrop-blur-[3px] flex items-center justify-center p-3 sm:p-5 ${
        closing ? 'mora-modal-backdrop-out pointer-events-none' : 'mora-modal-backdrop-in'
      }`}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="mora-mixed-practice-title"
        className={`relative z-10 w-full max-w-[920px] max-h-[90dvh] rounded-[28px] bg-white border border-[rgba(0,0,0,0.08)] shadow-[0_24px_64px_rgba(20,4,4,0.16)] overflow-hidden flex flex-col ${
          closing ? 'mora-modal-card-out' : 'mora-modal-card-in'
        }`}
      >
        {/* Header */}
        <div className="px-6 sm:px-8 py-5 border-b border-[rgba(0,0,0,0.07)] flex items-center justify-between gap-4 flex-shrink-0">
          <div className="space-y-0.5 min-w-0">
            <div
              className="text-[11px] font-bold uppercase tracking-[0.07em] truncate"
              style={{ color: theme.accentDark }}
            >
              {eyebrow}
            </div>
            <h2
              id="mora-mixed-practice-title"
              className="text-[22px] font-bold tracking-[-0.45px] text-[#140404] leading-tight"
            >
              Mixed Practice
            </h2>
          </div>

          <button
            type="button"
            onClick={requestClose}
            aria-label="Close Mixed Practice"
            className="w-9 h-9 rounded-full border-[1.5px] border-[rgba(0,0,0,0.1)] hover:border-[#140404] flex items-center justify-center text-[rgba(0,0,0,0.55)] hover:text-[#140404] transition-colors cursor-pointer flex-shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Two-Column Body */}
        <div className="flex-1 min-h-0 flex flex-col md:grid md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-[rgba(0,0,0,0.07)] overflow-y-auto md:overflow-hidden">
          {/* LEFT COLUMN: Clean Bounded Scrollable Topic List */}
          <div className="flex-none md:col-span-6 px-5 sm:px-8 py-5 sm:py-6 flex flex-col md:min-h-0 bg-white">
            <div className="flex items-center justify-between pb-4 flex-shrink-0">
              <div className="flex items-center gap-2">
                <span className="text-[13px] font-bold text-[#140404]">Topics</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#F4F4F6] text-[11px] font-semibold text-[#140404] tabular-nums">
                  {activeSelectedKeys.length} / {enabledTopics.length}
                </span>
              </div>
              <button
                type="button"
                onClick={toggleAllTopics}
                disabled={enabledTopics.length === 0}
                className="text-xs font-semibold text-[rgba(0,0,0,0.52)] hover:text-[#140404] disabled:opacity-40 transition-colors cursor-pointer"
              >
                {allSelected ? 'Clear all' : 'Select all'}
              </button>
            </div>

            <div className="md:flex-1 md:min-h-0 overflow-y-auto pr-1.5 space-y-2 max-h-[250px] md:max-h-[432px]">
              {baseTopics.map((topic, idx) => {
                const count = pool.topicCounts[topic.unitKey] || 0;
                const disabled = count === 0;
                const picked = !disabled && selectedUnitKeys.includes(topic.unitKey);
                const glyph = resolveTopicGlyph(topic.title, moduleKey, idx);
                return (
                  <button
                    key={topic.unitKey}
                    type="button"
                    disabled={disabled}
                    aria-pressed={picked}
                    onClick={() => !disabled && toggleTopic(topic.unitKey)}
                    style={
                      picked
                        ? { borderColor: theme.accentBorder, backgroundColor: '#FFFFFF' }
                        : undefined
                    }
                    className={`w-full px-3.5 py-2.5 rounded-2xl border-[1.5px] flex items-center justify-between gap-3 text-left transition-all ${
                      disabled
                        ? 'opacity-45 bg-[#FAFAFB] border-[rgba(0,0,0,0.06)] cursor-not-allowed'
                        : picked
                          ? 'cursor-pointer'
                          : 'bg-white border-[rgba(0,0,0,0.08)] hover:border-[rgba(0,0,0,0.22)] cursor-pointer'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <TopicGlyph glyph={glyph} active={picked} theme={theme} />
                      <span
                        className={`text-[13.5px] leading-snug ${
                          picked
                            ? 'font-semibold text-[#140404]'
                            : 'font-medium text-[rgba(0,0,0,0.62)]'
                        }`}
                      >
                        {topic.title}
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5 flex-shrink-0">
                      <span className="text-[11.5px] font-semibold text-[rgba(0,0,0,0.44)] tabular-nums">
                        {count}
                      </span>
                      <span
                        style={
                          picked
                            ? { backgroundColor: theme.accent, borderColor: theme.accent }
                            : undefined
                        }
                        className={`w-5 h-5 rounded-full border-[1.5px] flex items-center justify-center transition-colors ${
                          picked ? 'text-white' : 'bg-white border-[rgba(0,0,0,0.18)]'
                        }`}
                      >
                        {picked ? <Check className="w-3 h-3 stroke-[3]" /> : null}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN: Open Airy Hairline Layout */}
          <div className="flex-none md:col-span-6 px-5 sm:px-8 py-5 sm:py-6 bg-[#FCFCFD] flex flex-col justify-between gap-5">
            {/* Group 1: Source, Smart Practice & Difficulty */}
            <div className="space-y-5">
              <div className="space-y-2.5">
                <span className="text-[12.5px] font-bold text-[#140404]">Source</span>
                <div className="grid grid-cols-3 bg-[#EFEFF2] p-1 rounded-full" role="group" aria-label="Question source">
                  {(
                    [
                      { id: 'past', label: 'Past Papers' },
                      { id: 'target', label: 'Target Papers' },
                      { id: 'both', label: 'Both' }
                    ] as const
                  ).map(opt => {
                    const disabled = !pool.sourceAvailability[opt.id];
                    const active = source === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={disabled}
                        aria-pressed={active}
                        onClick={() => !disabled && setSource(opt.id)}
                        className={`py-2 px-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                          disabled
                            ? 'text-[rgba(0,0,0,0.28)] cursor-not-allowed'
                            : active
                              ? 'bg-white text-[#140404] shadow-[0_1px_3px_rgba(20,4,4,0.08)] cursor-pointer'
                              : 'text-[rgba(0,0,0,0.52)] hover:text-[#140404] cursor-pointer'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Spectrum Smart Practice Card directly beneath Source */}
              <SmartPracticeSpectrumCard
                active={smartPractice}
                onToggle={() => setSmartPractice(s => !s)}
                onOpenSettings={onOpenSmartSettings}
              />

              <div className="space-y-2.5">
                <span className="text-[12.5px] font-bold text-[#140404]">Difficulty</span>
                <div className="grid grid-cols-3 gap-2" role="group" aria-label="Difficulty filter">
                  {(
                    [
                      { id: 'all', label: 'All', dot: null },
                      { id: 'normal', label: 'Normal', dot: '#16A34A' },
                      { id: 'hard', label: 'Hard', dot: '#E11D48' }
                    ] as const
                  ).map(d => {
                    const disabled = d.id !== 'all' && !pool.difficultyAvailability[d.id];
                    const active = !disabled && difficulty === d.id;
                    return (
                      <button
                        key={d.id}
                        type="button"
                        disabled={disabled}
                        aria-pressed={active}
                        onClick={() => !disabled && setDifficulty(d.id)}
                        style={
                          active
                            ? {
                                backgroundColor: '#FFFFFF',
                                borderColor: theme.accent,
                                color: theme.accentDark
                              }
                            : undefined
                        }
                        className={`py-2 px-3 rounded-full border-[1.5px] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-all ${
                          disabled
                            ? 'opacity-40 bg-[#FAFAFB] border-[rgba(0,0,0,0.08)] text-[rgba(0,0,0,0.45)] cursor-not-allowed'
                            : active
                              ? 'cursor-pointer'
                              : 'bg-white border-[rgba(0,0,0,0.1)] text-[#140404] hover:border-[#140404] cursor-pointer'
                        }`}
                      >
                        {d.dot ? (
                          <span
                            className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                            style={{ backgroundColor: d.dot }}
                          />
                        ) : null}
                        <span>{d.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Group 2: Questions & Timer (Clean Unboxed Hairline Zone) */}
            <div className="pt-5 border-t border-[rgba(0,0,0,0.06)] space-y-5">
              {/* Questions */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[12.5px] font-bold text-[#140404]">Questions</span>

                  <div className="inline-flex items-center bg-white border border-[rgba(0,0,0,0.11)] rounded-full p-0.5 gap-1">
                    <button
                      type="button"
                      disabled={effectiveCount <= 1 || maxAllowed === 0}
                      onClick={() => stepCount(-5)}
                      aria-label="Decrease questions"
                      className="w-6.5 h-6.5 rounded-full bg-[#F5F5F7] hover:bg-[#140404] hover:text-white disabled:opacity-30 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="min-w-[34px] text-center text-[13px] font-bold tabular-nums">
                      {maxAllowed === 0 ? 0 : effectiveCount}
                    </span>
                    <button
                      type="button"
                      disabled={effectiveCount >= maxAllowed || maxAllowed === 0}
                      onClick={() => stepCount(5)}
                      aria-label="Increase questions"
                      className="w-6.5 h-6.5 rounded-full bg-[#F5F5F7] hover:bg-[#140404] hover:text-white disabled:opacity-30 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {QUESTION_PRESETS.map(n => {
                    const disabled = n > maxAllowed;
                    const active = !disabled && effectiveCount === n;
                    return (
                      <button
                        key={n}
                        type="button"
                        disabled={disabled}
                        aria-pressed={active}
                        onClick={() => !disabled && setQuestionCount(n)}
                        style={
                          active
                            ? {
                                backgroundColor: theme.accentSoft,
                                borderColor: theme.accent,
                                color: theme.accentDark
                              }
                            : undefined
                        }
                        className={`px-3.5 py-1.5 rounded-full border-[1.5px] text-xs font-semibold tabular-nums transition-all ${
                          disabled
                            ? 'bg-transparent border-[rgba(0,0,0,0.06)] text-[rgba(0,0,0,0.26)] cursor-not-allowed'
                            : active
                              ? 'cursor-pointer'
                              : 'bg-white border-[rgba(0,0,0,0.1)] text-[#140404] hover:border-[#140404] cursor-pointer'
                        }`}
                      >
                        {n}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Timer */}
              <div className="space-y-2.5">
                <span className="text-[12.5px] font-bold text-[#140404]">Timer</span>

                <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Time limit">
                  {TIMER_PRESETS.map(tp => {
                    const active = timerPreset === tp.id;
                    return (
                      <button
                        key={tp.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          setTimerPreset(tp.id);
                          setCustomMinutes('');
                        }}
                        style={
                          active
                            ? {
                                backgroundColor: '#FFFFFF',
                                borderColor: theme.accent,
                                color: theme.accentDark
                              }
                            : undefined
                        }
                        className={`px-3.5 py-1.5 rounded-full border-[1.5px] text-xs font-semibold transition-all cursor-pointer ${
                          active
                            ? ''
                            : 'bg-white border-[rgba(0,0,0,0.1)] text-[#140404] hover:border-[#140404]'
                        }`}
                      >
                        {tp.label}
                      </button>
                    );
                  })}

                  <label
                    style={
                      timerPreset === 'custom'
                        ? {
                            backgroundColor: '#FFFFFF',
                            borderColor: theme.accent,
                            color: theme.accentDark
                          }
                        : undefined
                    }
                    className={`mp-custom-timer-pill min-w-[126px] px-3.5 py-1.5 rounded-full border-[1.5px] inline-flex items-center justify-between gap-2 text-xs font-semibold transition-all cursor-text ${
                      timerPreset === 'custom'
                        ? ''
                        : 'bg-white border-[rgba(0,0,0,0.1)] text-[#140404] hover:border-[#140404]'
                    }`}
                  >
                    <input
                      type="number"
                      inputMode="numeric"
                      min="1"
                      max="180"
                      placeholder="Custom"
                      aria-label="Custom minutes"
                      value={customMinutes}
                      onFocus={() => setTimerPreset('custom')}
                      onChange={event => {
                        const val = event.target.value;
                        setCustomMinutes(val);
                        setTimerPreset(val.trim() ? 'custom' : 'none');
                      }}
                      className="mp-no-spin w-[72px] bg-transparent focus:outline-none text-xs font-semibold text-[#140404] placeholder:text-[rgba(0,0,0,0.42)] tabular-nums"
                    />
                    <span className="text-[11px] font-medium text-[rgba(0,0,0,0.45)] flex-shrink-0">
                      min
                    </span>
                  </label>
                </div>
              </div>

              {offlineStatus ? (
                <p role="status" className="text-xs font-medium text-[rgba(0,0,0,0.58)]">
                  {offlineStatus}
                </p>
              ) : null}
            </div>
          </div>
        </div>

        {/* Footer Action Bar */}
        <div className="px-6 sm:px-8 py-4 bg-white border-t border-[rgba(0,0,0,0.07)] flex flex-wrap items-center justify-between gap-3 flex-shrink-0">
          {canSaveOffline ? (
            <button
              type="button"
              disabled={savingOffline || allPapersSaved}
              onClick={onSaveAllPapers}
              className={`px-4 py-2 rounded-full border-[1.5px] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
                allPapersSaved
                  ? 'bg-[#EEFAF2] border-[#22C55E] text-[#15803D] cursor-default'
                  : savingOffline
                    ? 'bg-[#F8F8F9] border-[rgba(0,0,0,0.12)] text-[rgba(0,0,0,0.5)] cursor-wait'
                    : 'bg-white border-[rgba(0,0,0,0.12)] text-[#140404] hover:border-[#140404] cursor-pointer'
              }`}
            >
              {allPapersSaved ? (
                <Check className="w-3.5 h-3.5 stroke-[2.8]" />
              ) : (
                <Download className="w-3.5 h-3.5" />
              )}
              <span>
                {savingOffline
                  ? 'Saving papers…'
                  : allPapersSaved
                    ? 'All papers saved'
                    : 'Save all papers'}
              </span>
            </button>
          ) : (
            <span />
          )}

          <div className="flex items-center gap-2.5 ml-auto">
            {examAllowed ? (
              <button
                type="button"
                disabled={maxAllowed === 0 || savingOffline}
                onClick={() => handleLaunch('exam')}
                className="px-5 py-2.5 rounded-full bg-white hover:bg-[#140404] hover:text-white border-[1.5px] border-[rgba(0,0,0,0.16)] hover:border-[#140404] disabled:opacity-35 text-[#140404] text-[13.5px] font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Clock className="w-3.5 h-3.5" />
                <span>Exam</span>
              </button>
            ) : null}

            <button
              type="button"
              disabled={maxAllowed === 0 || savingOffline}
              onClick={() => handleLaunch('practice')}
              style={
                {
                  '--cta-accent': '#15803D',
                  '--cta-border': '#15803D'
                } as React.CSSProperties
              }
              className="mp-practice-cta px-6 py-2.5 rounded-full border-[1.5px] disabled:opacity-35 text-[13.5px] font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Practice</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
