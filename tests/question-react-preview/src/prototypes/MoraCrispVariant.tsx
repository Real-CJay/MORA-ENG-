import { useState, type CSSProperties } from 'react';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Compass,
  Cpu,
  Flag,
  Home,
  Layers,
  Lightbulb,
  Sigma,
  Sparkles,
  Wrench,
  Zap
} from 'lucide-react';
import moraCrestUrl from '../../../../assets/mora-design/v1/mora-crest.webp';
import mascotUrl from '../../../../assets/mascot/v1/mascot.svg';
import {
  SYNTHETIC_ACTIVITY,
  SYNTHETIC_MODULES,
  SYNTHETIC_SMART_PRIORITIES,
  SYNTHETIC_STUDENT,
  type ProtoScreen
} from './syntheticData';
import { EngineeringDiagram, KatexFormula } from './MathAndVisuals';
import { useProtoQuiz, type GenreFilter } from './useProtoQuiz';
import './mora-crisp.css';

interface VariantProps {
  screen: ProtoScreen;
  onScreenChange: (next: ProtoScreen) => void;
}

const LETTERS = ['A', 'B', 'C', 'D'];
const GENRE_FILTERS: { id: GenreFilter; label: string }[] = [
  { id: 'all', label: 'All 20' },
  { id: 'math', label: 'KaTeX Math' },
  { id: 'diagram', label: 'Diagrams' },
  { id: 'code', label: 'Code' },
  { id: 'multi', label: 'Multi-Select' },
  { id: 'numeric', label: 'Numeric' },
  { id: 'matching', label: 'Matching' }
];

function BulbArt() {
  return (
    <svg viewBox="0 0 100 100" width={38} height={38} aria-hidden="true">
      <g stroke="#FACC15" strokeWidth="3.5" strokeLinecap="round">
        <line x1="50" y1="4" x2="50" y2="14" />
        <line x1="26" y1="16" x2="33" y2="23" />
        <line x1="74" y1="16" x2="67" y2="23" />
        <line x1="12" y1="38" x2="22" y2="38" />
        <line x1="88" y1="38" x2="78" y2="38" />
        <line x1="20" y1="58" x2="28" y2="53" />
        <line x1="80" y1="58" x2="72" y2="53" />
      </g>
      <path d="M50 22 C30 22, 25 42, 35 57 C40 64, 40 72, 40 72 L60 72 C60 72, 60 64, 65 57 C75 42, 70 22, 50 22 Z" fill="#FACC15" />
      <path d="M40 32 C35 37, 35 47, 38 52" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
      <path d="M42 77 L58 77 M43 83 L57 83 M45 89 L55 89" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
      <path d="M47 93 C47 98, 53 98, 53 93 Z" fill="#1E293B" />
    </svg>
  );
}

function TargetArt() {
  return (
    <svg viewBox="0 0 100 100" width={38} height={38} aria-hidden="true">
      <circle cx="45" cy="55" r="40" fill="#EF4444" />
      <circle cx="45" cy="55" r="30" fill="#FFFFFF" />
      <circle cx="45" cy="55" r="20" fill="#EF4444" />
      <circle cx="45" cy="55" r="10" fill="#FFFFFF" />
      <circle cx="45" cy="55" r="4" fill="#EF4444" />
      <g transform="translate(45, 55) rotate(225)">
        <line x1="0" y1="0" x2="0" y2="12" stroke="#FBBF24" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M-4 10 L4 10 L5 35 L-5 35 Z" fill="#1F2937" />
        <path d="M0 30 C-18 30, -22 55, -5 48 C0 45, 0 35, 0 35 C0 35, 0 45, 5 48 C22 55, 18 30, 0 30 Z" fill="#FBBF24" />
      </g>
    </svg>
  );
}

function ModuleIcon({ id }: { id: string }) {
  if (id === 'math') return <Sigma size={28} strokeWidth={2.4} aria-hidden="true" />;
  if (id === 'mechanics') return <Wrench size={26} strokeWidth={2.2} aria-hidden="true" />;
  if (id === 'materials') return <Compass size={27} strokeWidth={2.2} aria-hidden="true" />;
  if (id === 'electrical') return <Cpu size={27} strokeWidth={2.2} aria-hidden="true" />;
  return <Code2 size={27} strokeWidth={2.2} aria-hidden="true" />;
}

/** 3D extruded isometric stepping stone inspired by Brilliant.org & Mora's Study Path. */
function SteppingStoneSvg({ active, completed, accent }: { active: boolean; completed: boolean; accent: string }) {
  const face = active ? accent : completed ? '#28CC75' : '#F1F5F9';
  const rim = active ? accent : completed ? '#22B868' : '#E2E8F0';
  const edge = active ? `color-mix(in srgb, ${accent} 68%, #0F172A)` : completed ? '#189350' : '#CBD5E1';
  const iconColor = active || completed ? '#FFFFFF' : '#475569';

  return (
    <svg className="mb-stone-svg" viewBox="0 0 142 100" aria-hidden="true">
      <ellipse cx="72" cy="82" rx="58" ry="11" fill="rgba(15, 23, 42, 0.1)" />
      {active && <ellipse className="mb-stone-halo" cx="71" cy="56" rx="68" ry="34" />}
      <path d="M15 52h112v13c0 15-25 27-56 27S15 80 15 65Z" fill={edge} />
      <ellipse cx="71" cy="52" rx="56" ry="28" fill={face} />
      <ellipse cx="71" cy="48" rx="46" ry="22" fill={rim} opacity={active || completed ? 0.35 : 1} />
      <ellipse cx="71" cy="47" rx="36" ry="16" fill={face} />
      <path
        d="M36 42 C48 33, 94 33, 106 42"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeLinecap="round"
        opacity={active || completed ? 0.45 : 0.85}
      />
      {completed ? (
        <path d="M62 47 l6 6 12-12" fill="none" stroke={iconColor} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <path d="M73 36 l-9 12 h7 l-1 8 10-12 h-7 z" fill={iconColor} />
      )}
    </svg>
  );
}

const WINDING_X = [-78, 72, -62, 68];

export function MoraCrispVariant({ screen, onScreenChange }: VariantProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [selectedTopicId, setSelectedTopicId] = useState(SYNTHETIC_MODULES[0].topics[1].id);
  const [pathTab, setPathTab] = useState<'topics' | 'papers'>('topics');
  const [period, setPeriod] = useState<keyof typeof SYNTHETIC_ACTIVITY>('Week');
  const quiz = useProtoQuiz();

  const activeModule = SYNTHETIC_MODULES[selectedIdx] ?? SYNTHETIC_MODULES[0];
  const activeTopicIdx = Math.max(0, activeModule.topics.findIndex(t => t.id === selectedTopicId));
  const activeTopic = activeModule.topics[activeTopicIdx] ?? activeModule.topics[0];

  const selectModuleIndex = (idx: number) => {
    const n = SYNTHETIC_MODULES.length;
    const wrapped = ((idx % n) + n) % n;
    setSelectedIdx(wrapped);
    const mod = SYNTHETIC_MODULES[wrapped];
    const nextTopic = mod.topics.find(t => !t.completed) ?? mod.topics[0];
    if (nextTopic) setSelectedTopicId(nextTopic.id);
  };

  const launchModuleQuiz = (modId: string) => {
    quiz.jumpToModule(modId);
    onScreenChange('quiz');
  };

  const modTheme = {
    '--mod-accent': activeModule.accent,
    '--mod-tint': activeModule.tint,
    '--mod-ink': activeModule.ink
  } as CSSProperties;

  // Compute Januda's GPU transform target beside the active stepping stone (interruptible!)
  const mascotXOffset = WINDING_X[activeTopicIdx % WINDING_X.length];
  const mascotSide = mascotXOffset > 0 ? -104 : 104;
  const mascotTop = activeTopicIdx * 124 + 10;

  return (
    <div className="mb-root" data-proto-variant="mora-crisp">
      <header className="mb-header">
        <div className="mb-header-inner">
          <button type="button" className="mb-brand" aria-label="Mora Quiz Home" onClick={() => onScreenChange('home')}>
            <img src={moraCrestUrl} alt="Mora Quiz" />
          </button>

          <nav className="mb-nav" aria-label="Mora Brilliant navigation">
            {([
              ['home', 'Home', Home],
              ['path', 'Study Path', Layers],
              ['quiz', 'Practice', BookOpen],
              ['you', 'You', BarChart3]
            ] as const).map(([id, label, Icon]) => (
              <button
                key={id}
                type="button"
                className="mb-nav-btn"
                aria-current={screen === id ? 'page' : undefined}
                onClick={() => onScreenChange(id)}
              >
                <Icon size={16} aria-hidden="true" />
                <span>{label}</span>
              </button>
            ))}
          </nav>

          <div className="mb-header-right">
            <button type="button" className="mb-streak-pill" onClick={() => onScreenChange('you')} title="Current day streak">
              <Zap size={15} fill="#F59E0B" color="#D97706" aria-hidden="true" />
              <span>{SYNTHETIC_STUDENT.streak}</span>
            </button>
            <div className="mb-avatar-pill">
              <span className="mb-avatar-dot" aria-hidden="true">{SYNTHETIC_STUDENT.name[0]}</span>
              <span>{SYNTHETIC_STUDENT.name}</span>
            </div>
          </div>
        </div>
      </header>

      <main key={screen} className="mb-main">
        {screen === 'home' && (
          <>
            <h1 className="mb-heading">Welcome back, {SYNTHETIC_STUDENT.name}.</h1>
            <div className="mb-home-grid">
              <aside className="mb-card">
                <div className="mb-streak-head">
                  <span className="mb-streak-big">{SYNTHETIC_STUDENT.streak}</span>
                  <div>
                    <div className="mb-kicker" style={{ color: 'var(--mb-ink)' }}>DAY STREAK</div>
                    <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--mb-action)' }}>KEEP IT UP!</div>
                  </div>
                </div>

                <div className="mb-week-grid" role="list" aria-label="This week">
                  {SYNTHETIC_STUDENT.weekDays.map((d, idx) => (
                    <div key={d.day} className="mb-week-day" role="listitem">
                      <span>{d.day[0]}</span>
                      <span className={`mb-bolt-circle${d.done ? ' is-done' : ''}`}>
                        {idx === 5 && <span className="mb-today-ring" aria-hidden="true" />}
                        {d.done ? <Zap size={15} fill="currentColor" aria-hidden="true" /> : '·'}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mb-meter-row">
                  <span className="mb-meter-badge" aria-hidden="true">
                    <BarChart3 size={19} />
                  </span>
                  <div className="mb-meter-track" role="progressbar" aria-label="Accuracy" aria-valuenow={SYNTHETIC_STUDENT.accuracy} aria-valuemin={0} aria-valuemax={100}>
                    <div className="mb-meter-fill" style={{ width: `${SYNTHETIC_STUDENT.accuracy}%` }} />
                  </div>
                </div>

                <div className="mb-totals-row">
                  <div className="mb-total-item">
                    <BulbArt />
                    <div>
                      <strong>{SYNTHETIC_STUDENT.answered}</strong>
                      <span>QUESTIONS</span>
                    </div>
                  </div>
                  <div className="mb-total-item" style={{ textAlign: 'right' }}>
                    <div>
                      <strong>{SYNTHETIC_STUDENT.accuracy}<small style={{ fontSize: 15, color: 'var(--mb-secondary)', marginLeft: 1 }}>%</small></strong>
                      <span>ACCURACY</span>
                    </div>
                    <TargetArt />
                  </div>
                </div>

                <button type="button" className="mb-btn mb-btn-ghost" style={{ width: '100%' }} onClick={() => onScreenChange('you')}>
                  View activity <ArrowRight size={15} />
                </button>
              </aside>

              <section className="mb-feature-wrap" style={modTheme}>
                {/* Upgraded revolving 3D-scaled carousel: seamless off-edge wrap (zero 4x speed zoom!) */}
                <div className="mb-carousel-stage" role="group" aria-label="Your enrolled modules">
                  {SYNTHETIC_MODULES.map((mod, idx) => {
                    const n = SYNTHETIC_MODULES.length;
                    let offset = idx - selectedIdx;
                    if (offset > n / 2) offset -= n;
                    if (offset < -n / 2) offset += n;
                    const dist = Math.abs(offset);
                    const x = offset === 0 ? 0 : Math.sign(offset) * (dist === 1 ? 114 : dist === 2 ? 204 : 280);
                    const scale = dist === 0 ? 1 : dist === 1 ? 0.68 : dist === 2 ? 0.46 : 0.3;
                    const opacity = dist === 0 ? 1 : dist === 1 ? 0.92 : dist === 2 ? 0.48 : 0;
                    const tileStyle = {
                      '--mod-accent': mod.accent,
                      '--mod-tint': mod.tint,
                      transform: `translate(calc(-50% + ${x}px), -50%) scale(${scale})`,
                      opacity,
                      zIndex: 10 - dist
                    } as CSSProperties;
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        className="mb-carousel-tile"
                        style={tileStyle}
                        data-active={offset === 0 ? 'true' : 'false'}
                        data-hidden={dist > 2 ? 'true' : 'false'}
                        aria-label={mod.label}
                        aria-pressed={offset === 0}
                        onClick={() => selectModuleIndex(idx)}
                      >
                        <span className="mb-carousel-icon">
                          <ModuleIcon id={mod.id} />
                        </span>
                      </button>
                    );
                  })}
                </div>

                <article className="mb-feature-card">
                  <div className="mb-feature-glow" aria-hidden="true" />
                  <div style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
                    <span className="mb-upnext-badge">
                      <Zap size={12} fill="currentColor" aria-hidden="true" /> UP NEXT
                    </span>
                    <h2 style={{ margin: '10px 0 4px', fontSize: 25, fontWeight: 850, letterSpacing: '-0.03em' }}>
                      {activeModule.label}
                    </h2>
                    <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--mb-secondary)' }}>
                      {activeModule.semester} · Topic {activeTopic.number}
                    </div>
                  </div>

                  <div style={{ marginTop: 20 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, fontWeight: 800, letterSpacing: '0.06em', color: 'var(--mb-secondary)', marginBottom: 7 }}>
                      <span>PROGRESS</span>
                      <span style={{ color: 'var(--mb-ink)', fontVariantNumeric: 'tabular-nums' }}>
                        {activeModule.attempted} / {activeModule.total} Q&apos;S
                      </span>
                    </div>
                    <div className="mb-meter-track">
                      <div
                        className="mb-meter-fill"
                        style={{ width: `${Math.round((activeModule.attempted / activeModule.total) * 100)}%`, background: activeModule.accent }}
                      />
                    </div>
                  </div>

                  <div className="mb-topic-grid" role="group" aria-label="Module topics">
                    {activeModule.topics.map(t => (
                      <button
                        key={t.id}
                        type="button"
                        className="mb-topic-card"
                        aria-pressed={t.id === activeTopic.id}
                        onClick={() => setSelectedTopicId(t.id)}
                      >
                        <span className="mb-mini-disc" aria-hidden="true">
                          <span className="mb-mini-disc-icon">
                            {t.id === activeTopic.id ? (
                              <Zap size={13} fill="currentColor" />
                            ) : t.completed ? (
                              <Check size={13} strokeWidth={3} />
                            ) : (
                              <span style={{ fontSize: 11, fontWeight: 800 }}>{t.number}</span>
                            )}
                          </span>
                        </span>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontWeight: 700, fontSize: 14.5 }}>{t.label}</div>
                          <div style={{ fontSize: 12, color: 'var(--mb-secondary)', fontVariantNumeric: 'tabular-nums' }}>
                            {t.attempted} / {t.total} questions
                          </div>
                        </div>
                        {t.completed && (
                          <span style={{ width: 24, height: 24, borderRadius: 999, background: '#dcfce7', color: '#15803d', display: 'grid', placeItems: 'center', flex: 'none' }}>
                            <Check size={14} strokeWidth={3} />
                          </span>
                        )}
                      </button>
                    ))}
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                    <button type="button" className="mb-btn mb-btn-accent" style={{ flex: '1 1 200px' }} onClick={() => launchModuleQuiz(activeModule.id)}>
                      Continue Practice <ArrowRight size={16} />
                    </button>
                    <button type="button" className="mb-btn mb-btn-ghost" onClick={() => onScreenChange('path')}>
                      Explore Study Path
                    </button>
                  </div>
                </article>
              </section>
            </div>
          </>
        )}

        {screen === 'path' && (
          <div style={modTheme}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 14, marginBottom: 18 }}>
              <div>
                <span className="mb-upnext-badge">{activeModule.semester} · {activeModule.code}</span>
                <h1 className="mb-heading" style={{ margin: '8px 0 0' }}>{activeModule.label}</h1>
              </div>
              <div className="mb-seg" role="tablist" aria-label="Study Path mode">
                <button type="button" role="tab" className="mb-seg-btn" aria-selected={pathTab === 'topics'} onClick={() => setPathTab('topics')}>
                  Topic Mastery
                </button>
                <button type="button" role="tab" className="mb-seg-btn" aria-selected={pathTab === 'papers'} onClick={() => setPathTab('papers')}>
                  Exam Archives
                </button>
              </div>
            </div>

            <div className="mb-chip-row" role="group" aria-label="Switch module">
              {SYNTHETIC_MODULES.map((mod, idx) => (
                <button
                  key={mod.id}
                  type="button"
                  className="mb-chip"
                  aria-pressed={idx === selectedIdx}
                  onClick={() => selectModuleIndex(idx)}
                >
                  {mod.label}
                </button>
              ))}
            </div>

            <div className="mb-path-shell">
              {pathTab === 'topics' ? (
                <div className="mb-winding-stage">
                  <div className="mb-winding-track" style={{ minHeight: activeModule.topics.length * 124 }}>
                    {/* Smooth curved SVG spine linking the stepping stones */}
                    <svg
                      viewBox={`0 0 400 ${activeModule.topics.length * 124}`}
                      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
                      aria-hidden="true"
                    >
                      {activeModule.topics.slice(0, -1).map((t, i) => {
                        const x1 = 200 + WINDING_X[i % WINDING_X.length];
                        const y1 = i * 124 + 52;
                        const x2 = 200 + WINDING_X[(i + 1) % WINDING_X.length];
                        const y2 = (i + 1) * 124 + 52;
                        const midY = (y1 + y2) / 2;
                        return (
                          <path
                            key={t.id}
                            d={`M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`}
                            fill="none"
                            stroke={t.completed ? '#28CC75' : '#CBD5E1'}
                            strokeWidth="5"
                            strokeDasharray={t.completed ? undefined : '8 8'}
                            strokeLinecap="round"
                          />
                        );
                      })}
                    </svg>

                    {/* Interruptible GPU-composited Januda Ayya mascot hopping to selected platform */}
                    <div
                      className="mb-mascot-rider"
                      style={{
                        transform: `translate3d(${mascotXOffset + mascotSide - 39}px, ${mascotTop}px, 0)`
                      }}
                    >
                      <img src={mascotUrl} alt="Januda Ayya" className="mb-mascot-float" />
                    </div>

                    {activeModule.topics.map((t, i) => {
                      const xOffset = WINDING_X[i % WINDING_X.length];
                      const active = t.id === activeTopic.id;
                      return (
                        <div key={t.id} className="mb-stone-row">
                          <button
                            type="button"
                            className="mb-stone-btn"
                            aria-pressed={active}
                            style={{ transform: `translateX(${xOffset}px)` }}
                            onClick={() => setSelectedTopicId(t.id)}
                          >
                            <SteppingStoneSvg active={active} completed={t.completed} accent={activeModule.accent} />
                            <span className="mb-stone-label">
                              {t.number}. {t.label}
                            </span>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div style={{ display: 'grid', gap: 12 }}>
                  {activeModule.papers.map(paper => (
                    <div key={paper.id} className="mb-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14, padding: 20 }}>
                      <div>
                        <div className="mb-kicker">{paper.year}</div>
                        <div style={{ fontWeight: 800, fontSize: 16, marginTop: 3 }}>{paper.title}</div>
                        <div style={{ fontSize: 13, color: 'var(--mb-secondary)' }}>{paper.questions} questions · {paper.durationMin} min timed</div>
                      </div>
                      <button type="button" className="mb-btn mb-btn-dark" onClick={() => launchModuleQuiz(activeModule.id)}>
                        Start Paper
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <aside className="mb-card" style={{ position: 'sticky', top: 84 }}>
                <span className="mb-upnext-badge">TOPIC {activeTopic.number}</span>
                <h2 style={{ margin: '10px 0 6px', fontSize: 20, fontWeight: 850, letterSpacing: '-0.02em' }}>
                  {activeTopic.label}
                </h2>
                <p style={{ margin: '0 0 16px', fontSize: 13.5, color: 'var(--mb-secondary)' }}>
                  {activeTopic.attempted} of {activeTopic.total} synthetic questions solved. Click any stepping stone — Januda glides immediately without waiting.
                </p>
                <div className="mb-meter-track" style={{ marginBottom: 18 }}>
                  <div className="mb-meter-fill" style={{ width: `${Math.round((activeTopic.attempted / activeTopic.total) * 100)}%`, background: activeModule.accent }} />
                </div>
                <button type="button" className="mb-btn mb-btn-accent" style={{ width: '100%' }} onClick={() => launchModuleQuiz(activeModule.id)}>
                  Start Practice <ArrowRight size={16} />
                </button>
              </aside>
            </div>
          </div>
        )}

        {screen === 'quiz' && (
          <div className="mb-quiz-wrap" style={modTheme}>
            <div className="mb-seg-progress" role="group" aria-label="Question progress">
              {quiz.questions.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  className="mb-seg-pip"
                  aria-label={`Jump to question ${idx + 1}`}
                  data-state={idx === quiz.index ? 'current' : undefined}
                  onClick={() => quiz.go(idx)}
                />
              ))}
            </div>

            <div className="mb-chip-row" role="group" aria-label="Filter synthetic questions">
              {GENRE_FILTERS.map(item => (
                <button
                  key={item.id}
                  type="button"
                  className="mb-chip"
                  aria-pressed={!quiz.moduleFilter && quiz.filter === item.id}
                  onClick={() => quiz.applyFilter(item.id)}
                >
                  {item.label}
                </button>
              ))}
              {quiz.moduleFilter && (
                <button type="button" className="mb-chip" aria-pressed="true" onClick={() => quiz.jumpToModule(null)}>
                  Module filter ×
                </button>
              )}
            </div>

            <article className="mb-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <span style={{ fontSize: 13, fontWeight: 650, color: 'var(--mb-secondary)' }}>
                  <strong style={{ color: 'var(--mb-ink)', fontVariantNumeric: 'tabular-nums' }}>
                    {quiz.index + 1} / {quiz.questions.length}
                  </strong>
                  {' · '}{quiz.question.moduleLabel} · {quiz.question.topicLabel}
                </span>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button
                    type="button"
                    className="mb-chip"
                    aria-label="Toggle hint"
                    aria-pressed={quiz.attempt.hintOpen}
                    onClick={quiz.toggleHint}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <Lightbulb size={14} /> Hint
                    </span>
                  </button>
                  <button
                    type="button"
                    className="mb-chip"
                    aria-label="Flag question"
                    aria-pressed={quiz.isFlagged}
                    onClick={quiz.toggleFlag}
                  >
                    <Flag size={14} />
                  </button>
                </div>
              </div>

              {quiz.question.lead && (
                <p style={{ margin: '0 0 8px', fontSize: 14.5, color: 'var(--mb-secondary)' }}>{quiz.question.lead}</p>
              )}
              <h2 style={{ margin: '0 0 16px', fontSize: 19, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.38 }}>
                {quiz.question.prompt}
              </h2>

              {quiz.question.mathLatex && <KatexFormula latex={quiz.question.mathLatex} display />}
              {quiz.question.diagram && (
                <EngineeringDiagram kind={quiz.question.diagram} caption={quiz.question.diagramCaption} />
              )}
              {quiz.question.code && (
                <div className="mb-code-box">
                  <div className="mb-code-head">{quiz.question.code.language}</div>
                  <pre><code>{quiz.question.code.source}</code></pre>
                </div>
              )}

              {(quiz.question.mode === 'single' || quiz.question.mode === 'multiple') && quiz.question.options && (
                <div className="mb-options" role="group" aria-label="Answer choices">
                  {quiz.question.options.map((opt, idx) => {
                    const selected = quiz.attempt.selectedIds.includes(opt.id);
                    const isRight = quiz.question.correctIds?.includes(opt.id);
                    let state = selected ? 'selected' : '';
                    if (quiz.attempt.checked) {
                      if (isRight) state = 'correct';
                      else if (selected) state = 'wrong';
                      else state = '';
                    }
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        className="mb-opt"
                        data-state={state || undefined}
                        aria-pressed={selected}
                        onClick={() => quiz.toggleOption(opt.id)}
                      >
                        <span className="mb-opt-key">{LETTERS[idx] ?? idx + 1}</span>
                        <span>{opt.latex ? <KatexFormula latex={opt.latex} /> : opt.text}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {quiz.question.mode === 'numeric' && quiz.question.numericAnswer && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '18px 0' }}>
                  <input
                    type="text"
                    inputMode="decimal"
                    className="mb-num-input"
                    value={quiz.attempt.numericValue}
                    disabled={quiz.attempt.checked}
                    placeholder={quiz.question.numericAnswer.placeholder}
                    aria-label={`Numeric answer in ${quiz.question.numericAnswer.unit}`}
                    onChange={e => quiz.setNumeric(e.target.value)}
                  />
                  <span style={{ fontWeight: 800, fontSize: 15, color: 'var(--mb-secondary)' }}>
                    {quiz.question.numericAnswer.unit}
                  </span>
                </div>
              )}

              {quiz.question.mode === 'matching' && quiz.question.matchingPairs && (
                <div style={{ display: 'grid', gap: 10, margin: '18px 0' }}>
                  {quiz.question.matchingPairs.map(pair => {
                    const chosen = quiz.attempt.matchingMap[pair.left] || '';
                    return (
                      <div key={pair.left} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10, padding: '12px 14px', borderRadius: 14, border: '1.5px solid var(--mb-border)', background: 'var(--mb-surface)' }}>
                        <strong style={{ fontSize: 14 }}>{pair.left}</strong>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                          {quiz.question.matchingPairs!.map(opt => (
                            <button
                              key={opt.right}
                              type="button"
                              className="mb-chip"
                              aria-pressed={chosen === opt.right}
                              disabled={quiz.attempt.checked}
                              onClick={() => quiz.setMatch(pair.left, opt.right)}
                            >
                              {opt.right}
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {quiz.attempt.hintOpen && (
                <div className="mb-januda-hint" role="note">
                  <img src={mascotUrl} alt="" width={40} height={40} style={{ flex: 'none' }} />
                  <div>
                    <strong style={{ display: 'block', marginBottom: 2 }}>Januda Ayya Hint</strong>
                    {quiz.question.hint}
                  </div>
                </div>
              )}

              {quiz.attempt.checked && (
                <div className="mb-verdict" data-tone={quiz.attempt.correct ? 'ok' : 'retry'} role="status">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontWeight: 800, fontSize: 15.5, marginBottom: 5 }}>
                    <Sparkles size={16} aria-hidden="true" />
                    <span>{quiz.attempt.correct ? 'Correct! Nice work.' : 'Not quite yet — review and try again'}</span>
                  </div>
                  <div>{quiz.question.explanation}</div>
                  {quiz.question.explanationLatex && (
                    <div style={{ marginTop: 8 }}>
                      <KatexFormula latex={quiz.question.explanationLatex} />
                    </div>
                  )}
                </div>
              )}

              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginTop: 20, paddingTop: 16, borderTop: '1px solid var(--mb-border)' }}>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button type="button" className="mb-btn mb-btn-ghost" disabled={quiz.index === 0} onClick={() => quiz.go(quiz.index - 1)}>
                    <ChevronLeft size={16} /> Prev
                  </button>
                  <button type="button" className="mb-btn mb-btn-ghost" disabled={quiz.index >= quiz.questions.length - 1} onClick={() => quiz.go(quiz.index + 1)}>
                    Next <ChevronRight size={16} />
                  </button>
                </div>

                {!quiz.attempt.checked ? (
                  <button type="button" className="mb-btn mb-btn-dark" disabled={!quiz.canCheck} onClick={quiz.checkCurrent}>
                    Check
                  </button>
                ) : quiz.attempt.correct ? (
                  <button
                    type="button"
                    className="mb-btn mb-btn-correct"
                    onClick={() => quiz.go(Math.min(quiz.questions.length - 1, quiz.index + 1))}
                  >
                    Continue <ArrowRight size={15} />
                  </button>
                ) : (
                  <button type="button" className="mb-btn mb-btn-retry" onClick={quiz.retryCurrent}>
                    Try Again
                  </button>
                )}
              </div>
            </article>
          </div>
        )}

        {screen === 'you' && (
          <>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 22 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <img src={mascotUrl} alt="" width={54} height={54} style={{ background: '#f5f3ff', borderRadius: 18, padding: 4 }} />
                <div>
                  <h1 className="mb-heading" style={{ margin: 0 }}>{SYNTHETIC_STUDENT.name}</h1>
                  <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--mb-secondary)' }}>
                    {SYNTHETIC_STUDENT.batch} · {SYNTHETIC_STUDENT.semester} · {quiz.stats.checkedCount} checked in sandbox
                  </div>
                </div>
              </div>
              <div className="mb-seg" role="tablist" aria-label="Activity range">
                {(['Week', 'Month', 'Year'] as const).map(p => (
                  <button key={p} type="button" role="tab" className="mb-seg-btn" aria-selected={period === p} onClick={() => setPeriod(p)}>
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-home-grid">
              <section className="mb-card">
                <span className="mb-upnext-badge" style={{ background: '#eef2ff', color: '#1e3a8a' }}>
                  <Sparkles size={12} aria-hidden="true" /> SMART PRACTICE
                </span>
                <h2 style={{ margin: '10px 0 14px', fontSize: 19, fontWeight: 800 }}>Most Attention Needed</h2>
                <div style={{ display: 'grid', gap: 10 }}>
                  {SYNTHETIC_SMART_PRIORITIES.map(item => (
                    <div key={item.id} style={{ padding: '13px 14px', borderRadius: 16, border: '1.5px solid var(--mb-border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 13.5 }}>{item.topic}</div>
                        <div style={{ fontSize: 12, color: 'var(--mb-secondary)' }}>{item.module} · {item.misses} misses</div>
                      </div>
                      <button type="button" className="mb-btn mb-btn-ghost" style={{ minHeight: 36, padding: '0 13px', fontSize: 12.5 }} onClick={() => launchModuleQuiz(item.moduleId)}>
                        Practice
                      </button>
                    </div>
                  ))}
                </div>
              </section>

              <section className="mb-card">
                <div className="mb-kicker">LEARNING ACTIVITY · {period.toUpperCase()}</div>
                <h2 style={{ margin: '6px 0 18px', fontSize: 19, fontWeight: 800 }}>Questions &amp; Accuracy</h2>
                <div style={{ display: 'grid', gridTemplateColumns: `repeat(${SYNTHETIC_ACTIVITY[period].length}, 1fr)`, gap: 10, alignItems: 'end', height: 165, borderBottom: '1.5px solid var(--mb-border)', paddingBottom: 6 }}>
                  {(() => {
                    const rows = SYNTHETIC_ACTIVITY[period];
                    const max = Math.max(...rows.map(r => r.total));
                    return rows.map(r => (
                      <div key={r.label} style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', alignItems: 'center', gap: 7 }}>
                        <div style={{ width: '100%', maxWidth: 34, flex: 1, display: 'flex', alignItems: 'flex-end' }}>
                          <div style={{ width: '100%', height: `${Math.round((r.total / max) * 100)}%`, borderRadius: '10px 10px 4px 4px', background: '#dbe4ff', overflow: 'hidden', display: 'flex', alignItems: 'flex-end', transition: 'height 260ms var(--mb-ease)' }}>
                            <div style={{ width: '100%', height: `${Math.round((r.correct / r.total) * 100)}%`, background: 'linear-gradient(180deg, #4b6bff, #3b5bff)' }} />
                          </div>
                        </div>
                        <span style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--mb-secondary)' }}>{r.label}</span>
                      </div>
                    ));
                  })()}
                </div>
              </section>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
