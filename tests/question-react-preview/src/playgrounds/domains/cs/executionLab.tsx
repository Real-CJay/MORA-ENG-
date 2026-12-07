import { useEffect, useMemo, useState } from 'react';
import { PlaygroundPills, PlaygroundSlider, PlaygroundStatRow } from '../../PlaygroundShell';
import type { PlaygroundDefinition, PlaygroundReveal } from '../../types';
import { asObj, clampNum, prefersReducedMotion } from '../shared';

export type CsPreset = 'binary-search' | 'factorial-stack' | 'bubble-pass' | 'custom';

export interface CsStackFrame {
  fn: string;
  arg: string;
  ret?: string;
}

export interface CsTraceStep {
  line: number; // 1-indexed
  vars: Record<string, string | number>;
  array?: number[];
  pointers?: Record<string, number>;
  highlight?: number[];
  stack?: CsStackFrame[];
  note: string;
}

export interface CsExecutionConfig {
  preset: CsPreset;
  n: number;
  target: number;
  array: number[];
  code: string[];
  steps: CsTraceStep[];
}

function parseNumArray(raw: unknown, fallback: number[]): number[] {
  if (!Array.isArray(raw) || raw.length === 0) return fallback;
  const out = raw
    .slice(0, 10)
    .map(v => Number(v))
    .filter(Number.isFinite);
  return out.length >= 2 ? out : fallback;
}

export function validateCsExecutionConfig(raw: unknown): CsExecutionConfig {
  const o = asObj(raw);
  const preset: CsPreset =
    o.preset === 'factorial-stack' || o.preset === 'bubble-pass' || o.preset === 'custom'
      ? o.preset
      : 'binary-search';
  const defArr = preset === 'bubble-pass' ? [9, 4, 7, 2, 5] : [3, 7, 11, 15, 19, 24, 31, 42];
  const array = parseNumArray(o.array, defArr);
  const code = Array.isArray(o.code)
    ? o.code.slice(0, 24).map(s => String(s))
    : [];
  const steps: CsTraceStep[] = Array.isArray(o.steps)
    ? o.steps.slice(0, 80).map(s => {
        const so = asObj(s);
        return {
          line: Math.max(1, Math.round(clampNum(so.line, 1, 24, 1))),
          vars: asObj(so.vars) as Record<string, string | number>,
          array: Array.isArray(so.array) ? so.array.map(Number).filter(Number.isFinite) : undefined,
          pointers: so.pointers ? (asObj(so.pointers) as Record<string, number>) : undefined,
          highlight: Array.isArray(so.highlight) ? so.highlight.map(Number).filter(Number.isFinite) : undefined,
          stack: Array.isArray(so.stack)
            ? so.stack.map(f => {
                const fo = asObj(f);
                return { fn: String(fo.fn || 'fn'), arg: String(fo.arg ?? ''), ret: fo.ret != null ? String(fo.ret) : undefined };
              })
            : undefined,
          note: String(so.note || '')
        };
      })
    : [];
  return {
    preset,
    n: Math.round(clampNum(o.n, 1, 7, 4)),
    target: clampNum(o.target, -999, 999, 24),
    array,
    code,
    steps
  };
}

export function buildExecutionTrace(cfg: CsExecutionConfig): {
  code: string[];
  steps: CsTraceStep[];
  finalOutput: string;
} {
  if (cfg.preset === 'custom' && cfg.code.length > 0 && cfg.steps.length > 0) {
    const last = cfg.steps[cfg.steps.length - 1];
    return { code: cfg.code, steps: cfg.steps, finalOutput: last.note || 'Done' };
  }

  if (cfg.preset === 'factorial-stack') {
    const code = [
      'function fact(n) {',
      '  if (n <= 1) return 1;',
      '  return n * fact(n - 1);',
      '}'
    ];
    const steps: CsTraceStep[] = [];
    const stack: CsStackFrame[] = [];
    const pushStep = (line: number, nVal: number, note: string) => {
      steps.push({
        line,
        vars: { n: nVal, depth: stack.length },
        stack: stack.map(f => ({ ...f })),
        note
      });
    };
    const rec = (k: number): number => {
      stack.push({ fn: 'fact', arg: String(k) });
      pushStep(1, k, `Call fact(${k}) — push frame`);
      if (k <= 1) {
        stack[stack.length - 1].ret = '1';
        pushStep(2, k, 'Base case reached: return 1');
        stack.pop();
        return 1;
      }
      pushStep(3, k, `Need fact(${k - 1}) before multiplying by ${k}`);
      const sub = rec(k - 1);
      const ans = k * sub;
      stack[stack.length - 1].ret = String(ans);
      pushStep(3, k, `Unwind: ${k} × ${sub} = ${ans}`);
      stack.pop();
      return ans;
    };
    const res = rec(cfg.n);
    steps.push({
      line: 4,
      vars: { result: res, depth: 0 },
      stack: [],
      note: `Completed: fact(${cfg.n}) = ${res}`
    });
    return { code, steps, finalOutput: String(res) };
  }

  if (cfg.preset === 'bubble-pass') {
    const code = [
      'for (let j = 0; j < len - 1; j++) {',
      '  if (arr[j] > arr[j + 1]) {',
      '    swap(arr[j], arr[j + 1]);',
      '  }',
      '}'
    ];
    const arr = [...cfg.array];
    const steps: CsTraceStep[] = [
      { line: 1, vars: { j: 0, swaps: 0 }, array: [...arr], pointers: { j: 0 }, note: 'Initial array before single bubble pass' }
    ];
    let swaps = 0;
    for (let j = 0; j < arr.length - 1; j++) {
      steps.push({
        line: 2,
        vars: { j, swaps, cmp: `${arr[j]} > ${arr[j + 1]}` },
        array: [...arr],
        pointers: { j },
        highlight: [j, j + 1],
        note: `Compare arr[${j}]=${arr[j]} and arr[${j + 1}]=${arr[j + 1]}`
      });
      if (arr[j] > arr[j + 1]) {
        const tmp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = tmp;
        swaps++;
        steps.push({
          line: 3,
          vars: { j, swaps },
          array: [...arr],
          pointers: { j },
          highlight: [j, j + 1],
          note: `Swapped indices ${j} and ${j + 1}`
        });
      }
    }
    steps.push({
      line: 5,
      vars: { swaps, maxAtEnd: arr[arr.length - 1] },
      array: [...arr],
      highlight: [arr.length - 1],
      note: `Pass complete (${swaps} swaps): largest element ${arr[arr.length - 1]} bubbled to end.`
    });
    return { code, steps, finalOutput: `[${arr.join(', ')}]` };
  }

  // Default: binary-search
  const arr = [...cfg.array].sort((a, b) => a - b);
  const code = [
    'let low = 0, high = arr.length - 1;',
    'while (low <= high) {',
    '  const mid = Math.floor((low + high) / 2);',
    '  if (arr[mid] === target) return mid;',
    '  if (arr[mid] < target) low = mid + 1;',
    '  else high = mid - 1;',
    '}',
    'return -1;'
  ];
  const steps: CsTraceStep[] = [];
  let low = 0;
  let high = arr.length - 1;
  let comps = 0;
  steps.push({
    line: 1,
    vars: { target: cfg.target, low, high, comps },
    array: arr,
    pointers: { low, high },
    note: `Search for ${cfg.target} in sorted array`
  });
  let foundIdx = -1;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    comps++;
    steps.push({
      line: 3,
      vars: { target: cfg.target, low, mid, high, comps },
      array: arr,
      pointers: { low, mid, high },
      highlight: [mid],
      note: `Check mid=${mid}: arr[${mid}]=${arr[mid]}`
    });
    if (arr[mid] === cfg.target) {
      foundIdx = mid;
      steps.push({
        line: 4,
        vars: { target: cfg.target, low, mid, high, comps, return: mid },
        array: arr,
        pointers: { mid },
        highlight: [mid],
        note: `Found ${cfg.target} at index ${mid} in ${comps} comparisons.`
      });
      break;
    }
    if (arr[mid] < cfg.target) {
      low = mid + 1;
      steps.push({
        line: 5,
        vars: { target: cfg.target, low, high, comps },
        array: arr,
        pointers: { low, high },
        note: `${arr[mid]} < ${cfg.target} → discard left half (low = ${low})`
      });
    } else {
      high = mid - 1;
      steps.push({
        line: 6,
        vars: { target: cfg.target, low, high, comps },
        array: arr,
        pointers: { low, high },
        note: `${arr[mid]} > ${cfg.target} → discard right half (high = ${high})`
      });
    }
  }
  if (foundIdx === -1) {
    steps.push({
      line: 8,
      vars: { target: cfg.target, low, high, comps, return: -1 },
      array: arr,
      note: `${cfg.target} not found → return -1`
    });
  }
  return { code, steps, finalOutput: String(foundIdx) };
}

function CsExecutionWidget(props: CsExecutionConfig & { reveal?: PlaygroundReveal }) {
  const isSetup = props.reveal === 'setup-only';
  const [preset, setPreset] = useState<CsPreset>(props.preset);
  const [n, setN] = useState(props.n);
  const [target, setTarget] = useState(props.target);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const cfg = useMemo<CsExecutionConfig>(
    () => ({ ...props, preset, n, target }),
    [props, preset, n, target]
  );
  const trace = useMemo(() => buildExecutionTrace(cfg), [cfg]);
  const safeIdx = isSetup ? 0 : Math.min(stepIdx, trace.steps.length - 1);
  const cur = trace.steps[safeIdx];

  useEffect(() => {
    if (!playing || isSetup || prefersReducedMotion()) return;
    const id = setInterval(() => {
      setStepIdx(prev => {
        if (prev >= trace.steps.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 650);
    return () => clearInterval(id);
  }, [playing, isSetup, trace.steps.length]);

  return (
    <div className="mora-pg-controls">
      {!isSetup && (
        <div className="mora-pg-row">
          <PlaygroundPills
            label="Algorithm preset"
            value={preset}
            onChange={p => {
              setPreset(p);
              setStepIdx(0);
              setPlaying(false);
            }}
            options={[
              { value: 'binary-search', label: 'Binary Search' },
              { value: 'factorial-stack', label: 'Recursion Stack' },
              { value: 'bubble-pass', label: 'Bubble Pass' }
            ]}
          />
        </div>
      )}

      <div className="mora-pg-split">
        <div className="mora-cs-code" role="region" aria-label="Algorithm code">
          {trace.code.map((lineText, idx) => {
            const lineNo = idx + 1;
            const active = !isSetup && cur.line === lineNo;
            return (
              <div key={lineNo} className={`mora-cs-line${active ? ' is-active' : ''}`}>
                <span className="mora-cs-ln">{lineNo}</span>
                <code>{lineText}</code>
              </div>
            );
          })}
        </div>

        <div className="mora-pg-controls">
          {cur.array && (
            <div className="mora-ring-array" aria-label="Array state">
              {cur.array.map((val, idx) => {
                const isHl = !isSetup && cur.highlight?.includes(idx);
                const ptrs = !isSetup && cur.pointers
                  ? Object.entries(cur.pointers)
                      .filter(([, pIdx]) => pIdx === idx)
                      .map(([k]) => k)
                  : [];
                return (
                  <div key={idx} className={`mora-ring-cell${isHl ? ' is-active' : ''}`}>
                    <span className="mora-ring-idx">[{idx}]</span>
                    <strong>{val}</strong>
                    {ptrs.length > 0 && <span className="mora-ring-tag">{ptrs.join('/')}</span>}
                  </div>
                );
              })}
            </div>
          )}

          {!isSetup && cur.stack && (
            <div className="mora-cs-stack" aria-label="Call stack">
              <span className="mora-pg-sublabel">Call Stack (top first)</span>
              {cur.stack.length === 0 ? (
                <div className="mora-cs-frame">Stack empty</div>
              ) : (
                [...cur.stack].reverse().map((frame, i) => (
                  <div key={i} className={`mora-cs-frame${i === 0 ? ' is-top' : ''}`}>
                    <span>{frame.fn}({frame.arg})</span>
                    {frame.ret != null && <strong>→ {frame.ret}</strong>}
                  </div>
                ))
              )}
            </div>
          )}

          {!isSetup && (
            <div className="mora-pg-alert" data-tone="accent">
              <strong>Step {safeIdx + 1} / {trace.steps.length}:</strong> {cur.note}
            </div>
          )}
        </div>
      </div>

      {!isSetup && (
        <>
          <div className="mora-pg-row">
            <button type="button" className="mora-pg-pill" onClick={() => { setPlaying(false); setStepIdx(s => Math.max(0, s - 1)); }}>
              ← Prev
            </button>
            <button type="button" className="mora-pg-pill" onClick={() => setPlaying(p => !p)}>
              {playing ? 'Pause' : 'Play'}
            </button>
            <button type="button" className="mora-pg-pill" onClick={() => { setPlaying(false); setStepIdx(s => Math.min(trace.steps.length - 1, s + 1)); }}>
              Next →
            </button>
            <button type="button" className="mora-pg-pill" onClick={() => { setPlaying(false); setStepIdx(trace.steps.length - 1); }}>
              End
            </button>
            <button type="button" className="mora-pg-pill" onClick={() => { setPlaying(false); setStepIdx(0); }}>
              Reset
            </button>
          </div>

          <div className="visual-sliders">
            <PlaygroundSlider
              label="Trace step"
              min={1}
              max={trace.steps.length}
              step={1}
              value={safeIdx + 1}
              onChange={v => { setPlaying(false); setStepIdx(v - 1); }}
            />
            {preset === 'factorial-stack' && (
              <PlaygroundSlider label="Input n" min={1} max={7} step={1} value={n} onChange={v => { setN(v); setStepIdx(0); }} />
            )}
            {preset === 'binary-search' && (
              <PlaygroundSlider label="Target value" min={0} max={45} step={1} value={target} onChange={v => { setTarget(v); setStepIdx(0); }} />
            )}
          </div>

          <PlaygroundStatRow
            items={[
              { label: 'Step', value: `${safeIdx + 1} / ${trace.steps.length}` },
              { label: 'Final Output', value: trace.finalOutput, tone: 'ok' },
              ...Object.entries(cur.vars).slice(0, 4).map(([k, v]) => ({ label: k, value: String(v) }))
            ]}
          />
        </>
      )}
    </div>
  );
}

export const CS_EXECUTION_DEF: PlaygroundDefinition<CsExecutionConfig> = {
  kind: 'cs-execution-lab',
  title: 'CS Execution & Call Stack Lab',
  domain: 'cs',
  summary: 'Step-by-step code tracer for binary search, recursion call stacks, bubble sort passes, and custom JSON traces.',
  defaultReveal: { prompt: 'setup-only', explanation: 'explore' },
  validate: validateCsExecutionConfig,
  Component: CsExecutionWidget
};
