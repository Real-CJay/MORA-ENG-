import { createRoot, type Root } from 'react-dom/client';
import { MoraSignIn, type MoraSignInProps } from './account-preview/SignInPreview';
import { PreviewDialog } from './account-preview/PreviewDialog';
import { LiveYou, type LiveYouProps } from './account-preview/LiveYou';
import { MoraWelcomeGuide, type MoraWelcomeGuideProps } from './account-preview/WelcomeGuide';
import { GuestAccountPrompt, type GuestAccountPromptProps } from './account-preview/GuestAccountPrompt';
import { MoraInfoModal, type MoraInfoModalProps } from './account-preview/MoraInfoModal';
import styles from './account-preview/live-account.css?inline';

const roots = new WeakMap<HTMLElement, Root>();
const TW_PROPS_STYLE_ID = 'mora-account-tw-properties';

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

export function mountSignIn(host: HTMLElement, props: MoraSignInProps) {
  rootFor(host).render(
    <PreviewDialog label="Mora account" onClose={() => { if (!props.googleOnboarding) props.onClose?.(); }} className="account-dialog">
      <MoraSignIn {...props} />
    </PreviewDialog>
  );
}

export function mountYou(host: HTMLElement, props: LiveYouProps) {
  rootFor(host).render(<LiveYou key={props.owner ?? 'guest'} {...props} />);
}

export function mountWelcomeGuide(host: HTMLElement, props: MoraWelcomeGuideProps) {
  rootFor(host).render(<MoraWelcomeGuide {...props} />);
}

export function mountGuestAccountModal(host: HTMLElement, props: GuestAccountPromptProps) {
  rootFor(host).render(<GuestAccountPrompt {...props} />);
}

export function mountInfoModal(host: HTMLElement, props: MoraInfoModalProps) {
  rootFor(host).render(<MoraInfoModal {...props} />);
}

export function unmount(host: HTMLElement) {
  roots.get(host)?.unmount();
  roots.delete(host);
}
