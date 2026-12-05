import React, { useState, useEffect } from 'react';
import {
  Check,
  WifiOff,
  Wifi,
  RefreshCw,
  Download,
  Flag,
  Zap,
  AlertCircle,
  LogOut,
  Lock,
  Cloud,
  Copy,
  X,
  ArrowUpCircle,
  Loader2,
  HardDrive,
  Sliders
} from 'lucide-react';

// ============================================================================
// 2. REUSABLE <MoraPillToast /> COMPONENT (LIGHT MODE)
// ============================================================================

const TONE_ICON_STYLES: Record<
  ToastTone,
  { pillBorder: string; circleBg: string; iconColor: string; actionCls: string }
> = {
  success: {
    pillBorder: 'border-[#2ac852]/35',
    circleBg: 'bg-[#EAFAEE]',
    iconColor: 'text-[#009B2B]',
    actionCls: 'bg-[#EAFAEE] hover:bg-[#D4F5DD] text-[#009B2B] font-semibold'
  },
  update: {
    pillBorder: 'border-[#2563EB]/25',
    circleBg: 'bg-[#DBEAFE]',
    iconColor: 'text-[#1D4ED8]',
    actionCls: 'bg-[#2ac852] hover:bg-[#15B441] text-white font-semibold'
  },
  info: {
    pillBorder: 'border-[#2563EB]/25',
    circleBg: 'bg-[#DBEAFE]',
    iconColor: 'text-[#1D4ED8]',
    actionCls: 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold'
  },
  warning: {
    pillBorder: 'border-[#F9D25C]',
    circleBg: 'bg-[#FFFCF4]',
    iconColor: 'text-[#B78900]',
    actionCls: 'bg-[#FEF3C7] hover:bg-[#FDE68A] text-[#926D00] font-semibold'
  },
  offline: {
    pillBorder: 'border-[#E55F45]/35',
    circleBg: 'bg-[#FFF1EE]',
    iconColor: 'text-[#C43939]',
    actionCls: 'bg-[#FFF1EE] hover:bg-[#FFE1DB] text-[#C43939] font-semibold'
  },
  danger: {
    pillBorder: 'border-[#E55F45]/40',
    circleBg: 'bg-[#FFF1EE]',
    iconColor: 'text-[#C43939]',
    actionCls: 'bg-[#E55F45] hover:bg-[#d24c33] text-white font-semibold'
  },
  loading: {
    pillBorder: 'border-[rgba(0,0,0,0.1)]',
    circleBg: 'bg-[#EAFAEE]',
    iconColor: 'text-[#009B2B]',
    actionCls: 'bg-[#F4F4F4] hover:bg-[#EAEAEA] text-[#140404] font-medium'
  },
  neutral: {
    pillBorder: 'border-[rgba(0,0,0,0.1)]',
    circleBg: 'bg-[#F4F4F4]',
    iconColor: 'text-[rgba(0,0,0,0.65)]',
    actionCls: 'bg-[#F4F4F4] hover:bg-[#EAEAEA] text-[#140404] font-medium'
  }
};

export const MoraPillToast: React.FC<MoraPillToastProps> = ({
  tone = 'success',
  message,
  sublabel,
  icon,
  actionLabel,
  onAction,
  dismissible = false,
  onDismiss,
  className = ''
}) => {
  const style = TONE_ICON_STYLES[tone];

  const defaultIcon = (() => {
    switch (tone) {
      case 'success':
        return <Check className="w-3 h-3 stroke-[3]" />;
      case 'update':
        return <ArrowUpCircle className="w-3.5 h-3.5" />;
      case 'warning':
        return <Zap className="w-3 h-3 fill-current" />;
      case 'offline':
        return <WifiOff className="w-3 h-3" />;
      case 'danger':
        return <AlertCircle className="w-3.5 h-3.5" />;
      case 'loading':
        return <Loader2 className="w-3.5 h-3.5 animate-spin" />;
      case 'info':
        return <Cloud className="w-3 h-3" />;
      case 'neutral':
      default:
        return <Check className="w-3 h-3 stroke-[2.5]" />;
    }
  })();

  return (
    <div
      role="status"
      className={`inline-flex items-center gap-2.5 pl-2 ${
        actionLabel || dismissible ? 'pr-2' : 'pr-4'
      } py-2 rounded-[54px] bg-white text-[#140404] shadow-[0_8px_24px_rgba(20,4,4,0.08)] border-[1.5px] ${style.pillBorder} max-w-full ${className}`}
    >
      {/* Circular Status Icon */}
      <span
        className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${style.circleBg} ${style.iconColor}`}
      >
        {icon || defaultIcon}
      </span>

      {/* Message Text */}
      <div className="flex items-center gap-2 min-w-0 text-[12.5px] leading-none">
        <span className="font-medium text-[#140404] truncate">{message}</span>
        {sublabel ? (
          <span className="hidden sm:inline text-[rgba(0,0,0,0.48)] font-normal truncate">
            &middot; {sublabel}
          </span>
        ) : null}
      </div>

      {/* Optional Inline Action Pill */}
      {actionLabel ? (
        <button
          type="button"
          onClick={onAction}
          className={`ml-1 px-3 py-1.5 rounded-[54px] text-[11px] leading-none transition-colors cursor-pointer whitespace-nowrap flex-shrink-0 ${style.actionCls}`}
        >
          {actionLabel}
        </button>
      ) : null}

      {/* Optional Dismiss Button */}
      {dismissible ? (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="w-6 h-6 rounded-full hover:bg-[#F4F4F4] text-[rgba(0,0,0,0.38)] hover:text-[#140404] flex items-center justify-center transition-colors cursor-pointer flex-shrink-0"
        >
          <X className="w-3 h-3" />
        </button>
      ) : null}
    </div>
  );
};

// ============================================================================
// 3. COMPLETE CATALOG OF MORA BADGES & TOASTS
// ============================================================================

const BADGE_PRESETS: BadgePreset[] = [
  // --- APP & PWA UPDATES ---
  {
    id: 'new-version',
    category: 'updates',
    title: 'New Version Available',
    usageNote: 'Triggered when the service worker detects a fresh MORA build.',
    tone: 'update',
    message: 'New version available',
    sublabel: 'v2.4',
    actionLabel: 'Update now',
    dismissible: true
  },
  {
    id: 'updating',
    category: 'updates',
    title: 'Updating App',
    usageNote: 'Shown briefly after clicking "Update now" while refreshing assets.',
    tone: 'loading',
    message: 'Updating MORA to v2.4…'
  },
  {
    id: 'pwa-install',
    category: 'updates',
    title: 'Install App Prompt',
    usageNote: 'Lightweight PWA install nudge for quick access to past papers.',
    tone: 'info',
    icon: <Download className="w-3 h-3" />,
    message: 'Install MORA for faster offline study',
    actionLabel: 'Install',
    dismissible: true
  },

  // --- CONNECTIVITY & OFFLINE MODE ---
  {
    id: 'no-connection',
    category: 'connectivity',
    title: 'No Connection · Switch to Offline',
    usageNote: 'Appears immediately when network drops so students keep practising.',
    tone: 'offline',
    message: 'No internet connection',
    actionLabel: 'Switch to offline',
    dismissible: true
  },
  {
    id: 'offline-active',
    category: 'connectivity',
    title: 'Offline Mode Active',
    usageNote: 'Persistent subtle indicator while studying from cached modules.',
    tone: 'warning',
    icon: <HardDrive className="w-3 h-3" />,
    message: 'Offline mode active',
    sublabel: 'Progress saves locally',
    actionLabel: 'Reconnect'
  },
  {
    id: 'back-online',
    category: 'connectivity',
    title: 'Back Online & Syncing',
    usageNote: 'Confirms connection restored and queued answers are syncing.',
    tone: 'success',
    icon: <Wifi className="w-3 h-3" />,
    message: 'Back online',
    sublabel: 'Synced 4 saved answers'
  },
  {
    id: 'offline-pack-ready',
    category: 'connectivity',
    title: 'Offline Pack Downloaded',
    usageNote: 'Shown after caching a module or past paper for offline revision.',
    tone: 'success',
    icon: <Download className="w-3 h-3" />,
    message: 'Semester 1 past papers ready offline'
  },

  // --- AUTHENTICATION & ACCOUNT ---
  {
    id: 'signed-in',
    category: 'auth',
    title: 'Successfully Signed In',
    usageNote: 'Shown right after Google or email login completes.',
    tone: 'success',
    message: 'Successfully signed in',
    sublabel: 'Welcome back, C Jay'
  },
  {
    id: 'signed-out',
    category: 'auth',
    title: 'Signed Out',
    usageNote: 'Confirmation pill after signing out from Settings.',
    tone: 'neutral',
    icon: <LogOut className="w-3 h-3" />,
    message: 'Signed out of MORA'
  },
  {
    id: 'session-expired',
    category: 'auth',
    title: 'Session Expired',
    usageNote: 'Prompts re-authentication without losing local quiz progress.',
    tone: 'warning',
    icon: <Lock className="w-3 h-3" />,
    message: 'Session expired — progress kept locally',
    actionLabel: 'Sign in'
  },

  // --- QUIZ, SMART PRACTICE & STUDY FEEDBACK ---
  {
    id: 'smart-practice',
    category: 'study',
    title: 'Preference Saved (Reference Style)',
    usageNote: 'Standard confirmation for Settings and Smart Practice changes.',
    tone: 'success',
    message: 'Smart Practice set to "Weakest topics first".'
  },
  {
    id: 'question-flagged',
    category: 'study',
    title: 'Question Flagged with Undo',
    usageNote: 'Instant feedback when bookmarking a question during practice.',
    tone: 'warning',
    icon: <Flag className="w-3 h-3" />,
    message: 'Added Q19 to Flagged Queue',
    actionLabel: 'Undo'
  },
  {
    id: 'daily-goal-hit',
    category: 'study',
    title: 'Daily Goal Reached',
    usageNote: 'Celebrates hitting the daily target without interrupting flow.',
    tone: 'success',
    icon: <Zap className="w-3 h-3 fill-current" />,
    message: 'Daily goal reached! 25 / 25 Qs',
    sublabel: 'Streak extended'
  },
  {
    id: 'code-copied',
    category: 'study',
    title: 'Copied to Clipboard',
    usageNote: 'Used for Python snippets in CS1033 or shareable links.',
    tone: 'neutral',
    icon: <Copy className="w-3 h-3" />,
    message: 'Code snippet copied to clipboard'
  },
  {
    id: 'save-failed',
    category: 'study',
    title: 'Sync / Save Error with Retry',
    usageNote: 'Non-blocking error pill when an API request fails.',
    tone: 'danger',
    message: 'Could not sync attempt',
    actionLabel: 'Retry',
    dismissible: true
  }
];

const CATEGORIES: {
  id: BadgePreset['category'];
  title: string;
  subtitle: string;
}[] = [
  {
    id: 'updates',
    title: 'App & Version Updates',
    subtitle: 'Service worker update prompts, refresh states, and PWA installation'
  },
  {
    id: 'connectivity',
    title: 'Connectivity & Offline Mode',
    subtitle: 'Graceful offline switching, local saving, and reconnection sync'
  },
  {
    id: 'auth',
    title: 'Authentication & Session',
    subtitle: 'Sign-in success, sign-out confirmation, and session expiry'
  },
  {
    id: 'study',
    title: 'Quiz, Smart Practice & Study Actions',
    subtitle: 'Preference confirmations, flagging with undo, goals, and error recovery'
  }
];

// ============================================================================
// 4. INTERACTIVE SHOWCASE PREVIEW
// ============================================================================

export default function App() {
  const [liveToast, setLiveToast] = useState<BadgePreset | null>(BADGE_PRESETS[0]);
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);

  useEffect(() => {
    if (!actionFeedback) return undefined;
    const t = setTimeout(() => setActionFeedback(null), 2200);
    return () => clearTimeout(t);
  }, [actionFeedback]);

  const handleActionClick = (preset: BadgePreset) => {
    if (preset.id === 'new-version') {
      const updatingPreset = BADGE_PRESETS.find((b) => b.id === 'updating');
      if (updatingPreset) setLiveToast(updatingPreset);
      setActionFeedback('Triggered "Update now" → switched live preview to Updating state.');
      return;
    }
    if (preset.id === 'no-connection') {
      const offlinePreset = BADGE_PRESETS.find((b) => b.id === 'offline-active');
      if (offlinePreset) setLiveToast(offlinePreset);
      setActionFeedback('Switched to Offline Mode.');
      return;
    }
    if (preset.id === 'offline-active') {
      const backOnline = BADGE_PRESETS.find((b) => b.id === 'back-online');
      if (backOnline) setLiveToast(backOnline);
      setActionFeedback('Reconnected and synced.');
      return;
    }
    setActionFeedback(`Action "${preset.actionLabel}" clicked on "${preset.title}".`);
  };

  return (
    <div
      className="min-h-screen bg-[#FFFFFF] text-[#140404] antialiased selection:bg-[#EAFAEE] selection:text-[#009B2B] pb-32"
      style={{
        fontFamily:
          '"Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
      }}
    >
      <main className="max-w-[1020px] mx-auto px-6 pt-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-7 mb-9 border-b border-[rgba(0,0,0,0.08)]">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#009B2B] mb-1.5">
              <Sliders className="w-3.5 h-3.5" />
              <span>MORA Design System &middot; Feedback Pills</span>
            </div>
            <h1 className="text-[28px] sm:text-[34px] font-medium tracking-[-0.7px] leading-[1.15] text-[#140404]">
              Toast &amp; Status Badges
            </h1>
            <p className="text-sm font-normal text-[rgba(0,0,0,0.52)] mt-1">
              Click any card below to preview it live in the bottom-center floating dock.
            </p>
          </div>

          {actionFeedback ? (
            <div className="px-3.5 py-1.5 rounded-[54px] bg-[#EAFAEE] border border-[#D4F5DD] text-xs font-medium text-[#009B2B]">
              {actionFeedback}
            </div>
          ) : (
            <div className="px-3.5 py-1.5 rounded-[54px] bg-[#F8F8F8] border border-[rgba(0,0,0,0.07)] text-xs text-[rgba(0,0,0,0.55)] tabular-nums">
              {BADGE_PRESETS.length} ready-to-use pills
            </div>
          )}
        </div>

        {/* Categorized Badge Grid */}
        <div className="space-y-10">
          {CATEGORIES.map((cat) => {
            const items = BADGE_PRESETS.filter((b) => b.category === cat.id);
            return (
              <section key={cat.id}>
                <div className="mb-4">
                  <h2 className="text-base font-medium text-[#140404]">{cat.title}</h2>
                  <p className="text-xs text-[rgba(0,0,0,0.5)] mt-0.5">{cat.subtitle}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {items.map((preset) => {
                    const isLive = liveToast?.id === preset.id;
                    return (
                      <div
                        key={preset.id}
                        onClick={() => setLiveToast(preset)}
                        className={`rounded-[22px] border p-5 flex flex-col justify-between gap-4 transition-all cursor-pointer ${
                          isLive
                            ? 'bg-[#FAFFFB] border-[#2ac852]'
                            : 'bg-white border-[rgba(0,0,0,0.08)] hover:border-[rgba(0,0,0,0.22)]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="text-sm font-medium text-[#140404]">{preset.title}</div>
                            <p className="text-xs text-[rgba(0,0,0,0.5)] mt-0.5 leading-relaxed">
                              {preset.usageNote}
                            </p>
                          </div>
                          {isLive ? (
                            <span className="px-2.5 py-0.5 rounded-[54px] bg-[#EAFAEE] text-[#009B2B] text-[10px] font-semibold flex-shrink-0">
                              Live
                            </span>
                          ) : null}
                        </div>

                        {/* Pill Preview Stage */}
                        <div className="rounded-2xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.05)] py-5 px-4 flex items-center justify-center overflow-x-auto">
                          <div onClick={(e) => e.stopPropagation()}>
                            <MoraPillToast
                              tone={preset.tone}
                              icon={preset.icon}
                              message={preset.message}
                              sublabel={preset.sublabel}
                              actionLabel={preset.actionLabel}
                              dismissible={preset.dismissible}
                              onAction={() => handleActionClick(preset)}
                              onDismiss={() => setLiveToast(null)}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </main>

      {/* LIVE BOTTOM-CENTER FLOATING DOCK */}
      {liveToast ? (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 max-w-full transition-all duration-200">
          <MoraPillToast
            tone={liveToast.tone}
            icon={liveToast.icon}
            message={liveToast.message}
            sublabel={liveToast.sublabel}
            actionLabel={liveToast.actionLabel}
            dismissible={true}
            onAction={() => handleActionClick(liveToast)}
            onDismiss={() => setLiveToast(null)}
          />
        </div>
      ) : (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40">
          <button
            type="button"
            onClick={() => setLiveToast(BADGE_PRESETS[0])}
            className="px-4 py-2 rounded-[54px] bg-white border border-[rgba(0,0,0,0.12)] hover:border-[#140404] text-xs font-medium text-[#140404] shadow-sm inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Show live toast dock</span>
          </button>
        </div>
      )}
    </div>
  );
}