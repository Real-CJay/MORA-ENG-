import { useMemo, useState } from 'react';
import { PlaygroundPills, PlaygroundStatRow } from '../../PlaygroundShell';
import type { PlaygroundDefinition, PlaygroundReveal } from '../../types';
import { asObj, clampNum, degToRad, fmt } from '../shared';

export type BufferPolicy = 'drop-on-full' | 'overwrite-oldest';

export interface CircularBufferConfig {
  capacity: number;
  initialItems: string[];
  head: number;
  policy: BufferPolicy;
  script: string[];
}

export interface RingState {
  slots: (string | null)[];
  head: number;
  tail: number;
  size: number;
  nextCode: number;
  lastFormula: string;
  lastWrapped: boolean;
  lastTouchedIdx: number | null;
}

export function validateCircularBufferConfig(raw: unknown): CircularBufferConfig {
  const o = asObj(raw);
  const capacity = Math.round(clampNum(o.capacity, 4, 12, 6));
  const initialItems = Array.isArray(o.initialItems)
    ? o.initialItems.slice(0, capacity).map(v => String(v))
    : ['A', 'B', 'C'];
  const head = Math.round(clampNum(o.head, 0, capacity - 1, 0));
  const policy: BufferPolicy = o.policy === 'overwrite-oldest' ? 'overwrite-oldest' : 'drop-on-full';
  const script = Array.isArray(o.script) ? o.script.slice(0, 30).map(s => String(s)) : [];
  return { capacity, initialItems, head, policy, script };
}

function makeInitialState(cfg: CircularBufferConfig): RingState {
  const slots: (string | null)[] = Array(cfg.capacity).fill(null);
  let tail = cfg.head;
  for (const item of cfg.initialItems) {
    slots[tail] = item;
    tail = (tail + 1) % cfg.capacity;
  }
  return {
    slots,
    head: cfg.head,
    tail,
    size: cfg.initialItems.length,
    nextCode: 65 + cfg.initialItems.length,
    lastFormula: `Init: head=${cfg.head}, tail=${tail}, size=${cfg.initialItems.length}/${cfg.capacity}`,
    lastWrapped: false,
    lastTouchedIdx: null
  };
}

export function stepEnqueue(state: RingState, value: string, policy: BufferPolicy): RingState {
  const cap = state.slots.length;
  const slots = [...state.slots];
  if (state.size >= cap) {
    if (policy === 'drop-on-full') {
      return { ...state, lastFormula: `Buffer full (${cap}/${cap}): dropped "${value}"`, lastWrapped: false, lastTouchedIdx: null };
    }
    const oldHead = state.head;
    const oldTail = state.tail;
    slots[oldTail] = value;
    const nextTail = (oldTail + 1) % cap;
    const nextHead = (oldHead + 1) % cap;
    const wrapped = oldTail + 1 >= cap;
    return {
      slots,
      head: nextHead,
      tail: nextTail,
      size: cap,
      nextCode: state.nextCode + 1,
      lastFormula: `Overwrite "${value}" at [${oldTail}]: tail = (${oldTail} + 1) % ${cap} = ${nextTail}${wrapped ? ' (wrapped!)' : ''}`,
      lastWrapped: wrapped,
      lastTouchedIdx: oldTail
    };
  }
  const oldTail = state.tail;
  slots[oldTail] = value;
  const nextTail = (oldTail + 1) % cap;
  const wrapped = oldTail + 1 >= cap;
  return {
    slots,
    head: state.head,
    tail: nextTail,
    size: state.size + 1,
    nextCode: state.nextCode + 1,
    lastFormula: `Enqueue "${value}" at [${oldTail}]: tail = (${oldTail} + 1) % ${cap} = ${nextTail}${wrapped ? ' (wrapped!)' : ''}`,
    lastWrapped: wrapped,
    lastTouchedIdx: oldTail
  };
}

export function stepDequeue(state: RingState): RingState {
  const cap = state.slots.length;
  if (state.size === 0) {
    return { ...state, lastFormula: 'Buffer empty: dequeue underflow', lastWrapped: false, lastTouchedIdx: null };
  }
  const slots = [...state.slots];
  const oldHead = state.head;
  const removed = slots[oldHead];
  slots[oldHead] = null;
  const nextHead = (oldHead + 1) % cap;
  const wrapped = oldHead + 1 >= cap;
  return {
    slots,
    head: nextHead,
    tail: state.tail,
    size: state.size - 1,
    nextCode: state.nextCode,
    lastFormula: `Dequeue "${removed}" from [${oldHead}]: head = (${oldHead} + 1) % ${cap} = ${nextHead}${wrapped ? ' (wrapped!)' : ''}`,
    lastWrapped: wrapped,
    lastTouchedIdx: oldHead
  };
}

function CircularBufferWidget(props: CircularBufferConfig & { reveal?: PlaygroundReveal }) {
  const isSetup = props.reveal === 'setup-only';
  const [policy, setPolicy] = useState<BufferPolicy>(props.policy);
  const [ring, setRing] = useState<RingState>(() => makeInitialState(props));
  const [scriptCursor, setScriptCursor] = useState(0);

  const cap = props.capacity;
  const cx = 130;
  const cy = 128;
  const rOut = 92;
  const rIn = 52;

  const wedges = useMemo(() => {
    const out = [];
    for (let i = 0; i < cap; i++) {
      const a0 = degToRad(-90 + (i * 360) / cap);
      const a1 = degToRad(-90 + ((i + 1) * 360) / cap);
      const am = (a0 + a1) / 2;
      const x0o = cx + rOut * Math.cos(a0);
      const y0o = cy + rOut * Math.sin(a0);
      const x1o = cx + rOut * Math.cos(a1);
      const y1o = cy + rOut * Math.sin(a1);
      const x1i = cx + rIn * Math.cos(a1);
      const y1i = cy + rIn * Math.sin(a1);
      const x0i = cx + rIn * Math.cos(a0);
      const y0i = cy + rIn * Math.sin(a0);
      const d = `M${fmt(x0o, 1)},${fmt(y0o, 1)} A${rOut},${rOut} 0 0,1 ${fmt(x1o, 1)},${fmt(y1o, 1)} L${fmt(x1i, 1)},${fmt(y1i, 1)} A${rIn},${rIn} 0 0,0 ${fmt(x0i, 1)},${fmt(y0i, 1)} Z`;
      const lx = cx + ((rOut + rIn) / 2) * Math.cos(am);
      const ly = cy + ((rOut + rIn) / 2) * Math.sin(am);
      const px = cx + (rOut + 16) * Math.cos(am);
      const py = cy + (rOut + 16) * Math.sin(am);
      out.push({ i, d, lx, ly, px, py });
    }
    return out;
  }, [cap]);

  const handleEnqueue = () => {
    const label = ring.nextCode <= 90 ? String.fromCharCode(ring.nextCode) : `X${ring.nextCode - 90}`;
    setRing(prev => stepEnqueue(prev, label, policy));
  };

  const handleStepScript = () => {
    if (scriptCursor >= props.script.length) return;
    const cmd = props.script[scriptCursor].trim();
    setScriptCursor(c => c + 1);
    if (cmd.toUpperCase() === 'DEQ') {
      setRing(prev => stepDequeue(prev));
    } else if (cmd.toUpperCase().startsWith('ENQ:')) {
      setRing(prev => stepEnqueue(prev, cmd.slice(4).trim() || 'V', policy));
    }
  };

  return (
    <div className="mora-pg-controls">
      {!isSetup && (
        <div className="mora-pg-row">
          <PlaygroundPills
            label="Full buffer policy"
            value={policy}
            onChange={setPolicy}
            options={[
              { value: 'drop-on-full', label: 'Drop when full' },
              { value: 'overwrite-oldest', label: 'Overwrite oldest' }
            ]}
          />
          <button type="button" className="mora-pg-pill" onClick={handleEnqueue}>+ Enqueue</button>
          <button type="button" className="mora-pg-pill" onClick={() => setRing(prev => stepDequeue(prev))}>− Dequeue</button>
          {props.script.length > 0 && (
            <button
              type="button"
              className="mora-pg-pill"
              disabled={scriptCursor >= props.script.length}
              onClick={handleStepScript}
            >
              Step Script ({scriptCursor}/{props.script.length})
            </button>
          )}
          <button
            type="button"
            className="mora-pg-pill"
            onClick={() => {
              setRing(makeInitialState(props));
              setScriptCursor(0);
            }}
          >
            Reset
          </button>
        </div>
      )}

      <div className="mora-pg-split">
        <svg className="mora-pg-svg" viewBox="0 0 260 256" role="img" aria-label="Circular ring buffer">
          {wedges.map(w => {
            const val = ring.slots[w.i];
            const isHead = w.i === ring.head;
            const isTail = w.i === ring.tail;
            return (
              <g key={w.i}>
                <path
                  d={w.d}
                  fill={val != null ? '#EDE9FE' : '#F8FAFC'}
                  stroke={isTail ? '#7C3AED' : isHead ? '#2563EB' : '#CBD5E1'}
                  strokeWidth={isHead || isTail ? '2.2' : '1.3'}
                />
                <text x={w.lx} y={w.ly + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E293B">
                  {val ?? '·'}
                </text>
                <text x={w.px} y={w.py + 3} textAnchor="middle" fontSize="10" fontWeight="650" fill="#64748B">
                  {w.i}{isHead ? ' H' : ''}{isTail ? ' T' : ''}
                </text>
              </g>
            );
          })}
          {ring.lastWrapped && (
            <path
              d={`M${cx - 26},${cy - rOut - 8} Q${cx},${cy - rOut - 22} ${cx + 26},${cy - rOut - 8}`}
              fill="none"
              stroke="#D97706"
              strokeWidth="2.2"
              strokeDasharray="4 3"
            />
          )}
          <text x={cx} y={cy - 4} textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">
            {ring.size} / {cap}
          </text>
          <text x={cx} y={cy + 13} textAnchor="middle" fontSize="10.5" fill="#64748B">
            mod {cap}
          </text>
        </svg>

        <div className="mora-pg-controls">
          <span className="mora-pg-sublabel">Linear Backing Array [0 .. {cap - 1}]</span>
          <div className="mora-ring-array">
            {ring.slots.map((val, idx) => {
              const tags = [idx === ring.head ? 'H' : '', idx === ring.tail ? 'T' : ''].filter(Boolean);
              return (
                <div key={idx} className={`mora-ring-cell${val != null ? ' is-filled' : ''}${ring.lastTouchedIdx === idx ? ' mora-slot-pop' : ''}`}>
                  <span className="mora-ring-idx">[{idx}]</span>
                  <strong>{val ?? '—'}</strong>
                  {tags.length > 0 && <span className="mora-ring-tag">{tags.join('/')}</span>}
                </div>
              );
            })}
          </div>
          {!isSetup && (
            <div className="mora-pg-alert" data-tone={ring.lastWrapped ? 'warn' : 'accent'}>
              {ring.lastFormula}
            </div>
          )}
        </div>
      </div>

      {!isSetup && (
        <PlaygroundStatRow
          items={[
            { label: 'Head (Read)', value: String(ring.head), tone: 'accent' },
            { label: 'Tail (Write)', value: String(ring.tail), tone: 'accent' },
            { label: 'Occupancy', value: `${ring.size} / ${cap}` },
            { label: 'Status', value: ring.size === 0 ? 'Empty' : ring.size === cap ? 'Full' : 'Active', tone: ring.size === cap ? 'warn' : 'ok' }
          ]}
        />
      )}
    </div>
  );
}

export const CIRCULAR_BUFFER_DEF: PlaygroundDefinition<CircularBufferConfig> = {
  kind: 'circular-buffer-ring',
  title: 'Circular Ring Buffer & Modular Indexing',
  domain: 'cs',
  summary: 'Synchronized circular ring and linear backing array showing (index + 1) % N wrap-around for Head/Tail pointers.',
  defaultReveal: { prompt: 'setup-only', explanation: 'explore' },
  validate: validateCircularBufferConfig,
  Component: CircularBufferWidget
};
