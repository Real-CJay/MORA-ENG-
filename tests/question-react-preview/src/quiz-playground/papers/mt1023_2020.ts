import type { DataTableSpec, PlaygroundQuestion } from '../types';

const TABLE_Q4_QUANTUM_NUMBERS: DataTableSpec = {
  caption: 'Q4 · Candidate Combinations of Electron Quantum Numbers',
  headers: [
    '#',
    'Principal quantum number',
    'Secondary quantum number',
    'Magnetic quantum number',
    'Spin quantum number'
  ],
  rows: [
    ['i', '3', '2', '-2', '-½'],
    ['ii', '4', '3', '-3', '-½'],
    ['iii', '5', '4', '-5', '+½'],
    ['iv', '6', '5', '-5', '+½'],
    ['v', '7', '5', '-5', '+½']
  ]
};

const SHARED_FIG1_CONTEXT =
  'Figure 1 shows the stress–strain curves for High Carbon Steel, Medium Carbon Steel, Low Carbon Steel, Cast Iron, and Plastic. Use Figure 1 to answer questions 17 to 24.';

const SHARED_FIG2_CONTEXT =
  'Figure 2 shows a cubic unit cell. Use Figure 2 to answer questions 46 to 52.';

export const MT1023_2020_QUESTIONS: PlaygroundQuestion[] = [
  // ============================================================================
  // QUESTIONS 1–8 · MATERIALS CLASSIFICATION, ATOMIC STRUCTURE & BONDING
  // ============================================================================
  {
    id: 'MT19-Q1',
    numberLabel: 'Q1',
    year: '19 Batch · September 2020',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q8',
    layoutTag: 'Materials Classification · Polymers',
    text: 'Which of the following is a polymer?',
    opts: ['Silicon', 'Silicone', 'Alumina', 'Aluminum', 'Duralumin'],
    ans: 1,
    hints: [
      'Watch the spelling carefully: “Silicon” and “Silicone” are completely different material classes!',
      'Silicon (Si) is a metalloid element, Alumina (Al₂O₃) is a ceramic, and Aluminum / Duralumin are metals.',
      'Silicone (polysiloxane) consists of long repeating –Si–O– chains with organic side groups — a synthetic polymer.'
    ],
    exp: '<strong>Silicone</strong> (polysiloxane, $[-\\text{R}_2\\text{Si–O}-]_n$) is an inorganic-backbone synthetic <strong>polymer</strong>.<br><br>• <strong>Silicon</strong> ($\\text{Si}$): metalloid / semiconductor element.<br>• <strong>Alumina</strong> ($\\text{Al}_2\\text{O}_3$): engineering oxide ceramic.<br>• <strong>Aluminum</strong> ($\\text{Al}$) and <strong>Duralumin</strong> ($\\text{Al–Cu–Mg–Mn}$ alloy): metallic materials.'
  },
  {
    id: 'MT19-Q2',
    numberLabel: 'Q2',
    year: '19 Batch · September 2020',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q8',
    layoutTag: 'Materials Classification · Metalloids',
    text: 'Which of the following is a metalloid?',
    opts: ['Silicon', 'Silicone', 'Alumina', 'Aluminum', 'Duralumin'],
    ans: 0,
    hints: [
      'Metalloids (semi-metals) are chemical elements lying along the diagonal boundary between metals and non-metals in the periodic table (B, Si, Ge, As, Sb, Te).',
      'Eliminate compounds and alloys: silicone is a polymer, alumina is an oxide ceramic, and duralumin is an aluminum alloy.',
      'Between the two pure elements (Silicon and Aluminum), Silicon (Group 14) is the classic metalloid.'
    ],
    exp: '<strong>Silicon ($\\text{Si}$)</strong> sits on the periodic table’s metalloid staircase (alongside B, Ge, As, Sb, and Te) and displays properties intermediate between metals and non-metals. Silicone is a polymer, alumina is a ceramic, aluminum is a metal, and Duralumin is an Al-based alloy.'
  },
  {
    id: 'MT19-Q3',
    numberLabel: 'Q3',
    year: '19 Batch · September 2020',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q8',
    layoutTag: 'Materials Classification · Ceramics',
    text: 'Which of the following is a ceramic material?',
    opts: ['Silicon', 'Silicone', 'Alumina', 'Aluminum', 'Duralumin'],
    ans: 2,
    hints: [
      'Ceramics are typically inorganic compounds formed between metallic and non-metallic elements (such as oxides, nitrides, and carbides).',
      'Silicon is a metalloid, silicone is a polymer, and aluminum / Duralumin are metals.',
      'Alumina is aluminium oxide (Al₂O₃), one of the most widely used technical ceramics.'
    ],
    exp: '<strong>Alumina</strong> (aluminium oxide, $\\text{Al}_2\\text{O}_3$) is a classic ionically/covalently bonded oxide <strong>ceramic material</strong> prized for high hardness, stiffness, chemical inertness, and electrical insulation.'
  },
  {
    id: 'MT19-Q4',
    numberLabel: 'Q4',
    year: '19 Batch · September 2020',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q8',
    layoutTag: 'Table · Quantum Numbers',
    dataTable: TABLE_Q4_QUANTUM_NUMBERS,
    text: 'Which of the following combinations of quantum numbers is not available for an electron?',
    opts: [
      '3 · 2 · −2 · −½',
      '4 · 3 · −3 · −½',
      '5 · 4 · −5 · +½',
      '6 · 5 · −5 · +½',
      '7 · 5 · −5 · +½'
    ],
    ans: 2,
    hints: [
      'Recall the allowed quantum number rules: n = 1, 2, 3, …; l = 0, 1, …, n − 1; m_l = −l, …, +l; and m_s = ±½.',
      'Check each row’s magnetic quantum number m_l against its secondary (azimuthal) quantum number l: we must have |m_l| ≤ l.',
      'In row (iii), l = 4 allows m_l only from −4 to +4, so m_l = −5 is impossible!'
    ],
    exp: 'For an electron, the quantum numbers $(n, l, m_l, m_s)$ must satisfy $n \\ge 1$, $0 \\le l \\le n - 1$, $-l \\le m_l \\le +l$, and $m_s = \\pm\\tfrac{1}{2}$:<br>• (i) $n=3,\\; l=2,\\; |m_l|=2 \\le 2$ — valid.<br>• (ii) $n=4,\\; l=3,\\; |m_l|=3 \\le 3$ — valid.<br>• (iii) $n=5,\\; l=4,\\; m_l=-5 \\implies |m_l| = 5 > l = 4$ — <strong>not available!</strong><br>• (iv) $n=6,\\; l=5,\\; |m_l|=5 \\le 5$ — valid.<br>• (v) $n=7,\\; l=5,\\; |m_l|=5 \\le 5$ — valid.<br><br>Hence row (iii), <strong>5 · 4 · −5 · +½</strong>, is impossible.'
  },
  {
    id: 'MT19-Q5',
    numberLabel: 'Q5',
    year: '19 Batch · September 2020',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q8',
    layoutTag: 'Periodic Table · s-Block Light Metals',
    text: 'Which of the following is false about the light metals (s block elements)?',
    opts: [
      'Their ionization energy is very low',
      'They are hard',
      'They are chemically reactive',
      'They have only 1 or 2 electrons in the outer shell',
      'They form cations very easily'
    ],
    ans: 1,
    hints: [
      'Think of representative s-block light metals in Groups 1 and 2: Li, Na, K, Mg, Ca.',
      'With only 1 or 2 loosely bound outer s electrons, they have low ionization energy, are highly reactive, and easily form +1 or +2 cations.',
      'Remember cutting sodium or potassium metal with a kitchen knife — are s-block light metals hard?'
    ],
    exp: 'The $s$-block light metals (Group 1 alkali metals and Group 2 alkaline-earth metals) have only $1$ or $2$ valence electrons, very low ionization energies, high chemical reactivity, and readily lose electrons to form cations ($\\text{M}^+,\\; \\text{M}^{2+}$).<br><br>Because they contribute few delocalized bonding electrons per atom and have large atomic radii, their metallic bonds are relatively weak, making them <em>soft</em> and low-melting — so <strong>They are hard</strong> is false.'
  },
  {
    id: 'MT19-Q6',
    numberLabel: 'Q6',
    year: '19 Batch · September 2020',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q8',
    layoutTag: 'Atomic Nuclei & Isotopes',
    text: 'Which of the following is/are correct about the nuclei of the atoms?',
    opts: [
      'Every nucleus of an element contains equal number of neutrons and protons',
      'Every nucleus of an element contains the same number of neutrons as all others of that element, but the number of protons may differ',
      'Every nucleus of an element contains the same number of protons as all others of that element, but the number of electrons may differ',
      'The number of neutrons in a nucleus differs from isotope to isotope of an element, as do the number of protons',
      'All are incorrect'
    ],
    ans: 4,
    hints: [
      'Read EVERY word of (i)–(iv) carefully — especially which subatomic particles actually reside inside the atomic nucleus!',
      'Statements (i), (ii), and (iv) clearly fail: elements have fixed proton number Z, while neutron number N varies across isotopes (and N ≠ Z in general).',
      'Inspect (iii) closely: it says “the number of electrons may differ” — but atomic nuclei contain only protons and neutrons, NEVER electrons!'
    ],
    exp: 'Check each statement about <em>atomic nuclei</em>:<br>• <strong>(i) Incorrect:</strong> Neutrons need not equal protons (e.g., $^1\\text{H}$ has $0$ neutrons; $^{238}_{92}\\text{U}$ has $146$ neutrons and $92$ protons).<br>• <strong>(ii) Incorrect:</strong> Reversed — all nuclei of an element have the same number of <em>protons</em> ($Z$), while the number of <em>neutrons</em> ($N$) may differ.<br>• <strong>(iii) Incorrect:</strong> Atomic nuclei contain only protons and neutrons — they do <em>not</em> contain electrons (isotopes of an element differ in neutron count, not nuclear electrons).<br>• <strong>(iv) Incorrect:</strong> Isotopes of an element differ in neutron count, <em>not</em> proton count ($Z$ is constant).<br><br>Therefore, <strong>All are incorrect</strong>.'
  },
  {
    id: 'MT19-Q7',
    numberLabel: 'Q7',
    year: '19 Batch · September 2020',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q8',
    layoutTag: 'Periodic Table · Groups vs. Quantum Numbers',
    text: 'The elements in a column of the periodic table have the same',
    opts: [
      'Subsidiary quantum number',
      'Magnetic quantum number',
      'Principal quantum number',
      'Spin quantum number',
      'None of the above'
    ],
    ans: 4,
    hints: [
      'Do not confuse a vertical column (group) with a horizontal row (period) of the periodic table.',
      'Moving down a column increases the outermost shell’s principal quantum number n (e.g., 2s¹, 3s¹, 4s¹), so (iii) is false.',
      'What defines elements in a column (group) is having the same number of valence electrons (and even the outermost subshell l fails for Group 18: He is 1s² with l = 0 while Ne–Rn end in np⁶ with l = 1).'
    ],
    exp: 'Elements in a vertical <strong>column (group)</strong> of the periodic table share the same <em>number of valence electrons</em> (and similar chemical properties), not a single quantum number:<br>• <strong>Principal ($n$):</strong> increases down a column (elements in a <em>row/period</em> share the same valence $n$).<br>• <strong>Subsidiary ($l$), Magnetic ($m_l$), Spin ($m_s$):</strong> multi-electron atoms contain electrons spanning many values of $l, m_l, m_s$, and even considering only the outermost subshell, Group 18 mixes He ($1s^2,\\; l=0$) with Ne–Rn ($np^6,\\; l=1$).<br><br>Hence <strong>None of the above</strong>.'
  },
  {
    id: 'MT19-Q8',
    numberLabel: 'Q8',
    year: '19 Batch · September 2020',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q8',
    layoutTag: 'Primary Bonding · Electron Configuration',
    givenData: ['Element X: $1s^2\\;2s^2\\;2p^6\\;3s^2$'],
    text: 'The electron configuration of an element X is $1s^2\\;2s^2\\;2p^6\\;3s^2$. What is the type of possible bond between atoms of element X?',
    opts: [
      'Van der Waal’s bond',
      'Hydrogen bond',
      'Ionic bond',
      'Metallic bond',
      'Covalent bond'
    ],
    ans: 3,
    hints: [
      'Sum the electrons to identify element X: 2 + 2 + 6 + 2 = 12 → Magnesium (Mg, Group 2).',
      'Element X is an electropositive alkaline-earth metal with 2 loosely held valence electrons in its outer 3s shell.',
      'Identical metal atoms bond together by sharing delocalized valence electrons across a lattice of positive ion cores.'
    ],
    exp: 'Counting electrons gives $Z = 2 + 2 + 6 + 2 = 12$, so element X is <strong>magnesium ($\\text{Mg}$)</strong>, a Group 2 alkaline-earth metal with two loosely held $3s^2$ valence electrons. Identical Mg atoms bond by releasing their valence electrons into a delocalized electron sea surrounding $\\text{Mg}^{2+}$ ion cores — a <strong>Metallic bond</strong>.'
  },

  // ============================================================================
  // QUESTIONS 9–14 · BAND THEORY, FERMI–DIRAC STATISTICS & SEMICONDUCTORS
  // ============================================================================
  {
    id: 'MT19-Q9',
    numberLabel: 'Q9',
    year: '19 Batch · September 2020',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q9–Q14',
    layoutTag: 'Band Theory · Conduction Band of Mg',
    givenData: ['Element X (from Q8): $1s^2\\;2s^2\\;2p^6\\;3s^2$ (Mg)'],
    text: 'The conduction band of element X in Question 8 is',
    opts: ['1s', '2s', '2p', '3s', '3p'],
    ans: 4,
    hints: [
      'Element X from Q8 is Mg (1s² 2s² 2p⁶ 3s²), whose 3s atomic subshell is completely filled with 2 electrons per atom.',
      'In solid magnesium, the filled 3s orbitals broaden into a completely filled 3s valence band — which alone could not conduct unless it overlapped an empty upper band.',
      'Which unoccupied subshell lies immediately above 3s and overlaps it to act as the conduction band of Mg?'
    ],
    exp: 'In element X ($\\text{Mg}: 1s^2\\,2s^2\\,2p^6\\,3s^2$), the $1s$, $2s$, and $2p$ bands are deep core bands and the $3s$ band is a completely filled <em>valence band</em> ($2N$ electrons in $2N$ states). Solid magnesium conducts electricity because the adjacent empty <strong>3p</strong> band overlaps in energy with the filled $3s$ band, allowing electrons to enter empty states in the <strong>3p</strong> <strong>conduction band</strong>.'
  },
  {
    id: 'MT19-Q10',
    numberLabel: 'Q10',
    year: '19 Batch · September 2020',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q9–Q14',
    layoutTag: 'Band Theory · Energy States in 2p Band',
    givenData: ['Element X (from Q8): $1s^2\\;2s^2\\;2p^6\\;3s^2$', 'Number of atoms $= N$'],
    text: 'Give the number of energy states within the 2p band of element X in Question 8, if the number of atoms present is N',
    opts: ['N', '2N', '3N', '6N', '9N'],
    ans: 3,
    hints: [
      'A p subshell (l = 1) has 2l + 1 = 3 orbitals (2p_x, 2p_y, 2p_z) per atom.',
      'By the Pauli exclusion principle, each spatial orbital provides 2 electron spin states (m_s = +½ and −½).',
      'Multiply 3 orbitals × 2 spin states per orbital × N atoms = 6N energy states.'
    ],
    exp: 'Each atom contributes $2l + 1 = 3$ spatial orbitals ($2p_x, 2p_y, 2p_z$) to the $2p$ band, and each orbital accommodates $2$ opposite-spin electron states ($m_s = \\pm\\tfrac{1}{2}$). Across $N$ atoms, the total number of electron energy states in the $2p$ band is:<br>$$N \\times (2l + 1) \\times 2 = N \\times 3 \\times 2 = \\mathbf{6N}$$Thus there are <strong>6N</strong> energy states in the $2p$ band.'
  },
  {
    id: 'MT19-Q11',
    numberLabel: 'Q11',
    year: '19 Batch · September 2020',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q9–Q14',
    layoutTag: 'Fermi–Dirac Probability · E = Ef',
    givenData: [
      'Fermi function $\\to \\{\\exp[(E - E_f)/kT] + 1\\}^{-1}$',
      'Printed constant: $k = 8.314\\text{ J/mol/K}$',
      '$E = E_f$, $T = 0\\text{ K}$'
    ],
    text: 'The probability that an electron occupies the fermi level at 0K is\nFermi function $\\to \\{\\exp[(E - E_f)/kT] + 1\\}^{-1}$; $k = 8.314\\text{ J/mol/K}$',
    opts: ['0', '0.25', '0.5', '0.75', '1'],
    ans: 2,
    hints: [
      'At the Fermi level, the energy equals the Fermi energy: E = E_f, so the numerator E − E_f is strictly zero.',
      'Evaluate the Fermi–Dirac probability f(E_f, T) = {exp[(E_f − E_f)/kT] + 1}⁻¹ as T → 0⁺.',
      'For every T > 0, (E_f − E_f)/kT = 0, so exp(0) = 1 and f(E_f) = (1 + 1)⁻¹ = 0.5.'
    ],
    exp: 'Setting $E = E_f$ in the Fermi–Dirac distribution and taking the $T \\to 0^+$ limit:<br>$$f(E_f) = \\lim_{T \\to 0^+} \\frac{1}{\\exp\\!\\left(\\frac{E_f - E_f}{kT}\\right) + 1} = \\frac{1}{e^0 + 1} = \\frac{1}{2} = \\mathbf{0.5}$$Thus the occupation probability right at the Fermi level is <strong>0.5</strong> (contrasting with $f(E) = 1$ for $E < E_f$ in Q12).<br><br><em>(Note: Strictly at $T = 0$, $0/0$ is indeterminate and some texts draw the step edge as filled up to $E_f$, while the printed $k = 8.314\\text{ J/mol/K}$ is the gas constant $R$ rather than Boltzmann’s constant $k_B = 1.38 \\times 10^{-23}\\text{ J/K}$ — though the constant cancels out when $E = E_f$.)</em>'
  },
  {
    id: 'MT19-Q12',
    numberLabel: 'Q12',
    year: '19 Batch · September 2020',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q9–Q14',
    layoutTag: 'Fermi–Dirac Probability · E < Ef at 0 K',
    givenData: ['$E < E_f$', '$T = 0\\text{ K}$'],
    text: 'The probability that an electron occupies an energy level lower than the fermi level at 0K is',
    opts: ['0', '0.25', '0.5', '0.75', '1'],
    ans: 4,
    hints: [
      'Substitute E < E_f into the Fermi–Dirac function f(E) = {exp[(E − E_f)/kT] + 1}⁻¹.',
      'Because E − E_f is negative, as T → 0⁺ the exponent (E − E_f)/(kT) approaches −∞.',
      'Since exp(−∞) = 0, the probability approaches (0 + 1)⁻¹ = 1 (all states below E_f are 100% filled at 0 K).'
    ],
    exp: 'For any energy level below the Fermi level ($E < E_f$), $E - E_f < 0$. As $T \\to 0^+$, the exponent $\\frac{E - E_f}{kT} \\to -\\infty$, so $\\exp[(E - E_f)/kT] \\to 0$:<br>$$f(E < E_f) = \\frac{1}{0 + 1} = \\mathbf{1}$$At absolute zero ($0\\text{ K}$), every energy state below the Fermi level is occupied with certainty (probability <strong>1</strong>).'
  },
  {
    id: 'MT19-Q13',
    numberLabel: 'Q13',
    year: '19 Batch · September 2020',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q9–Q14',
    layoutTag: 'Band Theory · Valence Band Definition',
    text: 'The highest energy band that is occupied by electrons at 0K is called the',
    opts: [
      'Conduction band',
      'Forbidden band',
      'Fermi band',
      'Valence band',
      'Both (i) and (iv) are correct'
    ],
    ans: 3,
    hints: [
      'Recall the textbook definition of the valence band vs. conduction band at absolute zero (0 K).',
      'At 0 K, electrons fill the lowest available energy bands up to E_F; in semiconductors and insulators, the conduction band is completely empty at 0 K.',
      'By definition, the highest energy band occupied by electrons at 0 K is the valence band.'
    ],
    exp: 'By standard band-theory definition, the <strong>Valence band</strong> is the highest range of electron energies occupied by electrons at absolute zero ($0\\text{ K}$). In semiconductors and insulators at $0\\text{ K}$, the conduction band above the forbidden gap is completely empty (whereas at $T > 0\\text{ K}$ thermal excitation promotes electrons into it).'
  },
  {
    id: 'MT19-Q14',
    numberLabel: 'Q14',
    year: '19 Batch · September 2020',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q9–Q14',
    layoutTag: 'Extrinsic Semiconductors · n-Type Fermi Level',
    givenData: ['Host: Si (Group 14, tetravalent)', 'Dopant: Sb (Group 15, pentavalent donor)'],
    text: 'An extrinsic semiconductor is made by doping Si with Sb (pentavalent). Fermi level of this extrinsic semi-conductor will be',
    opts: [
      'at the middle of the energy gap between valence band and conduction band',
      'within the energy gap between valence band and conduction band and closer to the valence band',
      'within the energy gap between valence band and conduction band and closer to the conduction band',
      'at the top of the valence band',
      'at the middle of the conduction band'
    ],
    ans: 2,
    hints: [
      'Determine the semiconductor type: pentavalent Sb (5 valence electrons) donates an extra electron to tetravalent Si → n-type semiconductor.',
      'In an intrinsic semiconductor, E_F lies near the middle of the band gap; adding donor electrons increases the electron concentration in the conduction band.',
      'Raising the probability of electron occupation near the conduction band shifts E_F upward into the upper half of the band gap.'
    ],
    exp: 'Doping tetravalent silicon ($\\text{Si}$) with pentavalent antimony ($\\text{Sb}$, Group 15) creates an <strong>$n$-type extrinsic semiconductor</strong> with donor energy levels just below the conduction band edge. Because donor electrons substantially increase conduction-band electron occupancy, the Fermi level $E_F$ shifts upward from mid-gap to sit <strong>within the energy gap between valence band and conduction band and closer to the conduction band</strong>.'
  },

  // ============================================================================
  // QUESTION 15 · FUNCTIONAL PROPERTIES (PIEZOELECTRICITY)
  // ============================================================================
  {
    id: 'MT19-Q15',
    numberLabel: 'Q15',
    year: '19 Batch · September 2020',
    unit: 'Functional Properties',
    section: 'Multiple Choice · Q15',
    layoutTag: 'Piezoelectricity · Quartz',
    text: 'Quartz is a piezoelectric material. Quartz can, therefore',
    opts: [
      'convert mechanical stresses into electrical signals',
      'convert electrical signals into ultrasound',
      'be used to produce x-rays',
      'Only (i) and (ii) correct',
      'Only (i) and (iii) correct'
    ],
    ans: 3,
    hints: [
      'Piezoelectric materials exhibit two reversible electromechanical effects: direct and converse (inverse).',
      'Direct effect: applied mechanical stress produces an electrical voltage (i). Converse effect: alternating voltage drives high-frequency mechanical vibrations such as ultrasound (ii).',
      'X-rays are produced by decelerating high-energy electrons at a metal anode in an X-ray tube — not by piezoelectricity.'
    ],
    exp: 'Crystalline quartz ($\\alpha\\text{-SiO}_2$) lacks a center of symmetry and exhibits both reversible piezoelectric effects:<br>• <strong>(i) Direct piezoelectric effect:</strong> converts mechanical stresses into electrical signals (pressure/force sensors).<br>• <strong>(ii) Converse piezoelectric effect:</strong> converts high-frequency AC electrical signals into mechanical vibrations / <strong>ultrasound</strong> (ultrasonic transducers).<br>• <strong>(iii) Incorrect:</strong> X-rays are generated in vacuum X-ray tubes by high-energy electrons striking a metallic target, not by piezoelectric crystals.<br><br>Hence <strong>Only (i) and (ii) correct</strong>.'
  },

  // ============================================================================
  // QUESTIONS 16–25 · MECHANICAL PROPERTIES (HARDNESS, FIGURE 1 & WORK HARDENING)
  // ============================================================================
  {
    id: 'MT19-Q16',
    numberLabel: 'Q16',
    year: '19 Batch · September 2020',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q16',
    layoutTag: 'Brinell Hardness · Indentation Depth',
    givenData: ['Same test load $P$ and indenter diameter $D$', 'Indentation depth $h_B = 0.50\\,h_A$'],
    text: 'Two metals A and B were tested for Brinell hardness under similar conditions. The depth of indentation in B was found to be 50% of that in A. What can be deduced about the Brinell hardness values of these two metals?',
    opts: [
      'Brinell hardness value of A is double that of B',
      'Brinell hardness value of B is double that of A',
      'Brinell hardness value of A is four-times that of B',
      'Brinell hardness value of B is four-times that of A',
      'None of the above is correct'
    ],
    ans: 1,
    hints: [
      'A shallower indentation under the same load means metal B is harder than metal A — immediately ruling out (i) and (iii).',
      'Recall the Brinell hardness formula: HB = P / A, where A is the curved surface area of the spherical cap indentation.',
      'For a spherical ball of diameter D and indentation depth h, the spherical-cap area is exactly A = π D h (linear in h, not quadratic!).'
    ],
    exp: 'The Brinell hardness number ($\\text{HB}$) is the applied load $P$ divided by the curved surface area $A$ of the spherical-cap indentation. For a ball of diameter $D$ penetrating to depth $h$, Archimedes’ spherical-cap formula gives $A = \\pi D h$:<br>$$\\text{HB} = \\frac{P}{\\pi D h} \\propto \\frac{1}{h}$$Under identical load $P$ and ball diameter $D$, substituting $h_B = 0.5\\,h_A$ yields:<br>$$\\frac{\\text{HB}_B}{\\text{HB}_A} = \\frac{h_A}{h_B} = \\frac{h_A}{0.5\\,h_A} = 2 \\implies \\text{HB}_B = 2\\,\\text{HB}_A$$Therefore, <strong>Brinell hardness value of B is double that of A</strong>.'
  },
  {
    id: 'MT19-Q17',
    numberLabel: 'Q17',
    year: '19 Batch · September 2020',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q17–Q24 (Fig. 1)',
    layoutTag: 'Fig. 1 (1/8) · Brittleness',
    sharedGroupId: 'mt19_fig1',
    sharedTitle: 'Questions 17–24 · Figure 1 Stress–Strain Curves',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt19-fig1',
    diagramLabel: 'Figure 1 · Stress vs. Strain Curves',
    diagramAlt:
      'Stress versus strain graph showing curves for High Carbon Steel, Medium Carbon Steel, Low Carbon Steel, Cast Iron, and Plastic, each terminating in a fracture cross.',
    text: 'In Figure 1, which material/s is/are significantly brittle?',
    opts: [
      'High carbon steel',
      'Medium carbon steel',
      'Low carbon steel',
      'Cast iron',
      'Both (i) and (iv)'
    ],
    ans: 4,
    hints: [
      'Brittle materials fracture at small total strain with little or no plastic deformation prior to failure.',
      'Check which curves in Figure 1 terminate earliest (smallest horizontal strain at the fracture × mark).',
      'Both High Carbon Steel and Cast Iron fracture with very small plastic strain, whereas Medium/Low Carbon Steel and Plastic deform extensively.'
    ],
    exp: 'A <strong>brittle</strong> material fractures after very little plastic deformation (small strain to fracture). In Figure 1, both <strong>High carbon steel</strong> (i) and <strong>Cast iron</strong> (iv) fail at small strains without significant necking or plastic flow, whereas medium carbon steel, low carbon steel, and plastic exhibit large plastic strain. Hence <strong>Both (i) and (iv)</strong>.'
  },
  {
    id: 'MT19-Q18',
    numberLabel: 'Q18',
    year: '19 Batch · September 2020',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q17–Q24 (Fig. 1)',
    layoutTag: 'Fig. 1 (2/8) · Stiffness (Young’s Modulus)',
    sharedGroupId: 'mt19_fig1',
    sharedTitle: 'Questions 17–24 · Figure 1 Stress–Strain Curves',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt19-fig1',
    diagramLabel: 'Figure 1 · Stress vs. Strain Curves',
    diagramAlt:
      'Stress versus strain graph showing High, Medium, and Low Carbon Steel sharing an identical steep initial linear slope, Cast Iron with a moderate initial slope, and Plastic with the lowest slope.',
    text: 'Which of the following is/are correct regarding the stiffness of the materials given in Figure 1?',
    opts: [
      'Medium carbon steel and Low carbon steel have equal values',
      'High carbon steel has the greatest stiffness than all others',
      'Cast iron is stiffer than plastic',
      'Low carbon steel is less stiff than cast iron',
      'Both (i) and (iii)'
    ],
    ans: 4,
    hints: [
      'Stiffness is measured by Young’s modulus E — the initial linear elastic slope of the stress–strain curve from the origin (NOT the maximum height!).',
      'Look closely at the origin of Figure 1: High, Medium, and Low Carbon Steel all lie on the exact same straight initial line, so they share equal stiffness!',
      'Comparing the lower curves, Cast Iron rises more steeply from the origin than Plastic, so Cast Iron is stiffer than Plastic.'
    ],
    exp: '<strong>Stiffness</strong> is given by Young’s modulus $E = \\Delta\\sigma / \\Delta\\varepsilon$ (initial elastic slope from the origin):<br>• <strong>(i) Correct:</strong> High, Medium, and Low Carbon Steel all share the exact same initial linear elastic slope ($E \\approx 205\\text{ GPa}$), so Medium and Low carbon steel have equal stiffness.<br>• <strong>(ii) Incorrect:</strong> High carbon steel is the <em>strongest</em>, not stiffer than Medium or Low carbon steel.<br>• <strong>(iii) Correct:</strong> Cast iron has a steeper initial slope than plastic.<br>• <strong>(iv) Incorrect:</strong> Low carbon steel has a steeper initial slope than cast iron.<br><br>Hence <strong>Both (i) and (iii)</strong>.'
  },
  {
    id: 'MT19-Q19',
    numberLabel: 'Q19',
    year: '19 Batch · September 2020',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q17–Q24 (Fig. 1)',
    layoutTag: 'Fig. 1 (3/8) · Concrete Reinforcement Bars',
    sharedGroupId: 'mt19_fig1',
    sharedTitle: 'Questions 17–24 · Figure 1 Stress–Strain Curves',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt19-fig1',
    diagramLabel: 'Figure 1 · Stress vs. Strain Curves',
    diagramAlt:
      'Stress versus strain graph showing Low Carbon Steel combining high steel stiffness, a clear yield plateau, good tensile strength, and the greatest ductility.',
    text: 'Which of the materials in Figure 1 is the most suitable one to be used as the reinforcement bars in concrete?',
    opts: [
      'High carbon steel',
      'Medium carbon steel',
      'Low carbon steel',
      'Cast iron',
      'Plastic'
    ],
    ans: 2,
    hints: [
      'Reinforcement bars (rebar) must supply tensile strength to concrete while providing high ductility (yielding noticeably before collapse), easy bending, and good weldability.',
      'Brittle materials (high carbon steel, cast iron) can snap suddenly without warning; plastic lacks stiffness and tensile strength.',
      'Mild steel (low carbon steel, ≤ 0.25 wt% C) is the standard engineering choice for reinforced concrete bars.'
    ],
    exp: 'Concrete reinforcement bars (rebar) require high stiffness, reliable tensile strength, easy on-site bending/weldability, and <strong>high ductility</strong> so structures undergo visible yielding and warning deformation rather than sudden brittle collapse. <strong>Low carbon steel</strong> (mild steel, $\\le 0.25\\text{ wt\\% C}$) provides high stiffness ($E \\approx 205\\text{ GPa}$), a clear yield point, and the greatest ductility on Figure 1, making it the most suitable choice.'
  },
  {
    id: 'MT19-Q20',
    numberLabel: 'Q20',
    year: '19 Batch · September 2020',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q17–Q24 (Fig. 1)',
    layoutTag: 'Fig. 1 (4/8) · Strength (Peak Stress)',
    sharedGroupId: 'mt19_fig1',
    sharedTitle: 'Questions 17–24 · Figure 1 Stress–Strain Curves',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt19-fig1',
    diagramLabel: 'Figure 1 · Stress vs. Strain Curves',
    diagramAlt: 'Stress versus strain graph showing High Carbon Steel reaching the highest peak stress.',
    text: 'In Figure 1, which material is the strongest?',
    opts: [
      'High carbon steel',
      'Medium carbon steel',
      'Low carbon steel',
      'Cast iron',
      'Plastic'
    ],
    ans: 0,
    hints: [
      'Strength corresponds to the maximum stress reached along the vertical Stress axis (ultimate tensile strength).',
      'Scan vertically to find the highest peak on Figure 1.',
      'High carbon steel reaches the top-most stress level before fracturing.'
    ],
    exp: 'Tensile <strong>strength</strong> is represented by the maximum stress ($\\sigma_{\\max}$) attained on the vertical axis. In Figure 1, <strong>High carbon steel</strong> climbs to the highest stress level of all five curves, making it the strongest material.'
  },
  {
    id: 'MT19-Q21',
    numberLabel: 'Q21',
    year: '19 Batch · September 2020',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q17–Q24 (Fig. 1)',
    layoutTag: 'Fig. 1 (5/8) · Ductility (Fracture Strain)',
    sharedGroupId: 'mt19_fig1',
    sharedTitle: 'Questions 17–24 · Figure 1 Stress–Strain Curves',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt19-fig1',
    diagramLabel: 'Figure 1 · Stress vs. Strain Curves',
    diagramAlt: 'Stress versus strain graph showing Low Carbon Steel extending farthest right along the Strain axis before fracture.',
    text: 'In Figure 1, which material has the greatest ductility?',
    opts: [
      'High carbon steel',
      'Medium carbon steel',
      'Low carbon steel',
      'Cast iron',
      'Plastic'
    ],
    ans: 2,
    hints: [
      'Ductility quantifies how much plastic strain a material sustains prior to fracture (% elongation at failure).',
      'Compare the horizontal (Strain) position of the five fracture × marks in Figure 1.',
      'Look closely at the rightmost × mark: Low carbon steel extends farthest along the Strain axis.'
    ],
    exp: '<strong>Ductility</strong> is measured by the total plastic strain at fracture along the horizontal Strain axis ($\\text{\\%EL} = \\varepsilon_f \\times 100\\%$). In Figure 1, the fracture cross ($\\times$) for <strong>Low carbon steel</strong> lies farthest to the right, indicating the greatest ductility.'
  },
  {
    id: 'MT19-Q22',
    numberLabel: 'Q22',
    year: '19 Batch · September 2020',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q17–Q24 (Fig. 1)',
    layoutTag: 'Fig. 1 (6/8) · Toughness (Area Under Curve)',
    sharedGroupId: 'mt19_fig1',
    sharedTitle: 'Questions 17–24 · Figure 1 Stress–Strain Curves',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt19-fig1',
    diagramLabel: 'Figure 1 · Stress vs. Strain Curves',
    diagramAlt:
      'Stress versus strain graph showing Medium Carbon Steel enclosing the largest total area beneath its curve due to high strength combined with large fracture strain.',
    text: 'In Figure 1, which material has the greatest toughness?',
    opts: [
      'High carbon steel',
      'Medium carbon steel',
      'Low carbon steel',
      'Cast iron',
      'Plastic'
    ],
    ans: 1,
    hints: [
      'Toughness is the total energy absorbed per unit volume before fracture — geometrically, the TOTAL AREA under the stress–strain curve.',
      'High carbon steel is strong but fails at very small strain (small area); plastic is ductile but has very low stress (small area).',
      'Compare the areas under Medium Carbon Steel vs. Low Carbon Steel: Medium Carbon Steel sits substantially higher in stress across almost the entire strain span!'
    ],
    exp: '<strong>Toughness</strong> equals the energy absorbed per unit volume up to fracture, i.e., the area under the stress–strain curve ($U_T = \\int_0^{\\varepsilon_f} \\sigma\\,d\\varepsilon$).<br><br>In Figure 1, <strong>Medium carbon steel</strong> sustains substantially higher stress than Low carbon steel across nearly the entire strain range (fracturing just slightly left of Low carbon steel), giving it the optimal balance of strength and ductility and the <strong>largest enclosed area</strong> under its curve.'
  },
  {
    id: 'MT19-Q23',
    numberLabel: 'Q23',
    year: '19 Batch · September 2020',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q17–Q24 (Fig. 1)',
    layoutTag: 'Fig. 1 (7/8) · Percentage Reduction in Area',
    sharedGroupId: 'mt19_fig1',
    sharedTitle: 'Questions 17–24 · Figure 1 Stress–Strain Curves',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt19-fig1',
    diagramLabel: 'Figure 1 · Stress vs. Strain Curves',
    diagramAlt: 'Stress versus strain graph showing Low Carbon Steel with the greatest ductility and post-UTS necking strain.',
    text: 'In Figure 1, percentage reduction in area would be the greatest in',
    opts: [
      'High carbon steel',
      'Medium carbon steel',
      'Low carbon steel',
      'Cast iron',
      'Plastic'
    ],
    ans: 2,
    hints: [
      'Recall the two standard quantitative measures of ductility in a tensile test: percentage elongation (%EL) and percentage reduction in area (%RA).',
      'During ductile necking (past the UTS peak), a specimen’s cross-sectional area shrinks dramatically before cup-and-cone fracture.',
      'Which material in Figure 1 is the most ductile and shows the largest fracture strain and necking region?'
    ],
    exp: '<strong>Percentage reduction in area</strong> ($\\text{\\%RA} = \\frac{A_0 - A_f}{A_0} \\times 100\\%$) is a direct measure of <strong>ductility</strong> and localized necking prior to fracture. In Figure 1, <strong>Low carbon steel</strong> exhibits the greatest elongation to fracture and most pronounced post-UTS necking drop, so its percentage reduction in area is the greatest.'
  },
  {
    id: 'MT19-Q24',
    numberLabel: 'Q24',
    year: '19 Batch · September 2020',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q17–Q24 (Fig. 1)',
    layoutTag: 'Fig. 1 (8/8) · Ferrous Alloys Carbon Content',
    sharedGroupId: 'mt19_fig1',
    sharedTitle: 'Questions 17–24 · Figure 1 Stress–Strain Curves',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt19-fig1',
    diagramLabel: 'Figure 1 · Stress vs. Strain Curves',
    diagramAlt: 'Stress versus strain graph comparing High/Medium/Low Carbon Steel and Cast Iron (ferrous metals) plus Plastic.',
    text: 'Which of the metals in Figure 1 contains more carbon than the others?',
    opts: [
      'High carbon steel',
      'Medium carbon steel',
      'Low carbon steel',
      'Cast iron',
      'Plastic'
    ],
    ans: 3,
    hints: [
      'First note the question specifically asks “Which of the METALS” — ruling out Plastic (an organic polymer).',
      'Do not be fooled by the word “High” in “High carbon steel”! Recall the Fe–C phase diagram boundary between steels and cast irons.',
      'Steels contain < 2.1 wt% C (high carbon steel ≈ 0.6–1.4 wt% C), whereas cast irons contain > 2.1 wt% C (typically 2.1–4.5 wt% C).'
    ],
    exp: 'On the iron–carbon ($\\text{Fe–C}$) classification:<br>• <strong>Low carbon steel:</strong> $< 0.25\\text{ wt\\% C}$<br>• <strong>Medium carbon steel:</strong> $0.25\\text{–}0.60\\text{ wt\\% C}$<br>• <strong>High carbon steel:</strong> $0.60\\text{–}1.4\\text{ wt\\% C}$ (all steels have $< 2.14\\text{ wt\\% C}$)<br>• <strong>Cast iron:</strong> $2.14\\text{–}4.5\\text{ wt\\% C}$ (typically $3\\text{–}4\\text{ wt\\% C}$)<br><br>Excluding Plastic (a non-metallic polymer), the metal containing the most carbon is <strong>Cast iron</strong>.'
  },
  {
    id: 'MT19-Q25',
    numberLabel: 'Q25',
    year: '19 Batch · September 2020',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q25',
    layoutTag: 'Strain Hardening · Yielding to Necking',
    text: 'During tensile test of metals, after yielding, the gradient of the stress-strain curve continues to decrease up to the necking point. It is an indication that',
    opts: [
      'the material is becoming stronger',
      'the material is becoming harder',
      'the material is becoming stiffer',
      'All (i), (ii) and (iii) are correct',
      'Only (i) and (ii) are correct'
    ],
    ans: 4,
    hints: [
      'Between yielding and the necking point (UTS), the slope dσ/dε decreases toward zero yet remains POSITIVE — meaning the required flow stress σ is still rising.',
      'This rise in flow stress during plastic deformation is strain hardening (work hardening): dislocation tangling makes the metal both stronger and harder.',
      'Does plastic deformation / work hardening increase a metal’s stiffness (Young’s modulus E)? No — E depends on interatomic bonding and stays unchanged!'
    ],
    exp: 'Between yielding and the necking point (UTS), the slope $d\\sigma / d\\varepsilon$ decreases gradually toward zero while remaining <em>positive</em>, meaning the stress required for further plastic deformation increases due to <strong>strain hardening (work hardening)</strong>:<br>• <strong>(i) Correct:</strong> Dislocation multiplication and tangling raise the flow/yield stress, so the metal becomes <strong>stronger</strong>.<br>• <strong>(ii) Correct:</strong> Resistance to localized plastic indentation rises in tandem with strength, so the metal becomes <strong>harder</strong>.<br>• <strong>(iii) Incorrect:</strong> <strong>Stiffness</strong> (Young’s modulus $E$) is governed by interatomic bond forces and does <em>not</em> increase during plastic strain hardening (nor could a decreasing tangent slope indicate greater stiffness).<br><br>Hence <strong>Only (i) and (ii) are correct</strong>.'
  },

  // ============================================================================
  // QUESTIONS 26–35 · NUCLEAR PHYSICS, RADIOACTIVITY & NUCLEAR ENERGY
  // ============================================================================
  {
    id: 'MT19-Q26',
    numberLabel: 'Q26',
    year: '19 Batch · September 2020',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q26–Q35 (Nuclear Physics)',
    layoutTag: 'Nuclear · Half-Life & Decay Constant',
    givenData: ['Half-life $t_{1/2} = 3\\text{ years}$'],
    text: 'A radioactive isotope has a half-life of 3 years. What is the radioactive decay constant of the isotope?',
    opts: ['0.13/year', '0.23/year', '0.26/year', '0.46/year', '2/year'],
    ans: 1,
    hints: [
      'Recall the first-order radioactive decay relation between half-life t_{1/2} and decay constant λ.',
      'From N(t) = N₀ exp(−λt), setting N(t_{1/2}) = N₀/2 yields λ = ln(2) / t_{1/2} ≈ 0.693 / t_{1/2}.',
      'Compute 0.693 / 3 years ≈ 0.231/year.'
    ],
    exp: 'The radioactive decay constant $\\lambda$ is related to half-life $t_{1/2}$ by:<br>$$\\lambda = \\frac{\\ln 2}{t_{1/2}} = \\frac{0.6931}{3\\text{ year}} \\approx 0.231\\text{ year}^{-1}$$Rounding to two decimal places gives <strong>0.23/year</strong>.'
  },
  {
    id: 'MT19-Q27',
    numberLabel: 'Q27',
    year: '19 Batch · September 2020',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q26–Q35 (Nuclear Physics)',
    layoutTag: 'Nuclear · Activity After Multiple Half-Lives',
    givenData: ['Half-life from Q26: $t_{1/2} = 3\\text{ years}$', 'Elapsed time $t = 12\\text{ years}$'],
    text: 'What will be the approximate activity of this isotope (in Q26) after 12 years?',
    opts: [
      '50% of the original activity',
      '25% of the original activity',
      '13% of the original activity',
      '6% of the original activity',
      '3% of the original activity'
    ],
    ans: 3,
    hints: [
      'Find how many half-lives pass in 12 years: n = t / t_{1/2} = 12 / 3 = 4 half-lives.',
      'Each half-life cuts the activity in half: A / A₀ = (1/2)ⁿ.',
      'Evaluate (1/2)⁴ = 1/16 = 0.0625 = 6.25% ≈ 6%.'
    ],
    exp: 'Over $t = 12\\text{ years}$ with $t_{1/2} = 3\\text{ years}$, the number of elapsed half-lives is $n = \\frac{12}{3} = 4$. The remaining activity is:<br>$$\\frac{A}{A_0} = \\left(\\frac{1}{2}\\right)^n = \\left(\\frac{1}{2}\\right)^4 = \\frac{1}{16} = 0.0625 = 6.25\\% \\approx \\mathbf{6\\%}$$Hence <strong>6% of the original activity</strong>.'
  },
  {
    id: 'MT19-Q28',
    numberLabel: 'Q28',
    year: '19 Batch · September 2020',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q26–Q35 (Nuclear Physics)',
    layoutTag: 'Nuclear · Alpha Decay Balance',
    givenData: ['Parent: $^{210}_{84}\\text{Po}$', 'Daughter: $^{206}_{82}\\text{Pb}$'],
    text: 'Po-210 achieves stability in a single step by emitting a type of radiation and become Pb-206. Identify the emitted radiation.',
    opts: ['$\\alpha$', '$\\beta$', '$\\gamma$', '$\\delta$', '$\\omega$'],
    ans: 0,
    hints: [
      'Compare the mass numbers of Polonium-210 and Lead-206: ΔA = 210 − 206 = 4.',
      'Compare their atomic numbers: Polonium has Z = 84 and Lead has Z = 82, so ΔZ = 2.',
      'A particle with mass number 4 and atomic number 2 (⁴₂He nucleus) is an alpha (α) particle.'
    ],
    exp: 'Balancing nucleon (mass) number $A$ and atomic (proton) number $Z$:<br>$$^{210}_{84}\\text{Po} \\longrightarrow {}^{206}_{82}\\text{Pb} + {}^{4}_{2}\\text{He}\\;(\\alpha)$$Because $\\Delta A = 4$ and $\\Delta Z = 2$, the emitted radiation is an <strong>$\\alpha$</strong> particle.'
  },
  {
    id: 'MT19-Q29',
    numberLabel: 'Q29',
    year: '19 Batch · September 2020',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q26–Q35 (Nuclear Physics)',
    layoutTag: 'Nuclear · Radiation Attenuation in Concrete',
    givenData: ['Linear absorption coefficient $\\mu = 0.035\\text{ cm}^{-1}$', 'Wall thickness $x = 200\\text{ cm}$'],
    text: 'The linear absorption coefficient of concrete is 0.035/cm. A radioactive source is placed on one side of a concrete wall of thickness 200cm. What will be the intensity of the radiation on the other side of the wall?',
    opts: [
      '0.01% of the source activity',
      '0.1% of the source activity',
      '1% of the source activity',
      '10% of the source activity',
      '100% of the source activity'
    ],
    ans: 1,
    hints: [
      'Use the exponential radiation attenuation law: I = I₀ exp(−μx).',
      'Compute the dimensionless product μx = (0.035 cm⁻¹)(200 cm) = 7.0.',
      'Evaluate exp(−7) ≈ 0.000912, then multiply by 100% to get ≈ 0.091% ≈ 0.1%.'
    ],
    exp: 'By the Beer–Lambert exponential attenuation law for shielding:<br>$$\\frac{I}{I_0} = e^{-\\mu x} = e^{-(0.035\\text{ cm}^{-1})(200\\text{ cm})} = e^{-7} \\approx 9.12 \\times 10^{-4} = 0.0912\\% \\approx \\mathbf{0.1\\%}$$Thus the transmitted intensity is approximately <strong>0.1% of the source activity</strong>.'
  },
  {
    id: 'MT19-Q30',
    numberLabel: 'Q30',
    year: '19 Batch · September 2020',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q26–Q35 (Nuclear Physics)',
    layoutTag: 'Nuclear · Half-Value Layer (HVL)',
    givenData: ['From Q29: $\\mu = 0.035\\text{ cm}^{-1}$', 'Target: reduce transmitted intensity by half'],
    text: 'By what value should the wall thickness be increased to bring down the intensity to half that you found in Q29?',
    opts: ['200 cm', '100 cm', '20 cm', '10 cm', '0.5 m'],
    ans: 2,
    hints: [
      'Because attenuation is exponential, halving ANY intensity requires adding one Half-Value Layer (HVL, x_{1/2}), independent of the initial 200 cm thickness.',
      'Set exp(−μ Δx) = 1/2 → Δx = ln(2) / μ.',
      'Calculate 0.6931 / 0.035 cm⁻¹ ≈ 19.8 cm ≈ 20 cm.'
    ],
    exp: 'To halve the transmitted intensity from $I$ to $I/2$, add one <strong>half-value layer (HVL)</strong> $\\Delta x$:<br>$$e^{-\\mu\\,\\Delta x} = \\frac{1}{2} \\implies \\Delta x = \\frac{\\ln 2}{\\mu} = \\frac{0.6931}{0.035\\text{ cm}^{-1}} \\approx 19.8\\text{ cm} \\approx \\mathbf{20\\text{ cm}}$$Hence the wall thickness must be increased by <strong>20 cm</strong>.'
  },
  {
    id: 'MT19-Q31',
    numberLabel: 'Q31',
    year: '19 Batch · September 2020',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q26–Q35 (Nuclear Physics)',
    layoutTag: 'Nuclear · Beta-Minus Decay Equation',
    givenData: ['Daughter nuclide: $^{41}_{21}\\text{Sc}$', 'Decay mode: $\\beta^-$ ($^{0}_{-1}e^-$)'],
    text: '$^{41}_{21}\\text{Sc}$ nuclide is formed by $\\beta^-$ decay. Which unstable nuclide would have undergone this decay?',
    opts: [
      '$^{41}_{20}\\text{Ca}$',
      '$^{41}_{22}\\text{Ti}$',
      '$^{42}_{19}\\text{K}$',
      '$^{42}_{21}\\text{Sc}$',
      '$^{42}_{20}\\text{Ca}$'
    ],
    ans: 0,
    hints: [
      'In β⁻ decay, a neutron converts into a proton plus an electron (⁰₋₁e⁻) and an antineutrino.',
      'Conservation of mass number A: A_parent = 41 + 0 = 41 (ruling out choices with A = 42).',
      'Conservation of atomic number Z: Z_parent = 21 + (−1) = 20 → Calcium (⁴¹₂₀Ca).'
    ],
    exp: 'Write the nuclear equation for $\\beta^-$ decay producing $^{41}_{21}\\text{Sc}$:<br>$$^{A}_{Z}X \\longrightarrow {}^{41}_{21}\\text{Sc} + {}^{0}_{-1}e^- + \\bar{\\nu}_e$$Balancing mass number and charge gives $A = 41 + 0 = 41$ and $Z = 21 - 1 = 20$ (Calcium). Thus the parent nuclide satisfying the $\\beta^-$ equation is <strong>$^{41}_{20}\\text{Ca}$</strong>.'
  },
  {
    id: 'MT19-Q32',
    numberLabel: 'Q32',
    year: '19 Batch · September 2020',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q26–Q35 (Nuclear Physics)',
    layoutTag: 'Nuclear · U-235 Fission Energy Release',
    givenData: [
      'Reaction: $^{235}\\text{U} + n \\to {}^{148}\\text{La} + {}^{85}\\text{Br} + 3n$',
      'Masses: $\\text{U-235}=235.1\\text{ u}$, $n=1.009\\text{ u}$, $\\text{La-148}=148.0\\text{ u}$, $\\text{Br-85}=84.9\\text{ u}$',
      'Source mass $= 100\\text{ g}$, $c = 3 \\times 10^8\\text{ m/s}$, $N_A = 6.023 \\times 10^{23}$'
    ],
    text: 'When a U-235 (atomic mass 235.1u) nucleus is bombarded with a single neutron (atomic mass 1.009u) is split into La-148 (atomic mass 148.0u) and Br-85 (atomic mass 84.9u) with the production of three fresh neutrons. Calculate the energy released during this reaction if the source contained 100g of U-235. Speed of light in vacuum is $3 \\times 10^8\\text{ m/s}$ and Avogadro’s number is $6.023 \\times 10^{23}$.',
    opts: [
      '$2.7 \\times 10^{-8}\\text{ J}$',
      '$2.7 \\times 10^{-11}\\text{ J}$',
      '$7 \\times 10^{11}\\text{ J}$',
      '$3.5 \\times 10^{13}\\text{ J}$',
      '$7 \\times 10^{12}\\text{ J}$'
    ],
    ans: 4,
    hints: [
      'First compute the mass defect per fission: Δm = (235.1 + 1.009) − (148.0 + 84.9 + 3 × 1.009) = 0.182 u.',
      'Be careful not to stop at a single nucleus (2.72 × 10⁻¹¹ J is distractor ii)! Multiply by the number of nuclei in 100 g: N = (100 / 235.1) × N_A.',
      'Since 1 u = 10⁻³ / N_A kg, N_A cancels cleanly: Δm_total = (100 / 235.1) × 0.182 × 10⁻³ kg, then multiply by c² = 9 × 10¹⁶ m²/s².'
    ],
    exp: '<strong>Step 1 — Mass defect per fission:</strong><br>$$\\Delta m = (235.1 + 1.009) - (148.0 + 84.9 + 3 \\times 1.009) = 236.109 - 235.927 = 0.182\\text{ u}$$<strong>Step 2 — Energy per single fission:</strong> Using $1\\text{ u} = \\frac{10^{-3}\\text{ kg}}{6.023 \\times 10^{23}} = 1.6603 \\times 10^{-27}\\text{ kg}$:<br>$$E_1 = \\Delta m\\,c^2 = (0.182)(1.6603 \\times 10^{-27})(3 \\times 10^8)^2 = 2.72 \\times 10^{-11}\\text{ J}$$<strong>Step 3 — Total energy for $100\\text{ g}$ of U-235:</strong><br>$$N = \\frac{100}{235.1} \\times 6.023 \\times 10^{23} = 2.562 \\times 10^{23}\\text{ nuclei}$$$$E_{\\text{total}} = N E_1 = (2.562 \\times 10^{23})(2.72 \\times 10^{-11}\\text{ J}) = 6.97 \\times 10^{12}\\text{ J} \\approx \\mathbf{7 \\times 10^{12}\\text{ J}}$$'
  },
  {
    id: 'MT19-Q33',
    numberLabel: 'Q33',
    year: '19 Batch · September 2020',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q26–Q35 (Nuclear Physics)',
    layoutTag: 'Nuclear · Reactor Control Rods',
    text: 'The control rods in a nuclear reactor:',
    opts: [
      'absorb neutrons',
      'slow down protons',
      'slow down neutrons',
      'absorb protons',
      'cool down the reactor'
    ],
    ans: 0,
    hints: [
      'Distinguish the three core components of a nuclear fission reactor: moderator, coolant, and control rods.',
      'The moderator slows down fast neutrons (iii), and the coolant removes heat to cool the reactor (v).',
      'Control rods (made of boron, cadmium, or hafnium) regulate the chain reaction rate by absorbing excess neutrons.'
    ],
    exp: '<strong>Control rods</strong> (made from materials with high neutron-capture cross sections such as boron carbide $\\text{B}_4\\text{C}$, cadmium, or hafnium) are inserted or withdrawn to <strong>absorb neutrons</strong> and control the multiplication factor $k$. <em>(Moderators slow down neutrons; coolants remove heat.)</em>'
  },
  {
    id: 'MT19-Q34',
    numberLabel: 'Q34',
    year: '19 Batch · September 2020',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q26–Q35 (Nuclear Physics)',
    layoutTag: 'Nuclear · Multiplication Factor k',
    text: 'Fission chain reactions are quantitatively described by multiplication factor ‘k’. Multiplication factor k is defined as',
    opts: [
      'Number of fissions in one generation / Number of fissions in succeeding generation',
      'Number of fissions in succeeding generation / Number of fissions in one generation',
      'Number of fissions in preceding generation / Number of fissions in succeeding generation',
      'Number of fissions in one generation / Number of fissions in preceding generation',
      'Number of fissions in preceding generation / Number of fissions in one generation'
    ],
    ans: 3,
    hints: [
      'For a supercritical chain reaction (k > 1), the number of fissions GROWS from one generation to the next — so the LATER generation must be in the numerator!',
      'That immediately eliminates (i), (iii), and (v), where the earlier generation is on top.',
      'Recall the verbatim textbook definition of neutron/fission multiplication factor k: “number of fissions in one generation divided by the number of fissions in the preceding generation.”'
    ],
    exp: 'By standard nuclear engineering definition, the effective <strong>multiplication factor $k$</strong> is:<br>$$k = \\frac{\\text{Number of fissions in one generation}}{\\text{Number of fissions in preceding generation}}$$When $k > 1$ the chain reaction grows (supercritical), $k = 1$ is steady-state (critical), and $k < 1$ dies out (subcritical). This matches option (iv) verbatim: <strong>Number of fissions in one generation / Number of fissions in preceding generation</strong>.<br><br><em>(Printed paper ambiguity: option (ii), $N_{n+1}/N_n$, represents the mathematically equivalent ratio shifted forward by one generation, whereas (iv), $N_n/N_{n-1}$, is the exact canonical textbook definition.)</em>'
  },
  {
    id: 'MT19-Q35',
    numberLabel: 'Q35',
    year: '19 Batch · September 2020',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q26–Q35 (Nuclear Physics)',
    layoutTag: 'Nuclear · Fusion vs. Fission Applications',
    text: 'Which of the following employ/s nuclear fusion reactions?',
    opts: [
      'Solar energy',
      'Nuclear reactor',
      'Hydrogen bomb',
      'Atom bomb',
      'Both (i) and (iii)'
    ],
    ans: 4,
    hints: [
      'Fusion combines light nuclei (such as hydrogen isotopes) into heavier nuclei (helium), whereas fission splits heavy nuclei (U-235, Pu-239).',
      'Commercial nuclear power reactors (ii) and conventional atom bombs (iv) rely on nuclear fission.',
      'Both the Sun (solar energy, i) and thermonuclear hydrogen bombs (iii) release energy via hydrogen fusion.'
    ],
    exp: '• <strong>(i) Solar energy:</strong> powered by nuclear <strong>fusion</strong> of hydrogen nuclei into helium in the Sun’s core.<br>• <strong>(ii) Nuclear reactor:</strong> commercial power reactors use controlled nuclear <em>fission</em> of $^{235}\\text{U}$ / $^{239}\\text{Pu}$.<br>• <strong>(iii) Hydrogen bomb:</strong> thermonuclear weapon driven by deuterium–tritium nuclear <strong>fusion</strong>.<br>• <strong>(iv) Atom bomb:</strong> classic nuclear <em>fission</em> weapon.<br><br>Therefore, <strong>Both (i) and (iii)</strong>.'
  },

  // ============================================================================
  // QUESTIONS 36–41 · ELECTROCHEMISTRY & CORROSION (DEGRADATION)
  // ============================================================================
  {
    id: 'MT19-Q36',
    numberLabel: 'Q36',
    year: '19 Batch · September 2020',
    unit: 'Degradation',
    section: 'Multiple Choice · Q36–Q41',
    layoutTag: 'Electrochemistry · Fe–Cu Standard Cell EMF',
    givenData: ['Initial voltmeter reading between Fe and Cu $= 0.780\\text{ V}$', 'Standard conditions ($1\\text{ M}$, $25^\\circ\\text{C}$)'],
    text: 'A voltmeter connected between Fe-electrode and Cu-electrode showed an initial reading of 0.780V. If the cell is formed under standard conditions, what is the overall potential of the Fe-Cu cell?',
    opts: [
      '$0.780 \\times 2 = 1.560\\text{V}$',
      '0.780V',
      '$0.780/2 = 0.390\\text{V}$',
      '$0.780/4 = 0.195\\text{V}$',
      '$\\sqrt{0.780} = 0.883\\text{V}$'
    ],
    ans: 1,
    hints: [
      'A high-impedance voltmeter connected across the two electrodes of an electrochemical cell measures the open-circuit electromotive force (overall cell potential) directly.',
      'No factor of 2, 1/2, or square root is needed — the initial voltmeter reading IS E°_cell.',
      'Verify with standard electrode potentials: E°(Cu²⁺/Cu) − E°(Fe²⁺/Fe) = (+0.340) − (−0.440) = 0.780 V.'
    ],
    exp: 'An ideal voltmeter connected between the two electrodes under standard conditions directly reads the overall standard cell potential ($E^\\circ_{\\text{cell}}$):<br>$$E^\\circ_{\\text{cell}} = E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}} - E^\\circ_{\\text{Fe}^{2+}/\\text{Fe}} = (+0.340\\text{ V}) - (-0.440\\text{ V}) = \\mathbf{0.780\\text{ V}}$$Thus the overall potential of the Fe–Cu cell is simply <strong>0.780V</strong>.'
  },
  {
    id: 'MT19-Q37',
    numberLabel: 'Q37',
    year: '19 Batch · September 2020',
    unit: 'Degradation',
    section: 'Multiple Choice · Q36–Q41',
    layoutTag: 'Electrochemistry · Standard Electrode Potential of Fe',
    givenData: ['From Q36: $E^\\circ_{\\text{cell}} = 0.780\\text{ V}$', '$E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}} = +0.340\\text{ V}$'],
    text: 'If the standard electrode potential (SEP) of Cu electrode is 0.340V, find the standard electrode potential of Fe using your answer for question 36.',
    opts: ['1.220V', '- 1.220V', '0.440V', '-0.440V', '-0.050V'],
    ans: 3,
    hints: [
      'In an Fe–Cu galvanic cell, Cu is more noble (cathode) and Fe is more active (anode).',
      'Use E°_cell = E°_cathode − E°_anode = E°_Cu − E°_Fe.',
      'Solve 0.780 V = 0.340 V − E°_Fe → E°_Fe = 0.340 − 0.780 = −0.440 V.'
    ],
    exp: 'Because copper is more noble (cathode) than iron (anode):<br>$$E^\\circ_{\\text{cell}} = E^\\circ_{\\text{Cu}} - E^\\circ_{\\text{Fe}} \\implies 0.780\\text{ V} = 0.340\\text{ V} - E^\\circ_{\\text{Fe}}$$$$E^\\circ_{\\text{Fe}} = 0.340\\text{ V} - 0.780\\text{ V} = \\mathbf{-0.440\\text{ V}}$$Hence the standard electrode potential of Fe is <strong>-0.440V</strong>.'
  },
  {
    id: 'MT19-Q38',
    numberLabel: 'Q38',
    year: '19 Batch · September 2020',
    unit: 'Degradation',
    section: 'Multiple Choice · Q36–Q41',
    layoutTag: 'Galvanic Corrosion · Stacked Fe & Cu Sheets',
    givenData: [
      '$E^\\circ_{\\text{Fe}^{2+}/\\text{Fe}} = -0.440\\text{ V}$',
      '$E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}} = +0.340\\text{ V}$',
      'Oxygen reduction SEP $= +0.400\\text{ V}$'
    ],
    text: 'With reference to questions 36 and 37, state which metal/s will corrode in oxygen atmosphere (SEP 0.400V) if sheets of Fe and Cu are stacked on top of each other.',
    opts: [
      'Both Fe and Cu corrode',
      'None of them corrode',
      'Fe corrodes',
      'Cu corrodes',
      'Relative sizes of the sheets should be given'
    ],
    ans: 2,
    hints: [
      'Stacking sheets of Fe and Cu directly on top of each other creates electrical contact — forming a galvanic couple!',
      'Compare the standard electrode potentials: Fe (−0.440 V) is much more negative (anodic) than Cu (+0.340 V).',
      'In the Fe–Cu galvanic couple in aerated moisture, the more active metal (Fe) oxidizes sacrificially while the nobler metal (Cu) acts as the cathode and is protected.'
    ],
    exp: 'Because the Fe and Cu sheets are stacked in direct electrical contact, they form a <strong>galvanic couple</strong> in the oxygen-containing environment ($E^\\circ_{\\text{O}_2/\\text{OH}^-} = +0.400\\text{ V}$).<br><br>Since $E^\\circ_{\\text{Fe}} = -0.440\\text{ V} \\ll E^\\circ_{\\text{Cu}} = +0.340\\text{ V}$, iron is strongly anodic relative to copper: <strong>Fe corrodes</strong> ($\\text{Fe} \\to \\text{Fe}^{2+} + 2e^-$) while supplying electrons that cathodically protect the copper sheet (where $\\text{O}_2$ reduction takes place).'
  },
  {
    id: 'MT19-Q39',
    numberLabel: 'Q39',
    year: '19 Batch · September 2020',
    unit: 'Degradation',
    section: 'Multiple Choice · Q36–Q41',
    layoutTag: 'Galvanic Coatings · Galvanized (Zn-Coated) Steel',
    text: 'The base metal of a Zn-coated steel sheet of 2m long and 1m wide got exposed to the atmosphere due to a scratch formed on the surface. What will be the consequence of this?',
    opts: [
      'Corrosion of the coating metal will expose the whole base metal in few hours’ time',
      'Both the base metal and the coating metal will undergo uniform corrosion',
      'Corrosion of the base metal will start from the scratched region',
      'Base metal will still be protected from corrosion by the coating metal',
      'The consequence depends on the thickness of the sheet'
    ],
    ans: 3,
    hints: [
      'Compare the reactivity of the coating (Zn, E° = −0.76 V) with the steel base metal (Fe, E° = −0.44 V).',
      'Zinc is MORE anodic (more reactive) than steel, so even when scratched, the zinc coating acts as a sacrificial anode protecting the exposed steel cathode!',
      'Also note the area ratio: a huge 2 m × 1 m Zn anode vs. a tiny scratch means Zn corrodes very slowly — certainly not disappearing in a few hours.'
    ],
    exp: 'Because zinc is more electrochemically active than steel ($E^\\circ_{\\text{Zn}^{2+}/\\text{Zn}} = -0.76\\text{ V} < E^\\circ_{\\text{Fe}^{2+}/\\text{Fe}} = -0.44\\text{ V}$), galvanized steel provides <strong>sacrificial cathodic protection</strong> even across a scratch.<br><br>The large surrounding Zn coating acts as the anode and corrodes very slowly, while the tiny exposed steel region acts as the cathode — so the <strong>Base metal will still be protected from corrosion by the coating metal</strong>.'
  },
  {
    id: 'MT19-Q40',
    numberLabel: 'Q40',
    year: '19 Batch · September 2020',
    unit: 'Degradation',
    section: 'Multiple Choice · Q36–Q41',
    layoutTag: 'Oxygen Concentration Cells',
    text: 'Differences in oxygen concentration in a corrosive environment cause',
    opts: [
      'Differential aeration corrosion',
      'Crevice corrosion',
      'General corrosion',
      'All the above',
      'Only (i) and (ii)'
    ],
    ans: 4,
    hints: [
      'A spatial difference in dissolved O₂ concentration creates an oxygen concentration cell where the oxygen-depleted region becomes anodic and corrodes.',
      'This phenomenon is directly called “differential aeration corrosion” (i).',
      'Stagnant narrow gaps become starved of O₂ relative to the bulk exterior, causing localized crevice corrosion (ii) — unlike uniform general corrosion.'
    ],
    exp: 'Spatial variations in oxygen concentration establish an electrochemical oxygen concentration cell in which the oxygen-depleted zone becomes the anode and corrodes:<br>• <strong>(i) Differential aeration corrosion:</strong> the direct name for oxygen concentration-cell attack.<br>• <strong>(ii) Crevice corrosion:</strong> localized attack inside tight stagnant crevices caused by $\\text{O}_2$ depletion relative to the aerated outside surface.<br>• <strong>(iii) General corrosion</strong> proceeds uniformly across a uniformly exposed surface.<br><br>Hence <strong>Only (i) and (ii)</strong>.'
  },
  {
    id: 'MT19-Q41',
    numberLabel: 'Q41',
    year: '19 Batch · September 2020',
    unit: 'Degradation',
    section: 'Multiple Choice · Q36–Q41',
    layoutTag: 'Corrosion Prevention · Sacrificial Anodes',
    text: 'Calcium metal is used to prevent corrosion in car engines. Corrosion prevention method used here is',
    opts: [
      'Impressed current cathodic protection',
      'Sacrificial anodic protection',
      'Inhibition',
      'Anodic protection',
      'Surface coating'
    ],
    ans: 1,
    hints: [
      'Notice the question specifies using an electrochemically very active metal (Calcium, E° = −2.87 V) with no external DC power supply.',
      'Eliminate ICCP (needs external power), surface coating (barrier film), and anodic protection (potentiostatic passivation of the protected metal).',
      'Coupling a more active consumable metal so it corrodes preferentially in place of engine metals is sacrificial anodic protection.'
    ],
    exp: 'Using a highly electropositive active metal such as calcium ($E^\\circ_{\\text{Ca}^{2+}/\\text{Ca}} = -2.87\\text{ V}$, far more active than iron or aluminium) to oxidize preferentially and supply electrons to the protected metallic structure — without an external DC power supply — is <strong>Sacrificial anodic protection</strong> (sacrificial anode cathodic protection).<br><br><em>(Engineering note: In commercial engines, Mg or Zn plugs are used as cooling-system sacrificial anodes, while calcium-based compounds — not water-reactive pure Ca metal — serve as acid-neutralizing oil additives.)</em>'
  },

  // ============================================================================
  // QUESTIONS 42–45 · CRYSTAL STRUCTURE CALCULATIONS (BCC & HCP)
  // ============================================================================
  {
    id: 'MT19-Q42',
    numberLabel: 'Q42',
    year: '19 Batch · September 2020',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q42–Q45',
    layoutTag: 'BCC · (110) Plane Area to Lattice Parameter',
    givenData: ['Structure: BCC', 'Area of $(110)$ plane $= 0.3536\\text{ nm}^2$'],
    text: '(110) plane of a BCC unit cell has an area of $0.3536\\text{ nm}^2$. Find the lattice parameter.',
    opts: ['6 Å', '5 Å', '4.5 Å', '4 Å', '0.5 Å'],
    ans: 1,
    hints: [
      'Visualize the (110) diagonal plane cutting through a cubic unit cell of side a: it is a rectangle of height a and base equal to the face diagonal a√2.',
      'Write the area equation: A_(110) = a × (a√2) = a²√2 = 0.3536 nm².',
      'Solve a² = 0.3536 / √2 ≈ 0.2500 nm² → a = 0.50 nm, then convert nm to Å (1 nm = 10 Å).'
    ],
    exp: 'Inside a cubic unit cell of edge length $a$, the $(110)$ diagonal plane is a rectangle with sides $a$ and $a\\sqrt{2}$:<br>$$A_{(110)} = a \\cdot (a\\sqrt{2}) = a^2\\sqrt{2} = 0.3536\\text{ nm}^2$$$$a = \\sqrt{\\frac{0.3536}{\\sqrt{2}}}\\text{ nm} = \\sqrt{0.25003}\\text{ nm} \\approx 0.500\\text{ nm} = \\mathbf{5\\text{ Å}}$$Thus the lattice parameter is <strong>5 Å</strong>.'
  },
  {
    id: 'MT19-Q43',
    numberLabel: 'Q43',
    year: '19 Batch · September 2020',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q42–Q45',
    layoutTag: 'BCC · Atomic Radius from Lattice Parameter',
    givenData: ['Structure from Q42: BCC', 'Lattice parameter $a = 5\\text{ Å}$'],
    text: 'Find the atomic radius for the structure given in Q42?',
    opts: ['0.5 Å', '1.7 Å', '1.9 Å', '2.2 Å', '2.6 Å'],
    ans: 3,
    hints: [
      'In a BCC unit cell, atoms touch along the cube body diagonal ⟨111⟩ of length a√3.',
      'The body diagonal spans 4 atomic radii (R + 2R + R = 4R), so 4R = a√3 → R = (√3 / 4) a.',
      'Substitute a = 5 Å: R = (1.732 / 4) × 5 Å ≈ 2.165 Å ≈ 2.2 Å.'
    ],
    exp: 'In a <strong>BCC</strong> crystal, atoms touch along the body diagonal ($4R = a\\sqrt{3}$):<br>$$R = \\frac{\\sqrt{3}}{4}\\,a = \\frac{\\sqrt{3}}{4} \\times 5\\text{ Å} = 2.165\\text{ Å} \\approx \\mathbf{2.2\\text{ Å}}$$Hence the atomic radius is <strong>2.2 Å</strong>.'
  },
  {
    id: 'MT19-Q44',
    numberLabel: 'Q44',
    year: '19 Batch · September 2020',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q42–Q45',
    layoutTag: 'BCC · Theoretical Density',
    givenData: [
      'Structure from Q42: BCC ($n = 2$ atoms/cell)',
      '$a = 5\\text{ Å} = 5 \\times 10^{-8}\\text{ cm}$',
      'Atomic mass $A = 156\\text{ g/mol}$, $N_A = 6.022 \\times 10^{23}\\text{ mol}^{-1}$'
    ],
    text: 'Find the theoretical density of a material having the structure given in Q42, if the atomic mass is 156 g/mol.',
    opts: ['2.4 g/cm³', '4.1 g/cm³', '5.7 g/cm³', '8.1 g/cm³', '4,144 g/cm³'],
    ans: 1,
    hints: [
      'Use the theoretical density formula ρ = (n A) / (V_c N_A), with n = 2 atoms per unit cell for BCC.',
      'Convert a = 5 Å = 5 × 10⁻⁸ cm carefully so V_c = a³ = 1.25 × 10⁻²² cm³ (watch out for the 1000× trap in option v!).',
      'Evaluate ρ = (2 × 156) / (1.25 × 10⁻²² × 6.022 × 10²³) = 312 / 75.28 ≈ 4.14 g/cm³.'
    ],
    exp: 'A BCC unit cell contains $n = 2$ atoms and has volume $V_c = a^3 = (5 \\times 10^{-8}\\text{ cm})^3 = 1.25 \\times 10^{-22}\\text{ cm}^3$:<br>$$\\rho = \\frac{nA}{V_c N_A} = \\frac{2 \\times 156\\text{ g/mol}}{(1.25 \\times 10^{-22}\\text{ cm}^3)(6.022 \\times 10^{23}\\text{ mol}^{-1})} = \\frac{312}{75.275} \\approx 4.144\\text{ g/cm}^3$$Rounding to one decimal place gives <strong>4.1 g/cm³</strong>.'
  },
  {
    id: 'MT19-Q45',
    numberLabel: 'Q45',
    year: '19 Batch · September 2020',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q42–Q45',
    layoutTag: 'HCP · Atomic Packing Factor',
    text: 'What is the fraction of the volume occupied by the atoms in a close packed hexagonal structure?',
    opts: ['0.52', '0.26', '0.32', '0.68', '0.74'],
    ans: 4,
    hints: [
      'The fraction of unit-cell volume occupied by hard-sphere atoms is the Atomic Packing Factor (APF).',
      'Recall the APF values of standard crystal structures: Simple Cubic = 0.52, BCC = 0.68, and both close-packed structures (FCC and HCP) share the maximum possible sphere packing.',
      'For HCP (and FCC), APF = π / (3√2) ≈ 0.74 (0.26 is the empty void fraction, not occupied volume).'
    ],
    exp: 'Both close-packed crystal structures — <strong>hexagonal close-packed (HCP)</strong> and face-centered cubic (FCC) — achieve the maximum hard-sphere Atomic Packing Factor:<br>$$\\text{APF}_{\\text{HCP}} = \\frac{\\pi}{3\\sqrt{2}} \\approx \\mathbf{0.74}$$<em>(For comparison: SC $= 0.52$, BCC $= 0.68$, while $0.26 = 1 - 0.74$ and $0.32 = 1 - 0.68$ are void fractions.)</em>'
  },

  // ============================================================================
  // QUESTIONS 46–52 · CRYSTALLOGRAPHY (FIGURE 2 CUBIC UNIT CELL)
  // ============================================================================
  {
    id: 'MT19-Q46',
    numberLabel: 'Q46',
    year: '19 Batch · September 2020',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q46–Q52 (Fig. 2)',
    layoutTag: 'Fig. 2 (1/7) · Miller Indices of Plane AGC',
    sharedGroupId: 'mt19_fig2',
    sharedTitle: 'Questions 46–52 · Figure 2 Cubic Unit Cell',
    sharedContext: SHARED_FIG2_CONTEXT,
    diagram: 'mt19-fig2',
    diagramLabel: 'Figure 2 · Cubic Unit Cell OABCDEFG',
    diagramAlt:
      'Cubic unit cell OABCDEFG with origin at O, X-axis along OA, Y-axis along OC, and Z-axis along OE; plane passes through A(1,0,0), G(1,1,1), and C(0,1,0).',
    givenData: ['Origin $O(0,0,0)$', '$A(1,0,0),\\; G(1,1,1),\\; C(0,1,0)$'],
    text: 'In figure 2, what are the miller indices of plane AGC?',
    opts: [
      '$(1\\;1\\;1)$',
      '$(1\\;1\\;\\bar{1})$',
      '$(1\\;\\bar{1}\\;1)$',
      '$(\\bar{1}\\;1\\;1)$',
      '$(\\bar{1}\\;1\\;\\bar{1})$'
    ],
    ans: 1,
    hints: [
      'Read the vertex coordinates from origin O(0,0,0): A = (1,0,0), C = (0,1,0), and G = (1,1,1).',
      'A and C lie directly on the positive X- and Y-axes, immediately giving x-intercept = 1 and y-intercept = 1 (so the plane equation is x + y + l·z = 1).',
      'Substitute G(1, 1, 1): 1 + 1 + l(1) = 1 → l = −1, so the Miller indices are (1 1 1̄).'
    ],
    exp: 'From origin $O(0,0,0)$, the vertices are $A(1,0,0)$, $C(0,1,0)$, and $G(1,1,1)$. Since $A$ and $C$ give $x$-intercept $= 1$ and $y$-intercept $= 1$, the plane has equation $x + y + lz = 1$. Substituting $G(1,1,1)$:<br>$$1 + 1 + l(1) = 1 \\implies l = -1$$Taking reciprocals of intercepts $(1,\\; 1,\\; -1)$ yields Miller indices <strong>$(1\\;1\\;\\bar{1})$</strong>.'
  },
  {
    id: 'MT19-Q47',
    numberLabel: 'Q47',
    year: '19 Batch · September 2020',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q46–Q52 (Fig. 2)',
    layoutTag: 'Fig. 2 (2/7) · Miller Indices of Plane AEDB',
    sharedGroupId: 'mt19_fig2',
    sharedTitle: 'Questions 46–52 · Figure 2 Cubic Unit Cell',
    sharedContext: SHARED_FIG2_CONTEXT,
    diagram: 'mt19-fig2',
    diagramLabel: 'Figure 2 · Cubic Unit Cell OABCDEFG',
    diagramAlt:
      'Cubic unit cell OABCDEFG showing diagonal plane AEDB through A(1,0,0), E(0,0,1), D(0,1,1), and B(1,1,0).',
    givenData: ['$A(1,0,0),\\; E(0,0,1)$', '$D(0,1,1),\\; B(1,1,0)$'],
    text: 'In figure 2, what are the miller indices of plane AEDB?',
    opts: [
      '$(1\\;0\\;1)$',
      '$(1\\;1\\;0)$',
      '$(1\\;\\bar{1}\\;0)$',
      '$(\\bar{1}\\;1\\;0)$',
      '$(\\bar{1}\\;0\\;1)$'
    ],
    ans: 0,
    hints: [
      'Find the coordinates of all four corners: A(1,0,0), B(1,1,0), E(0,0,1), D(0,1,1).',
      'Edges AB and ED run strictly parallel to the Y-axis, so the plane never intersects the Y-axis (y-intercept = ∞ → k = 0).',
      'Points A(1,0,0) and E(0,0,1) give x-intercept = 1 and z-intercept = 1; reciprocals of (1, ∞, 1) give (1 0 1).'
    ],
    exp: 'Plane $AEDB$ passes through $A(1,0,0)$ on the $X$-axis and $E(0,0,1)$ on the $Z$-axis, while its edges $AB$ and $ED$ are strictly parallel to the $Y$-axis:<br>• Intercepts: $(1,\\; \\infty,\\; 1)$<br>• Reciprocals: $\\left(\\frac{1}{1},\\; \\frac{1}{\\infty},\\; \\frac{1}{1}\\right) = \\mathbf{(1\\;0\\;1)}$<br>Check: $x + z = 1$ holds for $A, E, D,$ and $B$, confirming <strong>$(1\\;0\\;1)$</strong>.'
  },
  {
    id: 'MT19-Q48',
    numberLabel: 'Q48',
    year: '19 Batch · September 2020',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q46–Q52 (Fig. 2)',
    layoutTag: 'Fig. 2 (3/7) · Crystallographic Direction AD',
    sharedGroupId: 'mt19_fig2',
    sharedTitle: 'Questions 46–52 · Figure 2 Cubic Unit Cell',
    sharedContext: SHARED_FIG2_CONTEXT,
    diagram: 'mt19-fig2',
    diagramLabel: 'Figure 2 · Cubic Unit Cell OABCDEFG',
    diagramAlt: 'Cubic unit cell OABCDEFG showing body diagonal direction AD from A(1,0,0) to D(0,1,1).',
    givenData: ['Tail $A = (1, 0, 0)$', 'Head $D = (0, 1, 1)$'],
    text: 'In figure 2, what are the miller indices of direction AD?',
    opts: [
      '$[1\\;1\\;1]$',
      '$[1\\;1\\;\\bar{1}]$',
      '$[1\\;\\bar{1}\\;1]$',
      '$[\\bar{1}\\;1\\;1]$',
      '$[\\bar{1}\\;\\bar{1}\\;\\bar{1}]$'
    ],
    ans: 3,
    hints: [
      'For crystallographic direction AD, subtract the tail coordinates A from the head coordinates D: vector AD = D − A.',
      'Read coordinates from origin O: A = (1, 0, 0) and D = (0, 1, 1).',
      'Compute (0 − 1, 1 − 0, 1 − 0) = (−1, +1, +1), written with an overbar on the negative index as [1̄ 1 1].'
    ],
    exp: 'Subtract the tail $A(1,0,0)$ from the head $D(0,1,1)$:<br>$$\\overrightarrow{AD} = D - A = (0 - 1,\\; 1 - 0,\\; 1 - 0) = (-1,\\; 1,\\; 1)$$Writing negative components with an overbar in square brackets gives <strong>$[\\bar{1}\\;1\\;1]$</strong>.'
  },
  {
    id: 'MT19-Q49',
    numberLabel: 'Q49',
    year: '19 Batch · September 2020',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q46–Q52 (Fig. 2)',
    layoutTag: 'Fig. 2 (4/7) · Close-Packed Direction AG',
    sharedGroupId: 'mt19_fig2',
    sharedTitle: 'Questions 46–52 · Figure 2 Cubic Unit Cell',
    sharedContext: SHARED_FIG2_CONTEXT,
    diagram: 'mt19-fig2',
    diagramLabel: 'Figure 2 · Cubic Unit Cell OABCDEFG',
    diagramAlt: 'Cubic unit cell OABCDEFG showing front-face diagonal AG from A(1,0,0) to G(1,1,1).',
    givenData: ['$A = (1, 0, 0)$', '$G = (1, 1, 1)$'],
    text: 'If direction AG is a close packed direction, to which lattice the unit cell shown in figure 2 belongs to?',
    opts: [
      'BCC',
      'FCC',
      'Simple cubic',
      'Both (i) and (ii)',
      'Direction AG cannot be a close packed direction for any of the cubic structures'
    ],
    ans: 1,
    hints: [
      'Find the vector AG: G(1,1,1) − A(1,0,0) = [0 1 1].',
      'Direction [0 1 1] belongs to the ⟨110⟩ family — it is the diagonal across the front face ABGF of the cube.',
      'Which cubic crystal lattice has atoms touching continuously along the face diagonal ⟨110⟩ (4R = a√2)?'
    ],
    exp: 'Computing the vector from $A(1,0,0)$ to $G(1,1,1)$:<br>$$\\overrightarrow{AG} = (1-1,\\; 1-0,\\; 1-0) = [011] \\in \\langle 110 \\rangle$$This is a <strong>face diagonal</strong> of the cube. In the <strong>FCC</strong> lattice, corner and face-centered atoms touch continuously along $\\langle 110 \\rangle$ ($4R = a\\sqrt{2}$), whereas BCC is close-packed along body diagonals $\\langle 111 \\rangle$ and Simple Cubic along cube edges $\\langle 100 \\rangle$. Hence <strong>FCC</strong>.'
  },
  {
    id: 'MT19-Q50',
    numberLabel: 'Q50',
    year: '19 Batch · September 2020',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q46–Q52 (Fig. 2)',
    layoutTag: 'Fig. 2 (5/7) · Close-Packed Plane AEC',
    sharedGroupId: 'mt19_fig2',
    sharedTitle: 'Questions 46–52 · Figure 2 Cubic Unit Cell',
    sharedContext: SHARED_FIG2_CONTEXT,
    diagram: 'mt19-fig2',
    diagramLabel: 'Figure 2 · Cubic Unit Cell OABCDEFG',
    diagramAlt: 'Cubic unit cell OABCDEFG showing (111) plane passing through A(1,0,0), E(0,0,1), and C(0,1,0).',
    givenData: ['$A(1,0,0),\\; E(0,0,1),\\; C(0,1,0)$'],
    text: 'If plane AEC is a close packed plane, to which lattice the unit cell shown in Figure 2 belongs to?',
    opts: [
      'BCC',
      'FCC',
      'Simple cubic',
      'Both (i) and (ii)',
      'Plane AEC cannot be a close packed plane for any of the cubic structures'
    ],
    ans: 1,
    hints: [
      'Determine the Miller indices of plane AEC: A(1,0,0), C(0,1,0), and E(0,0,1) have intercepts (1, 1, 1) → plane (111).',
      'A close-packed plane consists of spheres touching 6 in-plane nearest neighbors (planar packing fraction = π / (2√3) ≈ 90.7%).',
      'Among cubic lattices, ONLY FCC has close-packed planes — specifically the {111} family!'
    ],
    exp: 'Points $A(1,0,0)$, $C(0,1,0)$, and $E(0,0,1)$ lie at unit intercepts along all three axes, so plane $AEC$ is <strong>$(111) \\in \\{111\\}$</strong>. Among cubic crystal structures, only <strong>FCC</strong> possesses true close-packed planes (planar packing fraction $\\frac{\\pi}{2\\sqrt{3}} \\approx 90.7\\%$), and those are precisely its $\\{111\\}$ planes. Hence <strong>FCC</strong>.'
  },
  {
    id: 'MT19-Q51',
    numberLabel: 'Q51',
    year: '19 Batch · September 2020',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q46–Q52 (Fig. 2)',
    layoutTag: 'Fig. 2 (6/7) · Simple Cubic Close-Packed Plane Check',
    sharedGroupId: 'mt19_fig2',
    sharedTitle: 'Questions 46–52 · Figure 2 Cubic Unit Cell',
    sharedContext: SHARED_FIG2_CONTEXT,
    diagram: 'mt19-fig2',
    diagramLabel: 'Figure 2 · Cubic Unit Cell OABCDEFG',
    diagramAlt: 'Cubic unit cell OABCDEFG with candidate planes OBGE, ABDE, AGC, and OABC.',
    text: 'If the structure shown in Figure 2 is simple cubic, which of the following planes will be close packed?',
    opts: ['OBGE', 'ABDE', 'AGC', 'OABC', 'None of the above'],
    ans: 4,
    hints: [
      'Identify the candidate planes: OBGE and ABDE are {110}, AGC is {111}, and OABC is the bottom face {100}.',
      'Be careful! Does a Simple Cubic (SC) lattice actually possess ANY close-packed plane (90.7% hexagonal sphere packing)?',
      'On SC {100} (OABC), spheres form a square grid touching only 4 neighbors (packing fraction π/4 ≈ 78.5% < 90.7%) — SC has NO close-packed planes!'
    ],
    exp: 'A true <strong>close-packed plane</strong> arranges atoms in a hexagonal layer with $6$ in-plane nearest neighbors and planar packing fraction $\\frac{\\pi}{2\\sqrt{3}} \\approx 90.7\\%$ (achieved only in FCC $\\{111\\}$ and HCP $(0001)$).<br><br>In a <strong>simple cubic</strong> crystal, even its most densely packed plane $OABC = (001) \\in \\{100\\}$ has square packing with only $\\frac{\\pi}{4} \\approx 78.5\\%$ coverage (while $\\{110\\}$ has $55.5\\%$ and $\\{111\\}$ has $45.3\\%$). Because simple cubic has no close-packed plane, the answer is <strong>None of the above</strong>.'
  },
  {
    id: 'MT19-Q52',
    numberLabel: 'Q52',
    year: '19 Batch · September 2020',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q46–Q52 (Fig. 2)',
    layoutTag: 'Fig. 2 (7/7) · BCC Close-Packed Plane Check',
    sharedGroupId: 'mt19_fig2',
    sharedTitle: 'Questions 46–52 · Figure 2 Cubic Unit Cell',
    sharedContext: SHARED_FIG2_CONTEXT,
    diagram: 'mt19-fig2',
    diagramLabel: 'Figure 2 · Cubic Unit Cell OABCDEFG',
    diagramAlt: 'Cubic unit cell OABCDEFG with candidate planes OBGE, ABDE, AGC, and OABC.',
    text: 'If the structure shown in Figure 2 is BCC, which of the following planes will be close packed?',
    opts: ['OBGE', 'ABDE', 'AGC', 'OABC', 'None of the above'],
    ans: 4,
    hints: [
      'Identify each plane first: both OBGE = (11̄0) and ABDE = (101) belong to {110}, AGC is {111}, and OABC is {100}.',
      'Notice BOTH (i) OBGE and (ii) ABDE are {110} planes with no “both” choice — a huge clue that {110} is NOT a true close-packed plane!',
      'In BCC, {110} is the most densely packed plane (83.3% packing), which is still below the 90.7% required for a close-packed plane — BCC has NO close-packed planes!'
    ],
    exp: 'A <strong>close-packed plane</strong> requires hexagonal $6$-fold in-plane contact with planar packing fraction $\\frac{\\pi}{2\\sqrt{3}} \\approx 90.7\\%$.<br><br>In <strong>BCC</strong>, the $\\{110\\}$ planes (here both $OBGE = (1\\bar{1}0)$ and $ABDE = (101)$) are the <em>most densely packed</em> planes, yet their planar packing fraction is only $\\frac{3\\pi}{8\\sqrt{2}} \\approx 83.3\\% < 90.7\\%$ (atoms touch along $\\langle 111 \\rangle$ diagonals, leaving gaps along $\\langle 100 \\rangle$ and $\\langle 110 \\rangle$). Therefore, BCC has no close-packed plane $\\implies$ <strong>None of the above</strong>.'
  },

  // ============================================================================
  // QUESTIONS 53–60 · NANOTECHNOLOGY (SYNTHESIS, FULLERENES, GRAPHENE & CNTs)
  // ============================================================================
  {
    id: 'MT19-Q53',
    numberLabel: 'Q53',
    year: '19 Batch · September 2020',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q53–Q60',
    layoutTag: 'Nanomaterials Synthesis · Bottom-Up Approaches',
    text: 'Which of the following method/s is/are bottom-up approaches of synthesizing nanomaterials?',
    opts: [
      'Chemical vapor deposition',
      'Molecular self-assembly',
      'Photolithography',
      'Only (i) and (ii) are correct',
      'All (i), (ii) and (iii) are correct'
    ],
    ans: 3,
    hints: [
      'Bottom-up synthesis builds nanostructures atom-by-atom or molecule-by-molecule, whereas top-down carves/etches bulk materials down to nanoscale features.',
      'Chemical vapor deposition (CVD) grows films/nanotubes from vapor-phase molecules (bottom-up), and molecular self-assembly organizes molecules spontaneously (bottom-up).',
      'Photolithography removes/etches material from a bulk film/wafer — making it a classic top-down method.'
    ],
    exp: '• <strong>(i) Chemical vapor deposition (CVD):</strong> <strong>bottom-up</strong> — deposits and grows nanostructures atom-by-atom from gaseous precursors.<br>• <strong>(ii) Molecular self-assembly:</strong> <strong>bottom-up</strong> — molecules spontaneously organize into ordered nanoscale architectures.<br>• <strong>(iii) Photolithography:</strong> <em>top-down</em> — patterns and etches features out of a bulk thin film or wafer.<br><br>Hence <strong>Only (i) and (ii) are correct</strong>.'
  },
  {
    id: 'MT19-Q54',
    numberLabel: 'Q54',
    year: '19 Batch · September 2020',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q53–Q60',
    layoutTag: 'Nanofabrication · Photolithography',
    text: 'Which of the following is incorrect about photolithography?',
    opts: [
      'Photolithography is a top-down approach',
      'It is the most common method used to synthesize single layer graphene',
      'It can be used to create nanoscale patterns in thin films',
      'Photolithography involves removing of materials by etching',
      'It is used to produce patterns in silicon chips used in microprocessors'
    ],
    ans: 1,
    hints: [
      'Photolithography uses light, photomasks, photoresists, and etching to pattern thin films and silicon microprocessor wafers (confirming i, iii, iv, and v).',
      'How is single-layer graphene actually synthesized in laboratories and industry?',
      'Single-layer graphene is produced via Chemical Vapor Deposition (CVD) or mechanical exfoliation — NOT photolithography!'
    ],
    exp: 'Photolithography is a top-down wafer-patterning method (i) that transfers nanoscale patterns into thin films (iii) using photoresist and selective etching (iv), forming the foundation of silicon microprocessor fabrication (v).<br><br>However, single-layer graphene is synthesized by <em>chemical vapor deposition (CVD)</em> or <em>mechanical exfoliation</em>, not photolithography — so <strong>It is the most common method used to synthesize single layer graphene</strong> is incorrect.'
  },
  {
    id: 'MT19-Q55',
    numberLabel: 'Q55',
    year: '19 Batch · September 2020',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q53–Q60',
    layoutTag: 'Carbon Nanomaterials · Buckminsterfullerene (C60)',
    text: 'Which of the following statements is incorrect about Buckminsterfullerene (Bucky ball)?',
    opts: [
      'There are sixty carbon atoms in a single molecule',
      'The carbon atoms are placed on vertices of a truncated icosahedron',
      'It is a spherically shaped molecule with a diameter close to 1nm',
      'In buckminsterfullerene, every carbon atom is bonded to another three carbon atoms',
      'Buckminsterfullerene molecules are chemically inert'
    ],
    ans: 4,
    hints: [
      'Verify the structure of C₆₀: 60 carbon atoms at the 60 vertices of a soccer-ball truncated icosahedron (20 hexagons + 12 pentagons), outer van der Waals diameter ≈ 1.0 nm.',
      'Every carbon atom in C₆₀ is sp²-hybridized and covalently bonded to 3 neighboring carbon atoms.',
      'Does high cage curvature make C₆₀ chemically inert, or does ring strain make its C=C double bonds readily reactive?'
    ],
    exp: 'Buckminsterfullerene ($\\text{C}_{60}$) contains $60$ carbon atoms (i) at the vertices of a truncated icosahedron (ii), forming a spherical cage of outer diameter $\\approx 1\\text{ nm}$ (iii) where each carbon bonds to $3$ neighboring carbons (iv).<br><br>Because of curvature-induced strain and electron-deficient $[6,6]$ double bonds, $\\text{C}_{60}$ reacts readily via addition, hydrogenation, halogenation, and electron-transfer reactions — it is <em>not</em> inert. Hence <strong>Buckminsterfullerene molecules are chemically inert</strong> is incorrect.'
  },
  {
    id: 'MT19-Q56',
    numberLabel: 'Q56',
    year: '19 Batch · September 2020',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q53–Q60',
    layoutTag: 'Graphene · Atoms per Unit Cell',
    text: 'What is the equivalent number of atoms per unit cell of graphene?',
    opts: ['One', 'Two', 'Three', 'Five', 'Six'],
    ans: 1,
    hints: [
      'Do not count all 6 vertices of a honeycomb hexagon without accounting for sharing between adjacent cells!',
      'Graphene is a 2D hexagonal (triangular) Bravais lattice with a 2-atom basis (one A-sublattice carbon and one B-sublattice carbon).',
      'Equivalently, each of the 6 vertices of a hexagon is shared among 3 hexagons: 6 × (1/3) = 2 atoms per primitive unit cell.'
    ],
    exp: 'Graphene’s honeycomb structure is a 2D hexagonal Bravais lattice with a <strong>two-atom basis</strong> (one A-site and one B-site carbon atom per primitive unit cell). Equivalently, each hexagonal ring’s $6$ vertices are each shared by $3$ neighboring rings: $6 \\times \\tfrac{1}{3} = \\mathbf{2}$. Hence <strong>Two</strong>.'
  },
  {
    id: 'MT19-Q57',
    numberLabel: 'Q57',
    year: '19 Batch · September 2020',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q53–Q60',
    layoutTag: 'Graphene · Primitive Unit Cell Shape',
    text: 'The shape of the unit cell of graphene is',
    opts: ['Cubic', 'Hexagonal', 'Rhombic', 'Tetragonal', 'Rectangular'],
    ans: 2,
    hints: [
      'Be careful not to confuse the overall honeycomb ring geometry with the shape of the primitive Bravais unit cell!',
      'The primitive unit cell of graphene is spanned by two equal-length primitive lattice vectors a₁ and a₂ (|a₁| = |a₂| = 0.246 nm) separated by 60° (or 120°).',
      'A parallelogram with all four sides equal and interior angles of 60° and 120° is a rhombus (rhombic).'
    ],
    exp: 'Although graphene forms a hexagonal honeycomb network, its <strong>primitive unit cell</strong> is spanned by two equal-length primitive translation vectors $\\vec{a}_1$ and $\\vec{a}_2$ ($|\\vec{a}_1| = |\\vec{a}_2| = 0.246\\text{ nm}$) at an angle of $60^\\circ$ (or $120^\\circ$). That equal-sided parallelogram enclosing the $2$-atom basis is <strong>Rhombic</strong> (a $60^\\circ$ rhombus).'
  },
  {
    id: 'MT19-Q58',
    numberLabel: 'Q58',
    year: '19 Batch · September 2020',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q53–Q60',
    layoutTag: 'Graphene · Lattice Parameter Calculation',
    givenData: ['C–C bond length $a_{\\text{C-C}} = 0.142\\text{ nm}$'],
    text: 'If C-C bond length of graphene is 0.142 nm, what is its lattice parameter?',
    opts: ['0.245 nm', '0.122 nm', '0.142 nm', '0.071 nm', '0.284 nm'],
    ans: 0,
    hints: [
      'The lattice parameter a of graphene is the distance between two equivalent (second-nearest-neighbor) carbon atoms — NOT the nearest-neighbor C–C bond length.',
      'By the law of cosines across a 120° C–C–C bond angle in a hexagon: a = √3 × a_(C–C).',
      'Multiply √3 × 0.142 nm = 1.732 × 0.142 nm ≈ 0.246 nm (printed as 0.245 nm).'
    ],
    exp: 'In graphene, the lattice parameter $a = |\\vec{a}_1| = |\\vec{a}_2|$ is the distance between nearest equivalent (same-sublattice) atoms across a $120^\\circ$ bond angle:<br>$$a = \\sqrt{3}\\,a_{\\text{C-C}} = \\sqrt{3} \\times 0.142\\text{ nm} \\approx 0.246\\text{ nm}$$Matching the printed exam choice gives <strong>0.245 nm</strong>.'
  },
  {
    id: 'MT19-Q59',
    numberLabel: 'Q59',
    year: '19 Batch · September 2020',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q53–Q60',
    layoutTag: 'Carbon Nanotubes · Symmetry & Electronic Behavior',
    text: 'Which of the following statements is correct about carbon nanotubes (CNTs)?',
    opts: [
      'Zigzag CNTs do not have mirror planes',
      'A (10,0) CNT is a zigzag type nanotube',
      'Armchair CNTs are always semiconducting',
      'A (4,4) CNT can be either semiconducting or metallic',
      'None of the above'
    ],
    ans: 1,
    hints: [
      'Recall the three CNT chiral index classes: zigzag = (n, 0), armchair = (n, n), and chiral = (n, m) with n > m > 0.',
      'Both zigzag and armchair CNTs are achiral (they DO possess mirror planes), and armchair (n, n) CNTs satisfy n − m = 0 (divisible by 3) so they are ALWAYS metallic.',
      'Check (ii): does (10, 0) fit the zigzag pattern (n, 0)?'
    ],
    exp: 'Check each statement using chiral indices $(n, m)$:<br>• <strong>(i) Incorrect:</strong> Both zigzag $(n, 0)$ and armchair $(n, n)$ CNTs are achiral and <em>do</em> possess mirror symmetry planes.<br>• <strong>(ii) Correct:</strong> Any CNT with $m = 0$ is a zigzag nanotube, so <strong>A (10,0) CNT is a zigzag type nanotube</strong>.<br>• <strong>(iii) &amp; (iv) Incorrect:</strong> Armchair CNTs $(n, n)$ — including $(4, 4)$ — always satisfy $n - m = 0 \\equiv 0 \\pmod{3}$, making them <em>always metallic</em>, never semiconducting.'
  },
  {
    id: 'MT19-Q60',
    numberLabel: 'Q60',
    year: '19 Batch · September 2020',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q60 (Fig. 3)',
    layoutTag: 'Fig. 3 · CNT Chiral Vectors AB, AC, AD',
    diagram: 'mt19-fig3',
    diagramLabel: 'Figure 3 · Graphene Lattice with Chiral Vectors AB, AC, AD',
    diagramAlt:
      'Flat-topped graphene honeycomb lattice with three chiral vectors originating from A: AB straight down across 4 hexagons corresponding to (4,0), AC down-right corresponding to (3,2), and AD across to the rightmost column corresponding to (6,1).',
    text: 'Chiral vectors of three different carbon nanotubes are represented by the vectors $\\overrightarrow{AB}$, $\\overrightarrow{AC}$ and $\\overrightarrow{AD}$ in Figure 3. Correct notations for these carbon nanotubes are',
    opts: [
      '(4,4), (3,2) and (7,1)',
      '(4,4), (5,3) and (6,1)',
      '(4,0), (3,2) and (6,1)',
      '(4,0), (5,3) and (7,1)',
      '(4,0), (3,2) and (7,1)'
    ],
    ans: 2,
    hints: [
      'Choose 60°-separated primitive lattice vectors from A: a₁ straight down (1 hexagon height along the zigzag edge) and a₂ down-right at −30° (1 column right, 0.5 hex down).',
      'Vector AB runs 4 steps straight down along a₁ with zero shift along a₂ → (4, 0), and AC takes 3 steps along a₁ + 2 steps along a₂ → (3, 2).',
      'Watch AD carefully! It lies 7 columns right and 2.5 hex heights down from A. In the +60° pair a₂ (−30°) and a₃ (+30°): 6 a₂ + 1 a₃ gives (6+1)=7 cols and 0.5(6−1)=2.5 hex down → (6, 1)!'
    ],
    exp: 'Define equivalent primitive lattice vectors ($|\\vec{a}| = \\sqrt{3}\\,b$, separated by $60^\\circ$) on the flat-topped honeycomb lattice:<br>• $\\vec{a}_1$: $1$ hexagon straight down ($0$ columns right, $+1.0$ hex down)<br>• $\\vec{a}_2$: down-right at $-30^\\circ$ ($+1$ column right, $+0.5$ hex down)<br>• $\\vec{a}_3 = \\vec{a}_2 - \\vec{a}_1$: up-right at $+30^\\circ$ ($+1$ column right, $-0.5$ hex up)<br><br>Counting lattice displacements from $A$:<br>• <strong>$\\overrightarrow{AB}$:</strong> $0$ columns right, $4.0$ hex down $= 4\\vec{a}_1 + 0\\vec{a}_2 \\implies \\mathbf{(4,0)}$ (zigzag).<br>• <strong>$\\overrightarrow{AC}$:</strong> $2$ columns right, $4.0$ hex down $= 3\\vec{a}_1 + 2\\vec{a}_2 \\implies \\mathbf{(3,2)}$.<br>• <strong>$\\overrightarrow{AD}$:</strong> $7$ columns right, $2.5$ hex down $= 6\\vec{a}_2 + 1\\vec{a}_3$ (equivalently $7\\vec{a}_2 - 1\\vec{a}_1$, since $6^2 + 1^2 + 6\\cdot 1 = 43 = 7^2 + (-1)^2 - 7$) $\\implies \\mathbf{(6,1)}$.<br><br>Therefore, the correct notations are <strong>(4,0), (3,2) and (6,1)</strong>.'
  }
];
