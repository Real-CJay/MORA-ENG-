import type { DataTableSpec, PlaygroundQuestion } from '../types';

const TABLE_Q2_QUANTUM: DataTableSpec = {
  caption: 'Table · Quantum Number Combinations for Question 2',
  headers: [
    '#',
    'Principal quantum number',
    'Secondary quantum number',
    'Magnetic quantum number',
    'Spin quantum number'
  ],
  rows: [
    ['i', '4', '3', '0', '-½'],
    ['ii', '5', '4', '0', '-½'],
    ['iii', '6', '5', '0', '+½'],
    ['iv', '7', '6', '0', '+½'],
    ['v', '8', '7', '0', '+½']
  ]
};

const SHARED_FIG1_CONTEXT =
  'Figure 1 shows stress (σ) versus strain (ε) curves for four polymer classes: fibre, Rigid Plastic, flexible plastic, and elastomer. Use Figure 1 to answer questions 16 to 20.';

const SHARED_FIG2_CONTEXT =
  'Use Figure 2 to answer questions 37–39.';

const SHARED_FIG3_CONTEXT =
  'Figure 3 schematically illustrates a localized corrosion cell in salt water electrolyte. Use Figure 3 to answer questions 40 and 41.';

const SHARED_FIG4_CONTEXT =
  'Figure 4 shows a body-centered cubic (BCC) unit cell with eight corner atoms and a body-center atom A. Use Figure 4 to answer questions 43 to 47.';

const SHARED_FIG5_CONTEXT =
  'Figure 5 shows a cubic unit cell. Use Figure 5 to answer questions 48 to 52.';

export const MT1023_2019_QUESTIONS: PlaygroundQuestion[] = [
  // ============================================================================
  // Q1–Q6 · ATOMIC STRUCTURE & BONDING
  // ============================================================================
  {
    id: 'MT18-Q1',
    numberLabel: 'Q1',
    year: '18 Batch · June 2019',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q13 (Atomic, Band & Functional)',
    layoutTag: 'Periodic Table · Metalloids',
    text: 'Which of the following elements is a metalloid?',
    opts: ['Li', 'Be', 'Ge', 'N', 'Fe'],
    ans: 2,
    hints: [
      'Metalloids lie along the staircase separating metals and nonmetals in the p-block of the periodic table.',
      'Li, Be, and Fe are metals; N is a nonmetal.',
      'Germanium (Ge, Group 14) is a classic semiconductor metalloid.'
    ],
    exp: '<strong>Ge (Germanium)</strong> lies on the metal–nonmetal boundary in Group 14 and exhibits intermediate (semiconducting) properties, making it a metalloid. Li, Be, and Fe are metals, while N is a nonmetal.'
  },
  {
    id: 'MT18-Q2',
    numberLabel: 'Q2',
    year: '18 Batch · June 2019',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q13 (Atomic, Band & Functional)',
    layoutTag: 'Quantum Numbers · Table',
    dataTable: TABLE_Q2_QUANTUM,
    text: 'Which of the following combinations of quantum numbers is not available for an electron?',
    opts: ['i', 'ii', 'iii', 'iv', 'v'],
    ans: 4,
    hints: [
      'Check both the standard selection rules (l = 0 to n−1, m_l = −l to +l, m_s = ±½) and the known ground-state electron shells of elements in the periodic table.',
      'All five rows satisfy l = n − 1, m_l = 0, and m_s = ±½ mathematically, so look at the principal quantum number n.',
      'The periodic table has only 7 periods (principal shells n = 1 to 7); shell n = 8 is not available in ground-state atoms.'
    ],
    exp: 'All five combinations satisfy the formal rules $0 \\le l \\le n-1$, $-l \\le m_l \\le +l$, and $m_s = \\pm\\tfrac{1}{2}$, but the periodic table contains only 7 principal shells ($n = 1$ to $7$). Therefore, combination <strong>v</strong> ($n = 8, l = 7$) is not available for an electron in known ground-state atoms.'
  },
  {
    id: 'MT18-Q3',
    numberLabel: 'Q3',
    year: '18 Batch · June 2019',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q13 (Atomic, Band & Functional)',
    layoutTag: 'Periodic Table · s-Block Metals',
    text: 'Which of the following is/are false about the light metals (s block elements)?',
    opts: [
      'Their ionization energy is very high',
      'They are soft',
      'They are chemically reactive',
      'They have only 1 or 2 electrons in the outer shell',
      'They form cations very easily'
    ],
    ans: 0,
    hints: [
      's-block metals (Groups 1 and 2, such as Li, Na, K, Mg, Ca) have 1 or 2 loosely held valence electrons.',
      'Because they lose their outer s-electrons easily to form cations, they are chemically reactive and soft.',
      'Losing electrons easily means their ionization energy is very LOW, not very high.'
    ],
    exp: 'Light s-block metals (Groups 1 and 2) have 1 or 2 valence electrons that are easily removed to form cations, so they are soft and chemically reactive. Consequently, they have <strong>very low</strong> ionization energies, making statement <strong>i (Their ionization energy is very high)</strong> false.'
  },
  {
    id: 'MT18-Q4',
    numberLabel: 'Q4',
    year: '18 Batch · June 2019',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q13 (Atomic, Band & Functional)',
    layoutTag: 'Atomic Structure · Isotopes',
    text: 'Which of the following is/are correct about the nuclei of the atoms?',
    opts: [
      'Every nucleus of an element contains equal number of neutrons and protons',
      'Every nucleus of an element contains the same number of neutrons as all others of that element, but the number of protons may differ',
      'Every nucleus of an element contains the same number of protons as all others of that element, but the number of neutrons may differ',
      'The number of neutrons in a nucleus differs from isotope to isotope of an element, as do the number of protons',
      'All, except (iii), are correct'
    ],
    ans: 2,
    hints: [
      'An element is uniquely defined by its atomic number Z (number of protons).',
      'Isotopes of the same element have the same Z but different mass numbers A.',
      'Therefore, all nuclei of an element have the same number of protons, while the number of neutrons may differ.'
    ],
    exp: 'An element is defined by its atomic number $Z$ (the number of protons). Isotopes of the same element share the same number of protons but have different numbers of neutrons. Thus statement <strong>iii</strong> is correct.'
  },
  {
    id: 'MT18-Q5',
    numberLabel: 'Q5',
    year: '18 Batch · June 2019',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q13 (Atomic, Band & Functional)',
    layoutTag: 'Periodic Table · Periods',
    text: 'The elements in a row of the periodic table have the same',
    opts: [
      'Average quantum number',
      'Subsidiary quantum number',
      'Magnetic quantum number',
      'Principal quantum number',
      'Spin quantum number'
    ],
    ans: 3,
    hints: [
      'A horizontal row in the periodic table is called a period.',
      'Moving across a period fills orbitals belonging to the same outermost electron shell.',
      'The outermost shell is specified by the principal quantum number n.'
    ],
    exp: 'Elements in the same horizontal row (period) of the periodic table have valence electrons in the same outermost shell, meaning they share the same <strong>Principal quantum number</strong> ($n$).'
  },
  {
    id: 'MT18-Q6',
    numberLabel: 'Q6',
    year: '18 Batch · June 2019',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q13 (Atomic, Band & Functional)',
    layoutTag: 'Primary Bonding · Ionic',
    text: 'The electron configuration of an element X is $1s^2\\,2s^2\\,2p^5$ and that of element Y is $1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^6\\,4s^2$. What is the type of possible bond between elements X and Y?',
    opts: [
      "Van der Waal's bond",
      'Hydrogen bond',
      'Ionic bond',
      'Metallic bond',
      'Covalent bond'
    ],
    ans: 2,
    hints: [
      'Identify the two elements from their electron configurations: X has 9 electrons (F) and Y has 20 electrons (Ca).',
      'Y is an electropositive alkaline-earth metal (loses 2 electrons to form Y²⁺), while X is a highly electronegative halogen (gains 1 electron to form X⁻).',
      'Electron transfer between a metal and a nonmetal forms an ionic bond (YX₂, i.e., CaF₂).'
    ],
    exp: 'Element X ($1s^2 2s^2 2p^5$, fluorine) readily gains 1 electron to complete its octet, while element Y ($[\\text{Ar}]\\,4s^2$, calcium) readily donates 2 electrons. Complete electron transfer between a metal and a halogen produces an <strong>Ionic bond</strong> ($\\text{CaF}_2$).'
  },

  // ============================================================================
  // Q7–Q12 · ELECTRICAL PROPERTIES & BAND THEORY
  // ============================================================================
  {
    id: 'MT18-Q7',
    numberLabel: 'Q7',
    year: '18 Batch · June 2019',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q13 (Atomic, Band & Functional)',
    layoutTag: 'Band Theory · Conduction Band',
    text: 'The conduction band of element X in Question 6 above is',
    opts: ['1s', '2s', '2p', '3s', '3p'],
    ans: 3,
    hints: [
      'Element X has electron configuration 1s² 2s² 2p⁵.',
      'The 2p band is the highest occupied (valence) band.',
      'The conduction band is the lowest empty energy band immediately above the valence band: 3s.'
    ],
    exp: 'For element X ($1s^2 2s^2 2p^5$), the highest occupied (valence) band is $2p$. The lowest unoccupied energy band immediately above it is the <strong>3s</strong> band, which serves as the conduction band.'
  },
  {
    id: 'MT18-Q8',
    numberLabel: 'Q8',
    year: '18 Batch · June 2019',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q13 (Atomic, Band & Functional)',
    layoutTag: 'Band Theory · Energy States',
    text: 'Give the number of energy states within the $3p$ band of element Y in Question 6, if the number of atoms present is $N$',
    opts: ['$N$', '$2N$', '$3N$', '$9N$', '$10N$'],
    ans: 2,
    hints: [
      'A p subshell has three degenerate orbitals (p_x, p_y, p_z), corresponding to m_l = −1, 0, +1.',
      'When N atoms condense into a solid, each atomic orbital splits into N closely spaced energy levels in the band.',
      'Thus the 3p subshell yields 3 × N = 3N orbital energy states.'
    ],
    exp: 'Each atom contributes 3 distinct $3p$ orbitals ($m_l = -1, 0, +1$). When $N$ atoms form a solid, these split into <strong>$3N$</strong> distinct orbital energy levels within the $3p$ band (accommodating up to $6N$ electrons when spin degeneracy is included).'
  },
  {
    id: 'MT18-Q9',
    numberLabel: 'Q9',
    year: '18 Batch · June 2019',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q13 (Atomic, Band & Functional)',
    layoutTag: 'Fermi–Dirac · 0 K',
    text: 'The probability that an electron occupies the fermi level at $0\\text{ K}$ is\n\nFermi function $\\rightarrow \\{\\exp[(E - E_f)/kT] + 1\\}^{-1}$; $k = 8.314\\text{ J/mol/K}$',
    opts: ['0', '0.25', '0.5', '0.75', '1'],
    ans: 4,
    hints: [
      'Recall the physical definition of the Fermi energy E_f at absolute zero (0 K).',
      'At 0 K, electrons fill all available energy states from the bottom up to E_f, and all states above E_f are completely empty.',
      'Under this standard definition, the occupancy probability at the Fermi level at 0 K is 1.'
    ],
    exp: 'At $T = 0\\text{ K}$, electrons occupy all energy states up to and including the Fermi energy $E_f$ (the highest filled state at absolute zero), while all states with $E > E_f$ are empty. Hence the occupation probability at $E_f$ at $0\\text{ K}$ is <strong>1</strong>.'
  },
  {
    id: 'MT18-Q10',
    numberLabel: 'Q10',
    year: '18 Batch · June 2019',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q13 (Atomic, Band & Functional)',
    layoutTag: 'Fermi–Dirac · Room Temp',
    text: 'The probability that an electron occupies the fermi level at $25^\\circ\\text{C}$ is',
    opts: ['0', '0.25', '0.5', '0.75', '1'],
    ans: 2,
    hints: [
      'Substitute E = E_f into the Fermi–Dirac distribution function for any finite temperature T > 0 K.',
      'Since E − E_f = 0 and kT > 0, the exponent (E − E_f)/(kT) equals 0.',
      'Therefore f(E_f) = 1 / (e^0 + 1) = 1 / 2 = 0.5.'
    ],
    exp: 'For any temperature $T > 0\\text{ K}$ (including $25^\\circ\\text{C} = 298.15\\text{ K}$), setting $E = E_f$ in the Fermi–Dirac function gives:$$f(E_f) = \\frac{1}{\\exp(0) + 1} = \\frac{1}{1 + 1} = 0.5$$Hence the probability is <strong>0.5</strong>.'
  },
  {
    id: 'MT18-Q11',
    numberLabel: 'Q11',
    year: '18 Batch · June 2019',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q13 (Atomic, Band & Functional)',
    layoutTag: 'Band Theory · Valence Band',
    text: 'The highest energy band that is occupied by electrons is called the',
    opts: [
      'Conduction band',
      'Forbidden band',
      'Fermi band',
      'Valance band',
      'Both (iii) and (iv) are correct'
    ],
    ans: 3,
    hints: [
      'Consider the standard band diagram of a solid at ground state (0 K).',
      'The empty band above the band gap is the conduction band, and the gap itself is the forbidden band.',
      'The highest energy band occupied by valence electrons is the valence band (printed as "Valance band").'
    ],
    exp: 'The highest energy band occupied by electrons in a solid is the <strong>Valence band</strong> (printed as <strong>Valance band</strong>, option iv). There is no standard "Fermi band" (Fermi energy is a level, not a band).'
  },
  {
    id: 'MT18-Q12',
    numberLabel: 'Q12',
    year: '18 Batch · June 2019',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q13 (Atomic, Band & Functional)',
    layoutTag: 'Semiconductors · p-Type Doping',
    text: 'An extrinsic semiconductor is made by doping Si with Al. Fermi level of this extrinsic semi-conductor will be',
    opts: [
      'at the middle of the energy gap between valence band and conduction band',
      'within the energy gap between valence band and conduction band and closer to the valence band',
      'within the energy gap between valence band and conduction band and closer to the conduction band',
      'at the top of the valence band',
      'at the middle of the conduction band'
    ],
    ans: 1,
    hints: [
      'Silicon (Si) is Group 14 (4 valence electrons), whereas Aluminium (Al) is Group 13 (3 valence electrons).',
      'Doping Si with a Group 13 acceptor impurity creates a p-type semiconductor with excess holes.',
      'In a p-type semiconductor, the Fermi level shifts downward from mid-gap toward the valence band.'
    ],
    exp: 'Doping Si (Group 14) with Al (Group 13, an acceptor) produces a <strong>p-type</strong> extrinsic semiconductor. Acceptor states lie just above the valence band, shifting the Fermi level <strong>within the energy gap between valence band and conduction band and closer to the valence band</strong>.'
  },

  // ============================================================================
  // Q13 · FUNCTIONAL PROPERTIES (PIEZOELECTRICS)
  // ============================================================================
  {
    id: 'MT18-Q13',
    numberLabel: 'Q13',
    year: '18 Batch · June 2019',
    unit: 'Functional Properties',
    section: 'Multiple Choice · Q1–Q13 (Atomic, Band & Functional)',
    layoutTag: 'Smart Materials · Piezoelectrics',
    text: 'Which of the following statements is/are true about piezoelectric materials?',
    opts: [
      'They convert mechanical stresses to electrical signals',
      'They convert electrical signals to mechanical stresses',
      'They are used as ultrasonic transducers',
      'All the above are correct',
      'Only (i) and (iii) correct'
    ],
    ans: 3,
    hints: [
      'Recall both the direct piezoelectric effect (stress → voltage) and the converse piezoelectric effect (voltage → strain/stress).',
      'Because piezoelectricity is reversible, piezoelectric crystals can both transmit and receive mechanical vibrations.',
      'This makes them ideal for ultrasonic transducers, sonar, and sensors.'
    ],
    exp: 'Piezoelectric materials exhibit both the direct effect (mechanical stress $\\to$ electrical signal) and the converse effect (electrical signal $\\to$ mechanical strain/stress), and are widely used as ultrasonic transducers. Therefore, <strong>All the above are correct</strong>.'
  },

  // ============================================================================
  // Q14–Q27 · MECHANICAL PROPERTIES
  // ============================================================================
  {
    id: 'MT18-Q14',
    numberLabel: 'Q14',
    year: '18 Batch · June 2019',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q14–Q27 (Mechanical Properties)',
    layoutTag: 'Hardness · Vickers Scaling',
    text: 'Two metals A and B were tested for Vickers hardness under similar conditions. The depth of indentation in B was found to be 50% of that in A. What can be deduced about the Vickers hardness values of these two metals?',
    opts: [
      'Vickers hardness value of A is double that of B',
      'Vickers hardness value of B is double that of A',
      'Vickers hardness value of A is four-times that of B',
      'Vickers hardness value of B is four-times that of A',
      'Both metals have equal hardness values'
    ],
    ans: 3,
    hints: [
      'Vickers hardness HV = 1.854 P / d², where P is the applied load and d is the diagonal of the pyramidal indentation.',
      'Because the diamond indenter is a square pyramid with fixed geometry, the diagonal d is directly proportional to the indentation depth h.',
      'If h_B = 0.5 h_A, then d_B = 0.5 d_A, so HV_B / HV_A = (d_A / d_B)² = 2² = 4.'
    ],
    exp: 'For a geometrically similar pyramidal Vickers indenter under the same load $P$, the indentation diagonal $d \\propto h$ (depth), and hardness scales inversely with indentation area:$$\\text{HV} \\propto \\frac{P}{d^2} \\propto \\frac{1}{h^2}$$Since $h_B = 0.5\\,h_A$, we get $\\text{HV}_B / \\text{HV}_A = (1/0.5)^2 = 4$. Thus, <strong>Vickers hardness value of B is four-times that of A</strong>.'
  },
  {
    id: 'MT18-Q15',
    numberLabel: 'Q15',
    year: '18 Batch · June 2019',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q14–Q27 (Mechanical Properties)',
    layoutTag: 'Elasticity · Poisson Ratio',
    text: "Poisson's ratio is",
    opts: [
      'lateral strain / longitudinal strain',
      'longitudinal strain / lateral strain',
      '– (lateral strain / longitudinal stress)',
      '– (longitudinal strain / lateral strain)',
      '– (lateral strain / longitudinal strain)'
    ],
    ans: 4,
    hints: [
      'When a rod is stretched in tension (positive longitudinal strain), its cross-section contracts (negative lateral strain).',
      'Poisson’s ratio ν is defined as a positive material constant for ordinary isotropic solids.',
      'Therefore ν = −(lateral strain / longitudinal strain).'
    ],
    exp: 'Poisson’s ratio $\\nu$ is defined as the negative ratio of lateral (transverse) strain to longitudinal (axial) strain:$$\\nu = -\\frac{\\varepsilon_{\\text{lateral}}}{\\varepsilon_{\\text{longitudinal}}}$$Hence option <strong>v: – (lateral strain / longitudinal strain)</strong> is correct.'
  },
  {
    id: 'MT18-Q16',
    numberLabel: 'Q16',
    year: '18 Batch · June 2019',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q14–Q27 (Mechanical Properties)',
    layoutTag: 'Figure 1 (1/5) · Brittleness',
    sharedGroupId: 'mt18_fig1',
    sharedTitle: 'Questions 16–20 · Figure 1 Polymer Stress–Strain Curves',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt18-fig1',
    diagramLabel: 'Figure 1 · Stress (σ) vs. Strain (ε) Curves',
    diagramAlt: 'Stress versus strain curves for fibre, Rigid Plastic, flexible plastic, and elastomer.',
    text: 'In Figure 1, which material/s is/are brittle?',
    opts: [
      'Rigid plastic',
      'Fiber',
      'Flexible plastic',
      'Elastomer',
      'Both (i) and (ii)'
    ],
    ans: 4,
    hints: [
      'Brittle materials fracture at very small strains with little or no plastic deformation.',
      'Look at the steep curves on the left of Figure 1 that terminate abruptly at ×.',
      'Both Rigid plastic and Fiber fracture at very low strain without yielding.'
    ],
    exp: 'Brittle materials fracture at very low strain with negligible plastic deformation. In Figure 1, both <strong>Rigid plastic</strong> and <strong>Fiber</strong> rise steeply and fracture abruptly at small strains, so <strong>Both (i) and (ii)</strong> are brittle.'
  },
  {
    id: 'MT18-Q17',
    numberLabel: 'Q17',
    year: '18 Batch · June 2019',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q14–Q27 (Mechanical Properties)',
    layoutTag: 'Figure 1 (2/5) · Elastic Deformation',
    sharedGroupId: 'mt18_fig1',
    sharedTitle: 'Questions 16–20 · Figure 1 Polymer Stress–Strain Curves',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt18-fig1',
    diagramLabel: 'Figure 1 · Stress (σ) vs. Strain (ε) Curves',
    diagramAlt: 'Stress versus strain curves for fibre, Rigid Plastic, flexible plastic, and elastomer.',
    text: 'In Figure 1, which material/s has/have elastic deformation only?',
    opts: [
      'Rigid plastic',
      'Fiber',
      'Elastomer',
      'All the above',
      'Only (i) and (ii)'
    ],
    ans: 3,
    hints: [
      'Compare the four curves in Figure 1: only flexible plastic exhibits yielding and permanent plastic drawing.',
      'Rigid plastic and fiber undergo linear-elastic deformation up to brittle fracture.',
      'Elastomers undergo large, completely recoverable (nonlinear) elastic deformation without plastic yielding.'
    ],
    exp: 'In Figure 1, Rigid plastic and Fiber deform linearly elastically until brittle fracture, while an <strong>Elastomer</strong> undergoes large, recoverable <em>nonlinear elastic</em> deformation (no plastic yielding; only flexible plastic yields plastically). Therefore, scientifically <strong>All the above</strong> (Rigid plastic, Fiber, and Elastomer) undergo elastic deformation only.<br><br><em>Note: The unofficial Answers.pdf tentatively lists option v (Only (i) and (ii)) marked as doubtful (<code>5*</code>), which only counts linear-elastic curves.</em>'
  },
  {
    id: 'MT18-Q18',
    numberLabel: 'Q18',
    year: '18 Batch · June 2019',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q14–Q27 (Mechanical Properties)',
    layoutTag: 'Figure 1 (3/5) · Necking',
    sharedGroupId: 'mt18_fig1',
    sharedTitle: 'Questions 16–20 · Figure 1 Polymer Stress–Strain Curves',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt18-fig1',
    diagramLabel: 'Figure 1 · Stress (σ) vs. Strain (ε) Curves',
    diagramAlt: 'Stress versus strain curves for fibre, Rigid Plastic, flexible plastic, and elastomer.',
    text: 'In Figure 1, which material shows necking behavior?',
    opts: [
      'Rigid plastic',
      'Fiber',
      'Flexible plastic',
      'Elastomer',
      'None of the above'
    ],
    ans: 2,
    hints: [
      'Necking in a tensile test appears as a local maximum (yield peak) followed by a drop in engineering stress.',
      'Inspect the four curves in Figure 1 for a yield peak and subsequent stress drop.',
      'Only the flexible plastic curve rises to a yield peak, drops during neck initiation, and then draws out.'
    ],
    exp: 'Necking is indicated by a yield peak followed by a drop in engineering stress before cold-drawing. In Figure 1, only <strong>Flexible plastic</strong> displays this yield-and-necking profile.'
  },
  {
    id: 'MT18-Q19',
    numberLabel: 'Q19',
    year: '18 Batch · June 2019',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q14–Q27 (Mechanical Properties)',
    layoutTag: 'Figure 1 (4/5) · Strength',
    sharedGroupId: 'mt18_fig1',
    sharedTitle: 'Questions 16–20 · Figure 1 Polymer Stress–Strain Curves',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt18-fig1',
    diagramLabel: 'Figure 1 · Stress (σ) vs. Strain (ε) Curves',
    diagramAlt: 'Stress versus strain curves for fibre, Rigid Plastic, flexible plastic, and elastomer.',
    text: 'In Figure 1, which material is the strongest?',
    opts: [
      'Rigid plastic',
      'Fiber',
      'Flexible plastic',
      'Elastomer',
      'Cannot be decided from this figure'
    ],
    ans: 1,
    hints: [
      'Tensile strength is the maximum stress (highest vertical coordinate σ) a material can sustain before fracture.',
      'Compare the peak heights of all four curves along the vertical Stress (σ) axis.',
      'The fibre curve reaches the highest stress value on the graph.'
    ],
    exp: 'Strength is measured by the maximum stress ($\\sigma$) sustained on the vertical axis. In Figure 1, <strong>Fiber</strong> reaches the highest stress before fracture, making it the strongest.'
  },
  {
    id: 'MT18-Q20',
    numberLabel: 'Q20',
    year: '18 Batch · June 2019',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q14–Q27 (Mechanical Properties)',
    layoutTag: 'Figure 1 (5/5) · Toughness',
    sharedGroupId: 'mt18_fig1',
    sharedTitle: 'Questions 16–20 · Figure 1 Polymer Stress–Strain Curves',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt18-fig1',
    diagramLabel: 'Figure 1 · Stress (σ) vs. Strain (ε) Curves',
    diagramAlt: 'Stress versus strain curves for fibre, Rigid Plastic, flexible plastic, and elastomer.',
    text: 'In Figure 1, which material has the least toughness?',
    opts: [
      'Rigid plastic',
      'Fiber',
      'Flexible plastic',
      'Elastomer',
      'All materials are equally tough'
    ],
    ans: 0,
    hints: [
      'Toughness is the total energy absorbed per unit volume before fracture — equal to the area under the stress–strain curve.',
      'Compare the triangular area under Rigid Plastic with the areas under Fiber, Elastomer, and Flexible plastic.',
      'Rigid plastic has both a tiny fracture strain and a lower fracture stress than Fiber, giving the smallest area.'
    ],
    exp: 'Toughness equals the area under the stress–strain curve up to fracture. In Figure 1, <strong>Rigid plastic</strong> has the smallest fracture strain and a much lower peak stress than Fiber, giving the smallest area under the curve and therefore the least toughness.'
  },
  {
    id: 'MT18-Q21',
    numberLabel: 'Q21',
    year: '18 Batch · June 2019',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q14–Q27 (Mechanical Properties)',
    layoutTag: 'Elasticity · Lateral Strain',
    text: 'Cylindrical rods of equal dimensions of two metals A and B were subjected to tensile stresses along their principal axes. Elastic modulus of metal A is greater than that of metal B. The longitudinal strains in both the rods were found to be equal after the application of the stresses. What can be deduced about lateral strains on these two rods, if the deformations are entirely elastic?',
    opts: [
      'lateral strain on rod A is greater than that on B',
      'lateral strain on rod B is greater than that on A',
      'lateral strain will be zero on both rods, since the deformation is entirely elastic',
      'lateral strain will be the same on both rods but not zero',
      'more information is required to find the lateral strains'
    ],
    ans: 4,
    hints: [
      'Write the relation between lateral strain and longitudinal strain: ε_lateral = −ν · ε_longitudinal.',
      'We are told ε_longitudinal is equal for both rods, and E_A > E_B, which only tells us σ_A > σ_B.',
      'Is Poisson’s ratio ν given for metals A and B? Without ν_A and ν_B, you cannot compare the lateral strains.'
    ],
    exp: 'Lateral strain is given by $\\varepsilon_{\\text{lat}} = -\\nu\\,\\varepsilon_{\\text{long}}$. Although $\\varepsilon_{\\text{long}}$ is equal for both rods and $E_A > E_B$, the Poisson’s ratios $\\nu_A$ and $\\nu_B$ are not given. Therefore, <strong>more information is required to find the lateral strains</strong>.'
  },
  {
    id: 'MT18-Q22',
    numberLabel: 'Q22',
    year: '18 Batch · June 2019',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q14–Q27 (Mechanical Properties)',
    layoutTag: 'Tensile Test · Ductility',
    text: 'Percentage reduction in area in a tensile test, measures the ………………. of a metal.',
    opts: [
      'strength',
      'elasticity',
      'toughness',
      'ductility',
      'both (i) and (iv)'
    ],
    ans: 3,
    hints: [
      'Ductility is the degree of plastic deformation sustained at fracture.',
      'It is commonly quantified in two ways: percent elongation (%EL) and percent reduction in area (%RA).',
      'Thus %RA is a direct measure of ductility.'
    ],
    exp: 'Percentage reduction in area, $\\%\\text{RA} = \\frac{A_0 - A_f}{A_0} \\times 100\\%$, is one of the two standard quantitative measures (along with percent elongation) of the <strong>ductility</strong> of a metal.'
  },
  {
    id: 'MT18-Q23',
    numberLabel: 'Q23',
    year: '18 Batch · June 2019',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q14–Q27 (Mechanical Properties)',
    layoutTag: 'Tensile Test · True vs Engineering Stress',
    text: 'Which of the following statements is correct?',
    opts: [
      'True stress is greater than the engineering stress only after necking',
      'True stress is always greater than the engineering stress',
      'True stress is equal to engineering stress up to necking',
      'True stress is always smaller than the engineering stress',
      'True stress is smaller than the engineering stress within the elastic limit'
    ],
    ans: 1,
    hints: [
      'Compare σ_true = F / A_i with σ_eng = F / A_0.',
      'Under tension, the instantaneous cross-sectional area A_i is always smaller than the original area A_0 (both elastically via Poisson contraction and plastically).',
      'Since A_i < A_0 for any positive tensile load, σ_true = F / A_i > F / A_0 = σ_eng.'
    ],
    exp: 'Under tensile loading, the instantaneous cross-sectional area $A_i$ is always less than the original area $A_0$ (due to Poisson contraction in the elastic region and volume conservation during plastic elongation). Hence $\\sigma_T = F/A_i > F/A_0 = \\sigma_E$, so <strong>True stress is always greater than the engineering stress</strong>.'
  },
  {
    id: 'MT18-Q24',
    numberLabel: 'Q24',
    year: '18 Batch · June 2019',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q14–Q27 (Mechanical Properties)',
    layoutTag: 'Plasticity · Ductility & Malleability',
    text: "A material's ability to undergo plastic deformation is known as",
    opts: [
      'Ductility',
      'Brittleness',
      'Malleability',
      'Glass transition',
      'Both (i) and (iii)'
    ],
    ans: 4,
    hints: [
      'Ductility describes a material’s ability to deform plastically under tensile stress (e.g., drawn into wires).',
      'Malleability describes a material’s ability to deform plastically under compressive stress (e.g., hammered or rolled into sheets).',
      'Both terms describe the ability to undergo plastic deformation.'
    ],
    exp: 'Both <strong>Ductility</strong> (plastic deformation under tension) and <strong>Malleability</strong> (plastic deformation under compression) describe a material’s ability to undergo plastic deformation. Therefore, <strong>Both (i) and (iii)</strong> is correct.'
  },
  {
    id: 'MT18-Q25',
    numberLabel: 'Q25',
    year: '18 Batch · June 2019',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q14–Q27 (Mechanical Properties)',
    layoutTag: 'Nonlinear Elasticity · Rubber Moduli',
    text: 'For rubber',
    opts: [
      'Tangent modulus is equal to Secant modulus at a given stress',
      'Tangent modulus is greater than Secant modulus at a given stress',
      'Tangent modulus is less than Secant modulus at a given stress',
      'Tangent modulus can be less or greater than Secant modulus at a given stress',
      'Tangent modulus or Secant modulus are not applicable'
    ],
    ans: 3,
    hints: [
      'Sketch the typical S-shaped nonlinear elastic stress–strain curve of rubber (elastomer).',
      'At low-to-moderate strains, the curve is concave downward, so the tangent slope is less than the secant slope from the origin.',
      'At high strains (chain alignment / strain stiffening), the curve turns sharply upward (concave up), so the tangent slope becomes greater than the secant slope.'
    ],
    exp: 'Rubber has an S-shaped nonlinear stress–strain curve: at low strains it is concave downward ($E_{\\text{tangent}} < E_{\\text{secant}}$), while at high strains chain alignment causes stiffening and concave-up curvature ($E_{\\text{tangent}} > E_{\\text{secant}}$). Thus, <strong>Tangent modulus can be less or greater than Secant modulus at a given stress</strong>.'
  },
  {
    id: 'MT18-Q26',
    numberLabel: 'Q26',
    year: '18 Batch · June 2019',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q14–Q27 (Mechanical Properties)',
    layoutTag: 'Elasticity · Poisson & Load Calculation',
    text: 'A tensile stress is applied along the axis of a cylindrical brass rod that has a diameter of $10\\text{ mm}$. Determine the load required to produce a $0.0025\\text{ mm}$ change in diameter if the deformation is entirely elastic. $E = 100\\text{ GPa}$; $\\nu = 0.33$',
    opts: ['5600N', '2975N', '5950N', '6000N', '3000N'],
    ans: 2,
    hints: [
      'Compute lateral strain: ε_lat = Δd / d = −0.0025 / 10 = −2.5 × 10⁻⁴.',
      'Find longitudinal strain and stress: ε_long = −ε_lat / ν = 2.5 × 10⁻⁴ / 0.33, then σ = E · ε_long.',
      'Multiply stress by cross-sectional area A = π(5 × 10⁻³)² m² to obtain the load F ≈ 5950 N.'
    ],
    exp: 'First compute the lateral and longitudinal strains:$$\\varepsilon_{\\text{lat}} = -\\frac{0.0025}{10} = -2.5 \\times 10^{-4}, \\quad \\varepsilon_{\\text{long}} = -\\frac{\\varepsilon_{\\text{lat}}}{\\nu} = \\frac{2.5 \\times 10^{-4}}{0.33} = 7.576 \\times 10^{-4}$$The axial stress is $\\sigma = E\\,\\varepsilon_{\\text{long}} = 100 \\times 10^9 \\times 7.576 \\times 10^{-4} = 7.576 \\times 10^7\\text{ Pa}$. Multiplying by $A = \\pi (5 \\times 10^{-3})^2 = 7.854 \\times 10^{-5}\\text{ m}^2$:$$F = \\sigma A = 7.576 \\times 10^7 \\times 7.854 \\times 10^{-5} \\approx 5950\\text{ N}$$Hence the required load is <strong>5950N</strong>.'
  },
  {
    id: 'MT18-Q27',
    numberLabel: 'Q27',
    year: '18 Batch · June 2019',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q14–Q27 (Mechanical Properties)',
    layoutTag: 'Plasticity · Strain Hardening',
    text: 'During tensile test of metals, after yielding, the gradient of the stress-strain curve continues to decrease up to the necking point. It is an indication that',
    opts: [
      'the material is becoming stronger',
      'the material is becoming harder',
      'the material is becoming weaker',
      'both (i) and (ii) are correct',
      'both (ii) and (iii) are correct'
    ],
    ans: 3,
    hints: [
      'Between yielding and the ultimate tensile strength (necking point), the stress is still rising even though the slope dσ/dε decreases.',
      'A rising stress with increasing plastic strain is strain hardening (work hardening).',
      'Strain hardening increases both the strength and the hardness of the metal.'
    ],
    exp: 'Between yielding and necking (UTS), the engineering stress continues to rise (positive slope, though decreasing in magnitude) due to <strong>strain hardening</strong> (dislocation multiplication and entanglement). This means the metal is becoming both stronger and harder, so <strong>both (i) and (ii) are correct</strong>.'
  },

  // ============================================================================
  // Q28–Q36 · NUCLEAR PHYSICS & RADIOACTIVITY
  // ============================================================================
  {
    id: 'MT18-Q28',
    numberLabel: 'Q28',
    year: '18 Batch · June 2019',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q28–Q36 (Nuclear & Radioactivity)',
    layoutTag: 'Radioactivity · Decay Constant',
    text: 'A radioactive isotope has a half-life of 2 years. What is the radioactive decay constant of the isotope?',
    opts: ['0.15/year', '0.35/year', '0.30/year', '0.7/year', '2/year'],
    ans: 1,
    hints: [
      'Use the relation between half-life t_{1/2} and decay constant λ: λ = ln(2) / t_{1/2}.',
      'Substitute ln(2) ≈ 0.693 and t_{1/2} = 2 years.',
      'λ = 0.693 / 2 ≈ 0.347 /year ≈ 0.35/year.'
    ],
    exp: 'The decay constant $\\lambda$ is related to the half-life $t_{1/2}$ by:$$\\lambda = \\frac{\\ln 2}{t_{1/2}} = \\frac{0.6931}{2\\text{ years}} \\approx 0.347\\text{ year}^{-1} \\approx 0.35\\text{/year}$$Thus the answer is <strong>0.35/year</strong>.'
  },
  {
    id: 'MT18-Q29',
    numberLabel: 'Q29',
    year: '18 Batch · June 2019',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q28–Q36 (Nuclear & Radioactivity)',
    layoutTag: 'Radioactivity · Remaining Activity',
    text: 'What will be activity of this isotope in Q28 after 8 years?',
    opts: [
      '50% of the original activity',
      '25% of the original activity',
      '20% of the original activity',
      '13% of the original activity',
      '6% of the original activity'
    ],
    ans: 4,
    hints: [
      'Find how many half-lives elapse in 8 years when t_{1/2} = 2 years: n = 8 / 2 = 4.',
      'After n half-lives, the remaining activity is A = A_0 (1/2)^n.',
      '(1/2)^4 = 1/16 = 0.0625 = 6.25% ≈ 6%.'
    ],
    exp: 'In $8\\text{ years}$, the number of half-lives is $n = 8 / 2 = 4$. The remaining activity is:$$\\frac{A}{A_0} = \\left(\\frac{1}{2}\\right)^4 = \\frac{1}{16} = 6.25\\% \\approx 6\\%$$Hence the answer is <strong>6% of the original activity</strong>.'
  },
  {
    id: 'MT18-Q30',
    numberLabel: 'Q30',
    year: '18 Batch · June 2019',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q28–Q36 (Nuclear & Radioactivity)',
    layoutTag: 'Radioactivity · Alpha Decay',
    text: 'Po-212 achieves stability in a single step by emitting a type of radiation and become Pb-208. Identify the emitted radiation.',
    opts: ['$\\alpha$', '$\\beta$', '$\\gamma$', '$\\delta$', '$\\omega$'],
    ans: 0,
    hints: [
      'Compare the mass numbers and atomic numbers of Polonium-212 (Z = 84) and Lead-208 (Z = 82).',
      'The mass number drops by ΔA = 212 − 208 = 4, and the atomic number drops by ΔZ = 84 − 82 = 2.',
      'A particle with A = 4 and Z = 2 is an alpha (α) particle (⁴₂He).'
    ],
    exp: 'The nuclear reaction is:$$^{212}_{84}\\text{Po} \\rightarrow {}^{208}_{82}\\text{Pb} + {}^{4}_{2}\\text{He}$$Loss of $4$ nucleons and $2$ protons corresponds to the emission of an <strong>$\\alpha$</strong> particle.'
  },
  {
    id: 'MT18-Q31',
    numberLabel: 'Q31',
    year: '18 Batch · June 2019',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q28–Q36 (Nuclear & Radioactivity)',
    layoutTag: 'Radiation Shielding · Attenuation',
    text: 'The linear absorption coefficient of concrete is $0.0275\\text{/cm}$. What thickness of concrete will bring down the intensity of a radiation to $1\\%$ of the incidence level?',
    opts: ['150cm', '165cm', '167.5cm', '175cm', '200cm'],
    ans: 2,
    hints: [
      'Use the exponential attenuation law: I = I_0 exp(−μx).',
      'Set I / I_0 = 0.01 and take the natural logarithm: −μx = ln(0.01) = −4.605.',
      'Solve x = 4.605 / 0.0275 ≈ 167.5 cm.'
    ],
    exp: 'Using the exponential attenuation law $I = I_0 e^{-\\mu x}$ with $I/I_0 = 0.01$ and $\\mu = 0.0275\\text{ cm}^{-1}$:$$x = -\\frac{\\ln(0.01)}{\\mu} = \\frac{4.6052}{0.0275} \\approx 167.46\\text{ cm} \\approx 167.5\\text{ cm}$$Hence the required thickness is <strong>167.5cm</strong>.'
  },
  {
    id: 'MT18-Q32',
    numberLabel: 'Q32',
    year: '18 Batch · June 2019',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q28–Q36 (Nuclear & Radioactivity)',
    layoutTag: 'Radioactivity · Beta-Minus Decay',
    text: '$^{41}_{21}\\text{Sc}$ nuclide (isotope) is formed by $\\beta^-$ decay. Which unstable nuclide would have undergone this decay?',
    opts: [
      '$^{41}_{20}\\text{Ca}$',
      '$^{41}_{22}\\text{Ti}$',
      '$^{42}_{19}\\text{K}$',
      '$^{42}_{21}\\text{Sc}$',
      '$^{42}_{20}\\text{Ca}$'
    ],
    ans: 0,
    hints: [
      'In β⁻ decay, a neutron converts into a proton and an electron (⁰₋₁e), so mass number A stays constant while atomic number Z increases by 1.',
      'Since the daughter nuclide is ⁴¹₂₁Sc, the parent must have A = 41 and Z = 21 − 1 = 20.',
      'Element Z = 20 is Calcium (Ca), giving ⁴¹₂₀Ca.'
    ],
    exp: 'In $\\beta^-$ decay, $^A_Z\\text{X} \\to {}^A_{Z+1}\\text{Y} + {}^0_{-1}e + \\bar{\\nu}_e$. Working backward from $^{41}_{21}\\text{Sc}$ gives $A = 41$ and $Z = 20$ (Ca), so the parent nuclide is <strong>$^{41}_{20}\\text{Ca}$</strong>.'
  },
  {
    id: 'MT18-Q33',
    numberLabel: 'Q33',
    year: '18 Batch · June 2019',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q28–Q36 (Nuclear & Radioactivity)',
    layoutTag: 'Nuclear Fission · Energy Release',
    text: "When a U-235 (atomic mass $235.1\\text{ u}$) nucleus is bombarded with a single neutron (atomic mass $1.009\\text{ u}$) is split into La-148 (atomic mass $148.0\\text{ u}$) and Br-85 (atomic mass $84.9\\text{ u}$) with the production of three fresh neutrons. Calculate the energy released during this reaction, if the source contained $500\\text{ g}$ of U-235. Speed of light in vacuum is $3 \\times 10^8\\text{ m/s}$ and Avogadro's number is $6.023 \\times 10^{23}$.",
    opts: [
      '$2.7 \\times 10^{-8}\\text{ J}$',
      '$2.7 \\times 10^{-11}\\text{ J}$',
      '$2.7 \\times 10^{8}\\text{ J}$',
      '$2.7 \\times 10^{11}\\text{ J}$',
      '$3.5 \\times 10^{13}\\text{ J}$'
    ],
    ans: 4,
    hints: [
      'Compute the mass defect per fission: Δm = (235.1 + 1.009) − (148.0 + 84.9 + 3 × 1.009) = 0.182 u.',
      'Convert Δm to kg using 1 u = 10⁻³ / N_A kg and find energy per fission: E_1 = Δm c² ≈ 2.72 × 10⁻¹¹ J.',
      'Multiply by the number of U-235 nuclei in 500 g: N = (500 / 235.1) × 6.023 × 10²³ ≈ 1.281 × 10²⁴, giving E_total ≈ 3.48 × 10¹³ J.'
    ],
    exp: 'First find the mass defect per fission event:$$\\Delta m = (235.1 + 1.009) - (148.0 + 84.9 + 3 \\times 1.009) = 0.182\\text{ u}$$Using $1\\text{ u} = 10^{-3}/N_A\\text{ kg}$, the energy released per single fission is:$$E_1 = \\frac{0.182 \\times 10^{-3}}{6.023 \\times 10^{23}} (3 \\times 10^8)^2 = 2.72 \\times 10^{-11}\\text{ J}$$For $500\\text{ g}$ of U-235, the number of nuclei is $N = \\frac{500}{235.1} \\times 6.023 \\times 10^{23} = 1.281 \\times 10^{24}$, so the total energy released is:$$E_{\\text{total}} = N \\cdot E_1 = 1.281 \\times 10^{24} \\times 2.72 \\times 10^{-11} \\approx 3.48 \\times 10^{13}\\text{ J} \\approx 3.5 \\times 10^{13}\\text{ J}$$Hence the verified answer is <strong>$3.5 \\times 10^{13}\\text{ J}$</strong>.<br><br><em>Discrepancy note: The unofficial Answers.pdf lists option ii ($2.7 \\times 10^{-11}\\text{ J}$, marked doubtful <code>2*</code>), which is the energy for a single nucleus rather than the $500\\text{ g}$ source asked in the question.</em>'
  },
  {
    id: 'MT18-Q34',
    numberLabel: 'Q34',
    year: '18 Batch · June 2019',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q28–Q36 (Nuclear & Radioactivity)',
    layoutTag: 'Nuclear Reactor · Moderator',
    text: 'The moderator in a nuclear reactor:',
    opts: [
      'absorbs neutrons',
      'slows down protons',
      'slows down neutrons',
      'absorbs protons',
      'cools down the reactor'
    ],
    ans: 2,
    hints: [
      'Fast neutrons produced by U-235 fission have too much kinetic energy to induce further fission efficiently.',
      'Control rods absorb neutrons; coolant removes heat.',
      'The moderator (e.g., water, heavy water, or graphite) slows down fast neutrons to thermal energies.'
    ],
    exp: 'The moderator in a nuclear reactor <strong>slows down neutrons</strong> (thermalizing fast fission neutrons via elastic collisions) so they can sustain the U-235 chain reaction. Control rods absorb neutrons, and the coolant removes heat.'
  },
  {
    id: 'MT18-Q35',
    numberLabel: 'Q35',
    year: '18 Batch · June 2019',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q28–Q36 (Nuclear & Radioactivity)',
    layoutTag: 'Nuclear Fission · Multiplication Factor',
    text: "Fission chain reactions are quantitatively described by multiplication factor 'k'. Multiplication factor k is defined as",
    opts: [
      'Number of fissions in one generation / Number of fissions in succeeding generation',
      'Number of fissions in succeeding generation / Number of fissions in one generation',
      'Number of fissions in preceding generation / Number of fissions in succeeding generation',
      'Number of fissions in one generation / Number of fissions in preceding generation',
      'Number of fissions in preceding generation / Number of fissions in one generation'
    ],
    ans: 3,
    hints: [
      'If a chain reaction grows (supercritical), k > 1, meaning each generation has MORE fissions than the previous one.',
      'Therefore the later generation must be in the numerator and the earlier (preceding) generation in the denominator.',
      'Standard textbook phrasing defines k as (fissions in one generation) / (fissions in preceding generation).'
    ],
    exp: 'The neutron multiplication factor $k$ is defined as the ratio of the number of fissions in one generation to the number of fissions in the immediately preceding generation: <strong>Number of fissions in one generation / Number of fissions in preceding generation</strong> (option iv, matching the official key; note that option ii expresses the same forward ratio).'
  },
  {
    id: 'MT18-Q36',
    numberLabel: 'Q36',
    year: '18 Batch · June 2019',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q28–Q36 (Nuclear & Radioactivity)',
    layoutTag: 'Nuclear Reactions · Fission Applications',
    text: 'Which of the following employ/s nuclear fission reactions?',
    opts: [
      'Solar energy',
      'Nuclear reactor',
      'Hydrogen bomb',
      'All the above',
      'Only (ii) and (iii)'
    ],
    ans: 4,
    hints: [
      'Solar energy is powered purely by nuclear fusion (hydrogen to helium in the Sun’s core).',
      'Nuclear power reactors use controlled nuclear fission of U-235 or Pu-239.',
      'A hydrogen bomb (thermonuclear weapon) uses a fission primary stage to ignite its fusion secondary stage.'
    ],
    exp: 'Nuclear reactors rely directly on controlled fission, and a hydrogen (thermonuclear) bomb uses a nuclear fission trigger to achieve the temperatures needed for fusion, whereas solar energy is purely fusion. Therefore, <strong>Only (ii) and (iii)</strong> employ nuclear fission reactions.'
  },

  // ============================================================================
  // Q37–Q42 · DEGRADATION & CORROSION
  // ============================================================================
  {
    id: 'MT18-Q37',
    numberLabel: 'Q37',
    year: '18 Batch · June 2019',
    unit: 'Degradation',
    section: 'Multiple Choice · Q37–Q42 (Corrosion & Degradation)',
    layoutTag: 'Figure 2 (1/3) · Cell Potential',
    sharedGroupId: 'mt18_fig2',
    sharedTitle: 'Questions 37–39 · Figure 2 Fe–Cu Galvanic Cell',
    sharedContext: SHARED_FIG2_CONTEXT,
    diagram: 'mt18-fig2',
    diagramLabel: 'Figure 2 · Fe–Cu Electrochemical Cell',
    diagramAlt: 'Galvanic cell with Fe in 1.0 M Fe2+ and Cu in 1.0 M Cu2+, voltmeter reading 0.780 V.',
    text: 'What is the overall cell potential of the cell shown in Figure 2?',
    opts: [
      '$0.780 \\times 2 = 1.560\\text{ V}$',
      '$0.780\\text{ V}$',
      '$0.780 / 2 = 0.390\\text{ V}$',
      '$0.780 / 4 = 0.195\\text{ V}$',
      '$\\sqrt{0.780} = 0.883\\text{ V}$'
    ],
    ans: 1,
    hints: [
      'Both half-cells are at standard 1.0 M ionic concentration.',
      'The voltmeter directly measures the potential difference between the two electrodes.',
      'Read the voltmeter value shown at the top of Figure 2: 0.780 V.'
    ],
    exp: 'A voltmeter connected across the two standard ($1.0\\text{ M}$) half-cells directly displays the overall cell potential $E^\\circ_{\\text{cell}}$. From Figure 2, this is <strong>$0.780\\text{ V}$</strong>.'
  },
  {
    id: 'MT18-Q38',
    numberLabel: 'Q38',
    year: '18 Batch · June 2019',
    unit: 'Degradation',
    section: 'Multiple Choice · Q37–Q42 (Corrosion & Degradation)',
    layoutTag: 'Figure 2 (2/3) · Electrode Potential',
    sharedGroupId: 'mt18_fig2',
    sharedTitle: 'Questions 37–39 · Figure 2 Fe–Cu Galvanic Cell',
    sharedContext: SHARED_FIG2_CONTEXT,
    diagram: 'mt18-fig2',
    diagramLabel: 'Figure 2 · Fe–Cu Electrochemical Cell',
    diagramAlt: 'Galvanic cell with Fe in 1.0 M Fe2+ and Cu in 1.0 M Cu2+, voltmeter reading 0.780 V.',
    text: 'If the electrode potential of Cu electrode is $0.340\\text{ V}$, find the electrode potential of Fe.',
    opts: ['1.220V', '– 1.220V', '0.440V', '-0.440V', '-0.050V'],
    ans: 3,
    hints: [
      'In Figure 2, electrons flow from Fe (anode) to Cu (cathode), so Cu is the cathode and Fe is the anode.',
      'Use E°_cell = E°_cathode − E°_anode = E°_Cu − E°_Fe.',
      'Substitute 0.780 = 0.340 − E°_Fe to get E°_Fe = 0.340 − 0.780 = −0.440 V.'
    ],
    exp: 'Since electrons flow from Fe (anode) to Cu (cathode):$$E^\\circ_{\\text{cell}} = E^\\circ_{\\text{Cu}} - E^\\circ_{\\text{Fe}} \\implies 0.780 = 0.340 - E^\\circ_{\\text{Fe}} \\implies E^\\circ_{\\text{Fe}} = -0.440\\text{ V}$$Thus the electrode potential of Fe is <strong>-0.440V</strong>.'
  },
  {
    id: 'MT18-Q39',
    numberLabel: 'Q39',
    year: '18 Batch · June 2019',
    unit: 'Degradation',
    section: 'Multiple Choice · Q37–Q42 (Corrosion & Degradation)',
    layoutTag: 'Figure 2 (3/3) · Cathodic Coating Defect',
    sharedGroupId: 'mt18_fig2',
    sharedTitle: 'Questions 37–39 · Figure 2 Fe–Cu Galvanic Cell',
    sharedContext: SHARED_FIG2_CONTEXT,
    diagram: 'mt18-fig2',
    diagramLabel: 'Figure 2 · Fe–Cu Electrochemical Cell',
    diagramAlt: 'Galvanic cell with Fe in 1.0 M Fe2+ and Cu in 1.0 M Cu2+, voltmeter reading 0.780 V.',
    text: 'The base metal of a Cu-coated steel sheet of $2\\text{ m}$ long and $1\\text{ m}$ wide got exposed to the atmosphere due to a scratch formed on the surface. What will be the consequence of this?',
    opts: [
      "Corrosion of the coating metal will expose the whole base metal in few hours' time",
      'Both the base metal and the coating metal will undergo uniform corrosion',
      'Corrosion of the base metal will start from the scratched region',
      'Base metal will still be protected from corrosion by the coating metal',
      'The consequence depends on the thickness of the sheet'
    ],
    ans: 2,
    hints: [
      'From Q38, Fe (−0.440 V) is more anodic (less noble) than Cu (+0.340 V).',
      'When the Cu coating is scratched, the exposed steel acts as a tiny anode coupled to a huge Cu cathode.',
      'This unfavorable area ratio accelerates corrosion of the steel base metal right at the scratch.'
    ],
    exp: 'Because Fe ($-0.440\\text{ V}$) is anodic relative to Cu ($+0.340\\text{ V}$), a scratch in the Cu coating creates a small steel anode coupled to a very large Cu cathode. Consequently, <strong>Corrosion of the base metal will start from the scratched region</strong> (and proceed rapidly).'
  },
  {
    id: 'MT18-Q40',
    numberLabel: 'Q40',
    year: '18 Batch · June 2019',
    unit: 'Degradation',
    section: 'Multiple Choice · Q37–Q42 (Corrosion & Degradation)',
    layoutTag: 'Figure 3 (1/2) · Crevice Corrosion',
    sharedGroupId: 'mt18_fig3',
    sharedTitle: 'Questions 40–41 · Figure 3 Localized Corrosion Cell',
    sharedContext: SHARED_FIG3_CONTEXT,
    diagram: 'mt18-fig3',
    diagramLabel: 'Figure 3 · Localized Corrosion in Salt Water',
    diagramAlt: 'Schematic showing salt water electrolyte, high oxygen cathode area, low oxygen anode area inside a crevice, and corrosion product.',
    text: 'Figure 3 schematically demonstrates',
    opts: [
      'Differential aeration corrosion',
      'Crevice corrosion',
      'Pitting corrosion',
      'Uniform corrosion',
      'Galvanic corrosion'
    ],
    ans: 1,
    hints: [
      'Look at the geometry in Figure 3: a second plate/cover forms a narrow shielded gap over the metal surface.',
      'Oxygen is depleted inside the shielded gap (low oxygen area = anode) while the open surface has high oxygen (cathode).',
      'Corrosion occurring inside such a shielded gap is specifically termed crevice corrosion.'
    ],
    exp: 'Figure 3 depicts a shielded gap where oxygen depletion creates a local anode inside the crevice and a cathode on the open oxygenated surface, with corrosion products accumulating at the mouth. This specifically demonstrates <strong>Crevice corrosion</strong>.'
  },
  {
    id: 'MT18-Q41',
    numberLabel: 'Q41',
    year: '18 Batch · June 2019',
    unit: 'Degradation',
    section: 'Multiple Choice · Q37–Q42 (Corrosion & Degradation)',
    layoutTag: 'Figure 3 (2/2) · Crevice Propagation',
    sharedGroupId: 'mt18_fig3',
    sharedTitle: 'Questions 40–41 · Figure 3 Localized Corrosion Cell',
    sharedContext: SHARED_FIG3_CONTEXT,
    diagram: 'mt18-fig3',
    diagramLabel: 'Figure 3 · Localized Corrosion in Salt Water',
    diagramAlt: 'Schematic showing salt water electrolyte, high oxygen cathode area, low oxygen anode area inside a crevice, and corrosion product.',
    text: 'In Figure 3, what will happen to the corrosion with time?',
    opts: [
      "It will stop completely when the oxygen level falls to zero in the 'Low oxygen area'",
      'It will advance to the left',
      'It will advance to the right',
      'It will penetrate deep into the metal',
      'Both iii and iv are correct'
    ],
    ans: 4,
    hints: [
      'Crevice corrosion is autocatalytic: metal dissolution inside the crevice attracts Cl⁻ ions and lowers pH, so it does NOT stop when O₂ reaches zero inside.',
      'The cathodic oxygen reduction continues outside on the high-oxygen area to the left.',
      'Meanwhile, anodic dissolution continues penetrating deeper into the metal and advancing further into the crevice (to the right).'
    ],
    exp: 'Crevice corrosion is self-sustaining (autocatalytic) because cathodic oxygen reduction occurs on the exterior surface while metal dissolution and acidification continue inside the crevice. Over time, corrosion will both advance further into the crevice (to the right) and penetrate deep into the metal, so <strong>Both iii and iv are correct</strong>.'
  },
  {
    id: 'MT18-Q42',
    numberLabel: 'Q42',
    year: '18 Batch · June 2019',
    unit: 'Degradation',
    section: 'Multiple Choice · Q37–Q42 (Corrosion & Degradation)',
    layoutTag: 'Corrosion Prevention · Sacrificial Anode',
    text: 'Calcium metal is used to prevent corrosion in car engines. Corrosion prevention method used here is',
    opts: [
      'Impressed current cathodic protection',
      'Cathodic protection using consumable anode',
      'Inhibitors',
      'Anodic protection',
      'Surface coating'
    ],
    ans: 1,
    hints: [
      'Calcium is a highly reactive (strongly anodic) metal compared to iron/steel or aluminium in an engine.',
      'When electrically coupled to the engine metal, Ca oxidizes preferentially and is gradually consumed.',
      'This is cathodic protection using a sacrificial (consumable) anode.'
    ],
    exp: 'Calcium has a much more negative electrode potential than engine metals, so it corrodes preferentially and supplies electrons to protect the engine. This method is <strong>Cathodic protection using consumable anode</strong> (sacrificial anode).'
  },

  // ============================================================================
  // Q43–Q52 · CRYSTAL STRUCTURE & CRYSTALLOGRAPHY
  // ============================================================================
  {
    id: 'MT18-Q43',
    numberLabel: 'Q43',
    year: '18 Batch · June 2019',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q43–Q52 (Crystal Structure)',
    layoutTag: 'Figure 4 (1/5) · BCC Lattice Parameter',
    sharedGroupId: 'mt18_fig4',
    sharedTitle: 'Questions 43–47 · Figure 4 BCC Unit Cell',
    sharedContext: SHARED_FIG4_CONTEXT,
    diagram: 'mt18-fig4',
    diagramLabel: 'Figure 4 · BCC Unit Cell',
    diagramAlt: 'Body-centered cubic unit cell showing eight corner atoms and body-center atom A.',
    text: 'The distance between the body-center atom (atom A) and a corner atom in a BCC unit cell is $3.5\\text{ \\AA}$. What is the distance between two adjacent body-center atoms in this lattice?',
    opts: ['$7\\text{ \\AA}$', '$3.5\\text{ \\AA}$', '$4\\text{ \\AA}$', '$5\\text{ \\AA}$', 'Infinity'],
    ans: 2,
    hints: [
      'The distance between two adjacent body-center atoms in neighboring BCC unit cells is equal to the lattice parameter a.',
      'In a BCC unit cell, the distance from the body center to a corner is half the body diagonal: (√3 / 2) a = 3.5 Å.',
      'Solve for a = (2 × 3.5) / √3 ≈ 4.04 Å ≈ 4 Å.'
    ],
    exp: 'The distance from the body-center atom to a corner atom is half the cube body diagonal:$$\\frac{\\sqrt{3}}{2}\\,a = 3.5\\text{ \\AA} \\implies a = \\frac{7}{\\sqrt{3}} \\approx 4.04\\text{ \\AA} \\approx 4\\text{ \\AA}$$Adjacent body-center atoms are separated by one lattice parameter $a$, so the distance is <strong>$4\\text{ \\AA}$</strong>.'
  },
  {
    id: 'MT18-Q44',
    numberLabel: 'Q44',
    year: '18 Batch · June 2019',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q43–Q52 (Crystal Structure)',
    layoutTag: 'Figure 4 (2/5) · Next-Nearest Neighbors',
    sharedGroupId: 'mt18_fig4',
    sharedTitle: 'Questions 43–47 · Figure 4 BCC Unit Cell',
    sharedContext: SHARED_FIG4_CONTEXT,
    diagram: 'mt18-fig4',
    diagramLabel: 'Figure 4 · BCC Unit Cell',
    diagramAlt: 'Body-centered cubic unit cell showing eight corner atoms and body-center atom A.',
    text: "How many atoms will be there in this lattice at a distance equal to the distance found in Q43, from atom 'A' in Figure 4?",
    opts: ['two', 'four', 'six', 'eight', 'nine'],
    ans: 2,
    hints: [
      'The distance found in Q43 is the lattice parameter a (distance to an adjacent body-center atom).',
      'Each face of the cubic unit cell borders one neighboring unit cell whose body-center atom is at distance a from atom A.',
      'A cube has 6 faces (±x, ±y, ±z), so there are 6 such neighboring atoms.'
    ],
    exp: 'The distance found in Q43 is the lattice parameter $a$. From body-center atom A, there is one adjacent body-center atom across each of the 6 faces of the cube (along $\\pm x, \\pm y, \\pm z$). Therefore, there are <strong>six</strong> atoms at distance $a$ from atom A.'
  },
  {
    id: 'MT18-Q45',
    numberLabel: 'Q45',
    year: '18 Batch · June 2019',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q43–Q52 (Crystal Structure)',
    layoutTag: 'Figure 4 (3/5) · Atomic Radius',
    sharedGroupId: 'mt18_fig4',
    sharedTitle: 'Questions 43–47 · Figure 4 BCC Unit Cell',
    sharedContext: SHARED_FIG4_CONTEXT,
    diagram: 'mt18-fig4',
    diagramLabel: 'Figure 4 · BCC Unit Cell',
    diagramAlt: 'Body-centered cubic unit cell showing eight corner atoms and body-center atom A.',
    text: 'What is the atomic radius in the structure given in Figure 4?',
    opts: ['$3\\text{ \\AA}$', '$1.5\\text{ \\AA}$', '$2.7\\text{ \\AA}$', '$2.2\\text{ \\AA}$', '$1.7\\text{ \\AA}$'],
    ans: 4,
    hints: [
      'In a BCC structure, atoms touch along the cube body diagonal.',
      'Thus the distance between the body-center atom and a corner atom equals 2R.',
      'With 2R = 3.5 Å, R = 1.75 Å ≈ 1.7 Å.'
    ],
    exp: 'In BCC, the body-center atom touches each corner atom along the body diagonal, so the center-to-center distance is $2R = 3.5\\text{ \\AA}$:$$R = \\frac{3.5}{2} = 1.75\\text{ \\AA} \\approx 1.7\\text{ \\AA}$$Hence the closest option is <strong>$1.7\\text{ \\AA}$</strong>.'
  },
  {
    id: 'MT18-Q46',
    numberLabel: 'Q46',
    year: '18 Batch · June 2019',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q43–Q52 (Crystal Structure)',
    layoutTag: 'Figure 4 (4/5) · Theoretical Density',
    sharedGroupId: 'mt18_fig4',
    sharedTitle: 'Questions 43–47 · Figure 4 BCC Unit Cell',
    sharedContext: SHARED_FIG4_CONTEXT,
    diagram: 'mt18-fig4',
    diagramLabel: 'Figure 4 · BCC Unit Cell',
    diagramAlt: 'Body-centered cubic unit cell showing eight corner atoms and body-center atom A.',
    text: 'Find the theoretical density of the material in Q45, if the atomic mass is $156\\text{ g/mol}$.',
    opts: [
      '$1.5\\text{ g/cm}^3$',
      '$12\\text{ g/cm}^3$',
      '$8\\text{ g/cm}^3$',
      '$4\\text{ g/cm}^3$',
      '$10\\text{ g/cm}^3$'
    ],
    ans: 2,
    hints: [
      'Use ρ = (n · A) / (V_C · N_A), where n = 2 atoms per BCC unit cell and A = 156 g/mol.',
      'Convert the lattice parameter from Q43 to cm: a ≈ 4.04 × 10⁻⁸ cm (so a³ ≈ 6.60 × 10⁻²³ cm³).',
      'Evaluate ρ = (2 × 156) / (6.60 × 10⁻²³ × 6.022 × 10²³) ≈ 7.85 g/cm³ ≈ 8 g/cm³.'
    ],
    exp: 'For a BCC unit cell ($n = 2$ atoms/cell) with $a = 4.041 \\times 10^{-8}\\text{ cm}$ and $M = 156\\text{ g/mol}$:$$\\rho = \\frac{n M}{a^3 N_A} = \\frac{2 \\times 156}{(4.041 \\times 10^{-8})^3 \\times 6.022 \\times 10^{23}} \\approx 7.85\\text{ g/cm}^3 \\approx 8\\text{ g/cm}^3$$(Using the rounded $a = 4\\text{ \\AA}$ from Q43 gives $8.10\\text{ g/cm}^3$.) Thus the theoretical density is <strong>$8\\text{ g/cm}^3$</strong>.'
  },
  {
    id: 'MT18-Q47',
    numberLabel: 'Q47',
    year: '18 Batch · June 2019',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q43–Q52 (Crystal Structure)',
    layoutTag: 'Figure 4 (5/5) · Atomic Packing Factor',
    sharedGroupId: 'mt18_fig4',
    sharedTitle: 'Questions 43–47 · Figure 4 BCC Unit Cell',
    sharedContext: SHARED_FIG4_CONTEXT,
    diagram: 'mt18-fig4',
    diagramLabel: 'Figure 4 · BCC Unit Cell',
    diagramAlt: 'Body-centered cubic unit cell showing eight corner atoms and body-center atom A.',
    text: 'What is the fraction of the volume occupied by the atoms in the structure shown in Figure 4?',
    opts: ['0.52', '0.26', '0.32', '0.68', '0.74'],
    ans: 3,
    hints: [
      'The fraction of volume occupied by atoms is the Atomic Packing Factor (APF).',
      'Recall the APF values for cubic lattices: SC = 0.52, BCC = 0.68, FCC = 0.74.',
      'Figure 4 is a BCC unit cell, whose APF = (√3 π) / 8 ≈ 0.68.'
    ],
    exp: 'For a BCC unit cell ($n = 2$, $a = 4R/\\sqrt{3}$), the Atomic Packing Factor is:$$\\text{APF} = \\frac{2 \\times \\frac{4}{3}\\pi R^3}{(4R/\\sqrt{3})^3} = \\frac{\\sqrt{3}\\,\\pi}{8} \\approx 0.68$$Thus the fraction of volume occupied is <strong>0.68</strong>.'
  },
  {
    id: 'MT18-Q48',
    numberLabel: 'Q48',
    year: '18 Batch · June 2019',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q43–Q52 (Crystal Structure)',
    layoutTag: 'Figure 5 (1/5) · Miller Indices',
    sharedGroupId: 'mt18_fig5',
    sharedTitle: 'Questions 48–52 · Figure 5 Cubic Unit Cell',
    sharedContext: SHARED_FIG5_CONTEXT,
    diagram: 'mt18-fig5',
    diagramLabel: 'Figure 5 · Cubic Unit Cell with X, Y, Z Axes',
    diagramAlt: 'Cubic unit cell with origin O, X along OA, Y along OC, Z along OE, and corners O, A, B, C, D, E, F, G.',
    text: 'In figure 5, what are the miller indices of plane AGC?',
    opts: [
      '$(1\\,1\\,1)$',
      '$(1\\,1\\,\\bar{1})$',
      '$(1\\,\\bar{1}\\,1)$',
      '$(\\bar{1}\\,1\\,1)$',
      '$(\\bar{1}\\,\\bar{1}\\,\\bar{1})$'
    ],
    ans: 1,
    hints: [
      'Read the coordinates of A, G, and C relative to origin O: A(1,0,0), C(0,1,0), G(1,1,1).',
      'Find the plane equation ax + by + cz = 1 passing through all three points: x + y − z = 1.',
      'The intercepts are x = 1, y = 1, z = −1, so taking reciprocals gives (1 1 1̄).'
    ],
    exp: 'With origin $O(0,0,0)$, the vertices are $A(1,0,0)$, $C(0,1,0)$, and $G(1,1,1)$. The plane containing $A$, $G$, and $C$ satisfies $x + y - z = 1$, which has intercepts $x = 1$, $y = 1$, $z = -1$. Taking reciprocals yields Miller indices <strong>$(1\\,1\\,\\bar{1})$</strong>.'
  },
  {
    id: 'MT18-Q49',
    numberLabel: 'Q49',
    year: '18 Batch · June 2019',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q43–Q52 (Crystal Structure)',
    layoutTag: 'Figure 5 (2/5) · Miller Indices',
    sharedGroupId: 'mt18_fig5',
    sharedTitle: 'Questions 48–52 · Figure 5 Cubic Unit Cell',
    sharedContext: SHARED_FIG5_CONTEXT,
    diagram: 'mt18-fig5',
    diagramLabel: 'Figure 5 · Cubic Unit Cell with X, Y, Z Axes',
    diagramAlt: 'Cubic unit cell with origin O, X along OA, Y along OC, Z along OE, and corners O, A, B, C, D, E, F, G.',
    text: 'In figure 5, what are the miller indices of plane AFDC?',
    opts: [
      '$(1\\,0\\,1)$',
      '$(1\\,1\\,0)$',
      '$(1\\,\\bar{1}\\,0)$',
      '$(\\bar{1}\\,1\\,0)$',
      '$(\\bar{1}\\,0\\,1)$'
    ],
    ans: 1,
    hints: [
      'Identify the intercepts of plane AFDC with the X, Y, and Z axes.',
      'It intersects X at A (x = 1), Y at C (y = 1), and is parallel to the Z-axis (z = ∞).',
      'Taking reciprocals of (1, 1, ∞) gives (1 1 0).'
    ],
    exp: 'Plane AFDC passes through $A(1,0,0)$, $F(1,0,1)$, $D(0,1,1)$, and $C(0,1,0)$, so its intercepts are $x = 1$, $y = 1$, and $z = \\infty$. Taking reciprocals gives Miller indices <strong>$(1\\,1\\,0)$</strong>.'
  },
  {
    id: 'MT18-Q50',
    numberLabel: 'Q50',
    year: '18 Batch · June 2019',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q43–Q52 (Crystal Structure)',
    layoutTag: 'Figure 5 (3/5) · Close-Packed Direction',
    sharedGroupId: 'mt18_fig5',
    sharedTitle: 'Questions 48–52 · Figure 5 Cubic Unit Cell',
    sharedContext: SHARED_FIG5_CONTEXT,
    diagram: 'mt18-fig5',
    diagramLabel: 'Figure 5 · Cubic Unit Cell with X, Y, Z Axes',
    diagramAlt: 'Cubic unit cell with origin O, X along OA, Y along OC, Z along OE, and corners O, A, B, C, D, E, F, G.',
    text: 'If direction AD is a close packed direction, to which lattice the unit cell shown in figure 5 belongs to?',
    opts: [
      'BCC',
      'FCC',
      'Simple cubic',
      'Both (i) and (ii)',
      'Direction AD cannot be a close packed direction for any of the cubic structures'
    ],
    ans: 0,
    hints: [
      'Find the vector from A(1,0,0) to D(0,1,1): D − A = [−1, 1, 1], which is a ⟨111⟩ cube body diagonal.',
      'Recall the close-packed directions: ⟨100⟩ for SC, ⟨111⟩ for BCC, and ⟨110⟩ for FCC.',
      'Therefore ⟨111⟩ is the close-packed direction of BCC.'
    ],
    exp: 'From $A(1,0,0)$ to $D(0,1,1)$, the direction vector is $[\\bar{1}\\,1\\,1]$, a $\\langle 111 \\rangle$ body diagonal. Atoms touch along the $\\langle 111 \\rangle$ body diagonals in a <strong>BCC</strong> lattice.'
  },
  {
    id: 'MT18-Q51',
    numberLabel: 'Q51',
    year: '18 Batch · June 2019',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q43–Q52 (Crystal Structure)',
    layoutTag: 'Figure 5 (4/5) · Close-Packed Plane',
    sharedGroupId: 'mt18_fig5',
    sharedTitle: 'Questions 48–52 · Figure 5 Cubic Unit Cell',
    sharedContext: SHARED_FIG5_CONTEXT,
    diagram: 'mt18-fig5',
    diagramLabel: 'Figure 5 · Cubic Unit Cell with X, Y, Z Axes',
    diagramAlt: 'Cubic unit cell with origin O, X along OA, Y along OC, Z along OE, and corners O, A, B, C, D, E, F, G.',
    text: 'If plane BCDG is a close packed plane, to which lattice the unit cell shown in Figure 5 belongs to?',
    opts: [
      'BCC',
      'FCC',
      'Simple cubic',
      'Both (i) and (ii)',
      'Plane BCDG cannot be a close packed plane for any of the cubic structures'
    ],
    ans: 4,
    hints: [
      'Identify plane BCDG: it is the cube face y = 1, i.e., a {100} plane.',
      'A true close-packed plane has hexagonal atomic packing (planar packing density ≈ 0.907), such as {111} in FCC.',
      'No {100} cube face is a close-packed plane in SC, BCC, or FCC.'
    ],
    exp: 'Plane BCDG is the $(010)$ cube face ($\\{100\\}$ family). True close-packed planes have hexagonal arrangement (like $\\{111\\}$ in FCC); a $\\{100\\}$ plane is never close-packed in SC, BCC, or FCC. Hence <strong>Plane BCDG cannot be a close packed plane for any of the cubic structures</strong>.'
  },
  {
    id: 'MT18-Q52',
    numberLabel: 'Q52',
    year: '18 Batch · June 2019',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q43–Q52 (Crystal Structure)',
    layoutTag: 'Figure 5 (5/5) · FCC Close-Packed Plane',
    sharedGroupId: 'mt18_fig5',
    sharedTitle: 'Questions 48–52 · Figure 5 Cubic Unit Cell',
    sharedContext: SHARED_FIG5_CONTEXT,
    diagram: 'mt18-fig5',
    diagramLabel: 'Figure 5 · Cubic Unit Cell with X, Y, Z Axes',
    diagramAlt: 'Cubic unit cell with origin O, X along OA, Y along OC, Z along OE, and corners O, A, B, C, D, E, F, G.',
    text: 'If the structure shown in Figure 5 is FCC, which of the following planes will be close packed?',
    opts: ['AFE', 'EOB', 'EDB', 'OBD', 'None of the above'],
    ans: 3,
    hints: [
      'In an FCC lattice, the close-packed planes are the {111} family of planes.',
      'Check the Miller indices of each triangle: AFE is (010), EOB is (11̄0), EDB is (101).',
      'OBD connects O(0,0,0), B(1,1,0), and D(0,1,1), which satisfies x − y + z = 0, i.e., (1 1̄ 1) ∈ {111}.'
    ],
    exp: 'In FCC, close-packed planes belong to the $\\{111\\}$ family. Checking the options: AFE is $(010)$, EOB is $(1\\bar{1}0)$, EDB is $(101)$, while <strong>OBD</strong> passes through $O(0,0,0)$, $B(1,1,0)$, and $D(0,1,1)$, giving $x - y + z = 0$, i.e., $(1\\bar{1}1) \\in \\{111\\}$.'
  },

  // ============================================================================
  // Q53–Q60 · NANOTECHNOLOGY
  // ============================================================================
  {
    id: 'MT18-Q53',
    numberLabel: 'Q53',
    year: '18 Batch · June 2019',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q53–Q60 (Nanotechnology)',
    layoutTag: 'Fullerenes · Buckyball Size',
    text: 'The diameter of a Bucky ball ($\\text{C}_{60}$) is approximately',
    opts: ['$1\\text{ \\AA}$', '$10\\text{ \\AA}$', '$1000\\text{ \\AA}$', '$0.1\\text{ nm}$', '$10\\text{ nm}$'],
    ans: 1,
    hints: [
      'A C₆₀ buckyball has a cage diameter of ~0.7 nm and a van der Waals diameter of ~1.0 nm.',
      'Recall the conversion: 1 nm = 10 Å.',
      'Thus the diameter is approximately 1 nm = 10 Å.'
    ],
    exp: 'A $\\text{C}_{60}$ fullerene (buckyball) has a molecular diameter of approximately $0.7\\text{–}1.0\\text{ nm}$, which corresponds to <strong>$10\\text{ \\AA}$</strong> (since $1\\text{ nm} = 10\\text{ \\AA}$).'
  },
  {
    id: 'MT18-Q54',
    numberLabel: 'Q54',
    year: '18 Batch · June 2019',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q53–Q60 (Nanotechnology)',
    layoutTag: 'Carbon Nanotubes · Armchair Diameter',
    text: 'Diameter ($d$) of an armchair type carbon nanotube is given by [$r_{c-c}$ is the carbon-carbon bond length and $n$ is a positive integer]',
    opts: [
      '$\\frac{\\sqrt{3}}{\\pi}\\,n\\,r_{c-c}$',
      '$\\frac{3}{\\pi}\\,n\\,r_{c-c}$',
      '$\\frac{\\sqrt{3}}{2\\pi}\\,n\\,r_{c-c}$',
      '$\\frac{2\\sqrt{3}}{\\pi}\\,n\\,r_{c-c}$',
      'None of the above'
    ],
    ans: 1,
    hints: [
      'For a general (n, m) carbon nanotube, d = (a / π) √(n² + nm + m²), where a = √3 r_{c-c}.',
      'For an armchair nanotube, m = n, so √(n² + n² + n²) = √3 n.',
      'Multiply: d = (√3 r_{c-c} / π) × (√3 n) = (3 / π) n r_{c-c}.'
    ],
    exp: 'The diameter of an $(n,m)$ SWCNT is $d = \\frac{\\sqrt{3}\\,r_{c-c}}{\\pi}\\sqrt{n^2 + nm + m^2}$. For an armchair nanotube ($m = n$):$$d = \\frac{\\sqrt{3}\\,r_{c-c}}{\\pi}\\sqrt{3n^2} = \\frac{3}{\\pi}\\,n\\,r_{c-c}$$Thus option <strong>ii</strong> is correct.'
  },
  {
    id: 'MT18-Q55',
    numberLabel: 'Q55',
    year: '18 Batch · June 2019',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q53–Q60 (Nanotechnology)',
    layoutTag: 'Nanofabrication · Bottom-Up vs Top-Down',
    text: 'Which of the following is an example of bottom-up approach for the preparation of nanomaterials?',
    opts: [
      'Etching',
      'Lithography',
      'Erosion',
      'Micromachining',
      'None of the above'
    ],
    ans: 4,
    hints: [
      'Top-down approaches start from bulk material and remove material to reach the nanoscale.',
      'Bottom-up approaches assemble nanostructures atom-by-atom or molecule-by-molecule (e.g., CVD, sol-gel, self-assembly).',
      'Etching, lithography, erosion, and micromachining are all top-down techniques.'
    ],
    exp: 'Etching, lithography, erosion, and micromachining all carve down bulk material and are therefore <strong>top-down</strong> approaches. None of them is a bottom-up method, so <strong>None of the above</strong> is correct.'
  },
  {
    id: 'MT18-Q56',
    numberLabel: 'Q56',
    year: '18 Batch · June 2019',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q53–Q60 (Nanotechnology)',
    layoutTag: 'Nanofabrication · Self-Assembly',
    text: 'Select the incorrect statement from the following options:',
    opts: [
      'Self-assembly is not a top-down manufacturing technique',
      'In self-assembly, weak interactions play very important role',
      'Self-assembling molecules adopt an organized structure which is energetically more stable than the single, unassembled components',
      'Self-assembly is common in nature',
      'Synthesis of materials by erosion or ball milling is a bottom-up manufacturing technique'
    ],
    ans: 4,
    hints: [
      'Self-assembly is a classic bottom-up process driven by weak non-covalent interactions toward a lower-energy state, and is ubiquitous in nature.',
      'Check statement v: erosion and ball milling break bulk solids into smaller particles.',
      'Breaking bulk down to nanoscale is a top-down technique, not bottom-up.'
    ],
    exp: 'Statements i–iv accurately describe bottom-up self-assembly. However, erosion and ball milling break down bulk material into nanoparticles, making them <strong>top-down</strong> techniques. Thus statement <strong>v</strong> is incorrect.'
  },
  {
    id: 'MT18-Q57',
    numberLabel: 'Q57',
    year: '18 Batch · June 2019',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q53–Q60 (Nanotechnology)',
    layoutTag: 'Carbon Allotropes',
    text: 'Which of the following are allotropes of carbon?\n\n**A** – diamond &nbsp;&nbsp; **B** – graphite &nbsp;&nbsp; **C** – carbon nanotube &nbsp;&nbsp; **D** – fullerene',
    opts: [
      'A & B only',
      'A & C only',
      'B & C only',
      'A & D only',
      'A, B, C & D'
    ],
    ans: 4,
    hints: [
      'Allotropes are different structural forms of the same chemical element.',
      'Diamond (sp³ 3D network) and graphite (sp² layered sheets) are classical carbon allotropes.',
      'Carbon nanotubes and fullerenes (e.g., C₆₀) are also pure carbon allotropes.'
    ],
    exp: 'Diamond, graphite, carbon nanotubes, and fullerenes are all distinct structural forms composed purely of carbon atoms. Therefore, <strong>A, B, C & D</strong> are all allotropes of carbon.'
  },
  {
    id: 'MT18-Q58',
    numberLabel: 'Q58',
    year: '18 Batch · June 2019',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q53–Q60 (Nanotechnology)',
    layoutTag: 'Carbon Nanotubes · Helicity & Chirality',
    text: 'Select the incorrect statement from the following options:',
    opts: [
      'All armchair type carbon nanotubes are metallic',
      'Angle of helicity of zig-zag carbon nanotubes are zero',
      'Angle of helicity of $(10,10)$ carbon nanotube is $30^\\circ$',
      'If the angle of helicity, $\\theta$ is $0 < \\theta < 30^\\circ$, then the carbon nanotube is optically active',
      'All the above statements are incorrect'
    ],
    ans: 4,
    hints: [
      'Check each statement i–iv carefully: armchair (n,n) CNTs are always metallic and have θ = 30°; zig-zag (n,0) CNTs have θ = 0°.',
      'Chiral CNTs (0 < θ < 30°) lack mirror symmetry and are therefore optically active.',
      'Since i, ii, iii, and iv are ALL true, statement v ("All the above statements are incorrect") is the only incorrect statement!'
    ],
    exp: 'All four statements i–iv are scientifically true: armchair $(n,n)$ CNTs are metallic with $\\theta = 30^\\circ$, zig-zag $(n,0)$ CNTs have $\\theta = 0^\\circ$, and chiral CNTs ($0 < \\theta < 30^\\circ$) are optically active. Therefore, <strong>All the above statements are incorrect</strong> (option v) is the incorrect statement.'
  },
  {
    id: 'MT18-Q59',
    numberLabel: 'Q59',
    year: '18 Batch · June 2019',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q53–Q60 (Nanotechnology)',
    layoutTag: 'Carbon Nanotubes · Helicity Angle',
    text: 'If the angle of helicity of a single wall carbon nanotube is $\\tan^{-1}\\!\\left(\\frac{\\sqrt{3}}{5}\\right)$ the nanotube could be',
    opts: ['$(10,5)$', '$(5,5)$', '$(10,10)$', '$(15,10)$', '$(15,5)$'],
    ans: 0,
    hints: [
      'Use the chiral angle formula: tan(θ) = (√3 m) / (2n + m).',
      'Set (√3 m) / (2n + m) = √3 / 5, which simplifies to m / (2n + m) = 1 / 5.',
      'Cross-multiplying gives 5m = 2n + m ⇒ 4m = 2n ⇒ n = 2m, which is satisfied by (10, 5).'
    ],
    exp: 'For an $(n,m)$ single-walled carbon nanotube, the chiral (helicity) angle satisfies:$$\\tan\\theta = \\frac{\\sqrt{3}\\,m}{2n + m} = \\frac{\\sqrt{3}}{5} \\implies 5m = 2n + m \\implies n = 2m$$Among the choices, only <strong>$(10,5)$</strong> satisfies $n = 2m$.'
  },
  {
    id: 'MT18-Q60',
    numberLabel: 'Q60',
    year: '18 Batch · June 2019',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q53–Q60 (Nanotechnology)',
    layoutTag: 'Nanotechnology · Definition',
    text: 'Nanotechnology, in other words, is',
    opts: [
      'Carbon engineering',
      'Atomic engineering',
      'Self-assembly technology',
      'Nature mimicking',
      'Solution chemistry'
    ],
    ans: 1,
    hints: [
      'Nanotechnology involves manipulating and engineering matter at the atomic and molecular scale (1–100 nm).',
      'Carbon engineering, self-assembly, nature mimicking, and solution chemistry are only specific subsets or tools.',
      'The broadest equivalent phrase among the choices is Atomic engineering.'
    ],
    exp: 'Nanotechnology is fundamentally the manipulation and control of matter at the atomic and molecular scale, and is therefore also described as <strong>Atomic engineering</strong>.'
  }
];
