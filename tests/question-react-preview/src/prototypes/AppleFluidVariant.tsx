import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, BarChart3, BookOpen, Check, ChevronLeft, ChevronRight, Flag, Home, Layers, Lightbulb, Sparkles, Volume2, VolumeX, Zap } from 'lucide-react';
import {
  SYNTHETIC_ACTIVITY,
  SYNTHETIC_MODULES,
  SYNTHETIC_SMART_PRIORITIES,
  SYNTHETIC_STUDENT,
  type ProtoScreen
} from './syntheticData';
import { EngineeringDiagram, KatexFormula } from './MathAndVisuals';
import { isSpringSettled, playTactileTick, projectMomentum, rubberband, stepSpring, type SpringState } from './springPhysics';
import { useProtoQuiz, type GenreFilter } from './useProtoQuiz';
import './apple-fluid.css';

interface VariantProps {
  screen: ProtoScreen;
  onScreenChange: (next: ProtoScreen) => void;
}

const NAV_ITEMS: { id: ProtoScreen; label: string; Icon: typeof Home }[] = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'path', label: 'Study Path', Icon: Layers },
  { id: 'quiz', label: 'Practice', Icon: BookOpen },
  { id: 'you', label: 'You', Icon: BarChart3 }
];

const GENRES: { id: GenreFilter; label: string }[] = [
  { id: 'all', label: 'All 20' },
  { id: 'math', label: 'Math' },
  { id: 'diagram', label: 'Diagrams' },
  { id: 'code', label: 'Code' },
  { id: 'multi', label: 'Multi' },
  { id: 'numeric', label: 'Numeric' },
  { id: 'matching', label: 'Matching' }
];

const CARD_STRIDE = 222; // 210px card + 12px gap
const LETTERS = ['A', 'B', 'C', 'D'];

export function AppleFluidVariant({ screen, onScreenChange }: VariantProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [selectedTopicId, setSelectedTopicId] = useState(SYNTHETIC_MODULES[0].topics[1].id);
  const [pathTab, setPathTab] = useState<'topics' | 'papers'>('topics');
  const [period, setPeriod] = useState<keyof typeof SYNTHETIC_ACTIVITY>('Week');
  const [soundOn, setSoundOn] = useState(true);
  const quiz = useProtoQuiz();

  const activeModule = SYNTHETIC_MODULES[selectedIndex] ?? SYNTHETIC_MODULES[0];
  const activeTopic = activeModule.topics.find(t => t.id === selectedTopicId) ?? activeModule.topics[0];

  // Interruptible spring indicator for floating nav pill (Apple §3-§4)
  const navBtnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const pillRef = useRef<HTMLSpanElement>(null);
  const pillSpringRef = useRef<{ x: SpringState; w: SpringState; raf: number; initialized: boolean }>({
    x: { value: 0, velocity: 0 },
    w: { value: 0, velocity: 0 },
    raf: 0,
    initialized: false
  });

  useLayoutEffect(() => {
    const idx = NAV_ITEMS.findIndex(item => item.id === screen);
    const btn = navBtnRefs.current[idx];
    const pill = pillRef.current;
    if (!btn || !pill) return;

    const targetX = btn.offsetLeft;
    const targetW = btn.offsetWidth;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const s = pillSpringRef.current;
    cancelAnimationFrame(s.raf);

    if (!s.initialized || reduced) {
      s.x = { value: targetX, velocity: 0 };
      s.w = { value: targetW, velocity: 0 };
      s.initialized = true;
      pill.style.width = `${targetW}px`;
      pill.style.transform = `translateX(${targetX}px)`;
      return;
    }

    let last = performance.now();
    const params = { dampingRatio: 1.0, response: 0.3 };
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      s.x = stepSpring(s.x, targetX, params, dt);
      s.w = stepSpring(s.w, targetW, params, dt);
      pill.style.width = `${Math.max(24, s.w.value)}px`;
      pill.style.transform = `translateX(${s.x.value}px)`;
      if (!isSpringSettled(s.x, targetX) || !isSpringSettled(s.w, targetW)) {
        s.raf = requestAnimationFrame(tick);
      } else {
        s.x = { value: targetX, velocity: 0 };
        s.w = { value: targetW, velocity: 0 };
        pill.style.width = `${targetW}px`;
        pill.style.transform = `translateX(${targetX}px)`;
      }
    };
    s.raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(s.raf);
  }, [screen]);

  // Draggable momentum carousel with rubber-banding & velocity handoff (Apple §2-§6, §9)
  const carouselTrackRef = useRef<HTMLDivElement>(null);
  const carouselSpring = useRef<{
    state: SpringState;
    target: number;
    raf: number;
    dragging: boolean;
    startX: number;
    startVal: number;
    moved: boolean;
    samples: { x: number; t: number }[];
  }>({
    state: { value: 0, velocity: 0 },
    target: 0,
    raf: 0,
    dragging: false,
    startX: 0,
    startVal: 0,
    moved: false,
    samples: []
  });

  const maxOffset = -(SYNTHETIC_MODULES.length - 1) * CARD_STRIDE;

  const paintCarousel = (x: number) => {
    if (carouselTrackRef.current) {
      carouselTrackRef.current.style.transform = `translate3d(${x}px, 0, 0)`;
    }
  };

  const animateCarouselTo = (targetIndex: number, initialVelocity = 0, flick = false) => {
    const clampedIndex = Math.max(0, Math.min(SYNTHETIC_MODULES.length - 1, targetIndex));
    const targetX = -clampedIndex * CARD_STRIDE;
    const c = carouselSpring.current;
    cancelAnimationFrame(c.raf);
    c.target = targetX;
    c.state.velocity = initialVelocity;

    setSelectedIndex(prev => {
      if (prev !== clampedIndex) {
        const nextMod = SYNTHETIC_MODULES[clampedIndex];
        if (nextMod?.topics[0]) setSelectedTopicId(nextMod.topics[0].id);
        playTactileTick('snap', soundOn);
      }
      return clampedIndex;
    });

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      c.state = { value: targetX, velocity: 0 };
      paintCarousel(targetX);
      return;
    }

    const params = flick
      ? { dampingRatio: 0.82, response: 0.36 }
      : { dampingRatio: 1.0, response: 0.32 };

    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      c.state = stepSpring(c.state, targetX, params, dt);
      paintCarousel(c.state.value);
      if (!isSpringSettled(c.state, targetX, 0.25)) {
        c.raf = requestAnimationFrame(tick);
      } else {
        c.state = { value: targetX, velocity: 0 };
        paintCarousel(targetX);
      }
    };
    c.raf = requestAnimationFrame(tick);
  };

  useEffect(() => {
    paintCarousel(-selectedIndex * CARD_STRIDE);
    carouselSpring.current.state = { value: -selectedIndex * CARD_STRIDE, velocity: 0 };
    return () => cancelAnimationFrame(carouselSpring.current.raf);
  }, [screen]);

  const onCarouselPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const c = carouselSpring.current;
    cancelAnimationFrame(c.raf); // Interrupt mid-flight from exact live value!
    c.dragging = true;
    c.moved = false;
    c.startX = e.clientX;
    c.startVal = c.state.value;
    c.samples = [{ x: e.clientX, t: performance.now() }];
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onCarouselPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const c = carouselSpring.current;
    if (!c.dragging) return;
    const dx = e.clientX - c.startX;
    if (Math.abs(dx) > 6) c.moved = true;
    const raw = c.startVal + dx;
    let next = raw;
    if (raw > 0) next = rubberband(raw, 220, 0.55);
    else if (raw < maxOffset) next = maxOffset - rubberband(maxOffset - raw, 220, 0.55);
    c.state.value = next;
    paintCarousel(next);
    const now = performance.now();
    c.samples.push({ x: e.clientX, t: now });
    if (c.samples.length > 5) c.samples.shift();
  };

  const onCarouselPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const c = carouselSpring.current;
    if (!c.dragging) return;
    c.dragging = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    let velocity = 0;
    if (c.samples.length >= 2) {
      const first = c.samples[0];
      const last = c.samples[c.samples.length - 1];
      const dt = Math.max(1, last.t - first.t) / 1000;
      velocity = (last.x - first.x) / dt;
    }
    const projectedX = c.state.value + projectMomentum(velocity, 0.992);
    const targetIdx = Math.round(-projectedX / CARD_STRIDE);
    animateCarouselTo(targetIdx, velocity, Math.abs(velocity) > 180);
  };

  const launchModuleQuiz = (modId: string) => {
    playTactileTick('tap', soundOn);
    quiz.jumpToModule(modId);
    onScreenChange('quiz');
  };

  const handleCheck = () => {
    const ok = quiz.checkCurrent();
    playTactileTick(ok ? 'correct' : 'retry', soundOn);
  };

  return (
    <div className="af-root" data-proto-variant="apple-fluid">
      <div className="af-header-wrap">
        <header className="af-header-bar">
          <button
            type="button"
            className="af-brand"
            onPointerDown={() => playTactileTick('tap', soundOn)}
            onClick={() => onScreenChange('home')}
          >
            <span className="af-brand-orb" aria-hidden="true">M</span>
            <span>Mora</span>
          </button>

          <nav className="af-nav-track" aria-label="Apple Fluid navigation">
            <span ref={pillRef} className="af-nav-pill" aria-hidden="true" />
            {NAV_ITEMS.map(({ id, label, Icon }, idx) => (
              <button
                key={id}
                ref={node => { navBtnRefs.current[idx] = node; }}
                type="button"
                className="af-nav-btn"
                aria-current={screen === id ? 'page' : undefined}
                onPointerDown={() => playTactileTick('tap', soundOn)}
                onClick={() => onScreenChange(id)}
              >
                <Icon size={15} aria-hidden="true" />
                <span>{label}</span>
              </button>
            ))}
          </nav>

          <button
            type="button"
            className="af-sound-btn"
            aria-pressed={soundOn}
            aria-label={soundOn ? 'Mute tactile sound' : 'Enable tactile sound'}
            title={soundOn ? 'Tactile sound on' : 'Tactile sound muted'}
            onClick={() => {
              const next = !soundOn;
              setSoundOn(next);
              if (next) playTactileTick('snap', true);
            }}
          >
            {soundOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>
        </header>
      </div>

      <main className="af-main">
        {screen === 'home' && (
          <>
            <h1 className="af-display">Welcome back, {SYNTHETIC_STUDENT.name}</h1>
            <p className="af-subtitle">Drag or flick the module deck below — springs catch mid-flight with rubber-band edges.</p>

            <div className="af-home-grid">
              <aside className="af-card">
                <div className="af-kicker">Daily Momentum</div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginTop: 8 }}>
                  <span style={{ fontSize: 48, fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>
                    {SYNTHETIC_STUDENT.streak}
                  </span>
                  <span style={{ fontWeight: 650, color: 'var(--af-secondary)', fontSize: 15 }}>day streak</span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6, margin: '18px 0' }}>
                  {SYNTHETIC_STUDENT.weekDays.map(d => (
                    <div key={d.day} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                      <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--af-secondary)' }}>{d.day[0]}</span>
                      <span style={{
                        width: 32, height: 32, borderRadius: 999, display: 'grid', placeItems: 'center',
                        background: d.done ? 'rgba(59,91,255,0.12)' : 'rgba(15,23,42,0.05)',
                        color: d.done ? '#3b5bff' : '#94a3b8'
                      }}>
                        {d.done ? <Zap size={14} /> : '·'}
                      </span>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 18 }}>
                  <div style={{ padding: '12px 14px', borderRadius: 16, background: '#f8fafc' }}>
                    <strong style={{ display: 'block', fontSize: 22, fontWeight: 750, fontVariantNumeric: 'tabular-nums' }}>{SYNTHETIC_STUDENT.answered}</strong>
                    <span style={{ fontSize: 11.5, fontWeight: 650, color: 'var(--af-secondary)' }}>Questions</span>
                  </div>
                  <div style={{ padding: '12px 14px', borderRadius: 16, background: '#f8fafc' }}>
                    <strong style={{ display: 'block', fontSize: 22, fontWeight: 750, fontVariantNumeric: 'tabular-nums' }}>{SYNTHETIC_STUDENT.accuracy}%</strong>
                    <span style={{ fontSize: 11.5, fontWeight: 650, color: 'var(--af-secondary)' }}>Accuracy</span>
                  </div>
                </div>

                <button type="button" className="af-btn af-btn-soft" style={{ width: '100%' }} onClick={() => { playTactileTick('tap', soundOn); onScreenChange('you'); }}>
                  View Progress <ArrowRight size={15} />
                </button>
              </aside>

              <section className="af-card" style={{ overflow: 'hidden' }}>
                <div
                  className="af-carousel-viewport"
                  onPointerDown={onCarouselPointerDown}
                  onPointerMove={onCarouselPointerMove}
                  onPointerUp={onCarouselPointerUp}
                  onPointerCancel={onCarouselPointerUp}
                >
                  <div className="af-drag-hint">
                    <span className="af-kicker" style={{ color: activeModule.accent }}>Drag or flick modules</span>
                    <span style={{ fontVariantNumeric: 'tabular-nums' }}>{selectedIndex + 1} / {SYNTHETIC_MODULES.length}</span>
                  </div>
                  <div ref={carouselTrackRef} className="af-carousel-track">
                    {SYNTHETIC_MODULES.map((mod, idx) => (
                      <button
                        key={mod.id}
                        type="button"
                        className="af-carousel-card"
                        data-active={idx === selectedIndex ? 'true' : 'false'}
                        style={{ '--mod-accent': mod.accent } as React.CSSProperties}
                        onClick={() => {
                          if (!carouselSpring.current.moved) animateCarouselTo(idx);
                        }}
                      >
                        <span style={{ display: 'inline-block', padding: '3px 9px', borderRadius: 999, background: mod.tint, color: mod.ink, fontSize: 11, fontWeight: 700 }}>
                          {mod.code}
                        </span>
                        <div style={{ marginTop: 8, fontWeight: 700, fontSize: 14.5, lineHeight: 1.3, color: 'var(--af-ink)' }}>{mod.label}</div>
                        <div style={{ marginTop: 6, fontSize: 12, color: 'var(--af-secondary)', fontVariantNumeric: 'tabular-nums' }}>
                          {mod.attempted} / {mod.total} Qs · {Math.round((mod.attempted / mod.total) * 100)}%
                        </div>
                      </button>
                    ))}
                  </div>
                  <div className="af-dots" role="group" aria-label="Module selector dots">
                    {SYNTHETIC_MODULES.map((mod, idx) => (
                      <button
                        key={mod.id}
                        type="button"
                        className="af-dot"
                        aria-label={mod.label}
                        aria-pressed={idx === selectedIndex}
                        onClick={() => animateCarouselTo(idx)}
                      />
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12, marginBottom: 14 }}>
                  <div>
                    <div className="af-kicker" style={{ color: activeModule.accent }}>Up Next · {activeModule.semester}</div>
                    <h2 style={{ margin: '3px 0 0', fontSize: 21, fontWeight: 750, letterSpacing: '-0.025em' }}>{activeModule.label}</h2>
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 650, color: 'var(--af-secondary)', fontVariantNumeric: 'tabular-nums' }}>
                    {activeModule.attempted}/{activeModule.total} Qs
                  </span>
                </div>

                <div style={{ display: 'grid', gap: 8, marginBottom: 18 }}>
                  {activeModule.topics.map(t => (
                    <button
                      key={t.id}
                      type="button"
                      className="af-step-card"
                      style={{ padding: '12px 15px', borderRadius: 16 }}
                      aria-pressed={t.id === activeTopic.id}
                      onPointerDown={() => playTactileTick('tap', soundOn)}
                      onClick={() => setSelectedTopicId(t.id)}
                    >
                      <span className="af-step-badge" style={{ width: 32, height: 32, borderRadius: 10, fontSize: 12.5 }}>
                        {t.completed ? <Check size={14} /> : t.number}
                      </span>
                      <span style={{ flex: 1, fontWeight: 600, fontSize: 14 }}>{t.label}</span>
                      <span style={{ fontSize: 12, color: 'var(--af-secondary)', fontVariantNumeric: 'tabular-nums' }}>{t.attempted}/{t.total}</span>
                    </button>
                  ))}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  <button type="button" className="af-btn af-btn-primary" onClick={() => launchModuleQuiz(activeModule.id)}>
                    Continue Practice <ArrowRight size={16} />
                  </button>
                  <button type="button" className="af-btn af-btn-soft" onClick={() => { playTactileTick('tap', soundOn); onScreenChange('path'); }}>
                    Study Path
                  </button>
                </div>
              </section>
            </div>
          </>
        )}

        {screen === 'path' && (
          <>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 14, marginBottom: 18 }}>
              <div>
                <div className="af-kicker" style={{ color: activeModule.accent }}>{activeModule.code} · {activeModule.semester}</div>
                <h1 className="af-display" style={{ marginTop: 4 }}>{activeModule.label}</h1>
              </div>
              <div className="af-seg-glass" role="tablist" aria-label="Study Path mode">
                <button type="button" role="tab" className="af-chip" aria-selected={pathTab === 'topics'} onClick={() => { playTactileTick('snap', soundOn); setPathTab('topics'); }}>
                  Topic Mastery
                </button>
                <button type="button" role="tab" className="af-chip" aria-selected={pathTab === 'papers'} onClick={() => { playTactileTick('snap', soundOn); setPathTab('papers'); }}>
                  Exam Archives
                </button>
              </div>
            </div>

            <div className="af-path-grid">
              <div style={{ display: 'grid', gap: 12 }}>
                {pathTab === 'topics' ? (
                  activeModule.topics.map(t => (
                    <button
                      key={t.id}
                      type="button"
                      className="af-step-card"
                      aria-pressed={t.id === activeTopic.id}
                      onPointerDown={() => playTactileTick('tap', soundOn)}
                      onClick={() => setSelectedTopicId(t.id)}
                    >
                      <span className="af-step-badge">{t.completed ? <Check size={16} /> : t.number}</span>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: 700, fontSize: 15 }}>{t.label}</div>
                        <div style={{ fontSize: 12.5, color: 'var(--af-secondary)', marginTop: 2 }}>
                          {t.attempted} of {t.total} questions practiced
                        </div>
                      </div>
                      <span style={{ fontWeight: 700, fontSize: 13, color: activeModule.accent, fontVariantNumeric: 'tabular-nums' }}>
                        {Math.round((t.attempted / t.total) * 100)}%
                      </span>
                    </button>
                  ))
                ) : (
                  activeModule.papers.map(paper => (
                    <div key={paper.id} className="af-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: 20 }}>
                      <div>
                        <div className="af-kicker">{paper.year}</div>
                        <div style={{ fontWeight: 700, fontSize: 16, marginTop: 2 }}>{paper.title}</div>
                        <div style={{ fontSize: 13, color: 'var(--af-secondary)' }}>{paper.questions} questions · {paper.durationMin} min</div>
                      </div>
                      <button type="button" className="af-btn af-btn-dark" onClick={() => launchModuleQuiz(activeModule.id)}>
                        Begin
                      </button>
                    </div>
                  ))
                )}
              </div>

              <aside className="af-card">
                <div className="af-kicker" style={{ color: activeModule.accent }}>Ready to practice</div>
                <h2 style={{ margin: '6px 0 6px', fontSize: 20, fontWeight: 750, letterSpacing: '-0.02em' }}>{activeTopic.label}</h2>
                <p style={{ margin: '0 0 18px', fontSize: 13.5, color: 'var(--af-secondary)' }}>
                  Instant pointer-down response and same-frame tactile audio feedback.
                </p>
                <button type="button" className="af-btn af-btn-primary" style={{ width: '100%' }} onClick={() => launchModuleQuiz(activeModule.id)}>
                  Start Practice <ArrowRight size={16} />
                </button>
              </aside>
            </div>
          </>
        )}

        {screen === 'quiz' && (
          <div className="af-quiz-wrap">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
              <div className="af-seg-glass" role="group" aria-label="Filter questions">
                {GENRES.map(g => (
                  <button
                    key={g.id}
                    type="button"
                    className="af-chip"
                    aria-pressed={!quiz.moduleFilter && quiz.filter === g.id}
                    onClick={() => { playTactileTick('snap', soundOn); quiz.applyFilter(g.id); }}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
              {quiz.moduleFilter && (
                <button type="button" className="af-btn af-btn-soft" style={{ minHeight: 34, padding: '0 14px', fontSize: 12.5 }} onClick={() => quiz.jumpToModule(null)}>
                  Clear module filter ×
                </button>
              )}
            </div>

            <article className="af-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--af-secondary)' }}>
                  <strong style={{ color: 'var(--af-ink)', fontVariantNumeric: 'tabular-nums' }}>{quiz.index + 1} / {quiz.questions.length}</strong>
                  {' · '}{quiz.question.moduleLabel}
                </span>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button type="button" className="af-sound-btn" aria-label="Toggle hint" aria-pressed={quiz.attempt.hintOpen} onClick={() => { playTactileTick('tap', soundOn); quiz.toggleHint(); }}>
                    <Lightbulb size={16} />
                  </button>
                  <button type="button" className="af-sound-btn" aria-label="Flag question" aria-pressed={quiz.isFlagged} onClick={() => { playTactileTick('tap', soundOn); quiz.toggleFlag(); }}>
                    <Flag size={16} />
                  </button>
                </div>
              </div>

              {quiz.question.lead && <p style={{ margin: '0 0 8px', fontSize: 14.5, color: 'var(--af-secondary)' }}>{quiz.question.lead}</p>}
              <h2 style={{ margin: '0 0 14px', fontSize: 19, fontWeight: 720, letterSpacing: '-0.02em', lineHeight: 1.38 }}>{quiz.question.prompt}</h2>

              {quiz.question.mathLatex && <KatexFormula latex={quiz.question.mathLatex} display />}
              {quiz.question.diagram && <EngineeringDiagram kind={quiz.question.diagram} caption={quiz.question.diagramCaption} />}
              {quiz.question.code && (
                <div className="af-code">
                  <div className="af-code-bar">{quiz.question.code.language}</div>
                  <pre><code>{quiz.question.code.source}</code></pre>
                </div>
              )}

              {(quiz.question.mode === 'single' || quiz.question.mode === 'multiple') && quiz.question.options && (
                <div style={{ display: 'grid', gap: 10, margin: '18px 0' }}>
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
                        className="af-opt"
                        data-state={state || undefined}
                        aria-pressed={selected}
                        onPointerDown={() => { if (!quiz.attempt.checked) playTactileTick('tap', soundOn); }}
                        onClick={() => quiz.toggleOption(opt.id)}
                      >
                        <span className="af-opt-letter">{LETTERS[idx] ?? idx + 1}</span>
                        <span>{opt.latex ? <KatexFormula latex={opt.latex} /> : opt.text}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {quiz.question.mode === 'numeric' && quiz.question.numericAnswer && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '16px 0' }}>
                  <input
                    type="text"
                    inputMode="decimal"
                    className="af-num-input"
                    value={quiz.attempt.numericValue}
                    disabled={quiz.attempt.checked}
                    placeholder={quiz.question.numericAnswer.placeholder}
                    aria-label={`Numeric answer in ${quiz.question.numericAnswer.unit}`}
                    onChange={e => quiz.setNumeric(e.target.value)}
                  />
                  <span style={{ fontWeight: 700, color: 'var(--af-secondary)' }}>{quiz.question.numericAnswer.unit}</span>
                </div>
              )}

              {quiz.question.mode === 'matching' && quiz.question.matchingPairs && (
                <div style={{ display: 'grid', gap: 10, margin: '16px 0' }}>
                  {quiz.question.matchingPairs.map(pair => {
                    const chosen = quiz.attempt.matchingMap[pair.left] || '';
                    return (
                      <div key={pair.left} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10, padding: '12px 14px', borderRadius: 16, background: '#f8fafc' }}>
                        <strong style={{ fontSize: 14 }}>{pair.left}</strong>
                        <div className="af-seg-glass">
                          {quiz.question.matchingPairs!.map(opt => (
                            <button
                              key={opt.right}
                              type="button"
                              className="af-chip"
                              aria-pressed={chosen === opt.right}
                              disabled={quiz.attempt.checked}
                              onClick={() => { playTactileTick('tap', soundOn); quiz.setMatch(pair.left, opt.right); }}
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
                <div style={{ marginTop: 12, padding: '13px 16px', borderRadius: 16, background: 'rgba(59,91,255,0.08)', color: '#1e3a8a', fontSize: 13.5 }} role="note">
                  <strong>Januda Hint:</strong> {quiz.question.hint}
                </div>
              )}

              {quiz.attempt.checked && (
                <div
                  role="status"
                  style={{
                    marginTop: 14, padding: '14px 16px', borderRadius: 18, fontSize: 13.5,
                    background: quiz.attempt.correct ? 'var(--af-correct-bg)' : 'var(--af-retry-bg)',
                    color: quiz.attempt.correct ? 'var(--af-correct-ink)' : 'var(--af-retry-ink)'
                  }}
                >
                  <div style={{ fontWeight: 700, marginBottom: 4 }}>
                    {quiz.attempt.correct ? 'Spot on' : 'Try once more'}
                  </div>
                  <div>{quiz.question.explanation}</div>
                  {quiz.question.explanationLatex && <div style={{ marginTop: 8 }}><KatexFormula latex={quiz.question.explanationLatex} /></div>}
                </div>
              )}

              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginTop: 20, paddingTop: 16, borderTop: '1px solid var(--af-border)' }}>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button type="button" className="af-btn af-btn-soft" disabled={quiz.index === 0} onClick={() => { playTactileTick('tap', soundOn); quiz.go(quiz.index - 1); }}>
                    <ChevronLeft size={16} /> Prev
                  </button>
                  <button type="button" className="af-btn af-btn-soft" disabled={quiz.index >= quiz.questions.length - 1} onClick={() => { playTactileTick('tap', soundOn); quiz.go(quiz.index + 1); }}>
                    Next <ChevronRight size={16} />
                  </button>
                </div>

                {!quiz.attempt.checked ? (
                  <button type="button" className="af-btn af-btn-dark" disabled={!quiz.canCheck} onClick={handleCheck}>
                    Check
                  </button>
                ) : quiz.attempt.correct ? (
                  <button type="button" className="af-btn af-btn-correct" onClick={() => { playTactileTick('snap', soundOn); quiz.go(Math.min(quiz.questions.length - 1, quiz.index + 1)); }}>
                    Continue <ArrowRight size={15} />
                  </button>
                ) : (
                  <button type="button" className="af-btn af-btn-retry" onClick={() => { playTactileTick('tap', soundOn); quiz.retryCurrent(); }}>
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
                <h1 className="af-display">{SYNTHETIC_STUDENT.name}</h1>
                <p className="af-subtitle" style={{ marginBottom: 0 }}>{SYNTHETIC_STUDENT.batch} · {SYNTHETIC_STUDENT.semester} · {quiz.stats.checkedCount} checked live</p>
              </div>
              <div className="af-seg-glass" role="tablist" aria-label="Activity period">
                {(['Week', 'Month', 'Year'] as const).map(p => (
                  <button key={p} type="button" role="tab" className="af-chip" aria-selected={period === p} onClick={() => { playTactileTick('snap', soundOn); setPeriod(p); }}>
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div className="af-home-grid">
              <section className="af-card">
                <div className="af-kicker" style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--af-action)' }}>
                  <Sparkles size={13} /> Smart Practice
                </div>
                <h2 style={{ margin: '6px 0 14px', fontSize: 19, fontWeight: 750 }}>Focus Queue</h2>
                <div style={{ display: 'grid', gap: 10 }}>
                  {SYNTHETIC_SMART_PRIORITIES.map(item => (
                    <div key={item.id} style={{ padding: '13px 15px', borderRadius: 18, background: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                      <div>
                        <div style={{ fontWeight: 650, fontSize: 13.5 }}>{item.topic}</div>
                        <div style={{ fontSize: 12, color: 'var(--af-secondary)' }}>{item.module} · {item.misses} misses</div>
                      </div>
                      <button type="button" className="af-btn af-btn-soft" style={{ minHeight: 34, padding: '0 13px', fontSize: 12.5 }} onClick={() => launchModuleQuiz(item.moduleId)}>
                        Open
                      </button>
                    </div>
                  ))}
                </div>
              </section>

              <section className="af-card">
                <div className="af-kicker">Activity · {period}</div>
                <h2 style={{ margin: '6px 0 16px', fontSize: 19, fontWeight: 750 }}>Solved & Accuracy</h2>
                <div style={{ display: 'grid', gridTemplateColumns: `repeat(${SYNTHETIC_ACTIVITY[period].length}, 1fr)`, gap: 10, alignItems: 'end', height: 160 }}>
                  {(() => {
                    const rows = SYNTHETIC_ACTIVITY[period];
                    const max = Math.max(...rows.map(r => r.total));
                    return rows.map(r => (
                      <div key={r.label} style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', alignItems: 'center', gap: 8 }}>
                        <div style={{ width: '100%', maxWidth: 34, flex: 1, display: 'flex', alignItems: 'flex-end' }}>
                          <div style={{ width: '100%', height: `${Math.round((r.total / max) * 100)}%`, borderRadius: 12, background: 'rgba(59,91,255,0.16)', overflow: 'hidden', display: 'flex', alignItems: 'flex-end', transition: 'height 260ms cubic-bezier(0.23,1,0.32,1)' }}>
                            <div style={{ width: '100%', height: `${Math.round((r.correct / r.total) * 100)}%`, background: 'linear-gradient(180deg, #4b68ff, #3b5bff)' }} />
                          </div>
                        </div>
                        <span style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--af-secondary)' }}>{r.label}</span>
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
