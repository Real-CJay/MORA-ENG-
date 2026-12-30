import { startTransition } from 'react';
import { flushSync } from 'react-dom';
import { createRoot, type Root } from 'react-dom/client';
import { MoraModulesPages, type MoraModulesPagesProps } from './modules-pages/MoraModulesPages';
import {
  MixedPracticeStudioModal,
  type MixedPracticeStudioModalProps
} from './modules-pages/MixedPracticeStudioModal';
import {
  TargetPapersEmptyState,
  type TargetPapersEmptyStateProps
} from './modules-pages/TargetPapersEmptyState';
import styles from './modules-pages/modules-pages.css?inline';

const roots = new WeakMap<HTMLElement, Root>();
const TW_PROPS_STYLE_ID = 'mora-modules-pages-tw-properties';

function ensureTailwindProperties() {
  if (typeof document === 'undefined' || !document.head) return;
  if (document.getElementById(TW_PROPS_STYLE_ID)) return;
  const propBlocks = styles.match(/@property\s+[^{]+\{[^}]*\}/g);
  if (!propBlocks || propBlocks.length === 0) return;
  const style = document.createElement('style');
  style.id = TW_PROPS_STYLE_ID;
  style.textContent = propBlocks.join('\n');
  document.head.appendChild(style);
}

function rootFor(host: HTMLElement) {
  const current = roots.get(host);
  if (current) return current;
  ensureTailwindProperties();
  const shadow = host.shadowRoot ?? host.attachShadow({ mode: 'open' });
  const style = document.createElement('style');
  style.textContent = styles;
  const container = document.createElement('div');
  shadow.replaceChildren(style, container);
  const root = createRoot(container);
  roots.set(host, root);
  return root;
}

export function mount(host: HTMLElement, props: MoraModulesPagesProps, opts?: { concurrent?: boolean }) {
  const isUpdate = roots.has(host);
  const root = rootFor(host);
  if (opts?.concurrent && isUpdate) {
    startTransition(() => {
      root.render(<MoraModulesPages {...props} />);
    });
    return;
  }
  flushSync(() => {
    root.render(<MoraModulesPages {...props} />);
  });
}

export function mountMixedPracticeModal(host: HTMLElement, props: MixedPracticeStudioModalProps) {
  host.setAttribute('data-mora-widget', 'modal');
  const root = rootFor(host);
  flushSync(() => {
    root.render(<MixedPracticeStudioModal {...props} />);
  });
}

export function mountTargetPapersEmpty(host: HTMLElement, props: TargetPapersEmptyStateProps) {
  host.setAttribute('data-mora-widget', 'inline');
  const root = rootFor(host);
  flushSync(() => {
    root.render(<TargetPapersEmptyState {...props} />);
  });
}

export function unmount(host: HTMLElement) {
  const root = roots.get(host);
  if (root) {
    flushSync(() => {
      root.unmount();
    });
    roots.delete(host);
  }
}

const api = Object.freeze({ mount, mountMixedPracticeModal, mountTargetPapersEmpty, unmount });

if (typeof window !== 'undefined') {
  (window as unknown as { MoraModulesPages?: typeof api }).MoraModulesPages = api;
}

export default api;
