import { useMemo, useState } from 'react';
import { SYNTHETIC_QUESTIONS, type QuestionGenre, type SyntheticQuestion } from './syntheticData';

export type GenreFilter = 'all' | QuestionGenre;

export interface QuestionAttempt {
  selectedIds: string[];
  numericValue: string;
  matchingMap: Record<string, string>;
  checked: boolean;
  correct: boolean;
  hintOpen: boolean;
}

const EMPTY_ATTEMPT: QuestionAttempt = {
  selectedIds: [],
  numericValue: '',
  matchingMap: {},
  checked: false,
  correct: false,
  hintOpen: false
};

export function evaluateQuestion(q: SyntheticQuestion, attempt: QuestionAttempt): boolean {
  if (q.mode === 'single' || q.mode === 'multiple') {
    const expected = [...(q.correctIds || [])].sort();
    const chosen = [...attempt.selectedIds].sort();
    return expected.length === chosen.length && expected.every((id, i) => id === chosen[i]);
  }
  if (q.mode === 'numeric' && q.numericAnswer) {
    const parsed = Number.parseFloat(attempt.numericValue.trim());
    if (!Number.isFinite(parsed)) return false;
    return Math.abs(parsed - q.numericAnswer.value) <= q.numericAnswer.tolerance;
  }
  if (q.mode === 'matching' && q.matchingPairs) {
    return q.matchingPairs.every(pair => attempt.matchingMap[pair.left] === pair.right);
  }
  return false;
}

export function canCheckAttempt(q: SyntheticQuestion, attempt: QuestionAttempt): boolean {
  if (q.mode === 'single' || q.mode === 'multiple') return attempt.selectedIds.length > 0;
  if (q.mode === 'numeric') return attempt.numericValue.trim().length > 0;
  if (q.mode === 'matching' && q.matchingPairs) {
    return q.matchingPairs.every(pair => Boolean(attempt.matchingMap[pair.left]));
  }
  return false;
}

export function useProtoQuiz(initialModuleId?: string | null) {
  const [filter, setFilter] = useState<GenreFilter>('all');
  const [moduleFilter, setModuleFilter] = useState<string | null>(initialModuleId ?? null);
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [attempts, setAttempts] = useState<Record<string, QuestionAttempt>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});

  const questions = useMemo(() => {
    return SYNTHETIC_QUESTIONS.filter(q => {
      if (moduleFilter && q.moduleId !== moduleFilter) return false;
      if (filter === 'all') return true;
      if (filter === 'numeric') return q.mode === 'numeric';
      if (filter === 'diagram') return Boolean(q.diagram);
      if (filter === 'math') return Boolean(q.mathLatex) || q.genre === 'math';
      if (filter === 'code') return Boolean(q.code);
      if (filter === 'multi') return q.mode === 'multiple';
      if (filter === 'matching') return q.mode === 'matching';
      return q.genre === filter;
    });
  }, [filter, moduleFilter]);

  const safeIndex = Math.min(index, Math.max(0, questions.length - 1));
  const question = questions[safeIndex] ?? SYNTHETIC_QUESTIONS[0];
  const attempt = attempts[question.id] ?? EMPTY_ATTEMPT;

  const updateAttempt = (updater: (prev: QuestionAttempt) => QuestionAttempt) => {
    setAttempts(prev => ({
      ...prev,
      [question.id]: updater(prev[question.id] ?? EMPTY_ATTEMPT)
    }));
  };

  const toggleOption = (optionId: string) => {
    if (attempt.checked) return;
    updateAttempt(prev => {
      if (question.mode === 'single') {
        return { ...prev, selectedIds: [optionId] };
      }
      const exists = prev.selectedIds.includes(optionId);
      return {
        ...prev,
        selectedIds: exists
          ? prev.selectedIds.filter(id => id !== optionId)
          : [...prev.selectedIds, optionId]
      };
    });
  };

  const setNumeric = (value: string) => {
    if (attempt.checked) return;
    updateAttempt(prev => ({ ...prev, numericValue: value }));
  };

  const setMatch = (left: string, right: string) => {
    if (attempt.checked) return;
    updateAttempt(prev => ({
      ...prev,
      matchingMap: { ...prev.matchingMap, [left]: right }
    }));
  };

  const checkCurrent = (): boolean => {
    const isCorrect = evaluateQuestion(question, attempt);
    updateAttempt(prev => ({ ...prev, checked: true, correct: isCorrect }));
    return isCorrect;
  };

  const retryCurrent = () => {
    updateAttempt(prev => ({ ...prev, checked: false, correct: false }));
  };

  const toggleHint = () => {
    updateAttempt(prev => ({ ...prev, hintOpen: !prev.hintOpen }));
  };

  const toggleFlag = () => {
    setFlagged(prev => ({ ...prev, [question.id]: !prev[question.id] }));
  };

  const go = (nextIndex: number) => {
    const clamped = Math.max(0, Math.min(questions.length - 1, nextIndex));
    setDirection(clamped >= safeIndex ? 1 : -1);
    setIndex(clamped);
  };

  const applyFilter = (next: GenreFilter) => {
    setFilter(next);
    setModuleFilter(null);
    setIndex(0);
    setDirection(1);
  };

  const jumpToModule = (modId: string | null) => {
    setModuleFilter(modId);
    setFilter('all');
    setIndex(0);
    setDirection(1);
  };

  const stats = useMemo(() => {
    const checkedList = Object.values(attempts).filter(a => a.checked);
    const correctCount = checkedList.filter(a => a.correct).length;
    return { checkedCount: checkedList.length, correctCount };
  }, [attempts]);

  return {
    questions,
    question,
    index: safeIndex,
    direction,
    filter,
    moduleFilter,
    attempt,
    isFlagged: Boolean(flagged[question.id]),
    canCheck: canCheckAttempt(question, attempt),
    stats,
    toggleOption,
    setNumeric,
    setMatch,
    checkCurrent,
    retryCurrent,
    toggleHint,
    toggleFlag,
    go,
    applyFilter,
    jumpToModule
  };
}
