import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import '../../../js/question_runtime.js';
import '../../../js/content_schema.js';
import crest from '../../../assets/mora-design/v1/mora-crest.webp?url';
import mascot from '../../../assets/mascot/v1/mascot.svg?url';
import { fixturePack, questions } from './tsx-fixtures';
import { BranchingFlowchart } from './BranchingFlowchart';
import { QuestionVisual, readVisual } from './QuestionVisuals';
import type { Block, Pair, Question, Response } from './tsx-fixtures';
import './tsx-player.css';

type Grade = { automatic: boolean; correct: boolean | null };
type Evaluation = Grade & { submitted: boolean; assessment?: string };
type Entry = { value: Response; grade?: Evaluation; first?: Evaluation; flagged?: boolean; hintsShown?: number };
type SessionMode = 'practice' | 'exam';
declare global {
  interface Window {
    MoraQuestionRuntime: { grade(question: Question, value: Response): Grade };
    MoraContentSchema: { validate(pack: typeof fixturePack): void };
  }
}

function Formula({ latex, display = false }: { latex: string; display?: boolean }) {
  const html = katex.renderToString(latex, { displayMode: display, throwOnError: false, trust: false, maxExpand: 500 });
  return <span className={display ? 'formula-display' : undefined} dangerouslySetInnerHTML={{ __html: html }} />;
}

function Inline({ value }: { value: string }) {
  return <>{value.split(/(\$[^$\n]+\$)/g).map((part, i) => part.startsWith('$') && part.endsWith('$') && part.length > 2
    ? <Formula key={i} latex={part.slice(1, -1)} /> : part)}</>;
}

function Flowchart() {
  const process = [['Start', 26], ['Read the input', 92], ['Double the value', 158], ['Print the result', 224], ['End', 290]] as const;
  return <svg viewBox="0 0 400 350" role="img" aria-label="Flowchart: start, read the input, double the value, print the result, end">
    {process.map(([title, y], i) => <g key={title}>
      {i > 0 && <path d={`M200 ${y - 22}V${y}m-5 -6 5 6 5 -6`} fill="none" stroke="#5a5262" strokeWidth="1.5" />}
      <rect x="109" y={y} width="182" height="44" rx={i === 0 || i === 4 ? 22 : 6}
        fill={i === 0 || i === 4 ? '#241924' : i === 2 ? '#f5f0ff' : '#fff'} stroke="#453c4a" />
      <text x="200" y={y + 27} textAnchor="middle" fontSize="15" fill={i === 0 || i === 4 ? '#fff' : '#211922'}>{title}</text>
    </g>)}
  </svg>;
}

function CodeBlock({ block }: { block: Extract<Block, { type: 'code' }> }) {
  const [copy, setCopy] = useState('Copy');
  async function copyCode() {
    try { await navigator.clipboard.writeText(block.value); setCopy('Copied'); }
    catch { setCopy('Copy unavailable'); }
  }
  return <div className="code-box"><div className="asset-head"><span>{block.language}</span>
    <button type="button" className="pill tiny" onClick={copyCode}>{copy}</button></div>
    <pre tabIndex={0} aria-label={block.language + ' source'}><code>{block.value}</code></pre></div>;
}

const figureTitles: Record<string, string> = {
  flowchart: 'Fig. 1 · Algorithm Flowchart',
  branching_flowchart: 'Fig. 1 · Branching Flowchart'
};

function QuestionFigure({ assetId }: { assetId: string }) {
  if (assetId === 'flowchart') return <Flowchart />;
  if (assetId === 'branching_flowchart') return <BranchingFlowchart />;
  return <p>Figure unavailable</p>;
}

function Blocks({ blocks, enlarge }: { blocks: Block[]; enlarge?: (id: string) => void }) {
  return <>{blocks.map((block, i) => {
    if (block.type === 'math') return <div className="equation-box" tabIndex={0} key={i}><Formula latex={block.latex} display /></div>;
    if (block.type === 'code') return <CodeBlock block={block} key={i} />;
    if (block.type === 'table') return <div className="table-box" tabIndex={0} key={i}><table>
      <thead><tr>{block.rows[0].map((value, j) => <th key={j} scope="col"><Inline value={value} /></th>)}</tr></thead>
      <tbody>{block.rows.slice(1).map((row, j) => <tr key={j}>{row.map((value, k) => <td key={k}><Inline value={value} /></td>)}</tr>)}</tbody>
    </table></div>;
    if (block.type === 'image') return <figure className="figure-box" key={i}>
      <div className="asset-head"><figcaption>{figureTitles[block.assetId] ?? 'Figure'}</figcaption>
        {enlarge && figureTitles[block.assetId] && <button type="button" className="pill tiny" onClick={() => enlarge(block.assetId)}>↗ Enlarge figure</button>}</div>
      <div className={`figure-art${block.assetId === 'branching_flowchart' ? ' figure-art-large' : ''}`}><QuestionFigure assetId={block.assetId} /></div>
    </figure>;
    const lines = block.value.split('\n');
    if (lines.length > 1 && lines.every(line => /^(?:[IVX]+|\d+)\.[ ]/.test(line))) {
      return <ul className="statements-box" key={i}>{lines.map((line, j) => {
        const markEnd = line.indexOf('.') + 1;
        return <li key={j}><span>{line.slice(0, markEnd)}</span><div><Inline value={line.slice(markEnd).trim()} /></div></li>;
      })}</ul>;
    }
    return <p className="prompt-line" key={i}><Inline value={block.value} /></p>;
  })}</>;
}

function ready(question: Question, value: Response) {
  if (!value) return false;
  if (question.answer.mode === 'matching') return Array.isArray(value) && value.length === question.matching?.left.length;
  if (question.answer.mode === 'numeric') return Array.isArray(value) &&
    value.length === question.fields?.length && value.every(v => typeof v === 'string' && v.trim() && Number.isFinite(Number(v)));
  return Array.isArray(value) ? value.length > 0 && value.every(v => typeof v === 'string' && v.trim()) : !!value.trim();
}

function ResponseEditor({ question, entry, showVerdict, locked, onChange }: {
  question: Question; entry: Entry; showVerdict: boolean; locked: boolean;
  onChange: (value: Response) => void;
}) {
  const mode = question.answer.mode;
  const value = entry.value;
  if (mode === 'single' || mode === 'multiple') {
    const ids = (answer: Question['answer']['value']) => (Array.isArray(answer) ? answer : [answer]).filter((id): id is string => typeof id === 'string');
    const selected = ids(value);
    const expected = ids(question.answer.value);
    const wide = question.options?.some(option => option.body.some(block => block.type !== 'text' || block.value.length > 38));
    return <fieldset className={`choice-grid${wide ? ' wide' : ''}`} disabled={locked}>
      <legend className="sr-only">{mode === 'multiple' ? 'Select all correct answers' : 'Select one answer'}</legend>
      {question.options?.map(option => {
        const chosen = selected.includes(option.label);
        const verdict = showVerdict ? expected.includes(option.label) ? 'correct' : chosen ? 'wrong' : '' : chosen ? 'selected' : '';
        return <label className="choice" data-state={verdict} key={option.label}>
          <input type={mode === 'single' ? 'radio' : 'checkbox'} name="question-choice"
            checked={chosen} onChange={() => onChange(mode === 'single' ? option.label :
              chosen ? selected.filter(v => v !== option.label) : [...selected, option.label])} />
          <span className="choice-letter" aria-hidden="true">{option.label.toUpperCase()}</span>
          <span className="choice-content"><Blocks blocks={option.body} /></span>
          {verdict === 'correct' || verdict === 'wrong' ? <span className="verdict-mark" aria-label={verdict === 'correct' ? 'Correct' : 'Incorrect'}>{verdict === 'correct' ? '✓' : '×'}</span> : null}
        </label>;
      })}
    </fieldset>;
  }
  if (mode === 'matching') {
    const matches = Array.isArray(value) ? value as Pair[] : [];
    return <fieldset className="response-fields" disabled={locked}>
      <legend className="sr-only">Match the pairs</legend>
      {question.matching?.left.map(item => <label className="field-row matching-row" key={item.id}>
        <span><Blocks blocks={item.body} /></span>
        <select className="match-select" value={matches.find(pair => pair.leftId === item.id)?.rightId ?? ''}
          onChange={event => {
            const right = event.currentTarget.value;
            const rest = matches.filter(pair => pair.leftId !== item.id);
            onChange(right ? [...rest, { leftId: item.id, rightId: right }] : rest);
          }}>
          <option value="">Choose a match</option>
          {question.matching?.right.map(right => <option key={right.id} value={right.id}
            disabled={!question.matching?.allowReuse && matches.some(pair => pair.leftId !== item.id && pair.rightId === right.id)}>
            {right.body.map(block => block.type === 'text' ? block.value : '').join(' ')}
          </option>)}
        </select>
      </label>)}
    </fieldset>;
  }
  if (mode === 'numeric') {
    const entries = Array.isArray(value) ? value as string[] : [];
    return <fieldset className="response-fields" disabled={locked}>
      <legend className="sr-only">Numeric answers</legend>
      {question.fields?.map(({ label, unit }, index) => <label className="field-row" key={label}>
        <span>{label}</span><span className="unit-field"><input inputMode="decimal" value={entries[index] ?? ''}
          onChange={event => onChange(question.fields!.map((_, i) => i === index ? event.currentTarget.value : entries[i] ?? ''))} />
          <span>{unit}</span></span>
      </label>)}
    </fieldset>;
  }
  const code = question.type === 'code_output';
  const raw = typeof value === 'string' ? value : Array.isArray(value) && typeof value[0] === 'string' ? value[0] : '';
  return <label className="written-field">
    <span>{code ? 'Program output' : 'Your answer'}</span>
    {code || mode !== 'text' ?
      <textarea className={code ? 'monospace' : ''} disabled={locked} rows={code ? 4 : 5} value={raw}
        onChange={event => onChange(mode === 'text' ? [event.currentTarget.value] : event.currentTarget.value)} /> :
      <input disabled={locked} value={raw} onChange={event => onChange([event.currentTarget.value])} />}
  </label>;
}

const empty: Entry = { value: null };

function App() {
  const [mode, setMode] = useState<SessionMode>('practice');
  const [index, setIndex] = useState(0);
  const [session, setSession] = useState<Record<SessionMode, Record<string, Entry>>>({ practice: {}, exam: {} });
  const [paused, setPaused] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [summary, setSummary] = useState(false);
  const [exited, setExited] = useState(false);
  const [examFinished, setExamFinished] = useState(false);
  const [tutorView, setTutorView] = useState<'hints' | 'explanation' | null>(null);
  const tutorTitle = useRef<HTMLHeadingElement>(null);
  const tutorTrigger = useRef<HTMLButtonElement>(null);
  const paper = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [dialogType, setDialogType] = useState<'figure' | 'exit'>('figure');
  const [figureId, setFigureId] = useState('flowchart');
  const question = questions[index];
  const entry = session[mode][question.id] ?? empty;
  const reviewingExam = mode === 'exam' && examFinished;
  const grade = reviewingExam ? { ...window.MoraQuestionRuntime.grade(question, entry.value), submitted: ready(question, entry.value) } :
    mode === 'practice' ? entry.grade : undefined;
  const auto = grade?.automatic;
  const reference = question.body.filter(block => block.type === 'image' || block.type === 'code');
  const prompt = question.body.filter(block => block.type !== 'image' && block.type !== 'code');
  const visual = tutorView === 'explanation' && grade?.submitted ? readVisual(question.visual) : undefined;
  const hintCount = entry.hintsShown ?? 0;
  const hints = question.hints ?? [];
  const last = index === questions.length - 1;

  useEffect(() => {
    if (paused || summary || reviewingExam) return;
    const timer = window.setInterval(() => setSeconds(value => value + 1), 1000);
    return () => window.clearInterval(timer);
  }, [paused, summary, reviewingExam]);

  useEffect(() => {
    if (tutorView) tutorTitle.current?.focus({ preventScroll: true });
  }, [tutorView]);

  function update(patch: Partial<Entry>) {
    setSession(previous => ({
      ...previous, [mode]: { ...previous[mode], [question.id]: { ...(previous[mode][question.id] ?? empty), ...patch } }
    }));
  }

  function navigate(next: number) {
    if (next < 0 || next >= questions.length) return;
    setIndex(next);
    setTutorView(null);
    paper.current?.scrollTo(0, 0);
  }

  function switchMode(next: SessionMode) {
    if (next === mode) return;
    setMode(next);
    setPaused(false);
    setSeconds(0);
    setSummary(false);
    setExited(false);
    navigate(0);
  }

  function check() {
    if (!ready(question, entry.value) || paused || entry.grade || mode !== 'practice') return;
    const result = { ...window.MoraQuestionRuntime.grade(question, entry.value), submitted: true };
    update({ grade: result, first: entry.first ?? result });
    if (question.answer.mode === 'manual') setTutorView(null);
    else if (question.answer.mode === 'self_mark' || tutorView === 'hints') setTutorView('explanation');
  }

  function openHints() {
    if (!hintCount) update({ hintsShown: 1 });
    setTutorView('hints');
  }

  function closeTutor() {
    setTutorView(null);
    tutorTrigger.current?.focus({ preventScroll: true });
  }

  function openDialog(type: 'figure' | 'exit') {
    setDialogType(type);
    dialog.current?.showModal();
  }

  function finish() {
    if (mode === 'exam') setExamFinished(true);
    setTutorView(null);
    setExited(false);
    setSummary(true);
  }

  function restart() {
    setSession(previous => ({ ...previous, [mode]: {} }));
    if (mode === 'exam') setExamFinished(false);
    setPaused(false);
    setSeconds(0);
    setSummary(false);
    setExited(false);
    navigate(0);
  }

  const totals = questions.reduce((result, sample) => {
    const item = session[mode][sample.id];
    if (!item) return result;
    const evaluation = mode === 'exam' ? examFinished && ready(sample, item.value) ? { ...window.MoraQuestionRuntime.grade(sample, item.value), submitted: true } : undefined : item.first;
    if (evaluation?.automatic) { result.marked++; if (evaluation.correct) result.correct++; }
    else if (evaluation?.submitted) result.written++;
    return result;
  }, { marked: 0, correct: 0, written: 0 });
  const time = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

  return <div className="player">
    <header className="session-header">
      <div className="session-bar">
        <div className="session-left">
          <button type="button" className="circle" aria-label="Exit session" onClick={() => openDialog('exit')}>×</button>
          <div className="mode-switch" aria-label="Session mode" role="group">
            <button type="button" aria-pressed={mode === 'practice'} onClick={() => switchMode('practice')}>Practice</button>
            <button type="button" aria-pressed={mode === 'exam'} onClick={() => switchMode('exam')}>Exam Mode</button>
          </div>
        </div>
        <nav className="progress-nav" aria-label="Question navigation">
          <button type="button" className="circle" aria-label="Previous question" disabled={paused || index === 0 || summary} onClick={() => navigate(index - 1)}>‹</button>
          <progress aria-label="Question position" value={index + 1} max={questions.length} />
          <button type="button" className="circle" aria-label="Next question" disabled={paused || last || summary} onClick={() => navigate(index + 1)}>›</button>
        </nav>
        <div className="session-right"><span className="timer" aria-label="Elapsed time">◷ {time}</span>
          <button type="button" className="pill tiny pause" disabled={summary || reviewingExam} onClick={() => setPaused(!paused)}>{paused ? 'Resume' : 'Pause'}</button>
          <span className="position">{index + 1} / {questions.length}</span></div>
      </div>
      <div className="metadata">
        <div className="chips"><span className="chip question-no">Question {index + 1}</span>
          <span className="chip subject">{question.subject}</span>
          <span className="chip">{question.year}</span>
        </div>
        <div className="metadata-actions">
          <label className="sample-jump"><span className="sr-only">Select a sample</span><select disabled={paused || summary}
            value={index} onChange={event => navigate(Number(event.currentTarget.value))}>
            {questions.map((sample, i) => <option value={i} key={sample.id}>
              {session[mode][sample.id]?.flagged ? `${sample.title} · Flagged` : sample.title}
            </option>)}
          </select></label>
          <button type="button" className="flag-toggle" disabled={paused || summary}
            aria-label="Flag question for review" aria-pressed={!!entry.flagged} title="Flag question for review"
            onClick={() => update({ flagged: !entry.flagged })}>
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 21V4m0 1c5-5 9 4 14 0v11c-5 4-9-5-14 0" />
            </svg>
            <span>{entry.flagged ? 'Flagged' : 'Flag'}</span>
          </button>
        </div>
      </div>
    </header>

    {summary ? <main className="summary-card">
      <img src={crest} alt="Mora" />
      <h1>{exited ? 'Preview closed' : mode === 'exam' ? 'Paper finished' : 'Practice complete'}</h1>
      {!exited && <p>{totals.correct} / {totals.marked} automatically marked answers correct</p>}
      {!exited && totals.written > 0 && <p>{totals.written} written or self-assessed responses submitted</p>}
      <div className="summary-actions">
        {mode === 'exam' && examFinished && !exited && <button className="pill" type="button" onClick={() => { setSummary(false); navigate(0); }}>Review answers</button>}
        <button className="pill check" type="button" onClick={restart}>Restart preview</button>
      </div>
    </main> : <div className="workspace" data-tutor={!!tutorView}>
      <main className="question-card" data-verdict={auto && grade?.submitted ? grade.correct ? 'correct' : 'wrong' : undefined}>
        <div className="paper-scroll" ref={paper}>
          {paused && <div className="pause-notice" role="status">Session paused</div>}
          <div className={`question-content${reference.length || visual ? ' split' : ''}${visual ? ' with-visual' : ''}${reference.length && visual ? ' with-reference' : ''}`}>
            {reference.length > 0 && <aside aria-label="Question reference"><Blocks blocks={reference} enlarge={id => {
              setFigureId(id);
              openDialog('figure');
            }} /></aside>}
            <div className="question-main">
              <h1 className="sr-only">{question.title}</h1>
              <Blocks blocks={prompt} />
              <ResponseEditor key={question.id} question={question} entry={entry}
                showVerdict={!!auto && !!grade?.submitted} locked={paused || !!grade || reviewingExam}
                onChange={value => update({ value })} />
              {grade?.submitted && <p className="response-status" role="status">
                {auto ? grade.correct ? 'Correct' : 'Not quite' :
                  question.answer.mode === 'manual' ? 'Awaiting review' :
                    grade.assessment ? `Self-assessed: ${grade.assessment}` : 'Response recorded'}
              </p>}
            </div>
            {visual && <QuestionVisual key={`${mode}:${question.id}`} visual={visual} paused={paused} />}
          </div>
        </div>
        <footer className="action-row">
          {!grade && hints.length > 0 && <button type="button" ref={tutorTrigger} className="pill secondary" disabled={paused}
            aria-controls="januda-guide" aria-expanded={tutorView === 'hints'} onClick={openHints}>Get help</button>}
          {reviewingExam ? <>
            <button type="button" ref={tutorTrigger} className="pill secondary" aria-controls="januda-guide"
              aria-expanded={tutorView === 'explanation'} onClick={() => setTutorView('explanation')}>Explanation</button>
            <button type="button" className="pill check" onClick={() => last ? setSummary(true) : navigate(index + 1)}>{last ? 'Back to results' : 'Next →'}</button>
          </> : mode === 'exam' ? <button type="button" className="pill check" disabled={paused}
            onClick={() => last ? finish() : navigate(index + 1)}>{last ? 'Finish Paper' : 'Next →'}</button> :
            !grade ? <button type="button" className="pill check" disabled={paused || !ready(question, entry.value)}
              onClick={check}>{question.answer.mode === 'self_mark' ? 'Show model answer' : question.answer.mode === 'manual' ? 'Submit response' : 'Check'}</button> : <>
              {question.answer.mode !== 'manual' && <button type="button" ref={tutorTrigger} className="pill secondary" disabled={paused}
                aria-controls="januda-guide" aria-expanded={tutorView === 'explanation'}
                onClick={() => setTutorView('explanation')}>Explanation</button>}
              {grade.correct === false && <button type="button" className="pill retry" disabled={paused}
                onClick={() => { update({ value: null, grade: undefined, hintsShown: 0 }); setTutorView(null); }}>↻ Try again</button>}
              <button type="button" className={`pill continue${grade.correct ? ' success' : ''}`}
                disabled={paused || (question.answer.mode === 'self_mark' && !grade.assessment)}
                onClick={() => last ? finish() : navigate(index + 1)}>{last ? 'Finish' : 'Continue'} →</button>
            </>}
        </footer>
      </main>

      <aside id="januda-guide" className="rail-shell" inert={!tutorView} aria-label="Januda Ayya guide">
        <div className="rail">
          <header className="rail-head"><span className="online-dot" />
            <h2 ref={tutorTitle} tabIndex={-1}>Januda Ayya · {tutorView === 'hints' ? 'Hints' : 'Explanation'}</h2>
            <button type="button" className="circle" aria-label="Close guide" onClick={closeTutor}>×</button></header>
          <div className="rail-scroll" key={tutorView}>
            {tutorView === 'hints' && <div className="hint-area">
              <div aria-live="polite">{hints.slice(0, hintCount).map((hint, i) => <p key={hint}><strong>Hint {i + 1}</strong> {hint}</p>)}</div>
              {hintCount < hints.length && <button type="button" className="pill hint-next" disabled={paused}
                onClick={() => update({ hintsShown: hintCount + 1 })}>Show Hint {hintCount + 1}</button>}
            </div>}
            {tutorView === 'explanation' && <section className="walkthrough"><h3>{question.answer.mode === 'self_mark' ? 'Model answer' : 'Official walkthrough'}</h3>
              <Blocks blocks={question.explanation} />
            </section>}
            {tutorView === 'explanation' && grade && mode === 'practice' && question.answer.mode === 'self_mark' && <section className="self-mark">
              <h3>How did your answer compare?</h3>
              {['Correct', 'Partially correct', 'Incorrect'].map(label => <button type="button" className="pill tiny"
                key={label} disabled={paused} aria-pressed={grade.assessment === label}
                onClick={() => update({ grade: { ...grade, assessment: label } })}>{label}</button>)}
            </section>}
          </div>
          <div className="rail-foot"><img src={mascot} alt="" width="38" height="38" /><span>Januda Ayya</span></div>
        </div>
      </aside>
    </div>}

    <dialog ref={dialog} className="player-dialog" aria-label={dialogType === 'figure' ? 'Enlarged figure' : 'Exit preview'}>
      <div className="dialog-head"><h2>{dialogType === 'figure' ? figureTitles[figureId] : 'Exit this preview?'}</h2>
        <form method="dialog"><button className="circle" aria-label="Close dialog">×</button></form></div>
      {dialogType === 'figure' ? <QuestionFigure assetId={figureId} /> : <><p>Your answers stay in this tab until you restart or reload.</p>
        <div className="summary-actions"><form method="dialog"><button className="pill">Keep learning</button></form>
          <button type="button" className="pill check" onClick={() => { dialog.current?.close(); setExited(true); setSummary(true); }}>Exit preview</button></div></>}
    </dialog>
  </div>;
}

window.MoraContentSchema.validate(fixturePack);
createRoot(document.getElementById('root')!).render(<App />);
