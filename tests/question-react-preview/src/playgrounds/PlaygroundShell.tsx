import { Component, useId } from 'react';
import type { ReactNode } from 'react';
import type { PlaygroundPlacement, PlaygroundReveal } from './types';

export class PlaygroundErrorBoundary extends Component<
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

export function PlaygroundShellCard({
  kind,
  title,
  reveal = 'explore',
  placement = 'body',
  onReset,
  children
}: {
  kind: string;
  title: string;
  reveal?: PlaygroundReveal;
  placement?: PlaygroundPlacement;
  onReset?: () => void;
  children: ReactNode;
}) {
  const titleId = useId();
  return (
    <aside
      className="question-visual mora-playground-card"
      aria-labelledby={titleId}
      data-visual={kind}
      data-reveal={reveal}
      data-placement={placement}
    >
      <div className="mora-pg-head">
        <div className="mora-pg-title-group">
          <h2 id={titleId}>{title}</h2>
          {reveal === 'setup-only' && (
            <span className="mora-pg-badge mora-pg-badge--setup">Setup diagram</span>
          )}
        </div>
        {onReset && (
          <button type="button" className="mora-pg-reset" onClick={onReset}>
            Reset
          </button>
        )}
      </div>
      <div className="visual-body">
        <PlaygroundErrorBoundary kind={kind}>{children}</PlaygroundErrorBoundary>
      </div>
    </aside>
  );
}

export function PlaygroundSlider({
  label,
  min,
  max,
  step = 1,
  value,
  unit,
  formatValue,
  onChange
}: {
  label: string;
  min: number;
  max: number;
  step?: number;
  value: number;
  unit?: string;
  formatValue?: (val: number) => string;
  onChange: (value: number) => void;
}) {
  const display = formatValue ? formatValue(value) : `${value}${unit ? ` ${unit}` : ''}`;
  return (
    <label className="visual-slider mora-pg-slider">
      <span>{label}</span>
      <span className="visual-value" aria-hidden="true">
        {display}
      </span>
      <input
        type="range"
        aria-label={label}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={event => onChange(event.currentTarget.valueAsNumber)}
      />
    </label>
  );
}

export function PlaygroundPills<T extends string>({
  label,
  options,
  value,
  onChange
}: {
  label?: string;
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <div className="mora-pg-pills" role="group" aria-label={label || 'Options'}>
      {options.map(opt => (
        <button
          key={opt.value}
          type="button"
          className="mora-pg-pill"
          aria-pressed={value === opt.value}
          onClick={() => onChange(opt.value)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

export function PlaygroundToggle({
  label,
  pressed,
  onChange
}: {
  label: string;
  pressed: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <button
      type="button"
      className="mora-pg-toggle"
      aria-pressed={pressed}
      onClick={() => onChange(!pressed)}
    >
      {label}
    </button>
  );
}

export function PlaygroundStatRow({
  items
}: {
  items: readonly { label: string; value: string; tone?: 'neutral' | 'accent' | 'warn' | 'danger' | 'ok' }[];
}) {
  return (
    <dl className="mora-pg-stats">
      {items.map((item, idx) => (
        <div key={`${item.label}-${idx}`} className="mora-pg-stat" data-tone={item.tone || 'neutral'}>
          <dt>{item.label}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
