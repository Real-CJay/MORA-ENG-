import { createRef, startTransition } from 'react';
import type { ReactNode, RefObject } from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import type { Root } from 'react-dom/client';
import { HomeView } from './study-ui/HomeView';
import type { HomeViewProps } from './study-ui/HomeView';
import { StudyPathView } from './study-ui/StudyPathView';
import type { StudyPathViewProps } from './study-ui/StudyPathView';
import { QuestionPlayerView } from './study-ui/QuestionPlayerView';
import type { ExamMetaPatch, QuestionMapItem, QuestionPlayerHandle, QuestionPlayerProps, V2FlagOptionItem, V2JumpOptionItem } from './study-ui/QuestionPlayerView';
import {
  isSoundEnabled,
  playCompleteSound,
  playCorrectSound,
  playNavNextSound,
  playNavPrevSound,
  playPauseSound,
  playPromptCancelSound,
  playPromptConfirmSound,
  playPromptOpenSound,
  playResumeSound,
  playTapSound,
  playWrongSound,
  setSoundEnabled
} from './study-ui/soundEffects';
import type { ResultsViewProps } from './study-ui/ResultsView';

type StudyKind = 'home' | 'study-path' | 'question-player' | 'results';

interface MountedEntry {
  root: Root;
  kind: StudyKind;
  playerHandleRef: RefObject<QuestionPlayerHandle | null>;
}

const mounted = new WeakMap<HTMLElement, MountedEntry>();
let activePlayerContainer: HTMLElement | null = null;

function ensureEntry(container: HTMLElement, kind: StudyKind): MountedEntry {
  const existing = mounted.get(container);
  if (existing && existing.kind === kind) return existing;
  if (existing) {
    existing.root.unmount();
    mounted.delete(container);
    if (activePlayerContainer === container) activePlayerContainer = null;
  }
  const entry: MountedEntry = {
    root: createRoot(container, { identifierPrefix: `mora-${kind}-` }),
    kind,
    playerHandleRef: createRef<QuestionPlayerHandle | null>()
  };
  mounted.set(container, entry);
  return entry;
}

interface RenderOptions {
  concurrent?: boolean;
}

function renderInto(container: HTMLElement | null | undefined, kind: StudyKind, node: ReactNode, opts?: RenderOptions): MountedEntry | null {
  if (!container) return null;
  const existing = mounted.get(container);
  const isSameKindUpdate = Boolean(existing && existing.kind === kind);
  const entry = ensureEntry(container, kind);
  try {
    if (opts?.concurrent && isSameKindUpdate && kind !== 'question-player') {
      startTransition(() => {
        entry.root.render(node);
      });
    } else {
      flushSync(() => {
        entry.root.render(node);
      });
    }
    if (kind === 'question-player') activePlayerContainer = container;
    else if (activePlayerContainer === container) activePlayerContainer = null;
    return entry;
  } catch (error) {
    entry.root.unmount();
    mounted.delete(container);
    if (activePlayerContainer === container) activePlayerContainer = null;
    throw error;
  }
}

function mountHome(container: HTMLElement, props: HomeViewProps, opts?: RenderOptions) {
  renderInto(container, 'home', <HomeView {...props} />, opts);
}

function mountStudyPath(container: HTMLElement, props: StudyPathViewProps, opts?: RenderOptions) {
  renderInto(container, 'study-path', <StudyPathView {...props} />, opts);
}

function mountQuestionPlayer(container: HTMLElement, props: QuestionPlayerProps) {
  const entry = ensureEntry(container, 'question-player');
  renderInto(container, 'question-player', <QuestionPlayerView props={props} handleRef={entry.playerHandleRef} />);
}

function mountResults(container: HTMLElement, props: ResultsViewProps) {
  unmount(container);
  return (window as unknown as { MoraResultsUI?: { mountResults?: (c: HTMLElement, p: ResultsViewProps) => unknown } })
    .MoraResultsUI?.mountResults?.(container, props);
}

function activePlayerHandle(): QuestionPlayerHandle | null {
  if (!activePlayerContainer || !activePlayerContainer.isConnected) return null;
  const entry = mounted.get(activePlayerContainer);
  if (!entry || entry.kind !== 'question-player') return null;
  return entry.playerHandleRef.current;
}

function chooseLegacyAnswer(index: number): boolean {
  const handle = activePlayerHandle();
  if (!handle) return false;
  let handled = false;
  flushSync(() => {
    handled = handle.chooseLegacyAnswer(index);
  });
  return handled;
}

function commitLegacyAnswer(): boolean {
  return activePlayerHandle()?.commitLegacyAnswer() ?? false;
}

function syncPause(paused: boolean): boolean {
  const handle = activePlayerHandle();
  if (!handle) return false;
  flushSync(() => {
    handle.syncPause(paused);
  });
  return true;
}

function syncExamMeta(patch: ExamMetaPatch): boolean {
  const handle = activePlayerHandle();
  if (!handle) return false;
  let updated = false;
  flushSync(() => {
    updated = handle.syncExamMeta(patch);
  });
  return updated;
}

function refreshV2Nav(patch: {
  answered?: boolean;
  paused?: boolean;
  currentIndex?: number;
  total?: number;
  isExam?: boolean;
  currentFlagged?: boolean;
  flagOptions?: V2FlagOptionItem[];
  jumpOptions?: V2JumpOptionItem[];
  questionMapItems?: QuestionMapItem[];
  flaggedOnlyMode?: boolean;
  showPrev?: boolean;
  showNext?: boolean;
  showFinish?: boolean;
  verdict?: 'correct' | 'wrong' | null;
  isHard?: boolean;
  adminHardPending?: boolean;
}): boolean {
  const handle = activePlayerHandle();
  if (!handle) return false;
  let updated = false;
  flushSync(() => {
    updated = handle.refreshV2Nav(patch);
  });
  return updated;
}

function isMounted(container: HTMLElement | null | undefined, kind?: StudyKind): boolean {
  if (!container) return false;
  const entry = mounted.get(container);
  if (!entry) return false;
  return kind ? entry.kind === kind : true;
}

function unmount(container: HTMLElement | null | undefined): boolean {
  if (!container) return false;
  const rUnmounted = (window as unknown as { MoraResultsUI?: { unmount?: (c: HTMLElement) => boolean } })
    .MoraResultsUI?.unmount?.(container);
  const entry = mounted.get(container);
  if (!entry) return !!rUnmounted;
  mounted.delete(container);
  if (activePlayerContainer === container) activePlayerContainer = null;
  entry.root.unmount();
  return true;
}

Object.assign(window, {
  MoraStudyUI: Object.freeze({
    mountHome,
    mountStudyPath,
    mountQuestionPlayer,
    mountResults,
    chooseLegacyAnswer,
    commitLegacyAnswer,
    syncPause,
    syncExamMeta,
    refreshV2Nav,
    isMounted,
    unmount
  }),
  MoraSoundEffects: Object.freeze({
    isEnabled: isSoundEnabled,
    setEnabled: setSoundEnabled,
    playCorrect: playCorrectSound,
    playWrong: playWrongSound,
    playTap: playTapSound,
    playComplete: playCompleteSound,
    playNavNext: playNavNextSound,
    playNavPrev: playNavPrevSound,
    playPause: playPauseSound,
    playResume: playResumeSound,
    playPromptOpen: playPromptOpenSound,
    playPromptCancel: playPromptCancelSound,
    playPromptConfirm: playPromptConfirmSound
  })
});
