import type { PlaygroundQuestion } from '../types';

const SHARED_FIG1_CONTEXT =
  'Figure 1 shows a cubic unit cell. All the five points shown in the figure are located on the edges of the cube at a distance of $a/3$ from the nearest corner of the cube, where $a$ is the lattice constant. Use Figure 1 to answer Questions 13 to 15.';

const SHARED_FIG2_CONTEXT =
  'A cube made of an isotropic material is subjected to a tensile stress $\\sigma_z$ along the $z$-axis as shown in Figure 2. Use Figure 2 to answer Questions 48 and 49.';

const SHARED_FIG3_CONTEXT =
  'Figure 3 shows stress-strain diagrams of 5 different materials. Use this figure to answer questions 54 to 59.';

export const MT1023_2017_QUESTIONS: PlaygroundQuestion[] = [
  // ============================================================================
  // QUESTIONS 1–8 · NUCLEAR REACTIONS & RADIOACTIVITY
  // ============================================================================
  {
    id: 'MT16-Q1',
    numberLabel: 'Q1',
    year: '16 Batch · May 2017',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Nuclear · Conservation Laws',
    text: 'Which of the following is/are conserved in a nuclear reaction?',
    opts: ['mass', 'Nucleon number (mass number)', 'mass-energy', 'energy', 'Both (ii) and (iii)'],
    ans: 4,
    hints: [
      'In nuclear reactions, a small amount of mass (mass defect) is converted into energy via E = Δmc².',
      'Therefore neither rest mass alone nor kinetic/radiant energy alone is conserved — total mass-energy is conserved.',
      'The total number of nucleons (protons + neutrons, i.e., mass number A) is also strictly conserved.'
    ],
    exp: 'In a nuclear reaction, rest mass can be converted to energy ($E = \\Delta m c^2$), so neither mass alone nor energy alone is conserved; instead, total <strong>mass-energy</strong> is conserved. In addition, the total <strong>nucleon number (mass number $A$)</strong> is always conserved. Hence <strong>Both (ii) and (iii)</strong>.'
  },
  {
    id: 'MT16-Q2',
    numberLabel: 'Q2',
    year: '16 Batch · May 2017',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Radioactivity · Activity Units',
    text: 'A radioactive isotope undergoes $36{,}000{,}000$ disintegrations in an hour. What is its activity?',
    opts: ['36,000,000 Bq', '0.973 mCi', '0.1 MBq', '0.00027 mCi', 'Both (iii) and (iv) are correct'],
    ans: 3,
    hints: [
      '1 Becquerel (Bq) = 1 disintegration per second. Convert disintegrations per hour to per second by dividing by 3600.',
      'A = 36,000,000 / 3600 = 10,000 Bq = 0.01 MBq (note: option iii says 0.1 MBq, which is off by a factor of 10).',
      'Convert to millicuries using 1 Ci = 3.7 × 10¹⁰ Bq (so 1 mCi = 3.7 × 10⁷ Bq).'
    ],
    exp: 'Activity in becquerels (disintegrations per second):<br>$$A = \\frac{36{,}000{,}000}{3600\\text{ s}} = 10{,}000\\text{ Bq} = 0.01\\text{ MBq}$$Converting to millicuries ($1\\text{ Ci} = 3.7 \\times 10^{10}\\text{ Bq}$):<br>$$A = \\frac{10{,}000}{3.7 \\times 10^{10}}\\text{ Ci} = 2.703 \\times 10^{-7}\\text{ Ci} = 2.703 \\times 10^{-4}\\text{ mCi} \\approx 0.00027\\text{ mCi}$$Thus <strong>0.00027 mCi</strong> is correct (option iii is $0.1\\text{ MBq}$, not $0.01\\text{ MBq}$).'
  },
  {
    id: 'MT16-Q3',
    numberLabel: 'Q3',
    year: '16 Batch · May 2017',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Radioactivity · Decay Law',
    text: 'One radioactive sample declines in activity from $150\\text{ mCi}$ to $20\\text{ mCi}$ in $3.3\\text{ days}$ and another from $0.5\\text{ mCi}$ to $0.06\\text{ mCi}$ in $4.5\\text{ days}$. When will the activity of the first one be double of that of the second one?',
    opts: [
      '36 days',
      '41 days',
      '46 days',
      'activity of the first one will never become double of that of the second one',
      'half-life values of the isotopes should be given'
    ],
    ans: 0,
    hints: [
      'Use the exponential decay law A(t) = A₀ e^(−λt) to find each decay constant λ₁ and λ₂.',
      'λ₁ = ln(150/20) / 3.3 ≈ 0.6106 day⁻¹ and λ₂ = ln(0.5/0.06) / 4.5 ≈ 0.4712 day⁻¹.',
      'Set A₁(t) = 2 A₂(t), i.e., 150 e^(−λ₁t) = 2(0.5) e^(−λ₂t), and solve for t.'
    ],
    exp: 'Using $A(t) = A_0 e^{-\\lambda t}$, compute both decay constants:<br>$$\\lambda_1 = \\frac{\\ln(150/20)}{3.3} = 0.61058\\text{ day}^{-1}, \\quad \\lambda_2 = \\frac{\\ln(0.5/0.06)}{4.5} = 0.47117\\text{ day}^{-1}$$Setting $A_1(t) = 2 A_2(t)$:<br>$$150 e^{-\\lambda_1 t} = 2(0.5) e^{-\\lambda_2 t} \\implies e^{(\\lambda_1 - \\lambda_2)t} = 150$$$$t = \\frac{\\ln(150)}{0.61058 - 0.47117} = \\frac{5.0106}{0.13941} \\approx 35.94\\text{ days}$$Rounding to the nearest day gives <strong>36 days</strong>.'
  },
  {
    id: 'MT16-Q4',
    numberLabel: 'Q4',
    year: '16 Batch · May 2017',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Radioactivity · Beta Decay',
    text: '$^{42}_{20}\\text{Ca}$ nuclide (isotope) is formed by $\\beta^-$ decay. Which unstable nuclide would have undergone this decay?',
    opts: ['$^{41}_{19}\\text{K}$', '$^{41}_{21}\\text{Sc}$', '$^{42}_{19}\\text{K}$', '$^{42}_{21}\\text{Sc}$', '$^{42}_{20}\\text{Ca}$'],
    ans: 2,
    hints: [
      'In β⁻ decay, a neutron converts into a proton and an electron (⁰₋₁β) is emitted.',
      'The mass number A stays unchanged, while the atomic number Z increases by 1.',
      'If the daughter is ⁴²₂₀Ca, the parent must have A = 42 and Z = 20 − 1 = 19 (potassium, K).'
    ],
    exp: 'In $\\beta^-$ decay ($^0_{-1}\\beta$), mass number $A$ is unchanged and atomic number $Z$ increases by $1$:<br>$$^{42}_{19}\\text{K} \\longrightarrow {}^{42}_{20}\\text{Ca} + {}^0_{-1}\\beta + \\bar{\\nu}_e$$Therefore the parent nuclide is <strong>$^{42}_{19}\\text{K}$</strong>.'
  },
  {
    id: 'MT16-Q5',
    numberLabel: 'Q5',
    year: '16 Batch · May 2017',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q60',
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
      'An element is uniquely defined by its atomic number Z (the number of protons in the nucleus).',
      'Atoms of the same element can have different numbers of neutrons — these are called isotopes.',
      'Check which option states that protons are identical for an element while neutrons may vary.'
    ],
    exp: 'An element is defined by its atomic number $Z$ (number of protons). Different isotopes of the same element have the same number of protons but different numbers of neutrons. Thus <strong>Every nucleus of an element contains the same number of protons as all others of that element, but the number of neutrons may differ</strong>.'
  },
  {
    id: 'MT16-Q6',
    numberLabel: 'Q6',
    year: '16 Batch · May 2017',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Nuclear · Reactor Coolant',
    text: 'Desirable property/properties of a coolant of a nuclear reactor:',
    opts: ['High thermal capacity', 'High thermal conductivity', 'Moderate neutron absorption', 'All of the above', 'Both (i) and (ii)'],
    ans: 4,
    hints: [
      'A nuclear reactor coolant must efficiently absorb and transfer heat away from the core.',
      'High specific heat capacity and high thermal conductivity both improve heat removal.',
      'Neutron absorption by a coolant should be as LOW as possible (not moderate) so it does not quench the chain reaction.'
    ],
    exp: 'A nuclear reactor coolant should have <strong>high thermal capacity</strong> and <strong>high thermal conductivity</strong> for efficient heat transfer, and <strong>low</strong> (not moderate) neutron absorption cross-section so neutrons remain available for fission. Hence <strong>Both (i) and (ii)</strong>.'
  },
  {
    id: 'MT16-Q7',
    numberLabel: 'Q7',
    year: '16 Batch · May 2017',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Radioactivity · Decay Series',
    text: 'An isotope $^{222}_{86}\\text{Rn}$ decays in a series of emissions to form $^{206}_{82}\\text{Pb}$. At each stage, it emits either an $\\alpha$-particle or a $\\beta^-$-particle. Find the number of stages involved in this decay process.',
    opts: ['2', '4', '6', '8', '12'],
    ans: 3,
    hints: [
      'Only α-particles (⁴₂He) change the mass number A (by −4 each); β⁻-particles (⁰₋₁e) leave A unchanged.',
      'Number of α emissions: x = (222 − 206) / 4 = 4.',
      'Balance atomic number Z: 86 = 82 + 2(4) − y ⇒ y = 4 β⁻ emissions. Total stages = x + y.'
    ],
    exp: 'Let $x$ be the number of $\\alpha$-particles ($^4_2\\text{He}$) and $y$ be the number of $\\beta^-$-particles ($^0_{-1}\\beta$):<br>• Mass number balance: $222 = 206 + 4x \\implies x = 4$.<br>• Atomic number balance: $86 = 82 + 2x - y = 82 + 8 - y \\implies y = 4$.<br>Total number of decay stages $= x + y = 4 + 4 =$ <strong>8</strong>.'
  },
  {
    id: 'MT16-Q8',
    numberLabel: 'Q8',
    year: '16 Batch · May 2017',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Radioactivity · Attenuation',
    text: 'The linear absorption coefficient of concrete is $0.0275\\text{ /cm}$. What thickness of concrete will bring down the intensity of a radiation to $75\\%$ of the incidence level?',
    opts: ['10cm', '25cm', '50cm', '275cm', '27.5cm'],
    ans: 0,
    hints: [
      'Use the Beer–Lambert attenuation law: I = I₀ e^(−μx).',
      'Here I / I₀ = 0.75 and μ = 0.0275 cm⁻¹.',
      'Solve x = −ln(0.75) / 0.0275 ≈ 10.46 cm.'
    ],
    exp: 'Using exponential radiation attenuation $I = I_0 e^{-\\mu x}$ with $I/I_0 = 0.75$ and $\\mu = 0.0275\\text{ cm}^{-1}$:<br>$$0.75 = e^{-0.0275 x} \\implies x = \\frac{-\\ln(0.75)}{0.0275} = \\frac{0.28768}{0.0275} \\approx 10.46\\text{ cm}$$The closest option is <strong>10cm</strong>.'
  },

  // ============================================================================
  // QUESTIONS 9–20 · CRYSTAL STRUCTURE & CRYSTALLOGRAPHY
  // ============================================================================
  {
    id: 'MT16-Q9',
    numberLabel: 'Q9',
    year: '16 Batch · May 2017',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Microstructure · Grains',
    text: 'A group of crystals having a particular crystallographic orientation that is different from the neighbour ones is known as:',
    opts: ['an edge dislocation', 'a screw dislocation', 'a grain', 'a grain boundary', 'a polycrystalline'],
    ans: 2,
    hints: [
      'Polycrystalline solids are composed of many small single-crystal regions.',
      'Each individual crystal region with its own uniform lattice orientation is called a grain.',
      'The interface separating two differently oriented grains is a grain boundary.'
    ],
    exp: 'In a polycrystalline material, a region of uniform crystallographic orientation differing from its neighbouring regions is called <strong>a grain</strong> (the interface between two grains is a grain boundary).'
  },
  {
    id: 'MT16-Q10',
    numberLabel: 'Q10',
    year: '16 Batch · May 2017',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Crystallography · Miller Indices',
    text: 'What are the miller indices of a plane that intersects the three axes $x$, $y$ and $z$ of a cubic unit cell at $0.25a$, $0.25a$ and $0.75a$ respectively where ‘$a$’ is the lattice parameter?',
    opts: ['(1/4 1/4 3/4)', '(4 4 4/3)', '(1 1 1/3)', '[12 12 4]', '(3 3 1)'],
    ans: 4,
    hints: [
      'Express the intercepts in terms of a: (1/4, 1/4, 3/4).',
      'Take reciprocals: (4, 4, 4/3).',
      'Clear fractions and reduce to the smallest integer triad in round parentheses (h k l).'
    ],
    exp: 'Intercepts in units of $a$ are $\\left(\\frac{1}{4}, \\frac{1}{4}, \\frac{3}{4}\\right)$.<br>Taking reciprocals gives $\\left(4, 4, \\frac{4}{3}\\right)$.<br>Multiplying by $3$ gives $(12, 12, 4)$ and dividing by the common factor $4$ yields the smallest integer Miller indices <strong>(3 3 1)</strong>.'
  },
  {
    id: 'MT16-Q11',
    numberLabel: 'Q11',
    year: '16 Batch · May 2017',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Crystallography · FCC Nearest Neighbour',
    text: 'What is the shortest distance between two atoms of a close packed cubic lattice of lattice parameter ‘$a$’?',
    opts: ['$a$', '$a\\sqrt{2}$', '$a\\sqrt{3}$', '$a/\\sqrt{2}$', '$a\\sqrt{3}/2$'],
    ans: 3,
    hints: [
      'The close-packed cubic lattice is Face-Centered Cubic (FCC).',
      'In FCC, atoms touch along the face diagonal, which has length a√2 = 4R.',
      'The shortest center-to-center distance between two touching atoms is 2R = (a√2)/2 = a/√2.'
    ],
    exp: 'The close-packed cubic crystal structure is <strong>FCC</strong>, where atoms touch along the face diagonal:<br>$$4R = a\\sqrt{2} \\implies 2R = \\frac{a\\sqrt{2}}{2} = \\frac{a}{\\sqrt{2}}$$Thus the shortest interatomic distance is <strong>$a/\\sqrt{2}$</strong>.'
  },
  {
    id: 'MT16-Q12',
    numberLabel: 'Q12',
    year: '16 Batch · May 2017',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Crystallography · Planar Density',
    text: 'What is the planar density of $(110)$ plane of BCC, if the atomic radius is $R$?',
    opts: ['$1/3.8R^2$', '$1/4R^2$', '$1/5.7R^2$', '$1/7.5R^2$', '$1/11.3R^2$'],
    ans: 0,
    hints: [
      'The (110) plane in BCC is a rectangle of sides a and a√2, so its area is √2 a².',
      'It contains 4 corner atoms (4 × 1/4 = 1) plus 1 body-centered atom = 2 atoms total.',
      'Substitute a = 4R/√3 into PD = 2 / (√2 a²) = 3√2 / (16 R²) ≈ 1 / (3.77 R²).'
    ],
    exp: 'In BCC, the $(110)$ plane has area $A = a \\cdot a\\sqrt{2} = \\sqrt{2}a^2$ and contains $4 \\times \\frac{1}{4} + 1 = 2$ atoms. Since $a = \\frac{4R}{\\sqrt{3}}$:<br>$$\\text{PD}_{(110)} = \\frac{2}{\\sqrt{2}\\left(\\frac{4R}{\\sqrt{3}}\\right)^2} = \\frac{3\\sqrt{2}}{16 R^2} = \\frac{1}{3.771 R^2} \\approx \\frac{1}{3.8 R^2}$$Hence <strong>$1/3.8R^2$</strong>.'
  },
  {
    id: 'MT16-Q13',
    numberLabel: 'Q13',
    year: '16 Batch · May 2017',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q13–Q15 (Fig. 1)',
    layoutTag: 'Unit Cell (1/3) · Direction [302]',
    sharedGroupId: 'mt16_fig1',
    sharedTitle: 'Questions 13–15 · Figure 1 Cubic Unit Cell Directions',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt16-fig1',
    diagramLabel: 'Figure 1 · Cubic Unit Cell with Five Edge Points',
    diagramAlt: 'Cubic unit cell with x, y, z axes and five edge points (i)–(v) located at distance a/3 from the nearest corner.',
    text: 'Which of these points, when connected to the origin, will show direction $(302)$?',
    opts: ['(i)', '(ii)', '(iii)', '(iv)', '(v)'],
    ans: 0,
    hints: [
      'Divide the direction indices [302] by the largest index (3) to find the point on the unit cell boundary: (1, 0, 2/3).',
      'x = 1, y = 0 places the point on the front-left vertical edge.',
      'z = 2/3 means it is a/3 below the top-front-left corner (1, 0, 1) — that is point (i).'
    ],
    exp: 'Dividing $[302]$ by $3$ gives fractional coordinates $(1, 0, \\tfrac{2}{3})$. On Figure 1, the point at $x = a$, $y = 0$, $z = \\frac{2}{3}a$ (a distance $a/3$ below the top-front-left corner) is <strong>(i)</strong>.'
  },
  {
    id: 'MT16-Q14',
    numberLabel: 'Q14',
    year: '16 Batch · May 2017',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q13–Q15 (Fig. 1)',
    layoutTag: 'Unit Cell (2/3) · Direction [233]',
    sharedGroupId: 'mt16_fig1',
    sharedTitle: 'Questions 13–15 · Figure 1 Cubic Unit Cell Directions',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt16-fig1',
    diagramLabel: 'Figure 1 · Cubic Unit Cell with Five Edge Points',
    diagramAlt: 'Cubic unit cell with x, y, z axes and five edge points (i)–(v) located at distance a/3 from the nearest corner.',
    text: 'In Figure 1, which point, when connected to the origin, will show the direction $(233)$?',
    opts: ['(i)', '(ii)', '(iii)', '(iv)', '(v)'],
    ans: 3,
    hints: [
      'Divide [233] by 3 to get the unit-cell boundary coordinates: (2/3, 1, 1).',
      'y = 1, z = 1 places the point on the top-right edge parallel to the x-axis.',
      'x = 2/3 is a/3 back from the front-right-top corner (1, 1, 1) — that is point (iv).'
    ],
    exp: 'Dividing $[233]$ by $3$ gives fractional coordinates $(\\tfrac{2}{3}, 1, 1)$. On Figure 1, this lies on the top-right edge at distance $a/3$ from $(1, 1, 1)$, which is point <strong>(iv)</strong>.'
  },
  {
    id: 'MT16-Q15',
    numberLabel: 'Q15',
    year: '16 Batch · May 2017',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q13–Q15 (Fig. 1)',
    layoutTag: 'Unit Cell (3/3) · Direction [023]',
    sharedGroupId: 'mt16_fig1',
    sharedTitle: 'Questions 13–15 · Figure 1 Cubic Unit Cell Directions',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt16-fig1',
    diagramLabel: 'Figure 1 · Cubic Unit Cell with Five Edge Points',
    diagramAlt: 'Cubic unit cell with x, y, z axes and five edge points (i)–(v) located at distance a/3 from the nearest corner.',
    text: 'In Figure 1, which point, when connected to the origin, will show the direction $(023)$?',
    opts: ['(i)', '(ii)', '(iii)', '(iv)', '(v)'],
    ans: 2,
    hints: [
      'Divide [023] by 3 to obtain the coordinates on the unit cell: (0, 2/3, 1).',
      'x = 0, z = 1 places the point on the top-back edge parallel to the y-axis.',
      'y = 2/3 is a/3 to the left of the top-back-right corner (0, 1, 1) — that is point (iii).'
    ],
    exp: 'Dividing $[023]$ by $3$ gives fractional coordinates $(0, \\tfrac{2}{3}, 1)$. On Figure 1, this lies on the top-back edge at distance $a/3$ from $(0, 1, 1)$, which is point <strong>(iii)</strong>.'
  },
  {
    id: 'MT16-Q16',
    numberLabel: 'Q16',
    year: '16 Batch · May 2017',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Crystallography · Close-Packed Planes',
    text: 'Which of the following planes is/are close packed?',
    opts: ['(100) of Simple Cubic', '(110) of BCC', '(111) of BCC', '(110) of FCC', 'None of the above'],
    ans: 4,
    hints: [
      'A close-packed plane has hexagonal 2D packing with planar packing fraction π/(2√3) ≈ 0.907.',
      'Among cubic structures, ONLY the {111} planes of FCC are truly close-packed.',
      'Neither Simple Cubic nor BCC has any close-packed planes, and (110) of FCC is not close-packed.'
    ],
    exp: 'Among the three cubic crystal structures, only the $\\{111\\}$ planes of <strong>FCC</strong> are close-packed (planar packing fraction $\\approx 0.907$). Simple cubic and BCC have no close-packed planes, and $(110)$ of FCC is not close-packed. Therefore <strong>None of the above</strong>.'
  },
  {
    id: 'MT16-Q17',
    numberLabel: 'Q17',
    year: '16 Batch · May 2017',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Crystallography · Close-Packed Directions',
    text: 'Which of the following directions is/are close packed?',
    opts: ['[110] of Simple Cubic', '[110] of BCC', '[100] of BCC', '[110] of FCC', 'All except (iii)'],
    ans: 3,
    hints: [
      'A close-packed direction is one along which atoms are in continuous contact (linear packing fraction = 1).',
      'Close-packed directions are ⟨100⟩ for Simple Cubic, ⟨111⟩ for BCC, and ⟨110⟩ for FCC.',
      'Check which single option matches its crystal structure.'
    ],
    exp: 'Atoms touch continuously along $\\langle 100 \\rangle$ in Simple Cubic, $\\langle 111 \\rangle$ in BCC, and $\\langle 110 \\rangle$ in FCC. Among the choices, only <strong>$[110]$ of FCC</strong> is a close-packed direction.'
  },
  {
    id: 'MT16-Q18',
    numberLabel: 'Q18',
    year: '16 Batch · May 2017',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Phase Changes · Allotropy',
    text: 'Iron changes from BCC to FCC structure on heating above $910^{\\circ}\\text{C}$. Such a behavior of iron is called',
    opts: ['allotropy', 'melting', 'polymeric', 'extraction', 'both (i) and (iii) are correct'],
    ans: 0,
    hints: [
      'A pure element existing in more than one crystal structure depending on temperature/pressure has a specific name.',
      'For compounds this is called polymorphism; for pure elements like iron or carbon it is called allotropy.',
      'Note that "polymeric" refers to polymers, not polymorphism.'
    ],
    exp: 'The ability of a pure element (such as iron transforming from $\\alpha$-Fe BCC to $\\gamma$-Fe FCC at $910^{\\circ}\\text{C}$) to exist in more than one crystal structure is called <strong>allotropy</strong>.'
  },
  {
    id: 'MT16-Q19',
    numberLabel: 'Q19',
    year: '16 Batch · May 2017',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Phase Changes · Volume Change',
    text: 'What will happen to the volume of the material in Question 18 due to this structural change?',
    opts: [
      'increases',
      'decreases',
      'remains the same',
      'depends on the atomic radii before and after heating',
      'remains the same only if the atomic radius is unchanged'
    ],
    ans: 3,
    hints: [
      'FCC has a higher atomic packing factor (0.74) than BCC (0.68), so at constant atomic radius R, volume would decrease.',
      'However, the atomic radius R also changes slightly with coordination number (CN 8 → CN 12) and thermal expansion.',
      'Therefore, the net volume change strictly depends on the atomic radii before and after the transformation.'
    ],
    exp: 'Volume per atom is $V_{\\text{atom}} = \\frac{\\frac{4}{3}\\pi R^3}{\\text{APF}}$. Although APF increases from $0.68$ (BCC) to $0.74$ (FCC), the effective atomic radius $R$ also changes with coordination number (8 to 12) and temperature. Thus the net volume change <strong>depends on the atomic radii before and after heating</strong>.'
  },
  {
    id: 'MT16-Q20',
    numberLabel: 'Q20',
    year: '16 Batch · May 2017',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Crystallography · Unit Cell Volume',
    text: 'An FCC lattice and a BCC lattice have the same lattice parameter. Which of the following quantity will also be the same for these two lattices?',
    opts: ['Atomic radius', 'Atomic packing factor', 'Number of atoms per unit cell', 'Volume of a single unit cell', 'None of the above'],
    ans: 3,
    hints: [
      'For any cubic unit cell with lattice parameter a, the unit cell volume is V = a³.',
      'Atomic radius differs: R_FCC = a√2/4 while R_BCC = a√3/4.',
      'APF (0.74 vs 0.68) and atoms per unit cell (4 vs 2) also differ.'
    ],
    exp: 'For any cubic unit cell, the volume is $V = a^3$. Since both the FCC and BCC lattices have the same lattice parameter $a$, the <strong>Volume of a single unit cell</strong> is identical (while $R$, APF, and atoms per unit cell all differ).'
  },

  // ============================================================================
  // QUESTIONS 21–28 · CORROSION & DEGRADATION
  // ============================================================================
  {
    id: 'MT16-Q21',
    numberLabel: 'Q21',
    year: '16 Batch · May 2017',
    unit: 'Degradation',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Corrosion · Galvanic',
    text: 'When two dissimilar metals are in contact in a corrosive environment, one metal corrodes while the second one is protected. By what name such corrosion is identified?',
    opts: ['Uniform corrosion', 'Galvanic corrosion', 'Differential aeration corrosion', 'Crevice corrosion', 'Inter-granular corrosion'],
    ans: 1,
    hints: [
      'Two electrically connected dissimilar metals in an electrolyte form an electrochemical cell.',
      'The more active (anodic) metal corrodes preferentially while the more noble (cathodic) metal is protected.',
      'This two-metal electrochemical attack is called galvanic corrosion.'
    ],
    exp: 'When two dissimilar metals are electrically connected in an electrolyte, the more anodic metal corrodes while the more cathodic metal is protected; this is <strong>Galvanic corrosion</strong>.'
  },
  {
    id: 'MT16-Q22',
    numberLabel: 'Q22',
    year: '16 Batch · May 2017',
    unit: 'Degradation',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Corrosion · Standard Electrode Potential',
    text: 'Standard electrode potentials (SEP) of two metals A and B are $-0.80\\text{ V}$ and $-0.60\\text{ V}$ respectively. Which metal is likely to corrode if they are electrically connected in domestic water environment?',
    opts: ['A', 'B', 'Both A & B', 'Neither A nor B', 'either A or B'],
    ans: 0,
    hints: [
      'In a galvanic couple, the metal with the more negative (lower) standard electrode potential acts as the anode.',
      'Compare −0.80 V (metal A) and −0.60 V (metal B).',
      'Since −0.80 V < −0.60 V, metal A is the anode and corrodes.'
    ],
    exp: 'Metal A has the more negative standard electrode potential ($-0.80\\text{ V} < -0.60\\text{ V}$), so A acts as the <strong>anode</strong> (undergoes oxidation/corrosion) while B acts as the cathode. Thus <strong>A</strong> is likely to corrode.'
  },
  {
    id: 'MT16-Q23',
    numberLabel: 'Q23',
    year: '16 Batch · May 2017',
    unit: 'Degradation',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Corrosion · Cell Potential',
    text: 'What will be cell potential of the corrosion cell in Question 22?',
    opts: ['0', '0.20V', '−0.20V', '−1.40V', '1.40V'],
    ans: 1,
    hints: [
      'The spontaneous cell potential is E_cell = E_cathode − E_anode.',
      'Here B is the cathode (−0.60 V) and A is the anode (−0.80 V).',
      'E_cell = (−0.60) − (−0.80) = +0.20 V.'
    ],
    exp: 'For the spontaneous galvanic cell (cathode B, anode A):<br>$$E_{\\text{cell}} = E_{\\text{cathode}} - E_{\\text{anode}} = (-0.60\\text{ V}) - (-0.80\\text{ V}) = +0.20\\text{ V}$$Thus the cell potential is <strong>0.20V</strong>.'
  },
  {
    id: 'MT16-Q24',
    numberLabel: 'Q24',
    year: '16 Batch · May 2017',
    unit: 'Degradation',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Corrosion · Passivity',
    text: 'Aluminum is usually protected against atmospheric corrosion by its passive $\\text{Al}_2\\text{O}_3$ layer. Similarly, which oxide gives corrosion protection in stainless steel?',
    opts: ['$\\text{FeO}$', '$\\text{Fe}_2\\text{O}_3$', '$\\text{Fe}_3\\text{O}_4$', '$\\text{Cr}_2\\text{O}_3$', 'All of the above'],
    ans: 3,
    hints: [
      'Stainless steel contains at least ~10.5–12 wt% chromium.',
      'Chromium reacts with oxygen to form a thin, adherent, self-healing passive oxide film.',
      'The chemical formula of chromium(III) oxide is Cr₂O₃.'
    ],
    exp: 'Stainless steel resists corrosion because chromium forms a thin, dense, self-healing passive film of chromium(III) oxide, <strong>$\\text{Cr}_2\\text{O}_3$</strong>, on the surface.'
  },
  {
    id: 'MT16-Q25',
    numberLabel: 'Q25',
    year: '16 Batch · May 2017',
    unit: 'Degradation',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Corrosion · Galvanized Steel',
    text: 'The base metal of a galvanized steel sheet of $2.5\\text{ m}$ long and $1.25\\text{ m}$ wide got exposed to the environment due to a scratch formed on the surface. What will be the consequence of this?',
    opts: [
      'Corrosion of the base metal will start from the scratched region',
      'Corrosion of the coating metal will expose the whole base metal in few hours’ time',
      'Both the base metal and the coating metal will undergo uniform corrosion',
      'Base metal will still be protected from corrosion by the coating metal',
      'The consequence depends on the thickness of the sheet'
    ],
    ans: 3,
    hints: [
      'Galvanized steel is steel coated with zinc (Zn).',
      'Zinc is more anodic (more negative SEP) than iron/steel.',
      'Even when scratched, the surrounding zinc acts as a sacrificial anode, cathodically protecting the exposed steel.'
    ],
    exp: 'In galvanized steel, the zinc coating is more anodic than the steel base metal. When scratched, zinc corrodes preferentially as a sacrificial anode, so the <strong>Base metal will still be protected from corrosion by the coating metal</strong>.'
  },
  {
    id: 'MT16-Q26',
    numberLabel: 'Q26',
    year: '16 Batch · May 2017',
    unit: 'Degradation',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Corrosion · Crevice Corrosion',
    text: 'Which of the following designs is/are susceptible to <strong>crevice corrosion</strong> after a prolonged use in <strong>oxygen</strong> atmosphere?',
    opts: [
      'A stainless steel rod ringed by a rubber band',
      'A steel tank half-filled with salt water',
      'An aluminum strip joined to a stainless steel plate',
      'A rivet joined copper tank storing water',
      'Both (i) and (iv)'
    ],
    ans: 4,
    hints: [
      'Crevice corrosion occurs in narrow shielded gaps where oxygen becomes depleted relative to the surrounding surface.',
      'Check (i): a rubber band tight around a stainless steel rod creates a classic shielded crevice.',
      'Check (iv): a rivet lap joint on a copper tank storing water also creates a tight crevice.'
    ],
    exp: 'Crevice corrosion occurs inside narrow, shielded gaps where oxygen is depleted. Both <strong>(i)</strong> a rubber band ringed around a stainless steel rod and <strong>(iv)</strong> a rivet-joined copper tank storing water create classic crevice geometries. Hence <strong>Both (i) and (iv)</strong>.<br><em>Note: The typed key in Answers.pdf lists (i), while the worked handwritten key in the same PDF confirms (v) Both (i) and (iv).</em>'
  },
  {
    id: 'MT16-Q27',
    numberLabel: 'Q27',
    year: '16 Batch · May 2017',
    unit: 'Degradation',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Corrosion · Galvanic Design',
    text: 'Which of the following designs is/are susceptible to <strong>galvanic corrosion</strong> after a prolonged use in <strong>oxygen</strong> atmosphere?',
    opts: [
      'A stainless steel rod ringed by a rubber band',
      'A steel tank half-filled with water',
      'An aluminum strip joined to a stainless steel plate',
      'A rivet joined copper tank storing water',
      'None of the above'
    ],
    ans: 2,
    hints: [
      'Galvanic corrosion requires two dissimilar metals in electrical contact.',
      'Option (ii) is a single metal (differential aeration / waterline corrosion), not galvanic.',
      'Option (iii) joins two dissimilar metals: aluminum (anodic) and stainless steel (cathodic).'
    ],
    exp: 'Galvanic corrosion occurs when two dissimilar metals are electrically coupled. Joining an aluminum strip (anodic) to a stainless steel plate (cathodic) creates a severe galvanic couple (small anode, large cathode). Hence <strong>An aluminum strip joined to a stainless steel plate</strong>.<br><em>Note: The typed key in Answers.pdf lists (ii) (which is differential aeration, not galvanic), while the handwritten key in the same PDF confirms (iii).</em>'
  },
  {
    id: 'MT16-Q28',
    numberLabel: 'Q28',
    year: '16 Batch · May 2017',
    unit: 'Degradation',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Corrosion · Underground Pipes',
    text: 'Which of the following method/s is/are used in preventing corrosion of underground steel pipes used for water supply?',
    opts: ['Sacrificial protection', 'Coating', 'Application of inhibitors', 'All of the above', 'Both (i) and (ii)'],
    ans: 3,
    hints: [
      'Underground steel water pipes are commonly protected externally by coatings (bitumen, epoxy) and cathodic/sacrificial protection (Mg or Zn anodes).',
      'Internally, corrosion inhibitors (such as phosphates or silicates) can also be dosed into water supply systems.',
      'Therefore all three methods are used in practice.'
    ],
    exp: 'Underground steel water pipes are protected externally using protective <strong>coatings</strong> and <strong>sacrificial protection</strong> (cathodic protection), and internally by <strong>application of inhibitors</strong> where appropriate. Hence <strong>All of the above</strong>.'
  },

  // ============================================================================
  // QUESTIONS 29–30 · CERAMICS & PERIODIC TABLE
  // ============================================================================
  {
    id: 'MT16-Q29',
    numberLabel: 'Q29',
    year: '16 Batch · May 2017',
    unit: 'Selection of Materials',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Materials Classes · Ceramics',
    text: 'Ceramic materials, in general have',
    opts: ['low toughness', 'low hardness', 'low tensile strength', 'poor corrosion resistance', 'both (i) and (iii)'],
    ans: 4,
    hints: [
      'Ceramics have strong ionic/covalent bonds, giving them very high hardness and excellent corrosion resistance.',
      'However, they are brittle: they have low fracture toughness and low tensile strength (strong in compression, weak in tension).',
      'Combine the two true statements.'
    ],
    exp: 'Ceramics generally exhibit high hardness and high corrosion resistance, but due to brittle fracture and surface flaws they have <strong>low toughness</strong> and <strong>low tensile strength</strong>. Thus <strong>both (i) and (iii)</strong>.'
  },
  {
    id: 'MT16-Q30',
    numberLabel: 'Q30',
    year: '16 Batch · May 2017',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Atomic Structure · Periodic Table',
    text: 'Elements in a column in the periodic table have the same ...',
    opts: ['valence', 'primary quantum number', 'secondary quantum number', 'magnetic quantum number', 'spin quantum number'],
    ans: 0,
    hints: [
      'A horizontal row (period) in the periodic table corresponds to the same principal (primary) quantum number n.',
      'A vertical column (group) has the same number of outer-shell (valence) electrons.',
      'This gives elements in the same column the same valence and similar chemical properties.'
    ],
    exp: 'Elements in the same vertical column (group) of the periodic table share the same outer-shell electron configuration and therefore the same <strong>valence</strong> (whereas elements in a horizontal row share the same primary quantum number).<br><em>Note: The typed key in Answers.pdf mistakenly lists (ii), while the handwritten key in the same PDF confirms (i) valence.</em>'
  },

  // ============================================================================
  // QUESTIONS 31–36 · ELECTRICAL PROPERTIES & SEMICONDUCTORS
  // ============================================================================
  {
    id: 'MT16-Q31',
    numberLabel: 'Q31',
    year: '16 Batch · May 2017',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Conductivity · Metals',
    text: 'The temperature coefficient of resistance of iron is,',
    opts: [
      'positive and independent on temperature.',
      'negative and independent on temperature.',
      'positive and dependent on temperature.',
      'negative and dependent on temperature',
      'positive at lower temperatures and negative at higher temperatures'
    ],
    ans: 2,
    hints: [
      'Iron is a metal: as temperature increases, lattice vibrations (phonons) scatter electrons more strongly, so resistance increases.',
      'Therefore the temperature coefficient of resistance α = (1/R)(dR/dT) is positive.',
      'Because R itself varies with temperature (and non-linearly near the Curie point), α is also dependent on temperature.'
    ],
    exp: 'For metals such as iron, electrical resistance increases with temperature, so the temperature coefficient of resistance $\\alpha = \\frac{1}{R}\\frac{dR}{dT}$ is <strong>positive and dependent on temperature</strong>.'
  },
  {
    id: 'MT16-Q32',
    numberLabel: 'Q32',
    year: '16 Batch · May 2017',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Semiconductors · Fermi Level',
    text: 'If the concentration of the donor atoms is doubled in a p-type semiconductor, the new position of the Fermi-level will',
    opts: [
      'lie at the middle of the band gap.',
      'move towards the middle of the band gap.',
      'move towards the conduction band edge.',
      'move towards the valance band edge.',
      'none of the above is true'
    ],
    ans: 2,
    hints: [
      'In a p-type semiconductor, the Fermi level E_F lies closer to the valence band edge E_v.',
      'Adding donor atoms (electrons) compensates the acceptors, reducing the net hole concentration p = N_A − N_D.',
      'Reducing hole concentration shifts E_F upward — towards the conduction band edge.'
    ],
    exp: 'In a p-type semiconductor, $E_F$ lies near the valence band edge. Doubling the donor concentration $N_D$ compensates more acceptors (lowering $p$ and raising $n$), which shifts the Fermi level upward — <strong>move towards the conduction band edge</strong>.<br><em>Note: The typed key in Answers.pdf lists (iv) (which is the opposite direction — towards the valence band), whereas the handwritten band diagram in the same PDF confirms $E_F$ moves upward towards $E_c$.</em>'
  },
  {
    id: 'MT16-Q33',
    numberLabel: 'Q33',
    year: '16 Batch · May 2017',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Semiconductors · Fermi–Dirac',
    text: 'At any temperature $T$ and for energy $E = E_F$ (Fermi energy) Fermi- distribution function becomes',
    opts: ['0', 'infinity', '1', '$\\frac{1}{2}$', 'none of these'],
    ans: 3,
    hints: [
      'Recall the Fermi–Dirac distribution: f(E) = 1 / [1 + exp((E − E_F) / kT)].',
      'Substitute E = E_F into the exponent.',
      'Since exp(0) = 1, f(E_F) = 1 / (1 + 1) = 1/2.'
    ],
    exp: 'From the Fermi–Dirac distribution:<br>$$f(E) = \\frac{1}{1 + e^{(E - E_F)/(kT)}}$$At $E = E_F$ (for $T > 0\\text{ K}$), $e^0 = 1$, so $f(E_F) = \\frac{1}{1 + 1} =$ <strong>$\\frac{1}{2}$</strong>.'
  },
  {
    id: 'MT16-Q34',
    numberLabel: 'Q34',
    year: '16 Batch · May 2017',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Semiconductors · Absolute Zero',
    text: 'Pure semiconductor behaves as an insulator at',
    opts: ['$273\\text{ K}$', '$273^{\\circ}\\text{C}$', '$373\\text{ K}$', '$-273^{\\circ}\\text{C}$', '$373^{\\circ}\\text{C}$'],
    ans: 3,
    hints: [
      'At absolute zero (0 K), no electrons have thermal energy to cross the band gap.',
      'The valence band is completely full and the conduction band is completely empty, so it behaves as a perfect insulator.',
      '0 K equals −273 °C.'
    ],
    exp: 'At absolute zero ($0\\text{ K} = -273^{\\circ}\\text{C}$), there is no thermal excitation across the band gap, so the conduction band is empty and a pure semiconductor behaves as a perfect insulator. Hence <strong>$-273^{\\circ}\\text{C}$</strong>.'
  },
  {
    id: 'MT16-Q35',
    numberLabel: 'Q35',
    year: '16 Batch · May 2017',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Semiconductors · Fermi Position',
    text: 'The Fermi level of an impure silicon semiconductor material is found to be $0.25\\text{ eV}$ above the valance-band edge at $300\\text{ K}$. If the band gap of pure silicon is $1.12\\text{ eV}$, which of the following statement is true?',
    opts: [
      'The material is an n-type semiconductor',
      'The material is an p-type semiconductor',
      'The concentration of holes at 300K is approximately $6.6 \\times 10^{14}/\\text{m}^3$.',
      'The concentration of electrons at 300K is approximately $6.6 \\times 10^{14}/\\text{m}^3$.',
      'None of the above is true.'
    ],
    ans: 1,
    hints: [
      'The middle of the silicon band gap is at E_g / 2 = 1.12 / 2 = 0.56 eV above the valence-band edge.',
      'Here E_F is at 0.25 eV above the valence-band edge — well below mid-gap.',
      'A Fermi level closer to the valence band indicates a p-type semiconductor.'
    ],
    exp: 'The intrinsic (mid-gap) level of silicon lies at $E_g/2 = 0.56\\text{ eV}$ above the valence-band edge. Because $E_F$ lies at $0.25\\text{ eV}$ above the valence band (in the lower half of the band gap), holes are the majority carriers, so <strong>The material is an p-type semiconductor</strong>.'
  },
  {
    id: 'MT16-Q36',
    numberLabel: 'Q36',
    year: '16 Batch · May 2017',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Conductivity · Drude Model',
    text: 'The relaxation time of conduction electron in a material is $3 \\times 10^{-14}\\text{ s}$. If the density of electrons is $5.8 \\times 10^{28}\\text{ m}^{-3}$, find the resistivity of the metal.',
    opts: ['$2 \\times 10^{28}\\ \\Omega\\text{m}$', '$2 \\times 10^{-28}\\ \\Omega\\text{m}$', '$2 \\times 10^{-8}\\ \\Omega\\text{m}$', '$2 \\times 10^{-2}\\ \\Omega\\text{m}$', 'none of the above'],
    ans: 2,
    hints: [
      'From the Drude free-electron model, resistivity ρ = m / (n e² τ).',
      'Use m = 9.11 × 10⁻³¹ kg, e = 1.60 × 10⁻¹⁹ C, n = 5.8 × 10²⁸ m⁻³, τ = 3 × 10⁻¹⁴ s.',
      'Compute ρ ≈ 2.04 × 10⁻⁸ Ω·m.'
    ],
    exp: 'Using the Drude resistivity formula $\\rho = \\frac{m}{n e^2 \\tau}$:<br>$$\\rho = \\frac{9.11 \\times 10^{-31}}{(5.8 \\times 10^{28})(1.60 \\times 10^{-19})^2 (3 \\times 10^{-14})} = 2.04 \\times 10^{-8}\\ \\Omega\\text{m}$$Thus the resistivity is <strong>$2 \\times 10^{-8}\\ \\Omega\\text{m}$</strong>.'
  },

  // ============================================================================
  // QUESTIONS 37–39 · NANOTECHNOLOGY
  // ============================================================================
  {
    id: 'MT16-Q37',
    numberLabel: 'Q37',
    year: '16 Batch · May 2017',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Carbon Nanotubes · Helicity Angle',
    text: 'The angle of helicity ($\\theta$) of an armchair type of carbon nanotube is given by,',
    opts: ['$\\tan \\theta = \\frac{5}{\\sqrt{3}}$', '$\\tan \\theta = 5\\sqrt{3}$', '$\\tan \\theta = \\frac{\\sqrt{3}}{5}$', '$\\frac{1}{\\tan \\theta} = 5\\sqrt{3}$', 'None of the above.'],
    ans: 4,
    hints: [
      'For a carbon nanotube with chiral indices (n, m), the chiral (helicity) angle satisfies tan θ = √3 m / (2n + m).',
      'An armchair nanotube has n = m.',
      'Substituting m = n gives tan θ = √3 n / (3n) = 1/√3 (θ = 30°), which is not listed in (i)–(iv).'
    ],
    exp: 'For an armchair carbon nanotube ($n = m$), the chiral angle $\\theta$ is given by:<br>$$\\tan \\theta = \\frac{\\sqrt{3}\\,m}{2n + m} = \\frac{\\sqrt{3}\\,n}{3n} = \\frac{1}{\\sqrt{3}} \\quad (\\theta = 30^{\\circ})$$Since $\\tan \\theta = 1/\\sqrt{3}$ does not appear in options (i)–(iv), the answer is <strong>None of the above.</strong>'
  },
  {
    id: 'MT16-Q38',
    numberLabel: 'Q38',
    year: '16 Batch · May 2017',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Nanofabrication · Top-Down',
    text: 'Which of the following fall within the category called ‘top-down’ approach to fabrication?<br><em>A. biological evolution</em><br><em>B. electronic chip manufacturing</em><br><em>C. micro-imprint lithography</em><br><em>D. metal cutting and grinding</em>',
    opts: ['A and B', 'B and C', 'C and D', 'A, B, C and D', 'B, C and D'],
    ans: 4,
    hints: [
      'Top-down fabrication carves or patterns smaller features from bulk material.',
      'Electronic chip manufacturing, micro-imprint lithography, and metal cutting/grinding are all top-down processes.',
      'Biological evolution/self-assembly is a bottom-up approach.'
    ],
    exp: 'Top-down fabrication reduces bulk material into smaller structures: <strong>B</strong> (electronic chip manufacturing), <strong>C</strong> (micro-imprint lithography), and <strong>D</strong> (metal cutting and grinding) are top-down, whereas biological evolution (A) is bottom-up. Hence <strong>B, C and D</strong>.'
  },
  {
    id: 'MT16-Q39',
    numberLabel: 'Q39',
    year: '16 Batch · May 2017',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Carbon Nanotubes · Diameter',
    text: 'If the diameter of a single wall carbon nano-tube is $\\frac{30r}{\\pi}$ (where $r$ is the C-C bond distance) the nano tube could be,',
    opts: ['$(10,5)$', '$(5,5)$', '$(10,10)$', '$(15,10)$', '$(15,5)$'],
    ans: 2,
    hints: [
      'The diameter of an (n, m) SWCNT is d = (√3 r / π) √(n² + m² + nm).',
      'Equating to 30r / π gives √3 √(n² + m² + nm) = 30 ⇒ n² + m² + nm = 300.',
      'Test (10, 10): 10² + 10² + 10×10 = 300.'
    ],
    exp: 'For a single-walled carbon nanotube with C–C bond length $r$, the diameter is:<br>$$d = \\frac{\\sqrt{3}\\,r}{\\pi}\\sqrt{n^2 + m^2 + nm} = \\frac{30r}{\\pi} \\implies n^2 + m^2 + nm = \\frac{900}{3} = 300$$Testing $(10, 10)$: $10^2 + 10^2 + 10(10) = 300$. Hence <strong>$(10,10)$</strong>.'
  },

  // ============================================================================
  // QUESTIONS 40–45 · RESISTIVITY & SEMICONDUCTOR CALCULATIONS
  // ============================================================================
  {
    id: 'MT16-Q40',
    numberLabel: 'Q40',
    year: '16 Batch · May 2017',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Conductivity · Units of α',
    text: 'The units of temperature coefficient of resistivity is,',
    opts: ['$\\Omega\\ ^{\\circ}\\text{C}$', '$^{\\circ}\\text{C}\\ \\Omega^{-1}$', '$^{\\circ}\\text{C}^{-1}\\ \\Omega^{-1}$', '$\\Omega\\ ^{\\circ}\\text{C}^{-1}$', 'None of these'],
    ans: 4,
    hints: [
      'From ρ(T) = ρ₀ [1 + α(T − T₀)], the product α ΔT must be dimensionless.',
      'Therefore α has units of inverse temperature: °C⁻¹ (or K⁻¹).',
      'Check if °C⁻¹ alone appears in options (i)–(iv).'
    ],
    exp: 'In $\\rho(T) = \\rho_0 [1 + \\alpha(T - T_0)]$, the term $\\alpha \\Delta T$ is dimensionless, so $\\alpha$ has units of $^{\\circ}\\text{C}^{-1}$ (or $\\text{K}^{-1}$). None of options (i)–(iv) is $^{\\circ}\\text{C}^{-1}$, so <strong>None of these</strong>.'
  },
  {
    id: 'MT16-Q41',
    numberLabel: 'Q41',
    year: '16 Batch · May 2017',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Semiconductors · Donor Density',
    text: 'Determine the number density of donor atoms required to be added to an intrinsic semiconductor to produce an n-type semiconductor of conductivity $5\\ \\Omega^{-1}\\text{ cm}^{-1}$. Given the mobility of electrons is $3850\\text{ m}^2\\text{ V}^{-1}\\text{ s}^{-1}$. (Assume one electron per donor atom)',
    opts: ['$81 \\times 10^{16}\\text{ cm}^{-3}$', '$8.1 \\times 10^{16}\\text{ m}^{-3}$', '$8.1 \\times 10^{18}\\text{ m}^{-3}$', '$8.1 \\times 10^{15}\\text{ cm}^{-3}$', 'None of the above'],
    ans: 4,
    hints: [
      'Convert conductivity to SI units: σ = 5 Ω⁻¹ cm⁻¹ = 500 Ω⁻¹ m⁻¹.',
      'Use σ = n e μ_e with μ_e = 3850 m² V⁻¹ s⁻¹ and e = 1.6 × 10⁻¹⁹ C.',
      'n = 500 / (1.6 × 10⁻¹⁹ × 3850) = 8.12 × 10¹⁷ m⁻³ (= 8.12 × 10¹¹ cm⁻³), which is not in (i)–(iv).'
    ],
    exp: 'Converting $\\sigma = 5\\ \\Omega^{-1}\\text{ cm}^{-1} = 500\\ \\Omega^{-1}\\text{ m}^{-1}$ and using $\\sigma = n |e| \\mu_e$:<br>$$n = \\frac{500}{(1.6 \\times 10^{-19})(3850)} = 8.12 \\times 10^{17}\\text{ m}^{-3} = 8.12 \\times 10^{11}\\text{ cm}^{-3}$$Since this value does not match options (i)–(iv), the answer is <strong>None of the above</strong>.'
  },
  {
    id: 'MT16-Q42',
    numberLabel: 'Q42',
    year: '16 Batch · May 2017',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Conductivity · Drift Velocity',
    text: 'What is the drift velocity of the free electrons of copper in an electric field of $0.5\\text{ Vm}^{-1}$? Given that the mobility of free electrons is $0.0035\\text{ m}^2\\text{ V}^{-1}\\text{ s}^{-1}$.',
    opts: ['$1.75 \\times 10^3\\text{ ms}^{-1}$', '$1.75 \\times 10^{-3}\\text{ ms}^{-1}$', '$1.75 \\times 10^3\\text{ cm s}^{-1}$', '$1.75 \\times 10^{-3}\\text{ cm s}^{-1}$', 'None of the above'],
    ans: 1,
    hints: [
      'Drift velocity is directly proportional to electric field: v_d = μ_e E.',
      'Both μ_e (0.0035 m² V⁻¹ s⁻¹) and E (0.5 V m⁻¹) are already in SI units.',
      'Multiply: v_d = 0.0035 × 0.5 = 0.00175 m s⁻¹ = 1.75 × 10⁻³ m s⁻¹.'
    ],
    exp: 'Using $v_d = \\mu_e E$:<br>$$v_d = (0.0035\\text{ m}^2\\text{ V}^{-1}\\text{ s}^{-1})(0.5\\text{ V m}^{-1}) = 1.75 \\times 10^{-3}\\text{ m s}^{-1}$$Hence <strong>$1.75 \\times 10^{-3}\\text{ ms}^{-1}$</strong>.'
  },
  {
    id: 'MT16-Q43',
    numberLabel: 'Q43',
    year: '16 Batch · May 2017',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Semiconductors · Thermal Excitation',
    text: 'What is the probability of an electron being thermally excited to conduction band in silicon at $25^{\\circ}\\text{C}$? (Band gap of silicon is $1.07\\text{ eV}$)',
    opts: ['$9.1 \\times 10^{10}$', '$9.1 \\times 10^{-10}$', '$0.91$', '$0.0091$', 'None of the above'],
    ans: 1,
    hints: [
      'In intrinsic silicon, the Fermi level is at mid-gap, so E_c − E_F = E_g / 2 = 0.535 eV.',
      'Convert T = 25 °C = 298 K and use k = 8.62 × 10⁻⁵ eV/K.',
      'Compute f(E_c) = 1 / [1 + exp(0.535 / (8.62 × 10⁻⁵ × 298))] ≈ 9.1 × 10⁻¹⁰.'
    ],
    exp: 'For intrinsic silicon, $E_c - E_F = E_g/2 = 0.535\\text{ eV}$ and $T = 298\\text{ K}$ ($k = 8.62 \\times 10^{-5}\\text{ eV/K}$):<br>$$f(E_c) = \\frac{1}{1 + \\exp\\left(\\frac{0.535}{8.62 \\times 10^{-5} \\times 298}\\right)} \\approx 9.1 \\times 10^{-10}$$Thus the probability is <strong>$9.1 \\times 10^{-10}$</strong>.'
  },
  {
    id: 'MT16-Q44',
    numberLabel: 'Q44',
    year: '16 Batch · May 2017',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Semiconductors · n-Type',
    text: 'Which of the following are true about n-type semiconductors?<br><em>A. Negatively charged</em><br><em>B. Positively charged</em><br><em>C. Produced when Indium is added as an impurity to Germanium</em><br><em>D. Produced when phosphorous is added as an impurity to silicon</em>',
    opts: ['A & B', 'B & C', 'C & D', 'A & D', 'None of the above'],
    ans: 4,
    hints: [
      'An n-type semiconductor is electrically neutral overall (free electrons balance the positively charged donor ions), so A and B are both false.',
      'Indium (Group III) is an acceptor, producing a p-type semiconductor, so C is false.',
      'Phosphorus (Group V) is a donor, so ONLY D is true — check the option combinations.'
    ],
    exp: 'An n-type semiconductor is electrically neutral overall (A and B are false). Indium (Group III) creates a p-type semiconductor (C is false). Only <strong>D</strong> (phosphorus, Group V, in silicon) is true. Since "D only" is not listed in (i)–(iv), the answer is <strong>None of the above</strong>.'
  },
  {
    id: 'MT16-Q45',
    numberLabel: 'Q45',
    year: '16 Batch · May 2017',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Band Theory · Insulators vs Semiconductors',
    text: 'Which of the following are true for insulators and semiconductors?<br><em>A. the electron band structures are the same except that the band gap for insulators is relatively wide</em><br><em>B. at a given temperature, the larger the band gap, the lower the electrical conductivity</em><br><em>C. increasing the temperature results in an enhancement of resistivity</em><br><em>D. conductivity can be enhanced by increasing the concentration of impurities</em>',
    opts: ['A & B', 'B & C', 'C & D', 'A & D', 'None of the above'],
    ans: 0,
    hints: [
      'Insulators and semiconductors both have a filled valence band, an empty conduction band, and a band gap — insulators simply have a wider gap (A is true).',
      'A wider band gap means exponentially fewer thermally excited carriers, hence lower conductivity (B is true).',
      'Increasing temperature decreases resistivity (C is false), and D applies to semiconductors rather than insulators in general.'
    ],
    exp: 'Statements <strong>A</strong> and <strong>B</strong> are both true for insulators and semiconductors (increasing temperature reduces resistivity, making C false). Thus <strong>A & B</strong>.'
  },

  // ============================================================================
  // QUESTION 46 · NANOTECHNOLOGY (CNT DIAMETER)
  // ============================================================================
  {
    id: 'MT16-Q46',
    numberLabel: 'Q46',
    year: '16 Batch · May 2017',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Carbon Nanotubes · (10,10) Diameter',
    text: 'If the carbon–carbon bond length is $1.42\\text{ \\AA}$, the diameter of a $(10,10)$ type single wall carbon nano-tube is given by',
    opts: ['$\\frac{4.26}{\\pi}\\text{ nm}$', '$\\frac{4.26}{\\pi}\\text{ \\AA}$', '$4.26\\text{ \\AA}$', '$4.26\\text{ nm}$', 'none of these'],
    ans: 0,
    hints: [
      'Use d = (√3 r / π) √(n² + m² + nm) with n = m = 10 and r = 1.42 Å = 0.142 nm.',
      '√(10² + 10² + 100) = √300 = 10√3, so √3 × 10√3 = 30.',
      'd = 30 × 0.142 / π = 4.26 / π nm.'
    ],
    exp: 'For a $(10, 10)$ SWCNT with $r = 1.42\\text{ \\AA} = 0.142\\text{ nm}$:<br>$$d = \\frac{\\sqrt{3}\\,r}{\\pi}\\sqrt{10^2 + 10^2 + 10(10)} = \\frac{30 r}{\\pi} = \\frac{30 \\times 0.142}{\\pi}\\text{ nm} = \\frac{4.26}{\\pi}\\text{ nm}$$Thus <strong>$\\frac{4.26}{\\pi}\\text{ nm}$</strong>.'
  },

  // ============================================================================
  // QUESTIONS 47–60 · MECHANICAL PROPERTIES
  // ============================================================================
  {
    id: 'MT16-Q47',
    numberLabel: 'Q47',
    year: '16 Batch · May 2017',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Elasticity · Hooke’s Law',
    text: 'A piece of copper originally $300\\text{ mm}$ long is pulled in tension with a stress of $275\\text{ MPa}$. What will be the resultant elongation, if the deformation is entirely elastic? $E = 275\\text{ GPa}$.',
    opts: ['1mm', '300mm', '0.001mm', '0.3mm', '3mm'],
    ans: 3,
    hints: [
      'For elastic deformation, Hooke’s law gives strain ε = σ / E.',
      'ε = (275 × 10⁶ Pa) / (275 × 10⁹ Pa) = 10⁻³.',
      'Elongation ΔL = ε L₀ = 10⁻³ × 300 mm = 0.3 mm.'
    ],
    exp: 'Using Hooke’s law $\\varepsilon = \\sigma / E$:<br>$$\\Delta L = \\frac{\\sigma L_0}{E} = \\frac{275 \\times 10^6}{275 \\times 10^9} \\times 300\\text{ mm} = 10^{-3} \\times 300\\text{ mm} = 0.3\\text{ mm}$$Thus the elongation is <strong>0.3mm</strong>.'
  },
  {
    id: 'MT16-Q48',
    numberLabel: 'Q48',
    year: '16 Batch · May 2017',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q48–Q49 (Fig. 2)',
    layoutTag: 'Poisson Effect (1/2) · Strains',
    sharedGroupId: 'mt16_fig2',
    sharedTitle: 'Questions 48–49 · Figure 2 Isotropic Cube in Uniaxial Tension',
    sharedContext: SHARED_FIG2_CONTEXT,
    diagram: 'mt16-fig2',
    diagramLabel: 'Figure 2 · Isotropic Cube under Uniaxial Tensile Stress σ_z',
    diagramAlt: 'Cube made of an isotropic material elongated along z and contracted along x and y under uniaxial tensile stress sigma_z.',
    text: 'A cube made of an <strong>isotropic</strong> material is subjected to a tensile stress as shown in Figure 2. Which of the following is true about the strains ($\\varepsilon$) in different directions?',
    opts: [
      '$\\varepsilon_x = \\varepsilon_y = \\varepsilon_z$',
      '$\\varepsilon_x = \\varepsilon_y < \\varepsilon_z$',
      '$\\varepsilon_x = \\varepsilon_y > \\varepsilon_z$',
      '$\\varepsilon_x < \\varepsilon_y = \\varepsilon_z$',
      '$\\varepsilon_x > \\varepsilon_y = \\varepsilon_z$'
    ],
    ans: 1,
    hints: [
      'Tensile stress σ_z stretches the cube along the z-axis, so ε_z > 0.',
      'By the Poisson effect, the cube contracts laterally along x and y, so ε_x < 0 and ε_y < 0.',
      'Because the material is isotropic, the two lateral contractions are equal: ε_x = ε_y < ε_z.'
    ],
    exp: 'Under uniaxial tension along $z$, the axial strain is positive ($\\varepsilon_z > 0$) while the lateral strains are negative ($\\varepsilon_x = \\varepsilon_y = -\\nu\\varepsilon_z < 0$, equal by isotropy). Hence <strong>$\\varepsilon_x = \\varepsilon_y < \\varepsilon_z$</strong>.'
  },
  {
    id: 'MT16-Q49',
    numberLabel: 'Q49',
    year: '16 Batch · May 2017',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q48–Q49 (Fig. 2)',
    layoutTag: 'Poisson Effect (2/2) · Definition',
    sharedGroupId: 'mt16_fig2',
    sharedTitle: 'Questions 48–49 · Figure 2 Isotropic Cube in Uniaxial Tension',
    sharedContext: SHARED_FIG2_CONTEXT,
    diagram: 'mt16-fig2',
    diagramLabel: 'Figure 2 · Isotropic Cube under Uniaxial Tensile Stress σ_z',
    diagramAlt: 'Cube made of an isotropic material elongated along z and contracted along x and y under uniaxial tensile stress sigma_z.',
    text: 'With reference to Figure 2, which of the following correctly defines Poisson’s ratio?',
    opts: ['$\\varepsilon_x / \\varepsilon_z$', '$\\varepsilon_x / \\varepsilon_y$', '$-\\varepsilon_x / \\varepsilon_z$', '$-\\varepsilon_x / \\varepsilon_y$', '$\\varepsilon_y / \\varepsilon_z$'],
    ans: 2,
    hints: [
      'Poisson’s ratio ν is the negative ratio of lateral strain to axial (longitudinal) strain.',
      'Here the load is applied along the z-axis, so ε_z is the axial strain and ε_x, ε_y are lateral strains.',
      'Thus ν = −ε_x / ε_z = −ε_y / ε_z.'
    ],
    exp: 'Poisson’s ratio $\\nu$ is defined as the negative ratio of lateral strain to axial strain. With tension along $z$, $\\nu = -\\frac{\\varepsilon_x}{\\varepsilon_z} = -\\frac{\\varepsilon_y}{\\varepsilon_z}$. Hence <strong>$-\\varepsilon_x / \\varepsilon_z$</strong>.'
  },
  {
    id: 'MT16-Q50',
    numberLabel: 'Q50',
    year: '16 Batch · May 2017',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Elasticity · Modulus Comparison',
    text: 'A metal rod X exhibits an elastic strain $\\varepsilon$, when subjected to a tensile stress $\\sigma$. Another metal rod Y of the same length ($L$) and diameter ($D$) as X, produces an elastic strain $2\\varepsilon$, to the same stress $\\sigma$. What can be deduced about these two metals?',
    opts: [
      'X is stronger than Y',
      'Y is stronger than X',
      'Elastic modulus of X is greater than that of Y',
      'Elastic modulus of Y is greater than that of X',
      'Both (i) and (iii) are correct'
    ],
    ans: 2,
    hints: [
      'Elastic modulus E = σ / ε.',
      'E_X = σ / ε and E_Y = σ / (2ε) = E_X / 2, so E_X > E_Y.',
      'Strength (yield or UTS) cannot be deduced from elastic strain alone.'
    ],
    exp: 'For the same stress $\\sigma$, $E_X = \\frac{\\sigma}{\\varepsilon}$ and $E_Y = \\frac{\\sigma}{2\\varepsilon}$, so $E_X = 2E_Y$. Elastic strain alone does not tell us which metal has a higher yield or ultimate tensile strength. Therefore <strong>Elastic modulus of X is greater than that of Y</strong>.'
  },
  {
    id: 'MT16-Q51',
    numberLabel: 'Q51',
    year: '16 Batch · May 2017',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Elasticity · Rods in Series',
    text: 'If the two rods in Question 50 are now joined firmly at their ends to form a combined rod of length $2L$, find the ‘elastic modulus’ of the combined rod.',
    opts: ['$\\sigma/\\varepsilon$', '$\\sigma/3\\varepsilon$', '$3\\sigma/\\varepsilon$', '$\\sigma\\pi D^2/4L\\varepsilon$', '$\\sigma\\pi D^2/12L\\varepsilon$'],
    ans: 1,
    hints: [
      'In series, both rods carry the same tensile stress σ and their elongations add: ΔL = ΔL_X + ΔL_Y.',
      'ΔL_X = εL and ΔL_Y = 2εL, so ΔL_total = 3εL.',
      'Note: the exam key uses 1/E = 1/E_X + 1/E_Y = ε/σ + 2ε/σ ⇒ E = σ/(3ε) (omitting the length factor of 2).'
    ],
    exp: 'Using the series compliance relation $\\frac{1}{E} = \\frac{1}{E_X} + \\frac{1}{E_Y} = \\frac{\\varepsilon}{\\sigma} + \\frac{2\\varepsilon}{\\sigma} = \\frac{3\\varepsilon}{\\sigma}$ yields the exam’s intended key <strong>$\\sigma/3\\varepsilon$</strong>.<br><em>Note on exact physics:</em> Because the combined rod has total length $2L$, the exact effective strain is $\\varepsilon_{\\text{eff}} = \\frac{\\varepsilon L + 2\\varepsilon L}{2L} = \\frac{3}{2}\\varepsilon$, giving $E_{\\text{eff}} = \\frac{2\\sigma}{3\\varepsilon}$, which is not listed among the five options.'
  },
  {
    id: 'MT16-Q52',
    numberLabel: 'Q52',
    year: '16 Batch · May 2017',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Elasticity · Intrinsic Property',
    text: 'A metal wire of radius $r$ and length $l$ has a Young’s modulus $E$. The Young’s modulus of a wire made of the same metal with <strong>half</strong> the radius and <strong>double</strong> the length will be',
    opts: ['$4E$', '$2E$', '$E$', '$E/2$', '$E/4$'],
    ans: 2,
    hints: [
      'Distinguish between stiffness k = EA/L (which depends on geometry) and Young’s modulus E.',
      'Young’s modulus E is an intrinsic material property.',
      'Changing radius or length of the same metal does not change E.'
    ],
    exp: 'Young’s modulus $E$ is an intrinsic property of the material and is independent of specimen dimensions (radius or length). Thus for a wire of the same metal it remains <strong>$E$</strong>.'
  },
  {
    id: 'MT16-Q53',
    numberLabel: 'Q53',
    year: '16 Batch · May 2017',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Elasticity · Lateral Contraction Load',
    text: 'A tensile stress is applied along the axis of a cylindrical brass rod that has a diameter of $10\\text{ mm}$. Determine the load required to produce a $0.0025\\text{ mm}$ change in diameter if the deformation is entirely elastic. $E = 97\\text{ GPa}$; $\\nu = 0.34$',
    opts: ['280N', '560N', '2800N', '5600N', 'None of the above'],
    ans: 3,
    hints: [
      'Compute the lateral strain: ε_lat = −Δd / d = −0.0025 / 10 = −2.5 × 10⁻⁴.',
      'Find axial strain from Poisson’s ratio: ε_z = −ε_lat / ν = 2.5 × 10⁻⁴ / 0.34 = 7.353 × 10⁻⁴.',
      'Load F = σ A = (E ε_z)(π r²) with r = 5 mm = 5 × 10⁻³ m.'
    ],
    exp: 'Lateral strain magnitude $|\\varepsilon_x| = \\frac{0.0025}{10} = 2.5 \\times 10^{-4}$, so axial strain is:<br>$$\\varepsilon_z = \\frac{2.5 \\times 10^{-4}}{0.34} = 7.353 \\times 10^{-4}$$The required tensile load is:<br>$$F = E \\varepsilon_z A = (97 \\times 10^9)(7.353 \\times 10^{-4})\\pi (5 \\times 10^{-3})^2 = 5601.7\\text{ N} \\approx 5600\\text{ N}$$Hence <strong>5600N</strong>.'
  },

  // ============================================================================
  // QUESTIONS 54–59 · STRESS–STRAIN DIAGRAMS (FIGURE 3)
  // ============================================================================
  {
    id: 'MT16-Q54',
    numberLabel: 'Q54',
    year: '16 Batch · May 2017',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q54–Q59 (Fig. 3)',
    layoutTag: 'Stress–Strain (1/6) · Strongest',
    sharedGroupId: 'mt16_fig3',
    sharedTitle: 'Questions 54–59 · Figure 3 Stress–Strain Diagrams',
    sharedContext: SHARED_FIG3_CONTEXT,
    diagram: 'mt16-fig3',
    diagramLabel: 'Figure 3 · Stress–Strain Diagrams of Five Materials',
    diagramAlt: 'Stress-strain curves of five materials labeled (i) through (v).',
    text: 'Which material is the strongest of the five?',
    opts: ['(i)', '(ii)', '(iii)', '(iv)', '(v)'],
    ans: 0,
    hints: [
      'Strength is measured by the maximum stress (peak height on the σ-axis) a material can withstand.',
      'Compare the peak heights of curves (i) through (v) in Figure 3.',
      'Curve (i) reaches the highest stress.'
    ],
    exp: 'Strength corresponds to the maximum stress (ultimate tensile strength) on the vertical $\\sigma$-axis. Curve <strong>(i)</strong> reaches the highest peak stress, so it is the strongest.'
  },
  {
    id: 'MT16-Q55',
    numberLabel: 'Q55',
    year: '16 Batch · May 2017',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q54–Q59 (Fig. 3)',
    layoutTag: 'Stress–Strain (2/6) · Most Ductile',
    sharedGroupId: 'mt16_fig3',
    sharedTitle: 'Questions 54–59 · Figure 3 Stress–Strain Diagrams',
    sharedContext: SHARED_FIG3_CONTEXT,
    diagram: 'mt16-fig3',
    diagramLabel: 'Figure 3 · Stress–Strain Diagrams of Five Materials',
    diagramAlt: 'Stress-strain curves of five materials labeled (i) through (v).',
    text: 'Name the most ductile material among the five.',
    opts: ['(i)', '(ii)', '(iii)', '(iv)', '(v)'],
    ans: 4,
    hints: [
      'Ductility is measured by the total plastic strain before fracture (how far right the curve extends along the ε-axis).',
      'Compare the fracture strain of curves (i) and (v).',
      'Curve (v) extends the farthest along the strain axis.'
    ],
    exp: 'Ductility is measured by the plastic strain to fracture along the horizontal $\\varepsilon$-axis. Curve <strong>(v)</strong> exhibits the largest elongation before fracture, making it the most ductile.'
  },
  {
    id: 'MT16-Q56',
    numberLabel: 'Q56',
    year: '16 Batch · May 2017',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q54–Q59 (Fig. 3)',
    layoutTag: 'Stress–Strain (3/6) · Highly Brittle',
    sharedGroupId: 'mt16_fig3',
    sharedTitle: 'Questions 54–59 · Figure 3 Stress–Strain Diagrams',
    sharedContext: SHARED_FIG3_CONTEXT,
    diagram: 'mt16-fig3',
    diagramLabel: 'Figure 3 · Stress–Strain Diagrams of Five Materials',
    diagramAlt: 'Stress-strain curves of five materials labeled (i) through (v).',
    text: 'Which material is highly brittle?',
    opts: ['(i)', '(ii)', '(iii)', '(iv)', '(v)'],
    ans: 1,
    hints: [
      'A brittle material fractures with very little or no plastic deformation.',
      'Look for the curve that ends abruptly at the smallest fracture strain.',
      'Curve (ii) terminates abruptly right after its steep elastic region.'
    ],
    exp: 'A highly brittle material fractures with almost no plastic deformation (smallest strain to failure). Curve <strong>(ii)</strong> fractures abruptly right after its elastic region, so it is the most brittle.'
  },
  {
    id: 'MT16-Q57',
    numberLabel: 'Q57',
    year: '16 Batch · May 2017',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q54–Q59 (Fig. 3)',
    layoutTag: 'Stress–Strain (4/6) · Greatest Modulus',
    sharedGroupId: 'mt16_fig3',
    sharedTitle: 'Questions 54–59 · Figure 3 Stress–Strain Diagrams',
    sharedContext: SHARED_FIG3_CONTEXT,
    diagram: 'mt16-fig3',
    diagramLabel: 'Figure 3 · Stress–Strain Diagrams of Five Materials',
    diagramAlt: 'Stress-strain curves of five materials labeled (i) through (v).',
    text: 'Which material has the greatest elastic modulus?',
    opts: ['(i)', '(ii)', '(iii)', '(iv)', '(v)'],
    ans: 0,
    hints: [
      'Elastic modulus E is the slope (dσ/dε) of the initial linear elastic portion of the stress–strain curve.',
      'Look near the origin in Figure 3 and compare the initial slopes of curves (i) and (ii).',
      'Curve (i) has the steepest initial slope.'
    ],
    exp: 'Young’s (elastic) modulus $E$ equals the slope of the initial linear elastic region. Curve <strong>(i)</strong> has the steepest initial slope near the origin, so it has the greatest elastic modulus.'
  },
  {
    id: 'MT16-Q58',
    numberLabel: 'Q58',
    year: '16 Batch · May 2017',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q54–Q59 (Fig. 3)',
    layoutTag: 'Stress–Strain (5/6) · Lowest Necking Point',
    sharedGroupId: 'mt16_fig3',
    sharedTitle: 'Questions 54–59 · Figure 3 Stress–Strain Diagrams',
    sharedContext: SHARED_FIG3_CONTEXT,
    diagram: 'mt16-fig3',
    diagramLabel: 'Figure 3 · Stress–Strain Diagrams of Five Materials',
    diagramAlt: 'Stress-strain curves of five materials labeled (i) through (v).',
    text: 'Which material has the lowest necking point?',
    opts: ['(i)', '(ii)', '(iii)', '(iv)', '(v)'],
    ans: 4,
    hints: [
      'Necking begins at the ultimate tensile strength (the peak/maximum of the engineering stress–strain curve).',
      'Compare the stress level of the peak for each ductile curve.',
      'Curve (v) has the lowest peak (necking point).'
    ],
    exp: 'Necking initiates at the maximum (peak) of the engineering stress–strain curve (UTS). Curve <strong>(v)</strong> has the lowest peak stress, so it has the lowest necking point.'
  },
  {
    id: 'MT16-Q59',
    numberLabel: 'Q59',
    year: '16 Batch · May 2017',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q54–Q59 (Fig. 3)',
    layoutTag: 'Stress–Strain (6/6) · Toughest',
    sharedGroupId: 'mt16_fig3',
    sharedTitle: 'Questions 54–59 · Figure 3 Stress–Strain Diagrams',
    sharedContext: SHARED_FIG3_CONTEXT,
    diagram: 'mt16-fig3',
    diagramLabel: 'Figure 3 · Stress–Strain Diagrams of Five Materials',
    diagramAlt: 'Stress-strain curves of five materials labeled (i) through (v).',
    text: 'Name the toughest material among the five.',
    opts: ['(i)', '(ii)', '(iii)', '(iv)', '(v)'],
    ans: 0,
    hints: [
      'Toughness is the total energy absorbed per unit volume up to fracture — equal to the area under the stress–strain curve.',
      'A tough material combines both high strength and large ductility.',
      'Curve (i) clearly encloses the largest total area under the curve.'
    ],
    exp: 'Toughness is represented by the total area under the stress–strain curve up to fracture. Because curve <strong>(i)</strong> combines the highest strength with large ductility, it encloses the largest area and is the toughest.'
  },

  // ============================================================================
  // QUESTION 60 · STRUCTURE-INSENSITIVE PROPERTY
  // ============================================================================
  {
    id: 'MT16-Q60',
    numberLabel: 'Q60',
    year: '16 Batch · May 2017',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Tensile Testing · Scatter & Variability',
    text: 'It is required to determine the mechanical properties of a given metal rod. Five tensile testing specimens were prepared and subjected to tensile tests separately. Average values were calculated with the standard deviations for each of the required properties. Which of the following property is most likely to have the least standard deviation?',
    opts: ['Ultimate tensile strength', 'Yield strength', 'Percentage elongation', 'Fracture strength', 'Elastic modulus'],
    ans: 4,
    hints: [
      'Properties sensitive to microstructure, grain size, dislocations, and surface flaws show larger specimen-to-specimen scatter.',
      'Yield strength, UTS, fracture strength, and % elongation are all structure-sensitive.',
      'Elastic modulus is structure-insensitive (governed by interatomic bonding) and therefore has the smallest standard deviation.'
    ],
    exp: '<strong>Elastic modulus</strong> is a structure-insensitive property determined primarily by interatomic bonding forces, so it exhibits the least specimen-to-specimen scatter (smallest standard deviation). Yield strength, UTS, fracture strength, and percentage elongation are structure-sensitive.<br><em>Note: The typed key in Answers.pdf mistakenly lists (i), while the handwritten key in the same PDF confirms (v) Elastic modulus.</em>'
  }
];
