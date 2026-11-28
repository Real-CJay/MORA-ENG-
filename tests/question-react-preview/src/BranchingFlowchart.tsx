import { useId } from 'react';

export type FlowchartNode = 'start' | 'input' | 'initialize' | 'resume' | 'decision' | 'add' | 'increment' | 'repeat' | 'output' | 'end';

export function BranchingFlowchart({ active }: { active?: FlowchartNode }) {
  const arrow = useId();
  return <svg className="branching-flowchart" viewBox="0 0 548 491" role="img"
      aria-label="Start. Enter n. Set total to zero and i to one. At connector A, test whether i is at most n. Yes: add i to total, increment i and return to A. No: print total and end.">
      <defs><marker id={arrow} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M0 0L10 5L0 10Z" fill="#514957" />
      </marker></defs>

      <g fill="none" stroke="#514957" strokeWidth="2" markerEnd={`url(#${arrow})`}>
        <path d="M150 53V74" /><path d="M150 122V143" /><path d="M150 191V212" />
        <path d="M150 248V269" /><path d="M250 317H343" /><path d="M434 341V368" />
        <path d="M434 416V438" /><path d="M150 365V390" /><path d="M150 438V450" />
      </g>
      <g stroke="#514957" strokeWidth="2">
        <rect data-node="start" data-active={active === 'start'} x="85" y="11" width="130" height="42" rx="21" fill="#eee7f9" />
        <path data-node="input" data-active={active === 'input'} d="M77 74H246L223 122H54Z" fill="#eff6ff" />
        <rect data-node="initialize" data-active={active === 'initialize'} x="59" y="143" width="182" height="48" fill="#f8f7f8" />
        <circle data-node="resume" data-active={active === 'resume'} cx="150" cy="230" r="18" fill="#fff" />
        <path data-node="decision" data-active={active === 'decision'} d="M150 269L250 317L150 365L50 317Z" fill="#fff7dc" />
        <rect data-node="add" data-active={active === 'add'} x="343" y="293" width="182" height="48" fill="#f8f7f8" />
        <rect data-node="increment" data-active={active === 'increment'} x="343" y="368" width="182" height="48" fill="#f8f7f8" />
        <circle data-node="repeat" data-active={active === 'repeat'} cx="434" cy="456" r="18" fill="#fff" />
        <path data-node="output" data-active={active === 'output'} d="M77 390H246L223 438H54Z" fill="#eff6ff" />
        <rect data-node="end" data-active={active === 'end'} x="85" y="450" width="130" height="40" rx="20" fill="#eee7f9" />
      </g>
      <g textAnchor="middle" fontSize="18" fontWeight="600" fill="#241924">
        <text x="150" y="38">Start</text><text x="150" y="104">Enter n</text>
        <text x="150" y="173">total = 0, i = 1</text><text x="150" y="237">A</text>
        <text x="150" y="324">i ≤ n?</text><text x="434" y="323">Add i to total</text>
        <text x="434" y="398">i = i + 1</text><text x="434" y="463">A</text>
        <text x="150" y="420">Print total</text><text x="150" y="476">End</text>
        <text x="296" y="306" fill="#267039">Yes</text><text x="172" y="382" fill="#885905">No</text>
      </g>
    </svg>;
}
