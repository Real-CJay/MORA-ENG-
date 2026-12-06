import { useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export interface MoraSelectOption {
  value: string;
  label: string;
  badge?: string;
  disabled?: boolean;
}

export interface MoraSelectProps {
  id?: string;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  value: string;
  placeholder?: string;
  options: MoraSelectOption[];
  disabled?: boolean;
  onChange: (value: string) => void;
  className?: string;
}

export function MoraSelect({
  id,
  ariaLabel,
  ariaLabelledBy,
  value,
  placeholder = 'Select option',
  options,
  disabled = false,
  onChange,
  className = ''
}: MoraSelectProps) {
  const [open, setOpen] = useState(false);
  const [openUp, setOpenUp] = useState(false);
  const [highlighted, setHighlighted] = useState<number>(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const autoId = useId();
  const listboxId = `${id || autoId}-listbox`;

  const selected = options.find(opt => opt.value === value);

  const toggleOpen = () => {
    if (disabled) return;
    if (!open && triggerRef.current && typeof window !== 'undefined') {
      const rect = triggerRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom - 12;
      const spaceAbove = rect.top - 12;
      setOpenUp(spaceBelow < 240 && spaceAbove > spaceBelow);
    }
    setOpen(prev => !prev);
  };

  useEffect(() => {
    if (!open) return;
    const activeIndex = options.findIndex(opt => opt.value === value && !opt.disabled);
    setHighlighted(activeIndex >= 0 ? activeIndex : options.findIndex(opt => !opt.disabled));

    const handlePointerDown = (event: PointerEvent) => {
      const container = containerRef.current;
      if (!container) return;
      const path = typeof event.composedPath === 'function' ? event.composedPath() : [];
      if (path.includes(container) || (event.target instanceof Node && container.contains(event.target))) {
        return;
      }
      setOpen(false);
    };
    const handleEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', handlePointerDown, true);
    document.addEventListener('keydown', handleEscape, true);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown, true);
      document.removeEventListener('keydown', handleEscape, true);
    };
  }, [open, options, value]);

  const moveHighlight = (step: 1 | -1 | 'first' | 'last') => {
    const enabled = options.map((opt, idx) => (!opt.disabled ? idx : -1)).filter(idx => idx >= 0);
    if (!enabled.length) return;
    if (step === 'first') return setHighlighted(enabled[0]);
    if (step === 'last') return setHighlighted(enabled[enabled.length - 1]);
    const currentPos = enabled.indexOf(highlighted);
    if (currentPos === -1) return setHighlighted(step === 1 ? enabled[0] : enabled[enabled.length - 1]);
    const nextPos = (currentPos + step + enabled.length) % enabled.length;
    setHighlighted(enabled[nextPos]);
  };

  const commit = (option: MoraSelectOption) => {
    if (option.disabled) return;
    onChange(option.value);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const handleTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) toggleOpen();
      else moveHighlight(event.key === 'ArrowDown' ? 1 : -1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      if (!open) toggleOpen();
      moveHighlight('first');
    } else if (event.key === 'End') {
      event.preventDefault();
      if (!open) toggleOpen();
      moveHighlight('last');
    } else if ((event.key === 'Enter' || event.key === ' ') && open) {
      event.preventDefault();
      const target = options[highlighted];
      if (target && !target.disabled) commit(target);
      else setOpen(false);
    } else if (event.key === 'Escape' && open) {
      event.preventDefault();
      setOpen(false);
    }
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        ref={triggerRef}
        id={id}
        type="button"
        role="combobox"
        disabled={disabled}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={listboxId}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        onClick={toggleOpen}
        onKeyDown={handleTriggerKeyDown}
        className={`w-full flex items-center justify-between gap-2 pl-4 pr-3.5 py-2.5 rounded-2xl border text-sm font-medium transition-all cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed ${
          open
            ? 'bg-white border-[#15B441] ring-2 ring-[#2ac852]/15 text-[#140404]'
            : 'bg-[#F8F8F8] border-[rgba(0,0,0,0.08)] hover:border-[rgba(0,0,0,0.18)] text-[#140404]'
        }`}
      >
        <span className={`truncate ${selected ? 'text-[#140404]' : 'text-[rgba(0,0,0,0.45)]'}`}>
          {selected ? selected.label : placeholder}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`w-4 h-4 shrink-0 text-[rgba(0,0,0,0.48)] transition-transform duration-150 ${
            open ? 'rotate-180 text-[#140404]' : ''
          }`}
        />
      </button>

      {open ? (
        <ul
          id={listboxId}
          role="listbox"
          data-placement={openUp ? 'top' : 'bottom'}
          className={`absolute left-0 right-0 z-50 rounded-2xl bg-white border border-[rgba(0,0,0,0.08)] shadow-[0_14px_34px_rgba(20,4,4,0.12)] p-1.5 max-h-60 overflow-auto ${
            openUp ? 'bottom-full mb-1.5' : 'mt-1.5'
          }`}
        >
          {options.map((option, idx) => {
            const isSelected = option.value === value;
            const isActive = idx === highlighted;
            return (
              <li key={option.value} role="none">
                <button
                  type="button"
                  role="option"
                  disabled={option.disabled}
                  aria-selected={isSelected}
                  onMouseEnter={() => !option.disabled && setHighlighted(idx)}
                  onClick={() => commit(option)}
                  className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-left text-sm transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                    isSelected
                      ? 'bg-[#EAFAEE] text-[#009B2B] font-semibold'
                      : isActive
                        ? 'bg-[#F6F6F6] text-[#140404]'
                        : 'text-[#140404] hover:bg-[#F6F6F6]'
                  }`}
                >
                  <span className="flex items-center gap-2 min-w-0 truncate">
                    <span className="truncate">{option.label}</span>
                    {option.badge ? (
                      <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#F3F4F6] text-[rgba(0,0,0,0.55)]">
                        {option.badge}
                      </span>
                    ) : null}
                  </span>
                  {isSelected ? <Check aria-hidden="true" className="w-4 h-4 shrink-0 text-[#009B2B]" /> : null}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
