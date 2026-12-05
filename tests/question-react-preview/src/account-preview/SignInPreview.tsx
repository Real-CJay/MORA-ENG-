import React, { useEffect, useState } from 'react';
import {
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  Check,
  Zap,
  AlertCircle,
  Mail,
  Lock,
  User,
  TrendingUp,
  Sigma,
  Code2,
  Droplet,
  Compass,
  CheckCircle2,
  ChevronDown
} from 'lucide-react';
import moraWordmark from '../../../../assets/mora-design/v1/mora-crest.webp';

// ============================================================================
// 1. TYPESCRIPT INTERFACES
// ============================================================================

export type AuthMode = 'signin' | 'signup' | 'forgot' | 'recovery';
export const previewBatches = ['Batch 24', 'Batch 23', 'Batch 22', 'Batch 21'] as const;
export type BatchOption = typeof previewBatches[number];
export type PreviewTopicKey = 'math' | 'cs' | 'fluid';

export interface MoraSignInProps {
  /** Callback invoked when the user submits valid sign-in credentials */
  onSignIn?: (payload: { email: string; password: string; rememberMe: boolean }) => Promise<string | void> | string | void;
  /** Callback invoked when the user creates a new account */
  onSignUp?: (payload: { name: string; email: string; password: string; batch: BatchOption }) => Promise<string | void> | string | void;
  /** Callback invoked when the user requests a password reset */
  onResetPassword?: (email: string) => Promise<void> | void;
  onRecoverPassword?: (password: string) => Promise<void>;
  onClose?: () => void;
  onContinueGuest?: () => void;
  initialMode?: AuthMode;
  initialRemember?: boolean;
  initialError?: string;
  /** Callback invoked when clicking Continue with Google */
  onGoogleAuth?: () => Promise<void> | void;
}

// ============================================================================
// 2. BRAND & LOGO SVG ASSETS (Zero Purple · Crisp Ink + Brilliant Green)
// ============================================================================

const MoraWordmark = () => (
  <img src={moraWordmark} className="w-32 h-auto" alt="Mora Quiz" width="640" height="165" />
);

const GoogleLogoSVG: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 flex-shrink-0">
    <path
      fill="#4285F4"
      d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.44a5.5 5.5 0 0 1-2.39 3.61v3h3.86c2.26-2.08 3.58-5.15 3.58-8.64z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.86-3c-1.07.72-2.44 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.28v3.09A12 12 0 0 0 12 24z"
    />
    <path
      fill="#FBBC05"
      d="M5.27 14.28A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.37-2.28V6.63H1.28A12 12 0 0 0 0 12c0 1.94.46 3.77 1.28 5.37l3.99-3.09z"
    />
    <path
      fill="#EA4335"
      d="M12 4.76c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.63l3.99 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
    />
  </svg>
);

// ============================================================================
// 3. INTERACTIVE STEM SHOWCASE WIDGET (Left Panel Visual)
// ============================================================================

interface ShowcaseSample {
  key: PreviewTopicKey;
  code: string;
  label: string;
  accent: string;
  softBg: string;
  question: string;
  options: string[];
  correctIdx: number;
  note: string;
}

const SHOWCASE_SAMPLES: ShowcaseSample[] = [
  {
    key: 'math',
    code: 'MA1014',
    label: 'Complex Plane',
    accent: '#E55F45',
    softBg: '#FFF1EE',
    question: 'Where is f(z) = |z|² differentiable?',
    options: ['Only at z = 0', 'All points in ℂ'],
    correctIdx: 0,
    note: 'C–R equations hold strictly at (0, 0).'
  },
  {
    key: 'cs',
    code: 'CS1033',
    label: '8-Bit Registers',
    accent: '#0F766E',
    softBg: '#CCFBF1',
    question: 'In 8-bit two’s complement, 01101010 + 10110110 =',
    options: ['00100000 (+32)', '11100000 (−32)'],
    correctIdx: 0,
    note: '+106 + (−74) = +32, dropping the 9th carry bit.'
  },
  {
    key: 'fluid',
    code: 'CE1023',
    label: 'Manometry',
    accent: '#2563EB',
    softBg: '#DBEAFE',
    question: 'Mercury U-tube shows h = 30 cm, Δz = 2 m. ΔH =',
    options: ['5.78 m of water', '2.30 m of water'],
    correctIdx: 0,
    note: 'ΔH = 2 − 0.3 + 0.3(13.6) = 5.78 m.'
  }
];

const InteractiveStemShowcase: React.FC<{ showDemoRank: boolean }> = ({ showDemoRank }) => {
  const [activeKey, setActiveKey] = useState<PreviewTopicKey>('math');
  const [pickedIdx, setPickedIdx] = useState<number | null>(null);

  const sample = SHOWCASE_SAMPLES.find((s) => s.key === activeKey) || SHOWCASE_SAMPLES[0];
  const isRight = pickedIdx === sample.correctIdx;

  const handleTabChange = (key: PreviewTopicKey) => {
    setActiveKey(key);
    setPickedIdx(null);
  };

  return (
    <div className="relative w-full max-w-[460px]">
      {/* Floating Top-Right Streak Chip */}
      {showDemoRank && <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white border border-[rgba(0,0,0,0.08)] shadow-[0_10px_28px_rgba(20,4,4,0.07)] absolute -top-5 -right-4 z-20 animate-float-slow">
        <div className="w-7 h-7 rounded-xl bg-[#FFFCF4] border border-[#F9D25C] flex items-center justify-center">
          <Zap className="w-3.5 h-3.5 text-[#D7A613] fill-[#F9D25C]" />
        </div>
        <div className="leading-tight">
          <div className="text-[11px] font-semibold text-[#140404] tabular-nums">7-Day Streak</div>
          <div className="text-[10px] text-[rgba(0,0,0,0.48)]">Batch 24 Top 15%</div>
        </div>
      </div>}

      {/* Main Interactive Mini-Problem Card */}
      <div className="bg-white rounded-[28px] border border-[rgba(0,0,0,0.09)] shadow-[0_18px_50px_rgba(20,4,4,0.06)] p-5 sm:p-6 relative z-10">
        {/* Topic Pill Switcher */}
        <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-[rgba(0,0,0,0.06)]">
          <div className="flex items-center gap-1.5">
            {SHOWCASE_SAMPLES.map((item) => {
              const active = item.key === activeKey;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleTabChange(item.key)}
                  className={`px-3 py-1.5 rounded-[54px] text-[11px] font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-[#140404] text-white'
                      : 'bg-[#F6F6F6] text-[rgba(0,0,0,0.58)] hover:text-[#140404]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <span
            className="text-[10px] font-semibold px-2.5 py-1 rounded-[54px] tabular-nums"
            style={{ backgroundColor: sample.softBg, color: sample.accent }}
          >
            {sample.code}
          </span>
        </div>

        {/* Crisp Vector Visual Stage */}
        <div className="rounded-2xl bg-[#FAFAFA] border border-[rgba(0,0,0,0.06)] h-[142px] mb-4 flex items-center justify-center px-4 overflow-hidden">
          {activeKey === 'math' ? (
            <svg viewBox="0 0 260 120" className="w-full h-full max-h-[126px]">
              <defs>
                <radialGradient id="originGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#2ac852" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#2ac852" stopOpacity="0" />
                </radialGradient>
              </defs>
              {[50, 90, 130, 170, 210].map((x) => (
                <line key={x} x1={x} y1="12" x2={x} y2="108" stroke="#EBEBEB" strokeWidth="1" />
              ))}
              {[24, 60, 96].map((y) => (
                <line key={y} x1="32" y1={y} x2="228" y2={y} stroke="#EBEBEB" strokeWidth="1" />
              ))}
              <line x1="30" y1="60" x2="230" y2="60" stroke="#140404" strokeOpacity="0.28" strokeWidth="1.4" />
              <line x1="130" y1="10" x2="130" y2="110" stroke="#140404" strokeOpacity="0.28" strokeWidth="1.4" />
              <circle cx="130" cy="60" r="34" fill="none" stroke="#E55F45" strokeOpacity="0.35" strokeDasharray="4 3" strokeWidth="1.5" />
              <circle cx="130" cy="60" r="22" fill="url(#originGlow)" />
              <line x1="130" y1="60" x2="176" y2="30" stroke="#140404" strokeWidth="1.6" strokeDasharray="3 3" />
              <circle cx="176" cy="30" r="5" fill="#E55F45" stroke="#FFFFFF" strokeWidth="2" />
              <circle cx="130" cy="60" r="5.5" fill="#2ac852" stroke="#FFFFFF" strokeWidth="2" />
              <text x="214" y="54" fontSize="9.5" fill="#666">Re</text>
              <text x="136" y="18" fontSize="9.5" fill="#666">Im</text>
              <text x="184" y="33" fontSize="9.5" fontWeight="600" fill="#140404">z = x + iy</text>
              <text x="139" y="75" fontSize="9.5" fontWeight="600" fill="#009B2B">z = 0 ✓</text>
            </svg>
          ) : null}

          {activeKey === 'cs' ? (
            <div className="w-full max-w-[330px] font-mono text-xs space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[rgba(0,0,0,0.45)] w-5">A</span>
                <div className="flex gap-1">
                  {'01101010'.split('').map((b, i) => (
                    <span
                      key={i}
                      className="w-6 h-6 rounded-md bg-white border border-[rgba(0,0,0,0.08)] flex items-center justify-center text-[#140404]"
                    >
                      {b}
                    </span>
                  ))}
                </div>
                <span className="text-[11px] text-[#009B2B] w-9 text-right">+106</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[rgba(0,0,0,0.45)] w-5">B</span>
                <div className="flex gap-1">
                  {'10110110'.split('').map((b, i) => (
                    <span
                      key={i}
                      className="w-6 h-6 rounded-md bg-white border border-[rgba(0,0,0,0.08)] flex items-center justify-center text-[#140404]"
                    >
                      {b}
                    </span>
                  ))}
                </div>
                <span className="text-[11px] text-[#E55F45] w-9 text-right">−74</span>
              </div>
              <div className="h-px bg-[rgba(0,0,0,0.1)]" />
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-[#140404] w-5">C</span>
                <div className="flex gap-1">
                  {'00100000'.split('').map((b, i) => (
                    <span
                      key={i}
                      className={`w-6 h-6 rounded-md border flex items-center justify-center font-semibold ${
                        b === '1'
                          ? 'bg-[#EAFAEE] border-[#2ac852] text-[#009B2B]'
                          : 'bg-white border-[rgba(0,0,0,0.08)] text-[#140404]'
                      }`}
                    >
                      {b}
                    </span>
                  ))}
                </div>
                <span className="text-[11px] font-semibold text-[#140404] w-9 text-right">+32</span>
              </div>
            </div>
          ) : null}

          {activeKey === 'fluid' ? (
            <svg viewBox="0 0 260 120" className="w-full h-full max-h-[126px]">
              <path
                d="M78 16V84C78 100 98 108 130 108C162 108 182 100 182 84V16"
                stroke="#140404"
                strokeWidth="15"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M78 16V84C78 100 98 108 130 108C162 108 182 100 182 84V16"
                stroke="#DBEAFE"
                strokeWidth="10"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M78 72V84C78 100 98 108 130 108C162 108 182 100 182 84V44"
                stroke="#475569"
                strokeWidth="10"
                strokeLinecap="round"
                fill="none"
              />
              <line x1="92" y1="44" x2="168" y2="44" stroke="#2563EB" strokeWidth="1.2" strokeDasharray="3 2" />
              <line x1="92" y1="72" x2="168" y2="72" stroke="#2563EB" strokeWidth="1.2" strokeDasharray="3 2" />
              <text x="130" y="61" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#2563EB">
                h = 30 cm Hg
              </text>
              <text x="48" y="26" fontSize="10" fontWeight="600" fill="#140404">Sec A</text>
              <text x="194" y="26" fontSize="10" fontWeight="600" fill="#140404">Sec B (+2m)</text>
            </svg>
          ) : null}
        </div>

        {/* Prompt & Interactive Quick-Tap Choices */}
        <p className="text-[13.5px] font-medium text-[#140404] mb-3 leading-snug">
          {sample.question}
        </p>

        <div className="grid grid-cols-2 gap-2.5">
          {sample.options.map((opt, idx) => {
            const selected = pickedIdx === idx;
            const correctChoice = idx === sample.correctIdx;

            let cls =
              'bg-white border-[rgba(0,0,0,0.1)] text-[#140404] hover:border-[#140404]';
            if (selected && correctChoice) {
              cls = 'bg-[#EAFAEE] border-[#2ac852] text-[#009B2B]';
            } else if (selected && !correctChoice) {
              cls = 'bg-[#FFFCF4] border-[#F9D25C] text-[#926D00]';
            }

            return (
              <button
                key={opt}
                type="button"
                onClick={() => setPickedIdx(idx)}
                className={`px-3.5 py-2.5 rounded-xl border-[1.5px] text-xs font-medium text-left flex items-center justify-between gap-2 transition-all cursor-pointer ${cls}`}
              >
                <span className="truncate">{opt}</span>
                {selected && correctChoice ? (
                  <CheckCircle2 className="w-4 h-4 text-[#15B441] flex-shrink-0" />
                ) : null}
              </button>
            );
          })}
        </div>

        {/* Instant Micro-Feedback */}
        <div className="mt-3 min-h-[20px] flex items-center justify-between text-[11px]">
          {pickedIdx !== null ? (
            <span className={isRight ? 'text-[#009B2B] font-medium' : 'text-[#926D00] font-medium'}>
              {isRight ? `Spot on — ${sample.note}` : 'Not quite — try the other option!'}
            </span>
          ) : (
            <span className="text-[rgba(0,0,0,0.42)]">
              Tap an answer above to preview instant feedback
            </span>
          )}
        </div>
      </div>

      {/* Floating Bottom-Left Smart Practice Insight Pill */}
      <div className="hidden sm:flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-white border border-[rgba(0,0,0,0.08)] shadow-[0_10px_28px_rgba(20,4,4,0.07)] absolute -bottom-5 -left-4 z-20">
        <div className="w-7 h-7 rounded-xl bg-[#EAFAEE] border border-[#D4F5DD] flex items-center justify-center">
          <TrendingUp className="w-3.5 h-3.5 text-[#009B2B]" />
        </div>
        <div className="leading-tight">
          <div className="text-[11px] font-semibold text-[#140404]">Smart Practice Engine</div>
          <div className="text-[10px] text-[#009B2B] font-medium">Pinpoints weak topics automatically</div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 4. STANDALONE MORA SIGN-IN SCREEN
// ============================================================================

export const MoraSignIn: React.FC<MoraSignInProps> = ({
  onSignIn,
  onSignUp,
  onResetPassword,
  onGoogleAuth,
  onRecoverPassword,
  onClose,
  onContinueGuest,
  initialMode = 'signin',
  initialRemember = true,
  initialError = ''
}) => {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [batch, setBatch] = useState<BatchOption | ''>('');
  const [rememberMe, setRememberMe] = useState<boolean>(initialRemember);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [confirmation, setConfirmation] = useState('');

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(initialError);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(0);
  const unavailable = isSubmitting || cooldown > 0;
  const resetting = mode === 'forgot' || mode === 'recovery';
  const confirming = mode === 'recovery' || (mode === 'signup' && !!onClose);

  useEffect(() => {
    if (cooldown === 0) return;
    const timer = window.setTimeout(() => setCooldown(cooldown - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [cooldown]);

  const switchMode = (nextMode: AuthMode) => {
    if (isSubmitting) return;
    setMode(nextMode);
    setShowPassword(false);
    setPassword('');
    setConfirmation('');
    setErrorMsg(null);
    setStatusMsg(null);
  };

  const runAction = async (action: () => Promise<string | void> | string | void, status: string) => {
    setErrorMsg(null);
    setStatusMsg(null);
    setIsSubmitting(true);
    try {
      const result = await action();
      setStatusMsg(result ?? status);
      setPassword('');
      setConfirmation('');
    } catch (error) {
      setErrorMsg(error instanceof Error ? error.message : 'Please try again.');
      if (error && typeof error === 'object' && 'cooldown' in error && error.cooldown) setCooldown(45);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (unavailable) return;
    const address = email.trim();

    if (mode === 'forgot') {
      void runAction(() => onResetPassword?.(address), onClose ? 'Reset link sent. Check your inbox.' : 'Demo reset request complete. No email was sent.');
      return;
    }

    if (confirming && password !== confirmation) {
      setStatusMsg(null);
      setErrorMsg('Passwords do not match.');
      return;
    }
    if (mode === 'recovery') {
      void runAction(() => onRecoverPassword?.(password), 'Password updated.');
      return;
    }

    if (mode === 'signup') {
      const displayName = name.trim();
      if (displayName.length < 2 || !batch) {
        setStatusMsg(null);
        setErrorMsg(!batch ? 'Choose your intake batch.' : 'Enter your display name.');
        return;
      }
      void runAction(
        () => onSignUp?.({ name: displayName, email: address, password, batch }),
        onClose ? '' : 'Demo account created.'
      );
      return;
    }

    void runAction(() => onSignIn?.({ email: address, password, rememberMe }), onClose ? '' : 'Demo sign-in complete.');
  };

  return (
    <div
      className="min-h-screen bg-[#FFFFFF] text-[#140404] antialiased selection:bg-[#EAFAEE] selection:text-[#009B2B] grid grid-cols-1 lg:grid-cols-12 preview-auth"
    >

      {/* =================================================================
          LEFT COLUMN: RICH INTERACTIVE ENGINEERING SHOWCASE (NO PURPLE)
      ================================================================= */}
      <aside className="hidden lg:flex lg:col-span-6 bg-[#F6F8F7] border-r border-[rgba(0,0,0,0.06)] p-10 xl:p-14 flex-col justify-between relative overflow-hidden">
        {/* Crisp Architectural Engineering Grid */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.45]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(20,4,4,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,4,4,0.04) 1px, transparent 1px)',
            backgroundSize: '32px 32px'
          }}
        />

        {/* Warm Ambient Green & Solar Yellow Glows */}
        <div
          className="absolute -top-24 -left-24 w-96 h-96 rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(42,200,82,0.14) 0%, rgba(42,200,82,0) 70%)'
          }}
        />
        <div
          className="absolute -bottom-28 -right-20 w-[420px] h-[420px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(249,210,92,0.22) 0%, rgba(249,210,92,0) 70%)'
          }}
        />

        {/* Top Brand Wordmark */}
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <MoraWordmark />
          </div>
          <span className="px-3 py-1 rounded-[54px] bg-white/90 border border-[rgba(0,0,0,0.08)] text-[11px] font-medium text-[rgba(0,0,0,0.6)]">
            Faculty of Engineering &middot; UoM
          </span>
        </div>

        {/* Center Editorial Copy + Interactive STEM Card */}
        <div className="relative z-10 my-auto py-8 flex flex-col items-start">
          <h2 className="text-[36px] xl:text-[42px] font-medium tracking-[-1.1px] leading-[1.1] text-[#140404] max-w-md mb-3.5">
            Think deeper.{' '}
            <span className="relative inline-block">
              <span className="relative z-10">Solve faster.</span>
              <span className="absolute left-0 right-0 bottom-1 h-2.5 bg-[#2ac852]/25 rounded-full -z-0" />
            </span>
          </h2>
          <p className="text-[14.5px] font-normal text-[rgba(0,0,0,0.58)] leading-relaxed max-w-md mb-10">
            Interactive past papers and Smart Practice built for Moratuwa undergraduates.
          </p>

          <InteractiveStemShowcase showDemoRank={!onClose} />
        </div>

        {/* Bottom Module Strip */}
        <div className="relative z-10 pt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { code: 'MA1014', color: '#E55F45', icon: Sigma },
              { code: 'CS1033', color: '#0F766E', icon: Code2 },
              { code: 'CE1023', color: '#2563EB', icon: Droplet },
              { code: 'MT1022', color: '#15B441', icon: Compass }
            ].map((m) => {
              const Icon = m.icon;
              return (
                <span
                  key={m.code}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[54px] bg-white/90 border border-[rgba(0,0,0,0.07)] text-[11px] font-medium text-[#140404]"
                >
                  <Icon className="w-3 h-3" style={{ color: m.color }} />
                  <span>{m.code}</span>
                </span>
              );
            })}
          </div>
          <span className="text-xs text-[rgba(0,0,0,0.48)] tabular-nums">
            Sample study activities
          </span>
        </div>
      </aside>

      {/* =================================================================
          RIGHT COLUMN: CRISP PURE WHITE AUTH FORM WORKSPACE
      ================================================================= */}
      <main className="lg:col-span-6 bg-[#FFFFFF] flex flex-col justify-between px-6 py-6 sm:px-12 sm:py-12">
        {/* Mobile Brand Header */}
        <div className="flex lg:hidden items-center justify-between mb-6 sm:mb-8">
          <div className="flex items-center gap-2.5">
            <MoraWordmark />
          </div>
          {!onClose && <span className="px-2.5 py-0.5 rounded-[54px] bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] text-[11px] font-medium text-[rgba(0,0,0,0.55)]">
            UoM Engineering
          </span>}
        </div>

        {/* Centered Auth Form Container */}
        <div className="w-full max-w-[408px] mx-auto my-auto">
          {onClose && (
            <button type="button" onClick={onClose} aria-label="Close sign-in" className="absolute top-3 right-3 rounded-full border border-[#E5E5E5] size-10 z-30 bg-white text-xl">×</button>
          )}
          {resetting ? (
            <button
              type="button"
              onClick={() => switchMode(mode === 'recovery' ? 'forgot' : 'signin')}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[rgba(0,0,0,0.55)] hover:text-[#140404] mb-6 cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{mode === 'recovery' ? 'Request a new link' : 'Back to sign in'}</span>
            </button>
          ) : (
            /* Tactile Top Mode Switcher (Centered) */
            <div className="flex justify-center mb-7">
              <div className="inline-flex bg-[#F5F5F5] p-1 rounded-[54px] border border-[rgba(0,0,0,0.06)]">
                <button
                  type="button"
                  onClick={() => switchMode('signin')}
                  className={`px-5 py-2 rounded-[54px] text-xs font-medium transition-all cursor-pointer ${
                    mode === 'signin'
                      ? 'bg-white text-[#140404] shadow-xs'
                      : 'text-[rgba(0,0,0,0.5)] hover:text-[#140404]'
                  }`}
                >
                  Sign in
                </button>
                <button
                  type="button"
                  onClick={() => switchMode('signup')}
                  className={`px-5 py-2 rounded-[54px] text-xs font-medium transition-all cursor-pointer ${
                    mode === 'signup'
                      ? 'bg-white text-[#140404] shadow-xs'
                      : 'text-[rgba(0,0,0,0.5)] hover:text-[#140404]'
                  }`}
                >
                  Create account
                </button>
              </div>
            </div>
          )}

          <div className="mb-6">
            <h1 className="text-[28px] sm:text-[32px] font-medium tracking-[-0.6px] leading-[1.15] text-[#140404]">
              {mode === 'signin'
                ? 'Welcome back'
                : mode === 'signup'
                ? 'Start your study space'
                : mode === 'recovery' ? 'Choose a new password' : 'Reset your password'}
            </h1>
            <p className="text-sm font-normal text-[rgba(0,0,0,0.55)] mt-2 leading-relaxed">
              {mode === 'signin'
                ? 'Pick up your flagged questions, Smart Practice, and study progress.'
                : mode === 'signup'
                ? 'Choose your intake batch and set up your study profile.'
                : mode === 'recovery' ? 'Enter and confirm a new password.' : 'Enter your email address and we will send you a password reset link.'}
            </p>
          </div>

          {/* Google Quick Auth */}
          {!resetting && onGoogleAuth ? (
            <div className="mb-6">
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => void runAction(() => onGoogleAuth?.(), 'Demo Google sign-in complete.')}
                className="w-full py-3 px-4 rounded-[54px] bg-white border border-[rgba(0,0,0,0.12)] hover:border-[#140404] hover:shadow-xs text-sm font-medium text-[#140404] flex items-center justify-center gap-2.5 transition-all cursor-pointer"
              >
                <GoogleLogoSVG />
                <span>
                  {mode === 'signin' ? 'Continue with Google' : 'Sign up with Google'}
                </span>
              </button>

              <div className="relative my-6 flex items-center justify-center">
                <div className="w-full border-t border-[rgba(0,0,0,0.08)]" />
                <span className="bg-white px-3 text-[11px] font-normal text-[rgba(0,0,0,0.42)] whitespace-nowrap absolute">
                  or continue with email
                </span>
              </div>
            </div>
          ) : null}
          {onContinueGuest && !resetting && (
            <button type="button" className="text-sm underline mb-4" onClick={onContinueGuest}>Continue as guest</button>
          )}

          {/* Inline Error or Success Banner */}
          {errorMsg ? (
            <div role="alert" className="mb-5 rounded-2xl bg-[#FFF1EE] border border-[#E55F45]/30 px-4 py-3 flex items-start gap-2.5 text-xs text-[#C43939]">
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span className="leading-relaxed">{errorMsg}</span>
            </div>
          ) : null}

          {statusMsg ? (
            <div role="status" className="mb-5 rounded-2xl bg-[#EAFAEE] border border-[#D4F5DD] px-4 py-3 flex items-start gap-2.5 text-xs text-[#009B2B]">
              <Check className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span className="leading-relaxed">{statusMsg}</span>
            </div>
          ) : null}

          {/* Form Fields */}
          <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
            {mode === 'signup' ? (
              <div>
                <label htmlFor="preview-name" className="block text-xs font-medium text-[rgba(0,0,0,0.65)] mb-1.5">
                  Display name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[rgba(0,0,0,0.38)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    id="preview-name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. C Jay"
                    autoComplete="name"
                    className="w-full pl-10 pr-4 py-3 rounded-2xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] focus:border-[#15B441] focus:ring-2 focus:ring-[#2ac852]/15 focus:bg-white focus:outline-none text-sm font-normal text-[#140404] placeholder:text-[rgba(0,0,0,0.35)] transition-all"
                  />
                </div>
              </div>
            ) : null}

            {mode !== 'recovery' && <div>
              <label htmlFor="preview-email" className="block text-xs font-medium text-[rgba(0,0,0,0.65)] mb-1.5">
                Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[rgba(0,0,0,0.38)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="email"
                  id="preview-email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@uom.lk"
                  autoComplete="email"
                  className="w-full pl-10 pr-4 py-3 rounded-2xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] focus:border-[#15B441] focus:ring-2 focus:ring-[#2ac852]/15 focus:bg-white focus:outline-none text-sm font-normal text-[#140404] placeholder:text-[rgba(0,0,0,0.35)] transition-all"
                />
              </div>
            </div>}

            {mode !== 'forgot' ? (
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="preview-password" className="block text-xs font-medium text-[rgba(0,0,0,0.65)]">
                  Password
                </label>
                  {mode === 'signin' ? (
                    <button
                      type="button"
                      onClick={() => switchMode('forgot')}
                      className="text-xs font-medium text-[#009B2B] hover:underline cursor-pointer"
                    >
                      Forgot password?
                    </button>
                  ) : null}
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[rgba(0,0,0,0.38)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="preview-password"
                    required
                    minLength={mode === 'signin' ? undefined : 6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={mode === 'signin' ? 'Enter your password' : 'At least 6 characters'}
                    autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                    className="w-full pl-10 pr-11 py-3 rounded-2xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] focus:border-[#15B441] focus:ring-2 focus:ring-[#2ac852]/15 focus:bg-white focus:outline-none text-sm font-normal text-[#140404] placeholder:text-[rgba(0,0,0,0.35)] transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[rgba(0,0,0,0.4)] hover:text-[#140404] transition-colors cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            ) : null}
            {confirming && (
              <div>
                <label htmlFor="mora-password-confirm" className="block text-xs font-medium text-[#666666] mb-1.5">Confirm password</label>
                <input
                  id="mora-password-confirm" type={showPassword ? 'text' : 'password'} autoComplete="new-password"
                  required value={confirmation} onChange={event => setConfirmation(event.target.value)}
                  className="w-full rounded-2xl border border-[#E5E5E5] bg-[#F8F8F8] px-4 py-3 text-sm"
                />
              </div>
            )}

            {/* Batch Cohort Selector on Sign Up */}
            {mode === 'signup' ? (
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="preview-batch" className="block text-xs font-medium text-[rgba(0,0,0,0.65)]">
                    Your intake batch
                  </label>
                  <span className="text-[11px] text-[rgba(0,0,0,0.42)]">
                    Used for Batch League
                  </span>
                </div>
                <div className="relative">
                  <select
                    id="preview-batch"
                    required
                    value={batch}
                    onChange={(event) => setBatch(event.target.value as BatchOption | '')}
                    className="w-full appearance-none rounded-2xl border border-[rgba(0,0,0,0.08)] bg-[#F8F8F8] px-4 py-3 pr-10 text-sm text-[#140404] focus:border-[#15B441] focus:bg-white"
                  >
                    <option value="" disabled>Choose your batch</option>
                    {previewBatches.map((option) => <option key={option}>{option}</option>)}
                  </select>
                  <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-[#666666]" />
                </div>
              </div>
            ) : null}

            {/* Remember Me Checkbox on Sign In */}
            {mode === 'signin' ? (
              <div className="flex items-center justify-between pt-1">
                <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(event) => setRememberMe(event.target.checked)}
                    className="size-4 accent-[#108633]"
                  />
                  <span className="text-xs font-normal text-[rgba(0,0,0,0.6)]">
                    Keep me signed in on this device
                  </span>
                </label>
              </div>
            ) : null}

            {/* Primary Pill CTA */}
            <button
              type="submit"
              disabled={unavailable}
              className="group w-full mt-2 py-3.5 px-6 rounded-[54px] bg-[#140404] hover:bg-[#1f1212] disabled:opacity-60 text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-all cursor-pointer shadow-[0_6px_18px_rgba(20,4,4,0.12)]"
            >
              <span>
                {cooldown ? `Try again in ${cooldown}s` : isSubmitting
                  ? 'Please wait…'
                  : mode === 'signin'
                  ? 'Sign in'
                  : mode === 'signup'
                  ? 'Create account'
                  : mode === 'recovery' ? 'Update password' : 'Send reset link'}
              </span>
              {!isSubmitting ? (
                <ArrowRight className="w-4 h-4 text-[#2ac852] group-hover:translate-x-0.5 transition-transform" />
              ) : null}
            </button>
          </form>

          {/* Bottom Mode Switcher */}
          {!resetting ? (
            <p className="text-center text-xs font-normal text-[rgba(0,0,0,0.55)] mt-7">
              {mode === 'signin' ? (
                <span>
                  New to MORA?{' '}
                  <button
                    type="button"
                    onClick={() => switchMode('signup')}
                    className="font-medium text-[#140404] underline underline-offset-4 hover:text-[#009B2B] transition-colors cursor-pointer"
                  >
                    Create an account
                  </button>
                </span>
              ) : (
                <span>
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => switchMode('signin')}
                    className="font-medium text-[#140404] underline underline-offset-4 hover:text-[#009B2B] transition-colors cursor-pointer"
                  >
                    Sign in
                  </button>
                </span>
              )}
            </p>
          ) : null}
        </div>

        {/* Subtle Legal Footer */}
        {!onClose && <div className="mt-8 text-center text-[11px] text-[rgba(0,0,0,0.4)]">
          Use a demo address such as student@example.test.
        </div>}
      </main>
    </div>
  );
};
