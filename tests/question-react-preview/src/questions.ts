export type Block =
  | { kind: 'equation'; label: string; latex: string }
  | { kind: 'code'; language: string; source: string }
  | { kind: 'statements'; items: readonly string[] };

type SampleQuestion = {
  id: string;
  module: string;
  topic: string;
  title: string;
  prompt: string;
  blocks: readonly Block[];
  options: readonly string[];
  correct: number;
  hints: readonly [string, string];
  explanation: string;
  visual?: { id: 'crystal-lattice'; structure: 'bcc' };
};

export const questions: readonly SampleQuestion[] = [
  {
    id: '__dev_synthetic_react_equation',
    module: 'Mathematics',
    topic: 'Differentiation',
    title: 'Slope at a point',
    prompt: 'What is the slope of the curve at x = 2?',
    blocks: [{ kind: 'equation', label: 'Function', latex: String.raw`f(x) = 3x^2 - 4x + 1` }],
    options: ['4', '6', '8', '12'],
    correct: 2,
    hints: ['Use the derivative to find the slope of the curve.', 'Differentiate each term to get 6x − 4, then substitute x = 2.'],
    explanation: 'The derivative is 6x − 4. At x = 2 this gives 12 − 4 = 8.'
  },
  {
    id: '__dev_synthetic_react_code',
    module: 'Computer Science',
    topic: 'Loops and conditions',
    title: 'Trace a running total',
    prompt: 'A sensor stores the readings below. Which statement correctly describes the printed output?',
    blocks: [
      {
        kind: 'code',
        language: 'Python',
        source: [
          'readings = [4, 7, 2, 6]',
          'total = 0',
          '',
          'for index, reading in enumerate(readings):',
          '    if reading < 4:',
          '        continue',
          '    total += reading if index % 2 == 0 else -reading',
          'print(total)'
        ].join('\n')
      },
      {
        kind: 'statements',
        items: [
          'Readings below four are skipped before the index check.',
          'The loop uses zero-based indices from the original list.'
        ]
      }
    ],
    options: [
      '−9, because index 0 adds 4 and indices 1 and 3 subtract 7 and 6.',
      '3, because the reading of 6 takes an even index after the skip.',
      '−7, because the reading of 2 still contributes at its original index.',
      '17, because every qualifying reading is added to the total.'
    ],
    correct: 0,
    hints: ['List the original index beside each reading before you trace the loop.', 'The running total visits 4, −3, and −9. The reading of 2 leaves it unchanged.'],
    explanation: 'The loop adds 4, subtracts 7, skips 2, and subtracts 6. Skipping a reading does not renumber the remaining items, so the final total is −9.'
  },
  {
    id: '__dev_synthetic_react_lattice',
    module: 'Materials Science',
    topic: 'Crystal structures',
    title: 'Count atoms in a unit cell',
    prompt: 'A body-centered cubic cell has an atom at each corner and one at its center. How many atoms belong to one unit cell after accounting for sharing?',
    blocks: [],
    options: ['1 atom', '2 atoms', '4 atoms', '9 atoms'],
    correct: 1,
    hints: ['Each corner is shared by eight neighboring unit cells.', 'The eight corners contribute one atom together. The atom inside the cell belongs entirely to it.'],
    explanation: 'Each of the eight corner atoms contributes one eighth. Add the one full atom inside the cell: 8 × ⅛ + 1 = 2 atoms.',
    visual: { id: 'crystal-lattice', structure: 'bcc' }
  }
];
