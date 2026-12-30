import { useState } from 'react';
import { ArrowRight, Check, ChevronLeft, ChevronRight, Flag, Lightbulb } from 'lucide-react';
import {
  SYNTHETIC_ACTIVITY,
  SYNTHETIC_MODULES,
  SYNTHETIC_SMART_PRIORITIES,
  SYNTHETIC_STUDENT,
  type ProtoScreen
} from './syntheticData';
import { EngineeringDiagram, KatexFormula } from './MathAndVisuals';
import { useProtoQuiz, type GenreFilter } from './useProtoQuiz';
import './editorial-studio.css';

interface VariantProps {
  screen: ProtoScreen;
  onScreenChange: (next: ProtoScreen) => void;
}

const LETTERS = ['A.', 'B.', 'C.', 'D.'];
const GENRE_FILTERS: { id: GenreFilter; label: string }[] = [
  { id: 'all', label: 'ALL (20)' },
  { id: 'math', label: 'MATH' },
  { id: 'diagram', label: 'FIGURES' },
  { id: 'code', label: 'CODE' },
  { id: 'multi', label: 'MULTI' },
  { id: 'numeric', label: 'NUMERIC' },
  { id: 'matching', label: 'MATCH' }
];

export function EditorialStudioVariant({ screen, onScreenChange }: VariantProps) {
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
    <div className="es-root" data-proto-variant="editorial-studio">
      <header className="es-header">
        <div className="es-header-inner">
          <button type="button" className="es-brand" onClick={() => onScreenChange('home')}>
            <span className="es-brand-word">Mora Studio</span>
            <span className="es-brand-issue">SEM 01 · SYNTHETIC</span>
          </button>

          <nav className="es-nav" aria-label="Editorial Studio navigation">
            {([
              ['home', 'Desk'],
              ['path', 'Syllabus'],
              ['quiz', 'Problems'],
              ['you', 'Notebook']
            ] as const).map(([id, label]) => (
              <button
                key={id}
                type="button"
                className="es-nav-btn"
                aria-current={screen === id ? 'page' : undefined}
                onClick={() => onScreenChange(id)}
              >
                {label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main key={screen} className="es-main">
        {screen === 'home' && (
          <>
            <header className="es-lead-beat">
              <div className="es-mono-kicker">STUDY DESK · {SYNTHETIC_STUDENT.batch.toUpperCase()} · {SYNTHETIC_STUDENT.semester.toUpperCase()}</div>
              <h1 className="es-headline">Good work, {SYNTHETIC_STUDENT.name}.</h1>
              <p className="es-lede">
                A calm, paper-inspired reading rhythm built to keep formulas, figures, and reasoning legible over long revision sessions.
              </p>
            </header>

            <div className="es-stat-strip es-support-beat">
              <div className="es-stat-cell">
                <strong>{SYNTHETIC_STUDENT.streak} days</strong>
                <span>Active streak</span>
              </div>
              <div className="es-stat-cell">
                <strong>{SYNTHETIC_STUDENT.answered}</strong>
                <span>Questions solved</span>
              </div>
              <div className="es-stat-cell">
                <strong>{SYNTHETIC_STUDENT.accuracy}%</strong>
                <span>Mean accuracy</span>
              </div>
            </div>

            <div className="es-spread es-detail-beat">
              <section className="es-sheet">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
                  <div>
                    <div className="es-mono-kicker" style={{ color: activeModule.accent }}>UP NEXT · {activeModule.code}</div>
                    <h2 style={{ margin: '6px 0 0', fontFamily: 'var(--es-serif)', fontSize: 26, lineHeight: 1.2 }}>{activeModule.label}</h2>
                  </div>
                  <span className="es-mono-kicker" style={{ whiteSpace: 'nowrap', flex: 'none' }}>{activeModule.attempted} / {activeModule.total} Qs</span>
                </div>

                <div className="es-rule" style={{ margin: '18px 0' }} />

                <div className="es-index-list">
                  {activeModule.topics.map(t => (
                    <button
                      key={t.id}
                      type="button"
                      className="es-row-btn"
                      aria-pressed={t.id === activeTopic.id}
                      onClick={() => setSelectedTopicId(t.id)}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
                        <span className="es-index-code">0{t.number}</span>
                        <span style={{ fontWeight: t.id === activeTopic.id ? 650 : 500, fontSize: 14.5 }}>{t.label}</span>
                      </div>
                      <span className="es-mono-kicker" style={{ flex: 'none', color: t.completed ? '#14532d' : undefined }}>
                        {t.completed ? 'DONE' : `${t.attempted}/${t.total}`}
                      </span>
                    </button>
                  ))}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 22 }}>
                  <button type="button" className="es-btn es-btn-cobalt" onClick={() => launchModuleQuiz(activeModule.id)}>
                    Begin Practice <ArrowRight size={15} />
                  </button>
                  <button type="button" className="es-btn es-btn-outline" onClick={() => onScreenChange('path')}>
                    View Syllabus Path
                  </button>
                </div>
              </section>

              <aside className="es-side-column">
                <div className="es-mono-kicker" style={{ marginBottom: 10 }}>ENROLLED MODULES</div>
                <div className="es-index-list">
                  {SYNTHETIC_MODULES.map(mod => (
                    <button
                      key={mod.id}
                      type="button"
                      className="es-row-btn"
                      aria-pressed={mod.id === activeModule.id}
                      onClick={() => selectModule(mod.id)}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                        <span className="es-index-code" style={{ color: mod.id === activeModule.id ? mod.accent : undefined }}>{mod.code}</span>
                        <span style={{ fontSize: 13.5, fontWeight: mod.id === activeModule.id ? 650 : 500 }}>{mod.label}</span>
                      </div>
                      <span className="es-mono-kicker">{Math.round((mod.attempted / mod.total) * 100)}%</span>
                    </button>
                  ))}
                </div>

                <div style={{ marginTop: 20 }}>
                  <div className="es-mono-kicker" style={{ marginBottom: 8 }}>THIS WEEK</div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    {SYNTHETIC_STUDENT.weekDays.map(d => (
                      <div
                        key={d.day}
                        title={d.day}
                        style={{
                          flex: 1, height: 28, borderRadius: 6, display: 'grid', placeItems: 'center',
                          fontFamily: 'var(--es-mono)', fontSize: 11, fontWeight: 700,
                          background: d.done ? '#1a1917' : 'var(--es-tint)',
                          color: d.done ? '#ffffff' : 'var(--es-secondary)'
                        }}
                      >
                        {d.day[0]}
                      </div>
                    ))}
                  </div>
                </div>
              </aside>
            </div>
          </>
        )}

        {screen === 'path' && (
          <>
            <header className="es-lead-beat" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 14 }}>
              <div>
                <div className="es-mono-kicker" style={{ color: activeModule.accent }}>SYLLABUS · {activeModule.code}</div>
                <h1 className="es-headline">{activeModule.label}</h1>
              </div>
              <div style={{ display: 'flex', gap: 6 }} role="tablist" aria-label="Syllabus mode">
                <button type="button" role="tab" className="es-pill" aria-selected={pathTab === 'topics'} onClick={() => setPathTab('topics')}>
                  TOPICS
                </button>
                <button type="button" role="tab" className="es-pill" aria-selected={pathTab === 'papers'} onClick={() => setPathTab('papers')}>
                  PAST PAPERS
                </button>
              </div>
            </header>

            <div className="es-rule" />

            <div className="es-spread es-support-beat">
              <div>
                {pathTab === 'topics' ? (
                  <div className="es-index-list">
                    {activeModule.topics.map(t => (
                      <button
                        key={t.id}
                        type="button"
                        className="es-row-btn"
                        style={{ padding: '18px 12px' }}
                        aria-pressed={t.id === activeTopic.id}
                        onClick={() => setSelectedTopicId(t.id)}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 14, minWidth: 0 }}>
                          <span className="es-index-code">UNIT 0{t.number}</span>
                          <div>
                            <div style={{ fontFamily: 'var(--es-serif)', fontSize: 18, fontWeight: 700 }}>{t.label}</div>
                            <div style={{ fontSize: 13, color: 'var(--es-secondary)' }}>
                              {t.attempted} of {t.total} practiced {t.completed ? '· Complete' : ''}
                            </div>
                          </div>
                        </div>
                        {t.completed ? <Check size={16} color="#14532d" /> : <ArrowRight size={15} color="#5c5953" />}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div style={{ display: 'grid', gap: 14 }}>
                    {activeModule.papers.map(paper => (
                      <div key={paper.id} className="es-sheet" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14, padding: 20 }}>
                        <div>
                          <div className="es-mono-kicker">{paper.year} · {paper.durationMin} MIN</div>
                          <div style={{ fontFamily: 'var(--es-serif)', fontSize: 19, fontWeight: 700, marginTop: 4 }}>{paper.title}</div>
                          <div style={{ fontSize: 13, color: 'var(--es-secondary)' }}>{paper.questions} structured &amp; MCQ questions</div>
                        </div>
                        <button type="button" className="es-btn es-btn-ink" onClick={() => launchModuleQuiz(activeModule.id)}>
                          Sit Paper
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <aside className="es-side-column">
                <div className="es-mono-kicker">ACTIVE SELECTION</div>
                <h2 style={{ margin: '8px 0 6px', fontFamily: 'var(--es-serif)', fontSize: 22 }}>{activeTopic.label}</h2>
                <p style={{ margin: '0 0 18px', fontSize: 13.5, color: 'var(--es-secondary)' }}>
                  Focused, distraction-free question sheets with step-by-step hints on demand.
                </p>
                <button type="button" className="es-btn es-btn-cobalt" style={{ width: '100%' }} onClick={() => launchModuleQuiz(activeModule.id)}>
                  Open Problem Set <ArrowRight size={15} />
                </button>
              </aside>
            </div>
          </>
        )}

        {screen === 'quiz' && (
          <div className="es-quiz-wrap">
            <div className="es-lead-beat" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 18 }}>
              {GENRE_FILTERS.map(item => (
                <button
                  key={item.id}
                  type="button"
                  className="es-pill"
                  aria-pressed={!quiz.moduleFilter && quiz.filter === item.id}
                  onClick={() => quiz.applyFilter(item.id)}
                >
                  {item.label}
                </button>
              ))}
              {quiz.moduleFilter && (
                <button type="button" className="es-pill" aria-pressed="true" onClick={() => quiz.jumpToModule(null)}>
                  CLEAR MODULE ×
                </button>
              )}
            </div>

            <article className="es-sheet es-support-beat">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, paddingBottom: 14, borderBottom: '1px solid var(--es-rule)' }}>
                <span className="es-mono-kicker">
                  PROBLEM {String(quiz.index + 1).padStart(2, '0')} / {String(quiz.questions.length).padStart(2, '0')} · {quiz.question.moduleLabel.toUpperCase()}
                </span>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button type="button" className="es-pill" aria-pressed={quiz.attempt.hintOpen} onClick={quiz.toggleHint} aria-label="Toggle hint">
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><Lightbulb size={12} /> HINT</span>
                  </button>
                  <button type="button" className="es-pill" aria-pressed={quiz.isFlagged} onClick={quiz.toggleFlag} aria-label="Flag question">
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><Flag size={12} /> FLAG</span>
                  </button>
                </div>
              </div>

              {quiz.question.lead && (
                <p style={{ margin: '18px 0 6px', fontSize: 14.5, color: 'var(--es-secondary)' }}>{quiz.question.lead}</p>
              )}
              <h2 className="es-q-prompt">{quiz.question.prompt}</h2>

              {quiz.question.mathLatex && <KatexFormula latex={quiz.question.mathLatex} display />}
              {quiz.question.diagram && <EngineeringDiagram kind={quiz.question.diagram} caption={quiz.question.diagramCaption} />}
              {quiz.question.code && (
                <div className="es-code">
                  <div className="es-code-head">LISTING · {quiz.question.code.language}</div>
                  <pre><code>{quiz.question.code.source}</code></pre>
                </div>
              )}

              {(quiz.question.mode === 'single' || quiz.question.mode === 'multiple') && quiz.question.options && (
                <div style={{ display: 'grid', gap: 10, margin: '20px 0' }}>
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
                        className="es-opt"
                        data-state={state || undefined}
                        aria-pressed={selected}
                        onClick={() => quiz.toggleOption(opt.id)}
                      >
                        <span className="es-opt-marker">{LETTERS[idx] ?? `${idx + 1}.`}</span>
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
                    className="es-num-input"
                    value={quiz.attempt.numericValue}
                    disabled={quiz.attempt.checked}
                    placeholder={quiz.question.numericAnswer.placeholder}
                    aria-label={`Numeric answer in ${quiz.question.numericAnswer.unit}`}
                    onChange={e => quiz.setNumeric(e.target.value)}
                  />
                  <span className="es-mono-kicker" style={{ fontSize: 13 }}>{quiz.question.numericAnswer.unit}</span>
                </div>
              )}

              {quiz.question.mode === 'matching' && quiz.question.matchingPairs && (
                <div style={{ display: 'grid', gap: 10, margin: '18px 0' }}>
                  {quiz.question.matchingPairs.map(pair => {
                    const chosen = quiz.attempt.matchingMap[pair.left] || '';
                    return (
                      <div key={pair.left} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10, padding: '12px 14px', borderRadius: 10, border: '1px solid var(--es-rule)', background: 'var(--es-paper)' }}>
                        <strong style={{ fontSize: 14 }}>{pair.left}</strong>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                          {quiz.question.matchingPairs!.map(opt => (
                            <button
                              key={opt.right}
                              type="button"
                              className="es-pill"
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
                <div style={{ marginTop: 12, padding: '12px 15px', borderLeft: '3px solid var(--es-action)', background: 'var(--es-paper)', fontSize: 13.5 }} role="note">
                  <strong>Margin note:</strong> {quiz.question.hint}
                </div>
              )}

              {quiz.attempt.checked && (
                <div
                  role="status"
                  style={{
                    marginTop: 16, padding: '15px 16px', borderRadius: 10, fontSize: 14,
                    borderLeft: `3px solid ${quiz.attempt.correct ? '#1fa85e' : '#d99b00'}`,
                    background: quiz.attempt.correct ? 'var(--es-correct-bg)' : 'var(--es-retry-bg)',
                    color: quiz.attempt.correct ? 'var(--es-correct-ink)' : 'var(--es-retry-ink)'
                  }}
                >
                  <div style={{ fontFamily: 'var(--es-serif)', fontWeight: 700, fontSize: 16, marginBottom: 4 }}>
                    {quiz.attempt.correct ? 'Correct Solution' : 'Review & Retry'}
                  </div>
                  <div>{quiz.question.explanation}</div>
                  {quiz.question.explanationLatex && <div style={{ marginTop: 8 }}><KatexFormula latex={quiz.question.explanationLatex} /></div>}
                </div>
              )}

              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginTop: 22, paddingTop: 18, borderTop: '1px solid var(--es-rule)' }}>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button type="button" className="es-btn es-btn-outline" disabled={quiz.index === 0} onClick={() => quiz.go(quiz.index - 1)}>
                    <ChevronLeft size={15} /> Prev
                  </button>
                  <button type="button" className="es-btn es-btn-outline" disabled={quiz.index >= quiz.questions.length - 1} onClick={() => quiz.go(quiz.index + 1)}>
                    Next <ChevronRight size={15} />
                  </button>
                </div>

                {!quiz.attempt.checked ? (
                  <button type="button" className="es-btn es-btn-ink" disabled={!quiz.canCheck} onClick={quiz.checkCurrent}>
                    Check Answer
                  </button>
                ) : quiz.attempt.correct ? (
                  <button type="button" className="es-btn es-btn-correct" onClick={() => quiz.go(Math.min(quiz.questions.length - 1, quiz.index + 1))}>
                    Next Problem <ArrowRight size={15} />
                  </button>
                ) : (
                  <button type="button" className="es-btn es-btn-retry" onClick={quiz.retryCurrent}>
                    Retry Problem
                  </button>
                )}
              </div>
            </article>
          </div>
        )}

        {screen === 'you' && (
          <>
            <header className="es-lead-beat" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 14 }}>
              <div>
                <div className="es-mono-kicker">STUDY NOTEBOOK · {SYNTHETIC_STUDENT.batch.toUpperCase()}</div>
                <h1 className="es-headline">{SYNTHETIC_STUDENT.name}</h1>
              </div>
              <div style={{ display: 'flex', gap: 6 }} role="tablist" aria-label="Activity range">
                {(['Week', 'Month', 'Year'] as const).map(p => (
                  <button key={p} type="button" role="tab" className="es-pill" aria-selected={period === p} onClick={() => setPeriod(p)}>
                    {p.toUpperCase()}
                  </button>
                ))}
              </div>
            </header>

            <div className="es-rule" />

            <div className="es-spread es-support-beat">
              <section className="es-sheet">
                <div className="es-mono-kicker">REVISION LOG · {period.toUpperCase()}</div>
                <h2 style={{ margin: '6px 0 18px', fontFamily: 'var(--es-serif)', fontSize: 22 }}>Questions Solved</h2>
                <div style={{ display: 'grid', gridTemplateColumns: `repeat(${SYNTHETIC_ACTIVITY[period].length}, 1fr)`, gap: 12, alignItems: 'end', height: 155, borderBottom: '1px solid var(--es-rule)', paddingBottom: 6 }}>
                  {(() => {
                    const rows = SYNTHETIC_ACTIVITY[period];
                    const max = Math.max(...rows.map(r => r.total));
                    return rows.map(r => (
                      <div key={r.label} style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', alignItems: 'center', gap: 8 }}>
                        <div style={{ width: '100%', maxWidth: 28, flex: 1, display: 'flex', alignItems: 'flex-end' }}>
                          <div style={{ width: '100%', height: `${Math.round((r.total / max) * 100)}%`, background: '#e4e1d9', borderRadius: '4px 4px 0 0', overflow: 'hidden', display: 'flex', alignItems: 'flex-end', transition: 'height 220ms var(--es-ease)' }}>
                            <div style={{ width: '100%', height: `${Math.round((r.correct / r.total) * 100)}%`, background: '#1a1917' }} />
                          </div>
                        </div>
                        <span className="es-mono-kicker" style={{ fontSize: 10 }}>{r.label}</span>
                      </div>
                    ));
                  })()}
                </div>
              </section>

              <aside className="es-side-column">
                <div className="es-mono-kicker" style={{ color: 'var(--es-action)', marginBottom: 10 }}>SMART PRACTICE PRIORITY</div>
                <div className="es-index-list">
                  {SYNTHETIC_SMART_PRIORITIES.map(item => (
                    <button key={item.id} type="button" className="es-row-btn" onClick={() => launchModuleQuiz(item.moduleId)}>
                      <div>
                        <div style={{ fontWeight: 650, fontSize: 13.5 }}>{item.topic}</div>
                        <div className="es-mono-kicker" style={{ marginTop: 2 }}>{item.module} · {item.misses} MISSES</div>
                      </div>
                      <ArrowRight size={14} />
                    </button>
                  ))}
                </div>
              </aside>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
