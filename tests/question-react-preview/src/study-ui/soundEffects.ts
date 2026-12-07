const SOUND_STORAGE_KEY = 'mora_sound_effects';
const NARRATION_STORAGE_KEY = 'mora_narration_enabled';
const VOICE_STORAGE_KEY = 'mora_narration_voice';

export type VoiceProfile = 'melodic' | 'deep';

let sharedAudioCtx: AudioContext | null = null;
let activeUtterance: SpeechSynthesisUtterance | null = null;
let speakingNow = false;
const audioListeners = new Set<() => void>();

function notifyAudioListeners(): void {
  for (const listener of audioListeners) {
    try {
      listener();
    } catch {}
  }
}

export function subscribeAudioPrefs(listener: () => void): () => void {
  audioListeners.add(listener);
  return () => {
    audioListeners.delete(listener);
  };
}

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
  if (storage) {
    try {
      storage.setItem(SOUND_STORAGE_KEY, enabled ? '1' : '0');
    } catch {}
  }
  notifyAudioListeners();
}

export function isNarrationEnabled(): boolean {
  const storage = getStorage();
  if (!storage) return false;
  try {
    return storage.getItem(NARRATION_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

export function setNarrationEnabled(enabled: boolean): void {
  const storage = getStorage();
  if (storage) {
    try {
      storage.setItem(NARRATION_STORAGE_KEY, enabled ? '1' : '0');
    } catch {}
  }
  if (!enabled) {
    stopNarration();
  } else {
    notifyAudioListeners();
  }
}

export function getVoiceProfile(): VoiceProfile {
  const storage = getStorage();
  if (!storage) return 'deep';
  try {
    return storage.getItem(VOICE_STORAGE_KEY) === 'melodic' ? 'melodic' : 'deep';
  } catch {
    return 'deep';
  }
}

export function setVoiceProfile(profile: VoiceProfile): void {
  const normalized: VoiceProfile = profile === 'melodic' ? 'melodic' : 'deep';
  const storage = getStorage();
  if (storage) {
    try {
      storage.setItem(VOICE_STORAGE_KEY, normalized);
    } catch {}
  }
  notifyAudioListeners();
}

export function cleanSpeechText(raw: string): string {
  let text = String(raw || '');
  text = text
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<br\s*\/?>/gi, '. ')
    .replace(/<\/(p|div|li|h[1-6])>/gi, '. ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, ' and ')
    .replace(/&lt;/gi, ' less than ')
    .replace(/&gt;/gi, ' greater than ')
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '$1 over $2')
    .replace(/\\sqrt\{([^}]+)\}/g, 'square root of $1')
    .replace(/\^2\b/g, ' squared')
    .replace(/\^3\b/g, ' cubed')
    .replace(/\\times/g, ' times ')
    .replace(/\\cdot/g, ' times ')
    .replace(/\\div/g, ' divided by ')
    .replace(/\\pm/g, ' plus or minus ')
    .replace(/\\approx/g, ' approximately ')
    .replace(/\\neq/g, ' not equal to ')
    .replace(/\\leq/g, ' less than or equal to ')
    .replace(/\\geq/g, ' greater than or equal to ')
    .replace(/\\left|\\right/g, '')
    .replace(/\\([a-zA-Z]+)/g, ' $1 ')
    .replace(/\$\$?/g, '')
    .replace(/[`*_#>{}]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return text;
}

function getSpeechSynthesis(): SpeechSynthesis | null {
  if (typeof window === 'undefined') return null;
  const synth = (window as unknown as { speechSynthesis?: SpeechSynthesis }).speechSynthesis;
  return synth && typeof synth.speak === 'function' ? synth : null;
}

function pickSpeechVoice(synth: SpeechSynthesis, profile: VoiceProfile): SpeechSynthesisVoice | null {
  try {
    const voices = typeof synth.getVoices === 'function' ? synth.getVoices() : [];
    if (!voices || voices.length === 0) return null;
    const english = voices.filter(v => /^en/i.test(v.lang || ''));
    const pool = english.length > 0 ? english : voices;
    const pattern = profile === 'melodic'
      ? /aria|jenny|samantha|zira|sonia|libby|google us english|natural|female/i
      : /guy|christopher|ryan|daniel|david|george|mark|andrew|male|google uk english male/i;
    return pool.find(v => pattern.test(v.name || '')) || pool[0] || null;
  } catch {
    return null;
  }
}

export function isNarrating(): boolean {
  return speakingNow;
}

export function stopNarration(): void {
  const synth = getSpeechSynthesis();
  activeUtterance = null;
  const wasSpeaking = speakingNow;
  speakingNow = false;
  if (synth) {
    try {
      synth.cancel();
    } catch {}
  }
  if (wasSpeaking) notifyAudioListeners();
  else notifyAudioListeners();
}

export function speakNarration(
  rawText: string,
  options?: { force?: boolean; onEnd?: () => void }
): boolean {
  const force = Boolean(options?.force);
  if (!force && !isNarrationEnabled()) return false;
  const clean = cleanSpeechText(rawText);
  if (!clean) return false;

  const synth = getSpeechSynthesis();
  if (!synth || typeof SpeechSynthesisUtterance === 'undefined') return false;

  try {
    synth.cancel();
    const profile = getVoiceProfile();
    const utt = new SpeechSynthesisUtterance(clean);
    const chosen = pickSpeechVoice(synth, profile);
    if (chosen) utt.voice = chosen;
    utt.lang = chosen?.lang || 'en-US';
    if (profile === 'melodic') {
      utt.pitch = 1.08;
      utt.rate = 1.0;
    } else {
      utt.pitch = 0.82;
      utt.rate = 0.96;
    }
    activeUtterance = utt;
    speakingNow = true;
    notifyAudioListeners();

    const finish = () => {
      if (activeUtterance === utt) {
        activeUtterance = null;
        speakingNow = false;
        notifyAudioListeners();
      }
      options?.onEnd?.();
    };
    utt.onend = finish;
    utt.onerror = finish;
    synth.speak(utt);
    return true;
  } catch {
    activeUtterance = null;
    speakingNow = false;
    notifyAudioListeners();
    return false;
  }
}

export function speakIfNarrationEnabled(rawText: string): boolean {
  return speakNarration(rawText, { force: false });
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
