import type { DataTableSpec, PlaygroundQuestion } from '../types';

const TABLE_Q15_PTYPE: DataTableSpec = {
  caption: 'Q15 · Candidate Properties of a p-Type Semiconductor',
  headers: ['#', 'Majority carriers', 'Minority carriers', 'Ions present'],
  rows: [
    ['i', 'holes', 'electrons', 'anions'],
    ['ii', 'holes', 'electrons', 'cations'],
    ['iii', 'electrons', 'holes', 'anions'],
    ['iv', 'electrons', 'holes', 'cations'],
    ['v', 'holes', 'electrons', 'anions & cations']
  ]
};

const SHARED_FIG1_CONTEXT =
  'Figure 1 shows the tensile stress ($\\sigma$) vs. strain ($\\varepsilon$) curves for four materials A, B, C, and D. Use Figure 1 to answer questions 16 to 21.';

const SHARED_FIG2_CONTEXT =
  'Figure 2 shows a cubic unit cell. Use Figure 2 to answer questions 36 to 43.';

const SHARED_SELECTION_CONTEXT =
  'Use the statement given below to answer questions 44 to 48:\n"The four main steps involved in selecting the best material/s for a given application are translation, screening, ranking, and exploring pedigrees (supporting information). Translation is identifying the function, objectives, constraints, and free variables relevant to that application".';

const SHARED_FIG3_CONTEXT =
  'Figure 3 represents the chiral vector of three different nanotubes (A, B, and C) on a graphene honeycomb lattice. Use Figure 3 to answer questions 50 and 51.';

export const MT1023_2022_QUESTIONS: PlaygroundQuestion[] = [
  // ============================================================================
  // QUESTIONS 1–8 · MATERIALS CLASSIFICATION, ATOMIC STRUCTURE & BONDING
  // ============================================================================
  {
    id: 'MT20-Q1',
    numberLabel: 'Q1',
    year: '20 Batch · January 2022',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q15',
    layoutTag: 'Polymers vs. Monomers',
    text: 'Which of the following is <u>not</u> a polymer?',
    opts: ['Polyvinylchloride', 'Silicone', 'Elastomer', 'Ethylene', 'Perspex'],
    ans: 3,
    hints: [
      'Recall the difference between a macromolecular polymer chain and a small starting monomer molecule.',
      'Polyvinylchloride (PVC), silicone (polysiloxane), elastomers, and Perspex (PMMA) are all polymers.',
      'Ethylene (C₂H₄) is the small monomer gas polymerized to make polyethylene.'
    ],
    exp: '<strong>Polyvinylchloride (PVC)</strong>, <strong>silicone</strong> (polysiloxane, an inorganic-backbone polymer), <strong>elastomer</strong> (a class of cross-linked polymers), and <strong>Perspex</strong> (polymethyl methacrylate, PMMA) are all polymers.<br><br><strong>Ethylene</strong> ($\\text{C}_2\\text{H}_4$) is a small <em>monomer</em> molecule (not a polymer; its polymerized form is polyethylene).'
  },
  {
    id: 'MT20-Q2',
    numberLabel: 'Q2',
    year: '20 Batch · January 2022',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q15',
    layoutTag: 'Periodic Table · Metalloids',
    text: 'Which of the following is a metalloid?',
    opts: ['Steel', 'Stainless steel', 'Arsenic', 'Duralumin', 'None of the above'],
    ans: 2,
    hints: [
      'Metalloids (semi-metals) sit along the diagonal border between metals and non-metals in the periodic table: B, Si, Ge, As, Sb, Te.',
      'Steel, stainless steel, and Duralumin (Al–Cu alloy) are all metallic engineering alloys, not pure metalloids.',
      'Arsenic (As, Group 15) is a classic metalloid.'
    ],
    exp: '<strong>Arsenic (As)</strong> lies on the p-block metalloid staircase (alongside B, Si, Ge, Sb, and Te) and exhibits properties intermediate between metals and non-metals. Steel, stainless steel, and Duralumin are metallic alloys.'
  },
  {
    id: 'MT20-Q3',
    numberLabel: 'Q3',
    year: '20 Batch · January 2022',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q15',
    layoutTag: 'Materials Classification · Composites',
    text: 'Which of the following is/are a composite material/s?',
    opts: ['Steel', 'Brass', 'Wood', 'Glass fiber', 'Both iii and iv above'],
    ans: 2,
    hints: [
      'A composite consists of at least two distinct phases (typically a reinforcement phase embedded in a continuous matrix phase).',
      'Steel and brass are metallic alloys. Wood is a natural composite of cellulose fibers in a lignin matrix.',
      'Be careful with “glass fiber”: glass fiber by itself is a single-phase glass/ceramic reinforcement fiber, NOT a composite until embedded in a matrix (such as GFRP / fiberglass).'
    ],
    exp: '<strong>Wood</strong> is a classic natural <strong>composite material</strong> composed of strong cellulose fibers embedded within a lignin matrix.<br><br>• <strong>Steel</strong> (Fe–C) and <strong>Brass</strong> (Cu–Zn) are metallic alloys.<br>• <strong>Glass fiber</strong> alone is an amorphous silica-based ceramic/glass reinforcement phase — it only becomes a composite when combined with a matrix (e.g., glass-fiber-reinforced polymer, GFRP).'
  },
  {
    id: 'MT20-Q4',
    numberLabel: 'Q4',
    year: '20 Batch · January 2022',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q15',
    layoutTag: 'Quantum Numbers',
    text: 'Which of the following is true about the quantum numbers of an electron?',
    opts: [
      'Primary quantum number always equals secondary quantum number',
      'Primary quantum number always equals the number of secondary quantum numbers',
      'Number of magnetic quantum numbers is double that of the corresponding secondary quantum number',
      'Spin quantum number always equals primary quantum number',
      'Both ii and iii above are correct'
    ],
    ans: 1,
    hints: [
      'For principal (primary) quantum number n = 1, 2, 3, ..., the azimuthal (secondary) quantum number l takes integer values 0, 1, ..., n − 1.',
      'Count how many values l can take for a given n: from 0 up to n − 1 there are exactly n values.',
      'Check (iii) carefully: for a given l, the magnetic quantum number m_l runs from −l to +l, giving 2l + 1 values (not 2l).'
    ],
    exp: 'For a principal (primary) quantum number $n$, the azimuthal (secondary) quantum number takes values $l = 0, 1, 2, \\dots, n - 1$, which gives exactly $n$ distinct values of $l$. Hence <strong>Primary quantum number always equals the number of secondary quantum numbers</strong>.<br><br>• (i) False: $l \\le n - 1 < n$.<br>• (iii) False: $m_l \\in \\{-l, \\dots, 0, \\dots, +l\\}$ has $2l + 1$ values, not $2l$.<br>• (iv) False: spin quantum number is always $m_s = \\pm \\tfrac{1}{2}$.'
  },
  {
    id: 'MT20-Q5',
    numberLabel: 'Q5',
    year: '20 Batch · January 2022',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q15',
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
      'Think of Group 1 alkali metals (Li, Na, K) and Group 2 alkaline-earth metals (Mg, Ca) in the s-block.',
      'They have only 1 or 2 valence electrons (ns¹ or ns²), very low ionization energy, high chemical reactivity, and readily form cations.',
      'Because only 1–2 valence electrons participate in metallic bonding, are metals like Na and K hard or soft?'
    ],
    exp: 'The s-block light metals (Groups 1 and 2) have 1 or 2 outer-shell electrons, very low ionization energies, high chemical reactivity, and form cations ($\\text{M}^+$, $\\text{M}^{2+}$) readily. Because their metallic bonding is relatively weak (few delocalized electrons per large atom), they are typically <em>soft</em> (e.g., Na and K can be cut with a knife) — so <strong>They are hard</strong> is <strong>false</strong>.'
  },
  {
    id: 'MT20-Q6',
    numberLabel: 'Q6',
    year: '20 Batch · January 2022',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q15',
    layoutTag: 'Carbon Allotropes',
    text: 'Graphite and fullerene are ........... of carbon.',
    opts: ['isotopes', 'alloys', 'allotropes', 'variants', 'both iii and iv are correct'],
    ans: 2,
    hints: [
      'Isotopes differ in neutron number (e.g., ¹²C vs. ¹⁴C), while alloys are mixtures of metals.',
      'Graphite, diamond, graphene, and fullerenes (C₆₀) all consist purely of carbon atoms bonded in different structural arrangements.',
      'What is the specific chemical/materials term for distinct structural forms of the same element?'
    ],
    exp: 'Different structural modifications of the same chemical element in the same physical state (such as diamond, graphite, graphene, carbon nanotubes, and fullerenes for carbon) are specifically called <strong>allotropes</strong>. (Isotopes differ in nuclear mass number, alloys are metallic mixtures, and “variants” is not the scientific term.)'
  },
  {
    id: 'MT20-Q7',
    numberLabel: 'Q7',
    year: '20 Batch · January 2022',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q15',
    layoutTag: 'Periodic Table · d-Block Elements',
    text: 'The d-block elements are also known as',
    opts: ['Transient metals', 'Transition metals', 'Light metals', 'Dark metals', 'Heavy metals'],
    ans: 1,
    hints: [
      'Recall the four blocks of the periodic table: s-block (light/alkali/alkaline-earth metals), p-block, d-block, and f-block (lanthanides & actinides).',
      'The d-block spans Groups 3 to 12 in the middle of the periodic table, bridging the s- and p-blocks.',
      'Do not confuse “Transient” with the standard IUPAC name “Transition metals”.'
    ],
    exp: 'The d-block elements (Groups 3–12, characterized by progressive filling of inner $d$ orbitals) are formally known as <strong>Transition metals</strong>.'
  },
  {
    id: 'MT20-Q8',
    numberLabel: 'Q8',
    year: '20 Batch · January 2022',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q15',
    layoutTag: 'Electron Configuration · Bonding',
    givenData: ['Element X: $1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^2$'],
    text: 'The electron configuration of an element X is $1s^2\\;2s^2\\;2p^6\\;3s^2\\;3p^2$. What is the type of possible bond between atoms of element X?',
    opts: [
      "Van der Waal's bond",
      'Hydrogen bond',
      'Ionic bond',
      'Metallic bond',
      'Covalent bond'
    ],
    ans: 4,
    hints: [
      'Count the total electrons to identify element X: 2 + 2 + 6 + 2 + 2 = 14 (Silicon, Group 14).',
      'Identical atoms have zero electronegativity difference, ruling out ionic bonding.',
      'With 4 valence electrons (3s² 3p²), each atom shares electrons with four neighbors to complete its octet.'
    ],
    exp: 'Element X has atomic number $Z = 2 + 2 + 6 + 2 + 2 = 14$, which is <strong>Silicon (Si)</strong> in Group 14 with 4 valence electrons ($3s^2\\,3p^2$). Between identical atoms of X, electrons are shared equally to complete the valence octet (forming a tetrahedral $sp^3$ network), giving a <strong>Covalent bond</strong>.'
  },

  // ============================================================================
  // QUESTIONS 9–15 · BAND THEORY, FERMI FUNCTION, DIELECTRICS & SEMICONDUCTORS
  // ============================================================================
  {
    id: 'MT20-Q9',
    numberLabel: 'Q9',
    year: '20 Batch · January 2022',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q15',
    layoutTag: 'Band Theory · Valence Band',
    givenData: ['Element X (from Q8): $1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^2$'],
    text: 'The valence band of element X in Question 8 is',
    opts: ['3s', '3p', '3d', '4s', '4p'],
    ans: 1,
    hints: [
      'Write out the electron configuration of element X from Question 8: 1s² 2s² 2p⁶ 3s² 3p².',
      'In the simple atomic-orbital-to-band model, the outermost occupied atomic subshell broadens into the valence band.',
      'The highest occupied subshell of element X is 3p (also referenced directly in Question 10).'
    ],
    exp: 'Element X has configuration $1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^2$. Its outermost occupied subshell is <strong>3p</strong>, which broadens into the <strong>3p</strong> valence band in the solid (consistent with Question 10 asking about the $3p$ band of element X).'
  },
  {
    id: 'MT20-Q10',
    numberLabel: 'Q10',
    year: '20 Batch · January 2022',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q15',
    layoutTag: 'Band Theory · Number of States',
    givenData: ['Element X (from Q8): $1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^2$', 'Number of atoms $= N$'],
    text: 'Give the number of energy states within the 3p band of element X in Question 8, if the number of atoms present is N',
    opts: ['N', '2N', '3N', '6N', '9N'],
    ans: 3,
    hints: [
      'A p subshell (l = 1) has 2l + 1 = 3 orbitals (3p_x, 3p_y, 3p_z) per atom.',
      'By the Pauli exclusion principle, each orbital accommodates 2 electron spin states (m_s = +½ and −½).',
      'Multiply 3 orbitals × 2 spin states/orbital × N atoms = 6N energy states.'
    ],
    exp: 'For $l = 1$ ($3p$ subshell), each atom contributes $2l + 1 = 3$ spatial orbitals, and each orbital contains $2$ spin states ($m_s = \\pm\\tfrac{1}{2}$), giving $3 \\times 2 = 6$ electron quantum states per atom. Across $N$ atoms, the $3p$ band contains:<br>$$N \\times (2l + 1) \\times 2 = N \\times 3 \\times 2 = \\mathbf{6N}$$Total energy states in the $3p$ band is <strong>6N</strong> (of which $2N$ are occupied by the $3p^2$ electrons).'
  },
  {
    id: 'MT20-Q11',
    numberLabel: 'Q11',
    year: '20 Batch · January 2022',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q15',
    layoutTag: 'Fermi–Dirac Probability',
    givenData: [
      'Fermi function $\\to \\{\\exp[(E - E_F)/kT] + 1\\}^{-1}$',
      'Printed constant: $k = 8.314\\text{ J/mol/K}$',
      '$T = 25^\\circ\\text{C} = 298.15\\text{ K}$'
    ],
    text: 'The probability that an electron occupies the fermi level at $25^\\circ\\text{C}$ is\nFermi function $\\to \\{\\exp[(E - E_F)/kT] + 1\\}^{-1}$; $k = 8.314\\text{ J/mol/K}$',
    opts: ['0', '0.25', '0.5', '0.75', '1'],
    ans: 2,
    hints: [
      'At the Fermi level, the electron energy equals the Fermi energy: E = E_F.',
      'Substitute E − E_F = 0 into the Fermi–Dirac probability expression at any finite temperature T > 0 K.',
      'Since exp(0) = 1, f(E_F) = (1 + 1)⁻¹ = 1/2 = 0.5.'
    ],
    exp: 'Setting $E = E_F$ at $T = 25^\\circ\\text{C} = 298.15\\text{ K} > 0$ in the Fermi–Dirac distribution:<br>$$f(E_F) = \\frac{1}{\\exp\\!\\left(\\frac{E_F - E_F}{kT}\\right) + 1} = \\frac{1}{e^0 + 1} = \\frac{1}{1 + 1} = \\mathbf{0.5}$$At any temperature above $0\\text{ K}$, the occupation probability at the Fermi level is always <strong>0.5</strong>.<br><br><em>(Note: The printed value $8.314\\text{ J/mol/K}$ is the molar gas constant $R$ rather than Boltzmann’s constant $k_B = 1.38 \\times 10^{-23}\\text{ J/K}$, though the constant cancels out when $E = E_F$.)</em>'
  },
  {
    id: 'MT20-Q12',
    numberLabel: 'Q12',
    year: '20 Batch · January 2022',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q15',
    layoutTag: 'Band Structure of Metals',
    text: 'The highest energy band that is occupied by electrons of a metal at 300K is called the',
    opts: [
      'Conduction band',
      'Forbidden band',
      'Fermi band',
      'Valence band',
      'Both (i) and (iv) are correct'
    ],
    ans: 4,
    hints: [
      'Recall the two classic metallic band structures: a single partially filled outermost band (e.g., Cu, Na), or overlapping valence and conduction bands (e.g., Mg, Zn).',
      'In metals, there is no band gap separating the valence and conduction bands; the highest occupied states conduct freely.',
      'Because the outermost partially filled band acts as both the valence and conduction band (or they overlap around E_F), both (i) and (iv) apply.'
    ],
    exp: 'In a metal, there is no forbidden energy gap between valence and conduction states: in monovalent metals (e.g., Cu, Na), the single partially filled outermost band functions simultaneously as both the <strong>valence band</strong> and the <strong>conduction band</strong>; in divalent/multivalent metals (e.g., Mg), the valence and conduction bands overlap so electrons at $300\\text{ K}$ occupy states across the overlapping valence–conduction region. Hence <strong>Both (i) and (iv) are correct</strong>.'
  },
  {
    id: 'MT20-Q13',
    numberLabel: 'Q13',
    year: '20 Batch · January 2022',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q15',
    layoutTag: 'Fermi Level in Conductors',
    text: 'The fermi level of a conductor lies',
    opts: [
      'at the middle of the overlapping region of the conduction and valence bands',
      'at the top of the valence band',
      'at the bottom of the valence band',
      'at the top of the conduction band',
      'at the bottom of the conduction band'
    ],
    ans: 0,
    hints: [
      'In a metallic conductor, the valence band and conduction band overlap with zero forbidden gap.',
      'Free conduction requires occupied electron states immediately adjacent to empty states within the same energy region.',
      'Thus the Fermi level E_F lies inside the overlapping region (at its middle in the standard band diagram).'
    ],
    exp: 'In an overlapping-band metallic conductor, the valence and conduction bands overlap and the Fermi level $E_F$ lies inside the allowed states — specifically <strong>at the middle of the overlapping region of the conduction and valence bands</strong> — providing empty states immediately above occupied states for effortless electrical conduction.'
  },
  {
    id: 'MT20-Q14',
    numberLabel: 'Q14',
    year: '20 Batch · January 2022',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q15',
    layoutTag: 'Dielectric Materials · Mica',
    text: 'Mica is a dielectric material. Which of the following is true about mica?',
    opts: [
      'It is a conductor',
      'It is an insulator',
      'It is a semiconductor',
      'It exhibits polarization',
      'Both (ii) and (iv) are true'
    ],
    ans: 4,
    hints: [
      'By definition, a dielectric material is an electrical insulator that can be polarized by an applied electric field.',
      'Mica is widely used as a high-stability capacitor dielectric precisely because it blocks DC current while storing electrostatic energy via dipoles.',
      'Therefore both (ii) “It is an insulator” and (iv) “It exhibits polarization” are true.'
    ],
    exp: 'A <strong>dielectric</strong> (such as mica) is an <strong>electrical insulator</strong> (ii) that <strong>exhibits electric polarization</strong> (iv) when placed in an electric field, storing electrostatic energy without conducting DC current. Therefore, <strong>Both (ii) and (iv) are true</strong>.'
  },
  {
    id: 'MT20-Q15',
    numberLabel: 'Q15',
    year: '20 Batch · January 2022',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q15',
    layoutTag: 'Table · p-Type Semiconductor',
    dataTable: TABLE_Q15_PTYPE,
    text: 'Which of the following is true about a p-type semiconductor?',
    opts: [
      'holes · electrons · anions',
      'holes · electrons · cations',
      'electrons · holes · anions',
      'electrons · holes · cations',
      'holes · electrons · anions & cations'
    ],
    ans: 0,
    hints: [
      'A p-type semiconductor (e.g., Si doped with Group 13 Boron) has positively charged holes as majority carriers and electrons as minority carriers.',
      'Think carefully about the charge left on each fixed dopant atom after it generates a hole: a trivalent acceptor atom ACCEPTS an extra electron from a nearby Si bond.',
      'Gaining an electron turns each fixed acceptor atom into a negatively charged ion (an anion, e.g., B⁻).'
    ],
    exp: 'In a <strong>p-type semiconductor</strong> (e.g., Si doped with trivalent Group 13 acceptor atoms like B or Al):<br>• <strong>Majority carriers:</strong> holes ($h^+$)<br>• <strong>Minority carriers:</strong> electrons ($e^-$)<br>• <strong>Fixed ions present:</strong> each acceptor atom <em>accepts</em> an electron to complete four covalent bonds, becoming a fixed negatively charged ion — an <strong>anion</strong> (e.g., $\\text{B}^-$).<br><br>Hence row (i): <strong>holes · electrons · anions</strong>.'
  },

  // ============================================================================
  // QUESTIONS 16–21 · FIGURE 1 STRESS–STRAIN CURVES (MECHANICAL PROPERTIES)
  // ============================================================================
  {
    id: 'MT20-Q16',
    numberLabel: 'Q16',
    year: '20 Batch · January 2022',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q16–Q21 (Fig. 1)',
    layoutTag: 'Fig. 1 (1/6) · Stiff & Strong',
    sharedGroupId: 'mt20_fig1',
    sharedTitle: 'Questions 16–21 · Figure 1 Stress–Strain Curves',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt20-fig1',
    diagramLabel: 'Figure 1 · Stress (σ) vs. Strain (ε) Curves',
    diagramAlt: 'Stress versus strain graph showing curves A (steep, high stress), B (steep, low stress), C (gentle slope, high stress, large strain), and D (gentle slope, low stress).',
    text: 'In Figure 1, which material/s is/are stiff & strong?',
    opts: ['A', 'B', 'C', 'D', 'Both A & C'],
    ans: 0,
    hints: [
      'Stiffness is the initial slope (Young’s modulus E = σ / ε) of the stress–strain curve.',
      'Strength is the maximum stress σ reached on the vertical axis.',
      'Material A has both a steep initial slope (stiff) and the highest stress peak (strong).'
    ],
    exp: '<strong>Stiffness</strong> is measured by the initial elastic slope ($E = \\sigma / \\varepsilon$), and <strong>strength</strong> is measured by the maximum stress ($\\sigma_{\\max}$). Material <strong>A</strong> combines a steep initial slope (high $E$, stiff) with the highest stress level (strong). (Material C is strong but has a much gentler slope, so it is flexible rather than stiff.)'
  },
  {
    id: 'MT20-Q17',
    numberLabel: 'Q17',
    year: '20 Batch · January 2022',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q16–Q21 (Fig. 1)',
    layoutTag: 'Fig. 1 (2/6) · Flexible & Strong',
    sharedGroupId: 'mt20_fig1',
    sharedTitle: 'Questions 16–21 · Figure 1 Stress–Strain Curves',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt20-fig1',
    diagramLabel: 'Figure 1 · Stress (σ) vs. Strain (ε) Curves',
    diagramAlt: 'Stress versus strain graph showing curve C with a gentle slope reaching a high stress level.',
    text: 'In Figure 1, which material/s is/are flexible & strong?',
    opts: ['A', 'B', 'C', 'D', 'None of the above'],
    ans: 2,
    hints: [
      'Flexible means low stiffness (a gentle/shallow initial slope on the σ–ε plot).',
      'Strong means reaching a high stress value along the vertical σ axis.',
      'Material C has the gentle initial slope (flexible) yet rises to a high stress (strong).'
    ],
    exp: '<strong>Flexibility</strong> corresponds to a low Young’s modulus (gentle slope), while <strong>strength</strong> corresponds to a high peak stress $\\sigma_{\\max}$. Curve <strong>C</strong> has a shallow elastic slope yet climbs to a high fracture stress, making <strong>C</strong> flexible and strong.'
  },
  {
    id: 'MT20-Q18',
    numberLabel: 'Q18',
    year: '20 Batch · January 2022',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q16–Q21 (Fig. 1)',
    layoutTag: 'Fig. 1 (3/6) · Stiff & Weak',
    sharedGroupId: 'mt20_fig1',
    sharedTitle: 'Questions 16–21 · Figure 1 Stress–Strain Curves',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt20-fig1',
    diagramLabel: 'Figure 1 · Stress (σ) vs. Strain (ε) Curves',
    diagramAlt: 'Stress versus strain graph showing curve B with the same steep initial slope as A but ending at low stress.',
    text: 'In Figure 1, which material/s is/are stiff & weak?',
    opts: ['A', 'B', 'C', 'D', 'Both B & D'],
    ans: 1,
    hints: [
      'Stiff materials share the steep initial linear slope (A and B).',
      'Weak materials fail at a low stress on the vertical axis (B and D).',
      'The material that is both stiff and weak is B.'
    ],
    exp: 'Curve <strong>B</strong> shares the steep initial elastic slope of A (high $E \\implies$ <strong>stiff</strong>) but yields and fractures at a low stress value (<strong>weak</strong>). Hence <strong>B</strong> is stiff and weak.'
  },
  {
    id: 'MT20-Q19',
    numberLabel: 'Q19',
    year: '20 Batch · January 2022',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q16–Q21 (Fig. 1)',
    layoutTag: 'Fig. 1 (4/6) · Flexible & Weak',
    sharedGroupId: 'mt20_fig1',
    sharedTitle: 'Questions 16–21 · Figure 1 Stress–Strain Curves',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt20-fig1',
    diagramLabel: 'Figure 1 · Stress (σ) vs. Strain (ε) Curves',
    diagramAlt: 'Stress versus strain graph showing curve D with the same gentle initial slope as C and ending at the lowest stress.',
    text: 'In Figure 1, which material/s is/are flexible & weak?',
    opts: ['A', 'B', 'C', 'D', 'Both B & D'],
    ans: 3,
    hints: [
      'Flexible materials have the shallow initial slope (C and D).',
      'Weak materials reach only a low maximum stress (B and D).',
      'Material D has both the shallow slope and the lowest maximum stress.'
    ],
    exp: 'Curve <strong>D</strong> follows the shallow initial slope of C (low $E \\implies$ <strong>flexible</strong>) and levels off/fails at the lowest stress on the chart (<strong>weak</strong>). Therefore <strong>D</strong> is flexible and weak.'
  },
  {
    id: 'MT20-Q20',
    numberLabel: 'Q20',
    year: '20 Batch · January 2022',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q16–Q21 (Fig. 1)',
    layoutTag: 'Fig. 1 (5/6) · Percentage Elongation',
    sharedGroupId: 'mt20_fig1',
    sharedTitle: 'Questions 16–21 · Figure 1 Stress–Strain Curves',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt20-fig1',
    diagramLabel: 'Figure 1 · Stress (σ) vs. Strain (ε) Curves',
    diagramAlt: 'Stress versus strain graph showing curve C extending farthest right along the horizontal strain axis.',
    text: 'In Figure 1, which material/s has/have the greatest percentage elongation?',
    opts: ['A', 'B', 'C', 'D', 'Both A & D'],
    ans: 2,
    hints: [
      'Percentage elongation is directly proportional to the engineering strain at fracture (%EL = ε_f × 100%).',
      'Compare how far to the right each curve extends along the horizontal Strain (ε) axis.',
      'Curve C terminates farthest to the right on the strain axis.'
    ],
    exp: 'Percentage elongation is directly given by the fracture strain along the horizontal axis ($\\text{\\%EL} = \\varepsilon_f \\times 100\\%$). Curve <strong>C</strong> extends farthest to the right on the strain axis, giving it the <strong>greatest percentage elongation</strong>.'
  },
  {
    id: 'MT20-Q21',
    numberLabel: 'Q21',
    year: '20 Batch · January 2022',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q16–Q21 (Fig. 1)',
    layoutTag: 'Fig. 1 (6/6) · Toughness',
    sharedGroupId: 'mt20_fig1',
    sharedTitle: 'Questions 16–21 · Figure 1 Stress–Strain Curves',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt20-fig1',
    diagramLabel: 'Figure 1 · Stress (σ) vs. Strain (ε) Curves',
    diagramAlt: 'Stress versus strain graph comparing the similar elastic-plastic curve profiles of materials B and D.',
    text: "In Figure 1, if, 'maximum $\\sigma$' $\\times$ 'maximum $\\varepsilon$' values are equal for materials B and D, which of the following will be true?",
    opts: [
      'Material B equals Material D in strength',
      'Material B equals Material D in ductility',
      'Material B equals Material D in hardness',
      'Material B equals Material D in toughness',
      'None of the above is true'
    ],
    ans: 3,
    hints: [
      'Check the individual properties first: B has higher σ_max (stronger), while D has larger ε_max (more ductile) — ruling out (i), (ii), and (iii).',
      'Check the physical dimensions of σ × ε: stress (N/m²) × strain (dimensionless) = J/m³, energy absorbed per unit volume.',
      'Energy absorbed per unit volume up to fracture (area under the σ–ε curve) defines Toughness.'
    ],
    exp: 'From Figure 1, Material B has higher strength ($\\sigma_{\\max,B} > \\sigma_{\\max,D}$) while Material D has greater ductility ($\\varepsilon_{\\max,D} > \\varepsilon_{\\max,B}$), ruling out equal strength, ductility, or hardness.<br><br><strong>Toughness</strong> is the mechanical energy absorbed per unit volume up to fracture — the area under the stress–strain curve ($U_T = \\int_0^{\\varepsilon_{\\max}} \\sigma\\,d\\varepsilon$, units $\\text{Pa} = \\text{J/m}^3$). Because curves B and D share similar elastic–plastic profiles whose area scales with $\\sigma_{\\max} \\times \\varepsilon_{\\max}$, equal $\\sigma_{\\max} \\times \\varepsilon_{\\max}$ indicates that <strong>Material B equals Material D in toughness</strong>.<br><br><em>(Note: Strictly speaking, exact toughness depends on the integral $\\int \\sigma\\,d\\varepsilon$ and thus also on curve shape/fill factor, not solely the bounding product $\\sigma_{\\max}\\varepsilon_{\\max}$.)</em>'
  },

  // ============================================================================
  // QUESTIONS 22–23 · HARDNESS TESTING & STRAIN HARDENING
  // ============================================================================
  {
    id: 'MT20-Q22',
    numberLabel: 'Q22',
    year: '20 Batch · January 2022',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q22–Q32',
    layoutTag: 'Hardness Testing · Indenters',
    text: 'Which of the following hardness measurements use/s ball shaped intenders?',
    opts: ['Brinell', 'Vickers', 'Rockwell C', 'Rockwell E', 'Both i and iv'],
    ans: 4,
    hints: [
      'Recall the indenter geometry for each test: Vickers uses a square-based diamond pyramid, and Rockwell C uses a conical diamond Brale indenter.',
      'Brinell uses a hardened steel or tungsten carbide spherical ball (typically 10 mm diameter).',
      'Rockwell E (for soft metals/polymers) uses a 1/8-inch steel ball indenter — so both (i) and (iv) use ball indenters.'
    ],
    exp: 'Check each hardness test indenter:<br>• <strong>Brinell (i):</strong> hardened steel or tungsten-carbide <strong>ball</strong> (typically $10\\text{ mm}$ diameter).<br>• <strong>Vickers (ii):</strong> square-based diamond pyramid ($136^\\circ$).<br>• <strong>Rockwell C (iii):</strong> spheroconical diamond (Brale) cone.<br>• <strong>Rockwell E (iv):</strong> $1/8\\text{-inch}$ ($3.175\\text{ mm}$) steel <strong>ball</strong>.<br><br>Therefore <strong>Both i and iv</strong> use ball-shaped indenters.<br><br><em>(Note: “intenders” in the printed paper is a typographical error for “indenters”.)</em>'
  },
  {
    id: 'MT20-Q23',
    numberLabel: 'Q23',
    year: '20 Batch · January 2022',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q22–Q32',
    layoutTag: 'Tensile Test · Strain Hardening',
    text: 'During tensile test of metals, after yielding, the gradient of the stress-strain curve continues to decrease up to the necking point. It is an indication that',
    opts: [
      'the material is becoming stronger',
      'the material is becoming harder',
      'the material is becoming stiffer',
      'Only (i) and (ii) are correct',
      'All (i), (ii) and (iii) are correct'
    ],
    ans: 3,
    hints: [
      'Between the yield point and the UTS (onset of necking), the metal undergoes uniform plastic deformation and strain (work) hardening.',
      'Dislocation multiplication and entanglement raise the stress needed for further deformation — making the metal stronger AND harder.',
      'Does plastic cold work increase Young’s modulus (stiffness)? No — stiffness is controlled by interatomic bonding and stays essentially constant (and the decreasing tangent slope certainly does not indicate rising stiffness).'
    ],
    exp: 'Between yielding and the onset of necking (UTS), the stress continues to rise along a concave-down curve (positive but decreasing slope $d\\sigma/d\\varepsilon \\to 0$ at UTS) due to <strong>strain hardening (work hardening)</strong>:<br>• <strong>(i) True:</strong> Increasing dislocation density raises the flow/yield stress — the metal becomes <strong>stronger</strong>.<br>• <strong>(ii) True:</strong> Higher resistance to dislocation motion directly increases <strong>hardness</strong>.<br>• <strong>(iii) False:</strong> <strong>Stiffness</strong> (Young’s modulus $E$) depends on interatomic bond forces and does not increase with plastic deformation.<br><br>Hence <strong>Only (i) and (ii) are correct</strong>.'
  },

  // ============================================================================
  // QUESTIONS 24–32 · POLYMER DEGRADATION & METALLIC CORROSION
  // ============================================================================
  {
    id: 'MT20-Q24',
    numberLabel: 'Q24',
    year: '20 Batch · January 2022',
    unit: 'Degradation',
    section: 'Multiple Choice · Q22–Q32',
    layoutTag: 'Polymer Degradation · Nature',
    text: 'Deterioration of polymers due to the reaction with environment is not called corrosion because those reactions are .............. in nature.',
    opts: [
      'electro chemical',
      'electro physical',
      'physiochemical',
      'thermo chemical',
      'thermo physical'
    ],
    ans: 2,
    hints: [
      'Metallic corrosion involves anodic oxidation and cathodic reduction (electron transfer) — i.e., electrochemical reactions.',
      'Polymers are generally covalent electrical insulators, so their environmental deterioration does not proceed via electrochemical cells.',
      'Instead, polymer degradation involves combined physical (swelling, dissolution) and chemical (bond scission, oxidation) processes: physiochemical.'
    ],
    exp: 'Whereas metallic corrosion is fundamentally <em>electrochemical</em> in nature, environmental deterioration of polymers is termed <em>degradation</em> because it involves both physical (swelling, dissolution) and chemical (chain scission, oxidation) processes — i.e., it is <strong>physiochemical</strong> (physicochemical) in nature.'
  },
  {
    id: 'MT20-Q25',
    numberLabel: 'Q25',
    year: '20 Batch · January 2022',
    unit: 'Degradation',
    section: 'Multiple Choice · Q22–Q32',
    layoutTag: 'Polymer Degradation · Terminology',
    text: 'Which of the following terms is not related to polymer degradation?',
    opts: ['fission', 'scission', 'bond rupture', 'swelling', 'dissolution'],
    ans: 0,
    hints: [
      'Standard polymer degradation mechanisms include swelling, dissolution, and bond rupture / chain scission.',
      'Spot the nuclear-physics lookalike for “scission”.',
      'Fission is the splitting of an atomic nucleus, whereas polymer chain cleavage is called scission.'
    ],
    exp: '<strong>Scission</strong> (polymer chain cleavage), <strong>bond rupture</strong>, <strong>swelling</strong>, and <strong>dissolution</strong> are all standard mechanisms of polymer degradation. By contrast, <strong>fission</strong> refers to nuclear splitting of atomic nuclei and is unrelated to polymer degradation.'
  },
  {
    id: 'MT20-Q26',
    numberLabel: 'Q26',
    year: '20 Batch · January 2022',
    unit: 'Degradation',
    section: 'Multiple Choice · Q22–Q32',
    layoutTag: 'Polymer Photo-Degradation',
    text: 'Main agent of photo-degradation of polymers is',
    opts: ['Gamma rays', 'Ultraviolet rays', 'X-rays', 'Infrared rays', 'Beta rays'],
    ans: 1,
    hints: [
      '“Photo-degradation” refers to degradation induced by sunlight/optical radiation in service.',
      'Infrared photons carry too little energy to break covalent C–C or C–H polymer bonds, while gamma/X-rays are ionizing radiation rather than solar photo-degradation.',
      'Solar ultraviolet (UV) photons have energies (~300–400 kJ/mol) matching covalent polymer bond strengths.'
    ],
    exp: '<strong>Ultraviolet rays</strong> (solar UV radiation, $\\lambda \\approx 290\\text{–}400\\text{ nm}$) carry photon energies comparable to covalent C–C and C–H bond energies ($\\sim 300\\text{–}400\\text{ kJ/mol}$), initiating free-radical bond rupture and chain scission. Hence <strong>Ultraviolet rays</strong> are the main agent of polymer photo-degradation.'
  },
  {
    id: 'MT20-Q27',
    numberLabel: 'Q27',
    year: '20 Batch · January 2022',
    unit: 'Degradation',
    section: 'Multiple Choice · Q22–Q32',
    layoutTag: 'Standard Electrochemical Cell EMF',
    givenData: ['Voltmeter reading between Zn and Cu $= 1.1\\text{ V}$', 'Standard conditions ($1\\text{ M}$, $25^\\circ\\text{C}$)'],
    text: 'A voltmeter connected between Zn-electrode and Cu-electrode showed an initial reading of 1.1V. If the cell is formed under standard conditions, what is the overall potential of the Zn-Cu cell?',
    opts: [
      '$1.1 \\times 2 = 2.2\\text{V}$',
      '1.1V',
      '$1.1/2 = 0.55\\text{V}$',
      '$1.1^2 = 1.21\\text{V}$',
      '$\\sqrt{1.1} = 1.05\\text{V}$'
    ],
    ans: 1,
    hints: [
      'An open-circuit high-impedance voltmeter connected across the two electrodes directly measures the cell EMF.',
      'Check the standard reduction potentials of the Daniell cell: E°(Cu²⁺/Cu) = +0.34 V and E°(Zn²⁺/Zn) = −0.76 V.',
      'E°_cell = (+0.34 V) − (−0.76 V) = 1.10 V — identical to the initial voltmeter reading!'
    ],
    exp: 'An ideal voltmeter connected between the two electrodes reads the open-circuit electromotive force (overall cell potential) directly:<br>$$E^\\circ_{\\text{cell}} = E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}} - E^\\circ_{\\text{Zn}^{2+}/\\text{Zn}} = (+0.34\\text{ V}) - (-0.76\\text{ V}) = \\mathbf{1.10\\text{ V}}$$Thus the overall potential of the Zn–Cu cell is simply <strong>1.1V</strong>.'
  },
  {
    id: 'MT20-Q28',
    numberLabel: 'Q28',
    year: '20 Batch · January 2022',
    unit: 'Degradation',
    section: 'Multiple Choice · Q22–Q32',
    layoutTag: 'Galvanic Corrosion · Three-Metal Couple',
    givenData: ['Reactivity order: $\\text{Zn} > \\text{Fe (steel)} > \\text{Cu}$', 'Electrolyte: sea water', 'Cu wire exposed only at connection points'],
    text: 'A piece of steel is connected to a piece of zinc by a copper wire and placed in a sea water environment. The copper wire has been insulated other than at the points where it is connected to the other metals. If the reactivity is in the order of zinc>iron>copper, which of the following will be true?',
    opts: [
      'All 3 metals will corrode by uniform corrosion',
      'Only steel and zinc will corrode by uniform corrosion because copper is insulated',
      'Both steel and zinc will undergo galvanic corrosion at places where the copper wire is connected to',
      'No damage will be done to copper due to corrosion',
      'Both iii and iv are correct'
    ],
    ans: 4,
    hints: [
      'Because copper is bare at the points where it contacts steel and zinc in seawater, dissimilar metals are electrically coupled in an electrolyte — creating galvanic corrosion rather than uniform corrosion.',
      'Copper is the least reactive (most noble) of the three metals (Zn > Fe > Cu), so copper acts cathodically and suffers no corrosion damage (iv is true).',
      'Because both Fe and Zn are more reactive than Cu, localized galvanic attack occurs where the uninsulated copper wire contacts them (iii and iv).'
    ],
    exp: 'Because the copper wire is uninsulated right at the contact junctions in seawater, dissimilar metals meet in an aggressive electrolyte:<br>• <strong>(iii) True:</strong> Both zinc and iron (steel) are more active/anodic than copper ($\\text{Zn} > \\text{Fe} > \\text{Cu}$), so localized galvanic corrosion occurs where the exposed copper wire connects to them.<br>• <strong>(iv) True:</strong> Copper is the most noble (cathodic) metal in the series, so <strong>no corrosion damage occurs to copper</strong>.<br><br>Hence <strong>Both iii and iv are correct</strong>.<br><br><em>(Engineering note: In a compact, low-IR-drop seawater assembly with a sufficiently large nearby zinc anode, zinc can also polarize and sacrificially protect the steel piece as a whole.)</em>'
  },
  {
    id: 'MT20-Q29',
    numberLabel: 'Q29',
    year: '20 Batch · January 2022',
    unit: 'Degradation',
    section: 'Multiple Choice · Q22–Q32',
    layoutTag: 'Galvanic Coatings · Tinplate vs. Galvanized Steel',
    text: 'The base metal of a Sn-coated steel sheet of 2m long and 1m wide got exposed to oxygen atmosphere due to a scratch formed on the surface. What will be the consequence of this?',
    opts: [
      'Corrosion of the coating metal will expose the whole base metal',
      'Both the base metal and the coating metal will undergo uniform corrosion',
      'Corrosion of the base metal will start from the scratched region',
      'Base metal will still be protected from corrosion by the coating metal',
      'The consequence depends on the thickness of the sheet'
    ],
    ans: 2,
    hints: [
      'Compare the reactivity of tin (Sn, E° = −0.14 V) and iron/steel (Fe, E° = −0.44 V) — do NOT confuse Sn-coated steel with Zn-coated galvanized steel!',
      'Tin is MORE noble (less reactive) than iron, so a tin coating acts strictly as a physical barrier, NOT a sacrificial anode.',
      'Once scratched, the tiny exposed steel region becomes a small anode coupled to a huge tin cathode, causing rapid corrosion of the base metal at the scratch.'
    ],
    exp: 'Unlike zinc, <strong>tin (Sn)</strong> is <em>more noble</em> than iron ($E^\\circ_{\\text{Sn}^{2+}/\\text{Sn}} = -0.14\\text{ V} > E^\\circ_{\\text{Fe}^{2+}/\\text{Fe}} = -0.44\\text{ V}$). Therefore, once a scratch breaks the tin barrier, the exposed steel acts as a tiny <strong>anode</strong> coupled to the huge $2\\text{ m} \\times 1\\text{ m}$ tin <strong>cathode</strong>, and accelerated <strong>corrosion of the base metal will start from the scratched region</strong>.'
  },
  {
    id: 'MT20-Q30',
    numberLabel: 'Q30',
    year: '20 Batch · January 2022',
    unit: 'Degradation',
    section: 'Multiple Choice · Q22–Q32',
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
      'An oxygen concentration gradient creates an electrochemical concentration cell where the oxygen-depleted region becomes anodic (corrodes) and the oxygen-rich region becomes cathodic.',
      'This mechanism is directly named “differential aeration corrosion” (i).',
      'Tight stagnant gaps (crevices) become depleted in dissolved O₂ relative to the bulk solution — driving crevice corrosion (ii), whereas general corrosion is uniform.'
    ],
    exp: 'A spatial difference in dissolved $\\text{O}_2$ concentration establishes an oxygen concentration cell in which the oxygen-starved area acts as the anode and corrodes:<br>• <strong>(i) Differential aeration corrosion:</strong> the direct name for oxygen concentration-cell corrosion.<br>• <strong>(ii) Crevice corrosion:</strong> localized attack inside stagnant crevices driven by oxygen depletion relative to the aerated exterior.<br>• <strong>(iii) General (uniform) corrosion</strong> occurs evenly across an exposed surface without differential aeration.<br><br>Hence <strong>Only (i) and (ii)</strong>.'
  },
  {
    id: 'MT20-Q31',
    numberLabel: 'Q31',
    year: '20 Batch · January 2022',
    unit: 'Degradation',
    section: 'Multiple Choice · Q22–Q32',
    layoutTag: 'Corrosion Prevention · Sacrificial Anodes',
    text: 'Magnesium rods are used to prevent corrosion of boilers. Corrosion prevention method used here is known as',
    opts: [
      'Impressed current cathodic protection',
      'Sacrificial anodic protection',
      'Inhibition',
      'Cathodic protection',
      'Both ii and iv'
    ],
    ans: 4,
    hints: [
      'Magnesium is much more electrochemically active than steel, so it oxidizes preferentially and supplies electrons to the steel boiler without any external power supply (ruling out impressed current).',
      'Forcing the protected steel boiler to act as the cathode is Cathodic protection (iv).',
      'Using a consumable Mg rod as the anode is commonly termed “sacrificial anodic protection” (sacrificial anode cathodic protection) — so both (ii) and (iv) apply.'
    ],
    exp: 'Magnesium is far more active than steel ($E^\\circ_{\\text{Mg}^{2+}/\\text{Mg}} = -2.37\\text{ V}$ vs. $E^\\circ_{\\text{Fe}^{2+}/\\text{Fe}} = -0.44\\text{ V}$). A Mg rod connected to a steel boiler corrodes preferentially as a <strong>sacrificial anode</strong> (commonly referred to in engineering chemistry texts as <strong>sacrificial anodic protection</strong>, ii), supplying electrons that force the steel boiler to become the protected cathode (<strong>cathodic protection</strong>, iv). No external DC source is used (ruling out ICCP).<br><br>Hence <strong>Both ii and iv</strong>.'
  },
  {
    id: 'MT20-Q32',
    numberLabel: 'Q32',
    year: '20 Batch · January 2022',
    unit: 'Degradation',
    section: 'Multiple Choice · Q22–Q32',
    layoutTag: 'Passivation · Stainless Steel',
    text: 'Stainless is usually protected from general corrosion by',
    opts: [
      '$\\text{FeO}$ layer',
      '$\\text{Fe}_2\\text{O}_3$ layer',
      '$\\text{Fe}_3\\text{O}_4$ layer',
      '$\\text{Cr}_2\\text{O}_3$ layer',
      'Combination of all four layers above'
    ],
    ans: 3,
    hints: [
      'Stainless steel requires at least ~10.5–12 wt% chromium (Cr) alloyed into iron.',
      'Iron oxides (rust: FeO, Fe₂O₃, Fe₃O₄) are porous and flake off rather than protecting steel.',
      'Chromium reacts with oxygen to form a thin, dense, adherent, self-healing passive chromium(III) oxide film.'
    ],
    exp: 'Stainless steel contains $\\ge 10.5\\text{–}12\\text{ wt\\%}$ chromium, which spontaneously forms a nanometre-thick, dense, non-porous, self-healing passive <strong>$\\text{Cr}_2\\text{O}_3$ layer</strong> (chromium(III) oxide) that isolates the underlying steel from corrosive environments.<br><br><em>(Note: The printed question omits the word “steel” after “Stainless”.)</em>'
  },

  // ============================================================================
  // QUESTIONS 33–35 · FCC UNIT CELL GEOMETRY & THEORETICAL DENSITY
  // ============================================================================
  {
    id: 'MT20-Q33',
    numberLabel: 'Q33',
    year: '20 Batch · January 2022',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q33–Q35',
    layoutTag: 'FCC (111) Plane Area · Lattice Parameter',
    givenData: ['Crystal structure: FCC', 'Area of $(111)$ plane inside unit cell $= 0.14\\text{ nm}^2$'],
    text: '(111) plane of a FCC unit cell has an area of $0.14\\text{ nm}^2$. Find the lattice parameter.',
    opts: ['2 Å', '4 Å', '6 Å', '8 Å', '16 Å'],
    ans: 1,
    hints: [
      'Inside a cubic unit cell of edge a, the (111) plane forms an equilateral triangle connecting (a,0,0), (0,a,0), and (0,0,a).',
      'Each side of this equilateral triangle is a face diagonal s = a√2, so its area is A = (√3 / 4) s² = (√3 / 2) a².',
      'Solve a = √(2 × 0.14 / √3) nm ≈ 0.402 nm, then convert nm to Å (1 nm = 10 Å).'
    ],
    exp: 'Inside a cubic unit cell of side $a$, the $(111)$ plane is an equilateral triangle whose sides are face diagonals of length $s = a\\sqrt{2}$:<br>$$A_{(111)} = \\frac{\\sqrt{3}}{4} s^2 = \\frac{\\sqrt{3}}{4}(a\\sqrt{2})^2 = \\frac{\\sqrt{3}}{2} a^2$$Setting $A_{(111)} = 0.14\\text{ nm}^2$:<br>$$a = \\sqrt{\\frac{2 \\times 0.14}{\\sqrt{3}}} = \\sqrt{0.16166} = 0.402\\text{ nm} = 4.02\\text{ Å} \\approx \\mathbf{4\\text{ Å}}$$Thus the lattice parameter is <strong>4 Å</strong>.'
  },
  {
    id: 'MT20-Q34',
    numberLabel: 'Q34',
    year: '20 Batch · January 2022',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q33–Q35',
    layoutTag: 'FCC Atomic Radius',
    givenData: ['Structure from Q33: FCC', 'Lattice parameter $a \\approx 4\\text{ Å}$'],
    text: 'Find the atomic radius for the structure given in Q33?',
    opts: ['0.35 Å', '0.7 Å', '1.4 Å', '2.8 Å', '5.6 Å'],
    ans: 2,
    hints: [
      'In an FCC unit cell, atoms touch along the face diagonal (length a√2).',
      'Four atomic radii span one face diagonal: 4R = a√2, so R = a√2 / 4.',
      'Substitute a = 4 Å: R = (4√2) / 4 = √2 ≈ 1.41 Å ≈ 1.4 Å.'
    ],
    exp: 'In an FCC crystal, atoms touch along the face diagonal, giving $4R = a\\sqrt{2}$:<br>$$R = \\frac{a\\sqrt{2}}{4} = \\frac{4\\text{ Å} \\times \\sqrt{2}}{4} = \\sqrt{2}\\text{ Å} = 1.414\\text{ Å} \\approx \\mathbf{1.4\\text{ Å}}$$(Using unrounded $a = 4.021\\text{ Å}$ likewise gives $R = 1.42\\text{ Å} \\approx 1.4\\text{ Å}$.) Hence the atomic radius is <strong>1.4 Å</strong>.'
  },
  {
    id: 'MT20-Q35',
    numberLabel: 'Q35',
    year: '20 Batch · January 2022',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q33–Q35',
    layoutTag: 'FCC Theoretical Density',
    givenData: ['Structure from Q33: FCC ($n = 4$ atoms/cell)', '$a = 4\\text{ Å} = 4 \\times 10^{-8}\\text{ cm}$', 'Atomic mass $M = 102\\text{ g/mol}$', '$N_A = 6.022 \\times 10^{23}\\text{ mol}^{-1}$'],
    text: 'Find the theoretical density of a material having the structure given in Q33, if the atomic mass is $102\\text{ g/mol}$.',
    opts: [
      '$5.3\\text{ g/cm}^3$',
      '$10.6\\text{ g/cm}^3$',
      '$53\\text{ g/cm}^3$',
      '$106\\text{ g/cm}^3$',
      '$1.06\\text{ g/cm}^3$'
    ],
    ans: 1,
    hints: [
      'Use the theoretical density formula ρ = (n · M) / (N_A · a³), with n = 4 atoms per unit cell for FCC.',
      'Convert the lattice parameter from Å to cm carefully: a = 4 Å = 4 × 10⁻⁸ cm, so a³ = 64 × 10⁻²⁴ cm³.',
      'Compute ρ = (4 × 102) / (6.022 × 10²³ × 64 × 10⁻²⁴) = 408 / 38.54 ≈ 10.6 g/cm³.'
    ],
    exp: 'For an FCC unit cell ($n = 4$ atoms/cell) with $a = 4\\text{ Å} = 4 \\times 10^{-8}\\text{ cm}$ and $M = 102\\text{ g/mol}$:<br>$$\\rho = \\frac{n \\cdot M}{N_A \\cdot a^3} = \\frac{4 \\times 102}{(6.022 \\times 10^{23})(4 \\times 10^{-8})^3} = \\frac{408}{38.54} = 10.59\\text{ g/cm}^3 \\approx \\mathbf{10.6\\text{ g/cm}^3}$$Therefore the theoretical density is <strong>$10.6\\text{ g/cm}^3$</strong>.'
  },

  // ============================================================================
  // QUESTIONS 36–43 · FIGURE 2 CUBIC UNIT CELL (CRYSTAL STRUCTURE)
  // ============================================================================
  {
    id: 'MT20-Q36',
    numberLabel: 'Q36',
    year: '20 Batch · January 2022',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q36–Q43 (Fig. 2)',
    layoutTag: 'Fig. 2 (1/8) · Miller Indices AGC',
    sharedGroupId: 'mt20_fig2',
    sharedTitle: 'Questions 36–43 · Figure 2 Cubic Unit Cell',
    sharedContext: SHARED_FIG2_CONTEXT,
    diagram: 'mt20-fig2',
    diagramLabel: 'Figure 2 · Cubic Unit Cell ABCDEFGH',
    diagramAlt: 'Cubic unit cell with back face E, D, C, H and front face F, G, B, A.',
    text: 'In figure 2, the miller indices of plane AGC could be',
    opts: ['[111]', '(111)', '(1,1,1)', '(110)', '(1,1,0)'],
    ans: 1,
    hints: [
      'Notice the three vertices A, G, and C are the three edges away from corner B — forming a diagonal triangle cutting all three axes at intercept 1 if B is chosen as the origin.',
      'Square brackets [111] denote a crystallographic DIRECTION, whereas round parentheses (hkl) denote a PLANE.',
      'Miller indices for planes NEVER include commas between indices — so choose (111), not (1,1,1).'
    ],
    exp: 'Taking corner $B$ as the origin (with positive axes along $BA$, $BC$, and $BG$), plane $AGC$ intercepts all three axes at $(1, 1, 1)$, belonging to the $\\{111\\}$ family.<br><br>• <strong>[111]</strong> is wrong because square brackets denote a <em>direction</em>.<br>• <strong>(1,1,1)</strong> is wrong because standard Miller plane notation omits commas.<br>• <strong>(111)</strong> is the valid plane notation. Hence <strong>(111)</strong>.'
  },
  {
    id: 'MT20-Q37',
    numberLabel: 'Q37',
    year: '20 Batch · January 2022',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q36–Q43 (Fig. 2)',
    layoutTag: 'Fig. 2 (2/8) · Miller Indices AEDB',
    sharedGroupId: 'mt20_fig2',
    sharedTitle: 'Questions 36–43 · Figure 2 Cubic Unit Cell',
    sharedContext: SHARED_FIG2_CONTEXT,
    diagram: 'mt20-fig2',
    diagramLabel: 'Figure 2 · Cubic Unit Cell ABCDEFGH',
    diagramAlt: 'Cubic unit cell ABCDEFGH showing diagonal plane AEDB spanning from edge AB to edge ED.',
    text: 'In figure 2, the miller indices of plane AEDB could be',
    opts: ['(100)', '(1,0,0)', '(110)', '(1,1,0)', 'Both (iii) and (iv) correct'],
    ans: 2,
    hints: [
      'Plane AEDB joins bottom-front edge AB to top-back edge ED — a diagonal rectangular slice across the cube.',
      'With origin at H (axes along HA, HE, HC), plane AEDB cuts the HA and HE axes at 1 and runs parallel to HC (intercept ∞) → reciprocals (1, 1, 0).',
      'Watch out for the trap in (iv) and (v): Miller indices are NEVER separated by commas!'
    ],
    exp: 'Taking corner $H$ as the origin with axes along $HA$, $HE$, and $HC$, plane $AEDB$ intercepts $HA$ at $1$, $HE$ at $1$, and is parallel to $HC$ (intercept $\\infty$). Taking reciprocals gives <strong>(110)</strong>.<br><br>Commas are strictly forbidden in standard Miller index notation (ruling out `(1,1,0)` and `(v)`).'
  },
  {
    id: 'MT20-Q38',
    numberLabel: 'Q38',
    year: '20 Batch · January 2022',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q36–Q43 (Fig. 2)',
    layoutTag: 'Fig. 2 (3/8) · {110} Plane Family',
    sharedGroupId: 'mt20_fig2',
    sharedTitle: 'Questions 36–43 · Figure 2 Cubic Unit Cell',
    sharedContext: SHARED_FIG2_CONTEXT,
    diagram: 'mt20-fig2',
    diagramLabel: 'Figure 2 · Cubic Unit Cell ABCDEFGH',
    diagramAlt: 'Cubic unit cell ABCDEFGH used to identify diagonal {110} planes AGDH, FECB, and EGBH.',
    text: 'In figure 2, plane/s belong/s to {110} family is/are',
    opts: ['AGDH', 'FECB', 'EGBH', 'All of the above', 'Both i and ii'],
    ans: 3,
    hints: [
      'A {110} plane in a cube is a diagonal rectangle joining two diagonally opposite parallel edges of the unit cell.',
      'Check each plane with H(0,0,0), A(1,0,0), C(0,1,0), E(0,0,1): AGDH connects parallel edges AH and GD; FECB connects FE and CB.',
      'Check EGBH too: it connects the two diagonally opposite vertical edges EH and GB — all three are {110} planes!'
    ],
    exp: 'Assigning coordinates $H(0,0,0)$, $A(1,0,0)$, $C(0,1,0)$, $E(0,0,1)$ (so $B(1,1,0)$, $F(1,0,1)$, $D(0,1,1)$, $G(1,1,1)$):<br>• <strong>AGDH:</strong> joins opposite parallel edges $AH$ and $GD$ $\\implies (0\\bar{1}1) \\in \\{110\\}$.<br>• <strong>FECB:</strong> joins opposite parallel edges $FE$ and $CB$ $\\implies (011) \\in \\{110\\}$.<br>• <strong>EGBH:</strong> joins opposite parallel vertical edges $EH$ and $GB$ $\\implies (1\\bar{1}0) \\in \\{110\\}$.<br><br>All three belong to the $\\{110\\}$ family $\\implies$ <strong>All of the above</strong>.'
  },
  {
    id: 'MT20-Q39',
    numberLabel: 'Q39',
    year: '20 Batch · January 2022',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q36–Q43 (Fig. 2)',
    layoutTag: 'Fig. 2 (4/8) · <111> Direction Family',
    sharedGroupId: 'mt20_fig2',
    sharedTitle: 'Questions 36–43 · Figure 2 Cubic Unit Cell',
    sharedContext: SHARED_FIG2_CONTEXT,
    diagram: 'mt20-fig2',
    diagramLabel: 'Figure 2 · Cubic Unit Cell ABCDEFGH',
    diagramAlt: 'Cubic unit cell ABCDEFGH used to identify body-diagonal <111> directions.',
    text: 'In figure 2, direction/s belong/s to $<111>$ family is/are',
    opts: ['EG', 'EB', 'EH', 'AD', 'Both ii and iv'],
    ans: 4,
    hints: [
      'In a cube, the <111> family consists of the space (body) diagonals connecting diametrically opposite corners.',
      'Check each pair: EG is a top-face diagonal (<110>), and EH is a vertical cube edge (<100>).',
      'Both EB (back-top-left to front-bottom-right) and AD (front-bottom-left to back-top-right) are body diagonals in <111>.'
    ],
    exp: 'Using $H(0,0,0)$, $A(1,0,0)$, $C(0,1,0)$, $E(0,0,1)$:<br>• <strong>EG:</strong> $(1,1,1) - (0,0,1) = [110] \\in \\langle 110 \\rangle$ (face diagonal).<br>• <strong>EB:</strong> $(1,1,0) - (0,0,1) = [11\\bar{1}] \\in \\langle 111 \\rangle$ (body diagonal).<br>• <strong>EH:</strong> $(0,0,0) - (0,0,1) = [00\\bar{1}] \\in \\langle 100 \\rangle$ (cube edge).<br>• <strong>AD:</strong> $(0,1,1) - (1,0,0) = [\\bar{1}11] \\in \\langle 111 \\rangle$ (body diagonal).<br><br>Hence <strong>Both ii and iv</strong> belong to $\\langle 111 \\rangle$.'
  },
  {
    id: 'MT20-Q40',
    numberLabel: 'Q40',
    year: '20 Batch · January 2022',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q36–Q43 (Fig. 2)',
    layoutTag: 'Fig. 2 (5/8) · Close-Packed Direction',
    sharedGroupId: 'mt20_fig2',
    sharedTitle: 'Questions 36–43 · Figure 2 Cubic Unit Cell',
    sharedContext: SHARED_FIG2_CONTEXT,
    diagram: 'mt20-fig2',
    diagramLabel: 'Figure 2 · Cubic Unit Cell ABCDEFGH',
    diagramAlt: 'Cubic unit cell ABCDEFGH showing body diagonal direction FC.',
    text: 'If direction FC is a close packed direction, to which lattice the unit cell shown in figure 2 belongs to?',
    opts: [
      'BCC',
      'FCC',
      'Simple cubic',
      'Both (i) and (ii)',
      'Direction FC cannot be a close packed direction for any of the cubic structures'
    ],
    ans: 0,
    hints: [
      'Identify the geometry of vector FC: F(1,0,1) is front-top-left, and C(0,1,0) is back-bottom-right.',
      'FC = [1̄ 1 1̄] is a body diagonal belonging to the <111> family.',
      'Atoms touch continuously along the body diagonal <111> exclusively in a Body-Centered Cubic (BCC) lattice.'
    ],
    exp: 'Corner $F(1,0,1)$ and corner $C(0,1,0)$ are diametrically opposite across the cube center, so direction $FC = [\\bar{1}1\\bar{1}] \\in \\langle 111 \\rangle$ is a <strong>body diagonal</strong>.<br><br>Close-packed directions in cubic lattices are: Simple Cubic $\\to \\langle 100 \\rangle$, FCC $\\to \\langle 110 \\rangle$, and <strong>BCC $\\to \\langle 111 \\rangle$</strong>. Thus the unit cell is <strong>BCC</strong>.'
  },
  {
    id: 'MT20-Q41',
    numberLabel: 'Q41',
    year: '20 Batch · January 2022',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q36–Q43 (Fig. 2)',
    layoutTag: 'Fig. 2 (6/8) · Close-Packed Plane Check',
    sharedGroupId: 'mt20_fig2',
    sharedTitle: 'Questions 36–43 · Figure 2 Cubic Unit Cell',
    sharedContext: SHARED_FIG2_CONTEXT,
    diagram: 'mt20-fig2',
    diagramLabel: 'Figure 2 · Cubic Unit Cell ABCDEFGH',
    diagramAlt: 'Cubic unit cell ABCDEFGH showing diagonal {110} plane ACDF.',
    text: 'If plane ACDF is a close packed plane, to which lattice the unit cell shown in Figure 2 belongs to?',
    opts: [
      'BCC',
      'FCC',
      'Simple cubic',
      'Both (i) and (ii)',
      'Plane ACDF cannot be a close packed plane for any cubic structure'
    ],
    ans: 4,
    hints: [
      'Identify the plane family of ACDF: A(1,0,0), C(0,1,0), D(0,1,1), F(1,0,1) joins opposite vertical edges AF and CD → a {110} plane.',
      'Careful! A true close-packed plane has 6-fold hexagonal touching spheres with planar packing fraction π/(2√3) ≈ 90.7%.',
      'In BCC, {110} is the most densely packed plane (83.3%), NOT a close-packed plane — no cubic structure has close-packed {110} planes!'
    ],
    exp: 'Plane $ACDF$ has normal $(110) \\in \\{110\\}$. A true <strong>close-packed plane</strong> requires spheres arranged in a close-packed hexagonal layer with planar packing fraction $\\frac{\\pi}{2\\sqrt{3}} \\approx 90.7\\%$ (achieved only on FCC $\\{111\\}$ and HCP $(0001)$ planes).<br><br>On $\\{110\\}$, the planar packing fraction is only $83.3\\%$ in BCC (most densely packed, but <em>not</em> close-packed), $55.5\\%$ in FCC, and $55.5\\%$ in Simple Cubic. Therefore, <strong>Plane ACDF cannot be a close packed plane for any cubic structure</strong>.'
  },
  {
    id: 'MT20-Q42',
    numberLabel: 'Q42',
    year: '20 Batch · January 2022',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q36–Q43 (Fig. 2)',
    layoutTag: 'Fig. 2 (7/8) · FCC Close-Packed Plane',
    sharedGroupId: 'mt20_fig2',
    sharedTitle: 'Questions 36–43 · Figure 2 Cubic Unit Cell',
    sharedContext: SHARED_FIG2_CONTEXT,
    diagram: 'mt20-fig2',
    diagramLabel: 'Figure 2 · Cubic Unit Cell ABCDEFGH',
    diagramAlt: 'Cubic unit cell ABCDEFGH used to identify the FCC close-packed {111} plane AGC.',
    text: 'If the structure shown in Figure 2 is FCC, which of the following planes will be close packed?',
    opts: ['HBGE', 'ABDE', 'AGC', 'HABC', 'None of the above'],
    ans: 2,
    hints: [
      'In an FCC structure, the close-packed planes belong exclusively to the {111} family.',
      'Check the family of each option: HBGE and ABDE are diagonal {110} planes, while HABC is the bottom {100} face.',
      'Plane AGC belongs to the {111} family (as found in Q36).'
    ],
    exp: 'In an <strong>FCC</strong> crystal, the close-packed planes are the $\\{111\\}$ planes (planar packing fraction $\\frac{\\pi}{2\\sqrt{3}} \\approx 90.7\\%$). Identifying each plane:<br>• $HBGE \\in \\{110\\}$, $ABDE \\in \\{110\\}$, $HABC \\in \\{100\\}$<br>• <strong>$AGC \\in \\{111\\}$</strong> $\\implies$ <strong>AGC</strong> is close-packed in FCC.'
  },
  {
    id: 'MT20-Q43',
    numberLabel: 'Q43',
    year: '20 Batch · January 2022',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q36–Q43 (Fig. 2)',
    layoutTag: 'Fig. 2 (8/8) · BCC Close-Packed Plane',
    sharedGroupId: 'mt20_fig2',
    sharedTitle: 'Questions 36–43 · Figure 2 Cubic Unit Cell',
    sharedContext: SHARED_FIG2_CONTEXT,
    diagram: 'mt20-fig2',
    diagramLabel: 'Figure 2 · Cubic Unit Cell ABCDEFGH',
    diagramAlt: 'Cubic unit cell ABCDEFGH illustrating that BCC possesses no close-packed planes.',
    text: 'If the structure shown in Figure 2 is BCC, which of the following planes will be close packed?',
    opts: ['OBGE', 'ABDE', 'AGC', 'OABC', 'None of the above'],
    ans: 4,
    hints: [
      'Recall the key crystallographic distinction tested in Q41: does BCC have any truly close-packed plane (90.7% planar packing)?',
      'Even setting aside the printed typo O for H in OBGE and OABC, BOTH HBGE and ABDE are {110} planes (packing fraction 83.3%).',
      'BCC has NO close-packed planes at all — only close-packed <111> directions!'
    ],
    exp: '<strong>BCC has no close-packed planes</strong>: its densest plane family $\\{110\\}$ achieves a planar packing fraction of only $\\frac{3\\pi}{8\\sqrt{2}} \\approx 83.3\\% < 90.7\\%$ (and notably both $ABDE$ and $(H)BGE$ are $\\{110\\}$ planes anyway). Therefore <strong>None of the above</strong>.<br><br><em>(Note: “OBGE” and “OABC” in the printed paper contain a typographical error “O” in place of vertex “H”.)</em>'
  },

  // ============================================================================
  // QUESTIONS 44–48 · ASHBY MATERIALS SELECTION METHODOLOGY
  // ============================================================================
  {
    id: 'MT20-Q44',
    numberLabel: 'Q44',
    year: '20 Batch · January 2022',
    unit: 'Selection of Materials',
    section: 'Multiple Choice · Q44–Q48',
    layoutTag: 'Materials Selection (1/5) · Objectives',
    sharedGroupId: 'mt20_selection',
    sharedTitle: 'Questions 44–48 · Ashby Materials Selection Framework',
    sharedContext: SHARED_SELECTION_CONTEXT,
    text: 'An engineering application demands maximizing thermal conductivity. Thus,',
    opts: [
      "'Thermal conduction' is the function in this application",
      "'Maximizing the thermal conductivity' is the objective here",
      "'Thermal conductivity' is a constraint here",
      "'Thermal conductivity' can be used to screen the candidate materials for this application",
      'Both ii and iv are correct'
    ],
    ans: 1,
    hints: [
      'In Ashby’s Translation step, an Objective is always what the designer seeks to MAXIMIZE or MINIMIZE.',
      'A Constraint is a non-negotiable threshold/limit used during Screening; an Objective is used during Ranking, NOT Screening.',
      'Therefore “Maximizing the thermal conductivity” is the objective (ii), and (iv) is false because objectives rank rather than screen.'
    ],
    exp: 'In Ashby’s materials selection methodology:<br>• <strong>Objective:</strong> what is to be maximized or minimized $\\implies$ <strong>‘Maximizing the thermal conductivity’ is the objective here</strong> (ii).<br>• <strong>Constraints</strong> (not objectives) are used to <em>screen</em> candidates, whereas objectives are used to <em>rank</em> surviving candidates (ruling out iii, iv, and v).'
  },
  {
    id: 'MT20-Q45',
    numberLabel: 'Q45',
    year: '20 Batch · January 2022',
    unit: 'Selection of Materials',
    section: 'Multiple Choice · Q44–Q48',
    layoutTag: 'Materials Selection (2/5) · Screening',
    sharedGroupId: 'mt20_selection',
    sharedTitle: 'Questions 44–48 · Ashby Materials Selection Framework',
    sharedContext: SHARED_SELECTION_CONTEXT,
    text: 'Power transmission cables should not fail under windy conditions. Which property should then be used to screen the candidate materials for this application?',
    opts: [
      'Strength',
      'Corrosion resistance',
      'Hardness',
      'Electrical resistivity',
      'Ductility'
    ],
    ans: 0,
    hints: [
      'Identify the specific constraint given in the question: “should not fail under windy conditions”.',
      'Wind imposes mechanical drag and tensile loading on suspended overhead cables.',
      'Preventing yielding or fracture under mechanical load requires screening by sufficient Strength.'
    ],
    exp: 'Strong winds apply lateral drag and additional tensile load to overhead power transmission cables. The constraint “should not fail under windy conditions” means the cable must withstand these mechanical stresses without yielding or snapping, so candidate materials must be screened by tensile <strong>Strength</strong>.'
  },
  {
    id: 'MT20-Q46',
    numberLabel: 'Q46',
    year: '20 Batch · January 2022',
    unit: 'Selection of Materials',
    section: 'Multiple Choice · Q44–Q48',
    layoutTag: 'Materials Selection (3/5) · Constraint & Screening',
    sharedGroupId: 'mt20_selection',
    sharedTitle: 'Questions 44–48 · Ashby Materials Selection Framework',
    sharedContext: SHARED_SELECTION_CONTEXT,
    text: 'Hardness is the pre-dominant property requirement for a wood working nail. Hence, hardness is used to',
    opts: [
      'screen the candidate materials since it is a constraint',
      'rank the candidate materials since it is a free variable',
      'screen the candidate materials since it is a free variable',
      'rank the candidate materials since it is a constraint',
      'hardness is not a pre-dominant property requirement for wood working nails'
    ],
    ans: 0,
    hints: [
      'Match each Ashby translation term to its selection stage: Constraints → Screening; Objectives → Ranking.',
      'Free variables are unconstrained design parameters (such as material choice or cross-section), not screening/ranking criteria.',
      'A non-negotiable property requirement is a constraint, which is used to screen out unsuitable materials.'
    ],
    exp: 'In Ashby’s selection procedure, essential property requirements are translated as <strong>constraints</strong>, and constraints are used to <strong>screen</strong> out candidate materials that fail to meet the threshold (whereas <em>objectives</em> are used to <em>rank</em> the remaining candidates). Thus hardness is used to <strong>screen the candidate materials since it is a constraint</strong>.'
  },
  {
    id: 'MT20-Q47',
    numberLabel: 'Q47',
    year: '20 Batch · January 2022',
    unit: 'Selection of Materials',
    section: 'Multiple Choice · Q44–Q48',
    layoutTag: 'Materials Selection (4/5) · Concrete Nails',
    sharedGroupId: 'mt20_selection',
    sharedTitle: 'Questions 44–48 · Ashby Materials Selection Framework',
    sharedContext: SHARED_SELECTION_CONTEXT,
    text: "What should be the 'objective' in selecting the suitable material for concrete nails?",
    opts: [
      'Maximizing hardness',
      'Maximizing strength',
      'Maximizing ductility',
      'Minimizing ductility',
      'Increasing corrosion resistance'
    ],
    ans: 0,
    hints: [
      'Concrete (masonry) is a hard ceramic/aggregate composite — far harder than wood.',
      'A soft or overly ductile nail will blunt or bend immediately when hammered into concrete, while minimizing ductility would make it dangerously brittle.',
      'Concrete nails are made from specially hardened high-carbon steel to maximize hardness so the tip penetrates concrete.'
    ],
    exp: 'Unlike woodworking nails, concrete (masonry) nails must penetrate hard cementitious/aggregate concrete without tip blunting or surface deformation under hammer impact. Hence the primary objective is <strong>Maximizing hardness</strong> (achieved using quenched and tempered high-carbon steel, while preserving enough toughness to avoid shattering).'
  },
  {
    id: 'MT20-Q48',
    numberLabel: 'Q48',
    year: '20 Batch · January 2022',
    unit: 'Selection of Materials',
    section: 'Multiple Choice · Q44–Q48',
    layoutTag: 'Materials Selection (5/5) · Cost vs. Mass Objective',
    sharedGroupId: 'mt20_selection',
    sharedTitle: 'Questions 44–48 · Ashby Materials Selection Framework',
    sharedContext: SHARED_SELECTION_CONTEXT,
    text: 'In which of the following applications, minimizing the cost will not be an objective in selecting the materials?',
    opts: [
      'Down market cars',
      'Washing machines',
      'Floor tiles',
      'Aircraft fuselage',
      'Mountain bikes'
    ],
    ans: 3,
    hints: [
      'Compare mass-market consumer products (budget cars, appliances, floor tiles) with aerospace structures.',
      'In aerospace engineering, every kilogram saved dramatically reduces lifetime fuel consumption and increases payload.',
      'For an aircraft fuselage, minimizing mass/weight overrides minimizing material cost.'
    ],
    exp: 'Mass-market consumer products (down-market cars, washing machines, floor tiles, and commercial mountain bikes) prioritize <em>minimizing cost</em>. By contrast, in aerospace design such as an <strong>Aircraft fuselage</strong>, <strong>minimizing mass</strong> is the overriding objective — justifying expensive high-specific-strength alloys (Al–Li, Ti) and carbon-fiber composites rather than minimizing material cost.'
  },

  // ============================================================================
  // QUESTIONS 49–56 · NANOTECHNOLOGY, CARBON NANOTUBES & GRAPHENE
  // ============================================================================
  {
    id: 'MT20-Q49',
    numberLabel: 'Q49',
    year: '20 Batch · January 2022',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q49–Q56',
    layoutTag: 'Carbon Nanotube · Radius Calculation',
    givenData: ['C–C bond length $a_{\\text{C-C}} = 1.42\\text{ Å}$', 'Chiral indices $(n, m) = (12, 7)$'],
    text: 'If C-C bond length is $1.42\\text{ Å}$, the radius of a $(12,7)$ carbon nanotube is',
    opts: ['0.65 nm', '7.5 Å', '7.5 nm', '13 nm', '13 Å'],
    ans: 0,
    hints: [
      'First find the graphene lattice constant: a = √3 × a_(C–C) = √3 × 1.42 Å ≈ 2.46 Å.',
      'Diameter is d = (a / π) √(n² + nm + m²); compute 12² + 12(7) + 7² = 144 + 84 + 49 = 277.',
      'Remember the question asks for RADIUS (r = d / 2), NOT diameter (13 Å is the diameter trap!): r ≈ 6.51 Å = 0.65 nm.'
    ],
    exp: 'The graphene lattice parameter is $a = \\sqrt{3}\\,a_{\\text{C-C}} = \\sqrt{3}(1.42\\text{ Å}) = 2.4595\\text{ Å}$. For $(n, m) = (12, 7)$:<br>$$d = \\frac{a}{\\pi}\\sqrt{n^2 + nm + m^2} = \\frac{2.4595}{\\pi}\\sqrt{12^2 + 12(7) + 7^2} = \\frac{2.4595\\sqrt{277}}{\\pi} = 13.03\\text{ Å}$$Dividing by $2$ to obtain the radius:<br>$$r = \\frac{d}{2} = 6.515\\text{ Å} = \\mathbf{0.65\\text{ nm}}$$Hence the radius is <strong>0.65 nm</strong> (note that $13\\text{ Å}$ is the <em>diameter</em>, a classic factor-of-2 trap).'
  },
  {
    id: 'MT20-Q50',
    numberLabel: 'Q50',
    year: '20 Batch · January 2022',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q50–Q51 (Fig. 3)',
    layoutTag: 'Fig. 3 (1/2) · CNT Chiral Indices',
    sharedGroupId: 'mt20_fig3',
    sharedTitle: 'Questions 50–51 · Figure 3 Graphene Chiral Vectors',
    sharedContext: SHARED_FIG3_CONTEXT,
    diagram: 'mt20-fig3',
    diagramLabel: 'Figure 3 · Graphene Lattice & Chiral Vectors A, B, C',
    diagramAlt: 'Hexagonal graphene lattice showing three chiral vectors A = (10,0), B = (8,7), and C = (12,3).',
    text: 'Figure 3 represents the chiral vector of three different nanotubes. Chiral indexes of three nanotubes are',
    opts: [
      '(10,10), (8,8), (12,3)',
      '(10,0), (8,7), (12,3)',
      '(8,7), (10,0), (11,3)',
      '(10,10), (8,7), (12,3)',
      '(9,0), (7,8), (12,3)'
    ],
    ans: 1,
    hints: [
      'Take primitive lattice vectors a₁ horizontally right (0°) and a₂ up-right (+60°), each spanning one hexagon center-to-center distance.',
      'Vector A runs purely along the +60° zigzag direction (so it is a zigzag (n, 0) tube, ruling out (10,10) armchair); carefully count the 10 lattice steps from tail to tip → (10,0).',
      'Count B (8 horizontal + 7 up-right → (8,7)) and C (12 horizontal + 3 up-right → (12,3)).'
    ],
    exp: 'Using graphene lattice vectors $\\vec{a}_1$ ($0^\\circ$, horizontal right) and $\\vec{a}_2$ ($+60^\\circ$, up-right) where each step moves across one hexagon pitch:<br>• <strong>Vector A:</strong> $10$ steps purely along the $+60^\\circ$ zigzag direction $\\implies \\mathbf{(10,0)}$ (zigzag).<br>• <strong>Vector B:</strong> $8$ steps along $\\vec{a}_1$ and $7$ steps along $\\vec{a}_2$ $\\implies \\mathbf{(8,7)}$ (chiral).<br>• <strong>Vector C:</strong> $12$ steps along $\\vec{a}_1$ and $3$ steps along $\\vec{a}_2$ $\\implies \\mathbf{(12,3)}$ (chiral).<br><br>Hence the chiral indices are <strong>(10,0), (8,7), (12,3)</strong>.'
  },
  {
    id: 'MT20-Q51',
    numberLabel: 'Q51',
    year: '20 Batch · January 2022',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q50–Q51 (Fig. 3)',
    layoutTag: 'Fig. 3 (2/2) · CNT Electrical Properties',
    sharedGroupId: 'mt20_fig3',
    sharedTitle: 'Questions 50–51 · Figure 3 Graphene Chiral Vectors',
    sharedContext: SHARED_FIG3_CONTEXT,
    diagram: 'mt20-fig3',
    diagramLabel: 'Figure 3 · Graphene Lattice & Chiral Vectors A, B, C',
    diagramAlt: 'Hexagonal graphene lattice with chiral vectors A = (10,0), B = (8,7), and C = (12,3).',
    givenData: ['From Q50: $A = (10,0)$, $B = (8,7)$, $C = (12,3)$', 'Metallic / quasi-metallic condition: $(n - m) = 3k$'],
    text: 'Which of the following is true about the electrical properties of the nanotubes given in Figure3?',
    opts: [
      'A is metallic, B and C are semiconducting',
      'A and C are semiconducting, B is metallic',
      'A is a small band gap semiconductor',
      'C is a large band gap semiconductor',
      'All above are incorrect'
    ],
    ans: 4,
    hints: [
      'Test (n − m) mod 3 for each nanotube from Q50: A = (10,0) → 10; B = (8,7) → 1; C = (12,3) → 9.',
      'Only C has (n − m) divisible by 3 (9 = 3×3), so C is metallic (or quasi-metallic with a tiny curvature-induced band gap), while A and B are semiconducting (ruling out i and ii).',
      'Check (iii) and (iv): A (n − m ≠ 3k) is a regular/moderate-to-large bandgap semiconductor (~1 eV), whereas C (n − m = 3k, n ≠ m) is metallic/tiny-gap — so (iii) and (iv) are swapped and ALL statements i–iv are incorrect!'
    ],
    exp: 'Applying the SWCNT chirality rule to $A = (10,0)$, $B = (8,7)$, and $C = (12,3)$:<br>• <strong>A $(10,0)$:</strong> $n - m = 10 \\not\\equiv 0 \\pmod 3 \\implies$ <strong>semiconducting</strong> (moderate/large bandgap $E_g \\approx 1.0\\text{ eV}$, <em>not</em> metallic and <em>not</em> a curvature-induced small-gap tube).<br>• <strong>B $(8,7)$:</strong> $n - m = 1 \\not\\equiv 0 \\pmod 3 \\implies$ <strong>semiconducting</strong> (<em>not</em> metallic).<br>• <strong>C $(12,3)$:</strong> $n - m = 9 = 3(3) \\equiv 0 \\pmod 3$ ($n \\neq m$) $\\implies$ <strong>metallic</strong> (or quasi-metallic with a tiny curvature-induced bandgap, <em>not</em> a large-bandgap semiconductor).<br><br>Every statement (i)–(iv) is false, so <strong>All above are incorrect</strong>.'
  },
  {
    id: 'MT20-Q52',
    numberLabel: 'Q52',
    year: '20 Batch · January 2022',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q49–Q56',
    layoutTag: 'Carbon Nanotube · Chiral Index from Diameter',
    givenData: ['$d = \\frac{a}{\\pi}\\sqrt{n^2 + nm + m^2}$'],
    text: 'The diameter of a particular carbon nanotube is given by $\\frac{6\\sqrt{3}\\,a}{\\pi}$, where $a$ is the lattice parameter of graphene. The chiral index of the nanotube is;',
    opts: ['(3,6)', '(4,5)', '(5,6)', '(6,6)', '(4,4)'],
    ans: 3,
    hints: [
      'Equate the general CNT diameter formula d = (a / π) √(n² + nm + m²) to (6√3 a) / π.',
      'Cancel a / π and square both sides: n² + nm + m² = (6√3)² = 36 × 3 = 108.',
      'For an armchair tube (n, n), n² + n² + n² = 3n² = 108 → n² = 36 → n = 6, giving (6,6).'
    ],
    exp: 'Comparing $d = \\frac{a}{\\pi}\\sqrt{n^2 + nm + m^2}$ with $d = \\frac{6\\sqrt{3}\\,a}{\\pi}$:<br>$$\\sqrt{n^2 + nm + m^2} = 6\\sqrt{3} \\implies n^2 + nm + m^2 = 36 \\times 3 = 108$$Testing the choices: $(3,6) \\to 63$; $(4,5) \\to 61$; $(5,6) \\to 91$; $(4,4) \\to 48$; and for <strong>$(6,6)$</strong>:<br>$$6^2 + (6)(6) + 6^2 = 36 + 36 + 36 = \\mathbf{108}$$Thus the chiral index is <strong>(6,6)</strong>.'
  },
  {
    id: 'MT20-Q53',
    numberLabel: 'Q53',
    year: '20 Batch · January 2022',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q49–Q56',
    layoutTag: 'Graphene Synthesis Methods',
    text: 'Which of the following method is most suitable to synthesize single layer graphene?',
    opts: [
      'Chemical vapor deposition',
      'Photolithography',
      'Mechanical exfoliation',
      'Chemical exfoliation',
      'i, iii and iv'
    ],
    ans: 4,
    hints: [
      'Check which option is NOT a graphene synthesis method at all: Photolithography is a micro/nanopatterning technique, not a synthesis process.',
      'Both Chemical Vapor Deposition (bottom-up growth on Cu foil) and Mechanical Exfoliation (Scotch-tape cleavage) produce single-layer graphene.',
      'Chemical exfoliation (e.g., graphite oxide exfoliation and reduction) is also a standard graphene synthesis route — making (i), (iii), and (iv) all valid synthesis methods.'
    ],
    exp: '• <strong>Chemical vapor deposition (i):</strong> bottom-up growth of large-area single-layer graphene (e.g., from $\\text{CH}_4$ on Cu foil).<br>• <strong>Mechanical exfoliation (iii):</strong> top-down Scotch-tape cleavage producing pristine single-layer graphene flakes.<br>• <strong>Chemical exfoliation (iv):</strong> scalable top-down exfoliation of graphite via oxidation/intercalation to single-layer graphene oxide / reduced graphene oxide.<br>• <strong>Photolithography (ii):</strong> a lithographic <em>patterning</em> method, not a graphene synthesis technique.<br><br>Hence <strong>i, iii and iv</strong>.'
  },
  {
    id: 'MT20-Q54',
    numberLabel: 'Q54',
    year: '20 Batch · January 2022',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q49–Q56',
    layoutTag: 'Properties of Graphene',
    text: 'Which of the following is correct about graphene?',
    opts: [
      'Graphene is the material with the highest known density',
      'Graphene is flexible, yet has high mechanical strength',
      'Graphene has high electrical conductivity but poor thermal conductivity',
      'Both i and ii are correct',
      'All are incorrect'
    ],
    ans: 1,
    hints: [
      'Check (i): Carbon is a very light element — graphene is ultra-lightweight (osmium has the highest elemental density), so (i) is false.',
      'Check (iii): Graphene has one of the highest known thermal conductivities (~3,000–5,000 W/m·K), so (iii) is false.',
      'Check (ii): An atomically thin sp² carbon sheet bends easily (flexible) yet exhibits ~130 GPa intrinsic tensile strength!'
    ],
    exp: '• <strong>(i) False:</strong> Graphene is ultra-lightweight (low density, areal density $\\sim 0.77\\text{ mg/m}^2$), nowhere near the highest-density materials like osmium.<br>• <strong>(ii) True:</strong> Because it is a one-atom-thick sheet of strong $sp^2$ C–C bonds, <strong>graphene is flexible, yet has high mechanical strength</strong> (intrinsic tensile strength $\\sim 130\\text{ GPa}$, modulus $\\sim 1\\text{ TPa}$).<br>• <strong>(iii) False:</strong> Graphene has exceptionally <em>high</em> thermal conductivity ($\\sim 3{,}000\\text{–}5{,}000\\text{ W/m}\\cdot\\text{K}$).'
  },
  {
    id: 'MT20-Q55',
    numberLabel: 'Q55',
    year: '20 Batch · January 2022',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q49–Q56',
    layoutTag: 'Nanoparticle Atom Count · FCC Copper',
    givenData: ['Cu crystal structure: FCC ($4$ atoms/unit cell)', 'Lattice parameter $a = 3.61\\text{ Å} = 0.361\\text{ nm}$', 'Spherical nanoparticle diameter $D = 5\\text{ nm}$ ($R = 2.5\\text{ nm}$)'],
    text: 'Cu has a FCC structure with a lattice parameter of $3.61\\text{ Å}$. How many Cu atoms are there in a spherical Cu nanoparticle with a diameter of $5\\text{ nm}$?',
    opts: ['1391', '2782', '5564', '11129', '44516'],
    ans: 2,
    hints: [
      'Compute the sphere volume using radius R = D / 2 = 2.5 nm (do NOT use D = 5 nm!): V_sphere = (4/3)π(2.5)³ ≈ 65.45 nm³.',
      'Compute the FCC unit cell volume: a = 3.61 Å = 0.361 nm, so V_cell = (0.361)³ ≈ 0.04705 nm³ → N_cells ≈ 1391.2.',
      'Do not stop at the number of unit cells (1391)! Multiply by 4 atoms per FCC unit cell: 4 × 1391.2 ≈ 5564.'
    ],
    exp: 'Convert $a = 3.61\\text{ Å} = 0.361\\text{ nm}$ and use radius $R = D/2 = 2.5\\text{ nm}$:<br>$$V_{\\text{sphere}} = \\frac{4}{3}\\pi R^3 = \\frac{4}{3}\\pi (2.5\\text{ nm})^3 = 65.450\\text{ nm}^3$$$$V_{\\text{cell}} = a^3 = (0.361\\text{ nm})^3 = 0.047046\\text{ nm}^3$$Number of FCC unit cells inside the sphere:<br>$$N_{\\text{cells}} = \\frac{65.450}{0.047046} = 1{,}391.2$$Since FCC contains $4$ atoms per unit cell:<br>$$N_{\\text{atoms}} = 4 \\times 1{,}391.2 = 5{,}564.8 \\approx \\mathbf{5564}$$Thus the nanoparticle contains approximately <strong>5564</strong> Cu atoms.'
  },
  {
    id: 'MT20-Q56',
    numberLabel: 'Q56',
    year: '20 Batch · January 2022',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q49–Q56',
    layoutTag: 'Nanoparticle Size Definition',
    text: 'At least one dimension of a nanoparticle should be measured as;',
    opts: [
      'Close to 1nm',
      'Less than 100 nm',
      'Greater than 100 nm',
      'Less than 1000 nm',
      'Less than 10 nm'
    ],
    ans: 1,
    hints: [
      'Recall the standard nanoscale range defined by ISO/NNI.',
      'The nanoscale spans approximately 1 nm to 100 nm.',
      'Thus at least one dimension of a nanomaterial/nanoparticle must be less than 100 nm.'
    ],
    exp: 'By standard nanotechnology convention (ISO/NNI), the nanoscale extends up to $100\\text{ nm}$, so at least one dimension of a nanomaterial/nanoparticle is <strong>Less than 100 nm</strong>.'
  },

  // ============================================================================
  // QUESTIONS 57–60 · FUNCTIONAL PROPERTIES (OPTICAL, SENSING, MAGNETIC, SMART)
  // ============================================================================
  {
    id: 'MT20-Q57',
    numberLabel: 'Q57',
    year: '20 Batch · January 2022',
    unit: 'Functional Properties',
    section: 'Multiple Choice · Q57–Q60',
    layoutTag: 'Optical Properties',
    text: 'Which of the following is/are optical property/properties of a material?',
    opts: [
      'Transparency',
      'Piezoelectricity',
      'Photoluminescence',
      'Both ii and iii',
      'Both i and iii'
    ],
    ans: 4,
    hints: [
      'Optical properties describe how a material interacts with electromagnetic radiation (light): transmission, reflection, absorption, refraction, and luminescence.',
      'Piezoelectricity is an electromechanical property (stress ↔ voltage), NOT an optical property.',
      'Both transparency (light transmission) and photoluminescence (light emission following photon absorption) are optical properties.'
    ],
    exp: '• <strong>Transparency (i):</strong> an <em>optical</em> property describing transmission of visible light through a material.<br>• <strong>Piezoelectricity (ii):</strong> an <em>electromechanical</em> property (mechanical stress generating electric voltage), not optical.<br>• <strong>Photoluminescence (iii):</strong> an <em>optical</em> property where a material absorbs photons and re-emits light.<br><br>Hence <strong>Both i and iii</strong>.'
  },
  {
    id: 'MT20-Q58',
    numberLabel: 'Q58',
    year: '20 Batch · January 2022',
    unit: 'Functional Properties',
    section: 'Multiple Choice · Q57–Q60',
    layoutTag: 'Figure 4 · Graphene FET Gas Sensor',
    diagram: 'mt20-fig4',
    diagramLabel: 'Figure 4 · Graphene-Based Field Effect Transistor Gas Sensor',
    diagramAlt: 'Schematic diagram of a graphene FET gas sensor with Source, Drain, Graphene layer on SiO2 substrate, adsorbing gas molecules, ammeter A, and DC supply.',
    text: 'Figure 4 shows a schematic diagram of a gas sensor developed using a graphene-based field effect transistor. Which functional property of graphene is most important for this application?',
    opts: [
      'High specific surface area',
      'Tunable electrical properties',
      'Flexibility',
      'Lower thermal expansion',
      'Transparency'
    ],
    ans: 1,
    hints: [
      'Look closely at Figure 4: the device is a Field Effect Transistor (FET) connected to an ammeter A measuring source–drain current.',
      'Distinguish a structural/geometric feature (“high specific surface area”) from a FUNCTIONAL transduction property.',
      'When gas molecules adsorb on graphene, charge transfer alters carrier density and tunes graphene’s electrical conductivity, producing the current change read by ammeter A.'
    ],
    exp: 'In a graphene-based field effect transistor (GFET) gas sensor (Figure 4), adsorbed gas molecules donate or withdraw charge (chemical gating), shifting graphene’s carrier concentration and measurably changing the source–drain current recorded by ammeter $A$. This transduction relies directly on graphene’s <strong>Tunable electrical properties</strong>.<br><br><em>(While high specific surface area is a helpful geometric/structural characteristic for gas adsorption, tunable electrical properties is the essential functional sensing property.)</em>'
  },
  {
    id: 'MT20-Q59',
    numberLabel: 'Q59',
    year: '20 Batch · January 2022',
    unit: 'Functional Properties',
    section: 'Multiple Choice · Q57–Q60',
    layoutTag: 'Magnetic Data Storage · Hard Disk Drives',
    text: 'Magnetic nanoparticles are used to increase the data storage capacity of hard disk drives. Which of the following properties of magnetic nanoparticles are important for this application?',
    opts: [
      'Ability to remove the magnetization instantly when the magnetic field is removed',
      'Ability to generate electricity with the presence of electromagnetic radiation',
      'Ability of re-magnetization in two opposing directions',
      'i and iii only',
      'All i, ii and iii'
    ],
    ans: 2,
    hints: [
      'Read (i) very carefully! If a hard disk lost its magnetization instantly when the write field was removed, all stored data would vanish immediately!',
      'Option (ii) describes the photovoltaic effect, which is unrelated to magnetic data storage.',
      'To write and rewrite binary bits (0 and 1), magnetic domains must retain magnetization stably AND be re-magnetizable in two opposing directions (iii).'
    ],
    exp: '• <strong>(i) False:</strong> Non-volatile hard disk storage requires ferromagnetic nanoparticles with sufficient remanence and coercivity to <em>retain</em> magnetization after the writing field is removed — instant demagnetization (superparamagnetism) would immediately erase stored data!<br>• <strong>(ii) False:</strong> Generating electricity from electromagnetic radiation is the <em>photovoltaic</em> effect.<br>• <strong>(iii) True:</strong> Binary bits (`0` and `1`) are encoded and overwritten via the <strong>Ability of re-magnetization in two opposing directions</strong>.'
  },
  {
    id: 'MT20-Q60',
    numberLabel: 'Q60',
    year: '20 Batch · January 2022',
    unit: 'Functional Properties',
    section: 'Multiple Choice · Q57–Q60',
    layoutTag: 'Smart Textiles · Photovoltaic Yarn',
    text: 'A smart textile uses a yarn that can convert solar energy to electricity. What property/properties of the yarn is/are important for this application?',
    opts: [
      'Mechanical strength',
      'Photovoltaic activity',
      'Flexibility',
      'ii and iii only',
      'all i, ii and iii'
    ],
    ans: 4,
    hints: [
      'Converting solar energy directly into electricity requires photovoltaic activity (ii).',
      'To be woven, knitted, and worn comfortably as a textile yarn, it must bend easily — requiring flexibility (iii).',
      'A wearable textile yarn must also withstand weaving tension, everyday wear, and washing without snapping — requiring mechanical strength (i) as well.'
    ],
    exp: 'A wearable solar-harvesting smart textile yarn requires:<br>• <strong>(i) Mechanical strength:</strong> to survive spinning, weaving tension, and everyday mechanical wear without breaking.<br>• <strong>(ii) Photovoltaic activity:</strong> to convert incident solar radiation directly into electrical energy.<br>• <strong>(iii) Flexibility:</strong> to bend, drape, and be woven into comfortable fabric.<br><br>Therefore <strong>all i, ii and iii</strong> are important.'
  }
];
