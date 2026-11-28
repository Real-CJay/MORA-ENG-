import { useLayoutEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import crest from '../../../assets/mora-design/v1/mora-crest.webp?url';
import mascot from '../../../assets/mascot/v1/mascot.svg?url';
import { CrystalLattice } from './CrystalLattice';
import { questions } from './questions';
import type { Block } from './questions';
import './preview.css';

function QuestionBlock({ block }: { block: Block }) {
  switch (block.kind) {
    case 'equation': {
      const math = katex.renderToString(block.latex, { trust: false, throwOnError: false });
      return (
        <div className="equation content-block">
          <span className="block-label">{block.label}</span>
          <div className="equation-scroll" dangerouslySetInnerHTML={{ __html: math }} />
        </div>
      );
    }
    case 'code':
      return <div className="code-block content-block"><div className="block-label">{block.language}</div>
        <pre tabIndex={0} aria-label={`${block.language} code`}><code>{block.source}</code></pre></div>;
    case 'statements':
      return <ol className="statements content-block">{block.items.map((item) => <li key={item}>{item}</li>)}</ol>;
  }
}

function App() {
  const [index, setIndex] = useState(0);
  const [checkedQuestions, setCheckedQuestions] = useState<ReadonlySet<string>>(() => new Set());
  const question = questions[index];
  const headingRef = useRef<HTMLHeadingElement>(null);
  const helpHeadingRef = useRef<HTMLHeadingElement>(null);
  const helpToggleRef = useRef<HTMLButtonElement>(null);
  const advanceRef = useRef<HTMLButtonElement>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [hintCount, setHintCount] = useState(0);
  const [helpOpen, setHelpOpen] = useState(false);
  const checkedCorrect = checked && selected === question.correct;

  useLayoutEffect(() => {
    if (helpOpen) helpHeadingRef.current?.focus();
  }, [helpOpen]);

  useLayoutEffect(() => {
    if (checked) advanceRef.current?.focus();
  }, [checked]);

  function resetQuestion(nextIndex: number) {
    setIndex(nextIndex);
    setSelected(null);
    setChecked(false);
    setHintCount(0);
    setHelpOpen(false);
    requestAnimationFrame(() => headingRef.current?.focus());
  }

  function checkAnswer() {
    if (selected === null || checked) return;
    setChecked(true);
    setCheckedQuestions((visited) => new Set(visited).add(question.id));
  }

  function toggleHelp() {
    if (helpOpen) {
      setHelpOpen(false);
      helpToggleRef.current?.focus();
      return;
    }
    if (!checked && hintCount === 0) setHintCount(1);
    setHelpOpen(true);
  }

  return (
    <div className="preview">
      <header className="preview-header">
        <div className="brand"><img src={crest} alt="Mora" /><span>Question preview</span></div>
        <nav className="preview-navigation" aria-label="Question samples">
          <button className="icon-button" type="button" disabled={index === 0}
            aria-label="Previous question" onClick={() => resetQuestion(index - 1)}>←</button>
          <progress aria-label="Samples checked" value={checkedQuestions.size} max={questions.length} />
          <button className="icon-button" type="button" disabled={index === questions.length - 1}
            aria-label="Next question" onClick={() => resetQuestion(index + 1)}>→</button>
        </nav>
        <span className="sample-position">Sample {index + 1} / {questions.length}</span>
      </header>

      <main className="session">
        <article className="question-card" aria-labelledby="question-title" key={question.id}>
          <div className="question-body">
            <div className="question-labels"><span>{question.module}</span><span>{question.topic}</span></div>
            <h1 id="question-title" ref={headingRef} tabIndex={-1}>{question.title}</h1>
            <p className="prompt">{question.prompt}</p>
            {question.blocks.map((block) => <QuestionBlock key={block.kind} block={block} />)}

            <fieldset className={`answers${question.blocks.some((block) => block.kind === 'code') ? ' long-options' : ''}`}>
              <legend className="sr-only">Choose one answer</legend>
              {question.options.map((label, optionIndex) => {
                const isSelected = selected === optionIndex;
                const status = checked && optionIndex === question.correct ? 'correct' :
                  checked && isSelected ? 'incorrect' : isSelected ? 'selected' : '';
                return (
                  <label key={optionIndex} className={`answer ${status}`}>
                    <input type="radio" name="answer" checked={isSelected}
                      disabled={checked} onChange={() => setSelected(optionIndex)} />
                    <span className="letter" aria-hidden="true">{String.fromCharCode(65 + optionIndex)}</span>
                    <span>{label}</span>
                    {status === 'correct' && <span className="result">Correct</span>}
                    {status === 'incorrect' && <span className="result">Incorrect</span>}
                  </label>
                );
              })}
            </fieldset>
          </div>

          <div className="help-wrap" data-open={helpOpen}>
            <div className="help-inner" inert={!helpOpen} id="question-help">
              <section className="help-panel" aria-labelledby="help-title">
                <header className="help-header">
                  <img src={mascot} width="42" height="42" alt="" />
                  <h2 ref={helpHeadingRef} tabIndex={-1} id="help-title">Januda Ayya</h2>
                  <button type="button" className="icon-button close-help" aria-label="Close help" onClick={toggleHelp}>×</button>
                </header>
                <div className={`help-content${question.visual ? ' has-visual' : ''}`}>
                  <div aria-live="polite" className="help-text">
                    {checked ? <p>{question.explanation}</p> :
                      question.hints.slice(0, hintCount).map((hint, i) => (
                        <p key={hint}><strong>Hint {i + 1}</strong>{hint}</p>
                      ))}
                    {!checked && hintCount < question.hints.length && (
                      <button type="button" className="quiet-button" onClick={() => {
                        setHintCount(hintCount + 1);
                        requestAnimationFrame(() => helpHeadingRef.current?.focus());
                      }}>
                        Show Hint {hintCount + 1}
                      </button>
                    )}
                  </div>
                  {question.visual?.id === 'crystal-lattice' && <CrystalLattice structure={question.visual.structure} />}
                </div>
              </section>
            </div>
          </div>
        </article>

        <footer className="session-actions">
          <div className="actions-inner">
            <span className={`feedback${checked ? checkedCorrect ? ' correct' : ' incorrect' : ''}`} role="status">
              {checked && (checkedCorrect ? 'Correct' : 'Not quite')}
            </span>
            <button ref={helpToggleRef} className="quiet-button" type="button"
              aria-expanded={helpOpen} aria-controls="question-help" onClick={toggleHelp}>
              {checked ? 'Explanation' : 'Get help'}
            </button>
            {checked ? (
              <button key="continue" ref={advanceRef} type="button" className="primary" onClick={() => {
                if (index === questions.length - 1) setCheckedQuestions(new Set());
                resetQuestion((index + 1) % questions.length);
              }}>{index === questions.length - 1 ? 'Restart preview' : 'Continue →'}</button>
            ) : (
              <button key="check" type="button" className="primary" disabled={selected === null} onClick={checkAnswer}>Check</button>
            )}
          </div>
        </footer>
      </main>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
