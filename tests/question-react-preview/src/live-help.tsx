import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { MutableRefObject } from 'react';
import { createPortal, flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { HelpDisclosure } from './HelpDisclosure';

type State = { checked: boolean; paused: boolean; revealModel?: boolean };
type Content = {
  hints: HTMLElement | null;
  explanation: HTMLElement | null;
  action: HTMLElement;
  visualRegion: HTMLElement;
  visual?: HTMLElement;
  onOpenExplanation?: () => void;
  onAskJanuda?: () => void;
};

function LiveHelp({
  checked,
  paused,
  revealModel,
  content,
  host,
  closeRef
}: State & { content: Content; host: HTMLElement; closeRef: MutableRefObject<(() => void) | null> }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const heading = useRef<HTMLHeadingElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const hintSlot = useRef<HTMLDivElement>(null);
  const explanationSlot = useRef<HTMLDivElement>(null);
  const available = checked ? !!content.explanation : !!content.hints;
  const shown = open && available;

  closeRef.current = () => setOpen(false);

  useLayoutEffect(() => {
    if (revealModel) setOpen(true);
  }, [revealModel]);

  useEffect(() => {
    if (!shown) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      event.stopPropagation();
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener('keydown', onKeyDown, true);
    return () => document.removeEventListener('keydown', onKeyDown, true);
  }, [shown]);

  useLayoutEffect(() => {
    if (content.hints) hintSlot.current?.append(content.hints);
    if (content.explanation) explanationSlot.current?.append(content.explanation);
    if (content.visual) content.visualRegion.append(content.visual);
    return () => content.visual?.remove();
  }, [content]);

  useLayoutEffect(() => {
    const workspace = host.closest<HTMLElement>('.v2-player-workspace');
    if (workspace) workspace.dataset.guideOpen = String(shown);
    content.visualRegion.hidden = !(shown && checked && content.visual);
    return () => {
      if (workspace) delete workspace.dataset.guideOpen;
      content.visualRegion.hidden = true;
    };
  }, [host, content, shown, checked]);

  useLayoutEffect(() => {
    const title = heading.current;
    if (!shown || !title) return;
    const panel = title.closest('.help-panel');
    const disclosure = panel?.closest('.help-wrap');
    title.focus({ preventScroll: true });
    if (!matchMedia('(max-width: 850px)').matches) return;
    let cancelled = false;
    const frame = requestAnimationFrame(async () => {
      await Promise.allSettled(disclosure?.getAnimations().map(animation => animation.finished) ?? []);
      if (!cancelled && panel?.isConnected && (document.activeElement === title || panel.contains(document.activeElement))) {
        const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
        panel.scrollIntoView({ block: 'center', behavior: reduced ? 'instant' : 'smooth' });
      }
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, [shown, checked]);

  function close() {
    setOpen(false);
    toggle.current?.focus();
  }

  function toggleHelp() {
    if (checked && content.onOpenExplanation) {
      content.onOpenExplanation();
      return;
    }
    if (shown) { close(); return; }
    if (!checked) content.hints?.querySelector<HTMLButtonElement>('.v2-hint-controls button')?.click();
    setOpen(true);
  }

  return (
    <>
      {createPortal(available && <button type="button" ref={toggle} className="v2-help-toggle" disabled={paused}
        aria-controls={panelId} aria-expanded={shown} onClick={toggleHelp}>
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
        </svg>
        <span>{checked ? 'Explanation' : 'Get help'}</span>
      </button>, content.action)}
      <div id={panelId} className="v2-guide-content">
        <HelpDisclosure open={shown} headingRef={heading} onClose={close} mascot="/assets/mascot/v1/mascot.svg"
          titleSuffix={checked ? 'Explanation' : 'Hints'}>
          <div className="help-content">
            <div ref={hintSlot} className="mora-help-authored" hidden={checked} />
            <div ref={explanationSlot} className="mora-help-authored" hidden={!checked} />
          </div>
          {checked && content.onAskJanuda ? (
            <footer className="mora-sol-drawer-foot">
              <button
                type="button"
                className="mora-sol-ask-januda-btn"
                onClick={() => {
                  setOpen(false);
                  content.onAskJanuda?.();
                }}
              >
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
                <span>Ask Januda Ayya about this solution</span>
              </button>
            </footer>
          ) : null}
        </HelpDisclosure>
      </div>
    </>
  );
}

function mount(host: HTMLElement, content: Content, state: State) {
  const root = createRoot(host, { identifierPrefix: 'v2-help-' });
  const closeRef: MutableRefObject<(() => void) | null> = { current: null };
  const refresh = (next: State) => flushSync(() => root.render(<LiveHelp {...next} content={content} host={host} closeRef={closeRef} />));
  const close = () => {
    if (closeRef.current) flushSync(() => closeRef.current?.());
  };
  try {
    refresh(state);
  } catch (error) {
    root.unmount();
    throw error;
  }
  return { refresh, close, dispose: () => root.unmount() };
}

Object.assign(window, { MoraReactQuestionHelp: Object.freeze({ mount }) });
