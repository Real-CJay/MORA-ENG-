import React, { useEffect, useMemo, useRef, useState } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import {
  ArrowRight,
  ArrowUp,
  BookOpen,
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
  Maximize2,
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
import type {
  DataTableSpec,
  DiagramId,
  ExtraDiagramSpec,
  PlaygroundPaper,
  PlaygroundQuestion,
  PlaygroundSubject,
  StructuredSubPart
} from './types';
import { PLAYGROUND_BANK, PLAYGROUND_SUBJECTS, PaperDiagram } from './papers/index';

// ============================================================================
// CALM ACCESSIBLE MODULE PALETTES (GLARE-FREE MODULAR BUTTON & BADGE STYLES)
// ============================================================================

type ModuleButtonStyle = 'soft-tint' | 'muted-deep' | 'neutral-dot' | 'hairline';

interface CalmModulePalette {
  tintBg: string;
  tintHover: string;
  tintBorder: string;
  tintText: string;
  deepSolid: string;
  deepHover: string;
  dot: string;
}

const CALM_MODULE_PALETTES: Record<PlaygroundSubject['id'], CalmModulePalette> = {
  cs: {
    tintBg: '#F4F0FF',
    tintHover: '#EAE2FF',
    tintBorder: '#DDD1FE',
    tintText: '#5B21B6',
    deepSolid: '#4E3580',
    deepHover: '#412B6B',
    dot: '#7C3AED'
  },
  'mat-sci': {
    tintBg: '#ECFDF3',
    tintHover: '#DCFCE7',
    tintBorder: '#BDECCF',
    tintText: '#166534',
    deepSolid: '#1F633B',
    deepHover: '#18502F',
    dot: '#16A34A'
  },
  mechanics: {
    tintBg: '#FEF9EC',
    tintHover: '#FDF0CE',
    tintBorder: '#EED89A',
    tintText: '#854D0E',
    deepSolid: '#7B5A16',
    deepHover: '#654911',
    dot: '#CA8A04'
  },
  fluid: {
    tintBg: '#EFF6FF',
    tintHover: '#DBEAFE',
    tintBorder: '#C7DDFD',
    tintText: '#1E40AF',
    deepSolid: '#234C8A',
    deepHover: '#1B3D70',
    dot: '#2563EB'
  },
  math: {
    tintBg: '#FEF2F0',
    tintHover: '#FDE4DF',
    tintBorder: '#F5CBC3',
    tintText: '#9A3412',
    deepSolid: '#8E3A2B',
    deepHover: '#762F22',
    dot: '#DC4C38'
  },
  electrical: {
    tintBg: '#F0F9FF',
    tintHover: '#E0F2FE',
    tintBorder: '#BFE2FA',
    tintText: '#075985',
    deepSolid: '#17577A',
    deepHover: '#114663',
    dot: '#0284C7'
  }
};

function getModulePalette(id: PlaygroundSubject['id']): CalmModulePalette {
  return CALM_MODULE_PALETTES[id] || CALM_MODULE_PALETTES.cs;
}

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
        `<span class="block mt-3 mb-1 overflow-x-auto mora-pg-hscroll">${katex.renderToString(expr.trim(), {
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
  hasExtraContent = false,
  hasOptDiagrams = false
): string {
  if (hasOptDiagrams) {
    return 'grid gap-2.5 grid-cols-1 sm:grid-cols-2';
  }
  if (isSplitLayout) {
    const maxLen = Math.max(0, ...opts.map((o) => stripLatexForLength(o).length));
    const isEvenCount = opts.length % 2 === 0;
    if (isEvenCount && maxLen <= 18) {
      return 'grid gap-2 grid-cols-1 sm:grid-cols-2';
    }
    return 'grid gap-2 grid-cols-1';
  }

  const hasMatrix = opts.some((o) => /\\begin\{[pv]matrix\}/.test(o));
  const maxLen = Math.max(0, ...opts.map((o) => stripLatexForLength(o).length));
  const isEvenCount = opts.length % 2 === 0;

  if (isEvenCount && hasMatrix && opts.length >= 6) {
    return 'grid gap-2.5 grid-cols-1 sm:grid-cols-2';
  }
  if (isEvenCount && (hasExtraContent || opts.length >= 6) && maxLen <= 46) {
    return 'grid gap-2.5 grid-cols-1 sm:grid-cols-2';
  }
  return 'grid gap-2.5 grid-cols-1';
}

function getExamOptionGridClass(opts: string[], isNarrowCard: boolean, hasOptDiagrams = false): string {
  if (hasOptDiagrams) {
    return isNarrowCard
      ? 'grid grid-cols-1 sm:grid-cols-2 gap-2.5'
      : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5';
  }
  if (isNarrowCard) {
    const maxLen = Math.max(0, ...opts.map((o) => stripLatexForLength(o).length));
    const isEvenCount = opts.length % 2 === 0;
    if (isEvenCount && maxLen <= 18) return 'grid grid-cols-1 sm:grid-cols-2 gap-2';
    return 'grid grid-cols-1 gap-2';
  }
  const maxLen = Math.max(0, ...opts.map((o) => stripLatexForLength(o).length));
  const isEvenCount = opts.length % 2 === 0;
  if (isEvenCount && maxLen <= 46) return 'grid grid-cols-1 sm:grid-cols-2 gap-2.5';
  return 'grid grid-cols-1 gap-2.5';
}

interface ParsedQuestionText {
  lead: string;
  prompt: string;
  code: string | null;
  expressionBox: string | null;
  statements: Array<{ num: string; text: string }>;
}

function parseQuestionText(
  rawText: string,
  subjectId: string,
  hasExplicitCode = false
): ParsedQuestionText {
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
    const m = t.match(/^((?:I{1,3}V?|IV|V|VI|[A-E])[.)]|\((?:i{1,3}|iv|v|vi)\)|Statement\s+\d+:)\s+(.+)$/);
    if (m) {
      statements.push({ num: m[1], text: m[2] });
    } else {
      nonStmtLines.push(ln);
    }
  });

  const cleanedLines = nonStmtLines.filter((l, idx) => !(l.trim() === '' && idx === 0));
  if (subjectId === 'cs' && !hasExplicitCode) {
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

  if (nonEmptyLines.length >= 2) {
    lead = nonEmptyLines.slice(0, -1).join(' ');
    prompt = nonEmptyLines[nonEmptyLines.length - 1];
    return { lead, prompt, code, expressionBox, statements };
  }

  prompt = nonEmptyLines.join(' ');

  if (!prompt.includes('$$') && prompt.length > 175 && statements.length === 0) {
    const sentences = prompt.split(/(?<!\b(?:Fig|Eq|No|vs|St|Dr))\.\s+(?=[A-Z])/);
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

function collectQuestionDiagrams(
  diagram?: DiagramId | null,
  diagramLabel?: string | null,
  diagramAlt?: string | null,
  extraDiagrams?: ExtraDiagramSpec[] | null
): ExtraDiagramSpec[] {
  const list: ExtraDiagramSpec[] = [];
  if (diagram) {
    list.push({
      id: diagram,
      label: diagramLabel || 'Reference Figure',
      alt: diagramAlt || undefined
    });
  }
  (extraDiagrams || []).forEach((d) => {
    if (d?.id && !list.some((existing) => existing.id === d.id)) {
      list.push(d);
    }
  });
  return list;
}

function getQuestionNumberBadge(q: PlaygroundQuestion, idx: number): string {
  return q.numberLabel || `Q${idx + 1}`;
}

type ExamPageToken = { type: 'page'; index: number } | { type: 'ellipsis'; key: string };

/**
 * Shopping-site rotating / sliding window pagination:
 * Always keeps first page, last page, and the active page centered cleanly in view
 * with ellipsis gaps so pills never clip off the right edge.
 */
function buildExamPageTokens(totalPages: number, currentIdx: number): ExamPageToken[] {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, i) => ({ type: 'page', index: i }));
  }
  const last = totalPages - 1;
  if (currentIdx <= 2) {
    return [
      { type: 'page', index: 0 },
      { type: 'page', index: 1 },
      { type: 'page', index: 2 },
      { type: 'page', index: 3 },
      { type: 'ellipsis', key: 'el-r' },
      { type: 'page', index: last }
    ];
  }
  if (currentIdx >= last - 2) {
    return [
      { type: 'page', index: 0 },
      { type: 'ellipsis', key: 'el-l' },
      { type: 'page', index: last - 3 },
      { type: 'page', index: last - 2 },
      { type: 'page', index: last - 1 },
      { type: 'page', index: last }
    ];
  }
  return [
    { type: 'page', index: 0 },
    { type: 'ellipsis', key: 'el-l' },
    { type: 'page', index: currentIdx - 1 },
    { type: 'page', index: currentIdx },
    { type: 'page', index: currentIdx + 1 },
    { type: 'ellipsis', key: 'el-r' },
    { type: 'page', index: last }
  ];
}

interface ExamBlock {
  groupKey: string | null;
  section: string | null;
  diagrams: ExtraDiagramSpec[];
  sharedTitle: string | null;
  sharedContext: string | null;
  sharedCode: string | null;
  dataTable: DataTableSpec | null;
  givenData: string[] | null;
  items: Array<{ q: PlaygroundQuestion; globalIdx: number }>;
}

interface ExamPage {
  blocks: ExamBlock[];
  section: string | null;
  count: number;
  pageNum: number;
  rangeLabel: string;
}

function buildExamPages(bank: PlaygroundQuestion[], targetSize = 10): ExamPage[] {
  const blocks: ExamBlock[] = [];
  bank.forEach((q, idx) => {
    const groupKey = q.sharedGroupId || null;
    const section = q.section || null;
    const lastBlock = blocks[blocks.length - 1];
    if (groupKey && lastBlock && lastBlock.groupKey === groupKey && lastBlock.section === section) {
      lastBlock.items.push({ q, globalIdx: idx });
    } else {
      blocks.push({
        groupKey,
        section,
        diagrams: collectQuestionDiagrams(q.diagram, q.diagramLabel, q.diagramAlt, q.extraDiagrams),
        sharedTitle: q.sharedTitle || null,
        sharedContext: q.sharedContext || null,
        sharedCode: q.sharedCode || null,
        dataTable: q.dataTable || null,
        givenData: q.givenData || null,
        items: [{ q, globalIdx: idx }]
      });
    }
  });

  const pages: Array<{ blocks: ExamBlock[]; section: string | null; count: number }> = [];
  let currentBlocks: ExamBlock[] = [];
  let currentSection: string | null = null;
  let currentCount = 0;

  blocks.forEach((block) => {
    const blockLen = block.items.length;
    const sectionChanged = currentCount > 0 && block.section !== currentSection;
    const exceedsTarget = currentCount > 0 && currentCount + blockLen > targetSize;
    if (sectionChanged || exceedsTarget) {
      pages.push({ blocks: currentBlocks, section: currentSection, count: currentCount });
      currentBlocks = [block];
      currentSection = block.section;
      currentCount = blockLen;
    } else {
      if (currentCount === 0) currentSection = block.section;
      currentBlocks.push(block);
      currentCount += blockLen;
    }
  });

  if (currentBlocks.length > 0) {
    pages.push({ blocks: currentBlocks, section: currentSection, count: currentCount });
  }

  return pages.map((page, pIdx) => {
    const firstItem = page.blocks[0].items[0];
    const lastBlock = page.blocks[page.blocks.length - 1];
    const lastItem = lastBlock.items[lastBlock.items.length - 1];
    const firstLabel = getQuestionNumberBadge(firstItem.q, firstItem.globalIdx);
    const lastLabel = getQuestionNumberBadge(lastItem.q, lastItem.globalIdx);
    return {
      ...page,
      pageNum: pIdx + 1,
      rangeLabel: firstItem.globalIdx === lastItem.globalIdx ? firstLabel : `${firstLabel}–${lastLabel}`
    };
  });
}

// ============================================================================
// UI SUB-COMPONENTS
// ============================================================================

function SubjectIcon({
  id,
  className = 'w-5 h-5',
  style
}: {
  id: PlaygroundSubject['id'];
  className?: string;
  style?: React.CSSProperties;
}) {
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
      className={`rounded-2xl overflow-hidden border border-[#E4E4E7] bg-[#FBFBFB] flex flex-col justify-start items-stretch ${
        fullHeight ? 'h-full' : ''
      }`}
    >
      <div className="px-4 py-2 bg-white border-b border-[#EFEFF1] flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-2">
          <Terminal className="w-3.5 h-3.5 text-[#52525B]" />
          <span className="text-xs font-normal tracking-wide text-[#71717A]">code</span>
        </div>
        {onCopy ? (
          <button
            type="button"
            onClick={() => onCopy(code)}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[54px] bg-[#FAFAFB] hover:bg-[#F4F4F5] border border-[#E4E4E7] text-[11px] font-medium text-[#3F3F46] transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-[#16A34A]" />
                <span className="text-[#166534]">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3 text-[#71717A]" />
                <span>Copy</span>
              </>
            )}
          </button>
        ) : null}
      </div>

      <div className="px-4 py-3 font-mono font-normal text-[13px] leading-[1.6] overflow-x-auto mora-pg-hscroll bg-[#FBFBFB] text-left flex-1 flex flex-col justify-start items-start">
        {lines.map((line, i) => {
          const commentIdx = line.indexOf('#');
          const codeSeg = commentIdx !== -1 ? line.slice(0, commentIdx) : line;
          const commentSeg = commentIdx !== -1 ? line.slice(commentIdx) : '';
          const parts = codeSeg.split(
            /("[^"]*"|'[^']*'|\b(?:def|class|return|if|elif|else|for|in|while|and|or|not|True|False|None|try|except|with|as|pass|break|continue|self|match|case|global|BEGIN|END|IF|ENDIF|RETURN|WHILE|ENDWHILE|REPEAT|UNTIL|FOR|TO|ENDFOR|INPUT|OUTPUT)\b|\b(?:len|range|print|type|int|str|list|open|input)\b|\b\d+(?:\.\d+)?\b|[<>!=]=|[+\-*/%]=?)/g
          );

          return (
            <div key={i} className="flex items-start gap-3.5 py-0.5 w-full">
              <span className="w-5 text-right text-[#A1A1AA] select-none text-xs pt-0.5 flex-shrink-0 tabular-nums">
                {i + 1}
              </span>
              <span className="whitespace-pre text-[#3F3F46]">
                {parts.map((tok, tIdx) => {
                  if (!tok) return null;
                  if (/^["']/.test(tok)) return <span key={tIdx} className="text-[#0F766E]">{tok}</span>;
                  if (
                    /^(def|class|return|if|elif|else|for|in|while|and|or|not|True|False|None|try|except|with|as|pass|break|continue|self|match|case|global|BEGIN|END|IF|ENDIF|RETURN|WHILE|ENDWHILE|REPEAT|UNTIL|FOR|TO|ENDFOR|INPUT|OUTPUT)$/.test(
                      tok
                    )
                  ) {
                    return <span key={tIdx} className="text-[#6D28D9] font-medium">{tok}</span>;
                  }
                  if (/^(len|range|print|type|int|str|list|open|input)$/.test(tok)) {
                    return <span key={tIdx} className="text-[#1D4ED8]">{tok}</span>;
                  }
                  if (/^\d+(?:\.\d+)?$/.test(tok)) return <span key={tIdx} className="text-[#047857]">{tok}</span>;
                  if (/^([<>!=]=|[+\-*/%]=?)$/.test(tok)) return <span key={tIdx} className="text-[#B91C1C]">{tok}</span>;
                  return <React.Fragment key={tIdx}>{tok}</React.Fragment>;
                })}
                {commentSeg ? <span className="text-[#71717A] italic">{commentSeg}</span> : null}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function GivenDataStrip({ items, className = 'mt-2.5' }: { items: string[] | null | undefined; className?: string }) {
  if (!items || items.length === 0) return null;
  return (
    <div className={`${className} rounded-xl bg-white border border-[#E4E4E7] p-3`}>
      <div className="text-[10.5px] font-medium uppercase tracking-[0.06em] text-[#71717A] mb-1.5">
        Given Data
      </div>
      <div className="flex flex-wrap gap-1.5">
        {items.map((item, idx) => (
          <span
            key={idx}
            className="px-2.5 py-1 rounded-lg bg-[#FAFAFB] border border-[#E4E4E7] text-[12.5px] font-normal text-[#27272A] tabular-nums"
            dangerouslySetInnerHTML={{ __html: formatMathHtml(item) }}
          />
        ))}
      </div>
    </div>
  );
}

function DataTableBlock({ table, compact = false }: { table: DataTableSpec; compact?: boolean }) {
  return (
    <div className="rounded-xl border border-[#E4E4E7] overflow-hidden bg-white">
      {table.caption ? (
        <div className="px-3.5 py-2 bg-[#FAFAFB] border-b border-[#EFEFF1] text-xs font-medium text-[#3F3F46]">
          {table.caption}
        </div>
      ) : null}
      <div className="overflow-x-auto mora-pg-hscroll">
        <table className={`w-full text-left border-collapse ${compact ? 'text-xs' : 'text-[13px]'}`}>
          <thead>
            <tr className="bg-[#F4F4F5] border-b border-[#E4E4E7]">
              {table.headers.map((h, i) => (
                <th
                  key={i}
                  className={`${compact ? 'px-3 py-2' : 'px-3.5 py-2.5'} font-medium text-[#27272A]`}
                  dangerouslySetInnerHTML={{ __html: formatMathHtml(h) }}
                />
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F4F4F5]">
            {table.rows.map((row, rIdx) => (
              <tr key={rIdx} className="hover:bg-[#FAFAFB]">
                {row.map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    className={`${compact ? 'px-3 py-2' : 'px-3.5 py-2'} tabular-nums ${
                      cIdx === 0 ? 'font-medium text-[#27272A]' : 'text-[#52525B]'
                    }`}
                    dangerouslySetInnerHTML={{ __html: formatMathHtml(cell) }}
                  />
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/**
 * Structured, reader-friendly renderer for shared context & numbered theorem/definition sheets
 * (Fixes Tweak #8: turns dense maths theorem walls into clean, scannable cards with display math pills).
 */
function ReferenceContextContent({
  text,
  accentText = '#52525B',
  accentBg = '#F4F4F5'
}: {
  text: string;
  accentText?: string;
  accentBg?: string;
}) {
  if (!text) return null;
  const rawLines = text
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  const numberedItems: Array<{ num: string; title?: string; body: string }> = [];
  const headerLines: string[] = [];

  rawLines.forEach((line) => {
    const match = line.match(/^(\d+)\.\s+(?:([^:]{2,42}?)\s*::\s*)?(.+)$/);
    if (match) {
      numberedItems.push({
        num: match[1],
        title: match[2]?.trim(),
        body: match[3].trim()
      });
    } else if (numberedItems.length === 0) {
      headerLines.push(line);
    } else {
      numberedItems[numberedItems.length - 1].body += `\n${line}`;
    }
  });

  if (numberedItems.length >= 2) {
    return (
      <div className="space-y-2.5 mora-pg-calm">
        {headerLines.length > 0 ? (
          <div className="text-[12.5px] font-medium text-[#52525B] px-0.5">
            {headerLines.join(' ')}
          </div>
        ) : null}
        <div className="space-y-2.5">
          {numberedItems.map((item) => (
            <div
              key={item.num}
              className="mora-ref-def rounded-xl bg-white border border-[#E4E4E7] px-3.5 py-3 space-y-1.5"
            >
              <div className="flex items-center gap-2">
                <span
                  className="w-5 h-5 rounded-md text-[11px] font-semibold flex items-center justify-center flex-shrink-0 tabular-nums"
                  style={{ backgroundColor: accentBg, color: accentText }}
                >
                  {item.num}
                </span>
                {item.title ? (
                  <span className="text-[13px] font-medium text-[#1F2328]">{item.title}</span>
                ) : null}
              </div>
              <div
                className="text-[13.5px] leading-[1.68] text-[#3F3F46] pl-0.5"
                dangerouslySetInnerHTML={{ __html: formatMathHtml(item.body) }}
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      className="text-[13.5px] leading-[1.65] text-[#3F3F46] whitespace-pre-line mora-pg-calm"
      dangerouslySetInnerHTML={{ __html: formatMathHtml(text) }}
    />
  );
}

function ReferenceContextCard({
  text,
  title,
  accentText,
  accentBg
}: {
  text: string;
  title?: string;
  accentText?: string;
  accentBg?: string;
}) {
  if (!text) return null;
  return (
    <div className="mb-3 rounded-2xl bg-[#FAFAFB] border border-[#E4E4E7] px-4 py-3">
      {title ? (
        <div className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#71717A] mb-1.5">
          {title}
        </div>
      ) : null}
      <ReferenceContextContent text={text} accentText={accentText} accentBg={accentBg} />
    </div>
  );
}

function canUseCompactChildGrid(children: StructuredSubPart[]): boolean {
  if (children.length < 2) return false;
  return children.every((c) => {
    const raw = (c.text || '').trim();
    if (!raw || raw.length > 90) return false;
    if (c.marks || c.diagram || c.dataTable || c.givenData?.length || c.children?.length) return false;
    if (raw.includes('$$') || raw.includes('\n') || /<br\s*\/?>/i.test(raw)) return false;
    return true;
  });
}

function StructuredSubPartsList({
  subParts,
  palette,
  alreadyDisplayedDiagramIds,
  onOpenLightbox,
  compactTop = false
}: {
  subParts: StructuredSubPart[];
  palette: CalmModulePalette;
  alreadyDisplayedDiagramIds: Set<string>;
  onOpenLightbox: (fig: { diagram: DiagramId; label: string; alt?: string }) => void;
  compactTop?: boolean;
}) {
  if (!subParts || subParts.length === 0) return null;

  const renderChildParts = (children: StructuredSubPart[], depth: number): React.ReactNode => {
    if (!children || children.length === 0) return null;
    const useGrid = depth === 1 && canUseCompactChildGrid(children);
    return (
      <div
        className="mt-2.5 pl-3 border-l-2"
        style={{ borderColor: palette.tintBorder }}
      >
        <div className={useGrid ? 'grid grid-cols-1 sm:grid-cols-2 gap-2' : 'space-y-2'}>
          {children.map((child, cIdx) => {
            const childText = (child.text || '').trim();
            const isInlineDiag = Boolean(child.diagram && !alreadyDisplayedDiagramIds.has(child.diagram));
            const isPanelDiag = Boolean(child.diagram && alreadyDisplayedDiagramIds.has(child.diagram));
            const hasRichContent = Boolean(
              child.diagram ||
                child.dataTable ||
                child.givenData?.length ||
                child.children?.length ||
                childText.includes('$$')
            );

            if (useGrid) {
              return (
                <div
                  key={`${child.label}-${cIdx}`}
                  className="rounded-xl bg-white border border-[#ECECEF] px-3 py-2 flex items-baseline gap-2.5 min-w-0"
                >
                  <span
                    className="text-[12.5px] font-semibold shrink-0"
                    style={{ color: palette.tintText }}
                  >
                    {child.label}
                  </span>
                  <div
                    className="text-[14px] leading-[1.55] text-[#27272A] min-w-0 break-words overflow-x-auto mora-pg-hscroll"
                    dangerouslySetInnerHTML={{ __html: formatMathHtml(childText) }}
                  />
                </div>
              );
            }

            if (!hasRichContent) {
              return (
                <div
                  key={`${child.label}-${cIdx}`}
                  className="rounded-xl bg-white border border-[#ECECEF] px-3.5 py-2.5 flex items-baseline justify-between gap-3 min-w-0"
                >
                  <div className="flex items-baseline gap-2.5 min-w-0 flex-1">
                    <span
                      className="text-[12.5px] font-semibold shrink-0"
                      style={{ color: palette.tintText }}
                    >
                      {child.label}
                    </span>
                    {childText ? (
                      <div
                        className="text-[14px] leading-[1.6] text-[#27272A] whitespace-pre-line min-w-0 flex-1 overflow-x-auto mora-pg-hscroll"
                        dangerouslySetInnerHTML={{ __html: formatMathHtml(childText) }}
                      />
                    ) : null}
                  </div>
                  {child.marks ? (
                    <span className="px-2 py-0.5 rounded-[54px] bg-[#FAFAFB] border border-[#E4E4E7] text-[11px] font-medium text-[#71717A] tabular-nums shrink-0">
                      [{child.marks}]
                    </span>
                  ) : null}
                </div>
              );
            }

            return (
              <div
                key={`${child.label}-${cIdx}`}
                className="rounded-xl bg-white border border-[#ECECEF] px-3.5 py-2.5 space-y-2 min-w-0"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="text-[12.5px] font-semibold"
                      style={{ color: palette.tintText }}
                    >
                      {child.label}
                    </span>
                    {isPanelDiag && child.diagram ? (
                      <button
                        type="button"
                        onClick={() =>
                          onOpenLightbox({
                            diagram: child.diagram!,
                            label: child.diagramLabel || `Figure for ${child.label}`,
                            alt: child.diagramAlt
                          })
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FAFAFB] border border-[#E4E4E7] hover:border-[#A1A1AA] text-[11px] font-medium text-[#3F3F46] cursor-pointer"
                      >
                        <Maximize2 className="w-3 h-3" />
                        <span>{child.diagramLabel || 'Inspect figure'}</span>
                      </button>
                    ) : null}
                  </div>
                  {child.marks ? (
                    <span className="px-2 py-0.5 rounded-[54px] bg-[#FAFAFB] border border-[#E4E4E7] text-[11px] font-medium text-[#71717A] tabular-nums shrink-0">
                      [{child.marks}]
                    </span>
                  ) : null}
                </div>

                {childText ? (
                  <div
                    className="text-[14px] leading-[1.6] text-[#27272A] whitespace-pre-line overflow-x-auto overflow-y-hidden py-0.5 mora-pg-hscroll"
                    dangerouslySetInnerHTML={{ __html: formatMathHtml(childText) }}
                  />
                ) : null}

                {child.dataTable ? <DataTableBlock table={child.dataTable} compact={true} /> : null}

                {isInlineDiag && child.diagram ? (
                  <div
                    onClick={() =>
                      onOpenLightbox({
                        diagram: child.diagram!,
                        label: child.diagramLabel || `Figure for ${child.label}`,
                        alt: child.diagramAlt
                      })
                    }
                    className="rounded-xl bg-[#FAFAFB] border border-[#E4E4E7] p-3 cursor-zoom-in flex flex-col items-center gap-1.5"
                    title="Click figure to enlarge"
                  >
                    {child.diagramLabel ? (
                      <span className="text-[11px] font-medium text-[#71717A]">{child.diagramLabel}</span>
                    ) : null}
                    <PaperDiagram id={child.diagram} size="compact" />
                  </div>
                ) : null}

                <GivenDataStrip items={child.givenData} className="mt-1" />

                {child.children && child.children.length > 0 ? renderChildParts(child.children, depth + 1) : null}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className={`${compactTop ? 'mt-0.5' : 'mt-3.5'} space-y-2.5 mora-pg-calm`}>
      {subParts.map((part, idx) => {
        const partText = (part.text || '').trim();
        const isInlineDiagram = Boolean(part.diagram && !alreadyDisplayedDiagramIds.has(part.diagram));
        const isPanelDiagram = Boolean(part.diagram && alreadyDisplayedDiagramIds.has(part.diagram));
        return (
          <div
            key={`${part.label}-${idx}`}
            className="rounded-2xl bg-[#FAFAFB] border border-[#E4E4E7] p-4 space-y-2"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className="px-2.5 py-0.5 rounded-lg text-xs font-semibold border"
                  style={{
                    backgroundColor: palette.tintBg,
                    color: palette.tintText,
                    borderColor: palette.tintBorder
                  }}
                >
                  {part.label}
                </span>
                {isPanelDiagram && part.diagram ? (
                  <button
                    type="button"
                    onClick={() =>
                      onOpenLightbox({
                        diagram: part.diagram!,
                        label: part.diagramLabel || `Figure for ${part.label}`,
                        alt: part.diagramAlt
                      })
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white border border-[#E4E4E7] hover:border-[#A1A1AA] text-[11px] font-medium text-[#3F3F46] cursor-pointer"
                  >
                    <Maximize2 className="w-3 h-3" />
                    <span>{part.diagramLabel || 'Inspect figure'}</span>
                  </button>
                ) : null}
              </div>
              {part.marks ? (
                <span className="px-2.5 py-0.5 rounded-[54px] bg-white border border-[#E4E4E7] text-[11px] font-medium text-[#71717A] tabular-nums">
                  [{part.marks}]
                </span>
              ) : null}
            </div>

            {partText ? (
              <div
                className="text-[14.5px] leading-[1.65] text-[#27272A] whitespace-pre-line overflow-x-auto overflow-y-hidden py-0.5 mora-pg-hscroll"
                dangerouslySetInnerHTML={{ __html: formatMathHtml(partText) }}
              />
            ) : null}

            {part.dataTable ? <DataTableBlock table={part.dataTable} compact={true} /> : null}

            {isInlineDiagram && part.diagram ? (
              <div
                onClick={() =>
                  onOpenLightbox({
                    diagram: part.diagram!,
                    label: part.diagramLabel || `Figure for ${part.label}`,
                    alt: part.diagramAlt
                  })
                }
                className="rounded-xl bg-white border border-[#E4E4E7] p-3 cursor-zoom-in flex flex-col items-center gap-1.5"
                title="Click figure to enlarge"
              >
                {part.diagramLabel ? (
                  <span className="text-[11px] font-medium text-[#71717A]">{part.diagramLabel}</span>
                ) : null}
                <PaperDiagram id={part.diagram} size="compact" />
              </div>
            ) : null}

            <GivenDataStrip items={part.givenData} className="mt-1" />

            {part.children && part.children.length > 0 ? renderChildParts(part.children, 1) : null}
          </div>
        );
      })}
    </div>
  );
}

function playQuizSound(
  cue:
    | 'select'
    | 'correct'
    | 'wrong'
    | 'hint'
    | 'navNext'
    | 'navPrev'
    | 'pause'
    | 'resume'
    | 'promptOpen'
    | 'promptCancel'
    | 'promptConfirm',
  muted: boolean,
  ctxRef: React.MutableRefObject<AudioContext | null>
) {
  if (muted || typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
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
  const shortClue = plainExp.length > 130 ? `${plainExp.slice(0, 128).trim()}…` : plainExp;
  if (q.kind === 'structured' || q.opts.length === 0) {
    return [
      `Break this ${subjectName} structured problem down by sub-part and list all given parameters and boundary conditions first.`,
      `Write the governing equations clearly before substituting numbers or starting a proof.`,
      shortClue ? `Solution outline: ${shortClue}` : 'Compare your intermediate steps with the full marking scheme.'
    ];
  }
  const wrongIdx = q.opts.findIndex((_, idx) => idx !== q.ans);
  const eliminatedLetter = wrongIdx !== -1 ? String.fromCharCode(65 + wrongIdx) : 'A';
  return [
    `Identify the governing rule or boundary condition for this ${subjectName} question before substituting values.`,
    `You can rule out option ${eliminatedLetter} — check units, signs, or edge cases against the prompt.`,
    shortClue ? `Final nudge: ${shortClue}` : 'Match the key constraint directly to the remaining options.'
  ];
}

// ============================================================================
// MAIN QUIZ PREVIEW PLAYGROUND (ALL 8 PAST & MODEL PAPERS, CALM STUDIO UI)
// ============================================================================

interface StudySessionState {
  subject: PlaygroundSubject;
  paper: PlaygroundPaper;
}

interface AnswerState {
  choice: number | null;
  checked: boolean;
}

interface ActiveExplainItem {
  label: string;
  prompt: string;
  exp: string;
  correctLetter: string;
  isCorrect: boolean;
  isStructured?: boolean;
}

// Shared calm Mora app button classes (matches real live app desktop_ui.css — zero neon green)
const MORA_PRIMARY_BTN =
  'bg-[#191919] hover:bg-[#2E2E32] text-white border border-[#191919] transition-colors cursor-pointer';
const MORA_DISABLED_BTN =
  'bg-[#EFEFF1] text-[#A1A1AA] border border-transparent cursor-not-allowed';
const MORA_HINT_BTN_IDLE =
  'bg-white border-[1.5px] border-[#EBE5D3] text-[#27272A] hover:bg-[#FFFDF4] hover:border-[#E5C35F] hover:text-[#7C5200] hover:shadow-[0_3px_10px_rgba(201,138,9,0.10)] transition-all cursor-pointer';
const MORA_HINT_BTN_ACTIVE =
  'bg-[#FFFCF0] border-[1.5px] border-[#E8C45E] text-[#7C5200] shadow-[0_2px_8px_rgba(201,138,9,0.10)] transition-all cursor-pointer';
const MORA_EXPLAIN_BTN =
  'bg-white border-[1.5px] border-[#E3DCFA] text-[#27272A] hover:bg-[#FAF7FF] hover:border-[#C4B5FD] hover:text-[#5B21B6] hover:shadow-[0_3px_10px_rgba(124,58,237,0.10)] transition-all cursor-pointer';

export function QuizPlaygroundApp() {
  const [studySession, setStudySession] = useState<StudySessionState | null>(null);

  const [sessionMode, setSessionMode] = useState<'practice' | 'exam'>('practice');
  const [practiceBadgeStyle, setPracticeBadgeStyle] = useState<'classic' | 'module'>('module');
  const [moduleBtnStyle, setModuleBtnStyle] = useState<ModuleButtonStyle>('soft-tint');
  const [problemIdx, setProblemIdx] = useState(0);
  const [examPageIdx, setExamPageIdx] = useState(0);
  const [examSubmitted, setExamSubmitted] = useState(false);

  const [answersMap, setAnswersMap] = useState<Record<string, AnswerState>>({});
  const [structuredNotes, setStructuredNotes] = useState<Record<string, string>>({});
  const [structuredReviewed, setStructuredReviewed] = useState<Record<string, boolean>>({});
  const [flaggedIds, setFlaggedIds] = useState<Record<string, boolean>>({});
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [lightboxFigure, setLightboxFigure] = useState<{ diagram: DiagramId; label: string; alt?: string } | null>(
    null
  );
  const [confirmExitModal, setConfirmExitModal] = useState(false);
  const [skippedWarningModal, setSkippedWarningModal] = useState<{ count: number; target: 'practice' | 'exam' } | null>(
    null
  );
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
      text: "Hello Machan. I'm Januda Ayya, but you can call me Sudu. Stuck on a tricky past-paper question? Throw it at me — explaining difficult topics is like cutting through butter for me."
    }
  ]);

  const examScrollRef = useRef<HTMLDivElement | null>(null);
  const [examUseJsSettle, setExamUseJsSettle] = useState(false);
  const examSuppressSnapUntilRef = useRef(0);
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

  const launchStudySession = (subject: PlaygroundSubject, paper: PlaygroundPaper, mode: 'practice' | 'exam') => {
    setStudySession({ subject, paper });
    setSessionMode(mode);
    setProblemIdx(0);
    setExamPageIdx(0);
    setExamSubmitted(false);
    setPracticeFinishedSummary(false);
    setAnswersMap({});
    setStructuredNotes({});
    setStructuredReviewed({});
    setElapsedSeconds(0);
    setIsPaused(false);
    setLightboxFigure(null);
    setTutorOpen(false);
    setActiveExplainItem(null);
    resetQuestionHints();
  };

  const switchToPaperById = (paperId: string) => {
    for (const subj of PLAYGROUND_SUBJECTS) {
      const found = subj.papers.find((p) => p.id === paperId);
      if (found) {
        launchStudySession(subj, found, sessionMode);
        return;
      }
    }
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
    }, 380);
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
        text: `Good question on "${q}". Identify the governing equation or invariant first, then verify boundary conditions and units step by step.`
      }
    ]);
    setTutorInput('');
  };

  const activeBank = useMemo(() => {
    if (!studySession) return [];
    return PLAYGROUND_BANK[studySession.paper.id] || [];
  }, [studySession]);

  const examPages = useMemo(() => buildExamPages(activeBank, 10), [activeBank]);
  const safeExamPageIdx = Math.min(examPageIdx, Math.max(0, examPages.length - 1));
  const activeExamPage = examPages[safeExamPageIdx] || examPages[0];
  const pageHasMultiPartStructured = Boolean(
    activeExamPage &&
      activeExamPage.blocks.some((b) =>
        b.items.some(({ q }) => q.kind === 'structured' && (q.subParts?.length || 0) > 0)
      )
  );

  // Option 2 Hybrid Exam Mode: keep pure native CSS scroll-snap-type: y proximity on standard
  // MCQ pages where every card fits in the viewport, and switch to gentle top-only JS settle
  // when a page has multi-part structured essays or any card taller than the scrollport.
  useEffect(() => {
    if (sessionMode !== 'exam' || !studySession) {
      setExamUseJsSettle(false);
      return undefined;
    }
    const checkOversized = () => {
      const sc = examScrollRef.current;
      if (!sc) return;
      if (pageHasMultiPartStructured) {
        setExamUseJsSettle(true);
        return;
      }
      const limit = sc.clientHeight - 24;
      const hasTall =
        limit > 0 &&
        Array.from(sc.querySelectorAll<HTMLElement>('article[id^="exam-q-"]')).some((el) => el.offsetHeight > limit);
      setExamUseJsSettle(hasTall);
    };
    checkOversized();
    const rafId = window.requestAnimationFrame(checkOversized);
    const sc = examScrollRef.current;
    let ro: ResizeObserver | null = null;
    if (sc && typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(checkOversized);
      ro.observe(sc);
      sc.querySelectorAll<HTMLElement>('article[id^="exam-q-"]').forEach((el) => ro?.observe(el));
    }
    return () => {
      window.cancelAnimationFrame(rafId);
      ro?.disconnect();
    };
  }, [sessionMode, studySession?.paper.id, safeExamPageIdx, pageHasMultiPartStructured]);

  // Gentle top-only, direction-aware scrollend JS settle (active ONLY when examUseJsSettle is true).
  useEffect(() => {
    if (sessionMode !== 'exam' || !examUseJsSettle || !studySession) return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    const sc = examScrollRef.current;
    if (!sc) return undefined;

    let isPointerDown = false;
    let isAutoSettling = false;
    let autoSettleResetTimer: ReturnType<typeof setTimeout> | null = null;
    let idleTimer: ReturnType<typeof setTimeout> | null = null;
    let lastScrollTop = sc.scrollTop;
    let lastScrollAt = 0;
    let gestureStartTop = sc.scrollTop;
    let lastDirection = 0;

    const clearIdle = () => {
      if (idleTimer !== null) {
        clearTimeout(idleTimer);
        idleTimer = null;
      }
    };

    const clearAutoReset = () => {
      if (autoSettleResetTimer !== null) {
        clearTimeout(autoSettleResetTimer);
        autoSettleResetTimer = null;
      }
    };

    const onUserInput = () => {
      clearIdle();
      if (isAutoSettling) {
        isAutoSettling = false;
        clearAutoReset();
      }
      if (Date.now() - lastScrollAt > 220) {
        gestureStartTop = sc.scrollTop;
      }
    };

    const onPointerDown = () => {
      isPointerDown = true;
      onUserInput();
    };

    const onPointerUp = () => {
      isPointerDown = false;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Space', ' ', 'Home', 'End'].includes(e.key)) {
        onUserInput();
      }
    };

    const runTopOnlySettle = () => {
      clearIdle();
      if (isPointerDown || isAutoSettling || Date.now() < examSuppressSnapUntilRef.current || lastDirection === 0) {
        return;
      }
      const cur = sc.scrollTop;
      if (cur >= sc.scrollHeight - sc.clientHeight - 16) return;

      const scRect = sc.getBoundingClientRect();
      const targets = Array.from(sc.querySelectorAll<HTMLElement>('article[id^="exam-q-"]')).map((a) => {
        const r = a.getBoundingClientRect();
        const mt = parseFloat(getComputedStyle(a).scrollMarginTop) || 16;
        return Math.max(0, Math.round(cur + (r.top - scRect.top) - mt));
      });

      let bestTarget: number | null = null;
      let bestDist = Infinity;

      for (const target of targets) {
        const diff = target - cur;
        const absDiff = Math.abs(diff);
        if (absDiff < 3) continue;
        // Never pull back to the exact card top the user just deliberately scrolled away from
        if (Math.abs(gestureStartTop - target) <= 20 && Math.abs(cur - gestureStartTop) >= 20) {
          continue;
        }
        const approaching = diff * lastDirection > 0 && absDiff <= 115;
        const slightCrossedOvershoot =
          (target - gestureStartTop) * lastDirection > 20 && diff * lastDirection < 0 && absDiff <= 65;
        if ((approaching || slightCrossedOvershoot) && absDiff < bestDist) {
          bestDist = absDiff;
          bestTarget = target;
        }
      }

      if (bestTarget !== null) {
        isAutoSettling = true;
        sc.scrollTo({ top: bestTarget, behavior: 'smooth' });
        clearAutoReset();
        autoSettleResetTimer = setTimeout(() => {
          isAutoSettling = false;
          lastScrollTop = sc.scrollTop;
          gestureStartTop = sc.scrollTop;
        }, 450);
      }
    };

    const onScroll = () => {
      if (isAutoSettling) {
        lastScrollTop = sc.scrollTop;
        return;
      }
      const now = Date.now();
      if (now - lastScrollAt > 220) {
        gestureStartTop = lastScrollTop;
      }
      const cur = sc.scrollTop;
      if (Math.abs(cur - lastScrollTop) >= 1) {
        lastDirection = cur > lastScrollTop ? 1 : -1;
      }
      lastScrollTop = cur;
      lastScrollAt = now;
      clearIdle();
      idleTimer = setTimeout(runTopOnlySettle, 160);
    };

    const onScrollEnd = () => {
      if (isAutoSettling) {
        isAutoSettling = false;
        clearAutoReset();
        lastScrollTop = sc.scrollTop;
        gestureStartTop = sc.scrollTop;
        return;
      }
      runTopOnlySettle();
    };

    sc.addEventListener('scroll', onScroll, { passive: true });
    sc.addEventListener('scrollend', onScrollEnd, { passive: true });
    sc.addEventListener('wheel', onUserInput, { passive: true });
    sc.addEventListener('touchstart', onPointerDown, { passive: true });
    sc.addEventListener('touchend', onPointerUp, { passive: true });
    sc.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('pointercancel', onPointerUp, { passive: true });
    window.addEventListener('keydown', onKeyDown, { passive: true });

    return () => {
      clearIdle();
      clearAutoReset();
      sc.removeEventListener('scroll', onScroll);
      sc.removeEventListener('scrollend', onScrollEnd);
      sc.removeEventListener('wheel', onUserInput);
      sc.removeEventListener('touchstart', onPointerDown);
      sc.removeEventListener('touchend', onPointerUp);
      sc.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [sessionMode, examUseJsSettle, studySession?.paper.id, safeExamPageIdx]);

  const totals = useMemo(() => {
    let papers = 0;
    let totalQuestions = 0;
    let totalMcqs = 0;
    let totalStructured = 0;
    PLAYGROUND_SUBJECTS.forEach((s) => {
      s.papers.forEach((p) => {
        papers += 1;
        const qs = PLAYGROUND_BANK[p.id] || [];
        totalQuestions += qs.length;
        qs.forEach((q) => {
          if (q.kind === 'structured') totalStructured += 1;
          else totalMcqs += 1;
        });
      });
    });
    return { papers, totalQuestions, totalMcqs, totalStructured };
  }, []);

  if (studySession && activeBank.length > 0) {
    const palette = getModulePalette(studySession.subject.id);
    const safePageIdx = Math.min(examPageIdx, Math.max(0, examPages.length - 1));
    const currentExamPage = examPages[safePageIdx] || examPages[0];
    const visiblePageTokens = buildExamPageTokens(examPages.length, safePageIdx);
    const safeProblemIdx = Math.min(problemIdx, Math.max(0, activeBank.length - 1));
    const currentQ = activeBank[safeProblemIdx];
    const isStructuredQ = currentQ.kind === 'structured';
    const currentQNumber = getQuestionNumberBadge(currentQ, safeProblemIdx);

    const rootGroupQ = currentQ.sharedGroupId
      ? activeBank.find((q) => q.sharedGroupId === currentQ.sharedGroupId) || currentQ
      : currentQ;

    const explicitCode = currentQ.code || rootGroupQ.sharedCode || currentQ.sharedCode || null;
    const explicitExpr = currentQ.expressionBox || null;
    const parsed = parseQuestionText(currentQ.text, studySession.subject.id, Boolean(explicitCode || explicitExpr));

    const qKey = `${studySession.paper.id}_${currentQ.id}`;
    const qState = answersMap[qKey] || { choice: null, checked: false };
    const selectedChoice = qState.choice;
    const answerChecked = isStructuredQ ? Boolean(structuredReviewed[qKey]) : qState.checked;
    const isCorrect = !isStructuredQ && selectedChoice === currentQ.ans;
    const correctLetter = !isStructuredQ && currentQ.ans >= 0 ? String.fromCharCode(65 + currentQ.ans) : 'Solution';

    const leftCode = currentQ.code || parsed.code || rootGroupQ.sharedCode || currentQ.sharedCode || null;
    const activeExpressionBox = explicitExpr || parsed.expressionBox;
    const allDiagrams = collectQuestionDiagrams(
      rootGroupQ.diagram || currentQ.diagram || null,
      rootGroupQ.diagramLabel || currentQ.diagramLabel || null,
      rootGroupQ.diagramAlt || currentQ.diagramAlt || null,
      [...(rootGroupQ.extraDiagrams || []), ...(currentQ.extraDiagrams || [])]
    );
    const panelDiagramIds = new Set(allDiagrams.map((d) => d.id));
    const activeDataTable = rootGroupQ.dataTable || currentQ.dataTable || null;
    const canonicalSharedContext = rootGroupQ.sharedContext || currentQ.sharedContext || null;
    const canonicalGivenData = currentQ.givenData || rootGroupQ.givenData || null;
    const canonicalSharedTitle = (rootGroupQ.sharedTitle || currentQ.sharedTitle || '')
      .replace(/^Questions?\s+[\w–-]+\s*·\s*/i, '')
      .trim();

    // Put shared context on the left panel whenever there is code on the left (saves right-column height so all options stay visible!),
    // OR when it's a long multi-theorem reference sheet.
    const contextBelongsInLeftPanel = Boolean(
      canonicalSharedContext &&
        (leftCode ||
          activeDataTable ||
          (canonicalSharedContext.length > 320 && allDiagrams.length === 0))
    );
    const hasFigure = allDiagrams.length > 0;
    const isSplitLayout = Boolean(leftCode || hasFigure || activeDataTable || contextBelongsInLeftPanel);

    const mcqBank = activeBank.filter((q) => q.kind !== 'structured');
    const structuredBank = activeBank.filter((q) => q.kind === 'structured');

    const answeredTotal = activeBank.reduce((acc, q) => {
      const k = `${studySession.paper.id}_${q.id}`;
      if (q.kind === 'structured') {
        const touched = Boolean(structuredReviewed[k] || (structuredNotes[k] && structuredNotes[k].trim().length > 0));
        return acc + (touched ? 1 : 0);
      }
      return acc + (answersMap[k]?.choice !== null && answersMap[k]?.choice !== undefined ? 1 : 0);
    }, 0);

    const unansweredCount = activeBank.length - answeredTotal;

    const mcqScoreTotal = mcqBank.reduce((acc, q) => {
      const k = `${studySession.paper.id}_${q.id}`;
      return acc + (answersMap[k]?.choice === q.ans ? 1 : 0);
    }, 0);

    const structuredDoneTotal = structuredBank.reduce((acc, q) => {
      const k = `${studySession.paper.id}_${q.id}`;
      return acc + (structuredReviewed[k] || (structuredNotes[k] && structuredNotes[k].trim().length > 0) ? 1 : 0);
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
      playQuizSound(nextIdx > safePageIdx ? 'navNext' : 'navPrev', soundMuted, audioCtxRef);
      examSuppressSnapUntilRef.current = Date.now() + 700;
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
        playQuizSound('promptOpen', soundMuted, audioCtxRef);
        setSkippedWarningModal({ count: unansweredCount, target: 'practice' });
      } else {
        setPracticeFinishedSummary(true);
      }
    };

    const requestSubmitExam = () => {
      if (examSubmitted) return;
      if (unansweredCount > 0) {
        playQuizSound('promptOpen', soundMuted, audioCtxRef);
        setSkippedWarningModal({ count: unansweredCount, target: 'exam' });
      } else {
        setExamSubmitted(true);
        playQuizSound('correct', soundMuted, audioCtxRef);
        examSuppressSnapUntilRef.current = Date.now() + 700;
        if (examScrollRef.current) examScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    const renderQuestionNumberPill = (label: string) => (
      <span
        className="px-2.5 py-0.5 rounded-[54px] text-[11px] font-medium tabular-nums border"
        style={
          practiceBadgeStyle === 'module'
            ? {
                backgroundColor: palette.deepSolid,
                color: '#FFFFFF',
                borderColor: palette.deepSolid
              }
            : {
                backgroundColor: '#27272A',
                color: '#FFFFFF',
                borderColor: '#27272A'
              }
        }
      >
        {label}
      </span>
    );

    const renderUnitPill = (unitText: string) => (
      <span
        className="px-2.5 py-0.5 rounded-[54px] border text-[11px] font-medium"
        style={
          practiceBadgeStyle === 'module'
            ? {
                backgroundColor: palette.tintBg,
                color: palette.tintText,
                borderColor: palette.tintBorder
              }
            : {
                backgroundColor: '#F4F4F5',
                color: '#52525B',
                borderColor: '#E4E4E7'
              }
        }
      >
        {unitText}
      </span>
    );

    const renderExamQuestionCard = (
      q: PlaygroundQuestion,
      globalIdx: number,
      hideSharedAssets = false,
      sharedDiagramIds = new Set<string>(),
      isFirstInSharedGroup = false
    ) => {
      const k = `${studySession.paper.id}_${q.id}`;
      const isStruct = q.kind === 'structured';
      const picked = answersMap[k]?.choice ?? null;
      const isRight = !isStruct && picked === q.ans;
      const qLabel = getQuestionNumberBadge(q, globalIdx);
      const qExplicitCode = q.code || null;
      const qExplicitExpr = q.expressionBox || null;
      const qParsed = parseQuestionText(q.text, studySession.subject.id, Boolean(qExplicitCode || qExplicitExpr));
      const qCode = qExplicitCode || qParsed.code;
      const qExpr = qExplicitExpr || qParsed.expressionBox;
      const qDiagrams = hideSharedAssets
        ? []
        : collectQuestionDiagrams(q.diagram, q.diagramLabel, q.diagramAlt, q.extraDiagrams);
      const shownDiagramIds = new Set<string>([...sharedDiagramIds, ...qDiagrams.map((d) => d.id)]);
      const hasOptDiagrams = Boolean(q.optDiagrams && q.optDiagrams.some(Boolean));

      // Tweak #2: Put figure / table / code on the LEFT and question + options on the RIGHT
      // for standalone exam cards too so figure + question + options stay visible simultaneously!
      const hasOwnLeftMedia = !hideSharedAssets && Boolean(qCode || qDiagrams.length > 0 || q.dataTable);

      const renderOptionButtons = (isNarrow: boolean) => (
        <div className={getExamOptionGridClass(q.opts, isNarrow, hasOptDiagrams)}>
          {q.opts.map((optText, optIdx) => {
            const letter = String.fromCharCode(65 + optIdx);
            const isSelected = picked === optIdx;
            const isCorrectOpt = optIdx === q.ans;
            const optDiag = q.optDiagrams?.[optIdx] || null;

            let cardCls = 'bg-white border-[#E4E4E7] hover:border-[#A1A1AA]';
            let badgeCls = 'bg-[#F4F4F5] text-[#52525B] border-[#E4E4E7]';

            if (examSubmitted && isCorrectOpt) {
              cardCls = 'bg-[#ECFDF3] border-[#22C55E]';
              badgeCls = 'bg-[#16A34A] text-white border-[#16A34A]';
            } else if (examSubmitted && isSelected && !isCorrectOpt) {
              cardCls = 'bg-[#FEFCE8] border-[#EAB308]';
              badgeCls = 'bg-[#EAB308] text-[#27272A] border-[#EAB308]';
            } else if (!examSubmitted && isSelected) {
              cardCls = 'bg-[#EFF6FF] border-[#3B82F6] ring-1 ring-inset ring-[#3B82F6]';
              badgeCls = 'bg-[#2563EB] text-white border-[#2563EB]';
            }

            // Tweak #4: Visual diagram options — ZERO descriptive hint subtext, only letter badge + zoom icon + SVG
            if (optDiag) {
              return (
                <button
                  key={optIdx}
                  type="button"
                  aria-label={`Option ${letter}`}
                  onClick={() => handleSelectChoiceForKey(k, optIdx, false)}
                  className={`w-full text-left p-2.5 rounded-xl border-[1.5px] flex flex-col gap-2 transition-all cursor-pointer ${cardCls}`}
                >
                  <div className="flex items-center justify-between gap-2 w-full">
                    <span
                      className={`w-6 h-6 rounded-md border text-xs font-medium flex items-center justify-center flex-shrink-0 ${badgeCls}`}
                    >
                      {letter}
                    </span>
                    <span
                      role="button"
                      tabIndex={0}
                      onClick={(e) => {
                        e.stopPropagation();
                        setLightboxFigure({ diagram: optDiag, label: `${qLabel} · Option ${letter}` });
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.stopPropagation();
                          e.preventDefault();
                          setLightboxFigure({ diagram: optDiag, label: `${qLabel} · Option ${letter}` });
                        }
                      }}
                      title="Zoom option figure"
                      className="w-6 h-6 rounded-full bg-white/90 border border-[#E4E4E7] hover:border-[#71717A] flex items-center justify-center text-[#71717A] flex-shrink-0"
                    >
                      <Maximize2 className="w-3 h-3" />
                    </span>
                  </div>
                  <div className="w-full rounded-lg bg-white border border-[#F4F4F5] p-2 flex items-center justify-center">
                    <PaperDiagram id={optDiag} size="option" />
                  </div>
                </button>
              );
            }

            return (
              <button
                key={optIdx}
                type="button"
                onClick={() => handleSelectChoiceForKey(k, optIdx, false)}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl border-[1.5px] flex items-center gap-3 transition-all cursor-pointer ${cardCls}`}
              >
                <span
                  className={`w-7 h-7 rounded-lg border text-xs font-medium flex items-center justify-center flex-shrink-0 ${badgeCls}`}
                >
                  {letter}
                </span>
                <span
                  className="text-[14px] font-normal text-[#27272A] leading-snug min-w-0"
                  dangerouslySetInnerHTML={{ __html: formatMathHtml(optText) }}
                />
              </button>
            );
          })}
        </div>
      );

      const renderExamPromptAndBody = (isNarrow: boolean) => (
        <div className="min-w-0">
          {qParsed.lead ? (
            <p
              className="text-[13.5px] font-normal text-[#52525B] mb-1.5 leading-[1.6]"
              dangerouslySetInnerHTML={{ __html: formatMathHtml(qParsed.lead) }}
            />
          ) : null}

          {qParsed.prompt.trim() ? (
            <h2
              className="text-[15.5px] sm:text-[16.5px] font-medium leading-[1.5] text-[#1F2328] mb-3 tracking-[-0.01em]"
              dangerouslySetInnerHTML={{ __html: formatMathHtml(qParsed.prompt) }}
            />
          ) : null}

          {qExpr ? (
            <div className="mb-3 rounded-xl bg-[#FAFAFB] border border-[#E4E4E7] px-4 py-2.5 overflow-x-auto mora-pg-hscroll">
              <code className="font-mono text-sm text-[#27272A] whitespace-nowrap">{qExpr}</code>
            </div>
          ) : null}

          {qParsed.statements.length > 0 ? (
            <div className="mb-3 rounded-xl bg-[#FAFAFB] border border-[#E4E4E7] px-4 py-2.5 space-y-1.5">
              {qParsed.statements.map((st) => (
                <div key={st.num} className="flex items-baseline gap-2.5 text-[14px]">
                  <span
                    className="text-xs font-medium min-w-[26px] flex-shrink-0"
                    style={{ color: palette.tintText }}
                  >
                    {st.num}
                  </span>
                  <span
                    className="leading-[1.55] text-[#27272A]"
                    dangerouslySetInnerHTML={{ __html: formatMathHtml(st.text) }}
                  />
                </div>
              ))}
            </div>
          ) : null}

          {q.pseudoTable ? (
            <div className="mb-3.5 rounded-2xl border border-[#E4E4E7] overflow-hidden bg-white">
              <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E4E4E7]">
                {q.pseudoTable.map((col) => (
                  <div key={col.label} className="flex flex-col justify-between min-w-0">
                    <pre className="px-3.5 py-3 font-mono text-[12.5px] leading-[1.55] tracking-[-0.01em] text-[#27272A] whitespace-pre overflow-x-auto mora-pg-hscroll bg-[#FBFBFB] flex-1 m-0">
                      {col.code}
                    </pre>
                    <div className="py-2 text-center text-[12.5px] font-medium text-[#3F3F46] bg-[#F4F4F5] border-t border-[#E4E4E7]">
                      {col.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {!hasOwnLeftMedia && !hideSharedAssets && q.givenData && q.givenData.length > 0 ? (
            <GivenDataStrip items={q.givenData} className="mb-3.5" />
          ) : null}

          {isStruct ? (
            <div className="space-y-3">
              <StructuredSubPartsList
                subParts={q.subParts || []}
                palette={palette}
                alreadyDisplayedDiagramIds={shownDiagramIds}
                onOpenLightbox={setLightboxFigure}
                compactTop={!qParsed.prompt.trim() && !qParsed.lead && !qExpr && qParsed.statements.length === 0}
              />
              <div className="rounded-xl bg-[#FAFAFB] border border-[#E4E4E7] p-3 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#71717A]">
                    Working Notes (Optional)
                  </span>
                  <button
                    type="button"
                    disabled={examSubmitted}
                    onClick={() => {
                      playQuizSound('select', soundMuted, audioCtxRef);
                      setStructuredReviewed((prev) => ({ ...prev, [k]: !prev[k] }));
                    }}
                    className={`px-3 py-1 rounded-[54px] border text-[11px] font-medium transition-colors cursor-pointer ${
                      structuredReviewed[k]
                        ? 'bg-[#ECFDF3] border-[#86EFAC] text-[#166534]'
                        : 'bg-white border-[#E4E4E7] text-[#3F3F46] hover:border-[#A1A1AA]'
                    }`}
                  >
                    {structuredReviewed[k] ? '✓ Marked Attempted' : 'Mark Attempted'}
                  </button>
                </div>
                <textarea
                  value={structuredNotes[k] || ''}
                  disabled={examSubmitted}
                  onChange={(e) => setStructuredNotes((prev) => ({ ...prev, [k]: e.target.value }))}
                  rows={3}
                  placeholder="Jot key steps, final answers, or proof outline..."
                  className="w-full rounded-xl bg-white border border-[#E4E4E7] focus:border-[#71717A] focus:outline-none px-3 py-2 text-sm text-[#27272A] resize-y"
                />
              </div>
            </div>
          ) : (
            renderOptionButtons(isNarrow)
          )}
        </div>
      );

      return (
        <article
          key={k}
          id={`exam-q-${globalIdx}`}
          className={`${examUseJsSettle ? '' : 'snap-start '}${isFirstInSharedGroup ? 'scroll-mt-20' : 'scroll-mt-4'} overflow-visible rounded-[22px] bg-white border-[1.5px] p-5 sm:p-6 transition-colors mora-pg-calm ${
            examSubmitted
              ? isStruct
                ? 'border-[#93C5FD]'
                : isRight
                  ? 'border-[#4ADE80]'
                  : 'border-[#FACC15]'
              : 'border-[#E4E4E7]'
          }`}
        >
          {/* 3B Sticky Card Header */}
          <div className="sticky top-0 z-10 -mx-5 sm:-mx-6 -mt-5 sm:-mt-6 mb-4 px-5 sm:px-6 pt-4 pb-3 rounded-t-[20px] bg-white/95 backdrop-blur-sm border-b border-black/[0.05] flex items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              {renderQuestionNumberPill(qLabel)}
              {isStruct ? (
                <span className="px-2.5 py-0.5 rounded-[54px] bg-[#EEF2FF] border border-[#C7D2FE] text-[11px] font-medium text-[#4338CA]">
                  Structured{q.marks ? ` · ${q.marks}` : ''}
                </span>
              ) : q.marks ? (
                <span className="px-2.5 py-0.5 rounded-[54px] bg-[#F4F4F5] border border-[#E4E4E7] text-[11px] font-medium text-[#52525B]">
                  {q.marks}
                </span>
              ) : null}
              {q.unit ? renderUnitPill(q.unit) : null}
              <span className="px-2.5 py-0.5 rounded-[54px] bg-white border border-[#E4E4E7] text-[11px] font-normal text-[#71717A]">
                {q.year}
              </span>
            </div>
            <button
              type="button"
              onClick={() => toggleFlagForKey(k)}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-[54px] border text-[11px] font-medium cursor-pointer transition-colors ${
                flaggedIds[k]
                  ? 'bg-[#FEF9EC] border-[#EED89A] text-[#854D0E]'
                  : 'bg-white border-[#E4E4E7] text-[#71717A] hover:text-[#27272A]'
              }`}
            >
              <Flag className="w-3 h-3" />
              <span>{flaggedIds[k] ? 'Flagged' : 'Flag'}</span>
            </button>
          </div>

          {hasOwnLeftMedia ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-5 flex flex-col gap-3">
                {qCode ? (
                  <PythonCodeCard code={qCode} copied={copiedCode} onCopy={handleCopyCode} />
                ) : null}

                {q.dataTable ? <DataTableBlock table={q.dataTable} compact={true} /> : null}

                {qDiagrams.length > 0 ? (
                  <div className="rounded-2xl bg-[#FAFAFB] border border-[#E4E4E7] p-3 space-y-2.5">
                    {qDiagrams.map((fig) => (
                      <div
                        key={fig.id}
                        onClick={() => setLightboxFigure({ diagram: fig.id, label: fig.label, alt: fig.alt })}
                        className="bg-white rounded-xl border border-[#EFEFF1] p-3 cursor-zoom-in flex flex-col items-center gap-1.5"
                        title="Click figure to enlarge"
                      >
                        <span className="text-[11px] font-medium text-[#71717A]">{fig.label}</span>
                        <PaperDiagram id={fig.id} size="compact" />
                      </div>
                    ))}
                    <GivenDataStrip items={q.givenData} className="mt-0.5" />
                  </div>
                ) : q.givenData && q.givenData.length > 0 ? (
                  <GivenDataStrip items={q.givenData} className="mt-0" />
                ) : null}
              </div>

              <div className="lg:col-span-7 flex flex-col justify-start">
                {renderExamPromptAndBody(true)}
              </div>
            </div>
          ) : (
            renderExamPromptAndBody(hideSharedAssets)
          )}

          {examSubmitted && q.exp ? (
            <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-[#FAF7FF] border border-[#E3DCFA] px-4 py-2.5">
              <span className="text-xs font-medium text-[#3F3F46]">
                {isStruct ? (
                  <>
                    Structured Question · <span className="font-semibold text-[#5B21B6]">Marking Scheme Ready</span>
                  </>
                ) : (
                  <>
                    Correct answer:{' '}
                    <span className="font-semibold text-[#166534]">{String.fromCharCode(65 + q.ans)}</span>
                  </>
                )}
              </span>
              <button
                type="button"
                onClick={() => {
                  setActiveExplainItem({
                    label: qLabel,
                    prompt: qParsed.prompt,
                    exp: q.exp,
                    correctLetter: isStruct ? 'Marking Scheme' : String.fromCharCode(65 + q.ans),
                    isCorrect: isRight,
                    isStructured: isStruct
                  });
                  setHelpWithMode('Current question');
                  setTutorOpen(true);
                }}
                className={`px-3.5 py-1.5 rounded-[54px] text-xs font-medium inline-flex items-center gap-1.5 ${MORA_EXPLAIN_BTN}`}
              >
                <Sparkles className="w-3.5 h-3.5 text-[#7C3AED]" />
                <span>{isStruct ? 'View marking scheme' : 'View explanation'}</span>
              </button>
            </div>
          ) : null}
        </article>
      );
    };

    const showFloatingMascot = !tutorOpen && (sessionMode === 'practice' || examSubmitted);
    const hasCurrentOptDiagrams = Boolean(currentQ.optDiagrams && currentQ.optDiagrams.some(Boolean));

    return (
      <div className="h-screen overflow-hidden bg-[#FAFAFB] text-[#27272A] antialiased flex flex-col mora-pg-studio mora-pg-calm">
        {/* TOP HEADER */}
        <header className="flex-shrink-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#EFEFF1]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  playQuizSound('promptOpen', soundMuted, audioCtxRef);
                  setConfirmExitModal(true);
                }}
                className="w-9 h-9 rounded-full border border-[#E4E4E7] hover:border-[#71717A] text-[#3F3F46] flex items-center justify-center cursor-pointer transition-colors"
                title="Switch paper or exit preview"
                aria-label="Exit session"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Playground Mode Switcher (Practice / Exam) */}
              <div className="inline-flex items-center bg-[#F4F4F5] p-0.5 sm:p-1 rounded-[54px] border border-[#E4E4E7]/80 flex-shrink-0">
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
                        ? 'bg-white text-[#1F2328] shadow-2xs'
                        : 'text-[#71717A] hover:text-[#27272A]'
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
                  className="w-8 h-8 rounded-full flex items-center justify-center text-[#52525B] hover:bg-[#F4F4F5] disabled:opacity-25 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
              ) : null}

              <div className="flex-1 h-2 bg-[#EFEFF1] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#22C55E] rounded-full transition-all duration-300"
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
                  className="w-8 h-8 rounded-full flex items-center justify-center text-[#52525B] hover:bg-[#F4F4F5] disabled:opacity-25 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : null}
            </div>

            {/* Right Timer, Sound & Counter */}
            <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
              <div className="inline-flex items-center bg-[#F4F4F5] border border-[#E4E4E7]/80 rounded-full p-0.5 pl-2.5 sm:pl-3 gap-1.5 sm:gap-2">
                <div className="flex items-center gap-1 text-[11px] sm:text-xs font-medium text-[#3F3F46] tabular-nums whitespace-nowrap">
                  <Clock className="w-3.5 h-3.5 text-[#71717A] hidden sm:block" />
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
                      ? 'bg-[#191919] text-white border-[#191919] hover:bg-[#2E2E32]'
                      : 'bg-white hover:bg-[#191919] hover:text-white border-[#E4E4E7] text-[#3F3F46]'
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
                    ? 'bg-[#F4F4F5] border-[#E4E4E7] text-[#A1A1AA] hover:text-[#27272A]'
                    : 'bg-white border-[#E4E4E7] text-[#3F3F46] hover:border-[#A1A1AA]'
                }`}
              >
                {soundMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-[#16A34A]" />}
              </button>

              <span className="text-[11px] sm:text-xs font-medium bg-[#F4F4F5] border border-[#E4E4E7]/80 text-[#3F3F46] px-2.5 sm:px-3 py-1.5 rounded-[54px] tabular-nums whitespace-nowrap">
                {sessionMode === 'exam'
                  ? `${answeredTotal}/${activeBank.length}`
                  : `${safeProblemIdx + 1} / ${activeBank.length}`}
              </span>
            </div>
          </div>

          {/* Sub-Header Strip */}
          <div className="border-t border-[#EFEFF1] bg-[#FAFAFB]">
            <div className="max-w-[1440px] mx-auto px-3 sm:px-6 h-11 flex items-center justify-between gap-2 sm:gap-3 overflow-x-auto no-scrollbar mora-pg-hscroll">
              <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 flex-shrink-0">
                <button
                  type="button"
                  onClick={() => setStudySession(null)}
                  className="text-[11px] sm:text-xs font-medium px-2.5 sm:px-3 py-1 rounded-[54px] border whitespace-nowrap cursor-pointer transition-opacity hover:opacity-85"
                  style={{
                    backgroundColor: palette.tintBg,
                    color: palette.tintText,
                    borderColor: palette.tintBorder
                  }}
                  title="Back to All Papers Dashboard"
                >
                  <span className="sm:hidden">{studySession.subject.code}</span>
                  <span className="hidden sm:inline">
                    {studySession.subject.code} &middot; {studySession.subject.name}
                  </span>
                </button>

                {/* Instant 8-Paper Switcher */}
                <select
                  aria-label="Switch exam paper"
                  value={studySession.paper.id}
                  onChange={(e) => switchToPaperById(e.target.value)}
                  className="mora-pg-select px-2 sm:px-2.5 rounded-full bg-white border border-[#E4E4E7] text-[11px] sm:text-[12px] font-medium text-[#3F3F46] cursor-pointer max-w-[115px] sm:max-w-[260px]"
                >
                  {PLAYGROUND_SUBJECTS.map((subj) => (
                    <optgroup key={subj.id} label={`${subj.code} · ${subj.name}`}>
                      {subj.papers.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.batch} ({(PLAYGROUND_BANK[p.id] || []).length} Qs)
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>

              {sessionMode === 'exam' ? (
                /* Tweak #6: Shopping-site sliding/rotating page pills (active always centered, never clipped!) */
                <div className="inline-flex items-center gap-1.5 flex-shrink-0">
                  <button
                    type="button"
                    disabled={safePageIdx === 0}
                    onClick={() => handleExamPageChange(safePageIdx - 1)}
                    aria-label="Previous exam page"
                    className="w-7 h-7 rounded-full border border-[#E4E4E7] bg-white hover:border-[#A1A1AA] text-[#3F3F46] flex items-center justify-center disabled:opacity-30 cursor-pointer transition-colors"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>

                  <div className="inline-flex items-center bg-[#EFEFF1] p-0.5 rounded-full border border-[#E4E4E7]">
                    {visiblePageTokens.map((tok) => {
                      if (tok.type === 'ellipsis') {
                        return (
                          <span
                            key={tok.key}
                            className="px-1.5 text-[11px] text-[#71717A] select-none"
                            aria-hidden="true"
                          >
                            &hellip;
                          </span>
                        );
                      }
                      const pg = examPages[tok.index];
                      const isActive = tok.index === safePageIdx;
                      return (
                        <button
                          key={pg.pageNum}
                          type="button"
                          onClick={() => handleExamPageChange(tok.index)}
                          aria-current={isActive ? 'page' : undefined}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-medium tabular-nums transition-all cursor-pointer whitespace-nowrap ${
                            isActive
                              ? 'bg-[#191919] text-white shadow-[0_1px_2px_rgba(0,0,0,0.12)]'
                              : 'text-[#52525B] hover:text-[#1F2328] hover:bg-white/60'
                          }`}
                        >
                          {pg.rangeLabel}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    disabled={safePageIdx >= examPages.length - 1}
                    onClick={() => handleExamPageChange(safePageIdx + 1)}
                    aria-label="Next exam page"
                    className="w-7 h-7 rounded-full border border-[#E4E4E7] bg-white hover:border-[#A1A1AA] text-[#3F3F46] flex items-center justify-center disabled:opacity-30 cursor-pointer transition-colors"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
                  {/* Quick-Jump Question Selector */}
                  <select
                    aria-label="Jump to question"
                    value={safeProblemIdx}
                    onChange={(e) => {
                      const next = Number(e.target.value);
                      playQuizSound(next >= safeProblemIdx ? 'navNext' : 'navPrev', soundMuted, audioCtxRef);
                      navigatePractice(next);
                    }}
                    className="mora-pg-select px-2 sm:px-2.5 rounded-full bg-white border border-[#E4E4E7] text-[11px] font-medium text-[#3F3F46] cursor-pointer max-w-[125px] sm:max-w-[230px]"
                  >
                    {activeBank.map((item, idx) => {
                      const itemKey = `${studySession.paper.id}_${item.id}`;
                      const done =
                        item.kind === 'structured'
                          ? Boolean(structuredReviewed[itemKey])
                          : Boolean(answersMap[itemKey]?.checked);
                      return (
                        <option key={item.id} value={idx}>
                          {done ? '✓ ' : ''}
                          {getQuestionNumberBadge(item, idx)} · {item.layoutTag}
                        </option>
                      );
                    })}
                  </select>

                  <div
                    className="hidden sm:inline-flex items-center bg-[#EFEFF1] p-0.5 rounded-full border border-[#E4E4E7]"
                    title="Compare question badge styles"
                  >
                    <button
                      type="button"
                      onClick={() => setPracticeBadgeStyle('classic')}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-all cursor-pointer whitespace-nowrap ${
                        practiceBadgeStyle === 'classic'
                          ? 'bg-white text-[#1F2328] shadow-[0_1px_2px_rgba(0,0,0,0.06)]'
                          : 'text-[#71717A] hover:text-[#27272A]'
                      }`}
                    >
                      Q1 Classic
                    </button>
                    <button
                      type="button"
                      onClick={() => setPracticeBadgeStyle('module')}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-all cursor-pointer whitespace-nowrap inline-flex items-center gap-1.5 ${
                        practiceBadgeStyle === 'module'
                          ? 'bg-white text-[#1F2328] shadow-[0_1px_2px_rgba(0,0,0,0.06)]'
                          : 'text-[#71717A] hover:text-[#27272A]'
                      }`}
                    >
                      <span
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{ backgroundColor: palette.dot }}
                      />
                      <span>Module Color</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleFlagForKey(qKey)}
                    aria-label={flaggedIds[qKey] ? 'Unflag question' : 'Flag question'}
                    className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-[54px] border text-[11px] font-medium cursor-pointer flex-shrink-0 transition-colors ${
                      flaggedIds[qKey]
                        ? 'bg-[#FEF9EC] border-[#EED89A] text-[#854D0E]'
                        : 'bg-white border-[#E4E4E7] text-[#71717A] hover:text-[#27272A]'
                    }`}
                  >
                    <Flag className="w-3 h-3" />
                    <span className="hidden sm:inline">{flaggedIds[qKey] ? 'Flagged' : 'Flag'}</span>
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
              <div className="flex-1 min-h-0 overflow-y-auto bg-[#FAFAFB] flex items-center justify-center p-6">
                <div className="max-w-md w-full rounded-[28px] bg-white border border-[#E4E4E7] p-8 text-center shadow-sm space-y-5">
                  <div className="w-12 h-12 rounded-2xl bg-[#ECFDF3] text-[#16A34A] mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-medium text-[#1F2328]">Paper practice complete</h2>
                    <p className="text-sm text-[#52525B] mt-1">
                      {mcqBank.length > 0 && structuredBank.length > 0
                        ? `${mcqScoreTotal} / ${mcqBank.length} MCQs correct · ${structuredDoneTotal} / ${structuredBank.length} structured reviewed · ${formatTimer(elapsedSeconds)}`
                        : mcqBank.length > 0
                          ? `${mcqScoreTotal} / ${mcqBank.length} correct · ${formatTimer(elapsedSeconds)} elapsed`
                          : `${structuredDoneTotal} / ${structuredBank.length} structured solutions reviewed · ${formatTimer(elapsedSeconds)}`}
                    </p>
                  </div>
                  <div className="flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setPracticeFinishedSummary(false);
                        setAnswersMap({});
                        setStructuredNotes({});
                        setStructuredReviewed({});
                        setProblemIdx(0);
                        setElapsedSeconds(0);
                        resetQuestionHints();
                      }}
                      className={`w-full py-3 rounded-[54px] font-medium text-sm ${MORA_PRIMARY_BTN}`}
                    >
                      Restart this paper
                    </button>
                    <button
                      type="button"
                      onClick={() => setStudySession(null)}
                      className="w-full py-3 rounded-[54px] bg-white border border-[#E4E4E7] hover:border-[#A1A1AA] text-[#27272A] font-medium text-sm cursor-pointer transition-colors"
                    >
                      Back to All 8 Papers
                    </button>
                  </div>
                </div>
              </div>
            ) : sessionMode === 'exam' ? (
              /* FLOWING EXAM MODE */
              <div
                ref={examScrollRef}
                className={`flex-1 min-h-0 overflow-y-auto ${
                  examUseJsSettle ? '' : 'snap-y snap-proximity motion-reduce:snap-none '
                }bg-[#FAFAFB]`}
              >
                <div className="max-w-[1180px] mx-auto px-4 sm:px-6 py-6 space-y-5">
                  {examSubmitted ? (
                    <div className="rounded-2xl bg-[#ECFDF3] border border-[#BBF7D0] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
                      <div className="inline-flex items-center gap-2 text-sm font-medium text-[#166534]">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>
                          {mcqBank.length > 0 && structuredBank.length > 0
                            ? `MCQs Graded: ${mcqScoreTotal} / ${mcqBank.length} (${Math.round((mcqScoreTotal / mcqBank.length) * 100)}%) · ${structuredBank.length} Structured marking schemes unlocked`
                            : mcqBank.length > 0
                              ? `Paper Graded: ${mcqScoreTotal} / ${mcqBank.length} (${Math.round((mcqScoreTotal / mcqBank.length) * 100)}%)`
                              : `Marking Schemes Unlocked: ${structuredBank.length} Structured Questions`}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setExamSubmitted(false);
                          setAnswersMap({});
                          setStructuredNotes({});
                          setStructuredReviewed({});
                          setExamPageIdx(0);
                          setTutorOpen(false);
                        }}
                        className="px-4 py-1.5 rounded-full bg-white border border-[#BBF7D0] hover:border-[#86EFAC] text-xs font-medium text-[#166534] cursor-pointer"
                      >
                        Retake Exam Preview
                      </button>
                    </div>
                  ) : null}

                  {currentExamPage.section ? (
                    <div className="flex items-center justify-between gap-3 px-1">
                      <div className="inline-flex items-center gap-2">
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: palette.dot }}
                        />
                        <span className="text-xs font-medium uppercase tracking-[0.06em] text-[#52525B]">
                          {currentExamPage.section}
                        </span>
                      </div>
                      <span className="text-xs text-[#71717A] tabular-nums">
                        Page {currentExamPage.pageNum} of {examPages.length} · {currentExamPage.rangeLabel}
                      </span>
                    </div>
                  ) : null}

                  {currentExamPage.blocks.map((block, bIdx) => {
                    const hasSharedPanel = Boolean(
                      block.groupKey &&
                        block.items.length > 1 &&
                        (block.sharedContext ||
                          block.sharedCode ||
                          block.dataTable ||
                          block.diagrams.length > 0)
                    );
                    const firstItem = block.items[0];
                    const lastItem = block.items[block.items.length - 1];
                    const firstLabel = getQuestionNumberBadge(firstItem.q, firstItem.globalIdx);
                    const lastLabel = getQuestionNumberBadge(lastItem.q, lastItem.globalIdx);

                    if (hasSharedPanel) {
                      const sharedDiagramIds = new Set(block.diagrams.map((d) => d.id));
                      return (
                        <section
                          key={`shared-${bIdx}`}
                          className="rounded-[26px] bg-white/80 border border-[#E4E4E7] p-4 sm:p-5 space-y-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                            <span
                              className="px-2.5 py-0.5 rounded-[54px] border text-[11px] font-medium"
                              style={{
                                backgroundColor: palette.tintBg,
                                color: palette.tintText,
                                borderColor: palette.tintBorder
                              }}
                            >
                              {block.sharedTitle || `Questions ${firstLabel}–${lastLabel} · Shared Reference`}
                            </span>
                          </div>

                          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                            <div className="lg:col-span-5 lg:sticky lg:top-4 rounded-2xl bg-[#FAFAFB] border border-[#E4E4E7] p-3.5 space-y-3 max-h-[82vh] overflow-y-auto no-scrollbar">
                              {block.sharedContext ? (
                                <ReferenceContextContent
                                  text={block.sharedContext}
                                  accentBg={palette.tintBg}
                                  accentText={palette.tintText}
                                />
                              ) : null}

                              {block.sharedCode ? (
                                <PythonCodeCard code={block.sharedCode} copied={copiedCode} onCopy={handleCopyCode} />
                              ) : null}

                              {block.dataTable ? <DataTableBlock table={block.dataTable} compact={true} /> : null}

                              {block.diagrams.map((fig) => (
                                <div
                                  key={fig.id}
                                  onClick={() =>
                                    setLightboxFigure({
                                      diagram: fig.id,
                                      label: fig.label,
                                      alt: fig.alt
                                    })
                                  }
                                  className="bg-white rounded-xl border border-[#EFEFF1] p-3.5 cursor-zoom-in flex flex-col items-center gap-1.5"
                                  title="Click figure to enlarge"
                                >
                                  <span className="text-[11px] font-medium text-[#71717A]">{fig.label}</span>
                                  <PaperDiagram id={fig.id} size="question" />
                                </div>
                              ))}

                              <GivenDataStrip items={block.givenData} className="mt-1" />
                            </div>

                            <div className="lg:col-span-7 space-y-4">
                              {block.items.map(({ q, globalIdx }, itemIdx) =>
                                renderExamQuestionCard(q, globalIdx, true, sharedDiagramIds, itemIdx === 0)
                              )}
                            </div>
                          </div>
                        </section>
                      );
                    }

                    return block.items.map(({ q, globalIdx }) => renderExamQuestionCard(q, globalIdx, false));
                  })}

                  {/* Exam Page Footer Navigation & Submit (Authentic Mora buttons — zero neon green) */}
                  <div className="pt-4 pb-12 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      disabled={safePageIdx === 0}
                      onClick={() => handleExamPageChange(safePageIdx - 1)}
                      className="px-5 py-2.5 rounded-[54px] bg-white border border-[#E4E4E7] hover:border-[#A1A1AA] disabled:opacity-35 text-xs font-medium text-[#27272A] cursor-pointer transition-colors"
                    >
                      ← Previous Page
                    </button>

                    {safePageIdx < examPages.length - 1 ? (
                      <button
                        type="button"
                        onClick={() => handleExamPageChange(safePageIdx + 1)}
                        className={`px-7 py-2.5 rounded-[54px] text-sm font-medium inline-flex items-center gap-2 ${MORA_PRIMARY_BTN}`}
                      >
                        <span>Next ({examPages[safePageIdx + 1].rangeLabel})</span>
                        <ArrowRight className="w-4 h-4 stroke-[2.2]" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={requestSubmitExam}
                        className={`px-8 py-2.5 rounded-[54px] text-sm font-medium inline-flex items-center gap-2 ${MORA_PRIMARY_BTN}`}
                      >
                        <span>{examSubmitted ? 'Paper Graded' : 'Submit Paper'}</span>
                        <Check className="w-4 h-4 stroke-[2.5]" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              /* PRACTICE MODE (Calm editorial typography, figure/code left & question+answers right) */
              <div className="flex-1 min-h-0 w-full max-w-[1320px] mx-auto px-4 sm:px-6 py-3 flex flex-col items-stretch overflow-x-hidden">
                <main
                  className={`flex-1 min-w-0 min-h-0 bg-white rounded-[24px] border-[1.5px] flex flex-col justify-between p-5 sm:p-6 ${
                    answerChecked
                      ? isStructuredQ
                        ? 'border-[#93C5FD] shadow-[0_0_0_3px_rgba(59,130,246,0.08)]'
                        : isCorrect
                          ? 'border-[#4ADE80] shadow-[0_0_0_3px_rgba(34,197,94,0.10)]'
                          : 'border-[#FACC15] shadow-[0_0_0_3px_rgba(234,179,8,0.12)]'
                      : 'border-[#E4E4E7]'
                  }`}
                >
                  <div className="w-full flex-1 min-h-0 max-w-[1160px] mx-auto px-1 overflow-y-auto no-scrollbar pb-2 flex flex-col justify-start">
                    <div
                      className={
                        isSplitLayout
                          ? 'w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-start'
                          : 'w-full flex flex-col justify-start'
                      }
                    >
                      {/* LEFT REFERENCE PANEL (Code + Shared Context / Table / Figures / Reader-friendly Reference Sheet) */}
                      {isSplitLayout ? (
                        <div className="lg:col-span-6 lg:sticky lg:top-0 flex flex-col justify-start gap-3.5">
                          {leftCode ? (
                            <PythonCodeCard code={leftCode} copied={copiedCode} onCopy={handleCopyCode} />
                          ) : null}

                          {contextBelongsInLeftPanel && canonicalSharedContext && !activeDataTable ? (
                            <div className="rounded-2xl overflow-hidden bg-[#FAFAFB] border border-[#E4E4E7] flex flex-col justify-start">
                              <div className="px-4 py-2.5 bg-white border-b border-[#EFEFF1] flex items-center justify-between gap-2">
                                <div className="flex items-center gap-2 min-w-0">
                                  <BookOpen
                                    className="w-3.5 h-3.5 flex-shrink-0"
                                    style={{ color: palette.tintText }}
                                  />
                                  <span className="text-xs font-medium text-[#27272A] truncate">
                                    {canonicalSharedTitle || 'Reference Notes'}
                                  </span>
                                </div>
                                <span className="px-2.5 py-0.5 rounded-[54px] bg-[#F4F4F5] border border-[#E4E4E7] text-[11px] font-medium text-[#52525B]">
                                  {studySession.subject.code}
                                </span>
                              </div>
                              <div className="p-3.5 bg-[#FAFAFB] max-h-[62vh] overflow-y-auto no-scrollbar">
                                <ReferenceContextContent
                                  text={canonicalSharedContext}
                                  accentBg={palette.tintBg}
                                  accentText={palette.tintText}
                                />
                                {!hasFigure ? <GivenDataStrip items={canonicalGivenData} /> : null}
                              </div>
                            </div>
                          ) : null}

                          {activeDataTable ? (
                            <div className="rounded-2xl overflow-hidden bg-[#FAFAFB] border border-[#E4E4E7] flex flex-col justify-start">
                              <div className="px-4 py-2.5 bg-white border-b border-[#EFEFF1] flex items-center justify-between gap-2">
                                <div className="flex items-center gap-2 min-w-0">
                                  <FileText className="w-3.5 h-3.5 text-[#52525B] flex-shrink-0" />
                                  <span className="text-xs font-medium text-[#27272A] truncate">
                                    {activeDataTable.caption || canonicalSharedTitle || 'Reference Data Table'}
                                  </span>
                                </div>
                                <span className="px-2.5 py-0.5 rounded-[54px] bg-[#F4F4F5] border border-[#E4E4E7] text-[11px] font-medium text-[#52525B] flex-shrink-0">
                                  {studySession.subject.code}
                                </span>
                              </div>
                              <div className="p-3.5 space-y-3 bg-[#FAFAFB]">
                                {canonicalSharedContext ? (
                                  <div className="bg-white rounded-xl border border-[#E4E4E7] px-3.5 py-2.5">
                                    <ReferenceContextContent
                                      text={canonicalSharedContext}
                                      accentBg={palette.tintBg}
                                      accentText={palette.tintText}
                                    />
                                  </div>
                                ) : null}
                                <DataTableBlock table={{ ...activeDataTable, caption: undefined }} />
                                {!hasFigure ? <GivenDataStrip items={canonicalGivenData} className="mt-1" /> : null}
                              </div>
                            </div>
                          ) : null}

                          {hasFigure ? (
                            <div className="rounded-2xl overflow-hidden bg-[#FAFAFB] border border-[#E4E4E7] flex flex-col justify-start">
                              <div className="px-4 py-2 bg-white border-b border-[#EFEFF1] flex items-center justify-between gap-2">
                                <div className="flex items-center gap-2 min-w-0">
                                  <FileText
                                    className="w-3.5 h-3.5 flex-shrink-0"
                                    style={{ color: palette.tintText }}
                                  />
                                  <span className="text-xs font-medium text-[#27272A] truncate">
                                    {allDiagrams.length > 1
                                      ? canonicalSharedTitle || `${allDiagrams.length} Reference Figures`
                                      : allDiagrams[0].label}
                                  </span>
                                </div>
                                <span className="text-[11px] text-[#71717A] flex-shrink-0">Click to zoom</span>
                              </div>
                              <div className="p-3.5 bg-[#FAFAFB] space-y-2.5">
                                {allDiagrams.map((fig) => (
                                  <div
                                    key={fig.id}
                                    onClick={() =>
                                      setLightboxFigure({
                                        diagram: fig.id,
                                        label: fig.label,
                                        alt: fig.alt
                                      })
                                    }
                                    className="bg-white rounded-xl border border-[#EFEFF1] p-3 cursor-zoom-in flex flex-col items-center gap-1.5"
                                    title="Click to enlarge"
                                  >
                                    {allDiagrams.length > 1 ? (
                                      <span className="text-[11px] font-medium text-[#71717A]">{fig.label}</span>
                                    ) : null}
                                    <PaperDiagram id={fig.id} size={allDiagrams.length > 1 ? 'compact' : 'question'} />
                                  </div>
                                ))}
                                <GivenDataStrip items={canonicalGivenData} className="mt-0.5" />
                              </div>
                            </div>
                          ) : null}
                        </div>
                      ) : null}

                      {/* QUESTION COLUMN (centered max-w-[780px] for text-only, right 6 cols for split) */}
                      <div
                        className={
                          isSplitLayout
                            ? 'lg:col-span-6 pt-1 flex flex-col justify-start'
                            : 'w-full max-w-[780px] mx-auto pt-3 sm:pt-4 flex flex-col justify-start'
                        }
                      >
                        <div className={isSplitLayout && parsed.statements.length > 0 ? 'mb-3' : 'mb-4'}>
                          <div
                            className={`flex flex-wrap items-center gap-2 ${
                              isSplitLayout ? 'mb-4' : 'mb-5'
                            }`}
                          >
                            {renderQuestionNumberPill(currentQNumber)}

                            {isStructuredQ ? (
                              <span className="px-2.5 py-0.5 rounded-[54px] bg-[#EEF2FF] border border-[#C7D2FE] text-[11px] font-medium text-[#4338CA]">
                                Structured{currentQ.marks ? ` · ${currentQ.marks}` : ''}
                              </span>
                            ) : currentQ.marks ? (
                              <span className="px-2.5 py-0.5 rounded-[54px] bg-[#F4F4F5] border border-[#E4E4E7] text-[11px] font-medium text-[#52525B]">
                                {currentQ.marks}
                              </span>
                            ) : null}

                            {renderUnitPill(currentQ.unit || studySession.subject.name)}

                            <span className="px-2.5 py-0.5 rounded-[54px] bg-white border border-[#E4E4E7] text-[11px] font-normal text-[#71717A]">
                              {currentQ.year}
                            </span>
                          </div>

                          {canonicalSharedContext && !contextBelongsInLeftPanel && !activeDataTable ? (
                            <ReferenceContextCard
                              text={canonicalSharedContext}
                              title={canonicalSharedTitle || undefined}
                              accentBg={palette.tintBg}
                              accentText={palette.tintText}
                            />
                          ) : null}

                          {parsed.lead ? (
                            <p
                              className="text-[14.5px] font-normal text-[#52525B] mb-2 leading-[1.6]"
                              dangerouslySetInnerHTML={{ __html: formatMathHtml(parsed.lead) }}
                            />
                          ) : null}

                          {/* Tweak #3 & #7: Calm font-medium heading in soft charcoal #1F2328 (no harsh heavy contrast) */}
                          {parsed.prompt.trim() ? (
                            <h1
                              className={`${
                                !isSplitLayout
                                  ? 'text-[17.5px] sm:text-[19px] leading-[1.5]'
                                  : 'text-[16.5px] sm:text-[18px] leading-[1.5]'
                              } font-medium tracking-[-0.012em] text-[#1F2328] m-0`}
                              dangerouslySetInnerHTML={{ __html: formatMathHtml(parsed.prompt) }}
                            />
                          ) : null}

                          {!hasFigure && !activeDataTable && !contextBelongsInLeftPanel ? (
                            <GivenDataStrip items={canonicalGivenData} />
                          ) : null}

                          {activeExpressionBox ? (
                            <div className="mt-3 rounded-2xl bg-[#FAFAFB] border border-[#E4E4E7] px-4 py-2.5 overflow-x-auto mora-pg-hscroll">
                              <code className="font-mono text-[14.5px] text-[#27272A] whitespace-nowrap">
                                {activeExpressionBox}
                              </code>
                            </div>
                          ) : null}

                          {parsed.statements.length > 0
                            ? (() => {
                                const hasTallMath = parsed.statements.some((st) =>
                                  /\\(d?frac|int|sum|begin\{[pv]matrix\})/.test(st.text)
                                );
                                return (
                                  <div
                                    className={`mt-2.5 rounded-2xl bg-[#FAFAFB] border border-[#E4E4E7] px-3.5 ${
                                      hasTallMath ? 'py-2.5 space-y-2.5' : 'py-2 space-y-1'
                                    }`}
                                  >
                                    {parsed.statements.map((st) => (
                                      <div key={st.num} className="flex items-baseline gap-2.5">
                                        <span
                                          className="text-[12px] font-medium min-w-[24px] flex-shrink-0"
                                          style={{ color: palette.tintText }}
                                        >
                                          {st.num}
                                        </span>
                                        <span
                                          className="text-[14px] font-normal text-[#27272A] leading-[1.48] min-w-0"
                                          dangerouslySetInnerHTML={{ __html: formatMathHtml(st.text) }}
                                        />
                                      </div>
                                    ))}
                                  </div>
                                );
                              })()
                            : null}

                          {currentQ.pseudoTable ? (
                            <div className="mt-3 rounded-2xl border border-[#E4E4E7] overflow-hidden bg-white">
                              <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E4E4E7]">
                                {currentQ.pseudoTable.map((col) => (
                                  <div key={col.label} className="flex flex-col justify-between min-w-0">
                                    <pre className="px-3 py-2.5 font-mono text-[12.5px] leading-[1.52] tracking-[-0.01em] text-[#27272A] whitespace-pre overflow-x-auto mora-pg-hscroll bg-[#FBFBFB] flex-1 m-0">
                                      {col.code}
                                    </pre>
                                    <div className="py-1.5 text-center text-[12.5px] font-medium text-[#3F3F46] bg-[#F4F4F5] border-t border-[#E4E4E7]">
                                      {col.label}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ) : null}
                        </div>

                        {/* STRUCTURED SUB-PARTS OR MCQ OPTION CARDS */}
                        {isStructuredQ ? (
                          <div className="space-y-3.5">
                            <StructuredSubPartsList
                              subParts={currentQ.subParts || []}
                              palette={palette}
                              alreadyDisplayedDiagramIds={panelDiagramIds}
                              onOpenLightbox={setLightboxFigure}
                              compactTop={!parsed.prompt.trim() && !parsed.lead && !activeExpressionBox && parsed.statements.length === 0}
                            />

                            <div className="rounded-2xl bg-[#FAFAFB] border border-[#E4E4E7] p-3.5 space-y-2">
                              <label
                                htmlFor={`scratchpad-${qKey}`}
                                className="block text-[11px] font-medium uppercase tracking-[0.06em] text-[#71717A]"
                              >
                                Working / Answer Notes (Optional)
                              </label>
                              <textarea
                                id={`scratchpad-${qKey}`}
                                value={structuredNotes[qKey] || ''}
                                onChange={(e) => setStructuredNotes((prev) => ({ ...prev, [qKey]: e.target.value }))}
                                rows={3}
                                placeholder="Write your working steps, key formulas, or final numeric answers before revealing the marking scheme..."
                                className="w-full rounded-xl bg-white border border-[#E4E4E7] focus:border-[#71717A] focus:outline-none px-3.5 py-2.5 text-sm text-[#27272A] resize-y"
                              />
                            </div>

                            {answerChecked ? (
                              <div className="pt-1 text-xs font-medium text-[#4338CA]">
                                Marking scheme opened in Januda Ayya. Review each step and move on when ready.
                              </div>
                            ) : null}
                          </div>
                        ) : (
                          <>
                            <div
                              className={getPracticeOptionGridClass(
                                currentQ.opts,
                                isSplitLayout,
                                Boolean(
                                  parsed.statements.length > 0 ||
                                    activeExpressionBox ||
                                    (canonicalSharedContext && !activeDataTable && !contextBelongsInLeftPanel)
                                ),
                                hasCurrentOptDiagrams
                              )}
                            >
                              {currentQ.opts.map((optText, optIdx) => {
                                const letter = String.fromCharCode(65 + optIdx);
                                const isSelected = selectedChoice === optIdx;
                                const isCorrectOpt = optIdx === currentQ.ans;
                                const optDiag = currentQ.optDiagrams?.[optIdx] || null;

                                let cardCls = 'bg-white border-[#E4E4E7] hover:border-[#A1A1AA]';
                                let badgeCls = 'bg-[#F4F4F5] text-[#52525B] border-[#E4E4E7]';

                                if (answerChecked && isCorrectOpt) {
                                  cardCls = 'bg-[#ECFDF3] border-[#22C55E]';
                                  badgeCls = 'bg-[#16A34A] text-white border-[#16A34A]';
                                } else if (answerChecked && isSelected && !isCorrectOpt) {
                                  cardCls = 'bg-[#FEFCE8] border-[#EAB308]';
                                  badgeCls = 'bg-[#EAB308] text-[#27272A] border-[#EAB308]';
                                } else if (isSelected) {
                                  cardCls = 'bg-[#EFF6FF] border-[#3B82F6] ring-1 ring-inset ring-[#3B82F6]';
                                  badgeCls = 'bg-[#2563EB] text-white border-[#2563EB]';
                                }

                                // Tweak #4: Zero hint subtext on visual diagram options!
                                if (optDiag) {
                                  return (
                                    <button
                                      key={optIdx}
                                      type="button"
                                      aria-label={`Option ${letter}`}
                                      onClick={() => handleSelectChoiceForKey(qKey, optIdx, true)}
                                      className={`w-full text-left p-2.5 rounded-2xl border-[1.5px] flex flex-col gap-2 transition-all cursor-pointer ${cardCls}`}
                                    >
                                      <div className="flex items-center justify-between gap-2 w-full">
                                        <span
                                          className={`w-6 h-6 rounded-md text-xs border font-medium flex items-center justify-center flex-shrink-0 ${badgeCls}`}
                                        >
                                          {letter}
                                        </span>
                                        <span
                                          role="button"
                                          tabIndex={0}
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            setLightboxFigure({
                                              diagram: optDiag,
                                              label: `${currentQNumber} · Option ${letter}`
                                            });
                                          }}
                                          onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === ' ') {
                                              e.stopPropagation();
                                              e.preventDefault();
                                              setLightboxFigure({
                                                diagram: optDiag,
                                                label: `${currentQNumber} · Option ${letter}`
                                              });
                                            }
                                          }}
                                          title="Zoom option figure"
                                          className="w-6 h-6 rounded-full bg-white border border-[#E4E4E7] hover:border-[#71717A] flex items-center justify-center text-[#71717A] flex-shrink-0"
                                        >
                                          <Maximize2 className="w-3 h-3" />
                                        </span>
                                      </div>
                                      <div className="w-full rounded-xl bg-white border border-[#F4F4F5] p-2 flex items-center justify-center">
                                        <PaperDiagram id={optDiag} size="option" />
                                      </div>
                                    </button>
                                  );
                                }

                                return (
                                  <button
                                    key={optIdx}
                                    type="button"
                                    onClick={() => handleSelectChoiceForKey(qKey, optIdx, true)}
                                    className={`w-full text-left px-3.5 ${
                                      isSplitLayout && parsed.statements.length > 0 && currentQ.opts.length >= 5
                                        ? 'py-1.5'
                                        : !isSplitLayout && currentQ.opts.length <= 4
                                          ? 'py-3'
                                          : 'py-2.5'
                                    } rounded-2xl border-[1.5px] flex items-center justify-between gap-3 transition-all cursor-pointer ${cardCls}`}
                                  >
                                    <div className="flex items-center gap-3 min-w-0">
                                      <span
                                        className={`${
                                          !isSplitLayout ? 'w-7 h-7 rounded-lg text-[12.5px]' : 'w-7 h-7 rounded-lg text-xs'
                                        } border font-medium flex items-center justify-center flex-shrink-0 ${badgeCls}`}
                                      >
                                        {letter}
                                      </span>
                                      <span
                                        className="text-[14.5px] font-normal text-[#27272A] leading-[1.48] min-w-0"
                                        dangerouslySetInnerHTML={{ __html: formatMathHtml(optText) }}
                                      />
                                    </div>
                                    {answerChecked && isCorrectOpt ? (
                                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#166534] flex-shrink-0">
                                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                                        <span>Correct</span>
                                      </span>
                                    ) : null}
                                    {answerChecked && isSelected && !isCorrectOpt ? (
                                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#854D0E] flex-shrink-0">
                                        <X className="w-3.5 h-3.5 stroke-[2.5]" />
                                        <span>Incorrect</span>
                                      </span>
                                    ) : null}
                                  </button>
                                );
                              })}
                            </div>

                            {answerChecked ? (
                              <div className="pt-2 text-xs font-medium">
                                {isCorrect ? (
                                  <span className="text-[#166534]">Correct! Great job.</span>
                                ) : (
                                  <span className="text-[#854D0E]">
                                    Not quite. Open Januda Ayya for the step-by-step explanation.
                                  </span>
                                )}
                              </div>
                            ) : null}
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* BOTTOM PRACTICE ACTION BAR (Tweak #1 & #5: Real Mora buttons, zero neon green, styled Explanation pill) */}
                  <div className="mt-3 pt-3 border-t border-[#EFEFF1] flex flex-wrap items-center justify-center gap-3 flex-shrink-0">
                    {!answerChecked ? (
                      <>
                        <button
                          type="button"
                          onClick={() => handleRequestHint(hintStep === 0 ? 1 : hintStep)}
                          className={`min-h-[44px] px-5 py-2.5 rounded-[54px] text-sm font-medium inline-flex items-center gap-2 ${
                            hintStep > 0 ? MORA_HINT_BTN_ACTIVE : MORA_HINT_BTN_IDLE
                          }`}
                        >
                          <Lightbulb className="w-4 h-4 text-[#C98A09]" />
                          <span>{hintStep > 0 ? `Hint (${hintStep}/3)` : 'Hint'}</span>
                        </button>

                        {isStructuredQ ? (
                          <button
                            type="button"
                            onClick={() => {
                              playQuizSound('correct', soundMuted, audioCtxRef);
                              setStructuredReviewed((prev) => ({ ...prev, [qKey]: true }));
                              setActiveExplainItem({
                                label: currentQNumber,
                                prompt: parsed.prompt,
                                exp: currentQ.exp,
                                correctLetter: 'Marking Scheme',
                                isCorrect: true,
                                isStructured: true
                              });
                              setHelpWithMode('Current question');
                              setTutorOpen(true);
                            }}
                            className={`min-h-[44px] min-w-[180px] px-8 py-2.5 rounded-[54px] font-medium text-[14.5px] ${MORA_PRIMARY_BTN}`}
                          >
                            Reveal Solution
                          </button>
                        ) : (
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
                            className={`min-h-[44px] min-w-[168px] px-9 py-2.5 rounded-[54px] font-medium text-[14.5px] ${
                              selectedChoice !== null && selectedChoice !== undefined
                                ? MORA_PRIMARY_BTN
                                : MORA_DISABLED_BTN
                            }`}
                          >
                            Check
                          </button>
                        )}
                      </>
                    ) : (
                      <div className="flex flex-wrap items-center justify-center gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            setActiveExplainItem({
                              label: currentQNumber,
                              prompt: parsed.prompt,
                              exp: currentQ.exp,
                              correctLetter,
                              isCorrect,
                              isStructured: isStructuredQ
                            });
                            setHelpWithMode('Current question');
                            setTutorOpen(true);
                          }}
                          className={`min-h-[44px] px-5 py-2.5 rounded-[54px] text-sm font-medium inline-flex items-center gap-2 ${MORA_EXPLAIN_BTN}`}
                        >
                          <Sparkles className="w-4 h-4 text-[#7C3AED]" />
                          <span>{isStructuredQ ? 'Marking Scheme' : 'Explanation'}</span>
                        </button>

                        {!isStructuredQ && !isCorrect ? (
                          <button
                            type="button"
                            onClick={() => {
                              setAnswersMap((prev) => ({
                                ...prev,
                                [qKey]: { choice: null, checked: false }
                              }));
                              setActiveExplainItem(null);
                            }}
                            className="min-h-[44px] px-5 py-2.5 rounded-[54px] bg-[#FFFBEB] hover:bg-[#FEF3C7] border-[1.5px] border-[#FDE047] text-[#854D0E] font-medium text-sm inline-flex items-center gap-2 cursor-pointer transition-colors"
                          >
                            <RotateCcw className="w-4 h-4" />
                            <span>Try again</span>
                          </button>
                        ) : null}

                        <button
                          type="button"
                          onClick={() => {
                            playQuizSound('navNext', soundMuted, audioCtxRef);
                            if (safeProblemIdx < activeBank.length - 1) {
                              navigatePractice(safeProblemIdx + 1);
                            } else {
                              requestFinishPractice();
                            }
                          }}
                          className={`min-h-[44px] px-8 py-2.5 rounded-[54px] font-medium text-sm inline-flex items-center gap-2 ${MORA_PRIMARY_BTN}`}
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

          {/* RIGHT DOCKED JANUDA AYYA PANEL (Hints + Explanations / Marking Schemes live here) */}
          <aside
            aria-hidden={!tutorOpen}
            className={`flex-shrink-0 bg-white border-l border-[#E4E4E7] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] overflow-hidden ${
              tutorOpen
                ? 'w-full lg:w-[370px] xl:w-[410px] opacity-100 translate-x-0 pointer-events-auto'
                : 'w-0 opacity-0 translate-x-6 pointer-events-none border-l-0'
            }`}
          >
            <div className="w-full lg:w-[370px] xl:w-[410px] h-full flex flex-col">
              <div className="px-4 py-3 border-b border-[#EFEFF1] flex items-center justify-between gap-2 flex-shrink-0">
                <div className="flex items-center gap-2.5 min-w-0">
                  <img src={janudaMascotUrl} alt="Januda Ayya" className="w-9 h-9 object-contain flex-shrink-0" />
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-[#1F2328] leading-tight truncate">Januda Ayya</div>
                    <div className="text-[11px] text-[#6D28D9] font-medium">Hints &amp; Explanations</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setTutorOpen(false)}
                  aria-label="Close Januda Ayya"
                  className="w-8 h-8 rounded-full border border-[#E4E4E7] hover:border-[#A1A1AA] text-[#52525B] flex items-center justify-center cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 min-h-0 overflow-y-auto px-4 py-4 space-y-3.5 bg-[#FAFAFB]">
                {tutorMessages.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.role === 'student' ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className={`max-w-[90%] rounded-[18px] px-3.5 py-2.5 text-[13px] leading-[1.6] ${
                        msg.role === 'student'
                          ? 'bg-[#191919] text-white rounded-br-sm'
                          : 'bg-white border border-[#E4E4E7] text-[#27272A] rounded-bl-sm'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}

                {/* Progressive Hint Card (with full KaTeX support) */}
                {sessionMode === 'practice' && hintStep > 0 ? (
                  <div className="rounded-[20px] rounded-bl-md bg-[#FFFDF4] border border-[#F1DD9E] p-4 space-y-2.5">
                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#F5E9C2]">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.05em] text-[#854D0E]">
                        <Lightbulb className="w-3.5 h-3.5 text-[#C98A09]" />
                        <span>Hint {hintStep} of 3</span>
                      </span>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3].map((step) => (
                          <span
                            key={step}
                            className={`h-1.5 rounded-full transition-all ${
                              step <= hintStep ? 'w-3.5 bg-[#CA8A04]' : 'w-1.5 bg-[#F3E2A9]'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    {hintLoading ? (
                      <div className="space-y-1 py-1">
                        <div className="inline-flex items-center gap-2 text-xs font-medium text-[#854D0E]">
                          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                          <span>Thinking of hint {hintStep} of 3...</span>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-2.5">
                        {currentHints.slice(0, hintStep).map((clue, cIdx) => (
                          <div
                            key={cIdx}
                            className={`text-[13px] leading-[1.62] ${
                              cIdx === hintStep - 1
                                ? 'text-[#27272A] font-normal'
                                : 'text-[#71717A] pb-2 border-b border-[#F5E9C2]'
                            }`}
                            dangerouslySetInnerHTML={{ __html: formatMathHtml(clue) }}
                          />
                        ))}

                        <div className="pt-2 border-t border-[#F5E9C2] flex items-center justify-between gap-2">
                          <span className="text-[11px] text-[#71717A]">
                            {hintStep < 3 ? 'Need another nudge?' : 'All 3 clues revealed'}
                          </span>
                          {hintStep < 3 ? (
                            <button
                              type="button"
                              onClick={() => handleRequestHint(hintStep + 1)}
                              className="px-3 py-1 rounded-[54px] bg-[#FEF3C7] hover:bg-[#FDE68A] border border-[#EED89A] text-[11px] font-medium text-[#854D0E] cursor-pointer"
                            >
                              Next hint →
                            </button>
                          ) : null}
                        </div>
                      </div>
                    )}
                  </div>
                ) : null}

                {/* Explanation / Marking Scheme Card */}
                {activeExplainItem ? (
                  <div className="rounded-[20px] rounded-bl-md bg-[#F7F9FF] border border-[#DBEAFE] p-4 space-y-2.5">
                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#DBEAFE]">
                      <span className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#1E40AF]">
                        {activeExplainItem.label} {activeExplainItem.isStructured ? 'Marking Scheme' : 'Explanation'}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-[54px] bg-[#ECFDF3] text-[#166534] text-[11px] font-medium">
                        {activeExplainItem.isStructured ? 'Worked Solution' : `Correct: ${activeExplainItem.correctLetter}`}
                      </span>
                    </div>
                    <div
                      className="text-[13.5px] text-[#27272A] leading-[1.68] [&_code]:bg-white [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded-md [&_code]:border [&_code]:border-[#E4E4E7] [&_code]:font-mono [&_code]:text-[0.9em]"
                      dangerouslySetInnerHTML={{ __html: formatMathHtml(activeExplainItem.exp) }}
                    />
                  </div>
                ) : null}
              </div>

              {/* Composer */}
              <div className="px-4 pt-3 pb-3.5 border-t border-[#EFEFF1] bg-white flex-shrink-0 space-y-2.5">
                <form
                  onSubmit={handleTutorSubmit}
                  className="flex items-center gap-2 bg-[#FAFAFB] border border-[#E4E4E7] focus-within:border-[#A78BFA] focus-within:bg-white rounded-[54px] pl-4 pr-1.5 py-1.5 transition-all"
                >
                  <input
                    type="text"
                    value={tutorInput}
                    onChange={(e) => setTutorInput(e.target.value)}
                    placeholder={helpWithMode === 'Get a hint' ? 'Ask for another clue...' : 'Ask Januda Ayya anything...'}
                    className="flex-1 bg-transparent focus:outline-none text-[13px] text-[#27272A] placeholder:text-[#A1A1AA]"
                  />
                  <button
                    type="submit"
                    aria-label="Send"
                    className="w-8 h-8 rounded-full bg-[#191919] hover:bg-[#2E2E32] text-white flex items-center justify-center cursor-pointer flex-shrink-0"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                </form>

                <div className="flex items-center justify-between px-1 relative">
                  <span className="text-[11.5px] font-normal text-[#71717A]">Help with</span>
                  <button
                    type="button"
                    onClick={() => setShowHelpMenu((o) => !o)}
                    className="px-3 py-1 rounded-[54px] bg-[#FAFAFB] hover:bg-[#F4F4F5] border border-[#E4E4E7] text-[11.5px] font-medium text-[#3F3F46] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>{helpWithMode}</span>
                    <ChevronDown className="w-3 h-3 text-[#71717A]" />
                  </button>
                  {showHelpMenu ? (
                    <div className="absolute bottom-full right-0 mb-1.5 w-44 rounded-2xl bg-white border border-[#E4E4E7] shadow-lg p-1 z-40">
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
                            helpWithMode === opt ? 'bg-[#F4F0FF] text-[#5B21B6]' : 'text-[#27272A] hover:bg-[#FAFAFB]'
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
                label: currentQNumber,
                prompt: parsed.prompt,
                exp: currentQ.exp,
                correctLetter,
                isCorrect,
                isStructured: isStructuredQ
              });
            }
            setTutorOpen(true);
          }}
          title="Ask Januda Ayya"
          aria-label="Ask Januda Ayya"
          className={`fixed mora-pg-mascot-fab z-40 transition-[opacity,transform] duration-300 ease-out cursor-pointer bg-transparent border-0 p-0 ${
            showFloatingMascot
              ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto hover:-translate-y-1'
              : 'opacity-0 scale-90 translate-y-2 pointer-events-none'
          }`}
        >
          <img
            src={janudaMascotUrl}
            alt="Januda Ayya"
            className="w-11 h-11 sm:w-16 sm:h-16 object-contain drop-shadow-md"
          />
        </button>

        {/* CLICK-ANYWHERE LIGHTBOX MODAL */}
        {lightboxFigure ? (
          <div
            onClick={() => setLightboxFigure(null)}
            className="fixed inset-0 z-50 bg-[#18181B]/50 backdrop-blur-xs flex items-center justify-center p-4 cursor-zoom-out"
          >
            <div className="bg-white w-full max-w-4xl rounded-[28px] border border-[#E4E4E7] p-6 shadow-2xl mora-modal-pop cursor-zoom-out">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-base font-medium text-[#1F2328] m-0">{lightboxFigure.label}</h3>
                  <p className="text-xs text-[#71717A] m-0 mt-0.5">Click anywhere to close</p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxFigure(null)}
                  aria-label="Close figure"
                  className="w-9 h-9 rounded-full border border-[#E4E4E7] hover:border-[#A1A1AA] text-[#52525B] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="bg-[#FAFAFB] rounded-2xl p-6 flex items-center justify-center">
                <PaperDiagram id={lightboxFigure.diagram} size="large" />
              </div>
            </div>
          </div>
        ) : null}

        {/* PAUSED OVERLAY */}
        {isPaused ? (
          <div className="fixed inset-0 z-50 bg-white/85 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white max-w-sm w-full rounded-[28px] border border-[#E4E4E7] p-8 text-center shadow-xl mora-modal-pop">
              <h3 className="text-xl font-medium text-[#1F2328] mb-1.5 mt-0">Session paused</h3>
              <p className="text-xs text-[#71717A] mb-6">Timer stopped at {formatTimer(elapsedSeconds)}.</p>
              <button
                type="button"
                onClick={() => {
                  playQuizSound('resume', soundMuted, audioCtxRef);
                  setIsPaused(false);
                }}
                className={`w-full py-3 rounded-[54px] font-medium text-sm ${MORA_PRIMARY_BTN}`}
              >
                Resume
              </button>
            </div>
          </div>
        ) : null}

        {/* SKIPPED QUESTIONS WARNING MODAL */}
        {skippedWarningModal ? (
          <div className="fixed inset-0 z-50 bg-[#18181B]/35 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-sm rounded-[28px] border border-[#E4E4E7] p-7 text-center shadow-2xl mora-modal-pop">
              <h3 className="text-xl font-medium text-[#1F2328] mb-1.5 mt-0">
                {skippedWarningModal.count} unanswered {skippedWarningModal.count === 1 ? 'question' : 'questions'}
              </h3>
              <p className="text-xs text-[#52525B] mb-6 leading-relaxed">
                You skipped {skippedWarningModal.count} {skippedWarningModal.count === 1 ? 'question' : 'questions'} in
                this paper. Submit anyway or go back to answer them?
              </p>
              <button
                type="button"
                onClick={() => {
                  playQuizSound('promptCancel', soundMuted, audioCtxRef);
                  setSkippedWarningModal(null);
                }}
                className={`w-full py-3 rounded-[54px] font-medium text-sm mb-2.5 ${MORA_PRIMARY_BTN}`}
              >
                Keep answering
              </button>
              <button
                type="button"
                onClick={() => {
                  const target = skippedWarningModal.target;
                  playQuizSound('promptConfirm', soundMuted, audioCtxRef);
                  setSkippedWarningModal(null);
                  if (target === 'exam') {
                    setExamSubmitted(true);
                    playQuizSound('correct', soundMuted, audioCtxRef);
                    examSuppressSnapUntilRef.current = Date.now() + 700;
                    if (examScrollRef.current) examScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
                  } else {
                    setPracticeFinishedSummary(true);
                  }
                }}
                className="w-full py-2.5 rounded-[54px] text-[#B91C1C] hover:bg-[#FEF2F2] font-medium text-sm cursor-pointer transition-colors"
              >
                Submit anyway
              </button>
            </div>
          </div>
        ) : null}

        {/* EXIT / SWITCH PAPER MODAL */}
        {confirmExitModal ? (
          <div className="fixed inset-0 z-50 bg-[#18181B]/35 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-sm rounded-[28px] border border-[#E4E4E7] p-7 text-center shadow-2xl mora-modal-pop">
              <h3 className="text-xl font-medium text-[#1F2328] mb-1.5 mt-0">Switch exam paper?</h3>
              <p className="text-xs text-[#52525B] mb-6">
                Return to the Quiz Preview Playground dashboard to open any of the {totals.papers} Semester 1 papers (
                {totals.totalQuestions} questions).
              </p>
              <button
                type="button"
                onClick={() => {
                  playQuizSound('promptCancel', soundMuted, audioCtxRef);
                  setConfirmExitModal(false);
                }}
                className={`w-full py-3 rounded-[54px] font-medium text-sm mb-2.5 ${MORA_PRIMARY_BTN}`}
              >
                Keep previewing
              </button>
              <button
                type="button"
                onClick={() => {
                  playQuizSound('promptConfirm', soundMuted, audioCtxRef);
                  setConfirmExitModal(false);
                  setStudySession(null);
                }}
                className="w-full py-2.5 rounded-[54px] text-[#B91C1C] hover:bg-[#FEF2F2] font-medium text-sm cursor-pointer transition-colors"
              >
                All {totals.papers} Papers
              </button>
            </div>
          </div>
        ) : null}
      </div>
    );
  }

  // ============================================================================
  // QUIZ PREVIEW PLAYGROUND DASHBOARD (ALL 6 MODULES · 8 PAPERS · 4 CALM BUTTON STYLES)
  // ============================================================================
  const renderModularPracticeButton = (subj: PlaygroundSubject, paper: PlaygroundPaper) => {
    const pal = getModulePalette(subj.id);
    if (moduleBtnStyle === 'soft-tint') {
      return (
        <button
          type="button"
          onClick={() => launchStudySession(subj, paper, 'practice')}
          style={{
            backgroundColor: pal.tintBg,
            color: pal.tintText,
            borderColor: pal.tintBorder
          }}
          className="flex-1 py-2 px-3 rounded-[54px] border text-xs font-medium hover:brightness-[0.97] transition-all cursor-pointer"
        >
          Practice
        </button>
      );
    }
    if (moduleBtnStyle === 'muted-deep') {
      return (
        <button
          type="button"
          onClick={() => launchStudySession(subj, paper, 'practice')}
          style={{ backgroundColor: pal.deepSolid }}
          className="flex-1 py-2 px-3 rounded-[54px] text-white/95 text-xs font-medium hover:opacity-92 transition-opacity cursor-pointer"
        >
          Practice
        </button>
      );
    }
    if (moduleBtnStyle === 'neutral-dot') {
      return (
        <button
          type="button"
          onClick={() => launchStudySession(subj, paper, 'practice')}
          className="flex-1 py-2 px-3 rounded-[54px] bg-white hover:bg-[#F4F4F5] border border-[#E4E4E7] text-[#27272A] text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: pal.dot }} />
          <span>Practice</span>
        </button>
      );
    }
    // hairline
    return (
      <button
        type="button"
        onClick={() => launchStudySession(subj, paper, 'practice')}
        style={{
          color: pal.tintText,
          borderColor: pal.tintBorder
        }}
        className="flex-1 py-2 px-3 rounded-[54px] bg-white hover:bg-[#FAFAFB] border text-xs font-medium transition-colors cursor-pointer"
      >
        Practice
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-[#FAFAFB] text-[#27272A] antialiased pb-20 mora-pg-calm">
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#EFEFF1]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 min-h-16 py-2.5 flex items-center justify-between gap-2.5 sm:gap-4">
          <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
            <img src={moraCrestUrl} alt="Mora" className="w-7 h-7 sm:w-8 sm:h-8 object-contain flex-shrink-0" />
            <span className="text-[15px] sm:text-lg font-semibold tracking-tight text-[#1F2328] truncate">
              <span className="sm:hidden">Mora Playground</span>
              <span className="hidden sm:inline">Mora · Quiz Preview Playground</span>
            </span>
          </div>
          <span className="px-2.5 sm:px-3.5 py-1 rounded-[54px] bg-[#ECFDF3] border border-[#BDECCF] text-[#166534] text-[11px] sm:text-xs font-medium whitespace-nowrap flex-shrink-0">
            {totals.papers} Papers · {totals.totalQuestions} Qs
          </span>
        </div>
      </header>

      <main className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-9 space-y-7">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-[26px] sm:text-[30px] font-medium tracking-[-0.02em] text-[#1F2328] m-0">
              Semester 1 Past &amp; Model Papers Studio
            </h1>
            <p className="text-sm text-[#52525B] mt-1.5 max-w-2xl leading-relaxed">
              All {totals.papers} uploaded UoM Engineering Semester 1 papers ({totals.totalMcqs} MCQs +{' '}
              {totals.totalStructured} Structured questions, 56 vector diagrams, KaTeX &amp; Januda Ayya explanations).
            </p>
          </div>

          {/* Live Modular Color Button Style Explorer (4 calm glare-free styles) */}
          <div className="flex flex-col items-start sm:items-end gap-1.5">
            <span className="text-[11px] font-medium text-[#71717A] uppercase tracking-[0.05em]">
              Module Button Style
            </span>
            <div className="inline-flex flex-wrap items-center bg-[#EFEFF1] p-0.5 rounded-full border border-[#E4E4E7]">
              {(
                [
                  { id: 'soft-tint', label: 'Soft Tint' },
                  { id: 'muted-deep', label: 'Muted Deep' },
                  { id: 'neutral-dot', label: 'Neutral + Dot' },
                  { id: 'hairline', label: 'Hairline' }
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setModuleBtnStyle(opt.id)}
                  className={`px-3 py-1 rounded-full text-[11.5px] font-medium transition-all cursor-pointer whitespace-nowrap ${
                    moduleBtnStyle === opt.id
                      ? 'bg-white text-[#1F2328] shadow-[0_1px_2px_rgba(0,0,0,0.06)]'
                      : 'text-[#52525B] hover:text-[#1F2328]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PLAYGROUND_SUBJECTS.map((subj) => {
            const pal = getModulePalette(subj.id);
            const subjTotal = subj.papers.reduce((sum, p) => sum + (PLAYGROUND_BANK[p.id] || []).length, 0);
            return (
              <div
                key={subj.id}
                className="rounded-[24px] bg-white border border-[#E4E4E7] hover:border-[#A1A1AA] p-5 sm:p-6 flex flex-col justify-between gap-5 transition-colors"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center gap-3.5">
                    <div
                      className="w-11 h-11 rounded-2xl flex items-center justify-center border flex-shrink-0"
                      style={{ backgroundColor: pal.tintBg, borderColor: pal.tintBorder }}
                    >
                      <SubjectIcon id={subj.id} className="w-5 h-5" style={{ color: pal.tintText }} />
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-[15.5px] font-medium text-[#1F2328] truncate m-0">{subj.name}</h2>
                      <div className="text-xs font-mono text-[#71717A]">
                        {subj.code} · {subj.papers.length} {subj.papers.length === 1 ? 'paper' : 'papers'} · {subjTotal}{' '}
                        Qs
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-[#52525B] leading-relaxed m-0">{subj.subtitle}</p>
                </div>

                <div className="space-y-2.5 pt-1">
                  {subj.papers.map((paper) => {
                    const qs = PLAYGROUND_BANK[paper.id] || [];
                    return (
                      <div
                        key={paper.id}
                        className="rounded-2xl bg-[#FAFAFB] border border-[#EFEFF1] p-3.5 space-y-2.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="text-xs font-medium text-[#1F2328] leading-snug">{paper.batch}</div>
                            <div className="text-[11px] text-[#71717A] mt-0.5">
                              {paper.sectionSummary || `${qs.length} Questions`} · {paper.duration}
                            </div>
                          </div>
                          <span
                            className="px-2 py-0.5 rounded-full border text-[10.5px] font-medium tabular-nums flex-shrink-0"
                            style={{
                              backgroundColor: pal.tintBg,
                              color: pal.tintText,
                              borderColor: pal.tintBorder
                            }}
                          >
                            {qs.length} Qs
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          {renderModularPracticeButton(subj, paper)}
                          <button
                            type="button"
                            onClick={() => launchStudySession(subj, paper, 'exam')}
                            className={`flex-1 py-2 px-3 rounded-[54px] text-xs font-medium ${MORA_PRIMARY_BTN}`}
                          >
                            Exam Mode
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
