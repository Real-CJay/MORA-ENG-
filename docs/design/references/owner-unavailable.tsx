import React, { useState } from 'react';
import {
  Compass,
  Code2,
  Droplet,
  Sigma,
  Lightbulb,
  Zap,
  RefreshCw,
  WifiOff,
  CloudOff,
  ArrowRight,
  Check,
  ChevronRight,
  BarChart2,
  Loader2,
  Sparkles
} from 'lucide-react';

// ============================================================================
// 1. TYPESCRIPT INTERFACES
// ============================================================================

export type ProgressState = 'loaded' | 'unavailable' | 'retrying' | 'offline';

export interface ProgressStatusStripProps {
  state: ProgressState;
  progress?: number;
  totalQs?: number;
  accentHex?: string;
  onRetry?: () => void;
}

// ============================================================================
// 2. REUSABLE COMPONENT: HOME CARD PROGRESS / FALLBACK STRIP
//    - When unavailable/offline: NO empty bar, NO "— / — Q'S" placeholder.
//    - Keeps a consistent vertical footprint so the card never jumps.
// ============================================================================

export const ProgressStatusStrip: React.FC<ProgressStatusStripProps> = ({
  state,
  progress = 29,
  totalQs = 461,
  accentHex = '#009B6B',
  onRetry
}) => {
  if (state === 'loaded') {
    const pct = Math.max(6, Math.round((progress / Math.max(1, totalQs)) * 100));
    return (
      <div className="max-w-md w-full mx-auto min-h-[48px] flex flex-col justify-center">
        <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.05em] mb-2">
          <span className="text-[rgba(0,0,0,0.45)]">Progress</span>
          <span className="tabular-nums" style={{ color: accentHex }}>
            {progress} / {totalQs} Q&apos;s
          </span>
        </div>
        <div className="h-2 w-full bg-[#F1F3F2] rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500 ease-out"
            style={{ width: `${pct}%`, backgroundColor: accentHex }}
          />
        </div>
      </div>
    );
  }

  if (state === 'retrying') {
    return (
      <div className="max-w-md w-full mx-auto min-h-[48px] flex items-center justify-center">
        <div className="w-full rounded-[54px] bg-[#F8F8F8] border border-[rgba(0,0,0,0.07)] px-4 py-2.5 flex items-center justify-center gap-2 text-xs font-medium text-[rgba(0,0,0,0.6)]">
          <Loader2 className="w-3.5 h-3.5 text-[#009B2B] animate-spin" />
          <span>Syncing your progress…</span>
        </div>
      </div>
    );
  }

  if (state === 'offline') {
    return (
      <div className="max-w-md w-full mx-auto min-h-[48px] flex items-center justify-center">
        <div className="w-full rounded-[54px] bg-[#FFFCF4] border border-[#F9D25C]/80 px-3.5 py-2 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-6 h-6 rounded-full bg-white border border-[#F9D25C]/60 flex items-center justify-center flex-shrink-0 text-[#B78900]">
              <WifiOff className="w-3 h-3" />
            </span>
            <span className="text-xs font-medium text-[#140404] truncate">
              Offline mode <span className="font-normal text-[rgba(0,0,0,0.52)]">&middot; Progress syncs later</span>
            </span>
          </div>
          {onRetry ? (
            <button
              type="button"
              onClick={onRetry}
              className="px-3 py-1 rounded-[54px] bg-white border border-[rgba(0,0,0,0.1)] hover:border-[#140404] text-[11px] font-medium text-[#140404] transition-colors cursor-pointer flex-shrink-0"
            >
              Reconnect
            </button>
          ) : null}
        </div>
      </div>
    );
  }

  // state === 'unavailable'
  return (
    <div className="max-w-md w-full mx-auto min-h-[48px] flex items-center justify-center">
      <div className="w-full rounded-[54px] bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] px-3.5 py-2 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="w-6 h-6 rounded-full bg-white border border-[rgba(0,0,0,0.07)] flex items-center justify-center flex-shrink-0 text-[rgba(0,0,0,0.5)]">
            <CloudOff className="w-3 h-3" />
          </span>
          <span className="text-xs text-[rgba(0,0,0,0.65)] truncate">
            <span className="font-medium text-[#140404]">Progress unavailable</span>
            <span className="hidden sm:inline text-[rgba(0,0,0,0.48)]"> &middot; You can still practise</span>
          </span>
        </div>

        {onRetry ? (
          <button
            type="button"
            onClick={onRetry}
            className="px-3 py-1 rounded-[54px] bg-white border border-[rgba(0,0,0,0.12)] hover:border-[#140404] text-[11px] font-medium text-[#140404] inline-flex items-center gap-1.5 transition-colors cursor-pointer flex-shrink-0"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Retry</span>
          </button>
        ) : null}
      </div>
    </div>
  );
};

// ============================================================================
// 3. INTERACTIVE SHOWCASE: HOME CARD + ALL RELATED FALLBACK STATES
// ============================================================================

export default function App() {
  const [cardState, setCardState] = useState<ProgressState>('unavailable');
  const [streakUnavailable, setStreakUnavailable] = useState<boolean>(true);
  const [chartUnavailable, setChartUnavailable] = useState<boolean>(true);
  const [retryingCard, setRetryingCard] = useState<boolean>(false);

  const simulateRetry = () => {
    setRetryingCard(true);
    setCardState('retrying');
    setTimeout(() => {
      setRetryingCard(false);
      setCardState('loaded');
    }, 900);
  };

  return (
    <div
      className="min-h-screen bg-[#FFFFFF] text-[#140404] antialiased selection:bg-[#EAFAEE] selection:text-[#009B2B] pb-24"
      style={{
        fontFamily:
          '"Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
      }}
    >
      <main className="max-w-[980px] mx-auto px-6 pt-10 space-y-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[rgba(0,0,0,0.08)]">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#009B2B] mb-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Graceful Fallbacks &middot; Light Mode</span>
            </div>
            <h1 className="text-[28px] sm:text-[32px] font-medium tracking-[-0.6px] leading-[1.15] text-[#140404]">
              Unavailable &amp; Offline States
            </h1>
            <p className="text-sm font-normal text-[rgba(0,0,0,0.52)] mt-1">
              Never show empty 0% bars, <span className="font-mono text-xs">— / —</span> placeholders, or scary <span className="font-mono text-xs">0</span> streaks when data hasn&apos;t loaded.
            </p>
          </div>
        </div>

        {/* =================================================================
            1. HOME MODULE CARD (Direct Redesign of Your Screenshot)
        ================================================================= */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-medium text-[#140404]">
                1. Home Module Card &mdash; Progress Unavailable
              </h2>
              <p className="text-xs text-[rgba(0,0,0,0.5)] mt-0.5">
                Switch states below to see how the empty bar &amp; <span className="font-mono">— / — Q&apos;S</span> disappear cleanly with zero layout jump.
              </p>
            </div>

            {/* Interactive State Switcher */}
            <div className="inline-flex bg-[#F5F5F5] p-1 rounded-[54px] border border-[rgba(0,0,0,0.06)] self-start sm:self-center">
              {(
                [
                  { id: 'unavailable', label: 'Unavailable' },
                  { id: 'offline', label: 'Offline' },
                  { id: 'retrying', label: 'Retrying' },
                  { id: 'loaded', label: 'Loaded' }
                ] as { id: ProgressState; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCardState(tab.id)}
                  className={`px-3.5 py-1.5 rounded-[54px] text-[11px] font-medium transition-all cursor-pointer ${
                    cardState === tab.id
                      ? 'bg-white text-[#140404] shadow-xs'
                      : 'text-[rgba(0,0,0,0.52)] hover:text-[#140404]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Recreated Revolving Module Card */}
          <div className="bg-white rounded-[28px] border border-[rgba(0,0,0,0.08)] p-7 sm:p-9 max-w-[740px] mx-auto">
            {/* Revolving Icon Row */}
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="w-10 h-10 rounded-xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.06)] flex items-center justify-center opacity-50">
                <Sigma className="w-4 h-4 text-[#E55F45]" />
              </div>
              <div className="w-12 h-12 rounded-2xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.07)] flex items-center justify-center opacity-75">
                <Code2 className="w-5 h-5 text-[#9D62FF]" />
              </div>
              <div className="w-16 h-16 rounded-2xl bg-white border-[1.5px] border-[#009B6B] shadow-md flex items-center justify-center">
                <Compass className="w-7 h-7 text-[#009B6B]" />
              </div>
              <div className="w-12 h-12 rounded-2xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.07)] flex items-center justify-center opacity-75">
                <Lightbulb className="w-5 h-5 text-[#D7A613]" />
              </div>
              <div className="w-10 h-10 rounded-xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.06)] flex items-center justify-center opacity-50">
                <Droplet className="w-4 h-4 text-[#2563EB]" />
              </div>
            </div>

            {/* Module Header */}
            <div className="text-center mb-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[54px] bg-[#EAFAEE] text-[#009B6B] text-[10px] font-semibold uppercase tracking-[0.06em] mb-2.5">
                <Zap className="w-3 h-3 fill-current" />
                <span>Up Next</span>
              </span>
              <h3 className="text-[28px] sm:text-[32px] font-medium tracking-[-0.6px] leading-[1.15] text-[#140404]">
                Material Science
              </h3>
              <p className="text-xs text-[rgba(0,0,0,0.5)] mt-1">
                Semester 1 &middot; Topic 1
              </p>
            </div>

            {/* CLEAN PROGRESS OR UNAVAILABLE STRIP (No empty bar!) */}
            <div className="mb-7">
              <ProgressStatusStrip
                state={cardState}
                progress={29}
                totalQs={461}
                accentHex="#009B6B"
                onRetry={simulateRetry}
              />
            </div>

            {/* Topic List Preview (Always Usable Even If Progress Sync Failed) */}
            <div
              className="max-w-md w-full mx-auto space-y-2.5 mb-7"
              style={{
                maskImage: 'linear-gradient(to bottom, black 55%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, black 55%, transparent 100%)'
              }}
            >
              <div className="px-4 py-3 rounded-2xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.06)] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div className="w-8 h-8 rounded-full bg-[#EAFAEE] text-[#009B6B] flex items-center justify-center">
                    <Zap className="w-3.5 h-3.5 fill-current" />
                  </div>
                  <span className="text-sm font-medium text-[#140404]">Atomic Bonding</span>
                </div>
                <span className="w-3.5 h-3.5 rounded-full border border-[rgba(0,0,0,0.16)]" />
              </div>

              <div className="px-4 py-3 rounded-2xl flex items-center justify-between gap-3 opacity-60">
                <div className="flex items-center gap-3.5">
                  <div className="w-8 h-8 rounded-full bg-[#F4F4F4] flex items-center justify-center">
                    <span className="w-2 h-2 rounded-full bg-[rgba(0,0,0,0.22)]" />
                  </div>
                  <span className="text-sm text-[rgba(0,0,0,0.55)]">Crystal Structure</span>
                </div>
                <span className="w-3.5 h-3.5 rounded-full border border-[rgba(0,0,0,0.14)]" />
              </div>
            </div>

            {/* Action Pills */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                className="px-7 py-3 rounded-[54px] bg-[#008A5E] hover:opacity-95 text-white text-sm font-medium inline-flex items-center gap-2 transition-opacity cursor-pointer"
              >
                <span>Continue Practice</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                className="px-6 py-3 rounded-[54px] bg-white border border-[rgba(0,0,0,0.12)] hover:border-[#140404] text-sm font-medium text-[#140404] transition-colors cursor-pointer"
              >
                Browse modules
              </button>
            </div>
          </div>
        </section>

        {/* =================================================================
            2. RELATED FALLBACK PATTERNS ("THINGS LIKE THAT")
        ================================================================= */}
        <section className="space-y-5">
          <div>
            <h2 className="text-base font-medium text-[#140404]">
              2. Matching Unavailable States Across MORA
            </h2>
            <p className="text-xs text-[rgba(0,0,0,0.5)] mt-0.5">
              Same principle everywhere: hide misleading zero bars/numbers and show a calm, actionable light-mode strip.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* A. Day Streak & Stats Card Fallback (Never show a fake "0" streak when offline!) */}
            <div className="lg:col-span-5 bg-white rounded-[24px] border border-[rgba(0,0,0,0.08)] p-6 flex flex-col justify-between gap-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.05em] text-[rgba(0,0,0,0.45)]">
                  Home &middot; Streak Card
                </span>
                <button
                  type="button"
                  onClick={() => setStreakUnavailable((p) => !p)}
                  className="text-[11px] font-medium text-[#009B2B] hover:underline cursor-pointer"
                >
                  {streakUnavailable ? 'Preview loaded' : 'Preview unavailable'}
                </button>
              </div>

              {streakUnavailable ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center py-5 px-3 rounded-2xl bg-[#FAFAFA] border border-[rgba(0,0,0,0.06)]">
                  <div className="w-10 h-10 rounded-full bg-white border border-[rgba(0,0,0,0.08)] flex items-center justify-center text-[rgba(0,0,0,0.45)] mb-3">
                    <CloudOff className="w-4 h-4" />
                  </div>
                  <div className="text-sm font-medium text-[#140404]">
                    Streak &amp; stats couldn&apos;t sync
                  </div>
                  <p className="text-xs text-[rgba(0,0,0,0.5)] mt-1 max-w-[230px] leading-relaxed">
                    Your streak is safe &mdash; we hide the counter instead of showing a false 0.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStreakUnavailable(false)}
                    className="mt-4 px-4 py-1.5 rounded-[54px] bg-white border border-[rgba(0,0,0,0.12)] hover:border-[#140404] text-xs font-medium text-[#140404] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Retry</span>
                  </button>
                </div>
              ) : (
                <div className="flex-1 flex flex-col justify-center gap-4">
                  <div className="flex items-center gap-3">
                    <span className="text-4xl font-medium tracking-[-1px] text-[#140404] tabular-nums">
                      5
                    </span>
                    <Zap className="w-6 h-6 text-[#D7A613] fill-[#F9D25C]" />
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-[0.04em] text-[#140404]">
                        Day Streak
                      </div>
                      <div className="text-xs text-[rgba(0,0,0,0.5)]">Synced just now</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 pt-3 border-t border-[rgba(0,0,0,0.06)]">
                    <div>
                      <div className="text-lg font-medium tabular-nums">156</div>
                      <div className="text-[10px] uppercase tracking-[0.04em] text-[rgba(0,0,0,0.48)]">
                        Questions
                      </div>
                    </div>
                    <div>
                      <div className="text-lg font-medium tabular-nums">68%</div>
                      <div className="text-[10px] uppercase tracking-[0.04em] text-[rgba(0,0,0,0.48)]">
                        Accuracy
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* B. Learning Activity Chart Fallback */}
            <div className="lg:col-span-7 bg-white rounded-[24px] border border-[rgba(0,0,0,0.08)] p-6 flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.05em] text-[rgba(0,0,0,0.45)]">
                    You Tab &middot; Learning Activity Chart
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setChartUnavailable((p) => !p)}
                  className="text-[11px] font-medium text-[#009B2B] hover:underline cursor-pointer"
                >
                  {chartUnavailable ? 'Preview loaded' : 'Preview unavailable'}
                </button>
              </div>

              {chartUnavailable ? (
                <div className="flex-1 rounded-2xl bg-[#FAFAFA] border border-[rgba(0,0,0,0.06)] p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5 text-left">
                    <div className="w-10 h-10 rounded-xl bg-white border border-[rgba(0,0,0,0.08)] flex items-center justify-center text-[rgba(0,0,0,0.45)] flex-shrink-0">
                      <BarChart2 className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-[#140404]">
                        Activity history unavailable
                      </div>
                      <p className="text-xs text-[rgba(0,0,0,0.5)] mt-0.5 leading-relaxed">
                        No empty axes or flat bars &mdash; retry to load your weekly breakdown.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setChartUnavailable(false)}
                    className="px-4 py-2 rounded-[54px] bg-white border border-[rgba(0,0,0,0.12)] hover:border-[#140404] text-xs font-medium text-[#140404] inline-flex items-center gap-1.5 transition-colors cursor-pointer flex-shrink-0"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Retry</span>
                  </button>
                </div>
              ) : (
                <div className="flex-1 rounded-2xl bg-[#FAFAFA] border border-[rgba(0,0,0,0.06)] p-5 flex items-end justify-around gap-3 min-h-[120px]">
                  {[
                    { d: 'Mon', h: 55 },
                    { d: 'Tue', h: 78 },
                    { d: 'Wed', h: 42 },
                    { d: 'Thu', h: 64 },
                    { d: 'Fri', h: 30 }
                  ].map((b) => (
                    <div key={b.d} className="flex flex-col items-center gap-1.5 flex-1">
                      <div
                        style={{ height: `${b.h}px` }}
                        className="w-full max-w-[30px] rounded-t-md bg-[#2ac852]"
                      />
                      <span className="text-[10px] text-[rgba(0,0,0,0.45)]">{b.d}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* C. Module Mastery Row — Verified Coverage Unavailable (No fake 0% bar) */}
          <div className="bg-white rounded-[24px] border border-[rgba(0,0,0,0.08)] divide-y divide-[rgba(0,0,0,0.06)] overflow-hidden">
            {/* Loaded row for comparison */}
            <div className="px-5 sm:px-6 py-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              <div className="md:col-span-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#EAFAEE] flex items-center justify-center flex-shrink-0">
                  <Compass className="w-5 h-5 text-[#15B441]" />
                </div>
                <div>
                  <div className="text-sm font-medium text-[#140404]">Material Science</div>
                  <div className="text-[11px] text-[rgba(0,0,0,0.45)]">MT1022 &middot; 2 days ago</div>
                </div>
              </div>

              <div className="md:col-span-5">
                <div className="h-2 w-full bg-[#F0F0F0] rounded-full overflow-hidden flex">
                  <div className="h-full bg-[#2ac852] w-[42%]" />
                  <div className="h-full bg-[#F9D25C] w-[22%]" />
                  <div className="h-full bg-[#E55F45] w-[10%]" />
                </div>
                <div className="flex justify-between text-[11px] text-[rgba(0,0,0,0.45)] mt-1.5 tabular-nums">
                  <span>14 mastered</span>
                  <span>29 / 461 covered</span>
                </div>
              </div>

              <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-4">
                <div className="md:text-right tabular-nums">
                  <div className="text-sm font-medium text-[#140404]">64%</div>
                  <div className="text-[11px] text-[rgba(0,0,0,0.45)]">2/3 papers</div>
                </div>
                <ChevronRight className="w-4 h-4 text-[rgba(0,0,0,0.28)]" />
              </div>
            </div>

            {/* Unavailable row — NO empty progress bar, NO "— / —" */}
            <div className="px-5 sm:px-6 py-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-center bg-[#FCFCFC]">
              <div className="md:col-span-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#FFFCF4] flex items-center justify-center flex-shrink-0">
                  <Lightbulb className="w-5 h-5 text-[#D7A613]" />
                </div>
                <div>
                  <div className="text-sm font-medium text-[#140404]">Mechanics</div>
                  <div className="text-[11px] text-[rgba(0,0,0,0.45)]">ME1033 &middot; 5 days ago</div>
                </div>
              </div>

              <div className="md:col-span-5">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[54px] bg-[#F4F4F4] border border-[rgba(0,0,0,0.06)] text-[11px] text-[rgba(0,0,0,0.58)]">
                  <CloudOff className="w-3 h-3 text-[rgba(0,0,0,0.42)]" />
                  <span>Coverage unavailable</span>
                  <span className="text-[rgba(0,0,0,0.25)]">&middot;</span>
                  <button
                    type="button"
                    onClick={simulateRetry}
                    className="font-medium text-[#140404] hover:underline cursor-pointer"
                  >
                    {retryingCard ? 'Syncing…' : 'Retry'}
                  </button>
                </div>
              </div>

              <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-4">
                <div className="md:text-right tabular-nums">
                  <div className="text-sm font-medium text-[#140404]">71%</div>
                  <div className="text-[11px] text-[rgba(0,0,0,0.45)]">1/2 papers</div>
                </div>
                <ChevronRight className="w-4 h-4 text-[rgba(0,0,0,0.28)]" />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}