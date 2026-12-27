import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties, FocusEvent, KeyboardEvent, PointerEvent } from 'react';

export interface StudyPathNodeItem {
  key: string;
  label: string;
  count: number;
  detail: string;
  completed?: boolean;
  mixed?: boolean;
  actionsHtml: string;
}

export interface StudyPathMemory {
  mode?: 'mastery' | 'archives';
  mastery?: string;
  archives?: string;
}

export interface StudyPathViewProps {
  moduleKey: string;
  placementKey: string;
  label: string;
  description: string;
  artworkHtml: string;
  accent: string;
  deep: string;
  topicsCount: number;
  papersCount: number;
  noticeHtml: string;
  masteryItems: StudyPathNodeItem[];
  archiveItems: StudyPathNodeItem[];
  archiveActionsHtml: string;
  memory?: StudyPathMemory;
  onMemoryChange?: (next: StudyPathMemory) => void;
}

const MIXED_TEETH = Array.from({ length: 48 }, (_, i) => {
  const a = (i * Math.PI) / 24;
  const r = i % 4 === 1 || i % 4 === 2 ? 60 : 51;
  return [71 + Math.cos(a) * r, 51 + Math.sin(a) * r * 0.5].map(n => n.toFixed(1)).join(',');
}).join(' ');

function PlatformFootprint({ completed, paper, mixed }: { completed?: boolean; paper: boolean; mixed?: boolean }) {
  if (mixed) {
    return (
      <span className="mora-path-footprint">
        <svg className="mora-path-platform" viewBox="0 0 142 100" aria-hidden="true" focusable="false">
          <ellipse className="mora-path-shadow" cx="71" cy="79" rx="60" ry="10" fill="#19191916" />
          <ellipse className="mora-path-glow-halo" cx="71" cy="56" rx="68" ry="36" />
          <ellipse className="mora-path-glow-ring" cx="71" cy="56" rx="63" ry="33" />
          <g className="mora-path-body">
            <polygon points={MIXED_TEETH} className="mora-path-edge" transform="translate(0 10)" />
            <polygon points={MIXED_TEETH} className="mora-path-face" />
            <ellipse cx="71" cy="50" rx="37" ry="18" className="mora-path-rim" />
            <ellipse cx="71" cy="49" rx="30" ry="13" className="mora-path-center" />
            <path
              d="M-10-5h3c5 0 6 10 11 10h6m-4-4 4 4-4 4M-10 5h3c5 0 6-10 11-10h6m-4-4 4 4-4 4"
              className="mora-path-icon"
              transform="translate(71 49)"
            />
          </g>
        </svg>
      </span>
    );
  }
  const glyph = completed
    ? 'm-8 0 5 5 11-11'
    : paper
      ? 'M-7-9H3l4 4V9H-7ZM3-9v4h4M-3 1h6m-6 4h6'
      : 'M-9 6h7l2 3 2-3h7V-7H3L0-4l-3-3h-6ZM0-4V9';
  return (
    <span className="mora-path-footprint">
      <svg className="mora-path-platform" viewBox="0 0 142 100" aria-hidden="true" focusable="false">
        <ellipse className="mora-path-shadow" cx="72" cy="78" rx="59" ry="11" fill="#19191916" />
        <ellipse className="mora-path-glow-halo" cx="71" cy="56" rx="68" ry="36" />
        <ellipse className="mora-path-glow-ring" cx="71" cy="56" rx="63" ry="33" />
        <g className="mora-path-body">
          <path className="mora-path-edge" d="M15 53h112v11c0 15-25 27-56 27S15 79 15 64Z" />
          <path className="mora-path-facet" d="M15 57 36 65l-4 16q-17-7-17-17Zm82 16 30-16v7q0 11-22 20Z" />
          <ellipse className="mora-path-face" cx="71" cy="53" rx="56" ry="29" />
          <ellipse className="mora-path-rim" cx="71" cy="48" rx="47" ry="23" />
          <ellipse className="mora-path-center" cx="71" cy="47" rx="37" ry="17" />
          <ellipse className="mora-path-shine" cx="71" cy="47" rx="42" ry="20" pathLength={152} />
          <path className="mora-path-icon" d={glyph} transform="translate(71 47)" />
        </g>
      </svg>
    </span>
  );
}

interface PathPaneProps {
  mode: 'mastery' | 'archives';
  active: boolean;
  items: StudyPathNodeItem[];
  selectedKey: string;
  dockHidden: boolean;
  emptyLabel: string;
  moduleName?: string;
  accent?: string;
  onSwitchToArchives?: () => void;
  secondaryHtml?: string;
  onSelect: (key: string, fromKeyboard: boolean) => void;
  setTrackNode: (mode: 'mastery' | 'archives', key: string, el: HTMLButtonElement | null) => void;
  dockRef: React.RefObject<HTMLElement | null>;
}

function PathPane(props: PathPaneProps) {
  const {
    mode,
    active,
    items,
    selectedKey,
    dockHidden,
    emptyLabel,
    moduleName,
    accent,
    onSwitchToArchives,
    secondaryHtml,
    onSelect,
    setTrackNode,
    dockRef
  } = props;

  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  const selectedIndex = Math.max(0, items.findIndex(item => item.key === selectedKey));
  const selectedItem = items[selectedIndex] ?? items[0];

  const drawConnector = useCallback(() => {
    const track = trackRef.current;
    const svgPath = pathRef.current;
    if (!track || !svgPath || !active || !track.isConnected) return;
    const frame = track.getBoundingClientRect();
    const footprints = [...track.querySelectorAll<HTMLElement>('.mora-path-footprint')];
    const points = footprints.map(el => {
      const box = el.getBoundingClientRect();
      return [box.left + box.width / 2 - frame.left, box.top + box.height * 0.55 - frame.top] as const;
    });
    if (points.length < 2) return;
    const segments = points
      .slice(1)
      .map(([x, y], i) => {
        const [px, py] = points[i];
        const mid = (y + py) / 2;
        return `C ${px} ${mid}, ${x} ${mid}, ${x} ${y}`;
      })
      .join(' ');
    svgPath.setAttribute('d', `M ${points[0].join(' ')} ${segments}`);
  }, [active]);

  useLayoutEffect(() => {
    drawConnector();
    if (!active || typeof window.ResizeObserver !== 'function' || !trackRef.current) return;
    const ro = new window.ResizeObserver(drawConnector);
    ro.observe(trackRef.current);
    return () => ro.disconnect();
  }, [drawConnector, items.length, active]);

  useEffect(() => {
    if (!active) setHoveredKey(null);
  }, [active]);

  const dockNode = items.length ? (
    <section
      ref={dockRef}
      className="mora-path-dock"
      id={`path-dock-${mode}`}
      aria-label="Selected study item"
      hidden={dockHidden}
    >
      <div aria-live="polite">
        <h3 data-path-title="">{selectedItem?.label ?? ''}</h3>
        <p data-path-count="">{selectedItem?.detail ?? ''}</p>
      </div>
      {items.map((item, idx) => (
        <div
          key={item.key}
          data-path-actions={idx}
          hidden={item.key !== selectedItem?.key}
          dangerouslySetInnerHTML={{ __html: item.actionsHtml }}
        />
      ))}
    </section>
  ) : null;

  return (
    <div data-path-pane={mode} hidden={!active}>
      {items.length ? (
        <div ref={trackRef} className="mora-path-track">
          {items.length > 1 && (
            <svg className="mora-path-connector" aria-hidden="true">
              <path ref={pathRef} />
            </svg>
          )}
          <ol>
            {items.map((item, idx) => {
              const pressed = selectedItem?.key === item.key;
              return (
                <li key={item.key} data-path-bend={idx % 4} className={item.mixed ? 'mora-path-custom' : undefined}>
                  <button
                    ref={el => setTrackNode(mode, item.key, el)}
                    type="button"
                    className="mora-path-node"
                    data-react-platform=""
                    data-path-node={idx}
                    data-path-key={item.key}
                    data-path-title={item.label}
                    data-path-detail={item.detail}
                    aria-controls={`path-dock-${mode}`}
                    aria-pressed={pressed}
                    data-path-hover={hoveredKey === item.key ? '' : undefined}
                    onPointerEnter={(event: PointerEvent) => {
                      if (event.pointerType !== 'touch') setHoveredKey(item.key);
                    }}
                    onPointerLeave={() => setHoveredKey(cur => (cur === item.key ? null : cur))}
                    onPointerCancel={() => setHoveredKey(cur => (cur === item.key ? null : cur))}
                    onClick={event => onSelect(item.key, event.detail === 0)}
                  >
                    <PlatformFootprint completed={item.completed} paper={mode === 'archives'} mixed={item.mixed} />
                    <span>
                      <strong>{item.label}</strong>
                      <small>{item.detail}</small>
                      {item.completed && <small className="mora-path-completed">✓ Completed</small>}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      ) : mode === 'mastery' ? (
        <div className="mora-path-empty mora-path-empty-mastery">
          <h3>No topic practice is available yet.</h3>
          <p>
            Past papers for {moduleName || 'this module'} are ready to practise now while topic sets are being prepared.
          </p>
          {onSwitchToArchives ? (
            <button
              type="button"
              className="mora-path-empty-cta"
              style={accent ? { color: accent } : undefined}
              onClick={onSwitchToArchives}
            >
              <span>Go to Exam Archives</span>
              <span className="mora-path-empty-arrow" aria-hidden="true">→</span>
            </button>
          ) : null}
        </div>
      ) : (
        <p className="mora-path-empty">{emptyLabel}</p>
      )}
      {secondaryHtml ? (
        <div className="mora-path-secondary" dangerouslySetInnerHTML={{ __html: secondaryHtml }} />
      ) : null}
      {dockNode && (mode === 'mastery' ? <div className="mora-path-dock-slot">{dockNode}</div> : dockNode)}
    </div>
  );
}

export function StudyPathView(props: StudyPathViewProps) {
  const {
    placementKey,
    label,
    description,
    artworkHtml,
    accent,
    deep,
    topicsCount,
    papersCount,
    noticeHtml,
    masteryItems,
    archiveItems,
    archiveActionsHtml,
    memory,
    onMemoryChange
  } = props;

  const defaultMode: 'mastery' | 'archives' = useMemo(() => {
    if (memory?.mode) return memory.mode;
    return masteryItems.length || !archiveItems.length ? 'mastery' : 'archives';
  }, [memory?.mode, masteryItems.length, archiveItems.length]);

  const [mode, setMode] = useState<'mastery' | 'archives'>(defaultMode);
  const [selectedMastery, setSelectedMastery] = useState<string>(() =>
    masteryItems.find(item => item.key === memory?.mastery)?.key ?? masteryItems[0]?.key ?? ''
  );
  const [selectedArchives, setSelectedArchives] = useState<string>(() =>
    archiveItems.find(item => item.key === memory?.archives)?.key ?? archiveItems[0]?.key ?? ''
  );
  const [masteryDockOpen, setMasteryDockOpen] = useState(false);

  const pageRef = useRef<HTMLElement>(null);
  const layoutRef = useRef<HTMLDivElement>(null);
  const toolbarRef = useRef<HTMLDivElement>(null);
  const masteryDockRef = useRef<HTMLElement>(null);
  const archivesDockRef = useRef<HTMLElement>(null);
  const dockScrollYRef = useRef<number | undefined>(undefined);
  const programmaticScrollUntilRef = useRef<number>(0);
  const restoringFocusRef = useRef(false);
  const pointerSelectingRef = useRef(false);
  const scrollAnimRef = useRef<number | null>(null);
  const tabScrollRef = useRef<Partial<Record<'mastery' | 'archives', number>>>({});
  const prevPlacementRef = useRef<string>(placementKey);
  const pendingTabScrollRef = useRef<number | null>(null);
  const nodeRefs = useRef<{ mastery: Map<string, HTMLButtonElement>; archives: Map<string, HTMLButtonElement> }>({
    mastery: new Map(),
    archives: new Map()
  });

  if (prevPlacementRef.current !== placementKey) {
    prevPlacementRef.current = placementKey;
    tabScrollRef.current = {};
    pendingTabScrollRef.current = null;
  }

  const cancelScrollAnimation = useCallback(() => {
    if (scrollAnimRef.current !== null && typeof window.cancelAnimationFrame === 'function') {
      window.cancelAnimationFrame(scrollAnimRef.current);
    }
    scrollAnimRef.current = null;
  }, []);

  const animateScrollTo = useCallback(
    (targetY: number, immediate: boolean, easing: 'out' | 'inOut' = 'out') => {
      const jump = (y: number) => {
        try {
          window.scrollTo({ top: y, left: window.scrollX, behavior: 'instant' as ScrollBehavior });
        } catch {
          window.scrollTo(window.scrollX, y);
        }
      };
      const maxScroll = Math.max(0, (document.documentElement?.scrollHeight || 0) - window.innerHeight);
      const clamped = Math.max(0, Math.min(maxScroll, targetY));
      const startY = window.scrollY;
      const distance = clamped - startY;
      if (Math.abs(distance) < 1) return;
      cancelScrollAnimation();
      if (immediate || typeof window.requestAnimationFrame !== 'function') {
        programmaticScrollUntilRef.current = performance.now() + 120;
        jump(clamped);
        if (dockScrollYRef.current !== undefined) dockScrollYRef.current = window.scrollY;
        return;
      }
      const duration = easing === 'inOut'
        ? Math.min(820, Math.max(420, 320 + Math.abs(distance) * 0.42))
        : Math.min(620, Math.max(340, 240 + Math.abs(distance) * 0.45));
      const startTime = performance.now();
      const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
      const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
      const curve = easing === 'inOut' ? easeInOutCubic : easeOutCubic;
      const step = (now: number) => {
        const progress = Math.min(1, (now - startTime) / duration);
        const nextY = startY + distance * curve(progress);
        programmaticScrollUntilRef.current = performance.now() + 180;
        jump(nextY);
        if (dockScrollYRef.current !== undefined) dockScrollYRef.current = window.scrollY;
        if (progress < 1) {
          scrollAnimRef.current = window.requestAnimationFrame(step);
        } else {
          scrollAnimRef.current = null;
          programmaticScrollUntilRef.current = performance.now() + 140;
          if (dockScrollYRef.current !== undefined) dockScrollYRef.current = window.scrollY;
        }
      };
      programmaticScrollUntilRef.current = performance.now() + duration + 120;
      scrollAnimRef.current = window.requestAnimationFrame(step);
    },
    [cancelScrollAnimation]
  );

  useEffect(() => {
    const cancelOnUserScroll = () => {
      if (scrollAnimRef.current !== null) {
        programmaticScrollUntilRef.current = Math.max(programmaticScrollUntilRef.current, performance.now() + 180);
        if (dockScrollYRef.current !== undefined) dockScrollYRef.current = window.scrollY;
      }
      cancelScrollAnimation();
    };
    const cancelOnKey = (event: globalThis.KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) {
        const target = event.target as HTMLElement | null;
        if (!target?.closest?.('.mora-select,[role=listbox]')) cancelScrollAnimation();
      }
    };
    window.addEventListener('wheel', cancelOnUserScroll, { passive: true });
    window.addEventListener('touchstart', cancelOnUserScroll, { passive: true });
    window.addEventListener('keydown', cancelOnKey, { passive: true });
    return () => {
      cancelScrollAnimation();
      window.removeEventListener('wheel', cancelOnUserScroll);
      window.removeEventListener('touchstart', cancelOnUserScroll);
      window.removeEventListener('keydown', cancelOnKey);
    };
  }, [cancelScrollAnimation]);

  // Reconcile remembered selection when items or remembered memory change
  useEffect(() => {
    if (memory?.mode && memory.mode !== mode) setMode(memory.mode);
  }, [memory?.mode]);

  useEffect(() => {
    if (!masteryItems.some(i => i.key === selectedMastery)) {
      const next = masteryItems.find(i => i.key === memory?.mastery)?.key ?? masteryItems[0]?.key ?? '';
      setSelectedMastery(next);
    }
  }, [masteryItems, memory?.mastery]);

  useEffect(() => {
    if (!archiveItems.some(i => i.key === selectedArchives)) {
      const next = archiveItems.find(i => i.key === memory?.archives)?.key ?? archiveItems[0]?.key ?? '';
      setSelectedArchives(next);
    }
  }, [archiveItems, memory?.archives]);

  const setTrackNode = useCallback(
    (paneMode: 'mastery' | 'archives', key: string, el: HTMLButtonElement | null) => {
      const bucket = nodeRefs.current[paneMode];
      if (el) bucket.set(key, el);
      else bucket.delete(key);
    },
    []
  );

  const dispatchSelectionEvent = useCallback(
    (targetMode: 'mastery' | 'archives', key: string) => {
      const page = pageRef.current;
      if (!page) return;
      const button = key ? nodeRefs.current[targetMode].get(key) ?? null : null;
      page.dispatchEvent(new window.CustomEvent('mora-path-selection', { detail: { button } }));
    },
    []
  );

  // Sync mascot selection & parent memory
  useLayoutEffect(() => {
    const activeKey = mode === 'mastery' ? selectedMastery : selectedArchives;
    const valid = mode === 'mastery' ? masteryItems.some(i => i.key === activeKey) : archiveItems.some(i => i.key === activeKey);
    dispatchSelectionEvent(mode, valid ? activeKey : '');
    onMemoryChange?.({
      mode,
      mastery: selectedMastery,
      archives: selectedArchives
    });
  }, [mode, selectedMastery, selectedArchives, masteryItems, archiveItems, dispatchSelectionEvent, onMemoryChange]);

  const closeMasteryDock = useCallback(() => {
    dockScrollYRef.current = undefined;
    if (mode !== 'mastery') return;
    const dock = masteryDockRef.current;
    if (!dock || dock.hidden) return;
    if (dock.contains(document.activeElement)) {
      const btn = nodeRefs.current.mastery.get(selectedMastery);
      restoringFocusRef.current = true;
      btn?.focus({ preventScroll: true });
      restoringFocusRef.current = false;
    }
    setMasteryDockOpen(false);
  }, [mode, selectedMastery]);

  // Manage --path-pin, data-path-scrolled, and scroll dismissal of mastery dock
  useEffect(() => {
    const page = pageRef.current;
    const layout = layoutRef.current;
    const toolbar = toolbarRef.current;
    if (!page || !layout) return;

    const nav = document.querySelector('.nav-bar');
    let scrollFrame: number | undefined;
    let pinScrollY = Number.POSITIVE_INFINITY;
    let wasScrolled = page.hasAttribute('data-path-scrolled');

    const syncScrolled = () => {
      const nextScrolled = window.scrollY >= pinScrollY;
      if (nextScrolled !== wasScrolled) {
        wasScrolled = nextScrolled;
        page.toggleAttribute('data-path-scrolled', nextScrolled);
      }
    };

    const updatePins = () => {
      const top = Math.max(0, Math.ceil(nav?.getBoundingClientRect().bottom || 0)) + (window.innerWidth > 660 ? 44 : 8);
      page.style.setProperty('--path-pin', `${top}px`);
      pinScrollY = layout.getBoundingClientRect().top + window.scrollY - top;
      syncScrolled();
    };

    const onScroll = () => {
      if (scrollFrame !== undefined) return;
      scrollFrame = window.requestAnimationFrame(() => {
        scrollFrame = undefined;
        syncScrolled();
        if (scrollAnimRef.current !== null || performance.now() < programmaticScrollUntilRef.current) {
          if (dockScrollYRef.current !== undefined) dockScrollYRef.current = window.scrollY;
          return;
        }
        if (dockScrollYRef.current !== undefined && Math.abs(window.scrollY - dockScrollYRef.current) > 96) {
          closeMasteryDock();
        }
      });
    };

    updatePins();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updatePins, { passive: true });
    let ro: ResizeObserver | undefined;
    if (typeof window.ResizeObserver === 'function') {
      ro = new window.ResizeObserver(updatePins);
      ro.observe(page);
      if (toolbar) ro.observe(toolbar);
      if (nav) ro.observe(nav);
    }

    return () => {
      ro?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updatePins);
      if (scrollFrame !== undefined) window.cancelAnimationFrame(scrollFrame);
    };
  }, [closeMasteryDock]);

  useEffect(() => {
    if (pendingTabScrollRef.current === null) return;
    const targetY = pendingTabScrollRef.current;
    pendingTabScrollRef.current = null;
    const reduced = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (typeof window.requestAnimationFrame !== 'function') {
      animateScrollTo(targetY, reduced, 'inOut');
      return;
    }
    const frame = window.requestAnimationFrame(() => {
      animateScrollTo(targetY, reduced, 'inOut');
    });
    return () => window.cancelAnimationFrame(frame);
  }, [mode, animateScrollTo]);

  function switchMode(nextMode: 'mastery' | 'archives') {
    if (nextMode === mode) return;
    tabScrollRef.current[mode] = window.scrollY;
    const saved = tabScrollRef.current[nextMode];
    const firstVisitToTarget = typeof saved !== 'number';
    pendingTabScrollRef.current = firstVisitToTarget ? 0 : saved;
    if (firstVisitToTarget) {
      // Align mascot and Start paper dock with the top visible item when gliding to top on first switch.
      if (nextMode === 'archives' && archiveItems[0]?.key) setSelectedArchives(archiveItems[0].key);
      else if (nextMode === 'mastery' && masteryItems[0]?.key) setSelectedMastery(masteryItems[0].key);
    }
    dockScrollYRef.current = undefined;
    setMasteryDockOpen(false);
    setMode(nextMode);
  }

  const scrollTargetIntoView = useCallback((target: HTMLElement, expectDockOpen: boolean, center = false) => {
    if (!toolbarRef.current) return;
    const dock = mode === 'mastery' ? masteryDockRef.current : archivesDockRef.current;
    const openDock = dock && !dock.hidden ? dock : null;
    const rect = target.getBoundingClientRect();
    const top = toolbarRef.current.getBoundingClientRect().bottom + 16;
    const dockHeight = openDock ? openDock.getBoundingClientRect().height : (expectDockOpen ? 168 : 0);
    const bottomLimit = window.innerHeight - (dockHeight ? dockHeight + 24 : 16);
    let delta = 0;
    if (center) {
      const anchorY = top + (bottomLimit - top) * 0.44;
      delta = (rect.top + rect.height * 0.5) - anchorY;
    } else if (rect.top < top) {
      delta = rect.top - top;
    } else if (rect.bottom > bottomLimit) {
      delta = rect.bottom - bottomLimit;
    }
    const threshold = center ? 6 : 2;
    if (Math.abs(delta) <= threshold) return;
    const reduced = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    animateScrollTo(window.scrollY + delta, reduced);
  }, [animateScrollTo, mode]);

  function handleSelect(paneMode: 'mastery' | 'archives', key: string, fromKeyboard: boolean) {
    pointerSelectingRef.current = false;
    if (paneMode === 'mastery') {
      const sameKey = selectedMastery === key;
      setSelectedMastery(key);
      setMasteryDockOpen(true);
      dockScrollYRef.current = window.scrollY;
      programmaticScrollUntilRef.current = Math.max(programmaticScrollUntilRef.current, performance.now() + 450);
      if (sameKey) dispatchSelectionEvent(paneMode, key);
      requestAnimationFrame(() => {
        dockScrollYRef.current = window.scrollY;
        const node = nodeRefs.current.mastery.get(key);
        if (node) scrollTargetIntoView(node, true, true);
        if (fromKeyboard) {
          masteryDockRef.current?.querySelector<HTMLButtonElement>('[data-path-actions]:not([hidden]) button')?.focus({
            preventScroll: true
          });
        }
      });
    } else {
      const sameKey = selectedArchives === key;
      setSelectedArchives(key);
      if (sameKey) dispatchSelectionEvent(paneMode, key);
      requestAnimationFrame(() => {
        const node = nodeRefs.current.archives.get(key);
        if (node) scrollTargetIntoView(node, true, true);
      });
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    pointerSelectingRef.current = false;
    if (event.key === 'Escape') closeMasteryDock();
  }

  function handlePointerDownCapture(event: PointerEvent<HTMLElement>) {
    const target = event.target;
    pointerSelectingRef.current = target instanceof Element && Boolean(target.closest('[data-path-node]'));
  }

  function handleFocusIn(event: FocusEvent<HTMLElement>) {
    if (restoringFocusRef.current || pointerSelectingRef.current || !toolbarRef.current) return;
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    if (target.matches('[data-path-node]') && !target.matches(':focus-visible')) return;
    const activePane = pageRef.current?.querySelector(`[data-path-pane="${mode}"]`);
    if (!activePane || !activePane.contains(target) || target.closest('.mora-path-dock')) return;
    const dock = mode === 'mastery' ? masteryDockRef.current : archivesDockRef.current;
    scrollTargetIntoView(target, !!(dock && !dock.hidden));
  }

  const rootStyle = { '--path-accent': accent, '--path-deep': deep } as CSSProperties;

  return (
    <main
      ref={pageRef}
      className="mora-module-path"
      data-react-study-path=""
      data-module-path={placementKey}
      data-path-mode-view={mode}
      style={rootStyle}
      onPointerDownCapture={handlePointerDownCapture}
      onKeyDown={handleKeyDown}
      onFocusCapture={handleFocusIn}
    >
      <div ref={layoutRef} className="mora-path-layout">
        <div className="mora-path-summary">
          <button type="button" className="demo-back mora-path-back" data-demo-back="" aria-label="Back">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 12H4m7-7-7 7 7 7" />
            </svg>
          </button>
          <aside className="mora-path-info">
            <div dangerouslySetInnerHTML={{ __html: artworkHtml }} />
            <h1>{label}</h1>
            <p>{description}</p>
            <dl>
              <div>
                <dt>Topics</dt>
                <dd>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M3 5h5a4 4 0 0 1 4 3 4 4 0 0 1 4-3h5v13h-5a4 4 0 0 0-4 2 4 4 0 0 0-4-2H3zM12 8v12" />
                  </svg>
                  {topicsCount}
                </dd>
              </div>
              <div>
                <dt>Complete papers</dt>
                <dd>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6 3h8l4 4v14H6zM14 3v5h4m-9 4h6m-6 4h6" />
                  </svg>
                  {papersCount}
                </dd>
              </div>
            </dl>
          </aside>
        </div>

        <section className="mora-path-study" aria-label="Learning Path">
          <div ref={toolbarRef} className="mora-path-toolbar">
            <div className="mora-path-modes" role="group" aria-label="Study mode">
              <button
                type="button"
                data-path-mode="mastery"
                aria-pressed={mode === 'mastery'}
                onClick={() => switchMode('mastery')}
              >
                Topic Mastery
              </button>
              <button
                type="button"
                data-path-mode="archives"
                aria-pressed={mode === 'archives'}
                onClick={() => switchMode('archives')}
              >
                Exam Archives
              </button>
            </div>
          </div>

          {noticeHtml ? <div dangerouslySetInnerHTML={{ __html: noticeHtml }} /> : null}

          <PathPane
            mode="mastery"
            active={mode === 'mastery'}
            items={masteryItems}
            selectedKey={selectedMastery}
            dockHidden={!masteryDockOpen}
            emptyLabel="No topic practice is available yet."
            moduleName={label}
            accent={accent}
            onSwitchToArchives={() => switchMode('archives')}
            onSelect={(key, fromKeyboard) => handleSelect('mastery', key, fromKeyboard)}
            setTrackNode={setTrackNode}
            dockRef={masteryDockRef}
          />

          <PathPane
            mode="archives"
            active={mode === 'archives'}
            items={archiveItems}
            selectedKey={selectedArchives}
            dockHidden={false}
            emptyLabel="No complete papers are available yet."
            secondaryHtml={archiveActionsHtml}
            onSelect={(key, fromKeyboard) => handleSelect('archives', key, fromKeyboard)}
            setTrackNode={setTrackNode}
            dockRef={archivesDockRef}
          />
        </section>
      </div>
    </main>
  );
}
