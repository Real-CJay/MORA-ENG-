import React, { useState, useRef, useEffect } from 'react';
import {
  ArrowRight,
  Compass,
  Lightbulb,
  Droplet,
  Sigma,
  Code2,
  Cpu,
  Layers,
  Check,
  Plus,
  AlertTriangle
} from 'lucide-react';

export type ModulesPageMode = 'modules' | 'browse';

export interface ModuleCardItem {
  id: string;
  key: string;
  code: string;
  name: string;
  semesterId: string;
  departmentId: string;
  streamId: string;
  streamLabel?: string;
  solvedQs: number;
  totalQs: number;
  hasUnits: boolean;
  available: boolean;
  enrolled: boolean;
  pending?: boolean;
}

export interface SemesterGroupItem {
  id: string;
  short: string;
  label: string;
  joined: boolean;
  pending?: boolean;
  modules: ModuleCardItem[];
}

export interface FilterPillItem {
  id: string;
  label: string;
}

export interface BrowseSemesterItem {
  id: string;
  short: string;
  label: string;
  joined: boolean;
  pending?: boolean;
}

export interface MoraModulesPagesProps {
  mode: ModulesPageMode;
  signedIn: boolean;
  enrollmentStatus: string;
  semesterStatus: string;
  curriculumUnavailable?: boolean;
  notice?: string;
  myGroups: SemesterGroupItem[];
  browseSemesters: BrowseSemesterItem[];
  activeSemesterId: string;
  activeSemesterJoined: boolean;
  activeSemesterPending?: boolean;
  departments: FilterPillItem[];
  activeDepartmentId: string;
  streams: FilterPillItem[];
  activeStreamId: string;
  browseModules: ModuleCardItem[];
  onOpenModule: (mod: ModuleCardItem) => void;
  onOpenBrowse: (semesterId?: string) => void;
  onBackToModules: () => void;
  onSelectSemester: (semesterId: string) => void;
  onSelectDepartment: (departmentId: string) => void;
  onSelectStream: (streamId: string) => void;
  onToggleSemester: (semesterId: string, join: boolean) => void;
  onToggleModule: (mod: ModuleCardItem, add: boolean) => void;
  onGuestJoinSemester?: () => void;
  onSignIn: () => void;
  onRetry: () => void;
}

interface ModuleVisualStyle {
  accent: string;
  softBg: string;
  defaultCode: string;
  icon: 'compass' | 'lightbulb' | 'droplet' | 'sigma' | 'code' | 'cpu' | 'layers';
}

const FALLBACK_PALETTES: ModuleVisualStyle[] = [
  { accent: '#008A5E', softBg: '#EAFAEE', defaultCode: '', icon: 'compass' },
  { accent: '#B78900', softBg: '#FFFCF4', defaultCode: '', icon: 'lightbulb' },
  { accent: '#2563EB', softBg: '#DBEAFE', defaultCode: '', icon: 'droplet' },
  { accent: '#D81B60', softBg: '#FFF1F4', defaultCode: '', icon: 'sigma' },
  { accent: '#7C3AED', softBg: '#F5F0FF', defaultCode: '', icon: 'code' },
  { accent: '#0284C7', softBg: '#F0F9FF', defaultCode: '', icon: 'cpu' }
];

function getModuleVisual(key: string, name: string): ModuleVisualStyle {
  const k = `${key} ${name}`.toLowerCase();
  if (k.includes('material')) {
    return { accent: '#008A5E', softBg: '#EAFAEE', defaultCode: 'MT1022', icon: 'compass' };
  }
  if (k.includes('fluid')) {
    return { accent: '#2563EB', softBg: '#DBEAFE', defaultCode: 'CE1023', icon: 'droplet' };
  }
  if (k.includes('mechanic') || k.includes('thermo')) {
    return { accent: '#B78900', softBg: '#FFFCF4', defaultCode: 'ME1033', icon: 'lightbulb' };
  }
  if (k.includes('math') || k.includes('prob') || k.includes('stat')) {
    return { accent: '#D81B60', softBg: '#FFF1F4', defaultCode: 'MA1014', icon: 'sigma' };
  }
  if (k.includes('computer') || k === 'cs' || k.startsWith('cs ') || k.includes('programming') || k.includes('data struct')) {
    return { accent: '#7C3AED', softBg: '#F5F0FF', defaultCode: 'CS1033', icon: 'code' };
  }
  if (k.includes('electric') || k.includes('circuit') || k.includes('signal') || k.includes('electronic')) {
    return { accent: '#0284C7', softBg: '#F0F9FF', defaultCode: 'EE1013', icon: 'cpu' };
  }
  let hash = 0;
  for (let i = 0; i < key.length; i += 1) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }
  return FALLBACK_PALETTES[hash % FALLBACK_PALETTES.length];
}

function ModuleIcon({
  icon,
  className,
  style
}: {
  icon: ModuleVisualStyle['icon'];
  className?: string;
  style?: React.CSSProperties;
}) {
  switch (icon) {
    case 'compass':
      return <Compass className={className} style={style} />;
    case 'lightbulb':
      return <Lightbulb className={className} style={style} />;
    case 'droplet':
      return <Droplet className={className} style={style} />;
    case 'sigma':
      return <Sigma className={className} style={style} />;
    case 'code':
      return <Code2 className={className} style={style} />;
    case 'cpu':
      return <Cpu className={className} style={style} />;
    default:
      return <Layers className={className} style={style} />;
  }
}

function BackArrowSvg() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 12H4m7-7-7 7 7 7" />
    </svg>
  );
}

export function MoraModulesPages(props: MoraModulesPagesProps) {
  const {
    mode,
    signedIn,
    enrollmentStatus,
    semesterStatus,
    curriculumUnavailable,
    notice,
    myGroups,
    browseSemesters,
    activeSemesterId,
    activeSemesterJoined,
    activeSemesterPending,
    departments,
    activeDepartmentId,
    streams,
    activeStreamId,
    browseModules,
    onOpenModule,
    onOpenBrowse,
    onBackToModules,
    onSelectSemester,
    onSelectDepartment,
    onSelectStream,
    onToggleSemester,
    onToggleModule,
    onGuestJoinSemester,
    onSignIn,
    onRetry
  } = props;

  const [manageMode, setManageMode] = useState(false);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [confirmLeaveSemester, setConfirmLeaveSemester] = useState<{
    id: string;
    label: string;
    enrolledCount: number;
  } | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const addedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (mode !== 'modules') setManageMode(false);
    if (mode !== 'browse') setConfirmLeaveSemester(null);
  }, [mode]);

  useEffect(() => {
    setConfirmLeaveSemester(null);
  }, [activeSemesterId]);

  useEffect(() => {
    if (!confirmLeaveSemester) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setConfirmLeaveSemester(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [confirmLeaveSemester]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (addedTimerRef.current) clearTimeout(addedTimerRef.current);
    };
  }, []);

  const notify = (msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2200);
  };

  const handleToggleModule = (mod: ModuleCardItem, add: boolean) => {
    if (mod.pending) return;
    if (add) {
      setJustAddedId(mod.id);
      if (addedTimerRef.current) clearTimeout(addedTimerRef.current);
      addedTimerRef.current = setTimeout(() => {
        setJustAddedId((curr) => (curr === mod.id ? null : curr));
      }, 650);
      notify(`Added ${mod.name}`);
    } else {
      notify(`Removed ${mod.name}`);
    }
    onToggleModule(mod, add);
  };

  const totalEnrolledModules = myGroups.reduce((acc, g) => acc + g.modules.length, 0);
  const activeSemesterObj = browseSemesters.find((s) => s.id === activeSemesterId) || browseSemesters[0];
  const needsDepartment = departments.length > 0 && !activeDepartmentId;
  const enrolledInSemesterCount = browseModules.filter((m) => m.enrolled).length;
  const hasUnenrolledInSemester = browseModules.some((m) => !m.enrolled);

  const isGuest = !signedIn || enrollmentStatus === 'guest';
  const effectiveMode: ModulesPageMode = isGuest ? 'browse' : mode;
  const hasError = enrollmentStatus === 'error' || semesterStatus === 'error' || Boolean(curriculumUnavailable);

  return (
    <div className="bg-[#FFFFFF] text-[#140404] antialiased selection:bg-[#EAFAEE] selection:text-[#008A5E] pb-20">
      {/* Feedback Pill Toast */}
      {toast ? (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 pl-2 pr-4 py-2 rounded-[54px] bg-white text-[#140404] text-xs font-medium shadow-[0_10px_28px_rgba(20,4,4,0.1)] border-[1.5px] border-[#1EA846]/35 flex items-center gap-2.5"
        >
          <span className="w-6 h-6 rounded-full bg-[#EAFAEE] text-[#008A5E] flex items-center justify-center flex-shrink-0">
            <Check className="w-3 h-3 stroke-[3]" />
          </span>
          <span>{toast}</span>
        </div>
      ) : null}

      {/* =================================================================
          MY MODULES (SEMESTER-WISE GROUPED — SIGNED-IN ONLY)
      ================================================================= */}
      {effectiveMode === 'modules' ? (
        <main className="modules-snap-top max-w-[1060px] mx-auto px-5 sm:px-6 pt-8 space-y-7" data-modules-view="modules">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-[28px] sm:text-[32px] font-medium tracking-[-0.6px] text-[#140404]">
                My Modules
              </h1>
            </div>

            {!isGuest && !hasError ? (
              <div className="flex items-center gap-3">
                {totalEnrolledModules > 0 ? (
                  <button
                    type="button"
                    data-modules-edit=""
                    onClick={() => setManageMode((m) => !m)}
                    className={`px-5 py-2.5 rounded-[54px] border text-sm font-medium transition-colors cursor-pointer ${
                      manageMode
                        ? 'bg-[#FFFCF4] border-[#F9D25C] text-[#926D00]'
                        : 'bg-white border-[rgba(0,0,0,0.14)] hover:border-[#140404] text-[#140404]'
                    }`}
                  >
                    {manageMode ? 'Done' : 'Edit'}
                  </button>
                ) : null}

                <button
                  type="button"
                  data-modules-add=""
                  onClick={() => onOpenBrowse()}
                  className="px-5 py-2.5 rounded-[54px] bg-[#140404] hover:bg-[#221313] text-white text-sm font-semibold inline-flex items-center gap-2 shadow-[0_6px_18px_rgba(20,4,4,0.12)] transition-all cursor-pointer"
                >
                  <Plus className="w-4 h-4 stroke-[2.6] text-[#2ac852]" />
                  <span>Add modules</span>
                </button>
              </div>
            ) : null}
          </div>

          {notice ? (
            <div
              role="status"
              className="rounded-2xl bg-[#FFFCF4] border border-[#F9D25C]/60 px-4 py-3 text-xs sm:text-sm text-[#7A5900]"
            >
              {notice}
            </div>
          ) : null}

          {isGuest ? (
            <div className="rounded-[24px] bg-[#FAFAFA] border border-[rgba(0,0,0,0.08)] p-8 sm:p-10 text-center space-y-4">
              <h2 className="text-xl font-semibold text-[#140404]">Sign in to view your modules</h2>
              <p className="text-sm text-[rgba(0,0,0,0.55)] max-w-md mx-auto">
                Join your semester and keep your enrolled modules and quiz progress synced across devices.
              </p>
              <div className="pt-1 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  data-modules-signin=""
                  onClick={onSignIn}
                  className="group px-6 py-2.5 rounded-[54px] bg-[#140404] hover:bg-[#221313] text-white text-sm font-semibold inline-flex items-center gap-2 shadow-[0_6px_18px_rgba(20,4,4,0.12)] transition-all cursor-pointer"
                >
                  <span>Sign in</span>
                  <ArrowRight className="w-4 h-4 text-[#2ac852] transition-transform duration-150 group-hover:translate-x-0.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenBrowse()}
                  className="px-5 py-2.5 rounded-[54px] bg-white border border-[rgba(0,0,0,0.14)] hover:border-[#140404] text-[#140404] text-sm font-medium transition-colors cursor-pointer"
                >
                  Browse modules
                </button>
              </div>
            </div>
          ) : hasError ? (
            <div className="rounded-[24px] bg-[#FAFAFA] border border-[rgba(0,0,0,0.08)] p-8 sm:p-10 text-center space-y-4">
              <h2 className="text-xl font-semibold text-[#140404]">
                {curriculumUnavailable ? 'Published curriculum is unavailable' : 'Could not load your modules'}
              </h2>
              <p className="text-sm text-[rgba(0,0,0,0.55)] max-w-md mx-auto">
                Check your connection and retry to sync your enrolled semesters and modules.
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  data-modules-retry=""
                  onClick={onRetry}
                  className="px-6 py-2.5 rounded-[54px] bg-[#140404] hover:bg-[#2a1a1a] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Retry
                </button>
              </div>
            </div>
          ) : myGroups.length === 0 ? (
            <div className="rounded-[24px] bg-[#FAFAFA] border border-[rgba(0,0,0,0.08)] p-8 sm:p-10 text-center space-y-4">
              <h2 className="text-xl font-semibold text-[#140404]">Join a semester to see your modules</h2>
              <p className="text-sm text-[rgba(0,0,0,0.55)] max-w-md mx-auto">
                Pick your semester and add modules in one step. Your existing quiz progress is always kept.
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => onOpenBrowse()}
                  className="px-6 py-2.5 rounded-[54px] bg-[#140404] hover:bg-[#221313] text-white text-sm font-semibold inline-flex items-center gap-2 shadow-[0_6px_18px_rgba(20,4,4,0.12)] transition-all cursor-pointer"
                >
                  <Plus className="w-4 h-4 stroke-[2.6] text-[#2ac852]" />
                  <span>Add modules</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-9">
              {myGroups.map((group, groupIdx) => (
                <section key={group.id} className="modules-snap-section space-y-4">
                  <div className="flex items-center justify-between gap-3 pb-2.5 border-b border-[rgba(0,0,0,0.06)]">
                    <div className="flex items-center gap-2.5">
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-[54px] bg-[#140404] text-white">
                        {group.short}
                      </span>
                      <h2 className="text-base font-semibold tracking-[-0.2px] text-[#140404]">
                        {group.label}
                      </h2>
                      <span className="text-xs text-[rgba(0,0,0,0.45)] tabular-nums">
                        &middot; {group.modules.length}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {group.modules.map((mod) => {
                      const vis = getModuleVisual(mod.key, mod.name);
                      const pct =
                        mod.totalQs > 0
                          ? Math.min(100, Math.round((mod.solvedQs / mod.totalQs) * 100))
                          : 0;
                      const displayCode = mod.code || vis.defaultCode || mod.streamLabel || group.short;

                      return (
                        <div
                          key={mod.id}
                          role={manageMode ? undefined : 'button'}
                          tabIndex={manageMode || !mod.available ? undefined : 0}
                          data-module-card={mod.key}
                          onClick={() => {
                            if (!manageMode && mod.available) onOpenModule(mod);
                          }}
                          onKeyDown={(e) => {
                            if (!manageMode && mod.available && (e.key === 'Enter' || e.key === ' ')) {
                              e.preventDefault();
                              onOpenModule(mod);
                            }
                          }}
                          className={`group rounded-[20px] bg-white border p-5 flex flex-col justify-between gap-4 transition-all ${
                            manageMode || !mod.available
                              ? 'border-[rgba(0,0,0,0.1)]'
                              : 'border-[rgba(0,0,0,0.08)] hover:border-[rgba(0,0,0,0.24)] hover:shadow-[0_10px_24px_rgba(20,4,4,0.06)] cursor-pointer'
                          }`}
                        >
                          {/* Top Row: Subject Icon + Title & Code */}
                          <div className="flex items-center gap-3.5 min-w-0">
                            <div
                              className="w-11 h-11 rounded-2xl flex items-center justify-center border flex-shrink-0"
                              style={{
                                backgroundColor: vis.softBg,
                                borderColor: `${vis.accent}30`
                              }}
                            >
                              <ModuleIcon
                                icon={vis.icon}
                                className="w-5 h-5"
                                style={{ color: vis.accent }}
                              />
                            </div>
                            <div className="min-w-0">
                              <h3 className="text-[16px] font-semibold tracking-[-0.25px] text-[#140404] truncate">
                                {mod.name}
                              </h3>
                              <div className="text-[11.5px] font-mono text-[rgba(0,0,0,0.44)] mt-0.5 truncate">
                                {displayCode}
                              </div>
                            </div>
                          </div>

                          {/* Bottom Row: Slim Progress Bar + Clear Action Pill */}
                          <div className="flex items-center gap-3.5 pt-1">
                            <div className="flex-1 h-1.5 bg-[#F2F2F2] rounded-full overflow-hidden">
                              <div
                                className="h-full rounded-full transition-all duration-300"
                                style={{
                                  width: `${Math.max(0, pct)}%`,
                                  backgroundColor: vis.accent
                                }}
                              />
                            </div>

                            {manageMode ? (
                              <button
                                type="button"
                                disabled={Boolean(mod.pending)}
                                data-module-remove={mod.key}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleToggleModule(mod, false);
                                }}
                                className="px-3.5 py-1.5 rounded-[54px] bg-[#FFF1EE] hover:bg-[#E55F45] hover:text-white text-xs font-semibold text-[#C43939] transition-colors cursor-pointer flex-shrink-0 disabled:opacity-50"
                              >
                                {mod.pending ? 'Saving…' : 'Remove'}
                              </button>
                            ) : (
                              <span
                                style={{
                                  backgroundColor: vis.softBg,
                                  color: vis.accent
                                }}
                                className="px-3.5 py-1.5 rounded-[54px] text-xs font-semibold inline-flex items-center gap-1 group-hover:opacity-90 transition-opacity flex-shrink-0"
                              >
                                <span>{mod.available ? (mod.hasUnits ? 'Practice' : 'Papers') : 'Soon'}</span>
                                {mod.available ? (
                                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                                ) : null}
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}

                    {/* Clean "+ Browse more" Card at the end of the final semester group */}
                    {groupIdx === myGroups.length - 1 ? (
                      <button
                        type="button"
                        data-modules-browse-more=""
                        onClick={() => onOpenBrowse()}
                        className="rounded-[20px] bg-[#FAFAFA] hover:bg-[#F3F8F5] border-[1.5px] border-dashed border-[rgba(0,0,0,0.16)] hover:border-[#1EA846] p-5 flex items-center justify-center gap-2.5 text-sm font-medium text-[rgba(0,0,0,0.58)] hover:text-[#008A5E] transition-all cursor-pointer min-h-[120px]"
                      >
                        <span className="w-9 h-9 rounded-full bg-white border border-[rgba(0,0,0,0.1)] flex items-center justify-center">
                          <Plus className="w-4 h-4" />
                        </span>
                        <span>Browse more</span>
                      </button>
                    ) : null}
                  </div>
                </section>
              ))}
            </div>
          )}
        </main>
      ) : null}

      {/* =================================================================
          BROWSE MODULES (HIGH-CONTRAST BLACK SEMESTER TABS)
      ================================================================= */}
      {effectiveMode === 'browse' ? (
        <main className="modules-snap-top max-w-[1000px] mx-auto px-5 sm:px-6 pt-8 space-y-6" data-modules-view="browse">
          <div className="space-y-3">
            {!isGuest ? (
              <button
                type="button"
                data-browse-back=""
                onClick={onBackToModules}
                aria-label="Back"
                title="Back"
                className="w-11 h-11 -ml-2 rounded-full inline-flex items-center justify-center text-[#454545] hover:text-[#191919] hover:bg-[rgba(20,4,4,0.05)] transition-colors cursor-pointer"
              >
                <BackArrowSvg />
              </button>
            ) : null}

            <div className="flex flex-wrap items-center justify-between gap-4">
              <h1 className="text-[28px] sm:text-[32px] font-medium tracking-[-0.6px] text-[#140404]">
                Browse Modules
              </h1>

              {/* High-Contrast Black Semester Pill Buttons */}
              <div className="flex flex-wrap items-center gap-2">
                {browseSemesters.map((sem) => {
                  const active = activeSemesterId === sem.id;
                  return (
                    <button
                      key={sem.id}
                      type="button"
                      data-browse-semester={sem.id}
                      aria-pressed={active}
                      onClick={() => onSelectSemester(sem.id)}
                      className={`px-4 py-2 rounded-[54px] text-xs sm:text-sm font-semibold border transition-all cursor-pointer inline-flex items-center gap-2 ${
                        active
                          ? 'bg-[#140404] border-[#140404] text-white shadow-xs'
                          : 'bg-[#F3F4F6] border-[rgba(0,0,0,0.12)] text-[#140404] hover:border-[#140404] hover:bg-[#EAEAEA]'
                      }`}
                    >
                      <span
                        className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                          active
                            ? 'bg-white/20 text-white'
                            : 'bg-white text-[rgba(0,0,0,0.65)] border border-[rgba(0,0,0,0.08)]'
                        }`}
                      >
                        {sem.short}
                      </span>
                      <span>{sem.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Department filter pills (for non-common semesters) */}
            {departments.length > 0 ? (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {departments.map((dept) => {
                  const active = activeDepartmentId === dept.id;
                  return (
                    <button
                      key={dept.id}
                      type="button"
                      data-browse-department={dept.id}
                      aria-pressed={active}
                      onClick={() => onSelectDepartment(dept.id)}
                      className={`px-3.5 py-1.5 rounded-[54px] text-xs font-semibold border transition-all cursor-pointer ${
                        active
                          ? 'bg-[#140404] border-[#140404] text-white'
                          : 'bg-white border-[rgba(0,0,0,0.12)] text-[#140404] hover:border-[#140404]'
                      }`}
                    >
                      {dept.label}
                    </button>
                  );
                })}
              </div>
            ) : null}

            {/* Stream filter pills (when a department has streams) */}
            {streams.length > 0 ? (
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  aria-pressed={!activeStreamId}
                  onClick={() => onSelectStream('')}
                  className={`px-3 py-1 rounded-[54px] text-xs font-medium border transition-all cursor-pointer ${
                    !activeStreamId
                      ? 'bg-[#140404] border-[#140404] text-white'
                      : 'bg-[#F8FAF9] border-[rgba(0,0,0,0.1)] text-[rgba(0,0,0,0.7)] hover:border-[#140404]'
                  }`}
                >
                  All streams
                </button>
                {streams.map((st) => {
                  const active = activeStreamId === st.id;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => onSelectStream(st.id)}
                      className={`px-3 py-1 rounded-[54px] text-xs font-medium border transition-all cursor-pointer ${
                        active
                          ? 'bg-[#140404] border-[#140404] text-white'
                          : 'bg-[#F8FAF9] border-[rgba(0,0,0,0.1)] text-[rgba(0,0,0,0.7)] hover:border-[#140404]'
                      }`}
                    >
                      {st.label}
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>

          {notice ? (
            <div
              role="status"
              className="rounded-2xl bg-[#FFFCF4] border border-[#F9D25C]/60 px-4 py-3 text-xs sm:text-sm text-[#7A5900]"
            >
              {notice}
            </div>
          ) : null}

          {/* Semester Action Strip */}
          {activeSemesterObj ? (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#F8FAF9] border border-[rgba(0,0,0,0.08)] px-5 py-3.5">
              <div className="text-sm font-medium text-[#140404]">
                {activeSemesterObj.label}{' '}
                <span className="text-xs text-[rgba(0,0,0,0.5)] font-normal ml-1">
                  &middot; {browseModules.length} {browseModules.length === 1 ? 'module' : 'modules'}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {!isGuest && activeSemesterJoined && hasUnenrolledInSemester && !needsDepartment ? (
                  <button
                    type="button"
                    data-browse-join-all={activeSemesterObj.id}
                    disabled={Boolean(activeSemesterPending)}
                    onClick={() => {
                      notify(`Joined all ${activeSemesterObj.label} modules`);
                      onToggleSemester(activeSemesterObj.id, true);
                    }}
                    className="px-4 py-2 rounded-[54px] text-xs font-semibold inline-flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-50 bg-[#140404] hover:bg-[#221313] text-white shadow-[0_6px_16px_rgba(20,4,4,0.12)]"
                  >
                    <Plus className="w-3.5 h-3.5 stroke-[2.6] text-[#2ac852]" />
                    <span>Join all modules</span>
                  </button>
                ) : null}

                <button
                  type="button"
                  data-browse-toggle-semester={activeSemesterObj.id}
                  disabled={Boolean(activeSemesterPending) || (!isGuest && !activeSemesterJoined && needsDepartment)}
                  onClick={() => {
                    if (isGuest) {
                      (onGuestJoinSemester || onSignIn)();
                      return;
                    }
                    if (activeSemesterJoined) {
                      setConfirmLeaveSemester({
                        id: activeSemesterObj.id,
                        label: activeSemesterObj.label,
                        enrolledCount: enrolledInSemesterCount
                      });
                      return;
                    }
                    notify(`Joined all ${activeSemesterObj.label} modules`);
                    onToggleSemester(activeSemesterObj.id, true);
                  }}
                  className={`px-4 py-2 rounded-[54px] text-xs font-semibold inline-flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-50 ${
                    !isGuest && activeSemesterJoined
                      ? 'bg-white border border-[rgba(0,0,0,0.14)] hover:border-[#C43939] hover:text-[#C43939] text-[#140404]'
                      : 'bg-[#140404] hover:bg-[#221313] text-white shadow-[0_6px_16px_rgba(20,4,4,0.12)]'
                  }`}
                >
                  {activeSemesterPending ? (
                    <span>Saving…</span>
                  ) : isGuest ? (
                    <>
                      <Plus className="w-3.5 h-3.5 stroke-[2.6] text-[#2ac852]" />
                      <span>Join semester</span>
                    </>
                  ) : activeSemesterJoined ? (
                    <span>Leave semester</span>
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5 stroke-[2.6] text-[#2ac852]" />
                      <span>Join all modules</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ) : null}

          {/* Clean Catalog Cards */}
          {needsDepartment ? (
            <div className="rounded-[22px] bg-[#FAFAFA] border border-[rgba(0,0,0,0.08)] p-8 text-center text-sm text-[rgba(0,0,0,0.55)]">
              Choose a department above to view modules for {activeSemesterObj?.label || 'this semester'}.
            </div>
          ) : browseModules.length === 0 ? (
            <div className="rounded-[22px] bg-[#FAFAFA] border border-[rgba(0,0,0,0.08)] p-8 text-center text-sm text-[rgba(0,0,0,0.55)]">
              No published modules in this semester yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {browseModules.map((mod) => {
                const vis = getModuleVisual(mod.key, mod.name);
                const isEnrolled = mod.enrolled;
                const isJustAdded = justAddedId === mod.id;
                const displayCode = mod.code || vis.defaultCode || mod.streamLabel || activeSemesterObj?.short || '';

                return (
                  <div
                    key={mod.id}
                    role={mod.available ? 'button' : undefined}
                    tabIndex={mod.available ? 0 : undefined}
                    data-browse-card={mod.key}
                    onClick={() => {
                      if (mod.available) onOpenModule(mod);
                    }}
                    onKeyDown={(e) => {
                      if (mod.available && (e.key === 'Enter' || e.key === ' ')) {
                        e.preventDefault();
                        onOpenModule(mod);
                      }
                    }}
                    className={`group rounded-[22px] border p-5 flex items-center justify-between gap-4 transition-all duration-300 ${
                      !isGuest && isEnrolled
                        ? 'bg-[#FAFAFA] border-[rgba(20,4,4,0.18)] shadow-[0_4px_14px_rgba(20,4,4,0.04)]'
                        : 'bg-white border-[rgba(0,0,0,0.08)] hover:border-[rgba(0,0,0,0.22)]'
                    } ${mod.available ? 'cursor-pointer hover:shadow-[0_10px_24px_rgba(20,4,4,0.06)]' : ''} ${isJustAdded ? 'mora-card-added' : ''}`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className="w-11 h-11 rounded-2xl flex items-center justify-center border flex-shrink-0 transition-transform duration-300"
                        style={{
                          backgroundColor: vis.softBg,
                          borderColor: `${vis.accent}28`
                        }}
                      >
                        <ModuleIcon
                          icon={vis.icon}
                          className="w-5 h-5"
                          style={{ color: vis.accent }}
                        />
                      </div>
                      <div className="min-w-0">
                        <h2 className="text-[15.5px] font-semibold text-[#140404] truncate">
                          {mod.name}
                        </h2>
                        {displayCode ? (
                          <div className="text-[11.5px] font-mono text-[rgba(0,0,0,0.45)] mt-0.5 truncate">
                            {displayCode}
                          </div>
                        ) : null}
                      </div>
                    </div>

                    {isGuest ? (
                      <span
                        style={{
                          backgroundColor: vis.softBg,
                          color: vis.accent
                        }}
                        className="px-3.5 py-1.5 rounded-[54px] text-xs font-semibold inline-flex items-center gap-1 group-hover:opacity-90 transition-opacity flex-shrink-0"
                      >
                        <span>{mod.available ? (mod.hasUnits ? 'Practice' : 'Papers') : 'Soon'}</span>
                        {mod.available ? (
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                        ) : null}
                      </span>
                    ) : (
                      <button
                        type="button"
                        disabled={Boolean(mod.pending)}
                        data-browse-toggle-module={mod.key}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleToggleModule(mod, !isEnrolled);
                        }}
                        className={`px-4 py-2 rounded-[54px] text-xs font-semibold inline-flex items-center gap-1.5 transition-all duration-200 cursor-pointer flex-shrink-0 active:scale-95 disabled:opacity-50 ${
                          isEnrolled
                            ? 'bg-white border border-[rgba(0,0,0,0.14)] text-[#140404] hover:border-[#C43939]/40 hover:bg-[#FFF1EE] hover:text-[#C43939]'
                            : 'bg-[#1EA846] hover:bg-[#17943B] text-white border border-transparent'
                        } ${isJustAdded ? 'mora-pill-morph' : ''}`}
                      >
                        {mod.pending ? (
                          <span>Saving…</span>
                        ) : isEnrolled ? (
                          <>
                            <Check
                              className={`w-3.5 h-3.5 stroke-[2.8] text-[#1EA846] ${
                                isJustAdded ? 'mora-check-pop' : ''
                              }`}
                            />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5 stroke-[2.6]" />
                            <span>Add</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </main>
      ) : null}

      {/* Leave Semester Confirmation Pop-up */}
      {confirmLeaveSemester ? (
        <div
          className="mora-modal-backdrop-in fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={() => setConfirmLeaveSemester(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="leave-semester-title"
            data-leave-semester-dialog=""
            onClick={(e) => e.stopPropagation()}
            className="mora-modal-card-in w-full max-w-[420px] rounded-[24px] bg-white border border-[rgba(20,4,4,0.1)] shadow-[0_24px_60px_rgba(20,4,4,0.18)] p-6 space-y-4"
          >
            <div className="w-11 h-11 rounded-2xl bg-[#FFF1EE] border border-[#C43939]/18 text-[#C43939] flex items-center justify-center">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div className="space-y-1.5">
              <h2
                id="leave-semester-title"
                className="text-[18px] font-semibold tracking-[-0.3px] text-[#140404]"
              >
                Leave {confirmLeaveSemester.label}?
              </h2>
              <p className="text-[13.5px] leading-relaxed text-[rgba(20,4,4,0.62)]">
                {confirmLeaveSemester.enrolledCount > 0
                  ? `Leaving ${confirmLeaveSemester.label} will remove all ${confirmLeaveSemester.enrolledCount} enrolled ${confirmLeaveSemester.enrolledCount === 1 ? 'module' : 'modules'} in this semester from My Modules. Your saved quiz progress and history will always be kept.`
                  : `Leaving ${confirmLeaveSemester.label} will remove this semester from My Modules. Your saved quiz progress and history will always be kept.`}
              </p>
            </div>
            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                data-leave-semester-cancel=""
                onClick={() => setConfirmLeaveSemester(null)}
                className="px-4 py-2 rounded-[54px] bg-white border border-[rgba(0,0,0,0.14)] hover:border-[#140404] text-xs font-semibold text-[#140404] cursor-pointer transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                data-leave-semester-confirm=""
                onClick={() => {
                  const target = confirmLeaveSemester;
                  setConfirmLeaveSemester(null);
                  notify(`Left ${target.label}`);
                  onToggleSemester(target.id, false);
                }}
                className="px-4 py-2 rounded-[54px] bg-[#C43939] hover:bg-[#A82D2D] text-white text-xs font-semibold cursor-pointer shadow-[0_6px_16px_rgba(196,57,57,0.22)] transition-colors"
              >
                Leave semester
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
