import React, { useState, useEffect, useLayoutEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowRight,
  ArrowLeft,
  ArrowUp,
  Lightbulb,
  Check,
  X,
  ChevronRight,
  Volume2,
  VolumeX,
  Flag,
  RotateCcw,
  Minus,
  BookOpen,
  LayoutGrid
} from 'lucide-react';
import {
  PortalRootContext,
  prefersReducedMotion,
  easeOutMora,
  playMoraSound,
  setMoraSoundMuted,
  JanudaMascot,
  type DemoQuestion,
  type TutorMessage
} from './demoShared';
import { MoraSelect, type MoraSelectOption } from '../account-preview/MoraSelect';

const PREVIEW_BAR_H = 0;

const HELP_WITH_OPTIONS: MoraSelectOption[] = [
  { value: 'anything', label: 'Ask anything' },
  { value: 'hint', label: 'Give a hint' },
  { value: 'concept', label: 'Explain concept' }
];

const DEMO_QUESTIONS: DemoQuestion[] = [
  {
    id: 'q1',
    topic: 'Degradation',
    year: '2024',
    prompt: "How is the process of 'dissolution' defined in the context of polymer degradation?",
    options: [
      { id: 'A', label: 'The breaking of the polymer chain by UV light.' },
      { id: 'B', label: 'The evaporation of the polymer into a gas.' },
      { id: 'C', label: 'The hardening of a polymer under extreme stress.' },
      {
        id: 'D',
        label: 'A continuation of swelling where the polymer becomes completely soluble.'
      }
    ],
    correctId: 'D',
    walkthrough:
      'Dissolution is the extreme end result of swelling: when solvent molecules keep entering until polymer chains separate so much that each chain is fully surrounded by solvent, the polymer dissolves.',
    wrongChoiceReply:
      'Option A describes photodegradation (chain scission by UV photons). Dissolution happens physically in a liquid solvent when swelling continues until chains drift completely apart.',
    whyCorrectReply:
      'Because solvent first diffuses in to swell the polymer, and once secondary forces between chains are fully overcome, the chains disperse uniformly — that is Option D.',
    simplerReply:
      'Think of soaking jelly in warm water: first it puffs up (swelling). Keep going until every strand separates and floats away — that is dissolution!',
    hints: [
      {
        id: 'q1-h1',
        title: 'Start with a solvent process',
        body: 'Rule out UV light, gas evaporation, and mechanical stress — dissolution requires a liquid medium interacting with the polymer.'
      },
      {
        id: 'q1-h2',
        title: 'Connect it to swelling',
        body: 'First, small solvent molecules diffuse between polymer chains and expand them. Ask what happens when that process goes all the way.'
      }
    ]
  },
  {
    id: 'q2',
    topic: 'Degradation',
    year: '2024',
    prompt:
      "As a polymer undergoes swelling, how does the separation of macromolecules affect the material's properties?",
    options: [
      {
        id: 'A',
        label: 'It reduces the intermolecular secondary bonding forces, making the material softer.'
      },
      { id: 'B', label: 'It increases the primary covalent bond strength.' },
      { id: 'C', label: 'It increases the melting temperature significantly.' },
      { id: 'D', label: 'It makes the material highly electrically conductive.' }
    ],
    correctId: 'A',
    walkthrough:
      'Absorbed liquid molecules push adjacent polymer chains farther apart. Greater spacing weakens secondary intermolecular attractions (van der Waals / hydrogen bonds), making the polymer softer and weaker.',
    wrongChoiceReply:
      'Separating polymer chains with solvent does not alter the strong primary covalent bonds along the chain backbone. Instead, increased spacing weakens the secondary intermolecular bonds between adjacent chains, making the material softer (Option A).',
    whyCorrectReply:
      'Secondary bonding drops steeply with distance. Once solvent forces macromolecules apart, chains slide past each other much more easily, lowering stiffness and hardness.',
    simplerReply:
      'Imagine magnets separated by sheets of paper — the farther apart the chains get, the looser their grip on each other, so the plastic feels softer and spongier.',
    hints: [
      {
        id: 'q2-h1',
        title: 'Focus on distance between chains',
        body: 'During swelling, solvent molecules wedge themselves in between neighboring macromolecules, increasing inter-chain spacing.'
      },
      {
        id: 'q2-h2',
        title: 'Secondary vs. primary bonds',
        body: 'Primary covalent bonds along the chain stay intact, while weaker van der Waals & hydrogen bonds between chains drop quickly as distance grows.'
      }
    ]
  },
  {
    id: 'q3',
    topic: 'Degradation',
    year: '2017',
    prompt:
      'What is the probability of an electron being thermally excited to the conduction band in silicon at 25°C? (Band gap of silicon is 1.07 eV)',
    options: [
      { id: 'A', label: '9.3 × 10¹⁰' },
      { id: 'B', label: '9.3 × 10⁻¹⁰' },
      { id: 'C', label: '0.91' },
      { id: 'D', label: '0.0091' },
      { id: 'E', label: 'None of the above' }
    ],
    correctId: 'B',
    walkthrough:
      'Using the Fermi–Dirac approximation for an intrinsic semiconductor at T = 298 K (kT ≈ 0.0257 eV), the Fermi level sits near Eg / 2 ≈ 0.535 eV below Ec. Thus P ≈ exp(−Eg / 2kT) = exp(−0.535 / 0.0257) ≈ 9.3 × 10⁻¹⁰.',
    wrongChoiceReply:
      'Double-check two things: a probability can never exceed 1 (ruling out 10¹⁰), and remember the exponent uses Eg / (2kT), not Eg / kT, because EF lies midway in the band gap.',
    whyCorrectReply:
      'Plugging Eg = 1.07 eV and kT = 8.617 × 10⁻⁵ × 298 = 0.02568 eV into exp(−Eg / 2kT) yields exp(−20.83) ≈ 9.3 × 10⁻¹⁰.',
    simplerReply:
      'Silicon is barely conductive at room temperature, so the chance of an electron jumping the gap has to be tiny — around 1 in a billion (9.3 × 10⁻¹⁰).',
    hints: [
      {
        id: 'q3-h1',
        title: 'Use the intrinsic Fermi level',
        body: 'In pure silicon, EF sits halfway across the band gap, so Ec − EF = Eg / 2 = 0.535 eV.'
      },
      {
        id: 'q3-h2',
        title: 'Evaluate kT at 25°C (298 K)',
        body: 'kT ≈ 0.0257 eV. Since Ec − EF ≫ kT, approximate f(Ec) ≈ exp(−0.535 / 0.0257).'
      }
    ]
  }
];

type QuizStage = 'demo' | 'real' | 'finished';
type PromptTone = 'emerald' | 'amber' | 'violet';

type GuidedQuizStepId =
  | 'q1-pick-wrong'
  | 'q1-check-wrong'
  | 'q1-retry'
  | 'q1-pick-right'
  | 'q1-check-right'
  | 'q1-open-why'
  | 'q1-continue'
  | 'q2-open-hint'
  | 'q2-next-hint'
  | 'q2-close-tutor'
  | 'q2-pick-wrong'
  | 'q2-check-wrong'
  | 'q2-open-help'
  | 'q2-ask-chip'
  | 'q2-typing'
  | 'q2-done';

interface GuidedStepMeta {
  chapter: number;
  targetId?: string;
  tone: PromptTone;
  badge: string;
  headline: string;
  subtext: string;
  cue: string;
  anchorX?: number;
  /** Reading pause in ms before the pulsing outline and tapping cursor appear */
  pointerDelayMs: number;
  /** Wait for tutor sidebar enter animation to finish before measuring target rect */
  waitForSidebarSettle?: boolean;
}

const DEMO_CHAPTERS = [
  { id: 'wrong', label: 'Answering' },
  { id: 'explain', label: 'Explanations' },
  { id: 'hint', label: 'Hints' },
  { id: 'help', label: 'Get help' }
] as const;

const GUIDED_STEPS: Record<GuidedQuizStepId, GuidedStepMeta> = {
  'q1-pick-wrong': {
    chapter: 0,
    targetId: 'opt-A',
    tone: 'amber',
    badge: 'Step 1 · Answering',
    headline: 'Select an option',
    subtext: 'Choose Option A to preview how answer evaluation and retry feedback work.',
    cue: 'Select Option A',
    anchorX: 0.78,
    pointerDelayMs: 0
  },
  'q1-check-wrong': {
    chapter: 0,
    targetId: 'btn-check',
    tone: 'amber',
    badge: 'Step 2 · Verification',
    headline: 'Check your response',
    subtext: 'Submit your selection for immediate verification.',
    cue: 'Click Check',
    anchorX: 0.68,
    pointerDelayMs: 0
  },
  'q1-retry': {
    chapter: 0,
    targetId: 'btn-retry',
    tone: 'amber',
    badge: 'Step 3 · Retry',
    headline: 'Retry the question',
    subtext: 'Incorrect responses can be cleared and reattempted before moving on.',
    cue: 'Click Try again',
    anchorX: 0.62,
    pointerDelayMs: 0
  },
  'q1-pick-right': {
    chapter: 0,
    targetId: 'opt-D',
    tone: 'emerald',
    badge: 'Step 4 · Correct response',
    headline: 'Select Option D',
    subtext:
      'Dissolution occurs when polymer swelling continues until chains separate completely in solvent.',
    cue: 'Select Option D',
    anchorX: 0.78,
    pointerDelayMs: 0
  },
  'q1-check-right': {
    chapter: 0,
    targetId: 'btn-check',
    tone: 'emerald',
    badge: 'Step 5 · Confirmation',
    headline: 'Confirm your answer',
    subtext: 'Submit Option D to verify the solution and earn +15 XP.',
    cue: 'Click Check',
    anchorX: 0.68,
    pointerDelayMs: 0
  },
  'q1-open-why': {
    chapter: 1,
    targetId: 'btn-why',
    tone: 'violet',
    badge: 'Step 6 · Explanations',
    headline: 'Review the official explanation',
    subtext: 'Open Why? after any question to view the full solution breakdown.',
    cue: 'Click Why?',
    anchorX: 0.62,
    pointerDelayMs: 1800
  },
  'q1-continue': {
    chapter: 1,
    targetId: 'btn-continue',
    tone: 'emerald',
    badge: 'Step 7 · Progression',
    headline: 'Advance to the next question',
    subtext:
      'The official explanation remains visible on the right. Continue to Question 2 when ready.',
    cue: 'Click Continue',
    anchorX: 0.65,
    pointerDelayMs: 2600,
    waitForSidebarSettle: true
  },
  'q2-open-hint': {
    chapter: 2,
    targetId: 'btn-hint',
    tone: 'amber',
    badge: 'Step 8 · Guided hints',
    headline: 'Request a hint before answering',
    subtext:
      'Open Hint whenever you need conceptual guidance without revealing the final answer.',
    cue: 'Click Hint',
    anchorX: 0.64,
    pointerDelayMs: 0
  },
  'q2-next-hint': {
    chapter: 2,
    targetId: 'btn-next-hint',
    tone: 'amber',
    badge: 'Step 9 · Progressive clues',
    headline: 'Reveal additional guidance',
    subtext:
      'Hints unlock step by step—from core concept to specific reasoning—so you stay in control.',
    cue: 'Click Next hint',
    anchorX: 0.64,
    pointerDelayMs: 2200,
    waitForSidebarSettle: true
  },
  'q2-close-tutor': {
    chapter: 2,
    targetId: 'btn-close-tutor',
    tone: 'violet',
    badge: 'Step 10 · Workspace',
    headline: 'Close the tutor panel',
    subtext: 'Dismiss the sidebar at any time to return to a full-width view of the question.',
    cue: 'Click Close (×)',
    anchorX: 0.55,
    pointerDelayMs: 2200
  },
  'q2-pick-wrong': {
    chapter: 3,
    targetId: 'opt-B',
    tone: 'amber',
    badge: 'Step 11 · Targeted review',
    headline: 'Select Option B',
    subtext:
      'Choose Option B to preview contextual tutor support when an answer requires review.',
    cue: 'Select Option B',
    anchorX: 0.78,
    pointerDelayMs: 0
  },
  'q2-check-wrong': {
    chapter: 3,
    targetId: 'btn-check',
    tone: 'amber',
    badge: 'Step 12 · Verification',
    headline: 'Check your response',
    subtext: 'Submit Option B to reveal the contextual Get help action below.',
    cue: 'Click Check',
    anchorX: 0.68,
    pointerDelayMs: 0
  },
  'q2-open-help': {
    chapter: 3,
    targetId: 'btn-get-help',
    tone: 'violet',
    badge: 'Step 13 · Tutor assistance',
    headline: 'Open Get help',
    subtext:
      'Launch the study tutor directly with tailored follow-up prompts for this question.',
    cue: 'Click Get help',
    anchorX: 0.62,
    pointerDelayMs: 0
  },
  'q2-ask-chip': {
    chapter: 3,
    targetId: 'chip-why-not',
    tone: 'violet',
    badge: 'Step 14 · Follow-up prompts',
    headline: 'Ask "Why not my choice?"',
    subtext:
      'Select a follow-up prompt to clarify misconceptions, or type your own question below.',
    cue: 'Select prompt',
    anchorX: 0.62,
    pointerDelayMs: 2400,
    waitForSidebarSettle: true
  },
  'q2-typing': {
    chapter: 3,
    tone: 'violet',
    badge: 'Step 14 · Responding',
    headline: 'Preparing tutor response…',
    subtext: 'Reviewing why Option B is incorrect.',
    cue: '',
    pointerDelayMs: 0
  },
  'q2-done': {
    chapter: 3,
    tone: 'emerald',
    badge: 'Guide complete',
    headline: 'You are ready to begin',
    subtext: 'Start your practice session whenever you are ready.',
    cue: '',
    pointerDelayMs: 0
  }
};

const TONE_STYLES: Record<
  PromptTone,
  {
    ring: string;
    burst: string;
    border: string;
    badgeText: string;
    dot: string;
    cueBg: string;
    cueBorder: string;
    bar: string;
    halo: string;
  }
> = {
  emerald: {
    ring: 'rgba(30, 168, 70, 0.85)',
    burst: 'rgba(42, 200, 82, 0.55)',
    border: '#9CE2B7',
    badgeText: '#007A52',
    dot: '#1EA846',
    cueBg: '#EAFAEE',
    cueBorder: '#B6E8C6',
    bar: '#1EA846',
    halo: 'rgba(30, 168, 70, 0.11)'
  },
  amber: {
    ring: 'rgba(217, 155, 10, 0.9)',
    burst: 'rgba(245, 184, 29, 0.58)',
    border: '#E9CA6C',
    badgeText: '#7D5300',
    dot: '#D97706',
    cueBg: '#FFFBEB',
    cueBorder: '#EED17B',
    bar: '#E0A81E',
    halo: 'rgba(217, 155, 10, 0.13)'
  },
  violet: {
    ring: 'rgba(124, 58, 237, 0.88)',
    burst: 'rgba(139, 92, 246, 0.55)',
    border: '#CBB8FF',
    badgeText: '#5B21B6',
    dot: '#7C3AED',
    cueBg: '#F4EEFF',
    cueBorder: '#D4C2FF',
    bar: '#7C3AED',
    halo: 'rgba(124, 58, 237, 0.12)'
  }
};

interface ClickPromptPointerProps {
  stepKey: string;
  targetId?: string;
  tone: PromptTone;
  badge: string;
  headline: string;
  subtext: string;
  cue: string;
  anchorX?: number;
  pointerReady: boolean;
  pointerDelayMs: number;
  paceKey: string | null;
  nudgeKey: number;
  waitForSidebarSettle?: boolean;
}

/**
 * Ordered-choreography target outline, tapping pointer & floating prompt card.
 * Settles scroll & sidebar width FIRST -> glides with --mora-ease-out -> zero post-settle drift,
 * no per-frame DOM layout reads, and integer left/top with transform:none at rest for crisp text.
 */
const ClickPromptPointer: React.FC<ClickPromptPointerProps> = ({
  stepKey,
  targetId,
  tone,
  badge,
  headline,
  subtext,
  cue,
  anchorX = 0.65,
  pointerReady,
  pointerDelayMs,
  paceKey,
  nudgeKey,
  waitForSidebarSettle = false
}) => {
  const portalRoot = React.useContext(PortalRootContext);
  const [visible, setVisible] = useState<boolean>(false);

  const ringWrapRef = useRef<HTMLDivElement | null>(null);
  const pointerWrapRef = useRef<HTMLDivElement | null>(null);
  const cardWrapRef = useRef<HTMLDivElement | null>(null);
  const caretRef = useRef<HTMLDivElement | null>(null);

  const cachedCardHRef = useRef<number>(148);
  const currRectRef = useRef<{ top: number; left: number; width: number; height: number } | null>(
    null
  );
  const cardAnchorRef = useRef<{ x: number; y: number } | null>(null);
  const cardGlideRef = useRef<{ fromX: number; fromY: number; toX: number; toY: number } | null>(null);
  const morphRef = useRef<{
    from: { top: number; left: number; width: number; height: number };
    start: number;
    duration: number;
  } | null>(null);
  const rafRef = useRef<number | null>(null);

  const palette = TONE_STYLES[tone];

  const readEl = useCallback(() => {
    if (!targetId) return null;
    const root = portalRoot || document;
    const el = root.querySelector(`[data-quiz="${targetId}"]`) as HTMLElement | null;
    if (!el) return null;
    const r = el.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) return null;
    const inSidebar = Boolean(el.closest('aside'));
    const asideEl = inSidebar ? (root.querySelector('aside') as HTMLElement | null) : null;
    const asideLeft = asideEl ? Math.round(asideEl.getBoundingClientRect().left) : null;
    return {
      el,
      rect: {
        top: Math.round(r.top),
        left: Math.round(r.left),
        width: Math.round(r.width),
        height: Math.round(r.height)
      },
      radius: window.getComputedStyle(el).borderRadius || '16px',
      inSidebar,
      asideLeft
    };
  }, [portalRoot, targetId]);

  const commitRingAndCard = useCallback(
    (
      r: { top: number; left: number; width: number; height: number },
      radius: string,
      inSidebar: boolean,
      asideLeft: number | null
    ) => {
      const vw = Math.round(window.innerWidth);
      const vh = Math.round(window.innerHeight);
      const pad = 4;
      const snappedTop = Math.round(r.top);
      const snappedLeft = Math.round(r.left);
      const snappedW = Math.max(0, Math.round(r.width));
      const snappedH = Math.max(0, Math.round(r.height));

      if (ringWrapRef.current) {
        const rs = ringWrapRef.current.style;
        rs.transform = `translate3d(${snappedLeft - pad}px, ${snappedTop - pad}px, 0)`;
        rs.width = `${snappedW + pad * 2}px`;
        rs.height = `${snappedH + pad * 2}px`;
        rs.borderRadius =
          radius === '9999px' || radius === '54px' ? '9999px' : `calc(${radius} + 3px)`;
        rs.opacity = '1';
      }

      if (!cardWrapRef.current) return;
      const cw = Math.round(Math.min(334, vw - 24));
      const ws = cardWrapRef.current.style;
      if (ws.width !== `${cw}px`) ws.width = `${cw}px`;

      const ch = cachedCardHRef.current || 148;
      const bottom = snappedTop + snappedH;
      const cx = snappedLeft + snappedW / 2;
      const cy = snappedTop + snappedH / 2;
      const gap = 16;
      const minTop = PREVIEW_BAR_H + 54;

      let tx = Math.max(12, Math.min(vw - cw - 12, cx - cw / 2));
      let ty = bottom + gap;
      let side: 'top' | 'bottom' | 'right' = 'top';

      if (inSidebar && vw >= 1024 && asideLeft !== null) {
        tx = Math.max(12, asideLeft - cw - 16);
        ty = Math.max(minTop, Math.min(vh - ch - 16, cy - ch / 2));
        side = 'right';
      } else if (bottom + gap + ch <= vh - 12) {
        ty = bottom + gap;
        side = 'top';
      } else if (snappedTop - gap - ch >= minTop) {
        ty = snappedTop - gap - ch;
        side = 'bottom';
      } else {
        ty = Math.max(minTop, vh - ch - 14);
        side = 'bottom';
      }

      const txInt = Math.round(tx);
      const tyInt = Math.round(ty);
      ws.left = `${txInt}px`;
      ws.top = `${tyInt}px`;
      ws.transform = '';
      cardAnchorRef.current = { x: txInt, y: tyInt };

      if (caretRef.current) {
        const cs = caretRef.current.style;
        const border = `1.5px solid ${palette.border}`;
        cs.top = '';
        cs.bottom = '';
        cs.left = '';
        cs.right = '';
        cs.borderTop = 'none';
        cs.borderRight = 'none';
        cs.borderBottom = 'none';
        cs.borderLeft = 'none';

        if (side === 'right') {
          cs.display = 'block';
          cs.right = '-7px';
          cs.top = `${Math.round(Math.max(20, Math.min(ch - 20, cy - tyInt)) - 6)}px`;
          cs.borderTop = border;
          cs.borderRight = border;
        } else if (side === 'top') {
          cs.display = 'block';
          cs.top = '-7px';
          cs.left = `${Math.round(Math.max(22, Math.min(cw - 22, cx - txInt)) - 6)}px`;
          cs.borderTop = border;
          cs.borderLeft = border;
        } else {
          cs.display = 'block';
          cs.bottom = '-7px';
          cs.left = `${Math.round(Math.max(22, Math.min(cw - 22, cx - txInt)) - 6)}px`;
          cs.borderBottom = border;
          cs.borderRight = border;
        }
      }
    },
    [palette.border]
  );

  /** Write-only paint pass — zero layout reads and zero width/height/left/top writes during active rAF morph */
  const paint = useCallback(
    (
      r: { top: number; left: number; width: number; height: number },
      radius: string,
      inSidebar: boolean,
      asideLeft: number | null,
      morphProgress: number | null = null
    ) => {
      const vw = Math.round(window.innerWidth);
      const vh = Math.round(window.innerHeight);
      const snapped = {
        top: Math.round(r.top),
        left: Math.round(r.left),
        width: Math.max(0, Math.round(r.width)),
        height: Math.max(0, Math.round(r.height))
      };

      if (pointerWrapRef.current) {
        const px = Math.round(Math.max(12, Math.min(vw - 26, snapped.left + snapped.width * anchorX)));
        const py = Math.round(
          Math.max(PREVIEW_BAR_H + 8, Math.min(vh - 28, snapped.top + snapped.height * 0.62))
        );
        pointerWrapRef.current.style.transform = `translate3d(${px}px, ${py}px, 0)`;
      }

      if (morphProgress !== null && morphProgress < 1 && cardWrapRef.current && cardGlideRef.current) {
        if (ringWrapRef.current) ringWrapRef.current.style.opacity = '0';
        const g = cardGlideRef.current;
        const dx = Math.round((g.fromX - g.toX) * (1 - morphProgress));
        const dy = Math.round((g.fromY - g.toY) * (1 - morphProgress));
        cardWrapRef.current.style.transform = dx === 0 && dy === 0 ? '' : `translate3d(${dx}px, ${dy}px, 0)`;
      } else {
        cardGlideRef.current = null;
        commitRingAndCard(snapped, radius, inSidebar, asideLeft);
      }

      currRectRef.current = snapped;
    },
    [anchorX, commitRingAndCard]
  );

  useLayoutEffect(() => {
    let settleTimer: number | null = null;
    const cancel = () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      if (settleTimer !== null) {
        window.clearTimeout(settleTimer);
        settleTimer = null;
      }
    };

    if (!targetId) {
      cancel();
      setVisible(false);
      return;
    }

    const reduced = prefersReducedMotion();

    const startTracking = () => {
      const foundNow = readEl();
      if (foundNow) {
        const { el, rect } = foundNow;
        const scrollBox = el.closest('[data-scroll-container]') as HTMLElement | null;
        if (scrollBox) {
          const boxRect = scrollBox.getBoundingClientRect();
          if (rect.top < boxRect.top + 12) {
            scrollBox.scrollTop = Math.max(
              0,
              Math.round(scrollBox.scrollTop - (boxRect.top + 16 - rect.top))
            );
          } else if (rect.top + rect.height > boxRect.bottom - 12) {
            scrollBox.scrollTop = Math.round(
              scrollBox.scrollTop + rect.top + rect.height - (boxRect.bottom - 16)
            );
          }
        }
      }

      if (cardWrapRef.current) {
        const h = Math.round(cardWrapRef.current.getBoundingClientRect().height);
        if (h > 0) cachedCardHRef.current = h;
      }

      const settledNow = readEl();

      const stepFrame = (now: number): boolean => {
        const info = readEl();
        if (!info) return false;
        setVisible(true);
        const morph = morphRef.current;
        if (morph && !reduced && morph.duration > 0) {
          const rawT = Math.min(1, (now - morph.start) / morph.duration);
          const t = easeOutMora(rawT);
          paint(
            {
              top: morph.from.top + (info.rect.top - morph.from.top) * t,
              left: morph.from.left + (info.rect.left - morph.from.left) * t,
              width: morph.from.width + (info.rect.width - morph.from.width) * t,
              height: morph.from.height + (info.rect.height - morph.from.height) * t
            },
            info.radius,
            info.inSidebar,
            info.asideLeft,
            rawT < 1 ? t : null
          );
          if (rawT < 1) return true;
          morphRef.current = null;
        } else {
          morphRef.current = null;
          paint(info.rect, info.radius, info.inSidebar, info.asideLeft, null);
        }
        return false;
      };

      const tick = (now: number) => {
        if (stepFrame(now)) {
          rafRef.current = window.requestAnimationFrame(tick);
        } else {
          rafRef.current = null;
        }
      };

      if (settledNow) {
        setVisible(true);
        if (!reduced && currRectRef.current) {
          const prevAnchor = cardAnchorRef.current;
          commitRingAndCard(settledNow.rect, settledNow.radius, settledNow.inSidebar, settledNow.asideLeft);
          const nextAnchor = cardAnchorRef.current;
          if (prevAnchor && nextAnchor) {
            cardGlideRef.current = {
              fromX: prevAnchor.x,
              fromY: prevAnchor.y,
              toX: nextAnchor.x,
              toY: nextAnchor.y
            };
          }
          paint(currRectRef.current, settledNow.radius, settledNow.inSidebar, settledNow.asideLeft, 0);
          morphRef.current = {
            from: { ...currRectRef.current },
            start: performance.now(),
            duration: 240
          };
          rafRef.current = window.requestAnimationFrame(tick);
        } else {
          morphRef.current = null;
          cardGlideRef.current = null;
          paint(settledNow.rect, settledNow.radius, settledNow.inSidebar, settledNow.asideLeft, null);
        }
      }
    };

    if (waitForSidebarSettle && !reduced) {
      settleTimer = window.setTimeout(() => {
        settleTimer = null;
        startTracking();
      }, 235);
    } else {
      startTracking();
    }

    const snapScroll = () => {
      if (morphRef.current) {
        morphRef.current = null;
        cardGlideRef.current = null;
        if (rafRef.current !== null) {
          window.cancelAnimationFrame(rafRef.current);
          rafRef.current = null;
        }
      }
      const info = readEl();
      if (info) paint(info.rect, info.radius, info.inSidebar, info.asideLeft, null);
    };

    const sync = () => {
      if (cardWrapRef.current) {
        const h = Math.round(cardWrapRef.current.getBoundingClientRect().height);
        if (h > 0) cachedCardHRef.current = h;
      }
      if (settleTimer !== null) return;
      const info = readEl();
      if (info && !morphRef.current) {
        paint(info.rect, info.radius, info.inSidebar, info.asideLeft, null);
      }
    };

    window.addEventListener('wheel', snapScroll, { passive: true });
    window.addEventListener('touchmove', snapScroll, { passive: true });
    window.addEventListener('scroll', sync, { capture: true, passive: true });
    portalRoot?.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync, { passive: true });

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(sync);
      const foundEl = readEl()?.el;
      if (foundEl) ro.observe(foundEl);
      if (cardWrapRef.current) ro.observe(cardWrapRef.current);
    }

    return () => {
      cancel();
      window.removeEventListener('wheel', snapScroll);
      window.removeEventListener('touchmove', snapScroll);
      window.removeEventListener('scroll', sync, { capture: true });
      portalRoot?.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
      ro?.disconnect();
    };
  }, [targetId, stepKey, waitForSidebarSettle, readEl, paint, commitRingAndCard, portalRoot]);

  const node = (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[58] pointer-events-none transition-opacity duration-180 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
      style={{
        fontFamily:
          '"Mora Inter", "Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
      }}
    >
      {/* Pulsing highlight outline hugging the target button */}
      <div
        ref={ringWrapRef}
        className="fixed top-0 left-0 transition-opacity duration-150 ease-out"
        style={{ borderRadius: '18px' }}
      >
        <div
          className={`w-full h-full transition-opacity duration-200 ease-out ${
            pointerReady ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ borderRadius: 'inherit' }}
        >
          <div
            className="mora-ring-pulse w-full h-full"
            style={{
              borderRadius: 'inherit',
              border: `2.5px solid ${palette.ring}`,
              boxShadow: `0 0 0 4px ${palette.burst.replace(/0\.\d+\)/, '0.16)')}`
            }}
          />
        </div>
      </div>

      {/* Suggestive hovering & tapping pointer cursor */}
      <div ref={pointerWrapRef} className="fixed top-0 left-0">
        {pointerReady ? (
          <span className="mora-cursor-enter block">
            <span
              className="mora-tap-burst absolute -top-2.5 -left-2.5 w-6 h-6 rounded-full"
              style={{ border: `2.5px solid ${palette.burst}`, animationDelay: '180ms' }}
            />
            <span className="mora-pointer-tap block origin-top-left" style={{ animationDelay: '180ms' }}>
              <svg
                width="28"
                height="32"
                viewBox="0 0 28 32"
                fill="none"
                className="drop-shadow-[0_4px_10px_rgba(20,4,4,0.32)]"
              >
                <path
                  d="M3 2L23.5 15.8L14.2 17.5L18.3 26.8L14.4 28.5L10.3 19.2L3.5 25.4L3 2Z"
                  fill="#140404"
                  stroke="#FFFFFF"
                  strokeWidth="2.3"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </span>
        ) : null}
      </div>

      {/* High-contrast floating instruction card — integer left/top, transform:none at rest */}
      <div ref={cardWrapRef} data-quiz-guide-card="" className="fixed" style={{ top: '0px', left: '0px' }}>
        <div
          key={`quiz-card-${stepKey}`}
          className="mora-popup-in relative rounded-2xl bg-white p-4 sm:p-[18px] transition-colors duration-200 ease-out overflow-hidden"
          style={{
            border: `1.5px solid ${palette.border}`,
            boxShadow: `0 20px 48px rgba(20,4,4,0.2), 0 0 0 3px ${palette.halo}`
          }}
        >
          {/* GPU-composited reading-pace timing bar while this step is locked */}
          {!pointerReady && pointerDelayMs > 0 ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] overflow-hidden z-10"
              style={{ backgroundColor: palette.cueBg }}
            >
              <div
                key={paceKey ?? stepKey}
                className="mora-pace-fill h-full w-full"
                style={{
                  backgroundColor: palette.dot,
                  animationDuration: `${pointerDelayMs}ms`
                }}
              />
            </div>
          ) : null}

          <div
            ref={caretRef}
            className="absolute z-20 w-3 h-3 bg-white rotate-45 pointer-events-none"
          />
          <div
            className={`relative z-30 ${
              nudgeKey === 0
                ? ''
                : nudgeKey % 2 === 1
                  ? 'mora-nudge-shake-a'
                  : 'mora-nudge-shake-b'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-full bg-[#F3EEFF] border border-[#E6DCFF] flex items-center justify-center flex-shrink-0 overflow-hidden mt-0.5">
                <JanudaMascot
                  className="w-8 h-8 translate-y-[1px]"
                  showSparkles={false}
                  showShadow={false}
                />
              </div>
              <div className="min-w-0 flex-1">
                <span
                  className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[54px] text-[10.5px] font-bold uppercase tracking-[0.07em]"
                  style={{ backgroundColor: palette.cueBg, color: palette.badgeText }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: palette.dot }}
                  />
                  <span>{badge}</span>
                </span>
                <div className="text-[15.5px] sm:text-[16px] font-bold tracking-[-0.2px] text-[#140404] leading-snug mt-1.5">
                  {headline}
                </div>
                <p className="text-[13px] sm:text-[13.5px] text-[#374151] leading-[1.52] mt-1">
                  {subtext}
                </p>
                {cue ? (
                  <div className="mt-2.5 min-h-[26px] flex items-center">
                    {pointerReady ? (
                      <span
                        key="quiz-cue-ready"
                        className="mora-badge-pop inline-flex items-center px-3 py-0.5 rounded-[54px] text-[12px] font-semibold"
                        style={{
                          backgroundColor: palette.cueBg,
                          border: `1px solid ${palette.cueBorder}`,
                          color: palette.badgeText
                        }}
                      >
                        {cue}
                      </span>
                    ) : (
                      <span
                        key="quiz-cue-wait"
                        className="inline-flex items-center px-3 py-0.5 rounded-[54px] bg-[#F5F6F8] border border-[#E5E7EB] text-[#6B7280] text-[11.5px] font-medium"
                      >
                        Take a look…
                      </span>
                    )}
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(node, portalRoot || document.body) : node;
};

// ============================================================================
// DEMO 2 — 1:1 PRODUCTION PRACTICE WORKSPACE WALKTHROUGH + REAL MoraSelect
// ============================================================================

export const FirstTimeQuizWalkthroughDemo: React.FC<{
  onFinish?: () => void;
  onSkip?: () => void;
}> = ({ onFinish }) => {
  const [stage, setStage] = useState<QuizStage>('demo');
  const [guidedId, setGuidedId] = useState<GuidedQuizStepId>('q1-pick-wrong');
  const [readyGuideKey, setReadyGuideKey] = useState<string | null>(null);
  const [showIntro, setShowIntro] = useState<boolean>(true);
  const [introExiting, setIntroExiting] = useState<boolean>(false);
  const [doneCardVisible, setDoneCardVisible] = useState<boolean>(false);
  const [doneReady, setDoneReady] = useState<boolean>(false);
  const [nudgeKey, setNudgeKey] = useState<number>(0);

  // Active quiz state
  const [qIdx, setQIdx] = useState<number>(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [xpPop, setXpPop] = useState<boolean>(false);
  const [correctTotal, setCorrectTotal] = useState<number>(0);
  const [isFlagged, setIsFlagged] = useState<boolean>(false);
  const [soundMuted, setSoundMuted] = useState<boolean>(false);

  // Januda Ayya panel state
  const [tutorOpen, setTutorOpen] = useState<boolean>(false);
  const [tutorClosing, setTutorClosing] = useState<boolean>(false);
  const [isHintOpen, setIsHintOpen] = useState<boolean>(false);
  const [revealedHints, setRevealedHints] = useState<number>(0);
  const [hintPulseKey, setHintPulseKey] = useState<number>(0);
  const [showWalkthroughCard, setShowWalkthroughCard] = useState<boolean>(false);
  const [messages, setMessages] = useState<TutorMessage[]>([]);
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [draft, setDraft] = useState<string>('');
  const [helpWith, setHelpWith] = useState<'anything' | 'hint' | 'concept'>('anything');

  // Timer & toast state
  const [elapsedSec, setElapsedSec] = useState<number>(0);
  const [timerPaused, setTimerPaused] = useState<boolean>(false);
  const [toast, setToast] = useState<string | null>(null);

  const tutorScrollRef = useRef<HTMLDivElement | null>(null);
  const timersRef = useRef<number[]>([]);
  const toastTimerRef = useRef<number | null>(null);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      timersRef.current = timersRef.current.filter((t) => t !== id);
      fn();
    }, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  const clearScheduled = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => {
      clearScheduled();
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    };
  }, [clearScheduled]);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2200);
  }, []);

  const isDemo = stage === 'demo';
  const currentQ = DEMO_QUESTIONS[qIdx] ?? DEMO_QUESTIONS[0];
  const isCorrect = submitted && selectedId === currentQ.correctId;
  const activeGuide = GUIDED_STEPS[guidedId];
  const activeGuidePaceKey =
    isDemo && !showIntro && !tutorClosing && activeGuide.targetId ? guidedId : null;
  const guidePointerReady =
    !activeGuidePaceKey ||
    activeGuide.pointerDelayMs <= 0 ||
    readyGuideKey === activeGuidePaceKey;

  // Pause on each guided quiz step while reading-pace hairline runs (1B preserved)
  useEffect(() => {
    if (!activeGuidePaceKey || activeGuide.pointerDelayMs <= 0) return;
    const id = window.setTimeout(
      () => setReadyGuideKey(activeGuidePaceKey),
      activeGuide.pointerDelayMs
    );
    return () => window.clearTimeout(id);
  }, [activeGuidePaceKey, activeGuide.pointerDelayMs]);

  const triggerGuideNudge = useCallback(() => {
    playMoraSound('nudge');
    setNudgeKey((k) => k + 1);
  }, []);

  // Synchronously settle Januda Ayya chat scroll on content changes (eliminates delayed smooth-scroll drift!)
  useLayoutEffect(() => {
    if (!tutorOpen || !tutorScrollRef.current) return;
    tutorScrollRef.current.scrollTop = tutorScrollRef.current.scrollHeight;
  }, [tutorOpen, messages.length, isTyping, isHintOpen, revealedHints, showWalkthroughCard]);

  // Quiz timer ticks during standalone real quiz mode
  useEffect(() => {
    if (stage !== 'real' || timerPaused) return;
    const id = window.setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [stage, timerPaused]);

  const resetQuestionVisuals = useCallback(() => {
    setSelectedId(null);
    setSubmitted(false);
    setXpPop(false);
    setIsFlagged(false);
    setTutorOpen(false);
    setTutorClosing(false);
    setIsHintOpen(false);
    setRevealedHints(0);
    setShowWalkthroughCard(false);
    setMessages([]);
    setIsTyping(false);
    setDraft('');
    setHelpWith('anything');
    setDoneCardVisible(false);
    setDoneReady(false);
  }, []);

  const closeTutorSmooth = useCallback(
    (after?: () => void) => {
      if (!tutorOpen || tutorClosing) {
        after?.();
        return;
      }
      playMoraSound('tutor-close');
      setTutorClosing(true);
      schedule(() => {
        setTutorOpen(false);
        setTutorClosing(false);
        after?.();
      }, prefersReducedMotion() ? 130 : 180);
    },
    [tutorOpen, tutorClosing, schedule]
  );

  const dismissIntroSmooth = useCallback(
    (after?: () => void) => {
      setIntroExiting(true);
      schedule(() => {
        setIntroExiting(false);
        setShowIntro(false);
        after?.();
      }, prefersReducedMotion() ? 130 : 180);
    },
    [schedule]
  );

  /** Direct purposeful handoff to live quiz (zero fake percentage bar!) */
  const startRealQuiz = useCallback(() => {
    clearScheduled();
    if (onFinish) {
      onFinish();
      return;
    }
    setShowIntro(false);
    setIntroExiting(false);
    resetQuestionVisuals();
    setQIdx(0);
    setCorrectTotal(0);
    setElapsedSec(0);
    setTimerPaused(false);
    playMoraSound('step');
    setStage('real');
  }, [clearScheduled, onFinish, resetQuestionVisuals]);

  const handleReplayDemo = useCallback(() => {
    playMoraSound('tap');
    clearScheduled();
    resetQuestionVisuals();
    setQIdx(0);
    setElapsedSec(0);
    setReadyGuideKey(null);
    setGuidedId('q1-pick-wrong');
    setShowIntro(true);
    setIntroExiting(false);
    setStage('demo');
  }, [clearScheduled, resetQuestionVisuals]);

  const jumpToChapter = useCallback(
    (chapterIdx: number) => {
      playMoraSound('toggle');
      clearScheduled();
      setShowIntro(false);
      setIntroExiting(false);
      resetQuestionVisuals();
      setReadyGuideKey(null);
      setStage('demo');

      if (chapterIdx === 0) {
        setQIdx(0);
        setGuidedId('q1-pick-wrong');
      } else if (chapterIdx === 1) {
        setQIdx(0);
        setGuidedId('q1-pick-right');
      } else if (chapterIdx === 2) {
        setQIdx(1);
        setGuidedId('q2-open-hint');
      } else {
        setQIdx(1);
        setGuidedId('q2-pick-wrong');
      }
    },
    [clearScheduled, resetQuestionVisuals]
  );

  const handleSelectOption = (optId: string) => {
    if (submitted) return;
    if (isDemo && (!guidePointerReady || !['q1-pick-wrong', 'q1-pick-right', 'q2-pick-wrong'].includes(guidedId))) {
      triggerGuideNudge();
      return;
    }
    if (isDemo) {
      if (guidedId === 'q1-pick-wrong' && optId === 'A') {
        playMoraSound('tap');
        setSelectedId('A');
        setGuidedId('q1-check-wrong');
      } else if (guidedId === 'q1-pick-right' && optId === 'D') {
        playMoraSound('tap');
        setSelectedId('D');
        setGuidedId('q1-check-right');
      } else if (guidedId === 'q2-pick-wrong' && optId === 'B') {
        playMoraSound('tap');
        setSelectedId('B');
        setGuidedId('q2-check-wrong');
      } else {
        triggerGuideNudge();
      }
      return;
    }
    playMoraSound('tap');
    setSelectedId(optId);
  };

  const handleCheck = () => {
    if (!selectedId || submitted) return;
    if (
      isDemo &&
      (!guidePointerReady ||
        (guidedId !== 'q1-check-wrong' &&
          guidedId !== 'q1-check-right' &&
          guidedId !== 'q2-check-wrong'))
    ) {
      triggerGuideNudge();
      return;
    }

    const right = selectedId === currentQ.correctId;
    setSubmitted(true);
    playMoraSound(right ? 'correct' : 'wrong');

    if (right) {
      setXpPop(true);
      schedule(() => setXpPop(false), 1800);
      if (!isDemo) setCorrectTotal((c) => c + 1);
      if (isDemo && guidedId === 'q1-check-right') {
        setGuidedId('q1-open-why');
      }
    } else if (isDemo) {
      if (guidedId === 'q1-check-wrong') setGuidedId('q1-retry');
      if (guidedId === 'q2-check-wrong') setGuidedId('q2-open-help');
    }
  };

  const handleRetry = () => {
    if (isDemo && (!guidePointerReady || guidedId !== 'q1-retry')) {
      triggerGuideNudge();
      return;
    }
    playMoraSound('tap');
    setSubmitted(false);
    setSelectedId(null);
    setShowWalkthroughCard(false);
    setXpPop(false);
    if (isDemo) setGuidedId('q1-pick-right');
  };

  const handleWhyClick = () => {
    if (isDemo && (!guidePointerReady || guidedId !== 'q1-open-why')) {
      triggerGuideNudge();
      return;
    }
    playMoraSound('tutor-open');
    setTutorClosing(false);
    setTutorOpen(true);
    setShowWalkthroughCard(true);
    if (isDemo) setGuidedId('q1-continue');
  };

  const handleGetHelpClick = () => {
    if (isDemo && (!guidePointerReady || guidedId !== 'q2-open-help')) {
      triggerGuideNudge();
      return;
    }
    playMoraSound('tutor-open');
    setTutorClosing(false);
    setTutorOpen(true);
    setIsHintOpen(false);
    setShowWalkthroughCard(true);
    if (isDemo) setGuidedId('q2-ask-chip');
  };

  const handleHintClick = () => {
    if (isDemo) {
      if (!guidePointerReady || guidedId !== 'q2-open-hint') {
        triggerGuideNudge();
        return;
      }
      playMoraSound('hint');
      setTutorClosing(false);
      setTutorOpen(true);
      setIsHintOpen(true);
      setRevealedHints(1);
      setHelpWith('hint');
      setHintPulseKey((k) => k + 1);
      setGuidedId('q2-next-hint');
      return;
    }

    if (tutorOpen && isHintOpen) {
      closeTutorSmooth();
    } else {
      playMoraSound('hint');
      setTutorClosing(false);
      setTutorOpen(true);
      setIsHintOpen(true);
      if (revealedHints === 0) setRevealedHints(1);
      setHelpWith('hint');
      setHintPulseKey((k) => k + 1);
    }
  };

  const handleNextHintClick = () => {
    if (isDemo && (!guidePointerReady || guidedId !== 'q2-next-hint')) {
      triggerGuideNudge();
      return;
    }
    playMoraSound('hint');
    setRevealedHints((n) => Math.min(currentQ.hints.length, n + 1));
    if (isDemo) setGuidedId('q2-close-tutor');
  };

  const handleCloseTutorClick = () => {
    if (isDemo) {
      if (!guidePointerReady || guidedId !== 'q2-close-tutor') {
        triggerGuideNudge();
        return;
      }
      closeTutorSmooth(() => setGuidedId('q2-pick-wrong'));
      return;
    }
    closeTutorSmooth();
  };

  const handleContinue = () => {
    if (isDemo) {
      if (!guidePointerReady || guidedId !== 'q1-continue') {
        triggerGuideNudge();
        return;
      }
      playMoraSound('step');
      resetQuestionVisuals();
      setQIdx(1);
      setGuidedId('q2-open-hint');
      return;
    }

    if (qIdx + 1 >= DEMO_QUESTIONS.length) {
      playMoraSound('complete');
      setStage('finished');
      return;
    }
    playMoraSound('step');
    resetQuestionVisuals();
    setQIdx((i) => i + 1);
  };

  const handleAskPrompt = (promptText: string, isWhyNotChip = false) => {
    const trimmed = promptText.trim();
    if (!trimmed || isTyping) return;
    if (isDemo && (!guidePointerReady || !(guidedId === 'q2-ask-chip' && isWhyNotChip))) {
      triggerGuideNudge();
      return;
    }

    const lower = trimmed.toLowerCase();
    let reply = currentQ.walkthrough;
    if (isWhyNotChip || lower.includes('why not') || lower.includes('my choice')) {
      reply = currentQ.wrongChoiceReply;
    } else if (lower.includes('simpler') || lower.includes('simple') || lower.includes('easy')) {
      reply = currentQ.simplerReply;
    } else if (lower.includes('correct') || lower.includes('why is')) {
      reply = currentQ.whyCorrectReply;
    }

    playMoraSound('send');
    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, sender: 'user', text: trimmed }]);
    setIsTyping(true);
    if (isDemo) setGuidedId('q2-typing');

    schedule(() => {
      setIsTyping(false);
      playMoraSound('receive', { fromTimer: true });
      setMessages((prev) => [...prev, { id: `t-${Date.now()}`, sender: 'tutor', text: reply }]);
      if (isDemo) {
        setDoneReady(false);
        setGuidedId('q2-done');
        schedule(() => {
          setDoneReady(true);
        }, 3000);
        schedule(() => {
          playMoraSound('complete', { fromTimer: true });
          setDoneCardVisible(true);
        }, 5400);
      }
    }, 800);
  };

  // Keyboard shortcuts during standalone real quiz mode (zero animation on keyboard actions)
  useEffect(() => {
    if (stage !== 'real') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      const key = e.key.toLowerCase();
      if (!submitted && ['1', '2', '3', '4', '5'].includes(key)) {
        const opt = currentQ.options[Number(key) - 1];
        if (opt) {
          playMoraSound('tap');
          setSelectedId(opt.id);
        }
      } else if (key === 'h') {
        handleHintClick();
      } else if (key === 'f') {
        playMoraSound('flag');
        setIsFlagged((f) => !f);
      } else if (key === 'enter') {
        if (!submitted && selectedId) {
          e.preventDefault();
          handleCheck();
        } else if (submitted) {
          e.preventDefault();
          handleContinue();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const progressRatio = Math.max(
    0.08,
    Math.min(1, (qIdx + (submitted && isCorrect ? 1 : 0.2)) / DEMO_QUESTIONS.length)
  );

  if (stage === 'finished') {
    const scorePct = Math.round((correctTotal / DEMO_QUESTIONS.length) * 100);
    return (
      <div className="mora-page-fade h-dvh bg-white flex items-center justify-center p-6">
        <div className="mora-modal-arrive w-full max-w-[440px] rounded-[28px] border border-[#EAECEF] bg-white p-8 text-center space-y-5 shadow-[0_18px_48px_rgba(20,4,4,0.06)]">
          <div className="flex justify-center">
            <JanudaMascot className="w-[82px] h-[82px]" happy waving />
          </div>
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[54px] bg-[#EAFAEE] text-[#008A5E] text-xs font-bold">
              +{correctTotal * 15} XP
            </span>
            <h2 className="mt-3 text-[26px] font-bold tracking-[-0.6px] text-[#140404]">
              Quiz complete — {scorePct}%
            </h2>
            <p className="mt-1 text-sm text-[rgba(20,4,4,0.55)]">
              You scored {correctTotal} out of {DEMO_QUESTIONS.length} in {formatTime(elapsedSec)}.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2.5 pt-2">
            <button
              type="button"
              onClick={handleReplayDemo}
              className="h-11 rounded-[54px] border border-[#E2E4E9] hover:border-[#140404] active:scale-[0.97] text-sm font-semibold text-[#140404] cursor-pointer transition-[border-color,transform,scale] duration-150"
            >
              Replay demo
            </button>
            <button
              type="button"
              onClick={startRealQuiz}
              className="h-11 rounded-[54px] bg-[#140404] hover:bg-[#231414] active:scale-[0.97] text-white text-sm font-semibold cursor-pointer transition-[background-color,transform,scale] duration-150"
            >
              Retry quiz
            </button>
          </div>
        </div>
      </div>
    );
  }

  const cardBorderClass = submitted
    ? isCorrect
      ? 'border-[#86DFAA] shadow-[0_0_0_2px_rgba(30,168,70,0.08)]'
      : 'border-[#F3D27A] shadow-[0_0_0_2px_rgba(245,158,11,0.08)]'
    : 'border-[#ECEEF1]';

  return (
    <div className="h-dvh overflow-hidden bg-white text-[#140404] flex flex-col relative">
      {/* Opening Instruction Pop-Up */}
      {isDemo && showIntro ? (
        <div
          className={`${
            introExiting ? 'mora-backdrop-out pointer-events-none' : 'mora-backdrop-in'
          } fixed inset-0 z-[65] backdrop-blur-[5px] flex items-center justify-center p-4`}
          style={{ backgroundColor: 'rgba(20, 4, 4, 0.34)' }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="quiz-demo-intro-title"
            className={`${
              introExiting ? 'mora-modal-exit' : 'mora-modal-arrive'
            } w-full max-w-[448px] rounded-[30px] bg-white border border-[rgba(20,4,4,0.08)] shadow-[0_26px_68px_rgba(20,4,4,0.2)] px-7 sm:px-9 pt-8 pb-7 text-center`}
          >
            <div className="flex justify-center mb-3">
              <div className="w-16 h-16 rounded-full bg-[#F5F0FF] border border-[#E5DAFF] flex items-center justify-center">
                <JanudaMascot className="w-14 h-14 translate-y-[2px]" showShadow={false} happy waving />
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[54px] bg-[#EAFAEE] border border-[#C6EED2] text-[#008A5E] text-[10.5px] font-bold uppercase tracking-[0.08em]">
              Quiz walkthrough
            </span>

            <h2
              id="quiz-demo-intro-title"
              className="mt-3 text-[23px] sm:text-[26px] font-bold tracking-[-0.6px] leading-[1.18] text-[#140404]"
            >
              Preview the quiz workspace
            </h2>

            <p className="mt-2.5 text-[14.5px] leading-[1.62] text-[rgba(20,4,4,0.68)] max-w-[356px] mx-auto">
              Follow a brief guided walkthrough of answer verification, official explanations,
              progressive hints, and study tutor support.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  playMoraSound('step');
                  dismissIntroSmooth();
                }}
                className="group w-full sm:w-auto px-6 h-11 rounded-[54px] bg-[#140404] hover:bg-[#231414] active:scale-[0.97] text-white text-[13.5px] font-semibold inline-flex items-center justify-center gap-2 shadow-[0_8px_20px_rgba(20,4,4,0.14)] cursor-pointer transition-[background-color,transform,scale] duration-150"
              >
                <span>Start guide</span>
                <ArrowRight className="w-4 h-4 text-[#2ac852] transition-[transform,translate] duration-150 group-hover:translate-x-0.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  playMoraSound('tap');
                  dismissIntroSmooth(startRealQuiz);
                }}
                className="w-full sm:w-auto px-5 h-11 rounded-[54px] bg-white border border-[#E5E7EB] hover:border-[#140404] active:scale-[0.97] text-[13px] font-medium text-[rgba(20,4,4,0.68)] hover:text-[#140404] cursor-pointer transition-[border-color,color,transform,scale] duration-150"
              >
                Skip to quiz
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {/* Floating Instruction Pop-Up + Suggestive Click Pointer */}
      {isDemo ? (
        <ClickPromptPointer
          stepKey={guidedId}
          targetId={!showIntro ? activeGuide.targetId : undefined}
          tone={activeGuide.tone}
          badge={activeGuide.badge}
          headline={activeGuide.headline}
          subtext={activeGuide.subtext}
          cue={activeGuide.cue}
          anchorX={activeGuide.anchorX}
          pointerReady={guidePointerReady}
          pointerDelayMs={activeGuide.pointerDelayMs}
          paceKey={activeGuidePaceKey}
          nudgeKey={nudgeKey}
          waitForSidebarSettle={activeGuide.waitForSidebarSettle}
        />
      ) : null}

      {/* Flex-centered Feedback Toast (transform:none at rest) */}
      {toast ? (
        <div className="fixed inset-x-0 bottom-24 z-[65] flex justify-center pointer-events-none px-4">
          <div className="mora-toast pl-2 pr-4 py-2 rounded-[54px] bg-white text-[#140404] text-xs font-semibold shadow-[0_10px_28px_rgba(20,4,4,0.12)] border border-[rgba(20,4,4,0.08)] flex items-center gap-2 whitespace-nowrap">
            <span className="w-5 h-5 rounded-full bg-[#EAFAEE] text-[#008A5E] flex items-center justify-center">
              <Check className="w-3 h-3 stroke-[3]" />
            </span>
            <span>{toast}</span>
          </div>
        </div>
      ) : null}

      {/* Interactive Chapter Stepper Bar (shown only during Demo 2) */}
      {isDemo ? (
        <div className="flex-shrink-0 bg-[#FAFAFB] border-b border-[#ECEEF1] px-3 sm:px-5 py-2 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto min-w-0 py-0.5">
            {DEMO_CHAPTERS.map((chap, idx) => {
              const isCurrent = idx === activeGuide.chapter && guidedId !== 'q2-done';
              const isDone = idx < activeGuide.chapter || guidedId === 'q2-done';
              return (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => jumpToChapter(idx)}
                  className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-[54px] text-[11.5px] font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap flex-shrink-0 ${
                    isCurrent
                      ? 'bg-[#140404] text-white'
                      : isDone
                        ? 'bg-[#EAFAEE] text-[#008A5E] hover:bg-[#DCF5E3]'
                        : 'bg-white border border-[#E5E7EB] text-[rgba(20,4,4,0.56)] hover:text-[#140404]'
                  }`}
                >
                  <span className="tabular-nums text-[10.5px]">{isDone ? '✓' : idx + 1}</span>
                  <span className={isCurrent ? 'inline' : 'hidden sm:inline'}>{chap.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              playMoraSound('tap');
              startRealQuiz();
            }}
            className="px-3 py-1 rounded-[54px] bg-white border border-[#DCDFE5] hover:border-[#140404] active:scale-[0.97] text-[#140404] text-[11.5px] font-semibold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap flex-shrink-0 transition-[border-color,color,transform,scale] duration-150"
          >
            <span>Skip to quiz</span>
            <ArrowRight className="w-3 h-3 text-[#1EA846]" />
          </button>
        </div>
      ) : null}

      {/* 1:1 Production Studio Header Bar (matches QuestionPlayerView StudioHeaderBar) */}
      <header className="flex-shrink-0 bg-white border-b border-[#ECEEF1]">
        <div className="h-14 px-2.5 sm:px-6 flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-1 sm:gap-2.5 flex-1 min-w-0 max-w-[430px]">
            <button
              type="button"
              onClick={() => {
                playMoraSound('tap');
                startRealQuiz();
              }}
              aria-label="Exit session"
              title="Exit session"
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-[#E5E7EB] hover:border-[#140404] text-[#4B5563] hover:text-[#140404] flex items-center justify-center text-base sm:text-lg leading-none flex-shrink-0 cursor-pointer transition-colors duration-150"
            >
              ×
            </button>

            <button
              type="button"
              disabled
              aria-label="Previous question"
              className="w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-[#D1D5DB] cursor-not-allowed flex-shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>

            {/* GPU scaleX progress bar (zero layout width changes) */}
            <div className="relative h-2.5 flex-1 min-w-[40px] sm:min-w-[80px] rounded-full bg-[#E5E7EB] overflow-hidden p-[1px]">
              <div
                className="h-full w-full rounded-full bg-[#1EA846] origin-left transition-transform duration-280 ease-out"
                style={{ transform: `scaleX(${progressRatio})` }}
              />
            </div>

            <button
              type="button"
              disabled={isDemo}
              onClick={handleContinue}
              aria-label="Next question"
              className="w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-[#4B5563] hover:text-[#140404] disabled:opacity-40 cursor-pointer flex-shrink-0 transition-colors duration-150"
            >
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
          </div>

          <div className="flex items-center justify-end gap-1.5 sm:gap-2 flex-shrink-0">
            <span className="text-[12px] sm:text-[12.5px] font-medium text-[#374151] tabular-nums">
              {formatTime(elapsedSec)}
            </span>
            <button
              type="button"
              disabled={isDemo}
              onClick={() => {
                playMoraSound('tap');
                setTimerPaused((p) => !p);
              }}
              className="hidden sm:inline-flex items-center h-7 px-2.5 rounded-lg border border-[#E5E7EB] text-[11.5px] font-medium text-[#140404] disabled:opacity-60 cursor-pointer whitespace-nowrap transition-colors duration-150"
            >
              {timerPaused ? 'Resume' : 'Pause'}
            </button>
            <button
              type="button"
              aria-label={soundMuted ? 'Unmute sounds' : 'Mute sounds'}
              aria-pressed={!soundMuted}
              onClick={() => {
                const nextMuted = !soundMuted;
                setSoundMuted(nextMuted);
                setMoraSoundMuted(nextMuted);
                if (!nextMuted) playMoraSound('tap');
              }}
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-[#E5E7EB] hover:border-[#140404] flex items-center justify-center text-[#374151] hover:text-[#140404] cursor-pointer transition-colors duration-150 flex-shrink-0"
            >
              {soundMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              disabled={isDemo}
              onClick={() => notify('Question Map jumps across any question or flag')}
              className="h-7 sm:h-8 px-2 sm:px-2.5 rounded-full border border-[#E5E7EB] bg-[#FAFAFB] text-[11.5px] sm:text-[12px] font-semibold text-[#374151] inline-flex items-center gap-1 sm:gap-1.5 tabular-nums whitespace-nowrap disabled:opacity-80"
            >
              <LayoutGrid className="w-3.5 h-3.5 text-[#6B7280]" />
              <span>
                {qIdx + 1} / {isDemo ? 20 : DEMO_QUESTIONS.length}
              </span>
            </button>
          </div>
        </div>

        {/* Production Calm Subject Subheader (CALM_MODULE_PALETTES.materials) */}
        <div className="px-3.5 sm:px-6 py-2 border-t border-[#F3F4F6] bg-[#FCFCFD] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className="px-2.5 py-0.5 rounded-full text-[11.5px] font-semibold whitespace-nowrap flex-shrink-0"
              style={{
                backgroundColor: '#ECFDF3',
                color: '#166534',
                border: '1px solid #BDECCF'
              }}
            >
              MT1022 · Material Science
            </span>
            <span className="text-[12px] font-medium text-[#6B7280] truncate">
              Topic Mastery · {currentQ.topic}
            </span>
          </div>
          {stage === 'real' ? (
            <button
              type="button"
              onClick={handleReplayDemo}
              className="text-xs font-medium text-[rgba(20,4,4,0.52)] hover:text-[#140404] inline-flex items-center gap-1 cursor-pointer whitespace-nowrap transition-colors duration-150"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Watch demo</span>
            </button>
          ) : null}
        </div>
      </header>

      {/* Main Split Workspace: Production Question Card + Docked Januda Ayya Side Panel */}
      <div className="flex-1 flex min-h-0 relative overflow-hidden">
        <div className="flex-1 flex flex-col min-w-0 min-h-0 relative">
          {/* Flex-centered +15 XP badge (transform:none at rest) */}
          {xpPop ? (
            <div className="absolute inset-x-0 top-2.5 z-20 flex justify-center pointer-events-none">
              <div className="mora-xp-pop px-3 py-1 rounded-[54px] bg-[#1EA846] text-white text-[11.5px] font-bold shadow-[0_6px_16px_rgba(30,168,70,0.28)] whitespace-nowrap">
                +15 XP ✓
              </div>
            </div>
          ) : null}

          <main
            data-scroll-container="quiz"
            className="mora-thin-scroll flex-1 overflow-y-auto px-4 sm:px-6 pt-6 pb-32 flex items-start justify-center"
          >
            <article
              className={`w-full max-w-[660px] rounded-[24px] bg-white border p-5 sm:p-7 ${cardBorderClass}`}
            >
              {/* Production Practice Meta Row: Q# + Unit + Year + Flag */}
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="px-2.5 py-1 rounded-full bg-[#F4F4F5] border border-[#E4E4E7] text-[11.5px] font-bold text-[#27272A] tabular-nums">
                    Q{qIdx + 1}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#ECFDF3] border border-[#BDECCF] text-[11.5px] font-semibold text-[#166534]">
                    {currentQ.topic}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-[#F8F9FA] border border-[#E5E7EB] text-[11.5px] font-semibold text-[#4B5563] tabular-nums">
                    {currentQ.year}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (isDemo) {
                      triggerGuideNudge();
                      return;
                    }
                    playMoraSound('flag');
                    setIsFlagged((f) => !f);
                  }}
                  aria-pressed={isFlagged}
                  className={`h-8 px-3 rounded-[54px] border text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors duration-150 ${
                    isFlagged
                      ? 'bg-[#FFFBEB] border-[#E8C55A] text-[#8F6000]'
                      : 'bg-white border-[#E5E7EB] hover:border-[#140404] text-[#374151]'
                  }`}
                >
                  <Flag className={`w-3.5 h-3.5 ${isFlagged ? 'fill-current' : ''}`} />
                  <span>{isFlagged ? 'Flagged' : 'Flag'}</span>
                </button>
              </div>

              {/* Prompt */}
              <h1 className="mt-5 text-[17px] sm:text-[18.5px] font-semibold tracking-[-0.25px] leading-[1.45] text-[#140404]">
                {currentQ.prompt}
              </h1>

              {/* Production-Parity Option Cards: simultaneous 1-frame Check verdict reveal (transition-none when graded) */}
              <div className="mt-5 space-y-2.5" role="radiogroup" aria-label="Answer choices">
                {currentQ.options.map((opt) => {
                  const selected = selectedId === opt.id;
                  const right = opt.id === currentQ.correctId;

                  let rowCls =
                    'bg-white border-[#E5E7EB] hover:border-[#008A5E]/55 text-[#140404]';
                  let keyCls = 'bg-[#F8F9FA] border-[#E5E7EB] text-[#4B5563]';

                  if (submitted) {
                    if (right) {
                      rowCls = 'bg-[#EEFBF2] border-[#1EA846] text-[#0F5132]';
                      keyCls = 'bg-[#1EA846] border-[#1EA846] text-white';
                    } else if (selected) {
                      rowCls = 'bg-[#FFFBF0] border-[#EAB308] text-[#784900]';
                      keyCls = 'bg-[#EAB308] border-[#EAB308] text-white';
                    } else {
                      rowCls = 'bg-white border-[#ECEEF1] text-[rgba(20,4,4,0.48)]';
                      keyCls = 'bg-[#F8F9FA] border-[#ECEEF1] text-[rgba(20,4,4,0.38)]';
                    }
                  } else if (selected) {
                    rowCls =
                      'bg-[#EAFAEE] border-[#008A5E] text-[#140404] shadow-[0_2px_0_#008A5E]';
                    keyCls = 'bg-[#008A5E] border-[#008A5E] text-white';
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      data-quiz={`opt-${opt.id}`}
                      aria-pressed={selected}
                      disabled={submitted}
                      onClick={() => handleSelectOption(opt.id)}
                      className={`w-full rounded-2xl border px-3.5 sm:px-4 py-3 flex items-center justify-between gap-3 text-left ${
                        submitted
                          ? 'cursor-default transition-none'
                          : 'cursor-pointer active:scale-[0.985] transition-[background-color,border-color,color,transform,scale] duration-150'
                      } ${rowCls}`}
                    >
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <span
                          className={`w-6 h-6 rounded-md border text-[11.5px] font-bold flex items-center justify-center flex-shrink-0 ${
                            submitted ? 'transition-none' : 'transition-colors duration-150'
                          } ${keyCls}`}
                        >
                          {opt.id}
                        </span>
                        <span className="text-[13.5px] sm:text-[14px] font-medium leading-snug">
                          {opt.label}
                        </span>
                      </div>

                      {submitted && right ? (
                        <span className="text-[11px] font-semibold text-[#008A5E] whitespace-nowrap flex-shrink-0">
                          ✓ Correct
                        </span>
                      ) : null}
                      {submitted && selected && !right ? (
                        <span className="text-[11px] font-semibold text-[#9A6700] whitespace-nowrap flex-shrink-0">
                          × Your choice
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </article>
          </main>

          {/* Flex-centered status pill while Januda Ayya replies */}
          {isDemo && guidedId === 'q2-typing' ? (
            <div className="absolute inset-x-0 bottom-[86px] z-30 flex justify-center pointer-events-none px-4">
              <div className="mora-popup-in rounded-[54px] bg-white border border-[#D4C2FF] shadow-[0_14px_34px_rgba(124,58,237,0.16)] px-5 py-2.5 inline-flex items-center gap-2 text-[13px] font-semibold text-[#5B21B6] whitespace-nowrap">
                <span className="w-2 h-2 rounded-full bg-[#7C3AED] mora-ring-pulse" />
                <span>Januda Ayya is replying…</span>
              </div>
            </div>
          ) : null}

          {/* Enforced reading-pause prompt after tutor reply before Finish unlocks (1B preserved) */}
          {isDemo && guidedId === 'q2-done' && !doneCardVisible ? (
            <div className="absolute inset-x-0 bottom-[86px] z-30 flex justify-center pointer-events-none px-4">
              <div className="mora-popup-in pointer-events-auto relative rounded-[54px] bg-white border border-[#9CE2B7] shadow-[0_14px_36px_rgba(20,4,4,0.16)] pl-4 pr-2 py-1.5 inline-flex items-center gap-3 whitespace-nowrap overflow-hidden">
                {!doneReady ? (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] overflow-hidden bg-[#EAFAEE]"
                  >
                    <div
                      className="mora-pace-fill h-full w-full bg-[#1EA846]"
                      style={{ animationDuration: '3000ms' }}
                    />
                  </div>
                ) : null}
                <span className="w-2 h-2 rounded-full bg-[#1EA846] flex-shrink-0" />
                <span className="text-[13px] font-semibold text-[#140404]">
                  Review the tutor response
                </span>
                <button
                  type="button"
                  disabled={!doneReady}
                  aria-disabled={!doneReady}
                  onClick={() => {
                    if (!doneReady) return;
                    clearScheduled();
                    playMoraSound('complete');
                    setDoneCardVisible(true);
                  }}
                  className={`px-3 py-1 rounded-[54px] text-[12px] font-semibold inline-flex items-center gap-1 transition-[background-color,color,transform,scale] duration-150 ${
                    doneReady
                      ? 'mora-btn-ready bg-[#140404] hover:bg-[#231414] active:scale-[0.97] text-white cursor-pointer'
                      : 'bg-[#F3F4F6] border border-[#E5E7EB] text-[#9CA3AF] cursor-not-allowed'
                  }`}
                >
                  <span>Finish</span>
                  <ArrowRight className={`w-3 h-3 ${doneReady ? 'text-[#2ac852]' : 'text-[#9CA3AF]'}`} />
                </button>
              </div>
            </div>
          ) : null}

          {/* Production-Parity Bottom Quiz Action Footer */}
          <footer className="flex-shrink-0 border-t border-[#ECEEF1] bg-white px-3 sm:px-5 min-h-[72px] py-2.5 flex items-center justify-center relative">
            <div className="hidden xl:flex flex-col leading-tight absolute left-5 max-w-[168px]">
              {submitted ? (
                isCorrect ? (
                  <div key="lbl-ok" className="mora-page-fade flex flex-col">
                    <span className="text-[12.5px] font-bold text-[#008A5E]">Correct</span>
                    <span className="text-[11px] text-[rgba(20,4,4,0.5)]">Nice work!</span>
                  </div>
                ) : (
                  <div key="lbl-no" className="mora-page-fade flex flex-col">
                    <span className="text-[12.5px] font-bold text-[#9A6700]">Not quite</span>
                    <span className="text-[11px] text-[rgba(20,4,4,0.5)]">
                      Review the explanation or try again.
                    </span>
                  </div>
                )
              ) : stage === 'real' ? (
                <span className="mora-page-fade inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#008A5E]">
                  <span className="w-2 h-2 rounded-full bg-[#1EA846]" />
                  <span>Live quiz</span>
                </span>
              ) : null}
            </div>

            {!submitted ? (
              <div key="bar-idle" className="mora-page-fade flex items-center justify-center gap-2 sm:gap-2.5">
                <button
                  type="button"
                  data-quiz="btn-hint"
                  onClick={handleHintClick}
                  className={`h-11 px-4 rounded-[54px] border text-[13px] sm:text-[13.5px] font-semibold inline-flex items-center gap-1.5 transition-[background-color,border-color,color,transform,scale] duration-150 cursor-pointer whitespace-nowrap flex-shrink-0 active:scale-[0.97] ${
                    tutorOpen && isHintOpen
                      ? 'bg-[#FFFBEB] border-[#E8C55A] text-[#8F6000] shadow-[0_2px_10px_rgba(183,137,0,0.12)]'
                      : 'bg-[#FFFDF5] border-[#F1D88B] hover:bg-[#FFFBEB] text-[#8F6000]'
                  }`}
                >
                  <Lightbulb className="w-4 h-4 stroke-[2.2] text-[#C2820A] fill-[#FEF08A]" />
                  <span>Hint</span>
                  {revealedHints > 0 ? (
                    <span className="text-[10.5px] font-bold tabular-nums px-1.5 py-0.5 rounded-full bg-[#FEF0B8] text-[#8F6000] leading-none">
                      {revealedHints}/{currentQ.hints.length}
                    </span>
                  ) : null}
                </button>

                <button
                  type="button"
                  data-quiz="btn-check"
                  disabled={!selectedId}
                  onClick={handleCheck}
                  className={`h-11 min-w-[132px] sm:min-w-[160px] px-6 rounded-[54px] text-[13.5px] sm:text-[14px] font-semibold transition-[background-color,color,transform,scale] duration-150 whitespace-nowrap flex-shrink-0 ${
                    selectedId
                      ? 'bg-[#140404] hover:bg-[#231414] text-white cursor-pointer active:scale-[0.97]'
                      : 'bg-[#EEF0F3] text-[#6B7280] cursor-not-allowed'
                  }`}
                >
                  Check
                </button>
              </div>
            ) : isCorrect ? (
              <div key="bar-ok" className="mora-page-fade flex items-center justify-center gap-2 sm:gap-2.5">
                <button
                  type="button"
                  data-quiz="btn-why"
                  onClick={handleWhyClick}
                  className="h-11 px-4 sm:px-5 rounded-[54px] border border-[#E5E7EB] hover:border-[#140404] bg-white text-[13px] sm:text-[13.5px] font-semibold text-[#140404] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap flex-shrink-0 active:scale-[0.97] transition-[border-color,color,transform,scale] duration-150"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#7C3AED] flex-shrink-0" />
                  <span>Why?</span>
                </button>
                <button
                  type="button"
                  data-quiz="btn-continue"
                  onClick={handleContinue}
                  className="h-11 px-6 rounded-[54px] bg-[#28CC75] hover:bg-[#22BA69] text-[#14532D] shadow-[inset_0_-3px_0_#1FA85E] text-[13.5px] font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap flex-shrink-0 active:scale-[0.97] transition-[background-color,transform,scale] duration-150"
                >
                  <span>{qIdx + 1 >= DEMO_QUESTIONS.length ? 'Finish' : 'Continue'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div key="bar-no" className="mora-page-fade flex items-center justify-center gap-2 sm:gap-2.5">
                <button
                  type="button"
                  data-quiz="btn-get-help"
                  onClick={handleGetHelpClick}
                  className="h-10 sm:h-11 px-3.5 sm:px-4 rounded-[54px] border border-[#E5E7EB] hover:border-[#140404] bg-white text-[12.5px] sm:text-[13px] font-semibold text-[#140404] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap flex-shrink-0 active:scale-[0.97] transition-[border-color,color,transform,scale] duration-150"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#7C3AED] flex-shrink-0" />
                  <span>Get help</span>
                </button>
                <button
                  type="button"
                  data-quiz="btn-retry"
                  onClick={handleRetry}
                  className="h-10 sm:h-11 px-4 sm:px-5 rounded-[54px] bg-[#FFC800] hover:bg-[#F2BC00] text-[#140404] shadow-[inset_0_-3px_0_#D99B00] text-[12.5px] sm:text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap flex-shrink-0 active:scale-[0.97] transition-[background-color,transform,scale] duration-150"
                >
                  <RotateCcw className="w-3.5 h-3.5 stroke-[2.3] flex-shrink-0" />
                  <span>Try again</span>
                </button>
                <button
                  type="button"
                  data-quiz="btn-continue"
                  onClick={handleContinue}
                  className="h-10 sm:h-11 px-3.5 sm:px-4 rounded-[54px] border border-[#E5E7EB] hover:border-[#140404] bg-white text-[12.5px] sm:text-[13px] font-semibold text-[#140404] inline-flex items-center gap-1 cursor-pointer whitespace-nowrap flex-shrink-0 active:scale-[0.97] transition-[border-color,color,transform,scale] duration-150"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-3.5 h-3.5 flex-shrink-0" />
                </button>
              </div>
            )}
          </footer>

          {/* Stationary Hit-Box Corner Mascot Launcher when panel is closed */}
          {!tutorOpen ? (
            <button
              type="button"
              onClick={() => {
                if (isDemo) {
                  triggerGuideNudge();
                  return;
                }
                playMoraSound('tutor-open');
                setTutorOpen(true);
              }}
              aria-label="Open Januda Ayya"
              className="group mora-popup-in absolute bottom-[84px] right-4 z-10 p-1 cursor-pointer"
            >
              <span className="block transition-[transform,translate,scale] duration-180 ease-out group-hover:-translate-y-1 group-active:scale-[0.96]">
                <JanudaMascot className="w-[54px] h-[54px] drop-shadow-[0_6px_14px_rgba(124,58,237,0.22)]" />
              </span>
            </button>
          ) : null}
        </div>

        {/* ===============================================================
            JANUDA AYYA DOCKED STUDY TUTOR PANEL (UNIFIED CHAT STREAM + MoraSelect)
        =============================================================== */}
        {tutorOpen ? (
          <aside
            className={`${
              tutorClosing ? 'mora-tutor-out' : 'mora-tutor-in'
            } fixed top-0 bottom-[72px] right-0 z-40 w-[92vw] max-w-[364px] lg:static lg:bottom-auto lg:top-auto lg:w-[336px] xl:w-[376px] lg:flex-shrink-0 bg-white border-l border-b lg:border-b-0 border-[#ECEEF1] shadow-[-16px_0_40px_rgba(20,4,4,0.12)] lg:shadow-none flex flex-col min-h-0`}
          >
            <div className="flex-shrink-0 h-[56px] px-4 border-b border-[#ECEEF1] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-full bg-[#F3EEFF] border border-[#E8DFFF] flex items-center justify-center flex-shrink-0 overflow-hidden">
                  <JanudaMascot
                    className="w-7 h-7 translate-y-[1px]"
                    showSparkles={false}
                    showShadow={false}
                  />
                </div>
                <div className="leading-tight min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[13.5px] font-semibold text-[#140404] truncate">
                      Januda Ayya
                    </span>
                    <span className="w-2 h-2 rounded-full bg-[#1EA846] flex-shrink-0" />
                  </div>
                  <div className="text-[11px] text-[#6B7280]">
                    {currentQ.topic} &middot; Q{qIdx + 1}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-0.5 flex-shrink-0">
                <button
                  type="button"
                  onClick={handleCloseTutorClick}
                  aria-label="Minimize"
                  className="w-7 h-7 rounded-full hover:bg-[#F3F4F6] flex items-center justify-center text-[#6B7280] cursor-pointer transition-colors duration-150"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  data-quiz="btn-close-tutor"
                  onClick={handleCloseTutorClick}
                  aria-label="Close Januda Ayya"
                  className="w-7 h-7 rounded-full hover:bg-[#F3F4F6] flex items-center justify-center text-[#6B7280] cursor-pointer transition-colors duration-150"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div
              ref={tutorScrollRef}
              data-scroll-container="tutor"
              className="mora-thin-scroll flex-1 overflow-y-auto px-3.5 py-3.5 space-y-3 bg-white flex flex-col"
            >
              {/* Greeting Bubble */}
              <div
                data-msg-id="greeting"
                className="flex-shrink-0 mora-step-up rounded-2xl rounded-bl-md bg-[#F8F9FA] border border-[#ECEEF1] px-3.5 py-2.5 text-[12.5px] leading-[1.58] text-[#140404]"
              >
                Ask a question about this concept, review the official explanation, or unlock
                progressive hints step by step.
              </div>

              {/* Progressive Hint Card */}
              {isHintOpen && revealedHints > 0 ? (
                <div data-msg-id="hint-stream" className="flex-shrink-0 space-y-1">
                  <div className="mora-page-fade flex items-center gap-1.5 px-1 text-[11px] font-semibold text-[#9A6700]">
                    <Lightbulb className="w-3.5 h-3.5 text-[#C2820A] fill-[#FEF08A]" />
                    <span>Januda Ayya &middot; Hint</span>
                  </div>
                  <div
                    key={hintPulseKey}
                    className="mora-hint-arrive rounded-2xl bg-white border border-[#F1D88B] shadow-[0_6px_20px_rgba(183,137,0,0.09)] overflow-hidden"
                  >
                    <div className="px-3.5 py-2 bg-[#FFFDF5] border-b border-[#F5EED6] flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-[12px] font-semibold text-[#140404] whitespace-nowrap">
                          Hint {revealedHints} of {currentQ.hints.length}
                        </span>
                        <span className="flex items-center gap-1">
                          {currentQ.hints.map((h, i) => (
                            <span
                              key={h.id}
                              className={`h-1.5 rounded-full transition-colors duration-200 ${
                                i < revealedHints ? 'w-3.5 bg-[#E0A81E]' : 'w-1.5 bg-[#EFE9D5]'
                              }`}
                            />
                          ))}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          if (isDemo) {
                            triggerGuideNudge();
                            return;
                          }
                          playMoraSound('tap');
                          setIsHintOpen(false);
                        }}
                        aria-label="Hide hint"
                        className="text-[#9A6700]/65 hover:text-[#8F6000] cursor-pointer flex-shrink-0 transition-colors duration-150"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <ol className="divide-y divide-[#F6F2E4] px-3.5">
                      {currentQ.hints.slice(0, revealedHints).map((h, i) => (
                        <li
                          key={h.id}
                          className="mora-step-up py-2.5 flex items-start gap-2.5 text-[12.5px] leading-[1.55] text-[rgba(20,4,4,0.8)]"
                        >
                          <span className="mt-0.5 w-5 h-5 rounded-full bg-[#FFFBEB] border border-[#F1D88B] text-[#9A6700] text-[10px] font-bold flex items-center justify-center flex-shrink-0">
                            {i + 1}
                          </span>
                          <div className="min-w-0">
                            <div className="text-[11px] font-semibold text-[#8F6000]">
                              {h.title}
                            </div>
                            <div>{h.body}</div>
                          </div>
                        </li>
                      ))}
                    </ol>

                    <div className="px-3.5 py-2 bg-[#FFFDF5] border-t border-[#F5EED6] flex items-center justify-between gap-2">
                      <span className="text-[11px] text-[rgba(20,4,4,0.5)]">
                        {revealedHints < currentQ.hints.length
                          ? 'Need another nudge?'
                          : 'All hints revealed!'}
                      </span>
                      {revealedHints < currentQ.hints.length ? (
                        <button
                          type="button"
                          data-quiz="btn-next-hint"
                          onClick={handleNextHintClick}
                          className="inline-flex items-center gap-0.5 px-3 py-1 rounded-[54px] bg-[#FFFBEB] hover:bg-[#FEF3C7] border border-[#E8C55A] text-[11px] font-semibold text-[#8F6000] cursor-pointer active:scale-[0.97] transition-[background-color,transform,scale] duration-150 whitespace-nowrap"
                        >
                          <span>Next hint</span>
                          <ChevronRight className="w-3 h-3" />
                        </button>
                      ) : null}
                    </div>
                  </div>
                </div>
              ) : null}

              {/* Official Walkthrough Card */}
              {showWalkthroughCard ? (
                <div
                  data-msg-id="walkthrough"
                  className="flex-shrink-0 mora-popup-in rounded-2xl bg-white border border-[#E6EAEF] overflow-hidden shadow-[0_4px_14px_rgba(20,4,4,0.04)]"
                >
                  <div className="px-3.5 py-2 bg-[#F8FAFC] border-b border-[#ECEFF3] flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-[0.09em] text-[#3B5BDB]">
                      Official Walkthrough
                    </span>
                    <span className="text-[10.5px] font-bold text-[#008A5E] whitespace-nowrap">
                      Correct: {currentQ.correctId}
                    </span>
                  </div>
                  <p className="px-3.5 py-3 text-[12.5px] leading-[1.58] text-[#140404]/85">
                    {currentQ.walkthrough}
                  </p>
                  <div className="px-3 pb-3 flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleAskPrompt(`Why is ${currentQ.correctId} correct?`)}
                      className="px-2.5 py-1 rounded-[54px] bg-[#F8F9FA] hover:bg-[#EFEFF3] border border-[#E2E4E9] text-[11px] font-medium text-[#140404] cursor-pointer transition-colors duration-150"
                    >
                      Why is {currentQ.correctId} correct?
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAskPrompt('Explain simpler')}
                      className="px-2.5 py-1 rounded-[54px] bg-[#F8F9FA] hover:bg-[#EFEFF3] border border-[#E2E4E9] text-[11px] font-medium text-[#140404] cursor-pointer transition-colors duration-150"
                    >
                      Explain simpler
                    </button>
                    <button
                      type="button"
                      data-quiz="chip-why-not"
                      onClick={() => handleAskPrompt('Why not my choice?', true)}
                      className="px-2.5 py-1 rounded-[54px] bg-[#F5F0FF] hover:bg-[#EAE0FF] border border-[#D8C7FF] text-[11px] font-semibold text-[#5B21B6] cursor-pointer active:scale-[0.97] transition-[background-color,transform,scale] duration-150"
                    >
                      Why not my choice?
                    </button>
                  </div>
                </div>
              ) : null}

              {/* Follow-up Chat Bubbles (unified keyed stream with flex-shrink-0) */}
              {messages.map((m) => (
                <div
                  key={m.id}
                  data-msg-id={m.id}
                  className={`flex-shrink-0 mora-popup-in flex ${
                    m.sender === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[12.5px] leading-[1.55] ${
                      m.sender === 'user'
                        ? 'rounded-br-sm bg-[#140404] text-white'
                        : 'rounded-bl-md bg-[#F8F9FA] border border-[#ECEEF1] text-[#140404]'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}

              {/* Subtle typing indicator (composited opacity pulse, zero bounce loop) */}
              {isTyping ? (
                <div
                  data-msg-id="typing"
                  className="flex-shrink-0 mora-popup-in inline-flex items-center gap-1.5 rounded-2xl rounded-bl-md bg-[#F8F9FA] border border-[#ECEEF1] px-3.5 py-2.5 w-fit"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] mora-ring-pulse" />
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] mora-ring-pulse"
                    style={{ animationDelay: '200ms' }}
                  />
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] mora-ring-pulse"
                    style={{ animationDelay: '400ms' }}
                  />
                </div>
              ) : null}
            </div>

            {/* Composer + REAL Production MoraSelect Popover (zero native OS select element) */}
            <div className="flex-shrink-0 border-t border-[#ECEEF1] p-3 space-y-2.5 bg-white">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (isDemo) {
                    triggerGuideNudge();
                    return;
                  }
                  if (!draft.trim()) return;
                  handleAskPrompt(draft);
                  setDraft('');
                }}
                className="flex items-center gap-2"
              >
                <div className="flex-1 h-9 rounded-full border border-[#A78BFA] focus-within:border-[#7C3AED] px-3.5 flex items-center min-w-0 transition-colors duration-150">
                  <input
                    type="text"
                    disabled={isDemo}
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder="Ask Januda Ayya anything..."
                    className="w-full bg-transparent text-[16px] sm:text-[12.5px] text-[#140404] placeholder:text-[#8E939E] focus:outline-none disabled:opacity-60"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isDemo}
                  aria-label="Send message"
                  className="w-9 h-9 rounded-full bg-[#140404] text-white flex items-center justify-center flex-shrink-0 cursor-pointer disabled:opacity-50 transition-opacity duration-150"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
              </form>

              <div className="flex items-center justify-between gap-2 px-0.5">
                <span className="text-[11.5px] text-[#6B7280] font-medium">Help with</span>
                <MoraSelect
                  ariaLabel="Help with"
                  disabled={isDemo}
                  value={helpWith}
                  options={HELP_WITH_OPTIONS}
                  className="w-[164px]"
                  onChange={(val) => {
                    const next = val as 'anything' | 'hint' | 'concept';
                    setHelpWith(next);
                    if (next === 'hint') {
                      playMoraSound('hint');
                      setIsHintOpen(true);
                      if (revealedHints === 0) setRevealedHints(1);
                      setHintPulseKey((k) => k + 1);
                    } else {
                      playMoraSound('tap');
                    }
                  }}
                />
              </div>
            </div>
          </aside>
        ) : null}
      </div>

      {/* Full-Screen Centered Completion Modal blurring BOTH Quiz Area & Docked Januda Ayya Panel */}
      {isDemo && guidedId === 'q2-done' && doneCardVisible ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Guide complete"
          className="mora-backdrop-in fixed inset-0 z-[65] flex items-center justify-center p-4 backdrop-blur-[6px]"
          style={{ backgroundColor: 'rgba(20, 4, 4, 0.34)' }}
        >
          <div className="mora-modal-arrive w-full max-w-[424px] rounded-[28px] bg-white border border-[rgba(20,4,4,0.09)] shadow-[0_26px_68px_rgba(20,4,4,0.2)] px-7 py-7 text-center space-y-5">
            <div className="flex justify-center">
              <div className="w-14 h-14 rounded-full bg-[#F0FBF4] border border-[#CBEFD6] flex items-center justify-center">
                <JanudaMascot
                  className="w-12 h-12 translate-y-[1px]"
                  showShadow={false}
                  happy
                  waving
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-[54px] bg-[#EAFAEE] border border-[#C6EED2] text-[#008A5E] text-[10.5px] font-bold uppercase tracking-[0.08em]">
                Guide complete
              </span>
              <h2 className="pt-1 text-[21px] font-bold tracking-[-0.45px] text-[#140404]">
                You are ready to begin
              </h2>
              <p className="text-[13.5px] leading-relaxed text-[rgba(20,4,4,0.58)]">
                You have reviewed answering, official explanations, progressive hints, and tutor
                follow-ups. Start your practice session whenever you are ready.
              </p>
            </div>
            <div className="flex items-center justify-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleReplayDemo}
                className="h-10 px-5 rounded-[54px] bg-white border border-[#DCDFE5] hover:border-[#140404] active:scale-[0.97] text-[12.5px] font-semibold text-[#140404] inline-flex items-center gap-1.5 cursor-pointer transition-[border-color,color,transform,scale] duration-150 whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Replay guide</span>
              </button>
              <button
                type="button"
                onClick={startRealQuiz}
                className="group h-10 px-6 rounded-[54px] bg-[#140404] hover:bg-[#231414] active:scale-[0.97] text-white text-[13px] font-semibold inline-flex items-center gap-1.5 shadow-[0_8px_20px_rgba(20,4,4,0.14)] cursor-pointer transition-[background-color,transform,scale] duration-150 whitespace-nowrap"
              >
                <span>Start quiz</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#2ac852] transition-[transform,translate] duration-150 group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};
