export type DiagramId =
  | 'cs-matrix-flowchart'
  | 'me-beam-udl'
  | 'me-angle-section'
  | 'ce-inclined-manometer'
  | 'mt-stress-strain'
  | 'ee-bridge-circuit';

export interface PlaygroundPaper {
  id: string;
  year: string;
  batch: string;
  title: string;
  duration: string;
}

export interface PlaygroundSubject {
  id: 'mat-sci' | 'mechanics' | 'fluid' | 'cs' | 'math' | 'electrical';
  code: string;
  name: string;
  semester: string;
  subtitle: string;
  hex: string;
  softHex: string;
  papers: PlaygroundPaper[];
}

export interface PseudoColumn {
  label: string;
  code: string;
}

export interface DataTableSpec {
  headers: string[];
  rows: string[][];
}

export interface PlaygroundQuestion {
  id: string;
  year: string;
  unit?: string;
  layoutTag: string;
  text: string;
  diagram?: DiagramId;
  diagramLabel?: string;
  diagramAlt?: string;
  sharedGroupId?: string;
  sharedTitle?: string;
  sharedContext?: string;
  sharedCode?: string;
  givenData?: string[];
  pseudoTable?: PseudoColumn[];
  dataTable?: DataTableSpec;
  opts: string[];
  ans: number;
  hints?: [string, string, string];
  exp: string;
}

export const PLAYGROUND_SUBJECTS: PlaygroundSubject[] = [
  {
    id: 'cs',
    code: 'CS1033',
    name: 'Computer Science',
    semester: 'Semester 1',
    subtitle: 'Flowcharts, 3-column pseudocode, text-only MCQs, Python tracing, recursion & architecture',
    hex: '#9D62FF',
    softHex: '#F5F0FF',
    papers: [
      { id: 'cs_synth_paper', year: 'Synthetic Set', batch: 'Layout Pack', title: 'CS1033 Studio Layout Preview (12 Questions)', duration: '90m' }
    ]
  },
  {
    id: 'mat-sci',
    code: 'MT1023',
    name: 'Material Science',
    semester: 'Semester 1',
    subtitle: 'Atomic bonding text MCQs, property comparison tables, mechanical curves & crystal lattices',
    hex: '#15B441',
    softHex: '#EAFAEE',
    papers: [
      { id: 'matsci_synth_paper', year: 'Synthetic Set', batch: 'Layout Pack', title: 'MT1023 Studio Layout Preview (5 Questions)', duration: '45m' }
    ]
  },
  {
    id: 'mechanics',
    code: 'ME1033',
    name: 'Mechanics',
    semester: 'Semester 1',
    subtitle: 'Shared beam & section diagrams, Given Data strips, long-stem statics & bending moments',
    hex: '#D7A613',
    softHex: '#FFFCF4',
    papers: [
      { id: 'mechanics_synth_paper', year: 'Synthetic Set', batch: 'Layout Pack', title: 'ME1033 Studio Layout Preview (5 Questions)', duration: '45m' }
    ]
  },
  {
    id: 'fluid',
    code: 'CE1023',
    name: 'Fluid Mechanics',
    semester: 'Semester 1',
    subtitle: 'Hydrostatics statements, 4-option balanced grids, shared manometer diagrams & viscosity',
    hex: '#2563EB',
    softHex: '#DAE2FF',
    papers: [
      { id: 'fluid_synth_paper', year: 'Synthetic Set', batch: 'Layout Pack', title: 'CE1023 Studio Layout Preview (4 Questions)', duration: '40m' }
    ]
  },
  {
    id: 'math',
    code: 'MA1014',
    name: 'Mathematics',
    semester: 'Semester 1',
    subtitle: '6-option KaTeX matrix grids, improper integrals, tall-math statements & complex variables',
    hex: '#E55F45',
    softHex: '#FFF1EE',
    papers: [
      { id: 'math_synth_paper', year: 'Synthetic Set', batch: 'Layout Pack', title: 'MA1014 Studio Layout Preview (4 Questions)', duration: '45m' }
    ]
  },
  {
    id: 'electrical',
    code: 'EE1040',
    name: 'Electrical Fundamentals',
    semester: 'Semester 1',
    subtitle: 'Circuit schematic diagrams, phasor algebra, three-phase systems & protection concepts',
    hex: '#0284C7',
    softHex: '#E0F2FE',
    papers: [
      { id: 'ee_synth_paper', year: 'Synthetic Set', batch: 'Layout Pack', title: 'EE1040 Studio Layout Preview (3 Questions)', duration: '30m' }
    ]
  }
];

export const PLAYGROUND_BANK: Record<string, PlaygroundQuestion[]> = {
  cs_synth_paper: [
    {
      id: 'CS-Q1',
      year: 'Synthetic · CS1033',
      unit: 'Flowcharts',
      layoutTag: 'Figure + Short 5-Opt',
      text: 'The flowchart in Fig. 1 reads an $M \\times M$ integer grid $G$ (0-indexed). If $G = [[8, 4, 2], [7, 5, 1], [3, 6, 9]]$ and threshold $T = 5$, what value is printed at the end?',
      diagram: 'cs-matrix-flowchart',
      diagramLabel: 'Fig. 1 · Grid Threshold Flowchart',
      diagramAlt: 'Flowchart scanning lower-triangular entries j <= i of an M x M matrix G and counting entries strictly greater than threshold T.',
      sharedGroupId: 'cs_fig1_bundle',
      sharedTitle: 'Questions 1–4 · Fig. 1 Grid Scan Flowchart',
      opts: ['2', '3', '4', '5', '6'],
      ans: 2,
      hints: [
        'Look closely at the inner diamond condition "Is j ≤ i ?". It visits only the main diagonal and entries below it.',
        'List every visited entry G[i][j] for M = 3: row 0 has [8]; row 1 has [7, 5]; row 2 has [3, 6, 9].',
        'Count only entries strictly greater than T = 5: 8, 7, 6, and 9 (5 is equal to 5, not strictly greater).'
      ],
      exp: '<strong>Trace the lower-triangular loop ($j \\le i$) with $T = 5$:</strong><br><br>Row 0: $G[0][0] = 8 > 5$ (✓).<br>Row 1: $G[1][0] = 7 > 5$ (✓), $G[1][1] = 5$ (not $> 5$).<br>Row 2: $G[2][0] = 3$, $G[2][1] = 6 > 5$ (✓), $G[2][2] = 9 > 5$ (✓).<br><br>Total printed count = <strong>4</strong>.'
    },
    {
      id: 'CS-Q2',
      year: 'Synthetic · CS1033',
      unit: 'Complexity',
      layoutTag: 'Figure + Statements',
      text: 'Which of the following statements is/are correct about the execution time $E$ of the algorithm in Fig. 1?\nI. $E$ scales linearly with $M$.\nII. $E$ changes depending on how many values exceed $T$.\nIII. $E$ is proportional to $M^2$.',
      diagram: 'cs-matrix-flowchart',
      diagramLabel: 'Fig. 1 · Grid Threshold Flowchart',
      diagramAlt: 'Nested loop visiting 1 + 2 + ... + M cells regardless of cell contents.',
      sharedGroupId: 'cs_fig1_bundle',
      sharedTitle: 'Questions 1–4 · Fig. 1 Grid Scan Flowchart',
      opts: ['I only', 'I and II only', 'III only', 'II and III only', 'None of them'],
      ans: 2,
      hints: [
        'Count how many times the inner comparison executes for row i = 0, 1, …, M − 1.',
        'Total inner iterations equal 1 + 2 + … + M = M(M + 1)/2.',
        'Notice there is no early exit when G[i][j] > T fails, so running time depends only on M².'
      ],
      exp: 'The inner loop executes $1 + 2 + \\dots + M = \\frac{M(M+1)}{2}$ times without early termination, so $E \\propto M^2$ regardless of the values stored in $G$. Only <strong>III</strong> is correct.'
    },
    {
      id: 'CS-Q3',
      year: 'Synthetic · CS1033',
      unit: 'Algorithm Properties',
      layoutTag: 'Figure + Lead + Statements',
      text: 'Consider the following modifications to the algorithm in Fig. 1.\nI. The output will always equal $M$ if every diagonal entry exceeds $T$.\nII. Swapping the variable names $i$ and $j$ consistently everywhere keeps the output identical.\nIII. Changing "Is $j \\le i$?" to "Is $j < i$?" excludes the main diagonal.\nWhich of the statements above is/are correct?',
      diagram: 'cs-matrix-flowchart',
      diagramLabel: 'Fig. 1 · Grid Threshold Flowchart',
      diagramAlt: 'Flowchart checking nested loop bounds and variable naming.',
      sharedGroupId: 'cs_fig1_bundle',
      sharedTitle: 'Questions 1–4 · Fig. 1 Grid Scan Flowchart',
      opts: ['I only', 'II only', 'II and III only', 'I and III only', 'All (I, II and III) are correct'],
      ans: 2,
      exp: '<strong>I — False:</strong> Entries strictly below the diagonal can also exceed $T$, making the output larger than $M$.<br><strong>II — True:</strong> Uniformly renaming loop variables never changes execution semantics.<br><strong>III — True:</strong> Strict inequality $j < i$ skips all cells where $j = i$.'
    },
    {
      id: 'CS-Q4',
      year: 'Synthetic · CS1033',
      unit: 'Pseudocode',
      layoutTag: 'Figure + 3-Col Pseudocode',
      text: 'Three trainees translated the flowchart in Fig. 1 into pseudocode as shown below.\nWhich of the three pseudocode versions correctly match Fig. 1 for $M \\ge 1$?',
      diagram: 'cs-matrix-flowchart',
      diagramLabel: 'Fig. 1 · Grid Threshold Flowchart',
      diagramAlt: 'Flowchart compared against three pseudocode implementations I, II, and III.',
      sharedGroupId: 'cs_fig1_bundle',
      sharedTitle: 'Questions 1–4 · Fig. 1 Grid Scan Flowchart',
      pseudoTable: [
        {
          label: 'I',
          code: 'BEGIN\n  INPUT G, T\n  M ← len(G)\n  hits ← 0\n  FOR i = 0 TO M\n    FOR j = 0 TO i - 1\n      IF G[i][j] > T\n        hits ← hits + 1\n      ENDIF\n    ENDFOR\n  ENDFOR\n  OUTPUT hits\nEND'
        },
        {
          label: 'II',
          code: 'BEGIN\n  INPUT G, T\n  M ← len(G)\n  hits ← 0\n  i ← 0\n  WHILE i < M\n    j ← 0\n    WHILE j ≤ i\n      IF G[i][j] > T\n        hits ← hits + 1\n      ENDIF\n      j ← j + 1\n    ENDWHILE\n    i ← i + 1\n  ENDWHILE\n  OUTPUT hits\nEND'
        },
        {
          label: 'III',
          code: 'BEGIN\n  INPUT G, T\n  M ← len(G)\n  hits ← 0\n  i ← 0\n  REPEAT\n    j ← 0\n    REPEAT\n      IF G[i][j] > T\n        hits ← hits + 1\n      ENDIF\n      j ← j + 1\n    UNTIL j > i\n    i ← i + 1\n  UNTIL i = M\n  OUTPUT hits\nEND'
        }
      ],
      opts: ['I only', 'II only', 'III only', 'II and III only', 'None of them'],
      ans: 3,
      hints: [
        'Inspect the upper bounds of both FOR loops in column I.',
        'Column I runs i up to M (out of bounds for 0-indexed M × M grids) and stops j at i − 1 (missing the diagonal).',
        'Both column II (pre-test WHILE) and column III (post-test REPEAT…UNTIL) visit exact indices 0 ≤ j ≤ i < M for M ≥ 1.'
      ],
      exp: '<strong>I — Incorrect:</strong> Loops to $i = M$ (index error) and $j = i - 1$ (skips main diagonal).<br><strong>II &amp; III — Correct:</strong> Both match every step of Fig. 1 for $M \\ge 1$.'
    },
    {
      id: 'CS-Q5',
      year: 'Synthetic · CS1033',
      unit: 'Software Concepts',
      layoutTag: 'Text-Only 5-Opt (1-Col)',
      text: 'Which term best describes a defect where a program compiles and completes normally, yet computes the wrong numeric output?',
      opts: [
        'Memory leak',
        'Syntax error',
        'Linker error',
        'Run-time exception',
        'Logic error'
      ],
      ans: 4,
      hints: [
        'Eliminate any defect that prevents code from compiling or linking.',
        'A run-time exception halts execution abnormally, whereas this program finishes normally.',
        'Flawed formulas or loop conditions that still produce valid instructions are called logic errors.'
      ],
      exp: 'When code obeys language grammar and finishes without crashing, an incorrect result is caused by a <strong>Logic error</strong>.'
    },
    {
      id: 'CS-Q6',
      year: 'Synthetic · CS1033',
      unit: 'Translators',
      layoutTag: 'Text-Only Statements',
      text: 'Consider the following statements about compilers and interpreters.\nI. Ahead-of-time compiled binaries generally execute faster because translation happens before launch.\nII. Purely interpreted code requires a translator or virtual runtime at execution time.\nIII. Compiled programs never need an operating system to run.\nWhich of the statements above is/are correct?',
      opts: [
        'I only',
        'II only',
        'I and II only',
        'II and III only',
        'All (I, II and III) are correct'
      ],
      ans: 2,
      exp: 'Statements <strong>I</strong> and <strong>II</strong> are true; compiled user-space programs still rely on the OS for memory, I/O, and scheduling (so III is false).'
    },
    {
      id: 'CS-Q7',
      year: 'Synthetic · CS1033',
      unit: 'Recursion',
      layoutTag: 'Shared Code Group (1/3)',
      sharedGroupId: 'cs_recursive_find',
      sharedTitle: 'Questions 7–9 · Recursive find_first(arr, idx, target)',
      sharedCode:
        'def find_first(arr, idx, target):\n    if idx >= len(arr):\n        return -1\n    if arr[idx] == target:\n        return idx\n    return find_first(arr, idx + 1, target)',
      text: 'The function find_first(arr, idx, target) is initially invoked with idx = 0. What value is returned for arr = [4, 9, 2, 7, 2] and target = 2?',
      opts: ['-1', '0', '2', '3', '4'],
      ans: 2,
      exp: 'The recursion inspects index 0 (4), index 1 (9), and hits the first match at index <strong>2</strong> before reaching index 4.'
    },
    {
      id: 'CS-Q8',
      year: 'Synthetic · CS1033',
      unit: 'Recursion',
      layoutTag: 'Shared Code Group (2/3)',
      sharedGroupId: 'cs_recursive_find',
      sharedTitle: 'Questions 7–9 · Recursive find_first(arr, idx, target)',
      sharedCode:
        'def find_first(arr, idx, target):\n    if idx >= len(arr):\n        return -1\n    if arr[idx] == target:\n        return idx\n    return find_first(arr, idx + 1, target)',
      text: 'How many total invocations of find_first occur (including the initial call) when arr = [4, 9, 2, 7, 2] and target = 11?',
      opts: ['4', '5', '6', '7', '10'],
      ans: 2,
      exp: 'Calls occur for <code>idx = 0, 1, 2, 3, 4</code> plus the base-case call <code>idx = 5</code> that returns <code>-1</code> → <strong>6</strong> total calls.'
    },
    {
      id: 'CS-Q9',
      year: 'Synthetic · CS1033',
      unit: 'Recursion',
      layoutTag: 'Shared Code Group (3/3)',
      sharedGroupId: 'cs_recursive_find',
      sharedTitle: 'Questions 7–9 · Recursive find_first(arr, idx, target)',
      sharedCode:
        'def find_first(arr, idx, target):\n    if idx >= len(arr):\n        return -1\n    if arr[idx] == target:\n        return idx\n    return find_first(arr, idx + 1, target)',
      text: 'Which statement holds for find_first on an unsorted list of length $n$?\nI. Worst-case time grows proportionally to $n$.\nII. Recursion call-stack depth can reach $O(n)$.\nIII. Binary search can replace it directly without sorting.\nWhich of the above is/are correct?',
      opts: ['I only', 'II only', 'I and II only', 'I and III only', 'All (I, II and III)'],
      ans: 2,
      exp: 'Linear recursion takes $O(n)$ worst-case time and $O(n)$ stack frames (<strong>I and II</strong>). Binary search requires sorted input.'
    },
    {
      id: 'CS-Q10',
      year: 'Synthetic · CS1033',
      unit: 'Python Expressions',
      layoutTag: 'Expression Box + 5-Opt',
      text: 'What integer value is produced by evaluating the following Python expression?\nprint((11 // 3) ** (len("mora") - 1))',
      opts: ['9', '27', '27.0', '64', '81'],
      ans: 1,
      exp: '<code>11 // 3 = 3</code> and <code>len("mora") - 1 = 3</code>, so $3^3 = \\mathbf{27}$ (integer type).'
    },
    {
      id: 'CS-Q11',
      year: 'Synthetic · CS1033',
      unit: 'Data Representation',
      layoutTag: 'Long Options 5-Opt',
      text: 'How is the decimal fraction $0.375_{10}$ encoded in IEEE 754 single-precision (32-bit) floating-point format?',
      opts: [
        'Sign: 0, Exponent: 01111101, Mantissa: 10000000000000000000000',
        'Sign: 0, Exponent: 01111110, Mantissa: 10000000000000000000000',
        'Sign: 1, Exponent: 01111101, Mantissa: 01000000000000000000000',
        'Sign: 0, Exponent: 01111101, Mantissa: 01000000000000000000000',
        'Sign: 0, Exponent: 01111100, Mantissa: 11000000000000000000000'
      ],
      ans: 0,
      exp: '$0.375 = 3/8 = 1.5 \\times 2^{-2}$. Sign = 0, biased exponent = $127 - 2 = 125 = 01111101_2$, mantissa = $.1000\\dots 0_2$.'
    },
    {
      id: 'CS-Q12',
      year: 'Synthetic · CS1033',
      unit: 'Python References',
      layoutTag: 'Code Split + 5-Opt',
      text: 'What is printed when the following Python snippet executes?\ndef update_row(row):\n    row[1] = 42\n    row = [0, 0, 0]\n    return row\n\nvals = [10, 20, 30]\nout = update_row(vals)\nprint(vals)',
      opts: ['[10, 20, 30]', '[10, 42, 30]', '[0, 0, 0]', '[42, 20, 30]', 'IndexError'],
      ans: 1,
      exp: '<code>row[1] = 42</code> mutates <code>vals</code> in place; rebinding local name <code>row = [0, 0, 0]</code> does not rebind <code>vals</code>.'
    }
  ],

  matsci_synth_paper: [
    {
      id: 'MT-Q1',
      year: 'Synthetic · MT1023',
      unit: 'Atomic Bonding',
      layoutTag: 'Text-Only Short 5-Opt (1-Col)',
      text: 'Element Z has the closed-shell valence configuration "...4s² 3d¹⁰ 4p⁶". Which primary interatomic bonding governs a solid formed solely of Z atoms at cryogenic temperature?',
      opts: ['Ionic', 'Covalent', 'Metallic', 'Hydrogen', 'Van der Waals'],
      ans: 4,
      hints: [
        'Count the valence electrons in the outermost s and p subshells: 4s² 4p⁶ gives a complete octet.',
        'Noble-gas atoms neither donate nor share electrons easily.',
        'Weak induced-dipole attractions hold noble-gas solids together.'
      ],
      exp: 'A filled $ns^2 np^6$ valence shell corresponds to a noble gas, so solid Z is bound by weak <strong>Van der Waals</strong> forces.'
    },
    {
      id: 'MT-Q2',
      year: 'Synthetic · MT1023',
      unit: 'Material Selection',
      layoutTag: 'Shared Data Table (1/2)',
      sharedGroupId: 'mt_alloy_table',
      sharedTitle: 'Questions 2–3 · Candidate Structural Alloys',
      sharedContext: 'A lightweight aerospace tie-rod of fixed length must resist yielding under a prescribed tensile load while minimizing mass (performance index M = σ_y / ρ).',
      dataTable: {
        headers: ['Alloy', 'Density ρ (Mg/m³)', 'Yield σ_y (MPa)', 'Modulus E (GPa)'],
        rows: [
          ['Alloy A (Al-Li)', '2.55', '420', '78'],
          ['Alloy B (Ti-6Al)', '4.43', '880', '114'],
          ['Alloy C (Steel)', '7.85', '1050', '210'],
          ['Alloy D (Mg-AZ)', '1.80', '240', '45']
        ]
      },
      text: 'Based on the table of candidate alloys, which material maximizes specific yield strength $\\sigma_y / \\rho$?',
      opts: ['Alloy A (Al-Li)', 'Alloy B (Ti-6Al)', 'Alloy C (Steel)', 'Alloy D (Mg-AZ)', 'All have equal index'],
      ans: 1,
      exp: 'Compute $\\sigma_y / \\rho$: A = 164.7, <strong>B = 198.6</strong>, C = 133.8, D = 133.3. <strong>Alloy B (Ti-6Al)</strong> is highest.'
    },
    {
      id: 'MT-Q3',
      year: 'Synthetic · MT1023',
      unit: 'Material Selection',
      layoutTag: 'Shared Data Table (2/2)',
      sharedGroupId: 'mt_alloy_table',
      sharedTitle: 'Questions 2–3 · Candidate Structural Alloys',
      sharedContext: 'A lightweight aerospace tie-rod of fixed length must resist yielding under a prescribed tensile load while minimizing mass (performance index M = σ_y / ρ).',
      dataTable: {
        headers: ['Alloy', 'Density ρ (Mg/m³)', 'Yield σ_y (MPa)', 'Modulus E (GPa)'],
        rows: [
          ['Alloy A (Al-Li)', '2.55', '420', '78'],
          ['Alloy B (Ti-6Al)', '4.43', '880', '114'],
          ['Alloy C (Steel)', '7.85', '1050', '210'],
          ['Alloy D (Mg-AZ)', '1.80', '240', '45']
        ]
      },
      text: 'If the design criterion changes to maximum specific stiffness $E / \\rho$ for a tension bar, which alloy ranks highest?',
      opts: ['Alloy A (Al-Li)', 'Alloy B (Ti-6Al)', 'Alloy C (Steel)', 'Alloy D (Mg-AZ)', 'B and C tie'],
      ans: 0,
      exp: '$E / \\rho$: <strong>A = 30.6</strong>, B = 25.7, C = 26.8, D = 25.0. <strong>Alloy A</strong> leads in specific stiffness.'
    },
    {
      id: 'MT-Q4',
      year: 'Synthetic · MT1023',
      unit: 'Mechanical Properties',
      layoutTag: 'Diagram + Given Data',
      diagram: 'mt-stress-strain',
      diagramLabel: 'Fig. 2 · Engineering Stress–Strain Curve',
      diagramAlt: 'Stress-strain curve showing linear elastic region up to 240 MPa at strain 0.002, followed by plastic yielding and peak UTS at 410 MPa.',
      givenData: ['σ_p = 240 MPa', 'ε_p = 0.0020', 'UTS = 410 MPa', 'ε_f = 0.18'],
      text: 'From the tensile curve in Fig. 2, what is the Young’s modulus $E$ of the tested metal specimen?',
      opts: ['60 GPa', '95 GPa', '120 GPa', '205 GPa', '240 GPa'],
      ans: 2,
      exp: 'In the linear elastic region, $E = \\sigma_p / \\varepsilon_p = 240\\text{ MPa} / 0.0020 = 120{,}000\\text{ MPa} = \\mathbf{120\\text{ GPa}}$.'
    },
    {
      id: 'MT-Q5',
      year: 'Synthetic · MT1023',
      unit: 'Crystal Structures',
      layoutTag: 'Text-Only Statements',
      text: 'Consider a pure face-centered cubic (FCC) metal lattice with atomic radius $R$.\nI. Each conventional unit cell contains 4 effective atoms.\nII. The atomic packing factor (APF) is 0.74.\nIII. Nearest-neighbor atoms touch along the cube body diagonal.\nWhich statement(s) is/are correct?',
      opts: ['I only', 'I and II only', 'II and III only', 'I and III only', 'All (I, II and III)'],
      ans: 1,
      exp: 'FCC has 4 atoms/cell and APF = 0.74 (<strong>I and II</strong>). Atoms touch along the <em>face</em> diagonal ($a\\sqrt{2} = 4R$), not the body diagonal.'
    }
  ],

  mechanics_synth_paper: [
    {
      id: 'ME-Q1',
      year: 'Synthetic · ME1033',
      unit: 'Shear & Bending',
      layoutTag: 'Shared Beam Diagram (1/3)',
      sharedGroupId: 'me_beam_bundle',
      sharedTitle: 'Questions 1–3 · Simply Supported Beam AB',
      diagram: 'me-beam-udl',
      diagramLabel: 'Fig. 3 · Simply Supported Beam AB',
      diagramAlt: '6 m simply supported beam AB carrying a uniform load of 12 kN/m over the left 3 m half.',
      givenData: ['Span L = 6 m', 'w = 12 kN/m (0 ≤ x ≤ 3 m)', 'Pin at A, Roller at B'],
      text: 'A weightless simply supported beam AB of span 6 m carries a uniformly distributed load of 12 kN/m over its left 3 m half (Fig. 3).\nWhat is the vertical support reaction $R_A$ at pin A?',
      opts: ['9 kN', '18 kN', '27 kN', '36 kN', '24 kN'],
      ans: 2,
      exp: 'Total UDL = $12 \\times 3 = 36\\text{ kN}$ acting at $x = 1.5\\text{ m}$. Moments about B: $6 R_A = 36 \\times 4.5 \\Rightarrow R_A = \\mathbf{27\\text{ kN}}$.'
    },
    {
      id: 'ME-Q2',
      year: 'Synthetic · ME1033',
      unit: 'Shear & Bending',
      layoutTag: 'Shared Beam Diagram (2/3)',
      sharedGroupId: 'me_beam_bundle',
      sharedTitle: 'Questions 1–3 · Simply Supported Beam AB',
      diagram: 'me-beam-udl',
      diagramLabel: 'Fig. 3 · Simply Supported Beam AB',
      diagramAlt: 'Simply supported 6 m beam AB with R_A = 27 kN and w = 12 kN/m over left 3 m.',
      givenData: ['Span L = 6 m', 'w = 12 kN/m (0 ≤ x ≤ 3 m)', 'R_A = 27 kN'],
      text: 'At what distance $x$ from support A does the maximum sagging bending moment occur in beam AB?',
      opts: ['1.50 m', '2.25 m', '2.50 m', '3.00 m', '3.75 m'],
      ans: 1,
      exp: 'Shear force $V(x) = 27 - 12x = 0$ gives $x = 27/12 = \\mathbf{2.25\\text{ m}}$.'
    },
    {
      id: 'ME-Q3',
      year: 'Synthetic · ME1033',
      unit: 'Shear & Bending',
      layoutTag: 'Shared Beam Diagram (3/3)',
      sharedGroupId: 'me_beam_bundle',
      sharedTitle: 'Questions 1–3 · Simply Supported Beam AB',
      diagram: 'me-beam-udl',
      diagramLabel: 'Fig. 3 · Simply Supported Beam AB',
      diagramAlt: 'Simply supported 6 m beam AB with peak moment at x = 2.25 m.',
      givenData: ['Span L = 6 m', 'w = 12 kN/m (0 ≤ x ≤ 3 m)', 'R_A = 27 kN'],
      text: 'What is the magnitude of the maximum bending moment $M_{\\max}$ in beam AB?',
      opts: ['27.0 kNm', '30.4 kNm', '33.8 kNm', '40.5 kNm', '54.0 kNm'],
      ans: 1,
      exp: '$M(2.25) = 27(2.25) - \\frac{1}{2}(12)(2.25)^2 = 60.75 - 30.375 \\approx \\mathbf{30.4\\text{ kNm}}$.'
    },
    {
      id: 'ME-Q4',
      year: 'Synthetic · ME1033',
      unit: 'Section Properties',
      layoutTag: 'Diagram + Given Data',
      diagram: 'me-angle-section',
      diagramLabel: 'Fig. 4 · Equal-Leg Angle Section',
      diagramAlt: 'Equal-leg L-section with principal centroidal axes U-U and V-V, I_uu = 84 cm^4, I_vv = 22 cm^4.',
      givenData: ['A = 10.5 cm²', 'I_uu = 84.0 cm⁴', 'I_vv = 22.0 cm⁴', 'c_x = c_y = 2.0 cm'],
      text: 'For the symmetric equal-leg angle section shown in Fig. 4, what is the second moment of area $I_{xx}$ about the horizontal centroidal axis X–X?',
      opts: ['31.0 cm⁴', '53.0 cm⁴', '62.0 cm⁴', '84.0 cm⁴', '106.0 cm⁴'],
      ans: 1,
      exp: 'By equal-leg symmetry $I_{xx} = I_{yy}$ and the rotational invariant gives $I_{xx} + I_{yy} = I_{uu} + I_{vv} = 106.0 \\Rightarrow I_{xx} = \\mathbf{53.0\\text{ cm}^4}$.'
    },
    {
      id: 'ME-Q5',
      year: 'Synthetic · ME1033',
      unit: 'Trusses',
      layoutTag: 'Long Stem Auto-Split',
      text: 'A planar pin-jointed bridge truss has $m$ straight members, $j$ pin joints, and is supported externally by a non-concurrent statically determinate reaction system of 3 components. The truss is geometrically stable without mechanisms. Under which condition is this 2-D truss statically indeterminate (redundant)?',
      opts: [
        'm + 3 < 2j',
        'm + 3 = 2j',
        'm + 3 > 2j',
        'm = 3j − 6',
        'm = 2j − 4'
      ],
      ans: 2,
      exp: 'With $2j$ joint equilibrium equations and $m + 3$ unknowns, geometric stability with <strong>$m + 3 > 2j$</strong> yields static indeterminacy.'
    }
  ],

  fluid_synth_paper: [
    {
      id: 'CE-Q1',
      year: 'Synthetic · CE1023',
      unit: 'Fluid Properties',
      layoutTag: 'Text-Only 4-Opt (1-Col)',
      text: 'A lubricating oil has dynamic viscosity $\\mu = 36 \\times 10^{-3}\\text{ N}\\cdot\\text{s/m}^2$ and density $\\rho = 800\\text{ kg/m}^3$. What is its kinematic viscosity $\\nu$?',
      opts: [
        '45 × 10⁻⁶ m²/s',
        '45 × 10⁻⁶ Ns/m²',
        '28.8 m²/s',
        '2.88 × 10⁻⁴ m²/s'
      ],
      ans: 0,
      exp: '$\\nu = \\mu / \\rho = (36 \\times 10^{-3}) / 800 = \\mathbf{45 \\times 10^{-6}\\text{ m}^2/\\text{s}}$.'
    },
    {
      id: 'CE-Q2',
      year: 'Synthetic · CE1023',
      unit: 'Hydrostatics',
      layoutTag: '4-Opt Statements (2×2 Grid)',
      text: 'Which of the following statements about a stationary incompressible liquid are correct?\n(i) Static pressure grows linearly with vertical depth below the free surface.\n(ii) Piezometric head $p/(\\rho g) + z$ is constant everywhere in a continuous liquid.\n(iii) Gauge pressure is measured relative to local atmospheric pressure.\n(iv) Pressure at a point in a static fluid acts equally in all directions.',
      opts: [
        '(i), (ii) & (iii) only',
        '(i) & (iv) only',
        '(ii), (iii) & (iv) only',
        'All four are correct'
      ],
      ans: 3,
      exp: 'Pascal’s law and the hydrostatic relation confirm that <strong>all four statements</strong> are correct.'
    },
    {
      id: 'CE-Q3',
      year: 'Synthetic · CE1023',
      unit: 'Manometry',
      layoutTag: 'Shared Diagram (1/2)',
      sharedGroupId: 'ce_mano_bundle',
      sharedTitle: 'Questions 3–4 · Inclined Piezometer Tube',
      diagram: 'ce-inclined-manometer',
      diagramLabel: 'Fig. 5 · Inclined Tube Manometer',
      diagramAlt: 'Water pipe connected to a tube inclined at 30 degrees to the horizontal showing liquid column length L = 0.80 m.',
      givenData: ['θ = 30°', 'Column L = 0.80 m', 'ρ_w = 1000 kg/m³', 'g = 9.81 m/s²'],
      text: 'A water pipe connects to a glass piezometer inclined at $\\theta = 30^\\circ$ to the horizontal (Fig. 5). If the water rises $L = 0.80\\text{ m}$ along the tube above pipe centerline, what is the vertical pressure head $h$?',
      opts: ['0.40 m', '0.69 m', '0.80 m', '1.60 m'],
      ans: 0,
      exp: 'Vertical head is $h = L \\sin 30^\\circ = 0.80 \\times 0.5 = \\mathbf{0.40\\text{ m}}$ of water.'
    },
    {
      id: 'CE-Q4',
      year: 'Synthetic · CE1023',
      unit: 'Manometry',
      layoutTag: 'Shared Diagram (2/2)',
      sharedGroupId: 'ce_mano_bundle',
      sharedTitle: 'Questions 3–4 · Inclined Piezometer Tube',
      diagram: 'ce-inclined-manometer',
      diagramLabel: 'Fig. 5 · Inclined Tube Manometer',
      diagramAlt: 'Inclined piezometer tube with vertical head h = 0.40 m of water.',
      givenData: ['θ = 30°', 'h = 0.40 m', 'ρ_w = 1000 kg/m³', 'g = 9.81 m/s²'],
      text: 'What is the gauge pressure at the centerline of the pipe in Fig. 5?',
      opts: ['1.96 kPa', '3.92 kPa', '6.80 kPa', '7.85 kPa'],
      ans: 1,
      exp: '$p_g = \\rho g h = 1000 \\times 9.81 \\times 0.40 = \\mathbf{3.92\\text{ kPa}}$.'
    }
  ],

  math_synth_paper: [
    {
      id: 'MA-Q1',
      year: 'Synthetic · MA1014',
      unit: 'Linear Algebra',
      layoutTag: '6-Opt KaTeX Matrices (2×3 Grid)',
      text: 'Let $A = \\begin{pmatrix} 2 & 1 \\\\ 0 & 3 \\end{pmatrix}$. Which of the following is the inverse matrix $A^{-1}$?',
      opts: [
        '$\\frac{1}{6}\\begin{pmatrix} 3 & -1 \\\\ 0 & 2 \\end{pmatrix}$',
        '$\\frac{1}{6}\\begin{pmatrix} 3 & 1 \\\\ 0 & 2 \\end{pmatrix}$',
        '$\\frac{1}{6}\\begin{pmatrix} 2 & -1 \\\\ 0 & 3 \\end{pmatrix}$',
        '$\\frac{1}{5}\\begin{pmatrix} 3 & -1 \\\\ 0 & 2 \\end{pmatrix}$',
        '$\\begin{pmatrix} 3 & -1 \\\\ 0 & 2 \\end{pmatrix}$',
        '$\\frac{1}{6}\\begin{pmatrix} -3 & 1 \\\\ 0 & -2 \\end{pmatrix}$'
      ],
      ans: 0,
      exp: 'Since $\\det(A) = 2(3) - 1(0) = 6$, swapping diagonal entries and negating off-diagonal entries gives $A^{-1} = \\frac{1}{6}\\begin{pmatrix} 3 & -1 \\\\ 0 & 2 \\end{pmatrix}$.'
    },
    {
      id: 'MA-Q2',
      year: 'Synthetic · MA1014',
      unit: 'Improper Integrals',
      layoutTag: 'Tall Math Statements + 4-Opt',
      text: 'Determine which of the following improper integrals converge:\nI. $\\displaystyle \\int_1^{\\infty} \\frac{1}{x^2}\\,dx$\nII. $\\displaystyle \\int_1^{\\infty} \\frac{1}{\\sqrt{x}}\\,dx$\nIII. $\\displaystyle \\int_0^{1} \\frac{1}{\\sqrt{x}}\\,dx$',
      opts: ['I only', 'I and III only', 'II and III only', 'All three converge'],
      ans: 1,
      exp: 'By $p$-tests: $\\int_1^\\infty x^{-p}\\,dx$ converges for $p > 1$ (I ✓, II ✗), while $\\int_0^1 x^{-p}\\,dx$ converges for $p < 1$ (III ✓).'
    },
    {
      id: 'MA-Q3',
      year: 'Synthetic · MA1014',
      unit: 'ODEs',
      layoutTag: 'Display Equation + 5-Opt',
      text: 'What is the general solution of the second-order linear differential equation $$y\'\' - 5y\' + 6y = 0$$ for real constants $C_1, C_2$?',
      opts: [
        '$y = C_1 e^{2x} + C_2 e^{3x}$',
        '$y = C_1 e^{-2x} + C_2 e^{-3x}$',
        '$y = (C_1 + C_2 x)e^{2x}$',
        '$y = C_1 \\cos(2x) + C_2 \\sin(3x)$',
        '$y = C_1 e^{x} + C_2 e^{6x}$'
      ],
      ans: 0,
      exp: 'Characteristic equation $r^2 - 5r + 6 = (r - 2)(r - 3) = 0$ yields distinct real roots $r = 2, 3$, so $y = C_1 e^{2x} + C_2 e^{3x}$.'
    },
    {
      id: 'MA-Q4',
      year: 'Synthetic · MA1014',
      unit: 'Complex Variables',
      layoutTag: 'Short 4-Opt Math',
      text: 'What is the principal argument $\\operatorname{Arg}(z)$ of the complex number $z = -1 + \\sqrt{3}\\,i$?',
      opts: ['$\\frac{\\pi}{3}$', '$\\frac{2\\pi}{3}$', '$-\\frac{\\pi}{3}$', '$\\frac{5\\pi}{6}$'],
      ans: 1,
      exp: '$z$ lies in Quadrant II with reference angle $\\arctan(\\sqrt{3}) = \\pi/3$, so $\\operatorname{Arg}(z) = \\pi - \\pi/3 = \\mathbf{\\frac{2\\pi}{3}}$.'
    }
  ],

  ee_synth_paper: [
    {
      id: 'EE-Q1',
      year: 'Synthetic · EE1040',
      unit: 'DC Circuits',
      layoutTag: 'Circuit SVG + Given Data',
      diagram: 'ee-bridge-circuit',
      diagramLabel: 'Fig. 6 · Series-Parallel DC Network',
      diagramAlt: '12 V DC source feeding a 2 ohm series resistor connected to a parallel pair of 6 ohm and 3 ohm resistors.',
      givenData: ['V_s = 12 V', 'R_1 = 2 Ω', 'R_2 = 6 Ω', 'R_3 = 3 Ω'],
      text: 'In the DC circuit of Fig. 6, what is the total current $I_s$ supplied by the 12 V source?',
      opts: ['1.5 A', '2.0 A', '3.0 A', '4.0 A', '6.0 A'],
      ans: 2,
      exp: '$R_2 \\parallel R_3 = (6 \\times 3)/(6 + 3) = 2\\,\\Omega$. Total resistance $R_{\\text{eq}} = 2 + 2 = 4\\,\\Omega$, so $I_s = 12 / 4 = \\mathbf{3.0\\text{ A}}$.'
    },
    {
      id: 'EE-Q2',
      year: 'Synthetic · EE1040',
      unit: 'Three-Phase Systems',
      layoutTag: 'Text-Only Math 5-Opt',
      text: 'A balanced star (Y)-connected three-phase load has a phase voltage of $230\\text{ V}$ RMS. What is the corresponding line-to-line RMS voltage $V_L$?',
      opts: ['133 V', '230 V', '325 V', '398 V', '460 V'],
      ans: 3,
      exp: 'For a balanced Y connection, $V_L = \\sqrt{3}\\,V_{\\text{ph}} = 1.732 \\times 230 \\approx \\mathbf{398\\text{ V}}$.'
    },
    {
      id: 'EE-Q3',
      year: 'Synthetic · EE1040',
      unit: 'Protection',
      layoutTag: 'Text-Only 5-Opt (1-Col)',
      text: 'Which protective device trips immediately when an earth-leakage current creates an imbalance between the live and neutral conductors?',
      opts: [
        'Thermal overload relay',
        'Residual Current Circuit Breaker (RCCB)',
        'High-rupturing capacity (HRC) fuse',
        'Surge arrester',
        'Isolator switch'
      ],
      ans: 1,
      exp: 'An <strong>RCCB</strong> senses the residual current difference between phase and neutral conductors and disconnects within milliseconds.'
    }
  ]
};
