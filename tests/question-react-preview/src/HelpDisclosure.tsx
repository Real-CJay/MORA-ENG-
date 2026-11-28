import { useId } from 'react';
import type { ReactNode, Ref } from 'react';

export function HelpDisclosure({ open, headingRef, onClose, mascot, titleSuffix, children }: {
  open: boolean;
  headingRef?: Ref<HTMLHeadingElement>;
  onClose: () => void;
  mascot: string;
  titleSuffix?: string;
  children: ReactNode;
}) {
  const title = useId();
  return (
    <div className="help-wrap" data-open={open}>
      <div className="help-inner" inert={!open}>
        <section className="help-panel" aria-labelledby={title}>
          <header className="help-header">
            <img src={mascot} width="42" height="42" alt="" />
            <h2 ref={headingRef} tabIndex={-1} id={title}>Januda Ayya{titleSuffix && ` · ${titleSuffix}`}</h2>
            <button type="button" className="icon-button close-help" aria-label="Close help" onClick={onClose}>×</button>
          </header>
          {children}
        </section>
      </div>
    </div>
  );
}
