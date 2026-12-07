import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { PLAYGROUND_DOMAIN_MAP, domainBundlePath } from './domains';
import {
  PlaygroundPills,
  PlaygroundShellCard,
  PlaygroundSlider,
  PlaygroundStatRow,
  PlaygroundToggle
} from './PlaygroundShell';
import { getCatalog, getPlayground, listPlaygrounds, registerPlayground, resolveReveal } from './registry';
import type { PlaygroundDefinition, PlaygroundMountSpec, PlaygroundPlacement } from './types';

function loadClassicScriptTag(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = [...document.querySelectorAll('script[src]')].find(
      s => s.getAttribute('src') === src
    ) as HTMLScriptElement | undefined;
    if (existing) {
      if (existing.dataset.loaded === '1') {
        resolve();
        return;
      }
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', () => reject(new Error(`Failed to load ${src}`)), { once: true });
      return;
    }
    const script = document.createElement('script');
    script.src = src;
    script.async = false;
    script.addEventListener(
      'load',
      () => {
        script.dataset.loaded = '1';
        resolve();
      },
      { once: true }
    );
    script.addEventListener('error', () => reject(new Error(`Failed to load ${src}`)), { once: true });
    (document.head || document.documentElement).appendChild(script);
  });
}

const queued = (window as unknown as { __MORA_PLAYGROUND_QUEUE__?: PlaygroundDefinition<any>[] })
  .__MORA_PLAYGROUND_QUEUE__;
if (Array.isArray(queued)) {
  for (const def of queued) {
    if (def && typeof def.kind === 'string') {
      registerPlayground(def);
    }
  }
  queued.length = 0;
}

const domainLoadPromises = new Map<string, Promise<void>>();

function PlaygroundFrame({ kind, config, placement = 'body', reveal: explicitReveal }: PlaygroundMountSpec) {
  const def = getPlayground(kind);
  if (!def) {
    return (
      <p className="mq-playground-status" role="status">
        Interactive visual &ldquo;{kind}&rdquo; is unavailable. You can continue with the question.
      </p>
    );
  }
  const safePlacement: PlaygroundPlacement = placement || 'body';
  const reveal = explicitReveal || resolveReveal(def, config, safePlacement);
  const safeConfig = def.validate(config, { placement: safePlacement, reveal });
  const { Component: Widget, title } = def;
  return (
    <PlaygroundShellCard kind={kind} title={title} reveal={reveal} placement={safePlacement}>
      <Widget {...safeConfig} reveal={reveal} placement={safePlacement} />
    </PlaygroundShellCard>
  );
}

export function mount(host: HTMLElement, spec: PlaygroundMountSpec) {
  const def = getPlayground(String(spec?.kind || ''));
  if (!def) {
    throw new Error(`UNKNOWN_PLAYGROUND_${String(spec?.kind || '')}`);
  }
  const root = createRoot(host, { identifierPrefix: 'mora-pg-' });
  const render = (next: PlaygroundMountSpec) =>
    flushSync(() =>
      root.render(
        <PlaygroundFrame
          kind={next.kind}
          config={next.config}
          placement={next.placement}
          reveal={next.reveal}
        />
      )
    );
  try {
    render(spec);
  } catch (error) {
    root.unmount();
    throw error;
  }
  return {
    update: render,
    dispose: () => root.unmount()
  };
}

export function has(kind: string): boolean {
  return Boolean(getPlayground(kind));
}

export function knows(kind: string): boolean {
  return Boolean(getPlayground(kind)) || Object.hasOwn(PLAYGROUND_DOMAIN_MAP, kind);
}

export async function load(
  kind: string,
  options?: { assetVersion?: string; loadScript?: (src: string) => Promise<void> }
): Promise<boolean> {
  if (getPlayground(kind)) return true;
  if (!Object.hasOwn(PLAYGROUND_DOMAIN_MAP, kind)) return false;
  const domain = PLAYGROUND_DOMAIN_MAP[kind];
  const customLoader = typeof options?.loadScript === 'function';
  let inflight = customLoader ? undefined : domainLoadPromises.get(domain);
  if (!inflight) {
    const src = domainBundlePath(domain, options?.assetVersion || '223');
    const loader = options?.loadScript || loadClassicScriptTag;
    inflight = Promise.resolve()
      .then(() => loader(src))
      .then(() => {
        if (!getPlayground(kind)) domainLoadPromises.delete(domain);
      })
      .catch(error => {
        domainLoadPromises.delete(domain);
        throw error;
      });
    if (!customLoader) domainLoadPromises.set(domain, inflight);
  }
  await inflight;
  return Boolean(getPlayground(kind));
}

export function list(): string[] {
  return listPlaygrounds();
}

const MoraPlaygroundsShell = Object.freeze({
  PlaygroundSlider,
  PlaygroundPills,
  PlaygroundToggle,
  PlaygroundStatRow
});

const MoraPlaygrounds = Object.freeze({
  mount,
  has,
  knows,
  load,
  register: registerPlayground,
  list,
  catalog: getCatalog,
  resolveReveal
});

Object.assign(window, {
  MoraPlaygrounds,
  MoraPlaygroundsShell
});
