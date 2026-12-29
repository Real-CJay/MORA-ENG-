import React, { useEffect, useId, useRef, useState } from 'react';
const moraWordmark = '/assets/mora-design/v1/mora-crest.webp';
import {
  User,
  Sliders,
  Bell,
  Database,
  Check,
  Zap,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Download,
  Trash2,
  RotateCcw,
  LogOut,
  AlertTriangle,
  Sparkles,
  X,
  ArrowLeft,
  Target,
  Layers,
  FileText,
  Upload
} from 'lucide-react';
import { MoraSelect } from './MoraSelect';

// ============================================================================
// 1. TYPESCRIPT INTERFACES
// ============================================================================

export {
  AVATAR_BG_SWATCHES,
  AVATAR_CATALOG,
  BuiltInAvatarGlyph,
  SmartPracticePrismIllustration,
  isBuiltInAvatar,
  type AvatarCategory,
  type BatchOption,
  type BuiltInAvatarId,
  type MoraSettingsProps,
  type MoraSettingsState,
  type SemesterOption,
  type SettingsSectionId,
  type SmartPracticeFocus
} from './avatarGlyphs';
import {
  AVATAR_BG_SWATCHES,
  AVATAR_CATALOG,
  BellSparkIllustration,
  BuiltInAvatarGlyph,
  GoalTargetIllustration,
  GoogleLogoSVG,
  SecurityKeyIllustration,
  SettingToggleRow,
  SmartPracticePrismIllustration,
  StudentAvatar,
  type AvatarCategory,
  type BatchOption,
  type BuiltInAvatarId,
  type MoraSettingsProps,
  type MoraSettingsState,
  type SemesterOption,
  type SettingsSectionId
} from './avatarGlyphs';

export const MoraSettings: React.FC<MoraSettingsProps> = ({
  initialSection = 'account',
  initialSettings,
  googleEmail,
  legacyAvatar,
  onBack,
  onHome,
  onSignOut,
  onSaveProfile,
  onSetBatch,
  onUploadAvatar,
  onSaveAvatar,
  onPasswordSetup,
  onChangePassword,
  onGoogle,
  onClearFlags,
  onExport
}) => {
  const [activeSection, setActiveSection] = useState<SettingsSectionId>(initialSection);
  useEffect(() => {
    if (initialSection) setActiveSection(initialSection);
  }, [initialSection]);
  const [settings, setSettings] = useState<MoraSettingsState>({
    ...initialSettings,
    dailyGoal: null,
    smartFocus: null,
    dailyReminder: false,
    reminderTime: '20:00',
    streakProtectionAlert: false
  });

  // Password change sub-panel state
  const [showPasswordForm, setShowPasswordForm] = useState<boolean>(false);
  const [currentPwd, setCurrentPwd] = useState<string>('');
  const [newPwd, setNewPwd] = useState<string>('');
  const [showPwdChars, setShowPwdChars] = useState<boolean>(false);
  const [pwdError, setPwdError] = useState<string | null>(null);

  // Destructive confirmation modal state
  const [confirmDialog, setConfirmDialog] = useState<
    null | 'clear-flags' | 'reset-progress' | 'delete-account'
  >(null);

  // Avatar customization popup modal state
  const [showAvatarModal, setShowAvatarModal] = useState<boolean>(false);
  const [avatarCategory, setAvatarCategory] = useState<AvatarCategory>('all');

  const [toast, setToast] = useState<{ message: string; error: boolean } | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const pending = useRef(false);
  const [busy, setBusy] = useState(false);
  const modal = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const modalOpen = showAvatarModal || Boolean(confirmDialog);
  useEffect(() => () => clearTimeout(toastTimer.current), []);
  useEffect(() => {
    if (modalOpen) modal.current?.focus({ preventScroll:true });
    else returnFocus.current?.focus({ preventScroll:true });
  }, [modalOpen]);

  function openAvatar(event: React.MouseEvent<HTMLButtonElement>) {
    returnFocus.current = event.currentTarget;
    setShowAvatarModal(true);
  }

  function closeAvatar() {
    if (pending.current) return;
    const { avatarPreset, avatarBg, avatarPhotoUrl } = initialSettings;
    setSettings(previous => ({ ...previous, avatarPreset, avatarBg, avatarPhotoUrl }));
    setShowAvatarModal(false);
  }

  function openConfirmation(event: React.MouseEvent<HTMLButtonElement>, action: NonNullable<typeof confirmDialog>) {
    returnFocus.current = event.currentTarget;
    setConfirmDialog(action);
  }

  function closeConfirmation() {
    if (!pending.current) setConfirmDialog(null);
  }

  function modalKeys(event: React.KeyboardEvent, close: () => void) {
    if (event.key !== 'Escape') return;
    event.preventDefault();
    event.stopPropagation();
    close();
  }

  function showToast(message: string, error = false) {
    clearTimeout(toastTimer.current);
    setToast({ message, error });
    toastTimer.current = setTimeout(() => setToast(null), error ? 6000 : 3200);
  }

  async function run(work: () => Promise<void>, report = (message: string) => showToast(message, true)) {
    if (pending.current) return;
    pending.current = true;
    setBusy(true);
    try { await work(); }
    catch (error) { report(error instanceof Error ? error.message : 'Could not complete this action. Try again.'); }
    finally {
      pending.current = false;
      setBusy(false);
    }
  }

  const updateSetting = <K extends keyof MoraSettingsState>(
    key: K,
    value: MoraSettingsState[K]
  ) => {
    if (pending.current) return;
    if (key === 'batch') {
      if (!value || value === settings.batch) return;
      void run(async () => {
        const batch = await onSetBatch(value as BatchOption);
        setSettings(previous => ({ ...previous, batch }));
        showToast(`Intake batch set to ${batch}.`);
      });
    } else if (key === 'avatarBg' || key === 'avatarPhotoUrl') {
      setSettings(previous => ({ ...previous, [key]: value }));
    } else {
      const message = key === 'semester' ? 'Manage semester enrollment from My Modules.'
        : key === 'dailyGoal' ? 'Daily question goals are unavailable.'
        : key === 'smartFocus' ? 'Custom Smart Practice modes are unavailable.'
        : 'Scheduled study reminders are unavailable.';
      showToast(message, true);
    }
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const name = settings.displayName.trim();
    if (name.length < 2 || name.length > 80) {
      showToast('Enter a display name between 2 and 80 characters.', true);
      return;
    }
    void run(async () => {
      const message = await onSaveProfile(name, settings.email.trim());
      setSettings(previous => ({ ...previous, displayName: name }));
      showToast(message);
    });
  };

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.currentTarget;
    if (!input.files?.length) return;
    void run(async () => {
      try {
        const avatarPhotoUrl = await onUploadAvatar(input);
        setSettings(previous => ({ ...previous, avatarPhotoUrl }));
        showToast('Profile picture updated.');
      } finally { input.value = ''; }
    });
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPwdError(null);
    if (!currentPwd) {
      setPwdError('Enter your current password.');
      return;
    }
    if (newPwd.length < 6) {
      setPwdError('New password must be at least 6 characters.');
      return;
    }
    void run(async () => {
      await onChangePassword(currentPwd, newPwd);
      setCurrentPwd('');
      setNewPwd('');
      setShowPasswordForm(false);
      showToast('Password updated successfully.');
    }, setPwdError);
  };

  const handleConfirmAction = () => {
    if (confirmDialog !== 'clear-flags') {
      showToast(confirmDialog === 'delete-account' ? 'Account deletion is unavailable here.' : 'Semester-wide progress reset is unavailable.', true);
      setConfirmDialog(null);
      return;
    }
    void run(async () => {
      await onClearFlags();
      setConfirmDialog(null);
      showToast('Flagged questions cleared.');
    });
  };

  const navItems: {
    id: SettingsSectionId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'account', label: 'Account', icon: User },
    { id: 'quiz', label: 'Quiz & Study', icon: Sliders },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'data', label: 'Data & Reset', icon: Database }
  ];
  const ToastMark = toast?.error ? AlertTriangle : Check;

  return (
    <div
      className="min-h-screen bg-[#FFFFFF] text-[#140404] antialiased selection:bg-[#EAFAEE] selection:text-[#009B2B]"
      style={{
        fontFamily:
          '"Mora Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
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

      {/* Light-mode feedback toast */}
      {toast ? (
        <div role={toast.error ? 'alert' : 'status'} className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 pl-2 pr-4 py-2 rounded-[54px] bg-white text-[#140404] text-xs font-medium shadow-[0_8px_24px_rgba(20,4,4,0.08)] border-[1.5px] border-[#2ac852]/35 flex items-center gap-2.5">
          <span className="w-6 h-6 rounded-full bg-[#EAFAEE] text-[#009B2B] flex items-center justify-center flex-shrink-0">
            <ToastMark className="w-3 h-3 stroke-[3]" />
          </span>
          <span>{toast.message}</span>
        </div>
      ) : null}

      {/* Top Sticky Header */}
      <header inert={modalOpen} className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[rgba(0,0,0,0.06)]">
        <div className="max-w-[1060px] mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            {onBack ? (
              <button
                type="button"
                onClick={onBack}
                className="w-11 h-11 -ml-2 rounded-full hover:bg-[rgba(20,4,4,0.05)] flex items-center justify-center text-[#454545] hover:text-[#191919] transition-colors cursor-pointer"
                aria-label="Back"
                title="Back"
              >
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth={2.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 12H4m7-7-7 7 7 7" />
                </svg>
              </button>
            ) : null}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onHome ?? onBack}
                aria-label="Mora Quiz Home"
                className="inline-flex items-center rounded-lg cursor-pointer hover:opacity-80 transition-opacity focus-visible:outline-2 focus-visible:outline-[#3855b0]"
              >
                <img src={moraWordmark} alt="Mora Quiz" width={640} height={157} className="h-7 w-auto block" />
              </button>
              <span className="text-[rgba(0,0,0,0.22)]">/</span>
              <span role="heading" aria-level={1} className="text-sm font-medium text-[rgba(0,0,0,0.6)]">Settings</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => void run(onSignOut)}
            disabled={busy}
            className="px-4 py-1.5 rounded-[54px] border border-[rgba(0,0,0,0.12)] hover:border-[#140404] text-xs font-medium text-[#140404] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5 text-[rgba(0,0,0,0.55)]" />
            <span>Sign out</span>
          </button>
        </div>
      </header>

      {/* Main Two-Column Brilliant-Style Settings Layout */}
      <main inert={modalOpen} className="max-w-[1060px] mx-auto px-6 pt-8 pb-28">
        {/* Mobile Horizontal Section Switcher */}
        <div role="navigation" aria-label="Settings sections" className="flex lg:hidden items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-6 border-b border-[rgba(0,0,0,0.08)]">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveSection(item.id)}
                className={`px-4 py-2 rounded-[54px] text-xs font-medium inline-flex items-center gap-2 whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#140404] text-white'
                    : 'bg-[#F8F8F8] text-[rgba(0,0,0,0.62)] hover:text-[#140404]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-start">
          {/* LEFT STICKY SIDEBAR NAVIGATION */}
          <aside className="hidden lg:block lg:col-span-4 xl:col-span-3 lg:sticky lg:top-24">
            <nav className="space-y-1" aria-label="Settings sections">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveSection(item.id)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-2xl flex items-center gap-3 transition-all cursor-pointer ${
                      active
                        ? 'bg-[#F8F8F8] text-[#140404] border border-[rgba(0,0,0,0.08)]'
                        : 'text-[rgba(0,0,0,0.6)] hover:bg-[#FAFAFA] hover:text-[#140404] border border-transparent'
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
                        active
                          ? 'bg-[#140404] text-white'
                          : 'bg-[#F4F4F4] text-[rgba(0,0,0,0.55)]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-medium leading-tight truncate">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </nav>

            {/* Compact Student Summary Card */}
            <div className="mt-6 rounded-2xl bg-[#FAFAFA] border border-[rgba(0,0,0,0.07)] p-4">
              <div className="flex items-center gap-3">
                <StudentAvatar
                  preset={settings.avatarPreset}
                  legacy={legacyAvatar}
                  bgColor={settings.avatarBg}
                  photoUrl={settings.avatarPhotoUrl}
                  size="sm"
                />
                <div className="min-w-0">
                  <div className="text-sm font-medium text-[#140404] truncate">
                    {settings.displayName}
                  </div>
                  <div className="text-[11px] text-[rgba(0,0,0,0.5)] truncate">
                    {[settings.batch, settings.semester].filter(Boolean).join(' · ')}
                  </div>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-[rgba(0,0,0,0.06)] flex items-center justify-between text-[11px]">
                <span className="text-[rgba(0,0,0,0.5)]">Daily target</span>
                <span className="font-medium text-[#009B2B] tabular-nums">
                  {settings.dailyGoal === null ? 'Unavailable' : `${settings.dailyGoal} Qs / day`}
                </span>
              </div>
            </div>
          </aside>

          {/* RIGHT CONTENT PANEL */}
          <div className="lg:col-span-8 xl:col-span-9 space-y-6">
            {/* ===========================================================
                SECTION 1: ACCOUNT & PROFILE
            =========================================================== */}
            {activeSection === 'account' ? (
              <div className="space-y-6">
                {/* Profile Details Card */}
                <form
                  onSubmit={handleSaveProfile}
                  className="bg-white rounded-[24px] border border-[rgba(0,0,0,0.08)] p-6 sm:p-7 space-y-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[rgba(0,0,0,0.06)]">
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={openAvatar}
                        title="Change avatar"
                        className="rounded-full p-[2.5px] flex-shrink-0 cursor-pointer hover:scale-[1.03] transition-transform"
                        style={{
                          background: 'linear-gradient(135deg, #2ac852 0%, #F9D25C 100%)'
                        }}
                      >
                        <div className="rounded-full bg-white p-[2px]">
                          <StudentAvatar
                            preset={settings.avatarPreset}
                            legacy={legacyAvatar}
                            bgColor={settings.avatarBg}
                            photoUrl={settings.avatarPhotoUrl}
                            size="lg"
                          />
                        </div>
                      </button>
                      <div>
                        <h2 className="text-base font-medium text-[#140404]">
                          Student profile
                        </h2>
                        <p className="text-xs text-[rgba(0,0,0,0.5)] mt-0.5">
                          Name, avatar, and University of Moratuwa cohort details
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={openAvatar}
                      className="self-start sm:self-center px-4 py-2 rounded-[54px] bg-[#F8F8F8] hover:bg-[#140404] hover:text-white border border-[rgba(0,0,0,0.09)] text-xs font-medium text-[#140404] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Change avatar
                    </button>
                  </div>

                  {/* Display Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[rgba(0,0,0,0.65)] mb-1.5">
                        Display name
                      </label>
                      <input
                        type="text"
                        aria-label="Display name"
                        maxLength={80}
                        value={settings.displayName}
                        onChange={(e) =>
                          setSettings((prev) => ({ ...prev, displayName: e.target.value }))
                        }
                        className="w-full px-4 py-2.5 rounded-2xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] focus:border-[#15B441] focus:ring-2 focus:ring-[#2ac852]/15 focus:bg-white focus:outline-none text-sm text-[#140404] transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[rgba(0,0,0,0.65)] mb-1.5">
                        Email address
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-[rgba(0,0,0,0.35)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="email"
                          aria-label="Email address"
                          required
                          value={settings.email}
                          onChange={(e) =>
                            setSettings((prev) => ({ ...prev, email: e.target.value }))
                          }
                          className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] focus:border-[#15B441] focus:ring-2 focus:ring-[#2ac852]/15 focus:bg-white focus:outline-none text-sm text-[#140404] transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Side-by-Side Intake Batch & Current Semester Dropdowns */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span
                          id="mora-batch-select-label"
                          className="block text-xs font-medium text-[rgba(0,0,0,0.65)]"
                        >
                          Intake batch
                        </span>
                      </div>
                      <MoraSelect
                        id="mora-batch-select"
                        ariaLabelledBy="mora-batch-select-label"
                        value={settings.batch}
                        placeholder="Select batch"
                        options={(['Batch 25', 'Batch 24', 'Batch 23', 'Batch 22', 'Batch 21'] as BatchOption[]).map((b) => ({
                          value: b,
                          label: b
                        }))}
                        onChange={(val) => updateSetting('batch', val as BatchOption)}
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span
                          id="mora-semester-select-label"
                          className="block text-xs font-medium text-[rgba(0,0,0,0.65)]"
                        >
                          Current semester
                        </span>
                      </div>
                      <MoraSelect
                        id="mora-semester-select"
                        ariaLabelledBy="mora-semester-select-label"
                        value={settings.semester}
                        placeholder="Select semester"
                        options={[
                          ...(/^Semester [5-8]$/.test(settings.semester)
                            ? [{ value: settings.semester, label: settings.semester }]
                            : []),
                          ...(['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4'] as SemesterOption[]).map((sem) => ({
                            value: sem,
                            label: sem
                          }))
                        ]}
                        onChange={(val) => updateSetting('semester', val as SemesterOption)}
                      />
                    </div>
                  </div>

                  <div className="pt-2 flex items-center justify-end">
                    <button
                      type="submit"
                      disabled={busy}
                      className="px-6 py-2.5 rounded-[54px] bg-[#140404] hover:opacity-90 text-white text-xs font-medium transition-opacity cursor-pointer"
                    >
                      Save changes
                    </button>
                  </div>
                </form>

                {/* Connected Accounts & Password Card */}
                <section className="bg-white rounded-[24px] border border-[rgba(0,0,0,0.08)] p-6 sm:p-7 divide-y divide-[rgba(0,0,0,0.06)]">
                  <div className="pb-5 flex items-center gap-3.5">
                    <SecurityKeyIllustration />
                    <div>
                      <h2 className="text-base font-medium text-[#140404]">
                        Sign-in &amp; security
                      </h2>
                      <p className="text-xs text-[rgba(0,0,0,0.5)] mt-0.5">
                        Manage your linked Google login and account password
                      </p>
                    </div>
                  </div>

                  <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.07)] flex items-center justify-center">
                        <GoogleLogoSVG />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-[#140404]">Google account</div>
                        <div className="text-xs text-[rgba(0,0,0,0.5)]">
                          {settings.googleConnected
                            ? googleEmail ? `Connected as ${googleEmail}` : 'Connected'
                            : 'Not connected · link for 1-click sign-in'}
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => void run(async () => {
                        const googleConnected = await onGoogle();
                        if (googleConnected !== null) {
                          setSettings(previous => ({ ...previous, googleConnected }));
                          showToast('Google account disconnected.');
                        }
                      })}
                      className={`self-start sm:self-center px-4 py-1.5 rounded-[54px] text-xs font-medium border transition-colors cursor-pointer ${
                        settings.googleConnected
                          ? 'bg-white border-[rgba(0,0,0,0.12)] text-[#140404] hover:border-[#140404]'
                          : 'bg-[#140404] border-[#140404] text-white hover:opacity-90'
                      }`}
                    >
                      {settings.googleConnected ? 'Disconnect' : 'Connect'}
                    </button>
                  </div>

                  <div className="pt-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.07)] flex items-center justify-center text-[rgba(0,0,0,0.55)]">
                          <Lock className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-[#140404]">Password</div>
                          <div className="text-xs text-[rgba(0,0,0,0.5)]">
                            {onPasswordSetup ? 'Use an email link to set your password' : 'Change your sign-in password'}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          if (busy) return;
                          if (onPasswordSetup) {
                            void run(async () => {
                              await onPasswordSetup();
                              showToast('Check your inbox for the password setup link.');
                            });
                            return;
                          }
                          setShowPasswordForm((prev) => !prev);
                          setCurrentPwd('');
                          setNewPwd('');
                          setPwdError(null);
                        }}
                        className="self-start sm:self-center px-4 py-1.5 rounded-[54px] border border-[rgba(0,0,0,0.12)] hover:border-[#140404] text-xs font-medium text-[#140404] transition-colors cursor-pointer"
                      >
                        {onPasswordSetup ? 'Send setup link' : showPasswordForm ? 'Cancel' : 'Change password'}
                      </button>
                    </div>

                    {showPasswordForm ? (
                      <form
                        onSubmit={handlePasswordSubmit}
                        className="mt-4 p-4 rounded-2xl bg-[#FAFAFA] border border-[rgba(0,0,0,0.07)] space-y-3"
                      >
                        {pwdError ? (
                          <div className="text-xs text-[#C43939] bg-[#FFF1EE] border border-[#E55F45]/25 px-3 py-2 rounded-xl">
                            {pwdError}
                          </div>
                        ) : null}

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <input
                            type={showPwdChars ? 'text' : 'password'}
                            value={currentPwd}
                            onChange={(e) => setCurrentPwd(e.target.value)}
                            placeholder="Current password"
                            autoComplete="current-password"
                            className="px-3.5 py-2.5 rounded-xl bg-white border border-[rgba(0,0,0,0.1)] focus:border-[#15B441] focus:outline-none text-xs text-[#140404]"
                          />
                          <div className="relative">
                            <input
                              type={showPwdChars ? 'text' : 'password'}
                              value={newPwd}
                              onChange={(e) => setNewPwd(e.target.value)}
                              placeholder="New password (min 6 chars)"
                              autoComplete="new-password"
                              className="w-full pl-3.5 pr-9 py-2.5 rounded-xl bg-white border border-[rgba(0,0,0,0.1)] focus:border-[#15B441] focus:outline-none text-xs text-[#140404]"
                            />
                            <button
                              type="button"
                              onClick={() => setShowPwdChars((p) => !p)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-[rgba(0,0,0,0.4)] hover:text-[#140404] cursor-pointer"
                            >
                              {showPwdChars ? (
                                <EyeOff className="w-3.5 h-3.5" />
                              ) : (
                                <Eye className="w-3.5 h-3.5" />
                              )}
                            </button>
                          </div>
                        </div>

                        <div className="flex justify-end">
                          <button
                            type="submit"
                            disabled={busy}
                            className="px-5 py-2 rounded-[54px] bg-[#140404] hover:opacity-90 text-white text-xs font-medium cursor-pointer"
                          >
                            Update password
                          </button>
                        </div>
                      </form>
                    ) : null}
                  </div>
                </section>
              </div>
            ) : null}

            {/* ===========================================================
                SECTION 2: QUIZ & STUDY PREFERENCES (Daily Goal + Smart Practice)
            =========================================================== */}
            {activeSection === 'quiz' ? (
              <div className="space-y-6">
                {/* Daily Question Goal Card */}
                <section className="bg-white rounded-[24px] border border-[rgba(0,0,0,0.08)] p-6 sm:p-7 space-y-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <GoalTargetIllustration />
                      <div>
                        <h2 className="text-base font-medium text-[#140404]">Daily question goal</h2>
                        <p className="text-xs text-[rgba(0,0,0,0.5)] mt-0.5">
                          Choose a pace that keeps your streak alive without burning out
                        </p>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-[54px] bg-[#EAFAEE] border border-[#D4F5DD] text-[11px] font-semibold text-[#009B2B] tabular-nums whitespace-nowrap">
                      {settings.dailyGoal === null ? 'Unavailable' : `${settings.dailyGoal} Qs / day`}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {[
                      { val: 10, label: 'Casual', mins: '~10 min' },
                      { val: 25, label: 'Steady', mins: '~25 min' },
                      { val: 40, label: 'Focused', mins: '~40 min' },
                      { val: 60, label: 'Exam prep', mins: '~60 min' }
                    ].map((goal) => {
                      const active = settings.dailyGoal === goal.val;
                      return (
                        <button
                          key={goal.val}
                          type="button"
                          onClick={() =>
                            updateSetting(
                              'dailyGoal',
                              goal.val
                            )
                          }
                          className={`p-3.5 rounded-2xl border-[1.5px] text-left transition-all cursor-pointer ${
                            active
                              ? 'bg-[#EAFAEE]/70 border-[#2ac852]'
                              : 'bg-white border-[rgba(0,0,0,0.08)] hover:border-[#140404]'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-base font-semibold text-[#140404] tabular-nums">
                              {goal.val} Qs
                            </span>
                            {active ? (
                              <span className="w-4 h-4 rounded-full bg-[#2ac852] text-white flex items-center justify-center">
                                <Check className="w-2.5 h-2.5 stroke-[3]" />
                              </span>
                            ) : null}
                          </div>
                          <div className="text-xs font-medium text-[#140404]/75 mt-1">
                            {goal.label}
                          </div>
                          <div className="text-[11px] text-[rgba(0,0,0,0.45)]">{goal.mins}</div>
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* Smart Practice Prioritization Card (Subtle Iridescent Brilliant Palette) */}
                <section
                  className="rounded-[24px] border border-[rgba(116,145,255,0.2)] p-6 sm:p-7 space-y-5 overflow-hidden"
                  style={{
                    background:
                      'linear-gradient(155deg, #FFFFFF 0%, #FFFFFF 46%, rgba(116,145,255,0.07) 72%, rgba(255,144,224,0.07) 86%, rgba(249,210,92,0.12) 100%)'
                  }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#5B7BFF] mb-1.5">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Smart Practice Engine</span>
                      </div>
                      <h2 className="text-lg font-medium tracking-[-0.3px] text-[#140404]">
                        Personalize{' '}
                        <span
                          className="bg-clip-text text-transparent font-semibold"
                          style={{
                            backgroundImage:
                              'linear-gradient(90deg, #6382FF 0%, #C97BFF 52%, #FF82C4 82%, #E5A910 100%)'
                          }}
                        >
                          Smart Practice
                        </span>{' '}
                        prioritization
                      </h2>
                      <p className="text-xs text-[rgba(0,0,0,0.55)] mt-1 leading-relaxed max-w-xl">
                        Decide how MORA ranks your weak topics and selects questions when you launch a Smart Practice session.
                      </p>
                    </div>
                    <SmartPracticePrismIllustration />
                  </div>

                  <div className="space-y-3">
                    {(
                      [
                        {
                          id: 'weak-areas',
                          title: 'Weakest topics first',
                          badge: 'Recommended',
                          icon: Target,
                          accent: '#E11D6D',
                          softBg: '#FFF5F9',
                          borderHex: '#F472B6',
                          badgeBg: '#FCE7F3',
                          badgeText: '#BE185D',
                          summary:
                            'Focuses directly on units with your lowest accuracy and most recent misses.',
                          detail:
                            'Best for closing gaps quickly — about 80% of questions come from High Priority weak areas for the fastest score gain.',
                          primaryPct: 80,
                          primaryLabel: '80% Weak areas',
                          secondaryColor: '#FBCFE8',
                          secondaryLabel: '20% Mixed review'
                        },
                        {
                          id: 'balanced',
                          title: 'Balanced mix',
                          badge: 'Retention',
                          icon: Layers,
                          accent: '#4F6BFF',
                          softBg: '#F4F7FF',
                          borderHex: '#7491FF',
                          badgeBg: '#E0E7FF',
                          badgeText: '#4338CA',
                          summary:
                            'Blends weak-area repair with quick refreshers from older mastered topics.',
                          detail:
                            '60% weak topics + 40% cooling mastered topics so you build new strengths without forgetting earlier Semester 1 units.',
                          primaryPct: 60,
                          primaryLabel: '60% Weak areas',
                          secondaryColor: '#C7D2FE',
                          secondaryLabel: '40% Cooling topics'
                        },
                        {
                          id: 'past-papers',
                          title: 'Past-paper heavy',
                          badge: 'Exam Prep',
                          icon: FileText,
                          accent: '#C27803',
                          softBg: '#FFFBEB',
                          borderHex: '#F59E0B',
                          badgeBg: '#FEF3C7',
                          badgeText: '#B45309',
                          summary:
                            'Prioritizes high-frequency UoM past paper patterns and multi-step exam questions.',
                          detail:
                            'Ideal 2–3 weeks before finals — emphasizes real Batch 21–24 exam items from your weaker modules.',
                          primaryPct: 75,
                          primaryLabel: '75% Past papers',
                          secondaryColor: '#FDE68A',
                          secondaryLabel: '25% Core drills'
                        }
                      ] as const
                    ).map((opt) => {
                      const active = settings.smartFocus === opt.id;
                      const Icon = opt.icon;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() =>
                            updateSetting(
                              'smartFocus',
                              opt.id
                            )
                          }
                          style={{
                            borderColor: active ? opt.borderHex : 'rgba(0,0,0,0.08)',
                            backgroundColor: active ? opt.softBg : '#FFFFFF'
                          }}
                          className="w-full text-left p-4 sm:p-5 rounded-[18px] border-[1.5px] transition-all cursor-pointer flex items-start gap-3.5 hover:border-[rgba(0,0,0,0.2)]"
                        >
                          <div
                            className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors"
                            style={{
                              backgroundColor: active ? opt.accent : opt.softBg,
                              color: active ? '#FFFFFF' : opt.accent
                            }}
                          >
                            <Icon className="w-4 h-4" />
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-sm font-medium text-[#140404]">
                                  {opt.title}
                                </span>
                                <span
                                  className="text-[10px] font-semibold px-2.5 py-0.5 rounded-[54px]"
                                  style={{
                                    backgroundColor: opt.badgeBg,
                                    color: opt.badgeText
                                  }}
                                >
                                  {opt.badge}
                                </span>
                              </div>
                              {active ? (
                                <span
                                  className="w-5 h-5 rounded-full text-white flex items-center justify-center flex-shrink-0"
                                  style={{ backgroundColor: opt.accent }}
                                >
                                  <Check className="w-3 h-3 stroke-[3]" />
                                </span>
                              ) : null}
                            </div>

                            <p className="text-xs font-medium text-[#140404]/75 mt-1 leading-relaxed">
                              {opt.summary}
                            </p>
                            <p className="text-xs text-[rgba(0,0,0,0.52)] mt-1 leading-relaxed">
                              {opt.detail}
                            </p>

                            {/* Distinct Visual Question Mix Bar */}
                            <div className="mt-3 pt-2.5 border-t border-[rgba(0,0,0,0.05)]">
                              <div className="h-1.5 w-full rounded-full overflow-hidden flex bg-[#F4F4F4]">
                                <div
                                  style={{
                                    width: `${opt.primaryPct}%`,
                                    backgroundColor: opt.accent
                                  }}
                                  className="h-full"
                                />
                                <div
                                  style={{
                                    width: `${100 - opt.primaryPct}%`,
                                    backgroundColor: opt.secondaryColor
                                  }}
                                  className="h-full"
                                />
                              </div>
                              <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-[10.5px] font-medium text-[rgba(0,0,0,0.55)]">
                                <span className="inline-flex items-center gap-1.5">
                                  <span
                                    className="w-2 h-2 rounded-full"
                                    style={{ backgroundColor: opt.accent }}
                                  />
                                  {opt.primaryLabel}
                                </span>
                                <span className="inline-flex items-center gap-1.5">
                                  <span
                                    className="w-2 h-2 rounded-full"
                                    style={{ backgroundColor: opt.secondaryColor }}
                                  />
                                  {opt.secondaryLabel}
                                </span>
                              </div>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </section>
              </div>
            ) : null}

            {/* ===========================================================
                SECTION 3: NOTIFICATIONS (Simplified)
            =========================================================== */}
            {activeSection === 'notifications' ? (
              <section className="bg-white rounded-[24px] border border-[rgba(0,0,0,0.08)] p-6 sm:p-7 divide-y divide-[rgba(0,0,0,0.06)]">
                <div className="pb-5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <BellSparkIllustration />
                    <div>
                      <h2 className="text-base font-medium text-[#140404]">Study reminders</h2>
                      <p className="text-xs text-[rgba(0,0,0,0.5)] mt-0.5">
                        Gentle nudges to keep your daily streak on track
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <SettingToggleRow
                    icon={<Bell className="w-4 h-4 text-[#D7A613]" />}
                    title="Daily practice reminder"
                    description="Get a quick reminder if you haven't reached your daily question target yet."
                    checked={settings.dailyReminder}
                    onChange={(next) =>
                      updateSetting(
                        'dailyReminder',
                        next
                      )
                    }
                  />

                  {settings.dailyReminder ? (
                    <div className="pb-4 pl-11 flex flex-wrap items-center gap-3">
                      <label
                        htmlFor="mora-reminder-time"
                        className="text-xs text-[rgba(0,0,0,0.55)]"
                      >
                        Reminder time
                      </label>
                      <input
                        id="mora-reminder-time"
                        type="time"
                        value={settings.reminderTime}
                        onChange={(e) =>
                          updateSetting(
                            'reminderTime',
                            e.target.value
                          )
                        }
                        className="px-3.5 py-1.5 rounded-[54px] bg-[#F8F8F8] border border-[rgba(0,0,0,0.1)] focus:border-[#15B441] focus:bg-white focus:outline-none text-xs font-medium text-[#140404] tabular-nums cursor-pointer"
                      />
                    </div>
                  ) : null}
                </div>

                <SettingToggleRow
                  icon={<Zap className="w-4 h-4 text-[#009B2B]" />}
                  title="Streak protection alert"
                  description="Send an evening heads-up when your active streak is at risk of resetting at midnight."
                  checked={settings.streakProtectionAlert}
                  onChange={(next) =>
                    updateSetting(
                      'streakProtectionAlert',
                      next
                    )
                  }
                />
              </section>
            ) : null}

            {/* ===========================================================
                SECTION 4: DATA & DANGER ZONE
            =========================================================== */}
            {activeSection === 'data' ? (
              <div className="space-y-6">
                <section className="bg-white rounded-[24px] border border-[rgba(0,0,0,0.08)] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#EAFAEE] text-[#009B2B] flex items-center justify-center flex-shrink-0">
                      <Download className="w-4 h-4" />
                    </div>
                    <div>
                      <h2 className="text-base font-medium text-[#140404]">Export study data</h2>
                      <p className="text-xs text-[rgba(0,0,0,0.52)] mt-0.5 leading-relaxed">
                        Download pending records for this account as JSON. This file is for review and cannot be imported automatically.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onExport}
                    disabled={busy}
                    className="self-start sm:self-center px-5 py-2 rounded-[54px] border border-[rgba(0,0,0,0.12)] hover:border-[#140404] text-xs font-medium text-[#140404] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Download JSON
                  </button>
                </section>

                <section className="bg-white rounded-[24px] border border-[#E55F45]/30 p-6 sm:p-7 divide-y divide-[rgba(0,0,0,0.06)]">
                  <div className="pb-4">
                    <h2 className="text-base font-medium text-[#C43939]">Danger zone</h2>
                    <p className="text-xs text-[rgba(0,0,0,0.52)] mt-0.5">
                      Reset study records or permanently remove your MORA account
                    </p>
                  </div>

                  <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-medium text-[#140404]">
                        Clear all flagged questions
                      </div>
                      <p className="text-xs text-[rgba(0,0,0,0.5)] mt-0.5">
                        Empties your Review Next flagged queue without touching accuracy stats.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={event => openConfirmation(event, 'clear-flags')}
                      className="self-start sm:self-center px-4 py-2 rounded-[54px] bg-[#F8F8F8] hover:bg-[#FFF1EE] hover:text-[#C43939] text-xs font-medium text-[#140404] inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Clear flags</span>
                    </button>
                  </div>

                  <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-medium text-[#140404]">
                        Reset {settings.semester} progress
                      </div>
                      <p className="text-xs text-[rgba(0,0,0,0.5)] mt-0.5">
                        Clears module mastery bars and Smart Practice rankings for this semester.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={event => openConfirmation(event, 'reset-progress')}
                      className="self-start sm:self-center px-4 py-2 rounded-[54px] bg-[#FFF1EE] hover:bg-[#E55F45] hover:text-white text-xs font-medium text-[#C43939] inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset progress</span>
                    </button>
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-medium text-[#C43939]">Delete account</div>
                      <p className="text-xs text-[rgba(0,0,0,0.5)] mt-0.5">
                        Permanently delete your profile, saved attempts, and preferences.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={event => openConfirmation(event, 'delete-account')}
                      className="self-start sm:self-center px-4 py-2 rounded-[54px] bg-[#C43939] hover:opacity-90 text-xs font-medium text-white inline-flex items-center gap-1.5 transition-opacity cursor-pointer whitespace-nowrap"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete account</span>
                    </button>
                  </div>
                </section>
              </div>
            ) : null}
          </div>
        </div>
      </main>

      {/* Avatar Customization Popup Modal */}
      {showAvatarModal ? (
        <div
          onClick={closeAvatar}
          className="fixed inset-0 z-50 bg-[#140404]/30 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            ref={modal}
            role="dialog"
            aria-modal="true"
            aria-label="Customize avatar"
            tabIndex={-1}
            onKeyDown={event => modalKeys(event, closeAvatar)}
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-md rounded-[28px] border border-[rgba(0,0,0,0.1)] p-6 shadow-2xl space-y-5"
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-medium text-[#140404]">Customize avatar</h3>
                <p className="text-xs text-[rgba(0,0,0,0.5)] mt-0.5">
                  Pick a colorful character or upload a profile picture
                </p>
              </div>
              <button
                type="button"
                onClick={closeAvatar}
                aria-label="Close avatar picker"
                className="w-8 h-8 rounded-full border border-[rgba(0,0,0,0.1)] hover:border-[#140404] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Live Preview + Photo Upload */}
            <div className="rounded-2xl bg-[#FAFAFA] border border-[rgba(0,0,0,0.07)] p-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div
                  className="rounded-full p-[2.5px] flex-shrink-0"
                  style={{
                    background: 'linear-gradient(135deg, #2ac852 0%, #F9D25C 100%)'
                  }}
                >
                  <div className="rounded-full bg-white p-[2px]">
                    <StudentAvatar
                      preset={settings.avatarPreset}
                      legacy={legacyAvatar}
                      bgColor={settings.avatarBg}
                      photoUrl={settings.avatarPhotoUrl}
                      size="lg"
                    />
                  </div>
                </div>
                <div>
                  <div className="text-xs font-medium text-[#140404]">Live preview</div>
                  <div className="text-[11px] text-[rgba(0,0,0,0.48)]">
                    {settings.avatarPhotoUrl ? 'Custom photo' : 'Built-in character'}
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-end gap-1.5">
                <label className="px-3.5 py-2 rounded-[54px] bg-white border border-[rgba(0,0,0,0.12)] hover:border-[#140404] text-xs font-medium text-[#140404] inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap">
                  <Upload className="w-3.5 h-3.5 text-[rgba(0,0,0,0.55)]" />
                  <span>{settings.avatarPhotoUrl ? 'Replace photo' : 'Upload photo'}</span>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handleAvatarUpload}
                    className="hidden"
                  />
                </label>
                {settings.avatarPhotoUrl ? (
                  <button
                    type="button"
                    onClick={() =>
                      updateSetting('avatarPhotoUrl', null)
                    }
                    className="text-[11px] font-medium text-[rgba(0,0,0,0.48)] hover:text-[#C43939] transition-colors cursor-pointer"
                  >
                    Remove photo
                  </button>
                ) : (
                  <span className="text-[10.5px] text-[rgba(0,0,0,0.42)]">PNG/JPG &middot; Max 2 MB</span>
                )}
              </div>
            </div>

            {/* Built-in Avatar Presets (20 Colorful Flat-Vector Characters with Category Filter) */}
            <div>
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="block text-xs font-medium text-[rgba(0,0,0,0.65)]">
                  Choose a character ({AVATAR_CATALOG.length})
                </span>
              </div>

              {/* Category Filter Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2.5">
                {(
                  [
                    { id: 'all', label: 'All' },
                    { id: 'anime', label: 'Anime' },
                    { id: 'comic', label: 'Comic' },
                    { id: 'critters', label: 'Critters' },
                    { id: 'vibes', label: 'Vibes' }
                  ] as { id: AvatarCategory; label: string }[]
                ).map((cat) => {
                  const active = avatarCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setAvatarCategory(cat.id)}
                      className={`px-3 py-1 rounded-[54px] text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#140404] text-white'
                          : 'bg-[#F5F5F5] text-[rgba(0,0,0,0.6)] hover:text-[#140404]'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>

              {/* Scrollable 4-Column Character Grid */}
              <div className="grid grid-cols-4 gap-2.5 max-h-[250px] overflow-y-auto pr-1">
                {AVATAR_CATALOG.filter(
                  (item) => avatarCategory === 'all' || item.category === avatarCategory
                ).map((preset) => {
                  const active = !settings.avatarPhotoUrl && settings.avatarPreset === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setSettings(previous => ({ ...previous, avatarPreset: preset.id, avatarPhotoUrl: null }))}
                      className={`py-2.5 px-1.5 rounded-2xl border-[1.5px] flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                        active
                          ? 'bg-[#EAFAEE]/45 border-[#2ac852]'
                          : 'bg-white border-[rgba(0,0,0,0.08)] hover:border-[rgba(0,0,0,0.22)]'
                      }`}
                    >
                      <StudentAvatar
                        preset={preset.id}
                        bgColor={settings.avatarBg}
                        photoUrl={null}
                        size="md"
                      />
                      <span className="text-[10.5px] font-medium text-[#140404] truncate max-w-full">
                        {preset.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Backdrop Color Picker */}
            <div>
              <span className="block text-[11px] font-medium text-[rgba(0,0,0,0.6)] mb-2">
                Backdrop color
              </span>
              <div className="flex items-center gap-2 flex-wrap">
                {AVATAR_BG_SWATCHES.map((hex) => {
                  const selected = settings.avatarBg.toLowerCase() === hex.toLowerCase();
                  return (
                    <button
                      key={hex}
                      type="button"
                      onClick={() => updateSetting('avatarBg', hex)}
                      title={hex}
                      className={`w-7 h-7 rounded-full border transition-transform cursor-pointer ${
                        selected
                          ? 'scale-110 ring-2 ring-[#2ac852] ring-offset-2 border-[rgba(0,0,0,0.2)]'
                          : 'border-[rgba(0,0,0,0.16)] hover:scale-105'
                      }`}
                      style={{ backgroundColor: hex }}
                    />
                  );
                })}
                <label
                  title="Custom backdrop color"
                  className="w-7 h-7 rounded-full border border-[rgba(0,0,0,0.16)] cursor-pointer overflow-hidden relative"
                  style={{
                    background:
                      'conic-gradient(#7491FF, #FF90E0, #F9D25C, #2ac852, #7491FF)'
                  }}
                >
                  <input
                    type="color"
                    value={settings.avatarBg}
                    onChange={(e) => updateSetting('avatarBg', e.target.value)}
                    className="opacity-0 absolute inset-0 w-full h-full cursor-pointer"
                  />
                </label>
              </div>
            </div>

            <button
              type="button"
              disabled={busy}
              onClick={() => void run(async () => {
                await onSaveAvatar(settings.avatarPreset, settings.avatarBg, Boolean(settings.avatarPhotoUrl));
                setShowAvatarModal(false);
                showToast('Avatar saved.');
              })}
              className="w-full py-2.5 rounded-[54px] bg-[#140404] hover:opacity-90 text-white text-xs font-medium cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      ) : null}

      {/* Custom Confirmation Modal */}
      {confirmDialog ? (
        <div
          onClick={closeConfirmation}
          className="fixed inset-0 z-50 bg-[#140404]/35 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            ref={modal}
            role="dialog"
            aria-modal="true"
            aria-label="Confirm settings action"
            tabIndex={-1}
            onKeyDown={event => modalKeys(event, closeConfirmation)}
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-sm rounded-[28px] border border-[rgba(0,0,0,0.1)] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-2xl bg-[#FFF1EE] text-[#C43939] flex items-center justify-center">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <button
                type="button"
                onClick={closeConfirmation}
                aria-label="Close confirmation"
                className="w-8 h-8 rounded-full border border-[rgba(0,0,0,0.1)] hover:border-[#140404] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <h3 className="text-lg font-medium text-[#140404]">
              {confirmDialog === 'clear-flags'
                ? 'Clear all flagged questions?'
                : confirmDialog === 'reset-progress'
                ? `Reset ${settings.semester} progress?`
                : 'Delete your MORA account?'}
            </h3>
            <p className="text-xs text-[rgba(0,0,0,0.55)] mt-1.5 leading-relaxed">
              {confirmDialog === 'clear-flags'
                ? 'Your bookmarked questions will be removed from your Review Next queue. You can always re-flag them later.'
                : confirmDialog === 'reset-progress'
                ? 'This clears your solved history, module mastery bars, and Smart Practice rankings for this semester.'
                : 'This action is permanent and will remove your profile, saved attempts, and leaderboard entries.'}
            </p>

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={closeConfirmation}
                className="px-4 py-2 rounded-[54px] bg-[#F8F8F8] hover:bg-[rgba(0,0,0,0.08)] text-xs font-medium text-[#140404] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmAction}
                disabled={busy}
                className="px-5 py-2 rounded-[54px] bg-[#C43939] hover:opacity-90 text-white text-xs font-medium cursor-pointer"
              >
                {confirmDialog === 'clear-flags'
                  ? 'Clear flags'
                  : confirmDialog === 'reset-progress'
                  ? 'Reset progress'
                  : 'Delete account'}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};
