import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  Compass,
  Flame,
  RotateCcw,
  Sparkles,
  TrendingUp
} from 'lucide-react';

// ============================================================================
// 1. SHARED KEYFRAMES & BESPOKE SVGS (VERBATIM FROM WORKFLOW CELEBRATIONS TSX)
// ============================================================================

const CELEBRATION_STYLES = `
  .no-scrollbar::-webkit-scrollbar { display: none; }
  .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
  @keyframes qfBreathe { 0%, 100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-6px) scale(1.03); } }
  @keyframes qfCap { 0%, 100% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(-3px) rotate(-2deg); } }
  @keyframes qfShadow { 0%, 100% { transform: scaleX(1); opacity: 0.2; } 50% { transform: scaleX(0.85); opacity: 0.11; } }
  @keyframes qfBlink { 0%, 92%, 100% { transform: scaleY(1); } 96% { transform: scaleY(0.1); } }
  @keyframes qfSpark { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.5; transform: scale(0.9); } }
  @keyframes qfBeamDrop {
    0% { transform: translateY(-220px) scaleY(0.4); opacity: 0; }
    35% { opacity: 1; }
    100% { transform: translateY(0) scaleY(1); opacity: 1; }
  }
  @keyframes qfDiveIn {
    0% { transform: translateY(-190px) scale(0.72); opacity: 0; }
    60% { transform: translateY(14px) scale(1.06); opacity: 1; }
    80% { transform: translateY(-6px) scale(0.97); }
    100% { transform: translateY(0) scale(1); opacity: 1; }
  }
  @keyframes qfPedestalRise {
    0% { transform: scale(0.45) translateY(24px); opacity: 0; }
    65% { transform: scale(1.06) translateY(-2px); opacity: 1; }
    100% { transform: scale(1) translateY(0); opacity: 1; }
  }
  @keyframes qfCelebrateBounce {
    0%, 100% { transform: translateY(0) scale(1); }
    40% { transform: translateY(-12px) scale(1.06); }
    70% { transform: translateY(-3px) scale(0.98); }
  }
  @keyframes qfBadgePop {
    0% { transform: scale(0.35) rotate(-14deg); opacity: 0; }
    65% { transform: scale(1.08) rotate(3deg); opacity: 1; }
    85% { transform: scale(0.97) rotate(-1deg); }
    100% { transform: scale(1) rotate(0deg); opacity: 1; }
  }
  @keyframes qfSpinSlow { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
  @keyframes qfXpFloat {
    0% { transform: translateY(10px) scale(0.85); opacity: 0; }
    25% { transform: translateY(0) scale(1.05); opacity: 1; }
    80% { transform: translateY(-8px) scale(1); opacity: 1; }
    100% { transform: translateY(-18px) scale(0.95); opacity: 0; }
  }
  @keyframes qfConfetti {
    0% { transform: translate(0, 0) scale(0) rotate(0deg); opacity: 1; }
    60% { opacity: 1; }
    100% { transform: translate(var(--tx), var(--ty)) scale(1) rotate(var(--rot)); opacity: 0; }
  }
  @keyframes qfFadeUp {
    0% { opacity: 0; transform: translateY(14px); }
    100% { opacity: 1; transform: translateY(0); }
  }
  @keyframes qfLoadBar {
    0% { width: 8%; }
    100% { width: 100%; }
  }
  .qf-breathe { animation: qfBreathe 3.2s ease-in-out infinite; transform-origin: center bottom; }
  .qf-celebrate-bounce { animation: qfCelebrateBounce 2.6s ease-in-out infinite; transform-origin: center bottom; }
  .qf-cap { animation: qfCap 3.2s ease-in-out infinite; transform-origin: center; }
  .qf-shadow { animation: qfShadow 3.2s ease-in-out infinite; transform-origin: center; }
  .qf-blink { animation: qfBlink 4.4s infinite; transform-origin: center; }
  .qf-spark { animation: qfSpark 2.8s ease-in-out infinite; transform-origin: center; }
  .qf-beam-drop { animation: qfBeamDrop 1.25s cubic-bezier(0.22, 1, 0.36, 1) both; transform-origin: top center; }
  .qf-dive-in { animation: qfDiveIn 1.45s cubic-bezier(0.22, 1, 0.36, 1) both; }
  .qf-pedestal-rise { animation: qfPedestalRise 1.25s cubic-bezier(0.22, 1, 0.36, 1) both; }
  .qf-badge-pop { animation: qfBadgePop 0.75s cubic-bezier(0.22, 1, 0.36, 1) both; }
  .qf-spin-slow { animation: qfSpinSlow 16s linear infinite; }
  .qf-xp-float { animation: qfXpFloat 1.05s ease-out both; }
  .qf-confetti { animation: qfConfetti 1.65s cubic-bezier(0.16, 1, 0.3, 1) both; }
  .qf-fade-up { animation: qfFadeUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) both; }
  .qf-load-bar { animation: qfLoadBar 2.95s cubic-bezier(0.4, 0, 0.2, 1) both; }
`;

const JanudaMascotSVG: React.FC<{
  size?: 'sm' | 'md' | 'lg' | 'xl';
  mood?: 'neutral' | 'happy' | 'excited';
  showSparks?: boolean;
}> = ({ size = 'md', mood = 'neutral', showSparks = true }) => {
  const dims =
    size === 'sm'
      ? 'w-12 h-12'
      : size === 'lg'
      ? 'w-24 h-24'
      : size === 'xl'
      ? 'w-28 h-28'
      : 'w-16 h-16';

  return (
    <div className={`relative ${dims} select-none flex items-center justify-center flex-shrink-0`}>
      <svg viewBox="0 0 220 220" className="w-full h-full overflow-visible drop-shadow-sm">
        <ellipse
          cx="115"
          cy="202"
          rx="58"
          ry="10"
          fill="#381D66"
          fillOpacity="0.16"
          className="qf-shadow"
        />
        <g className={mood === 'excited' ? 'qf-celebrate-bounce' : 'qf-breathe'}>
          {showSparks ? (
            <g className="qf-spark">
              <rect x="28" y="52" width="24" height="10" rx="5" transform="rotate(38 28 52)" fill="#F9D25C" />
              <rect x="16" y="76" width="26" height="10" rx="5" transform="rotate(18 16 76)" fill="#F9D25C" />
              <rect x="14" y="102" width="24" height="10" rx="5" transform="rotate(-5 14 102)" fill="#F9D25C" />
            </g>
          ) : null}

          <rect x="64" y="166" width="32" height="28" rx="12" fill="#381D66" />
          <rect x="60" y="166" width="26" height="26" rx="11" fill="#9D62FF" />
          <rect x="116" y="166" width="32" height="28" rx="12" fill="#291502" />
          <rect x="112" y="166" width="26" height="26" rx="11" fill="#7C3AED" />

          <path
            d="M56 76C56 64 66 56 78 56H154C166 56 176 66 176 78V154C176 166 166 176 154 176H78C66 176 56 166 56 154V76Z"
            fill="#381D66"
          />
          <rect x="42" y="64" width="114" height="110" rx="24" fill="#9D62FF" />
          <path d="M62 64H138L158 54H82L62 64Z" fill="#B689FF" opacity="0.7" />
          <rect x="54" y="80" width="90" height="72" rx="16" fill="#140404" />

          {mood === 'happy' || mood === 'excited' ? (
            <>
              <path
                d="M72 118C76 108 86 108 90 118"
                stroke="#FFFFFF"
                strokeWidth="7"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M108 118C112 108 122 108 126 118"
                stroke="#FFFFFF"
                strokeWidth="7"
                strokeLinecap="round"
                fill="none"
              />
            </>
          ) : (
            <>
              <rect x="76" y="100" width="12" height="30" rx="6" fill="#FFFFFF" className="qf-blink" />
              <rect x="110" y="100" width="12" height="30" rx="6" fill="#FFFFFF" className="qf-blink" />
            </>
          )}

          <g className="qf-cap">
            <path d="M88 48C88 53 128 53 128 48L124 38H92L88 48Z" fill="#140404" />
            <path d="M108 16L164 34L108 52L52 34L108 16Z" fill="#9D62FF" stroke="#381D66" strokeWidth="2" />
            <path d="M108 20L154 34L108 48L62 34L108 20Z" fill="#B689FF" />
            <circle cx="108" cy="34" r="3.5" fill="#F9D25C" />
            <path d="M108 34Q142 40 156 58" stroke="#F9D25C" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M156 56L153 66H160L156 56Z" fill="#D7A613" />
          </g>
        </g>
      </svg>
    </div>
  );
};

const LatticeMasterBadgeSVG: React.FC = () => (
  <svg viewBox="0 0 180 180" className="w-40 h-40 overflow-visible" fill="none">
    <defs>
      <linearGradient id="qfBadgePrism" x1="20" y1="15" x2="160" y2="165" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#7491FF" />
        <stop offset="38%" stopColor="#C97BFF" />
        <stop offset="72%" stopColor="#FF90E0" />
        <stop offset="100%" stopColor="#F9D25C" />
      </linearGradient>
      <linearGradient id="qfBadgeInner" x1="35" y1="30" x2="145" y2="150" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#EAFAEE" />
        <stop offset="100%" stopColor="#FFFFFF" />
      </linearGradient>
    </defs>

    <g className="qf-spin-slow" style={{ transformOrigin: '90px 90px' }}>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <line
          key={deg}
          x1="90"
          y1="8"
          x2="90"
          y2="24"
          stroke="url(#qfBadgePrism)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeOpacity="0.45"
          transform={`rotate(${deg} 90 90)`}
        />
      ))}
    </g>

    <path
      d="M90 22L148 56V124L90 158L32 124V56L90 22Z"
      fill="#FFFFFF"
      stroke="url(#qfBadgePrism)"
      strokeWidth="6"
      strokeLinejoin="round"
      className="drop-shadow-[0_14px_30px_rgba(116,145,255,0.28)]"
    />

    <path
      d="M90 34L137 61V119L90 146L43 119V61L90 34Z"
      fill="url(#qfBadgeInner)"
      stroke="#2ac852"
      strokeOpacity="0.35"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />

    <path
      d="M90 56L118 72V104L90 120L62 104V72L90 56Z"
      fill="#EAFAEE"
      stroke="#009B6B"
      strokeWidth="2.6"
      strokeLinejoin="round"
    />
    <path
      d="M62 72L90 88L118 72M90 88V120"
      stroke="#009B6B"
      strokeWidth="2"
      strokeDasharray="4 3"
    />
    {[
      [90, 56],
      [118, 72],
      [118, 104],
      [90, 120],
      [62, 104],
      [62, 72]
    ].map(([cx, cy], idx) => (
      <circle key={idx} cx={cx} cy={cy} r="5.5" fill="#2ac852" stroke="#140404" strokeWidth="1.5" />
    ))}
    <circle cx="90" cy="88" r="8.5" fill="#F9D25C" stroke="#140404" strokeWidth="1.8" />

    <path
      d="M156 34L158 40L164 42L158 44L156 50L154 44L148 42L154 40L156 34Z"
      fill="#F9D25C"
      className="qf-spark"
    />
    <path
      d="M24 128L25.5 132.5L30 134L25.5 135.5L24 140L22.5 135.5L18 134L22.5 132.5L24 128Z"
      fill="#7491FF"
      className="qf-spark"
    />
    <circle cx="152" cy="138" r="4" fill="#FF90E0" />
    <circle cx="28" cy="46" r="3.5" fill="#2ac852" />
  </svg>
);

const ConfettiBurst: React.FC = () => {
  const pieces = [
    { x: '-110px', y: '-80px', r: '45deg', c: '#2ac852', d: '0ms' },
    { x: '-75px', y: '-115px', r: '-30deg', c: '#7491FF', d: '40ms' },
    { x: '-28px', y: '-128px', r: '70deg', c: '#F9D25C', d: '70ms' },
    { x: '34px', y: '-122px', r: '-50deg', c: '#FF90E0', d: '30ms' },
    { x: '84px', y: '-105px', r: '25deg', c: '#9D62FF', d: '60ms' },
    { x: '116px', y: '-72px', r: '-65deg', c: '#2ac852', d: '20ms' },
    { x: '-122px', y: '-22px', r: '15deg', c: '#F9D25C', d: '80ms' },
    { x: '124px', y: '-18px', r: '-20deg', c: '#7491FF', d: '50ms' },
    { x: '-92px', y: '34px', r: '55deg', c: '#FF90E0', d: '90ms' },
    { x: '96px', y: '32px', r: '-45deg', c: '#2ac852', d: '70ms' }
  ];

  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-visible">
      {pieces.map((p, i) => (
        <span
          key={i}
          className="qf-confetti absolute w-2.5 h-2.5 rounded-[3px]"
          style={
            {
              backgroundColor: p.c,
              animationDelay: p.d,
              '--tx': p.x,
              '--ty': p.y,
              '--rot': p.r
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};

function useAnimatedNumber(target: number, durationMs: number, active: boolean, startFrom = 0) {
  const [val, setVal] = useState<number>(() => {
    const reduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof requestAnimationFrame !== 'function') return active ? target : startFrom;
    return startFrom;
  });

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!active) {
      setVal(startFrom);
      return undefined;
    }
    if (reduced || typeof requestAnimationFrame !== 'function') {
      setVal(target);
      return undefined;
    }
    let rafId = 0;
    const startTime = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(startFrom + (target - startFrom) * eased));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, durationMs, active, startFrom]);

  return val;
}

// ============================================================================
// 2. STAGE 2: LIGHT-BEAM LOADING SCREEN
// ============================================================================

export interface QuizLoadingProps {
  moduleBadge: string;
  title?: string;
  subtitle?: string;
  onSkip?: () => void;
}

export const QuizLoadingStage: React.FC<QuizLoadingProps> = ({
  moduleBadge,
  title = 'Preparing your questions…',
  subtitle = 'Shuffling unit drills & Smart Practice priorities',
  onSkip
}) => {
  useEffect(() => {
    if (!onSkip) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSkip();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onSkip]);

  return (
    <div
      className="min-h-[100dvh] w-full bg-[#FFFFFF] text-[#140404] antialiased flex flex-col overflow-hidden"
      onClick={onSkip}
    >
      <style dangerouslySetInnerHTML={{ __html: CELEBRATION_STYLES }} />
      <main className="flex-1 relative flex flex-col items-center justify-center overflow-hidden bg-white p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        <div
          aria-hidden="true"
          className="qf-beam-drop absolute top-0 left-1/2 -translate-x-1/2 w-24 h-[52vh] pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(157,98,255,0) 0%, rgba(157,98,255,0.12) 45%, rgba(42,200,82,0.24) 100%)',
            borderRadius: '0 0 999px 999px'
          }}
        />

        <div className="relative z-10 flex flex-col items-center text-center max-w-sm">
          <div className="qf-dive-in mb-6">
            <JanudaMascotSVG size="xl" mood="happy" showSparks={true} />
          </div>

          <div className="qf-fade-up space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[54px] bg-[#EAFAEE] text-[#009B2B] text-[11px] font-semibold uppercase tracking-[0.06em]">
              {moduleBadge}
            </span>
            <h2 className="text-xl font-medium tracking-[-0.4px] text-[#140404]">
              {title}
            </h2>
            <p className="text-xs text-[rgba(0,0,0,0.48)]">
              {subtitle}
            </p>
          </div>

          <div className="mt-6 w-52 h-1.5 bg-[#F2F2F2] rounded-full overflow-hidden">
            <div
              className="qf-load-bar h-full rounded-full"
              style={{
                background: 'linear-gradient(90deg, #9D62FF 0%, #2ac852 100%)'
              }}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

// ============================================================================
// 3. STAGES 4 → 5 → 6: POST-QUIZ CELEBRATION FLOW
// ============================================================================

export interface UnlockedBadgeItem {
  id: string;
  title: string;
  desc: string;
  group?: string;
}

export interface PostQuizCelebrationProps {
  initialStep?: 'complete' | 'progress' | 'badge';
  studentName?: string;
  moduleCode?: string;
  moduleLabel: string;
  topicLabel: string;
  kickerLabel?: string;
  score: number;
  total: number;
  percent: number | null;
  manualCompleted?: number;
  manualTotal?: number;
  xpEarned: number;
  unitPctBefore: number;
  unitPctAfter: number;
  solvedBefore: number;
  solvedAfter: number;
  solvedTotal: number;
  newSolvedCount: number;
  dailyBefore: number;
  dailyAfter: number;
  dailyTarget: number;
  streakDays: number;
  smartHeadline: string;
  smartDetail: string;
  unlockedBadges: UnlockedBadgeItem[];
  totalBadgesUnlocked: number;
  totalBadgesCount: number;
  onFinishToReview: () => void;
  onBackToModule?: () => void;
  onReplayQuiz?: () => void;
}

export const PostQuizCelebrationFlow: React.FC<PostQuizCelebrationProps> = (props) => {
  const [step, setStep] = useState<'complete' | 'progress' | 'badge'>(props.initialStep || 'complete');
  const [badgeIdx, setBadgeIdx] = useState<number>(0);
  const [progressFilled, setProgressFilled] = useState<boolean>(false);

  useEffect(() => {
    if (step !== 'progress') {
      setProgressFilled(false);
      return undefined;
    }
    const id = setTimeout(() => setProgressFilled(true), 450);
    return () => clearTimeout(id);
  }, [step]);

  const displayXp = useAnimatedNumber(props.xpEarned, 1650, step === 'complete', 0);
  const scoreTarget = props.percent === null && props.manualTotal ? (props.manualCompleted ?? 0) : props.score;
  const scoreDenom = props.percent === null && props.manualTotal ? props.manualTotal : props.total;
  const displayScore = useAnimatedNumber(scoreTarget, 1300, step === 'complete', 0);

  const displayUnitPct = useAnimatedNumber(
    props.unitPctAfter,
    1750,
    step === 'progress' && progressFilled,
    props.unitPctBefore
  );
  const displaySolvedCount = useAnimatedNumber(
    props.solvedAfter,
    1750,
    step === 'progress' && progressFilled,
    props.solvedBefore
  );
  const displayDailyGoal = useAnimatedNumber(
    props.dailyAfter,
    1750,
    step === 'progress' && progressFilled,
    props.dailyBefore
  );

  const name = props.studentName?.trim();
  const isStrong = props.percent === null || props.percent >= 50;
  const headline = isStrong
    ? (name ? `Well done, ${name}!` : 'Well done!')
    : (name ? `Good practice, ${name}!` : 'Good practice!');

  const unitDelta = Math.max(0, props.unitPctAfter - props.unitPctBefore);
  const dailyRatioBefore = Math.min(1, Math.max(0, props.dailyBefore / Math.max(1, props.dailyTarget)));
  const dailyRatioAfter = Math.min(1, Math.max(0, props.dailyAfter / Math.max(1, props.dailyTarget)));
  const ringCirc = 2 * Math.PI * 22;

  const currentBadge = props.unlockedBadges[badgeIdx] || props.unlockedBadges[0];
  const hasMoreBadges = badgeIdx < props.unlockedBadges.length - 1;
  const milestoneSlots = 6;
  const filledSlots = Math.min(
    milestoneSlots,
    Math.max(1, Math.round((props.totalBadgesUnlocked / Math.max(1, props.totalBadgesCount)) * milestoneSlots))
  );

  return (
    <div className="min-h-[100dvh] w-full bg-[#FFFFFF] text-[#140404] antialiased flex flex-col overflow-y-auto overflow-x-hidden">
      <style dangerouslySetInnerHTML={{ __html: CELEBRATION_STYLES }} />

      {step === 'complete' ? (
        <main className="flex-1 flex flex-col items-center justify-center p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-center bg-white">
          <div className="w-full max-w-[420px] flex flex-col items-center">
            <div className="relative w-56 h-44 flex flex-col items-center justify-end mb-5">
              <ConfettiBurst />

              <div
                aria-hidden="true"
                className="absolute bottom-6 w-36 h-28 rounded-full blur-xl opacity-45"
                style={{
                  background:
                    'radial-gradient(circle, rgba(42,200,82,0.45) 0%, rgba(116,145,255,0.25) 60%, transparent 100%)'
                }}
              />

              <div className="relative z-20 -mb-4 qf-dive-in">
                <JanudaMascotSVG size="lg" mood={isStrong ? 'excited' : 'happy'} showSparks={true} />
              </div>

              <div
                className="qf-pedestal-rise relative z-10 w-36 h-12 rounded-full flex items-center justify-center"
                style={{
                  background: 'linear-gradient(180deg, #60A5FA 0%, #2563EB 100%)',
                  boxShadow: '0 8px 0 #1D4ED8, 0 18px 34px rgba(37,99,235,0.28)'
                }}
              >
                <div className="w-24 h-7 rounded-full bg-white/95 flex items-center justify-center shadow-inner">
                  <Check className="w-4 h-4 text-[#2563EB] stroke-[3]" />
                </div>
              </div>
            </div>

            <div className="qf-fade-up space-y-1.5 mb-7">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[54px] bg-[#EAFAEE] text-[#009B2B] text-[11px] font-semibold uppercase tracking-[0.06em]">
                {props.kickerLabel || 'Unit Complete'}
              </span>
              <h1 className="text-[28px] sm:text-[30px] font-medium tracking-[-0.7px] text-[#140404]">
                {headline}
              </h1>
              <p className="text-xs sm:text-sm text-[rgba(0,0,0,0.52)]">
                {props.topicLabel} &middot; {props.moduleCode ? `${props.moduleCode} · ` : ''}{props.moduleLabel}
              </p>
            </div>

            <div className="w-full grid grid-cols-2 gap-3.5 mb-8">
              <div className="qf-fade-up rounded-[22px] bg-white border border-[rgba(0,0,0,0.08)] shadow-[0_10px_28px_rgba(20,4,4,0.04)] p-5 flex flex-col items-center">
                <div className="flex items-center gap-1.5 text-[28px] sm:text-[30px] font-semibold tracking-[-0.6px] text-[#140404] tabular-nums">
                  <span>+{displayXp}</span>
                  <Sparkles className="w-5 h-5 text-[#2ac852]" />
                </div>
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.07em] text-[rgba(0,0,0,0.45)] mt-1">
                  Total XP
                </span>
              </div>

              <div
                style={{ animationDelay: '220ms' }}
                className="qf-fade-up rounded-[22px] bg-white border border-[rgba(0,0,0,0.08)] shadow-[0_10px_28px_rgba(20,4,4,0.04)] p-5 flex flex-col items-center"
              >
                <div className="flex items-baseline gap-0.5 text-[28px] sm:text-[30px] font-semibold tracking-[-0.6px] text-[#140404] tabular-nums">
                  <span>{displayScore}</span>
                  <span className="text-lg font-medium text-[rgba(0,0,0,0.38)]">/{scoreDenom}</span>
                </div>
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.07em] text-[rgba(0,0,0,0.45)] mt-1">
                  {props.percent === null ? 'Completed' : `Accuracy · ${props.percent}%`}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setStep('progress')}
              className="w-full py-3.5 rounded-[54px] bg-[#140404] hover:opacity-90 text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-opacity cursor-pointer shadow-[0_8px_22px_rgba(20,4,4,0.14)]"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4 text-[#2ac852]" />
            </button>

            <button
              type="button"
              onClick={props.onFinishToReview}
              className="mt-3 text-xs font-medium text-[rgba(0,0,0,0.48)] hover:text-[#140404] py-2 px-4 cursor-pointer transition-colors"
            >
              Skip to full review &amp; breakdown
            </button>
          </div>
        </main>
      ) : null}

      {step === 'progress' ? (
        <main className="flex-1 flex flex-col items-center justify-center p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] bg-white">
          <div className="w-full max-w-[480px] space-y-6">
            <div className="text-center qf-fade-up space-y-1.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[54px] bg-[#F5F0FF] text-[#7C3AED] text-[11px] font-semibold uppercase tracking-[0.06em]">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>Progress Updated</span>
              </span>
              <h1 className="text-[26px] sm:text-[28px] font-medium tracking-[-0.6px] text-[#140404]">
                Your mastery is climbing
              </h1>
              <p className="text-xs sm:text-sm text-[rgba(0,0,0,0.52)]">
                Every completed sprint raises your module mastery and cools weak areas.
              </p>
            </div>

            <div className="qf-fade-up rounded-[24px] bg-white border border-[rgba(0,0,0,0.08)] shadow-[0_12px_32px_rgba(20,4,4,0.04)] p-5 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#EAFAEE] text-[#009B6B] flex items-center justify-center flex-shrink-0">
                    <Compass className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#140404] truncate">{props.moduleLabel}</div>
                    <div className="text-[11px] text-[rgba(0,0,0,0.48)] truncate">
                      {props.moduleCode ? `${props.moduleCode} · ` : ''}{props.topicLabel}
                    </div>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-[54px] bg-[#EAFAEE] text-[#009B2B] text-xs font-semibold tabular-nums flex-shrink-0">
                  {unitDelta > 0 ? `+${unitDelta}% unit` : `+${props.newSolvedCount} Qs`}
                </span>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs tabular-nums">
                  <span className="text-[rgba(0,0,0,0.52)]">Module Mastery</span>
                  <span className="font-semibold text-[#140404]">{displayUnitPct}%</span>
                </div>
                <div className="h-3 w-full bg-[#F2F2F2] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-[1800ms] ease-out"
                    style={{
                      width: `${progressFilled ? props.unitPctAfter : props.unitPctBefore}%`,
                      background: 'linear-gradient(90deg, #2ac852 0%, #009B6B 100%)'
                    }}
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] text-[rgba(0,0,0,0.46)] tabular-nums">
                  <span>{displaySolvedCount} / {props.solvedTotal} Q&apos;s solved</span>
                  <span className="text-[#009B2B] font-medium">+{props.newSolvedCount} this session</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div
                style={{ animationDelay: '220ms' }}
                className="qf-fade-up rounded-[22px] bg-[#FAFAFA] border border-[rgba(0,0,0,0.08)] p-4 flex items-center gap-3.5"
              >
                <div className="relative w-14 h-14 flex items-center justify-center flex-shrink-0">
                  <svg viewBox="0 0 56 56" className="w-14 h-14 -rotate-90">
                    <circle cx="28" cy="28" r="22" fill="none" stroke="#E8E8E8" strokeWidth="5" />
                    <circle
                      cx="28"
                      cy="28"
                      r="22"
                      fill="none"
                      stroke="#2ac852"
                      strokeWidth="5"
                      strokeLinecap="round"
                      strokeDasharray={ringCirc}
                      strokeDashoffset={
                        progressFilled
                          ? ringCirc * (1 - dailyRatioAfter)
                          : ringCirc * (1 - dailyRatioBefore)
                      }
                      style={{ transition: 'stroke-dashoffset 1.8s ease-out' }}
                    />
                  </svg>
                  <span className="absolute text-[11px] font-semibold text-[#140404] tabular-nums">
                    {displayDailyGoal}/{props.dailyTarget}
                  </span>
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[#140404]">
                    {props.dailyAfter >= props.dailyTarget ? 'Daily goal hit!' : 'Daily progress'}
                  </div>
                  <div className="text-[11px] text-[#009B2B] font-medium inline-flex items-center gap-1 mt-0.5">
                    <Flame className="w-3 h-3 fill-[#F9D25C] text-[#D7A613]" />
                    <span>{Math.max(1, props.streakDays)}-day streak active</span>
                  </div>
                </div>
              </div>

              <div
                className="qf-fade-up rounded-[22px] border border-[rgba(116,145,255,0.25)] p-4 flex flex-col justify-center"
                style={{
                  animationDelay: '360ms',
                  background:
                    'linear-gradient(145deg, #FFFFFF 0%, rgba(116,145,255,0.08) 60%, rgba(249,210,92,0.14) 100%)'
                }}
              >
                <div className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.06em] text-[#5B7BFF]">
                  <Sparkles className="w-3 h-3" />
                  <span>Smart Practice</span>
                </div>
                <div className="text-xs font-semibold text-[#140404] mt-1">
                  {props.smartHeadline}
                </div>
                <div className="text-[11px] text-[rgba(0,0,0,0.52)] mt-0.5">
                  {props.smartDetail}
                </div>
              </div>
            </div>

            {props.unlockedBadges.length > 0 ? (
              <button
                type="button"
                onClick={() => setStep('badge')}
                className="w-full py-3.5 rounded-[54px] bg-[#140404] hover:opacity-90 text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-opacity cursor-pointer shadow-[0_8px_22px_rgba(20,4,4,0.14)]"
              >
                <span>Claim unlocked badge</span>
                <ArrowRight className="w-4 h-4 text-[#F9D25C]" />
              </button>
            ) : (
              <button
                type="button"
                onClick={props.onFinishToReview}
                className="w-full py-3.5 rounded-[54px] bg-[#140404] hover:opacity-90 text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-opacity cursor-pointer shadow-[0_8px_22px_rgba(20,4,4,0.14)]"
              >
                <span>View full review &amp; breakdown</span>
                <ArrowRight className="w-4 h-4 text-[#2ac852]" />
              </button>
            )}
          </div>
        </main>
      ) : null}

      {step === 'badge' && currentBadge ? (
        <main
          className="flex-1 flex flex-col items-center justify-center p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-center"
          style={{
            background:
              'radial-gradient(circle at 50% 35%, rgba(116,145,255,0.1) 0%, rgba(255,144,224,0.08) 32%, rgba(249,210,92,0.09) 52%, #FFFFFF 75%)'
          }}
        >
          <div className="w-full max-w-[430px] flex flex-col items-center">
            <div className="relative flex items-center justify-center mb-5">
              <ConfettiBurst />
              <div key={currentBadge.id} className="qf-badge-pop">
                <LatticeMasterBadgeSVG />
              </div>
            </div>

            <div className="qf-fade-up space-y-2 mb-6">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-[54px] bg-white border border-[rgba(116,145,255,0.3)] text-[11px] font-semibold uppercase tracking-[0.07em] text-[#5B7BFF] shadow-2xs">
                <Award className="w-3.5 h-3.5" />
                <span>New Achievement Unlocked</span>
              </span>

              <h1 className="text-[28px] sm:text-[30px] font-medium tracking-[-0.7px] text-[#140404]">
                {currentBadge.title}
              </h1>

              <p className="text-xs sm:text-sm text-[rgba(0,0,0,0.58)] leading-relaxed max-w-xs mx-auto">
                {currentBadge.desc}
              </p>
            </div>

            <div
              style={{ animationDelay: '120ms' }}
              className="qf-fade-up w-full rounded-[22px] bg-white/95 border border-[rgba(0,0,0,0.08)] p-4 mb-7 flex items-center justify-between gap-3"
            >
              <div className="text-left">
                <div className="text-xs font-semibold text-[#140404]">Mora Achievements</div>
                <div className="text-[11px] text-[rgba(0,0,0,0.5)]">
                  {props.totalBadgesUnlocked} of {props.totalBadgesCount} unlocked
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                {Array.from({ length: milestoneSlots }, (_, i) => {
                  const earned = i < filledSlots;
                  const isNewest = i === filledSlots - 1;
                  return (
                    <span
                      key={i}
                      className={`w-6 h-6 rounded-lg flex items-center justify-center ${
                        isNewest
                          ? 'bg-[#EAFAEE] border border-[#2ac852] text-[#009B2B] scale-110'
                          : earned
                          ? 'bg-[#F5F5F5] text-[#140404]'
                          : 'bg-[#F8F8F8] text-[rgba(0,0,0,0.2)]'
                      }`}
                    >
                      {earned ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Award className="w-3.5 h-3.5" />}
                    </span>
                  );
                })}
              </div>
            </div>

            {hasMoreBadges ? (
              <button
                type="button"
                onClick={() => setBadgeIdx((i) => i + 1)}
                className="w-full py-3.5 rounded-[54px] bg-[#140404] hover:opacity-90 text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-opacity cursor-pointer shadow-[0_8px_22px_rgba(20,4,4,0.14)]"
              >
                <span>Next unlocked badge</span>
                <ArrowRight className="w-4 h-4 text-[#F9D25C]" />
              </button>
            ) : (
              <div className="w-full flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={props.onFinishToReview}
                  className="flex-1 py-3.5 rounded-[54px] bg-[#2ac852] hover:bg-[#15B441] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-[0_8px_20px_rgba(42,200,82,0.26)]"
                >
                  <span>View breakdown</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                {props.onReplayQuiz ? (
                  <button
                    type="button"
                    onClick={props.onReplayQuiz}
                    className="px-5 py-3.5 rounded-[54px] bg-white border border-[rgba(0,0,0,0.12)] hover:border-[#140404] text-sm font-medium text-[#140404] inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Replay</span>
                  </button>
                ) : null}
              </div>
            )}
          </div>
        </main>
      ) : null}
    </div>
  );
};

// ============================================================================
// 4. STANDALONE BADGE REVEAL MODAL
// ============================================================================

export interface BadgeRevealProps {
  badge: UnlockedBadgeItem;
  totalBadgesUnlocked: number;
  totalBadgesCount: number;
  onClose: () => void;
}

export const BadgeRevealModal: React.FC<BadgeRevealProps> = ({
  badge,
  totalBadgesUnlocked,
  totalBadgesCount,
  onClose
}) => (
  <PostQuizCelebrationFlow
    initialStep="badge"
    moduleLabel=""
    topicLabel=""
    score={0}
    total={0}
    percent={100}
    xpEarned={0}
    unitPctBefore={0}
    unitPctAfter={0}
    solvedBefore={0}
    solvedAfter={0}
    solvedTotal={0}
    newSolvedCount={0}
    dailyBefore={0}
    dailyAfter={0}
    dailyTarget={25}
    streakDays={1}
    smartHeadline=""
    smartDetail=""
    unlockedBadges={[badge]}
    totalBadgesUnlocked={totalBadgesUnlocked}
    totalBadgesCount={totalBadgesCount}
    onFinishToReview={onClose}
  />
);
