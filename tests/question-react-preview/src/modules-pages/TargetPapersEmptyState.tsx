import React from 'react';
import { ArrowRight, BookOpen, Clock, FileText, SlidersHorizontal } from 'lucide-react';

export interface TargetPapersEmptyTheme {
  name: string;
  topics: number;
  papers: number;
  accent: string;
  accentDark: string;
  accentSoft: string;
  accentBorder: string;
}

export interface TargetPapersEmptyStateProps {
  theme: TargetPapersEmptyTheme;
  hasPastPapers?: boolean;
  hasMixedPractice?: boolean;
  onGoToPastPapers?: () => void;
  onOpenMixedPractice?: () => void;
}

const TargetPaperDraftingArt: React.FC<{ theme: TargetPapersEmptyTheme }> = ({ theme }) => (
  <svg
    viewBox="0 0 248 136"
    className="w-[228px] sm:w-[248px] h-[126px] sm:h-[136px] overflow-visible select-none"
    fill="none"
    aria-hidden="true"
  >
    {/* Subtle Architectural Drafting Orbit & Cardinal Ticks */}
    <ellipse
      cx="124"
      cy="72"
      rx="92"
      ry="44"
      stroke={theme.accent}
      strokeOpacity="0.18"
      strokeWidth="1.3"
      strokeDasharray="5 6"
    />
    <ellipse
      cx="124"
      cy="72"
      rx="64"
      ry="31"
      fill={theme.accentSoft}
      fillOpacity="0.85"
      stroke={theme.accent}
      strokeOpacity="0.24"
      strokeWidth="1.2"
    />
    {/* Precision Cardinal Crosshair Ticks */}
    <line x1="25" y1="72" x2="36" y2="72" stroke={theme.accent} strokeOpacity="0.38" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="212" y1="72" x2="223" y2="72" stroke={theme.accent} strokeOpacity="0.38" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="124" y1="21" x2="124" y2="28" stroke={theme.accent} strokeOpacity="0.38" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="124" y1="116" x2="124" y2="123" stroke={theme.accent} strokeOpacity="0.38" strokeWidth="1.5" strokeLinecap="round" />

    {/* Left Ghosted Topic Card (Quiet Staggered Vertical Breath) */}
    <g className="tp-svg-part tp-left-hover">
      <g className="tp-svg-part tp-breath-left">
        <rect
          x="38"
          y="42"
          width="46"
          height="58"
          rx="11"
          transform="rotate(-9 61 71)"
          fill="#FFFFFF"
          stroke={theme.accentBorder}
          strokeWidth="1.5"
        />
        <circle
          cx="58"
          cy="60"
          r="5.5"
          fill={theme.accentSoft}
          stroke={theme.accent}
          strokeWidth="1.4"
        />
        <line x1="48" y1="74" x2="70" y2="70.5" stroke="#140404" strokeOpacity="0.18" strokeWidth="2" strokeLinecap="round" />
        <line x1="50" y1="81" x2="64" y2="78.8" stroke="#140404" strokeOpacity="0.11" strokeWidth="2" strokeLinecap="round" />
      </g>
    </g>

    {/* Right Ghosted Syllabus Card (Quiet Staggered Vertical Breath) */}
    <g className="tp-svg-part tp-right-hover">
      <g className="tp-svg-part tp-breath-right">
        <rect
          x="164"
          y="42"
          width="46"
          height="58"
          rx="11"
          transform="rotate(9 187 71)"
          fill="#FFFFFF"
          stroke={theme.accentBorder}
          strokeWidth="1.5"
        />
        <polygon
          points="189,54 195.5,65 182.5,65"
          fill={theme.accentSoft}
          stroke={theme.accent}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <line x1="178" y1="72" x2="199" y2="75.5" stroke="#140404" strokeOpacity="0.18" strokeWidth="2" strokeLinecap="round" />
        <line x1="181" y1="79" x2="194" y2="81.2" stroke="#140404" strokeOpacity="0.11" strokeWidth="2" strokeLinecap="round" />
      </g>
    </g>

    {/* Center Focal Target Paper Blueprint Sheet */}
    <g className="tp-svg-part tp-center-hover">
      <g className="tp-svg-part tp-breath-center">
        <ellipse cx="124" cy="111" rx="34" ry="5" fill="#140404" fillOpacity="0.06" />

        <path
          d="M92 31 C92 25.5 96.5 21 102 21 H139 L156 38 V96 C156 101.5 151.5 106 146 106 H102 C96.5 106 92 101.5 92 96 Z"
          fill="#FFFFFF"
          stroke={theme.accent}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M139 21 V32 C139 35.3 141.7 38 145 38 H156"
          fill={theme.accentSoft}
          stroke={theme.accent}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />

        <g className="tp-svg-part tp-reticle">
          <circle
            cx="124"
            cy="58"
            r="16"
            fill={theme.accentSoft}
            stroke={theme.accent}
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
          <circle cx="124" cy="58" r="9.5" fill="#FFFFFF" stroke={theme.accent} strokeWidth="1.6" />
          <circle cx="124" cy="58" r="3.6" fill={theme.accentDark} />
        </g>

        <line x1="106" y1="84" x2="142" y2="84" stroke="#140404" strokeOpacity="0.24" strokeWidth="2.1" strokeLinecap="round" />
        <line x1="112" y1="92" x2="136" y2="92" stroke="#140404" strokeOpacity="0.13" strokeWidth="2.1" strokeLinecap="round" />
      </g>
    </g>

    {/* Subtle Architectural Corner Dots */}
    <circle cx="62" cy="28" r="2.2" fill={theme.accent} fillOpacity="0.45" />
    <circle cx="188" cy="28" r="2.2" fill={theme.accent} fillOpacity="0.45" />
    <circle cx="195" cy="108" r="1.8" fill={theme.accent} fillOpacity="0.32" />
    <circle cx="53" cy="108" r="1.8" fill={theme.accent} fillOpacity="0.32" />
  </svg>
);

export const TargetPapersEmptyState: React.FC<TargetPapersEmptyStateProps> = ({
  theme,
  hasPastPapers = true,
  hasMixedPractice = true,
  onGoToPastPapers,
  onOpenMixedPractice
}) => {
  const vars = {
    '--tp-accent': theme.accent,
    '--tp-dark': theme.accentDark,
    '--tp-soft': theme.accentSoft,
    '--tp-border': theme.accentBorder,
    borderColor: `${theme.accent}42`
  } as React.CSSProperties;

  const papersPhrase =
    theme.papers > 0
      ? `All ${theme.papers} past ${theme.papers === 1 ? 'paper' : 'papers'}`
      : '';
  const topicsPhrase =
    theme.topics > 0
      ? `${theme.topics} ${theme.topics === 1 ? 'topic' : 'topics'}`
      : '';
  const availabilitySentence =
    papersPhrase && topicsPhrase
      ? ` ${papersPhrase} and ${topicsPhrase} are ready to practise now.`
      : papersPhrase
        ? ` ${papersPhrase} ${theme.papers === 1 ? 'is' : 'are'} ready to practise now.`
        : topicsPhrase
          ? ` All ${topicsPhrase} are ready to practise now.`
          : '';

  return (
    <section
      aria-label={`No target papers available for ${theme.name}`}
      style={vars}
      className="tp-empty-card group w-full rounded-[24px] bg-white border-[1.5px] transition-colors duration-200 overflow-hidden mt-5"
    >
      {/* Main Centered Editorial Canvas */}
      <div className="px-6 sm:px-10 pt-8 pb-7 flex flex-col items-center text-center">
        {/* Bespoke Flat Geometric Illustration */}
        <div className="mb-3">
          <TargetPaperDraftingArt theme={theme} />
        </div>

        {/* Restrained Status Pill */}
        <div
          style={{
            backgroundColor: theme.accentSoft,
            borderColor: `${theme.accent}40`,
            color: theme.accentDark
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] font-semibold tracking-[0.02em] mb-3.5"
        >
          <span
            className="w-1.5 h-1.5 rounded-full flex-shrink-0"
            style={{ backgroundColor: theme.accent }}
          />
          <span>In preparation</span>
        </div>

        {/* Crisp Title & Professional Concise Copy */}
        <h2 className="text-[20px] sm:text-[21px] font-bold tracking-[-0.025em] text-[#140404] leading-snug">
          No target papers available yet
        </h2>

        <p className="mt-2 text-[13.5px] leading-[1.6] text-[rgba(0,0,0,0.58)] max-w-[390px]">
          Curated target papers for{' '}
          <span className="font-semibold text-[#140404]">{theme.name}</span> are
          being prepared.{availabilitySentence}
        </p>

        {/* Actions: Margin-Colored Primary (Solid Fill on Hover) + Calm Secondary */}
        {(hasPastPapers && onGoToPastPapers) || (hasMixedPractice && onOpenMixedPractice) ? (
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            {hasPastPapers && onGoToPastPapers ? (
              <button
                type="button"
                onClick={onGoToPastPapers}
                className="tp-primary-cta group/cta px-5 py-2.5 rounded-full border-[1.5px] text-[13px] font-semibold inline-flex items-center gap-2 transition-all duration-200 cursor-pointer"
              >
                <span>Go to Past Papers</span>
                <ArrowRight className="w-3.5 h-3.5 stroke-[2.4] transition-transform duration-200 group-hover/cta:translate-x-0.5" />
              </button>
            ) : null}

            {hasMixedPractice && onOpenMixedPractice ? (
              <button
                type="button"
                onClick={onOpenMixedPractice}
                className="px-4 py-2.5 rounded-full bg-white hover:bg-[#F7F7F9] border-[1.5px] border-[rgba(0,0,0,0.1)] hover:border-[rgba(0,0,0,0.24)] text-[#140404] text-[13px] font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 opacity-65" />
                <span>Mixed Practice</span>
              </button>
            ) : null}
          </div>
        ) : null}
      </div>

      {/* Subtle Hairline Spec Footer (Balances Height & Sets Clear Expectations) */}
      <div className="px-6 py-3.5 bg-[#FAFAFB] border-t border-[rgba(0,0,0,0.06)] flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11.5px] font-medium text-[rgba(0,0,0,0.5)]">
        <span className="inline-flex items-center gap-1.5">
          <FileText className="w-3.5 h-3.5" style={{ color: theme.accentDark }} />
          <span>Exam-weighted sets</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5" style={{ color: theme.accentDark }} />
          <span>Timed simulation</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <BookOpen className="w-3.5 h-3.5" style={{ color: theme.accentDark }} />
          <span>Official walkthroughs</span>
        </span>
      </div>
    </section>
  );
};
