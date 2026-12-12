import { useEffect, useState } from 'react';
import { Award, CloudOff, EyeOff, RefreshCw, Trophy } from 'lucide-react';
import { BuiltInAvatarGlyph, isBuiltInAvatar } from './avatarGlyphs';

export type LeaderboardScope = 'batch' | 'semester';
export type LeaderboardMetric = 'overall' | 'paper' | 'active';

export type LeaderboardEntry = {
  rank: number;
  isUser: boolean;
  displayName: string;
  batch: number | null;
  avatarStyle?: string | null;
  avatarIcon?: string | null;
  avatarColor?: string | null;
  avatarBg?: string | null;
  avatarUrl?: string | null;
  quizzesCompleted: number;
  questionsAnswered: number;
  accuracy: number;
  percentile?: number | null;
};

export type LeaderboardResponse = {
  ok: boolean;
  scope: LeaderboardScope;
  metric: LeaderboardMetric;
  batch: number | null;
  semesterId: string | null;
  semesters: { id: string; label: string }[];
  needsBatch: boolean;
  viewerVisible: boolean;
  minQuestions: number;
  viewerQuestions?: number;
  totalRanked: number;
  entries: LeaderboardEntry[];
  viewer: LeaderboardEntry | null;
};

export interface YouLeaderboardsProps {
  batch: number | null;
  batchAvailable: boolean;
  loadLeaderboard?: (params: {
    scope: LeaderboardScope;
    metric: LeaderboardMetric;
    semesterId?: string | null;
  }) => Promise<LeaderboardResponse>;
  onChooseBatch: () => void;
  onOpenSettings: () => void;
}

function EditorialTrophySVG({
  tier = 'gold',
  size = 'md'
}: {
  tier?: 'gold' | 'silver' | 'bronze';
  size?: 'md' | 'lg';
}) {
  const palette = {
    gold: { stroke: '#B78900', fill: '#FEF3C7', accent: '#D7A613' },
    silver: { stroke: '#64748B', fill: '#F1F5F9', accent: '#94A3B8' },
    bronze: { stroke: '#9A3412', fill: '#FFEDD5', accent: '#C2410C' }
  }[tier];

  const dims = size === 'lg' ? 'w-11 h-11' : 'w-9 h-9';
  return (
    <svg viewBox="0 0 44 44" className={`${dims} flex-shrink-0`} fill="none" aria-hidden="true">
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
      <path d="M22 13L24.5 17.5L22 22L19.5 17.5L22 13Z" fill={palette.accent} />
      <path d="M22 27.5V33" stroke={palette.stroke} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M16 33H28" stroke={palette.stroke} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M14 36.5H30" stroke={palette.stroke} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function initialsFor(name: string) {
  const parts = String(name || 'S').trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return String(name || 'S').trim().slice(0, 2).toUpperCase() || 'ST';
}

function EntryAvatar({ row, size = 'md' }: { row: LeaderboardEntry; size?: 'md' | 'lg' }) {
  const box = size === 'lg' ? 'w-11 h-11 text-xs' : 'w-8 h-8 text-[11px]';
  if (row.avatarStyle === 'upload' && row.avatarUrl) {
    return (
      <img
        src={row.avatarUrl}
        alt=""
        className={`${box} rounded-full object-cover border border-[rgba(0,0,0,0.08)] flex-shrink-0`}
      />
    );
  }
  const icon = row.avatarIcon || undefined;
  if (row.avatarStyle !== 'initials' && isBuiltInAvatar(icon)) {
    return (
      <span
        className={`${box} rounded-full grid place-items-center flex-shrink-0 border border-[rgba(0,0,0,0.08)] overflow-hidden`}
        style={{ backgroundColor: row.avatarBg || '#F5F0FF', color: row.avatarColor || '#140404' }}
      >
        <BuiltInAvatarGlyph preset={icon} />
      </span>
    );
  }
  return (
    <span
      className={`${box} rounded-full flex items-center justify-center font-medium flex-shrink-0 ${
        size === 'lg'
          ? 'bg-[#140404] text-white'
          : 'bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] text-[#140404]'
      }`}
    >
      {initialsFor(row.displayName)}
    </span>
  );
}

function shortSemesterLabel(label: string) {
  return label.replace(/^Semester\s+/i, 'Sem ');
}

function formatMetricVal(row: LeaderboardEntry, metric: LeaderboardMetric) {
  if (metric === 'active') return `${row.questionsAnswered} Qs`;
  return `${Number(row.accuracy || 0).toFixed(1)}%`;
}

export function YouLeaderboards({
  batch,
  batchAvailable,
  loadLeaderboard,
  onChooseBatch,
  onOpenSettings
}: YouLeaderboardsProps) {
  const [scope, setScope] = useState<LeaderboardScope>('batch');
  const [metric, setMetric] = useState<LeaderboardMetric>('overall');
  const [semesterId, setSemesterId] = useState<string | null>(null);
  const [board, setBoard] = useState<LeaderboardResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryTick, setRetryTick] = useState(0);

  useEffect(() => {
    if (!loadLeaderboard) {
      setLoading(false);
      setBoard(null);
      return;
    }
    let active = true;
    setLoading(true);
    setError(null);
    loadLeaderboard({ scope, metric, semesterId })
      .then((res) => {
        if (!active) return;
        setBoard(res);
        if (scope === 'semester' && !semesterId && res.semesterId) {
          setSemesterId(res.semesterId);
        }
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : 'Rankings could not load.');
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [loadLeaderboard, scope, metric, semesterId, batch, retryTick]);

  const effectiveBatch = board?.batch ?? batch;
  const batchLabel = effectiveBatch ? `Batch ${effectiveBatch} League` : 'Batch League';
  const semesters = board?.semesters?.length ? board.semesters : [{ id: 'sem1', label: 'Semester 1' }];
  const activeSemesterId = semesterId || board?.semesterId || semesters[0]?.id || 'sem1';
  const activeSemesterLabel = semesters.find((s) => s.id === activeSemesterId)?.label || 'Semester 1';

  const entries = board?.entries ?? [];
  const topThree = entries.slice(0, 3);
  const restRows = entries.slice(3);
  const viewer = board?.viewer ?? null;
  const viewerInEntries = Boolean(viewer && entries.some((e) => e.isUser));
  const viewerPercentile = viewer?.percentile ?? null;
  const showHonourHeader = (board?.totalRanked ?? 0) >= 4;

  const metricLabel =
    metric === 'paper' ? 'Past Papers' : metric === 'active' ? 'Most Active' : 'Accuracy';

  return (
    <section className="space-y-6" aria-label="Leaderboards" data-you-leaderboards="">
      {/* Centered Scope Toggle + Semester & Metric Filters */}
      <div className="flex flex-col items-center text-center">
        <div className="inline-flex bg-[#F8F8F8] p-1 rounded-[54px] border border-[rgba(0,0,0,0.07)]">
          <button
            type="button"
            data-lb-scope="batch"
            onClick={() => setScope('batch')}
            aria-pressed={scope === 'batch'}
            className={`px-4 sm:px-5 py-2 rounded-[54px] text-xs sm:text-sm font-medium transition-all cursor-pointer ${
              scope === 'batch'
                ? 'bg-white text-[#140404] shadow-xs'
                : 'text-[rgba(0,0,0,0.5)] hover:text-[#140404]'
            }`}
          >
            {batchLabel}
          </button>
          <button
            type="button"
            data-lb-scope="semester"
            onClick={() => setScope('semester')}
            aria-pressed={scope === 'semester'}
            className={`px-4 sm:px-5 py-2 rounded-[54px] text-xs sm:text-sm font-medium transition-all cursor-pointer ${
              scope === 'semester'
                ? 'bg-white text-[#140404] shadow-xs'
                : 'text-[rgba(0,0,0,0.5)] hover:text-[#140404]'
            }`}
          >
            Semester All-Time
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
          {scope === 'semester'
            ? semesters.map((sem) => (
                <button
                  key={sem.id}
                  type="button"
                  data-lb-semester={sem.id}
                  onClick={() => setSemesterId(sem.id)}
                  aria-pressed={activeSemesterId === sem.id}
                  className={`px-3.5 py-1.5 rounded-[54px] text-xs font-medium border transition-colors cursor-pointer ${
                    activeSemesterId === sem.id
                      ? 'bg-[#140404] border-[#140404] text-white'
                      : 'bg-white border-[rgba(0,0,0,0.1)] text-[rgba(0,0,0,0.6)] hover:border-[#140404]'
                  }`}
                >
                  {shortSemesterLabel(sem.label)}
                </button>
              ))
            : null}

          <div className="inline-flex flex-wrap items-center justify-center gap-1">
            {(
              [
                { id: 'overall', label: 'Accuracy' },
                { id: 'paper', label: 'Past Papers' },
                { id: 'active', label: 'Most Active' }
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                data-lb-metric={m.id}
                onClick={() => setMetric(m.id)}
                aria-pressed={metric === m.id}
                className={`px-3 py-1.5 rounded-[54px] text-xs font-medium transition-colors cursor-pointer ${
                  metric === m.id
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

      {/* Loading Skeleton */}
      {loading && (
        <div className="space-y-4" role="status" aria-label="Loading rankings">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="rounded-[24px] border border-[#E5E5E5] bg-white p-5 flex flex-col items-center gap-3"
              >
                <div className="w-10 h-10 rounded-full you-loading-shape" />
                <div className="w-24 h-4 rounded-full you-loading-shape" />
                <div className="w-16 h-3 rounded-full you-loading-shape" />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Error Recovery */}
      {!loading && error && (
        <div className="you-status" role="alert">
          <span className="you-status-icon">
            <CloudOff size={17} aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <strong>Rankings could not load.</strong>
            <small>{error}</small>
          </div>
          <button
            type="button"
            onClick={() => setRetryTick((n) => n + 1)}
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#E5E5E5] bg-white px-4 py-2 text-xs font-medium hover:border-[#191919] cursor-pointer"
          >
            <RefreshCw size={13} aria-hidden="true" />
            <span>Retry</span>
          </button>
        </div>
      )}

      {/* Batch Needed Prompt */}
      {!loading && !error && board?.needsBatch && (
        <div className="you-overview-card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <span className="w-10 h-10 rounded-2xl bg-[#F5F0FF] text-[#6D28D9] flex items-center justify-center flex-shrink-0">
              <Award size={20} aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-sm font-semibold text-[#140404]">Choose your intake batch</h3>
              <p className="text-xs text-[#666666] mt-0.5">
                Pick your intake batch to unlock your Batch League standings.
              </p>
            </div>
          </div>
          {batchAvailable ? (
            <button
              type="button"
              onClick={onChooseBatch}
              className="inline-flex items-center justify-center rounded-full bg-[#140404] px-5 py-2.5 text-xs font-semibold text-white hover:opacity-85 cursor-pointer self-start sm:self-center"
            >
              Choose batch
            </button>
          ) : null}
        </div>
      )}

      {/* Visibility Notice when Student Opted Out */}
      {!loading && !error && board && !board.needsBatch && !board.viewerVisible && (
        <div className="rounded-2xl bg-[#F7F7F8] border border-[#E5E5E5] px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2.5 text-[#454545]">
            <EyeOff size={15} className="shrink-0 text-[#666666]" aria-hidden="true" />
            <span>You are hidden from public leaderboards. Turn on leaderboard visibility in Settings to appear.</span>
          </div>
          <button
            type="button"
            onClick={onOpenSettings}
            className="rounded-full border border-[#E5E5E5] bg-white px-3.5 py-1.5 text-xs font-medium text-[#140404] hover:border-[#140404] cursor-pointer"
          >
            Open Settings
          </button>
        </div>
      )}

      {/* Empty Board State */}
      {!loading && !error && board && !board.needsBatch && entries.length === 0 && (
        <div className="you-overview-card text-center py-10 px-6 flex flex-col items-center gap-3">
          <span className="w-12 h-12 rounded-2xl bg-[#F7F7F8] border border-[#E5E5E5] flex items-center justify-center text-[#666666]">
            <Trophy size={22} aria-hidden="true" />
          </span>
          <h3 className="text-base font-semibold text-[#140404]">No ranked students yet</h3>
          <p className="text-xs text-[#666666] max-w-sm leading-relaxed">
            {board.minQuestions > 1
              ? `Answer at least ${board.minQuestions} ${metric === 'paper' ? 'past-paper ' : ''}questions with leaderboard visibility on to qualify for ${
                  scope === 'batch' ? batchLabel : activeSemesterLabel
                }.`
              : `Complete a quiz with leaderboard visibility on to appear in ${
                  scope === 'batch' ? batchLabel : activeSemesterLabel
                }.`}
          </p>
        </div>
      )}

      {/* Top 3 Podium */}
      {!loading && !error && topThree.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
          {(
            [
              { row: topThree[0], place: 1, tier: 'gold' as const, ring: '#F9D25C', bg: '#FFFCF4', label: '1st' },
              { row: topThree[1], place: 2, tier: 'silver' as const, ring: '#E2E8F0', bg: '#FAFAFA', label: '2nd' },
              { row: topThree[2], place: 3, tier: 'bronze' as const, ring: '#FED7AA', bg: '#FFFBF7', label: '3rd' }
            ] as const
          )
            .filter((item): item is typeof item & { row: LeaderboardEntry } => Boolean(item.row))
            .map(({ row, place, tier, ring, bg, label }) => (
              <div
                key={`podium-${place}-${row.displayName}`}
                data-place={place}
                style={{ backgroundColor: bg, borderColor: ring }}
                className={`rounded-[24px] border-[1.5px] p-5 text-center flex flex-col items-center ${
                  place === 1
                    ? 'sm:pb-7 sm:-mt-3 shadow-xs sm:order-2'
                    : place === 2
                    ? 'sm:order-1'
                    : 'sm:order-3'
                }`}
              >
                <div className="mb-2.5 flex flex-col items-center gap-1">
                  <EditorialTrophySVG tier={tier} size={place === 1 ? 'lg' : 'md'} />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.07em] text-[rgba(0,0,0,0.48)]">
                    {label} Place
                  </span>
                </div>
                <div className="mb-2">
                  <EntryAvatar row={row} size="lg" />
                </div>
                <div className="text-sm font-medium text-[#140404] truncate max-w-full">
                  {row.isUser ? `${row.displayName} (You)` : row.displayName}
                </div>
                <div className="flex items-center justify-center flex-wrap gap-1.5 mt-1.5">
                  {row.batch ? <span className="you-batch-badge">B{row.batch}</span> : null}
                  <span className="text-xs font-semibold text-[#140404] tabular-nums">
                    {formatMetricVal(row, metric)}
                  </span>
                </div>
                {metric !== 'active' ? (
                  <span className="text-[11px] text-[rgba(0,0,0,0.45)] mt-1 tabular-nums">
                    {row.questionsAnswered} Qs
                  </span>
                ) : null}
              </div>
            ))}
        </div>
      )}

      {/* Ranked Standings List (#4 onward + Viewer Pinned Row if outside Top 25) */}
      {!loading && !error && board && (restRows.length > 0 || (viewer && !viewerInEntries)) && (
        <div className="bg-white rounded-[24px] border border-[rgba(0,0,0,0.08)] overflow-hidden">
          <div className="px-5 py-2.5 bg-[#EAFAEE]/60 border-b border-[#D4F5DD] flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium text-[#009B2B]">
            <span>
              {viewerPercentile !== null && viewerPercentile <= 15 && showHonourHeader
                ? `Top ${viewerPercentile}% · Honour Zone`
                : showHonourHeader
                ? `${board.totalRanked} ranked students`
                : `${metricLabel} standings`}
            </span>
            <span>
              {scope === 'batch'
                ? `${effectiveBatch ? `Batch ${effectiveBatch}` : 'Batch'} · ${metricLabel}`
                : `${shortSemesterLabel(activeSemesterLabel)} · All-Time`}
            </span>
          </div>

          {restRows.map((row) => (
            <div
              key={`${scope}-${activeSemesterId}-${row.rank}`}
              className={`px-4 sm:px-5 py-3.5 flex items-center justify-between gap-2 border-b border-[rgba(0,0,0,0.06)] last:border-0 ${
                row.isUser ? 'bg-[#F5F0FF]/60' : 'bg-white'
              }`}
            >
              <div className="flex min-w-0 items-center gap-2.5 sm:gap-3.5">
                <span className="w-6 sm:w-7 shrink-0 text-xs font-semibold text-[rgba(0,0,0,0.45)] tabular-nums">
                  #{row.rank}
                </span>
                <EntryAvatar row={row} />
                <div className="flex min-w-0 items-center gap-x-2 gap-y-1 flex-wrap">
                  <span className="text-sm font-medium text-[#140404] truncate">
                    {row.isUser ? `${row.displayName} (You)` : row.displayName}
                  </span>
                  {row.batch ? <span className="you-batch-badge">B{row.batch}</span> : null}
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-4 sm:gap-5 tabular-nums">
                {metric !== 'active' ? (
                  <span className="hidden sm:inline text-xs text-[rgba(0,0,0,0.45)]">
                    {row.questionsAnswered} Qs
                  </span>
                ) : null}
                <span className="text-sm font-semibold text-[#140404] sm:w-16 text-right">
                  {formatMetricVal(row, metric)}
                </span>
              </div>
            </div>
          ))}

          {viewer && !viewerInEntries ? (
            <div className="px-4 sm:px-5 py-3.5 flex items-center justify-between gap-2 border-t-2 border-dashed border-[#E5E5E5] bg-[#F5F0FF]/60">
              <div className="flex min-w-0 items-center gap-2.5 sm:gap-3.5">
                <span className="w-6 sm:w-7 shrink-0 text-xs font-semibold text-[#6D28D9] tabular-nums">
                  #{viewer.rank}
                </span>
                <EntryAvatar row={viewer} />
                <div className="flex min-w-0 items-center gap-x-2 gap-y-1 flex-wrap">
                  <span className="text-sm font-medium text-[#140404] truncate">
                    {viewer.displayName} (You)
                  </span>
                  {viewer.batch ? <span className="you-batch-badge">B{viewer.batch}</span> : null}
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-4 sm:gap-5 tabular-nums">
                {metric !== 'active' ? (
                  <span className="hidden sm:inline text-xs text-[rgba(0,0,0,0.45)]">
                    {viewer.questionsAnswered} Qs
                  </span>
                ) : null}
                <span className="text-sm font-semibold text-[#140404] sm:w-16 text-right">
                  {formatMetricVal(viewer, metric)}
                </span>
              </div>
            </div>
          ) : null}
        </div>
      )}

      {/* Qualification Progress Note if Student is Visible but Below Min Threshold */}
      {!loading &&
        !error &&
        board &&
        !board.needsBatch &&
        board.viewerVisible &&
        !viewer &&
        entries.length > 0 && (
          <div className="rounded-2xl bg-[#F7F7F8] border border-[#E5E5E5] px-4 py-3 text-xs text-[#454545] flex flex-wrap items-center justify-between gap-2">
            <span>
              Answer {Math.max(1, board.minQuestions - (board.viewerQuestions ?? 0))} more{' '}
              {metric === 'paper' ? 'past-paper ' : ''}
              {Math.max(1, board.minQuestions - (board.viewerQuestions ?? 0)) === 1
                ? 'question'
                : 'questions'}{' '}
              to join this leaderboard.
            </span>
            <span className="font-semibold text-[#140404] tabular-nums">
              {board.viewerQuestions ?? 0} / {board.minQuestions} Qs
            </span>
          </div>
        )}
    </section>
  );
}
