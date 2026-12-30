// Zero-dependency Apple WWDC 2018 fluid physics utilities for Stage P prototypes.

export interface SpringParams {
  /** Apple damping ratio: 1.0 = critically damped (no bounce), 0.78-0.85 = subtle momentum bounce. */
  dampingRatio: number;
  /** Apple response time in seconds (e.g. 0.3-0.4s). */
  response: number;
}

export interface SpringState {
  value: number;
  velocity: number;
}

/**
 * Advance a 1D spring by dt seconds using semi-implicit Euler with substepping for 60/120Hz stability.
 */
export function stepSpring(
  state: SpringState,
  target: number,
  params: SpringParams,
  dtSeconds: number
): SpringState {
  const omega = (2 * Math.PI) / Math.max(0.05, params.response);
  const stiffness = omega * omega;
  const damping = 2 * params.dampingRatio * omega;

  const clampedDt = Math.min(dtSeconds, 0.05);
  const steps = Math.max(1, Math.ceil(clampedDt / 0.004));
  const h = clampedDt / steps;

  let x = state.value;
  let v = state.velocity;

  for (let i = 0; i < steps; i++) {
    const accel = -stiffness * (x - target) - damping * v;
    v += accel * h;
    x += v * h;
  }

  return { value: x, velocity: v };
}

export function isSpringSettled(state: SpringState, target: number, precision = 0.08): boolean {
  return Math.abs(state.value - target) < precision && Math.abs(state.velocity) < precision * 6;
}

/**
 * Apple WWDC 2018 momentum projection (exponential decay form).
 * decelerationRate ~ 0.998 for scroll, 0.99 for snappier card flicks.
 */
export function projectMomentum(initialVelocityPxPerSec: number, decelerationRate = 0.992): number {
  return (initialVelocityPxPerSec / 1000) * decelerationRate / (1 - decelerationRate);
}

/**
 * Progressive soft edge resistance when dragging past bounds.
 */
export function rubberband(overshoot: number, dimension: number, constant = 0.55): number {
  return (overshoot * dimension * constant) / (dimension + constant * Math.abs(overshoot));
}

let audioCtx: AudioContext | null = null;

/**
 * Subtle synthesized Web Audio tick synced to the exact causal UI frame (Apple §13 harmony).
 * Silent unless user has explicitly interacted; fails safely without errors.
 */
export function playTactileTick(kind: 'tap' | 'correct' | 'retry' | 'snap' = 'tap', enabled = true) {
  if (!enabled || typeof window === 'undefined') return;
  try {
    const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return;
    if (!audioCtx) audioCtx = new Ctor();
    if (audioCtx.state === 'suspended') {
      void audioCtx.resume();
    }
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    if (kind === 'correct') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.09);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.17);
      return;
    }

    if (kind === 'retry') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(175, now + 0.1);
      gain.gain.setValueAtTime(0.055, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.14);
      return;
    }

    osc.type = 'sine';
    osc.frequency.setValueAtTime(kind === 'snap' ? 520 : 420, now);
    osc.frequency.exponentialRampToValueAtTime(kind === 'snap' ? 310 : 220, now + 0.025);
    gain.gain.setValueAtTime(0.032, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.03);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.035);
  } catch {
    // Ignore autoplay or WebAudio restrictions in headless browsers.
  }
}
