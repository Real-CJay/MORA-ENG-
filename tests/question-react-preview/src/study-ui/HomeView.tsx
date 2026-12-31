import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent, PointerEvent } from 'react';

export interface HomeWeekDay {
  day: string;
  done: boolean;
}

export interface HomeTopicItem {
  key: string;
  unitKey?: number | string;
  label: string;
  completed?: boolean;
}

export interface HomeCoverage {
  attempted: number;
  total: number;
  percent: number;
}

export interface HomeModuleViewModel {
  key: string;
  label: string;
  iconHtml: string;
  palette: [string, string, string, string, string, string];
  semesterLabels: string[];
  topicNumber: number | null;
  mixed: boolean;
  chosenTopicKey: string;
  previewTopics: HomeTopicItem[];
  hasTopics: boolean;
  loadState: 'idle' | 'loading' | 'ready' | 'error';
  questionCount?: number | null;
  historyUnavailable?: boolean;
  coverage: HomeCoverage | null;
}

export interface HomeQuickSemester {
  id: string;
  short: string;
  label: string;
}

export interface HomeViewProps {
  pending: boolean;
  signedIn: boolean;
  name: string;
  streakText: string;
  answeredText: string;
  accuracyText: string;
  accuracyRatio: number | null;
  progressUnknown: boolean;
  offline: boolean;
  progressNoticeHtml: string;
  manualTotal: number;
  manualCompleted: number;
  manualCompletedText: string;
  manualTotalText: string;
  weekDays: HomeWeekDay[];
  modules: HomeModuleViewModel[];
  selectedKey: string;
  semesterStatus?: string;
  semesterError?: string;
  moduleStatus?: string;
  curriculumError?: string;
  quickSemesters?: HomeQuickSemester[];
  initialTopicScrollKey?: string;
  onTopicScrollChange?: (moduleKey: string, topicKey: string) => void;
  onSelectModule: (key: string) => void;
  onPrefetchModule?: (key: string) => void;
  onSelectTopic: (moduleKey: string, topicKey: string) => void;
  onPractice: (moduleKey: string) => void;
  onRoute: (route: string) => void;
  onOpenBrowseSemester?: (semesterId: string) => void;
  onSignIn: () => void;
  onRetryInventory: () => void;
  onRetryModules: () => void;
  onRetrySemesters: () => void;
}

function BoltSvg() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m13 2-9 12h7l-1 8 10-12h-7l1-8Z" fill="currentColor" />
    </svg>
  );
}

function HomeBulbSvg() {
  return (
    <svg viewBox="0 0 100 100" width={40} height={40} aria-hidden="true">
      <g stroke="#FACC15" strokeWidth="3.5" strokeLinecap="round">
        <line x1="50" y1="4" x2="50" y2="14" />
        <line x1="26" y1="16" x2="33" y2="23" />
        <line x1="74" y1="16" x2="67" y2="23" />
        <line x1="12" y1="38" x2="22" y2="38" />
        <line x1="88" y1="38" x2="78" y2="38" />
        <line x1="20" y1="58" x2="28" y2="53" />
        <line x1="80" y1="58" x2="72" y2="53" />
      </g>
      <path d="M50 22 C30 22, 25 42, 35 57 C40 64, 40 72, 40 72 L60 72 C60 72, 60 64, 65 57 C75 42, 70 22, 50 22 Z" fill="#FACC15" />
      <path d="M40 32 C35 37, 35 47, 38 52" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
      <path d="M42 77 L58 77 M43 83 L57 83 M45 89 L55 89" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
      <path d="M47 93 C47 98, 53 98, 53 93 Z" fill="#1E293B" />
    </svg>
  );
}

function HomeTargetSvg() {
  return (
    <svg viewBox="0 0 100 100" width={40} height={40} aria-hidden="true">
      <circle cx="45" cy="55" r="40" fill="#EF4444" />
      <circle cx="45" cy="55" r="30" fill="#FFFFFF" />
      <circle cx="45" cy="55" r="20" fill="#EF4444" />
      <circle cx="45" cy="55" r="10" fill="#FFFFFF" />
      <circle cx="45" cy="55" r="4" fill="#EF4444" />
      <g transform="translate(45, 55) rotate(225)">
        <line x1="0" y1="0" x2="0" y2="12" stroke="#FBBF24" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M-4 10 L4 10 L5 35 L-5 35 Z" fill="#1F2937" />
        <path d="M0 30 C-18 30, -22 55, -5 48 C0 45, 0 35, 0 35 C0 35, 0 45, 5 48 C22 55, 18 30, 0 30 Z" fill="#FBBF24" />
      </g>
    </svg>
  );
}

function StackedModuleCheckIcon() {
  return (
    <svg viewBox="0 0 32 32" width="30" height="30" fill="none" aria-hidden="true">
      <rect
        x="9.2"
        y="4.8"
        width="17.2"
        height="17.2"
        rx="4.6"
        transform="rotate(11 9.2 4.8)"
        fill="#DDF6E4"
        stroke="#1EA846"
        strokeOpacity="0.42"
        strokeWidth="1.6"
      />
      <rect
        x="5.5"
        y="9.5"
        width="18.2"
        height="17.2"
        rx="4.8"
        fill="#FFFFFF"
        stroke="#140404"
        strokeWidth="2"
      />
      <path
        d="M10.8 18.2L13.5 20.9L18.6 15.4"
        stroke="#1EA846"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SubjectTileEmblem() {
  return (
    <div className="mora-empty-emblem" aria-hidden="true">
      <div className="mora-empty-halo" />
      <span className="mora-empty-tile mora-empty-tile-fl">
        <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
        </svg>
      </span>
      <span className="mora-empty-tile mora-empty-tile-me">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
          <path d="M9 18h6" />
          <path d="M10 22h4" />
        </svg>
      </span>
      <span className="mora-empty-tile-center">
        <span className="mora-empty-tile-center-inner">
          <StackedModuleCheckIcon />
        </span>
      </span>
      <span className="mora-empty-tile mora-empty-tile-ma">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 7V4H6l6 8-6 8h12v-3" />
        </svg>
      </span>
      <span className="mora-empty-tile mora-empty-tile-cs">
        <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="m18 16 4-4-4-4" />
          <path d="m6 8-4 4 4 4" />
          <path d="m14.5 4-5 16" />
        </svg>
      </span>
    </div>
  );
}

const DEFAULT_EMPTY_SEMESTER_SHORTCUTS: readonly HomeQuickSemester[] = [
  { id: 'sem1', short: 'S1', label: 'Semester 1' }
];

function ExploreArtSvg() {
  return (
    <svg viewBox="0 0 96 96" fill="none" aria-hidden="true">
      <rect x="6" y="6" width="84" height="84" rx="24" fill="#eef2ff" />
      <path d="M33 32l5-10 32 9a7 7 0 0 1 5 9l-7 25" stroke="#7b90ee" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="21" y="36" width="44" height="39" rx="7" fill="white" stroke="#3b5bff" strokeWidth="5" />
      <path d="m33 55 7 7 13-14" stroke="#3b5bff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function HomeMeter({ value, label }: { value: number | null; label: string }) {
  if (value === null) {
    return (
      <div className="home-meter" role="img" aria-label={`${label} unavailable`}>
        <i style={{ transform: 'scaleX(0)' }} />
      </div>
    );
  }
  const scale = Math.max(0, Math.min(100, value)) / 100;
  return (
    <div
      className="home-meter"
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value}
      aria-valuetext={`${value}%`}
    >
      <i style={{ transform: `scaleX(${scale})` }} />
    </div>
  );
}

function TopicPlatformGlyph({ active }: { active: boolean }) {
  return (
    <span className={`home-topic-symbol${active ? ' home-topic-symbol-active' : ''}`} aria-hidden="true">
      <span className="home-topic-plate" />
      <span className="home-topic-top" />
      {active && (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m13 2-9 12h7l-1 8 10-12h-7l1-8Z" />
        </svg>
      )}
    </span>
  );
}

function formatNumber(n: number): string {
  return Number.isFinite(n) ? Math.max(0, n).toLocaleString() : '—';
}

function CarouselModuleButton(props: {
  moduleKey: string;
  label: string;
  iconHtml: string;
  distance: number;
  offset: number;
  step: number;
  rosterKey: string;
  btnStyle: CSSProperties;
  onPointerEnter: (event: PointerEvent<HTMLButtonElement>) => void;
  onPointerLeave: () => void;
  onPointerCancel: () => void;
  onFocus: () => void;
  onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => void;
  onSelect: () => void;
}) {
  const htmlProp = useMemo(() => ({ __html: props.iconHtml }), [props.iconHtml]);
  const btnRef = useRef<HTMLButtonElement>(null);
  const prevOffsetRef = useRef<number | null>(null);
  const prevRosterRef = useRef<string>(props.rosterKey);
  const wrapAnimRef = useRef<Animation | null>(null);
  const wrapGenRef = useRef(0);

  useLayoutEffect(() => {
    const el = btnRef.current;
    if (!el) return;
    el.inert = props.distance > 2;

    const rosterChanged = prevRosterRef.current !== props.rosterKey;
    const prevOffset = rosterChanged ? null : prevOffsetRef.current;
    if (!rosterChanged && prevOffset === props.offset) return;
    prevRosterRef.current = props.rosterKey;
    prevOffsetRef.current = props.offset;

    const reduced = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const wrapped = !reduced && prevOffset !== null && props.step !== 0 && props.offset - prevOffset !== -props.step;

    wrapGenRef.current += 1;
    const gen = wrapGenRef.current;
    if (wrapAnimRef.current) {
      wrapAnimRef.current.cancel();
      wrapAnimRef.current = null;
      el.classList.remove('is-wrapping');
    }

    if (!wrapped || typeof el.animate !== 'function') return;

    const parentStyles = el.parentElement ? window.getComputedStyle(el.parentElement) : null;
    const s1 = parseFloat(parentStyles?.getPropertyValue('--carousel-s1') || '') || 104;
    const s2 = parseFloat(parentStyles?.getPropertyValue('--carousel-s2') || '') || 184;
    const edge = parseFloat(parentStyles?.getPropertyValue('--carousel-edge') || '') || 244;
    const slotX = (off: number) => {
      const dist = Math.abs(off);
      return off === 0 ? 0 : Math.sign(off) * (dist === 1 ? s1 : dist === 2 ? s2 : edge);
    };
    const slotOpacity = (dist: number) => (dist > 2 ? 0 : dist === 0 ? 1 : dist === 1 ? 0.9 : 0.5);

    const prevDist = Math.abs(prevOffset);
    el.classList.add('is-wrapping');

    if (props.distance <= 2) {
      // Enter smoothly from just outside the target side edge in the same direction as neighbors.
      const enterSide = props.offset === 0 ? Math.sign(props.step) || 1 : Math.sign(props.offset);
      const fromX = enterSide * edge;
      const toX = slotX(props.offset);
      const anim = el.animate(
        [
          { transform: `translate(calc(-50% + ${fromX}px), -50%)`, opacity: 0 },
          { transform: `translate(calc(-50% + ${toX}px), -50%)`, opacity: slotOpacity(props.distance) }
        ],
        { duration: 280, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
      );
      wrapAnimRef.current = anim;
      const finish = () => {
        if (wrapGenRef.current === gen) {
          wrapAnimRef.current = null;
          el.classList.remove('is-wrapping');
        }
      };
      anim.onfinish = finish;
      anim.oncancel = finish;
    } else if (prevDist <= 2) {
      // Exit smoothly past the previous side edge before resting invisibly at the wrapped off-stage slot.
      const fromX = slotX(prevOffset);
      const exitX = (Math.sign(prevOffset) || -Math.sign(props.step) || -1) * edge;
      const anim = el.animate(
        [
          { transform: `translate(calc(-50% + ${fromX}px), -50%)`, opacity: slotOpacity(prevDist) },
          { transform: `translate(calc(-50% + ${exitX}px), -50%)`, opacity: 0 }
        ],
        { duration: 220, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
      );
      wrapAnimRef.current = anim;
      const finish = () => {
        if (wrapGenRef.current === gen) {
          wrapAnimRef.current = null;
          el.classList.remove('is-wrapping');
        }
      };
      anim.onfinish = finish;
      anim.oncancel = finish;
    } else {
      requestAnimationFrame(() => {
        if (wrapGenRef.current === gen) el.classList.remove('is-wrapping');
      });
    }
  }, [props.distance, props.offset, props.rosterKey]);

  useEffect(() => () => {
    wrapGenRef.current += 1;
    wrapAnimRef.current?.cancel();
    wrapAnimRef.current = null;
  }, []);

  return (
    <button
      ref={btnRef}
      type="button"
      data-home-module={props.moduleKey}
      data-distance={String(props.distance)}
      aria-label={props.label}
      aria-pressed={props.offset === 0}
      style={props.btnStyle}
      onPointerEnter={props.onPointerEnter}
      onPointerLeave={props.onPointerLeave}
      onPointerCancel={props.onPointerCancel}
      onFocus={props.onFocus}
      onKeyDown={props.onKeyDown}
      onClick={props.onSelect}
      dangerouslySetInnerHTML={htmlProp}
    />
  );
}

export function HomeView(props: HomeViewProps) {
  const {
    pending,
    signedIn,
    name,
    streakText,
    answeredText,
    accuracyText,
    accuracyRatio,
    progressUnknown,
    offline,
    progressNoticeHtml,
    manualTotal,
    manualCompletedText,
    manualTotalText,
    weekDays,
    modules,
    selectedKey,
    semesterStatus,
    semesterError,
    moduleStatus,
    curriculumError,
    quickSemesters,
    initialTopicScrollKey,
    onTopicScrollChange,
    onSelectModule,
    onPrefetchModule,
    onSelectTopic,
    onPractice,
    onRoute,
    onOpenBrowseSemester,
    onSignIn,
    onRetryInventory,
    onRetryModules,
    onRetrySemesters
  } = props;

  const [guestTab, setGuestTab] = useState<'quiz' | 'labs' | 'smart'>('quiz');
  const [demoChoice, setDemoChoice] = useState<number | null>(null);
  const [demoChecked, setDemoChecked] = useState(false);

  const previewRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const titleAnimRef = useRef<{ key: string; animate: boolean } | null>(null);
  const prevCarouselRef = useRef<{ roster: string; index: number }>({ roster: '', index: -1 });
  const topicRowHeightRef = useRef<number>(0);
  const topicWidthRef = useRef<number>(0);
  const lastTopicModuleRef = useRef<string>('');
  const lastTopicChoiceRef = useRef<string>('');
  const prefetchTimerRef = useRef<number | undefined>(undefined);

  useEffect(() => () => { window.clearTimeout(prefetchTimerRef.current); }, []);

  const scheduleModulePrefetch = (key: string) => {
    if (!onPrefetchModule || !key || key === selectedKey) return;
    window.clearTimeout(prefetchTimerRef.current);
    prefetchTimerRef.current = window.setTimeout(() => {
      onPrefetchModule(key);
    }, 60);
  };
  const cancelModulePrefetch = () => {
    window.clearTimeout(prefetchTimerRef.current);
  };

  const selectedModule = modules.find(m => m.key === selectedKey) ?? null;
  const selectedIndex = selectedModule ? modules.indexOf(selectedModule) : -1;
  const rosterKey = modules.map(m => m.key).join('|');
  let carouselStep = 0;
  if (selectedIndex >= 0 && prevCarouselRef.current.roster === rosterKey && prevCarouselRef.current.index >= 0) {
    let diff = selectedIndex - prevCarouselRef.current.index;
    if (diff > modules.length / 2) diff -= modules.length;
    if (diff < -modules.length / 2) diff += modules.length;
    carouselStep = diff;
  }
  useLayoutEffect(() => {
    prevCarouselRef.current = { roster: rosterKey, index: selectedIndex };
  }, [rosterKey, selectedIndex]);
  if (selectedModule) {
    if (!titleAnimRef.current) {
      titleAnimRef.current = { key: selectedModule.key, animate: false };
    } else if (titleAnimRef.current.key !== selectedModule.key) {
      titleAnimRef.current = { key: selectedModule.key, animate: true };
    }
  }
  const animateTitle = Boolean(titleAnimRef.current?.animate);

  // Manage paired-snap topic viewport sizing, fades, and smooth scrolling through all module topics
  useLayoutEffect(() => {
    const viewport = previewRef.current;
    if (!viewport || !selectedModule) return;

    const buttons = [...viewport.querySelectorAll<HTMLButtonElement>('[data-home-topic]')];
    let disposed = false;
    let wheelTarget: number | null = null;
    let wheelDirection = 0;
    let lastWheelStepAt = 0;
    let wheelTimer: number | undefined;
    let observer: ResizeObserver | undefined;

    const lastPair = () => Math.max(0, buttons.length - 2);
    const getRowHeight = () => topicRowHeightRef.current || parseFloat(window.getComputedStyle(viewport).getPropertyValue('--home-topic-base')) || 88;
    const firstIndex = () => Math.max(0, Math.min(lastPair(), Math.round(viewport.scrollTop / getRowHeight())));

    const paint = () => {
      if (disposed) return;
      const remaining = Math.max(0, viewport.scrollHeight - viewport.clientHeight - viewport.scrollTop);
      viewport.style.setProperty('--topic-fade-top', `${Math.min(32, Math.max(0, viewport.scrollTop))}px`);
      viewport.style.setProperty('--topic-fade-bottom', `${Math.min(64, remaining)}px`);
    };

    const finishWheel = () => {
      wheelTarget = null;
      window.clearTimeout(wheelTimer);
    };

    const layout = () => {
      if (!viewport.isConnected) return;
      const base = parseFloat(window.getComputedStyle(viewport).getPropertyValue('--home-topic-base')) || 88;
      const padding = buttons[0] ? window.getComputedStyle(buttons[0]) : null;
      const insets = padding ? parseFloat(padding.paddingTop) + parseFloat(padding.paddingBottom) : 16;
      const height = Math.max(base, ...buttons.map(btn => (btn.querySelector('.home-topic-label')?.scrollHeight || 0) + insets));
      const nextWidth = viewport.clientWidth;
      const moduleChanged = lastTopicModuleRef.current !== selectedModule.key;
      const sizeChanged = height !== topicRowHeightRef.current || nextWidth !== topicWidthRef.current;
      if (moduleChanged || sizeChanged) {
        finishWheel();
        const remembered = moduleChanged
          ? initialTopicScrollKey || selectedModule.chosenTopicKey
          : buttons[firstIndex()]?.dataset.homeTopic || lastTopicChoiceRef.current;
        const idx = Math.max(0, Math.min(lastPair(), buttons.findIndex(b => b.dataset.homeTopic === remembered)));
        topicRowHeightRef.current = height;
        topicWidthRef.current = nextWidth;
        lastTopicModuleRef.current = selectedModule.key;
        lastTopicChoiceRef.current = selectedModule.chosenTopicKey;
        viewport.style.setProperty('--home-topic-row', `${height}px`);
        viewport.scrollTop = idx * height;
      }
      paint();
    };

    const onScroll = () => {
      if (buttons.length) {
        const key = buttons[firstIndex()]?.dataset.homeTopic;
        if (key) onTopicScrollChange?.(selectedModule.key, key);
      }
      if (wheelTarget !== null && Math.abs(viewport.scrollTop - wheelTarget * getRowHeight()) < 1.5) {
        finishWheel();
      }
      paint();
    };

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.metaKey || !event.deltaY || Math.abs(event.deltaX) > Math.abs(event.deltaY) || buttons.length < 3) return;
      // Continuous precision trackpad gestures stay native and 1:1 with browser scroll-snap.
      if (event.deltaMode === 0 && Math.abs(event.deltaY) < 40) {
        finishWheel();
        return;
      }
      const direction = Math.sign(event.deltaY);
      const now = performance.now();
      if (wheelTarget !== null && direction === wheelDirection && now - lastWheelStepAt < 45) {
        event.preventDefault();
        return;
      }
      const rowH = getRowHeight();
      const baseIdx = wheelTarget !== null
        ? wheelTarget
        : direction > 0
          ? Math.floor((viewport.scrollTop + 0.5) / rowH)
          : Math.ceil((viewport.scrollTop - 0.5) / rowH);
      const target = Math.max(0, Math.min(lastPair(), baseIdx + direction));
      if (Math.abs(viewport.scrollTop - target * rowH) < 1 && wheelTarget === null) return;
      event.preventDefault();
      wheelTarget = target;
      wheelDirection = direction;
      lastWheelStepAt = now;
      window.clearTimeout(wheelTimer);
      const reduced = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      viewport.scrollTo({
        top: target * rowH,
        behavior: reduced ? 'instant' : 'smooth'
      });
      wheelTimer = window.setTimeout(finishWheel, 160);
    };

    layout();
    viewport.addEventListener('scroll', onScroll, { passive: true });
    viewport.addEventListener('wheel', onWheel, { passive: false });
    viewport.addEventListener('scrollend', finishWheel);

    if (typeof window.ResizeObserver === 'function') {
      observer = new window.ResizeObserver(layout);
      observer.observe(viewport);
      for (const label of viewport.querySelectorAll('.home-topic-label')) observer.observe(label);
    }

    return () => {
      disposed = true;
      observer?.disconnect();
      viewport.removeEventListener('scroll', onScroll);
      viewport.removeEventListener('wheel', onWheel);
      viewport.removeEventListener('scrollend', finishWheel);
      finishWheel();
    };
  }, [selectedModule?.key, selectedModule?.previewTopics.length]);

  // Smoothly scroll the clicked/selected topic into the top slot instead of swapping DOM rows.
  useEffect(() => {
    const viewport = previewRef.current;
    if (!viewport || !selectedModule) return;
    if (lastTopicModuleRef.current !== selectedModule.key) return;
    if (lastTopicChoiceRef.current === selectedModule.chosenTopicKey) return;
    lastTopicChoiceRef.current = selectedModule.chosenTopicKey;
    const buttons = [...viewport.querySelectorAll<HTMLButtonElement>('[data-home-topic]')];
    if (buttons.length < 3) return;
    const idx = buttons.findIndex(b => b.dataset.homeTopic === selectedModule.chosenTopicKey);
    if (idx < 0) return;
    const lastPair = Math.max(0, buttons.length - 2);
    const rowH = topicRowHeightRef.current || parseFloat(window.getComputedStyle(viewport).getPropertyValue('--home-topic-base')) || 88;
    const targetTop = Math.max(0, Math.min(lastPair, idx)) * rowH;
    if (Math.abs(viewport.scrollTop - targetTop) < 1) return;
    const reduced = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    viewport.scrollTo({ top: targetTop, behavior: reduced ? 'instant' : 'smooth' });
  }, [selectedModule?.key, selectedModule?.chosenTopicKey]);

  if (pending) {
    return (
      <section className="study-home study-home-skeleton" data-home-loading="" data-react-home="" aria-busy="true">
        <p className="study-home-loading-status" role="status">Loading Home…</p>
        <div className="study-home-skeleton-greeting" aria-hidden="true" />
        <div className="study-home-grid" aria-hidden="true">
          <div />
          <div />
        </div>
      </section>
    );
  }

  function handleModuleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key) || !modules.length) return;
    event.preventDefault();
    const cur = Math.max(0, modules.findIndex(m => m.key === selectedKey));
    const nextIdx = event.key === 'Home'
      ? 0
      : event.key === 'End'
        ? modules.length - 1
        : (cur + (event.key === 'ArrowRight' ? 1 : -1) + modules.length) % modules.length;
    const nextKey = modules[nextIdx].key;
    onSelectModule(nextKey);
    requestAnimationFrame(() => {
      const btn = [...(carouselRef.current?.querySelectorAll<HTMLButtonElement>('[data-home-module]') ?? [])].find(
        el => el.dataset.homeModule === nextKey
      );
      btn?.focus();
    });
  }

  function handleTopicKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (!['ArrowUp', 'ArrowDown'].includes(event.key)) return;
    const viewport = previewRef.current;
    if (!viewport) return;
    const buttons = [...viewport.querySelectorAll<HTMLButtonElement>('[data-home-topic]')];
    const idx = buttons.indexOf(event.currentTarget);
    if (idx < 0) return;
    const nextIdx = Math.max(0, Math.min(buttons.length - 1, idx + (event.key === 'ArrowDown' ? 1 : -1)));
    event.preventDefault();
    const targetBtn = buttons[nextIdx];
    targetBtn?.focus({ preventScroll: true });
    if (targetBtn) {
      viewport.scrollTo({
        top: targetBtn.offsetTop,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
      });
    }
  }

  const renderActivity = () => {
    if (progressUnknown) {
      return (
        <aside className="study-home-activity">
          <h2>Study activity</h2>
          <div className="mora-fallback home-activity-unavailable" data-tone={offline ? 'offline' : 'unavailable'}>
            <span className="mora-status-icon" aria-hidden="true" />
            <div className="mora-status-copy">
              <strong>Activity unavailable</strong>
              <small>Your streak and statistics will appear when your progress loads.</small>
            </div>
          </div>
          {progressNoticeHtml && <div dangerouslySetInnerHTML={{ __html: progressNoticeHtml }} />}
          <button type="button" data-desktop-home-route="analytics" onClick={() => onRoute('analytics')}>
            View activity →
          </button>
        </aside>
      );
    }

    const hasAccuracy = accuracyRatio !== null && accuracyText !== '—';
    const accuracyParts = hasAccuracy ? accuracyText.replace('%', '') : null;

    return (
      <aside className="study-home-activity">
        <div className="demo-home-count">
          <strong>{streakText}</strong>
          <div>
            DAY STREAK
            <small>KEEP IT UP!</small>
          </div>
        </div>
        <div className="demo-home-week" role="list" aria-label="This week">
          {weekDays.map(({ day, done }) => (
            <div key={day} role="listitem" aria-label={`${day}${done ? ': practiced' : ': no practice'}`}>
              <span aria-hidden="true">{day[0]}</span>
              <b aria-hidden="true" className={done ? 'done' : ''}>{done ? <BoltSvg /> : ''}</b>
            </div>
          ))}
        </div>
        <div className="study-activity-divider" aria-hidden="true"><span /></div>
        <div className="home-accuracy-line">
          <span className="study-activity-bars" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
              <rect x="2" y="12" width="5" height="10" rx="1" />
              <rect x="9.5" y="3" width="5" height="19" rx="1" />
              <rect x="17" y="8" width="5" height="14" rx="1" />
            </svg>
          </span>
          <HomeMeter value={accuracyRatio} label="Accuracy" />
        </div>
        <div className="demo-home-totals">
          <div>
            <HomeBulbSvg />
            <div>
              <strong>{answeredText}</strong>
              <span>QUESTIONS</span>
            </div>
          </div>
          <div>
            <div>
              <strong>
                {accuracyParts !== null ? (
                  <>
                    {accuracyParts}
                    <small>%</small>
                  </>
                ) : (
                  '—'
                )}
              </strong>
              <span>ACCURACY</span>
            </div>
            <HomeTargetSvg />
          </div>
        </div>
        {progressNoticeHtml && <div dangerouslySetInnerHTML={{ __html: progressNoticeHtml }} />}
        {manualTotal > 0 && (
          <p className="study-home-note">
            Manual work: {manualCompletedText} / {manualTotalText} completed. Tracked separately.
          </p>
        )}
        <button type="button" data-desktop-home-route="analytics" onClick={() => onRoute('analytics')}>
          View activity →
        </button>
      </aside>
    );
  };

  const renderEmptyFeature = () => {
    const semesterFailed = semesterStatus === 'error';
    const failed = semesterFailed || (signedIn && moduleStatus === 'error');
    if (!failed && !signedIn) {
      const demoOpts = ['5 kN', '10 kN', '20 kN'];
      const demoCorrect = demoChoice === 1;
      const checkDemo = () => {
        if (demoChoice === null) return;
        setDemoChecked(true);
        const sfx = (window as unknown as { MoraSoundEffects?: { playCorrect?: () => void; playWrong?: () => void } }).MoraSoundEffects;
        if (demoChoice === 1) sfx?.playCorrect?.();
        else sfx?.playWrong?.();
      };
      return (
        <section className="study-home-feature" id="subjectCards">
          <div className="study-home-continue home-guest-showcase">
            <div className="home-guest-head">
              <span className="home-guest-kicker">INTERACTIVE PREVIEW</span>
              <h2>Your study space</h2>
              <p>Practise university past papers with instant feedback, interactive visual labs, and Januda Ayya tutor help.</p>
            </div>
            <div className="home-guest-tabs" role="tablist" aria-label="Preview Mora features">
              <button type="button" role="tab" aria-selected={guestTab === 'quiz'} onClick={() => setGuestTab('quiz')}>
                1. Try a Quiz
              </button>
              <button type="button" role="tab" aria-selected={guestTab === 'labs'} onClick={() => setGuestTab('labs')}>
                2. Visual Labs
              </button>
              <button type="button" role="tab" aria-selected={guestTab === 'smart'} onClick={() => setGuestTab('smart')}>
                3. Januda &amp; Smart
              </button>
            </div>
            {guestTab === 'quiz' ? (
              <div className="home-guest-demo" data-guest-demo="quiz">
                <p className="home-guest-q">
                  A simply supported beam carries <strong>20 kN</strong> at its center. What is each support reaction?
                </p>
                <div className="home-guest-opts">
                  {demoOpts.map((label, idx) => {
                    const selected = demoChoice === idx;
                    const state = demoChecked ? (idx === 1 ? 'correct' : selected ? 'wrong' : '') : selected ? 'selected' : '';
                    return (
                      <button
                        key={label}
                        type="button"
                        data-demo-opt={idx}
                        data-state={state}
                        aria-pressed={selected}
                        onClick={() => {
                          setDemoChoice(idx);
                          setDemoChecked(false);
                        }}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
                <div className="home-guest-demo-foot">
                  <button type="button" className="home-guest-check" disabled={demoChoice === null} onClick={checkDemo}>
                    Check
                  </button>
                  {demoChecked && (
                    <span className="home-guest-feedback" data-tone={demoCorrect ? 'ok' : 'retry'} role="status">
                      {demoCorrect
                        ? '✓ Correct! Symmetric center loads split equally (20 / 2 = 10 kN).'
                        : 'Try again — split the central 20 kN load equally between both supports.'}
                    </span>
                  )}
                </div>
              </div>
            ) : guestTab === 'labs' ? (
              <div className="home-guest-demo" data-guest-demo="labs">
                <p className="home-guest-q">Official walkthroughs &amp; interactive 2D/3D labs</p>
                <p className="home-guest-note">
                  Answer first with zero spoilers, then unlock step-by-step explanations and live Beam, Crystal 3D, RREF Matrix, and Circuit simulations.
                </p>
              </div>
            ) : (
              <div className="home-guest-demo home-guest-januda" data-guest-demo="smart">
                <img src="/assets/mascot/v1/mascot.svg" alt="" width={52} height={52} />
                <div>
                  <strong>Januda Ayya + Smart Practice</strong>
                  <p className="home-guest-note">
                    Ask Januda Ayya for progressive hints anytime. Wrong and flagged questions collect quietly in <strong>You → Smart Practice</strong>.
                  </p>
                </div>
              </div>
            )}
            <div className="home-guest-actions">
              <button type="button" className="study-primary" data-home-sign-in="" onClick={onSignIn}>
                Sign in
              </button>
              <button type="button" className="home-guest-secondary" onClick={() => onRoute('enrollmentCatalog')}>
                Preview semesters →
              </button>
            </div>
          </div>
        </section>
      );
    }

    const shortcuts = quickSemesters && quickSemesters.length > 0
      ? quickSemesters
      : DEFAULT_EMPTY_SEMESTER_SHORTCUTS;

    const title = failed
      ? 'Your modules are unavailable'
      : 'Your next practice starts here';
    const body = semesterFailed
      ? semesterError || 'Your semester enrollment could not be checked. Retry to load your modules.'
      : failed
        ? 'Your enrollment could not be checked. Retry to load your modules.'
        : 'Choose your semester and modules to make this space yours.';

    return (
      <section className="study-home-feature" id="subjectCards">
        <div className="mora-empty-practice-card home-empty-feature" aria-labelledby="next-practice-empty-title">
          <div className="mora-empty-dot-grid" aria-hidden="true" />
          <div className="mora-empty-practice-body">
            <SubjectTileEmblem />
            <h2 id="next-practice-empty-title" className="mora-empty-practice-title">{title}</h2>
            <p className="mora-empty-practice-desc">{body}</p>
            <div className="mora-empty-practice-cta-wrap">
              {failed ? (
                <button
                  type="button"
                  className="mora-empty-practice-cta"
                  data-home-retry={semesterFailed ? 'semesters' : 'modules'}
                  onClick={semesterFailed ? onRetrySemesters : onRetryModules}
                >
                  <span>Retry modules</span>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </button>
              ) : (
                <button
                  type="button"
                  className="mora-empty-practice-cta"
                  data-desktop-home-route="dashboard"
                  onClick={() => onRoute('dashboard')}
                >
                  <span>Choose your modules</span>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </button>
              )}
            </div>
          </div>
          {!failed && shortcuts.length > 0 && (
            <div className="mora-empty-practice-foot">
              <span className="mora-empty-quick-label">Quick jump</span>
              {shortcuts.map((sem) => (
                <button
                  key={sem.id}
                  type="button"
                  data-home-quick-semester={sem.id}
                  className="mora-empty-sem-pill"
                  onClick={() => {
                    if (onOpenBrowseSemester) onOpenBrowseSemester(sem.id);
                    else onRoute('enrollmentCatalog');
                  }}
                >
                  <span className="mora-empty-sem-badge">{sem.short}</span>
                  <span>{sem.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>
    );
  };

  const renderModulePanel = (module: HomeModuleViewModel) => {
    const [color, ink, tint, border, bar, buttonColor] = module.palette;
    const cardStyle = {
      '--home-color': color,
      '--home-ink': ink,
      '--home-tint': tint,
      '--home-border': border,
      '--home-bar': bar,
      '--home-button': buttonColor
    } as CSSProperties;

    const semesters = module.semesterLabels.length ? module.semesterLabels.join(', ') : 'Semester unavailable';
    const contextSuffix = module.mixed ? 'Mixed practice' : module.topicNumber ? `Topic ${module.topicNumber}` : '';
    const loading = module.loadState === 'loading';
    const failed = module.loadState === 'error';
    const cov =
      module.coverage ||
      (!loading &&
      !offline &&
      !failed &&
      !module.historyUnavailable &&
      typeof module.questionCount === 'number' &&
      Number.isFinite(module.questionCount)
        ? { attempted: 0, total: module.questionCount, percent: 0 }
        : null);
    const unavailable = !cov && (failed || !!module.historyUnavailable);

    return (
      <article className="study-home-continue home-module-card" style={cardStyle}>
        <div className="home-module-content">
          <span className="home-module-kicker">
            <BoltSvg /> UP NEXT
          </span>
          <div className="home-title-slot">
            <div key={module.key} className={animateTitle ? 'home-title-enter' : undefined}>
              <h2>{module.label || module.key}</h2>
              <p className="home-module-context">
                {semesters}
                {contextSuffix ? (
                  <>
                    <b aria-hidden="true"> · </b>
                    {contextSuffix}
                  </>
                ) : null}
              </p>
            </div>
          </div>
          <div className="home-coverage" aria-busy={loading ? 'true' : undefined}>
            {cov ? (
              <>
                <div>
                  <span>PROGRESS</span>
                  <strong>
                    {formatNumber(cov.attempted)} / {formatNumber(cov.total)} Q’S
                  </strong>
                </div>
                <HomeMeter value={cov.percent} label="Progress" />
                {failed && (
                  <p className="home-progress-status" role="status">
                    Previously loaded progress{' '}
                    <button type="button" data-home-inventory-retry="" onClick={onRetryInventory}>
                      Retry
                    </button>
                  </p>
                )}
              </>
            ) : (
              <div className="mora-fallback" data-tone={offline ? 'offline' : unavailable ? 'unavailable' : 'empty'}>
                <span className="mora-status-icon" aria-hidden="true" />
                <span className="mora-status-copy" role="status">
                  <strong>
                    {loading
                      ? 'Syncing your progress…'
                      : offline
                        ? 'Offline mode'
                        : unavailable
                          ? 'Progress unavailable'
                          : 'No progress yet'}
                  </strong>
                  {!loading && offline && <small>Reconnect to check your progress.</small>}
                  {!loading && !offline && !unavailable && <small>Start practicing to track your progress.</small>}
                </span>
                {failed && (
                  <button type="button" data-home-inventory-retry="" onClick={onRetryInventory}>
                    Retry
                  </button>
                )}
              </div>
            )}
          </div>
          <div
            ref={previewRef}
            className="home-topic-preview"
            data-home-topics={module.key}
            role="group"
            tabIndex={0}
            aria-label="Topic Mastery. Scroll to browse topics."
          >
            {module.hasTopics ? (
              <>
                {module.previewTopics.map(topic => {
                  const active = module.chosenTopicKey === topic.key;
                  return (
                    <button
                      key={topic.key}
                      type="button"
                      data-home-topic={topic.key}
                      aria-pressed={active}
                      onKeyDown={handleTopicKeyDown}
                      onClick={() => onSelectTopic(module.key, topic.key)}
                    >
                      <TopicPlatformGlyph active={active} />
                      <span className="home-topic-label">{topic.label}</span>
                      <i aria-label={topic.completed ? 'All questions attempted' : 'Available'}>
                        {topic.completed ? '✓' : ''}
                      </i>
                    </button>
                  );
                })}
                <button
                  key="mixed"
                  type="button"
                  data-home-topic="mixed"
                  aria-pressed={module.mixed}
                  onKeyDown={handleTopicKeyDown}
                  onClick={() => onSelectTopic(module.key, 'mixed')}
                >
                  <TopicPlatformGlyph active={module.mixed} />
                  <span className="home-topic-label">Mixed practice</span>
                  <i aria-hidden="true" />
                </button>
              </>
            ) : loading ? (
              <>
                <p className="study-menu-status" role="status">Preparing your topics…</p>
                <div className="home-topics-skeleton" aria-hidden="true" />
              </>
            ) : (
              <div className="mora-fallback">
                <span className="mora-status-icon" aria-hidden="true" />
                <span className="mora-status-copy" role="status">
                  {failed ? 'Topic practice could not load.' : 'No topic practice is available yet.'}
                </span>
              </div>
            )}
          </div>
          <div className="home-module-actions">
            <button
              type="button"
              className="home-module-open"
              data-home-practice={module.key}
              disabled={!module.hasTopics}
              onClick={() => onPractice(module.key)}
            >
              Continue Practice →
            </button>
          </div>
        </div>
      </article>
    );
  };

  return (
    <main className="study-home" data-react-home="">
      <header className="study-home-heading">
        <h1>
          {signedIn ? (
            <>
              Welcome back, {name}.
              <span className="home-wave" aria-hidden="true">👋</span>
            </>
          ) : (
            'Your study space.'
          )}
        </h1>
      </header>
      <div className="study-home-grid">
        {renderActivity()}
        {!selectedModule ? (
          renderEmptyFeature()
        ) : (
          <section className="study-home-feature" id="subjectCards">
            <div ref={carouselRef} className="home-carousel" role="group" aria-label="Your enrolled modules">
              {modules.map((m, i) => {
                let offset = i - selectedIndex;
                if (offset > modules.length / 2) offset -= modules.length;
                if (offset < -modules.length / 2) offset += modules.length;
                const distance = Math.abs(offset);
                const btnStyle = {
                  '--carousel-offset': String(offset),
                  '--carousel-sign': String(Math.sign(offset)),
                  opacity: distance > 2 ? 0 : distance === 0 ? 1 : distance === 1 ? 0.9 : 0.5,
                  zIndex: Math.max(1, 10 - distance)
                } as CSSProperties;
                return (
                  <CarouselModuleButton
                    key={m.key}
                    moduleKey={m.key}
                    label={m.label}
                    iconHtml={m.iconHtml}
                    distance={distance}
                    offset={offset}
                    step={carouselStep}
                    rosterKey={rosterKey}
                    btnStyle={btnStyle}
                    onPointerEnter={event => {
                      if (event.pointerType !== 'touch' && distance <= 2 && m.key !== selectedKey) {
                        scheduleModulePrefetch(m.key);
                      }
                    }}
                    onPointerLeave={cancelModulePrefetch}
                    onPointerCancel={cancelModulePrefetch}
                    onFocus={() => {
                      if (distance <= 2 && m.key !== selectedKey) onPrefetchModule?.(m.key);
                    }}
                    onKeyDown={handleModuleKeyDown}
                    onSelect={() => onSelectModule(m.key)}
                  />
                );
              })}
            </div>
            <div className="home-feature-slot" aria-live="polite">
              {renderModulePanel(selectedModule)}
            </div>
          </section>
        )}
      </div>
      {curriculumError && (
        <p className="study-home-notice" role="alert">
          {curriculumError}
        </p>
      )}
    </main>
  );
}
