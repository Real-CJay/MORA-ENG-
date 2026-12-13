import { flushSync } from 'react-dom';
import { createRoot, type Root } from 'react-dom/client';
import { MoraOnboardingShell } from './onboarding/demoShared';
import { FirstTimeAppTourDemo } from './onboarding/AppTourDemo';
import styles from './onboarding/onboarding-tour.css?inline';

export interface OnboardingTourMountProps {
  name?: string;
  onFinish: () => void;
  onSkip: () => void;
}

const roots = new WeakMap<HTMLElement, Root>();
const TW_PROPS_STYLE_ID = 'mora-onboarding-tour-tw-properties';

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

export function mount(host: HTMLElement, props: OnboardingTourMountProps) {
  const root = rootFor(host);
  flushSync(() => {
    root.render(
      <MoraOnboardingShell
        title="MORA Guided Tour"
        dialogLabel="Welcome to MORA Guided Tour"
        skipLabel="Skip"
        onSkip={props.onSkip}
      >
        {() => (
          <FirstTimeAppTourDemo
            name={props.name}
            onFinish={props.onFinish}
            onSkip={props.onSkip}
          />
        )}
      </MoraOnboardingShell>
    );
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

const api = Object.freeze({ mount, unmount });

if (typeof window !== 'undefined') {
  (window as unknown as { MoraOnboardingTour?: typeof api }).MoraOnboardingTour = api;
}

export default api;
