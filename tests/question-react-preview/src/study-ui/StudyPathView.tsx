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
  archiveSub?: 'past' | 'target';
  mastery?: string;
  archives?: string;
  targetArchives?: string;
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
  targetArchiveItems?: StudyPathNodeItem[];
  hasMixedPractice?: boolean;
  mixedCardHtml?: string;
  archiveActionsHtml: string;
  memory?: StudyPathMemory;
  onMemoryChange?: (next: StudyPathMemory) => void;
  /** Optional scroll container for isolated Shadow DOM previews (defaults to window in live production). */
  scrollContainer?: HTMLElement | null;
  /** Keeps the Topic Mastery action dock visible on initial render when true. */
  defaultMasteryDockOpen?: boolean;
}

type PaneKey = 'mastery' | 'archives' | 'targetArchives';

function MixedPracticeDeckCard({ html }: { html?: string }) {
  const markup =
    html ||
    (typeof window !== 'undefined'
      ? (window as unknown as { MoraDesktopUI?: { mixedCardHtml?: () => string } }).MoraDesktopUI?.mixedCardHtml?.()
      : '') ||
    '<button type="button" class="mora-mixed-card" data-study-path-start="setup" data-mixed-practice-card=""><div class="mora-mixed-card-inner"><div class="mora-mixed-card-copy"><h3>Mixed Practice</h3><span class="mora-mixed-card-cta"><span>Start →</span></span></div></div></button>';
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}

function PlatformFootprint({ completed, kind }: { completed?: boolean; kind: 'topic' | 'past' | 'target' }) {
  const glyph = completed
    ? 'm-8 0 5 5 11-11'
    : kind === 'past'
      ? 'M-7-9H3l4 4V9H-7ZM3-9v4h4M-3 1h6m-6 4h6'
      : kind === 'target'
        ? 'M0-9a9 9 0 1 0 0 18a9 9 0 1 0 0-18ZM0-4a4 4 0 1 0 0 8a4 4 0 1 0 0-8ZM0-12v3M0 9v3M-12 0h3M9 0h3'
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

interface TargetEmptyHostProps {
  moduleKey: string;
  label: string;
  accent: string;
  deep: string;
  topicsCount: number;
  pastPapersCount: number;
  hasMixedPractice: boolean;
  onGoToPastPapers: () => void;
  onOpenMixedPractice: () => void;
}

const TARGET_EMPTY_THEMES: Record<string, { accent: string; accentDark: string; accentSoft: string; accentBorder: string }> = {
  mechanics: { accent: '#D97706', accentDark: '#9A4D04', accentSoft: '#FFF8EB', accentBorder: '#EDC17A' },
  mathematics: { accent: '#D11D4E', accentDark: '#9E143A', accentSoft: '#FFF2F6', accentBorder: '#EE9FB5' },
  math: { accent: '#D11D4E', accentDark: '#9E143A', accentSoft: '#FFF2F6', accentBorder: '#EE9FB5' },
  fluid: { accent: '#2563EB', accentDark: '#1D4ED8', accentSoft: '#EFF6FF', accentBorder: '#A3C2FA' },
  'fluid-mechanics': { accent: '#2563EB', accentDark: '#1D4ED8', accentSoft: '#EFF6FF', accentBorder: '#A3C2FA' },
  'material-science': { accent: '#15A842', accentDark: '#0F7F31', accentSoft: '#EEFAF2', accentBorder: '#97DEB0' },
  materials: { accent: '#15A842', accentDark: '#0F7F31', accentSoft: '#EEFAF2', accentBorder: '#97DEB0' },
  cs: { accent: '#7C3AED', accentDark: '#5B21B6', accentSoft: '#F6F1FF', accentBorder: '#C5AEFA' },
  'computer-science': { accent: '#7C3AED', accentDark: '#5B21B6', accentSoft: '#F6F1FF', accentBorder: '#C5AEFA' },
  electrical: { accent: '#0284C7', accentDark: '#0369A1', accentSoft: '#F0F9FF', accentBorder: '#7DD3FC' },
  'electrical-fundamentals': { accent: '#0284C7', accentDark: '#0369A1', accentSoft: '#F0F9FF', accentBorder: '#7DD3FC' }
};

function resolveTargetEmptyTheme(moduleKey: string, label: string, accent: string, deep: string) {
  const k = `${moduleKey || ''} ${label || ''}`.toLowerCase();
  if (k.includes('mechanic') && !k.includes('fluid')) return TARGET_EMPTY_THEMES.mechanics;
  if (k.includes('math')) return TARGET_EMPTY_THEMES.mathematics;
  if (k.includes('fluid')) return TARGET_EMPTY_THEMES.fluid;
  if (k.includes('material')) return TARGET_EMPTY_THEMES['material-science'];
  if (k.includes('computer') || /\bcs\b/.test(k)) return TARGET_EMPTY_THEMES.cs;
  if (k.includes('electric')) return TARGET_EMPTY_THEMES.electrical;
  return {
    accent: accent || '#3B5BFF',
    accentDark: deep || '#253ECC',
    accentSoft: '#F4F7FF',
    accentBorder: '#B4C4FF'
  };
}

function TargetPapersEmptyHost(props: TargetEmptyHostProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const callbacksRef = useRef({
    onGoToPastPapers: props.onGoToPastPapers,
    onOpenMixedPractice: props.onOpenMixedPractice
  });
  callbacksRef.current = {
    onGoToPastPapers: props.onGoToPastPapers,
    onOpenMixedPractice: props.onOpenMixedPractice
  };

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let cancelled = false;
    const palette = resolveTargetEmptyTheme(props.moduleKey, props.label, props.accent, props.deep);
    const mountNow = () => {
      const api = (window as unknown as {
        MoraModulesPages?: {
          mountTargetPapersEmpty?: (el: HTMLElement, p: Record<string, unknown>) => void;
          unmount?: (el: HTMLElement) => void;
        };
      }).MoraModulesPages;
      if (cancelled || !host.isConnected || typeof api?.mountTargetPapersEmpty !== 'function') return false;
      api.mountTargetPapersEmpty(host, {
        theme: {
          name: props.label || 'this module',
          topics: props.topicsCount,
          papers: props.pastPapersCount,
          ...palette
        },
        hasPastPapers: props.pastPapersCount > 0,
        hasMixedPractice: props.hasMixedPractice,
        onGoToPastPapers: () => callbacksRef.current.onGoToPastPapers(),
        onOpenMixedPractice: () => callbacksRef.current.onOpenMixedPractice()
      });
      setMounted(true);
      return true;
    };

    if (!mountNow()) {
      const preload = (window as unknown as { preloadModulesPagesBundle?: () => Promise<unknown> }).preloadModulesPagesBundle;
      if (typeof preload === 'function') {
        void preload().then(() => { mountNow(); }).catch(() => {});
      }
    }

    return () => {
      cancelled = true;
      (window as unknown as { MoraModulesPages?: { unmount?: (el: HTMLElement) => void } })
        .MoraModulesPages?.unmount?.(host);
    };
  }, [props.moduleKey, props.label, props.accent, props.deep, props.topicsCount, props.pastPapersCount, props.hasMixedPractice]);

  return (
    <div data-target-papers-empty-wrap="">
      <div ref={hostRef} data-mora-widget="inline" data-target-papers-empty="" />
      {!mounted ? (
        <div className="mora-path-empty mora-path-empty-mastery">
          <h3>No target papers available yet</h3>
          <p>Curated target papers for {props.label || 'this module'} are being prepared. Past papers are ready to practise now.</p>
          {props.pastPapersCount > 0 ? (
            <button
              type="button"
              className="mora-path-empty-cta"
              style={props.accent ? { color: props.accent } : undefined}
              onClick={props.onGoToPastPapers}
            >
              <span>Go to Past Papers</span>
              <span className="mora-path-empty-arrow" aria-hidden="true">→</span>
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

interface PathPaneProps {
  paneKey: PaneKey;
  kind: 'topic' | 'past' | 'target';
  active: boolean;
  items: StudyPathNodeItem[];
  selectedKey: string;
  dockHidden: boolean;
  emptyTitle: string;
  emptyBody: string;
  emptyCtaLabel?: string;
  accent?: string;
  onEmptyCta?: () => void;
  customEmptyNode?: React.ReactNode;
  secondaryHtml?: string;
  onSelect: (key: string, fromKeyboard: boolean) => void;
  setTrackNode: (paneKey: PaneKey, key: string, el: HTMLButtonElement | null) => void;
  dockRef: React.RefObject<HTMLElement | null>;
}

function PathPane(props: PathPaneProps) {
  const {
    paneKey,
    kind,
    active,
    items,
    selectedKey,
    dockHidden,
    emptyTitle,
    emptyBody,
    emptyCtaLabel,
    accent,
    onEmptyCta,
    customEmptyNode,
    secondaryHtml,
    onSelect,
    setTrackNode,
    dockRef
  } = props;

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

  const dockNode = items.length ? (
    <section
      ref={dockRef}
      className="mora-path-dock"
      id={`path-dock-${paneKey}`}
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
    <div data-path-pane={paneKey} hidden={!active}>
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
                <li key={item.key} data-path-bend={idx % 4}>
                  <button
                    ref={el => setTrackNode(paneKey, item.key, el)}
                    type="button"
                    className="mora-path-node"
                    data-react-platform=""
                    data-path-node={idx}
                    data-path-key={item.key}
                    data-path-title={item.label}
                    data-path-detail={item.detail}
                    aria-controls={`path-dock-${paneKey}`}
                    aria-pressed={pressed}
                    onClick={event => onSelect(item.key, event.detail === 0)}
                  >
                    <PlatformFootprint completed={item.completed} kind={kind} />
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
      ) : customEmptyNode ? (
        customEmptyNode
      ) : (
        <div className="mora-path-empty mora-path-empty-mastery">
          <h3>{emptyTitle}</h3>
          <p>{emptyBody}</p>
          {emptyCtaLabel && onEmptyCta ? (
            <button
              type="button"
              className="mora-path-empty-cta"
              style={accent ? { color: accent } : undefined}
              onClick={onEmptyCta}
            >
              <span>{emptyCtaLabel}</span>
              <span className="mora-path-empty-arrow" aria-hidden="true">→</span>
            </button>
          ) : null}
        </div>
      )}
      {secondaryHtml ? (
        <div className="mora-path-secondary" dangerouslySetInnerHTML={{ __html: secondaryHtml }} />
      ) : null}
      {dockNode && (paneKey === 'mastery' ? <div className="mora-path-dock-slot">{dockNode}</div> : dockNode)}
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
    targetArchiveItems = [],
    hasMixedPractice = false,
    mixedCardHtml,
    archiveActionsHtml,
    memory,
    onMemoryChange,
    scrollContainer = null,
    defaultMasteryDockOpen = false
  } = props;

  // Strip any legacy bottom mixed platform item so Mixed Practice lives cleanly in its own card
  const cleanMasteryItems = useMemo(() => masteryItems.filter(item => !item.mixed), [masteryItems]);
  const showMixedCard = hasMixedPractice || masteryItems.some(item => item.mixed);

  const defaultMode: 'mastery' | 'archives' = useMemo(() => {
    if (memory?.mode) return memory.mode;
    return cleanMasteryItems.length || (!archiveItems.length && !targetArchiveItems.length) ? 'mastery' : 'archives';
  }, [memory?.mode, cleanMasteryItems.length, archiveItems.length, targetArchiveItems.length]);

  const defaultArchiveSub: 'past' | 'target' = useMemo(() => {
    if (memory?.archiveSub) return memory.archiveSub;
    return archiveItems.length || !targetArchiveItems.length ? 'past' : 'target';
  }, [memory?.archiveSub, archiveItems.length, targetArchiveItems.length]);

  const [mode, setMode] = useState<'mastery' | 'archives'>(defaultMode);
  const [archiveSub, setArchiveSub] = useState<'past' | 'target'>(defaultArchiveSub);
  const [selectedMastery, setSelectedMastery] = useState<string>(() =>
    cleanMasteryItems.find(item => item.key === memory?.mastery)?.key ?? cleanMasteryItems[0]?.key ?? ''
  );
  const [selectedArchives, setSelectedArchives] = useState<string>(() =>
    archiveItems.find(item => item.key === memory?.archives)?.key ?? archiveItems[0]?.key ?? ''
  );
  const [selectedTargetArchives, setSelectedTargetArchives] = useState<string>(() =>
    targetArchiveItems.find(item => item.key === memory?.targetArchives)?.key ?? targetArchiveItems[0]?.key ?? ''
  );
  const [masteryDockOpen, setMasteryDockOpen] = useState(Boolean(defaultMasteryDockOpen));

  const activePane: PaneKey = mode === 'mastery' ? 'mastery' : archiveSub === 'target' ? 'targetArchives' : 'archives';

  const pageRef = useRef<HTMLElement>(null);
  const layoutRef = useRef<HTMLDivElement>(null);
  const toolbarRef = useRef<HTMLDivElement>(null);
  const masteryDockRef = useRef<HTMLElement>(null);
  const archivesDockRef = useRef<HTMLElement>(null);
  const targetDockRef = useRef<HTMLElement>(null);
  const dockScrollYRef = useRef<number | undefined>(undefined);
  const programmaticScrollUntilRef = useRef<number>(0);
  const restoringFocusRef = useRef(false);
  const pointerSelectingRef = useRef(false);
  const scrollAnimRef = useRef<number | null>(null);
  const tabScrollRef = useRef<Partial<Record<PaneKey, number>>>({});
  const prevPlacementRef = useRef<string>(placementKey);
  const pendingTabScrollRef = useRef<number | null>(null);
  const nodeRefs = useRef<Record<PaneKey, Map<string, HTMLButtonElement>>>({
    mastery: new Map(),
    archives: new Map(),
    targetArchives: new Map()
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

  const getScrollY = useCallback(
    () => (scrollContainer ? scrollContainer.scrollTop : window.scrollY),
    [scrollContainer]
  );

  const animateScrollTo = useCallback(
    (targetY: number, immediate: boolean, easing: 'out' | 'inOut' = 'out') => {
      const jump = (y: number) => {
        if (scrollContainer) {
          scrollContainer.scrollTop = y;
          return;
        }
        try {
          window.scrollTo({ top: y, left: window.scrollX, behavior: 'instant' as ScrollBehavior });
        } catch {
          window.scrollTo(window.scrollX, y);
        }
      };
      const maxScroll = scrollContainer
        ? Math.max(0, scrollContainer.scrollHeight - scrollContainer.clientHeight)
        : Math.max(0, (document.documentElement?.scrollHeight || 0) - window.innerHeight);
      const clamped = Math.max(0, Math.min(maxScroll, targetY));
      const startY = getScrollY();
      const distance = clamped - startY;
      if (Math.abs(distance) < 1) return;
      cancelScrollAnimation();
      if (immediate || typeof window.requestAnimationFrame !== 'function') {
        programmaticScrollUntilRef.current = performance.now() + 120;
        jump(clamped);
        if (dockScrollYRef.current !== undefined) dockScrollYRef.current = getScrollY();
        return;
      }
      const duration = easing === 'inOut'
        ? Math.min(540, Math.max(280, 240 + Math.abs(distance) * 0.3))
        : Math.min(420, Math.max(220, 180 + Math.abs(distance) * 0.28));
      const startTime = performance.now();
      const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
      const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
      const curve = easing === 'inOut' ? easeInOutCubic : easeOutCubic;
      const step = (now: number) => {
        const progress = Math.min(1, (now - startTime) / duration);
        const nextY = startY + distance * curve(progress);
        programmaticScrollUntilRef.current = performance.now() + 180;
        jump(nextY);
        if (dockScrollYRef.current !== undefined) dockScrollYRef.current = getScrollY();
        if (progress < 1) {
          scrollAnimRef.current = window.requestAnimationFrame(step);
        } else {
          scrollAnimRef.current = null;
          programmaticScrollUntilRef.current = performance.now() + 140;
          if (dockScrollYRef.current !== undefined) dockScrollYRef.current = getScrollY();
        }
      };
      programmaticScrollUntilRef.current = performance.now() + duration + 120;
      scrollAnimRef.current = window.requestAnimationFrame(step);
    },
    [cancelScrollAnimation, scrollContainer, getScrollY]
  );

  useEffect(() => {
    const cancelOnUserScroll = () => {
      if (scrollAnimRef.current !== null) {
        programmaticScrollUntilRef.current = Math.max(programmaticScrollUntilRef.current, performance.now() + 180);
        if (dockScrollYRef.current !== undefined) dockScrollYRef.current = getScrollY();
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

  useEffect(() => {
    if (memory?.mode && memory.mode !== mode) setMode(memory.mode);
  }, [memory?.mode]);

  useEffect(() => {
    if (memory?.archiveSub && memory.archiveSub !== archiveSub) setArchiveSub(memory.archiveSub);
  }, [memory?.archiveSub]);

  useEffect(() => {
    if (!cleanMasteryItems.some(i => i.key === selectedMastery)) {
      const next = cleanMasteryItems.find(i => i.key === memory?.mastery)?.key ?? cleanMasteryItems[0]?.key ?? '';
      setSelectedMastery(next);
    }
  }, [cleanMasteryItems, memory?.mastery]);

  useEffect(() => {
    if (!archiveItems.some(i => i.key === selectedArchives)) {
      const next = archiveItems.find(i => i.key === memory?.archives)?.key ?? archiveItems[0]?.key ?? '';
      setSelectedArchives(next);
    }
  }, [archiveItems, memory?.archives]);

  useEffect(() => {
    if (!targetArchiveItems.some(i => i.key === selectedTargetArchives)) {
      const next = targetArchiveItems.find(i => i.key === memory?.targetArchives)?.key ?? targetArchiveItems[0]?.key ?? '';
      setSelectedTargetArchives(next);
    }
  }, [targetArchiveItems, memory?.targetArchives]);

  const setTrackNode = useCallback(
    (paneKey: PaneKey, key: string, el: HTMLButtonElement | null) => {
      const bucket = nodeRefs.current[paneKey];
      if (el) bucket.set(key, el);
      else bucket.delete(key);
    },
    []
  );

  const dispatchSelectionEvent = useCallback(
    (targetPane: PaneKey, key: string) => {
      const page = pageRef.current;
      if (!page) return;
      const button = key ? nodeRefs.current[targetPane].get(key) ?? null : null;
      page.dispatchEvent(new window.CustomEvent('mora-path-selection', { detail: { button } }));
    },
    []
  );

  useLayoutEffect(() => {
    const activeKey =
      activePane === 'mastery'
        ? selectedMastery
        : activePane === 'archives'
          ? selectedArchives
          : selectedTargetArchives;
    const list =
      activePane === 'mastery'
        ? cleanMasteryItems
        : activePane === 'archives'
          ? archiveItems
          : targetArchiveItems;
    const valid = list.some(i => i.key === activeKey);
    dispatchSelectionEvent(activePane, valid ? activeKey : '');
    onMemoryChange?.({
      mode,
      archiveSub,
      mastery: selectedMastery,
      archives: selectedArchives,
      targetArchives: selectedTargetArchives
    });
  }, [
    mode,
    archiveSub,
    activePane,
    selectedMastery,
    selectedArchives,
    selectedTargetArchives,
    cleanMasteryItems,
    archiveItems,
    targetArchiveItems,
    dispatchSelectionEvent,
    onMemoryChange
  ]);

  const closeMasteryDock = useCallback(() => {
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

  useEffect(() => {
    const page = pageRef.current;
    const layout = layoutRef.current;
    const toolbar = toolbarRef.current;
    if (!page || !layout) return;

    const nav = scrollContainer
      ? scrollContainer.querySelector('header, .nav-bar')
      : document.querySelector('.nav-bar');
    const scrollTarget: EventTarget = scrollContainer || window;
    let scrollFrame: number | undefined;
    let pinScrollY = Number.POSITIVE_INFINITY;
    let wasScrolled = page.hasAttribute('data-path-scrolled');

    const syncScrolled = () => {
      const nextScrolled = getScrollY() >= pinScrollY;
      if (nextScrolled !== wasScrolled) {
        wasScrolled = nextScrolled;
        page.toggleAttribute('data-path-scrolled', nextScrolled);
      }
    };

    const updatePins = () => {
      const top = Math.max(0, Math.ceil(nav?.getBoundingClientRect().bottom || 0)) + (window.innerWidth > 660 ? 44 : 8);
      page.style.setProperty('--path-pin', `${top}px`);
      pinScrollY = layout.getBoundingClientRect().top + getScrollY() - top;
      syncScrolled();
    };

    const onScroll = () => {
      if (scrollFrame !== undefined) return;
      scrollFrame = window.requestAnimationFrame(() => {
        scrollFrame = undefined;
        syncScrolled();
        if (scrollAnimRef.current !== null || performance.now() < programmaticScrollUntilRef.current) {
          if (dockScrollYRef.current !== undefined) dockScrollYRef.current = getScrollY();
          return;
        }
        if (dockScrollYRef.current !== undefined && Math.abs(getScrollY() - dockScrollYRef.current) > 96) {
          closeMasteryDock();
        }
      });
    };

    updatePins();
    scrollTarget.addEventListener('scroll', onScroll, { passive: true });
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
      scrollTarget.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updatePins);
      if (scrollFrame !== undefined) window.cancelAnimationFrame(scrollFrame);
    };
  }, [closeMasteryDock, scrollContainer, getScrollY]);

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
  }, [activePane, animateScrollTo]);

  function switchPane(nextMode: 'mastery' | 'archives', nextSub?: 'past' | 'target') {
    const resolvedSub = nextSub ?? archiveSub;
    const nextPane: PaneKey = nextMode === 'mastery' ? 'mastery' : resolvedSub === 'target' ? 'targetArchives' : 'archives';
    if (nextPane === activePane && nextMode === mode) return;
    tabScrollRef.current[activePane] = getScrollY();
    const saved = tabScrollRef.current[nextPane];
    const firstVisitToTarget = typeof saved !== 'number';
    pendingTabScrollRef.current = firstVisitToTarget ? 0 : saved;
    if (firstVisitToTarget) {
      if (nextPane === 'archives' && archiveItems[0]?.key) setSelectedArchives(archiveItems[0].key);
      else if (nextPane === 'targetArchives' && targetArchiveItems[0]?.key) setSelectedTargetArchives(targetArchiveItems[0].key);
      else if (nextPane === 'mastery' && cleanMasteryItems[0]?.key) setSelectedMastery(cleanMasteryItems[0].key);
    }
    dockScrollYRef.current = undefined;
    setMasteryDockOpen(false);
    setMode(nextMode);
    if (nextSub) setArchiveSub(nextSub);
  }

  const activeDockRef =
    activePane === 'mastery' ? masteryDockRef : activePane === 'archives' ? archivesDockRef : targetDockRef;

  const scrollTargetIntoView = useCallback((target: HTMLElement, expectDockOpen: boolean, center = false) => {
    if (!toolbarRef.current) return;
    const dock = activeDockRef.current;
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
    animateScrollTo(getScrollY() + delta, reduced);
  }, [animateScrollTo, activeDockRef, getScrollY]);

  function handleSelect(paneKey: PaneKey, key: string, fromKeyboard: boolean) {
    pointerSelectingRef.current = false;
    if (paneKey === 'mastery') {
      const sameKey = selectedMastery === key;
      setSelectedMastery(key);
      setMasteryDockOpen(true);
      dockScrollYRef.current = getScrollY();
      programmaticScrollUntilRef.current = Math.max(programmaticScrollUntilRef.current, performance.now() + 450);
      if (sameKey) dispatchSelectionEvent(paneKey, key);
      requestAnimationFrame(() => {
        dockScrollYRef.current = getScrollY();
        const node = nodeRefs.current.mastery.get(key);
        if (node) scrollTargetIntoView(node, true, true);
        if (fromKeyboard) {
          masteryDockRef.current?.querySelector<HTMLButtonElement>('[data-path-actions]:not([hidden]) button')?.focus({
            preventScroll: true
          });
        }
      });
    } else if (paneKey === 'archives') {
      const sameKey = selectedArchives === key;
      setSelectedArchives(key);
      if (sameKey) dispatchSelectionEvent(paneKey, key);
      requestAnimationFrame(() => {
        const node = nodeRefs.current.archives.get(key);
        if (node) scrollTargetIntoView(node, true, true);
      });
    } else {
      const sameKey = selectedTargetArchives === key;
      setSelectedTargetArchives(key);
      if (sameKey) dispatchSelectionEvent(paneKey, key);
      requestAnimationFrame(() => {
        const node = nodeRefs.current.targetArchives.get(key);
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
    const paneEl = pageRef.current?.querySelector(`[data-path-pane="${activePane}"]`);
    if (!paneEl || !paneEl.contains(target) || target.closest('.mora-path-dock')) return;
    const dock = activeDockRef.current;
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
      data-archive-sub-view={archiveSub}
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
          {showMixedCard ? <MixedPracticeDeckCard html={mixedCardHtml} /> : null}
        </div>

        <section className="mora-path-study" aria-label="Learning Path">
          <div ref={toolbarRef} className="mora-path-toolbar">
            <div
              className={`mora-path-modes mora-path-modes--morph${mode === 'archives' ? ' is-archives' : ''}`}
              role="group"
              aria-label="Study mode"
            >
              <button
                type="button"
                className="mora-path-mode-left"
                data-path-mode="mastery"
                aria-pressed={mode === 'mastery'}
                onClick={() => switchPane('mastery')}
              >
                Topic Mastery
              </button>

              <div className={`mora-path-mode-right${mode === 'archives' ? ' is-expanded' : ''}`}>
                <button
                  type="button"
                  className={`mora-path-mode-collapsed${mode === 'archives' ? ' is-hidden' : ''}`}
                  data-path-mode="archives"
                  aria-pressed={mode === 'archives'}
                  aria-hidden={mode === 'archives'}
                  tabIndex={mode === 'archives' ? -1 : 0}
                  onClick={() => switchPane('archives', archiveSub)}
                >
                  Exam Archives
                </button>

                <div
                  className={`mora-path-mode-split${mode !== 'archives' ? ' is-hidden' : ''}`}
                  aria-hidden={mode !== 'archives'}
                >
                  <span
                    aria-hidden="true"
                    className={`mora-path-mode-glide${archiveSub === 'target' ? ' is-target' : ''}`}
                  />
                  <button
                    type="button"
                    className="mora-path-mode-sub"
                    data-archive-sub="past"
                    aria-pressed={mode === 'archives' && archiveSub === 'past'}
                    tabIndex={mode === 'archives' ? 0 : -1}
                    onClick={() => switchPane('archives', 'past')}
                  >
                    Past Papers
                  </button>
                  <button
                    type="button"
                    className="mora-path-mode-sub"
                    data-archive-sub="target"
                    aria-pressed={mode === 'archives' && archiveSub === 'target'}
                    tabIndex={mode === 'archives' ? 0 : -1}
                    onClick={() => switchPane('archives', 'target')}
                  >
                    Target Papers
                  </button>
                </div>
              </div>
            </div>
          </div>

          {noticeHtml ? <div dangerouslySetInnerHTML={{ __html: noticeHtml }} /> : null}

          <PathPane
            paneKey="mastery"
            kind="topic"
            active={activePane === 'mastery'}
            items={cleanMasteryItems}
            selectedKey={selectedMastery}
            dockHidden={!masteryDockOpen}
            emptyTitle="No topic practice is available yet."
            emptyBody={`Past papers for ${label || 'this module'} are ready to practise now while topic sets are being prepared.`}
            emptyCtaLabel="Go to Exam Archives"
            accent={accent}
            onEmptyCta={() => switchPane('archives', 'past')}
            onSelect={(key, fromKeyboard) => handleSelect('mastery', key, fromKeyboard)}
            setTrackNode={setTrackNode}
            dockRef={masteryDockRef}
          />

          <PathPane
            paneKey="archives"
            kind="past"
            active={activePane === 'archives'}
            items={archiveItems}
            selectedKey={selectedArchives}
            dockHidden={false}
            emptyTitle="No past papers are available yet."
            emptyBody={`Complete past papers for ${label || 'this module'} will appear here once published.`}
            emptyCtaLabel={targetArchiveItems.length ? 'Go to Target Papers' : undefined}
            accent={accent}
            onEmptyCta={targetArchiveItems.length ? () => switchPane('archives', 'target') : undefined}
            secondaryHtml={archiveActionsHtml}
            onSelect={(key, fromKeyboard) => handleSelect('archives', key, fromKeyboard)}
            setTrackNode={setTrackNode}
            dockRef={archivesDockRef}
          />

          <PathPane
            paneKey="targetArchives"
            kind="target"
            active={activePane === 'targetArchives'}
            items={targetArchiveItems}
            selectedKey={selectedTargetArchives}
            dockHidden={false}
            emptyTitle="No target papers available yet"
            emptyBody={`Curated target papers for ${label || 'this module'} are being prepared. Past papers are ready to practise now.`}
            emptyCtaLabel={archiveItems.length ? 'Go to Past Papers' : undefined}
            accent={accent}
            onEmptyCta={archiveItems.length ? () => switchPane('archives', 'past') : undefined}
            customEmptyNode={
              <TargetPapersEmptyHost
                moduleKey={props.moduleKey}
                label={label}
                accent={accent}
                deep={deep}
                topicsCount={topicsCount}
                pastPapersCount={archiveItems.length}
                hasMixedPractice={showMixedCard}
                onGoToPastPapers={() => switchPane('archives', 'past')}
                onOpenMixedPractice={() => {
                  const opener = (window as unknown as { openStudyPathSetup?: () => void }).openStudyPathSetup;
                  if (typeof opener === 'function') opener();
                }}
              />
            }
            onSelect={(key, fromKeyboard) => handleSelect('targetArchives', key, fromKeyboard)}
            setTrackNode={setTrackNode}
            dockRef={targetDockRef}
          />
        </section>
      </div>
    </main>
  );
}
