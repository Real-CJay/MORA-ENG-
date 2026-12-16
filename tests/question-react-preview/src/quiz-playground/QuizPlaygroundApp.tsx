import React, { useEffect, useMemo, useRef, useState } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import {
  ArrowRight,
  ArrowUp,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Code2,
  Compass,
  Copy,
  Cpu,
  Droplet,
  FileText,
  Flag,
  Lightbulb,
  Minus,
  Pause,
  Play,
  RotateCcw,
  Settings,
  Sigma,
  Sparkles,
  Terminal,
  Volume2,
  VolumeX,
  X
} from 'lucide-react';
import moraCrestUrl from '../../../../assets/mora-design/v1/mora-crest.webp?url';
import janudaMascotUrl from '../../../../assets/mascot/v1/mascot.svg?url';
import {
  PLAYGROUND_BANK,
  PLAYGROUND_SUBJECTS,
  type DataTableSpec,
  type DiagramId,
  type PlaygroundQuestion,
  type PlaygroundSubject
} from './syntheticBank';
import { SyntheticDiagram } from './SyntheticDiagrams';

// ============================================================================
// MATH (REAL KATEX + ENGINEERING NOTATION), PARSER & EXAM PAGE BUILDER
// ============================================================================

function formatMathHtml(raw: string): string {
  if (!raw) return '';
  const tokens: string[] = [];
  const stash = (html: string) => {
    const idx = tokens.length;
    tokens.push(html);
    return `@@MTOK_${idx}@@`;
  };

  let out = raw.replace(/\$\$([\s\S]+?)\$\$/g, (_, expr: string) => {
    try {
      return stash(
        `<span class="block my-2 overflow-x-auto mora-pg-hscroll">${katex.renderToString(expr.trim(), {
          displayMode: true,
          throwOnError: false,
          trust: false,
          maxExpand: 500
        })}</span>`
      );
    } catch {
      return stash(expr);
    }
  });

  out = out.replace(/\$([^$\n]+?)\$/g, (_, expr: string) => {
    try {
      return stash(
        katex.renderToString(expr.trim(), {
          displayMode: false,
          throwOnError: false,
          trust: false,
          maxExpand: 500
        })
      );
    } catch {
      return stash(expr);
    }
  });

  out = out.replace(/<code[\s\S]*?<\/code>/gi, (m) => stash(m));
  out = out.replace(/<[^>]+>/g, (m) => stash(m));

  out = out
    .replace(/\\neq\b/g, '≠')
    .replace(/\\leq\b/g, '≤')
    .replace(/\\geq\b/g, '≥')
    .replace(/\\times\b/g, '×')
    .replace(/\\pm\b/g, '±');

  out = out.replace(
    /(^|[\s([{/·×=+\-−,:;])([A-Za-zρμνησγ])_([A-Za-z0-9]{1,6})(?![A-Za-z0-9_])/g,
    (_, pre: string, base: string, sub: string) =>
      `${pre}<span class="inline-flex items-baseline whitespace-nowrap"><span class="italic" style="font-family: 'Cambria Math', 'STIX Two Math', Georgia, serif;">${base}</span><sub class="text-[0.72em] leading-none not-italic font-sans font-medium ml-[0.5px]">${sub}</sub></span>`
  );

  out = out.replace(
    /([A-Za-z0-9)\]])\^([\-+]?[A-Za-z0-9]+)/g,
    (_, base: string, sup: string) => `${base}<sup class="text-[0.72em] leading-none ml-[0.5px]">${sup}</sup>`
  );

  for (let pass = 0; pass < 4 && out.includes('@@MTOK_'); pass++) {
    out = out.replace(/@@MTOK_(\d+)@@/g, (_, idx) => tokens[Number(idx)] ?? '');
  }
  return out;
}

function stripLatexForLength(raw: string): string {
  return (raw || '')
    .replace(/\\begin\{[pv]matrix\}[\s\S]*?\\end\{[pv]matrix\}/g, 'matrix')
    .replace(/\\d?frac\{([^{}]+)\}\{([^{}]+)\}/g, '$1/$2')
    .replace(/\\[a-zA-Z]+/g, '')
    .replace(/[$^{}\s]+/g, ' ')
    .trim();
}

function getPracticeOptionGridClass(
  opts: string[],
  isSplitLayout: boolean,
  hasExtraContent = false
): string {
  // Split layouts always stack options one by one cleanly alongside figure/code/table
  if (isSplitLayout) return 'grid gap-2.5 grid-cols-1';

  const hasMatrix = opts.some((o) => /\\begin\{[pv]matrix\}/.test(o));
  const maxLen = Math.max(0, ...opts.map((o) => stripLatexForLength(o).length));
  const isEvenCount = opts.length % 2 === 0;

  // Non-split questions: stack 1-column by default so 5-option text MCQs NEVER have an ugly orphan E.
  // Use balanced 2-column grid only for even-count 6-opt matrices or compact even-count extra-content MCQs.
  if (isEvenCount && hasMatrix && opts.length >= 6) {
    return 'grid gap-2.5 grid-cols-1 sm:grid-cols-2';
  }
  if (isEvenCount && (hasExtraContent || opts.length >= 6) && maxLen <= 44) {
    return 'grid gap-2.5 grid-cols-1 sm:grid-cols-2';
  }
  return 'grid gap-2.5 grid-cols-1';
}

function getExamOptionGridClass(opts: string[], isNarrowCard: boolean): string {
  if (isNarrowCard) return 'grid grid-cols-1 gap-2.5';
  const maxLen = Math.max(0, ...opts.map((o) => stripLatexForLength(o).length));
  const isEvenCount = opts.length % 2 === 0;
  if (isEvenCount && maxLen <= 42) return 'grid grid-cols-1 sm:grid-cols-2 gap-2.5';
  return 'grid grid-cols-1 gap-2.5';
}

interface ParsedQuestionText {
  lead: string;
  prompt: string;
  code: string | null;
  expressionBox: string | null;
  statements: Array<{ num: string; text: string }>;
}

function parseQuestionText(rawText: string, subjectId: string): ParsedQuestionText {
  const text = (rawText || '').trim();
  const lines = text.split('\n');

  let lead = '';
  let prompt = text;
  let code: string | null = null;
  let expressionBox: string | null = null;
  const statements: Array<{ num: string; text: string }> = [];

  const nonStmtLines: string[] = [];
  lines.forEach((ln) => {
    const t = ln.trim();
    const m = t.match(/^((?:I{1,3}V?|IV|V|VI|[A-E])[.)]|\((?:i{1,3}|iv|v)\)|Statement\s+\d+:)\s+(.+)$/);
    if (m) {
      statements.push({ num: m[1], text: m[2] });
    } else {
      nonStmtLines.push(ln);
    }
  });

  const cleanedLines = nonStmtLines.filter((l, idx) => !(l.trim() === '' && idx === 0));
  if (subjectId === 'cs') {
    const codeLineIdx = cleanedLines.findIndex((l) =>
      /^(def |class |for |while |try:|except|total\s*=|vals\s*=|list1\s*=|B\s*=|x\s*=|print\(|\(0b)/.test(
        l.trim()
      )
    );

    if (codeLineIdx !== -1) {
      const before = cleanedLines.slice(0, codeLineIdx).join(' ').trim();
      const rest = cleanedLines.slice(codeLineIdx);

      let proseResumeIdx = rest.length;
      for (let i = 1; i < rest.length; i++) {
        const lt = rest[i].trim();
        if (/^(When it is|What |Which |The correct |For the code )/.test(lt)) {
          proseResumeIdx = i;
          break;
        }
      }

      const codePart = rest.slice(0, proseResumeIdx).join('\n').trim();
      const after = rest.slice(proseResumeIdx).join(' ').trim();

      if (!codePart.includes('\n')) {
        expressionBox = codePart;
        prompt = [before, after].filter(Boolean).join(' ');
      } else {
        code = codePart;
        if (before && after) {
          lead = before;
          prompt = after;
        } else {
          prompt = before || after;
        }
      }
      return { lead, prompt, code, expressionBox, statements };
    }
  }

  const nonEmptyLines = nonStmtLines.map((l) => l.trim()).filter(Boolean);

  if (nonEmptyLines.length >= 2 && statements.length > 0) {
    lead = nonEmptyLines.slice(0, -1).join(' ');
    prompt = nonEmptyLines[nonEmptyLines.length - 1];
    return { lead, prompt, code, expressionBox, statements };
  }

  if (nonEmptyLines.length >= 2 && statements.length === 0) {
    lead = nonEmptyLines.slice(0, -1).join(' ');
    prompt = nonEmptyLines[nonEmptyLines.length - 1];
    return { lead, prompt, code, expressionBox, statements };
  }

  prompt = nonEmptyLines.join(' ');

  if (!prompt.includes('$$') && prompt.length > 165 && statements.length === 0) {
    const sentences = prompt.split(/(?<!\b(?:Fig|Eq|No|vs))\.\s+(?=[A-Z])/);
    if (sentences.length >= 2) {
      const lastSentence = sentences[sentences.length - 1];
      const prefix = `${sentences.slice(0, -1).join('. ')}.`;
      if (prefix.length >= 35 && lastSentence.length >= 22) {
        lead = prefix;
        prompt = lastSentence;
      }
    }
  }

  return { lead, prompt, code, expressionBox, statements };
}

interface ExamBlock {
  groupKey: string | null;
  rootDiagram: DiagramId | null;
  diagramLabel: string | null;
  diagramAlt: string | null;
  sharedTitle: string | null;
  sharedContext: string | null;
  sharedCode: string | null;
  dataTable: DataTableSpec | null;
  givenData: string[] | null;
  items: Array<{ q: PlaygroundQuestion; globalIdx: number }>;
}

interface ExamPage {
  blocks: ExamBlock[];
  count: number;
  pageNum: number;
  rangeLabel: string;
}

function buildExamPages(bank: PlaygroundQuestion[], targetSize = 10): ExamPage[] {
  const blocks: ExamBlock[] = [];
  bank.forEach((q, idx) => {
    const groupKey = q.sharedGroupId || q.diagram || null;
    const lastBlock = blocks[blocks.length - 1];
    if (groupKey && lastBlock && lastBlock.groupKey === groupKey) {
      lastBlock.items.push({ q, globalIdx: idx });
    } else {
      blocks.push({
        groupKey,
        rootDiagram: q.diagram || null,
        diagramLabel: q.diagramLabel || null,
        diagramAlt: q.diagramAlt || null,
        sharedTitle: q.sharedTitle || null,
        sharedContext: q.sharedContext || null,
        sharedCode: q.sharedCode || null,
        dataTable: q.dataTable || null,
        givenData: q.givenData || null,
        items: [{ q, globalIdx: idx }]
      });
    }
  });

  const pages: Array<{ blocks: ExamBlock[]; count: number }> = [];
  let currentBlocks: ExamBlock[] = [];
  let currentCount = 0;

  blocks.forEach((block) => {
    const blockLen = block.items.length;
    if (currentCount > 0 && currentCount + blockLen > targetSize) {
      pages.push({ blocks: currentBlocks, count: currentCount });
      currentBlocks = [block];
      currentCount = blockLen;
    } else {
      currentBlocks.push(block);
      currentCount += blockLen;
    }
  });

  if (currentBlocks.length > 0) {
    pages.push({ blocks: currentBlocks, count: currentCount });
  }

  return pages.map((page, pIdx) => {
    const firstGlobal = page.blocks[0].items[0].globalIdx + 1;
    const lastBlock = page.blocks[page.blocks.length - 1];
    const lastGlobal = lastBlock.items[lastBlock.items.length - 1].globalIdx + 1;
    return {
      ...page,
      pageNum: pIdx + 1,
      rangeLabel: firstGlobal === lastGlobal ? `${firstGlobal}` : `${firstGlobal}–${lastGlobal}`
    };
  });
}

// ============================================================================
// UI SUB-COMPONENTS
// ============================================================================

function SubjectIcon({ id, className = 'w-5 h-5', style }: { id: PlaygroundSubject['id']; className?: string; style?: React.CSSProperties }) {
  switch (id) {
    case 'mat-sci':
      return <Compass className={className} style={style} />;
    case 'mechanics':
      return <Settings className={className} style={style} />;
    case 'fluid':
      return <Droplet className={className} style={style} />;
    case 'cs':
      return <Code2 className={className} style={style} />;
    case 'electrical':
      return <Cpu className={className} style={style} />;
    case 'math':
    default:
      return <Sigma className={className} style={style} />;
  }
}

function PythonCodeCard({
  code,
  copied = false,
  onCopy,
  fullHeight = false
}: {
  code: string;
  copied?: boolean;
  onCopy?: (code: string) => void;
  fullHeight?: boolean;
}) {
  if (!code) return null;
  const lines = code.split('\n');
  return (
    <div
      className={`rounded-2xl overflow-hidden border border-[rgba(0,0,0,0.08)] bg-[#F8F8F8] flex flex-col justify-start items-stretch ${
        fullHeight ? 'h-full' : ''
      }`}
    >
      <div className="px-4 py-2.5 bg-white border-b border-[rgba(0,0,0,0.06)] flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-2">
          <Terminal className="w-3.5 h-3.5 text-[#009B2B]" />
          <span className="text-xs font-normal tracking-wide text-[rgba(0,0,0,0.55)]">python</span>
        </div>
        {onCopy ? (
          <button
            type="button"
            onClick={() => onCopy(code)}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[54px] bg-[#F8F8F8] hover:bg-[rgba(0,0,0,0.06)] border border-[rgba(0,0,0,0.08)] text-[11px] font-medium text-[#140404] transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-[#009B2B]" />
                <span className="text-[#009B2B]">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3 text-[rgba(0,0,0,0.55)]" />
                <span>Copy</span>
              </>
            )}
          </button>
        ) : null}
      </div>

      <div className="px-4 py-3.5 font-mono font-normal text-[13.5px] leading-relaxed overflow-x-auto mora-pg-hscroll bg-[#F8F8F8] text-left flex-1 flex flex-col justify-start items-start">
        {lines.map((line, i) => {
          const commentIdx = line.indexOf('#');
          const codeSeg = commentIdx !== -1 ? line.slice(0, commentIdx) : line;
          const commentSeg = commentIdx !== -1 ? line.slice(commentIdx) : '';
          const parts = codeSeg.split(
            /("[^"]*"|'[^']*'|\b(?:def|class|return|if|elif|else|for|in|while|and|or|not|True|False|None|try|except|with|as|pass|break|continue|self)\b|\b(?:len|range|print|type|int|str|list)\b|\b\d+(?:\.\d+)?\b|[<>!=]=|[+\-*/%]=?)/g
          );

          return (
            <div key={i} className="flex items-start gap-3.5 py-0.5 w-full">
              <span className="w-4 text-right text-[rgba(0,0,0,0.3)] select-none text-xs pt-0.5 flex-shrink-0 tabular-nums">
                {i + 1}
              </span>
              <span className="whitespace-pre text-[#140404]">
                {parts.map((tok, tIdx) => {
                  if (!tok) return null;
                  if (/^["']/.test(tok)) return <span key={tIdx} className="text-[#059669]">{tok}</span>;
                  if (/^(def|class|return|if|elif|else|for|in|while|and|or|not|True|False|None|try|except|with|as|pass|break|continue|self)$/.test(tok)) {
                    return <span key={tIdx} className="text-[#7C3AED] font-medium">{tok}</span>;
                  }
                  if (/^(len|range|print|type|int|str|list)$/.test(tok)) {
                    return <span key={tIdx} className="text-[#2563EB]">{tok}</span>;
                  }
                  if (/^\d+(?:\.\d+)?$/.test(tok)) return <span key={tIdx} className="text-[#008A5E]">{tok}</span>;
                  if (/^([<>!=]=|[+\-*/%]=?)$/.test(tok)) return <span key={tIdx} className="text-[#DC2626]">{tok}</span>;
                  return <React.Fragment key={tIdx}>{tok}</React.Fragment>;
                })}
                {commentSeg ? <span className="text-[rgba(0,0,0,0.42)] italic">{commentSeg}</span> : null}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function GivenDataStrip({ items }: { items: string[] | null | undefined }) {
  if (!items || items.length === 0) return null;
  return (
    <div className="mt-3 rounded-xl bg-white border border-[rgba(0,0,0,0.08)] p-3">
      <div className="text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[rgba(0,0,0,0.46)] mb-2">
        Given Data
      </div>
      <div className="flex flex-wrap gap-1.5">
        {items.map((item, idx) => (
          <span
            key={idx}
            className="px-2.5 py-1 rounded-lg bg-[#F7F8FA] border border-[rgba(0,0,0,0.07)] text-[13px] font-medium text-[#140404] tabular-nums"
            dangerouslySetInnerHTML={{ __html: formatMathHtml(item) }}
          />
        ))}
      </div>
    </div>
  );
}

function ReferenceContextCard({ text }: { text: string }) {
  if (!text) return null;
  return (
    <div className="mb-3.5 rounded-2xl bg-[#F7F8FA] border border-[rgba(0,0,0,0.08)] px-4 py-3 text-[14px] leading-[1.6] text-[#140404]/85">
      <div dangerouslySetInnerHTML={{ __html: formatMathHtml(text) }} />
    </div>
  );
}

function playQuizSound(
  cue: 'select' | 'correct' | 'wrong' | 'hint' | 'navNext' | 'navPrev' | 'pause' | 'resume' | 'promptOpen' | 'promptCancel' | 'promptConfirm',
  muted: boolean,
  ctxRef: React.MutableRefObject<AudioContext | null>
) {
  if (muted || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    if (!ctxRef.current) ctxRef.current = new AudioCtx();
    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    const now = ctx.currentTime;

    if (cue === 'select') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(640, now + 0.045);
      gain.gain.setValueAtTime(0.035, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.06);
    } else if (cue === 'correct') {
      [523.25, 659.25, 783.99].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        const start = now + idx * 0.065;
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.linearRampToValueAtTime(0.09, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.34);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.36);
      });
    } else if (cue === 'wrong') {
      [330, 246.94].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        const start = now + idx * 0.11;
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.linearRampToValueAtTime(0.08, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.26);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.28);
      });
    } else if (cue === 'hint') {
      [587.33, 880].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        const start = now + idx * 0.07;
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.linearRampToValueAtTime(0.06, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.24);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.26);
      });
    } else if (cue === 'navNext' || cue === 'navPrev') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(cue === 'navNext' ? 500 : 540, now);
      osc.frequency.exponentialRampToValueAtTime(cue === 'navNext' ? 650 : 400, now + 0.045);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.045, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.065);
    } else if (cue === 'pause' || cue === 'resume') {
      const freqs = cue === 'pause' ? [440, 310] : [350, 510];
      freqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = idx === 0 ? 'triangle' : 'sine';
        const start = now + idx * 0.065;
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.linearRampToValueAtTime(0.05, start + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.09);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.1);
      });
    } else if (cue === 'promptOpen' || cue === 'promptCancel' || cue === 'promptConfirm') {
      const freqs = cue === 'promptOpen' ? [380, 470] : cue === 'promptCancel' ? [420, 340] : [340, 240];
      freqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        const start = now + idx * 0.055;
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.linearRampToValueAtTime(0.045, start + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.09);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.1);
      });
    }
  } catch {
    // Ignore autoplay errors
  }
}

function getProgressiveHints(q: PlaygroundQuestion, subjectName: string): [string, string, string] {
  if (q.hints && q.hints.length === 3) return q.hints;
  const plainExp = (q.exp || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const shortClue = plainExp.length > 110 ? `${plainExp.slice(0, 108).trim()}…` : plainExp;
  const wrongIdx = q.opts.findIndex((_, idx) => idx !== q.ans);
  const eliminatedLetter = wrongIdx !== -1 ? String.fromCharCode(65 + wrongIdx) : 'A';
  return [
    `Identify the governing rule or boundary condition for this ${subjectName} question before substituting values.`,
    `You can rule out option ${eliminatedLetter} — check units, signs, or edge cases against the prompt.`,
    shortClue ? `Final nudge: ${shortClue}` : 'Match the key constraint directly to the remaining options.'
  ];
}

// ============================================================================
// MAIN QUIZ PREVIEW PLAYGROUND (SIMULATION-FREE)
// ============================================================================

interface StudySessionState {
  subject: PlaygroundSubject;
  title: string;
  paperId: string;
}

interface AnswerState {
  choice: number | null;
  checked: boolean;
}

interface ActiveExplainItem {
  num: number;
  prompt: string;
  exp: string;
  correctLetter: string;
  isCorrect: boolean;
}

export function QuizPlaygroundApp() {
  const [studySession, setStudySession] = useState<StudySessionState | null>({
    subject: PLAYGROUND_SUBJECTS[0],
    title: PLAYGROUND_SUBJECTS[0].papers[0].title,
    paperId: PLAYGROUND_SUBJECTS[0].papers[0].id
  });

  const [sessionMode, setSessionMode] = useState<'practice' | 'exam'>('practice');
  const [practiceBadgeStyle, setPracticeBadgeStyle] = useState<'classic' | 'module'>('module');
  const [problemIdx, setProblemIdx] = useState(0);
  const [examPageIdx, setExamPageIdx] = useState(0);
  const [examSubmitted, setExamSubmitted] = useState(false);

  const [answersMap, setAnswersMap] = useState<Record<string, AnswerState>>({});
  const [flaggedIds, setFlaggedIds] = useState<Record<string, boolean>>({});
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [lightboxFigure, setLightboxFigure] = useState<{ diagram: DiagramId; label: string; alt?: string } | null>(null);
  const [confirmExitModal, setConfirmExitModal] = useState(false);
  const [skippedWarningModal, setSkippedWarningModal] = useState<{ count: number; target: 'practice' | 'exam' } | null>(null);
  const [practiceFinishedSummary, setPracticeFinishedSummary] = useState(false);

  // Januda Ayya Tutor Drawer State
  const [tutorOpen, setTutorOpen] = useState(false);
  const [tutorInput, setTutorInput] = useState('');
  const [helpWithMode, setHelpWithMode] = useState('Ask anything');
  const [showHelpMenu, setShowHelpMenu] = useState(false);
  const [activeExplainItem, setActiveExplainItem] = useState<ActiveExplainItem | null>(null);
  const [soundMuted, setSoundMuted] = useState(false);
  const [hintStep, setHintStep] = useState(0);
  const [hintLoading, setHintLoading] = useState(false);
  const [tutorMessages, setTutorMessages] = useState<Array<{ role: 'tutor' | 'student'; text: string }>>([
    {
      role: 'tutor',
      text: "Hello Machan. I'm Januda Ayya, but you can call me Sudu. Stuck on a tricky question? Throw it at me — explaining difficult topics is like cutting through butter for me."
    }
  ]);

  const examScrollRef = useRef<HTMLDivElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const hintTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (hintTimerRef.current) clearTimeout(hintTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!studySession || isPaused || practiceFinishedSummary) return undefined;
    const timer = setInterval(() => setElapsedSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [studySession, isPaused, practiceFinishedSummary]);

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const resetQuestionHints = () => {
    if (hintTimerRef.current) clearTimeout(hintTimerRef.current);
    setHintStep(0);
    setHintLoading(false);
  };

  const launchStudySession = (subject: PlaygroundSubject, title: string, mode: 'practice' | 'exam', paperId: string) => {
    setStudySession({ subject, title, paperId });
    setSessionMode(mode);
    setProblemIdx(0);
    setExamPageIdx(0);
    setExamSubmitted(false);
    setPracticeFinishedSummary(false);
    setAnswersMap({});
    setElapsedSeconds(0);
    setIsPaused(false);
    setLightboxFigure(null);
    setTutorOpen(false);
    setActiveExplainItem(null);
    resetQuestionHints();
  };

  const handleRequestHint = (nextStep: number) => {
    if (hintTimerRef.current) clearTimeout(hintTimerRef.current);
    const clamped = Math.min(3, Math.max(1, nextStep));
    playQuizSound('hint', soundMuted, audioCtxRef);
    setHelpWithMode('Get a hint');
    setTutorOpen(true);
    setHintStep(clamped);
    setHintLoading(true);
    hintTimerRef.current = setTimeout(() => {
      setHintLoading(false);
    }, 450);
  };

  const handleTutorSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tutorInput.trim()) return;
    const q = tutorInput.trim();
    setTutorMessages((prev) => [
      ...prev,
      { role: 'student', text: q },
      {
        role: 'tutor',
        text: `Good question on "${q}". Identify the boundary condition or invariant first, then test each option against it.`
      }
    ]);
    setTutorInput('');
  };

  const activeBank = useMemo(() => {
    if (!studySession) return PLAYGROUND_BANK.cs_synth_paper;
    return PLAYGROUND_BANK[studySession.paperId] || PLAYGROUND_BANK.cs_synth_paper;
  }, [studySession]);

  const examPages = useMemo(() => buildExamPages(activeBank, 10), [activeBank]);

  if (studySession) {
    const safePageIdx = Math.min(examPageIdx, Math.max(0, examPages.length - 1));
    const currentExamPage = examPages[safePageIdx] || examPages[0];
    const safeProblemIdx = Math.min(problemIdx, Math.max(0, activeBank.length - 1));
    const currentQ = activeBank[safeProblemIdx];
    const parsed = parseQuestionText(currentQ.text, studySession.subject.id);
    const qKey = `${studySession.paperId}_${currentQ.id}`;
    const qState = answersMap[qKey] || { choice: null, checked: false };
    const selectedChoice = qState.choice;
    const answerChecked = qState.checked;
    const isCorrect = selectedChoice === currentQ.ans;
    const correctLetter = String.fromCharCode(65 + currentQ.ans);
    const hasFigure = Boolean(currentQ.diagram);

    const rootGroupQ = currentQ.sharedGroupId
      ? activeBank.find((q) => q.sharedGroupId === currentQ.sharedGroupId) || currentQ
      : currentQ;

    const canonicalDiagram = rootGroupQ.diagram || currentQ.diagram || null;
    const canonicalDiagramLabel = rootGroupQ.diagramLabel || currentQ.diagramLabel || 'Reference Figure';
    const canonicalDiagramAlt = rootGroupQ.diagramAlt || currentQ.diagramAlt || '';
    const activeDataTable = rootGroupQ.dataTable || currentQ.dataTable || null;
    const canonicalSharedContext = rootGroupQ.sharedContext || currentQ.sharedContext || null;
    const canonicalGivenData = currentQ.givenData || rootGroupQ.givenData || null;
    const canonicalSharedTitle = (rootGroupQ.sharedTitle || currentQ.sharedTitle || '')
      .replace(/^Questions\s+[\d–-]+\s*·\s*/i, '')
      .trim();
    const leftCode = parsed.code || rootGroupQ.sharedCode || currentQ.sharedCode || null;
    const isSplitLayout = Boolean(leftCode || hasFigure || activeDataTable);

    const answeredTotal = activeBank.reduce((acc, q) => {
      const k = `${studySession.paperId}_${q.id}`;
      return acc + (answersMap[k]?.choice !== null && answersMap[k]?.choice !== undefined ? 1 : 0);
    }, 0);

    const unansweredCount = activeBank.length - answeredTotal;

    const scoreTotal = activeBank.reduce((acc, q) => {
      const k = `${studySession.paperId}_${q.id}`;
      return acc + (answersMap[k]?.choice === q.ans ? 1 : 0);
    }, 0);

    const progressPct =
      sessionMode === 'exam'
        ? Math.round((answeredTotal / Math.max(1, activeBank.length)) * 100)
        : Math.round(((safeProblemIdx + 1) / Math.max(1, activeBank.length)) * 100);

    const currentHints = getProgressiveHints(currentQ, studySession.subject.name);

    const handleSelectChoiceForKey = (key: string, optIdx: number, lockIfChecked = false) => {
      if (lockIfChecked && answersMap[key]?.checked) return;
      if (sessionMode === 'exam' && examSubmitted) return;
      playQuizSound('select', soundMuted, audioCtxRef);
      setAnswersMap((prev) => ({
        ...prev,
        [key]: { choice: optIdx, checked: false }
      }));
    };

    const toggleFlagForKey = (key: string) => {
      setFlaggedIds((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    const handleCopyCode = (codeText: string) => {
      try {
        if (navigator?.clipboard?.writeText) navigator.clipboard.writeText(codeText);
      } catch {
        // Ignore clipboard errors in local preview
      }
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1600);
    };

    const handleExamPageChange = (nextIdx: number) => {
      if (nextIdx < 0 || nextIdx >= examPages.length) return;
      setExamPageIdx(nextIdx);
      if (examScrollRef.current) {
        examScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    const navigatePractice = (nextIdx: number) => {
      if (nextIdx < 0 || nextIdx >= activeBank.length) return;
      setProblemIdx(nextIdx);
      setActiveExplainItem(null);
      resetQuestionHints();
    };

    const requestFinishPractice = () => {
      if (unansweredCount > 0) {
        setSkippedWarningModal({ count: unansweredCount, target: 'practice' });
      } else {
        setPracticeFinishedSummary(true);
      }
    };

    const requestSubmitExam = () => {
      if (examSubmitted) return;
      if (unansweredCount > 0) {
        setSkippedWarningModal({ count: unansweredCount, target: 'exam' });
      } else {
        setExamSubmitted(true);
        playQuizSound('correct', soundMuted, audioCtxRef);
        if (examScrollRef.current) examScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    const renderExamQuestionCard = (q: PlaygroundQuestion, globalIdx: number, hideOwnFigure = false) => {
      const k = `${studySession.paperId}_${q.id}`;
      const picked = answersMap[k]?.choice ?? null;
      const isRight = picked === q.ans;
      const qParsed = parseQuestionText(q.text, studySession.subject.id);
      const qHasFig = Boolean(q.diagram && !hideOwnFigure);

      const renderOptionButtons = (isNarrow: boolean) => (
        <div className={getExamOptionGridClass(q.opts, isNarrow)}>
          {q.opts.map((optText, optIdx) => {
            const letter = String.fromCharCode(65 + optIdx);
            const isSelected = picked === optIdx;
            const isCorrectOpt = optIdx === q.ans;

            let cardCls = 'bg-white border-[rgba(0,0,0,0.12)] hover:border-[#140404]';
            let badgeCls = 'bg-[#F5F5F5] text-[#140404] border-[rgba(0,0,0,0.08)]';

            if (examSubmitted && isCorrectOpt) {
              cardCls = 'bg-[#EAFAEE] border-[#15B441]';
              badgeCls = 'bg-[#15B441] text-white border-[#15B441]';
            } else if (examSubmitted && isSelected && !isCorrectOpt) {
              cardCls = 'bg-[#FFFCF4] border-[#F5B800]';
              badgeCls = 'bg-[#F5B800] text-[#140404] border-[#F5B800]';
            } else if (!examSubmitted && isSelected) {
              cardCls = 'bg-[#F0F7FF] border-[#3B82F6] shadow-[0_0_0_1px_#3B82F6]';
              badgeCls = 'bg-[#3B82F6] text-white border-[#3B82F6]';
            }

            return (
              <button
                key={optIdx}
                type="button"
                onClick={() => handleSelectChoiceForKey(k, optIdx, false)}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl border-[1.5px] flex items-center gap-3 transition-all cursor-pointer ${cardCls}`}
              >
                <span className={`w-7 h-7 rounded-lg border text-xs font-semibold flex items-center justify-center flex-shrink-0 ${badgeCls}`}>
                  {letter}
                </span>
                <span
                  className="text-sm text-[#140404] leading-snug min-w-0"
                  dangerouslySetInnerHTML={{ __html: formatMathHtml(optText) }}
                />
              </button>
            );
          })}
        </div>
      );

      return (
        <article
          key={k}
          id={`exam-q-${globalIdx}`}
          className={`snap-start scroll-mt-4 rounded-[22px] bg-white border-[1.5px] p-5 sm:p-6 transition-colors ${
            examSubmitted
              ? isRight
                ? 'border-[#2ac852]'
                : 'border-[#F5B800]'
              : 'border-[rgba(0,0,0,0.08)]'
          }`}
        >
          {/* 3B Card Header */}
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="px-2.5 py-0.5 rounded-[54px] text-white text-[11px] font-semibold tabular-nums"
                style={{ backgroundColor: practiceBadgeStyle === 'module' ? studySession.subject.hex : '#140404' }}
              >
                Q{globalIdx + 1}
              </span>
              {q.unit ? (
                <span
                  className="px-2.5 py-0.5 rounded-[54px] border text-[11px] font-medium"
                  style={
                    practiceBadgeStyle === 'module'
                      ? {
                          backgroundColor: studySession.subject.softHex,
                          color: studySession.subject.hex,
                          borderColor: `${studySession.subject.hex}30`
                        }
                      : {
                          backgroundColor: '#F8F8F8',
                          color: 'rgba(0,0,0,0.62)',
                          borderColor: 'rgba(0,0,0,0.08)'
                        }
                  }
                >
                  {q.unit}
                </span>
              ) : null}
              <span className="px-2.5 py-0.5 rounded-[54px] bg-white border border-[rgba(0,0,0,0.08)] text-[11px] font-medium text-[rgba(0,0,0,0.52)]">
                {q.year}
              </span>
            </div>
            <button
              type="button"
              onClick={() => toggleFlagForKey(k)}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-[54px] border text-[11px] font-medium cursor-pointer ${
                flaggedIds[k]
                  ? 'bg-[#FFFCF4] border-[#F5B800] text-[#92400E]'
                  : 'bg-white border-[rgba(0,0,0,0.08)] text-[rgba(0,0,0,0.5)] hover:text-[#140404]'
              }`}
            >
              <Flag className="w-3 h-3" />
              <span>{flaggedIds[k] ? 'Flagged' : 'Flag'}</span>
            </button>
          </div>

          {qParsed.lead ? (
            <p
              className="text-[13.5px] font-normal text-[#140404]/70 mb-1.5 leading-[1.55]"
              dangerouslySetInnerHTML={{ __html: formatMathHtml(qParsed.lead) }}
            />
          ) : null}

          {qParsed.code && !hideOwnFigure ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              <div className="lg:col-span-5 flex flex-col">
                <PythonCodeCard code={qParsed.code} copied={copiedCode} onCopy={handleCopyCode} fullHeight={true} />
              </div>
              <div className="lg:col-span-7 flex flex-col justify-start">
                <h2
                  className="text-[16px] sm:text-[17.5px] font-semibold leading-[1.46] text-[#140404] mb-3.5"
                  dangerouslySetInnerHTML={{ __html: formatMathHtml(qParsed.prompt) }}
                />
                {renderOptionButtons(true)}
              </div>
            </div>
          ) : (
            <>
              <h2
                className="text-[16px] sm:text-[17.5px] font-semibold leading-[1.46] text-[#140404] mb-3.5"
                dangerouslySetInnerHTML={{ __html: formatMathHtml(qParsed.prompt) }}
              />

              {qParsed.expressionBox ? (
                <div className="mb-3.5 rounded-xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] px-4 py-2.5 overflow-x-auto mora-pg-hscroll">
                  <code className="font-mono text-sm text-[#140404] whitespace-nowrap">{qParsed.expressionBox}</code>
                </div>
              ) : null}

              {qParsed.statements.length > 0 ? (
                <div className="mb-3.5 rounded-xl bg-[#F7F8FA] border border-[rgba(0,0,0,0.08)] px-4 py-2.5 space-y-1.5">
                  {qParsed.statements.map((st) => (
                    <div key={st.num} className="flex items-baseline gap-2.5 text-sm">
                      <span
                        className="text-xs font-semibold min-w-[26px] flex-shrink-0"
                        style={{ color: studySession.subject.hex }}
                      >
                        {st.num}
                      </span>
                      <span className="leading-[1.5]" dangerouslySetInnerHTML={{ __html: formatMathHtml(st.text) }} />
                    </div>
                  ))}
                </div>
              ) : null}

              {q.pseudoTable ? (
                <div className="mb-4 rounded-2xl border border-[rgba(0,0,0,0.12)] overflow-hidden bg-white">
                  <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[rgba(0,0,0,0.1)]">
                    {q.pseudoTable.map((col) => (
                      <div key={col.label} className="flex flex-col justify-between min-w-0">
                        <pre className="px-3.5 py-3 font-mono text-[12.5px] leading-[1.55] tracking-[-0.01em] text-[#140404] whitespace-pre overflow-x-auto mora-pg-hscroll bg-[#FAFAFA]/70 flex-1 m-0">
                          {col.code}
                        </pre>
                        <div className="py-2 text-center text-[13px] font-semibold text-[#140404] bg-[#F4F4F5] border-t border-[rgba(0,0,0,0.08)]">
                          {col.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              {q.dataTable && !hideOwnFigure ? (
                <div className="mb-4 rounded-2xl border border-[rgba(0,0,0,0.1)] overflow-x-auto mora-pg-hscroll bg-white">
                  <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
                    <thead>
                      <tr className="bg-[#F4F4F5] border-b border-[rgba(0,0,0,0.08)]">
                        {q.dataTable.headers.map((h) => (
                          <th key={h} className="px-3.5 py-2.5 font-semibold text-[#140404]">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[rgba(0,0,0,0.06)]">
                      {q.dataTable.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-[#FAFAFA]">
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className={`px-3.5 py-2 tabular-nums ${cIdx === 0 ? 'font-semibold text-[#140404]' : 'text-[rgba(0,0,0,0.75)]'}`}>
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : null}

              {qHasFig && q.diagram ? (
                <div
                  onClick={() => setLightboxFigure({ diagram: q.diagram!, label: q.diagramLabel || 'Reference Figure', alt: q.diagramAlt })}
                  className="mb-4 rounded-xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] p-3.5 cursor-zoom-in"
                  title="Click figure to enlarge"
                >
                  <div className="bg-white rounded-xl border border-[rgba(0,0,0,0.06)] p-3 flex items-center justify-center">
                    <SyntheticDiagram id={q.diagram} size="compact" />
                  </div>
                  <GivenDataStrip items={q.givenData} />
                </div>
              ) : null}

              {renderOptionButtons(hideOwnFigure)}
            </>
          )}

          {examSubmitted && q.exp ? (
            <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-[#F5F0FF]/70 border border-[#9D62FF]/20 px-4 py-2.5">
              <span className="text-xs font-medium text-[#140404]">
                Correct answer: <strong className="text-[#008A5E]">{String.fromCharCode(65 + q.ans)}</strong>
              </span>
              <button
                type="button"
                onClick={() => {
                  setActiveExplainItem({
                    num: globalIdx + 1,
                    prompt: qParsed.prompt,
                    exp: q.exp,
                    correctLetter: String.fromCharCode(65 + q.ans),
                    isCorrect: isRight
                  });
                  setHelpWithMode('Current question');
                  setTutorOpen(true);
                }}
                className="px-3.5 py-1.5 rounded-[54px] bg-[#0B0B0D] hover:bg-[#16161B] text-[#39FF14] border border-[#39FF14]/40 text-xs font-semibold inline-flex items-center gap-1.5 shadow-[0_4px_14px_rgba(57,255,20,0.18)] transition-all cursor-pointer"
              >
                <Lightbulb className="w-3.5 h-3.5 text-[#39FF14]" />
                <span>View explanation</span>
              </button>
            </div>
          ) : null}
        </article>
      );
    };

    const showFloatingMascot = !tutorOpen && (sessionMode === 'practice' || examSubmitted);

    return (
      <div className="h-screen overflow-hidden bg-[#FFFFFF] text-[#140404] antialiased flex flex-col mora-pg-studio">
        {/* TOP HEADER */}
        <header className="flex-shrink-0 z-30 bg-white/95 backdrop-blur-md border-b border-[rgba(0,0,0,0.06)]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  playQuizSound('promptOpen', soundMuted, audioCtxRef);
                  setConfirmExitModal(true);
                }}
                className="w-9 h-9 rounded-full border border-[rgba(0,0,0,0.1)] hover:border-[#140404] flex items-center justify-center cursor-pointer"
                title="Switch module or exit preview"
                aria-label="Exit session"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Playground Mode Switcher (Practice / Exam) */}
              <div className="inline-flex items-center bg-[#F6F6F6] p-0.5 sm:p-1 rounded-[54px] border border-[rgba(0,0,0,0.06)] flex-shrink-0">
                {(
                  [
                    { id: 'practice', label: 'Practice', shortLabel: 'Practice' },
                    { id: 'exam', label: 'Exam Mode', shortLabel: 'Exam' }
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setSessionMode(m.id);
                      setPracticeFinishedSummary(false);
                      if (m.id === 'exam' && !examSubmitted) setTutorOpen(false);
                    }}
                    className={`px-2.5 sm:px-3 py-1 rounded-[54px] text-[11px] sm:text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                      sessionMode === m.id
                        ? 'bg-white text-[#140404] shadow-2xs'
                        : 'text-[rgba(0,0,0,0.5)] hover:text-[#140404]'
                    }`}
                  >
                    <span className="sm:hidden">{m.shortLabel}</span>
                    <span className="hidden sm:inline">{m.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Center Progress Bar with Lucide Chevrons */}
            <div className="hidden md:flex items-center gap-3 flex-1 max-w-md">
              {sessionMode === 'practice' ? (
                <button
                  type="button"
                  disabled={safeProblemIdx === 0}
                  onClick={() => {
                    playQuizSound('navPrev', soundMuted, audioCtxRef);
                    navigatePractice(safeProblemIdx - 1);
                  }}
                  aria-label="Previous question"
                  className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#F5F5F5] disabled:opacity-25 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
              ) : null}

              <div className="flex-1 h-2 bg-[#F2F2F2] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#2AC852] rounded-full transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>

              {sessionMode === 'practice' ? (
                <button
                  type="button"
                  disabled={safeProblemIdx >= activeBank.length - 1}
                  onClick={() => {
                    playQuizSound('navNext', soundMuted, audioCtxRef);
                    navigatePractice(safeProblemIdx + 1);
                  }}
                  aria-label="Next question (skip allowed)"
                  title="Skip / Next question"
                  className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#F5F5F5] disabled:opacity-25 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : null}
            </div>

            {/* Right Timer, Sound & Counter */}
            <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
              <div className="inline-flex items-center bg-[#F6F6F6] border border-[rgba(0,0,0,0.07)] rounded-full p-0.5 pl-2.5 sm:pl-3 gap-1.5 sm:gap-2">
                <div className="flex items-center gap-1 text-[11px] sm:text-xs font-medium text-[#140404] tabular-nums whitespace-nowrap">
                  <Clock className="w-3.5 h-3.5 text-[rgba(0,0,0,0.45)] hidden sm:block" />
                  <span>{formatTimer(elapsedSeconds)}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const nextPaused = !isPaused;
                    playQuizSound(nextPaused ? 'pause' : 'resume', soundMuted, audioCtxRef);
                    setIsPaused(nextPaused);
                  }}
                  title={isPaused ? 'Resume timer' : 'Pause timer'}
                  className={`px-2 sm:px-2.5 py-1 rounded-full border text-[11px] font-medium inline-flex items-center gap-1 transition-colors cursor-pointer ${
                    isPaused
                      ? 'bg-[#140404] text-white border-[#140404] hover:bg-[#27272a]'
                      : 'bg-white hover:bg-[#140404] hover:text-white border-[rgba(0,0,0,0.08)] text-[#140404]'
                  }`}
                >
                  {isPaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
                  <span className="hidden sm:inline">{isPaused ? 'Resume' : 'Pause'}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setSoundMuted((m) => !m)}
                title={soundMuted ? 'Unmute sounds' : 'Mute sounds'}
                aria-label={soundMuted ? 'Unmute sounds' : 'Mute sounds'}
                className={`w-8 h-8 rounded-full border hidden sm:flex items-center justify-center transition-colors cursor-pointer ${
                  soundMuted
                    ? 'bg-[#F6F6F6] border-[rgba(0,0,0,0.08)] text-[rgba(0,0,0,0.4)] hover:text-[#140404]'
                    : 'bg-white border-[rgba(0,0,0,0.1)] text-[#140404] hover:border-[#140404]'
                }`}
              >
                {soundMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-[#1EA846]" />}
              </button>

              <span className="text-[11px] sm:text-xs font-semibold bg-[#F5F5F5] border border-[rgba(0,0,0,0.06)] px-2.5 sm:px-3 py-1.5 rounded-[54px] tabular-nums whitespace-nowrap">
                {sessionMode === 'exam'
                  ? `${answeredTotal}/${activeBank.length}`
                  : `${safeProblemIdx + 1} / ${activeBank.length}`}
              </span>
            </div>
          </div>

          {/* Sub-Header Strip */}
          <div className="border-t border-[rgba(0,0,0,0.05)] bg-[#FAFAFA]/90">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-11 flex items-center justify-between gap-3 overflow-x-auto no-scrollbar mora-pg-hscroll">
              <div className="flex items-center gap-2.5 min-w-0">
                <button
                  type="button"
                  onClick={() => setStudySession(null)}
                  className="text-xs font-semibold px-3 py-1 rounded-[54px] whitespace-nowrap cursor-pointer transition-opacity hover:opacity-85"
                  style={{ backgroundColor: studySession.subject.softHex, color: studySession.subject.hex }}
                  title="Switch module"
                >
                  {studySession.subject.code} &middot; {studySession.subject.name}
                </button>
                <span className="text-[13px] font-medium text-[#140404]/80 whitespace-nowrap hidden sm:inline">
                  {studySession.title}
                </span>
              </div>

              {sessionMode === 'exam' ? (
                <div className="inline-flex items-center gap-1.5 flex-shrink-0">
                  <button
                    type="button"
                    disabled={safePageIdx === 0}
                    onClick={() => handleExamPageChange(safePageIdx - 1)}
                    aria-label="Previous exam page"
                    className="w-7 h-7 rounded-full border border-[rgba(0,0,0,0.08)] bg-white flex items-center justify-center disabled:opacity-30 cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <div className="inline-flex items-center bg-[#EFEFF1] p-0.5 rounded-full border border-[rgba(0,0,0,0.06)]">
                    {examPages.map((pg, idx) => (
                      <button
                        key={pg.pageNum}
                        type="button"
                        onClick={() => handleExamPageChange(idx)}
                        className={`px-3 py-1 rounded-full text-[11px] font-medium tabular-nums transition-all cursor-pointer whitespace-nowrap ${
                          idx === safePageIdx
                            ? 'bg-white text-[#140404] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                            : 'text-[rgba(0,0,0,0.5)] hover:text-[#140404]'
                        }`}
                      >
                        {pg.rangeLabel}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    disabled={safePageIdx >= examPages.length - 1}
                    onClick={() => handleExamPageChange(safePageIdx + 1)}
                    aria-label="Next exam page"
                    className="w-7 h-7 rounded-full border border-[rgba(0,0,0,0.08)] bg-white flex items-center justify-center disabled:opacity-30 cursor-pointer"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2 flex-shrink-0">
                  {/* Playground Quick-Jump Selector */}
                  <select
                    aria-label="Jump to sample layout question"
                    value={safeProblemIdx}
                    onChange={(e) => navigatePractice(Number(e.target.value))}
                    className="px-2.5 py-1 rounded-full bg-white border border-[rgba(0,0,0,0.1)] text-[11px] font-medium text-[#140404] cursor-pointer max-w-[200px]"
                  >
                    {activeBank.map((item, idx) => (
                      <option key={item.id} value={idx}>
                        Q{idx + 1} · {item.layoutTag}
                      </option>
                    ))}
                  </select>

                  <div
                    className="inline-flex items-center bg-[#EFEFF1] p-0.5 rounded-full border border-[rgba(0,0,0,0.06)]"
                    title="Compare question badge styles"
                  >
                    <button
                      type="button"
                      onClick={() => setPracticeBadgeStyle('classic')}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-all cursor-pointer whitespace-nowrap ${
                        practiceBadgeStyle === 'classic'
                          ? 'bg-white text-[#140404] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                          : 'text-[rgba(0,0,0,0.5)] hover:text-[#140404]'
                      }`}
                    >
                      Q1 Classic
                    </button>
                    <button
                      type="button"
                      onClick={() => setPracticeBadgeStyle('module')}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-all cursor-pointer whitespace-nowrap inline-flex items-center gap-1.5 ${
                        practiceBadgeStyle === 'module'
                          ? 'bg-white text-[#140404] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                          : 'text-[rgba(0,0,0,0.5)] hover:text-[#140404]'
                      }`}
                    >
                      <span
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{ backgroundColor: studySession.subject.hex }}
                      />
                      <span>Module Color</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleFlagForKey(qKey)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-[54px] border text-[11px] font-medium cursor-pointer flex-shrink-0 ${
                      flaggedIds[qKey]
                        ? 'bg-[#FFFCF4] border-[#F5B800] text-[#92400E]'
                        : 'bg-white border-[rgba(0,0,0,0.08)] text-[rgba(0,0,0,0.55)] hover:text-[#140404]'
                    }`}
                  >
                    <Flag className="w-3 h-3" />
                    <span>{flaggedIds[qKey] ? 'Flagged' : 'Flag'}</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* MAIN SPLIT SHELL */}
        <div className="flex-1 min-h-0 flex items-stretch overflow-hidden relative">
          <div className="flex-1 min-w-0 min-h-0 flex flex-col transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
            {practiceFinishedSummary && sessionMode === 'practice' ? (
              <div className="flex-1 min-h-0 overflow-y-auto bg-[#FAFAFA] flex items-center justify-center p-6">
                <div className="max-w-md w-full rounded-[28px] bg-white border border-[rgba(0,0,0,0.08)] p-8 text-center shadow-sm space-y-5">
                  <div className="w-12 h-12 rounded-2xl bg-[#EAFAEE] text-[#15B441] mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-semibold text-[#140404]">Practice preview complete</h2>
                    <p className="text-sm text-[rgba(0,0,0,0.58)] mt-1">
                      {scoreTotal} / {activeBank.length} correct · {formatTimer(elapsedSeconds)} elapsed
                    </p>
                  </div>
                  <div className="flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setPracticeFinishedSummary(false);
                        setAnswersMap({});
                        setProblemIdx(0);
                        setElapsedSeconds(0);
                        resetQuestionHints();
                      }}
                      className="w-full py-3 rounded-[54px] bg-[#0B0B0D] text-[#39FF14] border border-[#39FF14]/45 font-semibold text-sm cursor-pointer"
                    >
                      Restart this module
                    </button>
                    <button
                      type="button"
                      onClick={() => setStudySession(null)}
                      className="w-full py-3 rounded-[54px] bg-white border border-[rgba(0,0,0,0.12)] text-[#140404] font-medium text-sm cursor-pointer"
                    >
                      Back to All Modules
                    </button>
                  </div>
                </div>
              </div>
            ) : sessionMode === 'exam' ? (
              /* FLOWING EXAM MODE (No top Q1–Q24 number bar, clean sticky groups + magnetic snap) */
              <div
                ref={examScrollRef}
                className="flex-1 min-h-0 overflow-y-auto snap-y snap-proximity bg-[#FAFAFA]"
              >
                <div className="max-w-[1180px] mx-auto px-4 sm:px-6 py-6 space-y-6">
                  {examSubmitted ? (
                    <div className="rounded-2xl bg-[#EAFAEE] border border-[#2ac852]/30 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
                      <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#008A5E]">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>
                          Paper Graded: {scoreTotal} / {activeBank.length} ({Math.round((scoreTotal / Math.max(1, activeBank.length)) * 100)}%)
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setExamSubmitted(false);
                          setAnswersMap({});
                          setExamPageIdx(0);
                          setTutorOpen(false);
                        }}
                        className="px-4 py-1.5 rounded-full bg-white border border-[#2ac852]/40 text-xs font-semibold text-[#008A5E] cursor-pointer"
                      >
                        Retake Exam Preview
                      </button>
                    </div>
                  ) : null}

                  {currentExamPage.blocks.map((block, bIdx) => {
                    const isSharedGroup = Boolean(block.groupKey && block.items.length > 1);
                    const firstNum = block.items[0].globalIdx + 1;
                    const lastNum = block.items[block.items.length - 1].globalIdx + 1;

                    if (isSharedGroup) {
                      return (
                        <section
                          key={`shared-${bIdx}`}
                          className="rounded-[26px] bg-white/75 border border-[rgba(0,0,0,0.08)] p-4 sm:p-5 space-y-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                            <div className="flex items-center gap-2">
                              <span
                                className="px-2.5 py-0.5 rounded-[54px] border text-[11px] font-semibold"
                                style={{
                                  backgroundColor: studySession.subject.softHex,
                                  color: studySession.subject.hex,
                                  borderColor: `${studySession.subject.hex}35`
                                }}
                              >
                                {block.sharedTitle || `Questions ${firstNum}–${lastNum} · Shared Reference`}
                              </span>
                              {block.diagramLabel ? (
                                <span className="text-xs text-[rgba(0,0,0,0.52)]">{block.diagramLabel}</span>
                              ) : null}
                            </div>
                          </div>

                          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                            <div className="lg:col-span-5 lg:sticky lg:top-4 rounded-2xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] p-3.5 space-y-3">
                              {block.sharedContext ? (
                                <p
                                  className="text-xs sm:text-[13px] text-[#140404] leading-relaxed bg-white rounded-xl border border-[rgba(0,0,0,0.06)] p-3.5 m-0"
                                  dangerouslySetInnerHTML={{ __html: formatMathHtml(block.sharedContext) }}
                                />
                              ) : null}

                              {block.sharedCode ? (
                                <PythonCodeCard code={block.sharedCode} copied={copiedCode} onCopy={handleCopyCode} />
                              ) : null}

                              {block.dataTable ? (
                                <div className="rounded-xl border border-[rgba(0,0,0,0.08)] overflow-x-auto mora-pg-hscroll bg-white">
                                  <table className="w-full text-left border-collapse text-xs">
                                    <thead>
                                      <tr className="bg-[#F4F4F5] border-b border-[rgba(0,0,0,0.08)]">
                                        {block.dataTable.headers.map((h) => (
                                          <th key={h} className="px-3 py-2 font-semibold text-[#140404]">{h}</th>
                                        ))}
                                      </tr>
                                    </thead>
                                    <tbody className="divide-y divide-[rgba(0,0,0,0.06)]">
                                      {block.dataTable.rows.map((row, rIdx) => (
                                        <tr key={rIdx}>
                                          {row.map((cell, cIdx) => (
                                            <td key={cIdx} className={`px-3 py-2 tabular-nums ${cIdx === 0 ? 'font-semibold text-[#140404]' : 'text-[rgba(0,0,0,0.75)]'}`}>
                                              {cell}
                                            </td>
                                          ))}
                                        </tr>
                                      ))}
                                    </tbody>
                                  </table>
                                </div>
                              ) : null}

                              {block.rootDiagram ? (
                                <div
                                  onClick={() =>
                                    setLightboxFigure({
                                      diagram: block.rootDiagram!,
                                      label: block.diagramLabel || 'Shared Reference Figure',
                                      alt: block.diagramAlt || undefined
                                    })
                                  }
                                  className="bg-white rounded-xl border border-[rgba(0,0,0,0.06)] p-3.5 cursor-zoom-in flex items-center justify-center"
                                  title="Click figure to enlarge"
                                >
                                  <SyntheticDiagram id={block.rootDiagram} size="question" />
                                </div>
                              ) : null}

                              <GivenDataStrip items={block.givenData} />
                            </div>

                            <div className="lg:col-span-7 space-y-4">
                              {block.items.map(({ q, globalIdx }) => renderExamQuestionCard(q, globalIdx, true))}
                            </div>
                          </div>
                        </section>
                      );
                    }

                    return block.items.map(({ q, globalIdx }) => renderExamQuestionCard(q, globalIdx, false));
                  })}

                  {/* Exam Page Footer Navigation & Submit */}
                  <div className="pt-4 pb-12 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      disabled={safePageIdx === 0}
                      onClick={() => handleExamPageChange(safePageIdx - 1)}
                      className="px-5 py-2.5 rounded-[54px] bg-white border border-[rgba(0,0,0,0.12)] hover:border-[#140404] disabled:opacity-35 text-xs font-medium text-[#140404] cursor-pointer"
                    >
                      ← Previous Page
                    </button>

                    {safePageIdx < examPages.length - 1 ? (
                      <button
                        type="button"
                        onClick={() => handleExamPageChange(safePageIdx + 1)}
                        className="px-7 py-3 rounded-[54px] bg-[#0B0B0D] hover:bg-[#16161B] text-[#39FF14] border border-[#39FF14]/45 text-sm font-semibold inline-flex items-center gap-2 shadow-[0_6px_22px_rgba(57,255,20,0.22)] transition-all cursor-pointer"
                      >
                        <span>Next ({examPages[safePageIdx + 1].rangeLabel})</span>
                        <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={requestSubmitExam}
                        className="px-8 py-3 rounded-[54px] bg-[#0B0B0D] hover:bg-[#16161B] text-[#39FF14] border border-[#39FF14]/50 text-sm font-semibold inline-flex items-center gap-2 shadow-[0_6px_24px_rgba(57,255,20,0.26)] transition-all cursor-pointer"
                      >
                        <span>{examSubmitted ? 'Paper Graded' : 'Submit Paper'}</span>
                        <Check className="w-4 h-4 stroke-[2.8]" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              /* PRACTICE MODE (redesign_5 layout, zero simulations) */
              <div className="flex-1 min-h-0 w-full max-w-[1320px] mx-auto px-4 sm:px-6 py-3.5 flex flex-col items-stretch overflow-x-hidden">
                <main
                  className={`flex-1 min-w-0 min-h-0 bg-white rounded-[24px] border-[1.5px] flex flex-col justify-between p-5 sm:p-6 ${
                    answerChecked
                      ? isCorrect
                        ? 'border-[#2ac852] shadow-[0_0_0_3px_rgba(42,200,82,0.12)]'
                        : 'border-[#F5B800] shadow-[0_0_0_3px_rgba(249,210,92,0.18)]'
                      : 'border-[rgba(0,0,0,0.08)]'
                  }`}
                >
                  <div className="w-full flex-1 min-h-0 max-w-[1140px] mx-auto overflow-y-auto no-scrollbar pb-2 flex flex-col justify-start">
                    <div
                      className={
                        isSplitLayout
                          ? 'w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-start'
                          : 'w-full flex flex-col justify-start'
                      }
                    >
                      {/* LEFT REFERENCE PANEL (Code / Table / Figure — click figure directly to enlarge) */}
                      {isSplitLayout ? (
                        <div className="lg:col-span-6 lg:sticky lg:top-0 flex flex-col justify-start gap-4">
                          {leftCode ? (
                            <PythonCodeCard code={leftCode} copied={copiedCode} onCopy={handleCopyCode} />
                          ) : null}

                          {activeDataTable ? (
                            <div className="rounded-2xl overflow-hidden bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] flex flex-col justify-start">
                              <div className="px-4 py-2.5 bg-white border-b border-[rgba(0,0,0,0.06)] flex items-center justify-between gap-2">
                                <div className="flex items-center gap-2 min-w-0">
                                  <FileText className="w-3.5 h-3.5 text-[#7C3AED] flex-shrink-0" />
                                  <span className="text-xs font-semibold text-[#140404] truncate">
                                    {canonicalSharedTitle || 'Reference Data Table'}
                                  </span>
                                </div>
                                <span className="px-2.5 py-0.5 rounded-[54px] bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] text-[11px] font-medium text-[rgba(0,0,0,0.55)] flex-shrink-0">
                                  {studySession.subject.code}
                                </span>
                              </div>
                              <div className="p-4 space-y-3 bg-[#F8F8F8]">
                                {canonicalSharedContext ? (
                                  <p
                                    className="text-[13.5px] text-[#140404]/80 leading-[1.55] bg-white rounded-xl border border-[rgba(0,0,0,0.06)] px-3.5 py-2.5 m-0"
                                    dangerouslySetInnerHTML={{ __html: formatMathHtml(canonicalSharedContext) }}
                                  />
                                ) : null}
                                <div className="rounded-xl border border-[rgba(0,0,0,0.08)] overflow-x-auto mora-pg-hscroll bg-white">
                                  <table className="w-full text-left border-collapse text-[13.5px]">
                                    <thead>
                                      <tr className="bg-[#F4F4F5] border-b border-[rgba(0,0,0,0.08)]">
                                        {activeDataTable.headers.map((h) => (
                                          <th key={h} className="px-3.5 py-2.5 font-semibold text-[#140404]">{h}</th>
                                        ))}
                                      </tr>
                                    </thead>
                                    <tbody className="divide-y divide-[rgba(0,0,0,0.06)]">
                                      {activeDataTable.rows.map((row, rIdx) => (
                                        <tr key={rIdx} className="hover:bg-[#FAFAFA]">
                                          {row.map((cell, cIdx) => (
                                            <td
                                              key={cIdx}
                                              className={`px-3.5 py-2 tabular-nums ${
                                                cIdx === 0 ? 'font-semibold text-[#140404]' : 'text-[#140404]/80'
                                              }`}
                                            >
                                              {cell}
                                            </td>
                                          ))}
                                        </tr>
                                      ))}
                                    </tbody>
                                  </table>
                                </div>
                              </div>
                            </div>
                          ) : null}

                          {hasFigure && canonicalDiagram ? (
                            <div className="rounded-2xl overflow-hidden bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] flex flex-col justify-start">
                              <div className="px-4 py-2.5 bg-white border-b border-[rgba(0,0,0,0.06)] flex items-center justify-between gap-2">
                                <div className="flex items-center gap-2 min-w-0">
                                  <FileText className="w-3.5 h-3.5 flex-shrink-0" style={{ color: studySession.subject.hex }} />
                                  <span className="text-xs font-semibold text-[#140404] truncate">
                                    {canonicalDiagramLabel}
                                  </span>
                                </div>
                                <span className="text-[11px] text-[rgba(0,0,0,0.42)] flex-shrink-0">Click figure to zoom</span>
                              </div>
                              <div className="p-4 bg-[#F8F8F8]">
                                <div
                                  onClick={() =>
                                    setLightboxFigure({
                                      diagram: canonicalDiagram,
                                      label: canonicalDiagramLabel,
                                      alt: canonicalDiagramAlt
                                    })
                                  }
                                  className="bg-white rounded-xl border border-[rgba(0,0,0,0.06)] p-4 cursor-zoom-in flex items-center justify-center"
                                  title="Click to enlarge"
                                >
                                  <SyntheticDiagram id={canonicalDiagram} size="question" />
                                </div>
                                <GivenDataStrip items={canonicalGivenData} />
                              </div>
                            </div>
                          ) : null}
                        </div>
                      ) : null}

                      {/* QUESTION COLUMN (centered max-w-[780px] for text-only, right 6 cols for split) */}
                      <div
                        className={
                          isSplitLayout
                            ? 'lg:col-span-6 flex flex-col justify-start'
                            : 'w-full max-w-[780px] mx-auto pt-2 flex flex-col justify-start'
                        }
                      >
                        <div className="mb-4">
                          <div className="flex flex-wrap items-center gap-2 mb-3">
                            <span
                              className="px-2.5 py-0.5 rounded-[54px] text-white text-[11px] font-semibold tabular-nums shadow-2xs"
                              style={{ backgroundColor: practiceBadgeStyle === 'module' ? studySession.subject.hex : '#140404' }}
                            >
                              Q{safeProblemIdx + 1}
                            </span>

                            <span
                              className="px-2.5 py-0.5 rounded-[54px] border text-[11px] font-medium"
                              style={
                                practiceBadgeStyle === 'module'
                                  ? {
                                      backgroundColor: studySession.subject.softHex,
                                      color: studySession.subject.hex,
                                      borderColor: `${studySession.subject.hex}30`
                                    }
                                  : {
                                      backgroundColor: '#F8F8F8',
                                      color: 'rgba(0,0,0,0.62)',
                                      borderColor: 'rgba(0,0,0,0.08)'
                                    }
                              }
                            >
                              {currentQ.unit || studySession.subject.name}
                            </span>

                            <span className="px-2.5 py-0.5 rounded-[54px] bg-white border border-[rgba(0,0,0,0.08)] text-[11px] font-medium text-[rgba(0,0,0,0.52)]">
                              {currentQ.year}
                            </span>
                          </div>

                          {canonicalSharedContext && !activeDataTable ? (
                            <ReferenceContextCard text={canonicalSharedContext} />
                          ) : null}

                          {parsed.lead ? (
                            <p
                              className="text-[15px] font-normal text-[#140404]/76 mb-2.5 leading-[1.6]"
                              dangerouslySetInnerHTML={{ __html: formatMathHtml(parsed.lead) }}
                            />
                          ) : null}

                          <h1
                            className={`${
                              !isSplitLayout
                                ? 'text-[19px] sm:text-[21px] leading-[1.44]'
                                : 'text-[18px] sm:text-[19.5px] leading-[1.46]'
                            } font-semibold tracking-[-0.3px] text-[#140404] m-0`}
                            dangerouslySetInnerHTML={{ __html: formatMathHtml(parsed.prompt) }}
                          />

                          {parsed.expressionBox ? (
                            <div className="mt-3 rounded-2xl bg-[#F7F8FA] border border-[rgba(0,0,0,0.08)] px-4 py-3 overflow-x-auto mora-pg-hscroll">
                              <code className="font-mono text-[15px] text-[#140404] whitespace-nowrap">
                                {parsed.expressionBox}
                              </code>
                            </div>
                          ) : null}

                          {parsed.statements.length > 0 ? (() => {
                            const hasTallMath = parsed.statements.some((st) =>
                              /\\(d?frac|int|sum|begin\{[pv]matrix\})/.test(st.text)
                            );
                            return (
                              <div
                                className={`mt-3 rounded-2xl bg-[#F7F8FA] border border-[rgba(0,0,0,0.08)] px-4 py-3 ${
                                  hasTallMath ? 'space-y-3' : 'space-y-2'
                                }`}
                              >
                                {parsed.statements.map((st) => (
                                  <div key={st.num} className="flex items-baseline gap-3">
                                    <span
                                      className="text-[13px] font-semibold min-w-[28px] flex-shrink-0"
                                      style={{ color: studySession.subject.hex }}
                                    >
                                      {st.num}
                                    </span>
                                    <span
                                      className="text-[15px] text-[#140404] leading-[1.58] min-w-0"
                                      dangerouslySetInnerHTML={{ __html: formatMathHtml(st.text) }}
                                    />
                                  </div>
                                ))}
                              </div>
                            );
                          })() : null}

                          {currentQ.pseudoTable ? (
                            <div className="mt-3.5 rounded-2xl border border-[rgba(0,0,0,0.12)] overflow-hidden bg-white">
                              <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[rgba(0,0,0,0.1)]">
                                {currentQ.pseudoTable.map((col) => (
                                  <div key={col.label} className="flex flex-col justify-between min-w-0">
                                    <pre className="px-3 py-3 font-mono text-[12.5px] leading-[1.55] tracking-[-0.01em] text-[#140404] whitespace-pre overflow-x-auto mora-pg-hscroll bg-[#FAFAFA]/70 flex-1 m-0">
                                      {col.code}
                                    </pre>
                                    <div className="py-2 text-center text-[13px] font-semibold text-[#140404] bg-[#F4F4F5] border-t border-[rgba(0,0,0,0.08)]">
                                      {col.label}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ) : null}
                        </div>

                        {/* OPTION CARDS (1-col centered stack for text-only/5-opt, balanced 2-col only for even-count compact/matrix) */}
                        <div
                          className={getPracticeOptionGridClass(
                            currentQ.opts,
                            isSplitLayout,
                            Boolean(
                              parsed.statements.length > 0 ||
                                parsed.expressionBox ||
                                (canonicalSharedContext && !activeDataTable)
                            )
                          )}
                        >
                          {currentQ.opts.map((optText, optIdx) => {
                            const letter = String.fromCharCode(65 + optIdx);
                            const isSelected = selectedChoice === optIdx;
                            const isCorrectOpt = optIdx === currentQ.ans;

                            let cardCls = 'bg-white border-[rgba(0,0,0,0.12)] hover:border-[#140404]';
                            let badgeCls = 'bg-[#F8F8F8] text-[#140404] border-[rgba(0,0,0,0.1)]';

                            if (answerChecked && isCorrectOpt) {
                              cardCls = 'bg-[#EAFAEE] border-[#2ac852]';
                              badgeCls = 'bg-[#15B441] text-white border-[#15B441]';
                            } else if (answerChecked && isSelected && !isCorrectOpt) {
                              cardCls = 'bg-[#FFFCF4] border-[#F5B800]';
                              badgeCls = 'bg-[#F5B800] text-[#140404] border-[#F5B800]';
                            } else if (isSelected) {
                              cardCls = 'bg-[#F0F7FF] border-[#3B82F6] shadow-[0_0_0_1px_#3B82F6]';
                              badgeCls = 'bg-[#3B82F6] text-white border-[#3B82F6]';
                            }

                            return (
                              <button
                                key={optIdx}
                                type="button"
                                onClick={() => handleSelectChoiceForKey(qKey, optIdx, true)}
                                className={`w-full text-left px-4 ${
                                  !isSplitLayout && currentQ.opts.length <= 4 ? 'py-3' : 'py-2.5'
                                } rounded-2xl border-[1.5px] flex items-center justify-between gap-3 transition-all cursor-pointer ${cardCls}`}
                              >
                                <div className="flex items-center gap-3.5 min-w-0">
                                  <span
                                    className={`${
                                      !isSplitLayout ? 'w-8 h-8 rounded-xl text-[13px]' : 'w-7 h-7 rounded-lg text-xs'
                                    } border font-semibold flex items-center justify-center flex-shrink-0 ${badgeCls}`}
                                  >
                                    {letter}
                                  </span>
                                  <span
                                    className="text-[15px] text-[#140404] leading-[1.45] min-w-0"
                                    dangerouslySetInnerHTML={{ __html: formatMathHtml(optText) }}
                                  />
                                </div>
                                {answerChecked && isCorrectOpt ? (
                                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#008A5E] flex-shrink-0">
                                    <Check className="w-3.5 h-3.5 stroke-[2.8]" />
                                    <span>Correct</span>
                                  </span>
                                ) : null}
                                {answerChecked && isSelected && !isCorrectOpt ? (
                                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B45309] flex-shrink-0">
                                    <X className="w-3.5 h-3.5 stroke-[2.6]" />
                                    <span>Incorrect</span>
                                  </span>
                                ) : null}
                              </button>
                            );
                          })}
                        </div>

                        {answerChecked ? (
                          <div className="pt-2.5 text-xs font-semibold">
                            {isCorrect ? (
                              <span className="text-[#008A5E]">Correct! Great job.</span>
                            ) : (
                              <span className="text-[#B45309]">Not quite. Open Januda Ayya for the step-by-step explanation.</span>
                            )}
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </div>

                  {/* BOTTOM PRACTICE ACTION BAR */}
                  <div className="mt-3 pt-3 border-t border-[rgba(0,0,0,0.05)] flex flex-wrap items-center justify-center gap-3 flex-shrink-0">
                    {!answerChecked ? (
                      <>
                        <button
                          type="button"
                          onClick={() => handleRequestHint(hintStep === 0 ? 1 : hintStep)}
                          className={`px-6 py-3 rounded-[54px] border text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer ${
                            hintStep > 0
                              ? 'bg-[#FFFCF4] border-[#F5B800] text-[#92400E]'
                              : 'bg-white border-[rgba(0,0,0,0.12)] hover:border-[#F5B800] hover:bg-[#FFFCF4]/60 text-[#140404]'
                          }`}
                        >
                          <Lightbulb className="w-4 h-4 text-[#D97706]" />
                          <span>{hintStep > 0 ? `Hint (${hintStep}/3)` : 'Hint'}</span>
                        </button>

                        <button
                          type="button"
                          disabled={selectedChoice === null || selectedChoice === undefined}
                          onClick={() => {
                            if (selectedChoice === null) return;
                            const right = selectedChoice === currentQ.ans;
                            playQuizSound(right ? 'correct' : 'wrong', soundMuted, audioCtxRef);
                            setAnswersMap((prev) => ({
                              ...prev,
                              [qKey]: { choice: selectedChoice, checked: true }
                            }));
                          }}
                          className={`min-w-[180px] px-9 py-3 rounded-[54px] font-semibold text-[15px] transition-all ${
                            selectedChoice !== null && selectedChoice !== undefined
                              ? 'bg-[#0B0B0D] hover:bg-[#16161B] text-[#39FF14] border border-[#39FF14]/45 shadow-[0_6px_22px_rgba(57,255,20,0.22)] cursor-pointer'
                              : 'bg-[rgba(0,0,0,0.06)] text-[rgba(0,0,0,0.35)] cursor-not-allowed'
                          }`}
                        >
                          Check
                        </button>
                      </>
                    ) : (
                      <div className="flex flex-wrap items-center justify-center gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            setActiveExplainItem({
                              num: safeProblemIdx + 1,
                              prompt: parsed.prompt,
                              exp: currentQ.exp,
                              correctLetter,
                              isCorrect
                            });
                            setHelpWithMode('Current question');
                            setTutorOpen(true);
                          }}
                          className="px-6 py-3 rounded-[54px] bg-white border border-[rgba(0,0,0,0.12)] hover:border-[#140404] text-[#140404] font-medium text-sm inline-flex items-center gap-2 cursor-pointer"
                        >
                          <Lightbulb className="w-4 h-4 text-[#140404]" />
                          <span>Explanation</span>
                        </button>

                        {!isCorrect ? (
                          <button
                            type="button"
                            onClick={() => {
                              setAnswersMap((prev) => ({
                                ...prev,
                                [qKey]: { choice: null, checked: false }
                              }));
                              setActiveExplainItem(null);
                            }}
                            className="px-6 py-3 rounded-[54px] bg-[#FEF3C7] hover:bg-[#FDE68A] border border-[#F59E0B]/40 text-[#92400E] font-medium text-sm inline-flex items-center gap-2 cursor-pointer"
                          >
                            <RotateCcw className="w-4 h-4" />
                            <span>Try again</span>
                          </button>
                        ) : null}

                        <button
                          type="button"
                          onClick={() => {
                            if (safeProblemIdx < activeBank.length - 1) {
                              navigatePractice(safeProblemIdx + 1);
                            } else {
                              requestFinishPractice();
                            }
                          }}
                          className={`px-8 py-3 rounded-[54px] font-semibold text-sm inline-flex items-center gap-2 transition-all cursor-pointer ${
                            isCorrect
                              ? 'bg-[#0B0B0D] hover:bg-[#16161B] text-[#39FF14] border border-[#39FF14]/45 shadow-[0_6px_22px_rgba(57,255,20,0.22)]'
                              : 'bg-[#140404] hover:opacity-90 text-white'
                          }`}
                        >
                          <span>{safeProblemIdx < activeBank.length - 1 ? 'Next' : 'Finish'}</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </main>
              </div>
            )}
          </div>

          {/* RIGHT DOCKED JANUDA AYYA PANEL (Hints + Explanations live here) */}
          <aside
            aria-hidden={!tutorOpen}
            className={`flex-shrink-0 bg-white border-l border-[rgba(0,0,0,0.08)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] overflow-hidden ${
              tutorOpen
                ? 'w-full lg:w-[350px] xl:w-[380px] opacity-100 translate-x-0 pointer-events-auto'
                : 'w-0 opacity-0 translate-x-6 pointer-events-none border-l-0'
            }`}
          >
            <div className="w-full lg:w-[350px] xl:w-[380px] h-full flex flex-col">
              <div className="px-4 py-3 border-b border-[rgba(0,0,0,0.06)] flex items-center justify-between gap-2 flex-shrink-0">
                <div className="flex items-center gap-2.5 min-w-0">
                  <img src={janudaMascotUrl} alt="Januda Ayya" className="w-9 h-9 object-contain flex-shrink-0" />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#140404] leading-tight truncate">Januda Ayya</div>
                    <div className="text-[11px] text-[#7C3AED] font-medium">Hints &amp; Explanations</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setTutorOpen(false)}
                  aria-label="Close Januda Ayya"
                  className="w-8 h-8 rounded-full border border-[rgba(0,0,0,0.08)] hover:border-[#140404] flex items-center justify-center cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 min-h-0 overflow-y-auto px-4 py-4 space-y-3.5 bg-[#FAFAFA]/60">
                {tutorMessages.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.role === 'student' ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className={`max-w-[90%] rounded-[18px] px-3.5 py-2.5 text-[13px] leading-[1.58] ${
                        msg.role === 'student'
                          ? 'bg-[#140404] text-white rounded-br-sm'
                          : 'bg-white border border-[rgba(0,0,0,0.08)] text-[#140404] rounded-bl-sm'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}

                {/* Progressive Hint Card */}
                {sessionMode === 'practice' && hintStep > 0 ? (
                  <div className="rounded-[20px] rounded-bl-md bg-[#FFFCF4] border border-[#F5D67B] p-4 space-y-2.5">
                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#F5E7B8]">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.05em] text-[#B45309]">
                        <Lightbulb className="w-3.5 h-3.5" />
                        <span>Hint {hintStep} of 3</span>
                      </span>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3].map((step) => (
                          <span
                            key={step}
                            className={`h-1.5 rounded-full transition-all ${
                              step <= hintStep ? 'w-3.5 bg-[#D97706]' : 'w-1.5 bg-[#F3E2A9]'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    {hintLoading ? (
                      <div className="space-y-1 py-1">
                        <div className="inline-flex items-center gap-2 text-xs font-medium text-[#B45309]">
                          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                          <span>Thinking of hint {hintStep} of 3...</span>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-2.5">
                        {currentHints.slice(0, hintStep).map((clue, cIdx) => (
                          <div
                            key={cIdx}
                            className={`text-[13px] leading-[1.6] ${
                              cIdx === hintStep - 1
                                ? 'text-[#140404] font-normal'
                                : 'text-[rgba(0,0,0,0.52)] pb-2 border-b border-[#F5E7B8]'
                            }`}
                          >
                            {clue}
                          </div>
                        ))}

                        <div className="pt-2 border-t border-[#F5E7B8] flex items-center justify-between gap-2">
                          <span className="text-[11px] text-[rgba(0,0,0,0.48)]">
                            {hintStep < 3 ? 'Need another nudge?' : 'All 3 clues revealed'}
                          </span>
                          {hintStep < 3 ? (
                            <button
                              type="button"
                              onClick={() => handleRequestHint(hintStep + 1)}
                              className="px-3 py-1 rounded-[54px] bg-[#FEF3C7] hover:bg-[#FDE68A] border border-[#F59E0B]/40 text-[11px] font-semibold text-[#92400E] cursor-pointer"
                            >
                              Next hint →
                            </button>
                          ) : null}
                        </div>
                      </div>
                    )}
                  </div>
                ) : null}

                {/* Explanation Card (Always inside Januda Ayya, zero simulations) */}
                {activeExplainItem ? (
                  <div className="rounded-[20px] rounded-bl-md bg-[#F2F8FF] border border-[#DCEBFF] p-4 space-y-2.5">
                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#DCEBFF]">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#1D4ED8]">
                        Q{activeExplainItem.num} Explanation
                      </span>
                      <span className="px-2.5 py-0.5 rounded-[54px] bg-[#EAFAEE] text-[#008A5E] text-[11px] font-semibold">
                        Correct: {activeExplainItem.correctLetter}
                      </span>
                    </div>
                    <div
                      className="text-[13.5px] text-[#140404] leading-[1.65] [&_strong]:font-semibold [&_code]:bg-white [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded-md [&_code]:border [&_code]:border-[rgba(0,0,0,0.08)] [&_code]:font-mono [&_code]:text-[0.9em]"
                      dangerouslySetInnerHTML={{ __html: formatMathHtml(activeExplainItem.exp) }}
                    />
                  </div>
                ) : null}
              </div>

              {/* Composer */}
              <div className="px-4 pt-3 pb-3.5 border-t border-[rgba(0,0,0,0.06)] bg-white flex-shrink-0 space-y-2.5">
                <form
                  onSubmit={handleTutorSubmit}
                  className="flex items-center gap-2 bg-[#F8F8F8] border border-[rgba(0,0,0,0.1)] focus-within:border-[#9D62FF] focus-within:bg-white rounded-[54px] pl-4 pr-1.5 py-1.5 transition-all"
                >
                  <input
                    type="text"
                    value={tutorInput}
                    onChange={(e) => setTutorInput(e.target.value)}
                    placeholder={helpWithMode === 'Get a hint' ? 'Ask for another clue...' : 'Ask Januda Ayya anything...'}
                    className="flex-1 bg-transparent focus:outline-none text-[13px] text-[#140404] placeholder:text-[rgba(0,0,0,0.4)]"
                  />
                  <button
                    type="submit"
                    aria-label="Send"
                    className="w-8 h-8 rounded-full bg-[#140404] hover:opacity-90 text-white flex items-center justify-center cursor-pointer flex-shrink-0"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                </form>

                <div className="flex items-center justify-between px-1 relative">
                  <span className="text-[11.5px] font-medium text-[rgba(0,0,0,0.48)]">Help with</span>
                  <button
                    type="button"
                    onClick={() => setShowHelpMenu((o) => !o)}
                    className="px-3 py-1 rounded-[54px] bg-[#F8F8F8] hover:bg-[#EFEFEF] border border-[rgba(0,0,0,0.08)] text-[11.5px] font-medium text-[#140404] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>{helpWithMode}</span>
                    <ChevronDown className="w-3 h-3 text-[rgba(0,0,0,0.5)]" />
                  </button>
                  {showHelpMenu ? (
                    <div className="absolute bottom-full right-0 mb-1.5 w-44 rounded-2xl bg-white border border-[rgba(0,0,0,0.1)] shadow-lg p-1 z-40">
                      {['Ask anything', 'Get a hint', 'Current question'].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => {
                            setHelpWithMode(opt);
                            setShowHelpMenu(false);
                            if (opt === 'Get a hint' && sessionMode === 'practice' && hintStep === 0) {
                              handleRequestHint(1);
                            }
                          }}
                          className={`w-full text-left px-3 py-1.5 rounded-xl text-xs font-medium cursor-pointer ${
                            helpWithMode === opt ? 'bg-[#F5F0FF] text-[#7C3AED]' : 'text-[#140404] hover:bg-[#F8F8F8]'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* FLOATING JANUDA AYYA MASCOT (Hidden during active Exam Mode) */}
        <button
          type="button"
          onClick={() => {
            if (sessionMode === 'practice' && answerChecked) {
              setActiveExplainItem({
                num: safeProblemIdx + 1,
                prompt: parsed.prompt,
                exp: currentQ.exp,
                correctLetter,
                isCorrect
              });
            }
            setTutorOpen(true);
          }}
          title="Ask Januda Ayya"
          aria-label="Ask Januda Ayya"
          className={`fixed bottom-20 right-3 sm:bottom-5 sm:right-5 z-40 transition-all duration-300 ease-out cursor-pointer bg-transparent border-0 p-0 ${
            showFloatingMascot
              ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto hover:-translate-y-1'
              : 'opacity-0 scale-90 translate-y-2 pointer-events-none'
          }`}
        >
          <img src={janudaMascotUrl} alt="Januda Ayya" className="w-12 h-12 sm:w-16 sm:h-16 object-contain drop-shadow-md" />
        </button>

        {/* CLICK-ANYWHERE LIGHTBOX MODAL */}
        {lightboxFigure ? (
          <div
            onClick={() => setLightboxFigure(null)}
            className="fixed inset-0 z-50 bg-[#140404]/55 backdrop-blur-xs flex items-center justify-center p-4 cursor-zoom-out"
          >
            <div className="bg-white w-full max-w-3xl rounded-[28px] border border-[rgba(0,0,0,0.1)] p-6 shadow-2xl mora-modal-pop cursor-zoom-out">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-base font-semibold text-[#140404] m-0">{lightboxFigure.label}</h3>
                  <p className="text-xs text-[rgba(0,0,0,0.48)] m-0 mt-0.5">Click anywhere to close</p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxFigure(null)}
                  aria-label="Close figure"
                  className="w-9 h-9 rounded-full border border-[rgba(0,0,0,0.1)] hover:border-[#140404] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="bg-[#F8F8F8] rounded-2xl p-6 flex items-center justify-center">
                <SyntheticDiagram id={lightboxFigure.diagram} size="large" />
              </div>
            </div>
          </div>
        ) : null}

        {/* PAUSED OVERLAY */}
        {isPaused ? (
          <div className="fixed inset-0 z-50 bg-white/85 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white max-w-sm w-full rounded-[28px] border border-[rgba(0,0,0,0.1)] p-8 text-center shadow-xl mora-modal-pop">
              <h3 className="text-xl font-medium text-[#140404] mb-1.5 mt-0">Session paused</h3>
              <p className="text-xs text-[rgba(0,0,0,0.55)] mb-6">Timer stopped at {formatTimer(elapsedSeconds)}.</p>
              <button
                type="button"
                onClick={() => setIsPaused(false)}
                className="w-full py-3 rounded-[54px] bg-[#140404] text-white font-medium text-sm cursor-pointer"
              >
                Resume
              </button>
            </div>
          </div>
        ) : null}

        {/* SKIPPED QUESTIONS WARNING MODAL */}
        {skippedWarningModal ? (
          <div className="fixed inset-0 z-50 bg-[#140404]/35 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-sm rounded-[28px] border border-[rgba(0,0,0,0.1)] p-7 text-center shadow-2xl mora-modal-pop">
              <h3 className="text-xl font-medium text-[#140404] mb-1.5 mt-0">
                {skippedWarningModal.count} unanswered {skippedWarningModal.count === 1 ? 'question' : 'questions'}
              </h3>
              <p className="text-xs text-[rgba(0,0,0,0.58)] mb-6 leading-relaxed">
                You skipped {skippedWarningModal.count} {skippedWarningModal.count === 1 ? 'question' : 'questions'} in this session. Submit anyway or go back to answer them?
              </p>
              <button
                type="button"
                onClick={() => setSkippedWarningModal(null)}
                className="w-full py-3 rounded-[54px] bg-[#140404] text-white font-medium text-sm mb-2.5 cursor-pointer"
              >
                Keep answering
              </button>
              <button
                type="button"
                onClick={() => {
                  const target = skippedWarningModal.target;
                  setSkippedWarningModal(null);
                  if (target === 'exam') {
                    setExamSubmitted(true);
                    playQuizSound('correct', soundMuted, audioCtxRef);
                    if (examScrollRef.current) examScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
                  } else {
                    setPracticeFinishedSummary(true);
                  }
                }}
                className="w-full py-2.5 rounded-[54px] text-[#C43939] hover:bg-[#FFF1EE] font-medium text-sm cursor-pointer"
              >
                Submit anyway
              </button>
            </div>
          </div>
        ) : null}

        {/* EXIT / SWITCH MODULE MODAL */}
        {confirmExitModal ? (
          <div className="fixed inset-0 z-50 bg-[#140404]/35 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-sm rounded-[28px] border border-[rgba(0,0,0,0.1)] p-7 text-center shadow-2xl mora-modal-pop">
              <h3 className="text-xl font-medium text-[#140404] mb-1.5 mt-0">Switch preview module?</h3>
              <p className="text-xs text-[rgba(0,0,0,0.55)] mb-6">
                Return to the Quiz Preview Playground dashboard to test any of the 6 Semester 1 module layouts.
              </p>
              <button
                type="button"
                onClick={() => setConfirmExitModal(false)}
                className="w-full py-3 rounded-[54px] bg-[#140404] text-white font-medium text-sm mb-2.5 cursor-pointer"
              >
                Keep previewing
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmExitModal(false);
                  setStudySession(null);
                }}
                className="w-full py-2.5 rounded-[54px] text-[#C43939] hover:bg-[#FFF1EE] font-medium text-sm cursor-pointer"
              >
                All Preview Modules
              </button>
            </div>
          </div>
        ) : null}
      </div>
    );
  }

  // ============================================================================
  // QUIZ PREVIEW PLAYGROUND DASHBOARD (ALL 6 MODULES, NO SIMULATIONS)
  // ============================================================================
  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#140404] antialiased pb-20">
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[rgba(0,0,0,0.06)]">
        <div className="max-w-[1160px] mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <img src={moraCrestUrl} alt="Mora" className="w-8 h-8 object-contain" />
            <span className="text-xl font-bold tracking-tight text-[#140404]">Mora · Quiz Preview Playground</span>
          </div>
          <span className="px-3.5 py-1 rounded-[54px] bg-[#EAFAEE] text-[#008A5E] text-xs font-semibold">
            Synthetic Layouts · No Simulations
          </span>
        </div>
      </header>

      <main className="max-w-[1160px] mx-auto px-6 pt-10 space-y-8">
        <div>
          <h1 className="text-[30px] font-semibold tracking-[-0.6px] text-[#140404] m-0">
            Quiz Studio Preview Playground
          </h1>
          <p className="text-sm text-[rgba(0,0,0,0.58)] mt-1.5 max-w-2xl">
            Tweak Practice Mode and Flowing Exam Mode across every question archetype — text-only 5-option MCQs, 4-option &amp; 6-option KaTeX grids, shared figures, 3-column pseudocode, Python code cards, and data tables — before attaching changes to the live quiz.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PLAYGROUND_SUBJECTS.map((subj) => {
            const paper = subj.papers[0];
            const count = (PLAYGROUND_BANK[paper.id] || []).length;
            return (
              <div
                key={subj.id}
                className="rounded-[24px] bg-white border border-[rgba(0,0,0,0.08)] hover:border-[#140404] p-6 flex flex-col justify-between gap-4 transition-all"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-3.5">
                    <div
                      className="w-11 h-11 rounded-2xl flex items-center justify-center border flex-shrink-0"
                      style={{ backgroundColor: subj.softHex, borderColor: `${subj.hex}35` }}
                    >
                      <SubjectIcon id={subj.id} className="w-5 h-5" style={{ color: subj.hex }} />
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-base font-semibold text-[#140404] truncate m-0">{subj.name}</h2>
                      <div className="text-xs font-mono text-[rgba(0,0,0,0.45)]">{subj.code} · {count} layouts</div>
                    </div>
                  </div>
                  <p className="text-xs text-[rgba(0,0,0,0.58)] leading-relaxed m-0">{subj.subtitle}</p>
                </div>

                <div className="flex items-center gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => launchStudySession(subj, paper.title, 'practice', paper.id)}
                    style={{ backgroundColor: subj.hex }}
                    className="flex-1 py-2.5 px-4 rounded-[54px] text-white text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    Practice Mode
                  </button>
                  <button
                    type="button"
                    onClick={() => launchStudySession(subj, paper.title, 'exam', paper.id)}
                    className="flex-1 py-2.5 px-4 rounded-[54px] bg-[#0B0B0D] hover:bg-[#16161B] text-[#39FF14] border border-[#39FF14]/40 text-xs font-semibold shadow-[0_4px_16px_rgba(57,255,20,0.18)] transition-all cursor-pointer"
                  >
                    Exam Mode
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
