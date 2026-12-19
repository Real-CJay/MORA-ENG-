import type { DataTableSpec, PlaygroundQuestion } from '../types';

const SHARED_Q25_Q26_CONTEXT =
  'A ring is made of four different metal pieces A, B, C and D of the same size as shown in Figure Q 25 below. Metal A is anodic to B, B is anodic to C and C is anodic to D.';

const TABLE_Q55: DataTableSpec = {
  caption: 'Table Q 55 · Intrinsic Carrier Concentration of Silicon vs. Temperature',
  headers: ['$n_i$', 'Temperature'],
  rows: [
    ['$2.0 \\times 10^{13}\\text{ cm}^{-3}$', '$300\\text{ K}$'],
    ['$1.4 \\times 10^{15}\\text{ cm}^{-3}$', '$400\\text{ K}$'],
    ['$2.0 \\times 10^{16}\\text{ cm}^{-3}$', '$500\\text{ K}$']
  ]
};

export const MT1023_2015_QUESTIONS: PlaygroundQuestion[] = [
  // ============================================================================
  // PART I · MULTIPLE CHOICE QUESTIONS (Q1–Q50, 1 mark each = 50 marks)
  // ============================================================================
  {
    id: 'MT14-Q1',
    numberLabel: 'Q1',
    year: '14 Batch · June 2015',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Atomic Bonding · Bond Types',
    text: 'Which of the following is NOT true about atomic bonding?',
    opts: [
      'Covalent bonds are directional.',
      'Ionic bonds are directional.',
      'Metallic bonds are non-directional.',
      'Secondary bonds are weaker than primary bonds.',
      'Hydrogen bonding is a type of secondary bonding.'
    ],
    ans: 1,
    hints: [
      'Recall which primary bonds are directional versus non-directional.',
      'Ionic bonding arises from spherically symmetric electrostatic attraction between oppositely charged ions.',
      'Therefore ionic bonds are non-directional, making statement (ii) false.'
    ],
    exp: 'Electrostatic attraction between cations and anions in an ionic solid acts equally in all directions, so <strong>ionic bonds are non-directional</strong>. Thus, <strong>Ionic bonds are directional.</strong> is NOT true.'
  },
  {
    id: 'MT14-Q2',
    numberLabel: 'Q2',
    year: '14 Batch · June 2015',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Atomic Bonding · Van der Waals',
    text: 'Weakest type of bonding among the following is',
    opts: [
      'Ionic bonding',
      'Covalent bonding',
      'Van der Waals bonding',
      'Metallic bonding',
      'Hydrogen bonding'
    ],
    ans: 2,
    hints: [
      'Compare primary bonds (ionic, covalent, metallic) with secondary bonds (hydrogen, van der Waals).',
      'Primary bonds have energies of ~100–1000 kJ/mol, whereas secondary bonds are much weaker.',
      'Among secondary bonds, dispersion/van der Waals bonds are weaker than hydrogen bonds.'
    ],
    exp: 'Primary bonds (ionic, covalent, metallic) are far stronger than secondary bonds. Among secondary bonds, hydrogen bonding (~10–40 kJ/mol) is stronger than general <strong>Van der Waals bonding</strong> (~1–10 kJ/mol), making it the weakest.'
  },
  {
    id: 'MT14-Q3',
    numberLabel: 'Q3',
    year: '14 Batch · June 2015',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Crystal Structure · FCC APF',
    text: 'The atomic packing factor (APF) for a face-centered cubic (FCC) crystal structure is',
    opts: ['0.52', '0.68', '0.74', '0.80', '0.92'],
    ans: 2,
    hints: [
      'FCC is a close-packed crystal structure with 4 atoms per unit cell and $a = 2\\sqrt{2}R$.',
      'Compute $\\text{APF} = 4 \\times \\frac{4}{3}\\pi R^3 / (2\\sqrt{2}R)^3$.',
      'This simplifies to $\\pi / (3\\sqrt{2}) \\approx 0.74$.'
    ],
    exp: 'For an FCC unit cell ($n = 4$ atoms, $a = 2\\sqrt{2}R$):<br>$$\\text{APF} = \\frac{4 \\times \\frac{4}{3}\\pi R^3}{(2\\sqrt{2}R)^3} = \\frac{\\pi}{3\\sqrt{2}} \\approx 0.74$$Hence the atomic packing factor is <strong>0.74</strong>.'
  },
  {
    id: 'MT14-Q4',
    numberLabel: 'Q4',
    year: '14 Batch · June 2015',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Crystal Structure · Coordination Number',
    text: 'The coordination number for a body-centered cubic (BCC) crystal structure is',
    opts: ['4', '6', '10', '12', '8'],
    ans: 4,
    hints: [
      'Coordination number is the number of nearest-neighbor atoms touching a given atom.',
      'Consider the central atom inside a BCC unit cell.',
      'It touches all 8 corner atoms of the cube.'
    ],
    exp: 'In a BCC unit cell, the body-centered atom is equidistant from and touches all <strong>8</strong> corner atoms, giving a coordination number of <strong>8</strong>.'
  },
  {
    id: 'MT14-Q5',
    numberLabel: 'Q5',
    year: '14 Batch · June 2015',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Crystal Structure · Miller Indices',
    text: 'A crystallographic plane makes intercepts of $0.25a$, $0.5a$, and $0.75a$ along the $x$, $y$, and $z$ axes respectively. Its Miller indices are',
    opts: [
      '$(1/4\\ 1/2\\ 3/4)$',
      '$(4\\ 2\\ 4/3)$',
      '$(12, 6, 4)$',
      '$(12\\ 6\\ 4)$',
      '$[12\\ 6\\ 4]$'
    ],
    ans: 3,
    hints: [
      'Take reciprocals of the fractional intercepts $(1/4,\\ 1/2,\\ 3/4)$ to get $(4,\\ 2,\\ 4/3)$.',
      'Clear fractions by multiplying by 3 to obtain $(12\\ 6\\ 4)$.',
      'Miller indices of a plane use parentheses with NO commas (square brackets denote directions).'
    ],
    exp: 'Taking reciprocals of the intercepts $(1/4, 1/2, 3/4)$ gives $(4, 2, 4/3)$. Multiplying by $3$ clears the fraction to give <strong>$(12\\ 6\\ 4)$</strong> (parentheses, no commas; note that further reduction by $\\gcd=2$ gives $(6\\ 3\\ 2)$, which is not listed among the printed options).'
  },
  {
    id: 'MT14-Q6',
    numberLabel: 'Q6',
    year: '14 Batch · June 2015',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Crystal Structure · Cubic Families',
    text: 'Which of the following is a family of crystallographic directions?',
    opts: ['$(111)$', '$\\{111\\}$', '$\\langle 111 \\rangle$', '$[111]$', '$((111))$'],
    ans: 2,
    hints: [
      'Recall the four crystallographic bracket conventions: (), {}, [], and <>.',
      'Round parentheses () and braces {} denote planes; square brackets [] and angle brackets <> denote directions.',
      'Angle brackets <> denote a family of equivalent directions.'
    ],
    exp: 'In crystallographic notation: $(hkl)$ is a specific plane, $\\{hkl\\}$ is a family of planes, $[uvw]$ is a specific direction, and <strong>$\\langle 111 \\rangle$</strong> is a family of equivalent directions.'
  },
  {
    id: 'MT14-Q7',
    numberLabel: 'Q7',
    year: '14 Batch · June 2015',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Crystal Structure · Stacking Sequence',
    text: 'The stacking sequence of close-packed planes in a hexagonal close-packed (HCP) structure is',
    opts: [
      'ABCABC...',
      'ABABAB...',
      'AABBCC...',
      'ABACAB...',
      'AAAA...'
    ],
    ans: 1,
    hints: [
      'Close-packed structures stack hexagonal layers in A, B, and C positions.',
      'FCC uses the 3-layer repeating sequence ABCABC...',
      'HCP repeats every two layers: ABABAB...'
    ],
    exp: 'Hexagonal close-packed (HCP) crystals have a two-layer repeating stacking sequence of close-packed basal planes: <strong>ABABAB...</strong> (whereas FCC is ABCABC...).'
  },
  {
    id: 'MT14-Q8',
    numberLabel: 'Q8',
    year: '14 Batch · June 2015',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Crystal Structure · Close-Packed Planes',
    text: 'Which of the following planes is close packed?',
    opts: [
      '$(100)$ of Simple Cubic',
      '$(110)$ of BCC',
      '$(111)$ of BCC',
      '$(110)$ of FCC',
      'None of the above is close packed'
    ],
    ans: 4,
    hints: [
      'A close-packed plane has hexagonal 2D packing with planar packing fraction $\\pi/(2\\sqrt{3}) \\approx 90.7\\%$.',
      'Check each option: SC $(100)$ is square-packed ($78.5\\%$), BCC has NO close-packed planes (densest is $(110)$ at $83.3\\%$), and in FCC only $\\{111\\}$ is close-packed.',
      'Therefore none of the listed planes is close packed.'
    ],
    exp: 'A true close-packed plane requires hexagonal 2D packing ($\\text{PPF} = \\pi/(2\\sqrt{3}) \\approx 90.7\\%$). Simple cubic $(100)$ has square packing ($78.5\\%$), BCC has no close-packed planes ($(110)$ is $83.3\\%$), and in FCC the close-packed planes are $\\{111\\}$, not $(110)$. Therefore <strong>None of the above is close packed</strong>. <em>(Note: the student answer key lists option i, which is scientifically incorrect.)</em>'
  },
  {
    id: 'MT14-Q9',
    numberLabel: 'Q9',
    year: '14 Batch · June 2015',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Crystal Structure · Point Defects',
    text: 'A vacancy in a crystal lattice is classified as a',
    opts: [
      'Point defect',
      'Line defect',
      'Surface defect',
      'Volume defect',
      'Planar defect'
    ],
    ans: 0,
    hints: [
      'Crystal defects are classified by dimensionality: 0D (point), 1D (line), 2D (planar/surface), 3D (volume).',
      'A vacancy is a single missing atom at a lattice site.',
      'Zero-dimensional defects are called point defects.'
    ],
    exp: 'A vacancy is a zero-dimensional imperfection where an atom is missing from a regular lattice site, so it is a <strong>Point defect</strong>.'
  },
  {
    id: 'MT14-Q10',
    numberLabel: 'Q10',
    year: '14 Batch · June 2015',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Crystal Structure · Dislocations',
    text: 'Dislocations in crystals are classified as',
    opts: [
      'Point defects',
      'Line defects',
      'Surface defects',
      'Volume defects',
      'Interstitial defects'
    ],
    ans: 1,
    hints: [
      'Edge and screw dislocations extend along a dislocation line through the crystal.',
      'One-dimensional crystal imperfections are called line defects.',
      'Select the 1D defect category.'
    ],
    exp: 'Edge and screw dislocations are one-dimensional imperfections around which atoms are misaligned, so they are classified as <strong>Line defects</strong>.'
  },
  {
    id: 'MT14-Q11',
    numberLabel: 'Q11',
    year: '14 Batch · June 2015',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Crystal Structure · Grain Boundaries',
    text: 'Grain boundaries are examples of',
    opts: [
      'Point defects',
      'Line defects',
      'Volume defects',
      'Interfacial (planar) defects',
      'Schottky defects'
    ],
    ans: 3,
    hints: [
      'A grain boundary separates two crystals (grains) of different crystallographic orientations.',
      'It is a two-dimensional boundary between regions.',
      '2D defects are interfacial (planar) defects.'
    ],
    exp: 'Grain boundaries are two-dimensional boundaries separating grains of different orientations, making them <strong>Interfacial (planar) defects</strong>.'
  },
  {
    id: 'MT14-Q12',
    numberLabel: 'Q12',
    year: '14 Batch · June 2015',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Crystal Structure · Schottky Defect',
    text: 'A pair of one cation vacancy and one anion vacancy in an ionic crystal is called a',
    opts: [
      'Frenkel defect',
      'Interstitial defect',
      'Substitutional defect',
      'Schottky defect',
      'Edge dislocation'
    ],
    ans: 3,
    hints: [
      'Ionic crystals must maintain electrical neutrality when point defects form.',
      'A Frenkel defect is a vacancy + interstitial pair of the same ion.',
      'A paired cation vacancy + anion vacancy is a Schottky defect.'
    ],
    exp: 'To preserve charge neutrality in an ionic crystal, a coupled pair consisting of one cation vacancy and one anion vacancy is known as a <strong>Schottky defect</strong>.'
  },
  {
    id: 'MT14-Q13',
    numberLabel: 'Q13',
    year: '14 Batch · June 2015',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Crystal Structure · Solid Solutions',
    text: 'According to the Hume-Rothery rules for extensive substitutional solid solubility, the atomic radii of solute and solvent atoms should differ by no more than',
    opts: ['15%', '5%', '25%', '30%', '50%'],
    ans: 0,
    hints: [
      'Recall the four Hume-Rothery rules: atomic size factor, crystal structure, electronegativity, and valency.',
      'Large atomic size mismatch introduces excessive lattice strain.',
      'The classic Hume-Rothery atomic size threshold is 15%.'
    ],
    exp: 'The Hume-Rothery atomic size factor rule states that for appreciable substitutional solid solubility, the atomic radii of solute and solvent must differ by less than <strong>15%</strong>.'
  },
  {
    id: 'MT14-Q14',
    numberLabel: 'Q14',
    year: '14 Batch · June 2015',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Crystal Structure · Diffusion',
    text: 'The rate of atomic diffusion in solids generally increases with',
    opts: [
      'decreasing temperature',
      'increasing activation energy',
      'decreasing vacancy concentration',
      'increasing temperature',
      'increasing atomic size'
    ],
    ans: 3,
    hints: [
      'Recall the Arrhenius equation for the diffusion coefficient: $D = D_0 \\exp(-Q_d / RT)$.',
      'As temperature $T$ increases, $-Q_d/(RT)$ becomes less negative.',
      'Higher temperature exponentially increases the diffusion rate.'
    ],
    exp: 'From the Arrhenius relation $D = D_0 \\exp(-Q_d / RT)$, <strong>increasing temperature</strong> exponentially increases atomic thermal vibration and vacancy concentration, thereby increasing the diffusion rate.'
  },
  {
    id: 'MT14-Q15',
    numberLabel: 'Q15',
    year: '14 Batch · June 2015',
    unit: 'Functional Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Nuclear Materials · Isotopes',
    text: 'Isotopes of an element have the same',
    opts: [
      'mass number',
      'number of neutrons',
      'atomic mass',
      'atomic number',
      'nuclear stability'
    ],
    ans: 3,
    hints: [
      'Isotopes belong to the same chemical element.',
      'They differ in the number of neutrons (and therefore mass number).',
      'They share the same number of protons, i.e., the same atomic number $Z$.'
    ],
    exp: 'Isotopes of an element contain the same number of protons—i.e., the same <strong>atomic number</strong> ($Z$)—but different numbers of neutrons.'
  },
  {
    id: 'MT14-Q16',
    numberLabel: 'Q16',
    year: '14 Batch · June 2015',
    unit: 'Functional Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Nuclear Materials · Control Rods',
    text: 'Which of the following materials is commonly used for control rods in a nuclear reactor?',
    opts: ['Uranium-235', 'Boron / Cadmium', 'Heavy water', 'Graphite', 'Liquid sodium'],
    ans: 1,
    hints: [
      'Control rods regulate the fission chain reaction by absorbing excess neutrons.',
      'Heavy water and graphite are moderators; liquid sodium is a coolant; U-235 is fuel.',
      'Boron and cadmium have very high thermal neutron absorption cross-sections.'
    ],
    exp: 'Control rods must strongly absorb neutrons to control reactor power. <strong>Boron / Cadmium</strong> have very high neutron absorption cross-sections and are standard control-rod materials.'
  },
  {
    id: 'MT14-Q17',
    numberLabel: 'Q17',
    year: '14 Batch · June 2015',
    unit: 'Functional Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Nuclear Materials · Radioactive Decay',
    text: 'Activity of a radioactive isotope decreases from $128\\text{ mCi}$ to $1\\text{ mCi}$ in $700\\text{ days}$. Another sample of the same isotope (with the same decay constant) has an original activity of $48\\text{ MBq}$. What would be the activity of the second sample after $300\\text{ days}$? ($1\\text{ Ci} = 3.7 \\times 10^4\\text{ MBq}$)',
    opts: ['$3\\text{ MBq}$', '$4\\text{ MBq}$', '$5\\text{ MBq}$', '$6\\text{ MBq}$', '$8\\text{ MBq}$'],
    ans: 3,
    hints: [
      'Find the half-life from the first sample: $128 / 1 = 128 = 2^7$, so 7 half-lives take 700 days.',
      'Thus $t_{1/2} = 700 / 7 = 100\\text{ days}$.',
      'In 300 days (3 half-lives), the second sample decays to $48 / 2^3 = 6\\text{ MBq}$.'
    ],
    exp: 'For the first sample, $128\\text{ mCi} \\to 1\\text{ mCi}$ is a factor of $2^7$, so $7\\,t_{1/2} = 700\\text{ days} \\implies t_{1/2} = 100\\text{ days}$. After $300\\text{ days} = 3\\,t_{1/2}$, the second sample activity is:<br>$$A = \\frac{48\\text{ MBq}}{2^3} = \\frac{48}{8} = 6\\text{ MBq}$$Hence the activity is <strong>$6\\text{ MBq}$</strong>. <em>(Note: Answers.pdf left Q17 blank.)</em>'
  },
  {
    id: 'MT14-Q18',
    numberLabel: 'Q18',
    year: '14 Batch · June 2015',
    unit: 'Functional Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Nuclear Materials · Radiation Shielding',
    text: 'Which type of nuclear radiation has the greatest penetrating power?',
    opts: ['Alpha particles', 'Beta particles', 'Protons', 'Positrons', 'Gamma rays'],
    ans: 4,
    hints: [
      'Compare charged particles (alpha, beta, protons) with uncharged electromagnetic radiation.',
      'Alpha particles are stopped by paper; beta particles by thin aluminum.',
      'High-energy photons (gamma rays) require thick lead or concrete shielding.'
    ],
    exp: 'Because <strong>Gamma rays</strong> are uncharged, high-energy electromagnetic photons, they interact much less frequently with matter than charged particles and therefore have the greatest penetrating power.'
  },
  {
    id: 'MT14-Q19',
    numberLabel: 'Q19',
    year: '14 Batch · June 2015',
    unit: 'Degradation',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Corrosion · Electrochemical Cells',
    text: 'Which of the following is essential for wet (electrochemical) corrosion of a metal to occur?',
    opts: [
      'Anode only',
      'Cathode only',
      'Electrolyte only',
      'Metallic path only',
      'Anode, cathode, electrolyte, and a metallic electrical path'
    ],
    ans: 4,
    hints: [
      'Electrochemical corrosion requires a complete galvanic circuit.',
      'Oxidation occurs at the anode and reduction at the cathode.',
      'Both an ionic path (electrolyte) and an electronic path (metallic connection) are required.'
    ],
    exp: 'Wet electrochemical corrosion requires all four components of a corrosion cell: <strong>Anode, cathode, electrolyte, and a metallic electrical path</strong>.'
  },
  {
    id: 'MT14-Q20',
    numberLabel: 'Q20',
    year: '14 Batch · June 2015',
    unit: 'Degradation',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Corrosion · Anodic Reaction',
    text: 'During aqueous corrosion of iron, the reaction occurring at the anode is',
    opts: [
      '$\\text{O}_2 + 2\\text{H}_2\\text{O} + 4e^- \\to 4\\text{OH}^-$',
      '$2\\text{H}^+ + 2e^- \\to \\text{H}_2$',
      '$\\text{Fe} \\to \\text{Fe}^{2+} + 2e^-$',
      '$\\text{Fe}^{2+} + 2e^- \\to \\text{Fe}$',
      '$\\text{Fe}^{3+} + e^- \\to \\text{Fe}^{2+}$'
    ],
    ans: 2,
    hints: [
      'Oxidation (loss of electrons) always occurs at the anode.',
      'Metal dissolution converts neutral metal atoms into positive ions plus electrons.',
      'For iron, $\\text{Fe} \\to \\text{Fe}^{2+} + 2e^-$.'
    ],
    exp: 'At the anode, metal atoms undergo oxidation (dissolution) by losing electrons: <strong>$\\text{Fe} \\to \\text{Fe}^{2+} + 2e^-$</strong>.'
  },
  {
    id: 'MT14-Q21',
    numberLabel: 'Q21',
    year: '14 Batch · June 2015',
    unit: 'Degradation',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Corrosion · Passivity',
    text: 'Stainless steel resists corrosion primarily because of',
    opts: [
      'high carbon content',
      'a thin, adherent passive chromium oxide ($\\text{Cr}_2\\text{O}_3$) film',
      'sacrificial zinc coating',
      'high electrical resistivity',
      'its BCC crystal structure'
    ],
    ans: 1,
    hints: [
      'Stainless steels contain at least ~10.5–12 wt% chromium.',
      'Chromium reacts with oxygen to form a self-healing surface barrier.',
      'This barrier is a thin, adherent $\\text{Cr}_2\\text{O}_3$ passive film.'
    ],
    exp: 'Chromium in stainless steel spontaneously forms <strong>a thin, adherent passive chromium oxide ($\\text{Cr}_2\\text{O}_3$) film</strong> that protects the underlying alloy from further corrosion.'
  },
  {
    id: 'MT14-Q22',
    numberLabel: 'Q22',
    year: '14 Batch · June 2015',
    unit: 'Degradation',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Corrosion · Cathodic Protection',
    text: 'Galvanizing protects steel from corrosion by coating it with',
    opts: ['Tin', 'Copper', 'Zinc', 'Nickel', 'Chromium'],
    ans: 2,
    hints: [
      'Galvanizing provides both barrier protection and sacrificial cathodic protection.',
      'The coating metal must be more anodic (active) than iron/steel.',
      'Zinc is more anodic than steel and corrodes sacrificially.'
    ],
    exp: 'Galvanizing coats steel with <strong>Zinc</strong>, which is more anodic than iron and therefore protects exposed steel sacrificially.'
  },
  {
    id: 'MT14-Q23',
    numberLabel: 'Q23',
    year: '14 Batch · June 2015',
    unit: 'Degradation',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Corrosion · Pitting',
    text: 'Localized corrosion that produces small, deep cavities or holes in a passive metal is known as',
    opts: [
      'Uniform corrosion',
      'Galvanic corrosion',
      'Pitting corrosion',
      'Erosion corrosion',
      'Intergranular corrosion'
    ],
    ans: 2,
    hints: [
      'This form of attack occurs when a passive film breaks down locally (e.g., in chloride environments).',
      'It penetrates downward into the metal with very little overall weight loss.',
      'It is called pitting corrosion.'
    ],
    exp: '<strong>Pitting corrosion</strong> is a highly localized form of attack that creates small, deep pits or holes, often causing sudden perforation of passive alloys.'
  },
  {
    id: 'MT14-Q24',
    numberLabel: 'Q24',
    year: '14 Batch · June 2015',
    unit: 'Degradation',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Corrosion · Stress Corrosion Cracking',
    text: 'Stress corrosion cracking (SCC) results from the combined action of',
    opts: [
      'compressive stress and dry air',
      'cyclic loading and vacuum',
      'high temperature and inert gas',
      'tensile stress and a specific corrosive environment',
      'shear stress and lubricating oil'
    ],
    ans: 3,
    hints: [
      'SCC requires both a mechanical factor and a chemical factor.',
      'Cracks open under tensile (not compressive) stress.',
      'It occurs when a susceptible alloy experiences tensile stress in a specific corrosive medium.'
    ],
    exp: 'Stress corrosion cracking occurs under the simultaneous action of an applied or residual <strong>tensile stress and a specific corrosive environment</strong>.'
  },
  {
    id: 'MT14-Q25',
    numberLabel: 'Q25',
    year: '14 Batch · June 2015',
    unit: 'Degradation',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Corrosion · Galvanic Ring (1/2)',
    sharedGroupId: 'mt14_q25_q26',
    sharedTitle: 'Questions 25–26 · Figure Q 25 Galvanic Ring',
    sharedContext: SHARED_Q25_Q26_CONTEXT,
    diagram: 'mt14-fig-q25',
    diagramLabel: 'Figure Q 25 · Four-Metal Galvanic Ring (A, B, C, D)',
    diagramAlt: 'Circular ring of four equal metal quadrants A, B, C, and D connected in sequence.',
    text: 'Which of the four metals will be protected from corrosion?',
    opts: ['A', 'B', 'C', 'D', 'All metals except A'],
    ans: 4,
    hints: [
      'Establish the galvanic order from most anodic to most cathodic: A > B > C > D.',
      'In a closed electrically connected ring, the most anodic metal (A) acts as the sacrificial anode for the other metals.',
      'Because A is anodic to B, C, and D, all metals except A are cathodically protected.'
    ],
    exp: 'Since A is anodic to B, B to C, and C to D, the galvanic order from most active (anodic) to most noble (cathodic) is $A \\to B \\to C \\to D$. Because all four pieces are electrically connected in the ring, the most anodic metal (A) corrodes preferentially, protecting <strong>All metals except A</strong>.'
  },
  {
    id: 'MT14-Q26',
    numberLabel: 'Q26',
    year: '14 Batch · June 2015',
    unit: 'Degradation',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Corrosion · Galvanic Ring (2/2)',
    sharedGroupId: 'mt14_q25_q26',
    sharedTitle: 'Questions 25–26 · Figure Q 25 Galvanic Ring',
    sharedContext: SHARED_Q25_Q26_CONTEXT,
    diagram: 'mt14-fig-q25',
    diagramLabel: 'Figure Q 25 · Four-Metal Galvanic Ring (A, B, C, D)',
    diagramAlt: 'Circular ring of four equal metal quadrants A, B, C, and D connected in sequence.',
    text: 'In question 25, the rate of corrosion will be',
    opts: [
      'the greatest at AB junction',
      'the greatest at BC junction',
      'the greatest at CD junction',
      'the greatest at DA junction',
      'equal at all the junctions'
    ],
    ans: 3,
    hints: [
      'Galvanic corrosion rate increases with the electrode potential difference between the two metals in contact.',
      'The galvanic series order is A (most anodic) > B > C > D (most cathodic).',
      'Which junction directly joins the most anodic metal (A) with the most cathodic metal (D)?'
    ],
    exp: 'The driving force for galvanic corrosion is proportional to the electrode potential difference between the contacting metals. Since A is the most anodic and D is the most cathodic, the largest potential difference occurs at the direct contact between A and D—so the corrosion rate is <strong>the greatest at DA junction</strong>. <em>(Note: Answers.pdf lists "5 or 1", which is electrochemically incorrect.)</em>'
  },
  {
    id: 'MT14-Q27',
    numberLabel: 'Q27',
    year: '14 Batch · June 2015',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Electrical Properties · Semiconductor TCR',
    text: 'The temperature coefficient of resistance of a semiconductor is',
    opts: [
      'positive',
      'negative',
      'positive at lower temperatures and negative at higher temperatures',
      'positive at higher temperatures and negative at lower temperatures',
      'none of the above'
    ],
    ans: 1,
    hints: [
      'In a semiconductor, increasing temperature excites more electrons across the band gap.',
      'Carrier concentration increases exponentially with $T$, so conductivity increases and resistance decreases.',
      'A decrease in resistance with increasing temperature means a negative TCR.'
    ],
    exp: 'As temperature rises in a semiconductor, thermal excitation exponentially increases the number of charge carriers, causing electrical resistance to decrease. Therefore, the temperature coefficient of resistance is <strong>negative</strong>.'
  },
  {
    id: 'MT14-Q28',
    numberLabel: 'Q28',
    year: '14 Batch · June 2015',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Electrical Properties · n-Type Doping',
    text: 'Addition of pentavalent impurity to a semiconductor',
    opts: [
      'enhances electron density in the conduction band',
      'enhances hole density in the valence band',
      'reduces electron density in the valence band',
      'enhances hole density in the conduction band',
      'none of the above'
    ],
    ans: 0,
    hints: [
      'Pentavalent atoms (Group V, e.g., P, As, Sb) have 5 valence electrons.',
      'Four form covalent bonds with Si/Ge; the fifth is loosely bound and easily donated.',
      'This increases the free electron concentration in the conduction band (n-type).'
    ],
    exp: 'A pentavalent (Group V) donor impurity contributes an extra loosely bound electron that is easily ionized into the conduction band, so it <strong>enhances electron density in the conduction band</strong>.'
  },
  {
    id: 'MT14-Q29',
    numberLabel: 'Q29',
    year: '14 Batch · June 2015',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Electrical Properties · Drift Velocity',
    text: 'If $4.5 \\times 10^{28}\\text{ electrons/m}^3$ are available for conduction, the drift velocity of electrons in an aluminum wire of diameter $0.9\\text{ mm}$ carrying a current of $5\\text{ A}$, is',
    opts: [
      '$1.3 \\times 10^{-3}\\text{ cm/s}$',
      '$1.3 \\times 10^{3}\\text{ m/s}$',
      '$1.3 \\times 10^{-3}\\text{ m/s}$',
      '$1.3 \\times 10^{-9}\\text{ m/s}$',
      '$1.3 \\times 10^{-3}\\text{ km/h}$'
    ],
    ans: 2,
    hints: [
      'Use $I = n e A v_d \\implies v_d = I / (n e A)$ with $A = \\pi d^2 / 4$.',
      'With $d = 0.9 \\times 10^{-3}\\text{ m}$, $A = \\pi (0.9 \\times 10^{-3})^2 / 4 \\approx 6.36 \\times 10^{-7}\\text{ m}^2$.',
      'Substitute $I = 5\\text{ A}$, $n = 4.5 \\times 10^{28}\\text{ m}^{-3}$, $e = 1.602 \\times 10^{-19}\\text{ C}$ to get $v_d \\approx 1.09 \\times 10^{-3}\\text{ m/s}$ (closest option: $1.3 \\times 10^{-3}\\text{ m/s}$).'
    ],
    exp: 'Using $v_d = \\frac{I}{n e A}$ with $A = \\frac{\\pi d^2}{4} = \\frac{\\pi (0.9 \\times 10^{-3})^2}{4} = 6.362 \\times 10^{-7}\\text{ m}^2$:<br>$$v_d = \\frac{5}{(4.5 \\times 10^{28})(1.602 \\times 10^{-19})(6.362 \\times 10^{-7})} \\approx 1.09 \\times 10^{-3}\\text{ m/s}$$The closest printed option (and keyed answer) is <strong>$1.3 \\times 10^{-3}\\text{ m/s}$</strong>.'
  },
  {
    id: 'MT14-Q30',
    numberLabel: 'Q30',
    year: '14 Batch · June 2015',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Electrical Properties · Fermi-Dirac',
    text: 'At any temperature $T$ and for energy $E = E_F$ (Fermi energy), Fermi-distribution function becomes',
    opts: ['$0$', 'infinity', '$1$', '$1/2$', 'none of the above'],
    ans: 3,
    hints: [
      'Recall the Fermi-Dirac distribution: $f(E) = 1 / [\\exp((E - E_F)/(k_B T)) + 1]$.',
      'Substitute $E = E_F$ into the exponent.',
      '$\\exp(0) = 1$, so $f(E_F) = 1 / (1 + 1) = 1/2$.'
    ],
    exp: 'Substituting $E = E_F$ into the Fermi–Dirac distribution function:<br>$$f(E_F) = \\frac{1}{\\exp(0) + 1} = \\frac{1}{1 + 1} = \\frac{1}{2}$$Thus the value is <strong>$1/2$</strong> for any $T > 0\\text{ K}$.'
  },
  {
    id: 'MT14-Q31',
    numberLabel: 'Q31',
    year: '14 Batch · June 2015',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Electrical Properties · Absolute Zero',
    text: 'Pure semiconductor behaves as an insulator at',
    opts: ['$273\\text{ K}$', '$273^\\circ\\text{C}$', '$373\\text{ K}$', '$-273^\\circ\\text{C}$', '$373^\\circ\\text{C}$'],
    ans: 3,
    hints: [
      'A pure (intrinsic) semiconductor has a completely filled valence band and empty conduction band when there is no thermal energy.',
      'Thermal excitation ceases at absolute zero ($0\\text{ K}$).',
      'Convert $0\\text{ K}$ to Celsius: $-273^\\circ\\text{C}$.'
    ],
    exp: 'At absolute zero ($0\\text{ K} \\approx -273^\\circ\\text{C}$), no electrons have thermal energy to jump across the band gap into the conduction band, so a pure semiconductor behaves as an insulator at <strong>$-273^\\circ\\text{C}$</strong>.'
  },
  {
    id: 'MT14-Q32',
    numberLabel: 'Q32',
    year: '14 Batch · June 2015',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Electrical Properties · Mean Free Path',
    text: 'If the Fermi energy of copper is $7\\text{ eV}$ and the relaxation time ($\\tau$) of electrons is $3 \\times 10^{-14}\\text{ s}$, then the mean free path of copper is (hint: $\\frac{1}{2} m v_F^2 = E_F$)',
    opts: ['$270\\text{ nm}$', '$470\\text{ cm}$', '$470\\text{ \\AA}$', '$270\\text{ \\AA}$', '$470\\text{ nm}$'],
    ans: 2,
    hints: [
      'First compute the Fermi velocity: $v_F = \\sqrt{2 E_F / m}$ with $E_F = 7 \\times 1.602 \\times 10^{-19}\\text{ J}$ and $m = 9.1 \\times 10^{-31}\\text{ kg}$.',
      'This gives $v_F \\approx 1.57 \\times 10^6\\text{ m/s}$.',
      'Multiply by $\\tau = 3 \\times 10^{-14}\\text{ s}$: $\\lambda = v_F \\tau \\approx 4.71 \\times 10^{-8}\\text{ m} = 471\\text{ \\AA} \\approx 470\\text{ \\AA}$.'
    ],
    exp: 'The Fermi velocity is:<br>$$v_F = \\sqrt{\\frac{2 E_F}{m}} = \\sqrt{\\frac{2 (7 \\times 1.602 \\times 10^{-19})}{9.1 \\times 10^{-31}}} \\approx 1.57 \\times 10^6\\text{ m/s}$$The mean free path is:<br>$$\\lambda = v_F \\tau = (1.57 \\times 10^6)(3 \\times 10^{-14}) = 4.71 \\times 10^{-8}\\text{ m} = 471\\text{ \\AA} \\approx 470\\text{ \\AA}$$Hence the answer is <strong>$470\\text{ \\AA}$</strong>.'
  },
  {
    id: 'MT14-Q33',
    numberLabel: 'Q33',
    year: '14 Batch · June 2015',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Electrical Properties · Occupation Probability',
    text: 'What is the probability of occupation of electrons, at $989^\\circ\\text{C}$ and $0.5\\text{ eV}$ above the Fermi level within the conduction band?',
    opts: ['$0.0001$', '$0.001$', '$0.01$', '$0.1$', 'data not sufficient to determine the probability'],
    ans: 2,
    hints: [
      'Convert temperature to Kelvin: $T = 989 + 273 = 1262\\text{ K}$.',
      'Use $k_B = 8.6 \\times 10^{-5}\\text{ eV/K}$ to find $(E - E_F)/(k_B T) = 0.5 / (8.6 \\times 10^{-5} \\times 1262) \\approx 4.61$.',
      'Then $f(E) = 1 / (e^{4.61} + 1) \\approx 1 / 101 \\approx 0.01$.'
    ],
    exp: 'Converting to Kelvin: $T = 989 + 273 = 1262\\text{ K}$. Using $k_B = 8.6 \\times 10^{-5}\\text{ eV/K}$:<br>$$f(E) = \\frac{1}{\\exp\\left(\\frac{0.5}{8.6 \\times 10^{-5} \\times 1262}\\right) + 1} = \\frac{1}{e^{4.607} + 1} \\approx 0.0099 \\approx 0.01$$Hence the occupation probability is <strong>$0.01$</strong>.'
  },
  {
    id: 'MT14-Q34',
    numberLabel: 'Q34',
    year: '14 Batch · June 2015',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Electrical Properties · Intrinsic Conductivity',
    text: 'A sample of Ge exhibits intrinsic conductivity at $300\\text{ K}$. At temperature $T$ (in Kelvin) $20\\%$ increase in conductivity is observed. $T$ is given by, (Assume that $n_i = A T^{3/2} \\exp\\left(-\\frac{E_g}{2 k_B T}\\right)$ where $A$ is a constant)',
    opts: [
      '$\\frac{1}{T} = \\frac{2 k_B}{E_g} \\ln\\left(\\frac{6}{5}\\right) + \\frac{1}{300}$',
      '$\\frac{1}{T} = \\frac{2 k_B}{E_g} \\ln\\left(\\frac{6}{5}\\right) - \\frac{1}{300}$',
      '$\\frac{1}{T} = \\frac{k_B}{E_g} \\ln\\left(\\frac{6}{5}\\right) + \\frac{1}{300}$',
      '$\\frac{1}{T} = \\frac{2 k_B}{E_g} \\ln\\left(\\frac{5}{6}\\right) + \\frac{1}{300}$',
      'None of the above'
    ],
    ans: 3,
    hints: [
      'A 20% increase in conductivity means $\\sigma(T)/\\sigma(300) = 1.2 = 6/5$.',
      'Taking the exponential dependence $\\sigma \\propto \\exp(-E_g / (2 k_B T))$: $\\frac{6}{5} = \\exp\\left[-\\frac{E_g}{2 k_B}\\left(\\frac{1}{T} - \\frac{1}{300}\\right)\\right]$.',
      'Take natural logs and solve for $1/T$: $\\frac{1}{T} = \\frac{1}{300} - \\frac{2 k_B}{E_g}\\ln(6/5) = \\frac{2 k_B}{E_g}\\ln(5/6) + \\frac{1}{300}$.'
    ],
    exp: 'Neglecting the weak $T^{3/2}$ prefactor variation compared to the exponential term, $\\frac{\\sigma(T)}{\\sigma(300)} = \\frac{6}{5} = \\exp\\left[-\\frac{E_g}{2 k_B}\\left(\\frac{1}{T} - \\frac{1}{300}\\right)\\right]$. Taking logarithms:<br>$$\\frac{1}{T} - \\frac{1}{300} = -\\frac{2 k_B}{E_g}\\ln\\left(\\frac{6}{5}\\right) = \\frac{2 k_B}{E_g}\\ln\\left(\\frac{5}{6}\\right) \\implies \\frac{1}{T} = \\frac{2 k_B}{E_g}\\ln\\left(\\frac{5}{6}\\right) + \\frac{1}{300}$$Thus option (iv) <strong>$\\frac{1}{T} = \\frac{2 k_B}{E_g}\\ln\\left(\\frac{5}{6}\\right) + \\frac{1}{300}$</strong> is correct. <em>(Note: the printed paper had a typo in the hint formula omitting the minus sign and factor of 2 in the exponent.)</em>'
  },
  {
    id: 'MT14-Q35',
    numberLabel: 'Q35',
    year: '14 Batch · June 2015',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Electrical Properties · Ferromagnetic Metals',
    text: 'Which one of these is most likely to show nonlinear temperature–resistivity variations?',
    opts: ['Cu', 'Ni', 'Fe', 'Pt', 'Ag'],
    ans: 1,
    hints: [
      'Non-magnetic metals (Cu, Ag, Pt) show nearly linear resistivity vs. temperature above the Debye temperature.',
      'Ferromagnetic transition metals (Fe, Ni) exhibit an extra spin-disorder scattering contribution that drops off above the Curie temperature.',
      'Both Ni ($T_C = 358^\\circ\\text{C}$) and Fe ($T_C = 770^\\circ\\text{C}$) show pronounced nonlinear $\\rho(T)$ curves.'
    ],
    exp: 'Unlike non-magnetic metals (Cu, Pt, Ag) whose resistivity varies nearly linearly with $T$, ferromagnetic transition metals such as <strong>Ni</strong> (and <strong>Fe</strong>) exhibit strongly nonlinear $\\rho(T)$ behavior due to magnetic spin-disorder scattering up to the Curie temperature. <em>(Answers.pdf accepts both ii. Ni and iii. Fe; keyed here to Ni.)</em>'
  },
  {
    id: 'MT14-Q36',
    numberLabel: 'Q36',
    year: '14 Batch · June 2015',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Electrical Properties · Intrinsic Balance',
    text: 'Consider an ideal intrinsic semiconductor in thermal equilibrium. No external forces or fields are applied to this semiconductor. Let $n$ denote the concentration of electrons in the conduction band while $p$ denotes the number of holes in the valence band. In an ideal intrinsic semiconductor at room temperature, we have',
    opts: ['$n > p$', '$n < p$', '$n^2 = p$', '$p^2 = n$', '$n/p = 1$'],
    ans: 4,
    hints: [
      'In an intrinsic (undoped) semiconductor, every electron excited to the conduction band leaves behind one hole in the valence band.',
      'Therefore $n = p = n_i$.',
      'Dividing both sides by $p$ gives $n / p = 1$.'
    ],
    exp: 'In an ideal intrinsic semiconductor, electrons and holes are generated solely in pairs, so $n = p = n_i$, which means <strong>$n/p = 1$</strong>.'
  },
  {
    id: 'MT14-Q37',
    numberLabel: 'Q37',
    year: '14 Batch · June 2015',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Electrical Properties · Dopant States',
    text: 'Dopant atoms, when added to an intrinsic semiconductor',
    opts: [
      'introduce quantum states that are close to the edges of the forbidden band',
      'introduce quantum states that are near the center of the forbidden band',
      'increase the energy of electrons in the valence band',
      'increase the energy of electrons in the conduction band',
      'increase the energy of holes in the conduction band'
    ],
    ans: 0,
    hints: [
      'Donor atoms create energy levels just below the conduction band edge; acceptor atoms create levels just above the valence band edge.',
      'These shallow impurity levels require very little thermal energy to ionize.',
      'Hence dopants introduce states close to the edges of the forbidden band gap.'
    ],
    exp: 'Shallow donor impurities create localized energy levels just below the conduction band edge, and shallow acceptors create levels just above the valence band edge. Thus dopants <strong>introduce quantum states that are close to the edges of the forbidden band</strong>.'
  },
  {
    id: 'MT14-Q38',
    numberLabel: 'Q38',
    year: '14 Batch · June 2015',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Electrical Properties · TCR Comparison',
    text: 'All of the following have negative temperature coefficient of resistivity (TCR) except,',
    opts: ['Graphite', 'Silicone', 'Germanium', 'Gold', 'Gallium arsenide (GaAs)'],
    ans: 3,
    hints: [
      'Semiconductors (Si, Ge, GaAs) and carbon/graphite have negative TCR.',
      'Pure metals experience increased phonon scattering as temperature rises, so their resistivity increases with temperature.',
      'Identify the pure metal among the five options.'
    ],
    exp: 'Pure metals have a <strong>positive</strong> temperature coefficient of resistivity because lattice vibrations (phonons) scatter conduction electrons more strongly at higher temperatures. Among the choices, <strong>Gold</strong> is the pure metal. <em>(Note: "Silicone" is a printed typo in the exam paper for Silicon.)</em>'
  },
  {
    id: 'MT14-Q39',
    numberLabel: 'Q39',
    year: '14 Batch · June 2015',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Nanotechnology · SWCNT Diameter',
    text: 'Diameter ($d$) of an armchair type single wall carbon nanotube is given by ($r_{C-C}$ is the carbon–carbon bond length and $n$ is a positive integer)',
    opts: [
      '$d = r_{C-C}\\frac{\\sqrt{3}}{\\pi}n$',
      '$d = r_{C-C}\\frac{\\sqrt{3}}{\\pi}2n$',
      '$d = \\frac{\\sqrt{3}}{\\pi r_{C-C}}n$',
      '$d = n\\,r_{C-C}$',
      'none of the above is correct'
    ],
    ans: 4,
    hints: [
      'For any $(n,m)$ SWCNT, $d = \\frac{a}{\\pi}\\sqrt{n^2 + nm + m^2}$ where $a = \\sqrt{3}\\,r_{C-C}$.',
      'For an armchair nanotube, $m = n$, so $\\sqrt{n^2 + n^2 + n^2} = \\sqrt{3}\\,n$.',
      'Therefore $d = \\frac{\\sqrt{3}\\,r_{C-C}}{\\pi}(\\sqrt{3}\\,n) = \\frac{3\\,r_{C-C}}{\\pi}n$, which is not among options (i)–(iv).'
    ],
    exp: 'For a graphene lattice constant $a = \\sqrt{3}\\,r_{C-C}$, the diameter of an $(n, m)$ SWCNT is $d = \\frac{\\sqrt{3}\\,r_{C-C}}{\\pi}\\sqrt{n^2 + nm + m^2}$. Setting $m = n$ for an armchair nanotube gives:<br>$$d = \\frac{\\sqrt{3}\\,r_{C-C}}{\\pi}\\sqrt{3n^2} = \\frac{3\\,r_{C-C}}{\\pi}n$$Option (i) is the zigzag $(n, 0)$ formula, not armchair. Therefore <strong>none of the above is correct</strong>. <em>(Note: Answers.pdf erroneously lists option i.)</em>'
  },
  {
    id: 'MT14-Q40',
    numberLabel: 'Q40',
    year: '14 Batch · June 2015',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Nanotechnology · CNT Helicity Angle',
    text: 'The angle of helicity $\\theta$ of a $(\\alpha m, m)$ type of carbon nanotube is given by',
    opts: [
      '$\\tan\\theta = \\frac{2\\alpha + 1}{\\sqrt{3}}$',
      '$\\tan\\theta = \\sqrt{3}(2\\alpha + 1)$',
      '$\\tan\\theta = \\frac{\\sqrt{3}}{2\\alpha + 1}$',
      '$\\frac{1}{\\tan\\theta} = \\sqrt{3}(2\\alpha + 1)$',
      'none of the above'
    ],
    ans: 2,
    hints: [
      'Recall the chiral angle formula for an $(n, m)$ carbon nanotube: $\\tan\\theta = \\frac{\\sqrt{3}\\,m}{2n + m}$.',
      'Substitute $n = \\alpha m$ into the formula.',
      'Cancel $m$ from numerator and denominator to get $\\tan\\theta = \\frac{\\sqrt{3}}{2\\alpha + 1}$.'
    ],
    exp: 'For an $(n, m)$ carbon nanotube, the chiral (helicity) angle satisfies $\\tan\\theta = \\frac{\\sqrt{3}\\,m}{2n + m}$. Substituting $n = \\alpha m$:<br>$$\\tan\\theta = \\frac{\\sqrt{3}\\,m}{2\\alpha m + m} = \\frac{\\sqrt{3}}{2\\alpha + 1}$$Thus option (iii) <strong>$\\tan\\theta = \\frac{\\sqrt{3}}{2\\alpha + 1}$</strong> is correct.'
  },
  {
    id: 'MT14-Q41',
    numberLabel: 'Q41',
    year: '14 Batch · June 2015',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Nanotechnology · Atomic Scale',
    text: 'How many oxygen atoms lined up in a row would fit in a one nanometer space?',
    opts: ['One', 'Seven', 'One hundred', 'One thousand', 'None — an oxygen atom is bigger than 1 nm'],
    ans: 1,
    hints: [
      'A typical covalent/atomic diameter of an oxygen atom is about $0.14\\text{ nm}$ (radius $\\approx 0.066\\text{–}0.073\\text{ nm}$).',
      'Divide $1\\text{ nm}$ by $0.14\\text{ nm}$.',
      '$1 / 0.14 \\approx 7.1$, so about 7 oxygen atoms fit in $1\\text{ nm}$.'
    ],
    exp: 'An oxygen atom has a diameter of approximately $0.14\\text{ nm}$ ($1.4\\text{ \\AA}$). Therefore, in a $1\\text{ nm}$ span:<br>$$\\frac{1\\text{ nm}}{0.14\\text{ nm}} \\approx 7.1 \\approx 7\\text{ atoms}$$Hence <strong>Seven</strong> oxygen atoms fit in a one nanometer space.'
  },
  {
    id: 'MT14-Q42',
    numberLabel: 'Q42',
    year: '14 Batch · June 2015',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Nanotechnology · Surface-to-Volume Ratio',
    text: 'What is the surface-area to volume ratio ($s/v$) for a $100\\text{ nm}$ diameter spherical particle?',
    opts: [
      '$6.0 \\times 10^7\\text{ m}^{-1}$',
      '$6.0 \\times 10^{-7}\\text{ m}^{-1}$',
      '$6.0 \\times 10^7\\text{ cm}$',
      '$6.0 \\times 10^7\\text{ nm}$',
      'none of the above'
    ],
    ans: 0,
    hints: [
      'For a sphere of diameter $d$ (radius $r = d/2$), $S/V = (4\\pi r^2) / (\\frac{4}{3}\\pi r^3) = 3/r = 6/d$.',
      'Convert $d = 100\\text{ nm} = 100 \\times 10^{-9}\\text{ m} = 10^{-7}\\text{ m}$.',
      'Compute $S/V = 6 / 10^{-7}\\text{ m}^{-1} = 6.0 \\times 10^7\\text{ m}^{-1}$.'
    ],
    exp: 'For a sphere of diameter $d = 100\\text{ nm} = 1.0 \\times 10^{-7}\\text{ m}$:<br>$$\\frac{S}{V} = \\frac{4\\pi r^2}{\\frac{4}{3}\\pi r^3} = \\frac{3}{r} = \\frac{6}{d} = \\frac{6}{1.0 \\times 10^{-7}\\text{ m}} = 6.0 \\times 10^7\\text{ m}^{-1}$$Hence the ratio is <strong>$6.0 \\times 10^7\\text{ m}^{-1}$</strong>.'
  },
  {
    id: 'MT14-Q43',
    numberLabel: 'Q43',
    year: '14 Batch · June 2015',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Mechanical Properties · Engineering Stress',
    text: 'Which of the following best describe/s the term ‘Engineering Stress’?',
    opts: [
      'The applied load, divided by the cross-sectional at the fracture area of the material.',
      'The applied load, divided by the original cross-sectional area of the material.',
      'The applied load, divided by the cross-sectional area at ultimate tensile load of the material',
      'Both (i) & (ii)',
      'None of the above'
    ],
    ans: 1,
    hints: [
      'Contrast engineering stress with true stress.',
      'True stress uses the instantaneous cross-sectional area $A_i$.',
      'Engineering stress always divides the applied load $F$ by the original area $A_0$.'
    ],
    exp: 'Engineering stress is defined as $\\sigma = F / A_0$, i.e., <strong>The applied load, divided by the original cross-sectional area of the material.</strong>'
  },
  {
    id: 'MT14-Q44',
    numberLabel: 'Q44',
    year: '14 Batch · June 2015',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Mechanical Properties · Yield Strength',
    text: 'Which one of the following is the correct definition of yield strength, as derived from the results of a tensile test on a ductile material?',
    opts: [
      'the stress encountered at the yield point',
      'the maximum load divided by the final area of the specimen',
      'the stress observed at the fracture point',
      'all of the above are correct',
      'none of the above are correct'
    ],
    ans: 0,
    hints: [
      'Yielding marks the onset of permanent (plastic) deformation.',
      'Option (iii) describes fracture strength, not yield strength.',
      'Yield strength is the stress at the yield point.'
    ],
    exp: 'Yield strength is the stress at which a material begins to deform plastically—i.e., <strong>the stress encountered at the yield point</strong>.'
  },
  {
    id: 'MT14-Q45',
    numberLabel: 'Q45',
    year: '14 Batch · June 2015',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Mechanical Properties · Malleability',
    text: 'The malleability of a material is the',
    opts: [
      'material’s ability to resist deformation and to maintain its shape when the force is applied to it',
      'deformation of a material undergoing non-reversible changes of shape in response to applied forces',
      'property of a material that can be worked or hammered or shaped without breaking',
      'ability of a material to absorb energy and deform permanently without fracturing',
      'breaking or shattering of a material when an external force is applied to it'
    ],
    ans: 2,
    hints: [
      'Option (i) describes stiffness/rigidity, (ii) plasticity, (iv) toughness, and (v) brittleness.',
      'Malleability is the ability to deform plastically under compressive forces (hammering/rolling into sheets).',
      'Select the definition describing hammering or shaping without breaking.'
    ],
    exp: 'Malleability is the <strong>property of a material that can be worked or hammered or shaped without breaking</strong> (typically under compressive loading).'
  },
  {
    id: 'MT14-Q46',
    numberLabel: 'Q46',
    year: '14 Batch · June 2015',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Mechanical Properties · Brittle Behavior',
    text: 'Which of the following types of stress-strain relationship best describe/s the behavior of brittle materials such as glass?',
    opts: [
      'elastic and perfectly plastic',
      'perfectly plastic',
      'perfectly elastic',
      'none of the above',
      'both (ii) & (iii)'
    ],
    ans: 2,
    hints: [
      'Brittle materials like glass fracture with virtually zero plastic deformation.',
      'Their stress-strain curve is linear right up to fracture.',
      'This idealization is called perfectly elastic.'
    ],
    exp: 'Brittle materials such as glass deform elastically right up to sudden fracture with negligible plastic strain, so their stress–strain behavior is best idealized as <strong>perfectly elastic</strong>.'
  },
  {
    id: 'MT14-Q47',
    numberLabel: 'Q47',
    year: '14 Batch · June 2015',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Mechanical Properties · Hardness',
    text: 'Hardness of metals is <em>best</em> defined as',
    opts: [
      'energy absorbed by a material when an object strikes its surface',
      'resistance to bending',
      'resistance to permanent indentation',
      'resistance to scratching',
      'resistance to cutting'
    ],
    ans: 2,
    hints: [
      'Standard metallic hardness tests (Brinell, Rockwell, Vickers, Knoop) press a hard indenter into the surface.',
      'Option (i) is impact toughness; option (ii) is flexural stiffness.',
      'Hardness of metals measures resistance to localized plastic (permanent) indentation.'
    ],
    exp: 'In materials engineering, hardness of metals (measured via Brinell, Vickers, or Rockwell tests) is best defined as <strong>resistance to permanent indentation</strong>.'
  },
  {
    id: 'MT14-Q48',
    numberLabel: 'Q48',
    year: '14 Batch · June 2015',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Mechanical Properties · Impact Test',
    text: 'Which type/s of mechanical properties can be obtained by performing impact test?',
    opts: [
      'Hardness',
      'Ultimate tensile strength',
      'Toughness',
      'Percentage elongation at break',
      'Both (ii) & (iii)'
    ],
    ans: 2,
    hints: [
      'Charpy and Izod impact tests strike a notched specimen with a swinging pendulum.',
      'They measure the energy absorbed by the specimen during rapid fracture.',
      'Energy absorbed to fracture is a measure of toughness (impact toughness).'
    ],
    exp: 'Impact tests (Charpy / Izod) measure the energy absorbed during high-strain-rate fracture, which directly characterizes <strong>Toughness</strong>.'
  },
  {
    id: 'MT14-Q49',
    numberLabel: 'Q49',
    year: '14 Batch · June 2015',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Mechanical Properties · Necking',
    text: 'In a tensile test, necking starts at',
    opts: [
      'Ultimate tensile stress',
      'Lower yield stress',
      'Upper yield stress',
      'Fracture stress',
      'None of the above'
    ],
    ans: 0,
    hints: [
      'Before the peak of the engineering stress–strain curve, plastic deformation is uniform along the gauge length.',
      'At the maximum engineering stress, strain hardening can no longer compensate for the reduction in cross-sectional area.',
      'Localized thinning (necking) begins at the ultimate tensile stress (UTS).'
    ],
    exp: 'Localized plastic instability (necking) begins at the maximum of the engineering stress–strain curve, i.e., at the <strong>Ultimate tensile stress</strong>.'
  },
  {
    id: 'MT14-Q50',
    numberLabel: 'Q50',
    year: '14 Batch · June 2015',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Mechanical Properties · Flexural Strength',
    text: 'Flexural strength of a brittle material is commonly determined by',
    opts: [
      'bending test',
      'compression test',
      'flexure test',
      'tensile test',
      'torsion test'
    ],
    ans: 0,
    hints: [
      'Brittle materials are difficult to grip and align in a standard uniaxial tensile test.',
      'Three-point or four-point bending (also called a flexure test) is used instead.',
      'Both "bending test" (i) and "flexure test" (iii) refer to this standard test.'
    ],
    exp: 'Flexural strength (modulus of rupture) of brittle ceramics and glasses is determined by a three-point or four-point <strong>bending test</strong> (equivalently called a <strong>flexure test</strong>). <em>(Answers.pdf accepts both i. bending test and iii. flexure test; keyed here to option i.)</em>'
  },

  // ============================================================================
  // PART II · STRUCTURED QUESTIONS (Q51–Q58, 50 marks total)
  // ============================================================================
  {
    id: 'MT14-Q51',
    numberLabel: 'Q51',
    year: '14 Batch · June 2015',
    unit: 'Crystal Structure',
    section: 'Structured · Q51–Q58',
    layoutTag: 'Structured · Theoretical Density',
    kind: 'structured',
    marks: '4 marks',
    text: 'A pure element of relative atomic mass $93$ has an atomic radius of $0.1430\\text{ nm}$ and a density of $8.57\\text{ g/cm}^3$. Determine whether it has an FCC or BCC crystal structure. Avogadro’s number $6.023 \\times 10^{23}\\text{ mol}^{-1}$.',
    opts: [],
    ans: -1,
    hints: [
      'Use the theoretical density formula $\\rho = \\frac{n A}{N_A V_c}$ where $V_c = a^3$.',
      'For BCC: $n = 2$ and $a = 4R/\\sqrt{3}$. For FCC: $n = 4$ and $a = 2\\sqrt{2}R$.',
      'Convert $R = 0.1430\\text{ nm} = 1.430 \\times 10^{-8}\\text{ cm}$ and compare $\\rho_{\\text{BCC}}$ and $\\rho_{\\text{FCC}}$ against $8.57\\text{ g/cm}^3$.'
    ],
    exp: 'Given $A = 93\\text{ g/mol}$, $R = 0.1430\\text{ nm} = 1.430 \\times 10^{-8}\\text{ cm}$, and $N_A = 6.023 \\times 10^{23}\\text{ mol}^{-1}$:<br><br><strong>1. Test BCC ($n = 2$, $a = \\frac{4R}{\\sqrt{3}}$):</strong><br>$$a_{\\text{BCC}} = \\frac{4(1.430 \\times 10^{-8})}{\\sqrt{3}} = 3.302 \\times 10^{-8}\\text{ cm}$$<br>$$\\rho_{\\text{BCC}} = \\frac{2 \\times 93}{(6.023 \\times 10^{23})(3.302 \\times 10^{-8})^3} = 8.57\\text{ g/cm}^3$$<br><strong>2. Test FCC ($n = 4$, $a = 2\\sqrt{2}R$):</strong><br>$$a_{\\text{FCC}} = 2\\sqrt{2}(1.430 \\times 10^{-8}) = 4.045 \\times 10^{-8}\\text{ cm} \\implies \\rho_{\\text{FCC}} = 9.33\\text{ g/cm}^3$$<br>Since $\\rho_{\\text{BCC}} = 8.57\\text{ g/cm}^3$ matches the measured density exactly, the element has a <strong>BCC crystal structure</strong> (niobium, Nb).'
  },
  {
    id: 'MT14-Q52',
    numberLabel: 'Q52',
    year: '14 Batch · June 2015',
    unit: 'Crystal Structure',
    section: 'Structured · Q51–Q58',
    layoutTag: 'Structured · Sketching Planes',
    kind: 'structured',
    marks: '6 marks',
    text: 'Sketch within a cubic unit cell the following planes: $(321)$ and $(234)$.',
    opts: [],
    ans: -1,
    hints: [
      'For any $(hkl)$ plane with positive indices, the fractional intercepts on the $x, y, z$ axes are $(1/h,\\ 1/k,\\ 1/l)$.',
      'For $(321)$: intercepts are $(1/3,\\ 1/2,\\ 1)$ on the $x, y, z$ axes.',
      'For $(234)$: intercepts are $(1/2,\\ 1/3,\\ 1/4)$ on the $x, y, z$ axes. Connect the three intercept points to form each triangular plane.'
    ],
    exp: '<strong>1. Plane $(321)$:</strong><br>• Take reciprocals of Miller indices: $x$-intercept $= \\frac{1}{3}$, $y$-intercept $= \\frac{1}{2}$, $z$-intercept $= 1$.<br>• Mark points $(\\frac{1}{3}, 0, 0)$, $(0, \\frac{1}{2}, 0)$, and $(0, 0, 1)$ along the $x, y, z$ axes of the cubic unit cell and join them to form the triangular plane.<br><br><strong>2. Plane $(234)$:</strong><br>• Take reciprocals of Miller indices: $x$-intercept $= \\frac{1}{2}$, $y$-intercept $= \\frac{1}{3}$, $z$-intercept $= \\frac{1}{4}$.<br>• Mark points $(\\frac{1}{2}, 0, 0)$, $(0, \\frac{1}{3}, 0)$, and $(0, 0, \\frac{1}{4})$ along the $x, y, z$ axes and join them to form the triangular plane.'
  },
  {
    id: 'MT14-Q53',
    numberLabel: 'Q53',
    year: '14 Batch · June 2015',
    unit: 'Crystal Structure',
    section: 'Structured · Q51–Q58',
    layoutTag: 'Structured · Unit Cell Indexing',
    kind: 'structured',
    marks: '14 marks',
    diagram: 'mt14-fig-q53',
    diagramLabel: 'Figure Q 53 · Cubic Unit Cell with Face Centers P & Q',
    diagramAlt: 'Cubic unit cell with origin O, axes X along OA, Y along OC, Z along OE, top vertices E, F, G, D, face center P on BCGD, and face center Q on EFGD.',
    text: 'Figure Q 53 shows a cubic unit cell. Answer parts I–V below.',
    subParts: [
      { label: 'I', marks: '3 marks', text: 'Find the Miller indices of Direction $AP$.' },
      { label: 'II', marks: '2 marks', text: 'Find the Miller indices of Direction $PQ$.' },
      { label: 'III', marks: '2 marks', text: 'Find the Miller indices of Plane $AGC$.' },
      { label: 'IV', marks: '4 marks', text: 'If this unit cell belongs to BCC, showing the atomic arrangement by a neat sketch, calculate the planar (areal) density of the plane $OEGB$, for an atomic radius of $2\\text{ \\AA}$.' },
      { label: 'V', marks: '3 marks', text: 'If the unit cell belongs to FCC, show the atomic arrangement on the plane $FDB$.' }
    ],
    opts: [],
    ans: -1,
    hints: [
      'Coordinates from Figure Q 53: $O(0,0,0)$, $A(1,0,0)$, $B(1,1,0)$, $C(0,1,0)$, $E(0,0,1)$, $F(1,0,1)$, $G(1,1,1)$, $D(0,1,1)$, $P(1/2, 1, 1/2)$, $Q(1/2, 1/2, 1)$.',
      'For directions, subtract tail from head and clear fractions: $AP = P - A$, $PQ = Q - P$. For plane $AGC$, find $x + y - z = 1$.',
      'Plane $OEGB$ is a $\\{110\\}$ plane in BCC ($2$ atoms in area $\\sqrt{2}a^2$ with $a = 4R/\\sqrt{3}$); plane $FDB$ is a close-packed $\\{111\\}$ equilateral triangle in FCC.'
    ],
    exp: '<strong>Coordinates:</strong> $O(0,0,0)$, $A(1,0,0)$, $B(1,1,0)$, $C(0,1,0)$, $E(0,0,1)$, $F(1,0,1)$, $G(1,1,1)$, $D(0,1,1)$, $P(\\frac{1}{2}, 1, \\frac{1}{2})$, $Q(\\frac{1}{2}, \\frac{1}{2}, 1)$.<br><br><strong>I. Direction $AP$:</strong> $P - A = (-\\frac{1}{2}, 1, \\frac{1}{2}) \\xrightarrow{\\times 2} (-1, 2, 1) \\implies$ <strong>$[\\bar{1}21]$</strong>.<br><br><strong>II. Direction $PQ$:</strong> $Q - P = (0, -\\frac{1}{2}, \\frac{1}{2}) \\xrightarrow{\\times 2} (0, -1, 1) \\implies$ <strong>$[0\\bar{1}1]$</strong>.<br><br><strong>III. Plane $AGC$:</strong> Contains $A(1,0,0)$, $G(1,1,1)$, $C(0,1,0)$, satisfying $x + y - z = 1$ (intercepts $1, 1, -1$) $\\implies$ <strong>$(11\\bar{1})$</strong>.<br><br><strong>IV. BCC Plane $OEGB$ (a $\\{110\\}$ plane) with $R = 2\\text{ \\AA}$:</strong><br>• $a = \\frac{4R}{\\sqrt{3}} = \\frac{8}{\\sqrt{3}} = 4.619\\text{ \\AA} = 4.619 \\times 10^{-10}\\text{ m}$.<br>• Rectangle dimensions: $a \\times \\sqrt{2}a \\implies \\text{Area} = \\sqrt{2}a^2 = 3.017 \\times 10^{-19}\\text{ m}^2$.<br>• Atoms centered on plane: $4 \\times \\frac{1}{4}$ (corners) $+ 1$ (body center) $= 2\\text{ atoms}$.<br>$$\\text{PD}_{110} = \\frac{2}{3.017 \\times 10^{-19}\\text{ m}^2} = \\mathbf{6.63 \\times 10^{18}\\text{ atoms/m}^2} = \\mathbf{0.0663\\text{ atoms/\\AA}^2}$$<br><strong>V. FCC Plane $FDB$:</strong> $F(1,0,1)$, $D(0,1,1)$, $B(1,1,0)$ form an equilateral triangle of side $\\sqrt{2}a = 4R$ (a close-packed $\\{111\\}$ plane) with 3 corner atoms at $F, D, B$ and 3 face-centered atoms at the midpoints of edges $FD$, $DB$, and $BF$, all touching along the triangle edges.'
  },
  {
    id: 'MT14-Q54',
    numberLabel: 'Q54',
    year: '14 Batch · June 2015',
    unit: 'Functional Properties',
    section: 'Structured · Q51–Q58',
    layoutTag: 'Structured · Nuclear Moderator',
    kind: 'structured',
    marks: '2 marks',
    text: 'How does a moderator help in sustaining the fission chain reactions in a nuclear reactor?',
    opts: [],
    ans: -1,
    hints: [
      'Fission of U-235 emits fast neutrons (~2 MeV), which have a very low probability of causing further U-235 fission.',
      'A moderator (e.g., light water, heavy water, graphite) consists of light nuclei with low neutron absorption.',
      'Fast neutrons lose kinetic energy via elastic collisions with moderator nuclei, slowing down to thermal energies (~0.025 eV) where U-235 fission probability is high.'
    ],
    exp: 'Fission of $^{235}\\text{U}$ releases fast neutrons (~$2\\text{ MeV}$), which have a very low cross-section for inducing further $^{235}\\text{U}$ fission. A <strong>moderator</strong> (such as $\\text{H}_2\\text{O}$, $\\text{D}_2\\text{O}$, or graphite) slows down these fast neutrons into <strong>thermal neutrons</strong> (~$0.025\\text{ eV}$) through repeated elastic collisions without absorbing them, greatly increasing the probability of sustaining the $^{235}\\text{U}$ fission chain reaction.'
  },
  {
    id: 'MT14-Q55',
    numberLabel: 'Q55',
    year: '14 Batch · June 2015',
    unit: 'Electrical Properties',
    section: 'Structured · Q51–Q58',
    layoutTag: 'Structured · Intrinsic Conductivity',
    kind: 'structured',
    marks: '7 marks',
    dataTable: TABLE_Q55,
    text: 'The electron and hole mobilities in a silicon sample are $0.135$ and $0.048\\text{ m}^2/\\text{V}\\cdot\\text{s}$ respectively. Determine the conductivity of intrinsic silicon at $300\\text{ K}$, $400\\text{ K}$ and $500\\text{ K}$ using the data given in Table Q 55 below.',
    opts: [],
    ans: -1,
    hints: [
      'Use $\\sigma = (\\mu_e + \\mu_h)\\,e\\,n_i$ with $\\mu_e + \\mu_h = 0.183\\text{ m}^2/(\\text{V}\\cdot\\text{s})$ and $e = 1.602 \\times 10^{-19}\\text{ C}$.',
      'Convert $n_i$ from $\\text{cm}^{-3}$ to $\\text{m}^{-3}$ by multiplying by $10^6$.',
      'Compute $\\sigma$ at $300\\text{ K}$, $400\\text{ K}$, and $500\\text{ K}$.'
    ],
    exp: 'Using $\\sigma = (\\mu_e + \\mu_h)\\,e\\,n_i$ with $\\mu_e + \\mu_h = 0.135 + 0.048 = 0.183\\text{ m}^2/\\text{V}\\cdot\\text{s}$, $e = 1.602 \\times 10^{-19}\\text{ C}$, and $1\\text{ cm}^{-3} = 10^6\\text{ m}^{-3}$:<br>• <strong>$300\\text{ K}$:</strong> $n_i = 2.0 \\times 10^{19}\\text{ m}^{-3} \\implies \\sigma = (0.183)(1.602 \\times 10^{-19})(2.0 \\times 10^{19}) = \\mathbf{0.586\\ (\\Omega\\cdot\\text{m})^{-1}}$<br>• <strong>$400\\text{ K}$:</strong> $n_i = 1.4 \\times 10^{21}\\text{ m}^{-3} \\implies \\sigma = (0.183)(1.602 \\times 10^{-19})(1.4 \\times 10^{21}) = \\mathbf{41.0\\ (\\Omega\\cdot\\text{m})^{-1}}$<br>• <strong>$500\\text{ K}$:</strong> $n_i = 2.0 \\times 10^{22}\\text{ m}^{-3} \\implies \\sigma = (0.183)(1.602 \\times 10^{-19})(2.0 \\times 10^{22}) = \\mathbf{586\\ (\\Omega\\cdot\\text{m})^{-1}}$'
  },
  {
    id: 'MT14-Q56',
    numberLabel: 'Q56',
    year: '14 Batch · June 2015',
    unit: 'Electrical Properties',
    section: 'Structured · Q51–Q58',
    layoutTag: 'Structured · Doped Silicon',
    kind: 'structured',
    marks: '9 marks',
    dataTable: TABLE_Q55,
    text: 'The sample in question 55 is then doped with $1.5 \\times 10^{20}\\text{ donor atoms/cm}^3$. Assuming that one donor atom donates one electron, determine:',
    subParts: [
      { label: 'a', marks: '3 marks', text: 'the equilibrium hole concentrations at $300\\text{ K}$, $400\\text{ K}$ & $500\\text{ K}$' },
      { label: 'b', marks: '3 marks', text: 'the conductivities at $300\\text{ K}$, $400\\text{ K}$ & $500\\text{ K}$' },
      { label: 'c', marks: '3 marks', text: 'the Fermi level relative to the intrinsic level at $300\\text{ K}$, $400\\text{ K}$ & $500\\text{ K}$' }
    ],
    opts: [],
    ans: -1,
    hints: [
      'Since $N_d = 1.5 \\times 10^{20}\\text{ cm}^{-3} \\gg n_i$, $n_{\\text{eq}} \\approx N_d$ and by mass-action law $p_{\\text{eq}} = n_i^2 / N_d$.',
      'For conductivity, $\\sigma = \\mu_e e n_{\\text{eq}} + \\mu_h e p_{\\text{eq}} \\approx \\mu_e e N_d$ (remember $N_d = 1.5 \\times 10^{26}\\text{ m}^{-3}$).',
      'For the Fermi level relative to $E_i$, use $E_F - E_i = k_B T \\ln(n_{\\text{eq}} / n_i)$ with $k_B = 8.6 \\times 10^{-5}\\text{ eV/K}$.'
    ],
    exp: 'With $N_d = 1.5 \\times 10^{20}\\text{ cm}^{-3} = 1.5 \\times 10^{26}\\text{ m}^{-3} \\gg n_i$, $n_{\\text{eq}} \\approx N_d$:<br><br><strong>a. Equilibrium hole concentration ($p_{\\text{eq}} = n_i^2 / N_d$):</strong><br>• $300\\text{ K}$: $p_{\\text{eq}} = (2.0 \\times 10^{13})^2 / (1.5 \\times 10^{20}) = \\mathbf{2.67 \\times 10^6\\text{ cm}^{-3}}$<br>• $400\\text{ K}$: $p_{\\text{eq}} = (1.4 \\times 10^{15})^2 / (1.5 \\times 10^{20}) = \\mathbf{1.31 \\times 10^{10}\\text{ cm}^{-3}}$<br>• $500\\text{ K}$: $p_{\\text{eq}} = (2.0 \\times 10^{16})^2 / (1.5 \\times 10^{20}) = \\mathbf{2.67 \\times 10^{12}\\text{ cm}^{-3}}$<br><br><strong>b. Conductivity ($\\sigma \\approx \\mu_e e N_d$ since $n_{\\text{eq}} \\gg p_{\\text{eq}}$):</strong><br>$$\\sigma = (0.135)(1.602 \\times 10^{-19})(1.5 \\times 10^{26}) = \\mathbf{3.24 \\times 10^6\\ (\\Omega\\cdot\\text{m})^{-1}}$$at all three temperatures ($300\\text{ K}$, $400\\text{ K}$, $500\\text{ K}$).<br><br><strong>c. Fermi level relative to intrinsic level ($E_F - E_i = k_B T \\ln(N_d / n_i)$):</strong><br>• $300\\text{ K}$: $(8.6 \\times 10^{-5})(300)\\ln(7.5 \\times 10^6) = \\mathbf{0.408\\text{ eV}}$<br>• $400\\text{ K}$: $(8.6 \\times 10^{-5})(400)\\ln(1.07 \\times 10^5) = \\mathbf{0.398\\text{ eV}}$<br>• $500\\text{ K}$: $(8.6 \\times 10^{-5})(500)\\ln(7.5 \\times 10^3) = \\mathbf{0.384\\text{ eV}}$'
  },
  {
    id: 'MT14-Q57',
    numberLabel: 'Q57',
    year: '14 Batch · June 2015',
    unit: 'Nanotechnology',
    section: 'Structured · Q51–Q58',
    layoutTag: 'Structured · Nanomaterials',
    kind: 'structured',
    marks: '4 marks',
    text: 'Answer the following short questions on nanotechnology.',
    subParts: [
      { label: 'a', marks: '2 marks', text: 'State two (2) reasons why nanomaterials exhibit significantly different properties compared to their bulk counterparts.' },
      { label: 'b', marks: '2 marks', text: 'Briefly differentiate between top-down and bottom-up approaches in nanofabrication.' }
    ],
    opts: [],
    ans: -1,
    hints: [
      'Think about surface-area-to-volume ratio and quantum confinement effects at the nanoscale (< 100 nm).',
      'Top-down starts with bulk material and carves/mills it down (e.g., lithography, ball milling).',
      'Bottom-up builds nanostructures atom by atom or molecule by molecule (e.g., CVD, sol-gel, self-assembly).'
    ],
    exp: '<strong>a. Two reasons nanomaterials differ from bulk:</strong><br>1. <strong>Very high surface-area-to-volume ratio:</strong> A large fraction of atoms reside on the surface with unsaturated bonds, dramatically altering reactivity, melting point, and catalytic activity.<br>2. <strong>Quantum confinement effects:</strong> When particle dimensions approach the de Broglie wavelength of electrons, energy levels become discrete, altering optical (band gap/color), electrical, and magnetic properties.<br><br><strong>b. Top-down vs. Bottom-up:</strong><br>• <strong>Top-down:</strong> Starts from bulk material and reduces it to nanoscale features via mechanical or lithographic removal (e.g., photolithography, high-energy ball milling).<br>• <strong>Bottom-up:</strong> Assembles nanostructures from atomic or molecular building blocks via chemical/physical growth (e.g., CVD, sol-gel, molecular self-assembly).'
  },
  {
    id: 'MT14-Q58',
    numberLabel: 'Q58',
    year: '14 Batch · June 2015',
    unit: 'Mechanical Properties',
    section: 'Structured · Q51–Q58',
    layoutTag: 'Structured · Stress-Strain & Creep',
    kind: 'structured',
    marks: '4 marks',
    text: 'Answer the following short questions on mechanical properties of materials.',
    subParts: [
      { label: 'a', marks: '2 marks', text: 'Differentiate between resilience and toughness of a material using a stress–strain curve.' },
      { label: 'b', marks: '2 marks', text: 'Define creep and state the three stages of a typical creep curve.' }
    ],
    opts: [],
    ans: -1,
    hints: [
      'Resilience is the area under the elastic region only (up to yield); toughness is the total area under the stress–strain curve up to fracture.',
      'Creep is time-dependent permanent deformation under a constant load/stress, especially at elevated temperatures ($T > 0.4\\,T_m$).',
      'The three stages of creep are primary (transient), secondary (steady-state), and tertiary (accelerating to rupture).'
    ],
    exp: '<strong>a. Resilience vs. Toughness:</strong><br>• <strong>Resilience</strong> is the capacity of a material to absorb energy during elastic deformation and recover it upon unloading; it equals the <strong>area under the linear elastic region</strong> of the stress–strain curve up to the yield point.<br>• <strong>Toughness</strong> is the total energy a material can absorb before fracturing; it equals the <strong>total area under the entire stress–strain curve</strong> up to fracture.<br><br><strong>b. Creep &amp; its three stages:</strong><br><strong>Creep</strong> is time-dependent, permanent (plastic) deformation of a material subjected to a constant load/stress at elevated temperature (typically $T > 0.4\\,T_m$). The three stages are:<br>1. <strong>Primary (transient) creep</strong> — decreasing creep rate due to strain hardening.<br>2. <strong>Secondary (steady-state) creep</strong> — constant minimum creep rate (balance of hardening and recovery).<br>3. <strong>Tertiary creep</strong> — accelerating creep rate leading to necking, void coalescence, and fracture.'
  }
];

