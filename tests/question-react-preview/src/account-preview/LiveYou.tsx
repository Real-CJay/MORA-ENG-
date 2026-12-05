import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, Award, BookOpen, Flag, Settings, Sparkles, X, Zap } from 'lucide-react';
import { PreviewDialog } from './PreviewDialog';
import { previewBatches } from './SignInPreview';

type Attempt = { completed_at: string; score: number; total: number; time_taken: number; manual_total?: number; manual_completed?: number };
type Flagged = { id: string; title: string; subject: string; module: string; canPractice: boolean };
type StudyModule = { id: string; label: string; color: string; tint: string; accuracy: number | null; quizzes: number };
type Coverage = { attempted: number; total: number };
type Detail = { coverage: Coverage | null; topics: { label: string; attempted: number | null; count: number }[] };
type Topic = { subject: string; module: string; unit: number; title: string; priority: number; misses: number; correct: number };
type Paper = { id: string; title: string; date: string; score: number | null; automatic: string; subject: string; color: string; tint: string };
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
  load: (retry: boolean) => Promise<StudyData>;
  loadSmart: () => Promise<{ topics: Topic[]; complete: boolean }>;
  loadModule: (id: string) => Promise<Detail>;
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
  navigate: (page: YouScreen | 'dashboard') => void;
  signIn: () => void;
};

const button = 'inline-flex items-center justify-center gap-2 rounded-full border border-[#E5E5E5] bg-white px-4 py-2.5 text-xs font-medium hover:border-[#191919] cursor-pointer';
const primary = 'inline-flex items-center justify-center gap-2 rounded-full bg-[#140404] px-4 py-2.5 text-xs font-semibold text-white hover:opacity-85 cursor-pointer';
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
      <button type="button" className={`${button} mb-4`} onClick={goBack}>← Overview</button>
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

function ProfileSettings({ profile, avatars, batch, canChooseBatch, chooseBatch, onSave, onUpload, onChange, exportRecovery, goBack }: {
  profile: Profile; avatars: Avatar[]; batch: number | null; canChooseBatch: boolean; chooseBatch: () => void;
  onSave: LiveYouProps['updateProfile']; onUpload: LiveYouProps['uploadAvatar']; onChange: (value: Profile) => void;
  exportRecovery: LiveYouProps['exportRecovery']; goBack: () => void;
}) {
  const [draft, setDraft] = useState(profile);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const field = 'mt-1 block w-full rounded-xl border border-[#E5E5E5] bg-[#F7F7F8] px-3 py-2.5 text-sm';

  async function save(work: () => Promise<Profile | undefined>, keepEdits = false) {
    setStatus('saving');
    setMessage('');
    try {
      const next = await work();
      if (!next) throw new Error('Could not save your profile. Try again.');
      setDraft(previous => keepEdits ? { ...previous, avatar_icon: next.avatar_icon, avatar_style: next.avatar_style, avatar_url: next.avatar_url } : next);
      onChange(next);
      setStatus('saved');
      setMessage('Profile saved.');
    } catch (error) {
      setStatus('error');
      setMessage(error instanceof Error ? error.message : 'Could not save your profile. Try again.');
    }
  }
  return (
    <div className="space-y-6">
      <section className="you-overview-card" aria-label="Profile settings">
        <button type="button" className={`${button} mb-4`} onClick={goBack}>← Overview</button>
        <h2 className={panelTitle}>Profile settings</h2>
        <p className={secondary}>{batch ? `Intake batch: Batch ${batch}` : 'Intake batch not selected.'}</p>
        {canChooseBatch && <button type="button" className={`${button} mt-3`} onClick={chooseBatch}>Choose your intake batch</button>}
        <form className="mt-5 space-y-4" onSubmit={event => {
          event.preventDefault();
          const { display_name, avatar_style, avatar_icon, avatar_color, avatar_bg, avatar_url, public_profile, leaderboard_visible } = draft;
          if (!display_name.trim()) { setStatus('error'); setMessage('Enter your display name.'); return; }
          void save(() => onSave({ display_name: display_name.trim(), avatar_style, avatar_icon,
            avatar_color, avatar_bg, avatar_url, public_profile, leaderboard_visible }));
        }}>
          <label className="block text-sm font-medium">Display name
            <input className={field} required maxLength={80} value={draft.display_name} onChange={event => setDraft({ ...draft, display_name: event.target.value })} />
          </label>
          <div className="grid gap-4 sm:grid-cols-3">
            <label className="block text-sm font-medium">Built-in avatar
              <select className={field} value={draft.avatar_url ? '' : draft.avatar_icon || 'initials'} onChange={event => {
                const choice = avatars.find(item => item.id === event.target.value);
                if (choice) setDraft({ ...draft, avatar_icon: choice.id, avatar_style: choice.style, avatar_url: '',
                  avatar_color: choice.color || draft.avatar_color, avatar_bg: choice.bg || draft.avatar_bg });
              }}>
                {draft.avatar_url && <option value="" disabled>Uploaded photo</option>}
                {avatars.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}
              </select>
            </label>
            <label className="block text-sm font-medium">Avatar color
              <input className="mt-1 block h-10 w-20" type="color" value={draft.avatar_color || '#8fa6f5'} onChange={event => setDraft({ ...draft, avatar_color: event.target.value })} />
            </label>
            <label className="block text-sm font-medium">Background color
              <input className="mt-1 block h-10 w-20" type="color" value={draft.avatar_bg || '#182033'} onChange={event => setDraft({ ...draft, avatar_bg: event.target.value })} />
            </label>
          </div>
          <label className="block text-sm font-medium">Upload a profile picture
            <input className={field} type="file" accept="image/*" disabled={status === 'saving'} onChange={event => {
              const input = event.currentTarget;
              if (input.files?.length) void save(() => onUpload(input), true);
            }} />
          </label>
          {draft.avatar_url && <button type="button" className={button} onClick={() => setDraft({ ...draft, avatar_url: '', avatar_icon: 'initials', avatar_style: 'basic' })}>Remove photo</button>}
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={draft.public_profile ?? true}
            onChange={event => setDraft({ ...draft, public_profile: event.target.checked })} /> Public profile</label>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={draft.leaderboard_visible ?? true}
            onChange={event => setDraft({ ...draft, leaderboard_visible: event.target.checked })} /> Show me on leaderboards</label>
          <button type="submit" className={primary} disabled={status === 'saving'}>Save profile</button>
          {message && <p className={secondary} role={status === 'error' ? 'alert' : 'status'}>{message}</p>}
        </form>
      </section>
      <section className="you-overview-card">
        <h2 className={panelTitle}>Offline recovery</h2>
        <button type="button" className={`${button} mt-4`} onClick={exportRecovery}>Export offline recovery copy</button>
      </section>
    </div>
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
    <section className="you-overview-card" aria-label="Learning activity">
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
      ) : <p className="my-5 text-sm text-[#666666]">No learning activity in this period.</p>}
      <button type="button" className={`${button} mt-5`} onClick={openHistory}>View quiz history <ArrowRight size={14} /></button>
    </section>
  );
}

function CoverageTrack({ coverage, label, color }: { coverage: Coverage | null; label: string; color: string }) {
  if (!coverage) return <span className="rounded-full bg-[#F7F7F8] px-3 py-1 text-xs text-[#666666]">Coverage unavailable</span>;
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
    <main className="mx-auto max-w-[980px] px-6 py-8">
      <p role="status" className="sr-only">Loading your study activity…</p>
      <div aria-hidden="true" className="space-y-7">
        <div className="flex items-center gap-4">
          <div className="you-loading-shape size-12 shrink-0 rounded-full" />
          <div className="space-y-2 w-[min(12rem,60%)]">
            <div className="you-loading-shape h-6 rounded-full" />
            <div className="you-loading-shape h-3 w-3/5 rounded-full" />
          </div>
        </div>
        <div className="flex gap-3 border-b border-[#E5E5E5] pb-3 sm:gap-8">
          <div className="you-loading-shape h-4 w-16 rounded-full" />
          <div className="you-loading-shape h-4 w-24 rounded-full" />
          <div className="you-loading-shape h-4 w-20 rounded-full" />
        </div>
        <div className="you-loading-shape h-44 rounded-3xl sm:h-52" />
        <div className="you-loading-shape h-32 rounded-3xl" />
      </div>
    </main>
  );
}

function LoadingStudySection({ label }: { label: string }) {
  return (
    <div className="mt-3">
      <p role="status" className="sr-only">{label}</p>
      <div aria-hidden="true" className="you-loading-shape h-16 rounded-2xl" />
    </div>
  );
}

export function LiveYou(props: LiveYouProps) {
  const [selectedTab, setTab] = useState<'Overview' | 'Modules & Papers' | 'Leaderboards'>('Overview');
  const tab = props.screen === 'achievements' || props.screen === 'leaderboards'
    ? 'Leaderboards' : props.screen === 'analytics' ? selectedTab : 'Overview';
  const [board, setBoard] = useState<'Batch' | 'Semester'>('Batch');
  const [data, setData] = useState<StudyData | null>(null);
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
  const [batchDialog, setBatchDialog] = useState(false);
  const [batchInput, setBatchInput] = useState('');
  const [batchError, setBatchError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!props.owner) return;
    let current = true;
    setFailure(false);
    setSmart(null);
    props.load(request > 0).then(snapshot => {
      if (!current) return;
      setData(snapshot);
      if (snapshot.batchAvailable && snapshot.batch === null && !props.batchPromptDismissed) setBatchDialog(true);
      props.loadSmart().then(value => {
        if (current) setSmart(value);
      }).catch(() => { if (current) setSmart({ topics: [], complete: false }); });
    }).catch(() => { if (current) setFailure(true); });
    return () => { current = false; };
  }, [props.owner, request]);

  useEffect(() => {
    if (!module) return;
    let current = true;
    setDetail(null);
    setDetailError(false);
    props.loadModule(module.id).then(value => {
      if (current) {
        setDetail(value);
        setKnownCoverage(previous => ({ ...previous, [module.id]: value.coverage }));
      }
    }).catch(() => { if (current) setDetailError(true); });
    return () => { current = false; };
  }, [module, detailRequest]);

  if (!props.ready || (props.owner && !data && !failure)) return <LoadingYou />;
  if (!props.owner) return (
    <main className="mx-auto max-w-[980px] p-6">
      <section className="you-overview-card">
        <h1 className={panelTitle}>Your study space</h1>
        <p className={secondary}>Sign in to see your flags, activity and module progress.</p>
        <button className={`${primary} mt-4`} type="button" onClick={props.signIn}>Sign in</button>
      </section>
    </main>
  );
  if (!data) return (
    <section className="mx-auto max-w-[980px] p-6">
      <p role="alert">Your study progress could not load.</p>
      <button type="button" className={`${button} mt-3`} onClick={() => setRequest(request + 1)}>Retry</button>
    </section>
  );

  function dismissBatch() {
    if (saving) return;
    props.dismissBatchPrompt();
    setBatchDialog(false);
  }

  async function saveBatch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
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
  const milestones = (
    <section className="you-overview-card" aria-label="Milestones">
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
      <p className="mt-2 mb-3 text-sm leading-relaxed break-words">{flag.title}</p>
      <div className="mt-auto border-t border-[#E5E5E5] pt-2 flex flex-wrap items-center justify-between gap-1 text-xs">
        <button type="button" className="py-2 text-[#666666] hover:underline" onClick={() => {
          props.clearFlag(flag.subject, flag.id);
          setData(previous => previous && { ...previous, flags: previous.flags?.filter(row => row.id !== flag.id || row.subject !== flag.subject) ?? [] });
        }}>Clear flag</button>
        {flag.canPractice && <button type="button" className="py-2 font-medium hover:underline" onClick={() => props.practiceFlags(flag.subject, flag.id)}>Practice →</button>}
      </div>
    </article>
  );

  return (
    <main className="mx-auto max-w-[980px] px-6 py-8">
      <header className="flex flex-wrap items-center justify-between gap-4 mb-7">
        <div className="flex items-center gap-4 min-w-0">
          <span className="size-12 shrink-0 rounded-full text-white grid place-items-center overflow-hidden"
            style={{ background: data.profile.avatar_bg || '#140404', color: data.profile.avatar_color || '#fff' }}>
            {data.profile.avatar_url ? <img src={data.profile.avatar_url} alt="" className="size-full object-cover" /> :
              avatar && avatar.id !== 'initials' ? avatar.icon : data.profile.display_name.trim().slice(0, 2).toUpperCase()}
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
      {failure && <p role="alert" className="mb-4 text-sm">Could not refresh your progress. <button type="button" className="underline" onClick={() => setRequest(request + 1)}>Retry</button></p>}
      {props.screen === 'history' ? (
        <History attempts={data.attempts} takeReview={props.takeReview} showResponses={props.showResponses} goBack={goOverview} />
      ) : props.screen === 'profile' ? (
        <ProfileSettings profile={data.profile} avatars={data.avatars} batch={data.batch}
          canChooseBatch={data.batch === null && data.batchAvailable} chooseBatch={() => setBatchDialog(true)}
          onSave={props.updateProfile} onUpload={props.uploadAvatar} exportRecovery={props.exportRecovery}
          onChange={profile => setData(previous => previous && ({ ...previous, profile }))} goBack={goOverview} />
      ) : tab === 'Overview' && (
        <div className="you-overview space-y-6 sm:space-y-8">
          {props.screen === 'analytics' && (flags.length > 0 || !data.flags) && (
            <section className="you-overview-card">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase text-[#926D00]"><Flag size={14} /> Review next</p>
                  <h2 className={panelTitle}>Flagged questions{data.flags && ` (${flags.length})`}</h2>
                </div>
                {flags.length > 0 && <button className={button} type="button" onClick={() => { setFlagModule(''); setAllFlags(true); }}>Detailed view</button>}
              </div>
              {data.flags ? <div className="mt-4 grid gap-4 md:grid-cols-3">{flags.slice(0, 3).map(renderFlag)}</div>
                : <p className={secondary}>Flags could not be loaded. <button type="button" className="underline" onClick={() => setRequest(request + 1)}>Retry</button></p>}
            </section>
          )}
          {!hasReview && activity}
          <section className="you-overview-card" aria-label="Most Attention Needed">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase text-[#6D28D9]"><Sparkles size={14} /> Smart Practice</p>
                <h2 className={panelTitle}>Most Attention Needed</h2>
              </div>
              {top && <button className={primary} type="button" onClick={() => props.practiceTopic(top.subject, top.unit)}><Zap size={14} /> Start Smart Practice <ArrowRight size={14} /></button>}
            </div>
            {!smart ? <LoadingStudySection label="Loading Smart Practice…" /> : (
              <>
                {!smart.complete && <p className={secondary}>Some Smart Practice priorities are unavailable. <button className="underline" type="button" onClick={() => setRequest(request + 1)}>Retry</button></p>}
                {smart.complete && !top && <p className={secondary}>Complete some practice to see topics to revisit.</p>}
                {!!smart.topics.length && <ol className="mt-4 divide-y divide-[#E5E5E5] border-t border-[#E5E5E5]">
                  {smart.topics.slice(0, 5).map((topic, index) => (
                    <li key={`${topic.subject}:${topic.unit}`} className="py-3 grid grid-cols-[minmax(0,1fr)_auto] md:grid-cols-[minmax(0,1fr)_minmax(10rem,14rem)_auto] items-center gap-3">
                      <div className="col-span-2 md:col-span-1"><h3 className="text-sm font-semibold">{index + 1}. {topic.title}</h3><p className={secondary}>{topic.module} · {topic.misses} recorded misses</p></div>
                      <div className="space-y-1.5">
                        <p className="text-xs text-[#666666]">{accuracy(topic.correct, topic.correct + topic.misses)} accuracy</p>
                        <meter className="you-coverage-meter" aria-label={`${topic.title} Smart Practice accuracy`}
                          value={topic.correct} max={topic.correct + topic.misses} />
                      </div>
                      <button type="button" className={button} onClick={() => props.practiceTopic(topic.subject, topic.unit)}>Practice →</button>
                    </li>
                  ))}
                </ol>}
              </>
            )}
          </section>
          {hasReview && activity}
        </div>
      )}
      {tab === 'Modules & Papers' && (
        <div className="space-y-6 sm:space-y-8">
          <section className="you-overview-card">
            <h2 className={panelTitle}>Module mastery</h2>
            <p className={secondary}>Open a module for verified question coverage and topic progress.</p>
            {data.modules.length ? <ul className="mt-4 divide-y divide-[#E5E5E5]">
              {data.modules.map(row => (
                <li key={row.id}>
                  <button type="button" className="flex min-h-14 w-full items-center gap-3 text-left cursor-pointer" onClick={() => setModule(row)}>
                    <span className="size-10 shrink-0 rounded-xl grid place-items-center" style={{ color: row.color, background: row.tint }}><BookOpen size={18} /></span>
                    <span className="flex-1"><span className="block text-sm font-medium">{row.label}</span><span className={secondary}>{row.quizzes} completed attempts</span></span>
                    <span className="text-sm font-medium tabular-nums">{row.accuracy === null ? '—' : `${row.accuracy}%`}</span><ArrowRight size={15} />
                  </button>
                  {Object.hasOwn(knownCoverage, row.id) && (
                    <div className="ml-13 mb-3 max-w-lg"><CoverageTrack coverage={knownCoverage[row.id]} label={row.label} color={row.color} /></div>
                  )}
                </li>
              ))}
            </ul> : <p className={secondary}>Module progress will appear after you practise.</p>}
          </section>
          <section className="you-overview-card" aria-label="Past paper archive">
            <h2 className={panelTitle}>Past paper archive</h2>
            <p className={secondary}>Saved results from complete papers.</p>
            {data.papers.length ? <ul className="divide-y divide-[#E5E5E5] mt-4">
              {data.papers.slice(0, 15).map(paper => (
                <li key={paper.id} className="py-3 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2">
                  <div className="col-span-2 sm:col-span-1 flex min-w-0 items-center gap-3">
                    <span className="size-10 shrink-0 rounded-xl grid place-items-center" style={{ color: paper.color, background: paper.tint }}><BookOpen size={18} /></span>
                    <div><h3 className="text-sm font-medium break-words">{paper.title}</h3><p className={secondary}>{paper.automatic} · {dateLabel(new Date(paper.date))}</p></div>
                  </div>
                  <div className="col-span-2 sm:col-span-1 pl-13 sm:pl-0 flex items-center gap-3">
                    <span className="min-w-[3.375rem] rounded-lg bg-[#F7F7F8] px-2 py-1 text-center text-sm font-semibold tabular-nums">{paper.score === null ? '—' : `${paper.score}%`}</span>
                    <button type="button" className={button} onClick={() => props.openPaper(paper.id)}>Review</button>
                  </div>
                </li>
              ))}
            </ul> : <p className={secondary}>No completed papers in your saved history yet.</p>}
          </section>
        </div>
      )}
      {tab === 'Leaderboards' && (
        <div className="space-y-6 sm:space-y-8">
          {props.screen === 'achievements' && milestones}
          <section className="you-overview-card">
            <h2 className={panelTitle}>Leaderboards</h2>
            <div className="mt-4 flex gap-2">
              {(['Batch', 'Semester'] as const).map(value =>
                <button type="button" className={value === board ? primary : button} aria-pressed={value === board}
                  key={value} onClick={() => setBoard(value)}>{value}</button>)}
            </div>
            <p className={secondary}>{board} rankings are not available yet.</p>
            {data.batch === null && data.batchAvailable && <button className={`${button} mt-4`} type="button" onClick={() => setBatchDialog(true)}>Choose your intake batch</button>}
          </section>
          {props.screen !== 'achievements' && milestones}
        </div>
      )}
      {allFlags && (
        <PreviewDialog label="Flagged questions" className="bg-black/25 flex justify-end" onClose={() => setAllFlags(false)}>
          <div className="bg-white w-full max-w-lg h-full overflow-auto p-6 space-y-4">
            <header className="flex justify-between items-center gap-2"><h2 className={panelTitle}>All flagged questions ({flags.length})</h2>
              <button type="button" className={button} onClick={() => setAllFlags(false)} aria-label="Close flagged questions"><X size={16} /></button>
            </header>
            <label className="block text-sm">Module
              <select className="ml-2 rounded-lg border border-[#E5E5E5] px-3 py-2" value={flagModule} onChange={event => setFlagModule(event.target.value)}>
                <option value="">All modules</option>{flagGroups.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
              </select>
            </label>
            {flagModule && visibleFlags.some(flag => flag.canPractice) && (
              <button type="button" className={primary} onClick={() => props.practiceFlags(flagModule)}>Practice flagged in this module</button>
            )}
            {visibleFlags.length ? visibleFlags.map(renderFlag) : <p className={secondary}>No flagged questions here.</p>}
          </div>
        </PreviewDialog>
      )}
      {module && (
        <PreviewDialog label="Module mastery" className="bg-black/25 flex justify-end" onClose={() => setModule(null)}>
          <div className="bg-white w-full max-w-lg h-full overflow-auto p-6 space-y-5">
            <header className="flex justify-between items-center gap-2"><h2 className={panelTitle}>{module.label}</h2>
              <button type="button" className={button} onClick={() => setModule(null)} aria-label="Close module mastery"><X size={16} /></button>
            </header>
            {detailError ? <p role="alert">Module progress could not load. <button type="button" className="underline" onClick={() => setDetailRequest(detailRequest + 1)}>Retry</button></p>
              : !detail ? <LoadingStudySection label="Loading module progress…" /> : (
                <>
                  <CoverageTrack coverage={detail.coverage} label={module.label} color={module.color} />
                  {detail.topics.map(topic => <div key={topic.label} className="rounded-2xl border border-[#E5E5E5] p-4"><h3 className="text-sm font-medium">{topic.label}</h3>
                    <p className={secondary}>{topic.attempted === null ? `${topic.count} available questions` : `${topic.attempted}/${topic.count} covered`}</p></div>)}
                </>
              )}
          </div>
        </PreviewDialog>
      )}
      {batchDialog && (
        <PreviewDialog label="Choose your intake batch" className="bg-black/25 grid place-items-center p-4" onClose={dismissBatch}>
          <form onSubmit={saveBatch} className="w-full max-w-md bg-white rounded-3xl p-6 space-y-4">
            <h2 className={panelTitle}>Choose your intake batch</h2>
            <p className={secondary}>Use the batch you entered with. An admin can correct it later.</p>
            <label className="block text-sm">Intake batch
              <select className="mt-1 block w-full rounded-xl border border-[#E5E5E5] px-4 py-3" required value={batchInput}
                onChange={event => setBatchInput(event.target.value)}>
                <option value="" disabled>Choose your batch</option>
                {previewBatches.map(option => <option value={Number(option.slice(6))} key={option}>{option}</option>)}
              </select>
            </label>
            {batchError && <p className="text-sm text-[#B91C1C]" role="alert">{batchError}</p>}
            <div className="flex gap-2 justify-end"><button className={button} disabled={saving} type="button" onClick={dismissBatch}>Skip for now</button>
              <button className={primary} disabled={saving} type="submit">Save batch</button></div>
          </form>
        </PreviewDialog>
      )}
    </main>
  );
}
