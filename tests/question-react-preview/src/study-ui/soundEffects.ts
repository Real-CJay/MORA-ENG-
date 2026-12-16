const SOUND_STORAGE_KEY = 'mora_sound_effects';
let sharedAudioCtx: AudioContext | null = null;

function getStorage(): Storage | null {
  try {
    return typeof localStorage !== 'undefined' ? localStorage : null;
  } catch {
    return null;
  }
}

export function isSoundEnabled(): boolean {
  const storage = getStorage();
  if (!storage) return true;
  try {
    return storage.getItem(SOUND_STORAGE_KEY) !== '0';
  } catch {
    return true;
  }
}

export function setSoundEnabled(enabled: boolean): void {
  const storage = getStorage();
  if (!storage) return;
  try {
    storage.setItem(SOUND_STORAGE_KEY, enabled ? '1' : '0');
  } catch {}
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor = (window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext) as
    | typeof AudioContext
    | undefined;
  if (typeof Ctor !== 'function') return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new Ctor();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function scheduleTone(
  ctx: AudioContext,
  freq: number,
  startOffsetSec: number,
  durationSec: number,
  type: OscillatorType,
  peakGain: number
) {
  const now = ctx.currentTime + startOffsetSec;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + durationSec + 0.02);
}

export function playCorrectSound(): void {
  if (!isSoundEnabled()) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    scheduleTone(ctx, 523.25, 0, 0.09, 'triangle', 0.09);
    scheduleTone(ctx, 659.25, 0.07, 0.1, 'triangle', 0.1);
    scheduleTone(ctx, 783.99, 0.14, 0.14, 'sine', 0.11);
  } catch {}
}

export function playWrongSound(): void {
  if (!isSoundEnabled()) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    scheduleTone(ctx, 195, 0, 0.11, 'triangle', 0.09);
    scheduleTone(ctx, 148, 0.09, 0.13, 'triangle', 0.1);
  } catch {}
}

export function playTapSound(): void {
  if (!isSoundEnabled()) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    scheduleTone(ctx, 680, 0, 0.024, 'sine', 0.04);
  } catch {}
}

export function playCompleteSound(): void {
  if (!isSoundEnabled()) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    scheduleTone(ctx, 523.25, 0, 0.1, 'triangle', 0.09);
    scheduleTone(ctx, 659.25, 0.08, 0.1, 'triangle', 0.1);
    scheduleTone(ctx, 783.99, 0.16, 0.12, 'triangle', 0.11);
    scheduleTone(ctx, 1046.5, 0.24, 0.22, 'sine', 0.12);
  } catch {}
}

export function playNavNextSound(): void {
  if (!isSoundEnabled()) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(500, now);
    osc.frequency.exponentialRampToValueAtTime(650, now + 0.045);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.065);
  } catch {}
}

export function playNavPrevSound(): void {
  if (!isSoundEnabled()) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(540, now);
    osc.frequency.exponentialRampToValueAtTime(400, now + 0.045);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.065);
  } catch {}
}

export function playPauseSound(): void {
  if (!isSoundEnabled()) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    scheduleTone(ctx, 440, 0, 0.075, 'triangle', 0.05);
    scheduleTone(ctx, 310, 0.065, 0.095, 'sine', 0.05);
  } catch {}
}

export function playResumeSound(): void {
  if (!isSoundEnabled()) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    scheduleTone(ctx, 350, 0, 0.07, 'triangle', 0.05);
    scheduleTone(ctx, 510, 0.06, 0.095, 'sine', 0.05);
  } catch {}
}

export function playPromptOpenSound(): void {
  if (!isSoundEnabled()) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    scheduleTone(ctx, 380, 0, 0.07, 'sine', 0.045);
    scheduleTone(ctx, 470, 0.055, 0.09, 'sine', 0.045);
  } catch {}
}

export function playPromptCancelSound(): void {
  if (!isSoundEnabled()) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    scheduleTone(ctx, 420, 0, 0.045, 'sine', 0.04);
    scheduleTone(ctx, 340, 0.038, 0.055, 'sine', 0.035);
  } catch {}
}

export function playPromptConfirmSound(): void {
  if (!isSoundEnabled()) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    scheduleTone(ctx, 340, 0, 0.08, 'sine', 0.05);
    scheduleTone(ctx, 240, 0.07, 0.11, 'sine', 0.048);
  } catch {}
}
