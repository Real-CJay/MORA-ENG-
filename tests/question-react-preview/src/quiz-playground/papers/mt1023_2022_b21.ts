import type { ExtraDiagramSpec, PlaygroundQuestion } from '../types';

const SHARED_FIG1_CONTEXT = 'Figure 1 shows a tensile stress-strain diagram of a metal sample.';

const FIG1_EXTRA_FOR_Q16: ExtraDiagramSpec[] = [
  {
    id: 'mt21-fig1',
    label: 'Figure 1 · Tensile Stress–Strain Diagram',
    alt: 'Tensile engineering stress-strain diagram of a metal sample with points O, P, A, B, C, D, F, and E.'
  }
];

const SHARED_FIG4_CONTEXT =
  'Figure 4 shows a unit cell of a cubic structure. Use Figure 4 to answer the questions 26 to 35.';

const SHARED_SELECTION_CONTEXT =
  'Use the statement given below to answer questions 36 to 40:\n“The four main steps involved in selecting the best material/s for a given application are translation, screening, ranking, and exploring pedigrees (supporting information). Translation is identifying the function, objectives, constraints, and free variables relevant to that application”.';

export const MT1023_2022_B21_QUESTIONS: PlaygroundQuestion[] = [
  // ============================================================================
  // QUESTIONS 1–7 · MATERIALS CLASSIFICATION, ATOMIC STRUCTURE & BONDING
  // ============================================================================
  {
    id: 'MT21-Q1',
    numberLabel: 'Q1',
    year: '21 Batch · 2022',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q7',
    layoutTag: 'Material Classes · Alumina',
    text: 'Alumina is',
    opts: [
      'a pure metal',
      'an alloy of aluminum and oxygen',
      'a ceramic',
      'a metalloid',
      'both (ii) and (iii) are correct'
    ],
    ans: 2,
    hints: [
      'Recall the chemical formula of alumina: Al₂O₃ (aluminium oxide).',
      'Compounds formed between metallic and nonmetallic elements (oxides, carbides, nitrides) are ceramics, not metallic alloys.',
      'Aluminium oxide is a classic oxide ceramic.'
    ],
    exp: 'Alumina is aluminium oxide ($\\text{Al}_2\\text{O}_3$), a compound of a metal ($\\text{Al}$) and a nonmetal ($\\text{O}$) held together by strong ionic/covalent bonds. It is <strong>a ceramic</strong> — not a pure metal, metallic alloy, or metalloid.'
  },
  {
    id: 'MT21-Q2',
    numberLabel: 'Q2',
    year: '21 Batch · 2022',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q7',
    layoutTag: 'Ferrous Alloys · Carbon in Steel',
    text: 'Carbon in steel',
    opts: [
      'is an alloying element',
      'is the base metal',
      'makes steel highly ductile',
      'increases corrosion resistance',
      'both (i) and (iv) are correct'
    ],
    ans: 0,
    hints: [
      'Steel is an iron–carbon alloy: which element makes up the majority (base metal) and which is added in small amounts (up to ~2.1 wt%)?',
      'Adding carbon strengthens and hardens steel while reducing ductility; chromium (not carbon) provides corrosion resistance in stainless steel.',
      'Carbon acts as an interstitial alloying element in the iron base metal.'
    ],
    exp: 'Steel is an iron-based alloy in which iron ($\\text{Fe}$) is the base metal and carbon (up to $\\sim 2.1\\text{ wt\\%}$) <strong>is an alloying element</strong>. Increasing carbon content raises strength and hardness while <em>reducing</em> ductility, and does not increase corrosion resistance (chromium provides passivation in stainless steel).'
  },
  {
    id: 'MT21-Q3',
    numberLabel: 'Q3',
    year: '21 Batch · 2022',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q7',
    layoutTag: 'Material Classes · Composites',
    text: 'Which of the following cannot be categorized as a composite material?',
    opts: [
      'Fiber glass',
      'Concrete',
      'Graphene',
      'Carbon fiber reinforced graphite',
      'Both (iii) and (iv) above'
    ],
    ans: 2,
    hints: [
      'A composite combines two or more distinct constituent materials (matrix + reinforcement) separated by an interface.',
      'Fiber glass (glass fibers in polymer), concrete (aggregates in cement), and carbon-fiber-reinforced graphite (C/C composite) all have a matrix and reinforcement.',
      'Which choice is a single-phase elemental allotrope of pure carbon?'
    ],
    exp: 'A composite combines at least two distinct phases (matrix and reinforcement). Fiber glass (glass fibers in polymer), concrete (aggregates in cement matrix), and carbon-fiber-reinforced graphite (carbon–carbon composite) are all composites. <strong>Graphene</strong> is a single atomic sheet of pure $sp^2$-bonded carbon — an elemental allotrope, not a composite.'
  },
  {
    id: 'MT21-Q4',
    numberLabel: 'Q4',
    year: '21 Batch · 2022',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q7',
    layoutTag: 'Atomic Structure · Quantum Numbers',
    text: 'Which of the following is true about the quantum numbers of an electron?',
    opts: [
      'Maximum possible value for primary quantum number is 7',
      'Maximum possible value for subsidiary quantum number is 7',
      'Maximum possible value for subsidiary quantum number is 6',
      'Both (i) and (ii) above are correct',
      'Both (i) and (iii) above are correct'
    ],
    ans: 4,
    hints: [
      'Consider the 7 periods (K, L, M, N, O, P, Q shells) of ground-state atoms in the periodic table.',
      'The principal (primary) quantum number takes values n = 1, 2, …, 7.',
      'The azimuthal (subsidiary) quantum number satisfies l = 0, 1, …, n − 1, so for n = 7 its maximum value is 7 − 1 = 6.'
    ],
    exp: 'Across the 7 electron shells ($K$ through $Q$) of known ground-state elements in the periodic table, the principal (primary) quantum number takes integer values $n = 1, 2, \\dots, 7$, so its maximum value is $7$ <strong>(i)</strong>.<br><br>For any shell $n$, the azimuthal (subsidiary) quantum number takes values $l = 0, 1, \\dots, n - 1$, giving a maximum value of $l_{\\max} = 7 - 1 = 6$ <strong>(iii)</strong>. Hence <strong>Both (i) and (iii) above are correct</strong>.'
  },
  {
    id: 'MT21-Q5',
    numberLabel: 'Q5',
    year: '21 Batch · 2022',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q7',
    layoutTag: 'Periodic Table · s-Block Light Metals',
    text: 'Which of the following is false about the light metals (s block elements)?',
    opts: [
      'Their ionization energy is very low',
      'They are hard',
      'They are chemically inert',
      'They form cations very easily',
      'Both (ii) and (iii) are false'
    ],
    ans: 4,
    hints: [
      'Think of Group 1 and Group 2 s-block light metals such as Li, Na, K, Mg, and Ca.',
      'They have 1 or 2 loosely bound valence s-electrons, giving very low ionization energies and easy cation formation (so i and iv are true).',
      'Are sodium and potassium hard or chemically inert? Neither — they are soft and highly reactive!'
    ],
    exp: 'The $s$-block light metals (Groups 1 and 2, such as $\\text{Li}, \\text{Na}, \\text{K}, \\text{Mg}, \\text{Ca}$) have loosely bound outer $s$-electrons, so they have very low ionization energies <strong>(i is true)</strong> and readily lose electrons to form cations <strong>(iv is true)</strong>.<br><br>However, they have weak metallic bonding (making them relatively <em>soft</em>, not hard — <strong>ii is false</strong>) and are <em>highly reactive</em> with air and water (not inert — <strong>iii is false</strong>). Therefore <strong>Both (ii) and (iii) are false</strong>.'
  },
  {
    id: 'MT21-Q6',
    numberLabel: 'Q6',
    year: '21 Batch · 2022',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q7',
    layoutTag: 'Carbon Allotropes · Fullerene',
    text: 'Fullerene is',
    opts: [
      'an isotope of carbon',
      'allotrope of graphite',
      'allotrope of carbon',
      'a variant of diamond',
      'both ii and iii are correct'
    ],
    ans: 2,
    hints: [
      'Recall the definition of allotropes: different structural forms of the same chemical element.',
      'Isotopes differ in neutron number (e.g., ¹²C vs ¹⁴C), whereas fullerenes (like C₆₀) differ in bonding arrangement.',
      'Graphite itself is an allotrope of carbon — allotropy is defined with respect to the element carbon, not graphite.'
    ],
    exp: 'Fullerenes (such as buckminsterfullerene $\\text{C}_{60}$) are hollow cage molecules made purely of carbon atoms arranged in pentagons and hexagons. Because allotropes are distinct structural forms of the same chemical <em>element</em>, fullerene is an <strong>allotrope of carbon</strong> (alongside diamond, graphite, graphene, and carbon nanotubes).'
  },
  {
    id: 'MT21-Q7',
    numberLabel: 'Q7',
    year: '21 Batch · 2022',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q7',
    layoutTag: 'Primary Bonding · Electron Configuration',
    givenData: ['Element $X$: $1s^2\\,2s^2\\,2p^6\\,3s^2$'],
    text: 'The electron configuration of an element X is $1s^2\\,2s^2\\,2p^6\\,3s^2$. What is the type of possible bond between atoms of element X?',
    opts: [
      'Van der Waal’s bond',
      'Hydrogen bond',
      'Ionic bond',
      'Metallic bond',
      'Covalent bond'
    ],
    ans: 3,
    hints: [
      'Count the total electrons: 2 + 2 + 6 + 2 = 12 (Magnesium, Mg, in Group 2).',
      'Element X is an electropositive alkaline earth metal with 2 loosely held valence electrons in the 3s subshell.',
      'Identical electropositive metal atoms bond to one another by delocalizing valence electrons into an electron sea.'
    ],
    exp: 'Summing the electrons gives atomic number $Z = 2 + 2 + 6 + 2 = 12$, identifying element $X$ as <strong>magnesium ($\\text{Mg}$)</strong>, a Group 2 metal with two loosely held $3s^2$ valence electrons. Between identical atoms of $X$, valence electrons delocalize into a shared electron cloud surrounding positive ion cores, forming a <strong>Metallic bond</strong>.'
  },

  // ============================================================================
  // QUESTIONS 8–16 · TENSILE STRESS–STRAIN DIAGRAM (FIGURES 1 & 2)
  // ============================================================================
  {
    id: 'MT21-Q8',
    numberLabel: 'Q8',
    year: '21 Batch · 2022',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q8–Q16 (Figs. 1 & 2)',
    layoutTag: 'Fig. 1 (1/9) · Stiffness & Offset Slope',
    sharedGroupId: 'mt21_fig1',
    sharedTitle: 'Questions 8–15 · Figure 1 Tensile Stress–Strain Diagram',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt21-fig1',
    diagramLabel: 'Figure 1 · Tensile Engineering Stress–Strain Diagram',
    diagramAlt:
      'Engineering stress versus engineering strain curve O-A-B-C-D with parallel-line markers on OA, 0.2% offset line PB, and unloading line FD, plus vertical line DE.',
    text: 'In Figure 1, which line may be used to determine the stiffness of the metal?',
    opts: ['OA', 'OB', 'PB', 'PE', 'Both OA and PB'],
    ans: 4,
    hints: [
      'Stiffness is quantified by Young’s modulus E = Δσ / Δε, the slope of the linear elastic segment OA.',
      'Look closely at the triangular parallel-line markers drawn on Figure 1.',
      'Line PB (the 0.2% offset line) is drawn strictly parallel to OA, so both OA and PB have the exact same slope E.'
    ],
    exp: 'Stiffness is measured by <strong>Young’s modulus ($E$)</strong>, the slope of the linear elastic region $OA$. In Figure 1, the parallel-line arrow symbols show that the offset line $PB$ is drawn strictly parallel to $OA$ ($PB \\parallel OA$), meaning both lines have identical slope $E$. Hence <strong>Both OA and PB</strong> may be used to determine stiffness.'
  },
  {
    id: 'MT21-Q9',
    numberLabel: 'Q9',
    year: '21 Batch · 2022',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q8–Q16 (Figs. 1 & 2)',
    layoutTag: 'Fig. 1 (2/9) · 0.2% Offset Yield Strength',
    sharedGroupId: 'mt21_fig1',
    sharedTitle: 'Questions 8–15 · Figure 1 Tensile Stress–Strain Diagram',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt21-fig1',
    diagramLabel: 'Figure 1 · Tensile Engineering Stress–Strain Diagram',
    diagramAlt: 'Tensile stress-strain diagram showing proportional limit A and offset yield intersection B.',
    text: 'In Figure 1, yield strength is the stress that corresponds to point',
    opts: ['A', 'B', 'C', 'D', 'Either A or B'],
    ans: 1,
    hints: [
      'When a metal transitions smoothly from elastic to plastic deformation without a sharp yield drop, how is yield strength defined?',
      'Point A is the proportional limit (end of linear elasticity), while dashed line PB is the 0.2% strain offset line parallel to OA.',
      'The intersection of the 0.2% offset line PB with the stress–strain curve defines the yield point.'
    ],
    exp: 'Point $A$ is the proportional limit where linearity ends. Because the transition to plastic yielding is gradual, engineering <strong>yield strength ($\\sigma_y$)</strong> is defined by the $0.2\\%$ strain offset method: drawing line $PB$ parallel to $OA$ from offset $P$ to intersect the curve at point <strong>B</strong>.'
  },
  {
    id: 'MT21-Q10',
    numberLabel: 'Q10',
    year: '21 Batch · 2022',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q8–Q16 (Figs. 1 & 2)',
    layoutTag: 'Fig. 1 (3/9) · Ductility (Plastic Fracture Strain)',
    sharedGroupId: 'mt21_fig1',
    sharedTitle: 'Questions 8–15 · Figure 1 Tensile Stress–Strain Diagram',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt21-fig1',
    diagramLabel: 'Figure 1 · Tensile Engineering Stress–Strain Diagram',
    diagramAlt: 'Tensile stress-strain diagram showing elastic unloading DF from fracture D to permanent plastic strain F and total strain E.',
    text: 'In Figure 1, ductility of the metal is indicated by',
    opts: [
      'the strain at B',
      'the strain at C',
      'the strain at D',
      'the strain at E',
      'the strain at F'
    ],
    ans: 4,
    hints: [
      'Notice that points D and E lie on the exact same vertical line, so "strain at D" and "strain at E" are identical (both represent total strain).',
      'By definition, ductility measures the degree of permanent PLASTIC deformation sustained at fracture.',
      'When the sample breaks at D, elastic strain recovers along DF (parallel to OA), leaving permanent plastic strain OF.'
    ],
    exp: '<strong>Ductility</strong> measures the amount of <em>permanent plastic deformation</em> sustained at fracture ($\\text{\\%EL}$). Upon fracture at point $D$, the elastic portion of strain ($FE$) recovers along the unloading line $DF \\parallel OA$, leaving the permanent plastic strain $OF$.<br><br>Note also that $D$ and $E$ have the exact same strain (total strain $OE$), confirming that ductility is uniquely indicated by <strong>the strain at F</strong>.'
  },
  {
    id: 'MT21-Q11',
    numberLabel: 'Q11',
    year: '21 Batch · 2022',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q8–Q16 (Figs. 1 & 2)',
    layoutTag: 'Fig. 1 (4/9) · Elastic Strain Recovery',
    sharedGroupId: 'mt21_fig1',
    sharedTitle: 'Questions 8–15 · Figure 1 Tensile Stress–Strain Diagram',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt21-fig1',
    diagramLabel: 'Figure 1 · Tensile Engineering Stress–Strain Diagram',
    diagramAlt: 'Tensile stress-strain diagram showing total strain OE, permanent plastic strain OF, and elastic recovery strain FE = OE - OF.',
    text: 'In Figure 1, elastic strain is',
    opts: [
      'the strain that corresponds to point A',
      'the strain that corresponds to point B',
      'the strain that corresponds to point C',
      'the strain that corresponds to point D',
      'the strain at E minus the strain at F'
    ],
    ans: 4,
    hints: [
      'At fracture point D, total strain OE is the sum of permanent plastic strain plus recoverable elastic strain: ε_total = ε_plastic + ε_elastic.',
      'Unloading from D along line DF (parallel to OA) recovers the elastic strain, returning the unloaded specimen to permanent strain F.',
      'Therefore the recovered elastic strain equals total strain at E minus plastic strain at F.'
    ],
    exp: 'At fracture point $D$, total engineering strain ($\\varepsilon_E = OE$) decomposes into permanent plastic strain ($\\varepsilon_F = OF$) and recoverable elastic strain ($\\varepsilon_e = FE$):<br>$$\\varepsilon_{\\text{total}} = \\varepsilon_{\\text{plastic}} + \\varepsilon_{\\text{elastic}} \\implies \\varepsilon_{\\text{elastic}} = \\varepsilon_E - \\varepsilon_F$$Unloading along $DF \\parallel OA$ recovers segment $FE$, so the elastic strain is <strong>the strain at E minus the strain at F</strong>.'
  },
  {
    id: 'MT21-Q12',
    numberLabel: 'Q12',
    year: '21 Batch · 2022',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q8–Q16 (Figs. 1 & 2)',
    layoutTag: 'Fig. 1 (5/9) · Work Hardening Region',
    sharedGroupId: 'mt21_fig1',
    sharedTitle: 'Questions 8–15 · Figure 1 Tensile Stress–Strain Diagram',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt21-fig1',
    diagramLabel: 'Figure 1 · Tensile Engineering Stress–Strain Diagram',
    diagramAlt: 'Tensile stress-strain diagram highlighting linear elastic region OA, work-hardening region AC up to UTS C, and necking region CD.',
    text: 'In Figure 1, work hardening is observed in',
    opts: [
      'OA region',
      'AB region only',
      'AC region',
      'CD region',
      'None of the above is correct'
    ],
    ans: 2,
    hints: [
      'Work hardening (strain hardening) occurs when plastic deformation multiplies dislocations so that increasing stress is required to continue deforming the metal.',
      'OA is purely elastic, while plastic deformation begins right after the proportional/elastic limit A and continues uniformly across AB and BC up to UTS at C.',
      'Because work hardening spans both AB and BC (not AB only), it is observed across the entire AC region.'
    ],
    exp: '<strong>Work hardening (strain hardening)</strong> occurs during uniform plastic deformation as dislocation density rises and progressively higher engineering stress is needed for further strain.<br><br>Region $OA$ is purely linear elastic. Plastic deformation begins after proportional limit $A$ (through $AB$ and across $BC$) and continues up to the ultimate tensile strength at point $C$ (where necking begins in $CD$). Hence work hardening is observed in the <strong>AC region</strong> (not $AB$ only).'
  },
  {
    id: 'MT21-Q13',
    numberLabel: 'Q13',
    year: '21 Batch · 2022',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q8–Q16 (Figs. 1 & 2)',
    layoutTag: 'Fig. 1 (6/9) · Toughness (Total Area)',
    sharedGroupId: 'mt21_fig1',
    sharedTitle: 'Questions 8–15 · Figure 1 Tensile Stress–Strain Diagram',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt21-fig1',
    diagramLabel: 'Figure 1 · Tensile Engineering Stress–Strain Diagram',
    diagramAlt: 'Tensile stress-strain diagram showing total area OACDE under the stress-strain curve up to fracture.',
    text: 'In Figure 1, toughness corresponds to the area of',
    opts: ['OABP', 'PBCDF', 'PBCDE', 'OACDE', 'OACDF'],
    ans: 3,
    hints: [
      'Toughness (modulus of toughness) is the total strain energy absorbed per unit volume right up to fracture.',
      'Integrate σ dε from zero strain (O) all the way to the fracture strain at E (dropping vertically from D to E).',
      'Be careful not to exclude the elastic recovery triangle FDE — include the entire area under O–A–B–C–D down to the strain axis.'
    ],
    exp: '<strong>Toughness</strong> is the total energy absorbed per unit volume up to fracture, given by the complete area beneath the engineering stress–strain curve from the origin $O$ to the fracture point $D$ (bounded vertically by $DE$):<br>$$U_T = \\int_0^{\\varepsilon_E} \\sigma\\,d\\varepsilon = \\text{Area } OACDE$$Hence toughness corresponds to the area of <strong>OACDE</strong>.'
  },
  {
    id: 'MT21-Q14',
    numberLabel: 'Q14',
    year: '21 Batch · 2022',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q8–Q16 (Figs. 1 & 2)',
    layoutTag: 'Fig. 1 (7/9) · Hardness vs. Tensile Curve',
    sharedGroupId: 'mt21_fig1',
    sharedTitle: 'Questions 8–15 · Figure 1 Tensile Stress–Strain Diagram',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt21-fig1',
    diagramLabel: 'Figure 1 · Tensile Engineering Stress–Strain Diagram',
    diagramAlt: 'Tensile stress-strain diagram; hardness is measured by surface indentation tests rather than directly from a tensile stress point.',
    text: 'In Figure 1, hardness of the metal is given by the stress at',
    opts: ['A', 'B', 'C', 'D', 'None of the above'],
    ans: 4,
    hints: [
      'Identify the stress at each labeled point: A = proportional limit, B = yield strength, C = ultimate tensile strength (UTS), D = fracture stress.',
      'How is hardness defined and measured in materials testing?',
      'Hardness is resistance to localized surface indentation (Brinell, Vickers, Rockwell) and is not directly given by any single point on a tensile curve.'
    ],
    exp: 'On Figure 1, the stresses at $A, B, C,$ and $D$ correspond to proportional limit, yield strength, ultimate tensile strength (UTS), and fracture stress respectively. <strong>Hardness</strong> measures resistance to localized surface plastic deformation via indentation tests (Brinell, Vickers, Rockwell) — it is not directly given by a stress point on a tensile diagram. Hence <strong>None of the above</strong>.'
  },
  {
    id: 'MT21-Q15',
    numberLabel: 'Q15',
    year: '21 Batch · 2022',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q8–Q16 (Figs. 1 & 2)',
    layoutTag: 'Fig. 1 (8/9) · UTS / Yield Ratio',
    sharedGroupId: 'mt21_fig1',
    sharedTitle: 'Questions 8–15 · Figure 1 Tensile Stress–Strain Diagram',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt21-fig1',
    diagramLabel: 'Figure 1 · Tensile Engineering Stress–Strain Diagram',
    diagramAlt: 'Tensile stress-strain diagram comparing ultimate tensile strength at C with yield strength at B.',
    text: 'In Figure 1, the ratio [stress at C] / [stress at B] is an indication of material’s',
    opts: ['strength', 'hardness', 'ductility', 'Poisson’s ratio', 'stiffness'],
    ans: 2,
    hints: [
      'Stress at C is the ultimate tensile strength (UTS), and stress at B is the yield strength (σ_y).',
      'Because UTS / σ_y is a dimensionless ratio of two stresses, absolute strength magnitude cancels out (eliminating strength, hardness, and stiffness).',
      'A high UTS / σ_y ratio reflects large strain-hardening reserve and uniform plastic elongation capacity before necking — an engineering indicator of ductility.'
    ],
    exp: 'The ratio $\\frac{\\text{stress at } C}{\\text{stress at } B} = \\frac{\\sigma_{\\text{UTS}}}{\\sigma_y}$ is the dimensionless <strong>tensile-to-yield strength ratio</strong>. Brittle or heavily cold-worked metals fail close to yield ($\\sigma_{\\text{UTS}}/\\sigma_y \\approx 1$), whereas ductile annealed metals exhibit extensive strain hardening and uniform plastic deformation between yielding and necking ($\\sigma_{\\text{UTS}}/\\sigma_y > 1.2$). Thus this ratio serves as an indication of the material’s <strong>ductility</strong>.'
  },
  {
    id: 'MT21-Q16',
    numberLabel: 'Q16',
    year: '21 Batch · 2022',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q8–Q16 (Figs. 1 & 2)',
    layoutTag: 'Fig. 1 & Fig. 2 (9/9) · Necking Specimen',
    diagram: 'mt21-fig2',
    diagramLabel: 'Figure 2 · Tensile Testing Specimen Showing Necking',
    diagramAlt:
      'Cylindrical tensile specimen held in upper and lower grips showing pronounced localized hourglass necking in the gauge section prior to fracture.',
    extraDiagrams: FIG1_EXTRA_FOR_Q16,
    text: 'Figure 2 shows the shape of a tensile testing specimen during the test. In Figure 1, which point/region corresponds to this shape?',
    opts: ['Region AB', 'Region BC', 'Region CD', 'Point C', 'Point D'],
    ans: 2,
    hints: [
      'Inspect Figure 2 carefully: the specimen is still in one piece (not yet fractured), with a distinct localized constriction (neck) in the middle.',
      'Uniform elongation occurs in Region BC; necking begins right at the UTS peak (Point C) and progresses until fracture at Point D.',
      'A well-developed intact neck corresponds to the downward-sloping portion of the engineering stress–strain curve.'
    ],
    exp: 'Figure 2 shows a pronounced localized constriction (<strong>necking</strong>) in an intact tensile specimen. On the engineering stress–strain diagram (Figure 1), uniform deformation ends and necking initiates at the ultimate tensile strength (Point $C$), develops continuously throughout <strong>Region CD</strong> (where the shrinking cross-sectional area causes engineering stress $F/A_0$ to drop), and ends in fracture at Point $D$.'
  },

  // ============================================================================
  // QUESTIONS 17–25 · HARDNESS, POLYMER DEGRADATION & METALLIC CORROSION
  // ============================================================================
  {
    id: 'MT21-Q17',
    numberLabel: 'Q17',
    year: '21 Batch · 2022',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q17–Q25',
    layoutTag: 'Hardness Testing · Indenter Geometry',
    text: 'Which of the following hardness measurements use/s cone shaped intenders?',
    opts: ['Brinell', 'Vickers', 'Rockwell C', 'Rockwell E', 'Both (ii) and (iii)'],
    ans: 2,
    hints: [
      'Compare indenter shapes: Brinell uses a hardened sphere (ball), Vickers uses a square-based diamond pyramid, and Rockwell E uses a 1/8-inch steel ball.',
      'Do not confuse a pyramid (Vickers) with a cone!',
      'Rockwell C (HRC) uses a 120° diamond cone (Brale) indenter.'
    ],
    exp: 'Comparing the standard hardness indenters (note: printed paper spells <em>indenters</em> as “intenders”):<br>• <strong>Brinell:</strong> Hardened steel or tungsten carbide <em>sphere</em>.<br>• <strong>Vickers:</strong> Square-based diamond <em>pyramid</em> ($136^\\circ$).<br>• <strong>Rockwell C (HRC):</strong> $120^\\circ$ diamond <strong>cone</strong> (Brale indenter).<br>• <strong>Rockwell E (HRE):</strong> $1/8\\text{-in.}$ steel <em>ball</em>.<br><br>Only <strong>Rockwell C</strong> uses a cone-shaped indenter.'
  },
  {
    id: 'MT21-Q18',
    numberLabel: 'Q18',
    year: '21 Batch · 2022',
    unit: 'Degradation',
    section: 'Multiple Choice · Q17–Q25',
    layoutTag: 'Polymer Degradation · Nature',
    text: 'Degradation reactions in plastics are ………….. in nature.',
    opts: [
      'electrochemical',
      'electrophysical',
      'physiochemical',
      'thermochemical',
      'thermophysical'
    ],
    ans: 2,
    hints: [
      'Contrast metallic corrosion with polymer degradation in Callister Chapter 17.',
      'Metallic corrosion is predominantly electrochemical (anodic oxidation + cathodic reduction via electron transfer).',
      'Polymer degradation involves both physical phenomena (swelling, dissolution) and chemical phenomena (bond rupture/scission).'
    ],
    exp: 'Whereas metallic corrosion is predominantly <em>electrochemical</em> (involving oxidation–reduction electron transfer), polymer degradation involves both physical processes (swelling, dissolution) and chemical bond-rupture reactions (scission, oxidation, cross-linking). Consequently, degradation reactions in plastics are <strong>physiochemical</strong> in nature.'
  },
  {
    id: 'MT21-Q19',
    numberLabel: 'Q19',
    year: '21 Batch · 2022',
    unit: 'Degradation',
    section: 'Multiple Choice · Q17–Q25',
    layoutTag: 'Polymer Degradation · Chain Scission',
    text: 'Polymer degradation that results in reduction of molecular weight is caused by',
    opts: ['fission', 'scission', 'cross-linking', 'swelling', 'dissolution'],
    ans: 1,
    hints: [
      'To reduce a polymer’s molecular weight, covalent bonds along the main molecular chain must be broken into shorter chains.',
      'Swelling and dissolution are physical solvent interactions (they do not break primary backbone bonds), while cross-linking joins chains together and increases molecular weight.',
      'Covalent bond severance along polymer chains is called chain scission.'
    ],
    exp: '<strong>Scission</strong> (chain scission) is the rupture of primary covalent bonds along the polymer backbone caused by radiation, heat, or chemical attack, splitting long macromolecules into shorter fragments and directly <strong>reducing molecular weight</strong>. (Cross-linking increases molecular weight; swelling and dissolution are physical solvent effects.)'
  },
  {
    id: 'MT21-Q20',
    numberLabel: 'Q20',
    year: '21 Batch · 2022',
    unit: 'Degradation',
    section: 'Multiple Choice · Q17–Q25',
    layoutTag: 'Polymer Degradation · UV Exposure',
    text: 'Degradation of polymers due to UV radiation is named as',
    opts: [
      'Radiation degradation',
      'Radiographic degradation',
      'Photosynthesis',
      'Photodegradation',
      'Thermal degradation'
    ],
    ans: 3,
    hints: [
      'Ultraviolet (UV) radiation consists of high-energy light photons capable of breaking covalent polymer bonds.',
      'The prefix “photo-” denotes light/UV-induced chemical processes (while “thermal” denotes heat).',
      'Polymer breakdown induced by UV light is termed photodegradation.'
    ],
    exp: 'High-energy ultraviolet (UV) photons break covalent bonds in polymer chains and initiate free-radical oxidation (causing yellowing, chalking, and embrittlement). This UV-induced breakdown is specifically called <strong>Photodegradation</strong>.'
  },
  {
    id: 'MT21-Q21',
    numberLabel: 'Q21',
    year: '21 Batch · 2022',
    unit: 'Degradation',
    section: 'Multiple Choice · Q17–Q25',
    layoutTag: 'Electrochemistry · Zn–Cu Galvanic Cell',
    givenData: ['$E^\\circ(\\text{Zn}^{2+}/\\text{Zn}) = -0.76\\text{ V}$', '$E^\\circ(\\text{Cu}^{2+}/\\text{Cu}) = +0.34\\text{ V}$'],
    text: 'Which of the following is correct about Zn-Cu cell, if standard electrode potentials of Zn and Cu are -0.76V and +0.34V respectively?',
    opts: [
      'Zn will be cathodic to Cu and the cell potential will be 1.1V',
      'Zn will be anodic to Cu and the cell potential will be 1.1V',
      'Zn will be cathodic to Cu and the cell potential will be -1.1V',
      'Zn will be cathodic to Cu and the cell potential will be -1.1V',
      'Zn will be anodic to Cu and the cell potential will be -0.42V'
    ],
    ans: 1,
    hints: [
      'In a galvanic cell, the metal with the more negative (lower) standard reduction potential oxidizes and acts as the anode.',
      'Compare −0.76 V (Zn) vs +0.34 V (Cu): Zn is lower, so Zn is anodic and Cu is cathodic.',
      'Calculate E°_cell = E°_cathode − E°_anode = (+0.34) − (−0.76) = +1.10 V.'
    ],
    exp: 'Because $E^\\circ_{\\text{Zn}} = -0.76\\text{ V} < E^\\circ_{\\text{Cu}} = +0.34\\text{ V}$, zinc is more electrochemically active and acts as the <strong>anode</strong> (oxidizing to $\\text{Zn}^{2+}$) while copper acts as the cathode.<br><br>The standard cell potential is:<br>$$E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}} = (+0.34\\text{ V}) - (-0.76\\text{ V}) = \\mathbf{+1.1\\text{ V}}$$Hence <strong>Zn will be anodic to Cu and the cell potential will be 1.1V</strong>. <em>(Note: options (iii) and (iv) are printed identically in the exam paper.)</em>'
  },
  {
    id: 'MT21-Q22',
    numberLabel: 'Q22',
    year: '21 Batch · 2022',
    unit: 'Degradation',
    section: 'Multiple Choice · Q17–Q25',
    layoutTag: 'Corrosion Control · Sacrificial Anode',
    text: '“Calcium metal is employed to minimize engine corrosion”. The protection method used here is categorized as',
    opts: [
      'Anodic protection',
      'Impressed current cathodic protection',
      'Sacrificial protection',
      'Barrier method',
      'Both (iii) and (iv) are correct'
    ],
    ans: 2,
    hints: [
      'Calcium is a highly reactive alkaline earth metal (E° = −2.87 V), far more anodic than iron/steel or aluminium engine components.',
      'Attaching a more active metal without an external DC power supply makes that metal corrode preferentially instead of the engine.',
      'This form of cathodic protection is called sacrificial protection.'
    ],
    exp: 'Calcium ($E^\\circ = -2.87\\text{ V}$) is much more electrochemically active (anodic) than ferrous or aluminium engine alloys. Electrically coupling a more reactive metal so it preferentially oxidizes and cathodically protects the engine structure — without an external DC power source — is <strong>Sacrificial protection</strong> (sacrificial anode cathodic protection).'
  },
  {
    id: 'MT21-Q23',
    numberLabel: 'Q23',
    year: '21 Batch · 2022',
    unit: 'Degradation',
    section: 'Multiple Choice · Q17–Q25',
    layoutTag: 'Corrosion Control · Galvanized Steel Scratch',
    text: 'The base metal of a Zn-coated steel sheet of 2m long and 1m wide got exposed to oxygen atmosphere due to a scratch formed on the surface. What will be the consequence of this?',
    opts: [
      'Corrosion of the coating metal will expose the whole base metal',
      'Both the base metal and the coating metal will undergo uniform corrosion',
      'Corrosion of the base metal will start from the scratched region',
      'Base metal will still be protected from corrosion by the coating metal',
      'The consequence depends on the thickness of the sheet'
    ],
    ans: 3,
    hints: [
      'Compare standard electrode potentials of the coating (Zn: −0.76 V) and the steel base metal (Fe: −0.44 V).',
      'Because zinc is anodic to iron, even when the barrier is breached by a scratch, zinc corrodes sacrificially.',
      'The exposed steel at the scratch acts as the cathode and remains protected by the surrounding zinc coating.'
    ],
    exp: 'Zinc ($E^\\circ = -0.76\\text{ V}$) is anodic to iron in steel ($E^\\circ = -0.44\\text{ V}$). Even when a scratch exposes the steel substrate, the surrounding zinc coating acts as a <strong>sacrificial anode</strong> and preferentially oxidizes while supplying electrons to the exposed steel (making it cathodic). Therefore, the <strong>base metal will still be protected from corrosion by the coating metal</strong>.'
  },
  {
    id: 'MT21-Q24',
    numberLabel: 'Q24',
    year: '21 Batch · 2022',
    unit: 'Degradation',
    section: 'Multiple Choice · Q17–Q25',
    layoutTag: 'Corrosion Forms · Figure 3 Assembly',
    diagram: 'mt21-fig3',
    diagramLabel: 'Figure 3 · Stainless Steel Plate & Bolt Assembly',
    diagramAlt:
      'Stainless steel plate fastened with a stainless steel hex bolt and washer, with an arrow indicating signs of corrosion inside the narrow annular gap beneath the bolt head.',
    text: 'Identify the possible type of corrosion in the assembly shown in Figure 3.',
    opts: [
      'Crevice corrosion',
      'Uniform corrosion',
      'Pitting corrosion',
      'Galvanic corrosion',
      'Erosion corrosion'
    ],
    ans: 0,
    hints: [
      'First check the materials of both parts: BOTH the plate and the bolt are stainless steel — so can this be galvanic corrosion between dissimilar metals? No!',
      'Look at where the arrow “Signs of corrosion” points: directly into the tight recessed gap beneath the bolt head/washer.',
      'Stagnant, oxygen-depleted liquid trapped under washers or bolt heads breaks down stainless steel’s passive film, causing crevice corrosion.'
    ],
    exp: 'Both the plate and the bolt are made of the <em>same</em> metal (<strong>stainless steel</strong>), ruling out galvanic corrosion. The corrosion appears specifically inside the tight, shielded gap beneath the bolt head/washer where stagnant electrolyte becomes depleted in dissolved oxygen, destroying the passive $\\text{Cr}_2\\text{O}_3$ film and setting up a differential aeration cell. This is classic <strong>Crevice corrosion</strong>.'
  },
  {
    id: 'MT21-Q25',
    numberLabel: 'Q25',
    year: '21 Batch · 2022',
    unit: 'Degradation',
    section: 'Multiple Choice · Q17–Q25',
    layoutTag: 'Passivation & Cell Potential · Cu vs. ORR',
    givenData: ['$E^\\circ(\\text{Cu}^{2+}/\\text{Cu}) = +0.34\\text{ V}$', '$E^\\circ(\\text{ORR}) = +0.40\\text{ V}$'],
    text: 'Standard electrode potential of Cu is +0.34V and that of oxygen reduction reaction (ORR) is +0.40V.',
    opts: [
      'Cu does not normally corrode in oxygen atmosphere since it is cathodic to ORR',
      'Though Cu is anodic to ORR, Cu does not normally corrode in oxygen atmosphere since it is protected by chromium oxide layer',
      'Though Cu is anodic to ORR, Cu does not normally corrode in oxygen atmosphere since it is protected by its oxide layer',
      'The cell potential in this case will be 0.06V',
      'Both (iii) and (iv) above are correct'
    ],
    ans: 4,
    hints: [
      'Compare +0.34 V (Cu) and +0.40 V (ORR): since Cu has the lower potential, Cu is anodic (not cathodic) to ORR.',
      'Calculate the driving cell potential: E°_cell = 0.40 V − 0.34 V = 0.06 V (so iv is correct).',
      'Copper resists rapid corrosion in air because it forms its own adherent protective copper oxide/patina layer (not chromium oxide, which protects stainless steel).'
    ],
    exp: 'Since $E^\\circ_{\\text{Cu}} = +0.34\\text{ V} < E^\\circ_{\\text{ORR}} = +0.40\\text{ V}$, copper is thermodynamically <strong>anodic</strong> to the oxygen reduction reaction, with standard cell potential:<br>$$E^\\circ_{\\text{cell}} = 0.40\\text{ V} - 0.34\\text{ V} = \\mathbf{0.06\\text{ V}}$$(confirming <strong>iv</strong>). Despite being anodic, copper does not rapidly corrode in normal oxygen atmospheres because it forms a thin, adherent protective <strong>copper oxide layer</strong> (not chromium oxide), confirming <strong>iii</strong>. Hence <strong>Both (iii) and (iv) above are correct</strong>.'
  },

  // ============================================================================
  // QUESTIONS 26–35 · CRYSTALLOGRAPHY (FIGURE 4 CUBIC UNIT CELL)
  // ============================================================================
  {
    id: 'MT21-Q26',
    numberLabel: 'Q26',
    year: '21 Batch · 2022',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q26–Q35 (Fig. 4)',
    layoutTag: 'Fig. 4 (1/10) · FCC Lattice Parameter',
    sharedGroupId: 'mt21_fig4',
    sharedTitle: 'Questions 26–35 · Figure 4 Cubic Unit Cell',
    sharedContext: SHARED_FIG4_CONTEXT,
    diagram: 'mt21-fig4',
    diagramLabel: 'Figure 4 · Cubic Unit Cell ABCDEFGH',
    diagramAlt: 'Cubic unit cell ABCDEFGH with back face EDCH and front face FGBA.',
    givenData: ['Structure: FCC', 'Area of triangle $AEC = 0.14\\text{ nm}^2$'],
    text: 'If this unit cell belongs to FCC, find the lattice parameter, if the area of plane AEC is $0.14\\text{ nm}^2$.',
    opts: ['$2\\text{ \\AA}$', '$4\\text{ \\AA}$', '$6\\text{ \\AA}$', '$8\\text{ \\AA}$', '$16\\text{ \\AA}$'],
    ans: 1,
    hints: [
      'Identify the shape of plane AEC in the cube of side a: edges AE, EC, and CA are all face diagonals of length a√2.',
      'Area of an equilateral triangle of side s = a√2 is (√3 / 4) s² = (√3 / 2) a².',
      'Solve (√3 / 2) a² = 0.14 nm² for a in nm, then convert 1 nm = 10 Å.'
    ],
    exp: 'Edges $AE, EC,$ and $CA$ are each face diagonals of length $s = a\\sqrt{2}$, so $\\triangle AEC$ is an equilateral triangle of area:<br>$$\\text{Area}(AEC) = \\frac{\\sqrt{3}}{4}s^2 = \\frac{\\sqrt{3}}{4}(a\\sqrt{2})^2 = \\frac{\\sqrt{3}}{2}a^2$$Setting $\\frac{\\sqrt{3}}{2}a^2 = 0.14\\text{ nm}^2$:<br>$$a = \\sqrt{\\frac{2 \\times 0.14}{\\sqrt{3}}} = \\sqrt{0.16166} \\approx 0.402\\text{ nm} = 4.02\\text{ \\AA}$$Therefore the lattice parameter is <strong>$4\\text{ \\AA}$</strong>.'
  },
  {
    id: 'MT21-Q27',
    numberLabel: 'Q27',
    year: '21 Batch · 2022',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q26–Q35 (Fig. 4)',
    layoutTag: 'Fig. 4 (2/10) · FCC Atomic Radius',
    sharedGroupId: 'mt21_fig4',
    sharedTitle: 'Questions 26–35 · Figure 4 Cubic Unit Cell',
    sharedContext: SHARED_FIG4_CONTEXT,
    diagram: 'mt21-fig4',
    diagramLabel: 'Figure 4 · Cubic Unit Cell ABCDEFGH',
    diagramAlt: 'Cubic unit cell ABCDEFGH used to determine FCC atomic radius from lattice parameter.',
    givenData: ['FCC structure', '$a \\approx 4\\text{ \\AA}$ from Q26', '$4R = a\\sqrt{2}$'],
    text: 'Find the atomic radius for the structure given in Q26.',
    opts: ['$0.35\\text{ \\AA}$', '$0.7\\text{ \\AA}$', '$1.4\\text{ \\AA}$', '$2.8\\text{ \\AA}$', '$5.6\\text{ \\AA}$'],
    ans: 2,
    hints: [
      'In an FCC unit cell, atoms touch along the face diagonal: 4R = a√2.',
      'Rearrange to solve for atomic radius R = a√2 / 4.',
      'Substitute a = 4 Å: R = 4√2 / 4 = √2 ≈ 1.41 Å.'
    ],
    exp: 'In an <strong>FCC</strong> unit cell, atoms touch along the face diagonal ($4R = a\\sqrt{2}$). Substituting $a \\approx 4\\text{ \\AA}$ from Q26:<br>$$R = \\frac{a\\sqrt{2}}{4} = \\frac{4\\sqrt{2}}{4} = \\sqrt{2}\\text{ \\AA} \\approx 1.41\\text{ \\AA}$$Therefore the atomic radius is <strong>$1.4\\text{ \\AA}$</strong> (using unrounded $a = 4.02\\text{ \\AA}$ gives $1.42\\text{ \\AA} \\approx 1.4\\text{ \\AA}$).'
  },
  {
    id: 'MT21-Q28',
    numberLabel: 'Q28',
    year: '21 Batch · 2022',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q26–Q35 (Fig. 4)',
    layoutTag: 'Fig. 4 (3/10) · FCC Theoretical Density',
    sharedGroupId: 'mt21_fig4',
    sharedTitle: 'Questions 26–35 · Figure 4 Cubic Unit Cell',
    sharedContext: SHARED_FIG4_CONTEXT,
    diagram: 'mt21-fig4',
    diagramLabel: 'Figure 4 · Cubic Unit Cell ABCDEFGH',
    diagramAlt: 'Cubic unit cell ABCDEFGH used to calculate FCC theoretical density.',
    givenData: ['FCC: $n = 4\\text{ atoms/cell}$', '$a = 4\\text{ \\AA} = 4 \\times 10^{-8}\\text{ cm}$', '$A = 102\\text{ g/mol}$', '$N_A = 6.022 \\times 10^{23}\\text{ mol}^{-1}$'],
    text: 'Find the theoretical density of a material with the structure in question 26, if the atomic mass is $102\\text{ g/mol}$.',
    opts: [
      '$5.3\\text{ g/cm}^3$',
      '$10.6\\text{ g/cm}^3$',
      '$53\\text{ g/cm}^3$',
      '$106\\text{ g/cm}^3$',
      '$1.06\\text{ g/cm}^3$'
    ],
    ans: 1,
    hints: [
      'Use the theoretical density formula ρ = (n × A) / (a³ × N_A), where n = 4 atoms per FCC unit cell.',
      'Convert the lattice parameter from Ångströms to centimeters carefully: 4 Å = 4 × 10⁻⁸ cm, so a³ = 64 × 10⁻²⁴ cm³.',
      'Compute (4 × 102) / (64 × 10⁻²⁴ × 6.022 × 10²³) = 408 / 38.54 ≈ 10.6 g/cm³.'
    ],
    exp: 'For an FCC crystal ($n = 4$ atoms per unit cell) with $a = 4\\text{ \\AA} = 4 \\times 10^{-8}\\text{ cm}$, $A = 102\\text{ g/mol}$, and $N_A = 6.022 \\times 10^{23}\\text{ mol}^{-1}$:<br>$$\\rho = \\frac{n A}{a^3 N_A} = \\frac{4 \\times 102}{(4 \\times 10^{-8})^3 \\times 6.022 \\times 10^{23}} = \\frac{408}{38.54} \\approx 10.59\\text{ g/cm}^3$$Hence the theoretical density is <strong>$10.6\\text{ g/cm}^3$</strong>.'
  },
  {
    id: 'MT21-Q29',
    numberLabel: 'Q29',
    year: '21 Batch · 2022',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q26–Q35 (Fig. 4)',
    layoutTag: 'Fig. 4 (4/10) · FCC to BCC Lattice Parameter',
    sharedGroupId: 'mt21_fig4',
    sharedTitle: 'Questions 26–35 · Figure 4 Cubic Unit Cell',
    sharedContext: SHARED_FIG4_CONTEXT,
    diagram: 'mt21-fig4',
    diagramLabel: 'Figure 4 · Cubic Unit Cell ABCDEFGH',
    diagramAlt: 'Cubic unit cell ABCDEFGH comparing FCC and BCC lattice parameters at constant atomic radius.',
    text: 'If the structure in question 26 changes to BCC without any change in the atomic size, what will happen to the lattice parameter? It will',
    opts: ['decrease', 'increase', 'remains constant', 'be doubled', 'be halved'],
    ans: 0,
    hints: [
      'Express the lattice parameter a in terms of constant atomic radius R for both FCC and BCC.',
      'For FCC (4R = a√2): a_FCC = 2√2 R ≈ 2.83 R.',
      'For BCC (4R = a√3): a_BCC = (4/√3) R ≈ 2.31 R — compare 2.31 R with 2.83 R.'
    ],
    exp: 'Holding atomic radius $R$ constant:<br>• <strong>FCC:</strong> $4R = a_{\\text{FCC}}\\sqrt{2} \\implies a_{\\text{FCC}} = 2\\sqrt{2}\\,R \\approx 2.828\\,R$<br>• <strong>BCC:</strong> $4R = a_{\\text{BCC}}\\sqrt{3} \\implies a_{\\text{BCC}} = \\frac{4}{\\sqrt{3}}\\,R \\approx 2.309\\,R$<br><br>Since $2.309\\,R < 2.828\\,R$, changing from FCC to BCC causes the lattice parameter to <strong>decrease</strong>.'
  },
  {
    id: 'MT21-Q30',
    numberLabel: 'Q30',
    year: '21 Batch · 2022',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q26–Q35 (Fig. 4)',
    layoutTag: 'Fig. 4 (5/10) · Direction Notation HG',
    sharedGroupId: 'mt21_fig4',
    sharedTitle: 'Questions 26–35 · Figure 4 Cubic Unit Cell',
    sharedContext: SHARED_FIG4_CONTEXT,
    diagram: 'mt21-fig4',
    diagramLabel: 'Figure 4 · Cubic Unit Cell ABCDEFGH',
    diagramAlt: 'Cubic unit cell ABCDEFGH showing body diagonal direction HG from back-bottom-left corner H to front-top-right corner G.',
    text: 'The miller indices of direction HG could be',
    opts: ['$[111]$', '$(111)$', '$[1,1,1]$', '$[110]$', '$(110)$'],
    ans: 0,
    hints: [
      'Locate corners H and G on Figure 4: H is the back-bottom-left corner and G is the diametrically opposite front-top-right corner.',
      'Direction HG traverses 1 unit along all three axes (a body diagonal), ruling out 110 options.',
      'Recall Miller notation rules: directions use square brackets [uvw] with NO commas (parentheses denote planes).'
    ],
    exp: 'Vector $HG$ connects opposite corners of the cube (a body diagonal), moving one lattice unit along each of the three cubic axes. In crystallographic Miller notation, a specific <strong>direction</strong> is enclosed in <strong>square brackets with no commas</strong> (parentheses denote planes, and commas are omitted). Therefore direction $HG$ could be <strong>$[111]$</strong>.'
  },
  {
    id: 'MT21-Q31',
    numberLabel: 'Q31',
    year: '21 Batch · 2022',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q26–Q35 (Fig. 4)',
    layoutTag: 'Fig. 4 (6/10) · Plane Notation FECB',
    sharedGroupId: 'mt21_fig4',
    sharedTitle: 'Questions 26–35 · Figure 4 Cubic Unit Cell',
    sharedContext: SHARED_FIG4_CONTEXT,
    diagram: 'mt21-fig4',
    diagramLabel: 'Figure 4 · Cubic Unit Cell ABCDEFGH',
    diagramAlt: 'Cubic unit cell ABCDEFGH showing diagonal plane FECB spanning edges FE and CB.',
    text: 'The miller indices of plane FECB could be',
    opts: ['$(100)$', '$(1,0,0)$', '$(110)$', '$(1,1,0)$', 'Both (iii) and (iv) correct'],
    ans: 2,
    hints: [
      'Trace plane FECB on Figure 4: it slices diagonally across the cube, parallel to one axis (edge FE ∥ CB) while intercepting the other two axes at 1.',
      'Thus plane FECB belongs to the {110} family of diagonal planes (not {100} cube faces).',
      'Check standard Miller plane notation: parentheses (hkl) are written WITHOUT commas.'
    ],
    exp: 'Plane $FECB$ cuts diagonally through the unit cell parallel to edges $FE$ and $CB$ (one axis intercept $= \\infty$) and intercepts the other two axes at $1$, placing it in the $\\{110\\}$ plane family. Because Miller indices for planes are written in parentheses <strong>without commas</strong>, $(1,1,0)$ is invalid notation and the valid answer is <strong>$(110)$</strong>.'
  },
  {
    id: 'MT21-Q32',
    numberLabel: 'Q32',
    year: '21 Batch · 2022',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q26–Q35 (Fig. 4)',
    layoutTag: 'Fig. 4 (7/10) · Crystallographic Direction [201]',
    sharedGroupId: 'mt21_fig4',
    sharedTitle: 'Questions 26–35 · Figure 4 Cubic Unit Cell',
    sharedContext: SHARED_FIG4_CONTEXT,
    diagram: 'mt21-fig4',
    diagramLabel: 'Figure 4 · Cubic Unit Cell ABCDEFGH',
    diagramAlt: 'Cubic unit cell ABCDEFGH with origin H, x along HA, y along HC, z along HE.',
    givenData: ['Origin $H(0,0,0)$', '$HA = x,\\; HC = y,\\; HE = z$'],
    text: 'Which of the following is true with regard to direction $[201]$ in figure 4? Take HA as the x-axis, HC as y-axis and HE as z-axis.',
    opts: [
      'It will pass through point F',
      'It will pass through point B',
      'It will pass through mid-point AB',
      'It will pass through mid-point FE',
      'It will pass through mid-point AF'
    ],
    ans: 4,
    hints: [
      'Start at origin H(0,0,0) and divide the indices [201] by the largest index (2) to find where the ray exits the unit cell.',
      'Dividing [2, 0, 1] by 2 gives exit coordinates (x, y, z) = (1, 0, 1/2).',
      'Since A = (1, 0, 0) and F = (1, 0, 1), which edge has midpoint (1, 0, 1/2)?'
    ],
    exp: 'With origin $H(0,0,0)$, $HA$ along $x$, $HC$ along $y$, and $HE$ along $z$, scaling direction $[201]$ to remain inside the unit cell (dividing by $2$) gives endpoint:<br>$$(x,\\, y,\\, z) = \\left(1,\\; 0,\\; \\frac{1}{2}\\right)$$Comparing with vertices $A(1,0,0)$ and $F(1,0,1)$, the midpoint of edge $AF$ is $\\left(1, 0, \\tfrac{1}{2}\\right)$. Hence <strong>It will pass through mid-point AF</strong>.'
  },
  {
    id: 'MT21-Q33',
    numberLabel: 'Q33',
    year: '21 Batch · 2022',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q26–Q35 (Fig. 4)',
    layoutTag: 'Fig. 4 (8/10) · Plane (111̄)',
    sharedGroupId: 'mt21_fig4',
    sharedTitle: 'Questions 26–35 · Figure 4 Cubic Unit Cell',
    sharedContext: SHARED_FIG4_CONTEXT,
    diagram: 'mt21-fig4',
    diagramLabel: 'Figure 4 · Cubic Unit Cell ABCDEFGH',
    diagramAlt: 'Cubic unit cell ABCDEFGH with origin H, x along HA, y along HC, z along HE.',
    givenData: ['$A(1,0,0),\\; C(0,1,0),\\; G(1,1,1)$', '$H(0,0,0),\\; E(0,0,1),\\; F(1,0,1),\\; D(0,1,1),\\; B(1,1,0)$'],
    text: 'Which plane/s in figure 4 has/have miller indices $(11\\bar{1})$? Take HA as the x-axis, HC as y-axis and HE as z-axis.',
    opts: ['ACG', 'ACE', 'FBH', 'DBH', 'All above except ACE'],
    ans: 0,
    hints: [
      'A plane with Miller indices (111̄) satisfies x + y − z = constant (normal vector (1, 1, −1)).',
      'Test ACG: A(1,0,0), C(0,1,0), and G(1,1,1) all satisfy x + y − z = 1!',
      'Check FBH and DBH carefully: FBH obeys −x + y + z = 0 → (1̄11) and DBH obeys x − y + z = 0 → (11̄1), NOT (111̄).'
    ],
    exp: 'A plane with Miller indices $(11\\bar{1})$ has normal vector $(1, 1, -1)$ and equation $x + y - z = d$. Checking each option with $H(0,0,0)$:<br>• <strong>$ACG$:</strong> $A(1,0,0),\\, C(0,1,0),\\, G(1,1,1)$ all satisfy $x + y - z = 1 \\implies \\mathbf{(11\\bar{1})}$.<br>• <strong>$ACE$:</strong> $x + y + z = 1 \\implies (111)$.<br>• <strong>$FBH$:</strong> $F(1,0,1),\\, B(1,1,0),\\, H(0,0,0)$ satisfy $-x + y + z = 0 \\implies (\\bar{1}11)$.<br>• <strong>$DBH$:</strong> $D(0,1,1),\\, B(1,1,0),\\, H(0,0,0)$ satisfy $x - y + z = 0 \\implies (1\\bar{1}1)$.<br><br>Only plane <strong>ACG</strong> has Miller indices $(11\\bar{1})$.'
  },
  {
    id: 'MT21-Q34',
    numberLabel: 'Q34',
    year: '21 Batch · 2022',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q26–Q35 (Fig. 4)',
    layoutTag: 'Fig. 4 (9/10) · Close-Packed Direction FC',
    sharedGroupId: 'mt21_fig4',
    sharedTitle: 'Questions 26–35 · Figure 4 Cubic Unit Cell',
    sharedContext: SHARED_FIG4_CONTEXT,
    diagram: 'mt21-fig4',
    diagramLabel: 'Figure 4 · Cubic Unit Cell ABCDEFGH',
    diagramAlt: 'Cubic unit cell ABCDEFGH showing body diagonal FC from F(1,0,1) to C(0,1,0).',
    givenData: ['$F = (1,0,1),\\; C = (0,1,0)$'],
    text: 'If direction FC is a close packed direction, to which lattice the unit cell shown in figure 4 belongs to?',
    opts: [
      'BCC',
      'FCC',
      'Simple cubic',
      'Both (i) and (ii)',
      'Direction FC cannot be a close packed direction for any of the cubic structures'
    ],
    ans: 0,
    hints: [
      'Find the vector from F(1,0,1) to C(0,1,0): FC = [−1, 1, −1] ∈ <111>.',
      'FC passes diagonally right through the center of the cube (a body diagonal).',
      'In which cubic crystal structure do atoms touch continuously along the body diagonal <111>?'
    ],
    exp: 'From $F(1,0,1)$ to $C(0,1,0)$, the direction vector is $\\overrightarrow{FC} = [\\bar{1}1\\bar{1}] \\in \\langle 111 \\rangle$ — a cube <strong>body diagonal</strong>. Atoms touch continuously along $\\langle 111 \\rangle$ ($4R = a\\sqrt{3}$) in the <strong>BCC</strong> lattice (whereas FCC is close-packed along $\\langle 110 \\rangle$ face diagonals and Simple Cubic along $\\langle 100 \\rangle$ cube edges).'
  },
  {
    id: 'MT21-Q35',
    numberLabel: 'Q35',
    year: '21 Batch · 2022',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q26–Q35 (Fig. 4)',
    layoutTag: 'Fig. 4 (10/10) · Close-Packed Plane ACDF',
    sharedGroupId: 'mt21_fig4',
    sharedTitle: 'Questions 26–35 · Figure 4 Cubic Unit Cell',
    sharedContext: SHARED_FIG4_CONTEXT,
    diagram: 'mt21-fig4',
    diagramLabel: 'Figure 4 · Cubic Unit Cell ABCDEFGH',
    diagramAlt: 'Cubic unit cell ABCDEFGH showing {110} diagonal plane ACDF.',
    givenData: ['$A(1,0,0),\\; C(0,1,0),\\; D(0,1,1),\\; F(1,0,1)$'],
    text: 'If plane ACDF is a close packed plane, to which lattice the unit cell shown in Figure 4 belongs to?',
    opts: [
      'BCC',
      'FCC',
      'Simple cubic',
      'Both (i) and (ii)',
      'Plane ACDF cannot be a close packed plane for any cubic structure'
    ],
    ans: 4,
    hints: [
      'Identify plane ACDF: vertices A(1,0,0), C(0,1,0), D(0,1,1), F(1,0,1) satisfy x + y = 1 → plane (110) ∈ {110}.',
      'In FCC, the close-packed planes are {111} (triangular), NOT {110} (rectangular).',
      'Watch the BCC trap: {110} is BCC’s most densely packed plane (83.3%), NOT a true close-packed plane (90.7%) — BCC and SC have NO close-packed planes!'
    ],
    exp: 'Plane $ACDF$ satisfies $x + y = 1$, so it is the $(110) \\in \\{110\\}$ diagonal plane. A true <strong>close-packed plane</strong> requires hexagonal sphere packing with planar packing fraction $\\frac{\\pi}{2\\sqrt{3}} \\approx 90.7\\%$:<br>• <strong>FCC:</strong> close-packed planes are $\\{111\\}$ (not $\\{110\\}$).<br>• <strong>BCC:</strong> $\\{110\\}$ is its <em>densest</em> plane ($83.3\\%$), not a true close-packed plane — BCC has no close-packed planes.<br>• <strong>Simple cubic:</strong> has no close-packed planes.<br><br>Hence <strong>Plane ACDF cannot be a close packed plane for any cubic structure</strong>.'
  },

  // ============================================================================
  // QUESTIONS 36–40 · ASHBY MATERIAL SELECTION METHODOLOGY
  // ============================================================================
  {
    id: 'MT21-Q36',
    numberLabel: 'Q36',
    year: '21 Batch · 2022',
    unit: 'Selection of Materials',
    section: 'Multiple Choice · Q36–Q40',
    layoutTag: 'Selection Steps (1/5) · Screening',
    sharedGroupId: 'mt21_selection',
    sharedTitle: 'Questions 36–40 · Ashby Material Selection Strategy',
    sharedContext: SHARED_SELECTION_CONTEXT,
    text: 'Screening is done using the',
    opts: ['function', 'objectives', 'constraints', 'free variables', 'pedigrees'],
    ans: 2,
    hints: [
      'In Ashby’s selection workflow, what does the screening step eliminate?',
      'Screening applies pass/fail attribute limits that a candidate material MUST satisfy to be considered.',
      'Non-negotiable design requirements are called constraints.'
    ],
    exp: 'In Ashby’s four-step materials selection strategy, <strong>screening</strong> eliminates candidate materials that fail to meet the non-negotiable pass/fail attribute limits — i.e., screening is performed using the <strong>constraints</strong>.'
  },
  {
    id: 'MT21-Q37',
    numberLabel: 'Q37',
    year: '21 Batch · 2022',
    unit: 'Selection of Materials',
    section: 'Multiple Choice · Q36–Q40',
    layoutTag: 'Selection Steps (2/5) · Ranking',
    sharedGroupId: 'mt21_selection',
    sharedTitle: 'Questions 36–40 · Ashby Material Selection Strategy',
    sharedContext: SHARED_SELECTION_CONTEXT,
    text: 'Ranking is done using the',
    opts: ['function', 'objectives', 'constraints', 'free variables', 'pedigrees'],
    ans: 1,
    hints: [
      'After screening removes unsuitable materials using constraints, how are the surviving candidates ordered from best to worst?',
      'Ranking evaluates material performance indices derived from what you want to maximize or minimize (e.g., minimum mass or minimum cost).',
      'The quantity to be maximized or minimized is the objective.'
    ],
    exp: 'Once unsuitable materials have been screened out by the constraints, <strong>ranking</strong> orders the remaining candidates according to how well they optimize the design <strong>objectives</strong> (typically via material performance indices).'
  },
  {
    id: 'MT21-Q38',
    numberLabel: 'Q38',
    year: '21 Batch · 2022',
    unit: 'Selection of Materials',
    section: 'Multiple Choice · Q36–Q40',
    layoutTag: 'Selection Steps (3/5) · Transmission Cables',
    sharedGroupId: 'mt21_selection',
    sharedTitle: 'Questions 36–40 · Ashby Material Selection Strategy',
    sharedContext: SHARED_SELECTION_CONTEXT,
    text: 'Power transmission cables should not fail under snowy and windy conditions. Which property should then be used to screen the candidate materials for this application?',
    opts: [
      'Strength',
      'Corrosion resistance',
      'Hardness',
      'Electrical resistivity',
      'Ductility'
    ],
    ans: 0,
    hints: [
      'What kind of load do accumulated snow/ice weight and strong wind drag impose on suspended overhead cables?',
      'High mechanical tension develops in the cable between towers.',
      'To ensure the cable does not yield or break mechanically under those loads, screen candidates for minimum mechanical strength.'
    ],
    exp: 'Heavy ice/snow accumulation and high wind drag subject overhead power transmission cables to large tensile forces. The screening constraint “should not fail under snowy and windy conditions” therefore requires sufficient mechanical <strong>Strength</strong> (yield/tensile strength) to prevent mechanical failure.'
  },
  {
    id: 'MT21-Q39',
    numberLabel: 'Q39',
    year: '21 Batch · 2022',
    unit: 'Selection of Materials',
    section: 'Multiple Choice · Q36–Q40',
    layoutTag: 'Selection Steps (4/5) · Power Electronics Heat Sinks',
    sharedGroupId: 'mt21_selection',
    sharedTitle: 'Questions 36–40 · Ashby Material Selection Strategy',
    sharedContext: SHARED_SELECTION_CONTEXT,
    text: 'Heat sinks used in power electronics should be electrically insulative and thermally conductive. In selecting materials for this application',
    opts: [
      'thermal conductivity is considered as a constraint',
      'electrical resistivity is considered as a constraint',
      'electrical resistivity is used as the objective',
      'thermal conductivity is considered as a free variable',
      'both i and iii are correct'
    ],
    ans: 1,
    hints: [
      'For a power-electronics heat sink, distinguish between the pass/fail safety requirement and the performance property to maximize.',
      'It MUST be a good electrical insulator to prevent short circuits (minimum threshold on electrical resistivity → constraint).',
      'Among electrical insulators, you then rank candidates to maximize heat removal (thermal conductivity → objective).'
    ],
    exp: 'In Ashby’s classic heat-sink case study for power electronics:<br>• <strong>Constraint (screening):</strong> Must be electrically insulating ($\\rho_e > \\rho_{e,\\min}$), so <strong>electrical resistivity is considered as a constraint</strong>.<br>• <strong>Objective (ranking):</strong> Maximize heat transfer by maximizing <em>thermal conductivity</em>.<br><br>Electrical resistivity is a screening limit (not the objective to maximize), and material properties are not free variables. Hence option <strong>(ii)</strong> is correct.'
  },
  {
    id: 'MT21-Q40',
    numberLabel: 'Q40',
    year: '21 Batch · 2022',
    unit: 'Selection of Materials',
    section: 'Multiple Choice · Q36–Q40',
    layoutTag: 'Selection Steps (5/5) · Economy Car Body',
    sharedGroupId: 'mt21_selection',
    sharedTitle: 'Questions 36–40 · Ashby Material Selection Strategy',
    sharedContext: SHARED_SELECTION_CONTEXT,
    text: 'What should be the ‘objective’ in selecting the suitable material for body of a down market car?',
    opts: [
      'Maximizing ductility',
      'Maximizing strength',
      'Maximizing corrosion resistance',
      'Minimizing cost',
      'Minimizing stiffness'
    ],
    ans: 3,
    hints: [
      'Read “down market car” carefully — this refers to an economy / budget mass-market vehicle, not a racing car or aerospace structure.',
      'Adequate strength, stiffness, formability (ductility), and corrosion resistance are constraints that every safe car body must meet.',
      'For a budget/down-market consumer product, the primary optimization objective is minimizing cost.'
    ],
    exp: 'For a <strong>down-market (budget/economy) car</strong> body, adequate strength, stiffness, formability (ductility), and corrosion resistance act as <em>constraints</em> that must be satisfied, while the overarching optimization <strong>objective</strong> is <strong>Minimizing cost</strong> (whereas minimizing mass is the dominant objective for aerospace or racing vehicles).'
  },

  // ============================================================================
  // QUESTIONS 41–50 · ELECTRICAL PROPERTIES, SEMICONDUCTORS & DIELECTRICS
  // ============================================================================
  {
    id: 'MT21-Q41',
    numberLabel: 'Q41',
    year: '21 Batch · 2022',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q41–Q50',
    layoutTag: 'Resistivity vs. Resistance · Geometry',
    text: 'A Cu wire with a uniform cross section was elongated to four times of its original length. What would happen for its resistivity?',
    opts: [
      'Increases by four times',
      'Decreases by four times',
      'Would not change',
      'Increases by sixteen times',
      'None of the above'
    ],
    ans: 2,
    hints: [
      'Distinguish carefully between electrical resistance (R = ρL/A) and electrical resistivity (ρ)!',
      'Stretching to 4L reduces cross-sectional area to A/4 (at constant volume), making RESISTANCE increase 16-fold.',
      'Resistivity ρ is an intrinsic property of the material, independent of wire length or cross-sectional area.'
    ],
    exp: 'Although stretching the wire to $4L$ (and area $A/4$) increases its electrical <em>resistance</em> $R = \\rho L/A$ by $16\\times$, electrical <strong>resistivity ($\\rho$)</strong> is an <em>intrinsic material property</em> independent of geometric dimensions ($L$ and $A$). Therefore its resistivity <strong>Would not change</strong>.'
  },
  {
    id: 'MT21-Q42',
    numberLabel: 'Q42',
    year: '21 Batch · 2022',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q41–Q50',
    layoutTag: 'Temperature Dependence · Si vs. Fe',
    text: 'What would happen for the electrical conductivities of pure Si and pure Fe when temperature is increased?',
    opts: [
      'Conductivity would increase for both materials',
      'Conductivity would decrease for both materials',
      'Conductivity would increase for Si and decrease for Fe',
      'Conductivity would increase for Fe and decrease for Si',
      'Conductivity would remain constant for Si and decrease for Fe'
    ],
    ans: 2,
    hints: [
      'Classify each material: pure Si is an intrinsic semiconductor; pure Fe is a metal.',
      'In metals (Fe), heating increases lattice vibrations (phonon scattering), reducing electron mobility and decreasing conductivity.',
      'In pure semiconductors (Si), heating exponentially excites far more electron–hole pairs across the bandgap, increasing conductivity.'
    ],
    exp: '• <strong>Pure Si (intrinsic semiconductor):</strong> Raising temperature exponentially increases the charge-carrier concentration $n_i \\propto \\exp(-E_g / 2k_B T)$, dominating over scattering effects so conductivity <strong>increases</strong>.<br>• <strong>Pure Fe (metal):</strong> Free-electron density is nearly constant, while increased thermal lattice vibrations scatter electrons more strongly, reducing mobility so conductivity <strong>decreases</strong>.<br><br>Hence <strong>Conductivity would increase for Si and decrease for Fe</strong>.'
  },
  {
    id: 'MT21-Q43',
    numberLabel: 'Q43',
    year: '21 Batch · 2022',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q41–Q50',
    layoutTag: 'Visual Options · Bandgap Structure of CdS',
    text: 'Which of the following best describes the bandgap structure of CdS?',
    opts: ['(i)', '(ii)', '(iii)', '(iv)', '(v)'],
    optDiagrams: [
      'mt21-q43-opt1',
      'mt21-q43-opt2',
      'mt21-q43-opt3',
      'mt21-q43-opt4',
      'mt21-q43-opt5'
    ],
    ans: 0,
    hints: [
      'Classify CdS (cadmium sulfide): Cd is Group IIB and S is Group VIA, making pure CdS an intrinsic II–VI compound semiconductor (Eg ≈ 2.4 eV).',
      'Identify the five band structures: (ii) overlapping bands = metal, (iii) wide gap with mid-gap Ef = insulator, (iv) Ef near valence band = p-type, (v) Ef near conduction band = n-type.',
      'Which diagram represents an undoped (intrinsic) semiconductor with a narrow bandgap and Ef centered in the middle of the gap?'
    ],
    exp: '<strong>$\\text{CdS}$ (cadmium sulfide)</strong> is an undoped (intrinsic) $\\text{II–VI}$ compound semiconductor ($E_g \\approx 2.40\\text{ eV}$). Comparing the five band diagrams:<br>• <strong>(i)</strong> Narrow bandgap with $E_f$ centered midway in the gap — <strong>intrinsic semiconductor ($\\text{CdS}$)</strong>.<br>• <strong>(ii)</strong> Overlapping valence and conduction bands — metal.<br>• <strong>(iii)</strong> Wide bandgap with $E_f$ at mid-gap — insulator.<br>• <strong>(iv)</strong> $E_f$ just above valence band — $p$-type extrinsic semiconductor.<br>• <strong>(v)</strong> $E_f$ just below conduction band — $n$-type extrinsic semiconductor.<br><br>Therefore <strong>(i)</strong> best describes $\\text{CdS}$.'
  },
  {
    id: 'MT21-Q44',
    numberLabel: 'Q44',
    year: '21 Batch · 2022',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q41–Q50',
    layoutTag: 'Compound Semiconductors · Periodic Groups',
    text: 'Which of the following materials is not a semiconductor?',
    opts: ['Si', 'ZnTe', 'GaN', 'BeS', 'AlP'],
    ans: 3,
    hints: [
      'Recall the standard semiconductor groups: Group IV elemental (Si, Ge), Group IIIA–VA (GaN, AlP, GaAs), and Group IIB–VIA (ZnTe, CdS, ZnSe).',
      'Check the periodic group of the cation in each compound: Zn is Group IIB, Ga and Al are Group IIIA, but what group is Be?',
      'Be is a Group IIA alkaline earth metal; BeS has a very large bandgap (~5.5 eV, comparable to diamond) and behaves as an insulator.'
    ],
    exp: 'Classifying each material:<br>• <strong>$\\text{Si}$:</strong> Group IV elemental semiconductor ($E_g = 1.11\\text{ eV}$).<br>• <strong>$\\text{ZnTe}$:</strong> Group $\\text{IIB–VIA}$ compound semiconductor ($E_g = 2.26\\text{ eV}$).<br>• <strong>$\\text{GaN}$:</strong> Group $\\text{IIIA–VA}$ wide-bandgap semiconductor ($E_g = 3.4\\text{ eV}$).<br>• <strong>$\\text{AlP}$:</strong> Group $\\text{IIIA–VA}$ compound semiconductor ($E_g = 2.45\\text{ eV}$).<br>• <strong>$\\text{BeS}$:</strong> Group $\\text{IIA–VIA}$ alkaline-earth sulfide with strongly ionic character and very large bandgap ($E_g \\approx 5.5\\text{ eV}$, comparable to diamond), making it an <strong>insulator</strong> rather than a standard semiconductor.<br><br>Hence <strong>BeS</strong> is not a semiconductor.'
  },
  {
    id: 'MT21-Q45',
    numberLabel: 'Q45',
    year: '21 Batch · 2022',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q41–Q50',
    layoutTag: 'Extrinsic Semiconductors · p-Type Fermi Level',
    text: 'In p-type semiconductors Fermi level lies,',
    opts: [
      'in the middle of gap between valence and conduction bands',
      'just below conduction band',
      'just above valence band',
      'within conduction band',
      'in the middle of valence band'
    ],
    ans: 2,
    hints: [
      'In an intrinsic semiconductor, the Fermi level lies near the middle of the bandgap.',
      'Doping with trivalent acceptor impurities creates vacant acceptor states just above the top edge of the valence band.',
      'This shifts the Fermi level downward to sit just above the valence band (whereas n-type doping shifts it just below the conduction band).'
    ],
    exp: 'In a <strong>$p$-type semiconductor</strong>, acceptor impurity levels lie close to the top of the valence band, greatly increasing hole concentration and shifting the Fermi level $E_f$ downward inside the bandgap to lie <strong>just above valence band</strong> (between the acceptor level and the valence band edge).'
  },
  {
    id: 'MT21-Q46',
    numberLabel: 'Q46',
    year: '21 Batch · 2022',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q41–Q50',
    layoutTag: 'Electrical Conductivity Equation',
    givenData: ['$\\sigma = n q \\mu$'],
    text: 'Electrical conductivity of a solid can be improved by',
    opts: [
      'increasing its cross-sectional area',
      'increasing the number of charge carriers',
      'decreasing its length',
      'All (i), (ii) and (iii) above are correct',
      'Only (i) and (iii) are correct'
    ],
    ans: 1,
    hints: [
      'Inspect the conductivity equation given on the formula sheet: σ = n q μ.',
      'Changing cross-sectional area A or length L alters electrical conductance (G = σA/L), NOT intrinsic conductivity σ.',
      'Conductivity σ increases directly with charge-carrier concentration n or carrier mobility μ.'
    ],
    exp: 'From $\\sigma = n q \\mu$, electrical <strong>conductivity</strong> is an intrinsic material property depending on carrier concentration ($n$), charge ($q$), and mobility ($\\mu$) — not specimen geometry ($A$ or $L$, which only affect conductance $G = \\sigma A / L$). Thus conductivity is improved by <strong>increasing the number of charge carriers</strong>.'
  },
  {
    id: 'MT21-Q47',
    numberLabel: 'Q47',
    year: '21 Batch · 2022',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q41–Q50',
    layoutTag: 'Extrinsic Doping · Conductivity Calculation',
    givenData: [
      '$\\sigma = n q \\mu$',
      '$q = 1.6 \\times 10^{-19}\\text{ C}$',
      '$n = 10^{23}\\text{ m}^{-3}$',
      '$\\mu_e = 0.07\\text{ m}^2/\\text{V}\\cdot\\text{s}$'
    ],
    text: 'A high purity silicon piece was doped with arsenic by a concentration of $10^{23}\\text{ m}^{-3}$, which resulted in a room temperature electron mobility of $0.07\\text{ m}^2/\\text{V.s}$. What is its conductivity at room temperature?',
    opts: [
      '$7 \\times 10^{21}\\text{ Sm}^{-1}$',
      '$700\\text{ Sm}^{-1}$',
      '$1428\\text{ Sm}^{-1}$',
      '$1120\\text{ Sm}^{-1}$',
      '$22800\\text{ Sm}^{-1}$'
    ],
    ans: 3,
    hints: [
      'Arsenic (Group V) is an n-type donor in silicon; at room temperature essentially all donors ionize, so n ≈ 10²³ m⁻³.',
      'Use σ = n q μ with q = 1.6 × 10⁻¹⁹ C and μ = 0.07 m²/(V·s).',
      'Compute (10²³)(1.6 × 10⁻¹⁹)(0.07) = 1.6 × 10⁴ × 0.07 = 1120 S·m⁻¹.'
    ],
    exp: 'Arsenic (Group V) acts as an $n$-type donor in silicon; at room temperature full donor ionization gives $n \\approx N_d = 10^{23}\\text{ m}^{-3}$. Substituting into $\\sigma = n q \\mu_e$:<br>$$\\sigma = (10^{23}\\text{ m}^{-3})(1.6 \\times 10^{-19}\\text{ C})(0.07\\text{ m}^2/\\text{V}\\cdot\\text{s}) = 1.6 \\times 10^4 \\times 0.07 = 1120\\text{ Sm}^{-1}$$Hence the room-temperature conductivity is <strong>$1120\\text{ Sm}^{-1}$</strong>.'
  },
  {
    id: 'MT21-Q48',
    numberLabel: 'Q48',
    year: '21 Batch · 2022',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q41–Q50',
    layoutTag: 'Dielectric Materials · Definition',
    text: 'Which of the following is true regarding a dielectric material?',
    opts: [
      'They conduct electricity at room temperature',
      'They have very narrow bandgap',
      'They exhibit electric dipole structure',
      'They exhibit superconductivity at relatively higher temperatures',
      'They are ionic compounds having large bandgap'
    ],
    ans: 2,
    hints: [
      'Dielectrics are electrical insulators (wide bandgap, non-conducting at room temperature), eliminating (i), (ii), and (iv).',
      'Check (v): are dielectrics exclusively ionic compounds? No — covalent polymers like polyethylene and PTFE are widely used dielectrics.',
      'By textbook definition (Callister), a dielectric is an electrical insulator that exhibits or can be made to exhibit an electric dipole structure.'
    ],
    exp: 'A <strong>dielectric material</strong> is an electrical insulator that <strong>exhibits (or may be induced to exhibit) an electric dipole structure</strong> — allowing charge separation and polarization under an applied electric field (e.g., in capacitors). Dielectrics do not conduct electricity, have wide bandgaps, and include covalent polymers and glasses as well as ionic ceramics (ruling out v).'
  },
  {
    id: 'MT21-Q49',
    numberLabel: 'Q49',
    year: '21 Batch · 2022',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q41–Q50',
    layoutTag: 'Fermi–Dirac Statistics · 0 K Limit',
    text: 'At $0\\text{K}$, the probability of an electron occupying an energy level greater than Fermi level is',
    opts: ['1', '0', '0.5', '1%', '5%'],
    ans: 1,
    hints: [
      'Recall the Fermi–Dirac occupancy probability: f(E) = 1 / [exp((E − E_F)/(k_B T)) + 1].',
      'At T = 0 K, electrons settle into the lowest possible energy states with zero thermal excitation.',
      'Every state below E_F has probability 1, and every state strictly above E_F has probability 0.'
    ],
    exp: 'From the Fermi–Dirac distribution $f(E) = \\dfrac{1}{\\exp\\!\\left(\\frac{E - E_F}{k_B T}\\right) + 1}$, taking the limit $T \\to 0\\text{ K}$ for any energy $E > E_F$ sends $\\frac{E - E_F}{k_B T} \\to +\\infty$, giving:<br>$$f(E > E_F)\\big|_{T=0\\text{K}} = \\frac{1}{\\infty + 1} = 0$$At absolute zero, no states above the Fermi level are occupied, so the probability is <strong>0</strong>.'
  },
  {
    id: 'MT21-Q50',
    numberLabel: 'Q50',
    year: '21 Batch · 2022',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q41–Q50',
    layoutTag: 'Intrinsic Semiconductors · Pure Si at 300 K',
    text: 'Which of the following statements is true about pure silicon at $300\\text{K}$?',
    opts: [
      'Its electron mobility is equal to the hole mobility',
      'The highest energy band occupied by electrons is the valence band',
      'Its free electron concentration is larger than the hole concentration',
      'The conduction predominantly happens due to holes',
      'Its free electron concentration equals to hole concentration'
    ],
    ans: 4,
    hints: [
      'For pure (intrinsic) silicon at 300 K, thermal energy excites electrons from the valence band into the conduction band (ruling out ii).',
      'In Si, electron mobility (≈ 0.14 m²/V·s) is ~3× greater than hole mobility (≈ 0.048 m²/V·s), ruling out (i) and (iv).',
      'Every thermally excited electron entering the conduction band leaves behind exactly one hole in the valence band: n = p = n_i.'
    ],
    exp: 'In <strong>pure (intrinsic) silicon at $300\\text{ K}$</strong>, every electron thermally promoted into the conduction band leaves behind exactly one hole in the valence band, so $n = p = n_i$ — <strong>its free electron concentration equals to hole concentration</strong>.<br><br>By contrast, $\\mu_e \\approx 0.14\\text{ m}^2/\\text{V}\\cdot\\text{s} > \\mu_h \\approx 0.048\\text{ m}^2/\\text{V}\\cdot\\text{s}$ (so electrons dominate conduction, ruling out i and iv), and the conduction band is thermally occupied at $300\\text{ K}$ (ruling out ii).'
  },

  // ============================================================================
  // QUESTIONS 51–60 · NANOTECHNOLOGY, GRAPHENE & CARBON NANOTUBES
  // ============================================================================
  {
    id: 'MT21-Q51',
    numberLabel: 'Q51',
    year: '21 Batch · 2022',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q51–Q60',
    layoutTag: 'Nanoscale Definition',
    text: 'The nanoscale is defined as,',
    opts: [
      'Dimensions from 1 nm-100 nm',
      'Dimensions below 1 nm',
      'Dimensions from 1 nm-10 nm',
      'Dimensions around 1 nm',
      'None of the above'
    ],
    ans: 0,
    hints: [
      'Recall the international ISO/TS 80004-1 definition of the nanoscale.',
      'Dimensions below 1 nm are atomic/sub-nanometer scales; 1–10 nm excludes larger nanoparticles and nanostructures.',
      'The nanoscale spans approximately 1 nm to 100 nm.'
    ],
    exp: 'By standard convention (ISO/TS 80004-1), the <strong>nanoscale</strong> is defined as the length range covering <strong>Dimensions from 1 nm-100 nm</strong>, where surface-to-volume and quantum confinement effects produce properties distinct from bulk materials.'
  },
  {
    id: 'MT21-Q52',
    numberLabel: 'Q52',
    year: '21 Batch · 2022',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q51–Q60',
    layoutTag: 'Natural Nanostructures · Lotus Leaf',
    text: 'Which of the following is an example of a nanostructured material?',
    opts: [
      'Human hair',
      'Graphite',
      'Lotus leaf',
      'Carbon fiber',
      'All of the above'
    ],
    ans: 2,
    hints: [
      'A nanostructured material has an internal or surface structural feature in the 1–100 nm range.',
      'Human hair (~50–100 μm), bulk graphite, and carbon fibers (~5–10 μm) are micro/macroscale objects.',
      'Which biological surface is famous for nanoscale wax tubules on micro-papillae that create superhydrophobicity?'
    ],
    exp: 'The <strong>Lotus leaf</strong> is the classic natural example of a <strong>nanostructured material</strong>: its surface features micron-scale papillae coated with nanoscale ($\\sim 10\\text{–}100\\text{ nm}$) hydrophobic wax crystals that trap air pockets and produce superhydrophobic self-cleaning (the Lotus effect). Human hair ($\\sim 50\\text{–}100\\text{ }\\mu\\text{m}$), bulk graphite, and carbon fibers ($\\sim 5\\text{–}10\\text{ }\\mu\\text{m}$) are micro/macroscale.'
  },
  {
    id: 'MT21-Q53',
    numberLabel: 'Q53',
    year: '21 Batch · 2022',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q51–Q60',
    layoutTag: 'Graphene Properties',
    text: 'Which of the following is/are correct about graphene?',
    opts: [
      'Graphene is optically transparent',
      'In graphene, each carbon atom is connected to four other carbon atoms',
      'Graphene is a wide band gap semiconductor',
      'Graphene has high electrical conductivity but poor thermal conductivity',
      'Both (iii) and (iv) are correct'
    ],
    ans: 0,
    hints: [
      'Check bonding in graphene: sp² carbon atoms form a flat honeycomb where each carbon bonds to THREE neighbors (not four, which is diamond).',
      'Pristine graphene is a zero-bandgap semimetal (not wide bandgap) with extraordinarily high thermal conductivity (~3,000–5,000 W/m·K).',
      'A single atomic layer of graphene transmits ~97.7% of visible light.'
    ],
    exp: '• <strong>(i) True:</strong> Monolayer graphene absorbs only $\\sim 2.3\\%$ of incident visible light ($\\sim 97.7\\%$ transmittance), so <strong>Graphene is optically transparent</strong>.<br>• <strong>(ii) False:</strong> Each $sp^2$ carbon atom in graphene is bonded to <em>three</em> (not four) neighbors.<br>• <strong>(iii) False:</strong> Pristine graphene is a <em>zero-bandgap</em> semimetal.<br>• <strong>(iv) False:</strong> Graphene has exceptionally <em>high</em> thermal conductivity ($\\sim 3{,}000\\text{–}5{,}000\\text{ W/m}\\cdot\\text{K}$).'
  },
  {
    id: 'MT21-Q54',
    numberLabel: 'Q54',
    year: '21 Batch · 2022',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q51–Q60',
    layoutTag: 'Graphene Synthesis Methods',
    text: 'Which of the following methods is/are suitable for producing graphene?',
    opts: [
      'Photolithography',
      'Chemical vapor deposition',
      'Exfoliation of graphite',
      'All of the above',
      'Only (ii) and (iii)'
    ],
    ans: 4,
    hints: [
      'Separate synthesis methods (making graphene) from patterning methods (shaping an existing film).',
      'Photolithography uses UV light and a photomask to pattern substrates — it does not synthesize graphene.',
      'Both CVD (bottom-up growth from hydrocarbon gas) and exfoliation of graphite (top-down peeling) produce graphene.'
    ],
    exp: '<strong>Chemical vapor deposition (CVD)</strong> (bottom-up growth from gaseous carbon precursors on metal foil) and <strong>Exfoliation of graphite</strong> (top-down mechanical or chemical cleavage of graphite layers) are both standard methods for producing graphene. <strong>Photolithography</strong> is a patterning technique, not a synthesis method. Hence <strong>Only (ii) and (iii)</strong>.'
  },
  {
    id: 'MT21-Q55',
    numberLabel: 'Q55',
    year: '21 Batch · 2022',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q51–Q60',
    layoutTag: 'Visual Options · Ripped-Off (5,2) CNT Sheet',
    text: 'A $(5,2)$ carbon nanotube was ripped-off to produce a graphene sheet. The resulting graphene sheet configuration would be:',
    opts: ['(i)', '(ii)', '(iii)', '(iv)', '(v)'],
    optDiagrams: [
      'mt21-q55-opt1',
      'mt21-q55-opt2',
      'mt21-q55-opt3',
      'mt21-q55-opt4',
      'mt21-q55-opt5'
    ],
    ans: 3,
    hints: [
      'A (5,2) nanotube has n ≠ m and m ≠ 0, so it is a CHIRAL nanotube — immediately eliminate unrotated zigzag sheets (i, v) and the 30° armchair sheet (iii).',
      'Only options (ii) and (iv) show tilted chiral honeycomb strips! Compare their circumferential chiral vectors C = n·a₁ + m·a₂ from top-left to top-right corner.',
      'Count lattice steps along the top edge: (ii) spans 6 steps along one zigzag axis + 2 along the other → (6,2), whereas (iv) spans 5 steps + 2 steps → (5,2).'
    ],
    exp: 'Unrolling a $(5,2)$ chiral SWCNT produces a tilted honeycomb rectangle whose horizontal circumference spans $\\vec{C} = 5\\vec{a}_1 + 2\\vec{a}_2$ (chiral angle $\\theta = 16.1^\\circ$, width $\\sqrt{5^2+2^2+10}\\,a = \\sqrt{39}\\,a \\approx 6.24\\,a$):<br>• <strong>(i)</strong> Zigzag $(7,0)$ ($\\theta = 0^\\circ$).<br>• <strong>(ii)</strong> Chiral $(6,2)$ ($\\theta = 13.9^\\circ$, width $\\sqrt{52}\\,a \\approx 7.21\\,a$).<br>• <strong>(iii)</strong> Armchair $(4,4)$ ($\\theta = 30^\\circ$).<br>• <strong>(iv)</strong> Chiral <strong>$(5,2)$</strong> ($5$ steps along one primitive axis + $2$ along the second from top-left to top-right corner).<br>• <strong>(v)</strong> Zigzag $(5,0)$ ($\\theta = 0^\\circ$).<br><br>Hence <strong>(iv)</strong>.'
  },
  {
    id: 'MT21-Q56',
    numberLabel: 'Q56',
    year: '21 Batch · 2022',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q51–Q60',
    layoutTag: 'Carbon Nanotubes · Metallic Chirality',
    text: 'Carbon nanotubes having ………………… structure show metallic behavior.',
    opts: ['armchair', 'zigzag', 'chiral', 'single-walled', 'multi-walled'],
    ans: 0,
    hints: [
      'Check which chiral geometry ALWAYS satisfies n = m (so n − m = 0, a multiple of 3) with zero curvature-induced bandgap.',
      'Zigzag (n, 0) and chiral (n, m) nanotubes are mostly semiconducting (2/3 of cases), and single-walled/multi-walled describe wall count.',
      'Every armchair (n, n) carbon nanotube is strictly metallic.'
    ],
    exp: 'All <strong>armchair</strong> $(n, n)$ carbon nanotubes satisfy $n - m = 0$ and retain symmetry-protected zero bandgap regardless of tube curvature, so they always exhibit truly <strong>metallic</strong> electrical behavior (whereas zigzag and chiral tubes are semiconducting in two-thirds of configurations).'
  },
  {
    id: 'MT21-Q57',
    numberLabel: 'Q57',
    year: '21 Batch · 2022',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q51–Q60',
    layoutTag: 'CNT Diameter Calculation',
    givenData: [
      '$\\vec{C} = 8a_1 + 12a_2$',
      '$a_{C\\text{-}C} = 1.42\\text{ \\AA} = 0.142\\text{ nm}$',
      'Printed Eq. (iii): $D = \\frac{a_{C\\text{-}C}}{\\pi}\\sqrt{n^2 + m^2 + nm}$'
    ],
    text: 'Chiral vector of a particular carbon nanotube is given by $\\vec{C} = 8a_1 + 12a_2$, where $a_1$ and $a_2$ are primitive vectors of graphene. If C-C bond length is $1.42\\text{ \\AA}$, diameter of the carbon nanotube is,',
    opts: ['3.6 nm', '7.4 nm', '0.78 nm', '0.72 nm', '4.2 nm'],
    ans: 2,
    hints: [
      'Apply Equation (iii) printed on the exam formula sheet: D = (a_{C-C} / π) √(n² + m² + nm).',
      'Compute √(8² + 12² + 8×12) = √(64 + 144 + 96) = √304 ≈ 17.44.',
      'Convert a_{C-C} = 1.42 Å = 0.142 nm and evaluate (0.142 / π) × 17.44 ≈ 0.788 nm ≈ 0.78 nm.'
    ],
    exp: 'Substituting $n = 8$, $m = 12$, and $a_{C\\text{-}C} = 1.42\\text{ \\AA} = 0.142\\text{ nm}$ into Equation (iii) given on the exam paper:<br>$$D = \\frac{a_{C\\text{-}C}}{\\pi}\\sqrt{n^2 + m^2 + nm} = \\frac{0.142}{\\pi}\\sqrt{8^2 + 12^2 + (8)(12)} = \\frac{0.142\\sqrt{304}}{\\pi} \\approx 0.788\\text{ nm}$$Thus the matching answer is <strong>0.78 nm</strong>. <em>(Note: In physical graphene, the lattice constant is $a = \\sqrt{3}\\,a_{C\\text{-}C} \\approx 2.46\\text{ \\AA}$, giving $D_{\\text{phys}} \\approx 1.365\\text{ nm}$; because the printed paper’s Eq. (iii) omits $\\sqrt{3}$, $0.78\\text{ nm}$ is the unique option matching the exam formula.)</em>'
  },
  {
    id: 'MT21-Q58',
    numberLabel: 'Q58',
    year: '21 Batch · 2022',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q51–Q60',
    layoutTag: 'CNT Chiral Angle Calculation',
    givenData: [
      '$\\vec{C} = 8a_1 + 12a_2 \\equiv (12, 8)$ with $n \\ge m$',
      '$\\theta = \\tan^{-1}\\!\\left(\\frac{\\sqrt{3}\\,m}{2n+m}\\right)$'
    ],
    text: 'The Chiral angle of the nanotube given in the Q57 is,',
    opts: ['$23.4^\\circ$', '$35.6^\\circ$', '$45^\\circ$', '$90^\\circ$', '$28^\\circ$'],
    ans: 0,
    hints: [
      'By hexagonal symmetry, the chiral angle θ of any carbon nanotube always lies between 0° (zigzag) and 30° (armchair), using n ≥ m ≥ 0.',
      'Reorder (8, 12) into canonical form (n, m) = (12, 8) before substituting into θ = tan⁻¹(√3·m / (2n + m)).',
      'Compute tan⁻¹(8√3 / (24 + 8)) = tan⁻¹(√3 / 4) = tan⁻¹(0.4330) ≈ 23.4°.'
    ],
    exp: 'Due to the $6$-fold hexagonal symmetry of graphene, the chiral angle is always defined in $0^\\circ \\le \\theta \\le 30^\\circ$ with $n \\ge m \\ge 0$. Ordering $(8, 12)$ canonically as $(n, m) = (12, 8)$:<br>$$\\theta = \\tan^{-1}\\!\\left(\\frac{\\sqrt{3}\\,m}{2n + m}\\right) = \\tan^{-1}\\!\\left(\\frac{8\\sqrt{3}}{2(12) + 8}\\right) = \\tan^{-1}\\!\\left(\\frac{\\sqrt{3}}{4}\\right) \\approx 23.41^\\circ$$Therefore the chiral angle is <strong>$23.4^\\circ$</strong>.'
  },
  {
    id: 'MT21-Q59',
    numberLabel: 'Q59',
    year: '21 Batch · 2022',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q51–Q60',
    layoutTag: 'CNT Electronic Classification · (7,1)',
    givenData: ['Chiral indices $(n, m) = (7, 1)$', '$n - m = 6 = 3 \\times 2$, with $n \\neq m$'],
    text: 'A particular carbon nanotube has a chiral vector of $\\vec{C} = 7a_1 + a_2$. The nanotube is,',
    opts: [
      'metallic',
      'a small band gap semiconductor',
      'an insulator',
      'a large band gap semiconductor',
      'a poor thermal conductor'
    ],
    ans: 1,
    hints: [
      'Compute n − m for (7, 1): 7 − 1 = 6, which is a non-zero multiple of 3 (with n ≠ m, so it is NOT armchair).',
      'Notice the options distinguish between truly metallic (armchair), small band gap semiconductor, and large band gap semiconductor!',
      'Recall the 3-case curvature-corrected SWCNT rule: n = m → metallic; n − m = 3q (n ≠ m) → small band gap (quasi-metallic) semiconductor; n − m ≠ 3q → moderate/large band gap semiconductor.'
    ],
    exp: 'Under the three-category electronic classification of single-walled carbon nanotubes accounting for tube curvature:<br>• $n = m$ (armchair) $\\implies$ truly <strong>metallic</strong> ($E_g = 0$).<br>• $n - m = 3q$ with $n \\neq m$ ($q \\neq 0$) $\\implies$ <strong>small band gap semiconductor</strong> (quasi-metallic; curvature-induced $\\sigma\\text{–}\\pi$ mixing opens a tiny bandgap $\\propto 1/d^2$).<br>• $n - m \\neq 3q$ $\\implies$ moderate/large band gap semiconductor ($E_g \\propto 1/d$).<br><br>For $\\vec{C} = 7a_1 + a_2$, $(n, m) = (7, 1)$ has $n \\neq m$ and $n - m = 6 = 3(2)$, making it <strong>a small band gap semiconductor</strong>.'
  },
  {
    id: 'MT21-Q60',
    numberLabel: 'Q60',
    year: '21 Batch · 2022',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q51–Q60',
    layoutTag: 'Armchair CNT Electrical Conductivity',
    text: 'In armchair nanotubes, electrical conductivity is in the order of',
    opts: [
      '$10^2\\text{ Sm}^{-1}$',
      '$10^6\\text{ Sm}^{-1}$',
      '$10^{23}\\text{ Sm}^{-1}$',
      '$10^{-3}\\text{ Sm}^{-1}$',
      '$10\\text{ Sm}^{-1}$'
    ],
    ans: 1,
    hints: [
      'Armchair carbon nanotubes are metallic conductors with very high room-temperature electrical conductivity.',
      'Typical metallic electrical conductivities sit in the 10⁶–10⁷ S·m⁻¹ range (10²³ is an atomic/carrier density scale, not conductivity, while 10⁻³–10² are semiconductor values).',
      'Match the metallic order of magnitude among the five choices.'
    ],
    exp: 'Armchair $(n, n)$ carbon nanotubes are metallic conductors whose room-temperature electrical conductivity is comparable to high-conductivity metals — on the order of <strong>$10^6\\text{ Sm}^{-1}$</strong> (whereas $10^{-3}$ to $10^2\\text{ Sm}^{-1}$ correspond to semiconductors and $10^{23}$ is a typical carrier-density scale, not conductivity).'
  }
];
