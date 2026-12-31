import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, Award, BarChart3, BookOpen, Calendar, Check, CheckCircle2, ChevronRight, CloudOff, Code2, Compass, Cpu, Droplet, Flag, Lightbulb, Settings, Sigma, Sparkles, Target, X, Zap } from 'lucide-react';
import { PreviewDialog } from './PreviewDialog';
import { BuiltInAvatarGlyph, SmartPracticePrismIllustration, isBuiltInAvatar, type BatchOption, type MoraSettingsProps, type MoraSettingsState } from './avatarGlyphs';
import { MoraSelect } from './MoraSelect';
import { previewBatches } from './SignInPreview';
import { GuestAccountPrompt } from './GuestAccountPrompt';
import { YouLeaderboards, type LeaderboardMetric, type LeaderboardResponse, type LeaderboardScope } from './YouLeaderboards';

type Attempt = { completed_at: string; score: number; total: number; time_taken: number; manual_total?: number; manual_completed?: number };
type Flagged = { id: string; title: string; subject: string; module: string; canPractice: boolean; previewPending?: boolean };
type StudyModule = { id: string; label: string; color: string; tint: string; accuracy: number | null; quizzes: number };
type Coverage = { attempted: number; total: number };
type Detail = { coverage: Coverage | null; topics: { label: string; attempted: number | null; count: number }[] };
type Topic = { subject: string; module: string; unit: number; title: string; priority: number; misses: number; correct: number };
type Paper = { id: string; title: string; date: string; score: number | null; automatic: string; subject: string; color: string; tint: string; review?: string | null };
type SavedAttempt = Paper & { review: string | null; time: number; manual: string; verification: string; assisted: boolean };
type Milestone = { id: string; title: string; progress: number; unlocked: boolean };
type Profile = {
  display_name: string; avatar_url?: string; avatar_style?: string; avatar_icon?: string;
  avatar_color?: string; avatar_bg?: string; public_profile?: boolean; leaderboard_visible?: boolean;
};
type Avatar = { id: string; label: string; icon: string; style: string; color?: string; bg?: string };
type YouScreen = 'analytics' | 'history' | 'stats' | 'profile' | 'weakAreas' | 'achievements' | 'leaderboards';
type StudyData = {
  profile: Profile;
  batch: number | null;
  department: string | null;
  batchAvailable: boolean;
  sessions: Attempt[];
  modules: StudyModule[];
  flags: Flagged[] | null;
  papers: Paper[];
  attempts: SavedAttempt[];
  avatars: Avatar[];
  milestones: Milestone[];
};
export type LiveYouProps = {
  owner: string | null;
  screen: YouScreen;
  ready: boolean;
  initialData?: StudyData | null;
  load: (retry: boolean) => Promise<StudyData>;
  loadFlags?: () => Promise<Flagged[] | null>;
  loadSmart: () => Promise<{ topics: Topic[]; complete: boolean }>;
  loadModule: (id: string) => Promise<Detail>;
  loadLeaderboard?: (params: { scope: LeaderboardScope; metric: LeaderboardMetric; semesterId?: string | null }) => Promise<LeaderboardResponse>;
  setBatch: (batch: number) => Promise<number>;
  batchPromptDismissed: boolean;
  dismissBatchPrompt: () => void;
  clearFlag: (subject: string, id: string) => void;
  practiceFlags: (subject: string, id?: string) => void;
  practiceTopic: (subject: string, unit: number) => void;
  openPaper: (id: string) => void;
  showResponses: (id: string) => void;
  takeReview: () => string | null;
  updateProfile: (patch: Partial<Profile>) => Promise<Profile>;
  uploadAvatar: (input: HTMLInputElement) => Promise<Profile | undefined>;
  exportRecovery: () => void;
  readSettingsAccount: () => { email: string; googleConnected: boolean; googleOnly?: boolean; googleEmail?: string; semester: MoraSettingsState['semester'] };
  updateEmail: (email: string) => Promise<boolean>;
  requestPasswordSetup: () => Promise<void>;
  changePassword: (current: string, next: string) => Promise<void>;
  toggleGoogle: () => Promise<boolean | null>;
  clearFlags: () => Promise<void>;
  signOut: () => Promise<void>;
  navigate: (page: YouScreen | 'dashboard' | 'landing') => void;
  signIn: () => void;
  signUp?: () => void;
};

const button = 'inline-flex items-center justify-center gap-2 rounded-full border border-[#E5E5E5] bg-white px-4 py-2.5 text-xs font-medium hover:border-[#191919] active:scale-[0.97] active:duration-150 transition-[border-color,background-color,color,scale] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer';
function StudyStatus({ title, detail, retry, error = false, empty = false }: {
  title: string; detail?: string; retry?: () => void; error?: boolean; empty?: boolean;
}) {
  const Icon = empty ? BarChart3 : CloudOff;
  return (
    <div className="you-status">
      <span className="you-status-icon"><Icon size={17} aria-hidden="true" /></span>
      <div className="min-w-0 flex-1 wrap-anywhere" role={error ? 'alert' : undefined}>
        <strong>{title}</strong>
        {detail && <small>{detail}</small>}
      </div>
      {retry && <button className={button} type="button" onClick={retry}>Retry</button>}
    </div>
  );
}
const primary = 'inline-flex items-center justify-center gap-2 rounded-full bg-[#140404] px-4 py-2.5 text-xs font-semibold text-white hover:opacity-85 active:scale-[0.97] active:duration-150 transition-[opacity,scale] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer';
const panelTitle = 'text-xl font-semibold tracking-[-0.3px]';
const secondary = 'mt-1 text-xs leading-relaxed text-[#666666]';
const periods = ['Week', 'Month', 'Year', 'All time'] as const;
type Period = typeof periods[number];
const dateLabel = (date: Date) => date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const accuracy = (score: number, total: number) => total ? `${Math.round(score / total * 100)}%` : '—';

function History({ attempts, takeReview, showResponses, goBack }: {
  attempts: SavedAttempt[];
  takeReview: LiveYouProps['takeReview'];
  showResponses: LiveYouProps['showResponses'];
  goBack: () => void;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const selectedRow = useRef<HTMLLIElement>(null);
  useEffect(() => {
    const requested = takeReview();
    if (!requested) return;
    setSelected(requested);
    showResponses(requested);
  }, [showResponses, takeReview]);
  useEffect(() => {
    if (selected) selectedRow.current?.focus();
  }, [selected]);
  return (
    <section className="you-overview-card" aria-label="Quiz history">
      <button
        type="button"
        onClick={goBack}
        aria-label="Back"
        title="Back"
        className="w-11 h-11 -ml-2 mb-3 rounded-full inline-flex items-center justify-center text-[#454545] hover:text-[#191919] hover:bg-[rgba(20,4,4,0.05)] transition-colors cursor-pointer"
      >
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth={2.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20 12H4m7-7-7 7 7 7" />
        </svg>
      </button>
      <h2 className={panelTitle}>Quiz history</h2>
      {attempts.length ? (
        <ul className="mt-4 divide-y divide-[#E5E5E5]">
          {attempts.map(attempt => (
            <li key={attempt.id} ref={attempt.id === selected ? selectedRow : null} tabIndex={attempt.id === selected ? -1 : undefined}
              className={`flex flex-wrap items-center justify-between gap-3 py-4 ${attempt.id === selected ? 'rounded-xl bg-[#F7F7F8] px-3' : ''}`}>
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-semibold">{attempt.title}</h3>
                <p className={secondary}>{attempt.automatic}{attempt.manual && ` · ${attempt.manual}`}{attempt.assisted && ' · Assisted'} · {dateLabel(new Date(attempt.date))}</p>
                <p className={secondary}>{attempt.verification}{attempt.time > 0 && ` · ${Math.floor(attempt.time / 60)}m ${attempt.time % 60}s`}</p>
              </div>
              <span className="rounded-lg bg-[#F7F7F8] px-2 py-1 text-sm font-semibold tabular-nums">{attempt.score === null ? '—' : `${attempt.score}%`}</span>
              {attempt.review && <button type="button" className={button} onClick={() => { showResponses(attempt.id); setSelected(attempt.id); }}>View saved responses</button>}
              {attempt.id === selected && <div className="basis-full"><slot name="attempt-review" /></div>}
            </li>
          ))}
        </ul>
      ) : <p className={secondary}>Complete a quiz to see it here.</p>}
    </section>
  );
}

function dayStart(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function Activity({ sessions, openHistory }: { sessions: Attempt[]; openHistory: () => void }) {
  const [period, setPeriod] = useState<Period>('Week');
  const [hovered, setHovered] = useState<number | null>(null);
  const [focused, setFocused] = useState<number | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const today = dayStart(new Date());
  const monday = new Date(today);
  monday.setDate(today.getDate() - (today.getDay() + 6) % 7);
  const starts = period === 'Week'
    ? Array.from({ length: 7 }, (_, index) => new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + index))
    : period === 'Month'
    ? Array.from({ length: Math.ceil(new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate() / 7) }, (_, index) => new Date(today.getFullYear(), today.getMonth(), index * 7 + 1))
    : period === 'Year'
    ? Array.from({ length: 12 }, (_, month) => new Date(today.getFullYear(), month, 1))
    : [...new Set(sessions.map(row => new Date(row.completed_at).getFullYear()).filter(Number.isFinite))].sort((a, b) => a - b).map(year => new Date(year, 0, 1));
  const end = period === 'Week' ? new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + 7)
    : period === 'Month' ? new Date(today.getFullYear(), today.getMonth() + 1, 1)
    : new Date(today.getFullYear() + 1, 0, 1);
  const bars = starts.map((start, index) => {
    const stop = starts[index + 1] ?? end;
    const rows = sessions.filter(row => {
      const date = new Date(row.completed_at);
      return date >= start && date < stop;
    });
    const totals = rows.reduce((sum, row) => ({
      total: sum.total + Number(row.total || 0), correct: sum.correct + Number(row.score || 0),
      seconds: sum.seconds + Number(row.time_taken || 0),
      manual: sum.manual + Number(row.manual_completed || 0),
      written: sum.written + Number(row.manual_total || 0)
    }), { total: 0, correct: 0, seconds: 0, manual: 0, written: 0 });
    const label = period === 'Week' ? start.toLocaleDateString('en', { weekday: 'short' })
      : period === 'Month' ? String(start.getDate())
      : period === 'Year' ? start.toLocaleDateString('en', { month: 'short' })
      : String(start.getFullYear());
    return { ...totals, label, start, count: rows.length };
  });
  const totals = bars.reduce((sum, bar) => ({
    total: sum.total + bar.total, correct: sum.correct + bar.correct, seconds: sum.seconds + bar.seconds,
    manual: sum.manual + bar.manual, written: sum.written + bar.written, count: sum.count + bar.count,
  }), { total: 0, correct: 0, seconds: 0, manual: 0, written: 0, count: 0 });
  const active = hovered ?? focused ?? selected;
  const point = active === null ? null : bars[active];
  const maximum = Math.max(1, ...bars.map(bar => bar.total));

  return (
    <section className="you-overview-card you-snap-section" aria-label="Learning activity">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className={panelTitle}>Learning activity</h2>
          <p className={secondary}>{period === 'All time' ? 'All available history' : `${dateLabel(starts[0])} – ${dateLabel(new Date(end.getTime() - 1))}`}</p>
        </div>
        <div className="flex flex-wrap rounded-full bg-[#F7F7F8] p-1">
          {periods.map(value => (
            <button key={value} type="button" aria-pressed={period === value}
              className={`rounded-full px-3 py-1.5 text-xs cursor-pointer ${period === value ? 'bg-white shadow-xs' : 'text-[#666666]'}`}
              onClick={() => { setPeriod(value); setHovered(null); setFocused(null); setSelected(null); }}>{value}</button>
          ))}
        </div>
      </div>
      {totals.count ? (
        <>
          <dl className="my-6 grid grid-cols-3 gap-2 border-b border-[#E5E5E5] pb-5 sm:gap-5">
            {[['Questions solved', totals.total], ['Automatic accuracy', accuracy(totals.correct, totals.total)],
              ['Reported study time', `${Math.floor(totals.seconds / 3600)}h ${Math.floor(totals.seconds / 60) % 60}m`]].map(([label, value]) =>
                <div key={label} className="flex flex-col-reverse gap-1">
                  <dt className="text-xs text-[#666666]">{label}</dt><dd className="text-lg sm:text-3xl tabular-nums font-medium">{value}</dd>
                </div>)}
          </dl>
          {!!totals.written && <p className="text-xs text-[#666666] mb-3">Written work completed: {totals.manual}/{totals.written}</p>}
          {totals.total > 0 && (
            <>
              <div className="min-h-7 text-xs text-[#666666]" aria-live="polite">
                {point ? `${dateLabel(point.start)} · ${point.total} questions · ${accuracy(point.correct, point.total)} correct` : 'Select a bar for details'}
              </div>
              <div className="overflow-x-auto">
                <div className="flex min-w-full gap-1.5" style={{ width: `max(100%, ${bars.length * 38}px)` }}>
                  {bars.map((bar, index) => (
                    <button key={bar.start.toISOString()} type="button" aria-pressed={selected === index}
                      aria-label={`${bar.label}, ${bar.total} questions, ${accuracy(bar.correct, bar.total)} correct`}
                      className="min-w-0 flex-1 flex flex-col justify-end items-center gap-2 px-1 pt-1 text-[10px] text-[#666666] cursor-pointer"
                      onPointerEnter={event => { if (event.pointerType === 'mouse') setHovered(index); }}
                      onPointerLeave={() => setHovered(null)} onFocus={() => setFocused(index)} onBlur={() => setFocused(null)}
                      onClick={() => setSelected(selected === index ? null : index)}>
                      <span className="h-32 flex w-full max-w-9 items-end border-b border-[#E5E5E5]">
                        <span className={`w-full min-h-[2px] overflow-hidden rounded-t-md flex flex-col justify-end transition-colors ${active === index ? 'bg-[#D5C6FB]' : 'bg-[#FADDD5]'}`}
                          style={{ height: `${bar.total / maximum * 100}%` }}>
                          <span className={`w-full transition-colors ${active === index ? 'bg-[#6D28D9]' : 'bg-[#139A50]'}`}
                            style={{ height: `${bar.total ? Math.min(100, bar.correct / bar.total * 100) : 0}%` }} />
                        </span>
                      </span>
                      <span>{bar.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </>
      ) : <StudyStatus title="No learning activity in this period." empty />}
      <button type="button" className={`${button} mt-5`} onClick={openHistory}>View quiz history <ArrowRight size={14} /></button>
    </section>
  );
}

function CoverageTrack({ coverage, label, color }: { coverage: Coverage | null; label: string; color: string }) {
  if (!coverage) return <StudyStatus title="Coverage unavailable" />;
  if (coverage.total === 0) return <span className="text-xs text-[#666666]">No eligible questions</span>;
  return (
    <div className="space-y-1.5">
      <p className="text-xs font-medium tabular-nums">{coverage.attempted}/{coverage.total} covered</p>
      <progress className="you-coverage-meter" aria-label={`${label} question coverage`}
        aria-valuetext={`${coverage.attempted} of ${coverage.total} questions covered`}
        value={coverage.attempted} max={coverage.total} style={{ color }} />
    </div>
  );
}

function LoadingYou() {
  return (
    <main className="mx-auto max-w-[1160px] px-4 pt-6 pb-10 sm:px-6 sm:pt-10 sm:pb-12">
      <p role="status" className="sr-only">Loading your study activity…</p>
      <div aria-hidden="true" className="space-y-6">
        <div className="flex items-center gap-4">
          <div className="you-loading-shape size-12 shrink-0 rounded-xl" />
          <div className="space-y-2 w-[min(14rem,60%)]">
            <div className="you-loading-shape h-6 rounded-lg" />
            <div className="you-loading-shape h-3 w-3/5 rounded-md" />
          </div>
        </div>
        <div className="flex gap-3 border-b border-[#E5E5E5] pb-3 sm:gap-8">
          <div className="you-loading-shape h-4 w-16 rounded-md" />
          <div className="you-loading-shape h-4 w-24 rounded-md" />
          <div className="you-loading-shape h-4 w-20 rounded-md" />
        </div>
        <div className="you-loading-shape h-52 rounded-xl sm:h-56" />
        <div className="you-loading-shape h-40 rounded-xl sm:h-44" />
        <div className="you-loading-shape h-36 rounded-xl sm:h-40" />
      </div>
    </main>
  );
}

function LoadingStudySection({ label }: { label: string }) {
  return (
    <div className="mt-3">
      <p role="status" className="sr-only">{label}</p>
      <div aria-hidden="true" className="you-loading-shape h-20 rounded-xl" />
    </div>
  );
}

let settingsLoadPromise: Promise<React.FC<MoraSettingsProps> | null> | null = null;
function loadSettingsComponent(): Promise<React.FC<MoraSettingsProps> | null> {
  const existing = (window as unknown as { MoraSettingsUI?: { MoraSettings?: React.FC<MoraSettingsProps> } }).MoraSettingsUI?.MoraSettings;
  if (existing) return Promise.resolve(existing);
  if (settingsLoadPromise) return settingsLoadPromise;
  settingsLoadPromise = new Promise(resolve => {
    const script = document.createElement('script');
    script.src = '/vendor/react-question/settings.min.js?v=328';
    script.async = true;
    script.onload = () => {
      const comp = (window as unknown as { MoraSettingsUI?: { MoraSettings?: React.FC<MoraSettingsProps> } }).MoraSettingsUI?.MoraSettings || null;
      if (!comp) settingsLoadPromise = null;
      resolve(comp);
    };
    script.onerror = () => {
      settingsLoadPromise = null;
      resolve(null);
    };
    document.head.appendChild(script);
  });
  return settingsLoadPromise;
}

function LazyMoraSettings(props: MoraSettingsProps) {
  const [Comp, setComp] = useState<React.FC<MoraSettingsProps> | null>(() => {
    return (window as unknown as { MoraSettingsUI?: { MoraSettings?: React.FC<MoraSettingsProps> } }).MoraSettingsUI?.MoraSettings || null;
  });
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (Comp) return;
    let active = true;
    loadSettingsComponent().then(loaded => {
      if (!active) return;
      if (loaded) setComp(() => loaded);
      else setFailed(true);
    });
    return () => { active = false; };
  }, [Comp]);

  if (Comp) return <Comp {...props} />;
  return (
    <div className="mx-auto max-w-xl px-6 py-16 text-center text-sm text-[#595959]">
      {failed ? (
        <div className="space-y-3">
          <p>Settings could not load right now.</p>
          <button
            type="button"
            onClick={props.onBack}
            aria-label="Back"
            title="Back"
            className="w-11 h-11 rounded-full inline-flex items-center justify-center text-[#454545] hover:text-[#191919] hover:bg-[rgba(20,4,4,0.05)] transition-colors cursor-pointer"
          >
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth={2.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20 12H4m7-7-7 7 7 7" />
            </svg>
          </button>
        </div>
      ) : (
        <div className="space-y-4" aria-busy="true">
          <p role="status" className="sr-only">Loading settings…</p>
          <div className="you-loading-shape h-40 rounded-xl" aria-hidden="true" />
          <div className="you-loading-shape h-36 rounded-xl" aria-hidden="true" />
          <div className="you-loading-shape h-32 rounded-xl" aria-hidden="true" />
        </div>
      )}
    </div>
  );
}

function YouModuleIcon({ id, label, color }: { id: string; label: string; color: string }) {
  const k = `${id} ${label}`.toLowerCase();
  if (k.includes('material')) return <Compass size={20} style={{ color }} aria-hidden="true" />;
  if (k.includes('fluid')) return <Droplet size={20} style={{ color }} aria-hidden="true" />;
  if (k.includes('mechanic')) return <Lightbulb size={20} style={{ color }} aria-hidden="true" />;
  if (k.includes('math')) return <Sigma size={20} style={{ color }} aria-hidden="true" />;
  if (k.includes('computer') || k === 'cs' || k.startsWith('cs ')) return <Code2 size={20} style={{ color }} aria-hidden="true" />;
  if (k.includes('electric')) return <Cpu size={20} style={{ color }} aria-hidden="true" />;
  return <BookOpen size={20} style={{ color }} aria-hidden="true" />;
}

function AnimatedNumber({ value, ready }: { value: number; ready: boolean }) {
  const [display, setDisplay] = useState(0);
  const prevRef = useRef(0);

  useEffect(() => {
    if (!ready) {
      prevRef.current = 0;
      setDisplay(0);
      return;
    }
    const reduced = typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || prevRef.current === value) {
      prevRef.current = value;
      setDisplay(value);
      return;
    }
    const from = prevRef.current;
    const delta = value - from;
    const duration = 560;
    const start = performance.now();
    let frame = 0;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const next = Math.round(from + delta * eased);
      setDisplay(next);
      if (t < 1) frame = requestAnimationFrame(step);
      else {
        prevRef.current = value;
        setDisplay(value);
      }
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [value, ready]);

  return <>{display}</>;
}

export function LiveYou(props: LiveYouProps) {
  const [selectedTab, setTab] = useState<'Overview' | 'Modules & Papers' | 'Leaderboards'>('Overview');
  const tab = props.screen === 'achievements' || props.screen === 'leaderboards'
    ? 'Leaderboards' : props.screen === 'analytics' ? selectedTab : 'Overview';
  const [data, setData] = useState<StudyData | null>(() => (props.owner ? (props.initialData ?? null) : null));
  const [smart, setSmart] = useState<Awaited<ReturnType<LiveYouProps['loadSmart']>> | null>(null);
  const [failure, setFailure] = useState(false);
  const [request, setRequest] = useState(0);
  const [allFlags, setAllFlags] = useState(false);
  const [flagModule, setFlagModule] = useState('');
  const [module, setModule] = useState<StudyModule | null>(null);
  const [detail, setDetail] = useState<Detail | null>(null);
  const [detailError, setDetailError] = useState(false);
  const [detailRequest, setDetailRequest] = useState(0);
  const [knownCoverage, setKnownCoverage] = useState<Record<string, Coverage | null>>({});
  const [moduleDetails, setModuleDetails] = useState<Record<string, Detail>>({});
  const [coverageReady, setCoverageReady] = useState(false);
  const [barsRevealed, setBarsRevealed] = useState(false);
  const [masteryFilter, setMasteryFilter] = useState<'active' | 'all'>('active');
  const [batchDialog, setBatchDialog] = useState(false);
  const [batchInput, setBatchInput] = useState('');
  const [batchError, setBatchError] = useState('');
  const [saving, setSaving] = useState(false);
  const prevOwnerRef = useRef<string | null>(props.owner);
  const smartLoadedForRef = useRef<string | null>(null);
  const flagsHydratedForRef = useRef<StudyData | null>(null);
  const coverageLoadedForRef = useRef<string | null>(null);

  useEffect(() => {
    if (!props.owner) {
      prevOwnerRef.current = null;
      setData(null);
      return;
    }
    let current = true;
    setFailure(false);
    const ownerChanged = prevOwnerRef.current !== props.owner;
    prevOwnerRef.current = props.owner;
    if (ownerChanged || request > 0) {
      setData(request === 0 ? (props.initialData ?? null) : null);
    }
    setSmart(null);
    setKnownCoverage({});
    setModuleDetails({});
    setCoverageReady(false);
    setBarsRevealed(false);
    smartLoadedForRef.current = null;
    flagsHydratedForRef.current = null;
    coverageLoadedForRef.current = null;
    props.load(request > 0).then(snapshot => {
      if (!current) return;
      setData(snapshot);
      if (snapshot.batchAvailable && snapshot.batch === null && !props.batchPromptDismissed) setBatchDialog(true);
    }).catch(() => { if (current) setFailure(true); });
    return () => { current = false; };
  }, [props.owner, request]);

  // Hydrate V2 flagged question previews asynchronously only when Overview or All Flags is visible.
  useEffect(() => {
    if (!data || !props.loadFlags || flagsHydratedForRef.current === data) return;
    const needsOverviewFlags = (props.screen === 'analytics' && tab === 'Overview') || allFlags;
    if (!needsOverviewFlags) return;
    if (!Array.isArray(data.flags) || !data.flags.some(flag => flag.previewPending)) {
      flagsHydratedForRef.current = data;
      return;
    }
    let active = true;
    flagsHydratedForRef.current = data;
    props.loadFlags().then(hydrated => {
      if (!active) return;
      if (Array.isArray(hydrated)) {
        setData(previous => {
          if (!previous) return previous;
          const kept = new Set((previous.flags ?? []).map(f => `${f.subject}:${f.id}`));
          const merged = hydrated.filter(f => kept.has(`${f.subject}:${f.id}`));
          return { ...previous, flags: merged };
        });
      } else {
        setData(previous => previous && {
          ...previous,
          flags: previous.flags?.map(flag => ({
            ...flag,
            title: flag.title || `Saved question ${flag.id}`,
            previewPending: false
          })) ?? null
        });
      }
    }).catch(() => {
      if (!active) return;
      setData(previous => previous && {
        ...previous,
        flags: previous.flags?.map(flag => ({
          ...flag,
          title: flag.title || `Saved question ${flag.id}`,
          previewPending: false
        })) ?? null
      });
    });
    return () => { active = false; };
  }, [data, props.screen, tab, allFlags]);

  // Load Smart Practice priorities only when Overview or Weak Areas is active (never on History/Settings/Leaderboards).
  useEffect(() => {
    const loadKey = `${props.owner ?? ''}:${request}`;
    if (!data || smartLoadedForRef.current === loadKey) return;
    const needsSmart = (props.screen === 'analytics' && tab === 'Overview') || props.screen === 'weakAreas';
    if (!needsSmart) return;
    let active = true;
    smartLoadedForRef.current = loadKey;
    props.loadSmart().then(value => {
      if (active) setSmart(value);
    }).catch(() => {
      if (active) setSmart({ topics: [], complete: false });
    });
    return () => { active = false; };
  }, [data, props.owner, props.screen, request, tab]);

  // Batch module coverage loads only when the Modules & Papers tab is opened.
  useEffect(() => {
    const loadKey = `${props.owner ?? ''}:${request}`;
    if (!data || tab !== 'Modules & Papers') return;
    if (coverageLoadedForRef.current === loadKey) return;
    const modules = data.modules;
    if (!modules?.length) {
      coverageLoadedForRef.current = loadKey;
      setCoverageReady(true);
      return;
    }
    let active = true;
    coverageLoadedForRef.current = loadKey;
    setCoverageReady(false);
    Promise.allSettled(
      modules.map(row => props.loadModule(row.id).then(value => ({ id: row.id, value })))
    ).then(results => {
      if (!active) return;
      const nextCoverage: Record<string, Coverage | null> = {};
      const nextDetails: Record<string, Detail> = {};
      for (const res of results) {
        if (res.status === 'fulfilled') {
          nextCoverage[res.value.id] = res.value.value.coverage;
          nextDetails[res.value.id] = res.value.value;
        }
      }
      setKnownCoverage(nextCoverage);
      setModuleDetails(nextDetails);
      setCoverageReady(true);
    });
    return () => { active = false; };
  }, [data, tab]);

  useEffect(() => {
    if (tab !== 'Modules & Papers' || !coverageReady) {
      setBarsRevealed(false);
      return;
    }
    const reduced = typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setBarsRevealed(true);
      return;
    }
    let f1 = 0;
    let f2 = 0;
    f1 = requestAnimationFrame(() => {
      f2 = requestAnimationFrame(() => setBarsRevealed(true));
    });
    return () => {
      cancelAnimationFrame(f1);
      cancelAnimationFrame(f2);
    };
  }, [tab, coverageReady, masteryFilter]);

  useEffect(() => {
    if (!module) return;
    let current = true;
    const cached = moduleDetails[module.id];
    if (cached && detailRequest === 0) {
      setDetail(cached);
      setDetailError(false);
      return;
    }
    setDetail(cached || null);
    setDetailError(false);
    props.loadModule(module.id).then(value => {
      if (current) {
        setDetail(value);
        setKnownCoverage(previous => ({ ...previous, [module.id]: value.coverage }));
        setModuleDetails(previous => ({ ...previous, [module.id]: value }));
      }
    }).catch(() => { if (current) setDetailError(true); });
    return () => { current = false; };
  }, [module, detailRequest]);

  if (!props.ready || (props.owner && !data && !failure)) return <LoadingYou />;
  if (!props.owner) return (
    <main className="relative mx-auto max-w-[1160px] px-4 pt-6 pb-12 sm:px-6 sm:pt-10 sm:pb-16 min-h-[72vh]" data-you-guest-gate="">
      {/* Blurred visual preview of the You study space */}
      <div aria-hidden="true" className="pointer-events-none select-none blur-[6px] opacity-80 space-y-7">
        <header className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="size-12 shrink-0 rounded-full bg-[#EAFAEE] text-[#008A5E] font-bold grid place-items-center">U</span>
            <div>
              <div className="text-2xl font-semibold text-[#140404]">UoM Student</div>
              <div className="mt-1 inline-flex items-center gap-2 text-xs text-[#666666]">
                <span className="you-batch-badge">Batch 25</span>
                <span>Semester 1</span>
              </div>
            </div>
          </div>
          <span className={button}><Settings size={16} /></span>
        </header>
        <div className="flex gap-8 border-b border-[#E5E5E5] pb-3 text-sm">
          <span className="font-semibold text-[#140404]">Overview</span>
          <span className="text-[#666666]">Modules &amp; Papers</span>
          <span className="text-[#666666]">Leaderboards</span>
        </div>
        <section className="you-overview-card space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#5B7BFF]">Smart Practice Engine</p>
              <h2 className={panelTitle}>Smart Practice · Most Attention Needed</h2>
            </div>
            <span className={primary}>Start Smart Practice</span>
          </div>
          <div className="space-y-2.5">
            {[['Atomic Bonding & Crystal Lattices', 'Material Science · 4 misses', '62%'],
              ['Hydrostatic Thrust & Manometry', 'Fluid Mechanics · 3 misses', '71%'],
              ['Complex Numbers & Argand Plane', 'Mathematics · 2 misses', '78%']].map(([t, sub, acc]) => (
              <div key={t} className="rounded-2xl border border-[#E5E5E5] bg-white px-4 py-3 flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-[#140404]">{t}</div>
                  <div className="text-xs text-[#666666]">{sub}</div>
                </div>
                <span className="text-xs font-semibold text-[#140404]">{acc}</span>
              </div>
            ))}
          </div>
        </section>
        <section className="you-overview-card space-y-4">
          <h2 className={panelTitle}>Learning activity</h2>
          <div className="grid grid-cols-7 gap-3 items-end h-28 pt-2">
            {[42, 68, 30, 88, 54, 76, 62].map((h, i) => (
              <div key={i} className="h-full flex items-end">
                <div className="w-full rounded-t-md bg-[#139A50]/80" style={{ height: `${h}%` }} />
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Crisp centered account prompt overlay */}
      <div className="absolute inset-0 z-40 flex items-start sm:items-center justify-center p-4 pt-8 sm:p-6 bg-white/30 backdrop-blur-[2px]">
        <GuestAccountPrompt
          isOpen
          inline
          reason={props.screen === 'profile' ? 'settings' : 'you'}
          onCreateAccount={() => (props.signUp ? props.signUp() : props.signIn())}
          onSignIn={props.signIn}
        />
      </div>
    </main>
  );
  if (!data) return (
    <section className="mx-auto max-w-[1160px] px-4 pt-6 pb-10 sm:px-6 sm:pt-10 sm:pb-12">
      <StudyStatus title="Your study progress could not load." detail="Try again to load your activity." retry={() => setRequest(request + 1)} error />
    </section>
  );

  function dismissBatch() {
    if (saving) return;
    props.dismissBatchPrompt();
    setBatchDialog(false);
  }

  async function saveBatch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!batchInput) {
      setBatchError('Choose your batch.');
      return;
    }
    setSaving(true);
    setBatchError('');
    try {
      const batch = await props.setBatch(Number(batchInput));
      setData(previous => previous && { ...previous, batch });
      setBatchDialog(false);
    } catch {
      setBatchError('Could not save your intake batch. Try again.');
    } finally {
      setSaving(false);
    }
  }

  const flags = data.flags ?? [];
  const visibleFlags = flagModule ? flags.filter(flag => flag.subject === flagModule) : flags;
  const flagGroups = [...new Map(flags.map(flag => [flag.subject, flag.module]))];
  const top = smart?.topics[0];
  const activity = <Activity sessions={data.sessions} openHistory={() => props.navigate('history')} />;
  const hasReview = props.screen === 'weakAreas' || (props.screen !== 'stats' && (flags.length > 0 || !!top));
  const goOverview = () => { setTab('Overview'); props.navigate('analytics'); };
  const avatar = data.avatars.find(item => item.id === data.profile.avatar_icon);
  const avatarPreset = isBuiltInAvatar(data.profile.avatar_icon) ? data.profile.avatar_icon : '';
  const legacyAvatar = avatar && avatar.id !== 'initials' ? avatar.icon : data.profile.display_name.trim().slice(0, 2).toUpperCase();

  if (props.screen === 'profile') {
    const account = props.readSettingsAccount();
    const pendingSection = (window as unknown as { _moraSettingsInitialSection?: 'account' | 'quiz' | 'notifications' | 'data' })._moraSettingsInitialSection;
    if (pendingSection) {
      delete (window as unknown as { _moraSettingsInitialSection?: string })._moraSettingsInitialSection;
    }
    const saveProfile = async (patch: Partial<Profile>) => {
      const profile = await props.updateProfile(patch);
      if (!profile) throw new Error('Could not save your profile. Try again.');
      setData(previous => previous && { ...previous, profile });
    };
    return <LazyMoraSettings
      initialSection={pendingSection || 'account'}
      initialSettings={{ ...account, displayName: data.profile.display_name,
        batch: data.batch === null ? '' : ('Batch ' + data.batch) as BatchOption,
        avatarPreset, avatarBg: data.profile.avatar_bg || '#E0F2FE', avatarPhotoUrl: data.profile.avatar_url || null }}
      googleEmail={account.googleEmail}
      legacyAvatar={<span className="text-sm font-semibold" style={{ color: data.profile.avatar_color || '#140404' }}>{legacyAvatar}</span>}
      onBack={goOverview}
      onHome={() => props.navigate('landing')}
      onSignOut={props.signOut}
      onSaveProfile={async (name, email) => {
        const changedName = name !== data.profile.display_name;
        if (changedName) await saveProfile({ display_name: name });
        if (email !== account.email) {
          try { return await props.updateEmail(email) ? 'Check your inbox to confirm the email change.' : 'Account details saved.'; }
          catch (error) {
            if (changedName) throw new Error('Display name saved. ' + (error instanceof Error ? error.message : 'Email change could not be requested.'));
            throw error;
          }
        }
        return 'Account details saved.';
      }}
      onSetBatch={async value => {
        if (data.batch !== null) throw new Error('Your intake batch is set. Ask an admin to correct it.');
        const batch = await props.setBatch(Number(value.replace('Batch ', '')));
        setData(previous => previous && { ...previous, batch, batchAvailable: true });
        setBatchDialog(false);
        return ('Batch ' + batch) as BatchOption;
      }}
      onUploadAvatar={async input => {
        const profile = await props.uploadAvatar(input);
        if (!profile?.avatar_url) throw new Error('Could not upload your profile picture. Try again.');
        setData(previous => previous && { ...previous, profile });
        return profile.avatar_url;
      }}
      onSaveAvatar={async (preset, background, keepPhoto) => {
        const appearance: Partial<Profile> = { avatar_bg: background };
        if (!keepPhoto && preset) Object.assign(appearance, { avatar_icon: preset, avatar_style: 'built-in', avatar_url: '' });
        else if (!keepPhoto && data.profile.avatar_url) Object.assign(appearance, { avatar_icon: 'initials', avatar_style: 'initials', avatar_url: '' });
        await saveProfile(appearance);
      }}
      onPasswordSetup={account.googleOnly ? props.requestPasswordSetup : undefined}
      onChangePassword={props.changePassword}
      onGoogle={props.toggleGoogle}
      onClearFlags={async () => {
        await props.clearFlags();
        setData(previous => previous && { ...previous, flags: [] });
      }}
      onExport={props.exportRecovery}
    />;
  }

  const milestones = (
    <section className="you-overview-card you-snap-section" aria-label="Milestones">
      <h2 className={panelTitle}>Milestones</h2>
      <p className={secondary}>{data.milestones.filter(item => item.unlocked).length}/{data.milestones.length} unlocked</p>
      <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {data.milestones.map(item => (
          <li key={item.id} className="rounded-2xl border border-[#E5E5E5] p-4 text-center">
            <Award className="mx-auto mb-2" color={item.unlocked ? '#6D28D9' : '#666666'} />
            <h3 className="text-sm font-medium">{item.title}</h3><p className={secondary}>{item.unlocked ? 'Unlocked' : `${item.progress}%`}</p>
          </li>
        ))}
      </ul>
    </section>
  );
  const renderFlag = (flag: Flagged) => (
    <article key={`${flag.subject}:${flag.id}`} className="rounded-2xl border border-[#E5E5E5] p-4 flex flex-col">
      <p className="text-xs text-[#666666]">{flag.module}</p>
      {flag.previewPending && !flag.title ? (
        <div className="mt-2 mb-3 space-y-2" aria-busy="true">
          <span className="sr-only">Loading flagged question preview…</span>
          <div className="you-loading-shape h-3.5 w-full rounded-md" aria-hidden="true" />
          <div className="you-loading-shape h-3.5 w-3/4 rounded-md" aria-hidden="true" />
        </div>
      ) : (
        <p className="mt-2 mb-3 text-sm leading-relaxed break-words">{flag.title}</p>
      )}
      <div className="mt-auto border-t border-[#E5E5E5] pt-2 flex flex-wrap items-center justify-between gap-1 text-xs">
        <button type="button" className="py-2 text-[#666666] hover:underline" onClick={() => {
          props.clearFlag(flag.subject, flag.id);
          setData(previous => previous && { ...previous, flags: previous.flags?.filter(row => row.id !== flag.id || row.subject !== flag.subject) ?? [] });
        }}>Clear flag</button>
        {flag.canPractice && <button type="button" className="py-2 font-medium hover:underline cursor-pointer" onClick={() => { setAllFlags(false); props.practiceFlags(flag.subject, flag.id); }}>Practice →</button>}
      </div>
    </article>
  );

  return (
    <main className="mx-auto max-w-[1160px] px-4 pt-6 pb-10 sm:px-6 sm:pt-10 sm:pb-12">
      <header className="you-snap-top flex flex-wrap items-center justify-between gap-4 mb-7">
        <div className="flex items-center gap-4 min-w-0">
          <span className="size-12 shrink-0 rounded-full text-white grid place-items-center overflow-hidden"
            style={{ background: data.profile.avatar_bg || '#140404', color: data.profile.avatar_color || '#fff' }}>
            {data.profile.avatar_url ? <img src={data.profile.avatar_url} alt="" className="size-full object-cover" /> :
              avatarPreset ? <BuiltInAvatarGlyph preset={avatarPreset} /> : legacyAvatar}
          </span>
          <div className="min-w-0">
            <h1 className="text-2xl sm:text-3xl font-medium tracking-tight break-words">{data.profile.display_name}</h1>
            {(data.batch !== null || data.department) && (
              <p className="text-sm text-[#666666] flex flex-wrap items-center gap-2 mt-1">
                {data.batch !== null && <span className="you-batch-badge">Batch {data.batch}</span>}
                {data.department && <span className="min-w-0 wrap-break-word">{data.department}</span>}
              </p>
            )}
          </div>
        </div>
        <button type="button" className={button} aria-label="Profile settings" onClick={() => props.navigate('profile')}><Settings size={16} /></button>
      </header>
      <nav className="flex flex-wrap gap-x-3 sm:gap-x-8 border-b border-[#E5E5E5] mb-7" aria-label="You sections">
        {(['Overview', 'Modules & Papers', 'Leaderboards'] as const).map(value => (
          <button type="button" key={value} onClick={() => {
            setTab(value);
            if (props.screen !== 'analytics') props.navigate('analytics');
          }} aria-pressed={tab === value}
            className={`border-b-2 pb-3 text-xs min-[380px]:text-sm cursor-pointer ${tab === value ? 'border-[#140404] font-semibold' : 'border-transparent text-[#666666]'}`}>{value}</button>
        ))}
      </nav>
      {failure && <StudyStatus title="Could not refresh your progress." detail="Previously loaded activity is still available." retry={() => setRequest(request + 1)} error />}
      {props.screen === 'history' ? (
        <History attempts={data.attempts} takeReview={props.takeReview} showResponses={props.showResponses} goBack={goOverview} />
      ) : tab === 'Overview' && (
        <div className="you-overview space-y-6 sm:space-y-8">
          {props.screen === 'analytics' && (flags.length > 0 || !data.flags) && (
            <section className="you-overview-card you-snap-section">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase text-[#926D00]"><Flag size={14} /> Review next</p>
                  <h2 className={panelTitle}>Flagged questions{data.flags && ` (${flags.length})`}</h2>
                </div>
                {flags.length > 0 && <button className={button} type="button" onClick={() => { setFlagModule(''); setAllFlags(true); }}>Detailed view</button>}
              </div>
              {data.flags ? <div className="mt-4 grid gap-4 md:grid-cols-3">{flags.slice(0, 3).map(renderFlag)}</div>
                : <StudyStatus title="Flags could not be loaded." retry={() => setRequest(request + 1)} error />}
            </section>
          )}
          {!hasReview && activity}
          <section
            className="you-overview-card you-smart-practice-card you-snap-section overflow-hidden space-y-4"
            aria-label="Most Attention Needed"
            style={{
              background:
                'linear-gradient(155deg, #FFFFFF 0%, #FFFFFF 46%, rgba(116,145,255,0.07) 72%, rgba(255,144,224,0.07) 86%, rgba(249,210,92,0.12) 100%)'
            }}
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#5B7BFF] mb-1">
                  <Sparkles size={14} aria-hidden="true" />
                  <span>Smart Practice Engine</span>
                </p>
                <h2 className={panelTitle}>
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
              </div>
              <div className="flex items-center gap-3 self-start sm:self-center shrink-0">
                {top && (
                  <button className={primary} type="button" onClick={() => props.practiceTopic(top.subject, top.unit)}>
                    <Zap size={14} className="text-[#F9D25C] fill-[#F9D25C]" aria-hidden="true" />
                    <span>Start Smart Practice</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </button>
                )}
                <SmartPracticePrismIllustration />
              </div>
            </div>
            {!smart ? <LoadingStudySection label="Loading Smart Practice…" /> : (
              <>
                {!smart.complete && <StudyStatus title="Some Smart Practice priorities are unavailable." retry={() => setRequest(request + 1)} />}
                {smart.complete && !top && <StudyStatus title="Complete some practice to see topics to revisit." empty />}
                {!!smart.topics.length && (
                  <ol className="space-y-2.5 pt-1">
                    {smart.topics.slice(0, 5).map((topic, index) => (
                      <li
                        key={`${topic.subject}:${topic.unit}`}
                        className="rounded-2xl border border-[rgba(116,145,255,0.16)] bg-white/85 px-4 py-3 grid grid-cols-[minmax(0,1fr)_auto] md:grid-cols-[minmax(0,1fr)_minmax(10rem,14rem)_auto] items-center gap-3"
                      >
                        <div className="col-span-2 md:col-span-1">
                          <h3 className="text-sm font-semibold text-[#140404]">{index + 1}. {topic.title}</h3>
                          <p className={secondary}>{topic.module} · {topic.misses} recorded misses</p>
                        </div>
                        <div className="space-y-1.5">
                          <p className="text-xs text-[#666666]">{accuracy(topic.correct, topic.correct + topic.misses)} accuracy</p>
                          <meter
                            className="you-coverage-meter"
                            aria-label={`${topic.title} Smart Practice accuracy`}
                            value={topic.correct}
                            max={topic.correct + topic.misses}
                          />
                        </div>
                        <button type="button" className={button} onClick={() => props.practiceTopic(topic.subject, topic.unit)}>Practice →</button>
                      </li>
                    ))}
                  </ol>
                )}
              </>
            )}
          </section>
          {hasReview && activity}
        </div>
      )}
      {tab === 'Modules & Papers' && (() => {
        const attemptedModules = data.modules.filter(m => m.quizzes > 0);
        const visibleModules = masteryFilter === 'active' ? attemptedModules : data.modules;
        const completeCoverage = data.modules.every(m => knownCoverage[m.id] != null);
                  const coveredTotal = data.modules.reduce((acc, m) => acc + (knownCoverage[m.id]?.attempted || 0), 0);
        const questionsTotal = data.modules.reduce((acc, m) => acc + (knownCoverage[m.id]?.total || 0), 0);
        const coveragePctTotal = questionsTotal > 0 ? Math.round((coveredTotal / questionsTotal) * 100) : 0;
        const scoredMods = data.modules.filter(m => m.accuracy !== null);
        const avgMastery = scoredMods.length > 0
          ? Math.round(scoredMods.reduce((acc, m) => acc + (m.accuracy ?? 0), 0) / scoredMods.length)
          : 0;
        const totalAttempts = data.modules.reduce((acc, m) => acc + m.quizzes, 0);

        return (
          <div className="space-y-8">
            {/* Compact Summary Strip */}
            <section className="you-snap-section grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-[20px] bg-white border border-[rgba(0,0,0,0.08)] px-5 py-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#EAFAEE] text-[#008A5E] flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 size={20} strokeWidth={2.2} aria-hidden="true" />
                </div>
                <div>
                  <div className="text-[22px] font-extrabold tracking-[-0.5px] leading-none text-[#140404] tabular-nums">
                    {coverageReady ? (
                      <>
                        <AnimatedNumber value={coveredTotal} ready={barsRevealed} />
                        <span className="text-sm font-semibold text-[rgba(20,4,4,0.38)]"> / {questionsTotal || '—'}</span>
                      </>
                    ) : (
                      <span className="inline-block align-middle">
                        <span className="sr-only">Loading coverage summary…</span>
                        <span className="you-loading-shape inline-block h-5 w-24 rounded-md align-middle" aria-hidden="true" />
                      </span>
                    )}
                  </div>
                  <div className="mt-1 text-[11px] font-bold uppercase tracking-[0.07em] text-[rgba(20,4,4,0.45)]">
                    Questions Covered {coverageReady && !completeCoverage ? '(partial data)' : coverageReady && questionsTotal > 0 ? <>({<AnimatedNumber value={coveragePctTotal} ready={barsRevealed} />}%)</> : ''}
                  </div>
                </div>
              </div>

              <div className="rounded-[20px] bg-white border border-[rgba(0,0,0,0.08)] px-5 py-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#F3EEFF] text-[#7C3AED] flex items-center justify-center flex-shrink-0">
                  <Target size={20} strokeWidth={2.2} aria-hidden="true" />
                </div>
                <div>
                  <div className="text-[22px] font-extrabold tracking-[-0.5px] leading-none text-[#140404] tabular-nums">
                    {avgMastery}%
                  </div>
                  <div className="mt-1 text-[11px] font-bold uppercase tracking-[0.07em] text-[rgba(20,4,4,0.45)]">
                    Avg. Mastery
                  </div>
                </div>
              </div>

              <div className="rounded-[20px] bg-white border border-[rgba(0,0,0,0.08)] px-5 py-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center flex-shrink-0">
                  <Award size={20} strokeWidth={2.2} aria-hidden="true" />
                </div>
                <div>
                  <div className="text-[22px] font-extrabold tracking-[-0.5px] leading-none text-[#140404] tabular-nums">
                    {totalAttempts}
                  </div>
                  <div className="mt-1 text-[11px] font-bold uppercase tracking-[0.07em] text-[rgba(20,4,4,0.45)]">
                    Attempts
                  </div>
                </div>
              </div>
            </section>

            {/* Module Mastery */}
            <section className="you-snap-section space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-[20px] font-bold tracking-[-0.4px] text-[#140404]">Module mastery</h2>
                {/* Attempted on LEFT (default), All on RIGHT */}
                <div className="inline-flex items-center p-1 rounded-[54px] border border-[rgba(0,0,0,0.1)] bg-white">
                  {[
                    { id: 'active' as const, label: `Attempted (${attemptedModules.length})` },
                    { id: 'all' as const, label: `All (${data.modules.length})` }
                  ].map(opt => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setMasteryFilter(opt.id)}
                      className={`px-3.5 py-1.5 rounded-[54px] text-xs font-semibold transition-[background-color,color,scale] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.97] cursor-pointer ${
                        masteryFilter === opt.id
                          ? 'bg-[#140404] text-white'
                          : 'text-[rgba(20,4,4,0.55)] hover:text-[#140404]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {visibleModules.length ? (
                <div className="space-y-3.5">
                  {visibleModules.map(row => {
                    const cov = knownCoverage[row.id];
                    const covered = cov?.attempted ?? 0;
                    const total = cov?.total ?? 0;
                    const covPct = total > 0 ? Math.round((covered / total) * 100) : 0;
                    return (
                      <button
                        key={row.id}
                        type="button"
                        onClick={() => setModule(row)}
                        className="group w-full text-left rounded-[22px] bg-white border border-[rgba(0,0,0,0.09)] hover:border-[rgba(0,0,0,0.24)] hover:shadow-[0_10px_26px_rgba(20,4,4,0.06)] active:scale-[0.99] active:duration-150 px-5 sm:px-6 py-4 sm:py-5 flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6 transition-[border-color,box-shadow,scale] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer"
                      >
                        <div className="flex items-center gap-4 min-w-0 md:w-[38%]">
                          <div
                            className="w-12 h-12 rounded-2xl flex items-center justify-center border flex-shrink-0 transition-[transform,scale] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                            style={{ backgroundColor: row.tint, borderColor: `${row.color}30` }}
                          >
                            <YouModuleIcon id={row.id} label={row.label} color={row.color} />
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <h3 className="text-[16px] font-bold tracking-[-0.25px] text-[#140404] truncate">
                                {row.label}
                              </h3>
                              <span className="text-xs font-medium text-[rgba(20,4,4,0.48)] whitespace-nowrap">
                                &middot; {row.quizzes} {row.quizzes === 1 ? 'attempt' : 'attempts'}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex-1 md:max-w-[340px] space-y-2">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-[#140404] tabular-nums">
                              {coverageReady && cov ? (
                                <>
                                  <AnimatedNumber value={covered} ready={barsRevealed} />
                                  <span className="font-medium text-[rgba(20,4,4,0.45)]">/{total} covered</span>
                                </>
                              ) : coverageReady ? (
                                <span className="font-medium text-[rgba(20,4,4,0.45)]">Unavailable</span>
                              ) : (
                                <span className="inline-block align-middle">
                                  <span className="sr-only">Loading coverage…</span>
                                  <span className="you-loading-shape inline-block h-3.5 w-20 rounded-md align-middle" aria-hidden="true" />
                                </span>
                              )}
                            </span>
                            {coverageReady && cov ? (
                              <span className="font-semibold text-[rgba(20,4,4,0.5)] tabular-nums">
                                <AnimatedNumber value={covPct} ready={barsRevealed} />%
                              </span>
                            ) : null}
                          </div>
                          <div className="h-2 w-full rounded-full bg-[#F1F2F4] overflow-hidden">
                            <div
                              className="you-coverage-bar-fill h-full rounded-full"
                              style={{
                                width: `${coverageReady && barsRevealed && cov ? Math.max(covered > 0 ? 3 : 0, covPct) : 0}%`,
                                backgroundColor: row.color
                              }}
                            />
                          </div>
                        </div>

                        <div className="flex items-center justify-end gap-3 flex-shrink-0">
                          <span className="inline-flex items-center justify-center gap-1.5 rounded-[54px] bg-[#140404] px-3.5 py-1.5 text-xs font-semibold text-white tabular-nums">
                            {row.accuracy === null ? '—' : `${row.accuracy}%`}
                          </span>
                          <span className="w-8 h-8 rounded-full border border-[rgba(0,0,0,0.1)] flex items-center justify-center text-[rgba(20,4,4,0.55)] group-hover:bg-[#140404] group-hover:border-[#140404] group-hover:text-white transition-all duration-200">
                            <ChevronRight size={16} aria-hidden="true" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <p className={secondary}>
                  {masteryFilter === 'active'
                    ? 'No attempted modules yet. Switch to All to view every module.'
                    : 'Module progress will appear after you practise.'}
                </p>
              )}
            </section>

            {/* Past Paper Archive */}
            <section className="you-snap-section space-y-4" aria-label="Past paper archive">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-[20px] font-bold tracking-[-0.4px] text-[#140404]">Past paper archive</h2>
                <span className="px-3 py-1 rounded-[54px] border border-[rgba(0,0,0,0.1)] text-xs font-semibold text-[rgba(20,4,4,0.58)] tabular-nums">
                  {data.papers.length} saved
                </span>
              </div>

              {data.papers.length ? (
                <div className="space-y-3">
                  {data.papers.slice(0, 15).map(paper => (
                    <div
                      key={paper.id}
                      className="group rounded-[20px] bg-white border border-[rgba(0,0,0,0.09)] hover:border-[rgba(0,0,0,0.2)] hover:shadow-[0_6px_20px_rgba(20,4,4,0.04)] px-5 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-200"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div
                          className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0"
                          style={{ backgroundColor: paper.tint }}
                        >
                          <YouModuleIcon id={paper.subject} label={paper.title} color={paper.color} />
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-[15.5px] font-bold tracking-[-0.2px] text-[#140404] truncate">
                            {paper.title}
                          </h3>
                          <div className="flex items-center gap-2 text-xs text-[rgba(20,4,4,0.48)] mt-1 tabular-nums">
                            <span className="inline-flex items-center gap-1">
                              <Calendar size={13} aria-hidden="true" />
                              <span>{dateLabel(new Date(paper.date))}</span>
                            </span>
                            <span>&middot;</span>
                            <span className="font-medium text-[rgba(20,4,4,0.62)]">{paper.automatic}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-3 flex-shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-[rgba(0,0,0,0.06)]">
                        <span className="inline-flex items-center justify-center rounded-[54px] bg-[#140404] px-3.5 py-1.5 text-xs font-semibold text-white tabular-nums">
                          {paper.score === null ? '—' : `${paper.score}%`}
                        </span>
                        {paper.review ? (
                          <button
                            type="button"
                            onClick={() => props.openPaper(paper.id)}
                            className="px-4 py-2 rounded-[54px] bg-white border border-[rgba(0,0,0,0.14)] hover:bg-[#140404] hover:border-[#140404] hover:text-white text-xs font-bold text-[#140404] inline-flex items-center gap-1.5 transition-all duration-150 cursor-pointer"
                          >
                            <span>Review</span>
                            <ArrowRight size={14} aria-hidden="true" />
                          </button>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <StudyStatus title="No completed papers in your saved history yet." empty />
              )}
            </section>
          </div>
        );
      })()}
      {tab === 'Leaderboards' && (
        <div className="space-y-6 sm:space-y-8">
          {props.screen === 'achievements' && milestones}
          <div className="you-snap-section">
            <YouLeaderboards
              batch={data.batch}
              batchAvailable={data.batchAvailable}
              loadLeaderboard={props.loadLeaderboard}
              onChooseBatch={() => setBatchDialog(true)}
              onOpenSettings={() => props.navigate('profile')}
            />
          </div>
          {props.screen !== 'achievements' && milestones}
        </div>
      )}
      {allFlags && (
        <PreviewDialog label="Flagged questions" className="bg-black/25 flex justify-end" onClose={() => setAllFlags(false)}>
          <div className="bg-white w-full max-w-lg h-full overflow-auto p-6 space-y-4">
            <header className="flex justify-between items-center gap-2"><h2 className={panelTitle}>All flagged questions ({flags.length})</h2>
              <button type="button" className={button} onClick={() => setAllFlags(false)} aria-label="Close flagged questions"><X size={16} /></button>
            </header>
            <div className="space-y-1.5">
              <span id="liveyou-flag-module-label" className="block text-sm font-medium text-[#140404]">Module</span>
              <MoraSelect
                ariaLabelledBy="liveyou-flag-module-label"
                value={flagModule}
                placeholder="All modules"
                options={[
                  { value: '', label: 'All modules' },
                  ...flagGroups.map(([id, name]) => ({ value: id, label: name }))
                ]}
                onChange={setFlagModule}
              />
            </div>
            {flagModule && visibleFlags.some(flag => flag.canPractice) && (
              <button type="button" className={primary} onClick={() => { setAllFlags(false); props.practiceFlags(flagModule); }}>Practice flagged in this module</button>
            )}
            {visibleFlags.length ? visibleFlags.map(renderFlag) : <p className={secondary}>No flagged questions here.</p>}
          </div>
        </PreviewDialog>
      )}
      {module && (
        <PreviewDialog
          label="Module mastery"
          className="bg-[#140404]/35 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-6"
          onClose={() => setModule(null)}
        >
          <div className="w-full max-w-[540px] max-h-[85vh] rounded-[24px] bg-white border border-[rgba(0,0,0,0.08)] shadow-[0_24px_60px_rgba(20,4,4,0.16)] flex flex-col overflow-hidden">
            <div className="px-6 sm:px-7 pt-6 pb-5 border-b border-[#EFEFEF] bg-white space-y-5 flex-shrink-0">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: module.tint }}
                  >
                    <YouModuleIcon id={module.id} label={module.label} color={module.color} />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-[20px] sm:text-[22px] font-bold tracking-[-0.45px] text-[#140404] truncate leading-tight">
                      {module.label}
                    </h2>
                    <div className="flex items-center gap-2 mt-1 text-xs font-medium text-[rgba(20,4,4,0.48)]">
                      <span>{module.quizzes} {module.quizzes === 1 ? 'attempt' : 'attempts'}</span>
                      {module.accuracy !== null ? (
                        <>
                          <span>&middot;</span>
                          <span className="font-semibold text-[#140404]">{module.accuracy}% accuracy</span>
                        </>
                      ) : null}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setModule(null)}
                  aria-label="Close module mastery"
                  className="w-9 h-9 rounded-full bg-white hover:bg-[#F3F4F6] flex items-center justify-center text-[rgba(20,4,4,0.55)] hover:text-[#140404] transition-colors cursor-pointer flex-shrink-0"
                >
                  <X size={16} />
                </button>
              </div>

              {detail?.coverage ? (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[rgba(20,4,4,0.65)] tabular-nums">
                      {detail.coverage.attempted} of {detail.coverage.total} questions covered
                    </span>
                    <span className="font-bold text-[#140404] tabular-nums">
                      {Math.round((detail.coverage.attempted / Math.max(1, detail.coverage.total)) * 100)}%
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-[#F1F2F4] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.max(
                          detail.coverage.attempted > 0 ? 3 : 0,
                          Math.round((detail.coverage.attempted / Math.max(1, detail.coverage.total)) * 100)
                        )}%`,
                        backgroundColor: module.color
                      }}
                    />
                  </div>
                </div>
              ) : null}
            </div>

            <div className="flex-1 overflow-y-auto px-6 sm:px-7 py-5 pb-6 space-y-2.5 bg-white">
              {detailError ? (
                <StudyStatus title="Module progress could not load." retry={() => setDetailRequest(detailRequest + 1)} error />
              ) : !detail ? (
                <LoadingStudySection label="Loading module progress…" />
              ) : (
                detail.topics.map(topic => {
                  const cov = topic.attempted ?? 0;
                  const topicPct = topic.count > 0 ? Math.round((cov / topic.count) * 100) : 0;
                  const isComplete = topic.attempted !== null && cov >= topic.count && topic.count > 0;
                  const isStarted = topic.attempted !== null && cov > 0 && !isComplete;
                  return (
                    <div
                      key={topic.label}
                      className="rounded-2xl bg-white border border-[#EAECEF] px-4 sm:px-5 py-3.5 flex items-center gap-3.5"
                    >
                      <div
                        className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{
                          backgroundColor: isComplete ? module.color : isStarted ? module.tint : '#F3F4F6'
                        }}
                      >
                        {isComplete ? (
                          <Check size={14} className="text-white" strokeWidth={3} aria-hidden="true" />
                        ) : isStarted ? (
                          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: module.color }} />
                        ) : (
                          <span className="w-2 h-2 rounded-full bg-[#D1D5DB]" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0 space-y-2">
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-[14.5px] font-semibold text-[#140404] truncate">{topic.label}</span>
                          <span className="text-xs font-semibold text-[rgba(20,4,4,0.48)] tabular-nums flex-shrink-0">
                            {topic.attempted === null ? `${topic.count} Qs` : `${topic.attempted}/${topic.count}`}
                          </span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-[#EFEFF2] overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{ width: `${topicPct}%`, backgroundColor: module.color }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </PreviewDialog>
      )}
      {batchDialog && (
        <PreviewDialog label="Choose your intake batch" className="bg-black/25 grid place-items-center p-4" onClose={dismissBatch}>
          <form onSubmit={saveBatch} className="w-full max-w-md bg-white rounded-3xl p-6 space-y-4">
            <h2 className={panelTitle}>Choose your intake batch</h2>
            <p className={secondary}>Use the batch you entered with. An admin can correct it later.</p>
            <div className="space-y-1.5">
              <span id="liveyou-batch-dialog-label" className="block text-sm font-medium text-[#140404]">Intake batch</span>
              <MoraSelect
                ariaLabelledBy="liveyou-batch-dialog-label"
                value={batchInput}
                placeholder="Choose your batch"
                options={previewBatches.map(option => ({
                  value: String(Number(option.slice(6))),
                  label: option
                }))}
                onChange={setBatchInput}
              />
            </div>
            {batchError && <p className="text-sm text-[#B91C1C]" role="alert">{batchError}</p>}
            <div className="flex gap-2 justify-end"><button className={button} disabled={saving} type="button" onClick={dismissBatch}>Skip for now</button>
              <button className={primary} disabled={saving} type="submit">Save batch</button></div>
          </form>
        </PreviewDialog>
      )}
    </main>
  );
}
