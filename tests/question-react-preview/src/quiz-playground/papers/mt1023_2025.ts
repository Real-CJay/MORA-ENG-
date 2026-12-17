import type { DataTableSpec, ExtraDiagramSpec, PlaygroundQuestion } from '../types';

const SHARED_FIG1_FIG2_CONTEXT =
  'Figures 1 & 2 show two materials selection charts. Use these charts to answer questions 1 to 10.';

const FIG2_EXTRA_DIAGRAM: ExtraDiagramSpec[] = [
  {
    id: 'mt24-fig2',
    label: 'Figure 2 · Strength vs. Density Chart',
    alt: 'Materials selection chart plotting Strength (0.1 to 10,000 MPa) against Density (100 to 30,000 kg/m³); compressive strength is shown for ceramics, porous ceramics and glasses, and tensile strength for composites, metals, polymers, woods and rubbers.'
  }
];

const SHARED_FIG3_CONTEXT =
  'Figure 3 shows a unit cell of a cubic structure. P, Q, R and S are mid-points of edges EF, DG, CB and HA respectively. Use Figure 3 to answer the questions 26 to 31. Wherever required take H as the origin, HA as x-axis, HC as y-axis and HE as the z-axis.';

const TABLE_1_SPECIMENS: DataTableSpec = {
  caption: 'Table 1 · Electrical Measurements on Five Metallic Specimens (I = 1 A, equal length)',
  headers: ['Specimen', 'Cross sectional Area (mm²)', 'Voltmeter reading (V)'],
  rows: [
    ['A', '1.0', '0.080'],
    ['B', '2.0', '0.045'],
    ['C', '1.5', '0.050'],
    ['D', '3.0', '0.030'],
    ['E', '0.5', '0.160']
  ]
};

const SHARED_TABLE1_CONTEXT =
  'A constant current of 1 A is passed through five metallic specimens of equal length, but with different cross-sectional areas. A voltmeter is connected across each specimen, and the values are recorded in Table 1. Use data in Table 1 to answer questions 36-38.';

const TABLE_2_SEMICONDUCTORS: DataTableSpec = {
  caption: 'Table 2 · Bandgap Energies and Carrier Mobilities of Intrinsic Semiconductors at Room Temperature',
  headers: ['Material', 'Bandgap (eV)', 'Electron Mobility (m²/V.s)', 'Hall Mobility (m²/V.s)'],
  rows: [
    ['A', '1.11', '0.145', '0.05'],
    ['B', '0.67', '0.39', '0.19'],
    ['C', '1.42', '0.80', '0.04'],
    ['D', '2.40', '0.04', '0.005'],
    ['E', '1.56', '0.105', '0.01']
  ]
};

const SHARED_TABLE2_CONTEXT =
  'Table 2 shows bandgap energies and carrier mobilities of several intrinsic semiconductors at room temperature. Answer questions 42-43 based on the data given in Table 2.';

export const MT1023_2025_QUESTIONS: PlaygroundQuestion[] = [
  // ============================================================================
  // QUESTIONS 1–10 · MATERIALS SELECTION CHARTS (FIGURES 1 & 2)
  // ============================================================================
  {
    id: 'MT24-Q1',
    numberLabel: 'Q1',
    year: '2024 Intake · July 2025',
    unit: 'Materials Selection',
    section: 'Multiple Choice · Q1–Q10 (Figs. 1 & 2)',
    layoutTag: 'Ashby Charts (1/10) · Stiffness',
    sharedGroupId: 'mt24_figs_1_2',
    sharedTitle: 'Questions 1–10 · Figures 1 & 2 Materials Selection Charts',
    sharedContext: SHARED_FIG1_FIG2_CONTEXT,
    diagram: 'mt24-fig1',
    diagramLabel: 'Figure 1 · Young’s Modulus vs. Density Chart',
    diagramAlt:
      'Materials selection chart plotting Young’s modulus (0.01 to 1,000 GPa) against density (100 to 30,000 kg/m³) for Ceramics, Composites, Metals, Porous Ceramics, Wood, Polymers, and Rubbers.',
    extraDiagrams: FIG2_EXTRA_DIAGRAM,
    text: 'In general, the material with the greatest stiffness is',
    opts: ['ceramics', 'composites', 'metals', 'polymers', 'rubbers'],
    ans: 0,
    hints: [
      'Stiffness is quantified by Young’s modulus E (the vertical axis of Figure 1).',
      'Look near the very top of Figure 1 (approaching 1,000 GPa).',
      'The Ceramics envelope reaches the highest Young’s modulus on the chart.'
    ],
    exp: 'Stiffness is measured by <strong>Young’s modulus ($E$)</strong> on the vertical axis of Figure 1. The <strong>ceramics</strong> region reaches the highest modulus (up to $\\sim 1{,}000\\text{ GPa}$), above metals ($\\sim 400\\text{–}450\\text{ GPa}$), composites ($\\sim 240\\text{ GPa}$), polymers ($\\sim 10\\text{ GPa}$), and rubbers ($\\sim 0.01\\text{–}0.1\\text{ GPa}$).'
  },
  {
    id: 'MT24-Q2',
    numberLabel: 'Q2',
    year: '2024 Intake · July 2025',
    unit: 'Materials Selection',
    section: 'Multiple Choice · Q1–Q10 (Figs. 1 & 2)',
    layoutTag: 'Ashby Charts (2/10) · Flexibility',
    sharedGroupId: 'mt24_figs_1_2',
    sharedTitle: 'Questions 1–10 · Figures 1 & 2 Materials Selection Charts',
    sharedContext: SHARED_FIG1_FIG2_CONTEXT,
    diagram: 'mt24-fig1',
    diagramLabel: 'Figure 1 · Young’s Modulus vs. Density Chart',
    diagramAlt: 'Ashby chart of Young’s modulus vs. density showing Rubbers at the lowest Young’s modulus (0.01 to 0.1 GPa).',
    extraDiagrams: FIG2_EXTRA_DIAGRAM,
    text: 'In general, highly flexible material is',
    opts: ['ceramics', 'composites', 'metals', 'polymers', 'rubbers'],
    ans: 4,
    hints: [
      'Flexibility is the inverse of stiffness — look for the lowest Young’s modulus E on Figure 1.',
      'Compare the bottom-most material envelopes on Figure 1.',
      'Rubbers occupy the lowest band (E ≈ 0.01–0.1 GPa), making them the most flexible.'
    ],
    exp: 'High flexibility corresponds to a very low <strong>Young’s modulus ($E$)</strong>. In Figure 1, <strong>rubbers</strong> lie at the bottom of the stiffness scale ($E \\approx 0.01\\text{–}0.1\\text{ GPa}$), making them the most flexible material class listed.'
  },
  {
    id: 'MT24-Q3',
    numberLabel: 'Q3',
    year: '2024 Intake · July 2025',
    unit: 'Materials Selection',
    section: 'Multiple Choice · Q1–Q10 (Figs. 1 & 2)',
    layoutTag: 'Ashby Charts (3/10) · Log Reading',
    sharedGroupId: 'mt24_figs_1_2',
    sharedTitle: 'Questions 1–10 · Figures 1 & 2 Materials Selection Charts',
    sharedContext: SHARED_FIG1_FIG2_CONTEXT,
    diagram: 'mt24-fig1',
    diagramLabel: 'Figure 1 · Young’s Modulus vs. Density Chart',
    diagramAlt: 'Ashby charts Figures 1 and 2; Figure 2 shows the dashed Glasses ellipse centered midway between 100 and 1,000 MPa on a logarithmic scale.',
    extraDiagrams: FIG2_EXTRA_DIAGRAM,
    text: 'Estimate the average compressive strength of glasses',
    opts: ['102 MPa', '120 MPa', '150 MPa', '300 MPa', '500 MPa'],
    ans: 3,
    hints: [
      'Locate the dashed “Glasses” ellipse on Figure 2 (the note confirms compressive strength is plotted for glasses).',
      'Notice the vertical Strength axis is logarithmic (0.1, 1, 10, 100, 1,000, 10,000 MPa) — do not interpolate linearly!',
      'The center of the Glasses bubble sits almost halfway between 100 and 1,000 on the log₁₀ scale: 10^2.5 = √(100 × 1000) ≈ 316 MPa ≈ 300 MPa.'
    ],
    exp: 'In Figure 2, the dashed <strong>Glasses</strong> region shows compressive strength and is centered nearly midway between $100\\text{ MPa}$ and $1{,}000\\text{ MPa}$ on the <strong>logarithmic</strong> vertical axis:<br>$$\\log_{10}(\\sigma_c) \\approx 2.48 \\implies \\sigma_c \\approx 10^{2.48} \\approx \\mathbf{300\\text{ MPa}}$$(A linear midpoint guess of $550\\text{ MPa}$ is a classic log-scale trap; on a $\\log_{10}$ axis the geometric midpoint of $100$ and $1{,}000$ is $\\sqrt{100 \\times 1000} \\approx 316\\text{ MPa}$.)'
  },
  {
    id: 'MT24-Q4',
    numberLabel: 'Q4',
    year: '2024 Intake · July 2025',
    unit: 'Materials Selection',
    section: 'Multiple Choice · Q1–Q10 (Figs. 1 & 2)',
    layoutTag: 'Ashby Charts (4/10) · Specific Strength',
    sharedGroupId: 'mt24_figs_1_2',
    sharedTitle: 'Questions 1–10 · Figures 1 & 2 Materials Selection Charts',
    sharedContext: SHARED_FIG1_FIG2_CONTEXT,
    diagram: 'mt24-fig1',
    diagramLabel: 'Figure 1 · Young’s Modulus vs. Density Chart',
    diagramAlt: 'Ashby charts Figures 1 and 2; Figure 2 compares strength against density.',
    extraDiagrams: FIG2_EXTRA_DIAGRAM,
    text: 'On average, which material has the greatest $\\frac{\\text{strength}}{\\text{weight}}$ ratio?',
    opts: ['ceramics', 'composites', 'metals', 'rubbers', 'wood'],
    ans: 0,
    hints: [
      'Strength-to-weight ratio scales with specific strength σ / ρ on Figure 2.',
      'On a log–log plot of σ vs. ρ, lines of constant σ / ρ have slope +1; moving toward the upper-left gives a larger ratio.',
      'Evaluate the geometric center of each bubble on Figure 2: ceramics average ~3,000 MPa at ~4,500 kg/m³ (σ/ρ ≈ 0.67), compared to composites averaging ~300 MPa at ~1,750 kg/m³ (σ/ρ ≈ 0.17).'
    ],
    exp: 'For equal volume, weight is proportional to density $\\rho$, so $\\frac{\\text{strength}}{\\text{weight}} \\propto \\frac{\\sigma}{\\rho}$. Reading the center of each envelope on Figure 2:<br>• <strong>Ceramics (compressive):</strong> $\\sigma \\approx 3{,}000\\text{ MPa}$, $\\rho \\approx 4{,}500\\text{ kg/m}^3 \\implies \\sigma/\\rho \\approx \\mathbf{0.67\\text{ MPa}/(\\text{kg/m}^3)}$<br>• <strong>Composites:</strong> $\\sigma \\approx 300\\text{ MPa}$, $\\rho \\approx 1{,}750\\text{ kg/m}^3 \\implies \\sigma/\\rho \\approx 0.17$<br>• <strong>Metals:</strong> $\\sigma \\approx 150\\text{ MPa}$, $\\rho \\approx 7{,}000\\text{ kg/m}^3 \\implies \\sigma/\\rho \\approx 0.02$<br>• <strong>Wood:</strong> $\\sigma \\approx 10\\text{ MPa}$, $\\rho \\approx 400\\text{ kg/m}^3 \\implies \\sigma/\\rho \\approx 0.025$<br><br>On average across Figure 2, <strong>ceramics</strong> have the greatest strength/weight ratio.'
  },
  {
    id: 'MT24-Q5',
    numberLabel: 'Q5',
    year: '2024 Intake · July 2025',
    unit: 'Materials Selection',
    section: 'Multiple Choice · Q1–Q10 (Figs. 1 & 2)',
    layoutTag: 'Ashby Charts (5/10) · Tensile Rod',
    sharedGroupId: 'mt24_figs_1_2',
    sharedTitle: 'Questions 1–10 · Figures 1 & 2 Materials Selection Charts',
    sharedContext: SHARED_FIG1_FIG2_CONTEXT,
    diagram: 'mt24-fig1',
    diagramLabel: 'Figure 1 · Young’s Modulus vs. Density Chart',
    diagramAlt: 'Ashby charts Figures 1 and 2; note box in Figure 2 specifies compressive strength for ceramics and tensile strength for other materials.',
    extraDiagrams: FIG2_EXTRA_DIAGRAM,
    text: 'A circular rod is to be manufactured to carry tensile stresses. This application requires a material with high strength per unit weight. Select the most suitable material using figure 2.',
    opts: ['ceramics', 'composites', 'metals', 'polymers', 'wood'],
    ans: 1,
    hints: [
      'Read the boxed note in the bottom-right corner of Figure 2 carefully!',
      'For ceramics, Figure 2 plots compressive strength — ceramics are brittle and weak under tensile stresses.',
      'Among materials whose tensile strength is shown, compare σ / ρ on Figure 2: composites sit highest and furthest left.'
    ],
    exp: 'The boxed note in Figure 2 states: <em>“For ceramics, porous ceramics &amp; glasses, chart shows the <strong>compressive</strong> strength; for other materials it shows the <strong>tensile</strong> strength.”</em><br><br>Because the rod must carry <strong>tensile stresses</strong>, ceramics are unsuitable (brittle failure in tension). Among materials rated in tension on Figure 2, <strong>composites</strong> combine high tensile strength (up to $\\sim 1{,}600\\text{ MPa}$) with low density ($\\sim 1{,}500\\text{–}2{,}000\\text{ kg/m}^3$), giving the highest tensile strength per unit weight.'
  },
  {
    id: 'MT24-Q6',
    numberLabel: 'Q6',
    year: '2024 Intake · July 2025',
    unit: 'Materials Selection',
    section: 'Multiple Choice · Q1–Q10 (Figs. 1 & 2)',
    layoutTag: 'Ashby Charts (6/10) · Translation Step',
    sharedGroupId: 'mt24_figs_1_2',
    sharedTitle: 'Questions 1–10 · Figures 1 & 2 Materials Selection Charts',
    sharedContext: SHARED_FIG1_FIG2_CONTEXT,
    diagram: 'mt24-fig1',
    diagramLabel: 'Figure 1 · Young’s Modulus vs. Density Chart',
    diagramAlt: 'Ashby charts Figures 1 and 2 supporting Ashby translation step analysis.',
    extraDiagrams: FIG2_EXTRA_DIAGRAM,
    text: 'One of the four main steps involved in selecting the best material for a given application is translation. Translation is identifying the function, objectives, constraints, and free variables relevant to that application.\nIn question 5, the statement “This application requires a material with high strength per unit weight” indicates the',
    opts: [
      'function of the said rod.',
      'objective aimed at.',
      'constraints to be met.',
      'variable that is free to be changed.',
      'material index'
    ],
    ans: 1,
    hints: [
      'In Ashby’s Translation step, distinguish Function (what it does), Objective (what to maximize/minimize), Constraints (non-negotiable limits), and Free Variables.',
      '“Carrying tensile stresses” is the function of the rod; “high strength per unit weight” states what performance metric is being maximized.',
      'Maximizing strength per unit weight (minimizing mass for a given load) is the objective aimed at.'
    ],
    exp: 'In Ashby’s <strong>Translation</strong> step for the tensile tie-rod in Question 5:<br>• <strong>Function:</strong> Circular rod carrying tensile load.<br>• <strong>Objective:</strong> Maximize strength per unit weight (minimize mass).<br>• <strong>Constraints:</strong> Must not yield/fracture under the applied tensile load.<br>• <strong>Free variables:</strong> Cross-sectional area and choice of material.<br><br>Therefore, the quoted statement specifies the <strong>objective aimed at</strong>.'
  },
  {
    id: 'MT24-Q7',
    numberLabel: 'Q7',
    year: '2024 Intake · July 2025',
    unit: 'Materials Selection',
    section: 'Multiple Choice · Q1–Q10 (Figs. 1 & 2)',
    layoutTag: 'Ashby Charts (7/10) · Material Index',
    sharedGroupId: 'mt24_figs_1_2',
    sharedTitle: 'Questions 1–10 · Figures 1 & 2 Materials Selection Charts',
    sharedContext: SHARED_FIG1_FIG2_CONTEXT,
    diagram: 'mt24-fig1',
    diagramLabel: 'Figure 1 · Young’s Modulus vs. Density Chart',
    diagramAlt: 'Ashby charts Figures 1 and 2 for deriving the tensile tie-rod material index.',
    extraDiagrams: FIG2_EXTRA_DIAGRAM,
    text: 'Identify the material index (M) in question 5.',
    opts: ['Tensile stress', 'Strength', 'Weight', 'Elastic modulus', 'Strength/Weight'],
    ans: 4,
    hints: [
      'For a tensile tie-rod of fixed length L supporting force F, mass is m = A·L·ρ and the stress constraint is F / A ≤ σ_f.',
      'Eliminate the free variable A = F / σ_f to obtain m = (F·L) · (ρ / σ_f).',
      'Minimizing mass requires maximizing the material index M = σ_f / ρ (expressed here as Strength/Weight).'
    ],
    exp: 'For a tensile tie-rod of length $L$ supporting load $F$ without yielding:<br>$$m = A L \\rho, \\qquad \\frac{F}{A} \\le \\sigma_y \\implies A \\ge \\frac{F}{\\sigma_y}$$ Substituting $A$ into the mass equation gives:<br>$$m \\ge (F L)\\left(\\frac{\\rho}{\\sigma_y}\\right)$$ Minimizing mass maximizes the <strong>material index</strong> $M = \\frac{\\sigma_y}{\\rho}$, corresponding to <strong>Strength/Weight</strong>.'
  },
  {
    id: 'MT24-Q8',
    numberLabel: 'Q8',
    year: '2024 Intake · July 2025',
    unit: 'Materials Selection',
    section: 'Multiple Choice · Q1–Q10 (Figs. 1 & 2)',
    layoutTag: 'Ashby Charts (8/10) · Heaviest Metal E',
    sharedGroupId: 'mt24_figs_1_2',
    sharedTitle: 'Questions 1–10 · Figures 1 & 2 Materials Selection Charts',
    sharedContext: SHARED_FIG1_FIG2_CONTEXT,
    diagram: 'mt24-fig1',
    diagramLabel: 'Figure 1 · Young’s Modulus vs. Density Chart',
    diagramAlt: 'Figure 1 Ashby chart showing the rightmost point of the Metals bubble near 20,000 kg/m³ and 200 GPa.',
    extraDiagrams: FIG2_EXTRA_DIAGRAM,
    text: 'Estimate the elastic modulus (in GPa) of the heaviest metal.',
    opts: ['40', '100', '130', '200', '500'],
    ans: 3,
    hints: [
      '“Heaviest metal” means the metal with the highest density — locate the absolute rightmost point of the Metals envelope on Figure 1.',
      'Read horizontally across from that furthest-right edge (at ρ ≈ 20,000–22,000 kg/m³) to the logarithmic Young’s modulus axis.',
      'The rightmost edge lies roughly one-third of a decade above 100 GPa: 10^2.3 ≈ 200 GPa (the Metals bubble does not reach 500 GPa).'
    ],
    exp: 'Locate the <strong>furthest-right boundary</strong> (highest density, $\\rho \\approx 20{,}000\\text{–}22{,}000\\text{ kg/m}^3$) of the <strong>Metals</strong> envelope in Figure 1. Tracing horizontally to the logarithmic Young’s modulus axis puts that rightmost edge at roughly $0.30$ decades above $100\\text{ GPa}$:<br>$$E \\approx 10^{2.30} \\approx \\mathbf{200\\text{ GPa}}$$(Note that the entire Metals envelope remains below $500\\text{ GPa}$.)'
  },
  {
    id: 'MT24-Q9',
    numberLabel: 'Q9',
    year: '2024 Intake · July 2025',
    unit: 'Materials Selection',
    section: 'Multiple Choice · Q1–Q10 (Figs. 1 & 2)',
    layoutTag: 'Ashby Charts (9/10) · Heaviest Metal σ_y',
    sharedGroupId: 'mt24_figs_1_2',
    sharedTitle: 'Questions 1–10 · Figures 1 & 2 Materials Selection Charts',
    sharedContext: SHARED_FIG1_FIG2_CONTEXT,
    diagram: 'mt24-fig1',
    diagramLabel: 'Figure 1 · Young’s Modulus vs. Density Chart',
    diagramAlt: 'Figure 2 Ashby chart showing the rightmost point of the Metals bubble sitting directly on the 100 MPa horizontal line.',
    extraDiagrams: FIG2_EXTRA_DIAGRAM,
    text: 'Estimate the yield strength of the heaviest metal (in MPa).',
    opts: ['10', '100', '1000', '3000', '5000'],
    ans: 1,
    hints: [
      'Switch to Figure 2 (Strength vs. Density) and find the absolute rightmost point of the Metals envelope.',
      'Follow the horizontal grid line passing straight through that rightmost bulge of the Metals region.',
      'The furthest-right point of Metals sits directly on the 100 MPa line.'
    ],
    exp: 'On Figure 2, trace to the <strong>furthest-right boundary</strong> (maximum density) of the <strong>Metals</strong> envelope. Its rightmost apex lies directly on the horizontal grid line for <strong>$100\\text{ MPa}$</strong>.'
  },
  {
    id: 'MT24-Q10',
    numberLabel: 'Q10',
    year: '2024 Intake · July 2025',
    unit: 'Materials Selection',
    section: 'Multiple Choice · Q1–Q10 (Figs. 1 & 2)',
    layoutTag: 'Ashby Charts (10/10) · Elastic Strain',
    sharedGroupId: 'mt24_figs_1_2',
    sharedTitle: 'Questions 1–10 · Figures 1 & 2 Materials Selection Charts',
    sharedContext: SHARED_FIG1_FIG2_CONTEXT,
    diagram: 'mt24-fig1',
    diagramLabel: 'Figure 1 · Young’s Modulus vs. Density Chart',
    diagramAlt: 'Ashby charts Figures 1 and 2 giving E = 200 GPa and σ_y = 100 MPa for the heaviest metal.',
    extraDiagrams: FIG2_EXTRA_DIAGRAM,
    givenData: ['$E = 200\\text{ GPa}$ (from Q8)', '$\\sigma_y = 100\\text{ MPa}$ (from Q9)'],
    text: 'Determine the total elastic strain for the metal referred in questions 9 & 10.',
    opts: ['0.005%', '0.05%', '0.5%', '0.2%', '0.1%'],
    ans: 1,
    hints: [
      'Note: “questions 9 & 10” in the printed paper is a minor typo referring to questions 8 & 9 (E = 200 GPa and σ_y = 100 MPa).',
      'Use Hooke’s law up to yielding: ε_e = σ_y / E, converting GPa to MPa (1 GPa = 1,000 MPa).',
      'ε_e = 100 MPa / 200,000 MPa = 0.0005, and multiply by 100% to express as a percentage.'
    ],
    exp: '<em>Note: The printed paper says “questions 9 &amp; 10”, meaning <strong>questions 8 &amp; 9</strong> ($E = 200\\text{ GPa}$ and $\\sigma_y = 100\\text{ MPa}$).</em><br><br>By Hooke’s law, the total elastic strain at yield is:<br>$$\\varepsilon_e = \\frac{\\sigma_y}{E} = \\frac{100\\text{ MPa}}{200\\text{ GPa}} = \\frac{100\\text{ MPa}}{200{,}000\\text{ MPa}} = 0.0005 = \\mathbf{0.05\\%}$$'
  },

  // ============================================================================
  // QUESTIONS 11–15 · MECHANICAL PROPERTIES
  // ============================================================================
  {
    id: 'MT24-Q11',
    numberLabel: 'Q11',
    year: '2024 Intake · July 2025',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q11–Q25',
    layoutTag: 'Tensile Test · Necking',
    text: 'In a tensile test of a metal sample, non-uniform plastic deformation is observed',
    opts: [
      'only up to the yield point',
      'between yield point and UTS point',
      'between UTS point and fracture point',
      'between yield point and fracture point',
      'nowhere'
    ],
    ans: 2,
    hints: [
      'Recall the three regions of a ductile metal’s engineering stress–strain curve: elastic, uniform plastic, and necking.',
      'Up to the yield point deformation is elastic; between yield and UTS, strain hardening keeps plastic deformation uniform along the gauge length.',
      'After the Ultimate Tensile Strength (UTS), localized necking begins and continues until fracture.'
    ],
    exp: 'Up to the yield point, deformation is elastic. Between yield and UTS, strain hardening stabilizes the cross-section so plastic deformation is <strong>uniform</strong>. Beyond the <strong>UTS point</strong>, localized <strong>necking</strong> (non-uniform plastic deformation) occurs until the <strong>fracture point</strong>.'
  },
  {
    id: 'MT24-Q12',
    numberLabel: 'Q12',
    year: '2024 Intake · July 2025',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q11–Q25',
    layoutTag: 'Tensile Test · Ductile Metal',
    text: 'Which of the following is/are true for a ductile metal specimen under tension?',
    opts: [
      'UTS is always greater than the yield stress',
      'UTS is always greater than the fracture stress',
      'UTS is always less than the yield stress',
      'UTS is always less than the fracture stress',
      'Both i and iv are correct'
    ],
    ans: 0,
    hints: [
      'In a ductile metal, plastic deformation beyond the yield point causes strain hardening, raising the load-carrying stress up to the UTS.',
      'Check whether UTS can ever be less than the yield stress — no, UTS is the peak of the engineering stress–strain curve.',
      'Be careful about “fracture stress”: engineering fracture stress drops below UTS during necking, whereas true fracture stress exceeds UTS, so neither (ii) nor (iv) holds unconditionally.'
    ],
    exp: 'For a ductile metal under tension, work hardening occurs after yielding so the peak stress <strong>UTS is always greater than the yield stress</strong> — making <strong>(i)</strong> unconditionally true.<br><br><em>Why not (ii) or (iv)?</em> On an engineering stress–strain curve, necking lowers the nominal stress at fracture below UTS ($\\sigma_{f,\\text{eng}} \\le \\text{UTS}$, refuting iv), whereas the <em>true</em> fracture stress exceeds UTS ($\\sigma_{f,\\text{true}} > \\text{UTS}$, refuting ii). Thus only <strong>(i)</strong> holds without qualification.'
  },
  {
    id: 'MT24-Q13',
    numberLabel: 'Q13',
    year: '2024 Intake · July 2025',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q11–Q25',
    layoutTag: 'Mechanical Properties · Hardness',
    text: 'Tungsten-carbide (WC) tips are used in drill bits to drill holes in metallic components. Which property of WC lead to this choice?',
    opts: ['Strength', 'Stiffness', 'Hardness', 'Toughness', 'Cheapness'],
    ans: 2,
    hints: [
      'To cut or drill into another metal without wearing down or blunting, the tool tip must resist scratching, abrasion, and indentation.',
      'WC is actually relatively expensive and less tough than steel (which is why only the tip is WC, brazed to a tough steel shank).',
      'Resistance to localized plastic deformation, scratching, and wear is Hardness.'
    ],
    exp: 'Drill bit tips must resist abrasion, indentation, and wear while cutting into metals — the defining property is <strong>Hardness</strong>. Tungsten carbide (WC) has extreme hardness (while its lower toughness and higher cost are mitigated by brazing small WC tips onto a tough steel drill body).'
  },
  {
    id: 'MT24-Q14',
    numberLabel: 'Q14',
    year: '2024 Intake · July 2025',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q11–Q25',
    layoutTag: 'Mechanical Properties · Toughness',
    text: 'When we accidently drop items, some of them shatter on the floor; some others will not. The property that is responsible for this behavior is',
    opts: ['Brittleness', 'Hardness', 'Fracture stress', 'Toughness', 'Stiffness'],
    ans: 3,
    hints: [
      'Dropping an item delivers a sudden impact energy to the material.',
      'Which engineering property measures a material’s ability to absorb energy up to fracture (preventing shattering on impact)?',
      'High toughness prevents shattering on impact; low toughness causes sudden shattering.'
    ],
    exp: '<strong>Toughness</strong> is the ability of a material to absorb mechanical energy (especially impact energy) and plastically deform without fracturing. Items with low toughness (such as glass or ceramics) shatter when dropped, whereas items with high toughness (such as metals or tough polymers) absorb the impact energy without shattering.'
  },
  {
    id: 'MT24-Q15',
    numberLabel: 'Q15',
    year: '2024 Intake · July 2025',
    unit: 'Composites & Mechanical Properties',
    section: 'Multiple Choice · Q11–Q25',
    layoutTag: 'Reinforced Concrete · Toughness',
    text: 'Concrete structures are reinforced with steel reinforcement bars to',
    opts: [
      'increase the compressive strength',
      'improve the toughness',
      'increase the hardness',
      'reduce the cost',
      'both ii and iii are correct'
    ],
    ans: 1,
    hints: [
      'Plain concrete is already strong in compression and hard, but it is brittle and weak in tension.',
      'Steel rebar is ductile and strong in tension, bridging cracks and absorbing energy before failure.',
      'Adding steel increases cost and does not increase surface hardness; its purpose is to carry tension and improve toughness.'
    ],
    exp: 'Plain concrete has high compressive strength and hardness, but is very brittle (low tensile strength and low fracture toughness). Embedding ductile steel reinforcement bars carries tensile loads and arrests brittle cracking, thereby <strong>improving the toughness</strong> of the structure.'
  },

  // ============================================================================
  // QUESTIONS 16–22 · DEGRADATION & CORROSION
  // ============================================================================
  {
    id: 'MT24-Q16',
    numberLabel: 'Q16',
    year: '2024 Intake · July 2025',
    unit: 'Degradation & Corrosion',
    section: 'Multiple Choice · Q11–Q25',
    layoutTag: 'Polymer Degradation · Agents',
    text: 'Which of the following is <u>not</u> an agent of polymer degradation?',
    opts: [
      'Stress',
      'UV radiation',
      'Light',
      'Sound',
      'All the above are agents of polymer degradation'
    ],
    ans: 3,
    hints: [
      'Recall the main external agents that cause polymer degradation: heat, chemicals/solvents, radiation (UV/light), oxygen/ozone, and mechanical stress.',
      'UV radiation and visible light trigger photodegradation (bond rupture), and stress drives environmental stress cracking.',
      'Ordinary sound waves do not carry enough energy to break polymer bonds or cause degradation.'
    ],
    exp: 'Mechanical <strong>stress</strong> (stress cracking/mechanochemical scission), <strong>UV radiation</strong>, and <strong>light</strong> (photodegradation) are all recognized agents of polymer degradation. Ordinary <strong>sound</strong> is not an agent of polymer degradation.'
  },
  {
    id: 'MT24-Q17',
    numberLabel: 'Q17',
    year: '2024 Intake · July 2025',
    unit: 'Degradation & Corrosion',
    section: 'Multiple Choice · Q11–Q25',
    layoutTag: 'Polymer Degradation · Mechanisms',
    text: 'Which of the following is <u>not</u> a mechanism of polymer degradation?',
    opts: ['Scission', 'Swelling', 'Dissolution', 'Molecular cross-linking', 'Bond rupture'],
    ans: 3,
    hints: [
      'Recall the standard textbook categories of polymer degradation (e.g., Callister Section 17.11): Swelling & Dissolution, and Bond Rupture (Scission).',
      'Swelling, dissolution, bond rupture, and chain scission all directly degrade polymer integrity.',
      'Molecular cross-linking (such as vulcanization/thermoset curing) builds a 3D network to strengthen/harden polymers rather than being a primary degradation mechanism.'
    ],
    exp: 'Standard polymer degradation mechanisms are <strong>swelling</strong>, <strong>dissolution</strong>, and <strong>bond rupture / chain scission</strong>. By contrast, <strong>molecular cross-linking</strong> is primarily a curing/strengthening mechanism (e.g., vulcanization of rubber or curing of thermosets) that joins chains together rather than breaking them down.'
  },
  {
    id: 'MT24-Q18',
    numberLabel: 'Q18',
    year: '2024 Intake · July 2025',
    unit: 'Degradation & Corrosion',
    section: 'Multiple Choice · Q11–Q25',
    layoutTag: 'Ceramic Corrosion',
    text: 'Degradation/Corrosion of ceramics occurs due to',
    opts: ['UV', 'Light', 'Heat', 'IR', 'Ceramics are corrosion resistant'],
    ans: 4,
    hints: [
      'Most engineering ceramics are already oxides, nitrides, or carbides (chemically in their lowest-energy oxidized state).',
      'Ceramics are famous as high-temperature refractories and do not degrade under UV, light, heat, or IR.',
      'As Callister notes, ceramics may be thought of as having “already been corroded” — they are inherently corrosion resistant.'
    ],
    exp: 'Because most ceramics are compounds of metallic and non-metallic elements (such as oxides like $\\text{Al}_2\\text{O}_3$ or $\\text{SiO}_2$), they are already in a chemically stable, oxidized state and are refractory against heat and radiation. Thus, <strong>ceramics are corrosion resistant</strong>.'
  },
  {
    id: 'MT24-Q19',
    numberLabel: 'Q19',
    year: '2024 Intake · July 2025',
    unit: 'Degradation & Corrosion',
    section: 'Multiple Choice · Q11–Q25',
    layoutTag: 'Galvanic Corrosion',
    text: 'Which of the following is correct about galvanic corrosion of metals?',
    opts: [
      'It occurs by electrochemical action',
      'It can always be predicted using a particular galvanic series',
      'It always involves two metals',
      'All the above are correct',
      'Only (ii) & (iii) are correct'
    ],
    ans: 0,
    hints: [
      'Check the word “always” in options (ii) and (iii) — is a single galvanic series valid for every electrolyte and temperature?',
      'Galvanic couples can also form between a metal and a non-metallic conductor like graphite (carbon fiber), or between two phases in a single alloy.',
      'Only statement (i) — that galvanic corrosion occurs by electrochemical action — is always correct.'
    ],
    exp: '<strong>(i) Correct:</strong> Galvanic corrosion is an <strong>electrochemical</strong> oxidation–reduction reaction between an anode and a cathode connected electrically in an electrolyte.<br><strong>(ii) Incorrect:</strong> A galvanic series is specific to one electrolyte/environment (e.g., seawater at $25^\\circ\\text{C}$); changing the environment or temperature can even reverse polarity.<br><strong>(iii) Incorrect:</strong> Galvanic corrosion does not <em>always</em> require two metals — it can occur between a metal and a non-metallic conductor (e.g., graphite/carbon) or between two distinct microstructural phases.'
  },
  {
    id: 'MT24-Q20',
    numberLabel: 'Q20',
    year: '2024 Intake · July 2025',
    unit: 'Degradation & Corrosion',
    section: 'Multiple Choice · Q11–Q25',
    layoutTag: 'Galvanized Iron · Protection',
    text: 'Zinc coated steel is commonly known as Galvanized Iron (GI). GI products usually resist uniform corrosion. The mechanism/s responsible for this is/are',
    opts: [
      'Barrier protection',
      'Impressed current cathodic protection',
      'Sacrificial protection',
      'Combination of (i) and (iii)',
      'Combination of (i), (ii) and (iii)'
    ],
    ans: 3,
    hints: [
      'When the zinc coating is intact, it physically isolates the underlying steel from air and water (barrier protection).',
      'When the zinc coating is scratched, zinc is more anodic than iron, so zinc corrodes preferentially (sacrificial protection).',
      'Impressed current cathodic protection requires an external DC power supply, which GI sheets do not have.'
    ],
    exp: 'Galvanized Iron (zinc-coated steel) protects steel via two mechanisms:<br>1. <strong>Barrier protection (i):</strong> the intact zinc layer seals steel from moisture and oxygen.<br>2. <strong>Sacrificial protection (iii):</strong> because zinc is more anodic than iron, even if scratched, zinc oxidizes preferentially as a sacrificial anode to protect the exposed steel.<br><br>(Impressed current cathodic protection requires an external DC power source.) Hence <strong>Combination of (i) and (iii)</strong>.'
  },
  {
    id: 'MT24-Q21',
    numberLabel: 'Q21',
    year: '2024 Intake · July 2025',
    unit: 'Degradation & Corrosion',
    section: 'Multiple Choice · Q11–Q25',
    layoutTag: 'Corrosion Inhibitors',
    text: '“Metallic corrosion can be prevented by adding corrosion inhibitors”. Which of the following is/are true about inhibitors?',
    opts: [
      'Inhibitors are added in significantly large amounts to the environment to increase the efficiency',
      'Use of multiple types of inhibitors simultaneously increases protection',
      'Inhibitors are added to anti-corrosive paints during paint production',
      'All the above are true',
      'Only ii and iii are true'
    ],
    ans: 2,
    hints: [
      'By definition, corrosion inhibitors are effective in very small (trace) concentrations — ruling out (i).',
      'Inhibitors are highly metal- and environment-specific; mixing multiple incompatible types simultaneously can cause antagonism or localized pitting rather than guaranteed protection.',
      'Inhibitive pigments (such as zinc phosphate or chromates) are routinely incorporated into anti-corrosive primer paints during manufacture.'
    ],
    exp: '<strong>(i) False:</strong> Corrosion inhibitors are added in <em>very small (low) concentrations</em>, not significantly large amounts.<br><strong>(ii) False:</strong> Inhibitors are specific to particular metals and environments; blindly combining multiple types can cause chemical incompatibility/antagonism or localized pitting rather than increasing protection.<br><strong>(iii) True:</strong> Inhibiting pigments (e.g., zinc phosphate, chromates) are added to <strong>anti-corrosive paints</strong> (primers) during paint production.'
  },
  {
    id: 'MT24-Q22',
    numberLabel: 'Q22',
    year: '2024 Intake · July 2025',
    unit: 'Degradation & Corrosion',
    section: 'Multiple Choice · Q11–Q25',
    layoutTag: 'Stainless Steel · Passivation',
    text: 'Stainless steel is usually not susceptible to atmospheric corrosion due to the formation of ……….. layer on its surface.',
    opts: [
      '$\\text{FeO}$',
      '$\\text{Fe}_2\\text{O}_3$',
      '$\\text{Fe}_3\\text{O}_4$',
      '$\\text{Cr}_2\\text{O}_3$',
      'Combination of all four above'
    ],
    ans: 3,
    hints: [
      'What alloying element (at least ~10.5–12 wt%) makes steel “stainless”?',
      'Chromium reacts with atmospheric oxygen to form an ultrathin, adherent, self-healing passive oxide film.',
      'The protective chromium(III) oxide layer has formula Cr₂O₃.'
    ],
    exp: 'Stainless steel contains at least $\\sim 10.5\\text{–}12\\text{ wt\\%}$ chromium, which spontaneously forms a thin, dense, adherent, self-healing passive surface layer of chromium(III) oxide, <strong>$\\text{Cr}_2\\text{O}_3$</strong>, protecting the underlying alloy from atmospheric corrosion.'
  },

  // ============================================================================
  // QUESTIONS 23–25 · ATOMIC STRUCTURE & BONDING
  // ============================================================================
  {
    id: 'MT24-Q23',
    numberLabel: 'Q23',
    year: '2024 Intake · July 2025',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q11–Q25',
    layoutTag: 'Light Metals · Properties',
    text: 'Which of the following is/are correct about light metals (like Li, Be etc.)?',
    opts: [
      'They are mechanically soft',
      'They are chemically inert',
      'They are electronegative',
      'They possess high ionization energy',
      'both (i) and (iv) are correct'
    ],
    ans: 0,
    hints: [
      'Recall the periodic table properties of Group 1 / Group 2 light metals (Li, Na, Mg, etc.).',
      'They readily lose their outer s-electrons, so they are electropositive, chemically reactive, and have low ionization energies.',
      'With few valence electrons per atom participating in metallic bonding, light metals are generally mechanically soft.'
    ],
    exp: 'Light s-block metals (such as Li, Na, etc.) have few valence electrons ($1\\text{–}2$) and relatively weak metallic bonding, making them <strong>mechanically soft</strong>. They are chemically reactive (not inert), electropositive (not electronegative), and have <strong>low</strong> ionization energies.'
  },
  {
    id: 'MT24-Q24',
    numberLabel: 'Q24',
    year: '2024 Intake · July 2025',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q11–Q25',
    layoutTag: 'Bond Directionality',
    text: 'Which of the following is/are directional bond/s?',
    opts: ['Ionic', 'Covalent', 'Metallic', 'Van der Walls', 'Both (ii) and (iii)'],
    ans: 1,
    hints: [
      'A directional bond forms along specific spatial angles dictated by atomic/hybrid orbital overlap.',
      'Ionic (electrostatic attraction of spherical ions) and metallic (delocalized electron sea) bonds are nondirectional.',
      'Only covalent bonding is directional.'
    ],
    exp: '<strong>Covalent</strong> bonds are <strong>directional</strong> because shared electrons occupy specific overlapping atomic/hybrid orbitals at fixed bond angles (e.g., $109.5^\\circ$ in $sp^3$ diamond/Si). Ionic, metallic, and Van der Waals <em>(printed as “Van der Walls”)</em> dispersion bonds are nondirectional.'
  },
  {
    id: 'MT24-Q25',
    numberLabel: 'Q25',
    year: '2024 Intake · July 2025',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q11–Q25',
    layoutTag: 'Primary vs. Secondary Bonds',
    text: 'Which of the following is/are true about the atomic bonds?',
    opts: [
      'Primary bonds form when valence electrons are present',
      'Primary bonds form when outer shell is completely filled',
      'Secondary bonds form when valence electrons are present',
      'Secondary bonds form when outer shell not filled completely',
      'Both (i) and (iv) are correct'
    ],
    ans: 0,
    hints: [
      'Why do atoms form primary bonds (ionic, covalent, metallic)? To achieve stable closed-shell electron configurations using their valence electrons.',
      'Noble gases already have completely filled outer shells, so they do not form primary bonds — they only form weak secondary (Van der Waals) bonds.',
      'Thus statement (i) is true while (ii), (iii), and (iv) are false.'
    ],
    exp: '<strong>Primary bonds</strong> (ionic, covalent, and metallic) form via transfer, sharing, or delocalization of <strong>valence electrons</strong> when outer electron shells are incomplete — making <strong>(i)</strong> correct.<br><br>When outer shells are completely filled (e.g., noble gases or saturated molecules), atoms do not form primary bonds; instead, weak <strong>secondary</strong> (Van der Waals / dipole) bonds act between them.'
  },

  // ============================================================================
  // QUESTIONS 26–31 · CRYSTALLOGRAPHY (FIGURE 3 CUBIC UNIT CELL)
  // ============================================================================
  {
    id: 'MT24-Q26',
    numberLabel: 'Q26',
    year: '2024 Intake · July 2025',
    unit: 'Crystallography',
    section: 'Multiple Choice · Q26–Q31 (Fig. 3)',
    layoutTag: 'Fig. 3 (1/6) · Visual Options · SC Plane PQRS',
    sharedGroupId: 'mt24_fig3',
    sharedTitle: 'Questions 26–31 · Figure 3 Cubic Unit Cell',
    sharedContext: SHARED_FIG3_CONTEXT,
    diagram: 'mt24-fig3',
    diagramLabel: 'Figure 3 · Cubic Unit Cell ABCDEFGH',
    diagramAlt:
      'Cubic unit cell ABCDEFGH with origin at H, x-axis along HA, y-axis along HC, z-axis along HE, and midpoints P on EF, Q on DG, R on CB, and S on HA.',
    givenData: ['Origin $H(0,0,0)$', '$P(\\frac{1}{2},0,1),\\; Q(\\frac{1}{2},1,1),\\; R(\\frac{1}{2},1,0),\\; S(\\frac{1}{2},0,0)$', 'Simple Cubic: $a = 2R$'],
    text: 'Appearance of plane PQRS of simple cubic structure will be',
    opts: [
      '(i) Single large circle centered in the square',
      '(ii) Four semicircles centered on the four edge midpoints',
      '(iii) Four quarter-circles centered at the four corners',
      '(iv) Empty square (no atomic cross-sections)',
      '(v) Center circle touching four corner quarter-circles'
    ],
    optDiagrams: [
      'mt24-q26-opt1',
      'mt24-q26-opt2',
      'mt24-q26-opt3',
      'mt24-q26-opt4',
      'mt24-q26-opt5'
    ],
    ans: 3,
    hints: [
      'Find the equation of plane PQRS: all four midpoints P, Q, R, S lie at x = 1/2 (midway between the front face x = 1 and back face x = 0).',
      'In a Simple Cubic (SC) unit cell, atoms sit ONLY at the 8 corners and have atomic radius R = a/2.',
      'Every corner atom’s center is at perpendicular distance d = a/2 = R from the mid-plane x = 1/2, so the slice radius is √(R² − d²) = 0 — the plane is completely empty!'
    ],
    exp: 'All four points $P, Q, R, S$ lie on the vertical mid-plane $x = \\tfrac{1}{2}$. In a <strong>simple cubic (SC)</strong> unit cell, atoms exist only at the 8 cube corners ($x = 0$ and $x = 1$) with atomic radius $R = a/2$.<br><br>Every corner atom is at perpendicular distance $d = a/2 = R$ from plane $PQRS$, so its cross-sectional radius on $PQRS$ is:<br>$$r_{\\text{slice}} = \\sqrt{R^2 - d^2} = \\sqrt{(a/2)^2 - (a/2)^2} = 0$$The corner spheres merely graze $PQRS$ at single tangent points $P, Q, R, S$, leaving the plane <strong>completely empty — option (iv)</strong>.<br><br><em>(For reference: (i) is $PQRS$ in BCC, (ii) is $PQRS$ in FCC, (iii) is $(100)$ face in SC, and (v) is $(100)$ face in FCC.)</em>'
  },
  {
    id: 'MT24-Q27',
    numberLabel: 'Q27',
    year: '2024 Intake · July 2025',
    unit: 'Crystallography',
    section: 'Multiple Choice · Q26–Q31 (Fig. 3)',
    layoutTag: 'Fig. 3 (2/6) · Miller Indices PSC',
    sharedGroupId: 'mt24_fig3',
    sharedTitle: 'Questions 26–31 · Figure 3 Cubic Unit Cell',
    sharedContext: SHARED_FIG3_CONTEXT,
    diagram: 'mt24-fig3',
    diagramLabel: 'Figure 3 · Cubic Unit Cell ABCDEFGH',
    diagramAlt: 'Cubic unit cell ABCDEFGH with origin H and points P, S, and C.',
    givenData: ['$P = (\\frac{1}{2}, 0, 1)$', '$S = (\\frac{1}{2}, 0, 0)$', '$C = (0, 1, 0)$'],
    text: 'The Miller indices of a plane passing through points P, S & C.',
    opts: [
      '$(\\bar{2}10)$',
      '$(210)$',
      '$(21\\bar{2})$',
      '$(\\bar{2}\\bar{1}2)$',
      '$(21\\bar{4})$'
    ],
    ans: 1,
    hints: [
      'Write coordinates from origin H(0,0,0): S = (1/2, 0, 0), P = (1/2, 0, 1), and C = (0, 1, 0).',
      'Because the vertical segment SP goes straight along z (from z = 0 to z = 1 at constant x = 1/2, y = 0), the plane is parallel to the z-axis (z-intercept = ∞).',
      'Intercepts on (x, y, z) are (1/2, 1, ∞); take reciprocals to get (2, 1, 0).'
    ],
    exp: 'With origin $H(0,0,0)$, the three points are $P(\\tfrac{1}{2}, 0, 1)$, $S(\\tfrac{1}{2}, 0, 0)$, and $C(0, 1, 0)$:<br>• Segment $SP$ is vertical ($\\parallel z$-axis) $\\implies$ $z$-intercept $= \\infty$.<br>• $S(\\tfrac{1}{2}, 0, 0)$ lies on the $x$-axis $\\implies$ $x$-intercept $= \\tfrac{1}{2}$.<br>• $C(0, 1, 0)$ lies on the $y$-axis $\\implies$ $y$-intercept $= 1$.<br><br>Taking reciprocals of intercepts $(\\tfrac{1}{2},\\; 1,\\; \\infty)$ gives Miller indices:<br>$$\\left(\\frac{1}{1/2},\\; \\frac{1}{1},\\; \\frac{1}{\\infty}\\right) = \\mathbf{(210)}$$'
  },
  {
    id: 'MT24-Q28',
    numberLabel: 'Q28',
    year: '2024 Intake · July 2025',
    unit: 'Crystallography',
    section: 'Multiple Choice · Q26–Q31 (Fig. 3)',
    layoutTag: 'Fig. 3 (3/6) · Close-Packed Direction',
    sharedGroupId: 'mt24_fig3',
    sharedTitle: 'Questions 26–31 · Figure 3 Cubic Unit Cell',
    sharedContext: SHARED_FIG3_CONTEXT,
    diagram: 'mt24-fig3',
    diagramLabel: 'Figure 3 · Cubic Unit Cell ABCDEFGH',
    diagramAlt: 'Cubic unit cell ABCDEFGH showing body diagonal FC from F(1,0,1) to C(0,1,0).',
    givenData: ['$F = (1, 0, 1)$', '$C = (0, 1, 0)$'],
    text: 'FC is a close-packed direction for',
    opts: ['BCC', 'FCC', 'SC', 'none above', 'both (i) & (iii)'],
    ans: 0,
    hints: [
      'Find the vector FC using coordinates from origin H: F = (1, 0, 1) and C = (0, 1, 0).',
      'Vector FC = C − F = [−1, 1, −1], which belongs to the body-diagonal family <111>.',
      'Which cubic lattice has atoms touching along the body diagonal <111> (4R = a√3)?'
    ],
    exp: 'From $F(1,0,1)$ to $C(0,1,0)$, the direction vector is:<br>$$\\overrightarrow{FC} = (0-1,\\; 1-0,\\; 0-1) = [\\bar{1}1\\bar{1}] \\in \\langle 111 \\rangle$$This is a <strong>body diagonal</strong> of the cube. Atoms touch continuously along $\\langle 111 \\rangle$ ($4R = a\\sqrt{3}$) in the <strong>BCC</strong> crystal structure (whereas FCC is close-packed along $\\langle 110 \\rangle$ face diagonals and SC along $\\langle 100 \\rangle$ cube edges).'
  },
  {
    id: 'MT24-Q29',
    numberLabel: 'Q29',
    year: '2024 Intake · July 2025',
    unit: 'Crystallography',
    section: 'Multiple Choice · Q26–Q31 (Fig. 3)',
    layoutTag: 'Fig. 3 (4/6) · Miller Indices FGRS',
    sharedGroupId: 'mt24_fig3',
    sharedTitle: 'Questions 26–31 · Figure 3 Cubic Unit Cell',
    sharedContext: SHARED_FIG3_CONTEXT,
    diagram: 'mt24-fig3',
    diagramLabel: 'Figure 3 · Cubic Unit Cell ABCDEFGH',
    diagramAlt: 'Cubic unit cell ABCDEFGH showing inclined plane FGRS through F(1,0,1), G(1,1,1), R(1/2,1,0), and S(1/2,0,0).',
    givenData: ['$F(1,0,1),\\; G(1,1,1)$', '$R(\\frac{1}{2},1,0),\\; S(\\frac{1}{2},0,0)$'],
    text: 'Miller indices of plane FGRS',
    opts: [
      '$(20\\bar{1})$',
      '$(02\\bar{1})$',
      '$(20\\bar{2})$',
      '$(\\bar{2}0\\bar{2})$',
      '$(10\\bar{1})$'
    ],
    ans: 0,
    hints: [
      'Notice both edges FG and SR run strictly parallel to the y-axis, so the y-intercept is ∞ (k = 0).',
      'Point S = (1/2, 0, 0) gives the x-intercept directly: x = 1/2.',
      'Extend line FS in the xz-plane from F(1, 1) through S(1/2, 0) back to x = 0: z drops by 1 for each −1/2 in x, hitting z = −1. Take reciprocals of (1/2, ∞, −1).'
    ],
    exp: 'The four vertices are $F(1,0,1)$, $G(1,1,1)$, $R(\\tfrac{1}{2},1,0)$, and $S(\\tfrac{1}{2},0,0)$:<br>• Edges $FG$ and $SR$ are parallel to the $y$-axis $\\implies$ $y$-intercept $= \\infty$.<br>• Point $S(\\tfrac{1}{2}, 0, 0)$ lies on the $x$-axis $\\implies$ $x$-intercept $= \\tfrac{1}{2}$.<br>• In the $xz$-plane ($y=0$), the line through $S(\\tfrac{1}{2}, 0)$ and $F(1, 1)$ is $2x - z = 1$; setting $x = 0$ gives $z$-intercept $= -1$.<br><br>Taking reciprocals of $(\\tfrac{1}{2},\\; \\infty,\\; -1)$ yields:<br>$$\\left(\\frac{1}{1/2},\\; \\frac{1}{\\infty},\\; \\frac{1}{-1}\\right) = \\mathbf{(20\\bar{1})}$$'
  },
  {
    id: 'MT24-Q30',
    numberLabel: 'Q30',
    year: '2024 Intake · July 2025',
    unit: 'Crystallography',
    section: 'Multiple Choice · Q26–Q31 (Fig. 3)',
    layoutTag: 'Fig. 3 (5/6) · Miller Indices AGC',
    sharedGroupId: 'mt24_fig3',
    sharedTitle: 'Questions 26–31 · Figure 3 Cubic Unit Cell',
    sharedContext: SHARED_FIG3_CONTEXT,
    diagram: 'mt24-fig3',
    diagramLabel: 'Figure 3 · Cubic Unit Cell ABCDEFGH',
    diagramAlt: 'Cubic unit cell ABCDEFGH showing plane passing through A(1,0,0), G(1,1,1), and C(0,1,0).',
    givenData: ['$A = (1, 0, 0)$', '$G = (1, 1, 1)$', '$C = (0, 1, 0)$'],
    text: 'The miller indices of plane passing through points A, G & C',
    opts: [
      '$(111)$',
      '$(\\bar{1}11)$',
      '$(1\\bar{1}1)$',
      '$(11\\bar{1})$',
      '$(10\\bar{1})$'
    ],
    ans: 3,
    hints: [
      'Points A(1,0,0) and C(0,1,0) immediately give the x-intercept = 1 and y-intercept = 1.',
      'Write the plane equation as x + y + l·z = 1 and substitute point G(1, 1, 1) to solve for l.',
      '1 + 1 + l(1) = 1 gives l = −1, so the Miller indices are (111̄).'
    ],
    exp: 'Points $A(1,0,0)$ and $C(0,1,0)$ lie directly on the positive $x$- and $y$-axes, giving $x$-intercept $= 1$ and $y$-intercept $= 1$. Writing the plane equation as $x + y + lz = 1$ and substituting $G(1,1,1)$:<br>$$1 + 1 + l(1) = 1 \\implies l = -1$$Thus the $z$-intercept is $-1$, and the reciprocals of $(1,\\; 1,\\; -1)$ give Miller indices <strong>$(11\\bar{1})$</strong>.'
  },
  {
    id: 'MT24-Q31',
    numberLabel: 'Q31',
    year: '2024 Intake · July 2025',
    unit: 'Crystallography',
    section: 'Multiple Choice · Q26–Q31 (Fig. 3)',
    layoutTag: 'Fig. 3 (6/6) · BCC Close-Packed Plane',
    sharedGroupId: 'mt24_fig3',
    sharedTitle: 'Questions 26–31 · Figure 3 Cubic Unit Cell',
    sharedContext: SHARED_FIG3_CONTEXT,
    diagram: 'mt24-fig3',
    diagramLabel: 'Figure 3 · Cubic Unit Cell ABCDEFGH',
    diagramAlt: 'Cubic unit cell ABCDEFGH used to identify planes FGCH, PQRS, PQCH, and AGC.',
    text: 'Close packed plane of BCC',
    opts: ['FGCH', 'PQRS', 'PQCH', 'AGC', 'None above'],
    ans: 4,
    hints: [
      'Identify each plane first: FGCH is (101̄) ∈ {110}, AGC is (111̄) ∈ {111}, and PQRS is (200).',
      'Be careful! Does the BCC crystal structure actually possess a truly close-packed plane (planar packing fraction = π / (2√3) ≈ 90.7%)?',
      'In BCC, {110} (FGCH) is the most densely packed plane (83.3% packing), NOT a close-packed plane — BCC has NO close-packed planes!'
    ],
    exp: 'A <strong>close-packed plane</strong> consists of spheres touching 6 in-plane nearest neighbors in a hexagonal layer with planar packing fraction $\\frac{\\pi}{2\\sqrt{3}} \\approx 90.7\\%$ (found only in FCC $\\{111\\}$ and HCP $(0001)$).<br><br>In <strong>BCC</strong>, plane $FGCH = (10\\bar{1}) \\in \\{110\\}$ is the <em>most densely packed</em> (highest planar density) plane, but its planar packing fraction is only $\\frac{3\\pi}{8\\sqrt{2}} \\approx 83.3\\% < 90.7\\%$ because atoms do not touch along the cube edge or face diagonal. Therefore, <strong>BCC has no close-packed plane</strong> $\\implies$ <strong>None above</strong>.'
  },

  // ============================================================================
  // QUESTIONS 32–35 · BRAVAIS LATTICES, MULTIPLICITY, DIRECTIONS & AMORPHOUS SOLIDS
  // ============================================================================
  {
    id: 'MT24-Q32',
    numberLabel: 'Q32',
    year: '2024 Intake · July 2025',
    unit: 'Crystallography',
    section: 'Multiple Choice · Q32–Q35',
    layoutTag: 'Visual Options · 14 Bravais Lattices',
    text: 'In the following unit cell types, which cell does not exist in reality?',
    opts: [
      '(i) Vertical square-base prism with 8 corner points',
      '(ii) Slanted prism with 8 corner points and top & bottom face centers',
      '(iii) Rectangular prism with 8 corner points and all 6 face centers',
      '(iv) Rectangular prism with 8 corner points and 4 face centers (top, bottom, left, right)',
      '(v) Vertical square-base prism with 8 corner points and 1 body center'
    ],
    optDiagrams: [
      'mt24-q32-opt1',
      'mt24-q32-opt2',
      'mt24-q32-opt3',
      'mt24-q32-opt4',
      'mt24-q32-opt5'
    ],
    ans: 3,
    hints: [
      'Check each cell against the 14 valid Bravais lattices: (i) Simple Tetragonal, (ii) Base-Centered Monoclinic, (iii) Face-Centered Orthorhombic, (v) Body-Centered Tetragonal.',
      'Inspect option (iv) closely — count how many faces have centered lattice points!',
      'Option (iv) places points on 4 of the 6 faces (top, bottom, left, right) while leaving the front and back faces empty — mathematically impossible for a Bravais lattice!'
    ],
    exp: 'Check each diagram against the <strong>14 Bravais lattices</strong>:<br>• <strong>(i)</strong> Simple (primitive) tetragonal — exists.<br>• <strong>(ii)</strong> Base-centered monoclinic — exists.<br>• <strong>(iii)</strong> Face-centered orthorhombic (all 6 faces centered) — exists.<br>• <strong>(iv)</strong> Orthorhombic cell with <strong>only 4 faces centered</strong> (top, bottom, left, right; front and back empty) — <strong>does not exist!</strong> In a valid Bravais lattice, if two distinct face-centering vectors $(0,\\tfrac{1}{2},\\tfrac{1}{2})$ and $(\\tfrac{1}{2},\\tfrac{1}{2},0)$ are lattice translations, their sum $(\\tfrac{1}{2},0,\\tfrac{1}{2})\\pmod 1$ must also be a lattice point, forcing <em>all 6 faces</em> to be centered.<br>• <strong>(v)</strong> Body-centered tetragonal — exists.'
  },
  {
    id: 'MT24-Q33',
    numberLabel: 'Q33',
    year: '2024 Intake · July 2025',
    unit: 'Crystallography',
    section: 'Multiple Choice · Q32–Q35',
    layoutTag: 'Direction Family Multiplicity',
    text: 'Multiplicity (number of members) of $\\langle 111 \\rangle$ family',
    opts: ['4', '6', '8', '10', '12'],
    ans: 2,
    hints: [
      'In a cubic crystal, <111> includes every crystallographic direction obtained by permuting indices and signs of [111].',
      'Each of the 3 indices can independently be +1 or −1, and antiparallel directions (like [111] and [1̄1̄1̄]) count as distinct direction members.',
      'Count all sign combinations: 2 × 2 × 2 = 8.'
    ],
    exp: 'In a cubic system, the $\\langle 111 \\rangle$ direction family comprises all sign combinations $[\\pm 1,\\; \\pm 1,\\; \\pm 1]$:<br>$$[111],\\; [\\bar{1}11],\\; [1\\bar{1}1],\\; [11\\bar{1}],\\; [\\bar{1}\\bar{1}1],\\; [\\bar{1}1\\bar{1}],\\; [1\\bar{1}\\bar{1}],\\; [\\bar{1}\\bar{1}\\bar{1}]$$That gives $2^3 = \\mathbf{8}$ distinct directions.'
  },
  {
    id: 'MT24-Q34',
    numberLabel: 'Q34',
    year: '2024 Intake · July 2025',
    unit: 'Crystallography',
    section: 'Multiple Choice · Q32–Q35',
    layoutTag: 'Crystallographic Direction Coordinates',
    text: 'The coordinate that lies on direction $[124]$',
    opts: [
      '$(4, 2, 1)$',
      '$(\\frac{1}{4}, \\frac{1}{2}, 1)$',
      '$(\\frac{1}{2}, \\frac{1}{4}, 1)$',
      '$(\\frac{1}{4}, 1, \\frac{1}{2})$',
      '$(\\frac{1}{4}, 2, 1)$'
    ],
    ans: 1,
    hints: [
      'Any point (x, y, z) on the crystallographic direction [u v w] from the origin satisfies (x, y, z) = t · (u, v, w) for some positive scalar t > 0.',
      'To bring the largest component 4 inside the unit cell (to 1), divide all three indices of [124] by 4.',
      '(1/4, 2/4, 4/4) simplifies to (1/4, 1/2, 1).'
    ],
    exp: 'A point $(x, y, z)$ lies on the direction $[124]$ from the origin if $(x, y, z) = t(1, 2, 4)$ for $t > 0$. Setting $t = \\frac{1}{4}$ yields:<br>$$\\left(\\frac{1}{4},\\; \\frac{2}{4},\\; \\frac{4}{4}\\right) = \\mathbf{\\left(\\frac{1}{4},\\; \\frac{1}{2},\\; 1\\right)}$$'
  },
  {
    id: 'MT24-Q35',
    numberLabel: 'Q35',
    year: '2024 Intake · July 2025',
    unit: 'Crystallography & Structure',
    section: 'Multiple Choice · Q32–Q35',
    layoutTag: 'Amorphous Materials',
    text: 'Which of the following is true about amorphous materials?',
    opts: [
      'They are non-crystalline',
      'They do not have a long range of atomic order',
      'They are usually optically transparent',
      'All the above are true',
      'Only (i) & (ii) are true'
    ],
    ans: 4,
    hints: [
      'Statements (i) and (ii) are the defining structural features of amorphous solids.',
      'Test statement (iii) against real amorphous materials beyond window glass: what about amorphous carbon (soot/charcoal), amorphous silicon, and metallic glasses?',
      'Many amorphous materials are completely opaque — optical transparency requires a wide electronic band gap, not merely non-crystallinity.'
    ],
    exp: '<strong>(i) True:</strong> Amorphous solids are by definition non-crystalline.<br><strong>(ii) True:</strong> They possess at most short-range atomic order and lack long-range periodic order.<br><strong>(iii) False:</strong> Optical transparency is not a general property of amorphous materials — amorphous metals (metallic glasses), amorphous carbon (charcoal/soot), and amorphous silicon are completely opaque (only wide-bandgap amorphous dielectrics like silicate glasses and certain polymers are transparent).<br><br>Therefore, <strong>Only (i) &amp; (ii) are true</strong>.'
  },

  // ============================================================================
  // QUESTIONS 36–38 · ELECTRICAL PROPERTIES (TABLE 1)
  // ============================================================================
  {
    id: 'MT24-Q36',
    numberLabel: 'Q36',
    year: '2024 Intake · July 2025',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q36–Q38 (Table 1)',
    layoutTag: 'Table 1 (1/3) · Electrical Conductivity',
    sharedGroupId: 'mt24_table1',
    sharedTitle: 'Questions 36–38 · Table 1 Metallic Specimens',
    sharedContext: SHARED_TABLE1_CONTEXT,
    dataTable: TABLE_1_SPECIMENS,
    givenData: ['$I = 1\\text{ A}$ (constant)', 'Equal length $L$ for all specimens'],
    text: 'Which specimen has the highest electrical conductivity?',
    opts: ['A', 'B', 'C', 'D', 'E'],
    ans: 2,
    hints: [
      'Write conductivity in terms of measured voltage V, current I, length L, and area A: σ = L / (R·A) = (I·L) / (V·A).',
      'Since I = 1 A and L are identical for all five specimens, the highest conductivity corresponds to the SMALLEST product V × A.',
      'Compute V × A for each specimen: A = 0.080, B = 0.090, C = 0.075, D = 0.090, E = 0.080.'
    ],
    exp: 'Since $R = V/I$ and $\\sigma = \\frac{L}{R A} = \\frac{I L}{V A}$ with constant $I = 1\\text{ A}$ and equal length $L$, conductivity is inversely proportional to the product $V \\cdot A$:<br>• <strong>A:</strong> $0.080 \\times 1.0 = 0.080\\text{ V}\\cdot\\text{mm}^2$<br>• <strong>B:</strong> $0.045 \\times 2.0 = 0.090\\text{ V}\\cdot\\text{mm}^2$<br>• <strong>C:</strong> $0.050 \\times 1.5 = \\mathbf{0.075\\text{ V}\\cdot\\text{mm}^2}$ (smallest $V\\cdot A \\implies$ highest $\\sigma$)<br>• <strong>D:</strong> $0.030 \\times 3.0 = 0.090\\text{ V}\\cdot\\text{mm}^2$<br>• <strong>E:</strong> $0.160 \\times 0.5 = 0.080\\text{ V}\\cdot\\text{mm}^2$<br><br>Hence specimen <strong>C</strong> has the highest electrical conductivity.'
  },
  {
    id: 'MT24-Q37',
    numberLabel: 'Q37',
    year: '2024 Intake · July 2025',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q36–Q38 (Table 1)',
    layoutTag: 'Table 1 (2/3) · Electrical Resistance',
    sharedGroupId: 'mt24_table1',
    sharedTitle: 'Questions 36–38 · Table 1 Metallic Specimens',
    sharedContext: SHARED_TABLE1_CONTEXT,
    dataTable: TABLE_1_SPECIMENS,
    givenData: ['$I = 1\\text{ A}$ (constant)', '$R = V / I$'],
    text: 'Which specimen shows the highest electrical resistance?',
    opts: ['A', 'B', 'C', 'D', 'E'],
    ans: 4,
    hints: [
      'Apply Ohm’s law: R = V / I.',
      'Since I = 1 A is identical for every specimen, resistance in ohms numerically equals the voltmeter reading V.',
      'Read the largest voltage drop from Table 1: specimen E has V = 0.160 V.'
    ],
    exp: 'By Ohm’s law, $R = \\frac{V}{I} = \\frac{V}{1\\text{ A}}$. Specimen <strong>E</strong> has the largest voltmeter reading ($0.160\\text{ V}$), so it has the highest electrical resistance: $R_E = \\mathbf{0.160\\,\\Omega}$.'
  },
  {
    id: 'MT24-Q38',
    numberLabel: 'Q38',
    year: '2024 Intake · July 2025',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q36–Q38 (Table 1)',
    layoutTag: 'Table 1 (3/3) · Current Density',
    sharedGroupId: 'mt24_table1',
    sharedTitle: 'Questions 36–38 · Table 1 Metallic Specimens',
    sharedContext: SHARED_TABLE1_CONTEXT,
    dataTable: TABLE_1_SPECIMENS,
    givenData: ['$I = 1\\text{ A}$ (constant)', '$J = I / A$'],
    text: 'Which specimen experiences the highest current density?',
    opts: ['A', 'B', 'C', 'D', 'E'],
    ans: 4,
    hints: [
      'Current density is defined as J = I / A.',
      'With constant current I = 1 A, the specimen with the smallest cross-sectional area A has the largest current density.',
      'From Table 1, specimen E has the smallest area (0.5 mm²), giving J = 2.0 A/mm².'
    ],
    exp: 'Current density is $J = \\frac{I}{A}$. With $I = 1\\text{ A}$ fixed, the smallest cross-sectional area yields the largest $J$. Specimen <strong>E</strong> has $A = 0.5\\text{ mm}^2$, giving the highest current density:<br>$$J_E = \\frac{1\\text{ A}}{0.5\\text{ mm}^2} = \\mathbf{2.0\\text{ A/mm}^2}$$'
  },

  // ============================================================================
  // QUESTIONS 39–41 · CONDUCTION & SEMICONDUCTORS
  // ============================================================================
  {
    id: 'MT24-Q39',
    numberLabel: 'Q39',
    year: '2024 Intake · July 2025',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q39–Q41',
    layoutTag: 'Metallic Conduction · Electric Field',
    text: 'When a metallic specimen is placed in an electric field',
    opts: [
      'electrons are accelerated towards the direction of electric field',
      'only moving electrons will experience a force',
      'electrons above fermi level will move without interference',
      'a finite electric current will flow through the metal',
      'electric current should continuously increase with time'
    ],
    ans: 3,
    hints: [
      'Check the sign of an electron’s charge: F = −eE accelerates electrons OPPOSITE to the electric field direction (ruling out i).',
      'Electric force acts on stationary and moving charges alike (ruling out ii), and lattice/phonon scattering prevents interference-free or endlessly accelerating motion (ruling out iii and v).',
      'Scattering balances field acceleration to yield a steady drift velocity and a finite electric current.'
    ],
    exp: '• <strong>(i) False:</strong> Because electrons carry negative charge ($-e$), they accelerate <em>opposite</em> to the applied electric field.<br>• <strong>(ii) False:</strong> Electrostatic force $\\mathbf{F} = -e\\mathbf{E}$ acts on both stationary and moving electrons.<br>• <strong>(iii) &amp; (v) False:</strong> Free electrons scatter off phonons, impurities, and defects, capping their average velocity at a constant drift velocity $v_d = \\mu_e \\mathcal{E}$.<br>• <strong>(iv) True:</strong> The steady drift velocity produces a <strong>finite electric current</strong> ($I = \\sigma \\mathcal{E} A$).'
  },
  {
    id: 'MT24-Q40',
    numberLabel: 'Q40',
    year: '2024 Intake · July 2025',
    unit: 'Semiconductors',
    section: 'Multiple Choice · Q39–Q41',
    layoutTag: 'Intrinsic Semiconductor at 0 K',
    text: 'Which of the following is true about an intrinsic semiconductor at 0 K?',
    opts: [
      'The conduction band is partially filled with electrons',
      'No electrons available in valence band',
      'There is no bandgap',
      'There is 100% probability to find electrons at valence band',
      'Both (iii) and (iv) are correct'
    ],
    ans: 3,
    hints: [
      'At absolute zero (0 K), no thermal energy is available to excite electrons across the bandgap Eg > 0.',
      'The Fermi–Dirac probability function becomes a step function: f(E) = 1 below EF (valence band completely full) and f(E) = 0 above EF (conduction band completely empty).',
      'Since a semiconductor still has a finite bandgap Eg > 0, (iii) is false and only (iv) is true.'
    ],
    exp: 'At $T = 0\\text{ K}$, an intrinsic semiconductor still possesses a finite bandgap $E_g > 0$ (so iii is false), and with zero thermal excitation all states in the conduction band are empty while every state in the valence band is occupied ($f(E) = 1$). Hence <strong>there is 100% probability to find electrons at the valence band</strong>.'
  },
  {
    id: 'MT24-Q41',
    numberLabel: 'Q41',
    year: '2024 Intake · July 2025',
    unit: 'Semiconductors',
    section: 'Multiple Choice · Q39–Q41',
    layoutTag: 'n-Type Semiconductor',
    text: 'Which of the following statements is/are correct regarding an n-type semiconductor?',
    opts: [
      'It behaves as a pure insulator at 0 K',
      'Doping introduces energy levels near valence band',
      'The fermi level moves closer to conduction band',
      'Both (i) and (iii) are correct',
      'Both (ii) and (iii) are correct'
    ],
    ans: 3,
    hints: [
      'At 0 K, carrier freeze-out occurs: even shallow donor electrons lack thermal energy to jump into the conduction band, so it acts as a pure insulator.',
      'Check where donor levels sit: n-type donors introduce energy states just below the CONDUCTION band (acceptor levels in p-type sit near the valence band).',
      'Adding donor electrons raises the Fermi level closer to the conduction band — so both (i) and (iii) hold.'
    ],
    exp: '<strong>(i) Correct:</strong> At $0\\text{ K}$, there is zero thermal energy to ionize donor atoms (carrier freeze-out), so the conduction band is empty and the n-type semiconductor behaves as a <strong>pure insulator</strong>.<br><strong>(ii) Incorrect:</strong> Donor doping introduces discrete donor levels just below the <em>conduction band</em> (not near the valence band, which is where p-type acceptor levels lie).<br><strong>(iii) Correct:</strong> Extra donor electrons shift the <strong>Fermi level upward closer to the conduction band</strong>.<br><br>Therefore, <strong>Both (i) and (iii) are correct</strong>.'
  },

  // ============================================================================
  // QUESTIONS 42–43 · INTRINSIC SEMICONDUCTORS (TABLE 2)
  // ============================================================================
  {
    id: 'MT24-Q42',
    numberLabel: 'Q42',
    year: '2024 Intake · July 2025',
    unit: 'Semiconductors',
    section: 'Multiple Choice · Q42–Q43 (Table 2)',
    layoutTag: 'Table 2 (1/2) · Carrier Concentration',
    sharedGroupId: 'mt24_table2',
    sharedTitle: 'Questions 42–43 · Table 2 Intrinsic Semiconductors',
    sharedContext: SHARED_TABLE2_CONTEXT,
    dataTable: TABLE_2_SEMICONDUCTORS,
    givenData: ['$T \\approx 300\\text{ K}$', '$n_i \\propto \\exp(-E_g / 2k_B T)$'],
    text: 'Which material is expected to have the lowest intrinsic carrier concentration at room temperature?',
    opts: ['A', 'B', 'C', 'D', 'E'],
    ans: 3,
    hints: [
      'Intrinsic carrier concentration depends exponentially on the bandgap: n_i ∝ exp(−E_g / (2 k_B T)).',
      'A larger bandgap makes thermal excitation of electrons across the gap exponentially harder.',
      'Find the material with the largest bandgap in Table 2: Material D (2.40 eV).'
    ],
    exp: 'For an intrinsic semiconductor at room temperature ($T \\approx 300\\text{ K}$), the intrinsic carrier concentration varies exponentially with bandgap:<br>$$n_i \\propto \\exp\\!\\left(-\\frac{E_g}{2 k_B T}\\right)$$Material <strong>D</strong> has the largest bandgap ($E_g = 2.40\\text{ eV}$, corresponding to CdS), so it has by far the <strong>lowest</strong> intrinsic carrier concentration.<br><br><em>(Note: Column 4 in the printed Table 2 says “Hall Mobility”, a typo for “Hole Mobility”.)</em>'
  },
  {
    id: 'MT24-Q43',
    numberLabel: 'Q43',
    year: '2024 Intake · July 2025',
    unit: 'Semiconductors',
    section: 'Multiple Choice · Q42–Q43 (Table 2)',
    layoutTag: 'Table 2 (2/2) · Room-Temp Conductivity',
    sharedGroupId: 'mt24_table2',
    sharedTitle: 'Questions 42–43 · Table 2 Intrinsic Semiconductors',
    sharedContext: SHARED_TABLE2_CONTEXT,
    dataTable: TABLE_2_SEMICONDUCTORS,
    givenData: ['$\\sigma = n_i e (\\mu_e + \\mu_h)$', '$2 k_B T \\approx 0.0517\\text{ eV}$ at $300\\text{ K}$'],
    text: 'Which material is expected to have the highest room temperature conductivity?',
    opts: ['A', 'B', 'C', 'D', 'E'],
    ans: 1,
    hints: [
      'Intrinsic conductivity is σ = n_i · e · (μ_e + μ_h), where n_i ∝ exp(−E_g / 2 k_B T).',
      'Although C has a higher electron mobility (0.80 vs. 0.39), compare the exponential factor exp(−E_g / 0.0517 eV) for B (0.67 eV) versus C (1.42 eV)!',
      'B’s smaller bandgap gives ~10⁶ times more intrinsic carriers than C, completely dominating conductivity.'
    ],
    exp: 'Intrinsic conductivity is $\\sigma = n_i e(\\mu_e + \\mu_h)$ where $n_i \\propto \\exp(-E_g / 2k_B T)$ with $2 k_B T \\approx 0.0517\\text{ eV}$ at $300\\text{ K}$:<br>• <strong>Material B</strong> ($E_g = 0.67\\text{ eV}$, Ge): smallest bandgap gives an exponential carrier advantage of $\\sim 10^4\\times$ over A ($1.11\\text{ eV}$, Si) and $\\sim 10^6\\times$ over C ($1.42\\text{ eV}$, GaAs), plus high combined mobility $\\mu_e + \\mu_h = 0.39 + 0.19 = 0.58\\text{ m}^2/\\text{V}\\cdot\\text{s}$.<br><br>Therefore, material <strong>B</strong> has by far the highest room-temperature conductivity.<br><br><em>(Note: “Hall Mobility” in printed Table 2 is a typographical error for “Hole Mobility”.)</em>'
  },

  // ============================================================================
  // QUESTIONS 44–45 · PIEZOELECTRIC & DIELECTRIC MATERIALS
  // ============================================================================
  {
    id: 'MT24-Q44',
    numberLabel: 'Q44',
    year: '2024 Intake · July 2025',
    unit: 'Functional Materials',
    section: 'Multiple Choice · Q44–Q60',
    layoutTag: 'Piezoelectric Applications',
    text: 'Piezoelectric materials can be used to',
    opts: [
      'convert sound to electric signal',
      'convert solar energy to electrical energy',
      'harvest mechanical energy during walking',
      'both (i) and (iii)',
      'both (ii) and (iii)'
    ],
    ans: 3,
    hints: [
      'The direct piezoelectric effect generates an electrical voltage in response to mechanical stress or pressure.',
      'Sound waves are acoustic pressure variations (microphones/sensors), and footsteps apply mechanical compression (energy harvesting tiles/insoles).',
      'Converting solar energy to electricity is the photovoltaic effect, not piezoelectricity.'
    ],
    exp: 'Piezoelectric materials convert mechanical stress/strain directly into electrical voltage:<br>• <strong>(i) True:</strong> Acoustic pressure waves (sound) deform a piezoelectric crystal/ceramic to produce an electric signal (piezoelectric microphones/transducers).<br>• <strong>(ii) False:</strong> Solar-to-electrical conversion uses <em>photovoltaic</em> semiconductors.<br>• <strong>(iii) True:</strong> Footstep pressure during walking can be harvested into electrical energy using piezoelectric shoe insoles or floor tiles.<br><br>Hence <strong>both (i) and (iii)</strong>.'
  },
  {
    id: 'MT24-Q45',
    numberLabel: 'Q45',
    year: '2024 Intake · July 2025',
    unit: 'Functional Materials',
    section: 'Multiple Choice · Q44–Q60',
    layoutTag: 'Dielectric Materials',
    text: 'Dielectric materials',
    opts: [
      'can possess permanent electric dipoles even without an external electric field',
      'generate magnetic dipoles in an external electric field',
      'generate electron-hole pairs when exposed to electromagnetic radiation',
      'are used as electrodes in capacitors',
      'generate electricity when sandwiched between two metallic plates'
    ],
    ans: 0,
    hints: [
      'Eliminate clearly incorrect claims: dielectrics are insulators placed BETWEEN capacitor electrodes (not electrodes themselves), they store charge rather than generating electricity, and they respond via electric dipoles (not magnetic dipoles).',
      'Consider polar dielectrics (e.g., water, HCl, PVDF) and ferroelectric ceramics (e.g., BaTiO₃).',
      'Polar and ferroelectric dielectrics inherently possess permanent electric dipoles even with zero applied electric field.'
    ],
    exp: 'Polar dielectric materials (such as $\\text{H}_2\\text{O}$ and polar polymers) and ferroelectric dielectrics (such as $\\text{BaTiO}_3$) <strong>possess permanent electric dipoles even without an external electric field</strong> (applying an external field aligns them).<br><br>By contrast, dielectrics form <em>electric</em> (not magnetic) dipoles, act as the insulating layer <em>between</em> capacitor plates (not electrodes), and <em>store</em> electrostatic energy rather than generating electricity.'
  },

  // ============================================================================
  // QUESTIONS 46–55 · NANOMATERIALS, GRAPHENE & CARBON NANOTUBES
  // ============================================================================
  {
    id: 'MT24-Q46',
    numberLabel: 'Q46',
    year: '2024 Intake · July 2025',
    unit: 'Nanomaterials',
    section: 'Multiple Choice · Q44–Q60',
    layoutTag: 'Nanomaterial Definition',
    text: 'A nanomaterial is',
    opts: [
      'a material with at least one dimension close to 1 nm',
      'a material with at least one dimension between 1 nm-100 nm',
      'a material having a surface or internal structure between 1 nm-100 nm',
      'both (ii) and (iii) are correct',
      'all (i) (ii) and (iii) are correct'
    ],
    ans: 3,
    hints: [
      'Recall the ISO/TS 80004-1 definition of a nanomaterial: the nanoscale spans approximately 1 nm to 100 nm.',
      'Option (i) is too narrow (“close to 1 nm” excludes 10–100 nm nanomaterials).',
      'Nanomaterials encompass BOTH nano-objects with at least one external dimension in 1–100 nm (ii) AND nanostructured materials with internal or surface features in 1–100 nm (iii).'
    ],
    exp: 'Under the standard <strong>ISO/TS 80004-1</strong> definition, a nanomaterial is a material with <em>any external dimension in the nanoscale ($1\\text{ nm}\\text{–}100\\text{ nm}$)</em> <strong>(ii)</strong> OR having an <em>internal structure or surface structure in the nanoscale ($1\\text{ nm}\\text{–}100\\text{ nm}$)</em> <strong>(iii)</strong>. Option (i) is too restrictive (“close to $1\\text{ nm}$”). Hence <strong>both (ii) and (iii) are correct</strong>.'
  },
  {
    id: 'MT24-Q47',
    numberLabel: 'Q47',
    year: '2024 Intake · July 2025',
    unit: 'Nanomaterials',
    section: 'Multiple Choice · Q44–Q60',
    layoutTag: 'Nanofabrication · Photolithography',
    text: 'Which of the following, best describes the photolithography process?',
    opts: [
      'Using a UV beam to directly write patterns on a semiconductor wafer',
      'Using a photomask to transfer patterns to a photoresist-coated substrate',
      'Chemically etching materials to synthesize nanostructured thin films',
      'Using ultraviolet light to clean semiconductor wafer surfaces',
      'Method of depositing nanostructured thin films on a substrate'
    ],
    ans: 1,
    hints: [
      'Break down the word: photo (light) + lithography (pattern transfer onto a substrate).',
      'Unlike maskless direct-write e-beam lithography, standard photolithography projects light through a patterned mask.',
      'Light passes through a photomask onto a light-sensitive photoresist coating on the wafer/substrate.'
    ],
    exp: '<strong>Photolithography</strong> is a top-down patterning technique that shines light (typically UV) through a patterned <strong>photomask</strong> to transfer geometric patterns onto a light-sensitive <strong>photoresist-coated substrate</strong>, which is then developed for subsequent etching or deposition.'
  },
  {
    id: 'MT24-Q48',
    numberLabel: 'Q48',
    year: '2024 Intake · July 2025',
    unit: 'Nanomaterials',
    section: 'Multiple Choice · Q44–Q60',
    layoutTag: 'Nanofabrication · CVD',
    text: 'Which of the following statements about Chemical Vapor Deposition (CVD) is/are true?',
    opts: [
      'CVD can be used to synthesize single layer graphene',
      'It involves vaporizing atoms and forming solid films on a substrate',
      'It involves chemical reactions of gaseous precursors to form a solid film on a substrate.',
      'Both (i) and (iii) are true',
      'All (i), (ii) and (iii) are true'
    ],
    ans: 3,
    hints: [
      'Distinguish CVD (Chemical Vapor Deposition) from PVD (Physical Vapor Deposition).',
      'Vaporizing atoms physically from a solid source to condense onto a substrate describes PVD (evaporation/sputtering), not CVD.',
      'CVD uses chemical reactions of gaseous precursors (such as CH₄ over Cu foil) and is widely used to grow large-area single-layer graphene.'
    ],
    exp: '<strong>(i) True:</strong> CVD (e.g., decomposing $\\text{CH}_4$ gas on copper foil) is the standard scalable method to synthesize large-area <strong>single-layer graphene</strong>.<br><strong>(ii) False:</strong> Physically vaporizing atoms from a target and condensing them onto a substrate describes <em>Physical Vapor Deposition (PVD)</em>, not CVD.<br><strong>(iii) True:</strong> By definition, CVD relies on <strong>chemical reactions of gaseous precursors</strong> to deposit a solid thin film.<br><br>Hence <strong>Both (i) and (iii) are true</strong>.'
  },
  {
    id: 'MT24-Q49',
    numberLabel: 'Q49',
    year: '2024 Intake · July 2025',
    unit: 'Nanomaterials',
    section: 'Multiple Choice · Q44–Q60',
    layoutTag: 'Graphene Properties',
    text: 'Which of the following is not an attribute of graphene?',
    opts: [
      'High electron mobility',
      'High thermal conductivity',
      'High optical transparency',
      'High strength to weight ratio',
      'High bandgap'
    ],
    ans: 4,
    hints: [
      'Single-layer graphene is renowned for extreme electron mobility, thermal conductivity (~3,000–5,000 W/m·K), ~97.7% optical transparency, and ~130 GPa intrinsic strength.',
      'What is the electronic band structure of pristine graphene at the Dirac points?',
      'Pristine graphene is a zero-bandgap semimetal (Eg = 0 eV) — which is its main challenge for digital transistor switching!'
    ],
    exp: 'Monolayer graphene exhibits extraordinary electron mobility ($\\sim 2 \\times 10^5\\text{ cm}^2/\\text{V}\\cdot\\text{s}$), very high thermal conductivity ($\\sim 3{,}000\\text{–}5{,}000\\text{ W/m}\\cdot\\text{K}$), high optical transparency ($\\sim 97.7\\%$), and immense strength-to-weight ratio. However, pristine graphene is a <strong>zero-bandgap semimetal ($E_g = 0\\text{ eV}$)</strong> — it does <strong>not</strong> have a <strong>high bandgap</strong>.'
  },
  {
    id: 'MT24-Q50',
    numberLabel: 'Q50',
    year: '2024 Intake · July 2025',
    unit: 'Nanomaterials',
    section: 'Multiple Choice · Q44–Q60',
    layoutTag: 'Graphene Synthesis Methods',
    text: 'Which of the following is a common method for synthesizing graphene?',
    opts: [
      'Chemical Vapor Deposition (CVD)',
      'Mechanical Exfoliation (Scotch tape method)',
      'Photolithography',
      'Only (i) and (ii)',
      'All (i), (ii) and (iii)'
    ],
    ans: 3,
    hints: [
      'Graphene can be made bottom-up by growing carbon films from gas precursors (CVD) or top-down by peeling flakes off graphite (Scotch tape mechanical exfoliation).',
      'Is photolithography a synthesis method or a patterning technique?',
      'Photolithography only patterns existing substrates/films, so only (i) and (ii) synthesize graphene.'
    ],
    exp: 'Both <strong>Chemical Vapor Deposition (CVD)</strong> (bottom-up growth) and <strong>Mechanical Exfoliation / Scotch tape method</strong> (top-down cleavage from graphite) are common graphene synthesis methods. <strong>Photolithography</strong> is a micro/nanopatterning technique, not a graphene synthesis method. Hence <strong>Only (i) and (ii)</strong>.'
  },
  {
    id: 'MT24-Q51',
    numberLabel: 'Q51',
    year: '2024 Intake · July 2025',
    unit: 'Nanomaterials',
    section: 'Multiple Choice · Q44–Q60',
    layoutTag: 'Graphene Synthesis Trade-offs',
    text: 'Which of the following statement(s) is/are true about graphene synthesis methods?',
    opts: [
      'Scotch tape method: High quality and scalable',
      'Ultrasonication: Less defects',
      'Chemical exfoliation: Low cost and scalable',
      'Both (ii) and (iii) are true',
      'None of the above are true'
    ],
    ans: 2,
    hints: [
      'Evaluate Scotch tape exfoliation: it yields pristine high-quality flakes, but is it scalable for industrial production? No!',
      'Evaluate liquid-phase ultrasonication: intense acoustic cavitation breaks sheets and introduces structural/edge defects.',
      'Chemical exfoliation (e.g., graphite oxide → reduced graphene oxide) is specifically favored for low cost and large-scale bulk production.'
    ],
    exp: '• <strong>(i) False:</strong> The Scotch tape method yields very high-quality graphene, but has tiny throughput and is <em>not scalable</em>.<br>• <strong>(ii) False:</strong> Ultrasonication relies on high-energy cavitation shear that fragments flakes and introduces <em>more defects</em> (not fewer).<br>• <strong>(iii) True:</strong> <strong>Chemical exfoliation</strong> (e.g., Hummer’s method followed by reduction) is <strong>low cost and scalable</strong> for bulk production.'
  },
  {
    id: 'MT24-Q52',
    numberLabel: 'Q52',
    year: '2024 Intake · July 2025',
    unit: 'Nanomaterials',
    section: 'Multiple Choice · Q44–Q60',
    layoutTag: 'Carbon Nanotubes · Properties',
    text: 'Which of the following statement(s) is/are true about carbon nanotubes (CNTs)?',
    opts: [
      'CNTs are perfect thermal insulators',
      'CNTs can exhibit metallic or semiconducting properties',
      'CNTs have relatively low electron mobility compared to silicon',
      'Only armchair CNTs conduct electricity at room temperature',
      'None of the above'
    ],
    ans: 1,
    hints: [
      'CNTs are exceptional thermal conductors (~3,000–6,000 W/m·K) with far higher electron mobility than silicon — ruling out (i) and (iii).',
      'Metallic zigzag/chiral CNTs with (n − m) divisible by 3 — as well as semiconducting CNTs — also conduct at room temperature (ruling out iv).',
      'Depending on their chiral vector (n, m), single-walled CNTs behave as either metals or semiconductors.'
    ],
    exp: '• <strong>(i) False:</strong> CNTs are outstanding axial thermal <em>conductors</em>.<br>• <strong>(ii) True:</strong> Depending on their chiral indices $(n, m)$, single-walled CNTs can be either <strong>metallic</strong> (when $n - m = 3k$) or <strong>semiconducting</strong> (when $n - m \\neq 3k$).<br>• <strong>(iii) False:</strong> CNTs have far <em>higher</em> electron mobility than silicon.<br>• <strong>(iv) False:</strong> Chiral/zigzag CNTs with $(n - m) \\equiv 0 \\pmod 3$ are also metallic, and semiconducting CNTs conduct at room temperature as well.'
  },
  {
    id: 'MT24-Q53',
    numberLabel: 'Q53',
    year: '2024 Intake · July 2025',
    unit: 'Nanomaterials',
    section: 'Multiple Choice · Q44–Q60',
    layoutTag: 'CNT Chirality · (6,5) Electronic Type',
    givenData: ['Chiral indices $(n, m) = (6, 5)$', 'Metallic condition: $(n - m) \\bmod 3 = 0$'],
    text: 'A $(6,5)$ nanotube behaves as',
    opts: [
      'a perfect insulator',
      'a conductor',
      'a semiconductor',
      'both semiconductor and dielectric',
      'both metal and semiconductor'
    ],
    ans: 2,
    hints: [
      'Recall the SWCNT chirality rule for (n, m): check whether (n − m) is divisible by 3.',
      'Compute n − m = 6 − 5 = 1.',
      'Since 1 is not a multiple of 3, the (6,5) carbon nanotube is semiconducting.'
    ],
    exp: 'For a single-walled carbon nanotube with chiral indices $(n, m)$:<br>• If $(n - m)$ is a multiple of $3$ $\\implies$ <strong>metallic</strong>.<br>• If $(n - m)$ is <em>not</em> a multiple of $3$ $\\implies$ <strong>semiconducting</strong>.<br><br>For $(6,5)$: $n - m = 6 - 5 = 1$, which is not divisible by $3$. Hence a $(6,5)$ nanotube behaves as <strong>a semiconductor</strong>.'
  },
  {
    id: 'MT24-Q54',
    numberLabel: 'Q54',
    year: '2024 Intake · July 2025',
    unit: 'Nanomaterials',
    section: 'Multiple Choice · Q44–Q60',
    layoutTag: 'CNT Chiral Angle Calculation',
    givenData: ['$(n, m) = (6, 5)$', '$\\theta = \\tan^{-1}\\!\\left(\\frac{\\sqrt{3}\\,m}{2n+m}\\right)$'],
    text: 'The chiral angle of a $(6,5)$ nanotube is\nTake $\\theta$ as; $\\theta = \\tan^{-1} \\frac{\\sqrt{3}\\,m}{2n+m}$',
    opts: ['$13^\\circ$', '$27^\\circ$', '$33^\\circ$', '$45^\\circ$', '$17^\\circ$'],
    ans: 1,
    hints: [
      'Substitute n = 6 and m = 5 directly into the given formula θ = tan⁻¹(√3·m / (2n + m)).',
      'Compute numerator = 5√3 ≈ 8.660 and denominator = 2(6) + 5 = 17.',
      'tan⁻¹(8.660 / 17) = tan⁻¹(0.5094) ≈ 27.0°.'
    ],
    exp: 'Substitute $n = 6$ and $m = 5$ into the chiral angle formula:<br>$$\\theta = \\tan^{-1}\\!\\left(\\frac{\\sqrt{3}\\,(5)}{2(6) + 5}\\right) = \\tan^{-1}\\!\\left(\\frac{5\\sqrt{3}}{17}\\right) = \\tan^{-1}(0.5094) \\approx \\mathbf{27^\\circ}$$'
  },
  {
    id: 'MT24-Q55',
    numberLabel: 'Q55',
    year: '2024 Intake · July 2025',
    unit: 'Nanomaterials',
    section: 'Multiple Choice · Q44–Q60',
    layoutTag: 'CNT vs. Graphene Comparison',
    text: 'Which of the following is/are true about the comparison of CNT and Graphene?',
    opts: [
      'Graphene is metallic while CNT is semiconducting',
      'Both can exhibit high carrier mobility',
      'CNT is a 3D material while graphene is a 2D material',
      'Both (i) and (ii) are true',
      'Both (i) and (iii) are true'
    ],
    ans: 1,
    hints: [
      'Check (i): Can CNTs also be metallic? Yes (when n − m = 3k), and graphene is a zero-gap semimetal — so (i) is false.',
      'Check (iii): A carbon nanotube has two nanoscale dimensions (diameter) and one macroscopic axis, making it a 1D nanomaterial, NOT 3D.',
      'Check (ii): Both share conjugated sp² carbon networks that enable exceptionally high charge-carrier mobility.'
    ],
    exp: '• <strong>(i) False:</strong> Graphene is a zero-bandgap semimetal, and CNTs can be <em>either metallic or semiconducting</em> depending on chirality.<br>• <strong>(ii) True:</strong> Both graphene and CNTs have delocalized $sp^2$ $\\pi$-electron networks enabling exceptionally <strong>high carrier mobility</strong>.<br>• <strong>(iii) False:</strong> A CNT is a <strong>1D</strong> nanomaterial (not 3D), whereas graphene is a 2D nanomaterial.<br><br>Only <strong>(ii)</strong> is true.'
  },

  // ============================================================================
  // QUESTIONS 56–60 · SENSORS, PHOTOVOLTAICS, PIEZOELECTRICS & LI-ION BATTERIES
  // ============================================================================
  {
    id: 'MT24-Q56',
    numberLabel: 'Q56',
    year: '2024 Intake · July 2025',
    unit: 'Functional & Nanomaterials',
    section: 'Multiple Choice · Q44–Q60',
    layoutTag: 'Gas Sensors · Metal Oxides',
    text: 'Which of the following materials is suitable for developing an ethanol sensor?',
    opts: [
      '$\\text{SiO}_2$ nanoparticles',
      '$\\text{Ag}$ nanoparticles',
      'Silicon thin film',
      '$\\text{TiO}_2$ nanoparticles',
      '$\\text{LiCoO}_2$ thin film'
    ],
    ans: 3,
    hints: [
      'Chemiresistive gas/vapor sensors (like ethanol sensors) use wide-bandgap semiconducting metal oxide (SMO) nanoparticles.',
      'Rule out insulators (SiO₂), noble metals (Ag), and Li-ion battery cathodes (LiCoO₂).',
      'TiO₂ nanoparticles are a classic semiconducting metal oxide used in ethanol vapor sensing.'
    ],
    exp: 'Chemiresistive ethanol vapor sensors rely on high-surface-area <strong>semiconducting metal oxide nanoparticles</strong> such as <strong>$\\text{TiO}_2$ nanoparticles</strong> (as well as $\\text{SnO}_2$ and $\\text{ZnO}$): ethanol reacts with surface-adsorbed oxygen ions, releasing electrons back into the oxide conduction band and measurably changing electrical resistance. ($\\text{SiO}_2$ is an insulator, $\\text{Ag}$ is a metal, and $\\text{LiCoO}_2$ is a Li-ion battery cathode.)'
  },
  {
    id: 'MT24-Q57',
    numberLabel: 'Q57',
    year: '2024 Intake · July 2025',
    unit: 'Semiconductors',
    section: 'Multiple Choice · Q44–Q60',
    layoutTag: 'Semiconductor Optoelectronics',
    text: 'Semiconductor materials can be used to',
    opts: [
      'produce electricity from visible light',
      'produce visible light from electricity',
      'store electrical energy in capacitors',
      'Both (i) and (ii)',
      'All (i) (ii) and (iii)'
    ],
    ans: 3,
    hints: [
      'Photovoltaic solar cells use semiconductors to turn visible light into electricity (i).',
      'Light-emitting diodes (LEDs) use semiconductors to turn electricity into visible light (ii).',
      'Capacitors store electrical energy using insulating dielectric materials, not semiconductors (ruling out iii).'
    ],
    exp: '• <strong>(i) True:</strong> Semiconductor solar cells (photovoltaics) generate electricity from visible light.<br>• <strong>(ii) True:</strong> Semiconductor LEDs emit visible light from electrical current via electron–hole recombination.<br>• <strong>(iii) False:</strong> Electrostatic energy storage in capacitors is performed by <em>dielectric insulators</em>.<br><br>Hence <strong>Both (i) and (ii)</strong>.'
  },
  {
    id: 'MT24-Q58',
    numberLabel: 'Q58',
    year: '2024 Intake · July 2025',
    unit: 'Functional Materials',
    section: 'Multiple Choice · Q44–Q60',
    layoutTag: 'Piezoelectric Materials · Quartz',
    text: 'Which of the following materials exhibit piezoelectric behavior?',
    opts: ['Graphene', '$\\text{BaO}$', 'Silicon', 'Polyethylene', 'Quartz'],
    ans: 4,
    hints: [
      'Piezoelectricity requires a non-centrosymmetric crystal structure (lacking a center of inversion symmetry).',
      'Do not confuse BaO (centrosymmetric rock-salt oxide) with BaTiO₃ (ferroelectric/piezoelectric)!',
      'Quartz (crystalline α-SiO₂) is the classic natural piezoelectric material used in crystal oscillators and sensors.'
    ],
    exp: 'Piezoelectricity requires a <strong>non-centrosymmetric</strong> crystal lattice. <strong>Quartz ($\\alpha\\text{-SiO}_2$)</strong> lacks inversion symmetry and is the classic natural piezoelectric crystal (used in watches, oscillators, and pressure sensors). Graphene, $\\text{BaO}$ (note: not $\\text{BaTiO}_3$), diamond-cubic silicon, and polyethylene are centrosymmetric / non-piezoelectric.'
  },
  {
    id: 'MT24-Q59',
    numberLabel: 'Q59',
    year: '2024 Intake · July 2025',
    unit: 'Semiconductors',
    section: 'Multiple Choice · Q44–Q60',
    layoutTag: 'Photovoltaic Materials · GaAs',
    text: 'Which of the following materials is widely used in photovoltaic (solar cell) applications?',
    opts: ['Silica', '$\\text{GaAs}$', '$\\text{LiCoO}_2$', 'Teflon', '$\\text{Au}$'],
    ans: 1,
    hints: [
      'Solar cells require a semiconductor with a suitable bandgap (~1.1–1.5 eV) to absorb sunlight efficiently.',
      'Eliminate insulators (Silica, Teflon), metals (Au), and battery cathodes (LiCoO₂).',
      'GaAs (Gallium Arsenide) is a direct-bandgap III–V semiconductor (Eg = 1.42 eV) used in high-efficiency solar cells.'
    ],
    exp: '<strong>$\\text{GaAs}$ (Gallium Arsenide)</strong> is a direct-bandgap III–V semiconductor ($E_g = 1.42\\text{ eV}$, near the Shockley–Queisser optimum) widely used in high-efficiency single- and multi-junction photovoltaic solar cells. Silica and Teflon are insulators, $\\text{LiCoO}_2$ is a Li-ion battery cathode, and $\\text{Au}$ is a metal.'
  },
  {
    id: 'MT24-Q60',
    numberLabel: 'Q60',
    year: '2024 Intake · July 2025',
    unit: 'Functional & Nanomaterials',
    section: 'Multiple Choice · Q44–Q60',
    layoutTag: 'Li-Ion Battery Electrodes',
    text: 'In a Li-ion battery, which characteristic of the electrode is most important to enhance its energy storage capacity?',
    opts: [
      'High strength',
      'Low density',
      'High electrical conductivity',
      'High chemical stability',
      'High surface area'
    ],
    ans: 4,
    hints: [
      'Think about how nanostructuring battery electrodes increases how many lithium ions can intercalate or react per unit volume/mass.',
      'Electrical conductivity primarily improves rate capability/power (lower internal resistance), and chemical stability improves cycle life.',
      'Increasing electrode surface area exposes far more active electrochemical sites for Li⁺ storage and electrolyte contact.'
    ],
    exp: 'A <strong>high surface area</strong> (achieved via porous and nanostructured electrode materials) maximizes the electrode–electrolyte contact interface and the density of active $\\text{Li}^+$ intercalation/storage sites, directly enhancing the battery’s <strong>energy storage capacity</strong> (whereas high conductivity chiefly improves rate/power performance and chemical stability extends cycle life).'
  }
];
