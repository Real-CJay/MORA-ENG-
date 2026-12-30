import { useEffect, useLayoutEffect, useRef } from 'react';
import './proto-picker.css';

export interface ProtoVariantMeta {
  id: string;
  label: string;
}

interface ProtoPickerProps {
  variants: readonly ProtoVariantMeta[];
  activeIndex: number;
  onSelect: (index: number) => void;
  onReplay: () => void;
  position?: 'bottom' | 'top';
}

export function ProtoPicker({ variants, activeIndex, onSelect, onReplay, position = 'bottom' }: ProtoPickerProps) {
  const navRef = useRef<HTMLElement>(null);
  const highlightRef = useRef<HTMLSpanElement>(null);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const moveHighlight = () => {
    const el = buttonRefs.current[activeIndex];
    const hl = highlightRef.current;
    if (!el || !hl) return;
    hl.style.width = `${el.offsetWidth}px`;
    hl.style.transform = `translateX(${el.offsetLeft}px)`;
  };

  useLayoutEffect(() => {
    moveHighlight();
  }, [activeIndex, variants.length]);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    let f1 = 0;
    let f2 = 0;
    f1 = requestAnimationFrame(() => {
      f2 = requestAnimationFrame(() => {
        nav.setAttribute('data-ready', '');
      });
    });
    const onResize = () => moveHighlight();
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(f1);
      cancelAnimationFrame(f2);
      window.removeEventListener('resize', onResize);
    };
  }, [activeIndex]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (/^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName) || target.isContentEditable)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const num = parseInt(e.key, 10);
      if (num >= 1 && num <= variants.length) {
        e.preventDefault();
        onSelect(num - 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        onSelect((activeIndex + 1) % variants.length);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onSelect((activeIndex - 1 + variants.length) % variants.length);
      } else if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        onReplay();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, onReplay, onSelect, variants.length]);

  return (
    <nav
      ref={navRef}
      className="proto-picker"
      data-position={position === 'top' ? 'top' : undefined}
      aria-label="Prototype variants"
    >
      <span ref={highlightRef} className="proto-picker-highlight" aria-hidden="true" />
      {variants.map((variant, index) => {
        const active = index === activeIndex;
        return (
          <button
            key={variant.id}
            ref={node => { buttonRefs.current[index] = node; }}
            type="button"
            className="proto-picker-item"
            data-active={active ? '' : undefined}
            aria-current={active ? 'true' : undefined}
            onClick={() => onSelect(index)}
          >
            {variant.label}
          </button>
        );
      })}
      <span className="proto-picker-divider" aria-hidden="true" />
      <button
        type="button"
        className="proto-picker-item proto-picker-replay"
        aria-label="Replay animation (R)"
        title="Replay animation (R)"
        onClick={onReplay}
      >
        ↻
      </button>
    </nav>
  );
}
