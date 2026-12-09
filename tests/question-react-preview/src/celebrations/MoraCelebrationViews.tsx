import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
  Zap
} from 'lucide-react';

// ============================================================================
// 1. WEB AUDIO SYNTHESIZER (LIGHTWEIGHT, SAFE IN HEADLESS / JSDOM)
// ============================================================================

class CelebrationAudio {
  private ctx: AudioContext | null = null;
  public muted = false;

  private ensure(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    try {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      if (!this.ctx) this.ctx = new AC();
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return this.ctx;
    } catch {
      return null;
    }
  }

  playWhooshBuildup() {
    const ctx = this.ensure();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(520, now + 1.35);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.06, now + 1.15);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.46);
    } catch {}
  }

  playVictoryFanfare() {
    const ctx = this.ensure();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.065);
        gain.gain.setValueAtTime(0.001, now + i * 0.065);
        gain.gain.linearRampToValueAtTime(0.08, now + i * 0.065 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.065 + 0.42);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.065);
        osc.stop(now + i * 0.065 + 0.45);
      });
    } catch {}
  }

  playStreakCharge() {
    const ctx = this.ensure();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(110, now);
      osc.frequency.exponentialRampToValueAtTime(420, now + 0.85);
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(600, now);
      filter.frequency.exponentialRampToValueAtTime(2200, now + 0.85);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.045, now + 0.72);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.92);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.94);
    } catch {}
  }

  playStreakBoom() {
    const ctx = this.ensure();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const sub = ctx.createOscillator();
      const subG = ctx.createGain();
      sub.type = 'sine';
      sub.frequency.setValueAtTime(160, now);
      sub.frequency.exponentialRampToValueAtTime(48, now + 0.32);
      subG.gain.setValueAtTime(0.14, now);
      subG.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
      sub.connect(subG);
      subG.connect(ctx.destination);
      sub.start(now);
      sub.stop(now + 0.36);

      [587.33, 880, 1174.66].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + 0.03 + i * 0.055);
        gain.gain.setValueAtTime(0.001, now + 0.03 + i * 0.055);
        gain.gain.linearRampToValueAtTime(0.075, now + 0.05 + i * 0.055);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.48 + i * 0.055);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + 0.03 + i * 0.055);
        osc.stop(now + 0.52 + i * 0.055);
      });
    } catch {}
  }

  playBadgeChime() {
    const ctx = this.ensure();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      [659.25, 783.99, 987.77, 1318.5].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.07);
        gain.gain.setValueAtTime(0.001, now + i * 0.07);
        gain.gain.linearRampToValueAtTime(0.07, now + i * 0.07 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.07 + 0.5);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.07);
        osc.stop(now + i * 0.07 + 0.54);
      });
    } catch {}
  }
}

const audio = new CelebrationAudio();

// ============================================================================
// 2. KEYFRAMES & SHARED ANIMATION STYLES
// ============================================================================

const CELEBRATION_STYLES = `
  .no-scrollbar::-webkit-scrollbar { display: none; }
  .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
  @keyframes qfBreathe { 0%, 100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-6px) scale(1.03); } }
  @keyframes qfCap { 0%, 100% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(-3px) rotate(-2deg); } }
  @keyframes qfCapToss {
    0%, 100% { transform: translateY(0) rotate(0deg); }
    35% { transform: translateY(-28px) rotate(-14deg); }
    60% { transform: translateY(-34px) rotate(10deg); }
    85% { transform: translateY(-4px) rotate(-3deg); }
  }
  @keyframes qfHeroJump {
    0%, 100% { transform: translateY(0) scaleX(1) scaleY(1); }
    16% { transform: translateY(5px) scaleX(1.08) scaleY(0.92); }
    45% { transform: translateY(-18px) scaleX(0.95) scaleY(1.06); }
    72% { transform: translateY(2px) scaleX(1.04) scaleY(0.97); }
  }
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
  @keyframes qfWarpStreak {
    0% { transform: rotate(var(--ang)) translateX(185px) scaleX(0.2); opacity: 0; }
    30% { opacity: 0.9; }
    100% { transform: rotate(var(--ang)) translateX(14px) scaleX(1.8); opacity: 0; }
  }
  @keyframes qfShockwave {
    0% { transform: scale(0.25); opacity: 0.95; border-width: 6px; }
    100% { transform: scale(2.8); opacity: 0; border-width: 1px; }
  }
  @keyframes qfPopSpring {
    0% { transform: scale(0.35) translateY(24px); opacity: 0; }
    58% { transform: scale(1.08) translateY(-6px); opacity: 1; }
    78% { transform: scale(0.96) translateY(2px); }
    100% { transform: scale(1) translateY(0); opacity: 1; }
  }
  @keyframes qfBoltWindup {
    0% { transform: scale(0.96) translateY(0) rotate(0deg); }
    65% { transform: scaleX(1.14) scaleY(0.82) translateY(10px) rotate(-6deg); }
    82% { transform: scaleX(1.17) scaleY(0.79) translateY(12px) rotate(-7.5deg); }
    90% { transform: scaleX(1.15) scaleY(0.81) translateY(11px) rotate(-5.5deg); }
    100% { transform: scaleX(1.18) scaleY(0.78) translateY(13px) rotate(-7deg); }
  }
  @keyframes qfBoltOvershoot {
    0% { transform: scaleX(1.18) scaleY(0.78) translateY(13px) rotate(-7deg); }
    38% { transform: scaleX(0.84) scaleY(1.24) translateY(-18px) rotate(5deg); }
    65% { transform: scaleX(1.06) scaleY(0.95) translateY(3px) rotate(-2deg); }
    84% { transform: scaleX(0.98) scaleY(1.02) translateY(-2px) rotate(1deg); }
    100% { transform: scale(1) translateY(0) rotate(0deg); }
  }
  @keyframes qfBokehFloat {
    0% { transform: translate(0, 0) scale(0.2); opacity: 0; }
    25% { opacity: 0.95; }
    100% { transform: translate(var(--bx), var(--by)) scale(1.15); opacity: 0; }
  }
  @keyframes qfDayRipple {
    0% { transform: scale(0.7); opacity: 0.9; }
    100% { transform: scale(1.75); opacity: 0; }
  }
  @keyframes qfBadgePop {
    0% { transform: scale(0.35) rotate(-14deg); opacity: 0; }
    65% { transform: scale(1.08) rotate(3deg); opacity: 1; }
    85% { transform: scale(0.97) rotate(-1deg); }
    100% { transform: scale(1) rotate(0deg); opacity: 1; }
  }
  @keyframes qfSpinSlow { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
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
  .qf-hero-jump { animation: qfHeroJump 2.2s cubic-bezier(0.22, 1, 0.36, 1) infinite; transform-origin: center bottom; }
  .qf-cap { animation: qfCap 3.2s ease-in-out infinite; transform-origin: center; }
  .qf-cap-toss { animation: qfCapToss 2.2s cubic-bezier(0.22, 1, 0.36, 1) infinite; transform-origin: center; }
  .qf-shadow { animation: qfShadow 3.2s ease-in-out infinite; transform-origin: center; }
  .qf-blink { animation: qfBlink 4.4s infinite; transform-origin: center; }
  .qf-spark { animation: qfSpark 2.8s ease-in-out infinite; transform-origin: center; }
  .qf-beam-drop { animation: qfBeamDrop 1.25s cubic-bezier(0.22, 1, 0.36, 1) both; transform-origin: top center; }
  .qf-dive-in { animation: qfDiveIn 1.45s cubic-bezier(0.22, 1, 0.36, 1) both; }
  .qf-warp-streak { animation: qfWarpStreak 0.72s cubic-bezier(0.4, 0, 0.2, 1) infinite; }
  .qf-shockwave { animation: qfShockwave 0.78s cubic-bezier(0.16, 1, 0.3, 1) both; }
  .qf-pop-spring { animation: qfPopSpring 0.72s cubic-bezier(0.22, 1, 0.36, 1) both; }
  .qf-bolt-windup { animation: qfBoltWindup 0.92s cubic-bezier(0.45, 0, 0.55, 1) forwards; transform-origin: center bottom; }
  .qf-bolt-overshoot { animation: qfBoltOvershoot 0.72s cubic-bezier(0.22, 1, 0.36, 1) both; transform-origin: center bottom; }
  .qf-bokeh { animation: qfBokehFloat 1.5s cubic-bezier(0.16, 1, 0.3, 1) both; }
  .qf-day-ripple { animation: qfDayRipple 0.85s ease-out both; }
  .qf-badge-pop { animation: qfBadgePop 0.75s cubic-bezier(0.22, 1, 0.36, 1) both; }
  .qf-spin-slow { animation: qfSpinSlow 18s linear infinite; }
  .qf-confetti { animation: qfConfetti 1.65s cubic-bezier(0.16, 1, 0.3, 1) both; }
  .qf-fade-up { animation: qfFadeUp 0.65s cubic-bezier(0.22, 1, 0.36, 1) both; }
  .qf-load-bar { animation: qfLoadBar 2.95s cubic-bezier(0.4, 0, 0.2, 1) both; }
`;

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

// ============================================================================
// 3. BESPOKE SVGS
// ============================================================================

const JanudaMascotSVG: React.FC<{
  size?: 'sm' | 'md' | 'lg' | 'xl';
  mood?: 'neutral' | 'happy' | 'excited';
  showSparks?: boolean;
}> = ({ size = 'md', mood = 'neutral', showSparks = true }) => {
  const dims =
    size === 'sm' ? 'w-12 h-12' : size === 'lg' ? 'w-24 h-24' : size === 'xl' ? 'w-28 h-28' : 'w-16 h-16';

  return (
    <div className={`relative ${dims} select-none flex items-center justify-center flex-shrink-0`}>
      <svg viewBox="0 0 220 220" className="w-full h-full overflow-visible drop-shadow-sm">
        <ellipse cx="115" cy="202" rx="58" ry="10" fill="#381D66" fillOpacity="0.16" className="qf-shadow" />
        <g className={mood === 'excited' ? 'qf-hero-jump' : 'qf-breathe'}>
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
          <path d="M56 76C56 64 66 56 78 56H154C166 56 176 66 176 78V154C176 166 166 176 154 176H78C66 176 56 166 56 154V76Z" fill="#381D66" />
          <rect x="42" y="64" width="114" height="110" rx="24" fill="#9D62FF" />
          <path d="M62 64H138L158 54H82L62 64Z" fill="#B689FF" opacity="0.7" />
          <rect x="54" y="80" width="90" height="72" rx="16" fill="#140404" />
          {mood === 'happy' || mood === 'excited' ? (
            <>
              <path d="M72 118C76 108 86 108 90 118" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" fill="none" />
              <path d="M108 118C112 108 122 108 126 118" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" fill="none" />
            </>
          ) : (
            <>
              <rect x="76" y="100" width="12" height="30" rx="6" fill="#FFFFFF" className="qf-blink" />
              <rect x="110" y="100" width="12" height="30" rx="6" fill="#FFFFFF" className="qf-blink" />
            </>
          )}
          <g className={mood === 'excited' ? 'qf-cap-toss' : 'qf-cap'}>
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

const MoraHeroPedestalSVG: React.FC<{ excited: boolean }> = ({ excited }) => (
  <div className="relative flex flex-col items-center justify-end w-60 h-48 select-none">
    <div
      aria-hidden="true"
      className="absolute bottom-4 w-44 h-32 rounded-full blur-2xl opacity-55"
      style={{
        background:
          'radial-gradient(circle, rgba(99,91,255,0.42) 0%, rgba(42,200,82,0.28) 55%, transparent 100%)'
      }}
    />
    <div className="relative z-20 -mb-5">
      <JanudaMascotSVG size="lg" mood={excited ? 'excited' : 'happy'} showSparks={true} />
    </div>
    <svg viewBox="0 0 220 74" className="relative z-10 w-52 h-18 overflow-visible" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="moraPedTop" x1="25" y1="8" x2="195" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#818CF8" />
          <stop offset="50%" stopColor="#635BFF" />
          <stop offset="100%" stopColor="#2ac852" />
        </linearGradient>
        <linearGradient id="moraPedBase" x1="20" y1="30" x2="200" y2="68" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3730A3" />
          <stop offset="100%" stopColor="#1E1B4B" />
        </linearGradient>
      </defs>
      <ellipse cx="110" cy="60" rx="88" ry="14" fill="#1E1B4B" fillOpacity="0.14" />
      <path d="M26 30V45C26 57 64 66 110 66C156 66 194 57 194 45V30H26Z" fill="url(#moraPedBase)" />
      <ellipse cx="110" cy="30" rx="84" ry="20" fill="url(#moraPedTop)" />
      <ellipse cx="110" cy="29" rx="62" ry="13" fill="#FFFFFF" fillOpacity="0.92" />
      <path d="M98 29L106 36L123 22" stroke="#1EA846" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </div>
);

const MoraStreakBoltSVG: React.FC<{ ignited: boolean }> = ({ ignited }) => (
  <svg viewBox="0 0 180 180" className="w-36 h-36 overflow-visible drop-shadow-[0_14px_28px_rgba(99,91,255,0.32)]" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="moraBoltFace" x1="40" y1="16" x2="140" y2="164" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor={ignited ? '#A78BFA' : '#CBD5E1'} />
        <stop offset="45%" stopColor={ignited ? '#635BFF' : '#94A3B8'} />
        <stop offset="100%" stopColor={ignited ? '#4338CA' : '#64748B'} />
      </linearGradient>
      <linearGradient id="moraBoltRim" x1="30" y1="20" x2="150" y2="160" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor={ignited ? '#FDE68A' : '#E2E8F0'} />
        <stop offset="100%" stopColor={ignited ? '#FFFFFF' : '#CBD5E1'} />
      </linearGradient>
    </defs>
    {/* 3D Extruded Depth Layer */}
    <path
      d="M104 18L44 100H88L74 166L142 78H96L104 18Z"
      transform="translate(7 7)"
      fill={ignited ? '#312E81' : '#475569'}
      opacity="0.65"
    />
    {/* Main Sculptural Bolt */}
    <path
      d="M104 18L44 100H88L74 166L142 78H96L104 18Z"
      fill="url(#moraBoltFace)"
      stroke="url(#moraBoltRim)"
      strokeWidth="4"
      strokeLinejoin="round"
    />
    {/* Specular Gloss Highlight */}
    <path
      d="M99 30L56 92H88"
      stroke="#FFFFFF"
      strokeOpacity={ignited ? '0.65' : '0.35'}
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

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
    <path d="M90 56L118 72V104L90 120L62 104V72L90 56Z" fill="#EAFAEE" stroke="#009B6B" strokeWidth="2.6" strokeLinejoin="round" />
    <path d="M62 72L90 88L118 72M90 88V120" stroke="#009B6B" strokeWidth="2" strokeDasharray="4 3" />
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
    <path d="M156 34L158 40L164 42L158 44L156 50L154 44L148 42L154 40L156 34Z" fill="#F9D25C" className="qf-spark" />
    <path d="M24 128L25.5 132.5L30 134L25.5 135.5L24 140L22.5 135.5L18 134L22.5 132.5L24 128Z" fill="#7491FF" className="qf-spark" />
  </svg>
);

const ConfettiBurst: React.FC = () => {
  const pieces = [
    { x: '-118px', y: '-86px', r: '45deg', c: '#2ac852', d: '0ms' },
    { x: '-78px', y: '-122px', r: '-30deg', c: '#635BFF', d: '35ms' },
    { x: '-28px', y: '-134px', r: '70deg', c: '#F9D25C', d: '65ms' },
    { x: '34px', y: '-128px', r: '-50deg', c: '#FF90E0', d: '25ms' },
    { x: '88px', y: '-108px', r: '25deg', c: '#9D62FF', d: '55ms' },
    { x: '122px', y: '-74px', r: '-65deg', c: '#2ac852', d: '15ms' },
    { x: '-126px', y: '-22px', r: '15deg', c: '#F9D25C', d: '75ms' },
    { x: '128px', y: '-18px', r: '-20deg', c: '#7491FF', d: '45ms' },
    { x: '-96px', y: '38px', r: '55deg', c: '#FF90E0', d: '85ms' },
    { x: '98px', y: '36px', r: '-45deg', c: '#2ac852', d: '65ms' }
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
    if (prefersReducedMotion() || typeof requestAnimationFrame !== 'function') return active ? target : startFrom;
    return startFrom;
  });

  useEffect(() => {
    if (!active) {
      setVal(startFrom);
      return undefined;
    }
    if (prefersReducedMotion() || typeof requestAnimationFrame !== 'function') {
      setVal(target);
      return undefined;
    }
    let rafId = 0;
    const startTime = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(startFrom + (target - startFrom) * eased));
      if (t < 1) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, durationMs, active, startFrom]);

  return val;
}

// ============================================================================
// 4. LOADING SCREEN (LIGHT-BEAM)
// ============================================================================

export interface QuizLoadingProps {
  moduleBadge: string;
  title?: string;
  subtitle?: string;
  ready?: boolean;
  minDurationMs?: number;
  onComplete?: () => void;
  onSkip?: () => void;
}

export const QuizLoadingStage: React.FC<QuizLoadingProps> = ({
  moduleBadge,
  title = 'Preparing your questions…',
  subtitle = 'Shuffling unit drills & Smart Practice priorities',
  ready = false,
  minDurationMs = 1750,
  onComplete,
  onSkip
}) => {
  const [progress, setProgress] = useState<number>(() => (prefersReducedMotion() ? (ready ? 100 : 65) : 6));
  const completedRef = useRef(false);
  const readyRef = useRef(ready);
  const onCompleteRef = useRef(onComplete);
  readyRef.current = ready;
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (!onSkip) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSkip();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onSkip]);

  useEffect(() => {
    if (prefersReducedMotion() || typeof requestAnimationFrame !== 'function') {
      if (ready && !completedRef.current) {
        completedRef.current = true;
        setProgress(100);
        const t = window.setTimeout(() => onCompleteRef.current?.(), 120);
        return () => window.clearTimeout(t);
      }
      return undefined;
    }

    let rafId = 0;
    let holdTimer = 0;
    const startTime = typeof performance !== 'undefined' ? performance.now() : Date.now();
    let finishStart: number | null = null;
    let finishFrom = 86;

    const tick = (now: number) => {
      const elapsed = Math.max(0, now - startTime);
      if (finishStart === null) {
        // Asymptotic honest curve: climbs smoothly to ~85% over minDurationMs,
        // then gently creeps toward 93% max if remote loading takes longer.
        const baseRatio = Math.min(1, elapsed / Math.max(800, minDurationMs));
        const easedBase = 6 + 79 * (1 - Math.pow(1 - baseRatio, 2.4));
        const extraCrawl =
          elapsed > minDurationMs
            ? 8 * (1 - Math.exp(-(elapsed - minDurationMs) / 4500))
            : 0;
        const nextVal = Math.min(93, easedBase + extraCrawl);
        setProgress(nextVal);

        if (readyRef.current && elapsed >= minDurationMs) {
          finishStart = now;
          finishFrom = nextVal;
        }
        rafId = requestAnimationFrame(tick);
        return;
      }

      // Smooth finish zip from finishFrom -> 100% over 280ms
      const u = Math.min(1, (now - finishStart) / 280);
      const easedFinish = finishFrom + (100 - finishFrom) * (1 - Math.pow(1 - u, 3));
      setProgress(easedFinish);
      if (u < 1) {
        rafId = requestAnimationFrame(tick);
      } else if (!completedRef.current) {
        completedRef.current = true;
        holdTimer = window.setTimeout(() => onCompleteRef.current?.(), 180);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      if (holdTimer) window.clearTimeout(holdTimer);
    };
  }, [minDurationMs]);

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
            <h2 className="text-xl font-medium tracking-[-0.4px] text-[#140404]">{title}</h2>
            <p className="text-xs text-[rgba(0,0,0,0.48)]">{subtitle}</p>
          </div>
          <div className="mt-6 w-56 space-y-1.5">
            <div className="w-full h-2 bg-[#F2F2F2] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${Math.max(4, Math.min(100, progress))}%`,
                  background: 'linear-gradient(90deg, #9D62FF 0%, #2ac852 100%)'
                }}
              />
            </div>
            <div className="text-[11px] font-semibold tabular-nums text-[rgba(0,0,0,0.4)]">
              {Math.round(progress)}%
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

// ============================================================================
// 5. POST-QUIZ CELEBRATION FLOW (COMPLETE → STREAK → BADGE)
// ============================================================================

export interface UnlockedBadgeItem {
  id: string;
  title: string;
  desc: string;
  group?: string;
}

export interface PostQuizCelebrationProps {
  initialStep?: 'complete' | 'streak' | 'progress' | 'badge';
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
  showStreak?: boolean;
  weekDaysDone?: boolean[];
  smartHeadline: string;
  smartDetail: string;
  unlockedBadges: UnlockedBadgeItem[];
  totalBadgesUnlocked: number;
  totalBadgesCount: number;
  onFinishToReview: () => void;
  onBackToModule?: () => void;
  onReplayQuiz?: () => void;
}

const WEEKDAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export const PostQuizCelebrationFlow: React.FC<PostQuizCelebrationProps> = (props) => {
  const initialNormalized = props.initialStep === 'progress' ? 'streak' : (props.initialStep || 'complete');
  const [step, setStep] = useState<'complete' | 'streak' | 'badge'>(initialNormalized);
  const [badgeIdx, setBadgeIdx] = useState<number>(0);
  const [muted, setMuted] = useState<boolean>(false);
  const [replayNonce, setReplayNonce] = useState<number>(0);

  const instant = prefersReducedMotion() || typeof requestAnimationFrame !== 'function';
  const [completePhase, setCompletePhase] = useState<'warp' | 'revealed'>(instant ? 'revealed' : 'warp');
  const [streakPhase, setStreakPhase] = useState<'windup' | 'ignited' | 'transfer'>(instant ? 'transfer' : 'windup');
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    audio.muted = muted;
  }, [muted]);

  useEffect(() => {
    clearTimers();
    if (instant) {
      setCompletePhase('revealed');
      setStreakPhase('transfer');
      return clearTimers;
    }
    if (step === 'complete') {
      setCompletePhase('warp');
      audio.playWhooshBuildup();
      timersRef.current.push(
        window.setTimeout(() => {
          setCompletePhase('revealed');
          audio.playVictoryFanfare();
        }, 1250)
      );
    } else if (step === 'streak') {
      setStreakPhase('windup');
      audio.playStreakCharge();
      timersRef.current.push(
        window.setTimeout(() => {
          setStreakPhase('ignited');
          audio.playStreakBoom();
        }, 950),
        window.setTimeout(() => {
          setStreakPhase('transfer');
        }, 1600)
      );
    } else if (step === 'badge') {
      audio.playBadgeChime();
    }
    return clearTimers;
  }, [step, replayNonce, instant]);

  const displayXp = useAnimatedNumber(props.xpEarned, 1100, step === 'complete' && completePhase === 'revealed', 0);
  const scoreTarget = props.percent === null && props.manualTotal ? (props.manualCompleted ?? 0) : props.score;
  const scoreDenom = props.percent === null && props.manualTotal ? props.manualTotal : props.total;
  const displayScore = useAnimatedNumber(scoreTarget, 900, step === 'complete' && completePhase === 'revealed', 0);

  const name = props.studentName?.trim();
  const isStrong = props.percent === null || props.percent >= 50;
  const headline = isStrong
    ? (name ? `Well done, ${name}!` : 'Well done!')
    : (name ? `Good practice, ${name}!` : 'Good practice!');

  const streakCount = Math.max(1, props.streakDays || 1);
  const prevStreak = Math.max(0, streakCount - 1);
  const todayIdx = (new Date().getDay() + 6) % 7;

  const currentBadge = props.unlockedBadges[badgeIdx] || props.unlockedBadges[0];
  const hasMoreBadges = badgeIdx < props.unlockedBadges.length - 1;
  const milestoneSlots = 6;
  const filledSlots = Math.min(
    milestoneSlots,
    Math.max(1, Math.round((props.totalBadgesUnlocked / Math.max(1, props.totalBadgesCount)) * milestoneSlots))
  );

  const bokehDots = [
    { x: '-92px', y: '-74px', s: 10, c: '#F9D25C', d: '0ms' },
    { x: '96px', y: '-68px', s: 12, c: '#A78BFA', d: '60ms' },
    { x: '-112px', y: '12px', s: 8, c: '#2ac852', d: '120ms' },
    { x: '110px', y: '18px', s: 9, c: '#F9D25C', d: '90ms' },
    { x: '-44px', y: '-110px', s: 11, c: '#635BFF', d: '40ms' },
    { x: '48px', y: '-104px', s: 8, c: '#FF90E0', d: '140ms' }
  ];

  return (
    <div className="min-h-[100dvh] w-full bg-[#FFFFFF] text-[#140404] antialiased flex flex-col overflow-y-auto overflow-x-hidden relative">
      <style dangerouslySetInnerHTML={{ __html: CELEBRATION_STYLES }} />

      {/* Minimal Top Utility Strip */}
      <div className="absolute top-4 right-4 z-30 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setMuted((m) => !m)}
          className="px-3 py-1.5 rounded-[54px] bg-white/90 border border-[rgba(0,0,0,0.1)] hover:border-[#140404] text-[11px] font-semibold text-[#140404] inline-flex items-center gap-1.5 cursor-pointer"
        >
          {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-[#635BFF]" />}
          <span>{muted ? 'Muted' : 'Sound on'}</span>
        </button>
        <button
          type="button"
          onClick={() => setReplayNonce((n) => n + 1)}
          className="px-3 py-1.5 rounded-[54px] bg-white/90 border border-[rgba(0,0,0,0.1)] hover:border-[#140404] text-[11px] font-semibold text-[#140404] inline-flex items-center gap-1 cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Restart</span>
        </button>
        <button
          type="button"
          onClick={props.onFinishToReview}
          className="px-3 py-1.5 rounded-[54px] bg-white/90 border border-[rgba(0,0,0,0.1)] hover:border-[#140404] text-[11px] font-semibold text-[rgba(0,0,0,0.62)] hover:text-[#140404] cursor-pointer"
        >
          Skip
        </button>
      </div>

      {/* STAGE 1: QUIZ COMPLETE */}
      {step === 'complete' ? (
        <main className="flex-1 flex flex-col items-center justify-center p-6 pt-16 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-center bg-white">
          <div className="w-full max-w-[440px] flex flex-col items-center">
            {completePhase === 'warp' ? (
              <div className="relative w-64 h-56 flex items-center justify-center mb-6">
                {Array.from({ length: 14 }, (_, i) => (
                  <span
                    key={i}
                    className="qf-warp-streak absolute h-[3px] w-10 rounded-full"
                    style={
                      {
                        background: i % 2 === 0 ? 'linear-gradient(90deg, #635BFF, transparent)' : 'linear-gradient(90deg, #2ac852, transparent)',
                        animationDelay: `${(i % 5) * 90}ms`,
                        '--ang': `${i * (360 / 14)}deg`
                      } as React.CSSProperties
                    }
                  />
                ))}
                <div className="w-16 h-16 rounded-full bg-[#EEF2FF] border-2 border-[#635BFF] flex items-center justify-center animate-pulse">
                  <Sparkles className="w-7 h-7 text-[#635BFF]" />
                </div>
              </div>
            ) : (
              <div className="relative w-64 h-48 flex flex-col items-center justify-end mb-5">
                <span
                  aria-hidden="true"
                  className="qf-shockwave absolute w-28 h-28 rounded-full border-[#635BFF]/45 pointer-events-none"
                />
                <ConfettiBurst />
                <div className="qf-pop-spring">
                  <MoraHeroPedestalSVG excited={isStrong} />
                </div>
              </div>
            )}

            <div className="qf-fade-up space-y-1.5 mb-7">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[54px] bg-[#EAFAEE] text-[#009B2B] text-[11px] font-semibold uppercase tracking-[0.06em]">
                {props.kickerLabel || 'Unit Complete'}
              </span>
              <h1 className="text-[28px] sm:text-[32px] font-semibold tracking-[-0.7px] text-[#140404]">
                {headline}
              </h1>
              <p className="text-xs sm:text-sm text-[rgba(0,0,0,0.52)]">
                {props.topicLabel} &middot; {props.moduleCode ? `${props.moduleCode} · ` : ''}{props.moduleLabel}
              </p>
            </div>

            <div className="w-full grid grid-cols-2 gap-4 mb-8">
              <div className="qf-fade-up rounded-[22px] bg-white border-2 border-[rgba(0,0,0,0.08)] shadow-[0_5px_0_rgba(0,0,0,0.06)] p-5 flex flex-col items-center">
                <div className="flex items-center gap-1.5 text-[28px] sm:text-[30px] font-bold tracking-[-0.6px] text-[#140404] tabular-nums">
                  <span>+{displayXp}</span>
                  <Sparkles className="w-5 h-5 text-[#2ac852]" />
                </div>
                <span className="text-[10.5px] font-bold uppercase tracking-[0.07em] text-[rgba(0,0,0,0.45)] mt-1">
                  Total XP
                </span>
              </div>

              <div
                style={{ animationDelay: '160ms' }}
                className="qf-fade-up rounded-[22px] bg-white border-2 border-[rgba(0,0,0,0.08)] shadow-[0_5px_0_rgba(0,0,0,0.06)] p-5 flex flex-col items-center"
              >
                <div className="flex items-baseline gap-0.5 text-[28px] sm:text-[30px] font-bold tracking-[-0.6px] text-[#140404] tabular-nums">
                  <span>{displayScore}</span>
                  <span className="text-lg font-medium text-[rgba(0,0,0,0.38)]">/{scoreDenom}</span>
                </div>
                <span className="text-[10.5px] font-bold uppercase tracking-[0.07em] text-[rgba(0,0,0,0.45)] mt-1">
                  {props.percent === null ? 'Completed' : `Accuracy · ${props.percent}%`}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                if (props.showStreak !== false) setStep('streak');
                else if (props.unlockedBadges.length > 0) setStep('badge');
                else props.onFinishToReview();
              }}
              className="w-full py-3.5 rounded-[54px] bg-[#1EA846] hover:bg-[#17943B] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-[0_5px_0_#147A31]"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </main>
      ) : null}

      {/* STAGE 2: HIGH-ANTICIPATION STREAK EXTENDED */}
      {step === 'streak' ? (
        <main className="flex-1 flex flex-col items-center justify-center p-6 pt-16 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-center bg-white">
          <div className="w-full max-w-[460px] flex flex-col items-center">
            <div className="relative w-56 h-48 flex items-center justify-center mb-4">
              {streakPhase !== 'windup' ? (
                <>
                  <div
                    aria-hidden="true"
                    className="absolute w-44 h-44 rounded-full blur-2xl opacity-55"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(249,210,92,0.5) 0%, rgba(99,91,255,0.3) 55%, transparent 100%)'
                    }}
                  />
                  <span
                    aria-hidden="true"
                    className="qf-shockwave absolute w-24 h-24 rounded-full border-[#F9D25C]/80 pointer-events-none"
                  />
                  <span
                    aria-hidden="true"
                    style={{ animationDelay: '110ms' }}
                    className="qf-shockwave absolute w-20 h-20 rounded-full border-[#635BFF]/55 pointer-events-none"
                  />
                  {bokehDots.map((b, i) => (
                    <span
                      key={i}
                      aria-hidden="true"
                      className="qf-bokeh absolute rounded-full pointer-events-none"
                      style={
                        {
                          width: `${b.s}px`,
                          height: `${b.s}px`,
                          backgroundColor: b.c,
                          animationDelay: b.d,
                          '--bx': b.x,
                          '--by': b.y
                        } as React.CSSProperties
                      }
                    />
                  ))}
                </>
              ) : null}

              <div className={streakPhase === 'windup' ? 'qf-bolt-windup' : 'qf-bolt-overshoot'}>
                <MoraStreakBoltSVG ignited={streakPhase !== 'windup'} />
              </div>
            </div>

            <div className="space-y-1.5 mb-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[54px] bg-[#EEF2FF] text-[#4F46E5] text-[11px] font-semibold uppercase tracking-[0.06em]">
                <Zap className="w-3.5 h-3.5 fill-[#635BFF] text-[#635BFF]" />
                <span>Streak Extended</span>
              </span>
              <h1 className="text-[32px] sm:text-[36px] font-bold tracking-[-0.8px] text-[#140404] tabular-nums">
                {streakPhase === 'windup' ? prevStreak : streakCount}{' '}
                {streakCount === 1 ? 'day streak!' : 'days streak!'}
              </h1>
              <p className="text-xs sm:text-sm text-[rgba(0,0,0,0.52)]">
                Consistency builds real engineering mastery. Keep your momentum going!
              </p>
            </div>

            {/* Weekday Transfer Strip */}
            <div className="w-full rounded-[22px] bg-[#FAFAFA] border border-[rgba(0,0,0,0.08)] p-4 mb-7">
              <div className="grid grid-cols-7 gap-2">
                {WEEKDAYS.map((day, idx) => {
                  const isToday = idx === todayIdx;
                  const isPriorActive = Array.isArray(props.weekDaysDone) && props.weekDaysDone.length === 7
                    ? Boolean(props.weekDaysDone[idx] && idx !== todayIdx)
                    : (idx < todayIdx && idx >= Math.max(0, todayIdx - (streakCount - 1)));
                  const lit = isPriorActive || (isToday && streakPhase === 'transfer');
                  return (
                    <div key={idx} className="flex flex-col items-center gap-1.5">
                      <span className="text-[11px] font-semibold text-[rgba(0,0,0,0.45)]">{day}</span>
                      <div className="relative flex items-center justify-center">
                        {isToday && streakPhase === 'transfer' ? (
                          <span className="qf-day-ripple absolute inset-0 rounded-full border-2 border-[#635BFF]" />
                        ) : null}
                        <span
                          className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                            lit
                              ? 'bg-[#635BFF] text-white shadow-[0_4px_12px_rgba(99,91,255,0.35)] scale-105'
                              : 'bg-white border border-[rgba(0,0,0,0.1)] text-[rgba(0,0,0,0.3)]'
                          }`}
                        >
                          <Zap className={`w-4 h-4 ${lit ? 'fill-[#F9D25C] text-[#F9D25C]' : ''}`} />
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {props.unlockedBadges.length > 0 ? (
              <button
                type="button"
                onClick={() => setStep('badge')}
                className="w-full py-3.5 rounded-[54px] bg-[#140404] hover:opacity-90 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-opacity cursor-pointer shadow-[0_6px_20px_rgba(20,4,4,0.16)]"
              >
                <span>Claim unlocked badge</span>
                <ArrowRight className="w-4 h-4 text-[#F9D25C]" />
              </button>
            ) : (
              <button
                type="button"
                onClick={props.onFinishToReview}
                className="w-full py-3.5 rounded-[54px] bg-[#1EA846] hover:bg-[#17943B] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-[0_5px_0_#147A31]"
              >
                <span>View Breakdown</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </main>
      ) : null}

      {/* STAGE 3: ACHIEVEMENT UNLOCKED (ONLY WHEN REAL BADGE UNLOCKED) */}
      {step === 'badge' && currentBadge ? (
        <main
          className="flex-1 flex flex-col items-center justify-center p-6 pt-16 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-center"
          style={{
            background:
              'radial-gradient(circle at 50% 35%, rgba(116,145,255,0.12) 0%, rgba(255,144,224,0.09) 32%, rgba(249,210,92,0.1) 52%, #FFFFFF 75%)'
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
              <h1 className="text-[28px] sm:text-[30px] font-semibold tracking-[-0.7px] text-[#140404]">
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
                className="w-full py-3.5 rounded-[54px] bg-[#140404] hover:opacity-90 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-opacity cursor-pointer"
              >
                <span>Next unlocked badge</span>
                <ArrowRight className="w-4 h-4 text-[#F9D25C]" />
              </button>
            ) : (
              <button
                type="button"
                onClick={props.onFinishToReview}
                className="w-full py-3.5 rounded-[54px] bg-[#1EA846] hover:bg-[#17943B] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-[0_5px_0_#147A31]"
              >
                <span>View breakdown</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </main>
      ) : null}
    </div>
  );
};

// ============================================================================
// 6. STANDALONE BADGE REVEAL MODAL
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
