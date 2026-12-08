import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import type { Root } from 'react-dom/client';
import { ResultsView } from './study-ui/ResultsView';
import type { ResultsViewProps } from './study-ui/ResultsView';

const mounted = new WeakMap<HTMLElement, Root>();

function mountResults(container: HTMLElement | null | undefined, props: ResultsViewProps) {
  if (!container) return null;
  let root = mounted.get(container);
  if (!root) {
    root = createRoot(container, { identifierPrefix: 'mora-results-' });
    mounted.set(container, root);
  }
  try {
    flushSync(() => {
      root!.render(<ResultsView props={props} />);
    });
    return root;
  } catch (error) {
    root.unmount();
    mounted.delete(container);
    throw error;
  }
}

function unmount(container: HTMLElement | null | undefined): boolean {
  if (!container) return false;
  const root = mounted.get(container);
  if (!root) return false;
  mounted.delete(container);
  root.unmount();
  return true;
}

Object.assign(window, {
  MoraResultsUI: Object.freeze({
    mountResults,
    unmount
  })
});
