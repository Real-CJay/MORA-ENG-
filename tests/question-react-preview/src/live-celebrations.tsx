import { flushSync } from 'react-dom';
import { createRoot, type Root } from 'react-dom/client';
import {
  BadgeRevealModal,
  PostQuizCelebrationFlow,
  QuizLoadingStage,
  type BadgeRevealProps,
  type PostQuizCelebrationProps,
  type QuizLoadingProps
} from './celebrations/MoraCelebrationViews';
import {
  PaperLaunchTransition,
  type PaperLaunchTransitionProps
} from './celebrations/PaperLaunchTransition';
import styles from './celebrations/celebrations.css?inline';

const roots = new WeakMap<HTMLElement, Root>();
const TW_PROPS_STYLE_ID = 'mora-celebrations-tw-properties';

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

export function mountLoading(host: HTMLElement, props: QuizLoadingProps) {
  const root = rootFor(host);
  flushSync(() => {
    root.render(<QuizLoadingStage {...props} />);
  });
}

export function mountPostQuizFlow(host: HTMLElement, props: PostQuizCelebrationProps) {
  const root = rootFor(host);
  flushSync(() => {
    root.render(<PostQuizCelebrationFlow {...props} />);
  });
}

export function mountBadgeReveal(host: HTMLElement, props: BadgeRevealProps) {
  const root = rootFor(host);
  flushSync(() => {
    root.render(<BadgeRevealModal {...props} />);
  });
}

export function mountPaperLaunch(host: HTMLElement, props: PaperLaunchTransitionProps) {
  const root = rootFor(host);
  flushSync(() => {
    root.render(<PaperLaunchTransition {...props} />);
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

const api = Object.freeze({ mountLoading, mountPostQuizFlow, mountBadgeReveal, mountPaperLaunch, unmount });

if (typeof window !== 'undefined') {
  (window as unknown as { MoraCelebrations?: typeof api }).MoraCelebrations = api;
}

export default api;
