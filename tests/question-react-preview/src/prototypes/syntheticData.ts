// 100% synthetic Stage P prototype dataset (zero production curriculum or real bank content).

export type ProtoScreen = 'home' | 'path' | 'quiz' | 'you';

export type QuestionGenre =
  | 'mcq'
  | 'multi'
  | 'math'
  | 'diagram'
  | 'code'
  | 'numeric'
  | 'matching';

export type DiagramKind = 'beam' | 'bridge' | 'fcc' | 'stress-strain';

export interface SyntheticQuestion {
  id: string;
  moduleId: string;
  moduleLabel: string;
  topicLabel: string;
  genre: QuestionGenre;
  mode: 'single' | 'multiple' | 'numeric' | 'matching';
  lead?: string;
  prompt: string;
  mathLatex?: string;
  diagram?: DiagramKind;
  diagramCaption?: string;
  code?: { language: string; source: string };
  options?: { id: string; text: string; latex?: string }[];
  correctIds?: string[];
  numericAnswer?: { value: number; tolerance: number; unit: string; placeholder: string };
  matchingPairs?: { left: string; right: string }[];
  hint: string;
  explanation: string;
  explanationLatex?: string;
}

export interface SyntheticModule {
  id: string;
  code: string;
  label: string;
  semester: string;
  accent: string;
  tint: string;
  ink: string;
  attempted: number;
  total: number;
  topics: { id: string; number: number; label: string; attempted: number; total: number; completed: boolean }[];
  papers: { id: string; year: string; title: string; questions: number; durationMin: number }[];
}

export const SYNTHETIC_STUDENT = {
  name: 'Nadeesha',
  batch: 'Batch 25',
  semester: 'Semester 1',
  streak: 6,
  answered: 148,
  accuracy: 84,
  weekDays: [
    { day: 'Mon', done: true },
    { day: 'Tue', done: true },
    { day: 'Wed', done: true },
    { day: 'Thu', done: true },
    { day: 'Fri', done: true },
    { day: 'Sat', done: true },
    { day: 'Sun', done: false }
  ]
};

export const SYNTHETIC_MODULES: SyntheticModule[] = [
  {
    id: 'math',
    code: 'SY101',
    label: 'Engineering Mathematics',
    semester: 'Semester 1',
    accent: '#3B5BFF',
    tint: '#EEF2FF',
    ink: '#1E3A8A',
    attempted: 42,
    total: 54,
    topics: [
      { id: 't1', number: 1, label: 'Vectors & Matrices', attempted: 14, total: 14, completed: true },
      { id: 't2', number: 2, label: 'Complex Numbers & Argand Plane', attempted: 12, total: 14, completed: false },
      { id: 't3', number: 3, label: 'First-Order Differential Equations', attempted: 10, total: 14, completed: false },
      { id: 't4', number: 4, label: 'Laplace Transforms & Systems', attempted: 6, total: 12, completed: false }
    ],
    papers: [
      { id: 'p1', year: 'Mock A', title: 'Synthetic Semester Paper A', questions: 20, durationMin: 60 },
      { id: 'p2', year: 'Mock B', title: 'Synthetic Semester Paper B', questions: 20, durationMin: 60 }
    ]
  },
  {
    id: 'mechanics',
    code: 'SY102',
    label: 'Engineering Mechanics',
    semester: 'Semester 1',
    accent: '#0E9F6E',
    tint: '#ECFDF5',
    ink: '#065F46',
    attempted: 31,
    total: 46,
    topics: [
      { id: 'm1', number: 1, label: 'Static Equilibrium & Trusses', attempted: 12, total: 12, completed: true },
      { id: 'm2', number: 2, label: 'Shear Force & Bending Moments', attempted: 11, total: 16, completed: false },
      { id: 'm3', number: 3, label: 'Friction & Virtual Work', attempted: 8, total: 18, completed: false }
    ],
    papers: [
      { id: 'pm1', year: 'Mock A', title: 'Statics & Beams Paper A', questions: 15, durationMin: 45 }
    ]
  },
  {
    id: 'materials',
    code: 'SY103',
    label: 'Material Science',
    semester: 'Semester 1',
    accent: '#D97706',
    tint: '#FFFBEB',
    ink: '#92400E',
    attempted: 28,
    total: 40,
    topics: [
      { id: 'mt1', number: 1, label: 'Atomic Bonding & Crystal Lattices', attempted: 14, total: 14, completed: true },
      { id: 'mt2', number: 2, label: 'Stress-Strain & Mechanical Testing', attempted: 9, total: 14, completed: false },
      { id: 'mt3', number: 3, label: 'Binary Phase Diagrams', attempted: 5, total: 12, completed: false }
    ],
    papers: [
      { id: 'pmt1', year: 'Mock A', title: 'Crystal & Phase Paper A', questions: 18, durationMin: 50 }
    ]
  },
  {
    id: 'electrical',
    code: 'SY104',
    label: 'Electrical Fundamentals',
    semester: 'Semester 1',
    accent: '#0284C7',
    tint: '#F0F9FF',
    ink: '#075985',
    attempted: 24,
    total: 38,
    topics: [
      { id: 'e1', number: 1, label: 'DC Networks & Bridge Circuits', attempted: 12, total: 14, completed: false },
      { id: 'e2', number: 2, label: 'RC / RL Transient Response', attempted: 8, total: 12, completed: false },
      { id: 'e3', number: 3, label: 'AC Phasors & Impedance', attempted: 4, total: 12, completed: false }
    ],
    papers: [
      { id: 'pe1', year: 'Mock A', title: 'Circuits & Transients Paper A', questions: 16, durationMin: 45 }
    ]
  },
  {
    id: 'computing',
    code: 'SY105',
    label: 'Programming Fundamentals',
    semester: 'Semester 1',
    accent: '#7C3AED',
    tint: '#F5F3FF',
    ink: '#5B21B6',
    attempted: 23,
    total: 36,
    topics: [
      { id: 'c1', number: 1, label: 'Memory, Pointers & Arrays', attempted: 11, total: 12, completed: false },
      { id: 'c2', number: 2, label: 'Recursion & Complexity', attempted: 8, total: 12, completed: false },
      { id: 'c3', number: 3, label: 'Bitwise Operations & Data Structures', attempted: 4, total: 12, completed: false }
    ],
    papers: [
      { id: 'pc1', year: 'Mock A', title: 'C & Algorithms Paper A', questions: 15, durationMin: 45 }
    ]
  }
];

export const SYNTHETIC_ACTIVITY = {
  Week: [
    { label: 'Mon', total: 18, correct: 15 },
    { label: 'Tue', total: 24, correct: 21 },
    { label: 'Wed', total: 14, correct: 11 },
    { label: 'Thu', total: 32, correct: 28 },
    { label: 'Fri', total: 20, correct: 17 },
    { label: 'Sat', total: 26, correct: 22 },
    { label: 'Sun', total: 14, correct: 10 }
  ],
  Month: [
    { label: 'Wk 1', total: 68, correct: 54 },
    { label: 'Wk 2', total: 92, correct: 78 },
    { label: 'Wk 3', total: 84, correct: 71 },
    { label: 'Wk 4', total: 148, correct: 124 }
  ],
  Year: [
    { label: 'Jan', total: 90, correct: 72 },
    { label: 'Feb', total: 110, correct: 91 },
    { label: 'Mar', total: 135, correct: 114 },
    { label: 'Apr', total: 148, correct: 124 }
  ]
} as const;

export const SYNTHETIC_SMART_PRIORITIES = [
  { id: 'sp1', moduleId: 'materials', module: 'Material Science', topic: 'Stress-Strain & Mechanical Testing', misses: 4, accuracy: 64 },
  { id: 'sp2', moduleId: 'electrical', module: 'Electrical Fundamentals', topic: 'RC / RL Transient Response', misses: 3, accuracy: 71 },
  { id: 'sp3', moduleId: 'math', module: 'Engineering Mathematics', topic: 'First-Order Differential Equations', misses: 2, accuracy: 78 }
];

export const SYNTHETIC_QUESTIONS: SyntheticQuestion[] = [
  {
    id: 'q1',
    moduleId: 'mechanics',
    moduleLabel: 'Engineering Mechanics',
    topicLabel: 'Shear Force & Bending Moments',
    genre: 'diagram',
    mode: 'single',
    lead: 'A simply supported horizontal beam of span L = 6 m carries a single central point load P = 24 kN.',
    prompt: 'What is the maximum bending moment developed at mid-span?',
    diagram: 'beam',
    diagramCaption: 'Simply supported beam with central load P = 24 kN over L = 6 m',
    options: [
      { id: 'a', text: '18 kN·m' },
      { id: 'b', text: '36 kN·m' },
      { id: 'c', text: '48 kN·m' },
      { id: 'd', text: '72 kN·m' }
    ],
    correctIds: ['b'],
    hint: 'Each support reaction is P/2. Cut the beam at mid-span (L/2) and take moments.',
    explanation: 'For a symmetric central load, each reaction is R = P/2 = 12 kN. At mid-span, M_max = (P·L)/4 = (24 × 6)/4 = 36 kN·m.',
    explanationLatex: 'M_{\\max} = \\frac{PL}{4} = \\frac{24 \\times 6}{4} = 36\\text{ kN}\\cdot\\text{m}'
  },
  {
    id: 'q2',
    moduleId: 'math',
    moduleLabel: 'Engineering Mathematics',
    topicLabel: 'Vectors & Matrices',
    genre: 'math',
    mode: 'single',
    lead: 'Consider the 2 × 2 real symmetric matrix below:',
    prompt: 'Which pair lists the exact eigenvalues of matrix A?',
    mathLatex: 'A = \\begin{pmatrix} 5 & 2 \\\\ 2 & 2 \\end{pmatrix}',
    options: [
      { id: 'a', text: '', latex: '\\lambda = 1,\\; 6' },
      { id: 'b', text: '', latex: '\\lambda = 2,\\; 5' },
      { id: 'c', text: '', latex: '\\lambda = -1,\\; 8' },
      { id: 'd', text: '', latex: '\\lambda = 3,\\; 4' }
    ],
    correctIds: ['a'],
    hint: 'Use the trace (sum of eigenvalues = 7) and determinant (product = 5×2 − 2×2 = 6).',
    explanation: 'The characteristic polynomial is λ² − 7λ + 6 = (λ − 1)(λ − 6) = 0, giving eigenvalues 1 and 6.',
    explanationLatex: '\\det(A - \\lambda I) = (5 - \\lambda)(2 - \\lambda) - 4 = \\lambda^2 - 7\\lambda + 6 = 0'
  },
  {
    id: 'q3',
    moduleId: 'computing',
    moduleLabel: 'Programming Fundamentals',
    topicLabel: 'Memory, Pointers & Arrays',
    genre: 'code',
    mode: 'single',
    lead: 'Trace the following standard C snippet carefully.',
    prompt: 'What exact line is printed to stdout?',
    code: {
      language: 'C',
      source: `int vals[] = {4, 9, 15, 22};\nint *p = vals + 1;\n*p += *(p + 1);\nprintf("%d %d\\n", vals[1], *(p + 2));`
    },
    options: [
      { id: 'a', text: '24 22' },
      { id: 'b', text: '13 22' },
      { id: 'c', text: '24 15' },
      { id: 'd', text: '9 22' }
    ],
    correctIds: ['a'],
    hint: 'p starts at &vals[1] (value 9). *(p + 1) reads vals[2] (15), and *(p + 2) reads vals[3] (22).',
    explanation: '*p += *(p + 1) updates vals[1] to 9 + 15 = 24. Then *(p + 2) dereferences vals[3], which is 22.'
  },
  {
    id: 'q4',
    moduleId: 'electrical',
    moduleLabel: 'Electrical Fundamentals',
    topicLabel: 'DC Networks & Bridge Circuits',
    genre: 'diagram',
    mode: 'numeric',
    lead: 'In the balanced Wheatstone bridge shown below, the galvanometer reads exactly 0 A.',
    prompt: 'Calculate the unknown resistance R_x in ohms (Ω).',
    diagram: 'bridge',
    diagramCaption: 'Bridge arms: R₁ = 120 Ω, R₂ = 300 Ω, R₃ = 80 Ω, galvanometer = 0 A',
    numericAnswer: { value: 200, tolerance: 0.5, unit: 'Ω', placeholder: 'e.g. 200' },
    hint: 'At null balance, the ratio of adjacent resistances is equal: R₁ / R₂ = R₃ / R_x.',
    explanation: 'Null current implies R₁ / R₂ = R₃ / R_x, so R_x = R₃ · (R₂ / R₁) = 80 × (300 / 120) = 200 Ω.',
    explanationLatex: 'R_x = R_3 \\cdot \\frac{R_2}{R_1} = 80 \\times \\frac{300}{120} = 200\\,\\Omega'
  },
  {
    id: 'q5',
    moduleId: 'materials',
    moduleLabel: 'Material Science',
    topicLabel: 'Atomic Bonding & Crystal Lattices',
    genre: 'diagram',
    mode: 'single',
    lead: 'Examine the Face-Centered Cubic (FCC) metallic unit cell shown below.',
    prompt: 'How many equivalent atoms belong inside one FCC unit cell, and what is its coordination number?',
    diagram: 'fcc',
    diagramCaption: 'FCC conventional unit cell with 8 corner and 6 face-centered sites',
    options: [
      { id: 'a', text: '2 atoms · CN = 8' },
      { id: 'b', text: '4 atoms · CN = 12' },
      { id: 'c', text: '6 atoms · CN = 12' },
      { id: 'd', text: '4 atoms · CN = 8' }
    ],
    correctIds: ['b'],
    hint: 'Corners contribute 1/8 each and faces contribute 1/2 each.',
    explanation: 'N = 8(1/8) + 6(1/2) = 1 + 3 = 4 atoms per unit cell, and each atom touches 12 nearest neighbors (CN = 12).'
  },
  {
    id: 'q6',
    moduleId: 'materials',
    moduleLabel: 'Material Science',
    topicLabel: 'Atomic Bonding & Crystal Lattices',
    genre: 'matching',
    mode: 'matching',
    lead: 'Match each cubic/hexagonal metallic lattice with its theoretical Atomic Packing Factor (APF).',
    prompt: 'Pair every crystal structure on the left with its correct APF on the right.',
    matchingPairs: [
      { left: 'Simple Cubic (SC)', right: '0.52' },
      { left: 'Body-Centered Cubic (BCC)', right: '0.68' },
      { left: 'Face-Centered Cubic (FCC)', right: '0.74' }
    ],
    hint: 'Close-packed FCC reaches the highest density (0.74), while Simple Cubic has the largest open void space.',
    explanation: 'Theoretical hard-sphere APF values are SC = π/6 ≈ 0.52, BCC = √3·π/8 ≈ 0.68, and FCC = √2·π/6 ≈ 0.74.'
  },
  {
    id: 'q7',
    moduleId: 'math',
    moduleLabel: 'Engineering Mathematics',
    topicLabel: 'First-Order Differential Equations',
    genre: 'math',
    mode: 'single',
    lead: 'An engineering thermal model satisfies the linear ODE below with y(0) = 3.',
    prompt: 'Find the integrating factor μ(t) that makes the left-hand side an exact derivative.',
    mathLatex: '\\frac{dy}{dt} + 4y = 8e^{-2t}',
    options: [
      { id: 'a', text: '', latex: '\\mu(t) = e^{4t}' },
      { id: 'b', text: '', latex: '\\mu(t) = e^{-4t}' },
      { id: 'c', text: '', latex: '\\mu(t) = 4e^{t}' },
      { id: 'd', text: '', latex: '\\mu(t) = e^{2t}' }
    ],
    correctIds: ['a'],
    hint: 'For dy/dt + P(t)y = Q(t), compute μ(t) = exp(∫P(t) dt).',
    explanation: 'Here P(t) = 4, so μ(t) = exp(∫4 dt) = e^{4t}. Multiplying yields d/dt(e^{4t} y) = 8e^{2t}.',
    explanationLatex: '\\mu(t) = e^{\\int 4\\,dt} = e^{4t}'
  },
  {
    id: 'q8',
    moduleId: 'materials',
    moduleLabel: 'Material Science',
    topicLabel: 'Stress-Strain & Mechanical Testing',
    genre: 'diagram',
    mode: 'single',
    lead: 'Refer to the engineering stress–strain curve for a ductile low-carbon steel specimen.',
    prompt: 'Which labelled region represents uniform plastic deformation where strain hardening occurs before necking?',
    diagram: 'stress-strain',
    diagramCaption: 'Engineering stress σ vs. strain ε with points O, A (yield), B (UTS), C (fracture)',
    options: [
      { id: 'a', text: 'Region O → A (linear elastic slope)' },
      { id: 'b', text: 'Region A → B (yield to ultimate tensile strength)' },
      { id: 'c', text: 'Region B → C (post-UTS necking)' },
      { id: 'd', text: 'Point C only (fracture strain)' }
    ],
    correctIds: ['b'],
    hint: 'Necking starts at the peak of the engineering curve (UTS, point B).',
    explanation: 'From yield (A) up to ultimate tensile strength (B), dislocation multiplication hardens the steel uniformly across the gauge length.'
  },
  {
    id: 'q9',
    moduleId: 'electrical',
    moduleLabel: 'Electrical Fundamentals',
    topicLabel: 'RC / RL Transient Response',
    genre: 'numeric',
    mode: 'numeric',
    lead: 'A series RC circuit has R = 4.7 kΩ and C = 100 μF connected to a 10 V DC step.',
    prompt: 'What is the circuit time constant τ in milliseconds (ms)?',
    mathLatex: '\\tau = R \\cdot C',
    numericAnswer: { value: 470, tolerance: 1, unit: 'ms', placeholder: 'e.g. 470' },
    hint: 'Convert kΩ × μF directly to milliseconds: 10³ × 10⁻⁶ = 10⁻³ s = 1 ms.',
    explanation: 'τ = (4.7 × 10³ Ω)(100 × 10⁻⁶ F) = 0.47 s = 470 ms.'
  },
  {
    id: 'q10',
    moduleId: 'mechanics',
    moduleLabel: 'Engineering Mechanics',
    topicLabel: 'Static Equilibrium & Trusses',
    genre: 'multi',
    mode: 'multiple',
    lead: 'Select ALL statements that are ALWAYS true for an ideal pin-jointed 2D truss loaded only at its joints.',
    prompt: 'Choose every valid statement (multiple answers apply).',
    options: [
      { id: 'a', text: 'Every truss bar is a two-force member carrying purely axial tension or compression.' },
      { id: 'b', text: 'Internal bending moments along straight pin-jointed bars are zero.' },
      { id: 'c', text: 'Every zero-force member can safely be removed without considering buckling stability.' },
      { id: 'd', text: 'Static equilibrium at each pin gives two independent scalar equations (ΣFx = 0, ΣFy = 0).' }
    ],
    correctIds: ['a', 'b', 'd'],
    hint: 'Check whether zero-force members still serve geometric stability or alternate load cases.',
    explanation: 'Statements A, B, and D hold by definition of an ideal pin-jointed truss. Statement C is false because zero-force members often brace compression members against buckling or support alternate loads.'
  },
  {
    id: 'q11',
    moduleId: 'computing',
    moduleLabel: 'Programming Fundamentals',
    topicLabel: 'Recursion & Complexity',
    genre: 'code',
    mode: 'single',
    lead: 'Inspect this Python snippet using a list comprehension and slicing.',
    prompt: 'What value is assigned to result?',
    code: {
      language: 'Python',
      source: `nums = [2, 3, 5, 8, 11]\nresult = sum(x * 2 for x in nums[1:4] if x % 2 == 1)`
    },
    options: [
      { id: 'a', text: '16' },
      { id: 'b', text: '32' },
      { id: 'c', text: '38' },
      { id: 'd', text: '10' }
    ],
    correctIds: ['a'],
    hint: 'Slice nums[1:4] takes indices 1, 2, 3 → [3, 5, 8]. Filter for odd numbers only.',
    explanation: 'nums[1:4] is [3, 5, 8]. The odd entries are 3 and 5. Doubling and summing gives 6 + 10 = 16.'
  },
  {
    id: 'q12',
    moduleId: 'math',
    moduleLabel: 'Engineering Mathematics',
    topicLabel: 'Complex Numbers & Argand Plane',
    genre: 'math',
    mode: 'single',
    lead: 'Express the complex number below in polar form r·e^{iθ} with principal argument θ ∈ (−π, π].',
    prompt: 'What are the modulus r and principal argument θ of z?',
    mathLatex: 'z = -\\sqrt{3} + i',
    options: [
      { id: 'a', text: '', latex: 'r = 2,\\; \\theta = \\frac{5\\pi}{6}' },
      { id: 'b', text: '', latex: 'r = 2,\\; \\theta = -\\frac{\\pi}{6}' },
      { id: 'c', text: '', latex: 'r = 4,\\; \\theta = \\frac{2\\pi}{3}' },
      { id: 'd', text: '', latex: 'r = 2,\\; \\theta = \\frac{\\pi}{6}' }
    ],
    correctIds: ['a'],
    hint: 'z lies in Quadrant II (negative real part, positive imaginary part).',
    explanation: 'r = √(3 + 1) = 2. Reference angle is π/6, and Quadrant II places θ at π − π/6 = 5π/6.',
    explanationLatex: '|z| = \\sqrt{(-\\sqrt{3})^2 + 1^2} = 2,\\quad \\arg(z) = \\pi - \\frac{\\pi}{6} = \\frac{5\\pi}{6}'
  },
  {
    id: 'q13',
    moduleId: 'computing',
    moduleLabel: 'Programming Fundamentals',
    topicLabel: 'Recursion & Complexity',
    genre: 'matching',
    mode: 'matching',
    lead: 'Match each classic algorithm with its worst-case asymptotic time complexity.',
    prompt: 'Connect every algorithm to its tight worst-case bound.',
    matchingPairs: [
      { left: 'Binary Search (sorted array)', right: 'O(log n)' },
      { left: 'Merge Sort', right: 'O(n log n)' },
      { left: 'Insertion Sort (reverse input)', right: 'O(n²)' }
    ],
    hint: 'Binary search halves the range each step; Merge Sort splits log n levels doing O(n) work per level.',
    explanation: 'Binary Search runs in O(log n), Merge Sort guarantees O(n log n) even in the worst case, and Insertion Sort degrades to O(n²) on reverse-sorted input.'
  },
  {
    id: 'q14',
    moduleId: 'math',
    moduleLabel: 'Engineering Mathematics',
    topicLabel: 'Laplace Transforms & Systems',
    genre: 'math',
    mode: 'single',
    lead: 'Apply the standard unilateral Laplace transform for s > 3.',
    prompt: 'Which expression equals the Laplace transform below?',
    mathLatex: '\\mathcal{L}\\{t\\,e^{3t}\\}',
    options: [
      { id: 'a', text: '', latex: '\\frac{1}{(s - 3)^2}' },
      { id: 'b', text: '', latex: '\\frac{1}{s^2 - 3}' },
      { id: 'c', text: '', latex: '\\frac{3}{(s - 3)^2}' },
      { id: 'd', text: '', latex: '\\frac{1}{s - 3}' }
    ],
    correctIds: ['a'],
    hint: 'Use the first shifting theorem: multiplying by e^{at} replaces s with (s − a) in L{t} = 1/s².',
    explanation: 'Since L{t} = 1/s², shifting s → s − 3 gives L{t·e^{3t}} = 1/(s − 3)².'
  },
  {
    id: 'q15',
    moduleId: 'electrical',
    moduleLabel: 'Electrical Fundamentals',
    topicLabel: 'AC Phasors & Impedance',
    genre: 'multi',
    mode: 'multiple',
    lead: 'A series RLC circuit is driven exactly at its resonant angular frequency ω₀ = 1/√(LC).',
    prompt: 'Select ALL properties that hold at series resonance.',
    options: [
      { id: 'a', text: 'Inductive reactance equals capacitive reactance (X_L = X_C).' },
      { id: 'b', text: 'Total impedance reaches its minimum value Z = R.' },
      { id: 'c', text: 'Supply voltage and circuit current are strictly in phase (power factor = 1).' },
      { id: 'd', text: 'Current amplitude drops to zero.' }
    ],
    correctIds: ['a', 'b', 'c'],
    hint: 'In a series RLC branch, reactive voltages cancel, leaving only resistance R.',
    explanation: 'At ω₀, jωL + 1/(jωC) = 0, so Z = R is minimal, current is maximal, and phase angle is 0°.'
  },
  {
    id: 'q16',
    moduleId: 'computing',
    moduleLabel: 'Programming Fundamentals',
    topicLabel: 'Bitwise Operations & Data Structures',
    genre: 'code',
    mode: 'single',
    lead: 'Evaluate the unsigned 8-bit bitwise operation below.',
    prompt: 'What decimal value does mask hold?',
    code: {
      language: 'C',
      source: `uint8_t a = 0b00101100; // 44\nuint8_t mask = (a >> 2) & 0x0F;`
    },
    options: [
      { id: 'a', text: '11' },
      { id: 'b', text: '22' },
      { id: 'c', text: '12' },
      { id: 'd', text: '7' }
    ],
    correctIds: ['a'],
    hint: 'Right-shifting 44 by 2 divides by 4 (integer division), giving binary 00001011.',
    explanation: '0b00101100 >> 2 = 0b00001011 = 11. Masking with 0x0F preserves the lower 4 bits, still 11.'
  },
  {
    id: 'q17',
    moduleId: 'mechanics',
    moduleLabel: 'Engineering Mechanics',
    topicLabel: 'Friction & Virtual Work',
    genre: 'numeric',
    mode: 'numeric',
    lead: 'A 10 kg block rests on a rough horizontal surface with static friction coefficient μ_s = 0.35 (use g = 9.8 m/s²).',
    prompt: 'What minimum horizontal pull force F (in N) is needed to initiate sliding?',
    numericAnswer: { value: 34.3, tolerance: 0.2, unit: 'N', placeholder: 'e.g. 34.3' },
    hint: 'Compute normal force N = m·g first, then F_max = μ_s · N.',
    explanation: 'N = 10 × 9.8 = 98 N, so F_max = 0.35 × 98 = 34.3 N.'
  },
  {
    id: 'q18',
    moduleId: 'materials',
    moduleLabel: 'Material Science',
    topicLabel: 'Binary Phase Diagrams',
    genre: 'multi',
    mode: 'multiple',
    lead: 'Consider a binary eutectic phase diagram cooled slowly under equilibrium conditions.',
    prompt: 'Select ALL accurate statements about the eutectic invariant point.',
    options: [
      { id: 'a', text: 'Liquid transforms isothermally into two distinct solid phases (L → α + β).' },
      { id: 'b', text: 'The eutectic temperature is lower than the melting points of both pure components.' },
      { id: 'c', text: 'Gibbs phase rule at constant pressure leaves zero degrees of freedom (F = 0) during transformation.' },
      { id: 'd', text: 'Only one solid phase exists below the eutectic temperature.' }
    ],
    correctIds: ['a', 'b', 'c'],
    hint: 'Count phases at the eutectic horizontal: L, α, and β coexist (P = 3, C = 2).',
    explanation: 'At the invariant eutectic reaction L → α + β, P = 3 so F = C − P + 1 = 0 (isothermal) and the result is a two-phase solid microstructure.'
  },
  {
    id: 'q19',
    moduleId: 'math',
    moduleLabel: 'Engineering Mathematics',
    topicLabel: 'Vectors & Matrices',
    genre: 'math',
    mode: 'single',
    lead: 'Given two 3D vectors u = (2, −1, 3) and v = (1, 4, k).',
    prompt: 'For which value of k are vectors u and v orthogonal?',
    mathLatex: '\\mathbf{u} \\cdot \\mathbf{v} = 0',
    options: [
      { id: 'a', text: '', latex: 'k = \\frac{2}{3}' },
      { id: 'b', text: '', latex: 'k = -\\frac{2}{3}' },
      { id: 'c', text: '', latex: 'k = 2' },
      { id: 'd', text: '', latex: 'k = -2' }
    ],
    correctIds: ['a'],
    hint: 'Expand u · v = (2)(1) + (−1)(4) + (3)(k) = 0.',
    explanation: '2 − 4 + 3k = 0 ⇒ 3k = 2 ⇒ k = 2/3.'
  },
  {
    id: 'q20',
    moduleId: 'electrical',
    moduleLabel: 'Electrical Fundamentals',
    topicLabel: 'DC Networks & Bridge Circuits',
    genre: 'mcq',
    mode: 'single',
    lead: 'A linear two-terminal DC network has an open-circuit voltage of 12 V and a short-circuit current of 3 A.',
    prompt: 'What maximum average power can this network deliver to a matched resistive load R_L?',
    options: [
      { id: 'a', text: '9 W' },
      { id: 'b', text: '18 W' },
      { id: 'c', text: '36 W' },
      { id: 'd', text: '4 W' }
    ],
    correctIds: ['a'],
    hint: 'Find R_th = V_oc / I_sc = 4 Ω, then use P_max = V_th² / (4 R_th).',
    explanation: 'R_th = 12 / 3 = 4 Ω. Maximum power transfers when R_L = R_th = 4 Ω, yielding P_max = 12² / (4 × 4) = 9 W.',
    explanationLatex: 'P_{\\max} = \\frac{V_{\\text{th}}^2}{4R_{\\text{th}}} = \\frac{144}{16} = 9\\text{ W}'
  }
];
