import { useLayoutEffect, useRef, useState } from 'react';
import { createPortal, flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import type { PointerEvent } from 'react';

function usePointerHover() {
  const [hovered, setHovered] = useState(false);
  const handlers = {
    onPointerEnter: (event: PointerEvent) => { if (event.pointerType !== 'touch') setHovered(true); },
    onPointerLeave: () => setHovered(false),
    onPointerCancel: () => setHovered(false)
  };
  return { hovered, handlers };
}

function Platform({ button }: { button: HTMLButtonElement }) {
  const ref = useRef<HTMLButtonElement>(null);
  const { hovered, handlers } = usePointerHover();
  const { pathNode, pathKey, pathTitle, pathDetail } = button.dataset;
  useLayoutEffect(() => {
    const footprint = button.firstElementChild;
    if (footprint) ref.current?.prepend(footprint.cloneNode(true));
  }, [button]);
  return (
    <button ref={ref} type="button" className="mora-path-node" data-react-platform=""
      data-path-node={pathNode} data-path-key={pathKey} data-path-title={pathTitle} data-path-detail={pathDetail}
      aria-controls={button.getAttribute('aria-controls') ?? undefined} aria-pressed={false}
      data-path-hover={hovered ? '' : undefined} {...handlers}>
      <span>
        <strong>{pathTitle}</strong><small>{pathDetail}</small>
        {button.querySelector('.mora-path-completed') && <small className="mora-path-completed">✓ Completed</small>}
      </span>
    </button>
  );
}

function ModuleTile({ card, entry }: { card: HTMLElement; entry: HTMLElement }) {
  const ref = useRef<HTMLElement>(null);
  const { hovered, handlers } = usePointerHover();
  const openable = entry.tagName === 'BUTTON';
  useLayoutEffect(() => {
    const icon = entry.querySelector('.modules-outline');
    if (icon) ref.current?.prepend(icon.cloneNode(true));
    card.dataset.reactModule = '';
    return () => { delete card.dataset.reactModule; delete card.dataset.moduleHover; };
  }, [card, entry]);
  useLayoutEffect(() => {
    card.toggleAttribute('data-module-hover', openable && hovered);
  }, [card, openable, hovered]);
  const copy = entry.querySelector('.modules-tile-copy');
  const label = copy?.querySelector('strong')?.textContent;
  const detail = copy?.querySelector('small')?.textContent;
  const note = copy?.querySelector('.modules-tile-note')?.textContent;
  const contents = <span className="modules-tile-copy">
    <strong>{label}</strong><small>{detail}</small>
    {note && <small className="modules-tile-note">{note}</small>}
  </span>;
  if (!openable) return <div className="modules-tile-entry" ref={ref as React.Ref<HTMLDivElement>}>{contents}</div>;
  const { curriculumModule, curriculumSemester, curriculumDepartment, curriculumStream } = entry.dataset;
  return <button className="modules-tile-entry" type="button" ref={ref as React.Ref<HTMLButtonElement>}
    data-curriculum-module={curriculumModule} data-curriculum-semester={curriculumSemester}
    data-curriculum-department={curriculumDepartment} data-curriculum-stream={curriculumStream}
    {...handlers}>{contents}</button>;
}

function mount(app: HTMLElement) {
  const cards = [...app.querySelectorAll<HTMLElement>('.modules-tile')].flatMap(card => {
    const entry = card.querySelector<HTMLElement>(':scope > .modules-tile-entry');
    return entry ? [{ card, entry }] : [];
  });
  const platforms = [...app.querySelectorAll<HTMLButtonElement>('[data-path-node]')].flatMap(button =>
    button.parentElement && !button.closest('[data-react-study-path]') ? [{ host: button.parentElement, button }] : []);
  if (!cards.length && !platforms.length) return;
  const container = document.createElement('div');
  container.hidden = true;
  container.setAttribute('data-react-modules-root', '');
  app.append(container);
  const root = createRoot(container);
  const slots = cards.map(({ card }) => {
    const slot = document.createElement('div');
    slot.style.display = 'contents';
    return { card, slot };
  });
  try {
    platforms.forEach(({ button }) => button.remove());
    cards.forEach(({ entry }, index) => entry.replaceWith(slots[index].slot));
    flushSync(() => root.render([
      ...cards.map(({ card, entry }, index) =>
        createPortal(<ModuleTile card={card} entry={entry} />, slots[index].slot, `card-${index}`)),
      ...platforms.map(({ host, button }, index) =>
        createPortal(<Platform button={button} />, host, `platform-${index}`))
    ]));
  } catch {
    root.unmount();
    container.remove();
    cards.forEach(({ entry }, index) => slots[index].slot.replaceWith(entry));
    platforms.forEach(({ host, button }) => host.append(button));
    return;
  }
  const lifetime = new MutationObserver(() => {
    if (container.parentElement === app) return;
    lifetime.disconnect();
    root.unmount();
  });
  lifetime.observe(app, { childList: true });
}

Object.assign(window, { MoraReactModules: Object.freeze({ mount }) });
