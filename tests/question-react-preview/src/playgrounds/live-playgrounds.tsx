import { Component, useId } from 'react';
import type { ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { getPlayground, listPlaygrounds } from './registry';

class PlaygroundErrorBoundary extends Component<
  { kind: string; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <p className="mq-playground-status" role="status">
          Interactive visual &ldquo;{this.props.kind}&rdquo; could not render. You can continue with the question.
        </p>
      );
    }
    return this.props.children;
  }
}

function PlaygroundFrame({ kind, config }: { kind: string; config?: unknown }) {
  const titleId = useId();
  const def = getPlayground(kind);
  if (!def) {
    return (
      <p className="mq-playground-status" role="status">
        Interactive visual &ldquo;{kind}&rdquo; is unavailable. You can continue with the question.
      </p>
    );
  }
  const safeConfig = def.validate(config);
  const { Component: Widget, title } = def;
  return (
    <aside className="question-visual mora-playground-card" aria-labelledby={titleId} data-visual={kind}>
      <h2 id={titleId}>{title}</h2>
      <div className="visual-body">
        <PlaygroundErrorBoundary kind={kind}>
          <Widget {...safeConfig} />
        </PlaygroundErrorBoundary>
      </div>
    </aside>
  );
}

export function mount(host: HTMLElement, spec: { kind: string; config?: unknown }) {
  const def = getPlayground(String(spec?.kind || ''));
  if (!def) {
    throw new Error(`UNKNOWN_PLAYGROUND_${String(spec?.kind || '')}`);
  }
  const root = createRoot(host, { identifierPrefix: 'mora-pg-' });
  const render = (next: { kind: string; config?: unknown }) =>
    flushSync(() => root.render(<PlaygroundFrame kind={next.kind} config={next.config} />));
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

export function list(): string[] {
  return listPlaygrounds();
}

Object.assign(window, { MoraPlaygrounds: Object.freeze({ mount, has, list }) });
