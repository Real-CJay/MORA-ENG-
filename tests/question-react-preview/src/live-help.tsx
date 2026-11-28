import { useId, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { HelpDisclosure } from './HelpDisclosure';

type State = { checked: boolean; paused: boolean };
type Content = { hints: HTMLElement | null; explanation: HTMLElement | null };

function LiveHelp({ checked, paused, content }: State & { content: Content }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const heading = useRef<HTMLHeadingElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const mountPoint = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const slot = mountPoint.current;
    if (slot) slot.append(...[content.hints, content.explanation].filter(node => node !== null));
  }, [content]);

  useLayoutEffect(() => {
    const title = heading.current;
    if (!open || !title) return;
    const panel = title.closest('.help-panel');
    const disclosure = panel?.closest('.help-wrap');
    title.focus({ preventScroll: true });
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
  }, [open]);

  function close() {
    setOpen(false);
    toggle.current?.focus();
  }

  const available = !!content.hints || (!!content.explanation && checked);
  return (
    <div hidden={!available}>
      <button type="button" ref={toggle} className="quiet-button v2-help-toggle" disabled={paused}
        aria-controls={panelId} aria-expanded={open} onClick={() => open ? close() : setOpen(true)}>
        {checked && content.explanation ? 'Explanation' : 'Get help'}
      </button>
      <div id={panelId}>
        <HelpDisclosure open={open} headingRef={heading} onClose={close} mascot="/assets/mascot/v1/mascot.svg">
          <div className="help-content" ref={mountPoint} />
        </HelpDisclosure>
      </div>
    </div>
  );
}

function mount(host: HTMLElement, content: Content, state: State) {
  const root = createRoot(host, { identifierPrefix: 'v2-help-' });
  const refresh = (next: State) => flushSync(() => root.render(<LiveHelp {...next} content={content} />));
  try {
    refresh(state);
  } catch (error) {
    root.unmount();
    throw error;
  }
  return { refresh, dispose: () => root.unmount() };
}

Object.assign(window, { MoraReactQuestionHelp: Object.freeze({ mount }) });
