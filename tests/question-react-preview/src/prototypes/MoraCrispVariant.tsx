import { useState } from 'react';
import { ArrowRight, BarChart3, BookOpen, Check, ChevronLeft, ChevronRight, Flag, Home, Layers, Lightbulb, Sparkles, Zap } from 'lucide-react';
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

export function MoraCrispVariant({ screen, onScreenChange }: VariantProps) {
  const [selectedModId, setSelectedModId] = useState(SYNTHETIC_MODULES[0].id);
  const [selectedTopicId, setSelectedTopicId] = useState(SYNTHETIC_MODULES[0].topics[1].id);
  const [pathTab, setPathTab] = useState<'topics' | 'papers'>('topics');
  const [period, setPeriod] = useState<keyof typeof SYNTHETIC_ACTIVITY>('Week');
  const quiz = useProtoQuiz();

  const activeModule = SYNTHETIC_MODULES.find(m => m.id === selectedModId) ?? SYNTHETIC_MODULES[0];
  const activeTopic = activeModule.topics.find(t => t.id === selectedTopicId) ?? activeModule.topics[0];

  const selectModule = (id: string) => {
    setSelectedModId(id);
    const mod = SYNTHETIC_MODULES.find(m => m.id === id);
    if (mod?.topics[0]) setSelectedTopicId(mod.topics[0].id);
  };

  const launchModuleQuiz = (modId: string) => {
    quiz.jumpToModule(modId);
    onScreenChange('quiz');
  };

  return (
    <div className="mc-root" data-proto-variant="mora-crisp">
      <header className="mc-header">
        <div className="mc-header-inner">
          <button type="button" className="mc-brand" onClick={() => onScreenChange('home')}>
            <span className="mc-brand-mark" aria-hidden="true">M</span>
            <span>Mora Quiz</span>
          </button>

          <nav className="mc-nav" aria-label="Mora Crisp navigation">
            {([
              ['home', 'Home', Home],
              ['path', 'Study Path', Layers],
              ['quiz', 'Practice', BookOpen],
              ['you', 'You', BarChart3]
            ] as const).map(([id, label, Icon]) => (
              <button
                key={id}
                type="button"
                className="mc-nav-btn"
                aria-current={screen === id ? 'page' : undefined}
                onClick={() => onScreenChange(id)}
              >
                <Icon size={15} aria-hidden="true" />
                <span>{label}</span>
              </button>
            ))}
          </nav>

          <div className="mc-student-chip">
            <span className="mc-student-dot" aria-hidden="true">{SYNTHETIC_STUDENT.name[0]}</span>
            <span>{SYNTHETIC_STUDENT.name} · {SYNTHETIC_STUDENT.batch}</span>
          </div>
        </div>
      </header>

      <main key={screen} className="mc-main">
        {screen === 'home' && (
          <>
            <h1 className="mc-page-title">Welcome back, {SYNTHETIC_STUDENT.name}.</h1>
            <div className="mc-home-grid">
              <aside className="mc-card">
                <div className="mc-streak-top">
                  <span className="mc-streak-num">{SYNTHETIC_STUDENT.streak}</span>
                  <div>
                    <div className="mc-kicker">Day streak</div>
                    <div className="mc-sub">Consistent practice</div>
                  </div>
                </div>
                <div className="mc-week-row" role="list" aria-label="Weekly practice">
                  {SYNTHETIC_STUDENT.weekDays.map(d => (
                    <div key={d.day} className="mc-day" role="listitem">
                      <span>{d.day[0]}</span>
                      <span className={`mc-day-pill${d.done ? ' is-done' : ''}`}>
                        {d.done ? <Zap size={14} aria-hidden="true" /> : '·'}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mc-stat-pair">
                  <div className="mc-stat-box">
                    <strong>{SYNTHETIC_STUDENT.answered}</strong>
                    <span>QUESTIONS</span>
                  </div>
                  <div className="mc-stat-box">
                    <strong>{SYNTHETIC_STUDENT.accuracy}%</strong>
                    <span>ACCURACY</span>
                  </div>
                </div>
                <button type="button" className="mc-btn mc-btn-ghost" style={{ width: '100%' }} onClick={() => onScreenChange('you')}>
                  View activity <ArrowRight size={15} />
                </button>
              </aside>

              <section className="mc-card" style={{ '--mod-accent': activeModule.accent, '--mod-tint': activeModule.tint } as React.CSSProperties}>
                <div className="mc-module-strip" role="group" aria-label="Enrolled modules">
                  {SYNTHETIC_MODULES.map(mod => (
                    <button
                      key={mod.id}
                      type="button"
                      className="mc-module-tab"
                      aria-pressed={mod.id === activeModule.id}
                      style={{ '--mod-accent': mod.accent, '--mod-tint': mod.tint } as React.CSSProperties}
                      onClick={() => selectModule(mod.id)}
                    >
                      <span className="mc-mod-dot" aria-hidden="true" />
                      <span>{mod.label}</span>
                    </button>
                  ))}
                </div>

                <div className="mc-kicker" style={{ color: activeModule.accent }}>{activeModule.semester} · {activeModule.code}</div>
                <h2 style={{ margin: '4px 0 0', fontSize: 22, fontWeight: 750, letterSpacing: '-0.025em' }}>{activeModule.label}</h2>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12, fontSize: 12.5, fontWeight: 650, color: 'var(--mc-secondary)' }}>
                  <span>COVERAGE</span>
                  <span style={{ color: 'var(--mc-ink)', fontVariantNumeric: 'tabular-nums' }}>{activeModule.attempted} / {activeModule.total} Qs</span>
                </div>
                <div className="mc-progress-bar">
                  <div className="mc-progress-fill" style={{ width: `${Math.round((activeModule.attempted / activeModule.total) * 100)}%` }} />
                </div>

                <div className="mc-topic-list">
                  {activeModule.topics.map(t => (
                    <button
                      key={t.id}
                      type="button"
                      className="mc-topic-row"
                      aria-pressed={t.id === activeTopic.id}
                      onClick={() => setSelectedTopicId(t.id)}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 11, minWidth: 0 }}>
                        <span className="mc-topic-num">{t.completed ? <Check size={13} /> : t.number}</span>
                        <span style={{ fontWeight: 600, fontSize: 14 }}>{t.label}</span>
                      </div>
                      <span style={{ fontSize: 12, color: 'var(--mc-secondary)', fontVariantNumeric: 'tabular-nums', flex: 'none' }}>
                        {t.attempted}/{t.total}
                      </span>
                    </button>
                  ))}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  <button type="button" className="mc-btn mc-btn-primary" onClick={() => launchModuleQuiz(activeModule.id)}>
                    Continue Practice <ArrowRight size={15} />
                  </button>
                  <button type="button" className="mc-btn mc-btn-ghost" onClick={() => onScreenChange('path')}>
                    Open Study Path
                  </button>
                </div>
              </section>
            </div>
          </>
        )}

        {screen === 'path' && (
          <>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 18 }}>
              <div>
                <div className="mc-kicker" style={{ color: activeModule.accent }}>{activeModule.semester} · {activeModule.code}</div>
                <h1 className="mc-page-title" style={{ margin: '4px 0 0' }}>{activeModule.label}</h1>
              </div>
              <div className="mc-seg" role="tablist" aria-label="Study Path mode">
                <button type="button" role="tab" className="mc-pill-tab" aria-selected={pathTab === 'topics'} onClick={() => setPathTab('topics')}>
                  Topic Mastery
                </button>
                <button type="button" role="tab" className="mc-pill-tab" aria-selected={pathTab === 'papers'} onClick={() => setPathTab('papers')}>
                  Exam Archives
                </button>
              </div>
            </div>

            <div className="mc-module-strip" role="group" aria-label="Switch module">
              {SYNTHETIC_MODULES.map(mod => (
                <button
                  key={mod.id}
                  type="button"
                  className="mc-module-tab"
                  aria-pressed={mod.id === activeModule.id}
                  style={{ '--mod-accent': mod.accent, '--mod-tint': mod.tint } as React.CSSProperties}
                  onClick={() => selectModule(mod.id)}
                >
                  <span className="mc-mod-dot" aria-hidden="true" />
                  <span>{mod.label}</span>
                </button>
              ))}
            </div>

            <div className="mc-path-layout">
              <div style={{ display: 'grid', gap: 10 }}>
                {pathTab === 'topics' ? (
                  activeModule.topics.map(t => (
                    <button
                      key={t.id}
                      type="button"
                      className="mc-path-step"
                      aria-pressed={t.id === activeTopic.id}
                      onClick={() => setSelectedTopicId(t.id)}
                    >
                      <span className="mc-topic-num" style={{ width: 34, height: 34, fontSize: 13 }}>
                        {t.completed ? <Check size={15} /> : `0${t.number}`}
                      </span>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: 650, fontSize: 14.5 }}>{t.label}</div>
                        <div className="mc-progress-bar" style={{ margin: '8px 0 0', height: 6 }}>
                          <div className="mc-progress-fill" style={{ width: `${Math.round((t.attempted / t.total) * 100)}%`, background: activeModule.accent }} />
                        </div>
                      </div>
                      <span style={{ fontSize: 12.5, fontWeight: 650, fontVariantNumeric: 'tabular-nums', color: 'var(--mc-secondary)' }}>
                        {t.attempted}/{t.total}
                      </span>
                    </button>
                  ))
                ) : (
                  activeModule.papers.map(paper => (
                    <div key={paper.id} className="mc-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14, padding: 18 }}>
                      <div>
                        <div className="mc-kicker">{paper.year}</div>
                        <div style={{ fontWeight: 700, fontSize: 15, marginTop: 2 }}>{paper.title}</div>
                        <div className="mc-sub">{paper.questions} questions · {paper.durationMin} min timed</div>
                      </div>
                      <button type="button" className="mc-btn mc-btn-dark" onClick={() => launchModuleQuiz(activeModule.id)}>
                        Start Paper
                      </button>
                    </div>
                  ))
                )}
              </div>

              <aside className="mc-card">
                <div className="mc-kicker">Selected topic</div>
                <h2 style={{ margin: '6px 0 4px', fontSize: 18, fontWeight: 750 }}>{activeTopic.label}</h2>
                <p className="mc-sub" style={{ marginBottom: 16 }}>
                  {activeTopic.attempted} of {activeTopic.total} synthetic questions practiced. Instant feedback enabled.
                </p>
                <button type="button" className="mc-btn mc-btn-primary" style={{ width: '100%' }} onClick={() => launchModuleQuiz(activeModule.id)}>
                  Start Topic Practice <ArrowRight size={15} />
                </button>
              </aside>
            </div>
          </>
        )}

        {screen === 'quiz' && (
          <div className="mc-quiz-wrap">
            <div className="mc-filter-row" role="group" aria-label="Filter synthetic questions by genre">
              {GENRE_FILTERS.map(item => (
                <button
                  key={item.id}
                  type="button"
                  className="mc-filter-chip"
                  aria-pressed={!quiz.moduleFilter && quiz.filter === item.id}
                  onClick={() => quiz.applyFilter(item.id)}
                >
                  {item.label}
                </button>
              ))}
              {quiz.moduleFilter && (
                <button type="button" className="mc-filter-chip" aria-pressed="true" onClick={() => quiz.jumpToModule(null)}>
                  Module filter ×
                </button>
              )}
            </div>

            <article className="mc-card">
              <div className="mc-q-meta">
                <span>
                  <strong style={{ color: 'var(--mc-ink)', fontVariantNumeric: 'tabular-nums' }}>
                    {quiz.index + 1} / {quiz.questions.length}
                  </strong>
                  {' · '}{quiz.question.moduleLabel} · {quiz.question.topicLabel}
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <button
                    type="button"
                    className="mc-icon-btn"
                    aria-label="Toggle hint"
                    aria-pressed={quiz.attempt.hintOpen}
                    onClick={quiz.toggleHint}
                  >
                    <Lightbulb size={16} />
                  </button>
                  <button
                    type="button"
                    className="mc-icon-btn"
                    aria-label="Flag question"
                    aria-pressed={quiz.isFlagged}
                    onClick={quiz.toggleFlag}
                  >
                    <Flag size={16} />
                  </button>
                </div>
              </div>

              {quiz.question.lead && <p className="mc-q-lead">{quiz.question.lead}</p>}
              <h2 className="mc-q-prompt">{quiz.question.prompt}</h2>

              {quiz.question.mathLatex && <KatexFormula latex={quiz.question.mathLatex} display />}
              {quiz.question.diagram && (
                <EngineeringDiagram kind={quiz.question.diagram} caption={quiz.question.diagramCaption} />
              )}
              {quiz.question.code && (
                <div className="mc-code-block">
                  <div className="mc-code-head">{quiz.question.code.language}</div>
                  <pre><code>{quiz.question.code.source}</code></pre>
                </div>
              )}

              {(quiz.question.mode === 'single' || quiz.question.mode === 'multiple') && quiz.question.options && (
                <div className="mc-options" role="group" aria-label="Answer choices">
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
                        className="mc-opt"
                        data-state={state || undefined}
                        aria-pressed={selected}
                        onClick={() => quiz.toggleOption(opt.id)}
                      >
                        <span className="mc-opt-key">{LETTERS[idx] ?? idx + 1}</span>
                        <span>{opt.latex ? <KatexFormula latex={opt.latex} /> : opt.text}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {quiz.question.mode === 'numeric' && quiz.question.numericAnswer && (
                <div className="mc-input-row">
                  <input
                    type="text"
                    inputMode="decimal"
                    className="mc-num-input"
                    value={quiz.attempt.numericValue}
                    disabled={quiz.attempt.checked}
                    placeholder={quiz.question.numericAnswer.placeholder}
                    aria-label={`Numeric answer in ${quiz.question.numericAnswer.unit}`}
                    onChange={e => quiz.setNumeric(e.target.value)}
                  />
                  <span style={{ fontWeight: 700, fontSize: 15, color: 'var(--mc-secondary)' }}>
                    {quiz.question.numericAnswer.unit}
                  </span>
                </div>
              )}

              {quiz.question.mode === 'matching' && quiz.question.matchingPairs && (
                <div className="mc-match-grid">
                  {quiz.question.matchingPairs.map(pair => {
                    const chosen = quiz.attempt.matchingMap[pair.left] || '';
                    const options = quiz.question.matchingPairs!.map(p => p.right);
                    return (
                      <div key={pair.left} className="mc-match-row">
                        <strong style={{ fontSize: 14 }}>{pair.left}</strong>
                        <div className="mc-match-pills">
                          {options.map(val => {
                            const active = chosen === val;
                            return (
                              <button
                                key={val}
                                type="button"
                                className="mc-filter-chip"
                                aria-pressed={active}
                                disabled={quiz.attempt.checked}
                                onClick={() => quiz.setMatch(pair.left, val)}
                              >
                                {val}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {quiz.attempt.hintOpen && (
                <div className="mc-hint-box" role="note">
                  <strong>Januda Hint:</strong> {quiz.question.hint}
                </div>
              )}

              {quiz.attempt.checked && (
                <div className="mc-feedback" data-tone={quiz.attempt.correct ? 'ok' : 'retry'} role="status">
                  <div style={{ fontWeight: 700, marginBottom: 4 }}>
                    {quiz.attempt.correct ? 'Correct' : 'Not quite — review and try again'}
                  </div>
                  <div>{quiz.question.explanation}</div>
                  {quiz.question.explanationLatex && (
                    <div style={{ marginTop: 8 }}>
                      <KatexFormula latex={quiz.question.explanationLatex} />
                    </div>
                  )}
                </div>
              )}

              <div className="mc-actions">
                <div style={{ display: 'flex', gap: 8 }}>
                  <button type="button" className="mc-btn mc-btn-ghost" disabled={quiz.index === 0} onClick={() => quiz.go(quiz.index - 1)}>
                    <ChevronLeft size={16} /> Prev
                  </button>
                  <button type="button" className="mc-btn mc-btn-ghost" disabled={quiz.index >= quiz.questions.length - 1} onClick={() => quiz.go(quiz.index + 1)}>
                    Next <ChevronRight size={16} />
                  </button>
                </div>

                {!quiz.attempt.checked ? (
                  <button type="button" className="mc-btn mc-btn-dark" disabled={!quiz.canCheck} onClick={quiz.checkCurrent}>
                    Check
                  </button>
                ) : quiz.attempt.correct ? (
                  <button
                    type="button"
                    className="mc-btn mc-btn-correct"
                    onClick={() => quiz.go(Math.min(quiz.questions.length - 1, quiz.index + 1))}
                  >
                    Continue <ArrowRight size={15} />
                  </button>
                ) : (
                  <button type="button" className="mc-btn mc-btn-retry" onClick={quiz.retryCurrent}>
                    Retry
                  </button>
                )}
              </div>
            </article>
          </div>
        )}

        {screen === 'you' && (
          <>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 20 }}>
              <div>
                <h1 className="mc-page-title" style={{ margin: 0 }}>{SYNTHETIC_STUDENT.name}</h1>
                <p className="mc-sub">{SYNTHETIC_STUDENT.batch} · {SYNTHETIC_STUDENT.semester} · {quiz.stats.checkedCount} checked in this sandbox</p>
              </div>
              <div className="mc-seg" role="tablist" aria-label="Activity period">
                {(['Week', 'Month', 'Year'] as const).map(p => (
                  <button key={p} type="button" role="tab" className="mc-pill-tab" aria-selected={period === p} onClick={() => setPeriod(p)}>
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div className="mc-home-grid">
              <section className="mc-card">
                <div className="mc-kicker" style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--mc-action)' }}>
                  <Sparkles size={13} /> Smart Practice
                </div>
                <h2 style={{ margin: '6px 0 14px', fontSize: 18, fontWeight: 750 }}>Most Attention Needed</h2>
                <div style={{ display: 'grid', gap: 10 }}>
                  {SYNTHETIC_SMART_PRIORITIES.map(item => (
                    <div key={item.id} style={{ padding: '12px 14px', borderRadius: 12, border: '1px solid var(--mc-border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                      <div>
                        <div style={{ fontWeight: 650, fontSize: 13.5 }}>{item.topic}</div>
                        <div className="mc-sub" style={{ fontSize: 12 }}>{item.module} · {item.misses} misses</div>
                      </div>
                      <button type="button" className="mc-btn mc-btn-ghost" style={{ minHeight: 34, padding: '0 12px', fontSize: 12.5 }} onClick={() => launchModuleQuiz(item.moduleId)}>
                        Practice
                      </button>
                    </div>
                  ))}
                </div>
              </section>

              <section className="mc-card">
                <div className="mc-kicker">Learning Activity · {period}</div>
                <h2 style={{ margin: '6px 0 0', fontSize: 18, fontWeight: 750 }}>Questions & Accuracy</h2>
                <div className="mc-chart-bars">
                  {(() => {
                    const rows = SYNTHETIC_ACTIVITY[period];
                    const max = Math.max(...rows.map(r => r.total));
                    return rows.map(r => (
                      <div key={r.label} className="mc-bar-col">
                        <div className="mc-bar-track">
                          <div className="mc-bar-total" style={{ height: `${Math.round((r.total / max) * 100)}%` }}>
                            <div className="mc-bar-correct" style={{ height: `${Math.round((r.correct / r.total) * 100)}%` }} />
                          </div>
                        </div>
                        <span>{r.label}</span>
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
